// ============================================================================
// STAGE 3 FIDELITY GRAPHICS: MALL-WIDE SIGNAGE, WAYFINDING & CEILING BANNERS
// Photo-matched to 2025 1 Utama Shopping Centre walkthrough (all textures <= 512px)
// ============================================================================
import * as THREE from 'three';
import { createFidelityCanvasTexture } from './index.js';

function cachedCanvasTex(key, w, h, drawFn, opts = {}) {
  return createFidelityCanvasTexture(THREE, `sig:${key}`, w, h, drawFn, opts);
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

// ---------------------------------------------------------------------------
// 1. WING COLOR-CODED PILL-INSET OVERHEAD WAYFINDING SIGNS
//    (Promenade slate-blue, Rainforest forest-green, Highstreet rose-mauve,
//     LUXE G champagne-gold, Oval olive-chartreuse — matched to 2025 photos!)
// ---------------------------------------------------------------------------
export function createPillWayfindingTexture(cfg) {
  const key = `pill-wf:${cfg.wingName}:${cfg.floorCode}:${cfg.leftText}:${cfg.rightText}`;
  return cachedCanvasTex(key, 512, 112, (ctx, w, h) => {
    // Outer wing-colored aluminum body
    ctx.fillStyle = cfg.outerHex;
    ctx.fillRect(0, 0, w, h);

    // Subtle top highlight & bottom bevel
    ctx.fillStyle = 'rgba(255,255,255,0.16)';
    ctx.fillRect(0, 0, w, 4);
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    ctx.fillRect(0, h - 4, w, 4);

    // Left Zone Badge (Emblem + Wing Name + Floor Code)
    const isDarkText = !!cfg.darkText;
    const fg = isDarkText ? '#1c1917' : '#ffffff';
    ctx.fillStyle = fg;
    ctx.strokeStyle = fg;

    // Small geometric wing emblem at top-left
    const ex = 44;
    const ey = 30;
    ctx.lineWidth = 2;
    if (cfg.emblem === 'oval') {
      ctx.beginPath();
      ctx.ellipse(ex, ey, 14, 9, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (cfg.emblem === 'wave') {
      ctx.beginPath();
      ctx.moveTo(ex - 14, ey + 3);
      ctx.quadraticCurveTo(ex - 7, ey - 7, ex, ey + 2);
      ctx.quadraticCurveTo(ex + 7, ey + 9, ex + 14, ey - 2);
      ctx.stroke();
    } else if (cfg.emblem === 'leaf') {
      ctx.beginPath();
      ctx.ellipse(ex, ey, 11, 6, -0.45, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.strokeRect(ex - 10, ey - 7, 20, 14);
      ctx.fillRect(ex - 5, ey - 3, 10, 6);
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(cfg.wingName, 44, 52, 78);
    ctx.font = '900 32px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(cfg.floorCode, 44, 84, 78);

    // Two darker rounded-rectangle inset pill panels (exact 2025 Promenade/Highstreet/Oval style!)
    const pillY = 12;
    const pillH = h - 24;
    ctx.fillStyle = cfg.pillHex;
    roundRect(ctx, 92, pillY, 200, pillH, 10);
    ctx.fill();
    roundRect(ctx, 300, pillY, 200, pillH, 10);
    ctx.fill();

    // Subtle crisp border inside pills
    ctx.strokeStyle = 'rgba(255,255,255,0.18)';
    ctx.lineWidth = 1.5;
    roundRect(ctx, 92, pillY, 200, pillH, 10);
    ctx.stroke();
    roundRect(ctx, 300, pillY, 200, pillH, 10);
    ctx.stroke();

    // Left pill content (2 rows)
    ctx.fillStyle = isDarkText ? '#1c1917' : '#f8fafc';
    ctx.textAlign = 'left';
    ctx.font = '700 17px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(cfg.leftText, 106, 40, 176);
    ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = isDarkText ? 'rgba(28,25,23,0.82)' : 'rgba(248,250,252,0.88)';
    ctx.fillText(cfg.leftSub || '', 106, 72, 176);

    // Right pill content (2 rows)
    ctx.fillStyle = isDarkText ? '#1c1917' : '#f8fafc';
    ctx.font = '700 17px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(cfg.rightText, 314, 40, 176);
    ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = isDarkText ? 'rgba(28,25,23,0.82)' : 'rgba(248,250,252,0.88)';
    ctx.fillText(cfg.rightSub || '', 314, 72, 176);
  });
}

// ---------------------------------------------------------------------------
// 2. OLD WING TERRACOTTA-MAROON HORIZONTAL HANGING DIRECTIONAL SIGN
//    ("YOU ARE AT CENTRE COURT | <- ... | -> ... | Level X")
// ---------------------------------------------------------------------------
export function createOldWingSignTexture(floorLabel, col1Top, col1Bot, col2Top, col2Bot) {
  const key = `ow-wf:${floorLabel}:${col1Top}:${col2Top}`;
  return cachedCanvasTex(key, 512, 104, (ctx, w, h) => {
    // Dark charcoal outer frame
    ctx.fillStyle = '#25262a';
    ctx.fillRect(0, 0, w, h);

    // Signature Old Wing terracotta-maroon inner body
    ctx.fillStyle = '#9b3b2e';
    ctx.fillRect(5, 5, w - 10, h - 10);

    // Left "YOU ARE AT CENTRE COURT" vertical-bar emblem box
    ctx.fillStyle = '#7c2b21';
    ctx.fillRect(10, 10, 106, h - 20);
    ctx.fillStyle = '#fde68a';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 9px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('YOU ARE AT', 63, 24);

    // Stylized Centre Court bar-and-circle mark
    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 6; i++) {
      const bx = 37 + i * 9;
      ctx.fillRect(bx, 35, 4, 24);
    }
    ctx.fillStyle = '#9b3b2e';
    ctx.beginPath();
    ctx.arc(62, 47, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 12px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('CENTRE COURT', 63, 76, 98);

    // Vertical divider
    ctx.fillStyle = 'rgba(255,255,255,0.28)';
    ctx.fillRect(274, 16, 2, h - 32);

    // Middle & right directional columns
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'left';
    ctx.font = '800 15px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(col1Top, 128, 36, 138);
    ctx.font = '600 13px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = '#fef3c7';
    ctx.fillText(col1Bot, 128, 68, 138);

    ctx.fillStyle = '#ffffff';
    ctx.font = '800 15px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(col2Top, 286, 36, 148);
    ctx.font = '600 13px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = '#fef3c7';
    ctx.fillText(col2Bot, 286, 68, 148);

    // Far-right "Level X" badge
    ctx.fillStyle = '#6e231a';
    ctx.fillRect(w - 68, 10, 58, h - 20);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Level', w - 39, 36);
    ctx.font = '900 26px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(floorLabel, w - 39, 68);
  });
}

// ---------------------------------------------------------------------------
// 3. 1 UTAMA E MODULAR STAGGERED 4-PANEL HANGING SIGN TEXTURES
//    (Exact match to photo 4: Navy / Burgundy / Charcoal Gold-E Floor / Orange)
// ---------------------------------------------------------------------------
export function create1UEPanelTexture(bgHex, title, sub, arrow, isFloorHub = false) {
  const key = `1ue-p:${bgHex}:${title}:${sub}:${arrow}:${isFloorHub}`;
  return cachedCanvasTex(key, 256, 192, (ctx, w, h) => {
    ctx.fillStyle = bgHex;
    ctx.fillRect(0, 0, w, h);

    // Clean top aluminum trim line
    ctx.fillStyle = 'rgba(255,255,255,0.14)';
    ctx.fillRect(0, 0, w, 5);

    ctx.textBaseline = 'middle';
    if (isFloorHub) {
      // Golden 3-stroke stylized "E" crest
      ctx.fillStyle = '#e5b94c';
      ctx.beginPath();
      ctx.moveTo(w / 2 - 22, 34);
      ctx.lineTo(w / 2 + 24, 24);
      ctx.lineTo(w / 2 + 20, 34);
      ctx.lineTo(w / 2 - 26, 44);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(w / 2 - 24, 52);
      ctx.lineTo(w / 2 + 18, 44);
      ctx.lineTo(w / 2 + 14, 54);
      ctx.lineTo(w / 2 - 28, 62);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(w / 2 - 20, 70);
      ctx.lineTo(w / 2 + 24, 62);
      ctx.lineTo(w / 2 + 20, 72);
      ctx.lineTo(w / 2 - 24, 80);
      ctx.fill();

      ctx.fillStyle = '#e5b94c';
      ctx.textAlign = 'center';
      ctx.font = '700 13px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('1 UTAMA E', w / 2, 98);

      ctx.fillStyle = '#ffffff';
      ctx.font = '900 58px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(title, w / 2, 148);
    } else {
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'left';
      ctx.font = '800 28px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(title, 22, 54, w - 44);
      if (sub) {
        ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
        ctx.fillStyle = 'rgba(255,255,255,0.92)';
        ctx.fillText(sub, 22, 94, w - 44);
      }
      if (arrow) {
        ctx.fillStyle = '#ffffff';
        ctx.font = '900 44px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(arrow, 22, 148);
      }
    }
  });
}

// ---------------------------------------------------------------------------
// 4. ICONIC OLD WING "1 UTAMA Wi Fi HOTSPOT" PILL SIGN & MALAYSIAN "KELUAR"
// ---------------------------------------------------------------------------
export function createWifiPillTexture() {
  return cachedCanvasTex('wifi-pill', 256, 112, (ctx, w, h) => {
    ctx.fillStyle = '#6a1b2b';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#ffffff';
    roundRect(ctx, 10, 10, w - 20, h - 20, 38);
    ctx.fill();

    // Small WiFi wave icon + bold maroon "Wi Fi"
    ctx.fillStyle = '#6a1b2b';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 50px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Wi Fi', w / 2, h / 2 - 4);
    ctx.font = '700 12px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('1 UTAMA HOTSPOT', w / 2, h - 23);
  });
}

export function createKeluarExitTexture(dir = 'right') {
  return cachedCanvasTex(`keluar:${dir}`, 256, 96, (ctx, w, h) => {
    ctx.fillStyle = '#0f766e';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#d1fae5';
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, w - 8, h - 8);

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 38px "Plus Jakarta Sans", sans-serif';
    const label = dir === 'left' ? '← KELUAR' : dir === 'none' ? 'KELUAR' : 'KELUAR →';
    ctx.fillText(label, w / 2, h / 2 + 2, w - 24);
  });
}

// ---------------------------------------------------------------------------
// 5. OLD WING MAROON TENANT BLADE SIGN & NEW WING WHITE LOT-NUMBER PLAQUE
// ---------------------------------------------------------------------------
export function createOldWingMaroonBladeTexture(name, lot) {
  const cleanName = (name || 'BOUTIQUE').split('•')[0].trim().toUpperCase().slice(0, 22);
  const key = `ow-blade:${cleanName}:${lot || ''}`;
  return cachedCanvasTex(key, 256, 96, (ctx, w, h) => {
    // Deep maroon-burgundy body (exact photo 2 match!)
    ctx.fillStyle = '#6a1b2b';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#3b0d17';
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, w - 4, h - 4);

    // Small white ONE CARD / category badge on far right
    ctx.fillStyle = '#ffffff';
    roundRect(ctx, w - 44, 24, 30, 30, 5);
    ctx.fill();
    ctx.fillStyle = '#b91c1c';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('1', w - 29, 39);

    // Crisp white uppercase tenant name + lot code
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'left';
    ctx.font = '800 21px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(cleanName, 14, 38, w - 68);

    ctx.fillStyle = '#fecdd3';
    ctx.font = '700 13px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(lot ? `LOT ${lot}` : 'OLD WING', 14, 70, w - 68);
  });
}

export function createLotPlaqueTexture(lot, malaySub) {
  const key = `lot-plq:${lot}:${malaySub}`;
  return cachedCanvasTex(key, 256, 72, (ctx, w, h) => {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 3;
    ctx.strokeRect(2, 2, w - 4, h - 4);
    ctx.fillStyle = '#1e293b';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`${lot}  ${malaySub}`, w / 2, h / 2 + 1, w - 20);
  });
}

// ---------------------------------------------------------------------------
// 6. AUTHENTIC 2025 COLUMN WRAPS (ONESHOP Polka-Dot, ONE CARD Diamond, Brands)
// ---------------------------------------------------------------------------
export function createColumnWrapTexture(variant) {
  return cachedCanvasTex(`colwrap:${variant}`, 512, 512, (ctx, w, h) => {
    if (variant === 'oneshop-polka') {
      // Yellow/amber/terracotta retro polka-dot vinyl wrap (seg-01, seg-02, seg-07)
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(0, 0, w, h);
      const colors = ['#fef08a', '#ea580c', '#9a3412', '#ffffff', '#fbbf24'];
      for (let row = 0; row < 10; row++) {
        for (let col = 0; col < 10; col++) {
          ctx.fillStyle = colors[(row * 3 + col * 7) % colors.length];
          ctx.beginPath();
          ctx.arc(col * 52 + (row % 2) * 26, row * 52 + 24, 15, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      // White center band with ONESHOP.COM.MY + red ONE CARD badge
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 176, w, 160);
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(0, 176, w, 10);
      ctx.fillRect(0, 326, w, 10);
      for (const cx of [128, 384]) {
        ctx.fillStyle = '#18181b';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = '900 28px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('ONESHOP.COM.MY', cx, 232, 230);
        ctx.fillStyle = '#dc2626';
        ctx.font = '800 18px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('SHOP 1 UTAMA ONLINE', cx, 268, 230);
        ctx.fillStyle = '#b91c1c';
        roundRect(ctx, cx - 58, 286, 116, 28, 6);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = '800 15px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('ONE CARD', cx, 300);
      }
    } else if (variant === 'onecard-diamond') {
      // Geometric red/cobalt/mustard/cream diamond-chevron ONE CARD wrap (seg-04, seg-07)
      ctx.fillStyle = '#f8f5ee';
      ctx.fillRect(0, 0, w, h);
      const pal = ['#c83e2b', '#2563eb', '#eab308', '#334155'];
      const s = 32;
      for (let r = 0; r < 16; r++) {
        for (let c = 0; c < 16; c++) {
          ctx.fillStyle = pal[(r + c) % pal.length];
          ctx.beginPath();
          ctx.moveTo(c * s + s / 2, r * s);
          ctx.lineTo(c * s + s, r * s + s / 2);
          ctx.lineTo(c * s + s / 2, r * s + s);
          ctx.lineTo(c * s, r * s + s / 2);
          ctx.closePath();
          ctx.fill();
        }
      }
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 186, w, 140);
      for (const cx of [128, 384]) {
        ctx.fillStyle = '#b91c1c';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = '900 32px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('ONE CARD', cx, 236);
        ctx.fillStyle = '#1e293b';
        ctx.font = '700 18px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('privileges+ • 1PAY', cx, 278);
      }
    } else if (variant === 'decathlon') {
      // Royal-blue "DECATHLON Ready to play?" wrap (exact photo 7!)
      ctx.fillStyle = '#2541b2';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#1e3a8a';
      ctx.fillRect(0, 0, w, 46);
      ctx.fillRect(0, h - 46, w, 46);
      for (const cx of [128, 384]) {
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = '900 36px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('DECATHLON', cx, 210, 230);
        ctx.fillStyle = '#93c5fd';
        ctx.font = 'italic 700 22px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('Ready to play?', cx, 260, 230);
        ctx.fillStyle = '#ffffff';
        ctx.font = '700 16px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('1F HIGHSTREET • F319', cx, 310, 230);
      }
    } else if (variant === 'tanyu') {
      // Black & orange "探鱼 TANYU" wrap (seg-05 & seg-06)
      ctx.fillStyle = '#18181b';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#ea580c';
      ctx.fillRect(0, 0, w, 34);
      ctx.fillRect(0, h - 78, w, 78);
      for (const cx of [128, 384]) {
        ctx.fillStyle = '#fb923c';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = '900 44px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('探鱼 TANYU', cx, 200, 230);
        ctx.fillStyle = '#ffffff';
        ctx.font = '700 19px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('GRILLED FISH', cx, 256, 230);
        ctx.fillStyle = '#ffffff';
        ctx.font = '800 17px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('1F RAINFOREST F337', cx, h - 38, 230);
      }
    } else if (variant === 'hla') {
      // Burgundy "HLA concept store" wrap (seg-05)
      ctx.fillStyle = '#6b1428';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(0, 150, w, 5);
      ctx.fillRect(0, 355, w, 5);
      for (const cx of [128, 384]) {
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = '900 52px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('HLA', cx, 226);
        ctx.fillStyle = '#fde68a';
        ctx.font = '700 18px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('CONCEPT STORE • 1F', cx, 290);
      }
    } else {
      // Samsung Galaxy S25 Ultra wrap (seg-07)
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#090d1a');
      grad.addColorStop(0.5, '#1e293b');
      grad.addColorStop(1, '#0c192c');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      for (const cx of [128, 384]) {
        ctx.fillStyle = '#38bdf8';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = '800 22px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('SAMSUNG', cx, 178);
        ctx.fillStyle = '#ffffff';
        ctx.font = '900 28px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('Galaxy S25 Ultra', cx, 236, 230);
        ctx.fillStyle = '#93c5fd';
        ctx.font = '700 19px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('✦ Galaxy AI is here', cx, 286, 230);
      }
    }
  });
}

// ---------------------------------------------------------------------------
// 7. VERTICAL HANGING ATRIUM BANNERS (Photo 3 Treetop Adventure + Mall Events)
// ---------------------------------------------------------------------------
export function createAtriumBannerFidelityTexture(variant) {
  return cachedCanvasTex(`atr-bn:${variant}`, 256, 512, (ctx, w, h) => {
    if (variant === 'treetop-adventure') {
      // Exact match to Photo 3 (clip_00003.jpg)!
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#1e3a1e');
      grad.addColorStop(0.45, '#3b4d23');
      grad.addColorStop(1, '#261e14');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Stylized diagonal climbing rope-net texture
      ctx.strokeStyle = 'rgba(214, 184, 124, 0.35)';
      ctx.lineWidth = 3;
      for (let i = -h; i < w + h; i += 28) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i + 180, h);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(i + 180, 0);
        ctx.lineTo(i, h);
        ctx.stroke();
      }

      // Top 1 Utama & Treetop Adventure header strip
      ctx.fillStyle = 'rgba(15, 23, 15, 0.72)';
      ctx.fillRect(0, 0, w, 96);
      ctx.fillStyle = '#a3e635';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '900 24px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('TREETOP', w / 2, 34);
      ctx.fillStyle = '#ffffff';
      ctx.font = '800 20px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('ADVENTURE', w / 2, 64);

      // White pill URL + headline
      ctx.fillStyle = '#ffffff';
      roundRect(ctx, 20, 178, w - 40, 28, 14);
      ctx.fill();
      ctx.fillStyle = '#15803d';
      ctx.font = '700 13px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('www.treetopadventure.my', w / 2, 192);

      ctx.fillStyle = '#ffffff';
      ctx.font = '800 20px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('Rope Course Adventure', w / 2, 238, w - 24);
      ctx.fillText('for Kids to Explore', w / 2, 266, w - 24);

      // Circular white floorplan locator badge (exact photo 3 detail!)
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.arc(82, 392, 46, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#334155';
      ctx.font = '800 11px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('G FLOOR', 82, 384);
      ctx.fillText('RAINFOREST', 82, 400);

      // Bottom address bar
      ctx.fillStyle = 'rgba(0,0,0,0.68)';
      ctx.fillRect(0, h - 54, w, 54);
      ctx.fillStyle = '#fde68a';
      ctx.font = '700 12px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('G363, GF Rainforest', w / 2, h - 34);
      ctx.fillStyle = '#ffffff';
      ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('1 Utama Shopping Centre', w / 2, h - 16);
    } else if (variant === 'secret-garden') {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#064e3b');
      grad.addColorStop(0.55, '#047857');
      grad.addColorStop(1, '#022c22');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 4;
      ctx.strokeRect(12, 12, w - 24, h - 24);

      ctx.fillStyle = '#fde68a';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '700 14px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('1 UTAMA ROOFTOP', w / 2, 64);
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 32px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('THE SECRET', w / 2, 148);
      ctx.fillText('GARDEN', w / 2, 190);
      ctx.fillStyle = '#a7f3d0';
      ctx.font = '700 15px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('SE ASIA\'S LARGEST', w / 2, 260);
      ctx.fillText('ROOFTOP GARDEN', w / 2, 286);
      ctx.fillStyle = '#fbbf24';
      roundRect(ctx, 36, 360, w - 72, 46, 10);
      ctx.fill();
      ctx.fillStyle = '#022c22';
      ctx.font = '900 18px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('UPPER ROOF UR603A', w / 2, 383);
    } else if (variant === 'windlab-1ue') {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#1e1b4b');
      grad.addColorStop(0.5, '#701a75');
      grad.addColorStop(1, '#0f172a');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 4;
      ctx.strokeRect(10, 10, w - 20, h - 20);

      ctx.fillStyle = '#e5b94c';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '900 28px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('1 UTAMA E', w / 2, 64);
      ctx.fillStyle = '#38bdf8';
      ctx.font = '900 28px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('WINDLAB', w / 2, 152);
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 15px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('INDOOR SKYDIVING • 2F', w / 2, 184);
      ctx.fillStyle = '#f472b6';
      ctx.font = '900 26px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('FLOWRIDER', w / 2, 266);
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 15px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('SURF THE WAVES • LG', w / 2, 298);
      ctx.fillStyle = '#fde047';
      ctx.font = '800 20px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('DISTRICT K • PJPAC', w / 2, 386);
    } else {
      // Treetop Adventure GF Rainforest green/yellow pricing banner (seg-06 01:28:03)
      ctx.fillStyle = '#15803d';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(0, 0, w, 92);
      ctx.fillStyle = '#14532d';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '900 24px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('TREETOP', w / 2, 34);
      ctx.font = '800 18px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('ADVENTURE', w / 2, 66);

      ctx.fillStyle = '#ffffff';
      ctx.font = '900 34px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('20% OFF', w / 2, 168);
      ctx.fillStyle = '#fde047';
      ctx.font = '800 24px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('RM 132', w / 2, 212);
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 34px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('40% OFF', w / 2, 300);
      ctx.fillStyle = '#fde047';
      ctx.font = '800 24px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('RM 330', w / 2, 344);
      ctx.fillStyle = '#dcfce7';
      ctx.font = '700 14px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('MONDAY TO FRIDAY', w / 2, 434);
    }
  });
}

// ---------------------------------------------------------------------------
// 8. DIGITAL DIRECTORY TOTEM & PROMO STAND TEXTURES
// ---------------------------------------------------------------------------
export function createTotemScreenTexture(variant) {
  return cachedCanvasTex(`totem:${variant}`, 256, 448, (ctx, w, h) => {
    if (variant === 'onecard-dir') {
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#b91c1c';
      ctx.fillRect(0, 0, w, 58);
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '900 20px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('1 UTAMA DIRECTORY', w / 2, 29);

      // Interactive map preview block
      ctx.fillStyle = '#1e293b';
      roundRect(ctx, 16, 74, w - 32, 164, 10);
      ctx.fill();
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.strokeRect(32, 98, 72, 42);
      ctx.strokeStyle = '#f59e0b';
      ctx.strokeRect(114, 98, 108, 42);
      ctx.strokeStyle = '#10b981';
      ctx.strokeRect(32, 152, 190, 68);
      ctx.fillStyle = '#38bdf8';
      ctx.font = '700 13px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('TAP TO SEARCH STORES', w / 2, 186);

      // Quick category pills
      const cats = [
        { t: 'DINING & CAFES', c: '#ea580c' },
        { t: 'FASHION & LUXE G', c: '#7c3aed' },
        { t: 'CINEMA & SPORTS', c: '#0284c7' },
        { t: '1PAY CAR PARK / MRT', c: '#15803d' }
      ];
      cats.forEach((ct, i) => {
        ctx.fillStyle = ct.c;
        roundRect(ctx, 18, 254 + i * 44, w - 36, 34, 8);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = '800 14px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(ct.t, w / 2, 271 + i * 44);
      });
    } else if (variant === 'sports-play-poster') {
      // Exact match to seg-06 01:20:39 "SPORTS & PLAY" stand!
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#0c4a6e');
      grad.addColorStop(1, '#1e1b4b');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#facc15';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '900 28px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('SPORTS & PLAY', w / 2, 54);
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 14px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('1 UTAMA EXPERIENCE HUB', w / 2, 86);
      const list = ['NEXTGEN THEME PARK', 'ROLLERWA SKATING', 'CAMP5 CLIMBING', 'WINDLAB SKYDIVING', 'FLOWRIDER SURFING', 'ASCARO PADEL', 'PADANG FUTSAL'];
      list.forEach((item, i) => {
        ctx.fillStyle = i % 2 === 0 ? '#38bdf8' : '#f8fafc';
        ctx.font = '800 16px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(`• ${item}`, w / 2, 146 + i * 40);
      });
    } else if (variant === 'secret-garden-trail') {
      // Exact match to seg-04 00:56:27 "The SECRET GARDEN Location Trail"!
      ctx.fillStyle = '#064e3b';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(14, 14, w - 28, h - 28);
      ctx.fillStyle = '#065f46';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '900 24px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('The SECRET', w / 2, 84);
      ctx.fillText('GARDEN', w / 2, 116);
      ctx.fillStyle = '#15803d';
      ctx.font = '700 15px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('Follow Our Location Trail', w / 2, 182);
      ctx.fillText('& Visit SE Asia\'s Largest', w / 2, 212);
      ctx.fillText('Rooftop Garden', w / 2, 242);
      ctx.fillStyle = '#064e3b';
      roundRect(ctx, 36, 312, w - 72, 52, 10);
      ctx.fill();
      ctx.fillStyle = '#fde68a';
      ctx.font = '900 18px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('UPPER ROOF UR603A', w / 2, 338);
    } else {
      // Bright silver-framed Oval digital event/directory screen (photo 6!)
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#1e3a8a');
      grad.addColorStop(0.5, '#3b82f6');
      grad.addColorStop(1, '#1e1b4b');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#fde047';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '900 22px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('1 UTAMA', w / 2, 54);
      ctx.fillStyle = '#ffffff';
      ctx.font = '800 18px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('INTERACTIVE MAP', w / 2, 92);
      ctx.fillStyle = 'rgba(255,255,255,0.16)';
      roundRect(ctx, 20, 126, w - 40, 220, 12);
      ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.font = '800 20px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('SHARING HAPPINESS', w / 2, 212);
      ctx.fillStyle = '#ffffff';
      ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('Press [E] to Navigate', w / 2, 392);
    }
  });
}

// ---------------------------------------------------------------------------
// 9. TOPPER CUBE FOR ONECARD TOTEMS (Gold "1 Utama" / Crimson "ONE CARD")
// ---------------------------------------------------------------------------
export function createOneCardCubeFaceTexture(side) {
  return cachedCanvasTex(`oc-cube:${side}`, 128, 128, (ctx, w, h) => {
    if (side === 'gold') {
      ctx.fillStyle = '#eab308';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#b91c1c';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '900 32px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('1', w / 2, 44);
      ctx.fillStyle = '#1c1917';
      ctx.font = '900 22px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('Utama', w / 2, 86);
    } else {
      ctx.fillStyle = '#b91c1c';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '900 20px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('ONE CARD', w / 2, 52);
      ctx.fillStyle = '#fde047';
      ctx.font = '700 15px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('privilege+', w / 2, 84);
    }
  });
}

// ---------------------------------------------------------------------------
// 10. ARCHITECTURAL WALL PLAQUES (Rainforest, E-Street, 1st Ave, PJPAC, MRT)
// ---------------------------------------------------------------------------
export function createWallPlaqueTexture(variant) {
  return cachedCanvasTex(`wall-plq:${variant}`, 384, 128, (ctx, w, h) => {
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    if (variant === 'rf-1f') {
      // Dark brown architectural plaque: "1st Floor Rainforest" (seg-04 00:51:51)
      ctx.fillStyle = '#3f2e24';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#a38b72';
      ctx.lineWidth = 4;
      ctx.strokeRect(6, 6, w - 12, h - 12);
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 26px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('1st Floor Rainforest', w / 2, h / 2);
    } else if (variant === 'estreet-1ue') {
      // White directional plaque with red/yellow accent corners (seg-04/05 01:04:15)
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(0, 0, 26, 26);
      ctx.fillRect(w - 26, h - 26, 26, 26);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(w - 26, 0, 26, 26);
      ctx.fillRect(0, h - 26, 26, 26);
      ctx.fillStyle = '#18181b';
      ctx.font = '900 24px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('THIS WAY TO E-STREET 1UE →', w / 2, h / 2, w - 64);
    } else if (variant === 'first-ave') {
      // White wall plaque "← THIS WAY TO 1ST AVENUE" (seg-01 00:15:48)
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#9b3b2e';
      ctx.lineWidth = 5;
      ctx.strokeRect(5, 5, w - 10, h - 10);
      ctx.fillStyle = '#7c2228';
      ctx.font = '900 24px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('THIS WAY TO 1ST AVENUE →', w / 2, h / 2, w - 36);
    } else if (variant === 'pjpac-stack') {
      // Stacked black-and-gold PJPAC / Stage 1 / Nero Event Space (seg-02 00:22:39)
      ctx.fillStyle = '#111114';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#e5b94c';
      ctx.fillRect(0, 42, w, 2);
      ctx.fillRect(0, 84, w, 2);
      ctx.textAlign = 'left';
      ctx.font = '800 20px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('PJPAC   ›', 24, 22);
      ctx.fillText('STAGE 1 THEATRE   ›', 24, 64);
      ctx.fillText('NERO EVENT SPACE   ›', 24, 106);
    } else if (variant === 'water-police') {
      // Terracotta plaque "WATER REFILL STATION / AUXILIARY POLICE ->" (seg-08 01:52:27)
      ctx.fillStyle = '#9b3b2e';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#25262a';
      ctx.lineWidth = 4;
      ctx.strokeRect(3, 3, w - 6, h - 6);
      ctx.fillStyle = '#ffffff';
      ctx.font = '800 20px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('WATER REFILL STATION →', w / 2, 42, w - 28);
      ctx.fillStyle = '#fde68a';
      ctx.font = '800 20px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('AUXILIARY POLICE →', w / 2, 86, w - 28);
    } else {
      // Orange-gold "1 UTAMA SHOPPING CENTRE" MRT welcome mural header (seg-08 02:01:39)
      const grad = ctx.createLinearGradient(0, 0, w, 0);
      grad.addColorStop(0, '#ea580c');
      grad.addColorStop(0.5, '#eab308');
      grad.addColorStop(1, '#ea580c');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 28px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('1 UTAMA SHOPPING CENTRE', w / 2, 44, w - 28);
      ctx.fillStyle = '#1c1917';
      ctx.font = '800 16px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('IT\'S ALL IN ONE • WINDLAB • FLOWRIDER • 1PAY', w / 2, 88, w - 28);
    }
  });
}

// ---------------------------------------------------------------------------
// 9. 1F HIGHSTREET SLOPED TOUCHSCREEN LECTERN & CORRIDOR FIRE HOSE CABINET
// ---------------------------------------------------------------------------
export function createHighstreetLecternTexture() {
  return cachedCanvasTex('hs-lectern-ui', 256, 256, (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#0f172a');
    grad.addColorStop(1, '#1e293b');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#b06275';
    ctx.fillRect(0, 0, w, 46);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 17px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('1F HIGHSTREET DIRECTORY', w / 2, 24, w - 16);

    // Stylized interactive floorplan schematic
    ctx.fillStyle = '#172033';
    ctx.fillRect(14, 58, w - 28, 114);
    ctx.strokeStyle = '#e2c48c';
    ctx.lineWidth = 2;
    ctx.strokeRect(24, 72, w - 48, 86);
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(w * 0.5, 115, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fde68a';
    ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('YOU ARE HERE • HIGHSTREET', w / 2, 144);

    // Quick-tap pills
    const pills = ['STORES', 'DINING', 'RESTROOMS', 'PARKING'];
    pills.forEach((lbl, idx) => {
      const px = 14 + (idx % 2) * 116;
      const py = 184 + Math.floor(idx / 2) * 32;
      ctx.fillStyle = idx === 0 ? '#b06275' : '#334155';
      roundRect(ctx, px, py, 108, 24, 6);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(lbl, px + 54, py + 12);
    });
  });
}

export function createFireHoseReelTexture() {
  return cachedCanvasTex('corridor-fhr', 128, 256, (ctx, w, h) => {
    ctx.fillStyle = '#f3f4f6';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#9ca3af';
    ctx.lineWidth = 4;
    ctx.strokeRect(3, 3, w - 6, h - 6);

    // Signature Malaysian crimson Fire Hose Reel header band
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(10, 12, w - 20, 48);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 15px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('FIRE HOSE', w / 2, 28);
    ctx.font = '800 13px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('REEL', w / 2, 46);

    // Recessed door seam + red circular reel icon
    ctx.strokeStyle = '#d1d5db';
    ctx.lineWidth = 2;
    ctx.strokeRect(12, 70, w - 24, h - 84);
    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(w / 2, 146, 26, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.arc(w / 2, 146, 7, 0, Math.PI * 2);
    ctx.fill();

    // Recessed chrome handle slot
    ctx.fillStyle = '#374151';
    ctx.fillRect(w - 24, 134, 6, 28);
    ctx.fillStyle = '#991b1b';
    ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('BOMBA • KEEP CLEAR', w / 2, h - 24);
  });
}
