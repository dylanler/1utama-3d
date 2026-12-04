// ============================================================================
// POV-19 HERO SCENE MODULE — LG PROMENADE PLANTER-LINED CONNECTOR & ESCALATORS
// Photo-matched against 2025 1 Utama 4K Walkthrough POV-19 (turn_428_06007s.jpg)
// Locked camera: { floor: 0, x: -29.0, z: 0.3, yaw: -1.5708, pitch: 0.0 }
//
// Delivers:
//  1. Warm matte pale-cream running-bond porcelain floor overlay (#eae2d0) w/
//     subtle overhead warm bounce & stepped side aisles (3 tiled risers w/ nosing)
//  2. Symmetrical raised matte-grey architectural linear planter walls w/ dark
//     recessed kick plinths, mitered coping, dark organic mulch beds, dense
//     multi-layered 3D arched tropical broadleaf foliage (ZERO spheres!), and
//     brushed stainless tubular top-rim handrails on clean stanchions & elbows
//  3. Left-foreground brushed stainless circular recycling bin flush beside the
//     left planter nose w/ crisp green 3-arrow recycling decal & grounded AO disc
//  4. Intimate (~3.55m) sloping recessed white plaster central ceiling w/ bright
//     continuous warm-white emissive LED cove strips framed by dark charcoal
//     slatted metal side soffits on both left and right + far closure bulkhead
//  5. Authentic single-brand LG Promenade connector storefronts:
//     - Left: Bright blue 'HP Experience Store' (blue fascia, glowing HP
//       step-and-repeat backwall, dark campaign screen, 3D laptops/monitors on
//       warm timber counter) -> black/white divider pier -> white-glazed optical
//       bay -> green-fascia warm golden bay
//     - Right: Green '36' Chinese restaurant (glowing gold '36' fascia + 3D
//       gilded wood-lattice screen over warm amber interior) -> bright white-
//       glazed 'vivo' flagship (glowing 'vivo' fascia, sunlit white interior,
//       3D display tables & campaign wall) -> warm golden shopfront
//  6. Crisp slate-blue hanging 'PROMENADE LG' directional blade ahead on twin
//     brushed-chrome drop rods cleanly framing the central escalator bank.
// ============================================================================

function makeCanvasTexture(THREE, w, h, drawFn, opts = {}) {
  if (typeof document === 'undefined') {
    const tex = new THREE.DataTexture(new Uint8Array([235, 230, 220, 255]), 1, 1);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (ctx) drawFn(ctx, w, h);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 2;
  if (opts.repeatX || opts.repeatY) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(opts.repeatX || 1, opts.repeatY || 1);
  }
  tex.needsUpdate = true;
  return tex;
}

// Custom sculpted 3D arched tropical broadleaf geometry (12 tris/leaf, zero spheres!)
function createArchedBroadleafGeo(THREE, len = 0.44, maxW = 0.145, archDrop = 0.11, midribFold = 0.018) {
  const segs = 3;
  const widths = [0.02, 0.85, 0.92, 0.04];
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const z = t * len;
    // Graceful upward rise at petiole then natural tropical arch downward toward tip
    const y = Math.sin(t * Math.PI * 0.88) * 0.085 - t * t * archDrop;
    const hw = maxW * 0.5 * widths[i];
    const fold = midribFold * Math.sin(t * Math.PI);

    // Left edge, center midrib (slightly recessed V-fold), right edge
    positions.push(-hw, y + fold, z);
    uvs.push(0, t);

    positions.push(0, y, z);
    uvs.push(0.5, t);

    positions.push(hw, y + fold, z);
    uvs.push(1, t);

    if (i < segs) {
      const r0 = i * 3;
      const r1 = (i + 1) * 3;
      // Left half
      indices.push(r0, r1, r0 + 1);
      indices.push(r0 + 1, r1, r1 + 1);
      // Right half
      indices.push(r0 + 1, r1 + 1, r0 + 2);
      indices.push(r0 + 2, r1 + 1, r1 + 2);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

// ============================================================================
// PROCEDURAL CANVAS2D TEXTURE PAINTERS (512x512 - 1024x512)
// ============================================================================

function makeWarmPorcelainFloorTexture(THREE) {
  return makeCanvasTexture(THREE, 1024, 1024, (c, w, h) => {
    // Base warm matte pale-cream grout
    c.fillStyle = '#c8beab';
    c.fillRect(0, 0, w, h);

    // Running-bond elongated porcelain tiles (rows along Z, columns along X)
    const rows = 16;
    const cols = 6;
    const rh = h / rows;
    const cw = w / cols;
    const palette = ['#ece4d2', '#e8dfcc', '#efe8d8', '#e5dcc8', '#ede6d5', '#e9e1cf'];

    for (let r = 0; r < rows; r++) {
      const xShift = (r % 2) * (cw * 0.5);
      for (let col = -1; col <= cols; col++) {
        const tx = col * cw + xShift;
        const ty = r * rh;
        const idx = Math.abs((r * 7 + col * 13) % palette.length);
        const grad = c.createLinearGradient(tx, ty, tx + cw, ty + rh);
        grad.addColorStop(0, palette[idx]);
        grad.addColorStop(1, palette[(idx + 2) % palette.length]);
        c.fillStyle = grad;
        c.fillRect(tx + 2, ty + 2, cw - 4, rh - 4);

        // Subtle porcelain edge highlight & matte stone warmth
        c.fillStyle = 'rgba(255, 252, 245, 0.28)';
        c.fillRect(tx + 2, ty + 2, cw - 4, 2);
        c.fillStyle = 'rgba(182, 169, 146, 0.14)';
        c.fillRect(tx + 2, ty + rh - 4, cw - 4, 2);
      }
    }

    // Subtle fine mineral porcelain speckling (very restrained for clean matte finish)
    for (let i = 0; i < 900; i++) {
      const px = ((i * 397) % w);
      const py = ((i * 751) % h);
      c.fillStyle = i % 2 === 0 ? 'rgba(255,250,240,0.12)' : 'rgba(175,160,138,0.10)';
      c.fillRect(px, py, 3, 2);
    }
  }, { repeatX: 4.5, repeatY: 2.7 });
}

function makePlanterConcreteTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 512, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#96999b');
    g.addColorStop(0.18, '#8d9092');
    g.addColorStop(0.82, '#7e8184');
    g.addColorStop(1, '#686b6e');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);

    // Subtle troweled architectural concrete texture
    for (let i = 0; i < 1200; i++) {
      const x = (i * 193) % w;
      const y = (i * 317) % h;
      const r = 1 + (i % 3);
      c.fillStyle = i % 3 === 0 ? 'rgba(255,255,255,0.045)' : 'rgba(30,32,36,0.045)';
      c.fillRect(x, y, r * 3, r);
    }

    // Crisp architectural precast panel expansion grooves
    for (const gx of [128, 256, 384]) {
      c.fillStyle = 'rgba(42, 45, 49, 0.36)';
      c.fillRect(gx, 0, 2, h);
      c.fillStyle = 'rgba(220, 224, 228, 0.18)';
      c.fillRect(gx + 2, 0, 1, h);
    }
    // Subtle top shadow reveal below coping lip
    const topSh = c.createLinearGradient(0, 0, 0, 38);
    topSh.addColorStop(0, 'rgba(25, 28, 32, 0.28)');
    topSh.addColorStop(1, 'rgba(25, 28, 32, 0.0)');
    c.fillStyle = topSh;
    c.fillRect(0, 0, w, 38);
  }, { repeatX: 2, repeatY: 1 });
}

function makeMulchTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 512, (c, w, h) => {
    c.fillStyle = '#241c15';
    c.fillRect(0, 0, w, h);
    const tones = ['#32261b', '#1c150f', '#3f3022', '#2b2016', '#4a3827', '#17120d'];
    for (let i = 0; i < 1600; i++) {
      const x = (i * 227) % w;
      const y = (i * 419) % h;
      const bw = 6 + (i % 16);
      const bh = 3 + ((i * 3) % 7);
      c.save();
      c.translate(x, y);
      c.rotate(((i * 37) % 314) / 100);
      c.fillStyle = tones[i % tones.length];
      c.fillRect(-bw * 0.5, -bh * 0.5, bw, bh);
      c.restore();
    }
  }, { repeatX: 4, repeatY: 1 });
}

function makeTropicalLeafTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 512, (c, w, h) => {
    c.clearRect(0, 0, w, h);

    // Sculpted glossy tropical broadleaf silhouette (philodendron/aglaonema blade)
    c.save();
    c.beginPath();
    c.moveTo(w * 0.5, h * 0.98);
    c.bezierCurveTo(w * 0.14, h * 0.80, w * 0.06, h * 0.42, w * 0.28, h * 0.14);
    c.quadraticCurveTo(w * 0.44, h * 0.02, w * 0.50, h * 0.01);
    c.quadraticCurveTo(w * 0.56, h * 0.02, w * 0.72, h * 0.14);
    c.bezierCurveTo(w * 0.94, h * 0.42, w * 0.86, h * 0.80, w * 0.5, h * 0.98);
    c.closePath();

    // Rich botanical shading (tinted per-material so 3 lush greens share 1 texture!)
    const bladeGrad = c.createLinearGradient(0, h, 0, 0);
    bladeGrad.addColorStop(0, '#a6c49d');
    bladeGrad.addColorStop(0.35, '#d7ead0');
    bladeGrad.addColorStop(0.75, '#f2faee');
    bladeGrad.addColorStop(1, '#d9f0cb');
    c.fillStyle = bladeGrad;
    c.fill();
    c.clip();

    // Subtle darker leaf-half fold gradient for 3D depth
    const foldGrad = c.createLinearGradient(0, 0, w, 0);
    foldGrad.addColorStop(0, 'rgba(0, 28, 8, 0.18)');
    foldGrad.addColorStop(0.47, 'rgba(255, 255, 255, 0.12)');
    foldGrad.addColorStop(0.52, 'rgba(0, 28, 8, 0.14)');
    foldGrad.addColorStop(1, 'rgba(255, 255, 255, 0.08)');
    c.fillStyle = foldGrad;
    c.fillRect(0, 0, w, h);

    // Crisp central botanical midrib
    c.strokeStyle = 'rgba(245, 255, 232, 0.78)';
    c.lineWidth = 9;
    c.beginPath();
    c.moveTo(w * 0.5, h * 0.98);
    c.lineTo(w * 0.5, h * 0.06);
    c.stroke();

    // Curved lateral herringbone veins
    c.strokeStyle = 'rgba(235, 250, 220, 0.42)';
    c.lineWidth = 3.2;
    for (let v = 0; v < 9; v++) {
      const vy = h * (0.86 - v * 0.088);
      const span = w * (0.28 + Math.sin((v / 8) * Math.PI) * 0.16);
      for (const s of [-1, 1]) {
        c.beginPath();
        c.moveTo(w * 0.5, vy);
        c.quadraticCurveTo(w * 0.5 + s * span * 0.55, vy - 18, w * 0.5 + s * span, vy - 54);
        c.stroke();
      }
    }
    c.restore();
  });
}

function makeRecycleDecalTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 512, (c, w, h) => {
    c.clearRect(0, 0, w, h);

    // Vibrant eco-green Malaysian mall vertical recycling decal panel (matches POV-19 photo!)
    const padX = 56;
    const padY = 20;
    const bw = w - padX * 2;
    const bh = h - padY * 2;
    const rad = 24;

    c.beginPath();
    c.roundRect(padX, padY, bw, bh, rad);
    const bgG = c.createLinearGradient(0, padY, 0, padY + bh);
    bgG.addColorStop(0, '#62b337');
    bgG.addColorStop(0.55, '#4f9c2b');
    bgG.addColorStop(1, '#3d8220');
    c.fillStyle = bgG;
    c.fill();

    // Crisp subtle white inner border frame
    c.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    c.lineWidth = 5;
    c.beginPath();
    c.roundRect(padX + 12, padY + 12, bw - 24, bh - 24, 16);
    c.stroke();

    // Upper header badge ("RECYCLE • KITAR SEMULA")
    c.fillStyle = '#ffffff';
    c.beginPath();
    c.roundRect(padX + 26, padY + 26, bw - 52, 74, 10);
    c.fill();

    c.fillStyle = '#2d6e18';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '900 34px "Montserrat", "Inter", sans-serif';
    c.fillText('RECYCLE', w * 0.5, padY + 52);
    c.font = '700 17px "Inter", sans-serif';
    c.fillStyle = '#3f8424';
    c.fillText('KITAR SEMULA', w * 0.5, padY + 82);

    // Three clean white mini-icons row (bottle, can, paper)
    c.fillStyle = 'rgba(255, 255, 255, 0.92)';
    // Bottle
    c.fillRect(w * 0.5 - 104, padY + 132, 24, 42);
    c.fillRect(w * 0.5 - 97, padY + 118, 10, 14);
    // Can
    c.fillRect(w * 0.5 - 14, padY + 128, 28, 46);
    // Paper sheet
    c.fillRect(w * 0.5 + 78, padY + 122, 30, 52);
    c.fillStyle = '#4f9c2b';
    c.fillRect(w * 0.5 + 83, padY + 134, 20, 4);
    c.fillRect(w * 0.5 + 83, padY + 146, 20, 4);
    c.fillRect(w * 0.5 + 83, padY + 158, 14, 4);

    // Bold crisp white 3-arrow chasing Mobius recycling emblem!
    const cx = w * 0.5;
    const cy = padY + 320;
    const R = 86;
    c.save();
    c.translate(cx, cy);
    for (let k = 0; k < 3; k++) {
      c.save();
      c.rotate((k * Math.PI * 2) / 3);
      // Thick chasing shaft + triangular arrowhead
      c.fillStyle = '#ffffff';
      c.beginPath();
      c.moveTo(-48, -R + 12);
      c.lineTo(18, -R + 12);
      c.lineTo(18, -R - 10);
      c.lineTo(54, -R + 24);
      c.lineTo(18, -R + 58);
      c.lineTo(18, -R + 36);
      c.lineTo(-34, -R + 36);
      c.closePath();
      c.fill();
      c.restore();
    }
    c.restore();

    // Bottom legend
    c.fillStyle = 'rgba(255, 255, 255, 0.92)';
    c.font = '700 18px "Inter", sans-serif';
    c.textAlign = 'center';
    c.fillText('PAPER  •  PLASTIC  •  CANS', w * 0.5, padY + bh - 34);
  });
}

function makeRadialAoTexture(THREE) {
  return makeCanvasTexture(THREE, 256, 256, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    const g = c.createRadialGradient(w * 0.5, h * 0.5, w * 0.14, w * 0.5, h * 0.5, w * 0.49);
    g.addColorStop(0, 'rgba(18, 16, 13, 0.62)');
    g.addColorStop(0.55, 'rgba(22, 19, 15, 0.28)');
    g.addColorStop(1, 'rgba(22, 19, 15, 0.0)');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
  });
}

function makeLinearAoTexture(THREE) {
  return makeCanvasTexture(THREE, 256, 128, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, 'rgba(18, 16, 13, 0.0)');
    g.addColorStop(0.5, 'rgba(18, 16, 13, 0.44)');
    g.addColorStop(1, 'rgba(18, 16, 13, 0.0)');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
  });
}

function makeFloorSheenTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 256, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, 'rgba(255, 246, 224, 0.0)');
    g.addColorStop(0.24, 'rgba(255, 248, 228, 0.24)');
    g.addColorStop(0.5, 'rgba(255, 250, 236, 0.34)');
    g.addColorStop(0.76, 'rgba(255, 248, 228, 0.24)');
    g.addColorStop(1, 'rgba(255, 246, 224, 0.0)');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
  });
}

function makeCeilingPlasterTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 512, (c, w, h) => {
    // Warm matte architectural white plaster with indirect warm LED cove glow washing both side edges!
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.0, '#fffbf0');
    g.addColorStop(0.09, '#f6efe0');
    g.addColorStop(0.28, '#eae4d8');
    g.addColorStop(0.50, '#e5dfd3');
    g.addColorStop(0.72, '#eae4d8');
    g.addColorStop(0.91, '#f6efe0');
    g.addColorStop(1.0, '#fffbf0');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);

    // Subtle centered sprinkler / pin-dot architectural details along centerline
    for (const sx of [128, 384]) {
      c.fillStyle = '#c4beb2';
      c.beginPath();
      c.arc(sx, h * 0.5, 4.5, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#8b867d';
      c.beginPath();
      c.arc(sx, h * 0.5, 2.2, 0, Math.PI * 2);
      c.fill();
    }
  }, { repeatX: 2, repeatY: 1 });
}

function makeHpFasciaTexture(THREE) {
  return makeCanvasTexture(THREE, 1024, 256, (c, w, h) => {
    // Signature glossy HP Experience Store cyan-blue architectural fascia
    const bg = c.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#006ca8');
    bg.addColorStop(0.45, '#0096d6');
    bg.addColorStop(1, '#0075b4');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    // Subtle upper metallic reflection sheen
    const sheen = c.createLinearGradient(0, 0, 0, h * 0.55);
    sheen.addColorStop(0, 'rgba(255, 255, 255, 0.20)');
    sheen.addColorStop(1, 'rgba(255, 255, 255, 0.0)');
    c.fillStyle = sheen;
    c.fillRect(0, 0, w, h * 0.55);

    // Crisp bottom satin-aluminum trim hairline
    c.fillStyle = '#d8eefb';
    c.fillRect(0, h - 10, w, 10);

    // Iconic white HP circle badge + bold title positioned cleanly in the visible eastern portal half (u=0.58..0.96 -> sx=0..19%!)
    for (const bx of [190, 675]) {
      c.fillStyle = '#ffffff';
      c.beginPath();
      c.arc(bx, h * 0.5, 58, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#0096d6';
      c.font = 'italic 900 66px "Montserrat", "Inter", sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText('hp', bx - 2, h * 0.5 + 4);
    }

    c.fillStyle = '#ffffff';
    c.textAlign = 'left';
    c.textBaseline = 'middle';
    c.font = '800 42px "Montserrat", "Inter", sans-serif';
    c.fillText('HP STORE', 752, h * 0.42);
    c.fillStyle = '#d4f1ff';
    c.font = '700 22px "Inter", sans-serif';
    c.fillText('EXPERIENCE  •  AI PC', 752, h * 0.70);
    c.fillStyle = '#ffffff';
    c.font = '800 44px "Montserrat", "Inter", sans-serif';
    c.fillText('HP EXPERIENCE', 268, h * 0.50);
  });
}

function makeHpBackwallTexture(THREE) {
  return makeCanvasTexture(THREE, 1024, 512, (c, w, h) => {
    // Crisp pure-white illuminated showroom backdrop
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#f4f8fc');
    bg.addColorStop(0.65, '#e8f0f8');
    bg.addColorStop(1, '#dce6f2');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    // Signature blue HP step-and-repeat brand roundel wall across upper frieze (matches photo!)
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 10; col++) {
        const rx = 52 + col * 100 + (row % 2) * 50;
        const ry = 42 + row * 64;
        c.fillStyle = '#0088cc';
        c.beginPath();
        c.arc(rx, ry, 20, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = '#ffffff';
        c.font = 'italic 900 20px "Montserrat", "Inter", sans-serif';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText('hp', rx - 1, ry + 1);
      }
    }

    // Two sleek dark-navy glowing HP campaign display panels (right panel sits dead-center in POV-19 visible slice u=0.66..0.98!)
    const panels = [
      { sx: 48, sw: 540 },
      { sx: 642, sw: 356 }
    ];
    for (const p of panels) {
      const sy = 144;
      const sh = 216;
      const screenG = c.createLinearGradient(p.sx, sy, p.sx + p.sw, sy + sh);
      screenG.addColorStop(0, '#0f172a');
      screenG.addColorStop(0.5, '#1e2b58');
      screenG.addColorStop(1, '#0c1b3a');
      c.fillStyle = screenG;
      c.fillRect(p.sx, sy, p.sw, sh);
      c.strokeStyle = '#38bdf8';
      c.lineWidth = 3.5;
      c.strokeRect(p.sx, sy, p.sw, sh);

      const aura = c.createRadialGradient(p.sx + p.sw * 0.62, sy + sh * 0.52, 12, p.sx + p.sw * 0.62, sy + sh * 0.52, p.sw * 0.42);
      aura.addColorStop(0, 'rgba(96, 165, 250, 0.62)');
      aura.addColorStop(0.55, 'rgba(59, 130, 246, 0.22)');
      aura.addColorStop(1, 'rgba(15, 23, 42, 0.0)');
      c.fillStyle = aura;
      c.fillRect(p.sx, sy, p.sw, sh);

      // Tilted glowing aluminum HP laptop illustration inside screen
      c.save();
      c.translate(p.sx + p.sw * 0.64, sy + sh * 0.52);
      c.rotate(-0.14);
      const lw = p.sw * 0.34;
      const lh = sh * 0.44;
      c.fillStyle = '#e2e8f0';
      c.fillRect(-lw * 0.6, -lh * 0.6, lw, lh);
      const lapG = c.createLinearGradient(-lw * 0.55, -lh * 0.55, lw * 0.4, lh * 0.4);
      lapG.addColorStop(0, '#38bdf8');
      lapG.addColorStop(0.5, '#6366f1');
      lapG.addColorStop(1, '#1d4ed8');
      c.fillStyle = lapG;
      c.fillRect(-lw * 0.55, -lh * 0.52, lw * 0.9, lh * 0.84);
      c.fillStyle = '#cbd5e1';
      c.beginPath();
      c.moveTo(-lw * 0.6, lh * 0.4);
      c.lineTo(lw * 0.4, lh * 0.4);
      c.lineTo(lw * 0.65, lh * 0.64);
      c.lineTo(-lw * 0.42, lh * 0.64);
      c.closePath();
      c.fill();
      c.restore();

      // White HP badge + campaign title on left of dark display
      c.fillStyle = '#ffffff';
      c.beginPath();
      c.arc(p.sx + 54, sy + 64, 22, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#1d4ed8';
      c.font = 'italic 900 24px "Montserrat", "Inter", sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText('hp', p.sx + 53, sy + 66);

      c.fillStyle = '#ffffff';
      c.textAlign = 'left';
      c.font = '800 24px "Montserrat", "Inter", sans-serif';
      c.fillText('OmniBook', p.sx + 28, sy + 124);
      c.fillStyle = '#93c5fd';
      c.font = '600 15px "Inter", sans-serif';
      c.fillText('NEXT-GEN AI PC', p.sx + 28, sy + 154);
    }

    // Lower white showcase wall & subtle shelving strip
    c.fillStyle = '#edf2f7';
    c.fillRect(0, 380, w, 132);
    c.fillStyle = '#cbd5e1';
    c.fillRect(0, 380, w, 5);
  });
}

function makeHpScreenTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 256, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#0284c7');
    g.addColorStop(0.5, '#2563eb');
    g.addColorStop(1, '#312e81');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);

    // Luminous modern Windows/HP curved abstract light ribbon
    const glow = c.createRadialGradient(w * 0.5, h * 0.48, 12, w * 0.5, h * 0.48, 190);
    glow.addColorStop(0, 'rgba(186, 230, 253, 0.92)');
    glow.addColorStop(0.45, 'rgba(56, 189, 248, 0.48)');
    glow.addColorStop(1, 'rgba(30, 58, 138, 0.0)');
    c.fillStyle = glow;
    c.fillRect(0, 0, w, h);

    // Sleek taskbar
    c.fillStyle = 'rgba(15, 23, 42, 0.65)';
    c.fillRect(0, h - 22, w, 22);
    c.fillStyle = '#38bdf8';
    c.fillRect(w * 0.44, h - 16, 12, 10);
    c.fillStyle = '#ffffff';
    c.fillRect(w * 0.48, h - 16, 12, 10);
    c.fillRect(w * 0.52, h - 16, 12, 10);
  });
}

function makeHpCounterApronTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 256, (c, w, h) => {
    c.fillStyle = '#f8fafc';
    c.fillRect(0, 0, w, h);
    // Warm pale-oak vertical timber side panel strip
    c.fillStyle = '#d3b289';
    c.fillRect(0, 0, 148, h);
    c.fillStyle = '#c09c70';
    c.fillRect(148, 0, 6, h);
    // Crisp white HP emblem on timber counter front
    c.fillStyle = '#ffffff';
    c.beginPath();
    c.arc(74, h * 0.52, 42, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#c09c70';
    c.font = 'italic 900 46px "Montserrat", "Inter", sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('hp', 73, h * 0.54);
    // Stacked blue/white HP boxes graphic inside lower shelf niche
    c.fillStyle = '#e2e8f0';
    c.fillRect(184, 34, 296, 188);
    c.fillStyle = '#0284c7';
    c.fillRect(204, 58, 124, 140);
    c.fillStyle = '#ffffff';
    c.fillRect(216, 72, 100, 64);
    c.fillStyle = '#0369a1';
    c.fillRect(344, 88, 118, 110);
    c.fillStyle = '#bae6fd';
    c.fillRect(356, 102, 94, 48);
  });
}

function makeOpticalInteriorTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 512, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#ffffff');
    bg.addColorStop(0.65, '#f2f4f7');
    bg.addColorStop(1, '#dfe3e8');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    // Illuminated vertical display bays with clean eyewear shelves
    for (let b = 0; b < 3; b++) {
      const bx = 26 + b * 158;
      c.fillStyle = '#ffffff';
      c.fillRect(bx, 48, 138, 300);
      c.strokeStyle = '#cbd5e1';
      c.lineWidth = 4;
      c.strokeRect(bx, 48, 138, 300);
      for (let s = 0; s < 5; s++) {
        const sy = 96 + s * 48;
        c.fillStyle = '#e2e8f0';
        c.fillRect(bx + 10, sy, 118, 4);
        // Subtle minimal eyewear silhouettes
        c.fillStyle = '#334155';
        c.fillRect(bx + 24, sy - 10, 26, 8);
        c.fillRect(bx + 76, sy - 10, 26, 8);
      }
    }
    // Sleek white display counter at bottom
    c.fillStyle = '#f8fafc';
    c.fillRect(0, 368, w, 144);
    c.fillStyle = '#cbd5e1';
    c.fillRect(0, 368, w, 6);
  });
}

function makeLeftGreenBayTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 512, (c, w, h) => {
    // Deep forest-green fascia header + warm golden glowing interior
    c.fillStyle = '#184b2c';
    c.fillRect(0, 0, w, 118);
    c.fillStyle = '#fef08a';
    c.font = '800 44px "Cormorant Garamond", Georgia, serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('TEA & PATISSERIE', w * 0.5, 62);

    const g = c.createRadialGradient(w * 0.5, 290, 20, w * 0.5, 290, 250);
    g.addColorStop(0, '#fff7dc');
    g.addColorStop(0.5, '#f2cc84');
    g.addColorStop(1, '#9a6830');
    c.fillStyle = g;
    c.fillRect(0, 118, w, h - 118);

    // Warm shelving & counter glow
    c.fillStyle = 'rgba(74, 44, 18, 0.42)';
    c.fillRect(0, 370, w, 142);
    c.fillStyle = '#fde68a';
    c.fillRect(0, 366, w, 8);
  });
}

function makeChinese36FasciaTexture(THREE) {
  return makeCanvasTexture(THREE, 1024, 256, (c, w, h) => {
    // Upper matte sage-emerald fascia band (exact match to POV-19 right foreground!)
    const topG = c.createLinearGradient(0, 0, 0, 104);
    topG.addColorStop(0, '#2e6e48');
    topG.addColorStop(1, '#235939');
    c.fillStyle = topG;
    c.fillRect(0, 0, w, 104);

    // Dark charcoal recessed backlit signbox below green eave
    c.fillStyle = '#202226';
    c.fillRect(0, 104, w, 152);
    c.fillStyle = '#d4af37';
    c.fillRect(0, 102, w, 5);
    c.fillRect(0, h - 6, w, 6);

    // Bold glowing golden-yellow '36' + Chinese lettering positioned squarely in the visible right-foreground fascia (u=0.05..0.42 -> sx=81..98%!)
    for (const cx of [255, 740]) {
      // Soft golden halo behind '36'
      const halo = c.createRadialGradient(cx, 178, 8, cx, 178, 92);
      halo.addColorStop(0, 'rgba(254, 240, 138, 0.42)');
      halo.addColorStop(1, 'rgba(254, 240, 138, 0.0)');
      c.fillStyle = halo;
      c.fillRect(cx - 120, 106, 240, 144);

      c.fillStyle = '#facc15';
      c.font = '900 108px "Montserrat", "Inter", sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText('36', cx, 184);

      c.fillStyle = '#fef9c3';
      c.font = '800 32px "Noto Serif SC", "Microsoft YaHei", sans-serif';
      c.textAlign = 'right';
      c.fillText('東城', cx - 78, 178);

      c.textAlign = 'left';
      c.font = '800 34px "Montserrat", "Inter", sans-serif';
      c.fillText('YITING', cx + 76, 176);
      c.fillStyle = '#d1fae5';
      c.font = '600 16px "Inter", sans-serif';
      c.fillText('CHINESE CUISINE', cx + 78, 208);
    }
  });
}

function makeChinese36LatticeTexture(THREE) {
  return makeCanvasTexture(THREE, 1024, 512, (c, w, h) => {
    // Upper glowing warm-cream shoji/amber lattice band (y = 0..178)
    const upG = c.createLinearGradient(0, 0, 0, 182);
    upG.addColorStop(0, '#fff4d6');
    upG.addColorStop(0.55, '#f6e1b2');
    upG.addColorStop(1, '#e8c882');
    c.fillStyle = upG;
    c.fillRect(0, 0, w, 182);

    // Lower warm amber Chinese restaurant dining interior behind gilded screen
    const dnG = c.createRadialGradient(w * 0.5, 340, 30, w * 0.5, 340, 420);
    dnG.addColorStop(0, '#ffd891');
    dnG.addColorStop(0.55, '#9d6229');
    dnG.addColorStop(1, '#361f10');
    c.fillStyle = dnG;
    c.fillRect(0, 182, w, h - 182);

    // Crisp gilded geometric diamond/octagon Chinese wood-lattice fretwork across upper transom!
    c.strokeStyle = '#6f4e18';
    c.lineWidth = 7;
    const cell = 64;
    for (let x = -cell; x <= w + cell; x += cell) {
      c.beginPath();
      c.moveTo(x, 0);
      c.lineTo(x + 182, 182);
      c.stroke();
      c.beginPath();
      c.moveTo(x + 182, 0);
      c.lineTo(x, 182);
      c.stroke();
    }
    // Gold highlight stroke along lattice ribs
    c.strokeStyle = '#d4a63f';
    c.lineWidth = 2.5;
    for (let x = -cell; x <= w + cell; x += cell) {
      c.beginPath();
      c.moveTo(x, 0);
      c.lineTo(x + 182, 182);
      c.stroke();
      c.beginPath();
      c.moveTo(x + 182, 0);
      c.lineTo(x, 182);
      c.stroke();
    }

    // Ornate gilded vertical framing mullions & horizontal transom beam
    c.fillStyle = '#b98b2c';
    c.fillRect(0, 172, w, 18);
    c.fillStyle = '#e5be5c';
    c.fillRect(0, 175, w, 4);

    for (let b = 0; b <= 4; b++) {
      const bx = b * (w / 4);
      c.fillStyle = '#8d651d';
      c.fillRect(bx - 12, 0, 24, h);
      c.fillStyle = '#d8ae46';
      c.fillRect(bx - 6, 0, 12, h);
    }

    // Emerald-green booth & warm walnut dado along lower 100px
    c.fillStyle = '#185431';
    c.fillRect(0, 412, w, 100);
    c.fillStyle = '#d4af37';
    c.fillRect(0, 408, w, 6);
  });
}

function makeVivoFasciaTexture(THREE) {
  return makeCanvasTexture(THREE, 1024, 256, (c, w, h) => {
    // Sleek cool pale-silver/white brushed aluminum architectural fascia (exact match to POV-19!)
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#c6cdd6');
    bg.addColorStop(0.5, '#d6dce3');
    bg.addColorStop(1, '#bcc4ce');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    // Subtle crisp dark reveal hairline top & bottom
    c.fillStyle = '#64748b';
    c.fillRect(0, 0, w, 6);
    c.fillRect(0, h - 8, w, 8);

    // Luminous crisp white backlit 'vivo' lowercase rounded brand wordmark!
    const drawVivoWord = (cx, cy, scale) => {
      c.save();
      c.translate(cx, cy);
      c.scale(scale, scale);
      c.shadowColor = 'rgba(255, 255, 255, 0.85)';
      c.shadowBlur = 18;
      c.fillStyle = '#ffffff';
      c.font = '800 96px "Montserrat", "Inter", sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText('vivo', 0, 0);
      c.restore();
    };
    drawVivoWord(w * 0.5, h * 0.52, 1.08);
  });
}

function makeVivoInteriorTexture(THREE) {
  return makeCanvasTexture(THREE, 1024, 512, (c, w, h) => {
    // Ultra-bright sunlit pure-white minimalist smartphone flagship showroom
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#ffffff');
    bg.addColorStop(0.7, '#f5f8fc');
    bg.addColorStop(1, '#e6edf6');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    // Signature vivo royal-blue LED architectural cornice strip
    c.fillStyle = '#2563eb';
    c.fillRect(0, 26, w, 8);
    const blueWash = c.createLinearGradient(0, 34, 0, 74);
    blueWash.addColorStop(0, 'rgba(59, 130, 246, 0.35)');
    blueWash.addColorStop(1, 'rgba(59, 130, 246, 0.0)');
    c.fillStyle = blueWash;
    c.fillRect(0, 34, w, 40);

    // Left sunlit white feature wall w/ vivo X200 Pro display poster
    c.fillStyle = '#eff6ff';
    c.fillRect(42, 74, 410, 244);
    c.strokeStyle = '#bfdbfe';
    c.lineWidth = 4;
    c.strokeRect(42, 74, 410, 244);
    const p1 = c.createLinearGradient(58, 90, 436, 302);
    p1.addColorStop(0, '#dbeafe');
    p1.addColorStop(1, '#93c5fd');
    c.fillStyle = p1;
    c.fillRect(58, 90, 378, 212);
    c.fillStyle = '#1e3a8a';
    c.font = '800 38px "Montserrat", "Inter", sans-serif';
    c.textAlign = 'center';
    c.fillText('vivo X200 Pro', 247, 178);
    c.font = '600 20px "Inter", sans-serif';
    c.fillStyle = '#1d4ed8';
    c.fillText('ZEISS Telephoto Flagship', 247, 224);

    // Right vibrant magenta-pink/purple smartphone promo lightwall (matches POV-19 photo!)
    const p2 = c.createLinearGradient(492, 74, 980, 336);
    p2.addColorStop(0, '#ec4899');
    p2.addColorStop(0.55, '#db2777');
    p2.addColorStop(1, '#7c3aed');
    c.fillStyle = p2;
    c.fillRect(492, 74, 488, 256);
    c.fillStyle = '#ffffff';
    c.font = '900 44px "Montserrat", "Inter", sans-serif';
    c.textAlign = 'center';
    c.fillText('V50  PORTRAIT', 736, 178);
    c.fillStyle = '#fbcfe8';
    c.font = '700 22px "Inter", sans-serif';
    c.fillText('AURA LIGHT  •  EXPERIENCE NOW', 736, 226);

    // Crisp minimalist white counter zone at bottom
    c.fillStyle = '#f8fafc';
    c.fillRect(0, 344, w, 168);
    c.fillStyle = '#cbd5e1';
    c.fillRect(0, 344, w, 6);
  });
}

function makeGoldBayTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 512, (c, w, h) => {
    const g = c.createRadialGradient(w * 0.5, 220, 20, w * 0.5, 240, 280);
    g.addColorStop(0, '#fff9e6');
    g.addColorStop(0.45, '#fde4a6');
    g.addColorStop(1, '#c89b4e');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);

    // Warm luxury champagne header fascia
    c.fillStyle = '#a37b36';
    c.fillRect(0, 0, w, 88);
    c.fillStyle = '#fffbeb';
    c.font = '800 34px "Cormorant Garamond", Georgia, serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('GOLD & BOUTIQUE', w * 0.5, 44);

    // Illuminated showcase vitrines
    c.strokeStyle = '#fffbeb';
    c.lineWidth = 4;
    c.strokeRect(36, 124, 204, 240);
    c.strokeRect(272, 124, 204, 240);
  });
}

function makePromenadeLgSignTexture(THREE) {
  return makeCanvasTexture(THREE, 1024, 192, (c, w, h) => {
    // Authentic 1 Utama Promenade muted slate-blue directional wayfinding blade
    c.fillStyle = '#4f6c88';
    c.fillRect(0, 0, w, h);

    // Subtle brushed-aluminum edge reveal
    c.strokeStyle = '#9bb0c4';
    c.lineWidth = 6;
    c.strokeRect(3, 3, w - 6, h - 6);

    // Left 'PROMENADE LG' darker slate-blue badge box
    c.fillStyle = '#364f69';
    c.beginPath();
    c.roundRect(14, 14, 224, h - 28, 12);
    c.fill();

    // Signature Promenade wave emblem
    c.strokeStyle = '#bae6fd';
    c.lineWidth = 5;
    c.beginPath();
    c.moveTo(82, 42);
    c.quadraticCurveTo(104, 24, 126, 42);
    c.quadraticCurveTo(148, 60, 170, 42);
    c.stroke();

    c.fillStyle = '#dbeafe';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '700 22px "Montserrat", "Inter", sans-serif';
    c.fillText('PROMENADE', 126, 76);

    c.fillStyle = '#ffffff';
    c.font = '900 58px "Montserrat", "Inter", sans-serif';
    c.fillText('LG', 126, 134);

    // Right directional panels with crisp vertical divider
    c.fillStyle = '#3c5671';
    c.beginPath();
    c.roundRect(254, 16, 366, h - 32, 10);
    c.fill();
    c.beginPath();
    c.roundRect(634, 16, 374, h - 32, 10);
    c.fill();

    c.fillStyle = '#ffffff';
    c.textAlign = 'left';
    c.font = '700 28px "Inter", sans-serif';
    c.fillText('←  Toilet  •  Lift', 278, 66);
    c.fillStyle = '#e0f2fe';
    c.font = '600 24px "Inter", sans-serif';
    c.fillText('←  1 Utama E  •  Centre Court', 278, 126);

    c.fillStyle = '#ffffff';
    c.font = '700 28px "Inter", sans-serif';
    c.fillText('↑  Rainforest  •  The Oval', 658, 66);
    c.fillStyle = '#e0f2fe';
    c.font = '600 24px "Inter", sans-serif';
    c.fillText('→  One World  •  MRT', 658, 126);
  });
}

// ============================================================================
// MAIN MODULE BUILDER
// ============================================================================

export function build(ctx) {
  const { THREE, group, FLOORS } = ctx;
  const floorY = (FLOORS && FLOORS[0] && typeof FLOORS[0].y === 'number') ? FLOORS[0].y : 0;

  const root = new THREE.Group();
  root.name = 'POV19_LGPromenadeHero';
  group.add(root);

  function addMesh(geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, parent = root) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (rx || ry || rz) m.rotation.set(rx, ry, rz);
    m.castShadow = false;
    m.receiveShadow = false;
    parent.add(m);
    return m;
  }

  // ==========================================================================
  // SHARED CALIBRATED PBR MATERIALS (pure MeshStandardMaterial, zero transmission!)
  // ==========================================================================
  const floorTex = makeWarmPorcelainFloorTexture(THREE);
  const floorMat = new THREE.MeshStandardMaterial({
    map: floorTex,
    roughness: 0.36,
    metalness: 0.03,
    envMapIntensity: 0.48
  });
  const stepTileMat = new THREE.MeshStandardMaterial({
    color: '#eae2d0',
    roughness: 0.40,
    metalness: 0.02
  });
  const nosingMat = new THREE.MeshStandardMaterial({
    color: '#4e5258',
    roughness: 0.34,
    metalness: 0.65
  });

  const planterConcreteTex = makePlanterConcreteTexture(THREE);
  const planterBodyMat = new THREE.MeshStandardMaterial({
    map: planterConcreteTex,
    roughness: 0.62,
    metalness: 0.04
  });
  const planterCopingMat = new THREE.MeshStandardMaterial({
    color: '#a3a5a7',
    roughness: 0.46,
    metalness: 0.08
  });
  const kickPlinthMat = new THREE.MeshStandardMaterial({
    color: '#3c4045',
    roughness: 0.64,
    metalness: 0.14
  });
  const mulchTex = makeMulchTexture(THREE);
  const mulchMat = new THREE.MeshStandardMaterial({
    map: mulchTex,
    roughness: 0.96,
    metalness: 0.0
  });

  const brushedSteelMat = new THREE.MeshStandardMaterial({
    color: '#d8dde2',
    roughness: 0.22,
    metalness: 0.86
  });
  const darkBinPlinthMat = new THREE.MeshStandardMaterial({
    color: '#1e2126',
    roughness: 0.58,
    metalness: 0.22
  });
  const binVoidMat = new THREE.MeshStandardMaterial({
    color: '#101215',
    roughness: 0.85,
    metalness: 0.05
  });

  // 3 rich tropical foliage tones sharing 1 crisp veined alpha-cutout broadleaf texture
  const leafTex = makeTropicalLeafTexture(THREE);
  const leafDarkMat = new THREE.MeshStandardMaterial({
    map: leafTex,
    color: '#1e5428',
    alphaTest: 0.42,
    roughness: 0.44,
    metalness: 0.02,
    side: THREE.DoubleSide
  });
  const leafMidMat = new THREE.MeshStandardMaterial({
    map: leafTex,
    color: '#307536',
    alphaTest: 0.42,
    roughness: 0.40,
    metalness: 0.02,
    side: THREE.DoubleSide
  });
  const leafBrightMat = new THREE.MeshStandardMaterial({
    map: leafTex,
    color: '#529940',
    alphaTest: 0.42,
    roughness: 0.38,
    metalness: 0.02,
    side: THREE.DoubleSide
  });
  const leafMats = [leafDarkMat, leafMidMat, leafBrightMat];

  // Ceiling, cove & dark charcoal louvered soffit materials
  const ceilPlasterTex = makeCeilingPlasterTexture(THREE);
  const ceilPlasterMat = new THREE.MeshStandardMaterial({
    map: ceilPlasterTex,
    color: '#f5f1e8',
    emissive: '#fff4df',
    emissiveIntensity: 0.18,
    roughness: 0.70,
    metalness: 0.02
  });
  const whiteBulkheadMat = new THREE.MeshStandardMaterial({
    color: '#eeeae0',
    emissive: '#fff5e4',
    emissiveIntensity: 0.12,
    roughness: 0.65,
    metalness: 0.02
  });
  const warmLedCoveMat = new THREE.MeshStandardMaterial({
    color: '#fffef8',
    emissive: '#fff3d4',
    emissiveIntensity: 1.55,
    roughness: 0.15,
    metalness: 0.0
  });
  const louverBackingMat = new THREE.MeshStandardMaterial({
    color: '#181b20',
    roughness: 0.72,
    metalness: 0.18
  });
  const louverSlatMat = new THREE.MeshStandardMaterial({
    color: '#323740',
    roughness: 0.34,
    metalness: 0.56
  });

  // Architectural storefront frame & interior materials
  const hpBlueMat = new THREE.MeshStandardMaterial({
    color: '#0082c4',
    roughness: 0.28,
    metalness: 0.22
  });
  const matteBlackMat = new THREE.MeshStandardMaterial({
    color: '#17191e',
    roughness: 0.42,
    metalness: 0.34
  });
  const crispWhiteMat = new THREE.MeshStandardMaterial({
    color: '#f8fafc',
    emissive: '#eef6ff',
    emissiveIntensity: 0.22,
    roughness: 0.36,
    metalness: 0.04
  });
  const brightShowroomCeilMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#eef8ff',
    emissiveIntensity: 1.28,
    roughness: 0.20
  });
  const warmTimberMat = new THREE.MeshStandardMaterial({
    color: '#c8a276',
    roughness: 0.52,
    metalness: 0.04
  });
  const greenFasciaMat = new THREE.MeshStandardMaterial({
    color: '#2c6b46',
    roughness: 0.44,
    metalness: 0.08
  });
  const gildedWoodMat = new THREE.MeshStandardMaterial({
    color: '#c49635',
    roughness: 0.30,
    metalness: 0.68
  });
  const silverFrameMat = new THREE.MeshStandardMaterial({
    color: '#cfd6de',
    roughness: 0.28,
    metalness: 0.74
  });
  const clearGlassMat = new THREE.MeshStandardMaterial({
    color: '#dff2ff',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.18,
    depthWrite: false
  });

  // ==========================================================================
  // 1. WARM MATTE PALE-CREAM RUNNING-BOND PORCELAIN FLOOR OVERLAY + STEPPED AISLES
  //    Strictly at floorY + 0.028 (above y + 0.022 planar Reflector -> ZERO Z-fight!)
  // ==========================================================================
  {
    const floorOverlay = addMesh(
      new THREE.PlaneGeometry(18.4, 11.0),
      floorMat,
      -20.8,
      floorY + 0.028,
      0.3,
      -Math.PI / 2,
      0,
      0
    );
    floorOverlay.receiveShadow = true;

    // Soft warm overhead LED bounce sheen down the central walkway
    const sheenMat = new THREE.MeshStandardMaterial({
      map: makeFloorSheenTexture(THREE),
      color: '#fff8ea',
      emissive: '#fff2d2',
      emissiveIntensity: 0.22,
      transparent: true,
      opacity: 0.30,
      roughness: 0.25,
      depthWrite: false
    });
    const sheenMesh = addMesh(
      new THREE.PlaneGeometry(15.2, 4.15),
      sheenMat,
      -22.2,
      floorY + 0.0295,
      0.3,
      -Math.PI / 2,
      0,
      0
    );
    sheenMesh.renderOrder = 3;
    sheenMesh.userData.noMerge = true;

    // Stepped side aisles (3 crisp tiled risers w/ metallic nosing strips on BOTH sides!)
    const aisleSpecs = [
      { zMin: -4.85, zMax: -2.78 },
      { zMin: 3.38, zMax: 5.45 }
    ];
    for (const a of aisleSpecs) {
      const aw = a.zMax - a.zMin;
      const az = (a.zMin + a.zMax) * 0.5;
      // 3 ascending foreground steps right beside the HP / 36 Chinese transition
      for (let s = 0; s < 3; s++) {
        const stepH = (s + 1) * 0.105;
        const sx = -22.25 + s * 0.36;
        addMesh(new THREE.BoxGeometry(0.38, stepH, aw), stepTileMat, sx, floorY + 0.028 + stepH * 0.5, az);
        addMesh(new THREE.BoxGeometry(0.035, 0.016, aw), nosingMat, sx - 0.18, floorY + 0.028 + stepH + 0.002, az);
      }
      // Elevated side aisle promenade landing running beside Optical & vivo bays
      const landH = 0.315;
      const landLen = 7.35;
      addMesh(new THREE.BoxGeometry(landLen, landH, aw), stepTileMat, -17.7, floorY + 0.028 + landH * 0.5, az);
      // 2 descending steps at far east end back into central escalator hall
      for (let s = 0; s < 2; s++) {
        const stepH = (2 - s) * 0.105;
        const sx = -13.85 + s * 0.36;
        addMesh(new THREE.BoxGeometry(0.38, stepH, aw), stepTileMat, sx, floorY + 0.028 + stepH * 0.5, az);
        addMesh(new THREE.BoxGeometry(0.035, 0.016, aw), nosingMat, sx + 0.18, floorY + 0.028 + stepH + 0.002, az);
      }
    }
  }

  // ==========================================================================
  // 2. TWO SYMMETRICAL RAISED MATTE-GREY LINEAR PLANTER WALLS + DENSE 3D
  //    TROPICAL BROADLEAF FOLIAGE + BRUSHED STAINLESS TOP-RIM HANDRAILS
  //    Cleanly encases legacy zone-promenade.js planters (x=-26.0..-19.2,
  //    z=-2.4/+3.0, old rail y=0.96, z=-2.04/+2.64) with ZERO clipping!
  // ==========================================================================
  {
    const pxMin = -26.06;
    const pxMax = -18.20;
    const pLen = pxMax - pxMin; // 7.86m
    const pCx = (pxMin + pxMax) * 0.5; // -22.13
    const pW = 0.84;
    const copingY = floorY + 1.005; // cleanly >= 0.986m old rail top!

    const linearAoMat = new THREE.MeshBasicMaterial({
      map: makeLinearAoTexture(THREE),
      transparent: true,
      opacity: 0.78,
      depthWrite: false
    });

    // Shared curved 3D tropical broadleaf geometries (3 scales for natural organic layering!)
    const leafGeoLg = createArchedBroadleafGeo(THREE, 0.48, 0.165, 0.12, 0.020);
    const leafGeoMd = createArchedBroadleafGeo(THREE, 0.38, 0.135, 0.09, 0.016);
    const leafGeoSm = createArchedBroadleafGeo(THREE, 0.28, 0.105, 0.06, 0.012);
    const leafGeos = [leafGeoLg, leafGeoMd, leafGeoSm];

    const railPostGeo = new THREE.CylinderGeometry(0.017, 0.017, 0.155, 10);
    const railFlangeGeo = new THREE.CylinderGeometry(0.042, 0.046, 0.014, 12);
    const railElbowGeo = new THREE.TorusGeometry(0.055, 0.024, 8, 12, Math.PI * 0.5);
    const railReturnStubGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.095, 10);

    const planters = [
      { zCenter: -2.36, innerSign: +1 }, // Left (North): z ∈ [-2.78, -1.94], inner edge -1.94
      { zCenter: +2.96, innerSign: -1 }  // Right (South): z ∈ [+2.54, +3.38], inner edge +2.54
    ];

    for (let pi = 0; pi < planters.length; pi++) {
      const { zCenter, innerSign } = planters[pi];

      // Crisp grounded contact AO strip hugging both sides of the kick plinth
      const aoStrip = addMesh(
        new THREE.PlaneGeometry(pLen + 0.34, pW + 0.38),
        linearAoMat,
        pCx,
        floorY + 0.031,
        zCenter,
        -Math.PI / 2,
        0,
        0
      );
      aoStrip.renderOrder = 4;
      aoStrip.userData.noMerge = true;

      // Recessed matte dark-charcoal kick plinth (y = 0.028..0.145)
      addMesh(
        new THREE.BoxGeometry(pLen - 0.08, 0.118, pW - 0.09),
        kickPlinthMat,
        pCx,
        floorY + 0.087,
        zCenter
      );

      // Smooth matte architectural concrete planter body (y = 0.145..0.935)
      addMesh(
        new THREE.BoxGeometry(pLen, 0.790, pW),
        planterBodyMat,
        pCx,
        floorY + 0.540,
        zCenter
      );

      // 4-sided sculpted beveled architectural coping parapet (y = 0.935..1.005)
      // Inner parapet (0.165m wide) cleanly seals legacy rail at z = -2.04 / +2.64!
      const innerRimW = 0.165;
      const outerRimW = 0.115;
      const rimH = 0.072;
      const rimCy = floorY + 0.935 + rimH * 0.5;
      addMesh(
        new THREE.BoxGeometry(pLen + 0.03, rimH, innerRimW),
        planterCopingMat,
        pCx,
        rimCy,
        zCenter + innerSign * (pW * 0.5 - innerRimW * 0.5 + 0.01)
      );
      addMesh(
        new THREE.BoxGeometry(pLen + 0.03, rimH, outerRimW),
        planterCopingMat,
        pCx,
        rimCy,
        zCenter - innerSign * (pW * 0.5 - outerRimW * 0.5 + 0.01)
      );
      // Front & rear coping end caps
      addMesh(new THREE.BoxGeometry(0.14, rimH, pW + 0.02), planterCopingMat, pxMin + 0.06, rimCy, zCenter);
      addMesh(new THREE.BoxGeometry(0.14, rimH, pW + 0.02), planterCopingMat, pxMax - 0.06, rimCy, zCenter);

      // Dark organic damp bark-mulch bed seated recessed inside the trough
      const troughW = pW - innerRimW - outerRimW + 0.02;
      const troughZ = zCenter - innerSign * ((innerRimW - outerRimW) * 0.5);
      addMesh(
        new THREE.BoxGeometry(pLen - 0.24, 0.04, troughW),
        mulchMat,
        pCx,
        floorY + 0.932,
        troughZ
      );

      // Brushed stainless steel tubular top-rim handrail mounted along INNER coping rim
      const railZ = zCenter + innerSign * (pW * 0.5 - 0.075);
      const railY = copingY + 0.145; // y = 1.15m
      const railSpan = pLen - 0.34;  // ends gracefully 0.17m inside front & back coping caps!
      addMesh(
        new THREE.CylinderGeometry(0.024, 0.024, railSpan, 12),
        brushedSteelMat,
        pCx,
        railY,
        railZ,
        0,
        0,
        Math.PI / 2
      );

      // Clean curved 90° elbow returns down into front & rear coping caps (ZERO protruding rods!)
      const frontElbowX = pCx - railSpan * 0.5;
      const backElbowX = pCx + railSpan * 0.5;
      addMesh(railElbowGeo, brushedSteelMat, frontElbowX, railY - 0.055, railZ, 0, 0, Math.PI * 0.5);
      addMesh(railReturnStubGeo, brushedSteelMat, frontElbowX - 0.055, copingY + 0.045, railZ);
      addMesh(railFlangeGeo, brushedSteelMat, frontElbowX - 0.055, copingY + 0.007, railZ);

      addMesh(railElbowGeo, brushedSteelMat, backElbowX, railY - 0.055, railZ, 0, 0, 0);
      addMesh(railReturnStubGeo, brushedSteelMat, backElbowX + 0.055, copingY + 0.045, railZ);
      addMesh(railFlangeGeo, brushedSteelMat, backElbowX + 0.055, copingY + 0.007, railZ);

      // 5 clean vertical brushed-steel stanchion posts + circular base flanges
      for (let st = 0; st < 5; st++) {
        const sx = pCx - railSpan * 0.42 + (st / 4) * (railSpan * 0.84);
        addMesh(railPostGeo, brushedSteelMat, sx, copingY + 0.078, railZ);
        addMesh(railFlangeGeo, brushedSteelMat, sx, copingY + 0.007, railZ);
      }

      // Dense, lush multi-layered 3D tropical broadleaf foliage clusters (16 clusters x 9 leaves = 144/planter!)
      const numClusters = 16;
      for (let ci = 0; ci < numClusters; ci++) {
        const t = ci / (numClusters - 1);
        const cx = pxMin + 0.26 + t * (pLen - 0.52);
        const cz = troughZ + Math.sin(ci * 2.13 + pi * 1.7) * 0.08;
        const baseY = floorY + 0.938;

        for (let li = 0; li < 9; li++) {
          const seed = ci * 17 + li * 31 + pi * 53;
          const yaw = ((li / 9) * Math.PI * 2) + ((seed % 19) * 0.09);
          const pitch = -0.22 - (li % 3) * 0.24 - ((seed % 7) * 0.04); // gracefully radiating upward & outward
          const roll = (((seed % 11) - 5) * 0.06);
          const geo = leafGeos[li % 3];
          const mat = leafMats[(ci + li) % 3];
          const ox = Math.cos(yaw) * 0.045;
          const oz = Math.sin(yaw) * 0.045;
          const leaf = addMesh(geo, mat, cx + ox, baseY + (li % 3) * 0.025, cz + oz, pitch, yaw, roll);
          const sc = 0.86 + ((seed % 9) * 0.045);
          leaf.scale.set(sc, sc, sc);
        }
      }
    }
  }

  // ==========================================================================
  // 3. LEFT-FOREGROUND BRUSHED STAINLESS CIRCULAR RECYCLING BIN
  //    Flush beside left planter nose at (-26.34, 0, -2.35), r=0.275, h=0.88:
  //    100% encloses legacy bare bin at (-26.35, -2.40, r=0.22, h=0.804)!
  // ==========================================================================
  {
    const bx = -26.34;
    const bz = -2.35;
    const binR = 0.276;
    const binH = 0.875;

    // Grounded soft-dark radial contact AO shadow disc
    const binAoMat = new THREE.MeshBasicMaterial({
      map: makeRadialAoTexture(THREE),
      transparent: true,
      opacity: 0.86,
      depthWrite: false
    });
    const binAo = addMesh(
      new THREE.PlaneGeometry(0.92, 0.92),
      binAoMat,
      bx,
      floorY + 0.0315,
      bz,
      -Math.PI / 2,
      0,
      0
    );
    binAo.renderOrder = 4;
    binAo.userData.noMerge = true;

    // Grounded dark rubber base plinth ring
    addMesh(new THREE.CylinderGeometry(binR + 0.008, binR + 0.012, 0.046, 28), darkBinPlinthMat, bx, floorY + 0.051, bz);

    // Main brushed satin stainless-steel cylindrical drum
    addMesh(new THREE.CylinderGeometry(binR, binR - 0.008, binH - 0.06, 28), brushedSteelMat, bx, floorY + 0.074 + (binH - 0.06) * 0.5, bz);

    // Domed brushed-steel top collar rim + recessed dark-charcoal inner throw-in opening (above legacy 0.804m!)
    addMesh(new THREE.TorusGeometry(binR - 0.036, 0.038, 10, 28), brushedSteelMat, bx, floorY + binH - 0.015, bz, Math.PI / 2, 0, 0);
    addMesh(new THREE.CylinderGeometry(binR - 0.068, binR - 0.068, 0.045, 24), binVoidMat, bx, floorY + binH - 0.038, bz);

    // Curved green 3-arrow recycling decal wrap facing camera (-X / slightly +Z)
    const decalTex = makeRecycleDecalTexture(THREE);
    const decalMat = new THREE.MeshStandardMaterial({
      map: decalTex,
      transparent: true,
      alphaTest: 0.15,
      roughness: 0.36,
      metalness: 0.06
    });
    const decalArcGeo = new THREE.CylinderGeometry(
      binR + 0.004,
      binR - 0.002,
      0.56,
      20,
      1,
      true,
      -Math.PI * 0.34,
      Math.PI * 0.68
    );
    // Rotate so arc center faces straight at camera (-29.0, 0.3) -> dot(normal, toCam) = 1.000!
    addMesh(decalArcGeo, decalMat, bx, floorY + 0.45, bz, 0, -Math.PI * 0.25, 0);
  }

  // ==========================================================================
  // 4. INTIMATE (~3.55m) SLOPING WHITE RECESSED PLASTER CENTRAL CEILING +
  //    CONTINUOUS GLOWING WARM-WHITE LED COVE STRIPS + DARK CHARCOAL SLATTED
  //    METAL SIDE SOFFITS (LEFT & RIGHT) + FAR CLOSURE BULKHEAD
  // ==========================================================================
  {
    const cxMin = -29.8;
    const cxMax = -14.2;
    const cLen = cxMax - cxMin; // 15.6m
    const cMidX = (cxMin + cxMax) * 0.5; // -22.0
    const yFront = floorY + 3.60;
    const yBack = floorY + 3.44;
    const cMidY = (yFront + yBack) * 0.5; // 3.52
    const slopeRz = Math.atan2(yBack - yFront, cLen); // subtle downward ramp pitch (-0.01026 rad)

    const coveZL = -2.35;
    const coveZR = +2.95;
    const centerW = coveZR - coveZL; // 5.30m
    const centerZ = (coveZL + coveZR) * 0.5; // +0.30

    // Central white recessed plaster ceiling panel (sloping gently with connector!)
    addMesh(
      new THREE.BoxGeometry(cLen, 0.12, centerW),
      ceilPlasterMat,
      cMidX,
      cMidY + 0.06,
      centerZ,
      0,
      0,
      slopeRz
    );

    // Continuous glowing warm-white LED cove light strips along BOTH edges (bloom-calibrated!)
    const ledGeo = new THREE.BoxGeometry(cLen, 0.055, 0.13);
    const coveLipGeo = new THREE.BoxGeometry(cLen, 0.085, 0.06);
    for (const side of [-1, 1]) {
      const lz = side < 0 ? coveZL : coveZR;
      addMesh(ledGeo, warmLedCoveMat, cMidX, cMidY - 0.012, lz, 0, 0, slopeRz);
      addMesh(coveLipGeo, whiteBulkheadMat, cMidX, cMidY + 0.025, lz - side * 0.085, 0, 0, slopeRz);
    }

    // Dark charcoal slatted metal louvered side soffits on BOTH Left and Right!
    const soffitW = 2.68;
    const soffitBackGeo = new THREE.BoxGeometry(cLen, 0.08, soffitW);
    const slatGeo = new THREE.BoxGeometry(cLen, 0.075, 0.068);

    const soffits = [
      { zInner: coveZL - 0.06, dir: -1 }, // Left:  -2.41 to -5.09 (meets HP/Optical fascia!)
      { zInner: coveZR + 0.06, dir: +1 }  // Right: +3.01 to +5.69 (meets 36/vivo fascia!)
    ];
    for (const sf of soffits) {
      const midZ = sf.zInner + sf.dir * (soffitW * 0.5);
      addMesh(soffitBackGeo, louverBackingMat, cMidX, cMidY + 0.075, midZ, 0, 0, slopeRz);
      // 11 crisp parallel longitudinal dark-charcoal metallic slats catching subtle specular highlights
      for (let s = 0; s < 11; s++) {
        const sz = sf.zInner + sf.dir * (0.11 + s * 0.235);
        addMesh(slatGeo, louverSlatMat, cMidX, cMidY - 0.004, sz, 0, 0, slopeRz);
      }
    }

    // Crisp far closure bulkhead at x = -14.2 sealing the transition into the taller escalator atrium
    addMesh(
      new THREE.BoxGeometry(0.18, 0.92, 10.9),
      whiteBulkheadMat,
      cxMax + 0.05,
      yBack + 0.44,
      0.3
    );
  }

  // ==========================================================================
  // 5. LEFT STOREFRONT ELEVATION (z = -4.85, recessed 3D interiors to z = -6.22,
  //    strictly 0.58m clear of NPC walkway at z = -6.8 & sealing legacy lanterns!)
  // ==========================================================================
  {
    const zFace = -4.85;
    const zBack = -6.22;
    const depth = zFace - zBack; // 1.37m deep recessed 3D showroom!
    const zMid = (zFace + zBack) * 0.5;
    const topY = floorY + 3.62;

    // --- 5A. HERO FOREGROUND LEFT: BRIGHT BLUE 'HP EXPERIENCE STORE' (x = -28.4..-21.35) ---
    {
      const xMin = -28.4;
      const xMax = -21.35;
      const w = xMax - xMin; // 7.05m
      const cx = (xMin + xMax) * 0.5; // -24.875
      const fasciaH = 0.72;
      const eaveY = topY - fasciaH; // 2.90m

      // Glossy HP Blue upper architectural fascia w/ crisp glowing HP logo & Experience Store lettering
      const hpFasciaTex = makeHpFasciaTexture(THREE);
      const hpFasciaMat = new THREE.MeshStandardMaterial({
        map: hpFasciaTex,
        emissive: '#ffffff',
        emissiveMap: hpFasciaTex,
        emissiveIntensity: 0.45,
        roughness: 0.24,
        metalness: 0.14
      });
      addMesh(new THREE.BoxGeometry(w, fasciaH, 0.22), hpBlueMat, cx, topY - fasciaH * 0.5, zFace - 0.06);
      addMesh(new THREE.PlaneGeometry(w - 0.04, fasciaH - 0.04), hpFasciaMat, cx, topY - fasciaH * 0.5, zFace + 0.055);

      // Bold blue portal flanking jamb pillars + satin-aluminum inner reveal
      addMesh(new THREE.BoxGeometry(0.28, eaveY, 0.36), hpBlueMat, xMin + 0.14, floorY + eaveY * 0.5, zFace - 0.12);
      addMesh(new THREE.BoxGeometry(0.32, eaveY, 0.42), hpBlueMat, xMax - 0.16, floorY + eaveY * 0.5, zFace - 0.14);
      addMesh(new THREE.BoxGeometry(0.05, eaveY, 0.06), silverFrameMat, xMax - 0.34, floorY + eaveY * 0.5, zFace + 0.03);

      // Recessed bright-lit showroom shell (floor, ceiling w/ glowing light panel, party walls, opaque back)
      addMesh(new THREE.BoxGeometry(w, 0.06, depth + 0.1), crispWhiteMat, cx, floorY + 0.03, zMid);
      addMesh(new THREE.BoxGeometry(w, 0.08, depth + 0.1), brightShowroomCeilMat, cx, eaveY - 0.02, zMid);
      addMesh(new THREE.BoxGeometry(0.14, eaveY, depth), crispWhiteMat, xMin + 0.07, floorY + eaveY * 0.5, zMid);
      addMesh(new THREE.BoxGeometry(0.14, eaveY, depth), crispWhiteMat, xMax - 0.07, floorY + eaveY * 0.5, zMid);
      addMesh(new THREE.BoxGeometry(w, topY, 0.08), matteBlackMat, cx, floorY + topY * 0.5, zBack - 0.04);

      // Glowing HP Step-and-Repeat Backwall + dark campaign monitor screen
      const hpBackTex = makeHpBackwallTexture(THREE);
      const hpBackMat = new THREE.MeshStandardMaterial({
        map: hpBackTex,
        emissive: '#ffffff',
        emissiveMap: hpBackTex,
        emissiveIntensity: 0.62,
        roughness: 0.32
      });
      addMesh(new THREE.PlaneGeometry(w - 0.24, eaveY - 0.08), hpBackMat, cx, floorY + (eaveY - 0.08) * 0.5 + 0.04, zBack + 0.02);

      // 3D Warm Honey-Timber Experience Demo Counter w/ HP White Apron!
      const cW = w - 1.15;
      const cZ = zFace - 0.62;
      addMesh(new THREE.BoxGeometry(cW, 0.065, 0.58), warmTimberMat, cx, floorY + 0.91, cZ);
      const apronTex = makeHpCounterApronTexture(THREE);
      const apronMat = new THREE.MeshStandardMaterial({ map: apronTex, roughness: 0.40, metalness: 0.04 });
      addMesh(new THREE.BoxGeometry(cW - 0.06, 0.84, 0.48), crispWhiteMat, cx, floorY + 0.46, cZ - 0.02);
      addMesh(new THREE.PlaneGeometry(cW - 0.08, 0.82), apronMat, cx, floorY + 0.46, cZ + 0.225);

      // Physical 3D Glowing Laptops & Desktop Monitors lined cleanly on the timber counter!
      const hpScrTex = makeHpScreenTexture(THREE);
      const hpScrMat = new THREE.MeshStandardMaterial({
        map: hpScrTex,
        emissive: '#bae6fd',
        emissiveMap: hpScrTex,
        emissiveIntensity: 1.05,
        roughness: 0.16
      });
      const lapBaseGeo = new THREE.BoxGeometry(0.36, 0.018, 0.24);
      const lapLidGeo = new THREE.BoxGeometry(0.36, 0.24, 0.014);
      const lapScrGeo = new THREE.PlaneGeometry(0.33, 0.21);
      for (let d = 0; d < 5; d++) {
        const dx = cx - 1.65 + d * 1.05;
        const isMon = d === 2 || d === 4;
        if (isMon) {
          // Sleek 27" widescreen monitor on silver L-stand
          addMesh(new THREE.BoxGeometry(0.18, 0.014, 0.14), silverFrameMat, dx, floorY + 0.95, cZ - 0.02);
          addMesh(new THREE.BoxGeometry(0.04, 0.18, 0.03), silverFrameMat, dx, floorY + 1.04, cZ - 0.06);
          addMesh(new THREE.BoxGeometry(0.60, 0.36, 0.022), matteBlackMat, dx, floorY + 1.24, cZ - 0.04);
          addMesh(new THREE.PlaneGeometry(0.56, 0.32), hpScrMat, dx, floorY + 1.24, cZ - 0.027);
        } else {
          // Open sleek silver HP laptop angled subtly toward walkway
          addMesh(lapBaseGeo, silverFrameMat, dx, floorY + 0.952, cZ + 0.04);
          addMesh(lapLidGeo, silverFrameMat, dx, floorY + 1.07, cZ - 0.09, -0.22, 0, 0);
          addMesh(lapScrGeo, hpScrMat, dx, floorY + 1.07, cZ - 0.081, -0.22, 0, 0);
        }
      }

      // White modern retail demo counter stool tucked cleanly at right end of HP bay (matches photo!)
      addMesh(new THREE.CylinderGeometry(0.025, 0.025, 0.56, 10), brushedSteelMat, xMax - 0.95, floorY + 0.31, zFace - 0.22);
      addMesh(new THREE.CylinderGeometry(0.17, 0.14, 0.06, 14), crispWhiteMat, xMax - 0.95, floorY + 0.61, zFace - 0.22);
      addMesh(new THREE.CylinderGeometry(0.18, 0.20, 0.025, 14), brushedSteelMat, xMax - 0.95, floorY + 0.04, zFace - 0.22);
    }

    // --- 5B. SLEEK BLACK-AND-WHITE ARCHITECTURAL DIVIDER PIER (x = -21.35..-20.45) ---
    {
      const cx = -20.90;
      addMesh(new THREE.BoxGeometry(0.90, topY, 0.44), matteBlackMat, cx, floorY + topY * 0.5, zFace - 0.14);
      // Recessed glowing white vertical display vitrine accent on pier front
      addMesh(new THREE.BoxGeometry(0.46, 1.52, 0.06), crispWhiteMat, cx, floorY + 1.62, zFace + 0.06);
      addMesh(new THREE.BoxGeometry(0.54, 1.60, 0.04), silverFrameMat, cx, floorY + 1.62, zFace + 0.045);
    }

    // --- 5C. MID-LEFT BAY: BRIGHT WHITE-GLAZED OPTICAL / RETAIL BOUTIQUE (x = -20.45..-17.15) ---
    {
      const xMin = -20.45;
      const xMax = -17.15;
      const w = xMax - xMin;
      const cx = (xMin + xMax) * 0.5;
      const baseH = floorY + 0.34;
      const bayH = topY - baseH;
      const optTex = makeOpticalInteriorTexture(THREE);
      const optMat = new THREE.MeshStandardMaterial({
        map: optTex,
        emissive: '#ffffff',
        emissiveMap: optTex,
        emissiveIntensity: 0.72,
        roughness: 0.28
      });
      addMesh(new THREE.BoxGeometry(w, topY, 0.12), matteBlackMat, cx, floorY + topY * 0.5, zBack - 0.04);
      addMesh(new THREE.BoxGeometry(w, 0.08, depth), brightShowroomCeilMat, cx, topY - 0.56, zMid);
      addMesh(new THREE.PlaneGeometry(w - 0.18, bayH - 0.45), optMat, cx, baseH + (bayH - 0.45) * 0.5, zBack + 0.04);
      // Crisp white fascia + slim black framing mullions + clear glass
      addMesh(new THREE.BoxGeometry(w, 0.54, 0.22), crispWhiteMat, cx, topY - 0.27, zFace - 0.06);
      addMesh(new THREE.PlaneGeometry(w - 0.16, bayH - 0.54), clearGlassMat, cx, baseH + (bayH - 0.54) * 0.5, zFace + 0.02);
      addMesh(new THREE.BoxGeometry(0.14, bayH, 0.26), matteBlackMat, xMax - 0.07, baseH + bayH * 0.5, zFace - 0.05);
    }

    // --- 5D. FAR-LEFT BAY: FOREST-GREEN FASCIA & WARM GOLDEN RETAIL BAY (x = -17.15..-13.80) ---
    {
      const xMin = -17.15;
      const xMax = -13.80;
      const w = xMax - xMin;
      const cx = (xMin + xMax) * 0.5;
      const baseH = floorY + 0.34;
      const bayH = topY - baseH;
      const grnTex = makeLeftGreenBayTexture(THREE);
      const grnMat = new THREE.MeshStandardMaterial({
        map: grnTex,
        emissive: '#ffdfa0',
        emissiveMap: grnTex,
        emissiveIntensity: 0.58,
        roughness: 0.32
      });
      addMesh(new THREE.BoxGeometry(w, topY, 0.12), matteBlackMat, cx, floorY + topY * 0.5, zBack - 0.04);
      addMesh(new THREE.PlaneGeometry(w - 0.14, bayH - 0.08), grnMat, cx, baseH + (bayH - 0.08) * 0.5, zBack + 0.08);
      addMesh(new THREE.BoxGeometry(w, 0.56, 0.24), greenFasciaMat, cx, topY - 0.28, zFace - 0.06);
      addMesh(new THREE.PlaneGeometry(w - 0.18, bayH - 0.56), clearGlassMat, cx, baseH + (bayH - 0.56) * 0.5, zFace + 0.02);
      // Clean east corner return pier stopping strictly at zBack = -6.22 (clear of NPC lane z = -6.8!)
      addMesh(new THREE.BoxGeometry(0.24, topY, depth + 0.1), whiteBulkheadMat, xMax + 0.06, floorY + topY * 0.5, zMid);
    }
  }

  // ==========================================================================
  // 6. RIGHT STOREFRONT ELEVATION (z = +5.45, recessed 3D interiors to z = +6.22,
  //    strictly 0.58m clear of NPC walkway at z = +6.8 & sealing Bee Cheng Hiang!)
  // ==========================================================================
  {
    const zFace = +5.45;
    const zBack = +6.22;
    const depth = zBack - zFace; // 0.77m deep recessed 3D architectural facade!
    const zMid = (zFace + zBack) * 0.5;
    const topY = floorY + 3.62;

    // --- 6A. FOREGROUND RIGHT: GREEN '36' CHINESE RESTAURANT (x = -28.4..-21.15) ---
    {
      const xMin = -28.4;
      const xMax = -21.15;
      const w = xMax - xMin; // 7.25m
      const cx = (xMin + xMax) * 0.5;
      const fasciaH = 0.76;
      const eaveY = topY - fasciaH; // 2.86m

      // Signature green fascia + glowing yellow-gold '36' emblem & Chinese lettering
      const c36FasTex = makeChinese36FasciaTexture(THREE);
      const c36FasMat = new THREE.MeshStandardMaterial({
        map: c36FasTex,
        emissive: '#fff4c4',
        emissiveMap: c36FasTex,
        emissiveIntensity: 0.72,
        roughness: 0.34
      });
      addMesh(new THREE.BoxGeometry(w, fasciaH, 0.26), greenFasciaMat, cx, topY - fasciaH * 0.5, zFace + 0.08);
      addMesh(new THREE.PlaneGeometry(w - 0.04, fasciaH - 0.04), c36FasMat, cx, topY - fasciaH * 0.5, zFace - 0.055, 0, Math.PI, 0);

      // Recessed warm gilded wood-lattice screen & backlit amber Chinese dining interior
      const c36LatTex = makeChinese36LatticeTexture(THREE);
      const c36LatMat = new THREE.MeshStandardMaterial({
        map: c36LatTex,
        emissive: '#ffe4a8',
        emissiveMap: c36LatTex,
        emissiveIntensity: 0.54,
        roughness: 0.36
      });
      addMesh(new THREE.BoxGeometry(w, topY, 0.08), matteBlackMat, cx, floorY + topY * 0.5, zBack + 0.04);
      addMesh(new THREE.PlaneGeometry(w - 0.14, eaveY - 0.04), c36LatMat, cx, floorY + (eaveY - 0.04) * 0.5 + 0.02, zBack - 0.04, 0, Math.PI, 0);

      // Physical 3D gilded teak framing mullions & crossbeam proud of the lattice screen for true 3D depth!
      const mullGeoV = new THREE.BoxGeometry(0.11, eaveY, 0.18);
      for (let m = 0; m <= 4; m++) {
        const mx = xMin + 0.12 + (m / 4) * (w - 0.24);
        addMesh(mullGeoV, gildedWoodMat, mx, floorY + eaveY * 0.5, zFace + 0.10);
      }
      addMesh(new THREE.BoxGeometry(w, 0.12, 0.20), gildedWoodMat, cx, floorY + 2.02, zFace + 0.10);
      addMesh(new THREE.BoxGeometry(w, 0.14, 0.20), matteBlackMat, cx, floorY + 0.07, zFace + 0.10);
      // Clean white architectural pier dividing '36' and 'vivo'
      addMesh(new THREE.BoxGeometry(0.30, topY, depth + 0.08), crispWhiteMat, xMax - 0.06, floorY + topY * 0.5, zMid);
    }

    // --- 6B. MID-RIGHT BAY: BRIGHT WHITE-GLAZED 'vivo' FLAGSHIP (x = -21.05..-15.65) ---
    {
      const xMin = -21.05;
      const xMax = -15.65;
      const w = xMax - xMin; // 5.40m
      const cx = (xMin + xMax) * 0.5; // -18.35
      const fasciaH = 0.68;
      const eaveY = topY - fasciaH; // 2.94m
      const baseH = floorY + 0.34;
      const openH = eaveY - baseH;

      // Pale brushed-silver fascia w/ crisp glowing white backlit 'vivo' wordmark
      const vivoFasTex = makeVivoFasciaTexture(THREE);
      const vivoFasMat = new THREE.MeshStandardMaterial({
        map: vivoFasTex,
        emissive: '#ffffff',
        emissiveMap: vivoFasTex,
        emissiveIntensity: 0.78,
        roughness: 0.24,
        metalness: 0.20
      });
      addMesh(new THREE.BoxGeometry(w, fasciaH, 0.24), silverFrameMat, cx, topY - fasciaH * 0.5, zFace + 0.06);
      addMesh(new THREE.PlaneGeometry(w - 0.06, fasciaH - 0.04), vivoFasMat, cx, topY - fasciaH * 0.5, zFace - 0.065, 0, Math.PI, 0);

      // Bright sunlit pure-white recessed showroom interior + glowing ceiling light + campaign backwall
      const vivoIntTex = makeVivoInteriorTexture(THREE);
      const vivoIntMat = new THREE.MeshStandardMaterial({
        map: vivoIntTex,
        emissive: '#ffffff',
        emissiveMap: vivoIntTex,
        emissiveIntensity: 0.76,
        roughness: 0.28
      });
      addMesh(new THREE.BoxGeometry(w, topY, 0.08), matteBlackMat, cx, floorY + topY * 0.5, zBack + 0.04);
      addMesh(new THREE.BoxGeometry(w, 0.08, depth), brightShowroomCeilMat, cx, eaveY - 0.04, zMid);
      addMesh(new THREE.BoxGeometry(w, 0.06, depth), crispWhiteMat, cx, baseH + 0.02, zMid);
      addMesh(new THREE.PlaneGeometry(w - 0.16, openH - 0.04), vivoIntMat, cx, baseH + openH * 0.5, zBack - 0.04, 0, Math.PI, 0);

      // 3D Minimalist Pure-White Smartphone Experience Display Tables inside vivo!
      for (const tx of [cx - 1.35, cx + 1.15]) {
        addMesh(new THREE.BoxGeometry(1.55, 0.86, 0.44), crispWhiteMat, tx, baseH + 0.43, zFace + 0.34);
        addMesh(new THREE.BoxGeometry(1.62, 0.05, 0.50), silverFrameMat, tx, baseH + 0.87, zFace + 0.34);
      }

      // Frameless clear glazing w/ slim brushed-silver mullions
      addMesh(new THREE.PlaneGeometry(w - 0.20, openH), clearGlassMat, cx, baseH + openH * 0.5, zFace - 0.01, 0, Math.PI, 0);
      addMesh(new THREE.BoxGeometry(0.10, openH, 0.12), silverFrameMat, xMin + 0.06, baseH + openH * 0.5, zFace);
      addMesh(new THREE.BoxGeometry(0.10, openH, 0.12), silverFrameMat, xMax - 0.06, baseH + openH * 0.5, zFace);
    }

    // --- 6C. FAR-RIGHT BAY: WARM GOLDEN-LIT SHOPFRONT (x = -15.65..-12.80) ---
    {
      const xMin = -15.65;
      const xMax = -12.80;
      const w = xMax - xMin;
      const cx = (xMin + xMax) * 0.5;
      const baseH = floorY + 0.34;
      const bayH = topY - baseH;
      const goldTex = makeGoldBayTexture(THREE);
      const goldBayMat = new THREE.MeshStandardMaterial({
        map: goldTex,
        emissive: '#ffe099',
        emissiveMap: goldTex,
        emissiveIntensity: 0.70,
        roughness: 0.28
      });
      addMesh(new THREE.BoxGeometry(w, topY, 0.08), matteBlackMat, cx, floorY + topY * 0.5, zBack + 0.04);
      addMesh(new THREE.PlaneGeometry(w - 0.12, bayH - 0.04), goldBayMat, cx, baseH + bayH * 0.5, zBack - 0.06, 0, Math.PI, 0);
      addMesh(new THREE.BoxGeometry(w, 0.56, 0.22), gildedWoodMat, cx, topY - 0.28, zFace + 0.06);
      addMesh(new THREE.PlaneGeometry(w - 0.18, bayH - 0.56), clearGlassMat, cx, baseH + (bayH - 0.56) * 0.5, zFace - 0.01, 0, Math.PI, 0);
      // Clean east corner return stopping strictly at zBack = +6.22 (clear of NPC lane z = +6.8!)
      addMesh(new THREE.BoxGeometry(0.24, topY, depth + 0.1), whiteBulkheadMat, xMax + 0.06, floorY + topY * 0.5, zMid);
    }
  }

  // ==========================================================================
  // 7. SLATE-BLUE HANGING 'PROMENADE LG' DIRECTIONAL SIGN AHEAD
  //    Centered cleanly at x = -15.4, y = 3.08, z = 0.3 right below the
  //    lowered white plaster ceiling & framing the central escalator bank!
  // ==========================================================================
  {
    const sx = -15.4;
    const sy = floorY + 3.08;
    const sz = 0.30;
    const signW = 2.55;
    const signH = 0.44;
    const signD = 0.08;

    const signTex = makePromenadeLgSignTexture(THREE);
    const signFaceMat = new THREE.MeshStandardMaterial({
      map: signTex,
      emissive: '#e0f2fe',
      emissiveMap: signTex,
      emissiveIntensity: 0.42,
      roughness: 0.32,
      metalness: 0.06
    });
    const signEdgeMat = new THREE.MeshStandardMaterial({
      color: '#354b62',
      roughness: 0.42,
      metalness: 0.38
    });

    const board = new THREE.Mesh(
      new THREE.BoxGeometry(signW, signH, signD),
      [signEdgeMat, signEdgeMat, signEdgeMat, signEdgeMat, signFaceMat, signFaceMat]
    );
    board.position.set(sx, sy, sz);
    board.rotation.set(0, Math.PI / 2, 0);
    board.castShadow = false;
    board.receiveShadow = false;
    root.add(board);

    // Twin sleek brushed-chrome vertical drop rods + ceiling escutcheons
    const ceilAtSignY = floorY + 3.455;
    const rodH = ceilAtSignY - (sy + signH * 0.5);
    const rodGeo = new THREE.CylinderGeometry(0.012, 0.012, rodH, 8);
    const escGeo = new THREE.CylinderGeometry(0.036, 0.036, 0.014, 10);
    for (const dz of [-0.92, +0.92]) {
      addMesh(rodGeo, brushedSteelMat, sx, sy + signH * 0.5 + rodH * 0.5, sz + dz);
      addMesh(escGeo, brushedSteelMat, sx, ceilAtSignY - 0.007, sz + dz);
    }
  }

  return { group };
}
