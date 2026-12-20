// ============================================================================
// FIDELITY WORLD 3D MODULE — zone-upper-ez-ur
// Scope: 3F New Wing & Sportszone (y=24), 4F-5F Entertainment Zone (y=30),
//        UR Upper Roof (y=37) — Cleaned, Video-Matched & VRAM-optimized
// ============================================================================
import { createFidelityCanvasTexture } from '../../graphics/fidelity/index.js';
import { fitFillText } from '../../graphics/textFit.js';
import { internMaterial } from '../../engine/materialRegistry.js';

let _uzTexIdx = 0;
function makeCanvasTexture(THREE, width, height, drawFn, key = null) {
  const tex = createFidelityCanvasTexture(THREE, key || `uz_${width}x${height}_${++_uzTexIdx}`, width, height, drawFn, {
    isSignage: true
  });
  tex.userData = { ...(tex.userData || {}), isSignage: true };
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.anisotropy = 8;
  return tex;
}

function drawPillBoard(ctx, w, h, { bg = '#111827', border = '#facc15', title = '', subtitle = '', accent = '#facc15', lines = [] }) {
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = border;
  ctx.lineWidth = 6;
  ctx.strokeRect(8, 8, w - 16, h - 16);

  const maxW = Math.min(w - 36, Math.round(w * 0.84));
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = accent;
  ctx.font = `900 ${Math.round(h * 0.18)}px "Montserrat", "Arial Black", sans-serif`;
  fitFillText(ctx, title, w * 0.5, lines.length ? h * 0.22 : h * 0.40, maxW);

  if (subtitle) {
    ctx.fillStyle = '#e2e8f0';
    ctx.font = `600 ${Math.round(h * 0.10)}px "Montserrat", sans-serif`;
    fitFillText(ctx, subtitle, w * 0.5, lines.length ? h * 0.37 : h * 0.70, maxW);
  }

  if (lines.length) {
    ctx.font = `700 ${Math.round(h * 0.088)}px "Montserrat", sans-serif`;
    const startY = h * 0.53;
    const step = (h * 0.40) / Math.max(lines.length, 1);
    for (let i = 0; i < lines.length; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#ffffff' : '#cbd5e1';
      fitFillText(ctx, lines[i], w * 0.5, startY + i * step, maxW);
    }
  }
}

function drawEzWayfindingPill(ctx, w, h, { topText, bottomText, badge = '4F–5F EZ' }) {
  // Wing color-coded overhead pill sign matching 1 Utama Entertainment Zone palette
  ctx.fillStyle = '#18181b';
  ctx.fillRect(0, 0, w, h);

  // Left vibrant amber-gold Entertainment Zone color tab
  ctx.fillStyle = '#d97706';
  ctx.fillRect(0, 0, 118, h);
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 22px "Montserrat", "Arial Black", sans-serif';
  fitFillText(ctx, badge, 59, h * 0.5, 102);

  // Subtle horizontal divider & top/bottom trim
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  ctx.fillRect(132, h * 0.5 - 1, w - 152, 2);
  ctx.fillStyle = '#f59e0b';
  ctx.fillRect(0, 0, w, 5);
  ctx.fillRect(0, h - 5, w, 5);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 24px "Montserrat", sans-serif';
  fitFillText(ctx, topText, 138, h * 0.28, w - 160);

  ctx.fillStyle = '#fde68a';
  ctx.font = '700 22px "Montserrat", sans-serif';
  fitFillText(ctx, bottomText, 138, h * 0.72, w - 160);
}

function drawSecretGardenTrailPoster(ctx, w, h) {
  // 2025 Video Verified (00:56:27): Cream botanical-leaf poster with burgundy script
  // "The SECRET GARDEN", red "Take Lift At Rainforest" callout, and 7 stacked forest-green floor bars
  ctx.fillStyle = '#faf6ee';
  ctx.fillRect(0, 0, w, h);

  // Soft botanical leaf silhouettes at top-left & bottom-right corners
  ctx.fillStyle = 'rgba(22,101,52,0.14)';
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.ellipse(26 + i * 16, 22 + i * 10, 22, 8, -0.5 + i * 0.22, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(w - 26 - i * 14, h - 18 - i * 8, 22, 8, 0.5 - i * 0.2, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.strokeStyle = '#166534';
  ctx.lineWidth = 4;
  ctx.strokeRect(8, 8, w - 16, h - 16);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#881337';
  ctx.font = 'italic 700 18px "Cormorant Garamond", Georgia, serif';
  fitFillText(ctx, 'The', w * 0.5, 28, w - 36);
  ctx.font = '700 28px "Cormorant Garamond", Georgia, serif';
  fitFillText(ctx, 'SECRET GARDEN', w * 0.5, 52, w - 28);

  // Red "Take Lift At Rainforest" callout pill
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(20, 72, w - 40, 26);
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 13px "Montserrat", sans-serif';
  fitFillText(ctx, 'TAKE LIFT AT RAINFOREST', w * 0.5, 85, w - 50);

  // 7 stacked forest-green floor bars (UR down to GF)
  const bars = [
    ['UR', 'THE SECRET GARDEN'],
    ['5F', 'CAMP5 • DIVA KARAOKE'],
    ['4F', 'GSC CINEMAS • WANGSA BOWL'],
    ['3F', 'CELEBRITY FITNESS • THE LEDGE'],
    ['2F', 'RAINFOREST BRIDGE • PARKSON'],
    ['1F', 'HIGHSTREET • THE OVAL'],
    ['GF', 'RAINFOREST KOI POND']
  ];
  const startY = 108;
  const barH = 18;
  const gap = 3;
  for (let i = 0; i < bars.length; i++) {
    const by = startY + i * (barH + gap);
    ctx.fillStyle = i === 0 ? '#14532d' : '#166534';
    ctx.fillRect(18, by, w - 36, barH);
    ctx.fillStyle = '#fde68a';
    ctx.textAlign = 'left';
    ctx.font = '900 11px "Montserrat", sans-serif';
    ctx.fillText(bars[i][0], 24, by + barH * 0.5 + 0.5);
    ctx.fillStyle = '#f8fafc';
    ctx.font = '700 10px "Montserrat", sans-serif';
    fitFillText(ctx, bars[i][1], 52, by + barH * 0.5 + 0.5, w - 76);
  }
}

export function build(ctx) {
  const { THREE, group } = ctx;
  const animatedObjects = [];
  let activeFloor = 4;

  // ==========================================================================
  // SHARED PBR MATERIALS (enables optimal static mesh batching)
  // ==========================================================================
  const charcoalMat = new THREE.MeshStandardMaterial({ color: '#18181b', roughness: 0.42, metalness: 0.35 });
  const steelMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.24, metalness: 0.82 });
  const darkMetalMat = new THREE.MeshStandardMaterial({ color: '#1f2328', roughness: 0.42, metalness: 0.65 });
  const bronzeMat = new THREE.MeshStandardMaterial({ color: '#5c4632', roughness: 0.46, metalness: 0.48 });
  const goldMat = new THREE.MeshStandardMaterial({ color: '#d4af37', roughness: 0.26, metalness: 0.82 });
  const cedarMat = new THREE.MeshStandardMaterial({ color: '#9c683d', roughness: 0.64, metalness: 0.05 });
  const birchMat = new THREE.MeshStandardMaterial({ color: '#d8be98', roughness: 0.58, metalness: 0.04 });
  const travertineMat = new THREE.MeshStandardMaterial({ color: '#e7e1d6', roughness: 0.52, metalness: 0.04 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.38, metalness: 0.06 });
  const burgundyMat = new THREE.MeshStandardMaterial({ color: '#881337', roughness: 0.44, metalness: 0.14 });
  const crimsonVelvetMat = new THREE.MeshStandardMaterial({ color: '#991b1b', roughness: 0.78 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: '#e0f2fe',
    transparent: true,
    opacity: 0.26,
    roughness: 0.12,
    metalness: 0.12,
    depthWrite: false
  });

  const whiteLedMat = new THREE.MeshBasicMaterial({ color: '#ffffff' });
  const purpleLedMat = new THREE.MeshBasicMaterial({ color: '#c084fc' });
  const goldLedMat = new THREE.MeshBasicMaterial({ color: '#fde047' });
  const cyanLedMat = new THREE.MeshBasicMaterial({ color: '#22d3ee' });
  const pinkLedMat = new THREE.MeshBasicMaterial({ color: '#f472b6' });
  const orangeLedMat = new THREE.MeshBasicMaterial({ color: '#fb923c' });
  const warmFairyMat = new THREE.MeshBasicMaterial({ color: '#fef08a' });

  // ==========================================================================
  // 1. 3F SPORTSZONE & NEW WING (y = 24.0)
  // ==========================================================================
  const Y3F = 24.0;

  // 1A. Celebrity Fitness EZ216A — Subtle purple studio glass header pulse strip only
  {
    const celebGroup = new THREE.Group();
    celebGroup.position.set(-8.0, Y3F, 0);
    const celebPulseMat = new THREE.MeshBasicMaterial({ color: '#a855f7' });
    celebPulseMat.userData = { animated: true, noIntern: true };
    const pulseGeo = new THREE.BoxGeometry(34.0, 0.06, 0.06);
    for (const bz of [-9.75, 9.75]) {
      const strip = new THREE.Mesh(pulseGeo, celebPulseMat);
      strip.position.set(0, 3.72, bz);
      celebGroup.add(strip);
      animatedObjects.push(strip);
    }
    celebGroup.userData.pulseMat = celebPulseMat;
    group.add(celebGroup);
  }

  // 1B. 3F The Ledge Art Gallery (overhead track lighting + museum viewing benches + exhibition monolith)
  {
    const ledgeGroup = new THREE.Group();
    ledgeGroup.position.set(86.0, Y3F, -18.5);

    const trackRail = new THREE.Mesh(new THREE.BoxGeometry(24.0, 0.08, 0.12), charcoalMat);
    trackRail.position.set(0, 5.32, 0.85);
    ledgeGroup.add(trackRail);

    const spotCanGeo = new THREE.CylinderGeometry(0.065, 0.08, 0.24, 8);
    const spotLensGeo = new THREE.CircleGeometry(0.062, 8);
    for (let i = 0; i < 8; i++) {
      const sx = -10.5 + i * 3.0;
      const can = new THREE.Mesh(spotCanGeo, charcoalMat);
      can.position.set(sx, 5.14, 0.85);
      can.rotation.x = 0.35;
      can.castShadow = false;
      const lens = new THREE.Mesh(spotLensGeo, warmFairyMat);
      lens.position.set(sx, 5.03, 0.78);
      lens.rotation.x = Math.PI / 2 + 0.35;
      ledgeGroup.add(can, lens);
    }

    const benchTopGeo = new THREE.BoxGeometry(2.6, 0.14, 0.78);
    const benchLegGeo = new THREE.BoxGeometry(0.14, 0.42, 0.68);
    for (const bx of [-6.0, 6.0]) {
      const top = new THREE.Mesh(benchTopGeo, travertineMat);
      top.position.set(bx, 0.49, 3.6);
      const legL = new THREE.Mesh(benchLegGeo, charcoalMat);
      legL.position.set(bx - 1.0, 0.21, 3.6);
      const legR = new THREE.Mesh(benchLegGeo, charcoalMat);
      legR.position.set(bx + 1.0, 0.21, 3.6);
      ledgeGroup.add(top, legL, legR);
    }

    const monoTex = makeCanvasTexture(THREE, 256, 512, (c, w, h) => {
      drawPillBoard(c, w, h, {
        bg: '#0f172a',
        border: '#d4af37',
        title: 'THE LEDGE',
        subtitle: 'ART GALLERY • 3F',
        accent: '#f8fafc',
        lines: ['CONTEMPORARY', 'MALAYSIAN ART', 'EXHIBITION 2025', '10AM – 10PM DAILY', 'FREE ADMISSION']
      });
    }, 'uz_ledge_mono');
    const monoMat = new THREE.MeshBasicMaterial({ map: monoTex });
    const monoBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.92, 2.05, 0.26),
      [goldMat, goldMat, goldMat, goldMat, monoMat, monoMat]
    );
    monoBody.position.set(16.2, 1.025, -0.6);
    ledgeGroup.add(monoBody);

    group.add(ledgeGroup);
  }

  // 1C. 3F Highstreet Concierge (CS1UPT1) & Photo-Matched Secret Garden Location Trail Stand
  {
    const csGroup = new THREE.Group();
    csGroup.position.set(66.8, Y3F, 20.6);

    const deskBody = new THREE.Mesh(new THREE.BoxGeometry(5.2, 1.06, 1.15), burgundyMat);
    deskBody.position.y = 0.53;
    const deskTop = new THREE.Mesh(new THREE.BoxGeometry(5.45, 0.09, 1.32), travertineMat);
    deskTop.position.y = 1.10;
    const deskTrim = new THREE.Mesh(new THREE.BoxGeometry(5.26, 0.06, 1.18), goldMat);
    deskTrim.position.y = 0.14;

    const csTex = makeCanvasTexture(THREE, 512, 128, (c, w, h) => {
      drawPillBoard(c, w, h, {
        bg: '#881337',
        border: '#fde68a',
        title: 'ONECARD CONCIERGE • CS1UPT1',
        subtitle: '3F HIGHSTREET  •  CLICK & CARRY  •  TOURIST PRIVILEGES  •  LOST & FOUND',
        accent: '#ffffff'
      });
    }, 'uz_cs1upt1');
    const csSign = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 0.68), new THREE.MeshBasicMaterial({ map: csTex }));
    csSign.rotation.y = Math.PI;
    csSign.position.set(0, 0.62, -0.59);

    const monGeo = new THREE.BoxGeometry(0.52, 0.34, 0.06);
    for (const mx of [-1.2, 1.2]) {
      const mon = new THREE.Mesh(monGeo, charcoalMat);
      mon.position.set(mx, 1.32, 0.05);
      csGroup.add(mon);
    }

    // 2025 Video Verified (00:56:27): Brushed stainless-steel trapezoid-base stand + cream botanical-leaf
    // "The SECRET GARDEN" poster with red "Take Lift At Rainforest" callout & 7 stacked green floor bars
    const sgTrailTex = makeCanvasTexture(THREE, 256, 256, (c, w, h) => {
      drawSecretGardenTrailPoster(c, w, h);
    }, 'uz_sg_trail_cream');
    const trapBase = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.48, 0.38, 4), steelMat);
    trapBase.rotation.y = Math.PI / 4;
    trapBase.scale.set(1.15, 1.0, 0.55);
    trapBase.position.set(3.8, 0.19, -0.2);

    const easelFrame = new THREE.Mesh(new THREE.BoxGeometry(0.80, 1.28, 0.08), steelMat);
    easelFrame.position.set(3.8, 1.02, -0.2);
    const easelMat = new THREE.MeshBasicMaterial({ map: sgTrailTex });
    const easelFace = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 1.18), easelMat);
    easelFace.rotation.y = Math.PI;
    easelFace.position.set(3.8, 1.02, -0.245);
    const easelBack = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 1.18), easelMat);
    easelBack.position.set(3.8, 1.02, -0.155);

    csGroup.add(deskBody, deskTop, deskTrim, csSign, trapBase, easelFrame, easelFace, easelBack);
    group.add(csGroup);
  }

  // 1D. 3F Oval XZQT (OV301): Full-height black vertical SALE banners flush inside East glass bay
  {
    const xzqtBannerTex = makeCanvasTexture(THREE, 256, 256, (c, w, h) => {
      c.fillStyle = '#0d0d10';
      c.fillRect(0, 0, w, h);
      c.strokeStyle = '#dc2626';
      c.lineWidth = 6;
      c.strokeRect(8, 8, w - 16, h - 16);
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillStyle = '#ffffff';
      c.font = '700 32px "Cormorant Garamond", Georgia, serif';
      fitFillText(c, 'X Z', w * 0.5, h * 0.16, w - 36);
      fitFillText(c, 'Q T', w * 0.5, h * 0.29, w - 36);
      c.fillStyle = '#ef4444';
      c.font = '900 54px "Montserrat", "Arial Black", sans-serif';
      fitFillText(c, 'SALE', w * 0.5, h * 0.53, w - 28);
      c.fillStyle = '#ffffff';
      c.font = 'italic 700 22px "Montserrat", sans-serif';
      fitFillText(c, 'Shop Now!', w * 0.5, h * 0.72, w - 28);
      c.fillStyle = '#fca5a5';
      c.font = '700 15px "Montserrat", sans-serif';
      fitFillText(c, 'STOREWIDE DISCOUNTS', w * 0.5, h * 0.86, w - 24);
    }, 'uz_xzqt_sale_banner');

    const xzqtBannerMat = new THREE.MeshBasicMaterial({ map: xzqtBannerTex });
    const bannerGeo = new THREE.PlaneGeometry(1.55, 3.65);
    for (const bz of [-14.0, 14.0]) {
      const b = new THREE.Mesh(bannerGeo, xzqtBannerMat);
      b.position.set(172.35, Y3F + 2.25, bz);
      b.rotation.y = -Math.PI / 2;
      group.add(b);
    }
  }

  // 1E. Oval 3F–5F X-Escalator Outer Vinyl Wraps & Vertical-Slat White LED Soffit Light-Boxes
  //     (Video 00:40:51, 00:41:39, 01:31:51 — mounted strictly on truss sides/underside, zero obstruction!)
  {
    const escWrapSpecs = [
      {
        key: 'uz_wrap_windlab',
        bg: '#0369a1',
        accent: '#38bdf8',
        title: 'WINDLAB',
        sub: 'FLY SECOND FLOOR  •  INDOOR SKYDIVING',
        yLow: 18.0,
        zFace: -9.62,
        rotY: 0,
        dirUp: true
      },
      {
        key: 'uz_wrap_highrope',
        bg: '#14532d',
        accent: '#4ade80',
        title: 'GF RAINFOREST',
        sub: 'HIGH ROPE COURSE  •  TREETOP ADVENTURE',
        yLow: 24.0,
        zFace: -9.62,
        rotY: 0,
        dirUp: true
      },
      {
        key: 'uz_wrap_surfing',
        bg: '#0f172a',
        accent: '#22d3ee',
        title: 'LG E-STREET',
        sub: 'FLOWRIDER SURFING  •  1 UTAMA E',
        yLow: 24.0,
        zFace: -12.78,
        rotY: Math.PI,
        dirUp: false
      }
    ];

    const pitchLen = Math.hypot(10.4, 6.0);
    const pitchAng = Math.atan2(6.0, 10.4);
    const wrapGeo = new THREE.PlaneGeometry(pitchLen * 0.84, 0.88);
    const soffitBoxGeo = new THREE.BoxGeometry(pitchLen * 0.82, 0.12, 1.18);
    const soffitSlatGeo = new THREE.BoxGeometry(0.08, 0.04, 1.12);

    for (const sp of escWrapSpecs) {
      const tex = makeCanvasTexture(THREE, 512, 128, (c, w, h) => {
        c.fillStyle = sp.bg;
        c.fillRect(0, 0, w, h);
        c.fillStyle = sp.accent;
        c.fillRect(0, 0, w, 10);
        c.fillRect(0, h - 10, w, 10);
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillStyle = '#ffffff';
        c.font = '900 42px "Montserrat", "Arial Black", sans-serif';
        fitFillText(c, sp.title, w * 0.5, h * 0.38, w - 40);
        c.fillStyle = '#e0f2fe';
        c.font = '700 20px "Montserrat", sans-serif';
        fitFillText(c, sp.sub, w * 0.5, h * 0.74, w - 40);
      }, sp.key);

      const panel = new THREE.Mesh(wrapGeo, new THREE.MeshBasicMaterial({ map: tex }));
      panel.position.set(138.0, sp.yLow + 3.05, sp.zFace);
      panel.rotation.y = sp.rotY;
      panel.rotation.z = sp.dirUp ? pitchAng : -pitchAng;
      group.add(panel);
    }

    // Illuminated vertical-slat white LED soffit light-boxes under upper 3F-5F oval-x flights
    for (const yLow of [18.0, 24.0]) {
      for (const [zMid, sign] of [[-10.35, 1], [-12.05, -1]]) {
        const sofGroup = new THREE.Group();
        sofGroup.position.set(138.0, yLow + 2.42, zMid);
        sofGroup.rotation.z = sign * pitchAng;
        const housing = new THREE.Mesh(soffitBoxGeo, charcoalMat);
        sofGroup.add(housing);
        const ledPanel = new THREE.Mesh(new THREE.PlaneGeometry(pitchLen * 0.78, 1.04), whiteLedMat);
        ledPanel.rotation.x = Math.PI / 2;
        ledPanel.position.y = -0.065;
        sofGroup.add(ledPanel);
        for (let s = -4; s <= 4; s++) {
          const slat = new THREE.Mesh(soffitSlatGeo, charcoalMat);
          slat.position.set(s * 1.05, -0.08, 0);
          sofGroup.add(slat);
        }
        group.add(sofGroup);
      }
    }
  }

  // ==========================================================================
  // 2. 4F–5F ENTERTAINMENT ZONE (y = 30.0)
  //    BUG-03 INVARIANT: ZERO floor props protrude past z = 23.2!
  // ==========================================================================
  const Y4F = 30.0;
  const CEIL_4F = 36.35;

  // 2A. Floor 5 (4F–5F Entertainment Zone) Overhead Hanging Wayfinding Pill Signs
  //     (Closes the gap where sys-signage-wayfinding.js only covers floors 0–4!)
  {
    const ezPillGeo = new THREE.BoxGeometry(3.45, 0.74, 0.08);
    const ezRodGeo = new THREE.CylinderGeometry(0.018, 0.018, 1.0, 6);
    const pillSpecs = [
      {
        key: 'uz_pill_west',
        x: 58.0,
        z: 0.0,
        wTop: '← CAMP5 (5F)  •  WANGSA BOWL (4F)',
        wBot: '↑ RAINFOREST LIFT TO SECRET GARDEN (UR)',
        eTop: '↑ GSC 1 UTAMA (13 HALLS)  •  TOY CATCHER',
        eBot: '→ DIVA KARAOKE  •  CROSS FIRE  •  CELLINI / STANZO'
      },
      {
        key: 'uz_pill_mid',
        x: 92.0,
        z: 0.0,
        wTop: '↑ GSC 1 UTAMA  •  WANGSA BOWL  •  CAMP5',
        wBot: '← TOY CATCHER  •  SARANG SAJIN (EK3)',
        eTop: '↑ CELLINI (4F)  •  stanzo (5F)  •  OVAL LIFTS',
        eBot: '→ DIVA KARAOKE  •  CROSS FIRE  •  SECRET GARDEN (UR)'
      },
      {
        key: 'uz_pill_gsc',
        x: 76.0,
        z: -15.0,
        wTop: '↑ GSC 1 UTAMA (EZ403)  •  HLB BIG HALL & 4DX',
        wBot: '← CAMP5 CLIMBING (EZ501)  •  RAINFOREST LIFT',
        eTop: '↑ GSC PRESTIGE & PLAYPARK  •  CELLINI (OV401)',
        eBot: '→ OVAL ESCALATORS TO UPPER ROOF (UR)'
      },
      {
        key: 'uz_pill_oval',
        x: 122.0,
        z: 0.0,
        wTop: '↑ GSC 1 UTAMA  •  WANGSA BOWL  •  TOY CATCHER',
        wBot: '← DIVA KARAOKE (5F)  •  CROSS FIRE (5F)',
        eTop: '↑ OVAL PANORAMIC LIFTS TO SECRET GARDEN (UR)',
        eBot: '← CELLINI (4F)  •  stanzo (5F)  •  ASCARO PADEL'
      }
    ];

    const signY = Y4F + 4.35;
    const rodTopY = signY + 0.37;
    const rodH = Math.max(0.2, CEIL_4F - rodTopY);

    for (const ps of pillSpecs) {
      const texW = makeCanvasTexture(THREE, 512, 128, (c, w, h) => {
        drawEzWayfindingPill(c, w, h, { topText: ps.wTop, bottomText: ps.wBot });
      }, `${ps.key}_w`);
      const texE = makeCanvasTexture(THREE, 512, 128, (c, w, h) => {
        drawEzWayfindingPill(c, w, h, { topText: ps.eTop, bottomText: ps.eBot });
      }, `${ps.key}_e`);

      const matW = new THREE.MeshStandardMaterial({
        map: texW,
        emissive: '#ffffff',
        emissiveMap: texW,
        emissiveIntensity: 0.28,
        roughness: 0.38,
        metalness: 0.06
      });
      const matE = new THREE.MeshStandardMaterial({
        map: texE,
        emissive: '#ffffff',
        emissiveMap: texE,
        emissiveIntensity: 0.28,
        roughness: 0.38,
        metalness: 0.06
      });

      const board = new THREE.Mesh(ezPillGeo, [darkMetalMat, darkMetalMat, darkMetalMat, darkMetalMat, matW, matE]);
      board.position.set(ps.x, signY, ps.z);
      board.rotation.y = Math.PI / 2;
      group.add(board);

      for (const off of [-1.25, 1.25]) {
        const rod = new THREE.Mesh(ezRodGeo, darkMetalMat);
        rod.scale.set(1, rodH, 1);
        rod.position.set(ps.x, rodTopY + rodH * 0.5, ps.z - off);
        group.add(rod);
      }
    }
  }

  // 2B. EZ401 Wangsa Bowl: Cosmic Lane LED strictly INDOORS behind z = 23.2 glass
  {
    const bowlAdd = new THREE.Group();
    bowlAdd.position.set(0, Y4F, 0);

    const cosmicMat = new THREE.MeshBasicMaterial({ color: '#38bdf8' });
    cosmicMat.userData = { animated: true, noIntern: true };
    const cosmicStrip = new THREE.Mesh(new THREE.BoxGeometry(11.6, 0.05, 0.05), cosmicMat);
    cosmicStrip.position.set(36.0, 0.06, 24.4);
    bowlAdd.add(cosmicStrip);
    bowlAdd.userData.cosmicMat = cosmicMat;
    animatedObjects.push(cosmicStrip);

    group.add(bowlAdd);
  }

  // 2C. EZ402 Toy Catcher: Token Exchange & Prize Counter + Pastel Overhead Ribbon Canopy (strictly INDOORS z >= 24.07)
  {
    const tcGroup = new THREE.Group();
    tcGroup.position.set(0, Y4F, 0);

    const tkDesk = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.04, 1.05), pinkLedMat);
    tkDesk.position.set(61.2, 0.52, 24.65);
    const tkTop = new THREE.Mesh(new THREE.BoxGeometry(3.34, 0.08, 1.16), whiteMat);
    tkTop.position.set(61.2, 1.06, 24.65);
    const tkTex = makeCanvasTexture(THREE, 512, 128, (c, w, h) => {
      drawPillBoard(c, w, h, {
        bg: '#831843',
        border: '#facc15',
        title: 'TOKEN EXCHANGE',
        subtitle: 'RM10 = 10 TOKENS  •  PRIZE REDEMPTION • EZ402',
        accent: '#fbcfe8'
      });
    }, 'uz_toyc_token');
    const tkSign = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 0.65), new THREE.MeshBasicMaterial({ map: tkTex }));
    tkSign.rotation.y = Math.PI;
    tkSign.position.set(61.2, 0.58, 24.11);

    const vitrine = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.95, 0.72), glassMat);
    vitrine.position.set(61.2, 1.56, 24.65);
    tcGroup.add(tkDesk, tkTop, tkSign, vitrine);

    const canopyRail = new THREE.Mesh(new THREE.BoxGeometry(18.0, 0.10, 0.14), pinkLedMat);
    canopyRail.position.set(73.0, 3.85, 24.2);
    const starGeo = new THREE.OctahedronGeometry(0.18, 0);
    for (let s = 0; s < 6; s++) {
      const star = new THREE.Mesh(starGeo, s % 2 === 0 ? goldLedMat : cyanLedMat);
      star.position.set(65.5 + s * 3.0, 3.45, 24.2);
      star.castShadow = false;
      tcGroup.add(star);
    }
    tcGroup.add(canopyRail);
    group.add(tcGroup);
  }

  // 2D. EZ501 Camp5 Climbing: Eat Well Café Espresso Bar Cart (clear of walkway)
  {
    const campAdd = new THREE.Group();
    campAdd.position.set(0, Y4F, 0);

    const cafeBase = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.05, 3.2), birchMat);
    cafeBase.position.set(15.6, 0.525, 8.5);
    const cafeTop = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.08, 3.36), travertineMat);
    cafeTop.position.set(15.6, 1.08, 8.5);
    const cafeCanopy = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.10, 3.4), charcoalMat);
    cafeCanopy.position.set(15.6, 2.65, 8.5);
    const cafeTex = makeCanvasTexture(THREE, 512, 128, (c, w, h) => {
      drawPillBoard(c, w, h, {
        bg: '#14161a',
        border: '#bef264',
        title: 'EAT WELL CAFÉ',
        subtitle: 'SMOOTHIES • ESPRESSO • PROTEIN BOWLS • CAMP5',
        accent: '#bef264'
      });
    }, 'uz_eatwell');
    const cafeHeader = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 0.58), new THREE.MeshBasicMaterial({ map: cafeTex }));
    cafeHeader.rotation.y = Math.PI / 2;
    cafeHeader.position.set(16.26, 2.38, 8.5);
    const postGeo = new THREE.CylinderGeometry(0.04, 0.04, 1.56, 8);
    for (const cz of [6.95, 10.05]) {
      const post = new THREE.Mesh(postGeo, charcoalMat);
      post.position.set(15.6, 1.86, cz);
      campAdd.add(post);
    }
    campAdd.add(cafeBase, cafeTop, cafeCanopy, cafeHeader);
    group.add(campAdd);
  }

  // 2E. EZ502 Diva Karaoke: Crimson entrance carpet + rotating indoor VIP chandelier (strictly indoors z >= 24.1!)
  {
    const divaAdd = new THREE.Group();
    divaAdd.position.set(0, Y4F, 0);
    const carpet = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.016, 1.6), crimsonVelvetMat);
    carpet.position.set(123.5, 0.008, 24.1);
    divaAdd.add(carpet);

    // Lightweight rotating gold & violet VIP crystal ring chandelier strictly INDOORS (z = 25.0 > 23.2)
    const chandelier = new THREE.Group();
    chandelier.position.set(123.5, 4.45, 25.0);
    const outerRing = new THREE.Mesh(new THREE.TorusGeometry(0.82, 0.04, 6, 18), goldMat);
    outerRing.rotation.x = Math.PI / 2;
    const innerRing = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.03, 6, 14), purpleLedMat);
    innerRing.rotation.x = Math.PI / 2;
    innerRing.position.y = -0.22;
    const dropGeo = new THREE.OctahedronGeometry(0.075, 0);
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2;
      const drop = new THREE.Mesh(dropGeo, i % 2 === 0 ? goldLedMat : pinkLedMat);
      drop.position.set(Math.cos(ang) * 0.78, -0.14, Math.sin(ang) * 0.78);
      chandelier.add(drop);
    }
    chandelier.add(outerRing, innerRing);
    divaAdd.add(chandelier);
    divaAdd.userData.chandelier = chandelier;
    animatedObjects.push(chandelier);

    group.add(divaAdd);
  }

  // 2F. EZ503 Cross Fire Arcade: Rotating neon accent ring flush on storefront plane (z = 23.28 > 23.2!)
  {
    const cfAdd = new THREE.Group();
    cfAdd.position.set(0, Y4F, 0);
    const spinRing = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.035, 8, 24), orangeLedMat);
    spinRing.position.set(155.6, 3.35, 23.28);
    cfAdd.add(spinRing);
    animatedObjects.push(spinRing);
    cfAdd.userData.spinRing = spinRing;
    group.add(cfAdd);
  }

  // 2G. 5F Oval stanzo (OV501): Oversized backlit lowercase "stanzo" upper 5F bulkhead sign + tall vertical NE matte-black banner
  //     (Video 01:31:51 — mounted cleanly on 5F upper bulkhead above 4F OV401 CELLINI fascia [y = Y4F + 5.20..6.18], zero overlap!)
  {
    const stanzoSlabTex = makeCanvasTexture(THREE, 512, 128, (c, w, h) => {
      c.fillStyle = '#0d0f14';
      c.fillRect(0, 0, w, h);
      c.strokeStyle = 'rgba(255,255,255,0.18)';
      c.lineWidth = 3;
      c.strokeRect(4, 4, w - 8, h - 8);
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillStyle = '#ffffff';
      c.font = '300 80px "Montserrat", "Helvetica Neue", sans-serif';
      fitFillText(c, 's t a n z o', w * 0.5, h * 0.52, w - 40);
    }, 'uz_stanzo_slab');
    const stanzoSlabSign = new THREE.Mesh(
      new THREE.PlaneGeometry(7.2, 0.84),
      new THREE.MeshBasicMaterial({ map: stanzoSlabTex })
    );
    // Placed strictly on the 5F upper bulkhead (y = Y4F + 5.27..6.11, z = -22.68 in front of bulkhead at -22.74)
    // so 4F OV401 CELLINI fascia (y = Y4F + 4.08..5.20) below is 100% unobstructed.
    stanzoSlabSign.position.set(148.5, Y4F + 5.69, -22.68);
    group.add(stanzoSlabSign);

    const stanzoVertTex = makeCanvasTexture(THREE, 128, 256, (c, w, h) => {
      c.fillStyle = '#0d0f14';
      c.fillRect(0, 0, w, h);
      c.strokeStyle = 'rgba(255,255,255,0.22)';
      c.lineWidth = 3;
      c.strokeRect(4, 4, w - 8, h - 8);
      c.save();
      c.translate(w * 0.5, h * 0.5);
      c.rotate(-Math.PI / 2);
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillStyle = '#ffffff';
      c.font = '300 44px "Montserrat", "Helvetica Neue", sans-serif';
      fitFillText(c, 's t a n z o', 0, 0, h - 28);
      c.restore();
    }, 'uz_stanzo_vert');
    const stanzoVertBanner = new THREE.Mesh(
      new THREE.PlaneGeometry(1.35, 3.85),
      new THREE.MeshBasicMaterial({ map: stanzoVertTex })
    );
    stanzoVertBanner.position.set(172.35, Y4F + 2.55, -15.5);
    stanzoVertBanner.rotation.y = -Math.PI / 2;
    group.add(stanzoVertBanner);
  }

  // 2H. 4F Oval CELLINI (OV401): Zero-blue matte-black & white-serif interior display plaques + obsidian pier trims
  //     Covers the legacy cyan-blue interior CELLINI DESIGN STUDIO panels & vertical sky-blue pier LEDs inside OV401.
  {
    const ov401X = 146.74;
    const celliniStudioTex = makeCanvasTexture(THREE, 512, 256, (c, w, h) => {
      c.fillStyle = '#121316';
      c.fillRect(0, 0, w, h);
      c.strokeStyle = '#d4af37';
      c.lineWidth = 5;
      c.strokeRect(10, 10, w - 20, h - 20);
      c.strokeStyle = 'rgba(255,255,255,0.18)';
      c.lineWidth = 2;
      c.strokeRect(18, 18, w - 36, h - 36);
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillStyle = '#ffffff';
      c.font = '600 54px "Cormorant Garamond", Georgia, serif';
      fitFillText(c, 'C E L L I N I', w * 0.5, h * 0.40, w - 64);
      c.fillStyle = '#d4d4d8';
      c.font = '500 18px "Montserrat", sans-serif';
      fitFillText(c, 'DESIGN STUDIO  •  CONTEMPORARY LIVING', w * 0.5, h * 0.70, w - 64);
    }, 'uz_cellini_studio_zero_blue');
    const celliniPlaqueGeo = new THREE.PlaneGeometry(2.26, 1.21);
    const celliniPlaqueMat = new THREE.MeshBasicMaterial({ map: celliniStudioTex });
    for (const v of [-1, 0, 1]) {
      const plaque = new THREE.Mesh(celliniPlaqueGeo, celliniPlaqueMat);
      plaque.position.set(ov401X + v * 9.5, Y4F + 2.28, -26.31);
      group.add(plaque);
    }

    // Matte-charcoal architectural trim sleeves over the legacy cyan vertical pier LEDs at OV401 flanks
    const pierSleeveGeo = new THREE.BoxGeometry(0.10, 3.94, 0.10);
    for (const side of [-1, 1]) {
      const sleeve = new THREE.Mesh(pierSleeveGeo, charcoalMat);
      sleeve.position.set(ov401X + side * 25.12, Y4F + 2.04, -22.48);
      group.add(sleeve);
    }
  }

  // ==========================================================================
  // 3. UR UPPER ROOF (y = 37.0)
  // ==========================================================================
  const YUR = 37.0;

  // 3A. UR603A The Secret Garden: Botanical Species Lecterns + Cedar Fairy-Light Pergola Arches + Fluttering Butterflies
  const butterflies = [];
  {
    const sgAdd = new THREE.Group();
    sgAdd.position.set(0, YUR, 0);

    const lecternSpecs = [
      { x: 24.5, z: -15.5, rotY: 0.4, title: 'NEPENTHES', sub: 'TROPICAL PITCHER PLANT • BORNEO' },
      { x: 38.0, z: -18.5, rotY: 0, title: 'RARE ORCHIDS', sub: '500+ EXOTIC ROOFTOP SPECIES' },
      { x: 52.5, z: -15.5, rotY: -0.5, title: 'BIO-CHAR SOIL', sub: 'SUSTAINABLE ROOFTOP ECOSYSTEM' },
      { x: 48.0, z: 16.5, rotY: Math.PI, title: 'RAINFOREST CANOPY', sub: 'UR603A • SE ASIA LARGEST ROOF GARDEN' }
    ];
    const postGeo = new THREE.CylinderGeometry(0.045, 0.055, 1.02, 8);
    const plaqueFrameGeo = new THREE.BoxGeometry(0.76, 0.06, 0.48);

    for (const ls of lecternSpecs) {
      const lg = new THREE.Group();
      lg.position.set(ls.x, 0, ls.z);
      lg.rotation.y = ls.rotY;
      const post = new THREE.Mesh(postGeo, bronzeMat);
      post.position.y = 0.51;
      const frame = new THREE.Mesh(plaqueFrameGeo, bronzeMat);
      frame.position.set(0, 1.04, 0);
      frame.rotation.x = 0.55;
      const tex = makeCanvasTexture(THREE, 256, 160, (c, w, h) => {
        drawPillBoard(c, w, h, {
          bg: '#064e3b',
          border: '#fde68a',
          title: ls.title,
          subtitle: ls.sub,
          accent: '#fde68a'
        });
      });
      const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.68, 0.40), new THREE.MeshBasicMaterial({ map: tex }));
      plate.position.set(0, 1.08, 0.02);
      plate.rotation.x = -Math.PI / 2 + 0.55;
      lg.add(post, frame, plate);
      sgAdd.add(lg);
    }

    const archPostGeo = new THREE.BoxGeometry(0.22, 3.3, 0.22);
    const archBeamGeo = new THREE.BoxGeometry(0.26, 0.22, 5.2);
    const bulbGeo = new THREE.SphereGeometry(0.065, 6, 6);
    const vineCardGeo = new THREE.PlaneGeometry(0.38, 0.56);
    const vineCardMat = new THREE.MeshStandardMaterial({ color: '#2c6e3b', roughness: 0.72, side: THREE.DoubleSide });

    for (const ax of [32.0, 45.0]) {
      for (const az of [-19.2, -14.4]) {
        const p = new THREE.Mesh(archPostGeo, cedarMat);
        p.position.set(ax, 1.65, az);
        sgAdd.add(p);
        for (let v = 0; v < 4; v++) {
          const ang = (v / 4) * Math.PI * 2;
          const leaf = new THREE.Mesh(vineCardGeo, vineCardMat);
          leaf.position.set(ax + Math.cos(ang) * 0.14, 2.75 + (v % 2) * 0.14, az + Math.sin(ang) * 0.14);
          leaf.rotation.set(0.28, ang, 0.15);
          leaf.castShadow = false;
          sgAdd.add(leaf);
        }
      }
      const beam = new THREE.Mesh(archBeamGeo, cedarMat);
      beam.position.set(ax, 3.35, -16.8);
      sgAdd.add(beam);

      for (let b = 0; b < 7; b++) {
        const bz = -18.9 + b * 0.7;
        const sag = Math.sin((b / 6) * Math.PI) * 0.26;
        const bulb = new THREE.Mesh(bulbGeo, warmFairyMat);
        bulb.position.set(ax, 3.16 - sag, bz);
        bulb.castShadow = false;
        sgAdd.add(bulb);
      }
    }

    const wingGeo = new THREE.PlaneGeometry(0.16, 0.11);
    const bfGoldMat = new THREE.MeshBasicMaterial({ color: '#facc15', side: THREE.DoubleSide });
    const bfCyanMat = new THREE.MeshBasicMaterial({ color: '#38bdf8', side: THREE.DoubleSide });
    const bfCenters = [
      [28, 1.6, -15.5], [35, 1.9, -13.0], [42, 1.7, -17.0], [50, 2.1, -14.5],
      [33, 1.8, 6.0], [44, 1.6, 9.0], [54, 2.0, -9.0], [24, 1.7, -10.5]
    ];
    for (let i = 0; i < bfCenters.length; i++) {
      const [bx, by, bz] = bfCenters[i];
      const bf = new THREE.Group();
      bf.position.set(bx, by, bz);
      const mat = i % 3 === 0 ? bfCyanMat : bfGoldMat;
      const wL = new THREE.Mesh(wingGeo, mat);
      wL.position.x = -0.08;
      const wR = new THREE.Mesh(wingGeo, mat);
      wR.position.x = 0.08;
      bf.add(wL, wR);
      bf.userData = { cx: bx, cy: by, cz: bz, phase: i * 0.85, wL, wR };
      sgAdd.add(bf);
      animatedObjects.push(bf);
      butterflies.push(bf);
    }

    group.add(sgAdd);
  }

  // 3B. UR602 Padang @1U & UR603 Baseball Cage @ 1 Utama: Team Dugout Shelter + Hydration + Radar Display
  {
    const sportsAdd = new THREE.Group();
    sportsAdd.position.set(0, YUR, 0);

    const dugX = 89.0;
    const dugZ = 2.5;
    const roof = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.14, 2.4), charcoalMat);
    roof.position.set(dugX, 2.65, dugZ);
    const benchSeat = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.10, 0.62), cedarMat);
    benchSeat.position.set(dugX, 0.48, dugZ);
    const benchBack = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.42, 0.08), cedarMat);
    benchBack.position.set(dugX, 0.84, dugZ + 0.28);
    const dugPostGeo = new THREE.CylinderGeometry(0.055, 0.06, 2.6, 8);
    for (const dx of [-3.1, 3.1]) {
      for (const dz of [-0.95, 0.95]) {
        const post = new THREE.Mesh(dugPostGeo, steelMat);
        post.position.set(dugX + dx, 1.3, dugZ + dz);
        sportsAdd.add(post);
      }
    }
    const cooler = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.22, 0.56, 10), orangeLedMat);
    cooler.position.set(dugX + 2.95, 0.62, dugZ);
    const coolerStand = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.34, 0.56), charcoalMat);
    coolerStand.position.set(dugX + 2.95, 0.17, dugZ);

    const rulesTex = makeCanvasTexture(THREE, 256, 256, (c, w, h) => {
      drawPillBoard(c, w, h, {
        bg: '#0f172a',
        border: '#22c55e',
        title: 'ROOFTOP SPORTS',
        subtitle: 'UR602 PADANG @1U • UR603 BASEBALL',
        accent: '#22c55e',
        lines: ['PADANG @1U (5 COURTS)', 'FIFA SYNTHETIC TURF', 'BASEBALL CAGE @ 1 UTAMA', '3 AUTO PITCHING LANES', 'BOOK VIA 1U SUPERAPP']
      });
    }, 'uz_ur_sports_rules');
    const pylon = new THREE.Mesh(new THREE.BoxGeometry(0.88, 1.95, 0.20), charcoalMat);
    pylon.position.set(dugX - 4.4, 0.975, dugZ);
    const pylonMat = new THREE.MeshBasicMaterial({ map: rulesTex });
    const pylonFace = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 1.32), pylonMat);
    pylonFace.position.set(dugX - 4.4, 1.12, dugZ + 0.11);
    const pylonBack = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 1.32), pylonMat);
    pylonBack.rotation.y = Math.PI;
    pylonBack.position.set(dugX - 4.4, 1.12, dugZ - 0.11);

    sportsAdd.add(roof, benchSeat, benchBack, cooler, coolerStand, pylon, pylonFace, pylonBack);

    const radarTex = makeCanvasTexture(THREE, 256, 128, (c, w, h) => {
      drawPillBoard(c, w, h, {
        bg: '#09090b',
        border: '#f97316',
        title: '118 KM/H',
        subtitle: 'PITCH SPEED RADAR • UR603',
        accent: '#fb923c'
      });
    }, 'uz_ur_radar');
    const radarMat = new THREE.MeshBasicMaterial({ map: radarTex });
    const radarBox = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.72, 1.32),
      [radarMat, radarMat, charcoalMat, charcoalMat, charcoalMat, charcoalMat]
    );
    radarBox.position.set(77.6, 2.35, 11.4);
    const radarPole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 2.3, 8), steelMat);
    radarPole.position.set(77.6, 1.15, 11.4);
    sportsAdd.add(radarBox, radarPole);

    group.add(sportsAdd);
  }

  // 3C. UR601 ASCARO Padel Animated Rally Ball + Sunset String Lights + KL Skyline Viewfinder
  let padelRallyBall = null;
  {
    const ascaroAdd = new THREE.Group();
    ascaroAdd.position.set(0, YUR, 0);

    padelRallyBall = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), goldLedMat);
    padelRallyBall.position.set(133.0, 1.8, -21.5);
    ascaroAdd.add(padelRallyBall);
    animatedObjects.push(padelRallyBall);

    const festoonBulbGeo = new THREE.SphereGeometry(0.075, 6, 6);
    for (let i = 0; i < 12; i++) {
      const fx = 124.5 + i * 2.1;
      const sag = Math.sin(((i % 4) / 3) * Math.PI) * 0.22;
      const bulb = new THREE.Mesh(festoonBulbGeo, warmFairyMat);
      bulb.position.set(fx, 3.22 - sag, 18.0);
      bulb.castShadow = false;
      ascaroAdd.add(bulb);
    }

    const vfGroup = new THREE.Group();
    vfGroup.position.set(166.0, 0, -12.0);
    const vfPed = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.22, 1.18, 10), bronzeMat);
    vfPed.position.y = 0.59;
    const vfScope = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.42, 8), goldMat);
    vfScope.rotation.z = Math.PI / 2;
    vfScope.position.set(0.06, 1.28, 0);
    const vfTex = makeCanvasTexture(THREE, 256, 128, (c, w, h) => {
      drawPillBoard(c, w, h, {
        bg: '#1c1917',
        border: '#d4af37',
        title: 'KL SKYLINE DECK',
        subtitle: 'KLCC 11.2 KM  •  MERDEKA 118 10.4 KM',
        accent: '#fde68a'
      });
    }, 'uz_kl_skyline');
    const vfPlaque = new THREE.Mesh(new THREE.PlaneGeometry(0.86, 0.42), new THREE.MeshBasicMaterial({ map: vfTex }));
    vfPlaque.rotation.x = -Math.PI / 2 + 0.55;
    vfPlaque.rotation.z = -Math.PI / 2;
    vfPlaque.position.set(-0.55, 0.92, 0);
    const vfStand = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.88, 0.88), bronzeMat);
    vfStand.position.set(-0.55, 0.44, 0);
    vfGroup.add(vfPed, vfScope, vfStand, vfPlaque);
    ascaroAdd.add(vfGroup);

    group.add(ascaroAdd);
  }

  // Globally intern all static materials across this module for cross-module batching & minimal shaders
  group.traverse((obj) => {
    if (!obj.isMesh || !obj.material) return;
    if (Array.isArray(obj.material)) {
      for (let i = 0; i < obj.material.length; i++) obj.material[i] = internMaterial(obj.material[i]);
    } else {
      obj.material = internMaterial(obj.material);
    }
  });

  // Collect animated material/group references cleanly
  const celebPulseGroup = group.children.find((ch) => ch.userData && ch.userData.pulseMat);
  const bowlCosmicGroup = group.children.find((ch) => ch.userData && ch.userData.cosmicMat);
  const divaChandelierGroup = group.children.find((ch) => ch.userData && ch.userData.chandelier);
  const cfSpinGroup = group.children.find((ch) => ch.userData && ch.userData.spinRing);

  return {
    group,
    animatedObjects,
    onFloorChange(floorIdx) {
      activeFloor = floorIdx;
    },
    update(_dt, elapsed) {
      if (activeFloor === 4 && celebPulseGroup) {
        const pulse = 0.65 + 0.35 * Math.sin(elapsed * 2.8);
        celebPulseGroup.userData.pulseMat.color.setRGB(0.66 * pulse + 0.25, 0.33 * pulse, 0.97 * pulse);
      } else if (activeFloor === 5) {
        if (bowlCosmicGroup) {
          const t = 0.5 + 0.5 * Math.sin(elapsed * 2.2);
          bowlCosmicGroup.userData.cosmicMat.color.setRGB(0.15 + 0.8 * t, 0.55 + 0.25 * (1 - t), 0.95 * (1 - t) + 0.15 * t);
        }
        if (divaChandelierGroup) {
          divaChandelierGroup.userData.chandelier.rotation.y = elapsed * 0.25;
          divaChandelierGroup.userData.chandelier.updateMatrixWorld(true);
        }
        if (cfSpinGroup) {
          cfSpinGroup.userData.spinRing.rotation.z = elapsed * 1.4;
          cfSpinGroup.userData.spinRing.updateMatrixWorld(true);
        }
      } else if (activeFloor === 6) {
        for (let i = 0; i < butterflies.length; i++) {
          const bf = butterflies[i];
          const u = bf.userData;
          const a = elapsed * 0.9 + u.phase;
          bf.position.set(
            u.cx + Math.cos(a) * 1.15,
            u.cy + Math.sin(a * 2.1) * 0.28,
            u.cz + Math.sin(a * 0.8) * 1.05
          );
          bf.rotation.y = -a;
          const flap = Math.sin(elapsed * 14.0 + u.phase) * 0.65;
          u.wL.rotation.z = flap;
          u.wR.rotation.z = -flap;
          bf.updateMatrixWorld(true);
        }
        if (padelRallyBall) {
          const phase = (elapsed * 0.75) % 2.0;
          const ping = phase < 1.0 ? phase : 2.0 - phase;
          padelRallyBall.position.set(
            133.0 - 4.4 + ping * 8.8,
            1.15 + Math.sin(ping * Math.PI) * 1.65,
            -21.5 + Math.sin(elapsed * 1.2) * 1.8
          );
          padelRallyBall.updateMatrixWorld(true);
        }
      }
    }
  };
}
