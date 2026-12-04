// ============================================================================
// POV-21 AAA HERO MODULE — 1F PROMENADE ESCALATOR ATRIUM VOID & SLATE-BLUE COLUMNS
// Round-29 Phase 4 Final Convergence Polish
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

  // 1. Fine 36-Flute Column White Shaft Texture
  const fluteWhiteTex = makeTexture(THREE, 512, 128, (c, w, h) => {
    const flutes = 36;
    const fw = w / flutes;
    for (let i = 0; i < flutes; i++) {
      const x0 = i * fw;
      const g = c.createLinearGradient(x0, 0, x0 + fw, 0);
      g.addColorStop(0.0, '#c0c8d2');
      g.addColorStop(0.15, '#e8edf2');
      g.addColorStop(0.38, '#ffffff');
      g.addColorStop(0.68, '#eef2f6');
      g.addColorStop(0.88, '#b8c1cc');
      g.addColorStop(1.0, '#cfd6df');
      c.fillStyle = g;
      c.fillRect(x0, 0, fw + 0.6, h);
    }
    const vg = c.createLinearGradient(0, 0, 0, h);
    vg.addColorStop(0.0, 'rgba(20, 28, 38, 0.08)');
    vg.addColorStop(0.14, 'rgba(255, 255, 255, 0.0)');
    vg.addColorStop(0.90, 'rgba(255, 255, 255, 0.0)');
    vg.addColorStop(1.0, 'rgba(15, 25, 38, 0.14)');
    c.fillStyle = vg;
    c.fillRect(0, 0, w, h);
  });

  // 2. 3-Tier Gloss Slate-Blue Ombre Fluted Collar Textures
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
      c.fillStyle = 'rgba(255,255,255,0.20)';
      c.fillRect(0, 0, w, 4);
      c.fillStyle = 'rgba(0,12,24,0.24)';
      c.fillRect(0, h - 5, w, 5);
    });
  }
  const blueTierTopTex = makeBlueFluteTex('#c0deeb', '#95bed2', '#6e98af', '#557d94');
  const blueTierMidTex = makeBlueFluteTex('#69a2be', '#3e7696', '#285874', '#1b4158');
  const blueTierBotTex = makeBlueFluteTex('#2a688c', '#154666', '#0b2e47', '#061e30');

  // 3. Reflective Brushed Stainless-Steel Escalator Truss Cladding Texture
  const brushedSteelTex = makeTexture(THREE, 512, 512, (c, w, h) => {
    const baseG = c.createLinearGradient(0, 0, w, h * 0.85);
    baseG.addColorStop(0.0, '#747d88');
    baseG.addColorStop(0.20, '#b8c0ca');
    baseG.addColorStop(0.38, '#f0f4f8');
    baseG.addColorStop(0.47, '#d4dce4');
    baseG.addColorStop(0.62, '#646c76');
    baseG.addColorStop(0.80, '#aeb6c0');
    baseG.addColorStop(1.0, '#7d8690');
    c.fillStyle = baseG;
    c.fillRect(0, 0, w, h);

    for (let y = 0; y < h; y += 2) {
      const a = 0.03 + ((y * 17) % 9) * 0.008;
      c.fillStyle = (y % 4 === 0) ? `rgba(255,255,255,${a})` : `rgba(20,28,36,${a})`;
      c.fillRect(0, y, w, 1);
    }

    c.strokeStyle = 'rgba(28, 34, 42, 0.48)';
    c.lineWidth = 3;
    for (let x = 128; x < w; x += 128) {
      c.beginPath();
      c.moveTo(x, 0);
      c.lineTo(x, h);
      c.stroke();
      c.strokeStyle = 'rgba(255, 255, 255, 0.36)';
      c.lineWidth = 1.5;
      c.beginPath();
      c.moveTo(x + 2.5, 0);
      c.lineTo(x + 2.5, h);
      c.stroke();
      c.strokeStyle = 'rgba(28, 34, 42, 0.48)';
      c.lineWidth = 3;
    }

    c.fillStyle = 'rgba(22, 26, 32, 0.56)';
    c.fillRect(0, 0, w, 12);
    c.fillRect(0, h - 14, w, 14);
    c.fillStyle = 'rgba(255, 255, 255, 0.44)';
    c.fillRect(0, 12, w, 4);
  });

  // 4. Center Overhead Backlit Slate-Blue Hanging '1F' Promenade Wayfinding Sign (1024x256)
  const prom1FSignTex = makeTexture(THREE, 1024, 256, (c, w, h) => {
    const bgG = c.createLinearGradient(0, 0, w, h);
    bgG.addColorStop(0, '#5a768d');
    bgG.addColorStop(0.28, '#4c6b84');
    bgG.addColorStop(1, '#3f5f78');
    c.fillStyle = bgG;
    c.fillRect(0, 0, w, h);

    c.strokeStyle = '#c5e2f5';
    c.lineWidth = 6;
    c.strokeRect(5, 5, w - 10, h - 10);

    // Deeper slate-blue left zone block so crisp white '1F' pops with high legibility
    c.fillStyle = 'rgba(20, 42, 62, 0.28)';
    c.fillRect(10, 10, 212, h - 20);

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
    c.font = '800 96px "Montserrat", "Inter", Arial, sans-serif';
    c.fillText('1F', 116, 174);

    const pills = [
      { x: 242, w: 374, top: '←  Toilet  •  Lift', bot: '←  1 Utama E  •  Centre Court' },
      { x: 632, w: 374, top: '↑  Rainforest  •  Oval', bot: '→  One World  •  MRT' }
    ];
    for (const pl of pills) {
      const pG = c.createLinearGradient(pl.x, 22, pl.x, h - 22);
      pG.addColorStop(0, '#224661');
      pG.addColorStop(1, '#19354c');
      c.fillStyle = pG;
      roundRectPath(c, pl.x, 24, pl.w, h - 48, 18);
      c.fill();
      c.strokeStyle = 'rgba(186, 224, 248, 0.45)';
      c.lineWidth = 3;
      c.stroke();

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

  // 5. Sleek Frameless Glossy Matte-Black Backlit 'TANGOO' Boutique Lightbox (512x256)
  const tangooSignTex = makeTexture(THREE, 512, 256, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#181a1f');
    g.addColorStop(0.5, '#0d0f13');
    g.addColorStop(1, '#07080a');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);

    // Crisp subtle glass sheen across upper left
    const sheen = c.createLinearGradient(0, 0, w * 0.7, h * 0.42);
    sheen.addColorStop(0, 'rgba(255,255,255,0.11)');
    sheen.addColorStop(1, 'rgba(255,255,255,0.0)');
    c.fillStyle = sheen;
    c.fillRect(0, 0, w, h * 0.48);

    c.strokeStyle = '#404650';
    c.lineWidth = 4;
    c.strokeRect(6, 6, w - 12, h - 12);

    c.save();
    c.translate(w * 0.5, h * 0.49);
    c.scale(0.84, 1.24);
    c.shadowColor = 'rgba(255, 252, 242, 0.90)';
    c.shadowBlur = 18;
    c.fillStyle = '#ffffff';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '900 112px "Montserrat", "Impact", "Arial Narrow", sans-serif';
    c.fillText('TANGOO', 0, 0);
    c.restore();
  });

  // 6. Bright Off-White Painted Boutique Brick Wall with Warm Track-Spotlight Scallops (512x512)
  const whiteBrickTex = makeTexture(THREE, 512, 512, (c, w, h) => {
    c.fillStyle = '#f2ede4';
    c.fillRect(0, 0, w, h);

    const rows = 20;
    const cols = 6;
    const rH = h / rows;
    const cW = w / cols;
    for (let r = 0; r < rows; r++) {
      const xOff = (r % 2) * (cW * 0.5);
      for (let col = -1; col <= cols; col++) {
        const tone = 241 + ((r * 11 + col * 7) % 7) - 3;
        c.fillStyle = `rgb(${tone}, ${tone - 3}, ${tone - 9})`;
        c.fillRect(col * cW + xOff + 2, r * rH + 2, cW - 4, rH - 4);
      }
    }

    // Warm golden-ivory boutique track-spotlight scallops cascading down upper brick wall!
    for (const sx of [w * 0.18, w * 0.48, w * 0.78]) {
      const sg = c.createRadialGradient(sx, h * 0.16, 10, sx, h * 0.34, 170);
      sg.addColorStop(0.0, 'rgba(255, 250, 232, 0.85)');
      sg.addColorStop(0.45, 'rgba(255, 240, 208, 0.42)');
      sg.addColorStop(1.0, 'rgba(255, 238, 202, 0.0)');
      c.fillStyle = sg;
      c.fillRect(0, 0, w, h);
    }

    const topG = c.createLinearGradient(0, 0, 0, h * 0.14);
    topG.addColorStop(0, 'rgba(130, 118, 102, 0.22)');
    topG.addColorStop(1, 'rgba(130, 118, 102, 0.0)');
    c.fillStyle = topG;
    c.fillRect(0, 0, w, h * 0.14);
  });

  // 7. Bright Illuminated TANGOO Boutique Interior Depth Backdrop for Glass Vitrine (1024x512)
  // Cleanly masks all legacy mustard-gold mullions behind the glass while rendering authentic boutique depth!
  const vitrineBackdropTex = makeTexture(THREE, 1024, 512, (c, w, h) => {
    // Warm cream-white plaster interior walls & bright sunlit ambient falloff
    const wallG = c.createLinearGradient(0, 0, 0, h);
    wallG.addColorStop(0.0, '#ede7dc');
    wallG.addColorStop(0.18, '#faf6ee');
    wallG.addColorStop(0.78, '#f1ebe0');
    wallG.addColorStop(1.0, '#e3dbd0');
    c.fillStyle = wallG;
    c.fillRect(0, 0, w, h);

    // Subtle painted white brick texture across rear boutique wall
    c.fillStyle = 'rgba(195, 185, 170, 0.18)';
    for (let y = 24; y < h * 0.82; y += 22) {
      c.fillRect(0, y, w, 1.5);
    }

    // 3 warm sunlit recessed boutique wardrobe bays with oak shelving & softly lit draped apparel silhouettes
    const bays = [
      { x: 48, bw: 280, pal: ['#1e222a', '#d8c9b8', '#9a2835', '#f5efe6', '#334e5e'] },
      { x: 372, bw: 280, pal: ['#f4ede2', '#262b33', '#c87058', '#e8dcc8', '#23423a'] },
      { x: 696, bw: 280, pal: ['#222730', '#d4a68e', '#f2eae0', '#8f2532', '#3c5a70'] }
    ];
    for (const bay of bays) {
      // Recessed warm-lit niche background
      const ng = c.createLinearGradient(bay.x, 48, bay.x, 420);
      ng.addColorStop(0.0, '#fff9eb');
      ng.addColorStop(0.22, '#faf3e6');
      ng.addColorStop(1.0, '#e6ded2');
      c.fillStyle = ng;
      c.fillRect(bay.x, 54, bay.bw, 376);

      // Warm cove top highlight inside niche
      const glow = c.createRadialGradient(bay.x + bay.bw * 0.5, 68, 12, bay.x + bay.bw * 0.5, 130, 160);
      glow.addColorStop(0.0, 'rgba(255, 248, 224, 0.90)');
      glow.addColorStop(1.0, 'rgba(255, 245, 215, 0.0)');
      c.fillStyle = glow;
      c.fillRect(bay.x, 54, bay.bw, 220);

      // Sleek matte-black steel hanging rail & folded shelf above
      c.fillStyle = '#c9b496';
      c.fillRect(bay.x + 12, 118, bay.bw - 24, 10);
      // Neatly folded luxury knitwear stacks on top oak shelf
      for (let s = 0; s < 3; s++) {
        c.fillStyle = bay.pal[s % bay.pal.length];
        roundRectPath(c, bay.x + 28 + s * 82, 86, 56, 30, 4);
        c.fill();
      }
      c.fillStyle = '#24272e';
      c.fillRect(bay.x + 16, 172, bay.bw - 32, 6);

      // Softly shaded draped dresses hanging on rail
      const gW = (bay.bw - 52) / bay.pal.length;
      bay.pal.forEach((col, gi) => {
        const gx = bay.x + 26 + gi * gW;
        const gH = 165 + (gi % 3) * 18;
        c.fillStyle = col;
        c.beginPath();
        c.moveTo(gx + 6, 180);
        c.lineTo(gx + gW - 8, 180);
        c.lineTo(gx + gW - 2, 180 + gH);
        c.lineTo(gx, 180 + gH);
        c.closePath();
        c.fill();
        // Soft drapery vertical fold shadow
        c.fillStyle = 'rgba(0,0,0,0.14)';
        c.fillRect(gx + gW * 0.45, 182, 4, gH - 4);
      });

      // Clean warm cream pedestal shelf below
      c.fillStyle = '#d8cec0';
      c.fillRect(bay.x, 422, bay.bw, 20);
      // Slim matte-silver architectural niche border
      c.strokeStyle = '#cbc3b6';
      c.lineWidth = 3;
      c.strokeRect(bay.x, 54, bay.bw, 388);
    }

    // Subtle interior cream floor reflection strip along bottom
    c.fillStyle = '#ede6da';
    c.fillRect(0, 444, w, h - 444);
  });

  // 8. Individual Painterly Resort Floral Fabric Texture (for sculpted 3D draped dresses — zero barcode stripes!)
  function makeDressFabricTex(baseHex, bloom1, bloom2, leafHex) {
    return makeTexture(THREE, 256, 256, (c, w, h) => {
      c.fillStyle = baseHex;
      c.fillRect(0, 0, w, h);

      // Gentle vertical fabric pleat shadows
      for (let x = 0; x < w; x += 28) {
        const pg = c.createLinearGradient(x, 0, x + 28, 0);
        pg.addColorStop(0.0, 'rgba(0,0,0,0.22)');
        pg.addColorStop(0.35, 'rgba(255,255,255,0.08)');
        pg.addColorStop(0.75, 'rgba(0,0,0,0.04)');
        pg.addColorStop(1.0, 'rgba(0,0,0,0.20)');
        c.fillStyle = pg;
        c.fillRect(x, 0, 28, h);
      }

      // Painterly scattered tropical resort floral motifs
      for (let i = 0; i < 24; i++) {
        const px = ((i * 53 + 19) % (w - 28)) + 14;
        const py = ((i * 71 + 23) % (h - 28)) + 14;
        // Leaves
        c.fillStyle = leafHex;
        c.beginPath();
        c.ellipse(px - 8, py + 6, 9, 4, -0.5, 0, Math.PI * 2);
        c.ellipse(px + 9, py - 5, 8, 3.5, 0.6, 0, Math.PI * 2);
        c.fill();
        // Petals
        c.fillStyle = i % 2 === 0 ? bloom1 : bloom2;
        for (let p = 0; p < 5; p++) {
          const a = (p / 5) * Math.PI * 2 + i * 0.3;
          c.beginPath();
          c.ellipse(px + Math.cos(a) * 6, py + Math.sin(a) * 6, 5.5, 3.5, a, 0, Math.PI * 2);
          c.fill();
        }
        c.fillStyle = '#fde68a';
        c.beginPath();
        c.arc(px, py, 2.5, 0, Math.PI * 2);
        c.fill();
      }
    });
  }
  const dressFabricMats = [
    new THREE.MeshStandardMaterial({ map: makeDressFabricTex('#9f1d28', '#fbd6a8', '#f472b6', '#23533a'), roughness: 0.56, metalness: 0.04, side: THREE.DoubleSide }),
    new THREE.MeshStandardMaterial({ map: makeDressFabricTex('#f2eae0', '#d94848', '#2c5b78', '#3c7a57'), roughness: 0.54, metalness: 0.04, side: THREE.DoubleSide }),
    new THREE.MeshStandardMaterial({ map: makeDressFabricTex('#1d324a', '#f2b866', '#ec6255', '#2c6853'), roughness: 0.52, metalness: 0.06, side: THREE.DoubleSide }),
    new THREE.MeshStandardMaterial({ map: makeDressFabricTex('#cf5f3c', '#fff3dc', '#f6c453', '#1f523e'), roughness: 0.56, metalness: 0.04, side: THREE.DoubleSide }),
    new THREE.MeshStandardMaterial({ map: makeDressFabricTex('#214d40', '#f6d27a', '#f27c62', '#84cc16'), roughness: 0.54, metalness: 0.05, side: THREE.DoubleSide }),
    new THREE.MeshStandardMaterial({ map: makeDressFabricTex('#1b1d24', '#e5c17d', '#e05757', '#35664c'), roughness: 0.48, metalness: 0.08, side: THREE.DoubleSide })
  ];

  // 9. Satin-Reflective Warm Elongated Running-Bond Porcelain Floor Texture (1024x1024)
  // Photo-matched warm cream-greige tiles (#dfd8cb) w/ baked realistic LED channel streak + blue column reflection + boutique spill!
  const satinPorcelainTex = makeTexture(THREE, 1024, 1024, (c, w, h) => {
    c.fillStyle = '#ddd6c9';
    c.fillRect(0, 0, w, h);

    // Elongated 3:1 rectangular porcelain tiles running lengthwise along corridor X
    // PlaneGeometry(lenX=25, widthZ=4.06) -> U runs along X, V runs along Z (v=0 is z=-8.12 shopfront side, v=1 is z=-4.06 void side!)
    const rows = 14;
    const cols = 4;
    const rH = h / rows;
    const cW = w / cols;
    for (let r = 0; r < rows; r++) {
      const xOff = (r % 2) * (cW * 0.5);
      for (let col = -1; col <= cols; col++) {
        const delta = ((r * 13 + col * 19 + 41) % 9) - 4;
        const rr = 222 + delta;
        const gg = 216 + delta;
        const bb = 204 + delta;
        c.fillStyle = `rgb(${rr}, ${gg}, ${bb})`;
        c.fillRect(col * cW + xOff + 2, r * rH + 2, cW - 4, rH - 4);
      }
      // Distinct warm stone grout lines (eliminates flat white blowout!)
      c.fillStyle = 'rgba(154, 145, 130, 0.62)';
      c.fillRect(0, r * rH, w, 2.2);
    }
    // Cross-joints on every tile row
    c.fillStyle = 'rgba(158, 149, 134, 0.50)';
    for (let r = 0; r < rows; r++) {
      const xOff = (r % 2) * (cW * 0.5);
      for (let col = 0; col <= cols; col++) {
        c.fillRect(col * cW + xOff, r * rH, 2, rH);
      }
    }

    // Realistic satin specular reflection of continuous linear overhead LED channel (z ≈ -7.65 -> near v = 0.14..0.34)
    const ledRefl = c.createLinearGradient(0, h * 0.02, 0, h * 0.42);
    ledRefl.addColorStop(0.0, 'rgba(255, 250, 236, 0.28)');
    ledRefl.addColorStop(0.32, 'rgba(255, 254, 248, 0.52)');
    ledRefl.addColorStop(0.55, 'rgba(255, 253, 246, 0.34)');
    ledRefl.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
    c.fillStyle = ledRefl;
    c.fillRect(0, 0, w, h * 0.44);

    // Subtle central corridor sky/soffit ambient gloss gradient + dark ceiling louver reflection contrast
    const midRefl = c.createLinearGradient(0, h * 0.40, 0, h * 0.96);
    midRefl.addColorStop(0.0, 'rgba(110, 114, 122, 0.08)');
    midRefl.addColorStop(0.45, 'rgba(255, 254, 250, 0.24)');
    midRefl.addColorStop(0.82, 'rgba(78, 118, 146, 0.14)'); // soft cool slate-blue reflection smear along column/void edge!
    midRefl.addColorStop(1.0, 'rgba(42, 68, 92, 0.18)');
    c.fillStyle = midRefl;
    c.fillRect(0, h * 0.40, w, h * 0.58);
  }, 5.5, 1.0);

  // 10. Narrow Pale Washed-Ash Timber Shopfront Border Texture (512x512)
  const paleTimberTex = makeTexture(THREE, 512, 512, (c, w, h) => {
    c.fillStyle = '#d3cbbd';
    c.fillRect(0, 0, w, h);
    const strips = 10;
    const sH = h / strips;
    for (let i = 0; i < strips; i++) {
      const y0 = i * sH;
      const sh = ((i * 7 + 3) % 5) * 3 - 6;
      c.fillStyle = `rgb(${208 + sh}, ${199 + sh}, ${184 + sh})`;
      c.fillRect(0, y0 + 1.2, w, sH - 2.4);

      c.strokeStyle = 'rgba(142, 130, 114, 0.28)';
      c.lineWidth = 1.2;
      for (let g = 0; g < 4; g++) {
        const gy = y0 + 8 + g * (sH * 0.22);
        c.beginPath();
        c.moveTo(0, gy);
        c.bezierCurveTo(w * 0.35, gy + 2.5, w * 0.7, gy - 2.5, w, gy);
        c.stroke();
      }
      const jx = ((i * 173 + 90) % (w - 60)) + 30;
      c.fillStyle = 'rgba(138, 126, 110, 0.48)';
      c.fillRect(jx, y0, 2, sH);
      c.fillRect(0, y0, w, 1.6);
    }
    // Warm sunlit boutique glow wash near shopfront edge (v=0..0.45)
    const spill = c.createLinearGradient(0, 0, 0, h * 0.55);
    spill.addColorStop(0.0, 'rgba(255, 248, 232, 0.34)');
    spill.addColorStop(1.0, 'rgba(255, 248, 232, 0.0)');
    c.fillStyle = spill;
    c.fillRect(0, 0, w, h * 0.55);
  }, 7.0, 1.0);

  // 11. Across-the-Void Illuminated 'DRUM' + Cobalt-Blue 'E&F' Boutique Alcove Texture (1024x512)
  const acrossVoidHeaderTex = makeTexture(THREE, 1024, 256, (c, w, h) => {
    // Sleek dark obsidian fascia header band with crisp glowing 'DRUM' left + gold 'E&F' right
    c.fillStyle = '#0e1117';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#144c94';
    c.fillRect(w * 0.52, 0, w * 0.48, h);

    // Crisp recessed silver divider line
    c.fillStyle = '#334155';
    c.fillRect(0, h - 10, w, 10);

    // Bold backlit white 'DRUM' streetwear sign (left-center across void, visible above handrails!)
    c.save();
    c.shadowColor = 'rgba(255, 255, 255, 0.88)';
    c.shadowBlur = 18;
    c.fillStyle = '#ffffff';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '900 104px "Montserrat", "Inter", Arial, sans-serif';
    c.fillText('DRUM', w * 0.26, h * 0.48);
    c.restore();

    c.fillStyle = '#cbd5e1';
    c.textAlign = 'center';
    c.font = '600 20px "Inter", Arial, sans-serif';
    c.fillText('URBAN  STREETWEAR', w * 0.26, h * 0.82);

    // Right cobalt-blue 'E & F' crest header
    c.fillStyle = '#f2d68d';
    c.font = '700 58px Georgia, serif';
    c.fillText('E & F', w * 0.76, h * 0.44);
    c.fillStyle = '#dbeafe';
    c.font = '600 22px "Montserrat", Arial, sans-serif';
    c.fillText('ATRIUM  GALLERY', w * 0.76, h * 0.76);
  });

  const acrossVoidScreenTex = makeTexture(THREE, 512, 256, (c, w, h) => {
    const sg = c.createLinearGradient(0, 0, w, h);
    sg.addColorStop(0.0, '#38bdf8');
    sg.addColorStop(0.5, '#0284c7');
    sg.addColorStop(1.0, '#1e3a8a');
    c.fillStyle = sg;
    c.fillRect(0, 0, w, h);
    // Soft glowing editorial circles
    c.fillStyle = 'rgba(255,255,255,0.16)';
    c.beginPath();
    c.arc(w * 0.22, h * 0.45, 86, 0, Math.PI * 2);
    c.arc(w * 0.78, h * 0.65, 68, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#ffffff';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '800 42px "Montserrat", Arial, sans-serif';
    c.fillText('SPRING EDITION', w * 0.5, h * 0.42);
    c.fillStyle = '#e0f2fe';
    c.font = '600 22px "Inter", Arial, sans-serif';
    c.fillText('1 UTAMA PROMENADE • 1F', w * 0.5, h * 0.68);
  });

  // 12. Editorial-Grade 'Spring Deals' Illuminated Mall Standee Poster (256x512)
  const standeeTex = makeTexture(THREE, 256, 512, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.0, '#fff5f7');
    bg.addColorStop(0.28, '#ffffff');
    bg.addColorStop(0.76, '#fbf8f4');
    bg.addColorStop(1.0, '#f1ebe2');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    // Delicate pastel sakura petal cluster header
    const petals = [
      [26, 32, 16, '#fbcfe8'], [48, 22, 12, '#f9a8d4'], [68, 34, 9, '#fce7f3'],
      [226, 36, 15, '#fbcfe8'], [204, 24, 11, '#f9a8d4'], [184, 38, 8, '#fce7f3']
    ];
    for (const [px, py, pr, col] of petals) {
      c.fillStyle = col;
      c.beginPath();
      c.arc(px, py, pr, 0, Math.PI * 2);
      c.fill();
    }

    c.fillStyle = '#9d174d';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = 'italic 700 46px Georgia, serif';
    c.fillText('Spring', w * 0.5, 84);
    c.fillStyle = '#be185d';
    c.font = '700 18px "Montserrat", Arial, sans-serif';
    c.fillText('BEAUTY & STYLE', w * 0.5, 122);

    // 4 editorial shaded luxury bottle / gift showcase cards (replaces flat color blocks!)
    const cards = [
      { x: 20, y: 150, cw: 102, ch: 122, tint: '#fdf2f8', bottle: '#d97706', cap: '#92400e', lbl: 'ELIXIR' },
      { x: 134, y: 150, cw: 102, ch: 122, tint: '#f0f9ff', bottle: '#be123c', cap: '#18181b', lbl: 'ROSE' },
      { x: 20, y: 286, cw: 102, ch: 122, tint: '#fefce8', bottle: '#0f766e', cap: '#d4af37', lbl: 'SERUM' },
      { x: 134, y: 286, cw: 102, ch: 122, tint: '#f5f3ff', bottle: '#1e3a5f', cap: '#cbd5e1', lbl: 'BLOOM' }
    ];
    for (const cd of cards) {
      c.fillStyle = cd.tint;
      roundRectPath(c, cd.x, cd.y, cd.cw, cd.ch, 10);
      c.fill();
      c.strokeStyle = 'rgba(180, 165, 150, 0.35)';
      c.lineWidth = 1.5;
      c.stroke();
      // Shaded glass flacon silhouette
      const bx = cd.x + cd.cw * 0.5;
      const by = cd.y + 62;
      const bg2 = c.createLinearGradient(bx - 18, by - 26, bx + 18, by + 26);
      bg2.addColorStop(0, '#ffffff');
      bg2.addColorStop(0.28, cd.bottle);
      bg2.addColorStop(1, '#111827');
      c.fillStyle = bg2;
      roundRectPath(c, bx - 18, by - 24, 36, 52, 6);
      c.fill();
      // Cap & gold collar
      c.fillStyle = cd.cap;
      roundRectPath(c, bx - 9, by - 40, 18, 16, 3);
      c.fill();
      // Crisp white bottle label
      c.fillStyle = 'rgba(255,255,255,0.88)';
      c.fillRect(bx - 12, by - 8, 24, 18);
      c.fillStyle = '#334155';
      c.font = '700 11px "Inter", Arial, sans-serif';
      c.fillText(cd.lbl, bx, cd.y + 106);
    }

    // Bottom warm gold-amber promo banner
    const banG = c.createLinearGradient(20, 428, 236, 480);
    banG.addColorStop(0, '#f59e0b');
    banG.addColorStop(1, '#d97706');
    c.fillStyle = banG;
    roundRectPath(c, 20, 428, w - 40, 52, 12);
    c.fill();
    c.fillStyle = '#ffffff';
    c.font = '800 19px "Montserrat", Arial, sans-serif';
    c.fillText('BUY 2 SAVE 20%', w * 0.5, 455);
  });

  // 13. Crisp Two-Layer Grounded Contact AO Shadow Texture (tight dark umbra core + soft penumbra)
  const aoTex = makeTexture(THREE, 256, 256, (c, w, h) => {
    const g = c.createRadialGradient(w * 0.5, h * 0.5, w * 0.06, w * 0.5, h * 0.5, w * 0.5);
    g.addColorStop(0.0, 'rgba(8, 12, 20, 0.72)');
    g.addColorStop(0.32, 'rgba(8, 12, 20, 0.48)');
    g.addColorStop(0.62, 'rgba(10, 14, 22, 0.18)');
    g.addColorStop(1.0, 'rgba(10, 14, 22, 0.0)');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
  });

  // 14. Metallic Grooved Escalator Step Tread Texture (for 3D descending escalator steps)
  const stepTreadTex = makeTexture(THREE, 256, 128, (c, w, h) => {
    c.fillStyle = '#4c5460';
    c.fillRect(0, 0, w, h);
    // Crisp brushed metallic tread ribs running front-to-back
    for (let x = 14; x < w - 14; x += 8) {
      c.fillStyle = '#737d8a';
      c.fillRect(x, 6, 3, h - 12);
      c.fillStyle = '#252a32';
      c.fillRect(x + 3, 6, 3, h - 12);
    }
    // Safety yellow demarcation lines along left, right & leading nose edge
    c.fillStyle = '#eab308';
    c.fillRect(0, 0, 11, h);
    c.fillRect(w - 11, 0, 11, h);
    c.fillRect(0, 0, w, 9);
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
    roughness: 0.22,
    metalness: 0.14
  });
  const colBlueMidMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    map: blueTierMidTex,
    roughness: 0.20,
    metalness: 0.16
  });
  const colBlueBotMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    map: blueTierBotTex,
    roughness: 0.18,
    metalness: 0.18
  });
  const plinthDarkMat = new THREE.MeshStandardMaterial({
    color: '#171d24',
    roughness: 0.28,
    metalness: 0.58
  });
  const revealSilverMat = new THREE.MeshStandardMaterial({
    color: '#cfd7e0',
    roughness: 0.20,
    metalness: 0.86
  });
  const brushedSteelMat = new THREE.MeshStandardMaterial({
    color: '#e2e8ef',
    map: brushedSteelTex,
    roughness: 0.20,
    metalness: 0.86
  });
  const chromeHandrailMat = new THREE.MeshStandardMaterial({
    color: '#e8eef5',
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
    opacity: 0.13,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const glassEdgeMat = new THREE.MeshStandardMaterial({
    color: '#6e969c',
    roughness: 0.16,
    metalness: 0.45,
    transparent: true,
    opacity: 0.62,
    depthWrite: false
  });
  const matteBlackMat = new THREE.MeshStandardMaterial({
    color: '#14161b',
    roughness: 0.40,
    metalness: 0.36
  });
  const darkLouverFinMat = new THREE.MeshStandardMaterial({
    color: '#2b3038',
    roughness: 0.36,
    metalness: 0.52
  });
  const darkPlenumMat = new THREE.MeshStandardMaterial({
    color: '#13161b',
    roughness: 0.66,
    metalness: 0.18
  });
  // Bright clean architectural white plaster soffit w/ soft bounce fill
  const whiteSoffitMat = new THREE.MeshStandardMaterial({
    color: '#f5f4f0',
    emissive: '#f5f2ea',
    emissiveIntensity: 0.26,
    roughness: 0.46,
    metalness: 0.03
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
    emissiveIntensity: 0.52,
    roughness: 0.24,
    metalness: 0.08
  });
  const tangooSignMat = new THREE.MeshStandardMaterial({
    map: tangooSignTex,
    emissive: '#fffef8',
    emissiveMap: tangooSignTex,
    emissiveIntensity: 0.94,
    roughness: 0.18,
    metalness: 0.12
  });
  const whiteBrickMat = new THREE.MeshStandardMaterial({
    color: '#faf6ef',
    map: whiteBrickTex,
    emissive: '#fff6e4',
    emissiveMap: whiteBrickTex,
    emissiveIntensity: 0.34,
    roughness: 0.54,
    metalness: 0.02
  });
  const vitrineBackdropMat = new THREE.MeshStandardMaterial({
    color: '#fcfaf5',
    map: vitrineBackdropTex,
    emissive: '#fff8ea',
    emissiveMap: vitrineBackdropTex,
    emissiveIntensity: 0.36,
    roughness: 0.46,
    metalness: 0.02
  });
  const boutiqueFloorMat = new THREE.MeshStandardMaterial({
    color: '#f2ece1',
    emissive: '#fff6e5',
    emissiveIntensity: 0.14,
    roughness: 0.22,
    metalness: 0.04
  });
  const mannequinGlossMat = new THREE.MeshStandardMaterial({
    color: '#f7f5f2',
    roughness: 0.20,
    metalness: 0.06
  });
  const mannequinIvoryMat = new THREE.MeshStandardMaterial({
    color: '#ece2d5',
    roughness: 0.32,
    metalness: 0.04
  });
  const gownBlackMat = new THREE.MeshStandardMaterial({
    color: '#14151a',
    roughness: 0.42,
    metalness: 0.08,
    side: THREE.DoubleSide
  });
  const sequinGreyMat = new THREE.MeshStandardMaterial({
    color: '#7c8796',
    roughness: 0.24,
    metalness: 0.52
  });
  const ivoryDressMat = new THREE.MeshStandardMaterial({
    color: '#ece4d7',
    roughness: 0.46,
    metalness: 0.04,
    side: THREE.DoubleSide
  });
  const walnutWoodMat = new THREE.MeshStandardMaterial({
    color: '#5a3a22',
    roughness: 0.38,
    metalness: 0.08
  });
  const goldNecklaceMat = new THREE.MeshStandardMaterial({
    color: '#dcb75e',
    roughness: 0.22,
    metalness: 0.84
  });
  const taupeBagMat = new THREE.MeshStandardMaterial({
    color: '#bfb4a6',
    roughness: 0.36,
    metalness: 0.08
  });
  const satinPorcelainMat = new THREE.MeshStandardMaterial({
    color: '#ebe6dc',
    map: satinPorcelainTex,
    roughness: 0.22,
    metalness: 0.08
  });
  const paleTimberMat = new THREE.MeshStandardMaterial({
    color: '#e6dfd2',
    map: paleTimberTex,
    roughness: 0.26,
    metalness: 0.04
  });
  const aoMat = new THREE.MeshStandardMaterial({
    map: aoTex,
    transparent: true,
    opacity: 0.96,
    depthWrite: false,
    roughness: 1.0,
    metalness: 0.0
  });
  const acrossVoidHeaderMat = new THREE.MeshStandardMaterial({
    map: acrossVoidHeaderTex,
    emissive: '#ffffff',
    emissiveMap: acrossVoidHeaderTex,
    emissiveIntensity: 0.72,
    roughness: 0.24,
    metalness: 0.08
  });
  const acrossVoidScreenMat = new THREE.MeshStandardMaterial({
    map: acrossVoidScreenTex,
    emissive: '#e0f2fe',
    emissiveMap: acrossVoidScreenTex,
    emissiveIntensity: 0.95,
    roughness: 0.18
  });
  const cobaltWallMat = new THREE.MeshStandardMaterial({
    color: '#12468a',
    emissive: '#0c2f5e',
    emissiveIntensity: 0.24,
    roughness: 0.34,
    metalness: 0.08
  });
  const standeeMat = new THREE.MeshStandardMaterial({
    map: standeeTex,
    emissive: '#fff8f8',
    emissiveMap: standeeTex,
    emissiveIntensity: 0.44,
    roughness: 0.24
  });
  const stepTreadMat = new THREE.MeshStandardMaterial({
    color: '#d4dce4',
    map: stepTreadTex,
    roughness: 0.36,
    metalness: 0.62
  });
  const stepRiserMat = new THREE.MeshStandardMaterial({
    color: '#22272f',
    roughness: 0.48,
    metalness: 0.45
  });

  // ==========================================================================
  // LAYER 1: HERO 3D FLUTED WHITE COLUMNS WITH GLOSS 3-TIER SLATE-BLUE OMBRE
  //          COLLAR, DARK RECESSED PLINTH RING & TWO-LAYER GROUNDED AO!
  // ==========================================================================
  {
    const colSpecs = [
      { x: -7.5, z: -4.1, ribs: 24, aoR: 1.12 },
      { x: -21.2, z: -4.1, ribs: 16, aoR: 1.00 },
      { x: -21.2, z: 4.1, ribs: 0, aoR: 0.92 }
    ];

    const colTopY = y1F + 4.28;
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
      // Crisp grounded two-layer contact AO shadow over satin porcelain floor (y1F + 0.033)
      const ao = addM(aoDiscGeo, aoMat, cs.x, y1F + 0.033, cs.z, -Math.PI / 2, 0, 0, root, 4);
      ao.scale.set(cs.aoR, cs.aoR, 1);

      addM(plinthRingGeo, plinthDarkMat, cs.x, y1F + 0.042, cs.z);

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

      for (const ry of [y1F + 0.556, y1F + 1.015, y1F + 1.478]) {
        addM(revealRingGeo, revealSilverMat, cs.x, ry, cs.z);
      }

      addM(whiteCoreGeo, colWhiteMat, cs.x, whiteCy, cs.z);
      for (let fi = 0; fi < cs.ribs; fi++) {
        const ang = (fi / cs.ribs) * Math.PI * 2;
        addM(whiteRibGeo, colWhiteMat, cs.x + Math.cos(ang) * 0.466, whiteCy, cs.z + Math.sin(ang) * 0.466);
      }

      addM(capCollarGeo, whiteSoffitMat, cs.x, colTopY - 0.02, cs.z);
      addM(revealRingGeo, plinthDarkMat, cs.x, colTopY - 0.08, cs.z);
    }
  }

  // ==========================================================================
  // LAYER 2: FOREGROUND-LEFT FRAMELESS TEMPERED GLASS VOID BALUSTRADE,
  //          BRUSHED TUBULAR STAINLESS HANDRAIL & 14 REAL 3D METALLIC
  //          DESCENDING ESCALATOR STEPS IN THE LOWER-LEFT VOID WELL!
  // ==========================================================================
  {
    const balZ = -4.05;
    const xEast = -3.95;
    const xColMeet = -7.02;
    const balLen = xEast - xColMeet;
    const balCx = (xEast + xColMeet) * 0.5;

    // Grounded linear AO shadow strip along walkway side of balustrade base channel
    addM(new THREE.PlaneGeometry(balLen + 0.20, 0.48), aoMat, balCx, y1F + 0.033, balZ - 0.14, -Math.PI / 2, 0, 0, root, 4);

    // Beveled brushed-stainless + dark-anodized base clamp shoe
    addM(new THREE.BoxGeometry(balLen, 0.11, 0.11), plinthDarkMat, balCx, y1F + 0.055, balZ);
    addM(new THREE.BoxGeometry(balLen, 0.025, 0.125), revealSilverMat, balCx, y1F + 0.112, balZ);

    // 3 segmented frameless tempered glass panels with crisp vertical seams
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
    addM(new THREE.BoxGeometry(balLen, 0.014, 0.026), glassEdgeMat, balCx, y1F + 1.11, balZ, 0, 0, 0, root, 2);

    // Gleaming brushed tubular stainless-steel handrail + machined spider brackets
    const railY = y1F + 0.98;
    const railZ = balZ - 0.095;
    addM(new THREE.CylinderGeometry(0.031, 0.031, balLen + 0.14, 14), chromeHandrailMat, balCx - 0.04, railY, railZ, 0, 0, Math.PI / 2);

    const bossGeo = new THREE.CylinderGeometry(0.028, 0.028, 0.036, 10);
    const armGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.095, 8);
    const saddleGeo = new THREE.BoxGeometry(0.048, 0.026, 0.042);
    for (const bx of [-4.55, -5.58, -6.58]) {
      addM(bossGeo, chromeHandrailMat, bx, railY - 0.06, balZ, Math.PI / 2, 0, 0);
      addM(armGeo, chromeHandrailMat, bx, railY - 0.04, balZ - 0.048, Math.PI / 2.35, 0, 0);
      addM(saddleGeo, chromeHandrailMat, bx, railY - 0.01, railZ);
    }
    addM(new THREE.CylinderGeometry(0.048, 0.048, 0.04, 12), chromeHandrailMat, xColMeet - 0.02, railY, railZ, 0, 0, Math.PI / 2);

    // Continuation tempered glass balustrade west of the foreground column
    const wx0 = -7.98;
    const wz0 = -4.02;
    const wx1 = -12.65;
    const wz1 = -2.18;
    const wLen = Math.hypot(wx1 - wx0, wz1 - wz0);
    const wAng = Math.atan2(wz1 - wz0, wx1 - wx0);
    const wBalG = new THREE.Group();
    wBalG.position.set((wx0 + wx1) * 0.5, y1F, (wz0 + wz1) * 0.5);
    wBalG.rotation.y = -wAng;
    root.add(wBalG);
    addM(new THREE.BoxGeometry(wLen, 0.11, 0.10), plinthDarkMat, 0, 0.055, 0, 0, 0, 0, wBalG);
    addM(new THREE.BoxGeometry(wLen, 0.98, 0.024), temperedGlassMat, 0, 0.60, 0, 0, 0, 0, wBalG, 2);
    addM(new THREE.CylinderGeometry(0.030, 0.030, wLen, 12), chromeHandrailMat, 0, 0.98, -0.08, 0, 0, Math.PI / 2, wBalG);

    // Dark brushed-metal escalator well pit floor cleanly eliminating flat beige slab peek behind left glass!
    addM(new THREE.BoxGeometry(6.10, 0.035, 1.94), plinthDarkMat, -8.35, y1F + 0.032, -3.02);

    // 14 REAL 3D METALLIC GROOVED ESCALATOR STEPS descending cleanly inside the lower-left void well (sx=0..15%, sy=2..34%!)
    // Steps descend from x = -10.35 (y = 12.92) down to x = -6.05 (y = 12.08) at z = -3.12 (strictly >= y1F + 0.04!)
    const stepGeo = new THREE.BoxGeometry(0.32, 0.075, 1.34);
    const stepMats = [stepRiserMat, stepRiserMat, stepTreadMat, stepRiserMat, stepRiserMat, stepRiserMat];
    const stepCount = 14;
    for (let s = 0; s < stepCount; s++) {
      const t = s / (stepCount - 1);
      const sx = -10.30 + t * 4.25;
      const sy = y1F + 0.92 - t * 0.84;
      const stepMesh = new THREE.Mesh(stepGeo, stepMats);
      stepMesh.position.set(sx, sy, -3.12);
      stepMesh.castShadow = false;
      stepMesh.receiveShadow = false;
      root.add(stepMesh);
    }
    // Brushed-stainless escalator side skirts, warm amber recessed skirt LEDs, inner glass balustrade & glossy black handrail
    const escSlope = Math.atan2(-0.84, 4.25); // -0.195 rad
    const escFlightLen = Math.hypot(4.25, 0.84) + 0.25;
    const escMidX = -8.18;
    const escMidY = y1F + 0.50;
    for (const sz of [-3.82, -2.42]) {
      addM(new THREE.BoxGeometry(escFlightLen, 0.34, 0.075), brushedSteelMat, escMidX, escMidY + 0.14, sz, 0, 0, escSlope);
      addM(new THREE.BoxGeometry(escFlightLen, 0.028, 0.02), warmTroughGlowMat, escMidX, escMidY + 0.06, sz + (sz < -3.0 ? 0.042 : -0.042), 0, 0, escSlope);
      addM(new THREE.BoxGeometry(escFlightLen, 0.56, 0.022), temperedGlassMat, escMidX, escMidY + 0.58, sz, 0, 0, escSlope, root, 2);
      addM(new THREE.BoxGeometry(escFlightLen, 0.056, 0.074), matteBlackMat, escMidX, escMidY + 0.88, sz, 0, 0, escSlope);
    }
  }

  // ==========================================================================
  // LAYER 3: UPPER-LEFT REFLECTIVE BRUSHED-STAINLESS ASCENDING ESCALATOR TRUSS
  //          CLADDING ON pr-up-2 (z=-1.35) & pr-dn-2 (z=+1.35), 1F -> 2F, PLUS
  //          2F MEZZANINE SLAB CAP FOR MID-GROUND ESCALATOR (ow-dn-2, x=-34.5)!
  // ==========================================================================
  {
    const xStart = -16.5;
    const xEnd = -6.5;
    const dx = xEnd - xStart;
    const dy = 6.0;
    const len = Math.hypot(dx, dy);
    const angle = Math.atan2(dy, dx);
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

      const sideH = 1.16;
      const sideCenterH = -0.26;
      const dLow = (0.86 + 0.14) / sinA;
      const dHigh = (0.34 + 0.18) / sinA;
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

      putInc(new THREE.BoxGeometry(cladLen, 0.038, 1.56), brushedSteelMat, -0.845, 0, xShift);
      putInc(new THREE.BoxGeometry(cladLen - 0.6, 0.022, 0.045), warmTroughGlowMat, -0.862, -0.68, xShift);
    }

    // Mid-ground ascending escalator (ow-dn-2 at x=-34.5, y=18.0, z=+5.4) 2F Structural Mezzanine Landing Bulkhead Cap!
    // Eliminates the mid-air chopped escalator top visible at sx=31..36%, sy=59..62%!
    {
      const capX = -33.2;
      const capY = y1F + 5.72; // y = 17.72 (bridges cleanly into 2F slab y=18.0!)
      const capZ = 5.4;
      // Crisp white architectural 2F slab landing fascia + structural soffit beam
      addM(new THREE.BoxGeometry(3.8, 0.56, 3.8), whiteSoffitMat, capX, capY, capZ);
      addM(new THREE.BoxGeometry(3.84, 0.08, 3.84), revealSilverMat, capX, capY - 0.28, capZ);
      // Brushed-stainless escalator landing comb hood cleanly receiving the escalator top
      addM(new THREE.BoxGeometry(1.15, 0.42, 1.85), brushedSteelMat, -34.75, capY - 0.06, capZ);
      // Clean frameless tempered glass landing balustrade + chrome handrail on 2F landing rim
      addM(new THREE.BoxGeometry(3.7, 0.92, 0.028), temperedGlassMat, capX, y1F + 6.48, capZ - 1.82, 0, 0, 0, root, 2);
      addM(new THREE.CylinderGeometry(0.032, 0.032, 3.75, 10), chromeHandrailMat, capX, y1F + 6.95, capZ - 1.82, 0, 0, Math.PI / 2);
    }
  }

  // ==========================================================================
  // LAYER 4: ACROSS-THE-VOID 3D RECESSED ILLUMINATED 'DRUM' & COBALT-BLUE 'E&F'
  //          BOUTIQUE ALCOVE (z = +3.92, x = -20.4..-12.6, y = 12.0..16.5)
  //          Cleanly shines ABOVE foreground handrails (sx = 2..14%, sy = 46..66%)!
  // ==========================================================================
  {
    const avW = 7.6;
    const avCx = -16.4;
    const avCz = 3.92;
    const headY = y1F + 3.72; // y = 15.72 -> crisp DRUM & E&F header right above handrails!

    // Recessed 3D alcove walls (0.85m deep retail depth!)
    addM(new THREE.BoxGeometry(avW, 1.15, 0.34), matteBlackMat, avCx, headY, avCz + 0.18);
    addM(new THREE.PlaneGeometry(avW - 0.06, 1.08), acrossVoidHeaderMat, avCx, headY, avCz, 0, Math.PI, 0);
    addM(new THREE.BoxGeometry(avW + 0.10, 0.08, 0.40), revealSilverMat, avCx, headY + 0.58, avCz + 0.16);
    addM(new THREE.BoxGeometry(avW - 0.24, 0.045, 0.07), warmTroughGlowMat, avCx, headY - 0.56, avCz + 0.02);

    // Left DRUM recessed streetwear boutique bay (x = -16.4..-12.8, z = +3.95..+4.85)
    addM(new THREE.BoxGeometry(3.6, 3.15, 0.08), whiteBrickMat, -14.55, y1F + 1.58, avCz + 0.85);
    addM(new THREE.BoxGeometry(3.6, 0.06, 0.90), warmTroughGlowMat, -14.55, y1F + 3.10, avCz + 0.44);
    addM(new THREE.BoxGeometry(0.18, 3.18, 0.92), matteBlackMat, -12.70, y1F + 1.59, avCz + 0.44);
    addM(new THREE.BoxGeometry(0.24, 3.18, 0.92), matteBlackMat, -16.38, y1F + 1.59, avCz + 0.44);
    // Streetwear apparel bar inside recessed DRUM alcove
    addM(new THREE.BoxGeometry(2.6, 0.04, 0.04), matteBlackMat, -14.55, y1F + 1.65, avCz + 0.52);
    for (let g = 0; g < 6; g++) {
      addM(new THREE.BoxGeometry(0.26, 0.88, 0.14), g % 2 === 0 ? matteBlackMat : whiteSoffitMat, -15.55 + g * 0.40, y1F + 1.18, avCz + 0.52);
    }

    // Right vibrant cobalt-blue E&F feature wall + glowing azure LCD screen (x = -20.2..-16.5, exact photo detail!)
    addM(new THREE.BoxGeometry(3.75, 3.16, 0.34), cobaltWallMat, -18.35, y1F + 1.58, avCz + 0.20);
    addM(new THREE.BoxGeometry(2.25, 1.24, 0.10), matteBlackMat, -18.25, y1F + 2.02, avCz + 0.02);
    addM(new THREE.PlaneGeometry(2.12, 1.12), acrossVoidScreenMat, -18.25, y1F + 2.02, avCz - 0.04, 0, Math.PI, 0);
    // Sleek cream reception counter below LCD screen
    addM(new THREE.BoxGeometry(3.4, 0.94, 0.42), boutiqueFloorMat, -18.35, y1F + 0.47, avCz - 0.02);
  }

  // ==========================================================================
  // LAYER 5: CENTER OVERHEAD BACKLIT SLATE-BLUE HANGING '1F' PROMENADE
  //          DIRECTIONAL SIGN CLEANLY CENTERED OVER NORTH WALKWAY (z = -6.65)
  // ==========================================================================
  {
    const sx = -14.6;
    const sy = y1F + 3.45;
    const sz = -6.65;
    const sw = 2.55;
    const sh = 0.58;
    const sd = 0.11;

    const signBoard = new THREE.Mesh(
      new THREE.BoxGeometry(sw, sh, sd),
      [revealSilverMat, revealSilverMat, revealSilverMat, revealSilverMat, prom1FSignMat, prom1FSignMat]
    );
    signBoard.position.set(sx, sy, sz);
    signBoard.rotation.set(0, Math.PI / 2, 0);
    signBoard.castShadow = false;
    signBoard.receiveShadow = false;
    root.add(signBoard);

    addM(new THREE.BoxGeometry(sd + 0.02, 0.024, sw + 0.02), signBacklitTrimMat, sx, sy + sh * 0.5 + 0.012, sz);
    addM(new THREE.BoxGeometry(sd + 0.02, 0.024, sw + 0.02), signBacklitTrimMat, sx, sy - sh * 0.5 - 0.012, sz);

    const rodTop = y1F + 4.24;
    const rodBot = sy + sh * 0.5 + 0.02;
    const rodH = rodTop - rodBot;
    const rodGeo = new THREE.CylinderGeometry(0.016, 0.016, rodH, 8, 1, true);
    const escGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.024, 10);
    for (const dz of [-0.88, 0.88]) {
      addM(rodGeo, chromeHandrailMat, sx, rodBot + rodH * 0.5, sz + dz);
      addM(escGeo, revealSilverMat, sx, rodTop - 0.01, sz + dz);
    }
  }

  // ==========================================================================
  // LAYER 6: BRIGHTLY LIT GLASS-WALLED 'TANGOO' FASHION BOUTIQUE VITRINE &
  //          OPEN ENTRANCE — ZERO LEGACY MUSTARD MULLIONS, ZERO BLACK PIER,
  //          4 SCULPTED LATHE MANNEQUINS, SCULPTED 3D DRAPED DRESS RACKS,
  //          WARM TRACK-LIGHT WASH & SLEEK BACKLIT 'TANGOO' LIGHTBOX!
  // ==========================================================================
  {
    const eaveH = 3.98; // y = 15.98m

    // --- 6A. Sleek Frameless Glossy Matte-Black Backlit 'TANGOO' Lightbox ---
    // Encases F216's legacy blade sign (-7.98, 15.63, -8.92) cleanly -> 0 Clarks leak!
    const lbMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.56, 1.02),
      [tangooSignMat, tangooSignMat, matteBlackMat, matteBlackMat, matteBlackMat, matteBlackMat]
    );
    lbMesh.position.set(-7.98, y1F + 3.63, -8.92);
    lbMesh.castShadow = false;
    lbMesh.receiveShadow = false;
    root.add(lbMesh);
    addM(new THREE.BoxGeometry(0.10, 0.12, 0.36), matteBlackMat, -7.98, y1F + 3.63, -9.50);

    // --- 6B. Complete Clean Masking of Legacy Black Pier (x=-7.78) & ALL Gold Mullions (z=-10.00)! ---
    // Crisp matte-white partition housing encasing F216 W pier (-7.78) & F217B E pier (-8.46) with ZERO black or mustard bleed!
    addM(new THREE.BoxGeometry(1.26, eaveH, 0.96), whiteSoffitMat, -8.12, y1F + eaveH * 0.5, -9.84);
    // Razor-slim brushed-silver architectural glass corner jamb separating vitrine & open entrance (sx = 81.5%!)
    addM(new THREE.BoxGeometry(0.06, eaveH, 0.14), revealSilverMat, -7.50, y1F + eaveH * 0.5, -9.26);

    // Bright sunlit whitewashed brick west wall facing East (+X) directly at camera (strictly proud of -7.52 pier!)
    addM(new THREE.PlaneGeometry(0.76, eaveH), whiteBrickMat, -7.47, y1F + eaveH * 0.5, -9.54, 0, Math.PI / 2, 0);
    // Bright sunlit whitewashed brick rear wall across open TANGOO entrance (z = -9.88 -> strictly IN FRONT of F216's -10.00 gold mullions!)
    addM(new THREE.BoxGeometry(4.15, eaveH, 0.08), whiteBrickMat, -5.42, y1F + eaveH * 0.5, -9.88);
    // Warm sunlit boutique floor & bright white ceiling across open entrance + vitrine (z = -9.90..-9.20)
    addM(new THREE.BoxGeometry(14.3, 0.048, 0.82), boutiqueFloorMat, -10.55, y1F + 0.034, -9.56);
    addM(new THREE.BoxGeometry(14.3, 0.08, 0.86), whiteSoffitMat, -10.55, y1F + eaveH - 0.04, -9.56);

    // Warm backlit gallery wash ceiling strip inside TANGOO open entrance & vitrine
    addM(new THREE.BoxGeometry(4.0, 0.036, 0.14), warmTroughGlowMat, -5.55, y1F + eaveH - 0.09, -9.54);
    addM(new THREE.BoxGeometry(4.4, 0.036, 0.12), warmTroughGlowMat, -10.45, y1F + eaveH - 0.09, -9.50);
    addM(new THREE.BoxGeometry(4.0, 0.036, 0.12), warmTroughGlowMat, -15.35, y1F + eaveH - 0.09, -9.50);

    // Sleek black ceiling track-light rail + 5 angled warm spotlight cans inside TANGOO open entrance!
    addM(new THREE.BoxGeometry(3.15, 0.038, 0.042), matteBlackMat, -5.92, y1F + eaveH - 0.14, -9.45);
    const spotCanGeo = new THREE.CylinderGeometry(0.038, 0.042, 0.14, 8);
    const spotLensGeo = new THREE.CylinderGeometry(0.033, 0.033, 0.014, 8);
    for (const [sx, tiltX] of [[-7.18, 0.36], [-6.62, 0.42], [-6.08, 0.40], [-5.52, 0.38], [-4.95, 0.35]]) {
      addM(spotCanGeo, matteBlackMat, sx, y1F + eaveH - 0.23, -9.45, tiltX, 0, 0.18);
      addM(spotLensGeo, linearLedGlowMat, sx, y1F + eaveH - 0.29, -9.48, tiltX, 0, 0.18);
    }

    // --- 6C. Museum-Grade Sculpted LatheGeometry High-Fashion Mannequin Builder ---
    // Contoured hourglass couture silhouette (smooth waist-to-flared-hem & graceful oval porcelain head!)
    const gownLathePts = [
      new THREE.Vector2(0.24, 0.00),
      new THREE.Vector2(0.22, 0.24),
      new THREE.Vector2(0.18, 0.50),
      new THREE.Vector2(0.155, 0.72),
      new THREE.Vector2(0.105, 0.90),
      new THREE.Vector2(0.145, 1.08),
      new THREE.Vector2(0.132, 1.24),
      new THREE.Vector2(0.045, 1.28)
    ];
    const gownLatheGeo = new THREE.LatheGeometry(gownLathePts, 16);

    const tieredSkirtPts = [
      new THREE.Vector2(0.255, 0.00),
      new THREE.Vector2(0.215, 0.24),
      new THREE.Vector2(0.230, 0.26),
      new THREE.Vector2(0.185, 0.50),
      new THREE.Vector2(0.198, 0.52),
      new THREE.Vector2(0.145, 0.72),
      new THREE.Vector2(0.102, 0.80)
    ];
    const tieredSkirtGeo = new THREE.LatheGeometry(tieredSkirtPts, 16);

    const bodicePts = [
      new THREE.Vector2(0.102, 0.00),
      new THREE.Vector2(0.146, 0.18),
      new THREE.Vector2(0.136, 0.34),
      new THREE.Vector2(0.048, 0.39)
    ];
    const bodiceGeo = new THREE.LatheGeometry(bodicePts, 14);

    // Graceful elongated sculpted oval head (NOT a round sphere!)
    const headLathePts = [
      new THREE.Vector2(0.001, 0.00),
      new THREE.Vector2(0.046, 0.025),
      new THREE.Vector2(0.072, 0.075),
      new THREE.Vector2(0.080, 0.135),
      new THREE.Vector2(0.074, 0.195),
      new THREE.Vector2(0.048, 0.235),
      new THREE.Vector2(0.001, 0.250)
    ];
    const headSculptGeo = new THREE.LatheGeometry(headLathePts, 12);

    const neckGeo = new THREE.CylinderGeometry(0.036, 0.046, 0.11, 8, 1, true);
    const upperArmGeo = new THREE.CylinderGeometry(0.032, 0.026, 0.30, 6, 1, true);
    const foreArmGeo = new THREE.CylinderGeometry(0.024, 0.020, 0.27, 6, 1, true);
    const legGeo = new THREE.CylinderGeometry(0.044, 0.028, 0.54, 8, 1, true);
    const manBaseGeo = new THREE.CylinderGeometry(0.18, 0.19, 0.018, 14);

    function buildSculptedMannequin({ x, z, rotY, style }) {
      const mg = new THREE.Group();
      mg.position.set(x, y1F + 0.058, z);
      mg.rotation.set(0, rotY, 0);
      root.add(mg);

      addM(new THREE.PlaneGeometry(0.68, 0.68), aoMat, 0, 0.006, 0, -Math.PI / 2, 0, 0, mg, 4);

      const skinMat = style === 'hat-tripod' ? mannequinIvoryMat : mannequinGlossMat;

      if (style === 'hat-tripod') {
        // HERO MANNEQUIN 1 (Photo-matched right entrance!):
        // Curved walnut 3-legged tripod stand + sculpted 3-tier ruffled black maxi skirt + metallic sequined bodice + gold statement necklace + black wide-brim felt hat!
        addM(new THREE.CylinderGeometry(0.028, 0.032, 0.34, 8), walnutWoodMat, 0, 0.20, 0, 0, 0, 0, mg);
        const triLegGeo = new THREE.CylinderGeometry(0.018, 0.014, 0.36, 6);
        for (let l = 0; l < 3; l++) {
          const la = (l / 3) * Math.PI * 2 + 0.4;
          addM(triLegGeo, walnutWoodMat, Math.cos(la) * 0.11, 0.13, Math.sin(la) * 0.11, Math.sin(la) * 0.60, 0, -Math.cos(la) * 0.60, mg);
        }
        addM(tieredSkirtGeo, gownBlackMat, 0, 0.24, 0, 0, 0, 0, mg);
        addM(bodiceGeo, sequinGreyMat, 0, 1.03, 0, 0, 0, 0, mg);
        addM(new THREE.TorusGeometry(0.082, 0.014, 6, 14), goldNecklaceMat, 0, 1.38, 0.025, Math.PI / 2.35, 0, 0, mg);
        addM(neckGeo, skinMat, 0, 1.45, 0, 0, 0, 0, mg);
        addM(headSculptGeo, skinMat, 0, 1.49, 0, 0, 0, 0, mg);

        const hatG = new THREE.Group();
        hatG.position.set(0, 1.67, 0.01);
        hatG.rotation.set(-0.16, 0.22, 0.24);
        mg.add(hatG);
        addM(new THREE.CylinderGeometry(0.24, 0.25, 0.015, 16), gownBlackMat, 0, 0, 0, 0, 0, 0, hatG);
        addM(new THREE.CylinderGeometry(0.092, 0.112, 0.105, 12), gownBlackMat, 0, 0.052, 0, 0, 0, 0, hatG);
        addM(new THREE.CylinderGeometry(0.113, 0.114, 0.022, 12, 1, true), ivoryDressMat, 0, 0.018, 0, 0, 0, 0, hatG);
      } else {
        const dressMat = style === 'ivory-resort' ? ivoryDressMat : gownBlackMat;
        addM(manBaseGeo, revealSilverMat, 0, 0.009, 0, 0, 0, 0, mg);
        addM(legGeo, skinMat, -0.064, 0.28, 0.01, 0.04, 0, 0.02, mg);
        addM(legGeo, skinMat, 0.064, 0.28, -0.02, -0.04, 0, -0.02, mg);
        addM(gownLatheGeo, dressMat, 0, 0.14, 0, 0, 0, 0, mg);
        if (style === 'ivory-resort') {
          addM(new THREE.CylinderGeometry(0.110, 0.110, 0.036, 12, 1, true), gownBlackMat, 0, 1.04, 0, 0, 0, 0, mg);
        }
        // Graceful off-shoulder arms & sculpted oval head
        addM(upperArmGeo, skinMat, -0.165, 1.22, 0.01, 0.08, 0, 0.15, mg);
        addM(foreArmGeo, skinMat, -0.155, 0.98, 0.07, -0.34, 0, -0.10, mg);
        addM(upperArmGeo, skinMat, 0.165, 1.22, 0.01, 0.05, 0, -0.14, mg);
        addM(foreArmGeo, skinMat, 0.150, 0.98, 0.05, -0.24, 0, 0.12, mg);
        addM(neckGeo, skinMat, 0, 1.44, 0, 0, 0, 0, mg);
        addM(headSculptGeo, skinMat, 0, 1.48, 0, 0, 0, 0, mg);

        if (style === 'glass-handbag') {
          addM(new THREE.BoxGeometry(0.18, 0.14, 0.075), taupeBagMat, -0.16, 0.87, 0.13, 0, 0.25, 0, mg);
          addM(new THREE.TorusGeometry(0.052, 0.008, 5, 10, Math.PI), revealSilverMat, -0.16, 0.94, 0.13, 0, 0.25, 0, mg);
        }
      }
    }

    // 2 Hero Open-Entrance Mannequins (sx = 87..90%, cleanly framed right at TANGOO portal!)
    buildSculptedMannequin({ x: -6.82, z: -9.24, rotY: 1.12, style: 'hat-tripod' });
    buildSculptedMannequin({ x: -7.24, z: -9.44, rotY: 1.32, style: 'black-gown' });
    // Structured taupe tote bag beside entrance mannequins
    addM(new THREE.BoxGeometry(0.24, 0.22, 0.11), taupeBagMat, -7.02, y1F + 0.17, -9.32, 0, 0.92, 0);

    // 2 Glass-Vitrine Mannequins behind frameless clear glass (sx = 68..75%)
    buildSculptedMannequin({ x: -9.15, z: -9.56, rotY: 0.42, style: 'glass-handbag' });
    buildSculptedMannequin({ x: -10.85, z: -9.58, rotY: 0.28, style: 'ivory-resort' });

    // --- 6D. Sculpted 3D Draped Resort-Dress Clothing Rack (ZERO barcode boxes!) ---
    // Each hanging garment is a softly draped LatheGeometry tapered dress on a curved wire hanger!
    const hangDressPts = [
      new THREE.Vector2(0.155, 0.00),
      new THREE.Vector2(0.132, 0.34),
      new THREE.Vector2(0.095, 0.68),
      new THREE.Vector2(0.105, 0.94),
      new THREE.Vector2(0.032, 1.02)
    ];
    const hangDressGeo = new THREE.LatheGeometry(hangDressPts, 10);
    const hangerGeo = new THREE.TorusGeometry(0.024, 0.004, 4, 8, Math.PI);

    {
      const rg = new THREE.Group();
      rg.position.set(-6.35, y1F + 0.058, -9.64);
      root.add(rg);

      const rLen = 1.56;
      const postGeo = new THREE.CylinderGeometry(0.015, 0.015, 1.52, 6, 1, true);
      addM(postGeo, matteBlackMat, -rLen * 0.5, 0.76, 0, 0, 0, 0, rg);
      addM(postGeo, matteBlackMat, rLen * 0.5, 0.76, 0, 0, 0, 0, rg);
      addM(new THREE.CylinderGeometry(0.015, 0.015, rLen + 0.06, 6, 1, true), matteBlackMat, 0, 1.52, 0, 0, 0, Math.PI / 2, rg);
      addM(new THREE.BoxGeometry(rLen, 0.028, 0.38), matteBlackMat, 0, 0.035, 0, 0, 0, 0, rg);

      // 10 sculpted 3D draped colorful resort dresses hung organically side-by-side!
      const dCount = 10;
      for (let i = 0; i < dCount; i++) {
        const dx = -rLen * 0.45 + (i / (dCount - 1)) * (rLen * 0.90);
        const dMat = dressFabricMats[i % dressFabricMats.length];
        const yScale = 0.92 + (i % 3) * 0.07;
        const dMesh = addM(hangDressGeo, dMat, dx, 1.46 - 1.02 * yScale, (i % 2 === 0 ? 0.02 : -0.02), 0, i * 0.7, (i % 3 - 1) * 0.03, rg);
        // Flatten gently along X so garments hang shoulder-to-shoulder cleanly along the rail!
        dMesh.scale.set(0.46, yScale, 1.15);
        addM(hangerGeo, revealSilverMat, dx, 1.50, 0, 0, Math.PI / 2, 0, rg);
      }
    }

    // Crisp white boutique portal lintel beam & warm recessed portal wash
    addM(new THREE.BoxGeometry(3.8, 0.12, 0.24), whiteSoffitMat, -5.65, y1F + eaveH - 0.06, -9.26);

    // --- 6E. Boutique Floral Vase Display in Lower-Left Glass Window Corner ---
    {
      const fx = -11.70;
      const fz = -9.48;
      addM(new THREE.BoxGeometry(0.38, 0.32, 0.32), boutiqueFloorMat, fx, y1F + 0.21, fz);
      const bloomMats = ['#f472b6', '#fb923c', '#facc15', '#3b7a46'].map(
        (hex) => new THREE.MeshStandardMaterial({ color: hex, roughness: 0.56 })
      );
      const bloomGeo = new THREE.SphereGeometry(0.072, 6, 5);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const r = 0.065 + (i % 2) * 0.05;
        addM(bloomGeo, bloomMats[i % bloomMats.length], fx + Math.cos(a) * r, y1F + 0.43 + (i % 3) * 0.055, fz + Math.sin(a) * r * 0.85);
      }
    }

    // --- 6F. Frameless Tempered Glass Showcase Wall + Bright Illuminated Interior Backdrop (ZERO gold mullions!) ---
    {
      const gZ = -9.22;
      // Full-span bright illuminated boutique interior backdrop strictly at z = -9.88 (blocks ALL legacy F217B z=-10.00 gold mullions!)
      addM(new THREE.BoxGeometry(9.35, eaveH, 0.06), vitrineBackdropMat, -13.15, y1F + eaveH * 0.5, -9.88);
      // Clean warm-ivory pier casing masking F217B's West gold pier (-17.50)
      addM(new THREE.BoxGeometry(0.64, eaveH, 0.72), whiteSoffitMat, -17.52, y1F + eaveH * 0.5, -9.62);

      // TANGOO frameless clear glass vitrine wall (x = -12.85..-8.10)
      const gW = 4.75;
      const gCx = -10.475;
      addM(new THREE.BoxGeometry(gW, 0.052, 0.055), revealSilverMat, gCx, y1F + 0.046, gZ);
      addM(new THREE.BoxGeometry(gW, 0.072, 0.072), revealSilverMat, gCx, y1F + eaveH - 0.04, gZ);
      addM(new THREE.BoxGeometry(gW - 0.04, eaveH - 0.12, 0.020), vitrineGlassMat, gCx, y1F + eaveH * 0.5, gZ, 0, 0, 0, root, 2);
      for (const jx of [-9.70, -11.30]) {
        addM(new THREE.BoxGeometry(0.012, eaveH - 0.12, 0.026), glassEdgeMat, jx, y1F + eaveH * 0.5, gZ, 0, 0, 0, root, 2);
      }

      // Clean warm-ivory recessed boutique dividing pier between TANGOO & adjacent shop (x = -13.02)
      addM(new THREE.BoxGeometry(0.36, eaveH, 0.72), whiteSoffitMat, -13.02, y1F + eaveH * 0.5, -9.56);

      // Adjacent receding glass boutique showcase further west (x = -17.20..-13.20)
      addM(new THREE.BoxGeometry(4.0, eaveH - 0.12, 0.020), vitrineGlassMat, -15.20, y1F + eaveH * 0.5, gZ, 0, 0, 0, root, 2);
      addM(new THREE.BoxGeometry(4.02, 0.052, 0.055), revealSilverMat, -15.20, y1F + 0.046, gZ);
      addM(new THREE.BoxGeometry(4.02, 0.072, 0.072), revealSilverMat, -15.20, y1F + eaveH - 0.04, gZ);
      const blueMiniMat = new THREE.MeshStandardMaterial({
        color: '#2563eb',
        emissive: '#3b82f6',
        emissiveIntensity: 1.25,
        roughness: 0.24
      });
      addM(new THREE.BoxGeometry(0.10, 0.34, 0.52), blueMiniMat, -15.40, y1F + 3.45, -8.98);
    }
  }

  // ==========================================================================
  // LAYER 7: TRANSVERSE HORIZONTAL DARK-METAL LOUVERED CEILING SOFFIT BOUNDED
  //          BY GLOWING CONTINUOUS LINEAR LED CHANNEL + BRIGHT WHITE WALKWAY
  //          PLASTER SOFFIT + VOID-EDGE LUMINOUS LIGHT TROUGH!
  // ==========================================================================
  {
    const xMin = -27.2;
    const xMax = -3.4;
    const spanX = xMax - xMin;
    const midX = (xMin + xMax) * 0.5;
    const soffitY = y1F + 4.24;

    addM(new THREE.BoxGeometry(spanX, 0.10, 1.98), darkPlenumMat, midX, soffitY + 0.02, -8.65);

    // Dense TRANSVERSE dark-metal ceiling fins running along Z every 0.24m along X
    const finGeo = new THREE.BoxGeometry(0.048, 0.11, 1.92);
    for (let fx = xMin + 0.12; fx <= xMax - 0.10; fx += 0.24) {
      addM(finGeo, darkLouverFinMat, fx, soffitY - 0.075, -8.66);
    }

    // Glowing continuous linear LED channel flush at inner louver edge (z = -7.65)
    addM(new THREE.BoxGeometry(spanX, 0.09, 0.13), matteBlackMat, midX, soffitY - 0.06, -7.65);
    addM(new THREE.BoxGeometry(spanX, 0.036, 0.085), linearLedGlowMat, midX, soffitY - 0.112, -7.65);

    // Bright smooth white plaster walkway soffit band (z = -7.58..-4.32)
    addM(new THREE.BoxGeometry(spanX, 0.12, 3.28), whiteSoffitMat, midX, soffitY, -5.95);
    addM(new THREE.BoxGeometry(spanX, 1.12, 0.10), whiteSoffitMat, midX, soffitY + 0.58, -3.55);

    // Wide recessed luminous white ceiling light trough along left void edge (z = -4.32..-3.58)
    addM(new THREE.BoxGeometry(spanX, 0.05, 0.72), warmTroughGlowMat, midX, soffitY - 0.02, -3.95);
  }

  // ==========================================================================
  // LAYER 8: SATIN-REFLECTIVE WARM ELONGATED PORCELAIN FLOOR + NARROW PALE
  //          WASHED-TIMBER SHOPFRONT BORDER + GROUNDED STANDEE & BIN!
  // ==========================================================================
  {
    const xMin = -27.4;
    const xMax = -2.4;
    const lenX = xMax - xMin;
    const midX = (xMin + xMax) * 0.5;

    // Satin-reflective warm elongated porcelain floor (y1F + 0.028, roughness: 0.22!)
    addM(new THREE.PlaneGeometry(lenX, 4.08), satinPorcelainMat, midX, y1F + 0.028, -6.09, -Math.PI / 2, 0, 0);

    // Narrow pale washed-timber shopfront border strip cleanly meeting boutique glass (z = -9.24..-8.12)
    addM(new THREE.PlaneGeometry(lenX, 1.14), paleTimberMat, midX, y1F + 0.029, -8.68, -Math.PI / 2, 0, 0);

    // Brushed-aluminum expansion divider between porcelain tiles & pale timber border
    addM(new THREE.BoxGeometry(lenX, 0.008, 0.024), revealSilverMat, midX, y1F + 0.030, -8.12);

    // Illuminated 'Spring' editorial promotional standee w/ strong grounded dark contact AO shadow
    {
      const stX = -12.8;
      const stZ = -4.32;
      addM(new THREE.PlaneGeometry(1.18, 0.76), aoMat, stX, y1F + 0.033, stZ, -Math.PI / 2, 0, 0, root, 4);
      addM(new THREE.BoxGeometry(0.28, 0.055, 0.80), plinthDarkMat, stX, y1F + 0.056, stZ);
      addM(new THREE.BoxGeometry(0.24, 0.022, 0.76), revealSilverMat, stX, y1F + 0.088, stZ);
      const stBoard = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, 1.48, 0.72),
        [standeeMat, standeeMat, revealSilverMat, revealSilverMat, revealSilverMat, revealSilverMat]
      );
      stBoard.position.set(stX, y1F + 0.83, stZ);
      stBoard.castShadow = false;
      stBoard.receiveShadow = false;
      root.add(stBoard);
    }

    // Brushed-stainless cylindrical mall waste bin beside midground column w/ crisp contact AO
    {
      const bx = -19.8;
      const bz = -4.32;
      addM(new THREE.PlaneGeometry(0.76, 0.76), aoMat, bx, y1F + 0.033, bz, -Math.PI / 2, 0, 0, root, 4);
      addM(new THREE.CylinderGeometry(0.21, 0.19, 0.78, 14), chromeHandrailMat, bx, y1F + 0.42, bz);
      addM(new THREE.TorusGeometry(0.20, 0.024, 6, 14), matteBlackMat, bx, y1F + 0.81, bz, Math.PI / 2, 0, 0);
    }
  }

  return { group };
}
