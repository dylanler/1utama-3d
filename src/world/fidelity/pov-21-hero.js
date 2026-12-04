// ============================================================================
// POV-21 AAA HERO MODULE — 1F PROMENADE ESCALATOR ATRIUM VOID & SLATE-BLUE COLUMNS
// Locked Camera: floor 2 (y=12.0), eye (-3.8, 13.68, -6.4), yaw 1.54 (West -X), pitch 0.0
// Photo-matched against real 2025 1 Utama 4K Walkthrough (turn_231_03190s.jpg)
// ============================================================================

export const externalShowcaseLots = ['F217B', 'F216'];

function makeCanvas(w, h, drawFn) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  drawFn(ctx, w, h);
  return canvas;
}

function makeTexture(THREE, w, h, drawFn, repeatX = 1, repeatY = 1) {
  const canvas = makeCanvas(w, h, drawFn);
  const tex = new THREE.CanvasTexture(canvas);
  if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.anisotropy = 2;
  tex.needsUpdate = true;
  return tex;
}

function roundRectPath(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.lineTo(x + w - rr, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
  ctx.lineTo(x + w, y + h - rr);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
  ctx.lineTo(x + rr, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
  ctx.lineTo(x, y + rr);
  ctx.quadraticCurveTo(x, y, x + rr, y);
  ctx.closePath();
}

export function build(ctx) {
  const { THREE, group, FLOORS } = ctx;
  const y1F = FLOORS && FLOORS[2] ? FLOORS[2].y : 12.0;

  const root = new THREE.Group();
  root.name = 'POV21_Promenade1F_Hero';
  group.add(root);

  function addM(geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, parent = root, renderOrder = 0) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (rx || ry || rz) m.rotation.set(rx, ry, rz);
    m.castShadow = false;
    m.receiveShadow = false;
    if (renderOrder) m.renderOrder = renderOrder;
    parent.add(m);
    return m;
  }

  // ==========================================================================
  // PROCEDURAL HIGH-RES PBR CANVAS2D TEXTURES
  // ==========================================================================

  // 1. Fine 36-Flute Column White Shaft Texture (crisp vertical concave/convex architectural fluting)
  const fluteWhiteTex = makeTexture(THREE, 512, 128, (c, w, h) => {
    const flutes = 36;
    const fw = w / flutes;
    for (let i = 0; i < flutes; i++) {
      const x0 = i * fw;
      const g = c.createLinearGradient(x0, 0, x0 + fw, 0);
      g.addColorStop(0.0, '#c2c9d2');
      g.addColorStop(0.14, '#e6ebf0');
      g.addColorStop(0.38, '#ffffff');
      g.addColorStop(0.68, '#eef2f6');
      g.addColorStop(0.88, '#bcc5cf');
      g.addColorStop(1.0, '#d2d8e0');
      c.fillStyle = g;
      c.fillRect(x0, 0, fw + 0.6, h);
    }
    // Subtle vertical ambient shading from ceiling to floor
    const vg = c.createLinearGradient(0, 0, 0, h);
    vg.addColorStop(0.0, 'rgba(20, 28, 38, 0.08)');
    vg.addColorStop(0.12, 'rgba(255, 255, 255, 0.0)');
    vg.addColorStop(0.92, 'rgba(255, 255, 255, 0.0)');
    vg.addColorStop(1.0, 'rgba(15, 25, 38, 0.12)');
    c.fillStyle = vg;
    c.fillRect(0, 0, w, h);
  });

  // 2. 3-Tier Gloss Slate-Blue Ombre Fluted Collar Texture (photo-matched rich ice -> cerulean -> deep navy)
  function makeBlueFluteTex(hiHex, midHex, loHex, grooveHex) {
    return makeTexture(THREE, 512, 128, (c, w, h) => {
      const flutes = 36;
      const fw = w / flutes;
      for (let i = 0; i < flutes; i++) {
        const x0 = i * fw;
        const g = c.createLinearGradient(x0, 0, x0 + fw, 0);
        g.addColorStop(0.0, grooveHex);
        g.addColorStop(0.16, midHex);
        g.addColorStop(0.38, hiHex);
        g.addColorStop(0.66, midHex);
        g.addColorStop(0.86, loHex);
        g.addColorStop(1.0, grooveHex);
        c.fillStyle = g;
        c.fillRect(x0, 0, fw + 0.6, h);
      }
      // Subtle gloss band top & bottom bevel
      c.fillStyle = 'rgba(255,255,255,0.18)';
      c.fillRect(0, 0, w, 4);
      c.fillStyle = 'rgba(0,12,24,0.22)';
      c.fillRect(0, h - 5, w, 5);
    });
  }
  const blueTierTopTex = makeBlueFluteTex('#bddbe8', '#98bfd2', '#739cb2', '#5b8298');
  const blueTierMidTex = makeBlueFluteTex('#69a2be', '#437998', '#2c5c78', '#1f455c');
  const blueTierBotTex = makeBlueFluteTex('#2d6b8e', '#174868', '#0d314a', '#082235');

  // 3. Reflective Brushed Stainless-Steel Escalator Truss Cladding Texture
  const brushedSteelTex = makeTexture(THREE, 512, 512, (c, w, h) => {
    // Rich anisotropic specular diagonal gradient mimicking real 1 Utama stainless escalator side reflection
    const baseG = c.createLinearGradient(0, 0, w, h * 0.85);
    baseG.addColorStop(0.0, '#78808a');
    baseG.addColorStop(0.20, '#b5bdc6');
    baseG.addColorStop(0.38, '#eef2f6');
    baseG.addColorStop(0.47, '#d5dce4');
    baseG.addColorStop(0.62, '#69717b');
    baseG.addColorStop(0.80, '#aeb6bf');
    baseG.addColorStop(1.0, '#828a94');
    c.fillStyle = baseG;
    c.fillRect(0, 0, w, h);

    // Fine directional brushed-metal micro-streaks
    for (let y = 0; y < h; y += 2) {
      const a = 0.03 + ((y * 17) % 9) * 0.008;
      c.fillStyle = (y % 4 === 0) ? `rgba(255,255,255,${a})` : `rgba(20,28,36,${a})`;
      c.fillRect(0, y, w, 1);
    }

    // Crisp architectural stainless panel seams
    c.strokeStyle = 'rgba(32, 38, 46, 0.45)';
    c.lineWidth = 3;
    for (let x = 128; x < w; x += 128) {
      c.beginPath();
      c.moveTo(x, 0);
      c.lineTo(x, h);
      c.stroke();
      c.strokeStyle = 'rgba(255, 255, 255, 0.35)';
      c.lineWidth = 1.5;
      c.beginPath();
      c.moveTo(x + 2.5, 0);
      c.lineTo(x + 2.5, h);
      c.stroke();
      c.strokeStyle = 'rgba(32, 38, 46, 0.45)';
      c.lineWidth = 3;
    }

    // Top & bottom subtle shadow-gap flange trim
    c.fillStyle = 'rgba(24, 28, 34, 0.55)';
    c.fillRect(0, 0, w, 12);
    c.fillRect(0, h - 14, w, 14);
    c.fillStyle = 'rgba(255, 255, 255, 0.42)';
    c.fillRect(0, 12, w, 4);
  });

  // 4. Center Overhead Backlit Slate-Blue Hanging '1F' Promenade Wayfinding Sign Texture (1024x256)
  const prom1FSignTex = makeTexture(THREE, 1024, 256, (c, w, h) => {
    // Sleek satin anodized silver-slate outer body
    const bgG = c.createLinearGradient(0, 0, w, h);
    bgG.addColorStop(0, '#728ea3');
    bgG.addColorStop(0.32, '#5e7e96');
    bgG.addColorStop(1, '#4d6f89');
    c.fillStyle = bgG;
    c.fillRect(0, 0, w, h);

    // Subtle glowing backlit outer border bezel
    c.strokeStyle = '#cbe4f4';
    c.lineWidth = 7;
    c.strokeRect(5, 5, w - 10, h - 10);

    // Left Zone Block: PROMENADE + Wave Emblem + Large Crisp '1F'
    c.fillStyle = 'rgba(255,255,255,0.14)';
    c.fillRect(10, 10, 212, h - 20);

    // Minimalist Promenade double-wave icon
    c.strokeStyle = '#eaf6ff';
    c.lineWidth = 5;
    c.lineCap = 'round';
    for (const wy of [44, 58]) {
      c.beginPath();
      c.moveTo(74, wy);
      c.bezierCurveTo(96, wy - 12, 114, wy + 12, 136, wy);
      c.bezierCurveTo(150, wy - 8, 160, wy + 4, 168, wy - 2);
      c.stroke();
    }

    c.fillStyle = '#e8f4fc';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '700 22px "Montserrat", "Inter", Arial, sans-serif';
    c.fillText('PROMENADE', 116, 94);

    c.fillStyle = '#ffffff';
    c.font = '800 94px "Montserrat", "Inter", Arial, sans-serif';
    c.fillText('1F', 116, 174);

    // Middle & Right Deep Slate-Teal-Blue Directional Pill Panels
    const pills = [
      { x: 242, w: 374, top: '←  Toilet  •  Lift', bot: '←  1 Utama E  •  Centre Court' },
      { x: 632, w: 374, top: '↑  Rainforest  •  Oval', bot: '→  One World  •  MRT' }
    ];
    for (const pl of pills) {
      const pG = c.createLinearGradient(pl.x, 22, pl.x, h - 22);
      pG.addColorStop(0, '#274d68');
      pG.addColorStop(1, '#1d3c54');
      c.fillStyle = pG;
      roundRectPath(c, pl.x, 24, pl.w, h - 48, 18);
      c.fill();
      c.strokeStyle = 'rgba(186, 224, 248, 0.42)';
      c.lineWidth = 3;
      c.stroke();

      // Subtle horizontal pill divider hairline
      c.strokeStyle = 'rgba(200, 232, 250, 0.28)';
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(pl.x + 20, h * 0.5);
      c.lineTo(pl.x + pl.w - 20, h * 0.5);
      c.stroke();

      c.fillStyle = '#ffffff';
      c.textAlign = 'left';
      c.textBaseline = 'middle';
      c.font = '700 32px "Inter", "Segoe UI", Arial, sans-serif';
      c.fillText(pl.top, pl.x + 26, h * 0.31);
      c.fillStyle = '#e0f2fe';
      c.font = '600 25px "Inter", "Segoe UI", Arial, sans-serif';
      c.fillText(pl.bot, pl.x + 26, h * 0.69);
    }
  });

  // 5. Sleek Glossy Matte-Black Backlit 'TANGOO' Boutique Lightbox Sign Texture (512x256)
  const tangooSignTex = makeTexture(THREE, 512, 256, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#1c1f24');
    g.addColorStop(0.5, '#101216');
    g.addColorStop(1, '#090a0d');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);

    // Subtle glass sheen across upper edge
    const sheen = c.createLinearGradient(0, 0, w * 0.8, h * 0.45);
    sheen.addColorStop(0, 'rgba(255,255,255,0.12)');
    sheen.addColorStop(1, 'rgba(255,255,255,0.0)');
    c.fillStyle = sheen;
    c.fillRect(0, 0, w, h * 0.5);

    // Crisp slim silver inner bezel
    c.strokeStyle = '#8b95a3';
    c.lineWidth = 6;
    c.strokeRect(8, 8, w - 16, h - 16);

    // Glowing crisp white condensed 'TANGOO' wordmark matching real boutique typography
    c.save();
    c.translate(w * 0.5, h * 0.48);
    c.scale(0.86, 1.18);
    c.shadowColor = 'rgba(255, 250, 240, 0.85)';
    c.shadowBlur = 18;
    c.fillStyle = '#ffffff';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '900 108px "Montserrat", "Impact", "Arial Narrow", sans-serif';
    c.fillText('TANGOO', 0, 0);
    c.restore();

    // Subtle gold-cream fashion subtitle
    c.fillStyle = '#d6cfc4';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '600 19px "Montserrat", "Inter", Arial, sans-serif';
    c.fillText('F A S H I O N   B O U T I Q U E', w * 0.5, h * 0.83);
  });

  // 6. Bright Off-White Painted Boutique Brick Wall with Warm Track-Spotlight Scallops (512x512)
  const whiteBrickTex = makeTexture(THREE, 512, 512, (c, w, h) => {
    c.fillStyle = '#f2eee7';
    c.fillRect(0, 0, w, h);

    const rows = 20;
    const cols = 6;
    const rH = h / rows;
    const cW = w / cols;
    for (let r = 0; r < rows; r++) {
      const xOff = (r % 2) * (cW * 0.5);
      for (let col = -1; col <= cols; col++) {
        const tone = 240 + ((r * 11 + col * 7) % 7) - 3;
        c.fillStyle = `rgb(${tone}, ${tone - 3}, ${tone - 8})`;
        c.fillRect(col * cW + xOff + 2, r * rH + 2, cW - 4, rH - 4);
      }
    }

    // Warm golden-ivory boutique track-spotlight pools cascading down upper wall (photo-matched!)
    for (const sx of [w * 0.22, w * 0.52, w * 0.82]) {
      const sg = c.createRadialGradient(sx, h * 0.20, 12, sx, h * 0.34, 155);
      sg.addColorStop(0.0, 'rgba(255, 249, 232, 0.72)');
      sg.addColorStop(0.45, 'rgba(255, 242, 215, 0.32)');
      sg.addColorStop(1.0, 'rgba(255, 240, 210, 0.0)');
      c.fillStyle = sg;
      c.fillRect(0, 0, w, h);
    }

    // Gentle shadow falloff toward top ceiling crease
    const topG = c.createLinearGradient(0, 0, 0, h * 0.16);
    topG.addColorStop(0, 'rgba(130, 118, 102, 0.24)');
    topG.addColorStop(1, 'rgba(130, 118, 102, 0.0)');
    c.fillStyle = topG;
    c.fillRect(0, 0, w, h * 0.16);
  });

  // 7. Colorful Patterned Resort & Floral Dress Rack Drapery Texture (512x512)
  const floralDressTex = makeTexture(THREE, 512, 512, (c, w, h) => {
    // Rich multi-garment hanging folds with vivid resort prints matching TANGOO right rack
    const garments = [
      { base: '#b8252a', pat: '#f8d7a8', acc: '#2d5c42' },
      { base: '#f4ede2', pat: '#d6534b', acc: '#2b4a62' },
      { base: '#21374d', pat: '#f0b86e', acc: '#e85d52' },
      { base: '#d96b43', pat: '#fff5e4', acc: '#1f4e3d' },
      { base: '#1e2026', pat: '#e6c88e', acc: '#d94c4c' },
      { base: '#e9decb', pat: '#3c7a5f', acc: '#cf4242' },
      { base: '#9e1f33', pat: '#f5b8c2', acc: '#fff2d6' },
      { base: '#2f5e4e', pat: '#f5d47a', acc: '#f2785c' }
    ];
    const sw = w / garments.length;
    garments.forEach((gm, idx) => {
      const x0 = idx * sw;
      const g = c.createLinearGradient(x0, 0, x0 + sw, 0);
      g.addColorStop(0, 'rgba(0,0,0,0.28)');
      g.addColorStop(0.28, gm.base);
      g.addColorStop(0.55, gm.base);
      g.addColorStop(1, 'rgba(0,0,0,0.34)');
      c.fillStyle = gm.base;
      c.fillRect(x0, 0, sw, h);

      // Stylized botanical/floral resort print clusters
      for (let p = 0; p < 16; p++) {
        const px = x0 + ((p * 23 + idx * 11) % (sw - 12)) + 6;
        const py = 24 + ((p * 59 + idx * 37) % (h - 48));
        c.fillStyle = p % 2 === 0 ? gm.pat : gm.acc;
        for (let pet = 0; pet < 5; pet++) {
          const ang = (pet / 5) * Math.PI * 2;
          c.beginPath();
          c.ellipse(px + Math.cos(ang) * 7, py + Math.sin(ang) * 7, 5.5, 3.2, ang, 0, Math.PI * 2);
          c.fill();
        }
      }
      c.fillStyle = g;
      c.fillRect(x0, 0, sw, h);
    });
  });

  // 8. Satin-Reflective Pale Elongated Running-Bond Porcelain Floor Texture (1024x1024)
  const satinPorcelainTex = makeTexture(THREE, 1024, 1024, (c, w, h) => {
    c.fillStyle = '#efeae0';
    c.fillRect(0, 0, w, h);

    // Elongated 3:1 rectangular tiles running lengthwise along corridor X
    const rows = 16;
    const cols = 4;
    const rH = h / rows;
    const cW = w / cols;
    for (let r = 0; r < rows; r++) {
      const xOff = (r % 2) * (cW * 0.5);
      for (let col = -1; col <= cols; col++) {
        const delta = ((r * 13 + col * 19 + 41) % 7) - 3;
        const rr = 239 + delta;
        const gg = 235 + delta;
        const bb = 226 + delta;
        c.fillStyle = `rgb(${rr}, ${gg}, ${bb})`;
        c.fillRect(col * cW + xOff + 1.5, r * rH + 1.5, cW - 3, rH - 3);
      }
      // Ultra-crisp fine warm-stone grout joints
      c.fillStyle = 'rgba(182, 174, 158, 0.55)';
      c.fillRect(0, r * rH, w, 1.8);
    }

    // Soft satin sheen reflection bands along walkway center & under overhead linear LED channel!
    const centerSheen = c.createLinearGradient(0, h * 0.15, 0, h * 0.88);
    centerSheen.addColorStop(0.0, 'rgba(255, 255, 255, 0.0)');
    centerSheen.addColorStop(0.28, 'rgba(255, 254, 248, 0.28)');
    centerSheen.addColorStop(0.50, 'rgba(255, 253, 245, 0.42)');
    centerSheen.addColorStop(0.74, 'rgba(255, 250, 238, 0.22)');
    centerSheen.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
    c.fillStyle = centerSheen;
    c.fillRect(0, 0, w, h);
  }, 5.5, 1.0);

  // 9. Narrow Pale Washed-Ash Timber Shopfront Border Texture (512x512)
  const paleTimberTex = makeTexture(THREE, 512, 512, (c, w, h) => {
    c.fillStyle = '#ddd6c8';
    c.fillRect(0, 0, w, h);
    const strips = 10;
    const sH = h / strips;
    for (let i = 0; i < strips; i++) {
      const y0 = i * sH;
      const sh = ((i * 7 + 3) % 5) * 3 - 6;
      c.fillStyle = `rgb(${216 + sh}, ${209 + sh}, ${196 + sh})`;
      c.fillRect(0, y0 + 1, w, sH - 2);

      // Delicate straight pale oak grain lines
      c.strokeStyle = 'rgba(154, 144, 128, 0.24)';
      c.lineWidth = 1.2;
      for (let g = 0; g < 4; g++) {
        const gy = y0 + 8 + g * (sH * 0.22);
        c.beginPath();
        c.moveTo(0, gy);
        c.bezierCurveTo(w * 0.35, gy + 2.5, w * 0.7, gy - 2.5, w, gy);
        c.stroke();
      }
      // Subtle cross-plank end joints
      const jx = ((i * 173 + 90) % (w - 60)) + 30;
      c.fillStyle = 'rgba(148, 138, 122, 0.42)';
      c.fillRect(jx, y0, 1.8, sH);
      c.fillRect(0, y0, w, 1.5);
    }
  }, 7.0, 1.0);

  // 10. Across-the-Void Cobalt-Blue Boutique + Glowing Digital Display + 'DRUM' Signage
  const acrossVoidCobaltTex = makeTexture(THREE, 1024, 512, (c, w, h) => {
    // Deep royal-cobalt atrium wall matching photo's vibrant blue shopfront across void
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#0e3c78');
    bg.addColorStop(0.45, '#134d96');
    bg.addColorStop(1, '#0b2d5c');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    // Upper dark architectural soffit header with crisp white 'DRUM' on left & 'E&F' gold emblem on right
    c.fillStyle = '#12151c';
    c.fillRect(0, 0, w, 128);
    c.fillStyle = '#252a35';
    c.fillRect(0, 124, w, 5);

    // Glowing crisp white 'DRUM' urban fashion sign on the left side across the void
    c.save();
    c.shadowColor = 'rgba(255,255,255,0.75)';
    c.shadowBlur = 14;
    c.fillStyle = '#ffffff';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '900 72px "Montserrat", "Inter", Arial, sans-serif';
    c.fillText('D R U M', w * 0.28, 62);
    c.restore();

    // Right-side E&F boutique crest header
    c.fillStyle = '#e5c98b';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '700 36px Georgia, serif';
    c.fillText('E & F', w * 0.74, 52);
    c.fillStyle = '#cbd5e1';
    c.font = '600 15px "Inter", Arial, sans-serif';
    c.fillText('CONCEPT GALLERY', w * 0.74, 92);

    // Left bay: bright recessed streetwear interior showcase under DRUM
    const drG = c.createLinearGradient(44, 150, 44, h - 24);
    drG.addColorStop(0, '#eef1f5');
    drG.addColorStop(1, '#cbd2dc');
    c.fillStyle = drG;
    c.fillRect(42, 148, 430, h - 170);
    // Minimalist clothing silhouettes inside DRUM window
    c.fillStyle = '#262b33';
    c.fillRect(68, 220, 378, 8);
    const rackCols = ['#1e293b', '#e2e8f0', '#475569', '#0f172a', '#cbd5e1', '#334155', '#94a3b8'];
    for (let i = 0; i < 7; i++) {
      c.fillStyle = rackCols[i];
      c.fillRect(80 + i * 52, 232, 38, 175);
    }

    // Right bay: glowing bright azure-blue promotional LCD display mounted on cobalt wall (exact photo detail!)
    c.fillStyle = '#091526';
    roundRectPath(c, 566, 178, 360, 198, 10);
    c.fill();
    const scrG = c.createLinearGradient(576, 188, 916, 366);
    scrG.addColorStop(0, '#38bdf8');
    scrG.addColorStop(0.5, '#0284c7');
    scrG.addColorStop(1, '#1e3a8a');
    c.fillStyle = scrG;
    roundRectPath(c, 576, 188, 340, 178, 6);
    c.fill();
    c.fillStyle = '#ffffff';
    c.textAlign = 'center';
    c.font = '800 32px "Montserrat", Arial, sans-serif';
    c.fillText('NEW SEASON', 746, 258);
    c.fillStyle = '#e0f2fe';
    c.font = '600 20px "Inter", Arial, sans-serif';
    c.fillText('1 UTAMA PROMENADE', 746, 304);

    // Sleek cream counter below screen
    c.fillStyle = '#e5e2db';
    c.fillRect(540, 412, 420, 100);
  });

  // 11. Illuminated 'Spring Deals' Promotional Standee Poster (256x512)
  const standeeTex = makeTexture(THREE, 256, 512, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#fdf4f5');
    bg.addColorStop(0.35, '#ffffff');
    bg.addColorStop(1, '#f3f6fa');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    // Subtle botanical blossoms at top corners
    c.fillStyle = '#f9a8d4';
    for (const [bx, by, br] of [[32, 38, 18], [56, 26, 14], [222, 42, 18], [198, 28, 12]]) {
      c.beginPath();
      c.arc(bx, by, br, 0, Math.PI * 2);
      c.fill();
    }

    c.fillStyle = '#be185d';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = 'italic 700 44px Georgia, serif';
    c.fillText('Spring', w * 0.5, 92);
    c.fillStyle = '#9f1239';
    c.font = '800 22px "Montserrat", Arial, sans-serif';
    c.fillText('STYLE OFFERS', w * 0.5, 134);

    // Clean 2x3 product tile showcase grid
    const tileCols = ['#1e3a5f', '#d97706', '#be123c', '#0f766e', '#4338ca', '#b45309'];
    for (let i = 0; i < 6; i++) {
      const tx = 24 + (i % 2) * 108;
      const ty = 172 + Math.floor(i / 2) * 86;
      c.fillStyle = '#f1f5f9';
      roundRectPath(c, tx, ty, 98, 74, 8);
      c.fill();
      c.fillStyle = tileCols[i];
      roundRectPath(c, tx + 24, ty + 14, 50, 44, 6);
      c.fill();
    }

    // Bottom yellow promo banner pill
    c.fillStyle = '#f59e0b';
    roundRectPath(c, 26, 442, w - 52, 44, 12);
    c.fill();
    c.fillStyle = '#18181b';
    c.font = '800 18px "Inter", Arial, sans-serif';
    c.fillText('UP TO 30% OFF', w * 0.5, 464);
  });

  // 12. Grounded Soft Radial AO Contact Shadow Texture (256x256)
  const aoTex = makeTexture(THREE, 256, 256, (c, w, h) => {
    const g = c.createRadialGradient(w * 0.5, h * 0.5, w * 0.08, w * 0.5, h * 0.5, w * 0.5);
    g.addColorStop(0.0, 'rgba(12, 18, 28, 0.52)');
    g.addColorStop(0.45, 'rgba(12, 18, 28, 0.26)');
    g.addColorStop(0.78, 'rgba(12, 18, 28, 0.08)');
    g.addColorStop(1.0, 'rgba(12, 18, 28, 0.0)');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
  });

  // 13. Descending Escalator Tread & Comb Texture (for crisp lower-left void view behind glass balustrade)
  const escTreadTex = makeTexture(THREE, 256, 512, (c, w, h) => {
    c.fillStyle = '#333a44';
    c.fillRect(0, 0, w, h);
    const steps = 22;
    const sh = h / steps;
    for (let s = 0; s < steps; s++) {
      const y0 = s * sh;
      c.fillStyle = '#47505c';
      c.fillRect(10, y0 + 2, w - 20, sh * 0.52);
      c.fillStyle = '#1e242c';
      c.fillRect(10, y0 + sh * 0.54, w - 20, sh * 0.44);
      // Subtle metallic tread grooves
      c.fillStyle = 'rgba(210, 222, 236, 0.28)';
      for (let gx = 16; gx < w - 16; gx += 12) {
        c.fillRect(gx, y0 + 3, 2, sh * 0.46);
      }
      // Subtle yellow safety demarcation strip along step edges
      c.fillStyle = 'rgba(234, 179, 8, 0.62)';
      c.fillRect(10, y0 + 2, 7, sh * 0.52);
      c.fillRect(w - 17, y0 + 2, 7, sh * 0.52);
    }
  });

  // ==========================================================================
  // SHARED CALIBRATED PBR MATERIALS (Standard PBR, zero transmission overhead)
  // ==========================================================================
  const colWhiteMat = new THREE.MeshStandardMaterial({
    color: '#f7f9fb',
    map: fluteWhiteTex,
    roughness: 0.34,
    metalness: 0.06
  });
  const colBlueTopMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    map: blueTierTopTex,
    roughness: 0.24,
    metalness: 0.14
  });
  const colBlueMidMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    map: blueTierMidTex,
    roughness: 0.22,
    metalness: 0.16
  });
  const colBlueBotMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    map: blueTierBotTex,
    roughness: 0.20,
    metalness: 0.18
  });
  const plinthDarkMat = new THREE.MeshStandardMaterial({
    color: '#181e26',
    roughness: 0.28,
    metalness: 0.58
  });
  const revealSilverMat = new THREE.MeshStandardMaterial({
    color: '#c8d2dc',
    roughness: 0.22,
    metalness: 0.85
  });
  const brushedSteelMat = new THREE.MeshStandardMaterial({
    color: '#e2e8ef',
    map: brushedSteelTex,
    roughness: 0.20,
    metalness: 0.86
  });
  const chromeHandrailMat = new THREE.MeshStandardMaterial({
    color: '#e5ebf2',
    roughness: 0.16,
    metalness: 0.90
  });
  const temperedGlassMat = new THREE.MeshStandardMaterial({
    color: '#cfe4e8',
    roughness: 0.08,
    metalness: 0.22,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const vitrineGlassMat = new THREE.MeshStandardMaterial({
    color: '#e4f0f4',
    roughness: 0.06,
    metalness: 0.18,
    transparent: true,
    opacity: 0.14,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const glassEdgeMat = new THREE.MeshStandardMaterial({
    color: '#6e969c',
    roughness: 0.16,
    metalness: 0.45,
    transparent: true,
    opacity: 0.65,
    depthWrite: false
  });
  const matteBlackMat = new THREE.MeshStandardMaterial({
    color: '#15171c',
    roughness: 0.42,
    metalness: 0.35
  });
  const darkLouverFinMat = new THREE.MeshStandardMaterial({
    color: '#2d323a',
    roughness: 0.36,
    metalness: 0.52
  });
  const darkPlenumMat = new THREE.MeshStandardMaterial({
    color: '#14171c',
    roughness: 0.65,
    metalness: 0.18
  });
  const whiteSoffitMat = new THREE.MeshStandardMaterial({
    color: '#f3f2ee',
    roughness: 0.44,
    metalness: 0.04
  });
  const linearLedGlowMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#fffdf5',
    emissiveIntensity: 1.55,
    roughness: 0.15
  });
  const warmTroughGlowMat = new THREE.MeshStandardMaterial({
    color: '#fffef9',
    emissive: '#fff8e8',
    emissiveIntensity: 1.28,
    roughness: 0.20
  });
  const signBacklitTrimMat = new THREE.MeshStandardMaterial({
    color: '#d8eefc',
    emissive: '#bae6fd',
    emissiveIntensity: 1.18,
    roughness: 0.22
  });
  const prom1FSignMat = new THREE.MeshStandardMaterial({
    map: prom1FSignTex,
    emissive: '#e0f2fe',
    emissiveMap: prom1FSignTex,
    emissiveIntensity: 0.58,
    roughness: 0.24,
    metalness: 0.08
  });
  const tangooSignMat = new THREE.MeshStandardMaterial({
    map: tangooSignTex,
    emissive: '#fffef8',
    emissiveMap: tangooSignTex,
    emissiveIntensity: 0.92,
    roughness: 0.20,
    metalness: 0.12
  });
  const whiteBrickMat = new THREE.MeshStandardMaterial({
    color: '#faf7f2',
    map: whiteBrickTex,
    emissive: '#fff8eb',
    emissiveMap: whiteBrickTex,
    emissiveIntensity: 0.24,
    roughness: 0.56,
    metalness: 0.02
  });
  const boutiqueFloorMat = new THREE.MeshStandardMaterial({
    color: '#f5f0e7',
    roughness: 0.22,
    metalness: 0.04
  });
  const mannequinGlossMat = new THREE.MeshStandardMaterial({
    color: '#f8f8fa',
    roughness: 0.22,
    metalness: 0.06
  });
  const mannequinIvoryMat = new THREE.MeshStandardMaterial({
    color: '#efe7dc',
    roughness: 0.36,
    metalness: 0.04
  });
  const gownBlackMat = new THREE.MeshStandardMaterial({
    color: '#121318',
    roughness: 0.44,
    metalness: 0.08
  });
  const sequinGreyMat = new THREE.MeshStandardMaterial({
    color: '#76808e',
    roughness: 0.26,
    metalness: 0.48
  });
  const ivoryDressMat = new THREE.MeshStandardMaterial({
    color: '#ece4d7',
    roughness: 0.48,
    metalness: 0.04
  });
  const walnutWoodMat = new THREE.MeshStandardMaterial({
    color: '#5c3c24',
    roughness: 0.42,
    metalness: 0.08
  });
  const goldNecklaceMat = new THREE.MeshStandardMaterial({
    color: '#d8b45c',
    roughness: 0.24,
    metalness: 0.82
  });
  const taupeBagMat = new THREE.MeshStandardMaterial({
    color: '#bfb4a6',
    roughness: 0.38,
    metalness: 0.08
  });
  const floralDressMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    map: floralDressTex,
    roughness: 0.58,
    metalness: 0.04,
    side: THREE.DoubleSide
  });
  const satinPorcelainMat = new THREE.MeshStandardMaterial({
    color: '#f8f6f2',
    map: satinPorcelainTex,
    roughness: 0.14,
    metalness: 0.08
  });
  const paleTimberMat = new THREE.MeshStandardMaterial({
    color: '#ebe5da',
    map: paleTimberTex,
    roughness: 0.26,
    metalness: 0.04
  });
  const aoMat = new THREE.MeshStandardMaterial({
    map: aoTex,
    transparent: true,
    opacity: 0.92,
    depthWrite: false,
    roughness: 1.0,
    metalness: 0.0
  });
  const acrossVoidMat = new THREE.MeshStandardMaterial({
    map: acrossVoidCobaltTex,
    emissive: '#ffffff',
    emissiveMap: acrossVoidCobaltTex,
    emissiveIntensity: 0.42,
    roughness: 0.30,
    metalness: 0.08
  });
  const standeeMat = new THREE.MeshStandardMaterial({
    map: standeeTex,
    emissive: '#fff8f8',
    emissiveMap: standeeTex,
    emissiveIntensity: 0.48,
    roughness: 0.26
  });
  const escTreadMat = new THREE.MeshStandardMaterial({
    map: escTreadTex,
    roughness: 0.45,
    metalness: 0.42
  });

  // ==========================================================================
  // LAYER 1: HERO 3D FLUTED WHITE COLUMNS WITH GLOSS 3-TIER SLATE-BLUE OMBRE
  //          COLLAR, DARK RECESSED PLINTH RING & GROUNDED CONTACT AO!
  //          Upgrades (-7.5, -4.1) foreground-left, (-21.2, -4.1) midground & (-21.2, +4.1)
  // ==========================================================================
  {
    const colSpecs = [
      { x: -7.5, z: -4.1, ribs: 24, aoR: 1.05 },
      { x: -21.2, z: -4.1, ribs: 16, aoR: 0.95 },
      { x: -21.2, z: 4.1, ribs: 0, aoR: 0.90 }
    ];

    const colTopY = y1F + 4.28; // meets our clean 16.28m architectural walkway soffit!
    const whiteH = colTopY - (y1F + 1.48);
    const whiteCy = y1F + 1.48 + whiteH * 0.5;

    const whiteCoreGeo = new THREE.CylinderGeometry(0.464, 0.464, whiteH, 24, 1, true);
    const blueCoreGeo = new THREE.CylinderGeometry(0.466, 0.466, 0.455, 24, 1, true);
    const blueBotCoreGeo = new THREE.CylinderGeometry(0.466, 0.466, 0.47, 24, 1, true);
    const plinthRingGeo = new THREE.CylinderGeometry(0.448, 0.454, 0.085, 20, 1, true);
    const revealRingGeo = new THREE.CylinderGeometry(0.474, 0.474, 0.018, 24, 1, true);
    const capCollarGeo = new THREE.CylinderGeometry(0.505, 0.495, 0.10, 20);
    const whiteRibGeo = new THREE.CylinderGeometry(0.017, 0.017, whiteH, 4, 1, true);
    const blueRibGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.455, 4, 1, true);
    const blueBotRibGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.47, 4, 1, true);
    const aoDiscGeo = new THREE.PlaneGeometry(2.0, 2.0);

    for (const cs of colSpecs) {
      // Grounded dark radial contact AO shadow cleanly over porcelain floor (y1F + 0.032)
      const ao = addM(aoDiscGeo, aoMat, cs.x, y1F + 0.032, cs.z, -Math.PI / 2, 0, 0, root, 4);
      ao.scale.set(cs.aoR, cs.aoR, 1);

      // Recessed dark metallic plinth shadow ring (y = 12.00..12.085)
      addM(plinthRingGeo, plinthDarkMat, cs.x, y1F + 0.042, cs.z);

      // 3-Tier Gloss Slate-Blue Ombre Fluted Collar (bottom deep navy -> mid cerulean -> top pale slate)
      const tiers = [
        { y: y1F + 0.32, geo: blueBotCoreGeo, ribGeo: blueBotRibGeo, mat: colBlueBotMat },
        { y: y1F + 0.785, geo: blueCoreGeo, ribGeo: blueRibGeo, mat: colBlueMidMat },
        { y: y1F + 1.245, geo: blueCoreGeo, ribGeo: blueRibGeo, mat: colBlueTopMat }
      ];
      for (const t of tiers) {
        addM(t.geo, t.mat, cs.x, t.y, cs.z);
        for (let fi = 0; fi < cs.ribs; fi++) {
          const ang = (fi / cs.ribs) * Math.PI * 2;
          addM(t.ribGeo, t.mat, cs.x + Math.cos(ang) * 0.468, t.y, cs.z + Math.sin(ang) * 0.468);
        }
      }

      // Crisp hairline horizontal reveal rings separating the 3 ombre bands & white shaft
      for (const ry of [y1F + 0.556, y1F + 1.015, y1F + 1.478]) {
        addM(revealRingGeo, revealSilverMat, cs.x, ry, cs.z);
      }

      // Crisp fluted upper white architectural shaft + real 3D vertical flutes
      addM(whiteCoreGeo, colWhiteMat, cs.x, whiteCy, cs.z);
      for (let fi = 0; fi < cs.ribs; fi++) {
        const ang = (fi / cs.ribs) * Math.PI * 2;
        addM(whiteRibGeo, colWhiteMat, cs.x + Math.cos(ang) * 0.466, whiteCy, cs.z + Math.sin(ang) * 0.466);
      }

      // Crisp ceiling shadow-reveal capital collar
      addM(capCollarGeo, whiteSoffitMat, cs.x, colTopY - 0.02, cs.z);
      addM(revealRingGeo, plinthDarkMat, cs.x, colTopY - 0.08, cs.z);
    }
  }

  // ==========================================================================
  // LAYER 2: FOREGROUND-LEFT FRAMELESS TEMPERED GLASS VOID BALUSTRADE,
  //          BRUSHED TUBULAR STAINLESS HANDRAIL & LOWER ESCALATOR WELL DEPTH
  //          Runs cleanly along z = -4.05 from x = -4.15 right into column (-7.05)
  // ==========================================================================
  {
    const balZ = -4.05;
    const xEast = -3.95;
    const xColMeet = -7.02;
    const balLen = xEast - xColMeet; // 3.07m
    const balCx = (xEast + xColMeet) * 0.5;

    // Grounded linear AO shadow strip along walkway side of balustrade shoe
    addM(
      new THREE.PlaneGeometry(balLen + 0.18, 0.42),
      aoMat,
      balCx,
      y1F + 0.032,
      balZ - 0.14,
      -Math.PI / 2,
      0,
      0,
      root,
      4
    );

    // Beveled brushed-stainless + dark-anodized base clamp shoe flush along slab rim
    addM(new THREE.BoxGeometry(balLen, 0.11, 0.11), plinthDarkMat, balCx, y1F + 0.055, balZ);
    addM(new THREE.BoxGeometry(balLen, 0.025, 0.125), revealSilverMat, balCx, y1F + 0.112, balZ);

    // 3 segmented frameless tempered glass panels with crisp vertical bevel seams (matches photo!)
    const paneCount = 3;
    const paneW = (balLen - 0.04) / paneCount;
    const paneGeo = new THREE.BoxGeometry(paneW - 0.012, 0.99, 0.024);
    const seamGeo = new THREE.BoxGeometry(0.012, 0.99, 0.028);
    for (let i = 0; i < paneCount; i++) {
      const px = xColMeet + 0.02 + (i + 0.5) * paneW;
      addM(paneGeo, temperedGlassMat, px, y1F + 0.615, balZ, 0, 0, 0, root, 2);
      if (i > 0) {
        addM(seamGeo, glassEdgeMat, xColMeet + 0.02 + i * paneW, y1F + 0.615, balZ, 0, 0, 0, root, 2);
      }
    }
    // Crisp polished top glass edge highlight strip
    addM(new THREE.BoxGeometry(balLen, 0.014, 0.026), glassEdgeMat, balCx, y1F + 1.11, balZ, 0, 0, 0, root, 2);

    // Gleaming brushed tubular stainless-steel handrail (mounted slightly walkway-side via spider standoffs!)
    const railY = y1F + 0.98;
    const railZ = balZ - 0.095;
    addM(new THREE.CylinderGeometry(0.031, 0.031, balLen + 0.14, 14), chromeHandrailMat, balCx - 0.04, railY, railZ, 0, 0, Math.PI / 2);

    // Machined brushed-stainless glass standoff spider brackets + cylindrical patch discs
    const bossGeo = new THREE.CylinderGeometry(0.028, 0.028, 0.036, 10);
    const armGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.095, 8);
    const saddleGeo = new THREE.BoxGeometry(0.048, 0.026, 0.042);
    for (const bx of [-4.55, -5.58, -6.58]) {
      addM(bossGeo, chromeHandrailMat, bx, railY - 0.06, balZ, Math.PI / 2, 0, 0);
      addM(armGeo, chromeHandrailMat, bx, railY - 0.04, balZ - 0.048, Math.PI / 2.35, 0, 0);
      addM(saddleGeo, chromeHandrailMat, bx, railY - 0.01, railZ);
    }
    // Sleek handrail flange socket anchoring cleanly into the middle blue collar of the foreground column!
    addM(new THREE.CylinderGeometry(0.048, 0.048, 0.04, 12), chromeHandrailMat, xColMeet - 0.02, railY, railZ, 0, 0, Math.PI / 2);

    // Continuation tempered glass balustrade west of the foreground column (x = -7.98..-12.6, z = -3.95..-2.20 angled cleanly to escalator well!)
    const wx0 = -7.98;
    const wz0 = -4.02;
    const wx1 = -12.65;
    const wz1 = -2.18;
    const wLen = Math.hypot(wx1 - wx0, wz1 - wz0);
    const wAng = Math.atan2(wz1 - wz0, wx1 - wx0);
    const wCx = (wx0 + wx1) * 0.5;
    const wCz = (wz0 + wz1) * 0.5;
    const wBalG = new THREE.Group();
    wBalG.position.set(wCx, y1F, wCz);
    wBalG.rotation.y = -wAng;
    root.add(wBalG);
    addM(new THREE.BoxGeometry(wLen, 0.11, 0.10), plinthDarkMat, 0, 0.055, 0, 0, 0, 0, wBalG);
    addM(new THREE.BoxGeometry(wLen, 0.98, 0.024), temperedGlassMat, 0, 0.60, 0, 0, 0, 0, wBalG, 2);
    addM(new THREE.CylinderGeometry(0.030, 0.030, wLen, 12), chromeHandrailMat, 0, 0.98, -0.08, 0, 0, Math.PI / 2, wBalG);

    // Recessed Lower Escalator Well View behind the foreground-left glass balustrade (z = -3.92..-2.15, x = -7.2..-4.1)
    // Strictly >= y1F + 0.025 (zero bleed below 1F slab into GF ceiling!)
    addM(new THREE.BoxGeometry(3.25, 0.04, 1.82), plinthDarkMat, -5.75, y1F + 0.032, -3.04);
    // Angled descending brushed-steel step flight visible cleanly through the clear tempered balustrade glass
    addM(new THREE.PlaneGeometry(1.18, 2.35), escTreadMat, -5.80, y1F + 0.46, -3.05, -Math.PI / 2 + 0.30, 0, Math.PI / 2);
    // Inner stainless-steel escalator skirting & matte-black moving handrail framing the lower flight
    addM(new THREE.BoxGeometry(2.55, 0.28, 0.07), brushedSteelMat, -5.80, y1F + 0.52, -3.62, 0, 0, -0.26);
    addM(new THREE.BoxGeometry(2.55, 0.52, 0.022), temperedGlassMat, -5.80, y1F + 0.84, -3.56, 0, 0, -0.26, root, 2);
    addM(new THREE.BoxGeometry(2.55, 0.056, 0.072), matteBlackMat, -5.80, y1F + 1.12, -3.56, 0, 0, -0.26);
    addM(new THREE.BoxGeometry(2.55, 0.034, 0.02), warmTroughGlowMat, -5.80, y1F + 0.42, -3.57, 0, 0, -0.26);
  }

  // ==========================================================================
  // LAYER 3: UPPER-LEFT REFLECTIVE BRUSHED-STAINLESS ASCENDING ESCALATOR TRUSS
  //          CLADDING ON pr-up-2 (z=-1.35) & pr-dn-2 (z=+1.35), 1F -> 2F!
  //          Mathematically trimmed strictly inside y = [12.04 .. 17.92] (zero 2F bleed!)
  // ==========================================================================
  {
    const xStart = -16.5;
    const xEnd = -6.5;
    const dx = xEnd - xStart; // 10.0
    const dy = 6.0;
    const len = Math.hypot(dx, dy); // 11.662m
    const angle = Math.atan2(dy, dx); // 0.5404 rad (30.96 deg)
    const sinA = Math.sin(angle);
    const cosA = Math.cos(angle);
    const cx = (xStart + xEnd) * 0.5;
    const cy = y1F + 3.0;

    for (const escZ of [-1.35, 1.35]) {
      const escG = new THREE.Group();
      escG.position.set(cx, cy, escZ);
      root.add(escG);

      const inc = new THREE.Group();
      inc.rotation.z = angle;
      escG.add(inc);

      const putInc = (geo, mat, H, zLocal, xShift = 0, ro = 0) => {
        return addM(geo, mat, H * sinA + xShift, H * cosA, zLocal, 0, 0, 0, inc, ro);
      };

      // Deep reflective brushed stainless-steel outer fascia side cladding (1.16m tall perpendicular to incline!)
      // Strictly trimmed so bottom >= 12.05m and top <= 17.92m (cleanly flush into 2F well collar!)
      const sideH = 1.16;
      const sideCenterH = -0.26; // spans H = -0.84 (soffit) up to H = +0.32 (upper deck)!
      const dLow = (0.86 + 0.14) / sinA; // ~1.95m trim at bottom
      const dHigh = (0.34 + 0.18) / sinA; // ~1.01m trim at top so never pokes above y = 17.95m!
      const cladLen = Math.max(1.0, len - dLow - dHigh);
      const xShift = (dLow - dHigh) * 0.5;

      const sidePanelGeo = new THREE.BoxGeometry(cladLen, sideH, 0.036);
      const deckTrimGeo = new THREE.BoxGeometry(cladLen, 0.055, 0.10);
      const bottomTrimGeo = new THREE.BoxGeometry(cladLen, 0.065, 0.09);

      for (const zSign of [-1, 1]) {
        const zFace = zSign * 0.765;
        putInc(sidePanelGeo, brushedSteelMat, sideCenterH, zFace, xShift);
        putInc(deckTrimGeo, chromeHandrailMat, sideCenterH + sideH * 0.5 + 0.015, zFace, xShift);
        putInc(bottomTrimGeo, plinthDarkMat, sideCenterH - sideH * 0.5 - 0.015, zFace, xShift);
      }

      // Wide reflective brushed-stainless underside soffit boxing the entire truss belly cleanly
      putInc(new THREE.BoxGeometry(cladLen, 0.038, 1.56), brushedSteelMat, -0.845, 0, xShift);
      // Crisp recessed warm linear underside LED accent flanking the soffit belly
      putInc(new THREE.BoxGeometry(cladLen - 0.6, 0.022, 0.045), warmTroughGlowMat, -0.862, -0.68, xShift);
    }
  }

  // ==========================================================================
  // LAYER 4: ACROSS-THE-VOID COBALT-BLUE BOUTIQUE WALL & ILLUMINATED 'DRUM'
  //          SIGNAGE (z = +3.92, x = -18.2..-13.0 — cleanly screens k-baskin &
  //          matches real photo's iconic cobalt wall + DRUM across escalator well!)
  // ==========================================================================
  {
    const avW = 5.4;
    const avH = 4.15;
    const avCx = -15.65;
    const avCz = 3.92;
    const avCy = y1F + avH * 0.5;

    // Slim architectural bulkhead frame + illuminated cobalt-blue & DRUM storefront face facing North (-Z)
    addM(new THREE.BoxGeometry(avW, avH, 0.26), matteBlackMat, avCx, avCy, avCz + 0.14);
    addM(new THREE.PlaneGeometry(avW - 0.08, avH - 0.08), acrossVoidMat, avCx, avCy, avCz, 0, Math.PI, 0);
    // Crisp top metallic cornice & soft warm under-header light strip
    addM(new THREE.BoxGeometry(avW + 0.08, 0.09, 0.32), revealSilverMat, avCx, y1F + avH, avCz + 0.12);
    addM(new THREE.BoxGeometry(avW - 0.24, 0.04, 0.06), warmTroughGlowMat, avCx, y1F + 3.12, avCz - 0.02);
  }

  // ==========================================================================
  // LAYER 5: CENTER OVERHEAD BACKLIT SLATE-BLUE HANGING '1F' PROMENADE
  //          DIRECTIONAL SIGN CLEANLY CENTERED OVER NORTH WALKWAY (z = -6.65)
  // ==========================================================================
  {
    const sx = -14.6;
    const sy = y1F + 3.45; // 15.45m -> projects dead-center (sx=49.7%, sy=63.1%)!
    const sz = -6.65;
    const sw = 2.55;
    const sh = 0.58;
    const sd = 0.11;

    // Anodized satin-silver housing + dual backlit slate-blue '1F' Promenade directional faces
    const signBoard = new THREE.Mesh(
      new THREE.BoxGeometry(sw, sh, sd),
      [revealSilverMat, revealSilverMat, revealSilverMat, revealSilverMat, prom1FSignMat, prom1FSignMat]
    );
    signBoard.position.set(sx, sy, sz);
    signBoard.rotation.set(0, Math.PI / 2, 0);
    signBoard.castShadow = false;
    signBoard.receiveShadow = false;
    root.add(signBoard);

    // Continuous glowing backlit top & bottom edge-trim light strips for AAA selective bloom halo
    addM(new THREE.BoxGeometry(sd + 0.02, 0.024, sw + 0.02), signBacklitTrimMat, sx, sy + sh * 0.5 + 0.012, sz);
    addM(new THREE.BoxGeometry(sd + 0.02, 0.024, sw + 0.02), signBacklitTrimMat, sx, sy - sh * 0.5 - 0.012, sz);

    // Twin brushed-chrome cylindrical suspension rods rising cleanly into white ceiling soffit (y = 16.24)
    const rodTop = y1F + 4.24;
    const rodBot = sy + sh * 0.5 + 0.02;
    const rodH = rodTop - rodBot;
    const rodGeo = new THREE.CylinderGeometry(0.016, 0.016, rodH, 8);
    const escGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.024, 12);
    for (const dz of [-0.88, 0.88]) {
      addM(rodGeo, chromeHandrailMat, sx, rodBot + rodH * 0.5, sz + dz);
      addM(escGeo, revealSilverMat, sx, rodTop - 0.01, sz + dz);
    }
  }

  // ==========================================================================
  // LAYER 6: BRIGHTLY LIT GLASS-WALLED 'TANGOO' FASHION BOUTIQUE VITRINE &
  //          OPEN ENTRANCE WITH 4 SCULPTED DRESSED MANNEQUINS, COLORFUL DRESS
  //          RACKS, FLORAL DISPLAY, TRACK LIGHTS & GLOWING 'TANGOO' LIGHTBOX!
  //          Spans F216 open entrance (x=-8.06..-4.30) + F217B glass vitrine (x=-17.6..-8.12)
  // ==========================================================================
  {
    const eaveH = 3.98; // y = 15.98m (cleanly below our 16.12m louvered ceiling!)

    // --- 6A. Sleek Glossy Matte-Black Backlit 'TANGOO' Boutique Lightbox Sign ---
    // Cleanly encases F216's legacy blade sign (-7.98, 15.63, -8.92) -> ZERO Clarks leak + hero glowing TANGOO sign!
    const lbMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.58, 1.04),
      [tangooSignMat, tangooSignMat, matteBlackMat, matteBlackMat, matteBlackMat, matteBlackMat]
    );
    lbMesh.position.set(-7.98, y1F + 3.63, -8.92);
    lbMesh.castShadow = false;
    lbMesh.receiveShadow = false;
    root.add(lbMesh);
    // Satin-silver beveled perimeter frame & mounting arm cleanly into glass header
    addM(new THREE.BoxGeometry(0.18, 0.028, 1.06), revealSilverMat, -7.98, y1F + 3.93, -8.92);
    addM(new THREE.BoxGeometry(0.18, 0.028, 1.06), revealSilverMat, -7.98, y1F + 3.33, -8.92);
    addM(new THREE.BoxGeometry(0.10, 0.14, 0.44), matteBlackMat, -7.98, y1F + 3.63, -9.56);

    // --- 6B. Clean White Cladding Over Legacy Dark F216 Piers & Seamless Bright TANGOO Open Entrance (x=-7.76..-4.40) ---
    // Bright painted whitewash brick west interior wall facing East (+X) directly at camera!
    addM(new THREE.BoxGeometry(0.08, eaveH, 3.85), whiteBrickMat, -7.72, y1F + eaveH * 0.5, -11.42);
    // Bright painted whitewash brick back wall inside F216
    addM(new THREE.BoxGeometry(3.65, eaveH, 0.08), whiteBrickMat, -5.95, y1F + eaveH * 0.5, -13.25);
    // Clean warm-white portal pier casing over F216's dark/gold pier (-7.78, -9.45) & F217B's east pier (-8.46, -9.45)
    addM(new THREE.BoxGeometry(0.46, eaveH, 0.96), whiteSoffitMat, -7.95, y1F + eaveH * 0.5, -9.96);
    addM(new THREE.BoxGeometry(0.12, eaveH, 0.14), revealSilverMat, -8.08, y1F + eaveH * 0.5, -9.42);

    // Bright satin-cream seamless boutique floor inside open entrance + vitrine (y1F + 0.048)
    addM(new THREE.BoxGeometry(13.2, 0.06, 3.85), boutiqueFloorMat, -11.10, y1F + 0.032, -11.35);
    // Bright warm-white boutique interior ceiling + glowing square recessed LED panels
    addM(new THREE.BoxGeometry(13.2, 0.08, 3.85), whiteSoffitMat, -11.10, y1F + eaveH - 0.04, -11.35);
    const ceilPanelGeo = new THREE.BoxGeometry(0.55, 0.03, 0.55);
    for (const lx of [-5.8, -7.1, -9.0, -10.8, -12.4, -14.8, -16.4]) {
      for (const lz of [-10.15, -11.65]) {
        addM(ceilPanelGeo, warmTroughGlowMat, lx, y1F + eaveH - 0.09, lz);
      }
    }

    // Black architectural ceiling track-lighting rail & 6 angled cylindrical spotlight heads inside TANGOO open portal!
    addM(new THREE.BoxGeometry(0.05, 0.04, 2.85), matteBlackMat, -6.95, y1F + eaveH - 0.14, -10.95);
    addM(new THREE.BoxGeometry(2.45, 0.04, 0.05), matteBlackMat, -6.45, y1F + eaveH - 0.14, -10.10);
    const spotCanGeo = new THREE.CylinderGeometry(0.042, 0.046, 0.15, 10);
    const spotLensGeo = new THREE.CylinderGeometry(0.036, 0.036, 0.015, 10);
    for (const [sx, sz, tiltZ] of [
      [-7.18, -10.10, 0.48],
      [-6.65, -10.10, 0.42],
      [-6.05, -10.10, 0.36],
      [-6.95, -10.65, 0.52],
      [-6.95, -11.35, 0.50],
      [-6.95, -12.05, 0.45]
    ]) {
      addM(spotCanGeo, matteBlackMat, sx, y1F + eaveH - 0.24, sz, 0.22, 0, tiltZ);
      addM(spotLensGeo, linearLedGlowMat, sx - Math.sin(tiltZ) * 0.07, y1F + eaveH - 0.30, sz, 0.22, 0, tiltZ);
    }

    // --- 6C. Sculpted Full-Height Dressed Boutique Mannequin Builder (lean AAA geometry!) ---
    const headGeo = new THREE.SphereGeometry(0.095, 10, 8);
    const neckGeo = new THREE.CylinderGeometry(0.038, 0.044, 0.12, 8, 1, true);
    const shoulderGeo = new THREE.SphereGeometry(0.052, 8, 6);
    const upperArmGeo = new THREE.CylinderGeometry(0.034, 0.028, 0.32, 6, 1, true);
    const foreArmGeo = new THREE.CylinderGeometry(0.026, 0.022, 0.28, 6, 1, true);
    const legGeo = new THREE.CylinderGeometry(0.046, 0.030, 0.78, 8, 1, true);
    const bustGeo = new THREE.CylinderGeometry(0.145, 0.105, 0.36, 12);
    const waistGeo = new THREE.CylinderGeometry(0.102, 0.148, 0.24, 12, 1, true);
    const skirtTier1Geo = new THREE.CylinderGeometry(0.195, 0.255, 0.28, 14);
    const skirtTier2Geo = new THREE.CylinderGeometry(0.165, 0.215, 0.26, 14, 1, true);
    const skirtTier3Geo = new THREE.CylinderGeometry(0.115, 0.175, 0.24, 14, 1, true);
    const gownSkirtGeo = new THREE.CylinderGeometry(0.125, 0.225, 0.72, 14);
    const manBaseGeo = new THREE.CylinderGeometry(0.18, 0.19, 0.018, 14);

    function buildHeroMannequin({ x, z, rotY, style }) {
      const mg = new THREE.Group();
      mg.position.set(x, y1F + 0.048, z);
      mg.rotation.set(0, rotY, 0);
      root.add(mg);

      // Grounded soft contact shadow under mannequin
      addM(new THREE.PlaneGeometry(0.68, 0.68), aoMat, 0, 0.008, 0, -Math.PI / 2, 0, 0, mg, 4);

      const skinMat = style === 'hat-tripod' ? mannequinIvoryMat : mannequinGlossMat;

      if (style === 'hat-tripod') {
        // HERO MANNEQUIN 1 (Photo-matched right entrance!):
        // Sculpted 3-legged dark walnut tripod base + black tiered maxi skirt + silver sequined top + gold statement necklace + black wide-brim hat!
        addM(new THREE.CylinderGeometry(0.032, 0.036, 0.36, 8), walnutWoodMat, 0, 0.22, 0, 0, 0, 0, mg);
        const triLegGeo = new THREE.CylinderGeometry(0.020, 0.015, 0.36, 6);
        for (let l = 0; l < 3; l++) {
          const la = (l / 3) * Math.PI * 2 + 0.4;
          addM(
            triLegGeo,
            walnutWoodMat,
            Math.cos(la) * 0.12,
            0.14,
            Math.sin(la) * 0.12,
            Math.sin(la) * 0.62,
            0,
            -Math.cos(la) * 0.62,
            mg
          );
        }
        // Sculpted 3-tier ruffled black maxi skirt (y = 0.26..1.02)
        addM(skirtTier1Geo, gownBlackMat, 0, 0.40, 0, 0, 0, 0, mg);
        addM(skirtTier2Geo, gownBlackMat, 0, 0.66, 0, 0, 0, 0, mg);
        addM(skirtTier3Geo, gownBlackMat, 0, 0.90, 0, 0, 0, 0, mg);
        // Silver-grey sequined sleeveless bodice (y = 1.02..1.38)
        addM(bustGeo, sequinGreyMat, 0, 1.22, 0, 0, 0, 0, mg);
        // Bold sculpted gold statement necklace collar
        addM(new THREE.TorusGeometry(0.088, 0.016, 6, 14), goldNecklaceMat, 0, 1.38, 0.025, Math.PI / 2.4, 0, 0, mg);
        // Neck & head + iconic wide-brimmed black hat with crisp ivory ribbon band!
        addM(neckGeo, skinMat, 0, 1.45, 0, 0, 0, 0, mg);
        addM(headGeo, skinMat, 0, 1.59, 0, 0, 0, 0, mg);
        const hatG = new THREE.Group();
        hatG.position.set(0, 1.66, 0.01);
        hatG.rotation.set(-0.18, 0.2, 0.24);
        mg.add(hatG);
        addM(new THREE.CylinderGeometry(0.24, 0.25, 0.018, 16), gownBlackMat, 0, 0, 0, 0, 0, 0, hatG);
        addM(new THREE.CylinderGeometry(0.095, 0.115, 0.11, 12), gownBlackMat, 0, 0.055, 0, 0, 0, 0, hatG);
        addM(new THREE.CylinderGeometry(0.116, 0.117, 0.024, 12, 1, true), ivoryDressMat, 0, 0.018, 0, 0, 0, 0, hatG);
      } else {
        // FULL-BODY GLOSSY WHITE FASHION MANNEQUIN (Mannequins 2, 3, 4)
        const dressMat = style === 'ivory-resort' ? ivoryDressMat : gownBlackMat;
        addM(manBaseGeo, revealSilverMat, 0, 0.009, 0, 0, 0, 0, mg);
        addM(legGeo, skinMat, -0.068, 0.40, 0.01, 0.04, 0, 0.03, mg);
        addM(legGeo, skinMat, 0.068, 0.40, -0.02, -0.04, 0, -0.03, mg);
        addM(gownSkirtGeo, dressMat, 0, 0.56, 0, 0, 0, 0, mg);
        addM(waistGeo, dressMat, 0, 0.98, 0, 0, 0, 0, mg);
        addM(bustGeo, dressMat, 0, 1.22, 0, 0, 0, 0, mg);
        if (style === 'ivory-resort') {
          addM(new THREE.CylinderGeometry(0.112, 0.112, 0.036, 12, 1, true), gownBlackMat, 0, 1.05, 0, 0, 0, 0, mg);
        }
        addM(shoulderGeo, skinMat, -0.155, 1.35, 0, 0, 0, 0, mg);
        addM(shoulderGeo, skinMat, 0.155, 1.35, 0, 0, 0, 0, mg);
        addM(upperArmGeo, skinMat, -0.175, 1.20, 0.01, 0.08, 0, 0.16, mg);
        addM(foreArmGeo, skinMat, -0.165, 0.96, 0.08, -0.35, 0, -0.12, mg);
        addM(upperArmGeo, skinMat, 0.175, 1.20, 0.01, 0.05, 0, -0.14, mg);
        addM(foreArmGeo, skinMat, 0.155, 0.96, 0.06, -0.25, 0, 0.14, mg);
        addM(neckGeo, skinMat, 0, 1.44, 0, 0, 0, 0, mg);
        addM(headGeo, skinMat, 0, 1.58, 0, 0, 0, 0, mg);

        if (style === 'glass-handbag') {
          addM(new THREE.BoxGeometry(0.18, 0.14, 0.075), taupeBagMat, -0.17, 0.86, 0.14, 0, 0.25, 0, mg);
          addM(new THREE.TorusGeometry(0.055, 0.009, 5, 10, Math.PI), revealSilverMat, -0.17, 0.93, 0.14, 0, 0.25, 0, mg);
        }
      }
    }

    // Place the 2 Hero Open-Entrance Mannequins (right at sx = 86..91%, matching photo pixel-for-pixel!)
    buildHeroMannequin({ x: -7.22, z: -9.55, rotY: 1.15, style: 'hat-tripod' });
    buildHeroMannequin({ x: -7.66, z: -9.76, rotY: 1.35, style: 'black-gown' });
    // Structured taupe tote bag resting neatly beside the entrance mannequins (exact photo detail!)
    addM(new THREE.BoxGeometry(0.24, 0.22, 0.11), taupeBagMat, -7.42, y1F + 0.16, -9.62, 0, 0.95, 0);

    // Place the 2 Glass-Vitrine Mannequins behind the frameless glass wall (sx = 70..78%!)
    buildHeroMannequin({ x: -9.15, z: -9.88, rotY: 0.42, style: 'glass-handbag' });
    buildHeroMannequin({ x: -10.85, z: -10.05, rotY: 0.28, style: 'ivory-resort' });

    // --- 6D. Dense Patterned Resort-Dress Clothing Racks Inside Open Entrance & Vitrine ---
    const rackPostGeo = new THREE.CylinderGeometry(0.016, 0.016, 1.48, 6, 1, true);
    const dressSlabGeo = new THREE.BoxGeometry(0.12, 1.02, 0.36);

    function buildClothingRack(rx, rz, len, rotY = 0) {
      const rg = new THREE.Group();
      rg.position.set(rx, y1F + 0.048, rz);
      rg.rotation.set(0, rotY, 0);
      root.add(rg);

      // Matte-black steel garment rack frame
      addM(rackPostGeo, matteBlackMat, -len * 0.5, 0.74, 0, 0, 0, 0, rg);
      addM(rackPostGeo, matteBlackMat, len * 0.5, 0.74, 0, 0, 0, 0, rg);
      addM(new THREE.CylinderGeometry(0.016, 0.016, len + 0.04, 6, 1, true), matteBlackMat, 0, 1.48, 0, 0, 0, Math.PI / 2, rg);
      addM(new THREE.BoxGeometry(len, 0.03, 0.42), matteBlackMat, 0, 0.04, 0, 0, 0, 0, rg);

      // Dense hung resort & floral dresses (textured folded drapery slabs hung closely side-by-side)
      const count = Math.max(5, Math.min(9, Math.round(len / 0.18)));
      for (let i = 0; i < count; i++) {
        const dx = -len * 0.44 + (i / (count - 1)) * (len * 0.88);
        addM(dressSlabGeo, floralDressMat, dx, 0.90, (i % 2 === 0 ? 0.015 : -0.015), 0, (i % 3 - 1) * 0.05, 0, rg);
      }
    }

    // Foreground-right racks right in front of bright whitewash brick wall (visible cleanly inside sx = 90..99%!)
    buildClothingRack(-7.48, -10.32, 1.24, Math.PI / 2);
    buildClothingRack(-7.05, -10.08, 1.15, Math.PI / 2);
    // Midground interior racks visible through TANGOO's glass vitrine
    buildClothingRack(-10.10, -11.55, 2.25, 0);
    buildClothingRack(-14.95, -11.20, 2.35, 0);

    // Crisp white boutique portal header beam & warm recessed portal wash light over mannequins & racks
    addM(new THREE.BoxGeometry(3.6, 0.12, 0.24), whiteSoffitMat, -6.15, y1F + eaveH - 0.06, -9.46);
    addM(new THREE.BoxGeometry(3.4, 0.032, 0.08), warmTroughGlowMat, -6.15, y1F + eaveH - 0.13, -9.52);

    // --- 6E. Boutique Floral Arrangement Vase in Lower-Left Glass Window Corner (Photo-matched!) ---
    {
      const fx = -11.65;
      const fz = -9.68;
      addM(new THREE.BoxGeometry(0.42, 0.34, 0.36), boutiqueFloorMat, fx, y1F + 0.22, fz);
      const bloomMats = ['#f472b6', '#fb923c', '#facc15', '#3b7a46'].map(
        (hex) => new THREE.MeshStandardMaterial({ color: hex, roughness: 0.56 })
      );
      const bloomGeo = new THREE.SphereGeometry(0.075, 6, 5);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const r = 0.07 + (i % 2) * 0.055;
        addM(bloomGeo, bloomMats[i % bloomMats.length], fx + Math.cos(a) * r, y1F + 0.45 + (i % 3) * 0.06, fz + Math.sin(a) * r * 0.85);
      }
    }

    // --- 6F. Frameless Tempered Glass Showcase Wall + Slim Silver Aluminum Channels (x = -12.85..-8.10) ---
    {
      const gX0 = -12.85;
      const gX1 = -8.10;
      const gW = gX1 - gX0;
      const gCx = (gX0 + gX1) * 0.5;
      const gZ = -9.42;

      // Slim brushed-silver floor & ceiling glazing track channels
      addM(new THREE.BoxGeometry(gW, 0.055, 0.06), revealSilverMat, gCx, y1F + 0.045, gZ);
      addM(new THREE.BoxGeometry(gW, 0.075, 0.075), revealSilverMat, gCx, y1F + eaveH - 0.04, gZ);
      // Full-height crystal-clear frameless showcase glass
      addM(new THREE.BoxGeometry(gW - 0.04, eaveH - 0.12, 0.022), vitrineGlassMat, gCx, y1F + eaveH * 0.5, gZ, 0, 0, 0, root, 2);
      // Subtle vertical frameless glass panel joint mullions
      for (const jx of [-9.70, -11.30]) {
        addM(new THREE.BoxGeometry(0.014, eaveH - 0.12, 0.028), glassEdgeMat, jx, y1F + eaveH * 0.5, gZ, 0, 0, 0, root, 2);
      }

      // Bright whitewash back wall inside F217B glass vitrine so interior glows cleanly
      addM(new THREE.BoxGeometry(9.0, eaveH, 0.08), whiteBrickMat, -12.95, y1F + eaveH * 0.5, -13.18);

      // Clean warm-ivory architectural recessed dividing pier between TANGOO & adjacent boutique (x = -13.15..-12.85, exact photo detail!)
      addM(new THREE.BoxGeometry(0.36, eaveH, 0.86), whiteSoffitMat, -13.02, y1F + eaveH * 0.5, -9.84);

      // Adjacent receding glass boutique showcase further west (x = -17.45..-13.20)
      addM(new THREE.BoxGeometry(4.22, eaveH - 0.12, 0.022), vitrineGlassMat, -15.32, y1F + eaveH * 0.5, gZ, 0, 0, 0, root, 2);
      addM(new THREE.BoxGeometry(4.25, 0.055, 0.06), revealSilverMat, -15.32, y1F + 0.045, gZ);
      addM(new THREE.BoxGeometry(4.25, 0.075, 0.075), revealSilverMat, -15.32, y1F + eaveH - 0.04, gZ);
      // Subtle glowing cobalt-blue mini projecting boutique sign down the right corridor (matches photo's distant blue sign!)
      const blueMiniMat = new THREE.MeshStandardMaterial({
        color: '#2563eb',
        emissive: '#3b82f6',
        emissiveIntensity: 1.25,
        roughness: 0.24
      });
      addM(new THREE.BoxGeometry(0.10, 0.36, 0.56), blueMiniMat, -15.40, y1F + 3.45, -9.12);
    }
  }

  // ==========================================================================
  // LAYER 7: TRANSVERSE HORIZONTAL DARK-METAL LOUVERED CEILING SOFFIT BOUNDED
  //          BY GLOWING CONTINUOUS LINEAR LED CHANNEL + SMOOTH WHITE WALKWAY
  //          PLASTER SOFFIT + VOID-EDGE LUMINOUS LIGHT TROUGH!
  //          Strictly over z = -9.62..-3.55 -> leaves 2F atrium void 100% OPEN!
  // ==========================================================================
  {
    const xMin = -27.2;
    const xMax = -3.8;
    const spanX = xMax - xMin; // 23.4m
    const midX = (xMin + xMax) * 0.5;
    const soffitY = y1F + 4.24; // 16.24m (cleanly above 15.98m boutique glass, frames column top cleanly!)

    // 7A. Dark Acoustic Plenum Backing Over Shopfront Bay (z = -9.62..-7.68)
    addM(new THREE.BoxGeometry(spanX, 0.10, 1.98), darkPlenumMat, midX, soffitY + 0.02, -8.65);

    // 7B. Crisp Dense TRANSVERSE Horizontal Dark-Metal Louvered Ceiling Fins (running along Z every 0.24m along X!)
    const finGeo = new THREE.BoxGeometry(0.048, 0.11, 1.92);
    for (let fx = xMin + 0.12; fx <= xMax - 0.10; fx += 0.24) {
      addM(finGeo, darkLouverFinMat, fx, soffitY - 0.075, -8.66);
    }

    // 7C. Continuous Glowing Linear Architectural LED Channel Bounding Inner Edge of Dark Louvers (z = -7.65)!
    addM(new THREE.BoxGeometry(spanX, 0.09, 0.13), matteBlackMat, midX, soffitY - 0.06, -7.65);
    addM(new THREE.BoxGeometry(spanX, 0.036, 0.085), linearLedGlowMat, midX, soffitY - 0.112, -7.65);

    // 7D. Smooth Matte Warm-White Plaster Walkway Soffit Band (z = -7.58..-4.32)
    addM(new THREE.BoxGeometry(spanX, 0.12, 3.28), whiteSoffitMat, midX, soffitY, -5.95);
    // Clean vertical plaster fascia drop connecting white walkway soffit up to base 17.34m slab along void rim (z = -3.55)
    addM(new THREE.BoxGeometry(spanX, 1.12, 0.10), whiteSoffitMat, midX, soffitY + 0.58, -3.55);

    // 7E. Wide Recessed Luminous White Linear Ceiling Light Trough Along Left Void Edge (z = -4.32..-3.58)!
    // Matches the iconic bright white light ribbon running past the fluted column top in the real photo!
    addM(new THREE.BoxGeometry(spanX, 0.05, 0.72), warmTroughGlowMat, midX, soffitY - 0.02, -3.95);
  }

  // ==========================================================================
  // LAYER 8: SATIN-REFLECTIVE PALE ELONGATED PORCELAIN FLOOR + NARROW PALE
  //          WASHED-TIMBER SHOPFRONT BORDER + PROMO STANDEE & STAINLESS BIN!
  //          Sits cleanly at y1F + 0.028 / 0.029 (strictly above Reflectors, 0 Z-fighting!)
  // ==========================================================================
  {
    const xMin = -27.4;
    const xMax = -2.4;
    const lenX = xMax - xMin;
    const midX = (xMin + xMax) * 0.5;

    // Satin-reflective pale elongated running-bond porcelain walkway (z = -8.12..-4.06)
    addM(new THREE.PlaneGeometry(lenX, 4.08), satinPorcelainMat, midX, y1F + 0.028, -6.09, -Math.PI / 2, 0, 0);

    // Narrow pale washed-timber shopfront border strip cleanly meeting boutique glass (z = -9.42..-8.12)
    addM(new THREE.PlaneGeometry(lenX, 1.32), paleTimberMat, midX, y1F + 0.029, -8.77, -Math.PI / 2, 0, 0);

    // Subtle brushed-aluminum expansion joint divider between porcelain tiles & pale timber border
    addM(new THREE.BoxGeometry(lenX, 0.008, 0.024), revealSilverMat, midX, y1F + 0.030, -8.12);

    // Illuminated 'Spring Deals' standing lightbox display tucked cleanly along column line (x = -12.8, z = -4.32)
    {
      const stX = -12.8;
      const stZ = -4.32;
      const stAo = addM(new THREE.PlaneGeometry(0.96, 0.54), aoMat, stX, y1F + 0.032, stZ, -Math.PI / 2, 0, 0, root, 4);
      stAo.scale.set(1, 1, 1);
      addM(new THREE.BoxGeometry(0.24, 0.045, 0.78), revealSilverMat, stX, y1F + 0.052, stZ);
      const stBoard = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, 1.48, 0.72),
        [standeeMat, standeeMat, revealSilverMat, revealSilverMat, revealSilverMat, revealSilverMat]
      );
      stBoard.position.set(stX, y1F + 0.82, stZ);
      stBoard.castShadow = false;
      stBoard.receiveShadow = false;
      root.add(stBoard);
    }

    // Brushed-stainless cylindrical mall waste bin tucked neatly beside midground column (x = -19.8, z = -4.32)
    {
      const bx = -19.8;
      const bz = -4.32;
      addM(new THREE.PlaneGeometry(0.68, 0.68), aoMat, bx, y1F + 0.032, bz, -Math.PI / 2, 0, 0, root, 4);
      addM(new THREE.CylinderGeometry(0.21, 0.19, 0.78, 14), chromeHandrailMat, bx, y1F + 0.42, bz);
      addM(new THREE.TorusGeometry(0.20, 0.024, 8, 14), matteBlackMat, bx, y1F + 0.81, bz, Math.PI / 2, 0, 0);
    }
  }

  return { group };
}
