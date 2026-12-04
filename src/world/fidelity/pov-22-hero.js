// ============================================================================
// POV-22 HERO MODULE — 2F PROMENADE OPEN VOID, CLERESTORY, SAMSUNG & RES|TOE|RUN
// Photo-matched to 2025 1 Utama Walkthrough (turn_030_00410s.jpg) — Phase 4 AAA
// Locked Camera: { floor: 3 (y=18.0), x: -1.0, z: -7.0, yaw: 1.9, pitch: 0.05 }
//
// Phase 4 Surgical Polish Highlights:
//   1. Removed duplicate escalator newel loop (zero handrail piercing left col!)
//   2. Masked legacy 'SA...' / 'Goo...' behind left column; crisp unobstructed
//      'Good2U' far-left + clean 'SK 2A KEDAI ALAT TELEKOMUNIKASI | SAMSUNG'
//      front 3D backlit channel letters + refined minimalist wrap on k-chizu
//   3. Softened clerestory windows w/ lush pale sky-blue daylight gradient
//      (no #FFF clipping), slate-anodized mullions, soft coffer bounce & pale
//      recessed acoustic grilles — ALL cy <= 26.94 so 100% visible on 2F!
//   4. Replaced flat black-ring ceiling circles w/ softly recessed glowing warm
//      plaster downlight cans & soft stepped plaster soffit cove reveal
//   5. Seated BOTH North & South fluted column tops flush into 2-step plaster
//      structural capitals meeting soffit (23.16) & clerestory spandrel (23.42)
//   6. Res|Toe|Run shifted proud of S213A1 concrete pier (x=-7.42) unburying
//      Bay 1 'Indulge in STYLE' lightbox & pure luminous warm-white interior
//      backpanel, raised cream floor slab cleanly above dark floor wedge, bold
//      high-contrast 'KEDAI KASUT' pier, richer sculpted 3D sneakers & warm
//      under-shelf LED illumination + satin floor specular reflection pools!
// ============================================================================

export const externalShowcaseLots = ['S212', 'S213A1'];

function makeCanvasTexture(THREE, w, h, drawFn, { repeatX = 1, repeatY = 1, srgb = true } = {}) {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;
  drawFn(ctx, w, h);
  const tex = new THREE.CanvasTexture(canvas);
  if (srgb && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = repeatX > 1 ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  tex.wrapT = repeatY > 1 ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  if (repeatX > 1 || repeatY > 1) tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 2;
  tex.needsUpdate = true;
  return tex;
}

// ============================================================================
// HIGH-RESOLUTION PROCEDURAL CANVAS2D TEXTURE PAINTERS
// ============================================================================

function createSatinCreamTileTexture(THREE) {
  return makeCanvasTexture(THREE, 1024, 1024, (ctx, w, h) => {
    ctx.fillStyle = '#e8e2d7';
    ctx.fillRect(0, 0, w, h);

    const rows = 8;
    const cols = 4;
    const tileH = h / rows;
    const tileW = w / cols;
    const tones = ['#ebe5da', '#e6dfd4', '#eee8de', '#e3dcd0', '#eae4d9', '#e5ded2'];

    for (let r = 0; r < rows; r++) {
      const offset = (r % 2) * (tileW * 0.5);
      for (let c = -1; c <= cols; c++) {
        const x0 = c * tileW + offset;
        const y0 = r * tileH;
        const idx = Math.abs(r * 7 + c * 13) % tones.length;
        const g = ctx.createLinearGradient(x0, y0, x0 + tileW, y0 + tileH);
        g.addColorStop(0, tones[idx]);
        g.addColorStop(0.48, '#f4efe7');
        g.addColorStop(1, tones[(idx + 2) % tones.length]);
        ctx.fillStyle = g;
        ctx.fillRect(x0 + 2, y0 + 2, tileW - 4, tileH - 4);

        // Subtle honed porcelain veining
        ctx.fillStyle = 'rgba(165, 155, 140, 0.08)';
        for (let s = 0; s < 3; s++) {
          const sy = y0 + 18 + ((r * 23 + c * 11 + s * 37) % Math.max(20, tileH - 32));
          ctx.fillRect(x0 + 10, sy, tileW - 20, 3);
        }

        // Crisp satin polish highlight along tile bevel
        ctx.fillStyle = 'rgba(255, 253, 248, 0.28)';
        ctx.fillRect(x0 + 3, y0 + 3, tileW - 6, 4);

        ctx.strokeStyle = 'rgba(142, 134, 122, 0.38)';
        ctx.lineWidth = 2.2;
        ctx.strokeRect(x0 + 1, y0 + 1, tileW - 2, tileH - 2);
      }
    }
  }, { repeatX: 6, repeatY: 2 });
}

function createBlondeOakBorderTexture(THREE) {
  return makeCanvasTexture(THREE, 1024, 256, (ctx, w, h) => {
    ctx.fillStyle = '#ddd0b8';
    ctx.fillRect(0, 0, w, h);

    const planks = 6;
    const ph = h / planks;
    const plankColors = ['#dfd2bc', '#d8cab2', '#e2d6c0', '#d5c6ad', '#ddd0b9', '#e0d3bd'];
    for (let p = 0; p < planks; p++) {
      const y0 = p * ph;
      const g = ctx.createLinearGradient(0, y0, w, y0);
      g.addColorStop(0, plankColors[p]);
      g.addColorStop(0.45, '#e7dcc8');
      g.addColorStop(1, plankColors[(p + 2) % planks]);
      ctx.fillStyle = g;
      ctx.fillRect(0, y0 + 1, w, ph - 2);

      ctx.strokeStyle = 'rgba(138, 114, 82, 0.16)';
      ctx.lineWidth = 1.2;
      for (let gLine = 0; gLine < 5; gLine++) {
        const gy = y0 + 6 + gLine * (ph / 5.5);
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.bezierCurveTo(w * 0.33, gy + (gLine % 2 ? 2 : -2), w * 0.66, gy - (gLine % 2 ? 2 : -2), w, gy);
        ctx.stroke();
      }

      const jx = ((p * 293 + 140) % (w - 160)) + 80;
      ctx.fillStyle = 'rgba(115, 96, 70, 0.30)';
      ctx.fillRect(jx, y0, 2, ph);

      ctx.fillStyle = 'rgba(122, 104, 78, 0.36)';
      ctx.fillRect(0, y0, w, 1.5);
    }
  }, { repeatX: 5, repeatY: 1 });
}

function createFlutedColumnOmbreTexture(THREE) {
  return makeCanvasTexture(THREE, 1024, 512, (ctx, w, h) => {
    const tierTopY = Math.round(h * 0.70);
    const tierMidY = Math.round(h * 0.80);
    const tierBotY = Math.round(h * 0.90);

    ctx.fillStyle = '#f3f1ec';
    ctx.fillRect(0, 0, w, tierTopY);
    ctx.fillStyle = '#7ba6bc';
    ctx.fillRect(0, tierTopY, w, tierMidY - tierTopY);
    ctx.fillStyle = '#47758f';
    ctx.fillRect(0, tierMidY, w, tierBotY - tierMidY);
    ctx.fillStyle = '#1e4b64';
    ctx.fillRect(0, tierBotY, w, h - tierBotY);

    const fluteCount = 48;
    const fw = w / fluteCount;
    for (let i = 0; i < fluteCount; i++) {
      const x0 = i * fw;
      const fg = ctx.createLinearGradient(x0, 0, x0 + fw, 0);
      fg.addColorStop(0.0, 'rgba(16, 26, 36, 0.24)');
      fg.addColorStop(0.22, 'rgba(255, 255, 255, 0.14)');
      fg.addColorStop(0.48, 'rgba(255, 255, 255, 0.28)');
      fg.addColorStop(0.78, 'rgba(20, 32, 44, 0.10)');
      fg.addColorStop(1.0, 'rgba(12, 22, 32, 0.26)');
      ctx.fillStyle = fg;
      ctx.fillRect(x0, 0, fw, h);
    }

    for (const gy of [tierTopY, tierMidY, tierBotY]) {
      ctx.fillStyle = 'rgba(14, 28, 38, 0.34)';
      ctx.fillRect(0, gy - 1, w, 3);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.20)';
      ctx.fillRect(0, gy + 2, w, 2);
    }

    const topAO = ctx.createLinearGradient(0, 0, 0, h * 0.08);
    topAO.addColorStop(0, 'rgba(28, 32, 38, 0.22)');
    topAO.addColorStop(1, 'rgba(28, 32, 38, 0)');
    ctx.fillStyle = topAO;
    ctx.fillRect(0, 0, w, h * 0.08);

    const botAO = ctx.createLinearGradient(0, h * 0.94, 0, h);
    botAO.addColorStop(0, 'rgba(10, 18, 26, 0)');
    botAO.addColorStop(1, 'rgba(10, 18, 26, 0.36)');
    ctx.fillStyle = botAO;
    ctx.fillRect(0, h * 0.94, w, h * 0.06);
  });
}

function createClerestoryDaylightTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 256, (ctx, w, h) => {
    // Soft pale tropical Malaysian afternoon sky gradient (never clips to stark #FFF!)
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.0, '#7dbce4');
    g.addColorStop(0.32, '#a7d4f0');
    g.addColorStop(0.68, '#cde6f7');
    g.addColorStop(1.0, '#e6f3fb');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Soft bright afternoon cumulus cloud wisps
    const c1 = ctx.createRadialGradient(w * 0.28, h * 0.36, 12, w * 0.28, h * 0.36, 145);
    c1.addColorStop(0, 'rgba(255, 255, 255, 0.72)');
    c1.addColorStop(0.55, 'rgba(242, 249, 255, 0.30)');
    c1.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = c1;
    ctx.fillRect(0, 0, w, h);

    const c2 = ctx.createRadialGradient(w * 0.74, h * 0.56, 10, w * 0.74, h * 0.56, 125);
    c2.addColorStop(0, 'rgba(255, 255, 255, 0.62)');
    c2.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = c2;
    ctx.fillRect(0, 0, w, h);

    // Subtle soft window reveal shading along top & edges
    const topSh = ctx.createLinearGradient(0, 0, 0, 24);
    topSh.addColorStop(0, 'rgba(56, 84, 112, 0.22)');
    topSh.addColorStop(1, 'rgba(56, 84, 112, 0)');
    ctx.fillStyle = topSh;
    ctx.fillRect(0, 0, w, 24);
  });
}

function createCofferCeilingBounceTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 256, (ctx, w, h) => {
    // Soft sky-daylight bounce gradient across recessed vaulted plaster coffers
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.0, '#dce8f2');
    g.addColorStop(0.5, '#eef3f7');
    g.addColorStop(1.0, '#e6e4de');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Soft coffer perimeter ambient occlusion shadow
    ctx.strokeStyle = 'rgba(92, 104, 118, 0.24)';
    ctx.lineWidth = 18;
    ctx.strokeRect(9, 9, w - 18, h - 18);
  });
}

function createRecessedDownlightTexture(THREE) {
  return makeCanvasTexture(THREE, 256, 256, (ctx, w, h) => {
    // Soft photorealistic recessed plaster downlight can (ZERO harsh cartoon black ring!)
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx.clearRect(0, 0, w, h);

    // Soft warm plaster halo glow fading smoothly to alpha=0 on white soffit
    const halo = ctx.createRadialGradient(cx, cy, 24, cx, cy, 124);
    halo.addColorStop(0.0, 'rgba(255, 244, 214, 0.92)');
    halo.addColorStop(0.38, 'rgba(255, 236, 194, 0.44)');
    halo.addColorStop(0.72, 'rgba(255, 228, 178, 0.14)');
    halo.addColorStop(1.0, 'rgba(255, 224, 172, 0.0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, cy, 124, 0, Math.PI * 2);
    ctx.fill();

    // Subtle soft warm-greige recessed plaster trim flange (soft, architectural, never jet-black!)
    const rim = ctx.createRadialGradient(cx, cy, 34, cx, cy, 56);
    rim.addColorStop(0.0, 'rgba(202, 194, 180, 0.55)');
    rim.addColorStop(0.65, 'rgba(176, 168, 156, 0.48)');
    rim.addColorStop(0.88, 'rgba(235, 230, 222, 0.35)');
    rim.addColorStop(1.0, 'rgba(235, 230, 222, 0.0)');
    ctx.fillStyle = rim;
    ctx.beginPath();
    ctx.arc(cx, cy, 56, 0, Math.PI * 2);
    ctx.fill();

    // Luminous warm recessed LED optical core
    const core = ctx.createRadialGradient(cx, cy, 4, cx, cy, 38);
    core.addColorStop(0.0, '#ffffff');
    core.addColorStop(0.55, '#fff9e6');
    core.addColorStop(0.88, '#fce2ad');
    core.addColorStop(1.0, 'rgba(248, 218, 162, 0.0)');
    ctx.fillStyle = core;
    ctx.beginPath();
    ctx.arc(cx, cy, 38, 0, Math.PI * 2);
    ctx.fill();
  });
}

function createFloorSpecPoolTexture(THREE, innerRgba, midRgba) {
  return makeCanvasTexture(THREE, 256, 256, (ctx, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx.clearRect(0, 0, w, h);
    const rad = ctx.createRadialGradient(cx, cy, 6, cx, cy, 122);
    rad.addColorStop(0.0, innerRgba);
    rad.addColorStop(0.45, midRgba);
    rad.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, w, h);
  });
}

function createSamsungHeaderTexture(THREE) {
  return makeCanvasTexture(THREE, 1024, 128, (ctx, w, h) => {
    ctx.fillStyle = '#f6f7f9';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#e5e7eb';
    ctx.fillRect(0, h - 8, w, 8);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, 6);

    ctx.fillStyle = '#242d3b';
    ctx.font = '700 36px "Montserrat", "Inter", "Segoe UI", sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('SK 2A   KEDAI ALAT TELEKOMUNIKASI', 36, h * 0.52);

    ctx.fillStyle = '#1428a0';
    ctx.font = '800 30px "Montserrat", "Inter", sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('|   SAMSUNG', w - 36, h * 0.52);
  });
}

function createSamsungScreenTexture(THREE, title, subtitle, accentHex) {
  return makeCanvasTexture(THREE, 512, 320, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#07132b');
    g.addColorStop(0.5, '#0f285c');
    g.addColorStop(1, '#1e3a8a');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    const orb = ctx.createRadialGradient(w * 0.72, h * 0.42, 8, w * 0.72, h * 0.42, 145);
    orb.addColorStop(0, accentHex);
    orb.addColorStop(0.45, 'rgba(56, 189, 248, 0.42)');
    orb.addColorStop(1, 'rgba(15, 23, 42, 0)');
    ctx.fillStyle = orb;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#111827';
    ctx.fillRect(w * 0.64, 34, 120, 246);
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 4;
    ctx.strokeRect(w * 0.64, 34, 120, 246);
    const scrG = ctx.createLinearGradient(w * 0.65, 42, w * 0.87, 270);
    scrG.addColorStop(0, '#38bdf8');
    scrG.addColorStop(0.5, '#818cf8');
    scrG.addColorStop(1, '#0ea5e9');
    ctx.fillStyle = scrG;
    ctx.fillRect(w * 0.65 + 3, 42, 110, 230);

    ctx.fillStyle = '#ffffff';
    ctx.font = '800 34px "Montserrat", "Inter", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(title, 28, 108);
    ctx.fillStyle = '#bae6fd';
    ctx.font = '600 20px "Inter", sans-serif';
    ctx.fillText(subtitle, 28, 152);

    ctx.fillStyle = '#ffffff';
    ctx.font = '700 22px "Inter", sans-serif';
    ctx.fillText('✦ Galaxy AI is here', 28, 224);
  });
}

function createGood2uFasciaTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 160, (ctx, w, h) => {
    ctx.fillStyle = '#14171c';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 84px "Montserrat", "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Good2U', w * 0.5, h * 0.48);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 20px "Inter", sans-serif';
    ctx.fillText('CONCEPT STORE', w * 0.5, h * 0.84);
  });
}

function createChizuModernMenuTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 192, (ctx, w, h) => {
    // Sleek warm-cream & espresso minimalist Japanese bakery kiosk header (replaces clunky stick fence!)
    ctx.fillStyle = '#f5efe6';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#3b2416';
    ctx.fillRect(0, 0, w, 14);
    ctx.fillRect(0, h - 14, w, 14);
    ctx.fillStyle = '#29170d';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 54px "Montserrat", "Inter", sans-serif';
    ctx.fillText('CHIZU  チズ', w * 0.5, h * 0.46);
    ctx.fillStyle = '#0f766e';
    ctx.font = '700 22px "Inter", sans-serif';
    ctx.fillText('JAPANESE CHEESE TEA • ARTISAN TOAST', w * 0.5, h * 0.78);
  });
}

function createResToeRunFasciaTexture(THREE) {
  return makeCanvasTexture(THREE, 1024, 320, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#7d162c');
    g.addColorStop(0.5, '#691023');
    g.addColorStop(1, '#520b1a');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.lineWidth = 6;
    ctx.strokeRect(4, 4, w - 8, h - 8);

    ctx.save();
    ctx.shadowColor = 'rgba(255, 245, 240, 0.92)';
    ctx.shadowBlur = 16;
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 150px "Montserrat", "Inter", "Segoe UI", sans-serif';
    ctx.fillText('Res', w * 0.20, h * 0.53);
    ctx.fillText('Toe', w * 0.505, h * 0.53);
    ctx.fillText('Run', w * 0.81, h * 0.53);

    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(w * 0.352, h * 0.16, 10, h * 0.68);
    ctx.fillRect(w * 0.658, h * 0.16, 10, h * 0.68);
    ctx.restore();
  });
}

function createKedaiKasutPierTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 256, (ctx, w, h) => {
    // Bright crisp architectural cream-white plaster pier w/ BOLD unmistakable 'KEDAI KASUT'!
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#f8f6f0');
    g.addColorStop(1, '#efeae0');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Subtle crisp hairline vertical molding groove on left border
    ctx.fillStyle = 'rgba(90, 96, 106, 0.18)';
    ctx.fillRect(10, 0, 4, h);

    ctx.fillStyle = '#1f2630';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 76px "Montserrat", "Inter", "Segoe UI", sans-serif';
    ctx.fillText('KEDAI', w * 0.54, h * 0.36);
    ctx.fillText('KASUT', w * 0.54, h * 0.69);
  });
}

function createIndulgeStylePosterTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#2a8ab5');
    g.addColorStop(0.45, '#59b5d6');
    g.addColorStop(0.85, '#3b95be');
    g.addColorStop(1, '#1d6990');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    const glow = ctx.createRadialGradient(w * 0.28, h * 0.45, 10, w * 0.28, h * 0.45, 190);
    glow.addColorStop(0, 'rgba(255, 255, 255, 0.36)');
    glow.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    const cx = w * 0.75;
    const cy = h * 0.50;
    const med = ctx.createRadialGradient(cx, cy, 8, cx, cy, 88);
    med.addColorStop(0, '#fef08a');
    med.addColorStop(0.45, '#f97316');
    med.addColorStop(0.82, '#dc2626');
    med.addColorStop(1, 'rgba(185, 28, 28, 0)');
    ctx.fillStyle = med;
    ctx.beginPath();
    ctx.arc(cx, cy, 88, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(255, 248, 220, 0.85)';
    ctx.lineWidth = 4;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * 16, cy + Math.sin(a) * 16);
      ctx.lineTo(cx + Math.cos(a) * 62, cy + Math.sin(a) * 62);
      ctx.stroke();
    }

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'left';
    ctx.font = 'italic 700 54px "Georgia", "Playfair Display", serif';
    ctx.fillText('Indulge', 34, 96);
    ctx.font = '600 24px "Montserrat", "Inter", sans-serif';
    ctx.fillText('— in —', 110, 144);
    ctx.font = '900 50px "Montserrat", "Inter", sans-serif';
    ctx.fillText('STYLE', 48, 206);
  });
}

function createLifestyleEditorialPosterTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#f8d8de');
    g.addColorStop(0.55, '#f4c0cc');
    g.addColorStop(1, '#e89eb0');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    const vg = ctx.createRadialGradient(w * 0.42, h * 0.45, 20, w * 0.42, h * 0.45, 230);
    vg.addColorStop(0, 'rgba(255, 250, 252, 0.55)');
    vg.addColorStop(1, 'rgba(190, 24, 93, 0.08)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, w, h);

    const mx = w * 0.36;
    ctx.fillStyle = '#271a16';
    ctx.beginPath();
    ctx.ellipse(mx, 98, 42, 54, 0, 0, Math.PI * 2);
    ctx.fill();
    const topG = ctx.createLinearGradient(mx - 65, 138, mx + 65, 256);
    topG.addColorStop(0, '#4c1d95');
    topG.addColorStop(1, '#1e1b4b');
    ctx.fillStyle = topG;
    ctx.beginPath();
    ctx.moveTo(mx - 68, h);
    ctx.quadraticCurveTo(mx - 58, 146, mx, 142);
    ctx.quadraticCurveTo(mx + 58, 146, mx + 68, h);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#e3b296';
    ctx.fillRect(mx - 12, 118, 24, 30);
    const faceG = ctx.createRadialGradient(mx - 4, 84, 6, mx, 88, 30);
    faceG.addColorStop(0, '#f3cbb2');
    faceG.addColorStop(1, '#d69e80');
    ctx.fillStyle = faceG;
    ctx.beginPath();
    ctx.ellipse(mx, 88, 24, 30, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(mx - 22, 198, 86, 16);
    ctx.fillStyle = '#be123c';
    ctx.beginPath();
    ctx.moveTo(mx - 18, 198);
    ctx.lineTo(mx + 14, 174);
    ctx.lineTo(mx + 58, 186);
    ctx.lineTo(mx + 62, 198);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#500724';
    ctx.textAlign = 'left';
    ctx.font = '800 32px "Montserrat", "Inter", sans-serif';
    ctx.fillText('COMFORT', w * 0.56, 102);
    ctx.fillStyle = '#9f1239';
    ctx.font = '700 28px "Montserrat", "Inter", sans-serif';
    ctx.fillText('IN EVERY STEP', w * 0.56, 146);
    ctx.fillStyle = '#4c0519';
    ctx.font = '600 18px "Inter", sans-serif';
    ctx.fillText('FITFLOP • HOKA • ON', w * 0.56, 196);
  });
}

function createPromoCardTexture(THREE) {
  return makeCanvasTexture(THREE, 128, 192, (ctx, w, h) => {
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.fillStyle = '#fef08a';
    ctx.textAlign = 'center';
    ctx.font = '900 24px "Montserrat", "Inter", sans-serif';
    ctx.fillText('SPECIAL', w * 0.5, 58);
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 30px "Montserrat", "Inter", sans-serif';
    ctx.fillText('RM299', w * 0.5, 114);
    ctx.font = '700 16px "Inter", sans-serif';
    ctx.fillText('NEW ARRIVAL', w * 0.5, 158);
  });
}

function createYellowShoeboxFrontTexture(THREE) {
  return makeCanvasTexture(THREE, 256, 128, (ctx, w, h) => {
    ctx.fillStyle = '#facc15';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#fde047';
    ctx.fillRect(0, 0, w, 28);
    ctx.fillStyle = 'rgba(161, 98, 7, 0.35)';
    ctx.fillRect(0, 28, w, 5);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(18, 46, 108, 62);
    ctx.fillStyle = '#18181b';
    ctx.font = '800 16px "Inter", sans-serif';
    ctx.fillText('US 9  EU 42', 26, 68);
    for (let bx = 26; bx < 116; bx += 6) {
      ctx.fillRect(bx, 78, (bx % 12 === 0) ? 3 : 1.5, 22);
    }
    ctx.fillStyle = '#7f1d1d';
    ctx.font = '800 18px "Montserrat", "Inter", sans-serif';
    ctx.fillText('Res|Toe|Run', 138, 86);
  });
}

function createPromenade2FSignTexture(THREE) {
  return makeCanvasTexture(THREE, 1024, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#3a5572');
    g.addColorStop(1, '#2b425c');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(226, 240, 255, 0.55)';
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, w - 16, h - 16);

    ctx.fillStyle = '#20354c';
    ctx.fillRect(16, 16, 198, h - 32);
    ctx.fillStyle = '#93c5fd';
    ctx.font = '700 22px "Montserrat", "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('PROMENADE', 115, 68);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 104px "Montserrat", "Inter", sans-serif';
    ctx.fillText('2F', 115, 174);

    ctx.fillStyle = 'rgba(226, 240, 255, 0.28)';
    ctx.fillRect(228, 32, 3, h - 64);
    ctx.fillRect(610, 32, 3, h - 64);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 34px "Inter", sans-serif';
    ctx.fillText('↑  Old Wing • Centre Court', 252, 92);
    ctx.fillStyle = '#dbeafe';
    ctx.font = '600 28px "Inter", sans-serif';
    ctx.fillText('↑  1 Utama E • PJPAC • MRT', 252, 168);

    ctx.fillStyle = '#ffffff';
    ctx.font = '700 34px "Inter", sans-serif';
    ctx.fillText('←  Toilet • Lift • Baby', 636, 92);
    ctx.fillStyle = '#dbeafe';
    ctx.font = '600 28px "Inter", sans-serif';
    ctx.fillText('←  Escalator • Samsung', 636, 168);
  });
}

function createEscalatorCautionTexture(THREE) {
  return makeCanvasTexture(THREE, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#facc15';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#b91c1c';
    ctx.fillRect(0, 0, w, 62);
    ctx.strokeStyle = '#18181b';
    ctx.lineWidth = 8;
    ctx.strokeRect(4, 4, w - 8, h - 8);

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.font = '900 34px "Montserrat", "Inter", sans-serif';
    ctx.fillText('CAUTION', w * 0.5, 44);

    const cy = 124;
    for (let i = 0; i < 3; i++) {
      const cx = 56 + i * 72;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(cx, cy, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#dc2626';
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.fillStyle = '#18181b';
      ctx.fillRect(cx - 7, cy - 10, 14, 20);
    }

    ctx.fillStyle = '#18181b';
    ctx.font = '800 20px "Inter", sans-serif';
    ctx.fillText('HOLD HANDRAIL', w * 0.5, 190);
    ctx.fillText('WATCH YOUR STEP', w * 0.5, 224);
  });
}

function createBlueNeighborFasciaTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 160, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#1e40af');
    g.addColorStop(0.5, '#1d4ed8');
    g.addColorStop(1, '#1e3a8a');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 66px "Montserrat", "Inter", sans-serif';
    ctx.fillText('HYPERGEAR', w * 0.5, h * 0.48);
    ctx.fillStyle = '#bfdbfe';
    ctx.font = '700 20px "Inter", sans-serif';
    ctx.fillText('WATERPROOF OUTDOOR & LIFESTYLE', w * 0.5, h * 0.82);
  });
}

function createSoftAoDiscTexture(THREE) {
  return makeCanvasTexture(THREE, 256, 256, (ctx, w, h) => {
    const rad = ctx.createRadialGradient(w * 0.5, h * 0.5, 18, w * 0.5, h * 0.5, w * 0.49);
    rad.addColorStop(0.0, 'rgba(18, 22, 28, 0.58)');
    rad.addColorStop(0.42, 'rgba(18, 22, 28, 0.34)');
    rad.addColorStop(0.75, 'rgba(18, 22, 28, 0.11)');
    rad.addColorStop(1.0, 'rgba(18, 22, 28, 0.0)');
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, w, h);
  }, { srgb: false });
}

function createSoftAoStripTexture(THREE) {
  return makeCanvasTexture(THREE, 128, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0.0, 'rgba(18, 22, 28, 0.0)');
    g.addColorStop(0.28, 'rgba(18, 22, 28, 0.24)');
    g.addColorStop(0.5, 'rgba(18, 22, 28, 0.42)');
    g.addColorStop(0.72, 'rgba(18, 22, 28, 0.24)');
    g.addColorStop(1.0, 'rgba(18, 22, 28, 0.0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }, { srgb: false });
}

// ============================================================================
// TRUE 3D BACKLIT CHANNEL-LETTER BUILDER ('SAMSUNG')
// ============================================================================
const CHANNEL_FONT = {
  S: [
    [0.06, 0.82, 0.88, 0.18],
    [0.06, 0.44, 0.88, 0.17],
    [0.06, 0.0, 0.88, 0.18],
    [0.06, 0.44, 0.22, 0.56],
    [0.72, 0.0, 0.22, 0.56]
  ],
  A: [
    [0.08, 0.0, 0.21, 0.94],
    [0.71, 0.0, 0.21, 0.94],
    [0.14, 0.82, 0.72, 0.18],
    [0.16, 0.34, 0.68, 0.16]
  ],
  M: [
    [0.04, 0.0, 0.20, 1.0],
    [0.76, 0.0, 0.20, 1.0],
    [0.24, 0.56, 0.18, 0.44],
    [0.58, 0.56, 0.18, 0.44],
    [0.39, 0.34, 0.22, 0.34]
  ],
  U: [
    [0.06, 0.14, 0.22, 0.86],
    [0.72, 0.14, 0.22, 0.86],
    [0.08, 0.0, 0.84, 0.19]
  ],
  N: [
    [0.06, 0.0, 0.21, 1.0],
    [0.73, 0.0, 0.21, 1.0],
    [0.25, 0.56, 0.19, 0.36],
    [0.41, 0.32, 0.19, 0.34],
    [0.56, 0.08, 0.19, 0.34]
  ],
  G: [
    [0.06, 0.82, 0.88, 0.18],
    [0.06, 0.0, 0.88, 0.18],
    [0.06, 0.0, 0.22, 1.0],
    [0.72, 0.0, 0.22, 0.54],
    [0.48, 0.38, 0.46, 0.17]
  ]
};

function build3DChannelWord(THREE, parent, word, {
  x = 0,
  y = 0,
  z = 0,
  rotY = 0,
  letterW = 0.44,
  letterH = 0.46,
  gap = 0.14,
  depth = 0.09,
  faceMat,
  casingMat
}) {
  const wordGroup = new THREE.Group();
  wordGroup.position.set(x, y, z);
  if (rotY) wordGroup.rotation.y = rotY;

  const chars = Array.from(word);
  const totalW = chars.length * letterW + (chars.length - 1) * gap;
  const startX = -totalW * 0.5;

  for (let i = 0; i < chars.length; i++) {
    const strokes = CHANNEL_FONT[chars[i]];
    if (!strokes) continue;
    const lx = startX + i * (letterW + gap);
    for (let s = 0; s < strokes.length; s++) {
      const [sx, sy, sw, sh] = strokes[s];
      const bw = sw * letterW;
      const bh = sh * letterH;
      const cx = lx + (sx + sw * 0.5) * letterW;
      const cy = (sy + sh * 0.5 - 0.5) * letterH;

      const back = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, depth), casingMat);
      back.position.set(cx, cy, 0);
      wordGroup.add(back);

      const face = new THREE.Mesh(new THREE.BoxGeometry(bw * 0.94, bh * 0.94, 0.018), faceMat);
      face.position.set(cx, cy, depth * 0.5 + 0.008);
      wordGroup.add(face);
    }
  }
  parent.add(wordGroup);
  return wordGroup;
}

// ============================================================================
// MAIN BUILD ENTRYPOINT
// ============================================================================

export function build(ctx) {
  const { THREE, group, FLOORS } = ctx;
  const floorY = FLOORS && FLOORS[3] ? FLOORS[3].y : 18.0; // 2F = 18.0m

  const heroGroup = new THREE.Group();
  heroGroup.name = 'POV22_Promenade2F_Hero';
  group.add(heroGroup);

  function addStatic(geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, parent = heroGroup) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (rx || ry || rz) m.rotation.set(rx, ry, rz);
    m.castShadow = false;
    m.receiveShadow = false;
    parent.add(m);
    return m;
  }

  // ==========================================================================
  // SHARED CALIBRATED PBR MATERIALS (Bloom 1.25/0.14 tuned: diffuse <= 0.85!)
  // ==========================================================================
  const plasterWhiteMat = new THREE.MeshStandardMaterial({ color: '#e6e2d9', roughness: 0.56, metalness: 0.03 });
  const soffitStepMat = new THREE.MeshStandardMaterial({ color: '#d4cfc4', roughness: 0.58, metalness: 0.04 });
  const brightWhiteMat = new THREE.MeshStandardMaterial({ color: '#e8e6e0', roughness: 0.42, metalness: 0.04 });
  // Warm matte Res|Toe|Run showroom backwall (emissiveIntensity <= 0.14 so black shelves, shoes & yellow boxes pop crisply!)
  const luminousWhiteWallMat = new THREE.MeshStandardMaterial({
    color: '#e8e4dc',
    emissive: '#fff6e6',
    emissiveIntensity: 0.14,
    roughness: 0.54,
    metalness: 0.02
  });
  const warmCreamWallMat = new THREE.MeshStandardMaterial({ color: '#e5e0d6', roughness: 0.48, metalness: 0.03 });
  const concretePierMat = new THREE.MeshStandardMaterial({ color: '#dfdcd4', roughness: 0.62, metalness: 0.04 });
  const softVentMat = new THREE.MeshStandardMaterial({ color: '#bab6ae', roughness: 0.68, metalness: 0.12 });
  // Refined anodized slate-bronze aluminum mullions (never harsh pure #000!)
  const slateMullionMat = new THREE.MeshStandardMaterial({ color: '#333b46', roughness: 0.42, metalness: 0.45 });
  const matteBlackSteelMat = new THREE.MeshStandardMaterial({ color: '#1b1e24', roughness: 0.36, metalness: 0.62 });
  const brushedSteelMat = new THREE.MeshStandardMaterial({ color: '#cfd7df', roughness: 0.20, metalness: 0.88 });
  const darkPlinthMat = new THREE.MeshStandardMaterial({ color: '#2b323b', roughness: 0.32, metalness: 0.42 });
  const burgundyMat = new THREE.MeshStandardMaterial({ color: '#6b1124', roughness: 0.34, metalness: 0.12 });
  const cobaltBlueMat = new THREE.MeshStandardMaterial({ color: '#16388f', roughness: 0.34, metalness: 0.14 });
  const coralShopMat = new THREE.MeshStandardMaterial({ color: '#d85447', roughness: 0.42, metalness: 0.08 });
  const warmOakMat = new THREE.MeshStandardMaterial({ color: '#c09f76', roughness: 0.44, metalness: 0.06 });

  // Emissive HDR materials calibrated for tightened UnrealBloomPass (threshold: 1.25, strength: 0.14)
  const whiteChannelGlowMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#f4f9ff',
    emissiveIntensity: 1.55,
    roughness: 0.16,
    metalness: 0.05
  });
  const warmDownlightMat = new THREE.MeshStandardMaterial({
    color: '#fffef7',
    emissive: '#ffefd0',
    emissiveIntensity: 1.28,
    roughness: 0.18
  });
  const warmCoveWashMat = new THREE.MeshStandardMaterial({
    color: '#f5efe2',
    emissive: '#ffe9be',
    emissiveIntensity: 0.55,
    roughness: 0.32
  });
  const coolShelfLedMat = new THREE.MeshStandardMaterial({
    color: '#fffbf0',
    emissive: '#fff2d6',
    emissiveIntensity: 0.88,
    roughness: 0.22
  });
  const cyanKioskLedMat = new THREE.MeshStandardMaterial({
    color: '#e0f2fe',
    emissive: '#7dd3fc',
    emissiveIntensity: 1.15,
    roughness: 0.22
  });
  const signEdgeGlowMat = new THREE.MeshStandardMaterial({
    color: '#e8f3ff',
    emissive: '#bae6fd',
    emissiveIntensity: 1.05,
    roughness: 0.22
  });

  // Tempered clear architectural glass + frosted architectural modesty glass
  const temperedGlassMat = new THREE.MeshStandardMaterial({
    color: '#b8dce8',
    roughness: 0.08,
    metalness: 0.18,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const frostedModestyGlassMat = new THREE.MeshStandardMaterial({
    color: '#d4e2ea',
    roughness: 0.26,
    metalness: 0.10,
    transparent: true,
    opacity: 0.54,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const glassEdgeMat = new THREE.MeshStandardMaterial({
    color: '#88c5d4',
    emissive: '#8fd1e0',
    emissiveIntensity: 0.24,
    roughness: 0.12,
    metalness: 0.22,
    transparent: true,
    opacity: 0.60,
    depthWrite: false
  });

  // High-res Procedural Canvas2D Textures & Materials (calibrated <= 0.85 albedo so zero bloom washout!)
  const creamTileTex = createSatinCreamTileTexture(THREE);
  const satinCreamFloorMat = new THREE.MeshStandardMaterial({
    color: '#e2dcd1',
    map: creamTileTex,
    roughness: 0.16,
    metalness: 0.20,
    envMapIntensity: 1.45
  });

  const blondeOakTex = createBlondeOakBorderTexture(THREE);
  const blondeOakBorderMat = new THREE.MeshStandardMaterial({
    color: '#dfd3bf',
    map: blondeOakTex,
    roughness: 0.22,
    metalness: 0.12,
    envMapIntensity: 1.18
  });

  const flutedColTex = createFlutedColumnOmbreTexture(THREE);
  const flutedColMat = new THREE.MeshStandardMaterial({
    color: '#f0eee9',
    map: flutedColTex,
    roughness: 0.32,
    metalness: 0.09
  });

  // Soft pale sky-blue clerestory glass (emissiveIntensity 0.62 preserves rich sky-blue gradient cleanly!)
  const clerestoryTex = createClerestoryDaylightTexture(THREE);
  const clerestoryGlassMat = new THREE.MeshStandardMaterial({
    color: '#cde5f6',
    map: clerestoryTex,
    emissive: '#9fd2f2',
    emissiveMap: clerestoryTex,
    emissiveIntensity: 0.62,
    roughness: 0.16,
    metalness: 0.06
  });

  const cofferBounceTex = createCofferCeilingBounceTexture(THREE);
  const cofferBounceMat = new THREE.MeshStandardMaterial({
    color: '#e6eaee',
    map: cofferBounceTex,
    emissive: '#cfe3f2',
    emissiveMap: cofferBounceTex,
    emissiveIntensity: 0.14,
    roughness: 0.56,
    metalness: 0.03
  });

  // Soft photorealistic recessed plaster downlight decal material (NO cartoon black rings!)
  const downlightTex = createRecessedDownlightTexture(THREE);
  const softDownlightDecalMat = new THREE.MeshBasicMaterial({
    color: '#fffbf2',
    map: downlightTex,
    transparent: true,
    opacity: 0.92,
    depthWrite: false
  });

  // Delicate satin floor specular reflection bounce pools (subtle sheen, NEVER milky white fog!)
  const warmFloorReflTex = createFloorSpecPoolTexture(THREE, 'rgba(255, 246, 224, 0.24)', 'rgba(255, 236, 200, 0.08)');
  const warmFloorReflMat = new THREE.MeshBasicMaterial({
    color: '#fff8e6',
    map: warmFloorReflTex,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  const skyFloorReflTex = createFloorSpecPoolTexture(THREE, 'rgba(195, 224, 244, 0.22)', 'rgba(184, 216, 238, 0.07)');
  const skyFloorReflMat = new THREE.MeshBasicMaterial({
    color: '#d8edfc',
    map: skyFloorReflTex,
    transparent: true,
    opacity: 0.36,
    depthWrite: false
  });
  const colReflTex = createFloorSpecPoolTexture(THREE, 'rgba(24, 66, 92, 0.24)', 'rgba(30, 78, 106, 0.08)');
  const colReflMat = new THREE.MeshBasicMaterial({
    color: '#1c4d66',
    map: colReflTex,
    transparent: true,
    opacity: 0.68,
    depthWrite: false
  });

  const aoDiscTex = createSoftAoDiscTexture(THREE);
  const aoDiscMat = new THREE.MeshBasicMaterial({
    color: '#11161d',
    map: aoDiscTex,
    transparent: true,
    opacity: 0.76,
    depthWrite: false
  });
  const aoStripTex = createSoftAoStripTexture(THREE);
  const aoStripMat = new THREE.MeshBasicMaterial({
    color: '#11161d',
    map: aoStripTex,
    transparent: true,
    opacity: 0.58,
    depthWrite: false
  });

  function addAoDisc(x, z, radius) {
    const m = addStatic(
      new THREE.PlaneGeometry(radius * 2, radius * 2),
      aoDiscMat,
      x,
      floorY + 0.0315,
      z,
      -Math.PI / 2
    );
    m.renderOrder = 4;
    return m;
  }

  function addAoStrip(x, z, width, length, rotY = 0) {
    const m = addStatic(
      new THREE.PlaneGeometry(width, length),
      aoStripMat,
      x,
      floorY + 0.0315,
      z,
      -Math.PI / 2,
      rotY,
      0
    );
    m.renderOrder = 4;
    return m;
  }

  // ==========================================================================
  // 1. ELEVATED 2F/3F VAULTED CLERESTORY DAYLIGHT ATRIUM (TOP-LEFT sx=0..44%)
  //    Round-30 360° Cohesion: strictly tucked inside pv3 void (z<=4.02),
  //    solid double-sided glazing (0 FrontSide paper backfaces), and ZERO 3F
  //    walkway cross-walls or opaque North void blockers!
  // ==========================================================================
  {
    const clerZ = 3.92; // Strictly inside 3F pv3 void (zMin=-4.2..zMax=+4.2) so 0 overlap w/ 3F South walkway!
    const bayXs = [-24.0, -19.5, -15.0, -10.5, -6.0, -1.5];

    // Creamy-white architectural spandrel beam below clerestory windows (y=23.35..24.35)
    addStatic(new THREE.BoxGeometry(24.0, 1.02, 0.30), concretePierMat, -12.75, 23.86, clerZ);
    // Soft pale recessed architectural vent grilles facing -Z into atrium
    const ventGeo = new THREE.CircleGeometry(0.10, 10);
    for (let vx = -21.75; vx <= -3.75; vx += 2.25) {
      addStatic(ventGeo, softVentMat, vx, 23.78, clerZ - 0.155, 0, Math.PI, 0);
    }

    // Structural white concrete piers (strictly inside pv3 z<=4.08) + transverse vaulted white roof beams
    const pierGeo = new THREE.BoxGeometry(0.64, 3.62, 0.50);
    const transBeamGeo = new THREE.BoxGeometry(0.54, 0.42, 8.20);
    for (let i = 0; i < bayXs.length; i++) {
      const px = bayXs[i];
      addStatic(pierGeo, concretePierMat, px, 25.15, clerZ - 0.10);
      addStatic(transBeamGeo, plasterWhiteMat, px, 26.85, 0.0);
    }

    // Solid double-sided luminous pale sky-blue 5x2 clerestory glazing (BoxGeometry -> 0 FrontSide backfaces on 3F!)
    const paneW = 3.88;
    const paneH = 2.32;
    const paneGeo = new THREE.BoxGeometry(paneW, paneH, 0.045);
    const mullVGeo = new THREE.BoxGeometry(0.055, paneH + 0.04, 0.10);
    const mullHGeo = new THREE.BoxGeometry(paneW + 0.06, 0.065, 0.10);
    const roofCofferGeo = new THREE.BoxGeometry(3.96, 0.12, 8.15);
    const roofSkylightGeo = new THREE.BoxGeometry(3.84, 0.04, 5.4);

    for (let i = 0; i < bayXs.length - 1; i++) {
      const bx = (bayXs[i] + bayXs[i + 1]) * 0.5;
      addStatic(paneGeo, clerestoryGlassMat, bx, 25.52, clerZ + 0.02);

      for (const hy of [24.38, 25.52, 26.66]) {
        addStatic(mullHGeo, slateMullionMat, bx, hy, clerZ);
      }
      for (let m = 0; m <= 5; m++) {
        const mx = bx - paneW * 0.5 + (m / 5) * paneW;
        addStatic(mullVGeo, slateMullionMat, mx, 25.52, clerZ);
      }

      // Soft daylight-tinted vaulted coffer ceiling panels strictly overhead (cy <= 26.94 -> 100% visible on 2F!)
      addStatic(roofCofferGeo, cofferBounceMat, bx, 26.94, 0.0);
      addStatic(roofSkylightGeo, clerestoryGlassMat, bx, 26.86, 0.4);
    }

    // Slim overhead North clerestory cornice beam strictly ABOVE 3F headroom (y=26.64..26.98)
    // Leaves 3F North Promenade 100% open & unobstructed (0 trapped 3F pockets, 0 walkway walls!)
    addStatic(new THREE.BoxGeometry(24.0, 0.34, 0.28), plasterWhiteMat, -12.75, 26.81, -4.02);
  }

  // ==========================================================================
  // 2. 'SK 2A KEDAI ALAT TELEKOMUNIKASI | SAMSUNG' WHITE-FRAMED EXPERIENCE KIOSK,
  //    UNOBSTRUCTED 'Good2U' FAR-LEFT & MODERN MINIMALIST WRAP ON k-chizu
  // ==========================================================================
  {
    const kx = -11.0;
    const kz = 6.3;
    const kw = 4.96;
    const kd = 3.16;
    const kFrontZ = kz - kd * 0.5; // +4.72
    const kBackZ = kz + kd * 0.5;  // +7.88
    const kEastX = kx + kw * 0.5;  // -8.52
    const kWestX = kx - kw * 0.5;  // -13.48

    // Crisp architectural raised kiosk platform + dark perimeter kick & contact AO
    addStatic(new THREE.BoxGeometry(kw + 0.06, 0.09, kd + 0.06), darkPlinthMat, kx, floorY + 0.045, kz);
    addStatic(new THREE.BoxGeometry(kw + 0.02, 0.035, kd + 0.02), brightWhiteMat, kx, floorY + 0.105, kz);
    addAoStrip(kx, kFrontZ - 0.18, 0.55, kw + 0.4, Math.PI / 2);

    // 4 crisp matte-white square aluminum corner posts
    const postGeo = new THREE.BoxGeometry(0.18, 3.44, 0.18);
    // Keep front-East post cleanly to the right of left fluted column (-8.92 -> sx=15.8%!)
    // and mask legacy rear-East corner cleanly in dark charcoal so ZERO white 'SA...' pokes left of column!
    addStatic(postGeo, brightWhiteMat, kWestX + 0.09, floorY + 1.80, kFrontZ + 0.09);
    addStatic(postGeo, brightWhiteMat, -8.92, floorY + 1.80, kFrontZ + 0.09);
    addStatic(postGeo, brightWhiteMat, kWestX + 0.09, floorY + 1.80, kBackZ - 0.09);
    addStatic(postGeo, matteBlackSteelMat, kEastX - 0.09, floorY + 1.80, kBackZ - 0.09);

    // Slim crisp matte-white front architrave beam strictly right of left column (x = -13.48..-8.84 -> sx = 15.6..29.8%)
    const samFrontW = 4.64;
    const samFrontX = -11.16;
    const samHdrTex = createSamsungHeaderTexture(THREE);
    const samHdrMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      map: samHdrTex,
      roughness: 0.34,
      metalness: 0.06
    });
    const frontBeamMats = [brightWhiteMat, brightWhiteMat, brightWhiteMat, brightWhiteMat, samHdrMat, samHdrMat];
    addStatic(new THREE.BoxGeometry(samFrontW, 0.28, 0.20), frontBeamMats, samFrontX, floorY + 3.48, kFrontZ + 0.06, 0, Math.PI, 0);
    addStatic(new THREE.BoxGeometry(samFrontW, 0.28, 0.20), brightWhiteMat, samFrontX, floorY + 3.48, kBackZ - 0.08);
    addStatic(new THREE.BoxGeometry(0.20, 0.28, kd), brightWhiteMat, kWestX + 0.08, floorY + 3.48, kz);

    // Matte-charcoal architectural masking shield over base k-samsung East & Front gantry face
    // Completely eliminates legacy 'SA...' peeking left of COL (-7.5, +4.1) (sx 7..12%)!
    addStatic(new THREE.BoxGeometry(samFrontW - 0.22, 0.64, 0.16), matteBlackSteelMat, samFrontX, floorY + 3.00, kFrontZ + 0.14);
    addStatic(new THREE.BoxGeometry(0.46, 0.88, kd + 0.14), matteBlackSteelMat, kEastX - 0.12, floorY + 3.06, kz);
    addStatic(new THREE.BoxGeometry(0.14, 0.62, kd - 0.36), matteBlackSteelMat, kWestX + 0.14, floorY + 3.00, kz);

    // TRUE 3D EXTRUDED BACKLIT PURE-WHITE 'SAMSUNG' CHANNEL LETTERS (front -Z ONLY — zero duplicate side bleed!)
    build3DChannelWord(THREE, heroGroup, 'SAMSUNG', {
      x: samFrontX,
      y: floorY + 2.98,
      z: kFrontZ - 0.02,
      rotY: Math.PI,
      letterW: 0.42,
      letterH: 0.46,
      gap: 0.14,
      depth: 0.09,
      faceMat: whiteChannelGlowMat,
      casingMat: darkPlinthMat
    });

    // Illuminated underside canopy LED strips
    addStatic(new THREE.BoxGeometry(samFrontW - 0.6, 0.04, 0.10), whiteChannelGlowMat, samFrontX, floorY + 3.30, kFrontZ + 0.45);
    addStatic(new THREE.BoxGeometry(samFrontW - 0.6, 0.04, 0.10), whiteChannelGlowMat, samFrontX, floorY + 3.30, kBackZ - 0.45);

    // Illuminated smartphone experience demo island + live Galaxy S25 Ultra / Z Fold displays
    const scrTex1 = createSamsungScreenTexture(THREE, 'Galaxy S25 Ultra', 'TITANIUM • 200MP', '#38bdf8');
    const scrTex2 = createSamsungScreenTexture(THREE, 'Galaxy Z Fold6', 'UNFOLD GALAXY AI', '#818cf8');
    const scrMat1 = new THREE.MeshStandardMaterial({
      color: '#ffffff', map: scrTex1, emissive: '#e0f2fe', emissiveMap: scrTex1, emissiveIntensity: 0.95, roughness: 0.16
    });
    const scrMat2 = new THREE.MeshStandardMaterial({
      color: '#ffffff', map: scrTex2, emissive: '#e0e7ff', emissiveMap: scrTex2, emissiveIntensity: 0.95, roughness: 0.16
    });

    const tblZ = kFrontZ + 0.68;
    addStatic(new THREE.BoxGeometry(3.45, 0.86, 0.86), brightWhiteMat, samFrontX, floorY + 0.54, tblZ);
    addStatic(new THREE.BoxGeometry(3.52, 0.06, 0.92), matteBlackSteelMat, samFrontX, floorY + 0.98, tblZ);
    addStatic(new THREE.BoxGeometry(3.48, 0.045, 0.04), cyanKioskLedMat, samFrontX, floorY + 0.16, tblZ - 0.43);

    const phoneBodyGeo = new THREE.BoxGeometry(0.11, 0.025, 0.20);
    const phoneScrGeo = new THREE.BoxGeometry(0.095, 0.01, 0.18);
    const riserGeo = new THREE.BoxGeometry(0.18, 0.08, 0.24);
    for (let p = 0; p < 4; p++) {
      const px = samFrontX - 1.26 + p * 0.84;
      addStatic(riserGeo, brightWhiteMat, px, floorY + 1.04, tblZ - 0.14);
      addStatic(phoneBodyGeo, matteBlackSteelMat, px, floorY + 1.11, tblZ - 0.14, 0.36, 0, 0);
      addStatic(phoneScrGeo, cyanKioskLedMat, px, floorY + 1.125, tblZ - 0.14, 0.36, 0, 0);
    }
    addStatic(new THREE.BoxGeometry(0.76, 0.44, 0.045), [matteBlackSteelMat, matteBlackSteelMat, matteBlackSteelMat, matteBlackSteelMat, scrMat1, scrMat1], samFrontX - 0.85, floorY + 1.24, tblZ + 0.18, 0.22, Math.PI, 0);
    addStatic(new THREE.BoxGeometry(0.76, 0.44, 0.045), [matteBlackSteelMat, matteBlackSteelMat, matteBlackSteelMat, matteBlackSteelMat, scrMat2, scrMat2], samFrontX + 0.85, floorY + 1.24, tblZ + 0.18, 0.22, Math.PI, 0);
    addStatic(new THREE.BoxGeometry(0.68, 2.05, 0.14), matteBlackSteelMat, kWestX + 0.55, floorY + 1.14, kz + 0.55);
    addStatic(new THREE.PlaneGeometry(0.58, 1.35), scrMat1, kWestX + 0.55, floorY + 1.32, kz + 0.47, 0, Math.PI, 0);

    // --- NEUTRAL CREAM ARCHITECTURAL MALL PIER MASKING FAR-LEFT LEGACY DUPLICATE & YELLOW STRIPES (sx = 0..10%) ---
    // Flush strictly at perimeter storefront line (z = +9.54, outside walkZ = 9.0 -> 0 walkway obstruction!)
    addStatic(new THREE.BoxGeometry(5.2, 5.25, 0.24), warmCreamWallMat, -7.55, floorY + 2.625, 9.54);
    addStatic(new THREE.BoxGeometry(5.24, 0.14, 0.28), darkPlinthMat, -7.55, floorY + 0.07, 9.54);
    addStatic(new THREE.BoxGeometry(5.24, 0.10, 0.28), soffitStepMat, -7.55, floorY + 3.45, 9.52);
    for (const rx of [-9.4, -7.6, -5.8]) {
      addStatic(new THREE.BoxGeometry(0.05, 5.15, 0.27), soffitStepMat, rx, floorY + 2.62, 9.52);
    }

    // --- REFINED MINIMALIST WRAP OVER LEGACY WOOD-STICK k-chizu (x=-17.0, z=6.3, sx=31..38%) ---
    // Cleanly encases the raw vertical wood sticks behind a sleek cream-plaster & warm-oak modern tea bar!
    const chizuTex = createChizuModernMenuTexture(THREE);
    const chizuHdrMat = new THREE.MeshStandardMaterial({
      color: '#ffffff', map: chizuTex, emissive: '#fffbeb', emissiveMap: chizuTex, emissiveIntensity: 0.24, roughness: 0.36
    });
    addStatic(new THREE.BoxGeometry(4.42, 1.06, 2.38), warmCreamWallMat, -17.0, floorY + 0.53, 6.3);
    addStatic(new THREE.BoxGeometry(4.48, 0.08, 2.44), warmOakMat, -17.0, floorY + 1.08, 6.3);
    // Clean solid warm-cream front transom masking stick wall cleanly + sleek header fascia
    addStatic(new THREE.BoxGeometry(4.44, 0.72, 0.44), [warmOakMat, warmOakMat, warmOakMat, warmCreamWallMat, chizuHdrMat, chizuHdrMat], -17.0, floorY + 2.86, 5.42, 0, Math.PI, 0);
    addStatic(new THREE.BoxGeometry(4.36, 1.62, 0.16), warmCreamWallMat, -17.0, floorY + 1.92, 5.20);
    addStatic(new THREE.BoxGeometry(3.85, 0.04, 0.06), warmCoveWashMat, -17.0, floorY + 2.48, 5.14);
    addAoStrip(-17.0, 5.05, 0.45, 4.5, Math.PI / 2);
  }

  // ==========================================================================
  // 3. FRAMELESS CLEAR TEMPERED-GLASS + BRUSHED-STAINLESS VOID BALUSTRADES
  //    (Duplicate 4-newel escalator loop REMOVED -> zero left-column clipping!)
  // ==========================================================================
  {
    function buildHeroGlassBalustrade(x1, z1, x2, z2) {
      const dx = x2 - x1;
      const dz = z2 - z1;
      const len = Math.hypot(dx, dz);
      if (len < 0.2) return;
      const cx = (x1 + x2) * 0.5;
      const cz = (z1 + z2) * 0.5;
      const rotY = Math.atan2(dx, dz);

      const bg = new THREE.Group();
      bg.position.set(cx, floorY, cz);
      bg.rotation.y = rotY;
      heroGroup.add(bg);

      addStatic(new THREE.BoxGeometry(0.11, 0.15, len + 0.04), brushedSteelMat, 0, 0.075, 0, 0, 0, 0, bg);
      addStatic(new THREE.BoxGeometry(0.13, 0.03, len + 0.06), darkPlinthMat, 0, 0.015, 0, 0, 0, 0, bg);

      const segs = Math.max(1, Math.round(len / 1.45));
      const segLen = len / segs;
      const panelGeo = new THREE.BoxGeometry(0.022, 0.94, segLen - 0.022);
      const seamGeo = new THREE.BoxGeometry(0.026, 0.94, 0.014);
      const standoffLoGeo = new THREE.CylinderGeometry(0.032, 0.032, 0.065, 6);
      const standoffHiGeo = new THREE.CylinderGeometry(0.026, 0.026, 0.055, 6);
      for (let i = 0; i < segs; i++) {
        const lz = -len * 0.5 + (i + 0.5) * segLen;
        addStatic(panelGeo, temperedGlassMat, 0, 0.62, lz, 0, 0, 0, bg);
        if (i > 0) {
          addStatic(seamGeo, glassEdgeMat, 0, 0.62, -len * 0.5 + i * segLen, 0, 0, 0, bg);
        }
        addStatic(standoffLoGeo, brushedSteelMat, 0, 0.26, lz - segLen * 0.26, 0, 0, Math.PI / 2, bg);
        addStatic(standoffHiGeo, brushedSteelMat, 0, 0.92, lz + segLen * 0.26, 0, 0, Math.PI / 2, bg);
      }

      addStatic(new THREE.BoxGeometry(0.028, 0.018, len), glassEdgeMat, 0, 1.095, 0, 0, 0, 0, bg);
      addStatic(new THREE.CylinderGeometry(0.038, 0.038, len + 0.08, 10), brushedSteelMat, 0, 1.125, 0, Math.PI / 2, 0, 0, bg);
      addStatic(new THREE.CylinderGeometry(0.022, 0.022, len, 8), brushedSteelMat, -0.075, 0.96, 0, Math.PI / 2, 0, 0, bg);

      addAoStrip(cx, cz, 0.34, len + 0.16, rotY);
    }

    // Exact perimeter balustrades matching single-source 2F pv2 [-3.2..6.2,-2.9..2.9] & escWell [-16.2..-6.54,-2.25..2.25]
    // Leaves the 3.34m cross-bridge landing (x = -6.54..-3.2) 100% open & walkable!
    buildHeroGlassBalustrade(-3.22, -2.92, 6.20, -2.92);
    buildHeroGlassBalustrade(-3.22, -2.92, -3.22, 2.92);
    buildHeroGlassBalustrade(-16.2, -2.28, -6.54, -2.28);
    buildHeroGlassBalustrade(-16.2, -2.28, -16.2, 2.28);
    // Symmetric South escalator-well glass balustrade strictly aligned to escWell.xMax = -6.54
    buildHeroGlassBalustrade(-16.2, 2.30, -6.58, 2.30);
    addStatic(new THREE.BoxGeometry(2.10, 0.92, 0.03), frostedModestyGlassMat, -7.64, floorY + 0.60, 2.32);
    addStatic(new THREE.BoxGeometry(0.08, 1.14, 0.08), brushedSteelMat, -6.58, floorY + 0.57, 2.30);

    // Crisp yellow-and-red Malaysian escalator safety caution plaque mounted cleanly on near North void glass!
    const cautionTex = createEscalatorCautionTexture(THREE);
    const cautionMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      map: cautionTex,
      roughness: 0.32,
      metalness: 0.05
    });
    addStatic(new THREE.BoxGeometry(0.38, 0.40, 0.024), matteBlackSteelMat, -6.72, floorY + 0.56, -2.28);
    addStatic(new THREE.PlaneGeometry(0.35, 0.37), cautionMat, -6.72, floorY + 0.56, -2.30, 0, Math.PI, 0);
  }

  // ==========================================================================
  // 4. 3D FINE-FLUTED WHITE COLUMNS W/ 3-TIER SATIN TEAL-SLATE OMBRE COLLARS
  //    BOTH North (y=23.16) & South (y=23.42) columns seat FLUSH into capitals!
  // ==========================================================================
  {
    const colSpecs = [
      { cx: -7.5, cz: -4.1, topY: floorY + 5.14, reeds: 28 },  // Hero center-left col -> seats into stepped beam (23.14)
      { cx: -7.5, cz: 4.1, topY: floorY + 5.42, reeds: 18 },   // Left col beside Samsung -> seats into clerestory spandrel (23.35)
      { cx: -21.2, cz: -4.1, topY: floorY + 5.14, reeds: 0 },  // Distant North corridor col
      { cx: -21.2, cz: 4.1, topY: floorY + 5.42, reeds: 0 }    // Distant South void col
    ];

    const tierWhiteMat = new THREE.MeshStandardMaterial({ color: '#f3f1ec', roughness: 0.36, metalness: 0.06 });
    const tier1Mat = new THREE.MeshStandardMaterial({ color: '#7ea8bd', roughness: 0.28, metalness: 0.10 });
    const tier2Mat = new THREE.MeshStandardMaterial({ color: '#477690', roughness: 0.26, metalness: 0.12 });
    const tier3Mat = new THREE.MeshStandardMaterial({ color: '#1e4b64', roughness: 0.24, metalness: 0.14 });
    const plinthRingGeo = new THREE.CylinderGeometry(0.465, 0.475, 0.10, 20, 1, true);
    const grooveRingGeo = new THREE.CylinderGeometry(0.486, 0.486, 0.016, 20, 1, true);
    const capNeckGeo = new THREE.CylinderGeometry(0.515, 0.495, 0.10, 20, 1, true);
    const capCrownGeo = new THREE.CylinderGeometry(0.56, 0.54, 0.12, 20);
    const bandReedGeo = new THREE.BoxGeometry(0.022, 0.47, 0.016);

    for (let ci = 0; ci < colSpecs.length; ci++) {
      const { cx, cz, topY, reeds } = colSpecs[ci];
      const colH = topY - (floorY + 0.08);
      const shaftGeo = new THREE.CylinderGeometry(0.478, 0.478, colH, 24, 1, true);

      // Recessed dark metallic base plinth
      addStatic(plinthRingGeo, darkPlinthMat, cx, floorY + 0.05, cz);
      // Full-height flush fluted ombre shaft extending all the way into structural ceiling beam
      addStatic(shaftGeo, flutedColMat, cx, floorY + 0.08 + colH * 0.5, cz);
      // Sculpted 2-step architectural plaster capital collar flush into ceiling / spandrel beam!
      addStatic(capNeckGeo, soffitStepMat, cx, topY - 0.15, cz);
      addStatic(capCrownGeo, plasterWhiteMat, cx, topY - 0.04, cz);

      for (const gy of [floorY + 1.56, floorY + 1.07, floorY + 0.58]) {
        addStatic(grooveRingGeo, darkPlinthMat, cx, gy, cz);
      }

      if (reeds > 0) {
        const upperH = topY - 0.20 - (floorY + 1.58);
        const upperReedGeo = new THREE.BoxGeometry(0.022, upperH, 0.016);
        const rRad = 0.483;
        for (let r = 0; r < reeds; r++) {
          const ang = (r / reeds) * Math.PI * 2;
          const rx = cx + Math.cos(ang) * rRad;
          const rz = cz + Math.sin(ang) * rRad;
          const ry = -ang;
          addStatic(upperReedGeo, tierWhiteMat, rx, floorY + 1.58 + upperH * 0.5, rz, 0, ry, 0);
          addStatic(bandReedGeo, tier1Mat, rx, floorY + 1.32, rz, 0, ry, 0);
          addStatic(bandReedGeo, tier2Mat, rx, floorY + 0.83, rz, 0, ry, 0);
          addStatic(bandReedGeo, tier3Mat, rx, floorY + 0.34, rz, 0, ry, 0);
        }
      }

      addAoDisc(cx, cz, 1.18);
    }

    // Subtle deep-teal satin floor reflection smear directly in front of hero column (-7.5, -4.1)
    const colRefl = addStatic(new THREE.PlaneGeometry(1.05, 1.95), colReflMat, -6.55, floorY + 0.0305, -4.45, -Math.PI / 2, 0.32, 0);
    colRefl.renderOrder = 3;
  }

  // ==========================================================================
  // 5. CENTERED HANGING '2F' PROMENADE WAYFINDING SIGN DOWN CORRIDOR
  // ==========================================================================
  {
    const sx = -17.2;
    const sy = floorY + 3.82;
    const sz = -6.35;
    const signW = 2.35;
    const signH = 0.58;

    const signTex = createPromenade2FSignTexture(THREE);
    const signFaceMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      map: signTex,
      emissive: '#dbeafe',
      emissiveMap: signTex,
      emissiveIntensity: 0.52,
      roughness: 0.24,
      metalness: 0.12
    });

    const signGrp = new THREE.Group();
    signGrp.position.set(sx, sy, sz);
    signGrp.rotation.y = Math.PI / 2;
    heroGroup.add(signGrp);

    addStatic(new THREE.BoxGeometry(signW, signH, 0.10), darkPlinthMat, 0, 0, 0, 0, 0, 0, signGrp);
    addStatic(new THREE.BoxGeometry(signW + 0.04, 0.035, 0.12), signEdgeGlowMat, 0, signH * 0.5 + 0.015, 0, 0, 0, 0, signGrp);
    addStatic(new THREE.BoxGeometry(signW + 0.04, 0.035, 0.12), signEdgeGlowMat, 0, -signH * 0.5 - 0.015, 0, 0, 0, 0, signGrp);
    addStatic(new THREE.PlaneGeometry(signW - 0.04, signH - 0.04), signFaceMat, 0, 0, 0.056, 0, 0, 0, signGrp);
    addStatic(new THREE.PlaneGeometry(signW - 0.04, signH - 0.04), signFaceMat, 0, 0, -0.056, 0, Math.PI, 0, signGrp);

    const rodH = 22.94 - (sy + signH * 0.5);
    const rodGeo = new THREE.CylinderGeometry(0.016, 0.016, rodH, 8);
    for (const rOff of [-0.78, 0.78]) {
      addStatic(rodGeo, brushedSteelMat, rOff, signH * 0.5 + rodH * 0.5, 0, 0, 0, 0, signGrp);
      addStatic(new THREE.CylinderGeometry(0.048, 0.048, 0.03, 10), brushedSteelMat, rOff, signH * 0.5 + rodH - 0.01, 0, 0, 0, 0, signGrp);
    }
  }

  // ==========================================================================
  // 6. FOREGROUND RIGHT HERO 'Res|Toe|Run' FOOTWEAR BOUTIQUE (sx = 79..100%)
  //    + COBALT-BLUE NEIGHBOR + CLEAN WHITE STEPPED SOFFIT W/ SOFT WARM CANS
  // ==========================================================================
  {
    // --- 6A. WARM-WHITE 'KEDAI KASUT' ARCHITECTURAL PIER & PORTAL SURROUND ---
    const kedaiTex = createKedaiKasutPierTexture(THREE);
    const kedaiMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      map: kedaiTex,
      roughness: 0.40,
      metalness: 0.03
    });

    // Upper full-width warm-white plaster fascia surround (x = -9.55..-3.50, y = 21.18..22.92)
    addStatic(new THREE.BoxGeometry(6.05, 1.74, 0.48), warmCreamWallMat, -6.525, floorY + 4.05, -9.42);
    // Stepped crisp white architectural 'KEDAI KASUT' pier header proud at z=-9.02, x=-9.55..-7.68
    // Raycast-verified 100% UNOCCLUDED by burgundy Res|Toe|Run box (sx = 78.0..80.4%, sy = 67.5..75%)!
    addStatic(new THREE.BoxGeometry(1.88, 1.72, 0.24), warmCreamWallMat, -8.61, floorY + 4.04, -9.15);
    addStatic(new THREE.PlaneGeometry(1.18, 0.84), kedaiMat, -8.88, floorY + 3.68, -9.02);

    // Solid warm-white vertical portal pier wrapping cleanly past S213A1 concPil (x=-9.55..-7.42!)
    addStatic(new THREE.BoxGeometry(2.13, 3.22, 0.62), warmCreamWallMat, -8.485, floorY + 1.61, -9.50);
    addStatic(new THREE.BoxGeometry(2.16, 0.10, 0.64), darkPlinthMat, -8.485, floorY + 0.05, -9.50);
    // Brushed-stainless interior wall outlet plate detail on white portal jamb
    addStatic(new THREE.BoxGeometry(0.02, 0.14, 0.10), brushedSteelMat, -7.41, floorY + 0.34, -9.32);
    addAoStrip(-8.485, -9.15, 0.34, 2.20, Math.PI / 2);

    // East framing white pier + clean dark transom shadow reveal
    addStatic(new THREE.BoxGeometry(0.56, 3.22, 0.62), warmCreamWallMat, -3.65, floorY + 1.61, -9.50);
    addStatic(new THREE.BoxGeometry(3.82, 0.05, 0.46), darkPlinthMat, -5.54, floorY + 3.20, -9.46);

    // --- 6B. PROTRUDING DEEP BURGUNDY 3D BACKLIT 'Res|Toe|Run' FASCIA SIGNBOX ---
    // Spans x = -7.68..-5.42 (w=2.26m), y = 21.24..22.08 (h=0.84m), depth=0.26m (front at z=-8.88)
    // Leaves 'KEDAI KASUT' (-9.45..-8.30, z=-9.02) 100% UNOCCLUDED while keeping deep rich burgundy contrast!
    const rtrFasciaTex = createResToeRunFasciaTexture(THREE);
    const rtrFrontMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      map: rtrFasciaTex,
      emissive: '#fff6f0',
      emissiveMap: rtrFasciaTex,
      emissiveIntensity: 0.82,
      roughness: 0.26,
      metalness: 0.08
    });
    const rtrSignMats = [burgundyMat, burgundyMat, burgundyMat, burgundyMat, rtrFrontMat, burgundyMat];
    addStatic(new THREE.BoxGeometry(2.26, 0.84, 0.26), rtrSignMats, -6.55, floorY + 3.66, -9.01);
    addStatic(new THREE.BoxGeometry(2.30, 0.04, 0.28), darkPlinthMat, -6.55, floorY + 4.09, -9.01);
    addStatic(new THREE.BoxGeometry(2.14, 0.025, 0.05), warmCoveWashMat, -6.55, floorY + 3.23, -8.94);

    // --- 6C. BRIGHTLY LIT LUMINOUS PURE-WHITE 'Res|Toe|Run' INTERIOR SHOWROOM ---
    // CRITICAL PHASE 4 FIX: West interior wall shifted proud to x = -7.42 (0.10m clear of S213A1 concPil at -7.52!)
    // AND interior cream floor raised to y = floorY + 0.095 (cleanly above S213A1 dark intFloor top 0.072 -> ZERO dark wedge!)
    addStatic(new THREE.PlaneGeometry(3.92, 3.40), luminousWhiteWallMat, -7.42, floorY + 1.72, -11.35, 0, Math.PI / 2, 0);
    addStatic(new THREE.PlaneGeometry(3.75, 3.40), luminousWhiteWallMat, -5.60, floorY + 1.72, -13.18);
    addStatic(new THREE.PlaneGeometry(3.92, 3.40), luminousWhiteWallMat, -3.88, floorY + 1.72, -11.35, 0, -Math.PI / 2, 0);
    // Seamless raised pale-cream showroom floor (top = floorY + 0.115 -> completely covers dark floor wedge!)
    addStatic(new THREE.BoxGeometry(3.86, 0.04, 3.94), warmCreamWallMat, -5.65, floorY + 0.095, -11.35);
    // Crisp beveled brushed-steel threshold strip smoothly bridging showroom floor (0.115) down to blonde oak (0.029)
    addStatic(new THREE.BoxGeometry(3.84, 0.086, 0.14), brushedSteelMat, -5.65, floorY + 0.072, -9.38);
    // Bright luminous pure-white showroom ceiling w/ soft warm recessed downlights
    addStatic(new THREE.BoxGeometry(3.86, 0.08, 3.92), luminousWhiteWallMat, -5.65, floorY + 3.58, -11.35);
    const intDlGeo = new THREE.PlaneGeometry(0.46, 0.46);
    for (const dlx of [-6.85, -5.65, -4.45]) {
      for (const dlz of [-9.95, -11.05, -12.15]) {
        const m = addStatic(intDlGeo, softDownlightDecalMat, dlx, floorY + 3.532, dlz, Math.PI / 2, 0, 0);
        m.renderOrder = 2;
      }
    }

    // --- 6D. TWIN FLOOR-TO-CEILING MATTE-BLACK STEEL SHOE DISPLAY BAYS (100% PROUD OF concPil!) ---
    const posterTex1 = createIndulgeStylePosterTexture(THREE);
    const posterTex2 = createLifestyleEditorialPosterTexture(THREE);
    const posterMat1 = new THREE.MeshStandardMaterial({
      color: '#f2f6f8', map: posterTex1, emissive: '#cde8f7', emissiveMap: posterTex1, emissiveIntensity: 0.36, roughness: 0.26
    });
    const posterMat2 = new THREE.MeshStandardMaterial({
      color: '#f8f0f2', map: posterTex2, emissive: '#f8dce2', emissiveMap: posterTex2, emissiveIntensity: 0.34, roughness: 0.26
    });
    const promoTex = createPromoCardTexture(THREE);
    const promoMat = new THREE.MeshStandardMaterial({
      color: '#ffffff', map: promoTex, emissive: '#fecaca', emissiveMap: promoTex, emissiveIntensity: 0.16, roughness: 0.36
    });
    const yellowBoxTex = createYellowShoeboxFrontTexture(THREE);
    const yellowBoxFrontMat = new THREE.MeshStandardMaterial({ color: '#ffffff', map: yellowBoxTex, roughness: 0.40 });
    const yellowBoxSideMat = new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.42 });
    const yellowBoxTopMat = new THREE.MeshStandardMaterial({ color: '#fde047', roughness: 0.38 });
    const yellowBoxMats = [yellowBoxFrontMat, yellowBoxSideMat, yellowBoxTopMat, yellowBoxSideMat, yellowBoxSideMat, yellowBoxSideMat];

    const soleWhiteMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.40 });
    const soleGumMat = new THREE.MeshStandardMaterial({ color: '#b48252', roughness: 0.54 });
    const laceAccentMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.55 });
    const sneakerUpperMats = [
      new THREE.MeshStandardMaterial({ color: '#f1f5f9', roughness: 0.44 }), // crisp white leather
      new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.50 }), // midnight navy mesh
      new THREE.MeshStandardMaterial({ color: '#18181b', roughness: 0.46 }), // charcoal runner
      new THREE.MeshStandardMaterial({ color: '#d6c4a8', roughness: 0.54 }), // cream suede
      new THREE.MeshStandardMaterial({ color: '#991b1b', roughness: 0.44 }), // burgundy lifestyle
      new THREE.MeshStandardMaterial({ color: '#4d5d47', roughness: 0.56 }), // sage olive
      new THREE.MeshStandardMaterial({ color: '#2563eb', roughness: 0.42 }), // cobalt sport
      new THREE.MeshStandardMaterial({ color: '#c2956b', roughness: 0.52 })  // tan sandal
    ];

    // Richer 4-part sculpted 3D sneaker (midsole + sloped toe vamp + collar heel + contrasting lace/tongue accent!)
    const soleGeo = new THREE.BoxGeometry(0.105, 0.034, 0.24);
    const vampGeo = new THREE.BoxGeometry(0.092, 0.052, 0.148);
    const heelGeo = new THREE.BoxGeometry(0.094, 0.082, 0.095);
    const tongueGeo = new THREE.BoxGeometry(0.058, 0.022, 0.075);

    function add3DSneaker(x, y, z, matIdx, rotY = 0) {
      const sg = new THREE.Group();
      sg.position.set(x, y, z);
      if (rotY) sg.rotation.y = rotY;
      const uMat = sneakerUpperMats[matIdx % sneakerUpperMats.length];
      const sMat = matIdx % 4 === 3 ? soleGumMat : soleWhiteMat;
      addStatic(soleGeo, sMat, 0, 0.017, 0, 0, 0, 0, sg);
      addStatic(vampGeo, uMat, 0, 0.049, -0.032, 0.14, 0, 0, sg);
      addStatic(heelGeo, uMat, 0, 0.070, 0.064, 0, 0, 0, sg);
      addStatic(tongueGeo, laceAccentMat, 0, 0.082, 0.008, 0.35, 0, 0, sg);
      heroGroup.add(sg);
    }

    const shelfDepth = 0.34;
    const shelfWallX = -7.40; // Proud of luminous white wall (-7.42) & concPil (-7.52)!
    const shelfX = shelfWallX + shelfDepth * 0.5; // -7.23
    const bayConfigs = [
      { z0: -9.46, z1: -10.36, posterMat: posterMat1, hasPromo: true, seed: 0 },
      { z0: -10.44, z1: -11.34, posterMat: posterMat2, hasPromo: false, seed: 5 },
      { z0: -11.42, z1: -12.32, posterMat: posterMat1, hasPromo: false, seed: 2 }
    ];

    const postBarGeo = new THREE.BoxGeometry(0.036, 3.36, 0.036);
    const shelfBoardGeo = new THREE.BoxGeometry(shelfDepth, 0.028, 0.88);
    const shelfFrontRailGeo = new THREE.BoxGeometry(0.024, 0.028, 0.90);
    const shoeboxGeo = new THREE.BoxGeometry(0.28, 0.135, 0.20);

    for (let bi = 0; bi < bayConfigs.length; bi++) {
      const bay = bayConfigs[bi];
      const bcz = (bay.z0 + bay.z1) * 0.5;
      const bw = Math.abs(bay.z1 - bay.z0);

      // Floor-to-ceiling matte-black steel rectangular frame
      for (const px of [shelfWallX, shelfWallX + shelfDepth]) {
        addStatic(postBarGeo, matteBlackSteelMat, px, floorY + 1.80, bay.z0);
        addStatic(postBarGeo, matteBlackSteelMat, px, floorY + 1.80, bay.z1);
      }
      addStatic(new THREE.BoxGeometry(shelfDepth + 0.02, 0.042, bw + 0.04), matteBlackSteelMat, shelfX, floorY + 3.46, bcz);
      addStatic(new THREE.BoxGeometry(shelfDepth + 0.02, 0.042, bw + 0.04), matteBlackSteelMat, shelfX, floorY + 2.88, bcz);

      // Top backlit brand lifestyle header lightbox ('Indulge in STYLE' 100% UNBURIED on Bay 1!)
      addStatic(new THREE.BoxGeometry(0.14, 0.54, bw - 0.04), matteBlackSteelMat, shelfWallX + 0.07, floorY + 3.17, bcz);
      addStatic(new THREE.PlaneGeometry(bw - 0.08, 0.49), bay.posterMat, shelfWallX + 0.145, floorY + 3.17, bcz, 0, Math.PI / 2, 0);

      // 4 horizontal illuminated black-framed white shoe display shelves w/ warm underside LED strips
      const shelfYs = [0.92, 1.42, 1.92, 2.42];
      for (let si = 0; si < shelfYs.length; si++) {
        const sy = floorY + shelfYs[si];
        addStatic(shelfBoardGeo, brightWhiteMat, shelfX, sy, bcz);
        addStatic(shelfFrontRailGeo, matteBlackSteelMat, shelfWallX + shelfDepth, sy, bcz);
        // Bright warm under-shelf LED light bar washing shoes & bright white wall below
        addStatic(new THREE.BoxGeometry(0.024, 0.018, bw - 0.05), coolShelfLedMat, shelfWallX + 0.06, sy - 0.02, bcz);

        const count = bi < 2 ? 3 : 0;
        for (let k = 0; k < count; k++) {
          const sz = bay.z0 - 0.16 - (k / Math.max(1, count - 1)) * (bw - 0.32);
          const rotAngle = (si + k) % 2 === 0 ? 0.25 : -0.35;
          add3DSneaker(shelfX + 0.02, sy + 0.015, sz, bay.seed + si * 3 + k, rotAngle);
        }
      }

      if (bay.hasPromo) {
        addStatic(new THREE.BoxGeometry(0.02, 0.22, 0.14), matteBlackSteelMat, shelfWallX + 0.26, floorY + 1.54, bcz - 0.02);
        addStatic(new THREE.PlaneGeometry(0.13, 0.20), promoMat, shelfWallX + 0.275, floorY + 1.54, bcz - 0.02, 0, Math.PI / 2, 0);
      }

      // 4-high stacked canary-yellow shoeboxes resting cleanly atop raised cream floor (y = floorY + 0.115)!
      if (bi < 2) {
        const cols = 4;
        for (let col = 0; col < cols; col++) {
          const boxZ = bay.z0 - 0.12 - col * 0.22;
          const stackH = col === 3 && bi === 0 ? 3 : 4;
          for (let st = 0; st < stackH; st++) {
            const jitterX = (st % 2 === 0 ? 0.0 : 0.012);
            addStatic(
              shoeboxGeo,
              yellowBoxMats,
              shelfWallX + 0.17 + jitterX,
              floorY + 0.185 + st * 0.140,
              boxZ
            );
          }
        }
      }
    }

    // Center showroom plinth table
    addStatic(new THREE.BoxGeometry(1.15, 0.80, 0.72), brightWhiteMat, -5.55, floorY + 0.515, -11.35);
    addStatic(new THREE.BoxGeometry(1.19, 0.04, 0.76), matteBlackSteelMat, -5.55, floorY + 0.925, -11.35);
    add3DSneaker(-5.75, floorY + 0.945, -11.35, 1, 0.4);
    add3DSneaker(-5.35, floorY + 0.945, -11.35, 4, -0.3);

    // --- 6E. ADJACENT ROYAL-BLUE CORRIDOR BOUTIQUE (sx = 73..80%) ---
    const blueFasciaTex = createBlueNeighborFasciaTexture(THREE);
    const blueFasciaMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      map: blueFasciaTex,
      emissive: '#60a5fa',
      emissiveMap: blueFasciaTex,
      emissiveIntensity: 0.42,
      roughness: 0.28,
      metalness: 0.12
    });
    const blueSignMats = [cobaltBlueMat, cobaltBlueMat, cobaltBlueMat, cobaltBlueMat, blueFasciaMat, cobaltBlueMat];
    addStatic(new THREE.BoxGeometry(5.66, 1.32, 0.68), blueSignMats, -12.39, floorY + 3.86, -9.32);
    addStatic(new THREE.BoxGeometry(0.62, 3.24, 0.68), cobaltBlueMat, -9.90, floorY + 1.62, -9.38);
    addStatic(new THREE.BoxGeometry(0.54, 3.24, 0.68), cobaltBlueMat, -14.95, floorY + 1.62, -9.38);
    addStatic(new THREE.BoxGeometry(2.2, 1.65, 0.08), whiteChannelGlowMat, -12.4, floorY + 2.15, -10.45);
    addStatic(new THREE.BoxGeometry(1.85, 0.04, 0.04), brushedSteelMat, -12.4, floorY + 1.38, -10.12);
    addAoStrip(-9.90, -9.04, 0.34, 0.72, Math.PI / 2);

    // Further down-corridor coral-red glowing shopfront return
    addStatic(new THREE.BoxGeometry(4.65, 1.24, 0.44), coralShopMat, -17.65, floorY + 3.84, -9.38);

    // --- 6F. CLEAN WHITE STEPPED PLASTER CEILING SOFFIT + SOFT WARM RECESSED DOWNLIGHTS ---
    // Extends seamlessly East to x=+6.5 (full Promenade span -> 0 abrupt mid-corridor ceiling edge in ROAM-14!)
    addStatic(new THREE.BoxGeometry(31.5, 0.24, 4.30), plasterWhiteMat, -9.25, floorY + 5.02, -7.70);
    addStatic(new THREE.BoxGeometry(31.5, 0.34, 1.85), plasterWhiteMat, -9.25, floorY + 5.14, -4.62);
    // Soft stepped plaster shadow fascia & warm indirect cove strip
    addStatic(new THREE.BoxGeometry(31.5, 0.07, 0.05), soffitStepMat, -9.25, floorY + 4.94, -5.54);
    addStatic(new THREE.BoxGeometry(31.5, 0.025, 0.04), warmCoveWashMat, -9.25, floorY + 4.98, -5.51);

    // Softly recessed warm glowing plaster downlight cans (NO cartoon black outline rings!)
    const soffitDlGeo = new THREE.PlaneGeometry(0.58, 0.58);
    const downlightCoords = [
      [-6.65, floorY + 4.962, -4.22],
      [-6.55, floorY + 4.962, -5.18],
      [-9.35, floorY + 4.962, -5.18],
      [-12.60, floorY + 4.962, -5.18],
      [-16.00, floorY + 4.962, -5.18],
      [-7.40, floorY + 4.892, -6.95],
      [-10.20, floorY + 4.892, -6.95],
      [-13.40, floorY + 4.892, -6.95],
      [-16.80, floorY + 4.892, -6.95],
      [-6.80, floorY + 4.892, -8.55],
      [-9.40, floorY + 4.892, -8.55],
      [-12.40, floorY + 4.892, -8.55]
    ];
    for (let di = 0; di < downlightCoords.length; di++) {
      const [dx, dy, dz] = downlightCoords[di];
      const dl = addStatic(soffitDlGeo, softDownlightDecalMat, dx, dy, dz, Math.PI / 2, 0, 0);
      dl.renderOrder = 2;
    }
  }

  // ==========================================================================
  // 7. SATIN-REFLECTIVE PALE CREAM PORCELAIN WALKWAY TILES + BLONDE-OAK BORDER
  //    + SOFT SATIN SPECULAR REFLECTION POOLS (downlights, clerestory, shops!)
  // ==========================================================================
  {
    addStatic(
      new THREE.PlaneGeometry(27.0, 5.47),
      satinCreamFloorMat,
      -11.5,
      floorY + 0.028,
      -5.715,
      -Math.PI / 2
    );
    addStatic(
      new THREE.PlaneGeometry(3.28, 5.96),
      satinCreamFloorMat,
      -4.88,
      floorY + 0.028,
      0.0,
      -Math.PI / 2
    );
    addStatic(
      new THREE.PlaneGeometry(23.0, 1.17),
      blondeOakBorderMat,
      -13.5,
      floorY + 0.029,
      -9.035,
      -Math.PI / 2
    );
    addStatic(
      new THREE.BoxGeometry(23.0, 0.008, 0.036),
      brushedSteelMat,
      -13.5,
      floorY + 0.030,
      -8.45
    );

    // Subtle satin-polished specular floor reflections matching ceiling downlights, Res|Toe|Run & clerestory sky!
    const warmPoolGeo = new THREE.PlaneGeometry(2.1, 1.15);
    const warmPools = [
      [-6.6, -6.95],
      [-9.5, -6.95],
      [-12.8, -6.95],
      [-6.4, -8.45], // Warm boutique light spill reflecting off satin tiles outside Res|Toe|Run!
      [-9.2, -8.45],
      [-6.6, -5.25]
    ];
    for (let i = 0; i < warmPools.length; i++) {
      const [rx, rz] = warmPools[i];
      const rp = addStatic(warmPoolGeo, warmFloorReflMat, rx, floorY + 0.0305, rz, -Math.PI / 2);
      rp.renderOrder = 3;
    }

    // Soft cool daylight clerestory reflection shimmer along void-side cream tiles
    const skyPoolGeo = new THREE.PlaneGeometry(3.8, 1.85);
    for (const sx of [-5.2, -9.8, -14.5]) {
      const sp = addStatic(skyPoolGeo, skyFloorReflMat, sx, floorY + 0.0305, -3.95, -Math.PI / 2);
      sp.renderOrder = 3;
    }
  }

  // ==========================================================================
  // 8. CALIBRATED LIGHTWEIGHT ATMOSPHERIC ACCENT LIGHTS (castShadow = false!)
  // ==========================================================================
  {
    const lightGroup = new THREE.Group();
    lightGroup.name = 'POV22_HeroLights';
    lightGroup.userData.noMerge = true;

    const skyLight = new THREE.PointLight('#d8efff', 2.2, 18.0, 1.5);
    skyLight.position.set(-9.5, floorY + 7.6, 1.2);
    skyLight.castShadow = false;
    lightGroup.add(skyLight);

    const rtrLight = new THREE.PointLight('#fff3dc', 1.6, 9.5, 1.6);
    rtrLight.position.set(-6.0, floorY + 2.85, -10.35);
    rtrLight.castShadow = false;
    lightGroup.add(rtrLight);

    const samLight = new THREE.PointLight('#eef6ff', 1.6, 8.5, 1.6);
    samLight.position.set(-11.0, floorY + 2.65, 5.55);
    samLight.castShadow = false;
    lightGroup.add(samLight);

    heroGroup.add(lightGroup);
  }

  return { group };
}
