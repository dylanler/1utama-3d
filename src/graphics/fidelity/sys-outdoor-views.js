// ============================================================================
// FIDELITY GRAPHICS MODULE: sys-outdoor-views
// Photo-Matched Procedural Canvas Textures (<= 512px) for Outdoor Views,
// Entrances, Exterior Facades, MRT Bandar Utama & Bandar Utama / KL Skyline
// ============================================================================
import * as THREE from 'three';

function makeCanvasTexture(w, h, drawFn, { repeatX = 1, repeatY = 1, srgb = true } = {}) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  drawFn(ctx, w, h);
  const tex = new THREE.CanvasTexture(c);
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.anisotropy = 4;
  return tex;
}

// 1. Old Wing Mustard-Ochre Horizontally Striped Exterior Cladding (Verified 00:26:39, 01:41:45, 01:45:20)
export function createOldWingExteriorCladdingTexture() {
  return makeCanvasTexture(
    512,
    512,
    (ctx, w, h) => {
      // Base matte mustard-ochre architectural cladding
      ctx.fillStyle = '#b69747';
      ctx.fillRect(0, 0, w, h);

      // Authentic horizontal cream-yellow & muted warm-grey bands
      const bands = [
        { y: 0, bh: 44, col: '#c4c8cc' },     // Corrugated metal parapet fascia
        { y: 44, bh: 14, col: '#8c9096' },    // Shadow reveal
        { y: 58, bh: 56, col: '#b59645' },    // Mustard-ochre
        { y: 114, bh: 28, col: '#e3d58c' },   // Pale cream accent stripe
        { y: 142, bh: 92, col: '#b89a4a' },   // Mustard-ochre main panel
        { y: 234, bh: 26, col: '#e5d892' },   // Pale cream stripe
        { y: 260, bh: 88, col: '#ae9042' },   // Deeper ochre band
        { y: 348, bh: 22, col: '#9a9e9e' },   // Muted architectural grey band
        { y: 370, bh: 28, col: '#e6d994' },   // Canary-cream stripe
        { y: 398, bh: 114, col: '#b69747' }   // Lower ochre wall
      ];
      for (const b of bands) {
        ctx.fillStyle = b.col;
        ctx.fillRect(0, b.y, w, b.bh);
      }

      // Subtle vertical metal-panel expansion seams
      ctx.strokeStyle = 'rgba(55, 48, 32, 0.22)';
      ctx.lineWidth = 2;
      for (let x = 0; x <= w; x += 64) {
        ctx.beginPath();
        ctx.moveTo(x, 44);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      // Subtle horizontal panel joints
      ctx.strokeStyle = 'rgba(40, 35, 22, 0.16)';
      ctx.lineWidth = 1.5;
      for (let y = 58; y < h; y += 56) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      // Fine corrugated ribs on top parapet fascia
      ctx.strokeStyle = 'rgba(90, 96, 104, 0.28)';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 6) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, 44);
        ctx.stroke();
      }
    },
    { repeatX: 4, repeatY: 1 }
  );
}

// 2. 1 Utama E Exterior Architectural Concrete + Horizontal Yellow Stripe (Verified 00:00:00)
export function create1UEExteriorCladdingTexture() {
  return makeCanvasTexture(
    512,
    512,
    (ctx, w, h) => {
      ctx.fillStyle = '#aeb3b8';
      ctx.fillRect(0, 0, w, h);

      // Subtle precast concrete panel grid
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 4; c++) {
          const v = ((r * 13 + c * 7) % 5) * 2 - 4;
          ctx.fillStyle = `rgb(${172 + v}, ${177 + v}, ${182 + v})`;
          ctx.fillRect(c * 128 + 2, r * 64 + 2, 124, 60);
        }
      }

      // Signature horizontal yellow accent band (00:00:00)
      ctx.fillStyle = '#e5c158';
      ctx.fillRect(0, 152, w, 24);
      ctx.fillStyle = '#c4a038';
      ctx.fillRect(0, 176, w, 5);

      // Recessed dark-tinted horizontal ribbon windows
      for (const wy of [210, 330]) {
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(24, wy, w - 48, 54);
        ctx.fillStyle = 'rgba(148, 197, 232, 0.28)';
        ctx.fillRect(28, wy + 4, w - 56, 18);
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 3;
        for (let mx = 24; mx <= w - 24; mx += 78) {
          ctx.beginPath();
          ctx.moveTo(mx, wy);
          ctx.lineTo(mx, wy + 54);
          ctx.stroke();
        }
      }
    },
    { repeatX: 3, repeatY: 1 }
  );
}

// 3. New Wing Warm Limestone & Bronze Horizontal Ribbon Glass Exterior
export function createNewWingExteriorCladdingTexture() {
  return makeCanvasTexture(
    512,
    512,
    (ctx, w, h) => {
      ctx.fillStyle = '#dfd8ca';
      ctx.fillRect(0, 0, w, h);

      // Stepped architectural limestone spandrel bands + bronze-mullioned glazing
      const tiers = [62, 166, 270, 374];
      for (const ty of tiers) {
        // Dark bronze spandrel trim
        ctx.fillStyle = '#4a4035';
        ctx.fillRect(0, ty - 8, w, 8);
        // Reflective tinted architectural glass band
        const g = ctx.createLinearGradient(0, ty, 0, ty + 56);
        g.addColorStop(0, '#2c3d4f');
        g.addColorStop(0.45, '#4b657c');
        g.addColorStop(1, '#1e2c3a');
        ctx.fillStyle = g;
        ctx.fillRect(0, ty, w, 56);
        // Vertical bronze mullions
        ctx.fillStyle = '#5c4e3e';
        for (let x = 0; x < w; x += 64) {
          ctx.fillRect(x, ty, 5, 56);
        }
        // Champagne-gold horizontal sill trim
        ctx.fillStyle = '#bfa165';
        ctx.fillRect(0, ty + 56, w, 6);
      }

      // Subtle limestone joint lines
      ctx.strokeStyle = 'rgba(105, 92, 74, 0.18)';
      ctx.lineWidth = 1.5;
      for (let x = 0; x <= w; x += 64) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
    },
    { repeatX: 6, repeatY: 1 }
  );
}

// 4. Towering 1 Utama E Off-White Exterior Pylon Monolith (Verified 00:00:00)
export function create1UEPylonTexture() {
  return makeCanvasTexture(256, 512, (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#eef0f2');
    bg.addColorStop(1, '#dce0e4');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle vertical architectural shadow edge
    ctx.fillStyle = 'rgba(30, 41, 59, 0.08)';
    ctx.fillRect(w - 18, 0, 18, h);

    // Sculpted Golden 3-Stroke "E" Emblem at top
    ctx.fillStyle = '#c89b3c';
    ctx.fillRect(62, 34, 132, 20);
    ctx.fillRect(62, 68, 108, 20);
    ctx.fillRect(62, 102, 132, 20);
    ctx.fillStyle = '#f2d06b';
    ctx.fillRect(62, 34, 132, 5);
    ctx.fillRect(62, 68, 108, 5);
    ctx.fillRect(62, 102, 132, 5);

    // Magenta-Pink "1 UTAMA" header
    ctx.textAlign = 'center';
    ctx.fillStyle = '#c81d77';
    ctx.font = 'bold 34px sans-serif';
    ctx.fillText('1 UTAMA', w * 0.5, 168);

    // Divider line
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(42, 184, w - 84, 3);

    // "DISTRICT 지구 K" (with pink K)
    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 22px sans-serif';
    ctx.fillText('DISTRICT', w * 0.5, 224);
    ctx.fillStyle = '#ec4899';
    ctx.font = 'bold 42px sans-serif';
    ctx.fillText('K', w * 0.5 + 48, 268);
    ctx.fillStyle = '#334155';
    ctx.font = 'bold 26px sans-serif';
    ctx.fillText('지구', w * 0.5 - 24, 264);

    // Divider
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(42, 286, w - 84, 2);

    // WINDLAB INDOOR SKYDIVING
    ctx.fillStyle = '#0369a1';
    ctx.font = 'bold 26px sans-serif';
    ctx.fillText('WINDLAB', w * 0.5, 330);
    ctx.fillStyle = '#475569';
    ctx.font = 'bold 13px sans-serif';
    ctx.fillText('INDOOR SKYDIVING', w * 0.5, 350);

    // Divider
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(42, 370, w - 84, 2);

    // FLOWRIDER surf the waves
    ctx.fillStyle = '#0284c7';
    ctx.font = 'italic bold 25px sans-serif';
    ctx.fillText('FLOWRIDER', w * 0.5, 412);
    ctx.fillStyle = '#0f766e';
    ctx.font = 'italic 15px sans-serif';
    ctx.fillText('surf the waves', w * 0.5, 434);

    // Base plinth band
    ctx.fillStyle = '#475569';
    ctx.fillRect(0, h - 38, w, 38);
  });
}

// 5. Magenta-Pink Vertical AEON Exterior Sign (Verified 00:27:03)
export function createAeonExteriorSignTexture() {
  return makeCanvasTexture(256, 512, (ctx, w, h) => {
    ctx.fillStyle = '#9c2569';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#d9468f';
    ctx.lineWidth = 8;
    ctx.strokeRect(10, 10, w - 20, h - 20);

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 74px sans-serif';
    ctx.fillText('ÆON', w * 0.5, h * 0.44);
    ctx.font = 'bold 24px sans-serif';
    ctx.fillStyle = '#fce7f3';
    ctx.fillText('BANDAR UTAMA', w * 0.5, h * 0.58);
  });
}

// 6. Iconic Red-and-Yellow "1" (1 Utama) Rooftop Emblem (Verified 00:27:03, 01:42:05)
export function createOneUtamaEmblemTexture() {
  return makeCanvasTexture(256, 256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    // Warm golden-yellow disc
    ctx.fillStyle = '#eab308';
    ctx.beginPath();
    ctx.arc(128, 128, 114, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = 8;
    ctx.stroke();

    // Bold crimson "1"
    ctx.fillStyle = '#b91c1c';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 164px serif';
    ctx.fillText('1', 128, 138);
  });
}

// 7. MRT Bandar Utama Striped Geometric "BANDAR UTAMA STATION" Wall Art (Verified 02:00:39)
export function createMrtStationWallArtTexture() {
  return makeCanvasTexture(512, 256, (ctx, w, h) => {
    ctx.fillStyle = '#e5e7eb';
    ctx.fillRect(0, 0, w, h);

    // Signature diagonal/horizontal Kajang Line emerald & steel-blue geometric stripes
    const stripes = ['#0f766e', '#14b8a6', '#2563eb', '#60a5fa', '#facc15', '#334155'];
    for (let i = 0; i < 18; i++) {
      ctx.fillStyle = stripes[i % stripes.length];
      ctx.globalAlpha = 0.22;
      ctx.fillRect(i * 30, 0, 18, h);
    }
    ctx.globalAlpha = 1.0;

    // Dark slate center banner
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(26, 56, w - 52, 122);
    ctx.fillStyle = '#0ea5e9';
    ctx.fillRect(26, 56, w - 52, 8);
    ctx.fillStyle = '#10b981';
    ctx.fillRect(26, 170, w - 52, 8);

    // Station Code Badge SBK09 / KG09
    ctx.fillStyle = '#059669';
    ctx.fillRect(42, 78, 92, 42);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText('KG09', 88, 107);

    // Station Title
    ctx.textAlign = 'left';
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 30px sans-serif';
    ctx.fillText('BANDAR UTAMA', 150, 108);
    ctx.fillStyle = '#93c5fd';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText('MRT KAJANG LINE  •  PINTU B', 150, 140);

    // Red digital LED clock readout at top right (verified 02:00:39)
    ctx.fillStyle = '#09090b';
    ctx.fillRect(w - 134, 14, 108, 32);
    ctx.fillStyle = '#ef4444';
    ctx.textAlign = 'center';
    ctx.font = 'bold 20px monospace';
    ctx.fillText('14:28', w - 80, 37);

    // Jalur Gemilang subtle ribbon accent along bottom
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(0, h - 18, w, 6);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, h - 12, w, 6);
    ctx.fillStyle = '#1d4ed8';
    ctx.fillRect(0, h - 6, w, 6);
  });
}

// 8. Orange-Gold "1 UTAMA SHOPPING CENTRE" Welcome Mural at MRT Pintu B Entry (Verified 02:01:39)
export function create1UtamaWelcomeMuralTexture() {
  return makeCanvasTexture(512, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#eab308');
    g.addColorStop(0.55, '#f59e0b');
    g.addColorStop(1, '#ea580c');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Subtle diagonal light rays
    ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(190, 0);
    ctx.lineTo(90, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    // Red-and-yellow circular "1" emblem on left
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(82, 128, 52, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#b91c1c';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 74px serif';
    ctx.fillText('1', 82, 134);

    // Headline text
    ctx.textAlign = 'left';
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 34px sans-serif';
    ctx.fillText('1 UTAMA', 154, 96);
    ctx.font = 'bold 20px sans-serif';
    ctx.fillStyle = '#fffbeb';
    ctx.fillText('SHOPPING CENTRE', 154, 130);
    ctx.font = 'italic 15px sans-serif';
    ctx.fillStyle = '#fef3c7';
    ctx.fillText("It's all in one  •  Welcome from MRT Pintu B", 154, 162);

    // Attraction strip along bottom
    ctx.fillStyle = 'rgba(24, 24, 27, 0.72)';
    ctx.fillRect(0, h - 42, w, 42);
    ctx.fillStyle = '#fde68a';
    ctx.textAlign = 'center';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText('FLOWRIDER   •   WINDLAB   •   DISTRICT K   •   SECRET GARDEN   •   1PAY', w * 0.5, h - 20);
  });
}

// 9. Crisp Horizontal Architectural Signboard Texture (Tower Crowns, Monument Wall, Porte-Cochere)
export function createOutdoorSignTexture(title, subtitle, bgHex, fgHex, accentHex) {
  return makeCanvasTexture(512, 128, (ctx, w, h) => {
    ctx.fillStyle = bgHex;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = accentHex;
    ctx.fillRect(0, 0, w, 8);
    ctx.fillRect(0, h - 8, w, 8);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = fgHex;
    ctx.font = subtitle ? 'bold 40px sans-serif' : 'bold 48px sans-serif';
    ctx.fillText(title, w * 0.5, subtitle ? 50 : 64);

    if (subtitle) {
      ctx.fillStyle = accentHex;
      ctx.font = 'bold 18px sans-serif';
      ctx.fillText(subtitle, w * 0.5, 94);
    }
  });
}

// 10. Sunway International Schools Roadside Billboard (Verified 00:00:00)
export function createSunwayBillboardTexture() {
  return makeCanvasTexture(512, 256, (ctx, w, h) => {
    ctx.fillStyle = '#b91c1c';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, h - 76, w, 76);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 34px sans-serif';
    ctx.fillText('SUNWAY', w * 0.5, 68);
    ctx.font = 'bold 26px sans-serif';
    ctx.fillText('INTERNATIONAL SCHOOLS', w * 0.5, 114);
    ctx.fillStyle = '#fde047';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('BANDAR UTAMA CAMPUS', w * 0.5, 152);

    ctx.fillStyle = '#b91c1c';
    ctx.font = 'bold 26px sans-serif';
    ctx.fillText('SEE YOU ON CAMPUS', w * 0.5, h - 30);
  });
}

// 11. UR Secret Garden 360° Engraved Brass Skyline Horizon Plaque
export function createSkylineCompassPlaqueTexture(heading, landmarksText) {
  return makeCanvasTexture(512, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#272018');
    g.addColorStop(1, '#1a1510');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = 6;
    ctx.strokeRect(10, 10, w - 20, h - 20);

    // Compass rose icon on left
    ctx.strokeStyle = '#e6c665';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(72, 128, 38, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#d4af37';
    ctx.beginPath();
    ctx.moveTo(72, 92);
    ctx.lineTo(80, 128);
    ctx.lineTo(72, 164);
    ctx.lineTo(64, 128);
    ctx.closePath();
    ctx.fill();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#fde68a';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText(heading, 128, 66);

    ctx.fillStyle = '#d4af37';
    ctx.fillRect(128, 82, 344, 2);

    ctx.fillStyle = '#f8fafc';
    ctx.font = '18px sans-serif';
    const lines = landmarksText.split('\n');
    lines.forEach((line, idx) => {
      ctx.fillText(line, 128, 118 + idx * 34);
    });
  });
}
