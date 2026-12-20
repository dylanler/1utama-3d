// ============================================================================
// STAGE 3 FIDELITY MODULE: ESCALATORS & BALUSTRADES (sys-escalators)
// Photo-matched against 2025 1 Utama 4K walkthrough across all 7 escalator banks:
//   1. 1 Utama E Paired Parallel (LG–3F)
//   2. Old Wing West / Uniqlo / TGV IMAX (LG–3F)
//   3. Old Wing East / AEON (LG–3F)
//   4. Promenade Central Atrium (LG–2F)
//   5. Rainforest Green-Clad (LG–3F)
//   6. Highstreet / Parkson Connector LED (LG–UR)
//   7. The Oval North Concourse Paired Rim (LG–3F)
// ============================================================================

import { createFidelityCanvasTexture } from '../../graphics/fidelity/index.js';
import { fitFillText } from '../../graphics/textFit.js';
import { internMaterial } from '../../engine/materialRegistry.js';

const WING_META = {
  ue: {
    label: '1 UTAMA E',
    headerHex: '#1f2937',
    accentHex: '#facc15',
    textHex: '#ffffff'
  },
  old: {
    label: 'OLD WING',
    headerHex: '#b85d38',
    accentHex: '#dc2626',
    textHex: '#ffffff'
  },
  promenade: {
    label: 'PROMENADE',
    headerHex: '#3b66a8',
    accentHex: '#60a5fa',
    textHex: '#ffffff'
  },
  rainforest: {
    label: 'RAINFOREST',
    headerHex: '#2e5b43',
    accentHex: '#4ade80',
    textHex: '#ffffff'
  },
  oval: {
    label: 'HIGHSTREET',
    headerHex: '#5b2c6f',
    accentHex: '#c084fc',
    textHex: '#ffffff'
  },
  'oval-rim': {
    label: 'THE OVAL',
    headerHex: '#334155',
    accentHex: '#e2c48c',
    textHex: '#ffffff'
  },
  'oval-x': {
    label: 'THE OVAL',
    headerHex: '#334155',
    accentHex: '#e2c48c',
    textHex: '#ffffff'
  }
};

let _escTexSeq = 0;
function makeCanvasTex(THREE, w, h, drawFn, { repeatX = 1, repeatY = 1, srgb = true, isSignage = false, key } = {}) {
  const texKey = key || `esc-${w}x${h}-${repeatX}x${repeatY}-${++_escTexSeq}`;
  const tex = createFidelityCanvasTexture(THREE, texKey, w, h, drawFn, {
    srgb,
    wrapS: repeatX > 1 ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping,
    wrapT: repeatY > 1 ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping,
    repeatX,
    repeatY
  });
  if (isSignage && tex) {
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.anisotropy = 8;
    tex.userData = { ...(tex.userData || {}), isSignage: true };
  }
  return tex;
}

// 1 & 2. Oval & Highstreet Illuminated White-Slatted Ribbed Underside Soffit (POV-30 & POV-31!)
function createOvalWhiteRibbedSoffitTextures(THREE) {
  const albedo = makeCanvasTex(THREE, 512, 256, (c, w, h) => {
    c.fillStyle = '#edf0f4';
    c.fillRect(0, 0, w, h);
    // Crisp transverse white aluminum architectural louver slats w/ recessed dark shadow grooves
    const slatStep = 24;
    for (let x = 0; x < w; x += slatStep) {
      c.fillStyle = '#ffffff';
      c.fillRect(x, 18, slatStep - 6, h - 36);
      c.fillStyle = '#94a3b8';
      c.fillRect(x + slatStep - 6, 18, 4, h - 36);
      c.fillStyle = '#475569';
      c.fillRect(x + slatStep - 2, 18, 2, h - 36);
    }
    // Continuous recessed warm-white architectural edge LED coves framing the slatted soffit
    c.fillStyle = '#cbd5e1';
    c.fillRect(0, 0, w, 10);
    c.fillRect(0, h - 10, w, 10);
    c.fillStyle = '#fffef7';
    c.fillRect(0, 10, w, 10);
    c.fillRect(0, h - 20, w, 10);
  }, { repeatX: 4, repeatY: 1, key: 'esc-oval-white-ribbed-albedo' });

  const emissive = makeCanvasTex(THREE, 512, 256, (c, w, h) => {
    c.fillStyle = '#787b82';
    c.fillRect(0, 0, w, h);
    const slatStep = 24;
    for (let x = 0; x < w; x += slatStep) {
      c.fillStyle = '#e5e7eb';
      c.fillRect(x, 20, slatStep - 6, h - 40);
      c.fillStyle = '#1f2937';
      c.fillRect(x + slatStep - 6, 20, 6, h - 40);
    }
    c.fillStyle = '#ffffff';
    c.fillRect(0, 10, w, 10);
    c.fillRect(0, h - 20, w, 10);
  }, { repeatX: 4, repeatY: 1, srgb: false, key: 'esc-oval-white-ribbed-emissive' });

  return { albedo, emissive };
}

// 2B. Oval Lower/Mid Escalator Lush Green Directional Side Graphic Wrap (POV-30!)
function createOvalGreenDirWrapTexture(THREE) {
  return makeCanvasTex(THREE, 1024, 256, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0, '#0f4729');
    g.addColorStop(0.5, '#1f7342');
    g.addColorStop(1, '#0f4729');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    // Clean white architectural top & bottom trim borders
    c.fillStyle = '#e2e8f0';
    c.fillRect(0, 0, w, 10);
    c.fillRect(0, h - 10, w, 10);
    // Crisp directional chevron wave accent
    c.fillStyle = 'rgba(134, 239, 172, 0.22)';
    for (let x = 36; x < w; x += 116) {
      c.beginPath();
      c.moveTo(x, h - 14);
      c.lineTo(x + 52, h * 0.5);
      c.lineTo(x, 14);
      c.lineTo(x + 28, 14);
      c.lineTo(x + 80, h * 0.5);
      c.lineTo(x + 28, h - 14);
      c.closePath();
      c.fill();
    }
    c.fillStyle = '#ffffff';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '900 62px "Montserrat", system-ui, sans-serif';
    fitFillText(c, '1 UTAMA  •  THE OVAL  ↑  1F  2F  3F', w * 0.5, h * 0.52, w * 0.86);
  }, { isSignage: true, key: 'esc-oval-green-dir' });
}

// 2C. Oval Upper Escalator Crisp Green & 'WINDLAB' Branded Side Graphic Wrap (POV-30 & POV-31!)
function createOvalWindlabWrapTexture(THREE) {
  return makeCanvasTex(THREE, 1024, 256, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0, '#0d1e3d');
    g.addColorStop(0.32, '#14315c');
    g.addColorStop(0.68, '#0c1b36');
    g.addColorStop(1, '#0d1e3d');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#f5b82e';
    c.fillRect(0, 0, w, 10);
    c.fillRect(0, h - 10, w, 10);
    // Left gold directional FLY badge
    c.fillStyle = '#f5b82e';
    c.fillRect(28, 40, 210, h - 80);
    c.fillStyle = '#0b1830';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = 'italic 900 64px "Montserrat", system-ui, sans-serif';
    fitFillText(c, 'FLY ↑', 133, h * 0.52, 180);
    // Bold WINDLAB indoor skydiving brand mark
    c.fillStyle = '#ffffff';
    c.font = '900 82px "Montserrat", system-ui, sans-serif';
    fitFillText(c, 'WINDLAB', 566, h * 0.43, 520);
    c.fillStyle = '#fbbf24';
    c.font = '800 34px "Montserrat", system-ui, sans-serif';
    fitFillText(c, "Let's FLY  •  INDOOR SKYDIVING  •  2F 1UE", 566, h * 0.78, 540);
    // Right gold directional arrow
    c.fillStyle = '#f5b82e';
    c.font = '900 72px system-ui, sans-serif';
    fitFillText(c, '»', 930, h * 0.52, 92);
  }, { isSignage: true, key: 'esc-oval-windlab-side' });
}

// 2D. Oval Criss-Cross (oval-x) Glass Balustrade Tiered Attraction Ad Wraps (3 tiers verified 2F Oval walkthrough!)
// Tier 1 (Bottom: LG->G & G->1F): Vibrant Ocean-Blue 'SURFING — SPORT IN THE CITY' (FlowRider 1 Utama)
function createOvalXSurfingWrapTexture(THREE) {
  return makeCanvasTex(THREE, 1024, 256, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, h * 0.4);
    g.addColorStop(0, '#022c6b');
    g.addColorStop(0.32, '#0369a1');
    g.addColorStop(0.68, '#0284c7');
    g.addColorStop(1, '#023e8a');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);

    // Stylized ocean wave crests & seafoam spray sweeps
    c.fillStyle = 'rgba(56, 189, 248, 0.28)';
    c.beginPath();
    c.moveTo(0, h);
    c.bezierCurveTo(w * 0.16, h * 0.22, w * 0.34, h * 0.88, w * 0.56, h * 0.36);
    c.bezierCurveTo(w * 0.74, h * 0.04, w * 0.88, h * 0.72, w, h * 0.28);
    c.lineTo(w, h);
    c.closePath();
    c.fill();

    c.strokeStyle = 'rgba(224, 242, 254, 0.55)';
    c.lineWidth = 6;
    c.beginPath();
    c.moveTo(24, h * 0.76);
    c.bezierCurveTo(w * 0.22, h * 0.32, w * 0.42, h * 0.90, w * 0.68, h * 0.44);
    c.stroke();

    // Crisp architectural white & aqua border trim
    c.fillStyle = '#e0f2fe';
    c.fillRect(0, 0, w, 9);
    c.fillStyle = '#38bdf8';
    c.fillRect(0, h - 9, w, 9);

    // Left FlowRider wave emblem pill
    c.fillStyle = '#0ea5e9';
    c.fillRect(34, 46, 188, h - 92);
    c.strokeStyle = '#ffffff';
    c.lineWidth = 4;
    c.strokeRect(34, 46, 188, h - 92);
    c.fillStyle = '#ffffff';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '900 32px "Montserrat", system-ui, sans-serif';
    fitFillText(c, 'FLOWRIDER', 128, h * 0.42, 166);
    c.fillStyle = '#bae6fd';
    c.font = '800 22px "Montserrat", system-ui, sans-serif';
    fitFillText(c, 'LG  •  1UE', 128, h * 0.66, 166);

    // Main bold headline: SURFING — SPORT IN THE CITY
    c.fillStyle = '#ffffff';
    c.font = 'italic 900 84px "Montserrat", system-ui, sans-serif';
    fitFillText(c, 'SURFING', 562, h * 0.38, 560);
    c.fillStyle = '#fef08a';
    c.font = '900 38px "Montserrat", system-ui, sans-serif';
    fitFillText(c, 'SPORT IN THE CITY', 562, h * 0.74, 560);

    // Right directional chevron
    c.fillStyle = '#ffffff';
    c.font = '900 68px system-ui, sans-serif';
    fitFillText(c, '»', 936, h * 0.50, 84);
  }, { isSignage: true, key: 'esc-ovalx-wrap-surfing' });
}

// Tier 2 (Middle: 1F->2F): Lush Emerald Green 'GF RAINFOREST'
function createOvalXRainforestWrapTexture(THREE) {
  return makeCanvasTex(THREE, 1024, 256, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0, '#0a3f24');
    g.addColorStop(0.35, '#156c3b');
    g.addColorStop(0.68, '#1e8449');
    g.addColorStop(1, '#0c4a2a');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);

    // Stylized tropical foliage & palm-frond silhouettes
    c.fillStyle = 'rgba(134, 239, 172, 0.20)';
    for (const [lx, ly, rx, ry, rot] of [
      [120, 210, 96, 36, -0.45],
      [215, 62, 88, 30, 0.38],
      [810, 195, 108, 38, -0.32],
      [905, 74, 92, 32, 0.42]
    ]) {
      c.save();
      c.translate(lx, ly);
      c.rotate(rot);
      c.beginPath();
      c.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      c.fill();
      c.restore();
    }

    // Crisp architectural lime-white top & bottom trim
    c.fillStyle = '#bbf7d0';
    c.fillRect(0, 0, w, 9);
    c.fillStyle = '#4ade80';
    c.fillRect(0, h - 9, w, 9);

    // Left GF Floor Badge
    c.fillStyle = '#ffffff';
    c.fillRect(38, 44, 152, h - 88);
    c.fillStyle = '#14532d';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '900 72px "Montserrat", system-ui, sans-serif';
    fitFillText(c, 'GF', 114, h * 0.52, 130);

    // Main bold headline: GF RAINFOREST
    c.fillStyle = '#ffffff';
    c.font = '900 84px "Montserrat", system-ui, sans-serif';
    fitFillText(c, 'RAINFOREST', 548, h * 0.40, 580);
    c.fillStyle = '#dcfce7';
    c.font = '800 30px "Montserrat", system-ui, sans-serif';
    fitFillText(c, '1 UTAMA TROPICAL SANCTUARY  •  KOI POND & BRIDGE', 548, h * 0.76, 610);

    // Right directional chevron
    c.fillStyle = '#bbf7d0';
    c.font = '900 68px system-ui, sans-serif';
    fitFillText(c, '»', 936, h * 0.50, 84);
  }, { isSignage: true, key: 'esc-ovalx-wrap-rainforest' });
}

// Tier 3 (Top: 2F->3F & 3F->4F): Deep Navy & Gold 'WINDLAB — Let's FLY'
function createOvalXWindlabWrapTexture(THREE) {
  return makeCanvasTex(THREE, 1024, 256, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0, '#081226');
    g.addColorStop(0.5, '#102447');
    g.addColorStop(1, '#081226');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);

    // Dramatic diagonal gold speed-ribbons
    c.fillStyle = '#f5b82e';
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(220, 0);
    c.lineTo(164, h);
    c.lineTo(0, h);
    c.closePath();
    c.fill();

    c.fillStyle = 'rgba(245, 184, 46, 0.20)';
    c.beginPath();
    c.moveTo(246, 0);
    c.lineTo(286, 0);
    c.lineTo(230, h);
    c.lineTo(190, h);
    c.closePath();
    c.fill();

    c.fillStyle = '#f5b82e';
    c.beginPath();
    c.moveTo(w - 168, 0);
    c.lineTo(w, 0);
    c.lineTo(w, h);
    c.lineTo(w - 224, h);
    c.closePath();
    c.fill();

    // Crisp gold top & bottom borders
    c.fillStyle = '#facc15';
    c.fillRect(0, 0, w, 9);
    c.fillRect(0, h - 9, w, 9);

    // Left badge: Let's FLY
    c.fillStyle = '#081226';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = 'italic 900 32px "Montserrat", system-ui, sans-serif';
    fitFillText(c, "Let's", 96, h * 0.34, 132);
    c.font = 'italic 900 62px "Montserrat", system-ui, sans-serif';
    fitFillText(c, 'FLY', 96, h * 0.66, 136);

    // Center bold WINDLAB logotype + Let's FLY subtitle
    c.fillStyle = '#facc15';
    c.font = '900 86px "Montserrat", system-ui, sans-serif';
    fitFillText(c, 'WINDLAB', 514, h * 0.38, 520);
    c.fillStyle = '#ffffff';
    c.font = 'italic 800 34px "Montserrat", system-ui, sans-serif';
    fitFillText(c, "Let's FLY  •  INDOOR SKYDIVING  •  2F 1UE", 514, h * 0.76, 540);

    // Right badge: FLY!
    c.fillStyle = '#081226';
    c.font = 'italic 900 54px "Montserrat", system-ui, sans-serif';
    fitFillText(c, 'FLY ↑', w - 96, h * 0.52, 136);
  }, { isSignage: true, key: 'esc-ovalx-wrap-windlab' });
}

// 2E. Hitachi Landing Newel Directional LED Traffic Indicators (Green Arrow GO / Red No-Entry STOP)
function createTrafficIndicatorTexture(THREE, isEntry) {
  return makeCanvasTex(THREE, 128, 128, (c, w, h) => {
    c.fillStyle = '#0f172a';
    c.fillRect(0, 0, w, h);
    c.strokeStyle = '#94a3b8';
    c.lineWidth = 6;
    c.strokeRect(3, 3, w - 6, h - 6);
    if (isEntry) {
      // Glowing green directional arrow
      c.fillStyle = '#22c55e';
      c.beginPath();
      c.moveTo(w * 0.5, 18);
      c.lineTo(w - 22, h * 0.54);
      c.lineTo(w * 0.66, h * 0.54);
      c.lineTo(w * 0.66, h - 20);
      c.lineTo(w * 0.34, h - 20);
      c.lineTo(w * 0.34, h * 0.54);
      c.lineTo(22, h * 0.54);
      c.closePath();
      c.fill();
    } else {
      // Glowing red no-entry circle with white horizontal bar
      c.fillStyle = '#ef4444';
      c.beginPath();
      c.arc(w * 0.5, h * 0.5, 42, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#ffffff';
      c.fillRect(30, h * 0.5 - 10, w - 60, 20);
    }
  }, { isSignage: true, key: `esc-traffic-${isEntry ? 'go' : 'stop'}` });
}

// 3. TGV Cinemas IMAX Diamond-Spotlight Charcoal Soffit (verified 00:08:24–00:08:48)
function createTgvDiamondSoffitTextures(THREE) {
  const albedo = makeCanvasTex(THREE, 512, 256, (c, w, h) => {
    c.fillStyle = '#292726';
    c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(255,255,255,0.06)';
    c.lineWidth = 2;
    for (let x = 0; x < w; x += 64) {
      c.beginPath();
      c.moveTo(x, 0);
      c.lineTo(x, h);
      c.stroke();
    }
    for (let col = 0; col < 6; col++) {
      const cx = 42 + col * 84;
      for (const cy of [64, 192]) {
        c.fillStyle = '#fef3c7';
        c.beginPath();
        c.moveTo(cx, cy - 14);
        c.lineTo(cx + 14, cy);
        c.lineTo(cx, cy + 14);
        c.lineTo(cx - 14, cy);
        c.closePath();
        c.fill();
      }
    }
  }, { repeatX: 2, repeatY: 1, key: 'esc-tgv-soffit-albedo' });

  const emissive = makeCanvasTex(THREE, 512, 256, (c, w, h) => {
    c.fillStyle = '#000000';
    c.fillRect(0, 0, w, h);
    for (let col = 0; col < 6; col++) {
      const cx = 42 + col * 84;
      for (const cy of [64, 192]) {
        const grad = c.createRadialGradient(cx, cy, 2, cx, cy, 20);
        grad.addColorStop(0, '#fff7d6');
        grad.addColorStop(0.55, '#f59e0b');
        grad.addColorStop(1, '#000000');
        c.fillStyle = grad;
        c.beginPath();
        c.arc(cx, cy, 20, 0, Math.PI * 2);
        c.fill();
      }
    }
  }, { repeatX: 2, repeatY: 1, srgb: false, key: 'esc-tgv-soffit-emissive' });

  return { albedo, emissive };
}

// 4. TGV Cinemas Frosted-White & Crimson Curved Newel Logo Wrap w/ Cascading Stars (POV-18!)
function createTgvNewelWrapTexture(THREE, crimsonWash = false) {
  return makeCanvasTex(THREE, 256, 256, (c, w, h) => {
    if (crimsonWash) {
      const g = c.createRadialGradient(w * 0.45, h * 0.45, 12, w * 0.5, h * 0.5, w * 0.72);
      g.addColorStop(0, '#ff3b30');
      g.addColorStop(0.55, '#b91c1c');
      g.addColorStop(1, '#5c0b10');
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
    } else {
      const g = c.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#f3f4f6');
      g.addColorStop(0.6, '#d9dde3');
      g.addColorStop(1, '#b8bfc9');
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
      // Soft crimson glow edge reflection matching 3F TGV neon foyer
      const redEdge = c.createLinearGradient(0, 0, w * 0.55, 0);
      redEdge.addColorStop(0, 'rgba(220, 38, 38, 0.34)');
      redEdge.addColorStop(1, 'rgba(220, 38, 38, 0)');
      c.fillStyle = redEdge;
      c.fillRect(0, 0, w * 0.55, h);
    }
    c.fillStyle = '#991b1b';
    c.fillRect(0, 0, w, 10);
    c.fillRect(0, h - 14, w, 14);
    // Iconic cursive TGV script + cascading shooting stars arc
    c.fillStyle = crimsonWash ? '#ffffff' : '#991b1b';
    c.font = 'italic 900 72px Georgia, "Times New Roman", serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    fitFillText(c, 'TGV', w * 0.38, h * 0.48, w * 0.56);
    // 5 Cascading shooting stars sweeping upward right of TGV
    const stars = [[154, 118, 12], [178, 98, 14], [202, 82, 16], [224, 72, 12], [186, 134, 10]];
    c.fillStyle = crimsonWash ? '#fecaca' : '#475569';
    for (const [sx, sy, sr] of stars) {
      c.beginPath();
      for (let p = 0; p < 5; p++) {
        const a1 = -Math.PI / 2 + (p * 2 * Math.PI) / 5;
        const a2 = a1 + Math.PI / 5;
        if (p === 0) c.moveTo(sx + Math.cos(a1) * sr, sy + Math.sin(a1) * sr);
        else c.lineTo(sx + Math.cos(a1) * sr, sy + Math.sin(a1) * sr);
        c.lineTo(sx + Math.cos(a2) * sr * 0.44, sy + Math.sin(a2) * sr * 0.44);
      }
      c.closePath();
      c.fill();
    }
    c.fillStyle = crimsonWash ? '#fef2f2' : '#1e293b';
    c.font = '800 22px system-ui, sans-serif';
    fitFillText(c, 'CINEMAS', w * 0.50, h * 0.72, w * 0.84);
    c.fillStyle = '#facc15';
    c.fillRect(42, h * 0.80, w - 84, 24);
    c.fillStyle = '#111827';
    c.font = '900 14px system-ui, sans-serif';
    fitFillText(c, '3F • MAYBANK IMAX', w * 0.5, h * 0.80 + 12, w - 96);
  }, { isSignage: true, key: `esc-tgv-newel-${crimsonWash ? 'red' : 'frost'}` });
}

// 5. TGV Cinemas Crimson-Red & Glass Exterior Balustrade Decal (POV-18!)
function createImaxGlassDecalTexture(THREE) {
  return makeCanvasTex(THREE, 512, 128, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0, '#5c0b12');
    g.addColorStop(0.5, '#c81e2b');
    g.addColorStop(1, '#5c0b12');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(254, 202, 202, 0.28)';
    c.lineWidth = 3;
    for (let x = -40; x < w + 40; x += 48) {
      c.beginPath();
      c.moveTo(x, h);
      c.lineTo(x + 56, 0);
      c.stroke();
    }
    c.fillStyle = '#ffffff';
    c.font = 'italic 900 38px Georgia, serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    fitFillText(c, 'TGV Cinemas  ★ ★ ★  MAYBANK IMAX', w * 0.5, h * 0.52, w * 0.84);
    c.fillStyle = '#facc15';
    c.fillRect(0, 0, w, 5);
    c.fillRect(0, h - 5, w, 5);
  }, { isSignage: true, key: 'esc-tgv-crimson-glass' });
}

// (Removed opaque Oval Rim vinyl wraps & protruding landing tactile pad texture)

// 7. Yellow Escalator Safety Caution Decal (verified prom_1f.jpg, 01:57:15)
function createSafetyDecalTexture(THREE, isRainforest = false) {
  return makeCanvasTex(THREE, 256, 256, (c, w, h) => {
    c.fillStyle = isRainforest ? '#2e5b43' : '#facc15';
    c.fillRect(0, 0, w, h);
    c.strokeStyle = '#111827';
    c.lineWidth = 8;
    c.strokeRect(4, 4, w - 8, h - 8);

    // Red AWAS CAUTION header
    c.fillStyle = '#dc2626';
    c.fillRect(10, 10, w - 20, 48);
    c.fillStyle = '#ffffff';
    c.font = '900 24px system-ui, sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    fitFillText(c, 'AWAS • CAUTION', w * 0.5, 34, w * 0.82);

    // 4 blue circular safety pictograms (2x2 grid)
    const centers = [
      [74, 114, 'HOLD'],
      [182, 114, 'STEP'],
      [74, 198, 'CHILD'],
      [182, 198, 'NO CART']
    ];
    for (const [cx, cy, lbl] of centers) {
      c.fillStyle = '#1d4ed8';
      c.beginPath();
      c.arc(cx, cy, 30, 0, Math.PI * 2);
      c.fill();
      c.strokeStyle = '#ffffff';
      c.lineWidth = 3;
      c.stroke();

      c.fillStyle = '#ffffff';
      c.font = '800 12px system-ui, sans-serif';
      fitFillText(c, lbl, cx, cy, 48);
    }
  }, { isSignage: true, key: `esc-safety-${isRainforest ? 'rf' : 'std'}` });
}

// 9. Pinch-Guard Triangular Warning Deflector (verified 01:40:27)
function createPinchGuardTexture(THREE) {
  return makeCanvasTex(THREE, 128, 128, (c, w, h) => {
    c.fillStyle = '#facc15';
    c.fillRect(0, 0, w, h);
    c.strokeStyle = '#dc2626';
    c.lineWidth = 10;
    c.beginPath();
    c.moveTo(w * 0.5, 14);
    c.lineTo(w - 14, h - 16);
    c.lineTo(14, h - 16);
    c.closePath();
    c.stroke();

    c.fillStyle = '#111827';
    c.font = '900 44px system-ui, sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    fitFillText(c, '!', w * 0.5, h * 0.62, w * 0.5);
  }, { isSignage: true, key: 'esc-pinch-guard' });
}

// 10. Wing-Color-Coded Vertical Safety Bollard (1 shared Hi-DPI texture per wing -> 7 total!)
function createBollardFaceTexture(THREE, wing) {
  const meta = WING_META[wing] || WING_META.old;
  return makeCanvasTex(THREE, 256, 512, (c, w, h) => {
    c.fillStyle = '#181a1f';
    c.fillRect(0, 0, w, h);
    c.fillStyle = meta.headerHex;
    c.fillRect(0, 0, w, 180);
    c.fillStyle = meta.accentHex;
    c.fillRect(0, 172, w, 8);
    c.fillStyle = meta.textHex;
    c.font = '900 44px system-ui, sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    fitFillText(c, '1 UTAMA', w * 0.5, 72, w * 0.86);
    c.font = '800 26px system-ui, sans-serif';
    fitFillText(c, meta.label, w * 0.5, 136, w * 0.86);
    c.fillStyle = '#dc2626';
    c.fillRect(12, 196, w - 24, 48);
    c.fillStyle = '#ffffff';
    c.font = '900 22px system-ui, sans-serif';
    fitFillText(c, 'AWAS • CAUTION', w * 0.5, 220, w * 0.84);
    const icons = ['HOLD', 'STEP', 'CHILD', 'SAFE'];
    for (let i = 0; i < 4; i++) {
      const cy = 284 + i * 56;
      c.fillStyle = '#1d4ed8';
      c.beginPath();
      c.arc(w * 0.5, cy, 22, 0, Math.PI * 2);
      c.fill();
      c.strokeStyle = '#ffffff';
      c.lineWidth = 3;
      c.stroke();
      c.fillStyle = '#ffffff';
      c.font = '800 13px system-ui, sans-serif';
      fitFillText(c, icons[i], w * 0.5, cy, 36, 9);
    }
  }, { isSignage: true, key: `esc-bollard:${wing}` });
}

// 11. Escalator-Well Collar Directional Plaque (2 shared Hi-DPI textures: UP / DOWN!)
function createWellPlaqueTexture(THREE, arrow) {
  const isUp = arrow === '↑';
  return makeCanvasTex(THREE, 512, 128, (c, w, h) => {
    c.fillStyle = '#1f2937';
    c.fillRect(0, 0, w, h);
    c.fillStyle = isUp ? '#4ade80' : '#facc15';
    c.fillRect(0, h - 12, w, 12);
    c.fillStyle = '#ffffff';
    c.font = '900 46px system-ui, sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    fitFillText(c, isUp ? '↑  ESCALATOR  •  UP' : '↓  ESCALATOR  •  DOWN', w * 0.5, h * 0.46, w * 0.86);
  }, { isSignage: true, key: `esc-well:${isUp ? 'up' : 'dn'}` });
}

// 12. Promenade Paired Stainless Waste / Recycling Bin Front Decal (verified prom_1f.jpg)
function createBinLabelTexture(THREE, isRecycling) {
  return makeCanvasTex(THREE, 128, 256, (c, w, h) => {
    c.fillStyle = isRecycling ? '#15803d' : '#334155';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#ffffff';
    c.font = '900 18px system-ui, sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    fitFillText(c, isRecycling ? 'RECYCLING' : 'GENERAL', w * 0.5, 72, w * 0.84);
    fitFillText(c, isRecycling ? 'BIN' : 'WASTE', w * 0.5, 98, w * 0.84);
    c.strokeStyle = '#ffffff';
    c.lineWidth = 4;
    c.beginPath();
    c.arc(w * 0.5, 168, 28, 0, Math.PI * 2);
    c.stroke();
  }, { isSignage: true, key: `esc-bin:${isRecycling ? 'rec' : 'wst'}` });
}

export function build(ctx) {
  const { THREE, FLOORS, ESCALATOR_BANKS, group } = ctx;
  if (!Array.isArray(ESCALATOR_BANKS) || !Array.isArray(FLOORS)) return;

  // ==========================================================================
  // SHARED PBR MATERIALS (Interned globally via materialRegistry for zero duplicate shaders!)
  // ==========================================================================
  const brushedStainlessMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#c2cbd4',
    roughness: 0.24,
    metalness: 0.86,
    envMapIntensity: 1.25
  }));
  const satinSilverCladMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#9ba3ad',
    roughness: 0.30,
    metalness: 0.78,
    envMapIntensity: 1.15
  }));
  const charcoalMetalMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#23262c',
    roughness: 0.38,
    metalness: 0.62
  }));
  const warmOakMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#8f643e',
    roughness: 0.46,
    metalness: 0.08
  }));
  const brassMedallionMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#c6a46c',
    roughness: 0.28,
    metalness: 0.82
  }));
  const rfSageGreenMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#2e5b43',
    roughness: 0.30,
    metalness: 0.22
  }));
  const burgundyTrimMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#7c1d24',
    roughness: 0.28,
    metalness: 0.24
  }));
  const yellowSafetyMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#facc15',
    roughness: 0.36,
    metalness: 0.10
  }));
  const redSafetyLineMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#dc2626',
    roughness: 0.36,
    metalness: 0.12
  }));
  const darkMatFloorMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#2b2e34',
    roughness: 0.88,
    metalness: 0.04
  }));

  // Emissive accent materials (kept strictly below bloom blowout threshold)
  const warmRailLedMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#fef3c7',
    emissive: '#fcd34d',
    emissiveIntensity: 0.72,
    roughness: 0.25,
    metalness: 0.05
  }));
  const goldSkirtLedMat = new THREE.MeshStandardMaterial({
    color: '#fde68a',
    emissive: '#f59e0b',
    emissiveIntensity: 0.82,
    roughness: 0.25,
    metalness: 0.05
  });
  goldSkirtLedMat.userData = { animated: true };
  const tgvRedLedMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#fecaca',
    emissive: '#ef4444',
    emissiveIntensity: 0.78,
    roughness: 0.25,
    metalness: 0.05
  }));
  const soffitDownlightMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#fffbeb',
    emissive: '#fde68a',
    emissiveIntensity: 0.95,
    roughness: 0.2,
    metalness: 0.05
  }));

  // Textured materials (illuminated white-slatted ribbed underside + green directional & WINDLAB side graphics!)
  const ovalSoffitTex = createOvalWhiteRibbedSoffitTextures(THREE);
  const ovalWhiteRibSoffitMat = internMaterial(new THREE.MeshStandardMaterial({
    map: ovalSoffitTex.albedo,
    emissive: '#fffdf7',
    emissiveMap: ovalSoffitTex.emissive,
    emissiveIntensity: 0.72,
    roughness: 0.30,
    metalness: 0.16
  }));
  const ovalWhiteSlatMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#f8fafc',
    emissive: '#f1f5f9',
    emissiveIntensity: 0.38,
    roughness: 0.32,
    metalness: 0.18
  }));
  const ovalGreenDirMat = internMaterial(new THREE.MeshStandardMaterial({
    map: createOvalGreenDirWrapTexture(THREE),
    emissive: '#15803d',
    emissiveIntensity: 0.18,
    roughness: 0.30,
    metalness: 0.18
  }));
  const ovalWindlabMat = internMaterial(new THREE.MeshStandardMaterial({
    map: createOvalWindlabWrapTexture(THREE),
    emissive: '#f5b82e',
    emissiveIntensity: 0.16,
    roughness: 0.28,
    metalness: 0.20
  }));

  // Oval Criss-Cross (oval-x) 3-tier glass balustrade attraction ad wrap materials
  const ovalXSurfingTex = createOvalXSurfingWrapTexture(THREE);
  const ovalXSurfingWrapMat = new THREE.MeshStandardMaterial({
    map: ovalXSurfingTex,
    emissive: '#ffffff',
    emissiveMap: ovalXSurfingTex,
    emissiveIntensity: 0.18,
    roughness: 0.24,
    metalness: 0.12
  });
  const ovalXRainforestTex = createOvalXRainforestWrapTexture(THREE);
  const ovalXRainforestWrapMat = new THREE.MeshStandardMaterial({
    map: ovalXRainforestTex,
    emissive: '#ffffff',
    emissiveMap: ovalXRainforestTex,
    emissiveIntensity: 0.16,
    roughness: 0.26,
    metalness: 0.10
  });
  const ovalXWindlabTex = createOvalXWindlabWrapTexture(THREE);
  const ovalXWindlabWrapMat = new THREE.MeshStandardMaterial({
    map: ovalXWindlabTex,
    emissive: '#ffffff',
    emissiveMap: ovalXWindlabTex,
    emissiveIntensity: 0.18,
    roughness: 0.24,
    metalness: 0.16
  });

  // Hitachi landing newel directional LED traffic indicators (GO green arrow / STOP red bar)
  const trafficGoTex = createTrafficIndicatorTexture(THREE, true);
  const trafficGoMat = new THREE.MeshStandardMaterial({
    map: trafficGoTex,
    emissive: '#22c55e',
    emissiveMap: trafficGoTex,
    emissiveIntensity: 0.72,
    roughness: 0.22,
    metalness: 0.12
  });
  const trafficStopTex = createTrafficIndicatorTexture(THREE, false);
  const trafficStopMat = new THREE.MeshStandardMaterial({
    map: trafficStopTex,
    emissive: '#ef4444',
    emissiveMap: trafficStopTex,
    emissiveIntensity: 0.68,
    roughness: 0.22,
    metalness: 0.12
  });

  const tgvSoffitTex = createTgvDiamondSoffitTextures(THREE);
  const tgvDiamondSoffitMat = new THREE.MeshStandardMaterial({
    map: tgvSoffitTex.albedo,
    emissive: '#fbbf24',
    emissiveMap: tgvSoffitTex.emissive,
    emissiveIntensity: 0.88,
    roughness: 0.42,
    metalness: 0.44
  });
  tgvDiamondSoffitMat.userData = { animated: true };

  const tgvNewelWrapMat = internMaterial(new THREE.MeshStandardMaterial({
    map: createTgvNewelWrapTexture(THREE, false),
    emissive: '#fee2e2',
    emissiveIntensity: 0.24,
    roughness: 0.22,
    metalness: 0.16
  }));
  const tgvNewelCrimsonMat = internMaterial(new THREE.MeshStandardMaterial({
    map: createTgvNewelWrapTexture(THREE, true),
    emissive: '#ef4444',
    emissiveIntensity: 0.65,
    roughness: 0.22,
    metalness: 0.14
  }));

  const imaxGlassDecalMat = internMaterial(new THREE.MeshStandardMaterial({
    map: createImaxGlassDecalTexture(THREE),
    emissive: '#dc2626',
    emissiveIntensity: 0.48,
    roughness: 0.22,
    metalness: 0.18
  }));

  const yellowSafetyDecalMat = internMaterial(new THREE.MeshStandardMaterial({
    map: createSafetyDecalTexture(THREE, false),
    roughness: 0.34,
    metalness: 0.08
  }));

  const rfSafetyDecalMat = internMaterial(new THREE.MeshStandardMaterial({
    map: createSafetyDecalTexture(THREE, true),
    roughness: 0.34,
    metalness: 0.08
  }));

  const pinchGuardMat = internMaterial(new THREE.MeshStandardMaterial({
    map: createPinchGuardTexture(THREE),
    roughness: 0.34,
    metalness: 0.08,
    side: THREE.DoubleSide
  }));

  const binWasteLabelMat = internMaterial(new THREE.MeshStandardMaterial({
    map: createBinLabelTexture(THREE, false),
    roughness: 0.4,
    metalness: 0.1
  }));
  const binRecycleLabelMat = internMaterial(new THREE.MeshStandardMaterial({
    map: createBinLabelTexture(THREE, true),
    roughness: 0.4,
    metalness: 0.1
  }));

  // Cached per-wing bollard & directional well-plaque materials
  const bollardMatCache = new Map();
  function getBollardFaceMat(wing) {
    let m = bollardMatCache.get(wing);
    if (!m) {
      m = internMaterial(new THREE.MeshStandardMaterial({
        map: createBollardFaceTexture(THREE, wing),
        roughness: 0.32,
        metalness: 0.18
      }));
      bollardMatCache.set(wing, m);
    }
    return m;
  }

  const plaqueMatCache = new Map();
  function getWellPlaqueMat(arrow) {
    let m = plaqueMatCache.get(arrow);
    if (!m) {
      m = internMaterial(new THREE.MeshStandardMaterial({
        map: createWellPlaqueTexture(THREE, arrow),
        roughness: 0.34,
        metalness: 0.14
      }));
      plaqueMatCache.set(arrow, m);
    }
    return m;
  }

  // ==========================================================================
  // SHARED REUSABLE GEOMETRIES & DIMENSION CACHE (Zero redundant GPU buffers!)
  // ==========================================================================
  const boxGeoCache = new Map();
  function getBoxGeo(w, h, d) {
    const key = `${Math.round(w * 1000)}_${Math.round(h * 1000)}_${Math.round(d * 1000)}`;
    let g = boxGeoCache.get(key);
    if (!g) {
      g = new THREE.BoxGeometry(w, h, d);
      boxGeoCache.set(key, g);
    }
    return g;
  }
  const planeGeoCache = new Map();
  function getPlaneGeo(w, h) {
    const key = `${Math.round(w * 1000)}_${Math.round(h * 1000)}`;
    let g = planeGeoCache.get(key);
    if (!g) {
      g = new THREE.PlaneGeometry(w, h);
      planeGeoCache.set(key, g);
    }
    return g;
  }

  const downlightBezelGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.022, 12);
  const downlightLensGeo = new THREE.CylinderGeometry(0.082, 0.082, 0.026, 12);
  const spigotPostGeo = new THREE.BoxGeometry(0.055, 0.16, 0.068);
  const safetyDecalGeo = new THREE.BoxGeometry(0.26, 0.20, 0.008);
  const tgvNewelWrapGeo = new THREE.BoxGeometry(0.94, 0.72, 0.012);
  const trafficLensGeo = new THREE.PlaneGeometry(0.072, 0.072);
  const bollardBodyGeo = new THREE.BoxGeometry(0.16, 1.06, 0.14);
  const bollardCapGeo = new THREE.BoxGeometry(0.18, 0.035, 0.16);
  const bollardFaceGeo = new THREE.PlaneGeometry(0.135, 1.00);
  const combSideLineGeo = new THREE.BoxGeometry(1.32, 0.008, 0.045);
  const landingMatGeo = new THREE.BoxGeometry(0.46, 0.005, 1.32);
  const pinchGuardGeo = new THREE.BoxGeometry(0.24, 0.24, 0.016);
  const wellPlaqueGeo = new THREE.BoxGeometry(1.48, 0.34, 0.024);
  const owMedallionGeo = new THREE.BoxGeometry(0.14, 0.14, 0.024);
  const binBodyGeo = new THREE.CylinderGeometry(0.19, 0.19, 0.76, 14);
  const binRimGeo = new THREE.CylinderGeometry(0.20, 0.20, 0.04, 14);
  const binLabelGeo = new THREE.PlaneGeometry(0.22, 0.42);

  function addMesh(parent, geo, mat, x, y, z, rx = 0, ry = 0, rz = 0) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (rx || ry || rz) m.rotation.set(rx, ry, rz);
    m.castShadow = false;
    m.receiveShadow = false;
    parent.add(m);
    return m;
  }

  // Track landings so paired side-by-side banks don't double-spawn overlapping bollards
  const placedBollards = new Set();
  const placedPromBins = new Set();

  // ==========================================================================
  // 1. PER-BANK ESCALATOR ARCHITECTURE, SOFFITS, LEDS, DECALS & BOLLARDS
  // ==========================================================================
  for (let i = 0; i < ESCALATOR_BANKS.length; i++) {
    const bank = ESCALATOR_BANKS[i];
    const lowerFloorObj = FLOORS[bank.lowerFloor];
    const upperFloorObj = FLOORS[bank.upperFloor];
    if (!lowerFloorObj || !upperFloorObj) continue;

    const y0 = lowerFloorObj.y;
    const y1 = upperFloorObj.y;
    const dx = bank.xEnd - bank.xStart;
    const dy = y1 - y0;
    const length = Math.hypot(dx, dy);
    const dirSign = dx >= 0 ? 1 : -1;
    const absAngle = Math.atan2(dy, Math.abs(dx));
    const sinA = Math.sin(absAngle);
    const cosA = Math.cos(absAngle);
    const cx = (bank.xStart + bank.xEnd) * 0.5;
    const cy = (y0 + y1) * 0.5;

    const isTgv = bank.theme === 'tgv-imax';
    const isRf = bank.theme === 'rainforest-green';
    const isHighstreet = bank.wing === 'oval';
    const isOvalRim = bank.wing === 'oval-rim';
    const isOvalX = bank.wing === 'oval-x';
    const isOldWing = bank.wing === 'old';
    const isPromenade = bank.wing === 'promenade';

    // Defensive Phase 3A guard: never emit South-side Rainforest green escalator overlays into POV-27 / POV-28
    if (isRf && bank.z > 0 && (bank.lowerFloor === 1 || bank.lowerFloor === 2)) continue;

    const bankGroup = new THREE.Group();
    bankGroup.position.set(cx, cy, bank.z);
    group.add(bankGroup);

    const incline = new THREE.Group();
    incline.rotation.z = dx < 0 ? Math.atan2(-dy, -dx) : Math.atan2(dy, dx);
    bankGroup.add(incline);

    const setInclinedPos = (mesh, H, zPos, xShift = 0) => {
      mesh.position.set(dirSign * (H * sinA + xShift), H * cosA, zPos);
    };

    // --- A. UNDER-SOFFIT ARCHITECTURAL CLADDING & B. OUTER TRUSS SIDE CLADDING ---
    // (Skip on `oval-x` crisscrossed atrium banks — traversalSystems.js renders bespoke stainless trusses,
    //  curved white/green/WINDLAB fairings & dark-gapped slatted undersides directly per #576/#580!)
    if (!isOvalX) {
      const soffitH = -0.685;
      const soffitThick = 0.022;
      const dLSoffit = (-soffitH + (soffitThick * 0.5) * cosA + 0.025) / Math.max(0.25, sinA);
      const soffitLen = Math.max(0.5, length - dLSoffit - 0.06);

      const activeSoffitMat =
        isHighstreet || isOvalRim
          ? ovalWhiteRibSoffitMat
          : isTgv
          ? tgvDiamondSoffitMat
          : brushedStainlessMat;

      const soffitMesh = new THREE.Mesh(
        getBoxGeo(soffitLen, soffitThick, bank.width * 0.88),
        activeSoffitMat
      );
      setInclinedPos(soffitMesh, soffitH, 0, dLSoffit * 0.5);
      soffitMesh.castShadow = false;
      soffitMesh.receiveShadow = false;
      incline.add(soffitMesh);

      // 3D Illuminated White Transverse Ribbed Slats along Oval & Highstreet Escalator Undersides (POV-30 & POV-31!)
      if (isOvalRim || isHighstreet) {
        const ribGeo = getBoxGeo(0.11, 0.044, bank.width * 0.84);
        const ribCount = 10;
        for (let r = 0; r < ribCount; r++) {
          const frac = (r + 0.5) / ribCount - 0.5;
          const rib = new THREE.Mesh(ribGeo, ovalWhiteSlatMat);
          setInclinedPos(rib, soffitH - 0.026, 0, dLSoffit * 0.5 + frac * (soffitLen - 0.5));
          rib.castShadow = false;
          incline.add(rib);
        }
      }

      // Recessed circular soffit downlights on Old Wing & Rainforest flights (verified 01:11:33, 01:50:39)
      if ((isOldWing && !isTgv) || isRf) {
        const dlCount = 4;
        for (let d = 0; d < dlCount; d++) {
          const frac = (d + 0.5) / dlCount - 0.5;
          const localXShift = dLSoffit * 0.5 + frac * (soffitLen - 0.8);
          const bezel = new THREE.Mesh(downlightBezelGeo, charcoalMetalMat);
          setInclinedPos(bezel, soffitH - 0.012, 0, localXShift);
          const lens = new THREE.Mesh(downlightLensGeo, soffitDownlightMat);
          setInclinedPos(lens, soffitH - 0.015, 0, localXShift);
          bezel.castShadow = false;
          lens.castShadow = false;
          incline.add(bezel, lens);
        }
      }

      // --- B. OUTER TRUSS SIDE CLADDING (Green Directional & 'WINDLAB' Branded Side Graphics on Oval / Highstreet!) ---
      if (isOvalRim || isHighstreet) {
        const dLTruss = (0.48 + 0.22 * cosA - 0.01) / Math.max(0.25, sinA);
        const sidePanelLen = Math.max(0.5, length - dLTruss - 0.04);
        const sideGeo = getBoxGeo(sidePanelLen, 0.42, 0.020);
        const sideGraphicMat = bank.lowerFloor >= 2 ? ovalWindlabMat : ovalGreenDirMat;
        for (const zSign of [-1, 1]) {
          const panel = new THREE.Mesh(sideGeo, sideGraphicMat);
          setInclinedPos(panel, -0.45, zSign * (bank.width * 0.45 + 0.014), dLTruss * 0.5);
          panel.castShadow = false;
          incline.add(panel);
        }
      }
    }

    // --- C. UNDER-RAIL LED STRIPS, BRUSHED STAINLESS DECKING & BALUSTRADE SPIGOTS ---
    const balHalfZ = isOvalX ? 0.618 : bank.width * 0.44;
    const railLedMat = isTgv
      ? tgvRedLedMat
      : isHighstreet
      ? goldSkirtLedMat
      : warmRailLedMat;

    const railLedGeo = getBoxGeo(length - 0.14, 0.022, 0.020);
    const deckTrimGeo = getBoxGeo(length - 0.10, 0.030, 0.045);

    for (const zSign of [-1, 1]) {
      const zSide = zSign * balHalfZ;

      // Under-rail warm architectural LED strip
      const railLed = new THREE.Mesh(railLedGeo, railLedMat);
      setInclinedPos(railLed, 0.835, zSign * (balHalfZ - 0.025));
      railLed.castShadow = false;
      incline.add(railLed);

      // Brushed stainless outer decking profile
      const deckTrim = new THREE.Mesh(deckTrimGeo, brushedStainlessMat);
      setInclinedPos(deckTrim, 0.068, zSign * (balHalfZ + 0.022));
      deckTrim.castShadow = false;
      incline.add(deckTrim);

      // Old Wing GF -> 1F deep burgundy-red balustrade skirt accent (verified 01:53:15)
      if (isOldWing && bank.lowerFloor === 1) {
        const burgStrip = new THREE.Mesh(
          getBoxGeo(length - 0.16, 0.065, 0.018),
          burgundyTrimMat
        );
        setInclinedPos(burgStrip, 0.11, zSign * (balHalfZ - 0.015));
        burgStrip.castShadow = false;
        incline.add(burgStrip);
      }

      // 5 evenly spaced brushed-stainless glass clamp spigots along balustrade base
      for (let s = 0; s < 5; s++) {
        const xOff = ((s + 0.5) / 5 - 0.5) * (length - 0.8);
        const spigot = new THREE.Mesh(spigotPostGeo, brushedStainlessMat);
        setInclinedPos(spigot, 0.095, zSide, xOff);
        spigot.castShadow = false;
        incline.add(spigot);
      }
    }

    // --- D. EXTERIOR GLASS BALUSTRADE AD WRAPS (TGV IMAX + 3-TIER OVAL CRISS-CROSS ATTRACTION WRAPS!) ---
    if (isTgv) {
      // Crimson-red TGV Cinemas / MAYBANK IMAX vinyl wraps on both outer glass balustrades
      const wrapGeo = getBoxGeo(length - 0.26, 0.68 * cosA, 0.010);
      for (const zSign of [-1, 1]) {
        const wrap = new THREE.Mesh(wrapGeo, imaxGlassDecalMat);
        setInclinedPos(wrap, 0.45, zSign * (balHalfZ + 0.024));
        wrap.castShadow = false;
        incline.add(wrap);
      }
    } else if (isOvalX) {
      // Real 1 Utama Oval Criss-Cross (oval-x) 3-Tiered Glass Balustrade Attraction Ad Wraps:
      //   Bottom (LG->G, G->1F): Blue SURFING SPORT IN THE CITY (FlowRider)
      //   Middle (1F->2F):       Green GF RAINFOREST
      //   Top    (2F->3F, 3F->4F): Navy/Gold WINDLAB Let's FLY
      const ovalXWrapMat =
        bank.lowerFloor <= 1
          ? ovalXSurfingWrapMat
          : bank.lowerFloor === 2
          ? ovalXRainforestWrapMat
          : ovalXWindlabWrapMat;
      const wrapLen = Math.max(3.6, length - 0.56);
      const wrapH = 0.64 * cosA;
      const wrapPlaneGeo = getPlaneGeo(wrapLen, wrapH);
      const wrapTrimGeo = getBoxGeo(wrapLen + 0.02, 0.014, 0.010);
      for (const zSign of [-1, 1]) {
        const wrapZ = zSign * (balHalfZ + 0.016);
        const wrap = new THREE.Mesh(wrapPlaneGeo, ovalXWrapMat);
        setInclinedPos(wrap, 0.45, wrapZ);
        if (zSign < 0) wrap.rotation.y = Math.PI;
        wrap.castShadow = false;
        incline.add(wrap);

        // Slim brushed-chrome horizontal trim rails framing top & bottom of the laminated glass ad wrap
        const topTrim = new THREE.Mesh(wrapTrimGeo, brushedStainlessMat);
        topTrim.position.set(wrap.position.x, wrap.position.y + wrapH * 0.5 + 0.007, wrapZ);
        const botTrim = new THREE.Mesh(wrapTrimGeo, brushedStainlessMat);
        botTrim.position.set(wrap.position.x, wrap.position.y - wrapH * 0.5 - 0.007, wrapZ);
        topTrim.castShadow = false;
        botTrim.castShadow = false;
        incline.add(topTrim, botTrim);
      }
    }

    // --- E. LANDINGS: COMB-PLATE WARNING LINES, TACTILE STRIPS, SAFETY DECALS & BOLLARDS ---
    const landings = [
      {
        xPlate: bank.xStart - dirSign * 0.56,
        xTactile: bank.xStart - dirSign * 1.46,
        xBollard: bank.xStart - dirSign * 1.28,
        y: y0,
        sign: -dirSign,
        floorCode: lowerFloorObj.code,
        floorIdx: bank.lowerFloor,
        isBottom: true
      },
      {
        xPlate: bank.xEnd + dirSign * 0.56,
        xTactile: bank.xEnd + dirSign * 1.46,
        xBollard: bank.xEnd + dirSign * 1.28,
        y: y1,
        sign: dirSign,
        floorCode: upperFloorObj.code,
        floorIdx: bank.upperFloor,
        isBottom: false
      }
    ];

    for (const ld of landings) {
      const isEntry = (ld.isBottom && bank.direction === 1) || (!ld.isBottom && bank.direction === -1);

      // Yellow comb-plate side demarcation borders + flush outer approach hairline
      for (const zSign of [-1, 1]) {
        addMesh(group, combSideLineGeo, yellowSafetyMat, ld.xPlate, ld.y + 0.043, bank.z + zSign * (bank.width * 0.42));
      }
      addMesh(
        group,
        getBoxGeo(0.042, 0.006, bank.width * 0.84),
        yellowSafetyMat,
        ld.xPlate + ld.sign * 0.665,
        ld.y + 0.042,
        bank.z
      );

      // (Removed protruding yellow-dot tactile pads beside comb plates — fixes 4F-06!)

      // Promenade dark-grey recessed entrance mat behind comb plate (strictly y + 0.008)
      if (isPromenade) {
        addMesh(group, landingMatGeo, darkMatFloorMat, ld.xTactile + ld.sign * 0.36, ld.y + 0.008, bank.z);
      }

      // TGV 2F bottom landing thin red safety floor line (strictly y + 0.008)
      if (isTgv && ld.isBottom) {
        addMesh(
          group,
          getBoxGeo(0.10, 0.004, bank.width * 0.96),
          redSafetyLineMat,
          ld.xTactile - dirSign * 0.24,
          ld.y + 0.008,
          bank.z
        );
      }

      // Compact safety caution decals, flush Hitachi LED traffic indicators & TGV crimson/glass newel wraps!
      const newelCenterX = ld.xPlate - ld.sign * 0.06;
      const decalMat = isRf ? rfSafetyDecalMat : yellowSafetyDecalMat;
      const trafficMat = isEntry ? trafficGoMat : trafficStopMat;
      const trafficX = ld.xPlate + ld.sign * (isTgv || isRf ? 0.474 : 0.534);
      for (const zSign of [-1, 1]) {
        const zNewel = bank.z + zSign * balHalfZ;
        addMesh(group, safetyDecalGeo, decalMat, newelCenterX, ld.y + 0.24, zNewel - zSign * 0.052);
        // Flush Hitachi green-arrow / red-no-entry traffic indicator on front face of stainless/enamel newel inlet
        addMesh(
          group,
          trafficLensGeo,
          trafficMat,
          trafficX,
          ld.y + 0.23,
          zNewel,
          0,
          ld.sign > 0 ? Math.PI / 2 : -Math.PI / 2,
          0
        );
        if (isTgv) {
          addMesh(group, tgvNewelWrapGeo, zSign < 0 ? tgvNewelCrimsonMat : tgvNewelWrapMat, newelCenterX, ld.y + 0.46, zNewel + zSign * 0.054);
          addMesh(group, tgvNewelWrapGeo, zSign < 0 ? tgvNewelCrimsonMat : tgvNewelWrapMat, newelCenterX, ld.y + 0.46, zNewel - zSign * 0.058);
        } else if (isRf) {
          addMesh(group, safetyDecalGeo, rfSafetyDecalMat, newelCenterX, ld.y + 0.24, zNewel + zSign * 0.052);
        }
      }

      // Wing-color-coded vertical floor-indicator safety bollard (deduped for paired side-by-side banks;
      // on `oval-x`, anchor cleanly to outer South/North landing deck rims clear of center mouth divider!)
      const bollardSideTag = isOvalX ? (bank.z > -11.2 ? 'F' : 'R') : (bank.z >= 0 ? 'S' : 'N');
      const bollardKey = `${bank.wing}_${ld.floorIdx}_${Math.round(ld.xBollard)}_${bollardSideTag}`;
      if (!placedBollards.has(bollardKey)) {
        placedBollards.add(bollardKey);
        const outerZSign = isOvalX ? (bank.z > -11.2 ? 1 : -1) : (bank.z >= 0 ? 1 : -1);
        const bz = bank.z + outerZSign * balHalfZ;
        const bollardFaceMat = getBollardFaceMat(bank.wing);

        addMesh(group, bollardBodyGeo, charcoalMetalMat, ld.xBollard, ld.y + 0.53, bz);
        addMesh(group, bollardCapGeo, brushedStainlessMat, ld.xBollard, ld.y + 1.075, bz);
        // Front face (facing approaching pedestrians)
        addMesh(
          group,
          bollardFaceGeo,
          bollardFaceMat,
          ld.xBollard + ld.sign * 0.083,
          ld.y + 0.53,
          bz,
          0,
          ld.sign > 0 ? Math.PI / 2 : -Math.PI / 2,
          0
        );
        // Outer side face
        addMesh(
          group,
          bollardFaceGeo,
          bollardFaceMat,
          ld.xBollard,
          ld.y + 0.53,
          bz + outerZSign * 0.073,
          0,
          outerZSign > 0 ? 0 : Math.PI,
          0
        );
      }

      // Promenade twin brushed-stainless waste & recycling bins pulled cleanly clear of escalator entry beacons,
      // mouth aprons (>= 2.5m approach) & fluted columns (-21.2, ±4.1) per #694/#696!
      if (isPromenade && ld.floorIdx >= 1 && ld.floorIdx <= 3 && ld.isBottom) {
        const binKey = `prom_bin_${ld.floorIdx}_${bank.z >= 0 ? 'S' : 'N'}`;
        if (!placedPromBins.has(binKey)) {
          placedPromBins.add(binKey);
          const outerZSign = bank.z >= 0 ? 1 : -1;
          const baseZ = bank.z + outerZSign * (bank.width * 0.5 + 1.55);
          for (let b = 0; b < 2; b++) {
            const bx = ld.xPlate + ld.sign * 1.85 + (b === 0 ? -0.24 : 0.24);
            addMesh(group, binBodyGeo, brushedStainlessMat, bx, ld.y + 0.38, baseZ);
            addMesh(group, binRimGeo, charcoalMetalMat, bx, ld.y + 0.77, baseZ);
            addMesh(
              group,
              binLabelGeo,
              b === 0 ? binWasteLabelMat : binRecycleLabelMat,
              bx,
              ld.y + 0.42,
              baseZ + outerZSign * 0.195,
              0,
              outerZSign > 0 ? 0 : Math.PI,
              0
            );
          }
        }
      }
    }

    // --- F. ESCALATOR-WELL GUARDRAIL POSTS, PINCH-GUARD DEFLECTORS & WELL SIGNAGE ---
    // (Skip completely on `oval-x` — cantilevered open-void Oval flights have no slab well holes!)
    if (isOvalX) continue;
    const x0 = Math.min(bank.xStart, bank.xEnd);
    const x1 = Math.max(bank.xStart, bank.xEnd);
    const hasUpperStack = ESCALATOR_BANKS.some(
      (u) =>
        u.lowerFloor === bank.upperFloor &&
        Math.abs(u.z - bank.z) < 0.5 &&
        Math.abs(Math.min(u.xStart, u.xEnd) - x0) < 2.0
    );
    const wellXMin = x0 + (hasUpperStack ? 1.85 : 0.35);
    const railXMin = x0 + (hasUpperStack ? 3.65 : 0.35);
    const wellXMax = x1 - 0.04;
    const wellZMin = bank.z - 0.68;
    const wellZMax = bank.z + 0.68;
    const railLen = wellXMax - railXMin;

    // 1. Pinch-guard warning triangular deflector at ceiling-to-escalator scissor apex (verified 01:40:27)
    for (const zSign of [-1, 1]) {
      addMesh(
        group,
        pinchGuardGeo,
        pinchGuardMat,
        wellXMin + 0.18,
        y1 - 0.46,
        bank.z + zSign * 0.68,
        0,
        0,
        0
      );
    }

    // 2. Escalator-well collar directional plaque on outer side of upper well collar
    if (wellXMax - wellXMin > 2.0) {
      const arrow = bank.direction === 1 ? '↑' : '↓';
      const plaqueMat = getWellPlaqueMat(arrow);
      const outerWellZSign = bank.z >= 0 ? 1 : -1;
      addMesh(
        group,
        wellPlaqueGeo,
        plaqueMat,
        (wellXMin + wellXMax) * 0.5,
        y1 - 0.31,
        bank.z + outerWellZSign * 0.71,
        0,
        0,
        0
      );
    }

    // 3. Old Wing escalator-well warm-oak wood top-rail caps & square metallic geometric medallions (verified 00:13:48, 01:43:15)
    if (isOldWing && railLen > 0.8) {
      const railCx = (railXMin + wellXMax) * 0.5;
      const oakRailGeo = getBoxGeo(railLen, 0.046, 0.088);
      for (const zEdge of [wellZMin - 0.06, wellZMax + 0.06]) {
        addMesh(group, oakRailGeo, warmOakMat, railCx, y1 + 1.11, zEdge);
        // Decorative square brushed-brass medallions mounted on well glass
        const medCount = Math.max(2, Math.floor(railLen / 2.4));
        for (let m = 0; m < medCount; m++) {
          const mx = railXMin + ((m + 0.5) / medCount) * railLen;
          addMesh(group, owMedallionGeo, brassMedallionMat, mx, y1 + 0.62, zEdge);
        }
      }
    }
  }

  // (Section 2 PURGED Phase 3A: Removed fake POV-18 floor box stubs & pink floor plate at (-112.4, y3F, -15.7)
  //  so 3F TGV foyer marble floor is 100% clean for pov-18-hero.js; real tgv-imax bank wraps remain active above!)

  // Subtle live emissive shimmer on the Highstreet gold skirt LEDs & TGV diamond soffit
  // (zero per-frame geometry transforms -> 100% static batching preserved!)
  return {
    group,
    update(_dt, elapsed) {
      goldSkirtLedMat.emissiveIntensity = 0.78 + Math.sin(elapsed * 1.4) * 0.08;
      tgvDiamondSoffitMat.emissiveIntensity = 0.84 + Math.sin(elapsed * 1.9) * 0.08;
    }
  };
}
