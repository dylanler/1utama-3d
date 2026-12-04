// ============================================================================
// POV-22 HERO MODULE — 2F PROMENADE OPEN VOID, CLERESTORY, SAMSUNG & RES|TOE|RUN
// Photo-matched to 2025 1 Utama Walkthrough (turn_030_00410s.jpg)
// Locked Camera: { floor: 3 (y=18.0), x: -1.0, z: -7.0, yaw: 1.9, pitch: 0.05 }
//
// Hero Assemblies (all strictly floor-cell visible on 2F, zero NaN, < 10k tris):
//   1. Vaulted 2F/3F Clerestory Daylight Atrium (5x2 dark-mullioned sky windows,
//      white concrete piers, vented spandrel, transverse white roof beams &
//      stepped upper cross-bulkhead — ALL cy < 26.95 so 100% visible on 2F!)
//   2. 'SK 2A KEDAI ALAT TELEKOMUNIKASI | SAMSUNG' Open White-Framed Experience
//      Kiosk w/ True 3D Glowing White Backlit 'SAMSUNG' Channel Letters,
//      illuminated smartphone demo tables, Galaxy AI display & 'Good2U' behind
//   3. Frameless Clear Tempered-Glass + Brushed-Stainless Void Balustrades,
//      Machined Spider Standoffs & Escalator Top Newel w/ Safety Caution Plaque
//   4. 3D Fine-Fluted White Columns w/ Authentic 3-Tier Satin Teal-Slate Ombre
//      Collars, Recessed Dark Plinths, Plaster Capitals & Grounded Contact AO
//   5. Centered Hanging Slate-Blue '2F' Promenade Wayfinding Blade w/ Backlit Edge
//   6. Foreground Right Hero 'Res|Toe|Run' Footwear Boutique: warm-white
//      'KEDAI KASUT' pier surround, deep burgundy protruding 3D backlit
//      'Res|Toe|Run' channel-letter fascia, pure-white bright interior w/ twin
//      floor-to-ceiling black steel shoe shelving bays, backlit lifestyle poster
//      headers ('Indulge in STYLE'), 32 sculpted 3D sneakers/slides, red promo
//      talkers, stacked canary-yellow shoeboxes & warm recessed interior lights,
//      plus adjacent cobalt-blue corridor boutique & clean stepped white plaster
//      ceiling soffit w/ warm circular recessed LED downlights
//   7. Satin-Reflective Pale Cream Elongated Porcelain Walkway Tiles + Narrow
//      Blonde-Oak Shopfront Border + Brushed-Steel Divider + Soft Contact AO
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
    // Warm pale cream porcelain base
    ctx.fillStyle = '#eae4da';
    ctx.fillRect(0, 0, w, h);

    // Elongated rectangular running-bond tiles (8 rows x 4 columns per tile repeat)
    const rows = 8;
    const cols = 4;
    const tileH = h / rows;
    const tileW = w / cols;
    const tones = ['#ede8df', '#e8e2d7', '#f0ebe2', '#e5dfd4', '#ece6dc', '#e7e0d4'];

    for (let r = 0; r < rows; r++) {
      const offset = (r % 2) * (tileW * 0.5);
      for (let c = -1; c <= cols; c++) {
        const x0 = c * tileW + offset;
        const y0 = r * tileH;
        const idx = Math.abs(r * 7 + c * 13) % tones.length;
        const g = ctx.createLinearGradient(x0, y0, x0 + tileW, y0 + tileH);
        g.addColorStop(0, tones[idx]);
        g.addColorStop(0.55, '#f2ede5');
        g.addColorStop(1, tones[(idx + 2) % tones.length]);
        ctx.fillStyle = g;
        ctx.fillRect(x0 + 2, y0 + 2, tileW - 4, tileH - 4);

        // Subtle honed limestone mineral streaks inside each tile
        ctx.fillStyle = 'rgba(175, 165, 150, 0.08)';
        for (let s = 0; s < 3; s++) {
          const sy = y0 + 18 + ((r * 23 + c * 11 + s * 37) % Math.max(20, tileH - 32));
          ctx.fillRect(x0 + 10, sy, tileW - 20, 3);
        }

        // Delicate specular polish sheen highlight near top-left edge
        ctx.fillStyle = 'rgba(255, 253, 248, 0.22)';
        ctx.fillRect(x0 + 3, y0 + 3, tileW - 6, 4);

        // Crisp subtle warm-grey grout seam
        ctx.strokeStyle = 'rgba(148, 140, 128, 0.42)';
        ctx.lineWidth = 2.5;
        ctx.strokeRect(x0 + 1, y0 + 1, tileW - 2, tileH - 2);
      }
    }
  }, { repeatX: 6, repeatY: 2 });
}

function createBlondeOakBorderTexture(THREE) {
  return makeCanvasTexture(THREE, 1024, 256, (ctx, w, h) => {
    ctx.fillStyle = '#ddd0b8';
    ctx.fillRect(0, 0, w, h);

    // Narrow pale blonde-oak planks running lengthwise parallel to shopfronts
    const planks = 6;
    const ph = h / planks;
    const plankColors = ['#dfd2bc', '#d8cab2', '#e2d6c0', '#d5c6ad', '#ddd0b9', '#e0d3bd'];
    for (let p = 0; p < planks; p++) {
      const y0 = p * ph;
      const g = ctx.createLinearGradient(0, y0, w, y0);
      g.addColorStop(0, plankColors[p]);
      g.addColorStop(0.45, '#e6dbc7');
      g.addColorStop(1, plankColors[(p + 2) % planks]);
      ctx.fillStyle = g;
      ctx.fillRect(0, y0 + 1, w, ph - 2);

      // Fine blonde wood grain filaments
      ctx.strokeStyle = 'rgba(138, 114, 82, 0.16)';
      ctx.lineWidth = 1.2;
      for (let gLine = 0; gLine < 5; gLine++) {
        const gy = y0 + 6 + gLine * (ph / 5.5);
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.bezierCurveTo(w * 0.33, gy + (gLine % 2 ? 2 : -2), w * 0.66, gy - (gLine % 2 ? 2 : -2), w, gy);
        ctx.stroke();
      }

      // Staggered butt joints
      const jx = ((p * 293 + 140) % (w - 160)) + 80;
      ctx.fillStyle = 'rgba(115, 96, 70, 0.32)';
      ctx.fillRect(jx, y0, 2, ph);

      // Plank seam
      ctx.fillStyle = 'rgba(122, 104, 78, 0.38)';
      ctx.fillRect(0, y0, w, 1.5);
    }
  }, { repeatX: 5, repeatY: 1 });
}

function createFlutedColumnOmbreTexture(THREE) {
  return makeCanvasTexture(THREE, 1024, 512, (ctx, w, h) => {
    // Column vertical UV: y=0 is TOP (white), y=h is BOTTOM (deep teal-slate)
    // Match real photo: 3-tier slate-blue-teal ombre spans bottom ~30% of 5.0m shaft (1.50m)
    const tierTopY = Math.round(h * 0.695);
    const tierMidY = Math.round(h * 0.795);
    const tierBotY = Math.round(h * 0.895);

    // Base color bands
    ctx.fillStyle = '#f3f2ee';
    ctx.fillRect(0, 0, w, tierTopY);
    ctx.fillStyle = '#7ba6bc'; // Tier 1 (upper light powder slate-blue)
    ctx.fillRect(0, tierTopY, w, tierMidY - tierTopY);
    ctx.fillStyle = '#47758f'; // Tier 2 (mid ocean slate-blue)
    ctx.fillRect(0, tierMidY, w, tierBotY - tierMidY);
    ctx.fillStyle = '#1e4b64'; // Tier 3 (deep petrol slate-teal)
    ctx.fillRect(0, tierBotY, w, h - tierBotY);

    // 48 fine crisp architectural vertical flutes with ambient occlusion & specular ridge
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

    // Crisp recessed hairline horizontal reveal grooves between the 3 ombre tiers
    for (const gy of [tierTopY, tierMidY, tierBotY]) {
      ctx.fillStyle = 'rgba(14, 28, 38, 0.36)';
      ctx.fillRect(0, gy - 1, w, 3);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.fillRect(0, gy + 2, w, 2);
    }

    // Subtle soft shadow falloff at top capital and bottom plinth
    const topAO = ctx.createLinearGradient(0, 0, 0, h * 0.08);
    topAO.addColorStop(0, 'rgba(28, 32, 38, 0.22)');
    topAO.addColorStop(1, 'rgba(28, 32, 38, 0)');
    ctx.fillStyle = topAO;
    ctx.fillRect(0, 0, w, h * 0.08);

    const botAO = ctx.createLinearGradient(0, h * 0.94, 0, h);
    botAO.addColorStop(0, 'rgba(10, 18, 26, 0)');
    botAO.addColorStop(1, 'rgba(10, 18, 26, 0.38)');
    ctx.fillStyle = botAO;
    ctx.fillRect(0, h * 0.94, w, h * 0.06);
  });
}

function createClerestoryDaylightTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 256, (ctx, w, h) => {
    // Luminous tropical afternoon sky gradient pouring through clerestory glass
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.0, '#c8e4f7');
    g.addColorStop(0.35, '#e2f1fc');
    g.addColorStop(0.75, '#f2f8fd');
    g.addColorStop(1.0, '#ffffff');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Subtle sunlit cloud wisps
    const rad = ctx.createRadialGradient(w * 0.35, h * 0.3, 10, w * 0.35, h * 0.3, w * 0.48);
    rad.addColorStop(0, 'rgba(255, 255, 255, 0.72)');
    rad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, w, h);

    // Subtle dark aluminum inner gasket shadow along perimeter
    ctx.strokeStyle = 'rgba(30, 41, 59, 0.35)';
    ctx.lineWidth = 8;
    ctx.strokeRect(4, 4, w - 8, h - 8);
  });
}

function createSamsungHeaderTexture(THREE) {
  return makeCanvasTexture(THREE, 1024, 128, (ctx, w, h) => {
    // Crisp pure matte-white aluminum header beam with neat dark architectural text
    ctx.fillStyle = '#f6f7f9';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#e5e7eb';
    ctx.fillRect(0, h - 8, w, 8);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, 6);

    ctx.fillStyle = '#27303f';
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

    // Luminous Galaxy AI aura arc
    const orb = ctx.createRadialGradient(w * 0.72, h * 0.42, 8, w * 0.72, h * 0.42, 145);
    orb.addColorStop(0, accentHex);
    orb.addColorStop(0.45, 'rgba(56, 189, 248, 0.42)');
    orb.addColorStop(1, 'rgba(15, 23, 42, 0)');
    ctx.fillStyle = orb;
    ctx.fillRect(0, 0, w, h);

    // Stylized flagship smartphone silhouette on right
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

    // Crisp typography
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 34px "Montserrat", "Inter", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(title, 28, 108);
    ctx.fillStyle = '#bae6fd';
    ctx.font = '600 20px "Inter", sans-serif';
    ctx.fillText(subtitle, 28, 152);

    // Galaxy AI sparkle icon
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
    ctx.font = '900 76px "Montserrat", "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Good2U', w * 0.5, h * 0.48);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 18px "Inter", sans-serif';
    ctx.fillText('CONCEPT STORE', w * 0.5, h * 0.83);
  });
}

function createResToeRunFasciaTexture(THREE) {
  return makeCanvasTexture(THREE, 1024, 320, (ctx, w, h) => {
    // Deep rich signature Res|Toe|Run burgundy-maroon panel
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#7d162c');
    g.addColorStop(0.5, '#691023');
    g.addColorStop(1, '#520b1a');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Subtle crisp bevel edge
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.lineWidth = 6;
    ctx.strokeRect(4, 4, w - 8, h - 8);

    // High-contrast crisp glowing white Res|Toe|Run logotype with signature vertical pipe separators
    ctx.save();
    ctx.shadowColor = 'rgba(255, 245, 240, 0.88)';
    ctx.shadowBlur = 16;
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 148px "Montserrat", "Inter", "Segoe UI", sans-serif';
    ctx.fillText('Res', w * 0.21, h * 0.53);
    ctx.fillText('Toe', w * 0.51, h * 0.53);
    ctx.fillText('Run', w * 0.81, h * 0.53);

    // Crisp slim vertical pipe bars matching exact Res|Toe|Run branding
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(w * 0.358, h * 0.16, 10, h * 0.68);
    ctx.fillRect(w * 0.658, h * 0.16, 10, h * 0.68);
    ctx.restore();
  });
}

function createKedaiKasutPierTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 256, (ctx, w, h) => {
    // Warm matte architectural cream-white plaster surround
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#f5f2eb');
    g.addColorStop(1, '#ede8de');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Crisp stacked Malaysian retail category subtitle 'KEDAI KASUT'
    ctx.fillStyle = '#474c54';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.font = '700 46px "Montserrat", "Inter", sans-serif';
    ctx.fillText('KEDAI', w - 44, h * 0.40);
    ctx.fillText('KASUT', w - 44, h * 0.66);
  });
}

function createIndulgeStylePosterTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 256, (ctx, w, h) => {
    // Photo-matched Bay 1 backlit header: bright sky-teal gradient + 'Indulge in STYLE' + coral-gold floral wheel emblem
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#2a8ab5');
    g.addColorStop(0.45, '#59b5d6');
    g.addColorStop(0.85, '#3b95be');
    g.addColorStop(1, '#1d6990');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Soft sunlit glow halo
    const glow = ctx.createRadialGradient(w * 0.28, h * 0.45, 10, w * 0.28, h * 0.45, 190);
    glow.addColorStop(0, 'rgba(255, 255, 255, 0.34)');
    glow.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    // Vibrant coral-red & golden-amber radial sandal/style medallion on right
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

    // Stylized geometric petal strokes inside medallion
    ctx.strokeStyle = 'rgba(255, 248, 220, 0.85)';
    ctx.lineWidth = 4;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * 16, cy + Math.sin(a) * 16);
      ctx.lineTo(cx + Math.cos(a) * 62, cy + Math.sin(a) * 62);
      ctx.stroke();
    }

    // Crisp editorial script + tracked sans typography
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
    // Photo-matched Bay 2 backlit header: warm pastel peach-pink studio backdrop + stylish shaded editorial portrait holding footwear
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#f8d8de');
    g.addColorStop(0.55, '#f4c0cc');
    g.addColorStop(1, '#e89eb0');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Subtle studio vignette
    const vg = ctx.createRadialGradient(w * 0.42, h * 0.45, 20, w * 0.42, h * 0.45, 230);
    vg.addColorStop(0, 'rgba(255, 250, 252, 0.55)');
    vg.addColorStop(1, 'rgba(190, 24, 93, 0.08)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, w, h);

    // Editorial model silhouette (softly shaded head, hair, navy-violet top, warm skin tone)
    const mx = w * 0.36;
    // Hair back
    ctx.fillStyle = '#271a16';
    ctx.beginPath();
    ctx.ellipse(mx, 98, 42, 54, 0, 0, Math.PI * 2);
    ctx.fill();
    // Shoulders & chic deep-plum blouse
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
    // Neck & softly shaded face
    ctx.fillStyle = '#e3b296';
    ctx.fillRect(mx - 12, 118, 24, 30);
    const faceG = ctx.createRadialGradient(mx - 4, 84, 6, mx, 88, 30);
    faceG.addColorStop(0, '#f3cbb2');
    faceG.addColorStop(1, '#d69e80');
    ctx.fillStyle = faceG;
    ctx.beginPath();
    ctx.ellipse(mx, 88, 24, 30, 0, 0, Math.PI * 2);
    ctx.fill();
    // Crisp featured sneaker graphic held cleanly in foreground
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

    // Clean brand caption on right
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
    // Bright canary-yellow Res|Toe|Run shoebox end with lid shadow & crisp white size/barcode label
    ctx.fillStyle = '#facc15';
    ctx.fillRect(0, 0, w, h);
    // Lid overlap bar at top
    ctx.fillStyle = '#fde047';
    ctx.fillRect(0, 0, w, 28);
    ctx.fillStyle = 'rgba(161, 98, 7, 0.35)';
    ctx.fillRect(0, 28, w, 5);
    // Crisp white inventory barcode sticker on left
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(18, 46, 108, 62);
    ctx.fillStyle = '#18181b';
    ctx.font = '800 16px "Inter", sans-serif';
    ctx.fillText('US 9  EU 42', 26, 68);
    // Barcode lines
    for (let bx = 26; bx < 116; bx += 6) {
      ctx.fillRect(bx, 78, (bx % 12 === 0) ? 3 : 1.5, 22);
    }
    // Subtle dark burgundy Res|Toe|Run stamp on right
    ctx.fillStyle = '#7f1d1d';
    ctx.font = '800 18px "Montserrat", "Inter", sans-serif';
    ctx.fillText('Res|Toe|Run', 138, 86);
  });
}

function createPromenade2FSignTexture(THREE) {
  return makeCanvasTexture(THREE, 1024, 256, (ctx, w, h) => {
    // Authentic Promenade slate-blue wayfinding blade (matches turn_030_00410s.jpg center corridor sign)
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#3a5572');
    g.addColorStop(1, '#2b425c');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Soft glowing perimeter trim line
    ctx.strokeStyle = 'rgba(226, 240, 255, 0.55)';
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, w - 16, h - 16);

    // Left badge panel: '2F' + PROMENADE wave emblem
    ctx.fillStyle = '#20354c';
    ctx.fillRect(16, 16, 198, h - 32);
    ctx.fillStyle = '#93c5fd';
    ctx.font = '700 22px "Montserrat", "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('PROMENADE', 115, 68);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 104px "Montserrat", "Inter", sans-serif';
    ctx.fillText('2F', 115, 174);

    // Vertical subtle divider
    ctx.fillStyle = 'rgba(226, 240, 255, 0.28)';
    ctx.fillRect(228, 32, 3, h - 64);
    ctx.fillRect(610, 32, 3, h - 64);

    // Middle destinations
    ctx.textAlign = 'left';
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 34px "Inter", sans-serif';
    ctx.fillText('↑  Old Wing • Centre Court', 252, 92);
    ctx.fillStyle = '#dbeafe';
    ctx.font = '600 28px "Inter", sans-serif';
    ctx.fillText('↑  1 Utama E • PJPAC • MRT', 252, 168);

    // Right destinations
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
    // Classic Malaysian yellow-and-red escalator safety plaque visible through glass on bottom-left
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

    // Clean pictogram row (3 circles)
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
    // Photo-matched sleek royal-blue neighboring lifestyle storefront directly past Res|Toe|Run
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
// Builds crisp beveled 3D stroke geometry with glowing white acrylic face
// and dark brushed-metal return casing so UnrealBloomPass makes it glow!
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
  // SHARED CALIBRATED PBR MATERIALS (Zero MeshPhysicalMaterial transmission!)
  // ==========================================================================
  const plasterWhiteMat = new THREE.MeshStandardMaterial({ color: '#f3f1ec', roughness: 0.52, metalness: 0.03 });
  const brightWhiteMat = new THREE.MeshStandardMaterial({ color: '#fafaf8', roughness: 0.36, metalness: 0.04 });
  const warmCreamWallMat = new THREE.MeshStandardMaterial({ color: '#f6f3ec', roughness: 0.44, metalness: 0.03 });
  const concretePierMat = new THREE.MeshStandardMaterial({ color: '#e6e3dc', roughness: 0.62, metalness: 0.04 });
  const darkMullionMat = new THREE.MeshStandardMaterial({ color: '#1b1f26', roughness: 0.38, metalness: 0.55 });
  const matteBlackSteelMat = new THREE.MeshStandardMaterial({ color: '#181a1f', roughness: 0.36, metalness: 0.62 });
  const brushedSteelMat = new THREE.MeshStandardMaterial({ color: '#d8dfe6', roughness: 0.18, metalness: 0.88 });
  const darkPlinthMat = new THREE.MeshStandardMaterial({ color: '#2b323b', roughness: 0.32, metalness: 0.42 });
  const rubberBlackMat = new THREE.MeshStandardMaterial({ color: '#141518', roughness: 0.42, metalness: 0.12 });
  const burgundyMat = new THREE.MeshStandardMaterial({ color: '#6b1124', roughness: 0.34, metalness: 0.12 });
  const cobaltBlueMat = new THREE.MeshStandardMaterial({ color: '#16388f', roughness: 0.34, metalness: 0.14 });
  const coralShopMat = new THREE.MeshStandardMaterial({ color: '#d85447', roughness: 0.42, metalness: 0.08 });

  // Emissive HDR materials calibrated for selective UnrealBloomPass (threshold: 0.92)
  const whiteChannelGlowMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#f4f9ff',
    emissiveIntensity: 1.62,
    roughness: 0.16,
    metalness: 0.05
  });
  const warmDownlightMat = new THREE.MeshStandardMaterial({
    color: '#fffdf7',
    emissive: '#ffefd0',
    emissiveIntensity: 1.65,
    roughness: 0.18
  });
  const coolShelfLedMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#fff6e4',
    emissiveIntensity: 1.28,
    roughness: 0.20
  });
  const cyanKioskLedMat = new THREE.MeshStandardMaterial({
    color: '#e0f2fe',
    emissive: '#7dd3fc',
    emissiveIntensity: 1.32,
    roughness: 0.22
  });
  const signEdgeGlowMat = new THREE.MeshStandardMaterial({
    color: '#f0f7ff',
    emissive: '#bae6fd',
    emissiveIntensity: 1.22,
    roughness: 0.20
  });

  // Tempered architectural clear glass (transparent + depthWrite: false, ZERO MeshPhysicalMaterial!)
  const temperedGlassMat = new THREE.MeshStandardMaterial({
    color: '#b8dce8',
    roughness: 0.08,
    metalness: 0.18,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const glassEdgeMat = new THREE.MeshStandardMaterial({
    color: '#88c5d4',
    emissive: '#8fd1e0',
    emissiveIntensity: 0.32,
    roughness: 0.12,
    metalness: 0.22,
    transparent: true,
    opacity: 0.62,
    depthWrite: false
  });

  // Procedural Canvas2D Textures & Materials
  const creamTileTex = createSatinCreamTileTexture(THREE);
  const satinCreamFloorMat = new THREE.MeshStandardMaterial({
    color: '#f4efe7',
    map: creamTileTex,
    roughness: 0.19,
    metalness: 0.14,
    envMapIntensity: 1.22
  });

  const blondeOakTex = createBlondeOakBorderTexture(THREE);
  const blondeOakBorderMat = new THREE.MeshStandardMaterial({
    color: '#ebe0ce',
    map: blondeOakTex,
    roughness: 0.28,
    metalness: 0.08,
    envMapIntensity: 0.95
  });

  const flutedColTex = createFlutedColumnOmbreTexture(THREE);
  const flutedColMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    map: flutedColTex,
    roughness: 0.34,
    metalness: 0.08
  });

  const clerestoryTex = createClerestoryDaylightTexture(THREE);
  const clerestoryGlassMat = new THREE.MeshStandardMaterial({
    color: '#eef7fe',
    map: clerestoryTex,
    emissive: '#dcf0fd',
    emissiveMap: clerestoryTex,
    emissiveIntensity: 1.18,
    roughness: 0.14,
    metalness: 0.06
  });

  const aoDiscTex = createSoftAoDiscTexture(THREE);
  const aoDiscMat = new THREE.MeshBasicMaterial({
    color: '#11161d',
    map: aoDiscTex,
    transparent: true,
    opacity: 0.78,
    depthWrite: false
  });
  const aoStripTex = createSoftAoStripTexture(THREE);
  const aoStripMat = new THREE.MeshBasicMaterial({
    color: '#11161d',
    map: aoStripTex,
    transparent: true,
    opacity: 0.62,
    depthWrite: false
  });

  function addAoDisc(x, z, radius) {
    const m = addStatic(
      new THREE.PlaneGeometry(radius * 2, radius * 2),
      aoDiscMat,
      x,
      floorY + 0.031,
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
      floorY + 0.031,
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
  //    CRITICAL: Every mesh center cy <= 26.90 so index.js classifyFloor(cy)
  //    assigns F4 (|4-3|=1 <= 1 -> 100% VISIBLE ON 2F, NEVER CULLED!)
  // ==========================================================================
  {
    const clerZ = 4.10; // South edge of 3F clerestory void (in front of 3F railing)
    const bayXs = [-24.0, -19.5, -15.0, -10.5, -6.0, -1.5];

    // Continuous creamy-white architectural spandrel beam below clerestory windows (y=23.35..24.35, cy=23.85)
    addStatic(new THREE.BoxGeometry(24.0, 1.02, 0.34), concretePierMat, -12.75, 23.86, clerZ);

    // Subtle circular dark acoustic vent dots along spandrel band (seen right below windows in turn_030_00410s.jpg!)
    const ventGeo = new THREE.CircleGeometry(0.11, 10);
    for (let vx = -21.75; vx <= -3.75; vx += 2.25) {
      addStatic(ventGeo, darkPlinthMat, vx, 23.78, clerZ - 0.175, 0, Math.PI, 0);
    }

    // Structural white concrete piers + transverse vaulted white concrete roof beams every 4.5m!
    const pierGeo = new THREE.BoxGeometry(0.66, 3.62, 0.62);
    const transBeamGeo = new THREE.BoxGeometry(0.54, 0.42, 8.65);
    for (let i = 0; i < bayXs.length; i++) {
      const px = bayXs[i];
      // Pier rises y=23.34..26.96 -> cy=25.15 (< 27.0!)
      addStatic(pierGeo, concretePierMat, px, 25.15, clerZ - 0.12);
      // Transverse vaulted white roof beam spanning full atrium void (y=26.64..27.06 -> cy=26.85 < 27.0!)
      addStatic(transBeamGeo, plasterWhiteMat, px, 26.85, 0.0);
    }

    // Recessed luminous 5x2 dark-steel-mullioned clerestory daylight window bays (y=24.36..26.68 -> cy=25.52!)
    const paneW = 3.88;
    const paneH = 2.32;
    const paneGeo = new THREE.PlaneGeometry(paneW, paneH);
    const mullVGeo = new THREE.BoxGeometry(0.065, paneH + 0.04, 0.12);
    const mullHGeo = new THREE.BoxGeometry(paneW + 0.06, 0.075, 0.12);
    const roofCofferGeo = new THREE.BoxGeometry(3.96, 0.12, 8.45);
    const roofSkylightGeo = new THREE.PlaneGeometry(3.84, 5.4);

    for (let i = 0; i < bayXs.length - 1; i++) {
      const bx = (bayXs[i] + bayXs[i + 1]) * 0.5;
      // Glowing natural sky glass facing -Z into atrium
      addStatic(paneGeo, clerestoryGlassMat, bx, 25.52, clerZ + 0.06, 0, Math.PI, 0);

      // Crisp black steel grid mullions: 3 horizontal (bot, mid, top) + 6 vertical (5 crisp panes per bay!)
      for (const hy of [24.38, 25.52, 26.66]) {
        addStatic(mullHGeo, darkMullionMat, bx, hy, clerZ - 0.01);
      }
      for (let m = 0; m <= 5; m++) {
        const mx = bx - paneW * 0.5 + (m / 5) * paneW;
        addStatic(mullVGeo, darkMullionMat, mx, 25.52, clerZ - 0.01);
      }

      // Upper vaulted atrium ceiling coffer & skylight glow strip between transverse beams (cy=26.92 < 27.0!)
      addStatic(roofCofferGeo, plasterWhiteMat, bx, 26.94, 0.0);
      addStatic(roofSkylightGeo, clerestoryGlassMat, bx, 26.86, 0.4, Math.PI / 2, 0, 0);
    }

    // North-side upper atrium return wall + stepped white plaster cross-bulkhead bridge over corridor (top-center depth!)
    addStatic(new THREE.BoxGeometry(24.0, 3.45, 0.28), plasterWhiteMat, -12.75, 25.15, -4.15);
    // Stepped recessed upper white cross-beam bulkhead visible above the 2F hanging sign (sx=46..68%, sy=68..88%)
    addStatic(new THREE.BoxGeometry(1.15, 1.85, 5.4), plasterWhiteMat, -12.2, 24.45, -6.5);
    addStatic(new THREE.BoxGeometry(1.15, 1.65, 5.4), plasterWhiteMat, -19.8, 24.35, -6.5);
  }

  // ==========================================================================
  // 2. 'SK 2A KEDAI ALAT TELEKOMUNIKASI | SAMSUNG' WHITE-FRAMED EXPERIENCE KIOSK
  //    & 'Good2U' BEHIND (LEFT ACROSS VOID sx=4..31%, sy=34..61%)
  //    Base k-samsung is at (-11.0, 18.0, 6.3), deck 4.8x3.0 -> x=-13.4..-8.6, z=4.8..7.8
  // ==========================================================================
  {
    const kx = -11.0;
    const kz = 6.3;
    const kw = 4.96; // wraps cleanly around 4.8m base deck
    const kd = 3.16; // wraps cleanly around 3.0m base deck
    const kFrontZ = kz - kd * 0.5; // +4.72 (facing -Z toward camera!)
    const kBackZ = kz + kd * 0.5;  // +7.88
    const kEastX = kx + kw * 0.5;  // -8.52
    const kWestX = kx - kw * 0.5;  // -13.48

    // Crisp architectural white-rimmed raised floor platform + dark perimeter kick & contact AO
    addStatic(new THREE.BoxGeometry(kw + 0.06, 0.09, kd + 0.06), darkPlinthMat, kx, floorY + 0.045, kz);
    addStatic(new THREE.BoxGeometry(kw + 0.02, 0.035, kd + 0.02), brightWhiteMat, kx, floorY + 0.105, kz);
    addAoStrip(kx, kFrontZ - 0.18, 0.55, kw + 0.4, Math.PI / 2);
    addAoStrip(kEastX + 0.18, kz, 0.55, kd + 0.4, 0);

    // 4 crisp matte-white square aluminum architectural portal columns (covering plain grey pipes cleanly)
    const postGeo = new THREE.BoxGeometry(0.18, 3.44, 0.18);
    for (const px of [kWestX + 0.09, kEastX - 0.09]) {
      for (const pz of [kFrontZ + 0.09, kBackZ - 0.09]) {
        addStatic(postGeo, brightWhiteMat, px, floorY + 1.80, pz);
      }
    }

    // Crisp slim matte-white top perimeter architrave frame (y = 21.34..21.62)
    const samHdrTex = createSamsungHeaderTexture(THREE);
    const samHdrMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      map: samHdrTex,
      roughness: 0.34,
      metalness: 0.06
    });
    const frontBeamMats = [brightWhiteMat, brightWhiteMat, brightWhiteMat, brightWhiteMat, samHdrMat, samHdrMat];
    // Front header beam facing -Z (rotY = Math.PI so left-to-right reads 'SK 2A KEDAI ALAT TELEKOMUNIKASI | SAMSUNG'!)
    addStatic(new THREE.BoxGeometry(kw, 0.28, 0.20), frontBeamMats, kx, floorY + 3.48, kFrontZ + 0.06, 0, Math.PI, 0);
    // Side & rear crisp white perimeter beams
    addStatic(new THREE.BoxGeometry(kw, 0.28, 0.20), brightWhiteMat, kx, floorY + 3.48, kBackZ - 0.08);
    addStatic(new THREE.BoxGeometry(0.20, 0.28, kd), brightWhiteMat, kEastX - 0.08, floorY + 3.48, kz);
    addStatic(new THREE.BoxGeometry(0.20, 0.28, kd), brightWhiteMat, kWestX + 0.08, floorY + 3.48, kz);

    // Recessed charcoal valance strip directly behind 3D channel letters (masks base gantry texture for 100% crisp contrast!)
    addStatic(new THREE.BoxGeometry(kw - 0.34, 0.62, 0.14), matteBlackSteelMat, kx, floorY + 3.00, kFrontZ + 0.14);
    addStatic(new THREE.BoxGeometry(0.14, 0.62, kd - 0.36), matteBlackSteelMat, kEastX - 0.14, floorY + 3.00, kz);
    addStatic(new THREE.BoxGeometry(0.14, 0.62, kd - 0.36), matteBlackSteelMat, kWestX + 0.14, floorY + 3.00, kz);

    // TRUE 3D EXTRUDED BACKLIT PURE-WHITE 'SAMSUNG' CHANNEL LETTERS (front -Z + return -X/+X!)
    // Placed proudly at z = kFrontZ - 0.02 = 4.70, rotY = Math.PI -> reads left-to-right 'SAMSUNG' from camera!
    build3DChannelWord(THREE, heroGroup, 'SAMSUNG', {
      x: kx + 0.06,
      y: floorY + 2.98,
      z: kFrontZ - 0.02,
      rotY: Math.PI,
      letterW: 0.44,
      letterH: 0.46,
      gap: 0.15,
      depth: 0.09,
      faceMat: whiteChannelGlowMat,
      casingMat: darkPlinthMat
    });
    // Matching glowing 3D 'SAMSUNG' channel letters on the East return (visible in oblique perspective!)
    build3DChannelWord(THREE, heroGroup, 'SAMSUNG', {
      x: kEastX + 0.02,
      y: floorY + 2.98,
      z: kz,
      rotY: Math.PI / 2,
      letterW: 0.26,
      letterH: 0.36,
      gap: 0.09,
      depth: 0.07,
      faceMat: whiteChannelGlowMat,
      casingMat: darkPlinthMat
    });

    // Illuminated underside canopy LED bars lighting up the demo tables below
    addStatic(new THREE.BoxGeometry(kw - 0.7, 0.04, 0.10), whiteChannelGlowMat, kx, floorY + 3.30, kFrontZ + 0.45);
    addStatic(new THREE.BoxGeometry(kw - 0.7, 0.04, 0.10), whiteChannelGlowMat, kx, floorY + 3.30, kBackZ - 0.45);

    // Sleek foreground smartphone experience demo tables + live Galaxy S25 Ultra / Z Fold displays!
    const scrTex1 = createSamsungScreenTexture(THREE, 'Galaxy S25 Ultra', 'TITANIUM • 200MP', '#38bdf8');
    const scrTex2 = createSamsungScreenTexture(THREE, 'Galaxy Z Fold6', 'UNFOLD GALAXY AI', '#818cf8');
    const scrMat1 = new THREE.MeshStandardMaterial({
      color: '#ffffff', map: scrTex1, emissive: '#e0f2fe', emissiveMap: scrTex1, emissiveIntensity: 0.95, roughness: 0.16
    });
    const scrMat2 = new THREE.MeshStandardMaterial({
      color: '#ffffff', map: scrTex2, emissive: '#e0e7ff', emissiveMap: scrTex2, emissiveIntensity: 0.95, roughness: 0.16
    });

    // Front main satin-white curved-look experience island (z = 5.35, clearly visible across open void!)
    const tblZ = kFrontZ + 0.68;
    addStatic(new THREE.BoxGeometry(3.45, 0.86, 0.86), brightWhiteMat, kx, floorY + 0.54, tblZ);
    addStatic(new THREE.BoxGeometry(3.52, 0.06, 0.92), matteBlackSteelMat, kx, floorY + 0.98, tblZ);
    // Glowing cyan under-counter toe-kick LED line
    addStatic(new THREE.BoxGeometry(3.48, 0.045, 0.04), cyanKioskLedMat, kx, floorY + 0.16, tblZ - 0.43);

    // 4 illuminated live demo smartphones + 2 angled tablet spec displays along the experience counter
    const phoneBodyGeo = new THREE.BoxGeometry(0.11, 0.025, 0.20);
    const phoneScrGeo = new THREE.BoxGeometry(0.095, 0.01, 0.18);
    const riserGeo = new THREE.BoxGeometry(0.18, 0.08, 0.24);
    for (let p = 0; p < 4; p++) {
      const px = kx - 1.26 + p * 0.84;
      addStatic(riserGeo, brightWhiteMat, px, floorY + 1.04, tblZ - 0.14);
      addStatic(phoneBodyGeo, matteBlackSteelMat, px, floorY + 1.11, tblZ - 0.14, 0.36, 0, 0);
      addStatic(phoneScrGeo, cyanKioskLedMat, px, floorY + 1.125, tblZ - 0.14, 0.36, 0, 0);
    }
    // 2 bright backlit tilted Galaxy AI promo screens facing -Z toward camera
    addStatic(new THREE.BoxGeometry(0.76, 0.44, 0.045), [matteBlackSteelMat, matteBlackSteelMat, matteBlackSteelMat, matteBlackSteelMat, scrMat1, scrMat1], kx - 0.85, floorY + 1.24, tblZ + 0.18, 0.22, Math.PI, 0);
    addStatic(new THREE.BoxGeometry(0.76, 0.44, 0.045), [matteBlackSteelMat, matteBlackSteelMat, matteBlackSteelMat, matteBlackSteelMat, scrMat2, scrMat2], kx + 0.85, floorY + 1.24, tblZ + 0.18, 0.22, Math.PI, 0);

    // Sleek vertical backlit Galaxy AI freestanding display totem on West side of kiosk
    addStatic(new THREE.BoxGeometry(0.68, 2.05, 0.14), matteBlackSteelMat, kWestX + 0.55, floorY + 1.14, kz + 0.55);
    addStatic(new THREE.PlaneGeometry(0.58, 1.35), scrMat1, kWestX + 0.55, floorY + 1.32, kz + 0.47, 0, Math.PI, 0);

    // --- 'Good2U' CRISP BACKLIT FASCIA & WARM APPAREL GLOW BEHIND SAMSUNG (FAR-LEFT sx=1..10%) ---
    const g2uTex = createGood2uFasciaTexture(THREE);
    const g2uMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      map: g2uTex,
      emissive: '#ffffff',
      emissiveMap: g2uTex,
      emissiveIntensity: 0.72,
      roughness: 0.28
    });
    // Facing -Z (rotY = Math.PI) at East portion of S221 Good2U visible at far-left beside column (-7.5, +4.1)!
    addStatic(new THREE.BoxGeometry(3.2, 0.96, 0.14), matteBlackSteelMat, -9.85, floorY + 3.92, 9.52);
    addStatic(new THREE.PlaneGeometry(3.08, 0.88), g2uMat, -9.85, floorY + 3.92, 9.44, 0, Math.PI, 0);
    // Warm sunlit boutique glow strip & apparel display bar inside Good2U portal
    addStatic(new THREE.BoxGeometry(3.4, 0.07, 0.10), warmDownlightMat, -9.85, floorY + 3.36, 9.58);
    addStatic(new THREE.BoxGeometry(2.8, 0.04, 0.04), brushedSteelMat, -9.85, floorY + 1.55, 10.15);
    const garmentCols = ['#f8fafc', '#1e3a8a', '#b91c1c', '#d97706', '#0f766e', '#18181b'];
    const gGeo = new THREE.BoxGeometry(0.28, 0.82, 0.09);
    for (let gi = 0; gi < 6; gi++) {
      addStatic(
        gGeo,
        new THREE.MeshStandardMaterial({ color: garmentCols[gi], roughness: 0.78 }),
        -10.95 + gi * 0.42,
        floorY + 1.12,
        10.15
      );
    }
  }

  // ==========================================================================
  // 3. FRAMELESS CLEAR TEMPERED-GLASS + BRUSHED-STAINLESS VOID BALUSTRADES
  //    & ESCALATOR TOP NEWEL W/ SAFETY CAUTION PLAQUE (BOTTOM-LEFT sx=0..48%)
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

      // Brushed stainless-steel architectural floor shoe channel (solid crisp base, zero wireframe look!)
      addStatic(new THREE.BoxGeometry(0.11, 0.15, len + 0.04), brushedSteelMat, 0, 0.075, 0, 0, 0, 0, bg);
      addStatic(new THREE.BoxGeometry(0.13, 0.03, len + 0.06), darkPlinthMat, 0, 0.015, 0, 0, 0, 0, bg);

      // Tempered glass panels split into crisp 1.45m bays with visible tinted edge joints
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
        // Machined brushed-stainless glass spider standoffs (lower & upper)
        addStatic(standoffLoGeo, brushedSteelMat, 0, 0.26, lz - segLen * 0.26, 0, 0, Math.PI / 2, bg);
        addStatic(standoffHiGeo, brushedSteelMat, 0, 0.92, lz + segLen * 0.26, 0, 0, Math.PI / 2, bg);
      }

      // Luminous green-tinted tempered glass top edge + thick brushed-stainless cylindrical handrail!
      addStatic(new THREE.BoxGeometry(0.028, 0.018, len), glassEdgeMat, 0, 1.095, 0, 0, 0, 0, bg);
      addStatic(new THREE.CylinderGeometry(0.038, 0.038, len + 0.08, 10), brushedSteelMat, 0, 1.125, 0, Math.PI / 2, 0, 0, bg);
      // Offset side stainless grab rail (iconic 1 Utama promenade void handrail profile!)
      addStatic(new THREE.CylinderGeometry(0.022, 0.022, len, 8), brushedSteelMat, -0.075, 0.96, 0, Math.PI / 2, 0, 0, bg);

      // Grounded soft contact AO strip along the glass balustrade shoe base
      addAoStrip(cx, cz, 0.34, len + 0.16, rotY);
    }

    // Foreground left East Void North & West balustrades (sweeping cleanly across bottom-left sx=0..10%!)
    buildHeroGlassBalustrade(-3.22, -2.92, 1.2, -2.92);
    buildHeroGlassBalustrade(-3.22, -2.92, -3.22, 2.92);
    // Escalator Well North & West balustrades (sx=31..51%, meeting right behind the fluted column!)
    buildHeroGlassBalustrade(-16.2, -2.28, -6.54, -2.28);
    buildHeroGlassBalustrade(-16.2, -2.28, -16.2, 2.28);

    // --- ESCALATOR TOP NEWEL, CURVED BLACK HANDRAIL LOOP & SAFETY CAUTION PLAQUE ---
    // Positioned right at the 2F Promenade escalator top landing (x=-6.55..-7.8, z=-2.08..-0.62)
    const escNoseGeo = new THREE.TorusGeometry(0.24, 0.042, 6, 10, Math.PI);
    for (const escZ of [-1.35, 1.35]) {
      // Gleaming brushed stainless-steel landing comb plate & inner deckings
      addStatic(new THREE.BoxGeometry(1.15, 0.025, 1.48), brushedSteelMat, -6.45, floorY + 0.032, escZ);
      for (const side of [-1, 1]) {
        const nz = escZ + side * 0.72;
        // Brushed stainless-steel escalator truss inner skirt & top deck
        addStatic(new THREE.BoxGeometry(1.45, 0.34, 0.16), brushedSteelMat, -7.15, floorY + 0.17, nz);
        // Tempered glass escalator side balustrade panel at top newel
        addStatic(new THREE.BoxGeometry(1.38, 0.64, 0.022), temperedGlassMat, -7.18, floorY + 0.64, nz);
        // Matte-black moving rubber handrail top horizontal run + curved nose loop!
        addStatic(new THREE.BoxGeometry(1.36, 0.065, 0.085), rubberBlackMat, -7.16, floorY + 0.98, nz);
        addStatic(escNoseGeo, rubberBlackMat, -6.48, floorY + 0.74, nz, 0, 0, -Math.PI / 2);
        // Crisp cool-white LED inner skirt accent line
        addStatic(new THREE.BoxGeometry(1.28, 0.025, 0.02), cyanKioskLedMat, -7.18, floorY + 0.36, nz - side * 0.085);
      }
    }
    // Iconic Malaysian yellow-and-red escalator safety caution decal plaque on the near North newel!
    const cautionTex = createEscalatorCautionTexture(THREE);
    const cautionMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      map: cautionTex,
      roughness: 0.32,
      metalness: 0.05
    });
    addStatic(new THREE.BoxGeometry(0.42, 0.44, 0.03), matteBlackSteelMat, -6.58, floorY + 0.58, -2.08);
    addStatic(new THREE.PlaneGeometry(0.38, 0.40), cautionMat, -6.58, floorY + 0.58, -2.10, 0, Math.PI, 0);
    // Also face +X toward camera oblique sightline!
    addStatic(new THREE.PlaneGeometry(0.38, 0.40), cautionMat, -6.36, floorY + 0.58, -2.08, 0, Math.PI / 2, 0);
  }

  // ==========================================================================
  // 4. 3D FINE-FLUTED WHITE COLUMNS W/ 3-TIER SATIN TEAL-SLATE OMBRE COLLARS,
  //    RECESSED PLINTHS, PLASTER CAPITALS & GROUNDED CONTACT AO
  //    Wraps existing 2F columns cleanly at r=0.482m (flush continuous profile!)
  // ==========================================================================
  {
    const colPositions = [
      [-7.5, -4.1],  // Hero foreground center-left column (sx = 45.9%)
      [-7.5, 4.1],   // Mid-left column beside Samsung & Good2U (sx = 11.3%)
      [-21.2, -4.1], // Distant corridor column (sx = 58.5%)
      [-21.2, 4.1]   // Distant South void column (sx = 42.1%)
    ];
    const colH = 4.92; // floorY + 0.08 -> floorY + 5.00 (seats flush into stepped soffit y=23.0!)
    const shaftGeo = new THREE.CylinderGeometry(0.478, 0.478, colH, 24, 1, true);
    const tierWhiteMat = new THREE.MeshStandardMaterial({ color: '#f3f2ee', roughness: 0.36, metalness: 0.06 });
    const tier1Mat = new THREE.MeshStandardMaterial({ color: '#7ea8bd', roughness: 0.28, metalness: 0.10 });
    const tier2Mat = new THREE.MeshStandardMaterial({ color: '#477690', roughness: 0.26, metalness: 0.12 });
    const tier3Mat = new THREE.MeshStandardMaterial({ color: '#1e4b64', roughness: 0.24, metalness: 0.14 });
    const plinthRingGeo = new THREE.CylinderGeometry(0.465, 0.475, 0.10, 20, 1, true);
    const capRingGeo = new THREE.CylinderGeometry(0.52, 0.495, 0.12, 20, 1, true);
    const grooveRingGeo = new THREE.CylinderGeometry(0.486, 0.486, 0.016, 20, 1, true);

    const upperReedGeo = new THREE.BoxGeometry(0.022, 3.40, 0.016);
    const bandReedGeo = new THREE.BoxGeometry(0.022, 0.47, 0.016);

    for (let ci = 0; ci < colPositions.length; ci++) {
      const [cx, cz] = colPositions[ci];

      // Recessed dark metallic shadow-gap base plinth
      addStatic(plinthRingGeo, darkPlinthMat, cx, floorY + 0.05, cz);
      // Continuous flush fluted ombre core cylinder
      addStatic(shaftGeo, flutedColMat, cx, floorY + 0.08 + colH * 0.5, cz);
      // Clean white plaster ceiling capital collar ring
      addStatic(capRingGeo, plasterWhiteMat, cx, floorY + 4.98, cz);

      // Subtle dark recessed micro-grooves demarcating the 3 ombre tiers
      for (const gy of [floorY + 1.56, floorY + 1.07, floorY + 0.58]) {
        addStatic(grooveRingGeo, darkPlinthMat, cx, gy, cz);
      }

      if (ci < 2) {
        // Fine 3D vertical fluted reeds on foreground & mid-left columns (28 hero, 18 mid-left)
        const reedCount = ci === 0 ? 28 : 18;
        const rRad = 0.483;
        for (let r = 0; r < reedCount; r++) {
          const ang = (r / reedCount) * Math.PI * 2;
          const rx = cx + Math.cos(ang) * rRad;
          const rz = cz + Math.sin(ang) * rRad;
          const ry = -ang;
          addStatic(upperReedGeo, tierWhiteMat, rx, floorY + 3.28, rz, 0, ry, 0);
          addStatic(bandReedGeo, tier1Mat, rx, floorY + 1.32, rz, 0, ry, 0);
          addStatic(bandReedGeo, tier2Mat, rx, floorY + 0.83, rz, 0, ry, 0);
          addStatic(bandReedGeo, tier3Mat, rx, floorY + 0.34, rz, 0, ry, 0);
        }
      }

      // Grounded soft feathered radial contact AO disc at floorY + 0.031
      addAoDisc(cx, cz, 1.18);
    }
  }

  // ==========================================================================
  // 5. CENTERED HANGING '2F' PROMENADE WAYFINDING SIGN DOWN CORRIDOR
  //    Position: (-17.2, 21.85, -6.35) -> sx = 60..66%, sy = 55..60%
  // ==========================================================================
  {
    const sx = -17.2;
    const sy = floorY + 3.82; // 21.82m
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
    // Rotate +PI/2 so local +Z faces +X (toward camera!) and reads left-to-right!
    signGrp.rotation.y = Math.PI / 2;
    heroGroup.add(signGrp);

    // Metallic dark-slate housing + backlit frosted acrylic perimeter edge trim
    addStatic(new THREE.BoxGeometry(signW, signH, 0.10), darkPlinthMat, 0, 0, 0, 0, 0, 0, signGrp);
    addStatic(new THREE.BoxGeometry(signW + 0.04, 0.035, 0.12), signEdgeGlowMat, 0, signH * 0.5 + 0.015, 0, 0, 0, 0, signGrp);
    addStatic(new THREE.BoxGeometry(signW + 0.04, 0.035, 0.12), signEdgeGlowMat, 0, -signH * 0.5 - 0.015, 0, 0, 0, 0, signGrp);
    addStatic(new THREE.PlaneGeometry(signW - 0.04, signH - 0.04), signFaceMat, 0, 0, 0.056, 0, 0, 0, signGrp);
    addStatic(new THREE.PlaneGeometry(signW - 0.04, signH - 0.04), signFaceMat, 0, 0, -0.056, 0, Math.PI, 0, signGrp);

    // Twin slim brushed-chrome ceiling suspension rods anchored into stepped white soffit (y = 22.92)
    const rodH = 22.94 - (sy + signH * 0.5);
    const rodGeo = new THREE.CylinderGeometry(0.016, 0.016, rodH, 8);
    for (const rOff of [-0.78, 0.78]) {
      addStatic(rodGeo, brushedSteelMat, rOff, signH * 0.5 + rodH * 0.5, 0, 0, 0, 0, signGrp);
      addStatic(new THREE.CylinderGeometry(0.048, 0.048, 0.03, 10), brushedSteelMat, rOff, signH * 0.5 + rodH - 0.01, 0, 0, 0, 0, signGrp);
    }
  }

  // ==========================================================================
  // 6. FOREGROUND RIGHT HERO 'Res|Toe|Run' FOOTWEAR BOUTIQUE (sx = 79..100%)
  //    + ADJACENT ROYAL-BLUE BOUTIQUE (sx = 73..80%) + CLEAN STEPPED WHITE
  //    PLASTER CEILING SOFFIT W/ WARM CIRCULAR RECESSED DOWNLIGHTS
  // ==========================================================================
  {
    // --- 6A. WARM-WHITE 'KEDAI KASUT' ARCHITECTURAL PIER & PORTAL SURROUND ---
    // Covers dark concrete piers at x=-8.45 and x=-7.79 cleanly into ONE crisp warm-white architectural surround!
    const kedaiTex = createKedaiKasutPierTexture(THREE);
    const kedaiMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      map: kedaiTex,
      roughness: 0.42,
      metalness: 0.03
    });

    // Upper full-width crisp warm-white plaster fascia surround (x = -9.55..-3.50, y = 21.18..22.92, z = -9.36)
    addStatic(new THREE.BoxGeometry(6.05, 1.74, 0.44), warmCreamWallMat, -6.525, floorY + 4.05, -9.44);
    // Crisp 'KEDAI KASUT' plaque face directly left of the burgundy box (x = -9.45..-8.15, z = -9.21)
    addStatic(new THREE.PlaneGeometry(1.30, 0.88), kedaiMat, -8.80, floorY + 3.80, -9.21);

    // Solid warm-white vertical portal pier separating Res|Toe|Run from the royal-blue neighbor (x = -9.55..-7.74)
    addStatic(new THREE.BoxGeometry(1.81, 3.22, 0.62), warmCreamWallMat, -8.645, floorY + 1.61, -9.52);
    // Crisp subtle dark stainless skirting kick plate + floor power outlet detail on interior white reveal!
    addStatic(new THREE.BoxGeometry(1.84, 0.10, 0.64), darkPlinthMat, -8.645, floorY + 0.05, -9.52);
    addStatic(new THREE.BoxGeometry(0.02, 0.14, 0.10), brushedSteelMat, -7.73, floorY + 0.34, -9.36);
    addAoStrip(-8.645, -9.16, 0.34, 1.88, Math.PI / 2);

    // East framing white pier (off right edge at x=-3.6, completes full clean portal surround!)
    addStatic(new THREE.BoxGeometry(0.56, 3.22, 0.62), warmCreamWallMat, -3.65, floorY + 1.61, -9.52);

    // Crisp slim dark architectural transom lip beneath the white surround header
    addStatic(new THREE.BoxGeometry(4.08, 0.06, 0.48), matteBlackSteelMat, -5.70, floorY + 3.20, -9.48);

    // --- 6B. PROTRUDING DEEP BURGUNDY 3D BACKLIT 'Res|Toe|Run' FASCIA SIGNBOX ---
    // Spanning x = -8.15..-5.60 (w=2.55m), y = 21.30..22.22 (h=0.92m), z = -9.06 (protruding 0.36m proud!)
    // Projects to sx = 81.6..91.8%, sy = 67..98% -> 100% INSIDE FRAME & UNMISTAKABLY LEGIBLE!
    const rtrFasciaTex = createResToeRunFasciaTexture(THREE);
    const rtrFrontMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      map: rtrFasciaTex,
      emissive: '#fff6f0',
      emissiveMap: rtrFasciaTex,
      emissiveIntensity: 1.38,
      roughness: 0.24,
      metalness: 0.08
    });
    const rtrSignMats = [burgundyMat, burgundyMat, burgundyMat, burgundyMat, rtrFrontMat, burgundyMat];
    addStatic(new THREE.BoxGeometry(2.58, 0.90, 0.36), rtrSignMats, -6.86, floorY + 3.69, -9.08);
    // Subtle crisp dark-burgundy bevel frame & warm underside halo LED strip on signbox bottom
    addStatic(new THREE.BoxGeometry(2.62, 0.04, 0.38), darkPlinthMat, -6.86, floorY + 4.15, -9.08);
    addStatic(new THREE.BoxGeometry(2.44, 0.03, 0.06), warmDownlightMat, -6.86, floorY + 3.23, -8.98);

    // --- 6C. BRIGHTLY LIT PURE-WHITE 'Res|Toe|Run' INTERIOR SHOE SHOWROOM ---
    // Encloses S213A1 cleanly (x = -7.72..-3.65, z = -9.45..-13.20) in luminous pure white!
    // Pure white West interior wall facing +X SQUARE-ON to our camera!
    addStatic(new THREE.PlaneGeometry(3.85, 3.35), brightWhiteMat, -7.72, floorY + 1.68, -11.35, 0, Math.PI / 2, 0);
    // Pure white interior Back wall (z = -13.18) & East return wall (x = -3.88)
    addStatic(new THREE.PlaneGeometry(4.0, 3.35), brightWhiteMat, -5.72, floorY + 1.68, -13.18);
    addStatic(new THREE.PlaneGeometry(3.85, 3.35), brightWhiteMat, -3.88, floorY + 1.68, -11.35, 0, -Math.PI / 2, 0);
    // Warm-cream pure showroom floor (y = 18.046 cleanly above dark base intFloor at 18.032!)
    addStatic(new THREE.BoxGeometry(3.96, 0.025, 3.85), warmCreamWallMat, -5.78, floorY + 0.052, -11.35);
    // Luminous pure-white interior showroom ceiling (y = 21.62) dotted with glowing warm recessed circular downlights!
    addStatic(new THREE.BoxGeometry(3.98, 0.08, 3.85), brightWhiteMat, -5.78, floorY + 3.58, -11.35);
    const intDlBezelGeo = new THREE.CircleGeometry(0.115, 12);
    const intDlLensGeo = new THREE.CircleGeometry(0.085, 12);
    for (const dlx of [-7.05, -5.85, -4.65]) {
      for (const dlz of [-9.95, -11.05, -12.15]) {
        addStatic(intDlBezelGeo, darkPlinthMat, dlx, floorY + 3.536, dlz, Math.PI / 2, 0, 0);
        addStatic(intDlLensGeo, warmDownlightMat, dlx, floorY + 3.530, dlz, Math.PI / 2, 0, 0);
      }
    }

    // --- 6D. TWIN FLOOR-TO-CEILING MATTE-BLACK STEEL SHOE DISPLAY BAYS ---
    // Mounted flush on West interior wall (x = -7.68, facing +X straight at camera!)
    // Bay 1 (z = -9.46..-10.38 -> sx = 86..96%) & Bay 2 (z = -10.44..-11.36 -> sx = 96..100%+)
    const posterTex1 = createIndulgeStylePosterTexture(THREE);
    const posterTex2 = createLifestyleEditorialPosterTexture(THREE);
    const posterMat1 = new THREE.MeshStandardMaterial({
      color: '#ffffff', map: posterTex1, emissive: '#e0f2fe', emissiveMap: posterTex1, emissiveIntensity: 0.72, roughness: 0.22
    });
    const posterMat2 = new THREE.MeshStandardMaterial({
      color: '#ffffff', map: posterTex2, emissive: '#ffe4e6', emissiveMap: posterTex2, emissiveIntensity: 0.68, roughness: 0.22
    });
    const promoTex = createPromoCardTexture(THREE);
    const promoMat = new THREE.MeshStandardMaterial({
      color: '#ffffff', map: promoTex, emissive: '#fecaca', emissiveMap: promoTex, emissiveIntensity: 0.25, roughness: 0.34
    });
    const yellowBoxTex = createYellowShoeboxFrontTexture(THREE);
    const yellowBoxFrontMat = new THREE.MeshStandardMaterial({ color: '#ffffff', map: yellowBoxTex, roughness: 0.42 });
    const yellowBoxSideMat = new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.44 });
    const yellowBoxTopMat = new THREE.MeshStandardMaterial({ color: '#fde047', roughness: 0.40 });
    const yellowBoxMats = [yellowBoxFrontMat, yellowBoxSideMat, yellowBoxTopMat, yellowBoxSideMat, yellowBoxSideMat, yellowBoxSideMat];

    // Sculpted 3D sneaker materials (rich retail variety matching real photo: white, navy, black, tan, cream, olive, burgundy)
    const soleWhiteMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.42 });
    const soleGumMat = new THREE.MeshStandardMaterial({ color: '#b48252', roughness: 0.56 });
    const sneakerUpperMats = [
      new THREE.MeshStandardMaterial({ color: '#f1f5f9', roughness: 0.46 }), // crisp white leather
      new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.52 }), // midnight navy mesh
      new THREE.MeshStandardMaterial({ color: '#18181b', roughness: 0.48 }), // charcoal runner
      new THREE.MeshStandardMaterial({ color: '#d6c4a8', roughness: 0.56 }), // cream suede
      new THREE.MeshStandardMaterial({ color: '#991b1b', roughness: 0.46 }), // burgundy lifestyle
      new THREE.MeshStandardMaterial({ color: '#4d5d47', roughness: 0.58 }), // sage olive
      new THREE.MeshStandardMaterial({ color: '#2563eb', roughness: 0.44 }), // cobalt sport
      new THREE.MeshStandardMaterial({ color: '#c2956b', roughness: 0.54 })  // cork/tan sandal
    ];

    // Reusable 3D sneaker geometries (beveled midsole + sculpted vamp + heel counter)
    const soleGeo = new THREE.BoxGeometry(0.10, 0.032, 0.23);
    const vampGeo = new THREE.BoxGeometry(0.088, 0.052, 0.145);
    const heelGeo = new THREE.BoxGeometry(0.090, 0.078, 0.095);

    function add3DSneaker(x, y, z, matIdx, rotY = 0) {
      const sg = new THREE.Group();
      sg.position.set(x, y, z);
      if (rotY) sg.rotation.y = rotY;
      const uMat = sneakerUpperMats[matIdx % sneakerUpperMats.length];
      const sMat = matIdx % 4 === 3 ? soleGumMat : soleWhiteMat;
      addStatic(soleGeo, sMat, 0, 0.016, 0, 0, 0, 0, sg);
      addStatic(vampGeo, uMat, 0, 0.048, -0.032, 0.12, 0, 0, sg);
      addStatic(heelGeo, uMat, 0, 0.068, 0.062, 0, 0, 0, sg);
      heroGroup.add(sg);
    }

    const shelfDepth = 0.34;
    const shelfX = -7.68 + shelfDepth * 0.5; // -7.51
    const bayConfigs = [
      { z0: -9.46, z1: -10.36, posterMat: posterMat1, hasPromo: true, seed: 0 },
      { z0: -10.44, z1: -11.34, posterMat: posterMat2, hasPromo: false, seed: 5 },
      { z0: -11.42, z1: -12.32, posterMat: posterMat1, hasPromo: false, seed: 2 }
    ];

    const postBarGeo = new THREE.BoxGeometry(0.036, 3.38, 0.036);
    const shelfBoardGeo = new THREE.BoxGeometry(shelfDepth, 0.028, 0.88);
    const shelfBackBarGeo = new THREE.BoxGeometry(0.026, 0.028, 0.90);
    const shoeboxGeo = new THREE.BoxGeometry(0.28, 0.135, 0.20);

    for (let bi = 0; bi < bayConfigs.length; bi++) {
      const bay = bayConfigs[bi];
      const bcz = (bay.z0 + bay.z1) * 0.5;
      const bw = Math.abs(bay.z1 - bay.z0);

      // Floor-to-ceiling matte-black steel rectangular frame (4 corner uprights + top/bottom crossbars)
      for (const px of [-7.68, -7.68 + shelfDepth]) {
        addStatic(postBarGeo, matteBlackSteelMat, px, floorY + 1.76, bay.z0);
        addStatic(postBarGeo, matteBlackSteelMat, px, floorY + 1.76, bay.z1);
      }
      addStatic(new THREE.BoxGeometry(shelfDepth + 0.02, 0.042, bw + 0.04), matteBlackSteelMat, shelfX, floorY + 3.44, bcz);
      addStatic(new THREE.BoxGeometry(shelfDepth + 0.02, 0.042, bw + 0.04), matteBlackSteelMat, shelfX, floorY + 2.86, bcz);

      // Top backlit brand lifestyle header lightbox (y = 20.88..21.42 -> sy = 63..72%!)
      addStatic(new THREE.BoxGeometry(0.14, 0.54, bw - 0.04), matteBlackSteelMat, -7.61, floorY + 3.15, bcz);
      addStatic(new THREE.PlaneGeometry(bw - 0.08, 0.49), bay.posterMat, -7.535, floorY + 3.15, bcz, 0, Math.PI / 2, 0);

      // 4 horizontal illuminated black-framed white shoe display shelves
      const shelfYs = [0.88, 1.38, 1.88, 2.38];
      for (let si = 0; si < shelfYs.length; si++) {
        const sy = floorY + shelfYs[si];
        // Clean white top shelf deck + matte-black steel front & back rails + subtle underside warm LED strip
        addStatic(shelfBoardGeo, brightWhiteMat, shelfX, sy, bcz);
        addStatic(shelfBackBarGeo, matteBlackSteelMat, -7.68 + shelfDepth, sy, bcz);
        addStatic(new THREE.BoxGeometry(0.02, 0.014, bw - 0.06), coolShelfLedMat, -7.62, sy - 0.018, bcz);

        // 3 sculpted 3D sneakers/slides per shelf on visible Bay 1 & Bay 2 (24 hero shoes + 2 table = 26 shoes!)
        const count = bi < 2 ? 3 : 0;
        for (let k = 0; k < count; k++) {
          const sz = bay.z0 - 0.16 - (k / Math.max(1, count - 1)) * (bw - 0.32);
          const rotAngle = (si + k) % 2 === 0 ? 0.25 : -0.35;
          add3DSneaker(shelfX + 0.02, sy + 0.015, sz, bay.seed + si * 3 + k, rotAngle);
        }
      }

      // Red 'SPECIAL RM299' promo talker card standing crisply on Bay 1 shelf 2 (matches turn_030_00410s.jpg!)
      if (bay.hasPromo) {
        addStatic(new THREE.BoxGeometry(0.02, 0.22, 0.14), matteBlackSteelMat, -7.42, floorY + 1.50, bcz - 0.02);
        addStatic(new THREE.PlaneGeometry(0.13, 0.20), promoMat, -7.405, floorY + 1.50, bcz - 0.02, 0, Math.PI / 2, 0);
      }

      // STACKED CANARY-YELLOW SHOEBOXES piled neatly 4-high along bottom floor under visible Bay 1 & Bay 2!
      // Matches bottom-right of turn_030_00410s.jpg (bright golden-yellow columns w/ barcode end-labels!)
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
              -7.52 + jitterX,
              floorY + 0.135 + st * 0.142,
              boxZ
            );
          }
        }
      }
    }

    // Center boutique display plinth table inside showroom (adds depth when looking deeper into portal)
    addStatic(new THREE.BoxGeometry(1.15, 0.82, 0.72), brightWhiteMat, -5.65, floorY + 0.47, -11.35);
    addStatic(new THREE.BoxGeometry(1.19, 0.04, 0.76), matteBlackSteelMat, -5.65, floorY + 0.89, -11.35);
    add3DSneaker(-5.85, floorY + 0.91, -11.35, 1, 0.4);
    add3DSneaker(-5.45, floorY + 0.91, -11.35, 4, -0.3);

    // --- 6E. ADJACENT ROYAL-BLUE CORRIDOR BOUTIQUE (sx = 73..80%) ---
    // Cleanly encases old stray zone-promenade terracotta rtrBox (-15.08..-10.88, y=21.32..22.38, z=-9.60..-9.04)
    // so ZERO duplicate Res|Toe|Run sign appears down the corridor, matching turn_030_00410s.jpg's cobalt-blue neighbor!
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
    // Sleek cobalt-blue fascia box (x = -15.22..-9.56 -> covers stray rtrBox 100% cleanly!)
    addStatic(new THREE.BoxGeometry(5.66, 1.32, 0.68), blueSignMats, -12.39, floorY + 3.86, -9.32);
    // Bold vertical royal-blue portal pier immediately left of Res|Toe|Run's white KEDAI KASUT pier!
    addStatic(new THREE.BoxGeometry(0.62, 3.24, 0.68), cobaltBlueMat, -9.90, floorY + 1.62, -9.38);
    addStatic(new THREE.BoxGeometry(0.54, 3.24, 0.68), cobaltBlueMat, -14.95, floorY + 1.62, -9.38);
    // Glowing bright lifestyle screen & crisp apparel rack visible inside cobalt-blue portal
    addStatic(new THREE.BoxGeometry(2.2, 1.65, 0.08), whiteChannelGlowMat, -12.4, floorY + 2.15, -10.45);
    addStatic(new THREE.BoxGeometry(1.85, 0.04, 0.04), brushedSteelMat, -12.4, floorY + 1.38, -10.12);
    addAoStrip(-9.86, -9.12, 0.34, 0.72, Math.PI / 2);

    // Further down-corridor coral-red glowing shopfront return (matches turn_030_00410s.jpg midground coral glow!)
    addStatic(new THREE.BoxGeometry(4.65, 1.24, 0.44), coralShopMat, -17.65, floorY + 3.84, -9.38);

    // --- 6F. CLEAN WHITE STEPPED PLASTER CEILING SOFFIT + WARM CIRCULAR RECESSED DOWNLIGHTS ---
    // Covers zone-promenade.js dark ceiling slats cleanly above right walkway (y = 22.88..23.16, z = -9.85..-3.70)!
    // Lower shopfront soffit step (z = -9.85..-5.55)
    addStatic(new THREE.BoxGeometry(24.0, 0.24, 4.30), plasterWhiteMat, -13.0, floorY + 5.02, -7.70);
    // Column-line stepped architectural beam bulkhead (z = -5.55..-3.70, meeting top of fluted column cleanly!)
    addStatic(new THREE.BoxGeometry(24.0, 0.34, 1.85), plasterWhiteMat, -13.0, floorY + 5.14, -4.62);
    // Subtle dark recessed shadow-reveal cove line between the two white soffit steps
    addStatic(new THREE.BoxGeometry(24.0, 0.05, 0.06), darkPlinthMat, -13.0, floorY + 4.94, -5.54);

    // Glowing warm circular recessed LED downlights lined cleanly down the white stepped soffit & column cap!
    const dlBezelGeo = new THREE.CircleGeometry(0.145, 12);
    const dlLensGeo = new THREE.CircleGeometry(0.105, 12);
    const downlightCoords = [
      // Column-line soffit downlights (includes one right beside the fluted column cap like turn_030_00410s.jpg!)
      [-6.65, floorY + 4.96, -4.22],
      [-6.55, floorY + 4.96, -5.18],
      [-9.35, floorY + 4.96, -5.18],
      [-12.60, floorY + 4.96, -5.18],
      [-16.00, floorY + 4.96, -5.18],
      // Walkway-center lower soffit downlights
      [-7.40, floorY + 4.89, -6.95],
      [-10.20, floorY + 4.89, -6.95],
      [-13.40, floorY + 4.89, -6.95],
      [-16.80, floorY + 4.89, -6.95],
      // Shopfront threshold wash downlights
      [-6.80, floorY + 4.89, -8.55],
      [-9.40, floorY + 4.89, -8.55],
      [-12.40, floorY + 4.89, -8.55]
    ];
    for (let di = 0; di < downlightCoords.length; di++) {
      const [dx, dy, dz] = downlightCoords[di];
      addStatic(dlBezelGeo, darkPlinthMat, dx, dy, dz, Math.PI / 2, 0, 0);
      addStatic(dlLensGeo, warmDownlightMat, dx, dy - 0.006, dz, Math.PI / 2, 0, 0);
    }
  }

  // ==========================================================================
  // 7. SATIN-REFLECTIVE PALE CREAM PORCELAIN WALKWAY TILES + NARROW BLONDE-OAK
  //    SHOPFRONT THRESHOLD BORDER + BRUSHED-STEEL DIVIDER (y = 18.028..18.029)
  //    Strictly trimmed clear of East Void (z > -2.9) and Esc Well (z > -2.25)!
  // ==========================================================================
  {
    // Main satin-reflective pale cream porcelain walkway pad (x = -25.0..+2.0, z = -8.45..-2.98)
    addStatic(
      new THREE.PlaneGeometry(27.0, 5.47),
      satinCreamFloorMat,
      -11.5,
      floorY + 0.028,
      -5.715,
      -Math.PI / 2
    );
    // Cross-bridge landing pad between East Void (x=-3.2) and Esc Well (x=-6.54): x = -6.52..-3.24, z = -2.98..+2.98
    addStatic(
      new THREE.PlaneGeometry(3.28, 5.96),
      satinCreamFloorMat,
      -4.88,
      floorY + 0.028,
      0.0,
      -Math.PI / 2
    );
    // Narrow pale blonde-oak shopfront threshold border along North shopfronts (x = -25.0..-2.0, z = -9.62..-8.45)
    addStatic(
      new THREE.PlaneGeometry(23.0, 1.17),
      blondeOakBorderMat,
      -13.5,
      floorY + 0.029,
      -9.035,
      -Math.PI / 2
    );
    // Crisp slim brushed-stainless architectural floor transition strip between cream porcelain & blonde oak!
    addStatic(
      new THREE.BoxGeometry(23.0, 0.008, 0.036),
      brushedSteelMat,
      -13.5,
      floorY + 0.030,
      -8.45
    );
  }

  // ==========================================================================
  // 8. CALIBRATED LIGHTWEIGHT ATMOSPHERIC ACCENT LIGHTS (castShadow = false!)
  // ==========================================================================
  {
    const lightGroup = new THREE.Group();
    lightGroup.name = 'POV22_HeroLights';
    lightGroup.userData.noMerge = true;

    // Cool natural clerestory sky fill pouring down from top-left atrium windows
    const skyLight = new THREE.PointLight('#dcf0ff', 3.4, 20.0, 1.4);
    skyLight.position.set(-9.5, floorY + 7.6, 1.2);
    skyLight.castShadow = false;
    lightGroup.add(skyLight);

    // Warm crisp retail boutique key light inside Res|Toe|Run illuminating sneakers, yellow boxes & white wall
    const rtrLight = new THREE.PointLight('#fff3dc', 3.2, 10.5, 1.5);
    rtrLight.position.set(-6.1, floorY + 2.85, -10.35);
    rtrLight.castShadow = false;
    lightGroup.add(rtrLight);

    // Clean bright tech-white kiosk illumination inside SK 2A SAMSUNG
    const samLight = new THREE.PointLight('#eef6ff', 2.4, 9.5, 1.5);
    samLight.position.set(-11.0, floorY + 2.65, 5.55);
    samLight.castShadow = false;
    lightGroup.add(samLight);

    heroGroup.add(lightGroup);
  }

  return { group };
}
