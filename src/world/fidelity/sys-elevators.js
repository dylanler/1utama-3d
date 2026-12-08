// ============================================================================
// STAGE 3 FIDELITY MODULE: sys-elevators (Elevators & Lift Lobbies)
// Photo-matched 2025 upgrades for all 5 elevator banks & lift lobbies:
//  - Oval Panoramic Glass Lifts A & B (Calacatta & Nero Marquina marble lobby,
//    gold floor numerals, LIFT A / LIFT B badges, checkered mosaic floor mat,
//    recessed soffit downlight trim, spider-glass shaft framing & clevis ties)
//  - Rainforest – Secret Garden Lift (fluted warm-oak LED pilasters with bronze
//    plinths/crowns, botanical nameplate, directory & travertine lobby mat)
//  - Centre Court Glass Lift (Old Wing terracotta-marble portal aligned cleanly
//    to deep granite surround, live LED, hall call panel, directory & stone mat)
//  - 1 Utama E Olive-Gold Lift Core (glossy olive-gold curtain-panel glass core
//    with champagne-bronze seam trims, KELUAR sign, flush 1UE directory plaque)
//  - Hi-DPI Live Red Dot-Matrix LED Floor Indicators (lobby transoms + cabs)
//  - Realistic Cab Interior Details (per-lift COP faceplate, DOSH/directory
//    plaque, transom LED, inner door architrave, CCTV/intercom dome, bronze-and-
//    stone floor medallion inlay, curved kick-skirting, handrail standoffs)
// ============================================================================

import { createFidelityCanvasTexture } from '../../graphics/fidelity/index.js';
import { fitFillText } from '../../graphics/textFit.js';

const FLOOR_CODES = ['LG', 'G', '1', '2', '3', '4', 'UR'];

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function toTexture(THREE, canvas, { srgb = true, repeatX = 1, repeatY = 1, isSignage = false } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  if (srgb && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  } else if (isSignage) {
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.userData = { ...(tex.userData || {}), isSignage: true };
  }
  tex.anisotropy = isSignage ? 8 : 4;
  tex.needsUpdate = true;
  return tex;
}

function cachedElevTex(THREE, key, w, h, drawFn, opts = {}) {
  return createFidelityCanvasTexture(THREE, `elev:${key}`, w, h, drawFn, {
    srgb: opts.srgb ?? true,
    isSignage: opts.isSignage ?? false,
    wrapS: opts.repeatX && opts.repeatX !== 1 ? THREE.RepeatWrapping : undefined,
    wrapT: opts.repeatY && opts.repeatY !== 1 ? THREE.RepeatWrapping : undefined,
    repeatX: opts.repeatX ?? 1,
    repeatY: opts.repeatY ?? 1
  });
}

function makeCalacattaMarbleTex(THREE) {
  return cachedElevTex(THREE, 'calacatta', 256, 256, (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#eef0f3');
    grad.addColorStop(0.5, '#e5e7eb');
    grad.addColorStop(1, '#edeff2');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    ctx.lineCap = 'round';
    for (let i = 0; i < 14; i++) {
      ctx.beginPath();
      let x = (i * 47) % w;
      let y = (i * 53) % h;
      ctx.moveTo(x, y);
      for (let s = 0; s < 5; s++) {
        x += 22 + ((i * 19 + s * 13) % 24) - 8;
        y += 24 + ((i * 29 + s * 17) % 20);
        ctx.lineTo(x, y);
      }
      ctx.strokeStyle = i % 3 === 0 ? 'rgba(130,138,148,0.22)' : 'rgba(165,172,182,0.16)';
      ctx.lineWidth = i % 4 === 0 ? 3.5 : 1.6;
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(120,126,134,0.28)';
    ctx.lineWidth = 1.5;
    for (const jy of [64, 128, 192]) {
      ctx.beginPath();
      ctx.moveTo(0, jy);
      ctx.lineTo(w, jy);
      ctx.stroke();
    }
  });
}

function makeNeroMarbleTex(THREE) {
  return cachedElevTex(THREE, 'nero', 256, 256, (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#181a1e');
    grad.addColorStop(0.5, '#111317');
    grad.addColorStop(1, '#1a1c20');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    ctx.lineCap = 'round';
    for (let i = 0; i < 12; i++) {
      ctx.beginPath();
      let x = (i * 53) % w;
      let y = (i * 41) % h;
      ctx.moveTo(x, y);
      for (let s = 0; s < 4; s++) {
        x += 28 + ((i * 23 + s * 11) % 20) - 6;
        y += 28 + ((i * 31 + s * 19) % 18);
        ctx.lineTo(x, y);
      }
      ctx.strokeStyle = i % 3 === 0 ? 'rgba(226,232,240,0.22)' : 'rgba(186,194,205,0.12)';
      ctx.lineWidth = i % 4 === 0 ? 2.2 : 1.1;
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 1;
    for (const jy of [85, 170]) {
      ctx.beginPath();
      ctx.moveTo(0, jy);
      ctx.lineTo(w, jy);
      ctx.stroke();
    }
  });
}

function makeCheckeredMosaicTex(THREE) {
  return cachedElevTex(
    THREE,
    'mosaic',
    256,
    256,
    (ctx, w, h) => {
      const n = 8;
      const step = w / n;
      const palette = ['#e8e5df', '#cfc9bf', '#a39f98', '#dedad2'];
      for (let r = 0; r < n; r++) {
        for (let col = 0; col < n; col++) {
          const idx = (r + col) % 2 === 0 ? ((r * 3 + col) % 2 === 0 ? 0 : 3) : ((r + col * 2) % 2 === 0 ? 1 : 2);
          ctx.fillStyle = palette[idx];
          ctx.fillRect(col * step, r * step, step, step);
          ctx.strokeStyle = 'rgba(90,88,84,0.25)';
          ctx.lineWidth = 1;
          ctx.strokeRect(col * step + 0.5, r * step + 0.5, step - 1, step - 1);
        }
      }
    },
    { repeatX: 2, repeatY: 3 }
  );
}

function makeLobbyStoneMatTex(THREE, key, baseHex, borderHex, inlayHex) {
  return cachedElevTex(THREE, `lobby-mat:${key}`, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 1;
    for (let i = 32; i < w; i += 32) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, h);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(w, i);
      ctx.stroke();
    }
    ctx.strokeStyle = borderHex;
    ctx.lineWidth = 12;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.strokeStyle = inlayHex;
    ctx.lineWidth = 3;
    ctx.strokeRect(24, 24, w - 48, h - 48);
  });
}

function makeOliveGoldGlassTex(THREE) {
  return cachedElevTex(THREE, 'olive-gold', 256, 256, (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#a6a852');
    grad.addColorStop(0.45, '#969848');
    grad.addColorStop(1, '#87893e');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    const sheen = ctx.createLinearGradient(0, 0, w, 100);
    sheen.addColorStop(0, 'rgba(255,255,235,0.18)');
    sheen.addColorStop(0.5, 'rgba(255,255,235,0.04)');
    sheen.addColorStop(1, 'rgba(0,0,0,0.06)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(60,62,28,0.45)';
    ctx.lineWidth = 2;
    for (const jy of [64, 128, 192]) {
      ctx.beginPath();
      ctx.moveTo(0, jy);
      ctx.lineTo(w, jy);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(128, 0);
    ctx.lineTo(128, h);
    ctx.stroke();
  });
}

function makeFlutedOakTex(THREE) {
  return cachedElevTex(THREE, 'fluted-oak', 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#5c3e26';
    ctx.fillRect(0, 0, w, h);
    const slats = 12;
    const sw = w / slats;
    for (let i = 0; i < slats; i++) {
      const x = i * sw;
      const g = ctx.createLinearGradient(x, 0, x + sw, 0);
      g.addColorStop(0, '#6a492e');
      g.addColorStop(0.35, '#8c6441');
      g.addColorStop(0.75, '#7a5535');
      g.addColorStop(1, '#3d2817');
      ctx.fillStyle = g;
      ctx.fillRect(x + 1, 0, sw - 2.5, h);
    }
  });
}

function makeKeluarSignTex(THREE) {
  return cachedElevTex(
    THREE,
    'keluar-hd',
    512,
    192,
    (ctx, w, h) => {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#0fa176');
      grad.addColorStop(1, '#097758');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = '#d1fae5';
      ctx.lineWidth = 8;
      ctx.strokeRect(10, 10, w - 20, h - 20);

      // Clean Bomba-style white doorway + running silhouette glyph on left
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(36, 38, 66, 116);
      ctx.fillStyle = '#0b8763';
      ctx.beginPath();
      ctx.arc(68, 62, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#0b8763';
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(68, 74);
      ctx.lineTo(62, 106);
      ctx.lineTo(84, 134);
      ctx.moveTo(62, 106);
      ctx.lineTo(48, 130);
      ctx.moveTo(54, 86);
      ctx.lineTo(84, 84);
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = '800 88px "Inter", "Segoe UI", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      fitFillText(ctx, 'KELUAR', w * 0.60, h * 0.53, w * 0.68, 36);
    },
    { isSignage: true }
  );
}

function makeLiftHeaderBadgeTex(THREE, label, { bg = '#181a20', fg = '#e8c96f', border = '#c6a24b' } = {}) {
  return cachedElevTex(
    THREE,
    `badge:${label}:${bg}:${fg}:${border}`,
    512,
    128,
    (ctx, w, h) => {
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = border;
      ctx.lineWidth = 6;
      ctx.strokeRect(6, 6, w - 12, h - 12);
      ctx.fillStyle = fg;
      ctx.font = '700 54px "Inter", "Segoe UI", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      fitFillText(ctx, label, w * 0.5, h * 0.53, w - 44, 20);
    },
    { isSignage: true }
  );
}

function makeFloorNumeralTex(THREE, label, { fg = '#c6a24b', bg = null, outline = null } = {}) {
  return cachedElevTex(
    THREE,
    `num:${label}:${fg}:${bg || 'none'}:${outline || 'none'}`,
    256,
    256,
    (ctx, w, h) => {
      if (bg) {
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);
      } else {
        ctx.clearRect(0, 0, w, h);
      }
      if (outline) {
        ctx.strokeStyle = outline;
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
      }
      ctx.fillStyle = fg;
      ctx.font =
        label.length > 1
          ? '800 124px "Inter", "Segoe UI", Arial, sans-serif'
          : '800 162px "Inter", "Segoe UI", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      fitFillText(ctx, label, w * 0.5, h * 0.53, w - 36, 48);
    },
    { isSignage: true }
  );
}

function makeHallCallTex(THREE, { hasUp = true, hasDown = true } = {}) {
  return cachedElevTex(
    THREE,
    `hall-hd:${hasUp ? 1 : 0}:${hasDown ? 1 : 0}`,
    128,
    256,
    (ctx, w, h) => {
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#dde2e9');
      grad.addColorStop(0.5, '#b6bec9');
      grad.addColorStop(1, '#d2d8e0');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Subtle brushed stainless horizontal grain
      ctx.fillStyle = 'rgba(255,255,255,0.12)';
      for (let y = 8; y < h - 8; y += 6) {
        ctx.fillRect(6, y, w - 12, 1);
      }

      ctx.strokeStyle = '#526072';
      ctx.lineWidth = 4;
      ctx.strokeRect(4, 4, w - 8, h - 8);

      // Malaysian Bomba red fire-safety notice plate
      ctx.fillStyle = '#991b1b';
      ctx.fillRect(12, 12, w - 24, 28);
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 9px "Inter", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      fitFillText(ctx, 'IN CASE OF FIRE', w * 0.5, 21, w - 30, 7);
      fitFillText(ctx, 'DO NOT USE LIFT', w * 0.5, 32, w - 30, 7);

      const drawBtn = (cy, isUp) => {
        // Metallic outer bezel
        ctx.beginPath();
        ctx.arc(w * 0.5, cy, 24, 0, Math.PI * 2);
        ctx.fillStyle = '#475569';
        ctx.fill();
        // Dark tactile core with warm LED halo ring
        ctx.beginPath();
        ctx.arc(w * 0.5, cy, 20, 0, Math.PI * 2);
        ctx.fillStyle = '#182230';
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#fbbf24';
        ctx.stroke();
        // Direction chevron
        ctx.beginPath();
        if (isUp) {
          ctx.moveTo(w * 0.5, cy - 10);
          ctx.lineTo(w * 0.5 + 11, cy + 7);
          ctx.lineTo(w * 0.5 - 11, cy + 7);
        } else {
          ctx.moveTo(w * 0.5, cy + 10);
          ctx.lineTo(w * 0.5 + 11, cy - 7);
          ctx.lineTo(w * 0.5 - 11, cy - 7);
        }
        ctx.closePath();
        ctx.fillStyle = '#fde68a';
        ctx.fill();

        // Tactile Braille dots beside call button
        ctx.fillStyle = '#334155';
        for (const dy of [-5, 0, 5]) {
          ctx.beginPath();
          ctx.arc(18, cy + dy, 1.6, 0, Math.PI * 2);
          ctx.fill();
        }
      };
      if (hasUp) drawBtn(96, true);
      if (hasDown) drawBtn(160, false);

      // Key switch cylinder + engraved 1 UTAMA mark
      ctx.beginPath();
      ctx.arc(w * 0.5, 206, 7, 0, Math.PI * 2);
      ctx.fillStyle = '#64748b';
      ctx.fill();
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(w * 0.5 - 1.5, 202, 3, 8);

      ctx.fillStyle = '#1e293b';
      ctx.font = '700 11px "Inter", Arial, sans-serif';
      ctx.textAlign = 'center';
      fitFillText(ctx, '1 UTAMA', w * 0.5, 234, w - 24, 8);
    },
    { isSignage: true }
  );
}

// Shared Wing Directory Plaque (1 cached Hi-DPI signage texture per wing)
function makeWingDirectoryPlaqueTex(THREE, title, accentHex, rows) {
  return cachedElevTex(
    THREE,
    `wing-dir-hd:${title}:${accentHex}`,
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = '#15181e';
      ctx.fillRect(0, 0, w, h);

      // Wing-accent header band
      ctx.fillStyle = accentHex;
      ctx.fillRect(0, 0, w, 38);
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 15px "Inter", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      fitFillText(ctx, title, w * 0.5, 20, w - 20, 10);

      // Gold hairline divider beneath header
      ctx.fillStyle = '#c6a24b';
      ctx.fillRect(0, 38, w, 2);

      const footerH = 18;
      const bodyTop = 44;
      const rowH = Math.floor((h - bodyTop - footerH - 4) / rows.length);
      rows.forEach((row, i) => {
        const ry = bodyTop + i * rowH;
        const cy = ry + rowH * 0.5;
        // Subtle pill badge behind floor code
        ctx.fillStyle = 'rgba(198,162,75,0.16)';
        ctx.fillRect(12, ry + 3, 34, rowH - 6);
        ctx.fillStyle = '#fde68a';
        ctx.font = '700 13px "Inter", Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        fitFillText(ctx, row.code, 29, cy, 30, 9);

        ctx.fillStyle = '#eef2f6';
        ctx.font = '500 11px "Inter", Arial, sans-serif';
        ctx.textAlign = 'left';
        fitFillText(ctx, row.desc, 54, cy, w - 66, 8);

        if (i < rows.length - 1) {
          ctx.fillStyle = 'rgba(255,255,255,0.10)';
          ctx.fillRect(12, ry + rowH - 1, w - 24, 1);
        }
      });

      ctx.fillStyle = '#0e1015';
      ctx.fillRect(4, h - footerH - 2, w - 8, footerH);
      ctx.fillStyle = '#94a3b8';
      ctx.font = '600 9px "Inter", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      fitFillText(ctx, '1 UTAMA SHOPPING CENTRE', w * 0.5, h - footerH * 0.5 - 2, w - 24, 7);

      ctx.strokeStyle = '#c6a24b';
      ctx.lineWidth = 4;
      ctx.strokeRect(2, 2, w - 4, h - 4);
    },
    { isSignage: true }
  );
}

function makeCabCopFaceplateTex(THREE, minFloor, maxFloor) {
  return cachedElevTex(
    THREE,
    `cop-hd:${minFloor}:${maxFloor}`,
    128,
    256,
    (ctx, w, h) => {
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#d5dbe3');
      grad.addColorStop(0.5, '#adb6c2');
      grad.addColorStop(1, '#cbd2dc');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = '#526072';
      ctx.lineWidth = 3;
      ctx.strokeRect(2, 2, w - 4, h - 4);

      // Recessed dark-glass indicator window at top (live LED sits right over this!)
      ctx.fillStyle = '#0c0e13';
      ctx.fillRect(14, 10, w - 28, 36);
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 2;
      ctx.strokeRect(14, 10, w - 28, 36);

      // Floor selector button matrix (exact served range [minFloor..maxFloor])
      const floors = [];
      for (let f = maxFloor; f >= minFloor; f--) {
        floors.push({ idx: f, code: FLOOR_CODES[f] || String(f) });
      }
      floors.forEach((entry, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const bx = col === 0 ? 38 : 90;
        const by = 68 + row * 27;
        const isGround = entry.idx === 1;
        ctx.beginPath();
        ctx.arc(bx, by, 11, 0, Math.PI * 2);
        ctx.fillStyle = '#18212f';
        ctx.fill();
        ctx.lineWidth = isGround ? 2.8 : 2;
        ctx.strokeStyle = isGround ? '#4ade80' : '#fde68a';
        ctx.stroke();
        ctx.fillStyle = '#f8fafc';
        ctx.font = '700 9px "Inter", Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        fitFillText(ctx, entry.code, bx, by + 0.5, 18, 7);
      });

      // Door Open (<|>) & Door Close (>|<) utility buttons
      const utilY = 186;
      for (const [bx, sym] of [
        [38, '◄|►'],
        [90, '►|◄']
      ]) {
        ctx.beginPath();
        ctx.arc(bx, utilY, 10, 0, Math.PI * 2);
        ctx.fillStyle = '#1e293b';
        ctx.fill();
        ctx.lineWidth = 1.8;
        ctx.strokeStyle = '#cbd5e1';
        ctx.stroke();
        ctx.fillStyle = '#e2e8f0';
        ctx.font = '700 7px Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        fitFillText(ctx, sym, bx, utilY + 0.5, 16, 6);
      }

      // Emergency yellow alarm bell + intercom speaker grille
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(38, 214, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1e293b';
      ctx.font = '700 9px Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('!', 38, 214.5);

      ctx.fillStyle = '#334155';
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 4; c++) {
          ctx.fillRect(74 + c * 7, 207 + r * 6, 4, 3);
        }
      }

      ctx.fillStyle = '#1e293b';
      ctx.font = '700 8px "Inter", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      fitFillText(ctx, '1 UTAMA • 1600 KG • 24P', w * 0.5, 242, w - 16, 6);
    },
    { isSignage: true }
  );
}

function makeCabCapacityPlaqueTex(THREE, liftName, rows) {
  return cachedElevTex(
    THREE,
    `cap-hd:${liftName}`,
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = '#181a20';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#d4af45';
      ctx.lineWidth = 4;
      ctx.strokeRect(4, 4, w - 8, h - 8);
      ctx.strokeStyle = 'rgba(212,175,69,0.35)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(10, 10, w - 20, h - 20);

      ctx.fillStyle = '#d4af45';
      ctx.font = '700 13px "Inter", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      fitFillText(ctx, '1 UTAMA SHOPPING CENTRE', w * 0.5, 26, w - 28, 9);

      ctx.fillStyle = '#fde68a';
      ctx.font = '700 11px "Inter", Arial, sans-serif';
      fitFillText(ctx, 'MAX 24 PERSONS • 1600 KG • DOSH', w * 0.5, 45, w - 28, 8);

      ctx.fillStyle = 'rgba(212,175,69,0.45)';
      ctx.fillRect(18, 56, w - 36, 1.5);

      const step = Math.min(23, Math.floor(164 / Math.max(1, rows.length)));
      rows.forEach((r, idx) => {
        const y = 72 + idx * step;
        ctx.fillStyle = '#fbbf24';
        ctx.font = '700 11px "Inter", Arial, sans-serif';
        ctx.textAlign = 'left';
        fitFillText(ctx, r.code, 18, y, 30, 8);
        ctx.fillStyle = '#e2e8f0';
        ctx.font = '500 10px "Inter", Arial, sans-serif';
        fitFillText(ctx, r.desc, 54, y, w - 70, 8);
      });

      ctx.fillStyle = '#94a3b8';
      ctx.font = '600 9px "Inter", Arial, sans-serif';
      ctx.textAlign = 'center';
      fitFillText(ctx, 'CCTV IN OPERATION • NO SMOKING', w * 0.5, h - 18, w - 28, 7);
    },
    { isSignage: true }
  );
}

function makeCabFloorMedallionTex(THREE) {
  return cachedElevTex(THREE, 'cab-floor-hd', 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#ddd3c4';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#7c5d32';
    ctx.lineWidth = 8;
    ctx.strokeRect(14, 14, w - 28, h - 28);
    ctx.strokeStyle = '#3f3830';
    ctx.lineWidth = 4;
    ctx.strokeRect(26, 26, w - 52, h - 52);

    ctx.beginPath();
    ctx.moveTo(128, 48);
    ctx.lineTo(208, 128);
    ctx.lineTo(128, 208);
    ctx.lineTo(48, 128);
    ctx.closePath();
    ctx.fillStyle = '#c8baa4';
    ctx.fill();
    ctx.strokeStyle = '#8b6a3a';
    ctx.lineWidth = 4;
    ctx.stroke();

    // Inner bronze compass medallion ring
    ctx.beginPath();
    ctx.arc(128, 128, 34, 0, Math.PI * 2);
    ctx.fillStyle = '#d8cdbc';
    ctx.fill();
    ctx.strokeStyle = '#9a7840';
    ctx.lineWidth = 3;
    ctx.stroke();
  });
}

// Live Hi-DPI Red Dot-Matrix LED Floor Indicator (256x128 canvas per elevator, redrawn only on floor/dir change)
function createLiveLedIndicator(THREE) {
  const canvas = makeCanvas(256, 128);
  const ctx = canvas.getContext('2d');
  const tex = toTexture(THREE, canvas, { isSignage: true });
  let lastKey = '';

  function redraw(floorIdx, dir) {
    const key = `${floorIdx}:${dir}`;
    if (key === lastKey) return;
    lastKey = key;

    ctx.fillStyle = '#09090b';
    ctx.fillRect(0, 0, 256, 128);

    // Subtle unlit LED matrix background grid
    ctx.fillStyle = 'rgba(90,22,22,0.32)';
    for (let y = 10; y < 120; y += 10) {
      for (let x = 10; x < 248; x += 10) {
        ctx.fillRect(x, y, 4, 4);
      }
    }

    // Glowing red dot-matrix direction chevron
    ctx.fillStyle = '#ff3b30';
    ctx.shadowColor = '#ff2d20';
    ctx.shadowBlur = 14;
    if (dir > 0) {
      ctx.beginPath();
      ctx.moveTo(56, 30);
      ctx.lineTo(88, 88);
      ctx.lineTo(24, 88);
      ctx.closePath();
      ctx.fill();
    } else if (dir < 0) {
      ctx.beginPath();
      ctx.moveTo(56, 98);
      ctx.lineTo(88, 40);
      ctx.lineTo(24, 40);
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.arc(56, 64, 12, 0, Math.PI * 2);
      ctx.fill();
    }

    // Glowing red dot-matrix floor code
    const code = FLOOR_CODES[floorIdx] || 'G';
    ctx.font = code.length > 1 ? '800 68px "Courier New", monospace' : '800 80px "Courier New", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, code, 168, 68, 128, 36);
    ctx.shadowBlur = 0;

    // Fine scanline/dot-matrix mask for authentic LED look
    ctx.fillStyle = 'rgba(9,9,11,0.22)';
    for (let y = 0; y < 128; y += 6) {
      ctx.fillRect(0, y, 256, 1.5);
    }

    ctx.strokeStyle = '#27272a';
    ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, 250, 122);
    tex.needsUpdate = true;
  }

  redraw(1, 0);
  const mat = new THREE.MeshBasicMaterial({ map: tex });
  return { mat, redraw };
}

export function build(ctx) {
  const { THREE, FLOORS, ELEVATORS, traversal, group } = ctx;
  const animatedObjects = [];
  const liveIndicators = [];

  const addStatic = (mesh) => {
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    group.add(mesh);
    return mesh;
  };

  // Shared PBR Materials
  const calacattaMat = new THREE.MeshStandardMaterial({
    map: makeCalacattaMarbleTex(THREE),
    roughness: 0.24,
    metalness: 0.05,
    envMapIntensity: 0.9
  });
  const neroMarbleMat = new THREE.MeshStandardMaterial({
    map: makeNeroMarbleTex(THREE),
    roughness: 0.2,
    metalness: 0.08,
    envMapIntensity: 1.0
  });
  const mosaicFloorMat = new THREE.MeshStandardMaterial({
    map: makeCheckeredMosaicTex(THREE),
    roughness: 0.28,
    metalness: 0.04,
    envMapIntensity: 0.7
  });
  const rfLobbyFloorMat = new THREE.MeshStandardMaterial({
    map: makeLobbyStoneMatTex(THREE, 'rf', '#dfd5c3', '#6b4f34', '#c6a24b'),
    roughness: 0.3,
    metalness: 0.04
  });
  const owLobbyFloorMat = new THREE.MeshStandardMaterial({
    map: makeLobbyStoneMatTex(THREE, 'ow', '#e6dfd1', '#9b3b2e', '#c6a24b'),
    roughness: 0.28,
    metalness: 0.05
  });
  const ueLobbyFloorMat = new THREE.MeshStandardMaterial({
    map: makeLobbyStoneMatTex(THREE, 'ue', '#33373f', '#8e9044', '#c6a24b'),
    roughness: 0.32,
    metalness: 0.08
  });
  const oliveGoldGlassMat = new THREE.MeshStandardMaterial({
    map: makeOliveGoldGlassTex(THREE),
    roughness: 0.14,
    metalness: 0.12,
    envMapIntensity: 1.2
  });
  const limeOliveInnerMat = new THREE.MeshStandardMaterial({
    color: '#b5b854',
    roughness: 0.3,
    metalness: 0.06,
    envMapIntensity: 0.7
  });
  const flutedOakMat = new THREE.MeshStandardMaterial({
    map: makeFlutedOakTex(THREE),
    roughness: 0.45,
    metalness: 0.05
  });
  const terracottaMat = new THREE.MeshStandardMaterial({
    color: '#b3452c',
    roughness: 0.36,
    metalness: 0.06
  });
  const ivoryMarbleMat = new THREE.MeshStandardMaterial({
    color: '#ebe4d5',
    roughness: 0.26,
    metalness: 0.05
  });
  const stainlessMat = new THREE.MeshStandardMaterial({
    color: '#cfd6df',
    roughness: 0.22,
    metalness: 0.88,
    envMapIntensity: 1.15
  });
  const darkBezelMat = new THREE.MeshStandardMaterial({
    color: '#181a20',
    roughness: 0.32,
    metalness: 0.55
  });
  const brushedGoldMat = new THREE.MeshStandardMaterial({
    color: '#cca648',
    roughness: 0.24,
    metalness: 0.86,
    envMapIntensity: 1.15
  });
  const bronzePlinthMat = new THREE.MeshStandardMaterial({
    color: '#6b5336',
    roughness: 0.3,
    metalness: 0.76,
    envMapIntensity: 1.0
  });
  const warmLedStripMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(1.12, 0.98, 0.74)
  });
  const keluarMat = new THREE.MeshBasicMaterial({
    map: makeKeluarSignTex(THREE)
  });
  const hallCallBothMat = new THREE.MeshStandardMaterial({
    map: makeHallCallTex(THREE, { hasUp: true, hasDown: true }),
    roughness: 0.26,
    metalness: 0.72
  });
  const hallCallUpMat = new THREE.MeshStandardMaterial({
    map: makeHallCallTex(THREE, { hasUp: true, hasDown: false }),
    roughness: 0.26,
    metalness: 0.72
  });
  const hallCallDownMat = new THREE.MeshStandardMaterial({
    map: makeHallCallTex(THREE, { hasUp: false, hasDown: true }),
    roughness: 0.26,
    metalness: 0.72
  });
  const cabFloorInlayMat = new THREE.MeshStandardMaterial({
    map: makeCabFloorMedallionTex(THREE),
    roughness: 0.3,
    metalness: 0.06
  });

  // Shared Geometries
  const ledHousingGeo = new THREE.BoxGeometry(0.05, 0.21, 0.56);
  const ledFaceGeo = new THREE.PlaneGeometry(0.46, 0.16);
  const hallPlateGeo = new THREE.BoxGeometry(0.032, 0.44, 0.17);
  const hallFaceGeo = new THREE.PlaneGeometry(0.155, 0.41);
  const keluarBoxGeo = new THREE.BoxGeometry(0.06, 0.19, 0.48);
  const keluarFaceGeo = new THREE.PlaneGeometry(0.44, 0.16);
  const spiderArmGeo = new THREE.BoxGeometry(0.14, 0.035, 0.035);
  const spiderBoltGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.06, 8);
  const trimJambGeo = new THREE.BoxGeometry(0.05, 2.86, 0.07);
  const dirFrameGeo = new THREE.BoxGeometry(0.04, 1.08, 0.74);
  const dirPlaqueGeo = new THREE.PlaneGeometry(0.68, 1.02);
  const thresholdPlateGeoCache = new Map();
  const trimHeaderGeoCache = new Map();
  const midRingGeoCache = new Map();
  const crownRingGeoCache = new Map();
  const pitCollarGeoCache = new Map();

  const getCachedGeo = (map, key, factory) => {
    if (!map.has(key)) map.set(key, factory());
    return map.get(key);
  };

  // Wing directory row definitions (aligned with 2025 official 1 Utama directory)
  const OVAL_ROWS = [
    { fIdx: 6, code: 'UR', desc: 'Secret Garden • ASCARO' },
    { fIdx: 5, code: '4F', desc: 'GSC Cinema • Camp5' },
    { fIdx: 4, code: '3F', desc: 'The Ledge • XZQT' },
    { fIdx: 3, code: '2F', desc: 'Nike • Pop Mart • Machines' },
    { fIdx: 2, code: '1F', desc: 'Samsonite • Breo • Padini' },
    { fIdx: 1, code: 'G', desc: 'Zara • LUXE G • Parkson' },
    { fIdx: 0, code: 'LG', desc: 'Jaya Grocer • Daiso • Oval' }
  ];
  const RF_ROWS = [
    { fIdx: 6, code: 'UR', desc: 'Secret Garden Rooftop' },
    { fIdx: 5, code: '4F', desc: 'Wangsa Bowl • GSC' },
    { fIdx: 4, code: '3F', desc: 'The Ledge Art Gallery' },
    { fIdx: 3, code: '2F', desc: 'Rainbow Bridge • Food' },
    { fIdx: 2, code: '1F', desc: 'Highstreet • Decathlon' },
    { fIdx: 1, code: 'G', desc: 'Rainforest • Koi Pond' },
    { fIdx: 0, code: 'LG', desc: 'Rainforest Lower • Dining' }
  ];
  const OW_ROWS = [
    { fIdx: 4, code: '3F', desc: 'TGV Cinemas • IMAX' },
    { fIdx: 3, code: '2F', desc: 'Toys"R"Us • Customer Service' },
    { fIdx: 2, code: '1F', desc: 'AEON • Nitori • Wellness' },
    { fIdx: 1, code: 'G', desc: 'Centre Court • Uniqlo' },
    { fIdx: 0, code: 'LG', desc: 'AEON Supermarket • Food' }
  ];
  const UE_ROWS = [
    { fIdx: 4, code: '3F', desc: 'Sky Water • NextGen' },
    { fIdx: 3, code: '2F', desc: 'PJPAC • Saranghae • WindLab' },
    { fIdx: 2, code: '1F', desc: 'District K • Little Palette' },
    { fIdx: 1, code: 'G', desc: 'MRT Pintu B • SportsDirect' },
    { fIdx: 0, code: 'LG', desc: 'E-Street • FlowRider' }
  ];

  // Shared wing directory materials (1 per bank instead of duplicating per floor)
  const ovalDirMat = new THREE.MeshBasicMaterial({
    map: makeWingDirectoryPlaqueTex(THREE, 'OVAL PANORAMIC LIFTS', '#8e9638', OVAL_ROWS)
  });
  const rfDirMat = new THREE.MeshBasicMaterial({
    map: makeWingDirectoryPlaqueTex(THREE, 'RAINFOREST • GARDEN', '#2e5b43', RF_ROWS)
  });
  const owDirMat = new THREE.MeshBasicMaterial({
    map: makeWingDirectoryPlaqueTex(THREE, 'CENTRE COURT LIFT', '#9b3b2e', OW_ROWS)
  });
  const ueDirMat = new THREE.MeshBasicMaterial({
    map: makeWingDirectoryPlaqueTex(THREE, '1 UTAMA E • LIFT CORE', '#7d2038', UE_ROWS)
  });

  // Helper: attach live LED indicator, hall call panel, door architrave & tactile sill at every served floor
  const elevatorLedMap = new Map();
  const instances = Array.isArray(traversal?.elevatorInstances) ? traversal.elevatorInstances : [];

  for (const cfg of ELEVATORS) {
    const led = createLiveLedIndicator(THREE);
    elevatorLedMap.set(cfg.id, led);
    const inst = instances.find((e) => e.id === cfg.id);
    if (inst) {
      liveIndicators.push({ lift: inst, led });
    }

    const isOldWing = cfg.id === 'oldwing-lift';
    const doorX = cfg.x + cfg.doorDir * (cfg.cabWidth * 0.5);
    const faceRotY = cfg.doorDir > 0 ? Math.PI / 2 : -Math.PI / 2;

    // Align portal fixtures cleanly to the front face of traversalSystems.js's portal surround
    // (Old Wing granite portal is 0.42m deep shifted by -0.08m -> front at doorX - 0.29..-0.37)
    const ledXOff = isOldWing ? 0.345 : 0.155;
    const ledYOff = isOldWing ? 3.05 : 3.01;
    const callXOff = isOldWing ? 0.378 : 0.192;
    const trimXOff = isOldWing ? 0.295 : 0.125;

    const innerHalfW = cfg.cabDepth * 0.27;
    const trimHeaderGeo = getCachedGeo(
      trimHeaderGeoCache,
      cfg.cabDepth,
      () => new THREE.BoxGeometry(0.05, 0.07, innerHalfW * 2 + 0.14)
    );
    const thresholdGeo = getCachedGeo(
      thresholdPlateGeoCache,
      cfg.cabDepth,
      () => new THREE.BoxGeometry(0.24, 0.012, innerHalfW * 2 + 0.10)
    );

    for (let f = cfg.minFloor; f <= cfg.maxFloor; f++) {
      const fy = FLOORS[f].y;

      // 1. Live Red Dot-Matrix LED Floor Indicator above doorway transom (cleanly covers generic cyan bar)
      const ledBox = new THREE.Mesh(ledHousingGeo, darkBezelMat);
      ledBox.position.set(doorX + cfg.doorDir * ledXOff, fy + ledYOff, cfg.z);
      addStatic(ledBox);

      const ledFace = new THREE.Mesh(ledFaceGeo, led.mat);
      ledFace.position.set(doorX + cfg.doorDir * (ledXOff + 0.028), fy + ledYOff, cfg.z);
      ledFace.rotation.y = faceRotY;
      addStatic(ledFace);

      // 2. Upgraded Brushed-Stainless Hall Call Button Panel (cleanly covers generic cyan call button)
      const callMat =
        f === cfg.minFloor ? hallCallUpMat : f === cfg.maxFloor ? hallCallDownMat : hallCallBothMat;
      const callX = doorX + cfg.doorDir * callXOff;
      const callZ = cfg.z + cfg.cabDepth * 0.56;

      const callPlate = new THREE.Mesh(hallPlateGeo, stainlessMat);
      callPlate.position.set(callX, fy + 1.18, callZ);
      addStatic(callPlate);

      const callFace = new THREE.Mesh(hallFaceGeo, callMat);
      callFace.position.set(callX + cfg.doorDir * 0.019, fy + 1.18, callZ);
      callFace.rotation.y = faceRotY;
      addStatic(callFace);

      // 3. Crisp Brushed-Steel Door Architrave Trim framing the doorway opening
      for (const zS of [-1, 1]) {
        const trimJamb = new THREE.Mesh(trimJambGeo, stainlessMat);
        trimJamb.position.set(doorX + cfg.doorDir * trimXOff, fy + 1.43, cfg.z + zS * (innerHalfW + 0.035));
        addStatic(trimJamb);
      }
      const trimHeader = new THREE.Mesh(trimHeaderGeo, stainlessMat);
      trimHeader.position.set(doorX + cfg.doorDir * trimXOff, fy + 2.84, cfg.z);
      addStatic(trimHeader);

      // 4. Flush Machined-Steel Landing Threshold Plate at doorway floor edge
      const sillPlate = new THREE.Mesh(thresholdGeo, stainlessMat);
      sillPlate.position.set(doorX + cfg.doorDir * (isOldWing ? 0.22 : 0.10), fy + 0.009, cfg.z);
      addStatic(sillPlate);
    }

    // 5. Panoramic Glass Shaft Spider-Glass Structural Framing (for all panoramic shafts except 1UE enclosed core)
    if (cfg.id !== '1ue-olive-lift') {
      const bubbleDir = -cfg.doorDir;
      const shaftRadius = cfg.cabDepth * 0.525;
      const shaftArcCenterX = cfg.x + bubbleDir * 0.02;
      const minY = FLOORS[cfg.minFloor].y;
      const maxY = FLOORS[cfg.maxFloor].y;

      const midRingGeo = getCachedGeo(
        midRingGeoCache,
        shaftRadius,
        () => new THREE.TorusGeometry(shaftRadius + 0.02, 0.024, 6, 28, Math.PI)
      );
      const crownRingGeo = getCachedGeo(
        crownRingGeoCache,
        cfg.cabWidth,
        () => new THREE.TorusGeometry(cfg.cabWidth * 0.61, 0.036, 8, 32)
      );
      const pitCollarGeo = getCachedGeo(
        pitCollarGeoCache,
        shaftRadius,
        () => new THREE.TorusGeometry(shaftRadius + 0.02, 0.035, 6, 28, Math.PI)
      );

      for (let f = cfg.minFloor; f <= cfg.maxFloor; f++) {
        const fy = FLOORS[f].y;
        const isOvalGf = f === 1 && (cfg.id === 'oval-lift-north' || cfg.id === 'oval-lift-south');
        // Mid-story intermediate spider-glass horizontal glazing tie ring & 4-point spider fittings
        // (Kept ultra-clean frameless on GF Oval panoramic lifts so POV-32 Parkson Elite portal shines cleanly!)
        if (f < cfg.maxFloor && !isOvalGf) {
          const midY = fy + 2.95;
          const midRing = new THREE.Mesh(midRingGeo, stainlessMat);
          midRing.rotation.x = Math.PI / 2;
          midRing.rotation.z = bubbleDir > 0 ? -Math.PI / 2 : Math.PI / 2;
          midRing.position.set(shaftArcCenterX, midY, cfg.z);
          addStatic(midRing);

          for (const ang of [-Math.PI * 0.34, -Math.PI * 0.12, Math.PI * 0.12, Math.PI * 0.34]) {
            const sx = shaftArcCenterX + bubbleDir * Math.cos(ang) * (shaftRadius + 0.045);
            const sz = cfg.z + Math.sin(ang) * (shaftRadius + 0.045);
            const arm = new THREE.Mesh(spiderArmGeo, stainlessMat);
            arm.position.set(sx, midY, sz);
            arm.rotation.y = -bubbleDir * ang + Math.PI / 2;
            const bolt = new THREE.Mesh(spiderBoltGeo, brushedGoldMat);
            bolt.rotation.z = Math.PI / 2;
            bolt.position.set(sx + bubbleDir * Math.cos(ang) * 0.02, midY, sz + Math.sin(ang) * 0.02);
            bolt.rotation.y = -bubbleDir * ang;
            addStatic(arm);
            addStatic(bolt);
          }
        }
      }

      // Illuminated brushed-gold hoistway crown beacon ring
      const crownRing = new THREE.Mesh(crownRingGeo, warmLedStripMat);
      crownRing.rotation.x = Math.PI / 2;
      crownRing.position.set(cfg.x, maxY + 4.38, cfg.z);
      addStatic(crownRing);

      // Pit stainless skirt collar at minY
      const pitCollar = new THREE.Mesh(pitCollarGeo, stainlessMat);
      pitCollar.rotation.x = Math.PI / 2;
      pitCollar.rotation.z = bubbleDir > 0 ? -Math.PI / 2 : Math.PI / 2;
      pitCollar.position.set(shaftArcCenterX, minY + 0.04, cfg.z);
      addStatic(pitCollar);
    }
  }

  // ==========================================================================
  // A. OVAL PANORAMIC GLASS LIFTS A & B — LUXURY MARBLE LOBBY (LG .. UR)
  // Coordinates: x=160.2, z=-2.2 (North) & z=+2.2 (South), doorX=161.6, doorDir=+1
  // ==========================================================================
  {
    const doorX = 161.6;
    const centerPierGeo = new THREE.BoxGeometry(0.24, 4.15, 1.46);
    const pierGoldTrimGeo = new THREE.BoxGeometry(0.04, 4.15, 0.045);
    const neroJambGeo = new THREE.BoxGeometry(0.16, 3.85, 0.56);
    const neroOuterGoldGeo = new THREE.BoxGeometry(0.035, 3.85, 0.035);
    const neroHeaderGeo = new THREE.BoxGeometry(0.16, 0.68, 2.94);
    const neroGoldInlayGeo = new THREE.BoxGeometry(0.025, 0.032, 2.86);
    const numeralPlaneGeo = new THREE.PlaneGeometry(0.72, 0.72);
    const mosaicApronGeo = new THREE.PlaneGeometry(2.55, 7.6);
    const liftBadgeGeo = new THREE.PlaneGeometry(0.62, 0.16);
    const tieBeamGeo = new THREE.CylinderGeometry(0.032, 0.032, 1.5, 8);
    const tieCollarGeo = new THREE.CylinderGeometry(0.052, 0.052, 0.08, 8);
    const soffitRingGeo = new THREE.CylinderGeometry(0.075, 0.075, 0.018, 12);
    const soffitBulbGeo = new THREE.CylinderGeometry(0.052, 0.052, 0.02, 12);

    const gfCenterSpineGeo = new THREE.BoxGeometry(0.14, 3.45, 0.56);
    const gfSpineTrimGeo = new THREE.BoxGeometry(0.04, 3.45, 0.04);
    const gfSlimJambGeo = new THREE.BoxGeometry(0.10, 3.15, 0.14);
    const gfSlimHeaderGeo = new THREE.BoxGeometry(0.10, 0.22, 2.72);
    const gfTransomGlassGeo = new THREE.PlaneGeometry(2.68, 1.35);
    const gfNumPlaneGeo = new THREE.PlaneGeometry(0.46, 0.46);
    const gfDirFrameGeo = new THREE.BoxGeometry(0.03, 0.92, 0.48);
    const gfDirFaceGeo = new THREE.PlaneGeometry(0.44, 0.86);
    const gfTransomGlassMat = new THREE.MeshStandardMaterial({
      color: '#e8f4fc',
      roughness: 0.08,
      metalness: 0.14,
      transparent: true,
      opacity: 0.18,
      depthWrite: false
    });

    const liftABadgeMat = new THREE.MeshBasicMaterial({
      map: makeLiftHeaderBadgeTex(THREE, 'LIFT A', { bg: '#15181e', fg: '#e8c96f', border: '#c6a24b' })
    });
    const liftBBadgeMat = new THREE.MeshBasicMaterial({
      map: makeLiftHeaderBadgeTex(THREE, 'LIFT B', { bg: '#15181e', fg: '#e8c96f', border: '#c6a24b' })
    });

    for (let f = 0; f <= 6; f++) {
      const fy = FLOORS[f].y;
      const isRoof = f === 6;

      if (f === 1) {
        // GF LUXE / Oval Panoramic Glass Lobby (POV-32): Ultra-slim champagne-gold & transparent spider-glass
        // framing instead of thick opaque marble piers so Parkson Elite's full double-bay portal shines cleanly!
        const spine = new THREE.Mesh(gfCenterSpineGeo, calacattaMat);
        spine.position.set(doorX + 0.04, fy + 1.725, 0);
        addStatic(spine);

        for (const zS of [-0.29, 0.29]) {
          const trim = new THREE.Mesh(gfSpineTrimGeo, brushedGoldMat);
          trim.position.set(doorX + 0.11, fy + 1.725, zS);
          addStatic(trim);
        }

        const numMat = new THREE.MeshBasicMaterial({
          map: makeFloorNumeralTex(THREE, FLOOR_CODES[f], { fg: '#c8a248' }),
          transparent: true
        });
        const numMesh = new THREE.Mesh(gfNumPlaneGeo, numMat);
        numMesh.position.set(doorX + 0.125, fy + 2.48, 0);
        numMesh.rotation.y = Math.PI / 2;
        addStatic(numMesh);

        const dirFrame = new THREE.Mesh(gfDirFrameGeo, brushedGoldMat);
        dirFrame.position.set(doorX + 0.122, fy + 1.48, 0);
        const dirFace = new THREE.Mesh(gfDirFaceGeo, ovalDirMat);
        dirFace.position.set(doorX + 0.142, fy + 1.48, 0);
        dirFace.rotation.y = Math.PI / 2;
        addStatic(dirFrame);
        addStatic(dirFace);

        for (const [zCenter, badgeMat] of [
          [-2.2, liftABadgeMat],
          [2.2, liftBBadgeMat]
        ]) {
          const slimTop = new THREE.Mesh(gfSlimHeaderGeo, brushedGoldMat);
          slimTop.position.set(doorX + 0.05, fy + 3.24, zCenter);
          addStatic(slimTop);

          const badge = new THREE.Mesh(liftBadgeGeo, badgeMat);
          badge.position.set(doorX + 0.106, fy + 3.24, zCenter);
          badge.rotation.y = Math.PI / 2;
          addStatic(badge);

          const upperGlass = new THREE.Mesh(gfTransomGlassGeo, gfTransomGlassMat);
          upperGlass.rotation.y = Math.PI / 2;
          upperGlass.position.set(doorX + 0.05, fy + 4.02, zCenter);
          addStatic(upperGlass);

          for (const zOff of [-1.29, 1.29]) {
            const slimJamb = new THREE.Mesh(gfSlimJambGeo, brushedGoldMat);
            slimJamb.position.set(doorX + 0.05, fy + 1.575, zCenter + zOff);
            addStatic(slimJamb);
          }
        }

        // Architectural warm-ivory plaster & champagne-gold perimeter ceiling fascia collar framing the exact
        // 1F slab lift cutout (rectPath 158.7..161.8, z=-3.9..+3.9) so no raw ceiling hole shows in POV-32!
        const collarY = fy + 5.38;
        const goldRevealY = fy + 5.22;
        const ledCoveY = fy + 5.31;
        const collarWEGeo = new THREE.BoxGeometry(0.24, 0.28, 8.28);
        const collarNSGeo = new THREE.BoxGeometry(3.10, 0.28, 0.24);
        for (const cx of [158.58, 161.92]) {
          const bar = new THREE.Mesh(collarWEGeo, ivoryMarbleMat);
          bar.position.set(cx, collarY, 0);
          addStatic(bar);
        }
        for (const cz of [-4.02, 4.02]) {
          const bar = new THREE.Mesh(collarNSGeo, ivoryMarbleMat);
          bar.position.set(160.25, collarY, cz);
          addStatic(bar);
        }
        const goldWEGeo = new THREE.BoxGeometry(0.06, 0.045, 7.92);
        const goldNSGeo = new THREE.BoxGeometry(3.10, 0.045, 0.06);
        for (const gx of [158.67, 161.83]) {
          const gStrip = new THREE.Mesh(goldWEGeo, brushedGoldMat);
          gStrip.position.set(gx, goldRevealY, 0);
          addStatic(gStrip);
        }
        for (const gz of [-3.93, 3.93]) {
          const gStrip = new THREE.Mesh(goldNSGeo, brushedGoldMat);
          gStrip.position.set(160.25, goldRevealY, gz);
          addStatic(gStrip);
        }
        const coveWEGeo = new THREE.BoxGeometry(0.025, 0.03, 7.72);
        const coveNSGeo = new THREE.BoxGeometry(3.04, 0.03, 0.025);
        for (const lx of [158.715, 161.785]) {
          const led = new THREE.Mesh(coveWEGeo, warmLedStripMat);
          led.position.set(lx, ledCoveY, 0);
          addStatic(led);
        }
        for (const lz of [-3.885, 3.885]) {
          const led = new THREE.Mesh(coveNSGeo, warmLedStripMat);
          led.position.set(160.25, ledCoveY, lz);
          addStatic(led);
        }

        // Checkered mosaic lobby mat on floor
        const apron = new THREE.Mesh(mosaicApronGeo, mosaicFloorMat);
        apron.rotation.x = -Math.PI / 2;
        apron.position.set(doorX + 1.48, fy + 0.008, 0);
        addStatic(apron);
        continue;
      }

      // Central White-Veined Calacatta Marble Pier between Lift A & Lift B (z = -0.73..+0.73)
      const pier = new THREE.Mesh(centerPierGeo, calacattaMat);
      pier.position.set(doorX + 0.04, fy + 2.08, 0);
      addStatic(pier);

      // Brushed-gold vertical edge reveals flanking the Calacatta center pier
      for (const zS of [-0.74, 0.74]) {
        const trim = new THREE.Mesh(pierGoldTrimGeo, brushedGoldMat);
        trim.position.set(doorX + 0.15, fy + 2.08, zS);
        addStatic(trim);
      }

      // Large Metallic Gold Floor Numeral centered on Calacatta pier
      const numMat = new THREE.MeshBasicMaterial({
        map: makeFloorNumeralTex(THREE, FLOOR_CODES[f], { fg: '#c8a248' }),
        transparent: true
      });
      const numMesh = new THREE.Mesh(numeralPlaneGeo, numMat);
      numMesh.position.set(doorX + 0.166, fy + 2.52, 0);
      numMesh.rotation.y = Math.PI / 2;
      addStatic(numMesh);

      // Central Framed Oval Lift Directory Plaque centered on Calacatta pier below the gold floor numeral
      const dirFrame = new THREE.Mesh(dirFrameGeo, brushedGoldMat);
      dirFrame.position.set(doorX + 0.168, fy + 1.48, 0);
      const dirFace = new THREE.Mesh(dirPlaqueGeo, ovalDirMat);
      dirFace.position.set(doorX + 0.192, fy + 1.48, 0);
      dirFace.rotation.y = Math.PI / 2;
      addStatic(dirFrame);
      addStatic(dirFace);

      // Nero Marquina Black-Veined Marble Portal Surrounds around both Lift A & Lift B
      for (const [zCenter, badgeMat] of [
        [-2.2, liftABadgeMat],
        [2.2, liftBBadgeMat]
      ]) {
        const topStone = new THREE.Mesh(neroHeaderGeo, neroMarbleMat);
        topStone.position.set(doorX + 0.05, fy + 3.51, zCenter);
        addStatic(topStone);

        // Brushed-gold architectural horizontal inlay bar + LIFT A / LIFT B nameplate
        const goldInlay = new THREE.Mesh(neroGoldInlayGeo, brushedGoldMat);
        goldInlay.position.set(doorX + 0.135, fy + 3.22, zCenter);
        addStatic(goldInlay);

        const badge = new THREE.Mesh(liftBadgeGeo, badgeMat);
        badge.position.set(doorX + 0.136, fy + 3.52, zCenter);
        badge.rotation.y = Math.PI / 2;
        addStatic(badge);

        // Warm recessed portal soffit downlights tucked cleanly beneath Nero header overhang
        if (!isRoof) {
          for (const dz of [-0.54, 0.54]) {
            const ring = new THREE.Mesh(soffitRingGeo, brushedGoldMat);
            ring.position.set(doorX + 0.09, fy + 3.165, zCenter + dz);
            const bulb = new THREE.Mesh(soffitBulbGeo, warmLedStripMat);
            bulb.position.set(doorX + 0.09, fy + 3.162, zCenter + dz);
            addStatic(ring);
            addStatic(bulb);
          }
        }

        for (const zOff of [-1.22, 1.22]) {
          const jambStone = new THREE.Mesh(neroJambGeo, neroMarbleMat);
          jambStone.position.set(doorX + 0.05, fy + 1.925, zCenter + zOff);
          addStatic(jambStone);
        }
        // Slim gold outer edge trim on the outer jamb of each portal
        const outerEdgeZ = zCenter < 0 ? zCenter - 1.50 : zCenter + 1.50;
        const outerTrim = new THREE.Mesh(neroOuterGoldGeo, brushedGoldMat);
        outerTrim.position.set(doorX + 0.125, fy + 1.925, outerEdgeZ);
        addStatic(outerTrim);
      }

      // Glowing green Malaysian KELUAR sign centered above the Calacatta pier
      if (!isRoof) {
        const kBox = new THREE.Mesh(keluarBoxGeo, darkBezelMat);
        kBox.position.set(doorX + 0.16, fy + 3.92, 0);
        const kFace = new THREE.Mesh(keluarFaceGeo, keluarMat);
        kFace.position.set(doorX + 0.194, fy + 3.92, 0);
        kFace.rotation.y = Math.PI / 2;
        addStatic(kBox);
        addStatic(kFace);

        // Checkered cream/taupe/grey mosaic lobby floor mat in front of Lift A & Lift B
        const apron = new THREE.Mesh(mosaicApronGeo, mosaicFloorMat);
        apron.rotation.x = -Math.PI / 2;
        apron.position.set(doorX + 1.48, fy + 0.008, 0);
        addStatic(apron);
      }

      // Structural stainless tension tie struts & clevis collars linking Lift A & Lift B shafts on atrium (-X) side
      if (f < 6) {
        const tieY = fy + 2.95;
        const tieBeam = new THREE.Mesh(tieBeamGeo, stainlessMat);
        tieBeam.rotation.x = Math.PI / 2;
        tieBeam.position.set(158.95, tieY, 0);
        addStatic(tieBeam);
        for (const cz of [-0.72, 0.72]) {
          const collar = new THREE.Mesh(tieCollarGeo, brushedGoldMat);
          collar.rotation.x = Math.PI / 2;
          collar.position.set(158.95, tieY, cz);
          addStatic(collar);
        }
      }
    }
  }

  // ==========================================================================
  // B. RAINFOREST – SECRET GARDEN LIFT LOBBY (LG .. UR)
  // Coordinates: x=17.5, z=0.0, doorX=16.1, doorDir=-1 (lobby faces -X)
  // ==========================================================================
  {
    const doorX = 16.1;
    const pilasterGeo = new THREE.BoxGeometry(0.32, 4.1, 0.56);
    const pilPlinthGeo = new THREE.BoxGeometry(0.36, 0.14, 0.60);
    const pilCrownGeo = new THREE.BoxGeometry(0.36, 0.06, 0.60);
    const ledBarGeo = new THREE.BoxGeometry(0.04, 3.6, 0.05);
    const headerBeamGeo = new THREE.BoxGeometry(0.28, 0.62, 4.18);
    const numPlaneGeo = new THREE.PlaneGeometry(0.48, 0.48);
    const rfTitleGeo = new THREE.PlaneGeometry(1.48, 0.20);
    const rfApronGeo = new THREE.PlaneGeometry(2.2, 3.6);
    const rfTitleMat = new THREE.MeshBasicMaterial({
      map: makeLiftHeaderBadgeTex(THREE, 'RAINFOREST • SECRET GARDEN LIFT', {
        bg: '#1c3326',
        fg: '#fef3c7',
        border: '#c6a24b'
      })
    });

    for (let f = 0; f <= 6; f++) {
      const fy = FLOORS[f].y;
      const isRoof = f === 6;

      // Fluted medium-oak wood-slat portal pilasters with bronze plinths, crowns & recessed vertical warm LED strips
      for (const zS of [-1, 1]) {
        const pil = new THREE.Mesh(pilasterGeo, flutedOakMat);
        pil.position.set(doorX - 0.04, fy + 2.05, zS * 1.72);
        addStatic(pil);

        const plinth = new THREE.Mesh(pilPlinthGeo, bronzePlinthMat);
        plinth.position.set(doorX - 0.04, fy + 0.07, zS * 1.72);
        addStatic(plinth);

        const crown = new THREE.Mesh(pilCrownGeo, brushedGoldMat);
        crown.position.set(doorX - 0.04, fy + 4.11, zS * 1.72);
        addStatic(crown);

        const ledStrip = new THREE.Mesh(ledBarGeo, warmLedStripMat);
        ledStrip.position.set(doorX - 0.195, fy + 2.05, zS * 1.96);
        addStatic(ledStrip);
      }

      // Warm oak portal entablature header + botanical bronze nameplate
      const entab = new THREE.Mesh(headerBeamGeo, flutedOakMat);
      entab.position.set(doorX - 0.04, fy + 3.56, 0);
      addStatic(entab);

      const rfTitle = new THREE.Mesh(rfTitleGeo, rfTitleMat);
      rfTitle.position.set(doorX - 0.186, fy + 3.36, 0);
      rfTitle.rotation.y = -Math.PI / 2;
      addStatic(rfTitle);

      // Floor numeral badge centered on pilaster top
      const numMat = new THREE.MeshBasicMaterial({
        map: makeFloorNumeralTex(THREE, FLOOR_CODES[f], { fg: '#fef3c7', bg: '#2c2620', outline: '#c6a24b' })
      });
      const numMesh = new THREE.Mesh(numPlaneGeo, numMat);
      numMesh.position.set(doorX - 0.21, fy + 2.55, -1.72);
      numMesh.rotation.y = -Math.PI / 2;
      addStatic(numMesh);

      // Rainforest – Secret Garden Directory Plaque on pilaster
      const dirFrame = new THREE.Mesh(dirFrameGeo, brushedGoldMat);
      dirFrame.position.set(doorX - 0.19, fy + 1.56, -1.72);
      const dirFace = new THREE.Mesh(dirPlaqueGeo, rfDirMat);
      dirFace.position.set(doorX - 0.215, fy + 1.56, -1.72);
      dirFace.rotation.y = -Math.PI / 2;
      addStatic(dirFrame);
      addStatic(dirFace);

      if (!isRoof) {
        const kBox = new THREE.Mesh(keluarBoxGeo, darkBezelMat);
        kBox.position.set(doorX - 0.18, fy + 3.68, 0);
        const kFace = new THREE.Mesh(keluarFaceGeo, keluarMat);
        kFace.position.set(doorX - 0.214, fy + 3.68, 0);
        kFace.rotation.y = -Math.PI / 2;
        addStatic(kBox);
        addStatic(kFace);

        // Flush warm-travertine & bronze-bordered lobby threshold mat
        const apron = new THREE.Mesh(rfApronGeo, rfLobbyFloorMat);
        apron.rotation.x = -Math.PI / 2;
        apron.position.set(doorX - 1.18, fy + 0.008, 0);
        addStatic(apron);
      }
    }
  }

  // ==========================================================================
  // C. OLD WING CENTRE COURT GLASS LIFT LOBBY (LG .. 3F)
  // Coordinates: x=-99.5, z=-7.2, doorX=-100.9, doorDir=-1 (lobby faces -X)
  // ==========================================================================
  {
    const doorX = -100.9;
    const zC = -7.2;
    const pilasterGeo = new THREE.BoxGeometry(0.28, 4.05, 0.52);
    const pilPlinthGeo = new THREE.BoxGeometry(0.32, 0.14, 0.56);
    const accentBandGeo = new THREE.BoxGeometry(0.30, 0.24, 0.54);
    const headerGeo = new THREE.BoxGeometry(0.24, 0.58, 3.96);
    const numPlaneGeo = new THREE.PlaneGeometry(0.46, 0.46);
    const owTitleGeo = new THREE.PlaneGeometry(1.36, 0.19);
    const owApronGeo = new THREE.PlaneGeometry(2.2, 3.5);
    const owTitleMat = new THREE.MeshBasicMaterial({
      map: makeLiftHeaderBadgeTex(THREE, 'CENTRE COURT LIFT', {
        bg: '#3a1a15',
        fg: '#fef3c7',
        border: '#c6a24b'
      })
    });

    for (let f = 0; f <= 4; f++) {
      const fy = FLOORS[f].y;

      // Old Wing ivory marble pilasters with signature terracotta-red (#b3452c) bands & bronze base plinths
      for (const zS of [-1, 1]) {
        const pil = new THREE.Mesh(pilasterGeo, ivoryMarbleMat);
        pil.position.set(doorX - 0.04, fy + 2.025, zC + zS * 1.68);
        addStatic(pil);

        const plinth = new THREE.Mesh(pilPlinthGeo, bronzePlinthMat);
        plinth.position.set(doorX - 0.04, fy + 0.07, zC + zS * 1.68);
        addStatic(plinth);

        for (const by of [0.35, 3.65]) {
          const band = new THREE.Mesh(accentBandGeo, terracottaMat);
          band.position.set(doorX - 0.04, fy + by, zC + zS * 1.68);
          addStatic(band);
        }
      }

      const hdr = new THREE.Mesh(headerGeo, terracottaMat);
      hdr.position.set(doorX - 0.04, fy + 3.54, zC);
      addStatic(hdr);

      const owTitle = new THREE.Mesh(owTitleGeo, owTitleMat);
      owTitle.position.set(doorX - 0.166, fy + 3.36, zC);
      owTitle.rotation.y = -Math.PI / 2;
      addStatic(owTitle);

      const numMat = new THREE.MeshBasicMaterial({
        map: makeFloorNumeralTex(THREE, FLOOR_CODES[f], { fg: '#fef3c7', bg: '#2c2620', outline: '#c6a24b' })
      });
      const numMesh = new THREE.Mesh(numPlaneGeo, numMat);
      numMesh.position.set(doorX - 0.19, fy + 2.54, zC - 1.68);
      numMesh.rotation.y = -Math.PI / 2;
      addStatic(numMesh);

      const dirFrame = new THREE.Mesh(dirFrameGeo, stainlessMat);
      dirFrame.position.set(doorX - 0.18, fy + 1.56, zC - 1.68);
      const dirFace = new THREE.Mesh(dirPlaqueGeo, owDirMat);
      dirFace.position.set(doorX - 0.205, fy + 1.56, zC - 1.68);
      dirFace.rotation.y = -Math.PI / 2;
      addStatic(dirFrame);
      addStatic(dirFace);

      const kBox = new THREE.Mesh(keluarBoxGeo, darkBezelMat);
      kBox.position.set(doorX - 0.17, fy + 3.66, zC);
      const kFace = new THREE.Mesh(keluarFaceGeo, keluarMat);
      kFace.position.set(doorX - 0.204, fy + 3.66, zC);
      kFace.rotation.y = -Math.PI / 2;
      addStatic(kBox);
      addStatic(kFace);

      // Flush ivory-and-terracotta geometric stone lobby threshold mat
      const apron = new THREE.Mesh(owApronGeo, owLobbyFloorMat);
      apron.rotation.x = -Math.PI / 2;
      apron.position.set(doorX - 1.32, fy + 0.008, zC);
      addStatic(apron);
    }
  }

  // ==========================================================================
  // D. 1 UTAMA E OLIVE-GOLD LIFT CORE (LG .. 3F) — EXACT 2025 PHOTO-MATCHED
  // Coordinates: x=-178.4, z=14.5, doorX=-177.1, doorDir=+1 (lobby faces +X)
  // ==========================================================================
  {
    const doorX = -177.1;
    const zC = 14.5;
    const flankWallGeo = new THREE.BoxGeometry(0.26, 4.25, 1.55);
    const sideReturnGeo = new THREE.BoxGeometry(2.85, 4.25, 0.18);
    const topWallGeo = new THREE.BoxGeometry(0.26, 1.05, 2.95);
    const skirtGeo = new THREE.BoxGeometry(0.30, 0.16, 1.57);
    const innerAccentGeo = new THREE.BoxGeometry(0.04, 2.9, 0.72);
    const vertSeamGeo = new THREE.BoxGeometry(0.025, 4.25, 0.032);
    const horizRevealGeo = new THREE.BoxGeometry(0.025, 0.03, 1.55);
    const numPlaneGeo = new THREE.PlaneGeometry(0.56, 0.56);
    const ueApronGeo = new THREE.PlaneGeometry(2.2, 3.4);

    for (let f = 0; f <= 4; f++) {
      const fy = FLOORS[f].y;

      // Glossy Olive-Gold Back-Painted Glass Front Flank Walls + Stainless Kick Skirting + Curtain-Panel Trims
      for (const zS of [-1, 1]) {
        const flank = new THREE.Mesh(flankWallGeo, oliveGoldGlassMat);
        flank.position.set(doorX + 0.02, fy + 2.125, zC + zS * 2.18);
        addStatic(flank);

        const skirt = new THREE.Mesh(skirtGeo, stainlessMat);
        skirt.position.set(doorX + 0.03, fy + 0.08, zC + zS * 2.18);
        addStatic(skirt);

        // Champagne-bronze architectural panel seam trims framing the back-painted glass cladding
        const outerSeam = new THREE.Mesh(vertSeamGeo, brushedGoldMat);
        outerSeam.position.set(doorX + 0.145, fy + 2.125, zC + zS * 2.95);
        addStatic(outerSeam);

        const midReveal = new THREE.Mesh(horizRevealGeo, brushedGoldMat);
        midReveal.position.set(doorX + 0.145, fy + 2.96, zC + zS * 2.18);
        addStatic(midReveal);

        // Glossy Olive-Gold Side Return Enclosure Walls wrapping the hoistway core
        const sideWall = new THREE.Mesh(sideReturnGeo, oliveGoldGlassMat);
        sideWall.position.set(doorX - 1.38, fy + 2.125, zC + zS * 2.88);
        addStatic(sideWall);
      }

      // Glossy Olive-Gold Upper Transom Wall above Lift Portal
      const topWall = new THREE.Mesh(topWallGeo, oliveGoldGlassMat);
      topWall.position.set(doorX + 0.02, fy + 3.725, zC);
      addStatic(topWall);

      // Lime-olive inner jamb accent panel + large matte dark-grey floor numeral (exact 1UE 1F/2F video match!)
      const innerAccent = new THREE.Mesh(innerAccentGeo, limeOliveInnerMat);
      innerAccent.position.set(doorX + 0.155, fy + 1.48, zC - 1.78);
      addStatic(innerAccent);

      const numMat = new THREE.MeshBasicMaterial({
        map: makeFloorNumeralTex(THREE, FLOOR_CODES[f], { fg: '#3f4238' }),
        transparent: true
      });
      const numMesh = new THREE.Mesh(numPlaneGeo, numMat);
      numMesh.position.set(doorX + 0.18, fy + 2.18, zC - 1.78);
      numMesh.rotation.y = Math.PI / 2;
      addStatic(numMesh);

      // Flush-mounted 1UE Lift Directory Plaque on South olive-gold flank wall (clear of hall call panel & zero header clipping!)
      const dirFrame = new THREE.Mesh(dirFrameGeo, brushedGoldMat);
      dirFrame.position.set(doorX + 0.155, fy + 1.56, zC + 2.38);
      const dirFace = new THREE.Mesh(dirPlaqueGeo, ueDirMat);
      dirFace.position.set(doorX + 0.179, fy + 1.56, zC + 2.38);
      dirFace.rotation.y = Math.PI / 2;
      addStatic(dirFrame);
      addStatic(dirFace);

      // Glowing green Malaysian KELUAR sign centered right above the brushed-aluminum lift portal
      const kBox = new THREE.Mesh(keluarBoxGeo, darkBezelMat);
      kBox.position.set(doorX + 0.17, fy + 3.44, zC);
      const kFace = new THREE.Mesh(keluarFaceGeo, keluarMat);
      kFace.position.set(doorX + 0.204, fy + 3.44, zC);
      kFace.rotation.y = Math.PI / 2;
      addStatic(kBox);
      addStatic(kFace);

      // Flush dark-slate & olive-gold bordered lobby threshold mat
      const apron = new THREE.Mesh(ueApronGeo, ueLobbyFloorMat);
      apron.rotation.x = -Math.PI / 2;
      apron.position.set(doorX + 1.18, fy + 0.008, zC);
      addStatic(apron);
    }
  }

  // ==========================================================================
  // E. REALISTIC CAB INTERIOR DETAILS (ATTACHED DIRECTLY TO EACH MOVING CAB!)
  // ==========================================================================
  const standoffGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.11, 8);
  const sillStripGeo = new THREE.BoxGeometry(0.08, 0.012, 1.52);
  const copFaceGeo = new THREE.PlaneGeometry(0.24, 1.22);
  const copLedGeo = new THREE.PlaneGeometry(0.18, 0.095);
  const transHousingGeo = new THREE.BoxGeometry(0.04, 0.16, 0.46);
  const transLedGeo = new THREE.PlaneGeometry(0.40, 0.13);
  const plaqueFrameGeo = new THREE.BoxGeometry(0.44, 0.56, 0.02);
  const plaqueFaceGeo = new THREE.PlaneGeometry(0.40, 0.52);
  const cabInnerJambGeo = new THREE.BoxGeometry(0.036, 2.70, 0.055);
  const cabSensorStripGeo = new THREE.BoxGeometry(0.022, 2.66, 0.018);
  const cctvBezelGeo = new THREE.CylinderGeometry(0.055, 0.062, 0.028, 12);
  const cctvDomeGeo = new THREE.SphereGeometry(0.042, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.5);
  const copMatCache = new Map();
  const cabInlayGeoCache = new Map();
  const cabKickArcGeoCache = new Map();

  for (const lift of instances) {
    const cabGroup = lift.cabGroup;
    if (!cabGroup) continue;

    const isOvalTwin = lift.id === 'oval-lift-north' || lift.id === 'oval-lift-south';
    const cabBubbleR = isOvalTwin ? lift.cabDepth * 0.49 : lift.cabDepth * 0.44;
    const cabArcX = 0.02;
    const led = elevatorLedMap.get(lift.id);
    const minF = Number.isFinite(lift.minFloor) ? lift.minFloor : 0;
    const maxF = Number.isFinite(lift.maxFloor) ? lift.maxFloor : 6;

    const rows = isOvalTwin
      ? OVAL_ROWS
      : lift.id === 'rainforest-garden-lift'
        ? RF_ROWS
        : lift.id === 'oldwing-lift'
          ? OW_ROWS
          : UE_ROWS;

    // 1. High-Res Car Operating Panel (COP) Faceplate (exact served floor range!) + Live Red Dot-Matrix Floor Display
    const copX = -lift.cabWidth * 0.44 + 0.056;
    const copZ = -(cabBubbleR - 0.22);
    const copKey = `${minF}:${maxF}`;
    if (!copMatCache.has(copKey)) {
      copMatCache.set(
        copKey,
        new THREE.MeshStandardMaterial({
          map: makeCabCopFaceplateTex(THREE, minF, maxF),
          roughness: 0.25,
          metalness: 0.75
        })
      );
    }
    const copFace = new THREE.Mesh(copFaceGeo, copMatCache.get(copKey));
    copFace.position.set(copX, 1.32, copZ);
    copFace.rotation.y = Math.PI / 2;
    copFace.castShadow = false;
    cabGroup.add(copFace);

    if (led) {
      const copLed = new THREE.Mesh(copLedGeo, led.mat);
      copLed.position.set(copX + 0.005, 1.78, copZ);
      copLed.rotation.y = Math.PI / 2;
      cabGroup.add(copLed);

      // 2. Interior Overhead Transom Live LED Floor Indicator above the sliding cab doors
      const transHousing = new THREE.Mesh(transHousingGeo, darkBezelMat);
      transHousing.position.set(-lift.cabWidth * 0.45 + 0.06, 2.74, 0);
      const transLed = new THREE.Mesh(transLedGeo, led.mat);
      transLed.position.set(-lift.cabWidth * 0.45 + 0.083, 2.74, 0);
      transLed.rotation.y = Math.PI / 2;
      cabGroup.add(transHousing, transLed);
    }

    // 3. Framed Capacity & Floor Directory Plaque on opposite straight side wall (+Z)
    const plaqueMat = new THREE.MeshBasicMaterial({
      map: makeCabCapacityPlaqueTex(THREE, lift.name, rows)
    });
    const plaqueFrame = new THREE.Mesh(plaqueFrameGeo, brushedGoldMat);
    plaqueFrame.position.set(-0.66, 1.52, cabBubbleR - 0.072);
    const plaqueFace = new THREE.Mesh(plaqueFaceGeo, plaqueMat);
    plaqueFace.position.set(-0.66, 1.52, cabBubbleR - 0.084);
    plaqueFace.rotation.y = Math.PI;
    cabGroup.add(plaqueFrame, plaqueFace);

    // 4. Bespoke Bronze-and-Stone Geometric Floor Medallion Inlay
    const inlaySize = Math.min(lift.cabWidth, lift.cabDepth) * 0.68;
    const floorInlayGeo = getCachedGeo(
      cabInlayGeoCache,
      inlaySize,
      () => new THREE.PlaneGeometry(inlaySize, inlaySize)
    );
    const floorInlay = new THREE.Mesh(floorInlayGeo, cabFloorInlayMat);
    floorInlay.rotation.x = -Math.PI / 2;
    floorInlay.position.set(-0.08, 0.064, 0);
    cabGroup.add(floorInlay);

    // 5. Brushed-Gold Curved Handrail Standoff Brackets + Curved Stainless Base Kick-Skirting Rim
    for (const ang of [-Math.PI * 0.45, -Math.PI * 0.16, Math.PI * 0.16, Math.PI * 0.45]) {
      const rMid = cabBubbleR - 0.055;
      const bracket = new THREE.Mesh(standoffGeo, brushedGoldMat);
      bracket.rotation.z = Math.PI / 2;
      bracket.rotation.y = -ang;
      bracket.position.set(cabArcX + Math.cos(ang) * rMid, 0.98, Math.sin(ang) * rMid);
      cabGroup.add(bracket);
    }

    const kickArcGeo = getCachedGeo(
      cabKickArcGeoCache,
      cabBubbleR,
      () => new THREE.TorusGeometry(cabBubbleR - 0.024, 0.024, 6, 24, Math.PI)
    );
    const kickArc = new THREE.Mesh(kickArcGeo, stainlessMat);
    kickArc.rotation.x = Math.PI / 2;
    kickArc.rotation.z = -Math.PI / 2;
    kickArc.position.set(cabArcX, 0.085, 0);
    cabGroup.add(kickArc);

    // 6. Tactile Brushed-Steel Doorway Threshold Sill Strip + Inner Door Architrave & Safety Light-Curtain Strips
    const sillStrip = new THREE.Mesh(sillStripGeo, stainlessMat);
    sillStrip.position.set(-lift.cabWidth * 0.47, 0.064, 0);
    cabGroup.add(sillStrip);

    const doorHalfOpen = lift.cabDepth * 0.27;
    for (const zS of [-1, 1]) {
      const innerJamb = new THREE.Mesh(cabInnerJambGeo, stainlessMat);
      innerJamb.position.set(-lift.cabWidth * 0.45 + 0.02, 1.40, zS * (doorHalfOpen + 0.03));
      const sensor = new THREE.Mesh(cabSensorStripGeo, darkBezelMat);
      sensor.position.set(-lift.cabWidth * 0.45 + 0.032, 1.40, zS * (doorHalfOpen - 0.002));
      cabGroup.add(innerJamb, sensor);
    }

    // 7. Recessed Brushed-Gold & Dark-Glass Ceiling CCTV Dome tucked in rear soffit corner
    const cctvBezel = new THREE.Mesh(cctvBezelGeo, brushedGoldMat);
    cctvBezel.position.set(-lift.cabWidth * 0.34, 2.88, cabBubbleR * 0.62);
    const cctvDome = new THREE.Mesh(cctvDomeGeo, darkBezelMat);
    cctvDome.rotation.x = Math.PI;
    cctvDome.position.set(-lift.cabWidth * 0.34, 2.868, cabBubbleR * 0.62);
    cabGroup.add(cctvBezel, cctvDome);
  }

  // Sync live red dot-matrix LED indicators only when floor or travel direction changes
  function update() {
    for (let i = 0; i < liveIndicators.length; i++) {
      const { lift, led } = liveIndicators[i];
      let dir = 0;
      if (lift.state === 'moving') {
        dir = lift.targetFloor > lift.currentFloor ? 1 : lift.targetFloor < lift.currentFloor ? -1 : 0;
      }
      led.redraw(lift.currentFloor, dir);
    }
  }

  // Initial draw
  update();

  return {
    group,
    animatedObjects,
    update
  };
}
