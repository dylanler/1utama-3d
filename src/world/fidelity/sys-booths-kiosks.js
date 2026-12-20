// ============================================================================
// Stage 3 Fidelity World Module: sys-booths-kiosks (Deduplicated & Clean)
// Retains ONLY unique, non-blocking concourse kiosks, lounges & totems.
// Every footprint is synced 1:1 with collisionSystem.js (Round-34 invariants).
// ============================================================================
import { createFidelityCanvasTexture } from '../../graphics/fidelity/index.js';
import { fitFillText } from '../../graphics/textFit.js';
import { internMaterial } from '../../engine/materialRegistry.js';

export function build(ctx) {
  const { THREE, FLOORS, interactables, group } = ctx;
  const animatedObjects = [];

  // --------------------------------------------------------------------------
  // Cached Texture Helpers (Signage: anisotropy <= 8, ClampToEdgeWrapping)
  // --------------------------------------------------------------------------
  function makeSignTex(key, w, h, drawFn) {
    return createFidelityCanvasTexture(THREE, key, w, h, drawFn, { isSignage: true });
  }

  function makeSignMat(title, sub, bg, fg = '#ffffff', accent = '#fbbf24', w = 512, h = 128) {
    const key = `kiosk-sign:${title}:${sub}:${bg}:${fg}:${accent}:${w}x${h}`;
    const tex = makeSignTex(key, w, h, (g, cw, ch) => {
      g.fillStyle = bg;
      g.fillRect(0, 0, cw, ch);
      if (accent) {
        g.fillStyle = accent;
        g.fillRect(0, ch - 8, cw, 8);
      }
      g.fillStyle = fg;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      const titleSize = title.length > 18 ? 30 : title.length > 12 ? 38 : 44;
      g.font = `800 ${titleSize}px "Inter", "Segoe UI", sans-serif`;
      fitFillText(g, title, cw / 2, sub ? ch * 0.42 : ch * 0.5, cw - 28);
      if (sub) {
        g.fillStyle = accent || '#e5e7eb';
        g.font = '700 15px "Inter", sans-serif';
        fitFillText(g, sub, cw / 2, ch * 0.77, cw - 28);
      }
    });
    return internMaterial(new THREE.MeshBasicMaterial({ map: tex }));
  }

  // --------------------------------------------------------------------------
  // Shared PBR Materials & Reusable Geometries (interned globally for batching)
  // --------------------------------------------------------------------------
  const M = {
    matteBlack: internMaterial(new THREE.MeshStandardMaterial({ color: '#16181d', roughness: 0.48, metalness: 0.25 })),
    charcoal: internMaterial(new THREE.MeshStandardMaterial({ color: '#2b2e35', roughness: 0.55, metalness: 0.18 })),
    satinWhite: internMaterial(new THREE.MeshStandardMaterial({ color: '#f3f2ee', roughness: 0.36, metalness: 0.06 })),
    glossWhite: internMaterial(new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.16, metalness: 0.08 })),
    creamMarble: internMaterial(new THREE.MeshStandardMaterial({ color: '#ede8dc', roughness: 0.24, metalness: 0.05 })),
    darkWalnut: internMaterial(new THREE.MeshStandardMaterial({ color: '#4a3222', roughness: 0.56, metalness: 0.06 })),
    espressoSoil: internMaterial(new THREE.MeshStandardMaterial({ color: '#2b1e16', roughness: 0.88, metalness: 0.02 })),
    brassGold: internMaterial(new THREE.MeshStandardMaterial({ color: '#cfa648', roughness: 0.28, metalness: 0.82 })),
    chrome: internMaterial(new THREE.MeshStandardMaterial({ color: '#d4dae2', roughness: 0.18, metalness: 0.88 })),
    brushedSteel: internMaterial(new THREE.MeshStandardMaterial({ color: '#9ca3af', roughness: 0.32, metalness: 0.76 })),
    mirrorGlass: internMaterial(new THREE.MeshStandardMaterial({ color: '#dbeafe', roughness: 0.06, metalness: 0.92 })),
    amBankRed: internMaterial(new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.34, metalness: 0.12 })),
    amBankYellow: internMaterial(new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.34, metalness: 0.10 })),
    foliageGreen: internMaterial(new THREE.MeshStandardMaterial({ color: '#2f6f3e', roughness: 0.72, metalness: 0.02, side: THREE.DoubleSide })),
    foliageBright: internMaterial(new THREE.MeshStandardMaterial({ color: '#478d4e', roughness: 0.66, metalness: 0.02, side: THREE.DoubleSide })),
    lavender: internMaterial(new THREE.MeshStandardMaterial({ color: '#7c72b8', roughness: 0.46, metalness: 0.06 })),
    burgundy: internMaterial(new THREE.MeshStandardMaterial({ color: '#5b1e2d', roughness: 0.48, metalness: 0.10 })),
    hourglassCoral: internMaterial(new THREE.MeshStandardMaterial({ color: '#d94e34', roughness: 0.34, metalness: 0.12 })),
    coralCushion: internMaterial(new THREE.MeshStandardMaterial({ color: '#e85d43', roughness: 0.62, metalness: 0.04 })),
    warmLed: internMaterial(new THREE.MeshBasicMaterial({ color: '#fff3c4' })),
    coolLed: internMaterial(new THREE.MeshBasicMaterial({ color: '#e0f2fe' })),
    greenLed: internMaterial(new THREE.MeshBasicMaterial({ color: '#4ade80' })),
    carpetDark: internMaterial(new THREE.MeshStandardMaterial({ color: '#272a30', roughness: 0.92, metalness: 0.0 }))
  };

  // Shared reusable geometries (lightweight, low-segment)
  const G = {
    leafBlade: new THREE.PlaneGeometry(0.28, 0.58),
    binBody: new THREE.CylinderGeometry(0.18, 0.18, 0.76, 12),
    binChute: new THREE.CylinderGeometry(0.13, 0.13, 0.02, 12),
    binRim: new THREE.CylinderGeometry(0.19, 0.19, 0.03, 12),
    vanityBulb: new THREE.SphereGeometry(0.028, 6, 6),
    totemBase: new THREE.BoxGeometry(0.86, 0.06, 0.48),
    totemToe: new THREE.BoxGeometry(0.80, 0.03, 0.42),
    totemBody: new THREE.BoxGeometry(0.76, 2.18, 0.16),
    totemSideRail: new THREE.BoxGeometry(0.024, 2.16, 0.172),
    totemCrown: new THREE.CylinderGeometry(0.085, 0.085, 0.76, 10),
    totemBezel: new THREE.BoxGeometry(0.67, 1.49, 0.014),
    totemScreen: new THREE.PlaneGeometry(0.62, 1.44),
    totemHeaderLed: new THREE.BoxGeometry(0.56, 0.022, 0.175),
    stoolUpper: new THREE.CylinderGeometry(0.32, 0.14, 0.23, 14),
    stoolLower: new THREE.CylinderGeometry(0.14, 0.32, 0.23, 14),
    stoolWaist: new THREE.CylinderGeometry(0.155, 0.155, 0.035, 14),
    stoolBaseRing: new THREE.CylinderGeometry(0.325, 0.33, 0.025, 14),
    stoolSeatCap: new THREE.CylinderGeometry(0.31, 0.32, 0.04, 14)
  };

  function mesh(geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (rx || ry || rz) m.rotation.set(rx, ry, rz);
    m.castShadow = false;
    m.receiveShadow = true;
    return m;
  }

  function addDigitalTotem(floorIdx, x, z, rotY, isWhite, title, sub) {
    const fy = FLOORS[floorIdx].y;
    const tg = new THREE.Group();
    tg.position.set(x, fy, z);
    tg.rotation.y = rotY;
    const bodyMat = isWhite ? M.glossWhite : M.matteBlack;

    // Stepped brushed-steel plinth with shadow-gap toe-kick
    tg.add(mesh(G.totemToe, M.matteBlack, 0, 0.015, 0));
    tg.add(mesh(G.totemBase, M.brushedSteel, 0, 0.06, 0));
    // Main monolithic column seated flush to floor (minY = fy + 0.00m) + slim chrome side trim rails + rounded crown cap
    tg.add(mesh(G.totemBody, bodyMat, 0, 1.09, 0));
    tg.add(mesh(G.totemSideRail, M.chrome, -0.382, 1.09, 0));
    tg.add(mesh(G.totemSideRail, M.chrome, 0.382, 1.09, 0));
    tg.add(mesh(G.totemCrown, M.chrome, 0, 2.18, 0, 0, 0, Math.PI / 2));
    tg.add(mesh(G.totemHeaderLed, isWhite ? M.coolLed : M.warmLed, 0, 2.09, 0));

    // Recessed screen bezels front & back
    tg.add(mesh(G.totemBezel, M.matteBlack, 0, 1.24, 0.08));
    tg.add(mesh(G.totemBezel, M.matteBlack, 0, 1.24, -0.08));

    const scrTex = makeSignTex(`kiosk-totem-v2:${title}:${sub}`, 256, 256, (g, w, h) => {
      const gr = g.createLinearGradient(0, 0, 0, h);
      gr.addColorStop(0, '#0b132b');
      gr.addColorStop(0.5, '#172554');
      gr.addColorStop(1, '#090f24');
      g.fillStyle = gr;
      g.fillRect(0, 0, w, h);
      // Top cyan status bar
      g.fillStyle = '#38bdf8';
      g.fillRect(14, 10, w - 28, 4);
      g.fillStyle = '#ffffff';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '800 18px "Inter", sans-serif';
      fitFillText(g, '1 UTAMA', w / 2, 30, w - 24);
      g.font = '700 13px "Inter", sans-serif';
      g.fillStyle = '#fde047';
      fitFillText(g, title, w / 2, 52, w - 22);
      g.fillStyle = '#cbd5e1';
      g.font = '600 10px "Inter", sans-serif';
      fitFillText(g, sub, w / 2, 70, w - 22);

      // Interactive directory menu tiles
      const labels = ['STORES & BRANDS', 'DINING & CAFÉS', '3D WAYFINDING', 'ONECARD REWARDS', 'ATRIUM EVENTS'];
      labels.forEach((lb, idx) => {
        const y0 = 88 + idx * 28;
        g.fillStyle = idx % 2 === 0 ? 'rgba(56,189,248,0.26)' : 'rgba(255,255,255,0.12)';
        g.fillRect(20, y0, w - 40, 22);
        g.fillStyle = '#38bdf8';
        g.fillRect(20, y0, 4, 22);
        g.fillStyle = '#ffffff';
        g.font = '700 11px "Inter", sans-serif';
        fitFillText(g, lb, w / 2 + 2, y0 + 11, w - 54);
      });

      // Footer touch prompt
      g.fillStyle = 'rgba(255,255,255,0.08)';
      g.fillRect(20, h - 22, w - 40, 14);
      g.fillStyle = '#7dd3fc';
      g.font = '700 9px "Inter", sans-serif';
      fitFillText(g, 'TOUCH SCREEN TO EXPLORE', w / 2, h - 15, w - 44);
    });
    const scrMat = internMaterial(new THREE.MeshBasicMaterial({ map: scrTex }));
    tg.add(mesh(G.totemScreen, scrMat, 0, 1.24, 0.089));
    tg.add(mesh(G.totemScreen, scrMat, 0, 1.24, -0.089, 0, Math.PI, 0));
    group.add(tg);
    interactables.push({
      id: `fidelity-totem-${floorIdx}-${Math.round(x)}`,
      position: new THREE.Vector3(x, fy + 1.2, z),
      radius: 4.2,
      priority: 2,
      prompt: `[E] Use Digital Directory Totem (${title})`,
      actionType: 'open-directory'
    });
  }

  function addBenchPlanter(floorIdx, x, z, rotY = 0, len = 2.6, woodMat = M.darkWalnut) {
    const fy = FLOORS[floorIdx].y;
    const bg = new THREE.Group();
    bg.position.set(x, fy, z);
    bg.rotation.y = rotY;

    // Shadow-gap recessed plinth + signature warm under-bench LED cove glow (body seated flush to floor!)
    bg.add(mesh(new THREE.BoxGeometry(len - 0.14, 0.06, 0.78), M.charcoal, 0, 0.03, 0));
    bg.add(mesh(new THREE.BoxGeometry(len - 0.24, 0.02, 0.82), M.warmLed, 0, 0.055, 0));
    // Satin-white Corian bench body
    bg.add(mesh(new THREE.BoxGeometry(len, 0.42, 0.92), M.satinWhite, 0, 0.21, 0));
    // Dark-walnut architectural seat slats + slim brushed-steel end bolsters
    for (let s = -2; s <= 2; s++) {
      bg.add(mesh(new THREE.BoxGeometry(len - 0.14, 0.04, 0.12), woodMat, 0, 0.44, s * 0.16));
    }
    bg.add(mesh(new THREE.BoxGeometry(0.05, 0.06, 0.84), M.brushedSteel, -len / 2 + 0.06, 0.45, 0));
    bg.add(mesh(new THREE.BoxGeometry(0.05, 0.06, 0.84), M.brushedSteel, len / 2 - 0.06, 0.45, 0));

    // Integrated white Corian planter box with dark soil bed & 2-tier tropical foliage
    const px = len / 2 + 0.44;
    bg.add(mesh(new THREE.BoxGeometry(0.76, 0.56, 0.92), M.satinWhite, px, 0.28, 0));
    bg.add(mesh(new THREE.BoxGeometry(0.66, 0.04, 0.82), M.espressoSoil, px, 0.55, 0));
    for (let li = 0; li < 8; li++) {
      const ang = (li / 8) * Math.PI * 2;
      const tier = li % 2;
      const rad = tier === 0 ? 0.16 : 0.08;
      bg.add(
        mesh(
          G.leafBlade,
          tier === 0 ? M.foliageGreen : M.foliageBright,
          px + Math.cos(ang) * rad,
          0.78 + tier * 0.14,
          Math.sin(ang) * rad,
          tier === 0 ? 0.42 : 0.24,
          ang,
          0.14
        )
      );
    }

    // Brushed-steel mall waste bin with dark recessed top chute & brass rim collar
    const bx = -len / 2 - 0.36;
    bg.add(mesh(G.binBody, M.brushedSteel, bx, 0.38, 0));
    bg.add(mesh(G.binRim, M.brassGold, bx, 0.765, 0));
    bg.add(mesh(G.binChute, M.matteBlack, bx, 0.775, 0));
    group.add(bg);
  }

  function registerKiosk(id, name, lot, sub, floorIdx, x, z) {
    const lotKey = typeof lot === 'string' ? lot.trim().toUpperCase() : '';
    const hasExisting = interactables.some((item) => {
      if (!item || item.actionType !== 'visit-kiosk' || !item.kiosk) return false;
      if (item.kiosk.floor !== floorIdx) return false;
      const dist = Math.hypot((item.kiosk.x ?? 0) - x, (item.kiosk.z ?? 0) - z);
      const sameLot = Boolean(
        lotKey && typeof item.kiosk.lot === 'string' && item.kiosk.lot.trim().toUpperCase() === lotKey
      );
      return (sameLot && dist < 5.5) || dist < 1.5;
    });
    if (hasExisting) return;
    interactables.push({
      id: `fidelity-kiosk-${id}`,
      position: new THREE.Vector3(x, FLOORS[floorIdx].y + 1.35, z),
      radius: 4.8,
      priority: 2,
      prompt: `[E] Visit ${name} (${lot}) — ${sub}`,
      actionType: 'visit-kiosk',
      kiosk: { id, lot, name, sub, floor: floorIdx, x, z }
    });
  }

  // ==========================================================================
  // FLOOR 0 — LG (y = 0.0)
  // ==========================================================================
  {
    // LG New Wing — Mirrored-Stainless Digital Promo Totem (shifted clear of Rainforest lift at x=17.5, z=0!)
    addDigitalTotem(0, 22.5, 5.2, Math.PI * 0.35, false, 'SHOP & UNBOX', 'SURPRISE REWARDS • LG');
  }

  // ==========================================================================
  // FLOOR 2 — 1F (y = 12.0)
  // ==========================================================================
  {
    const fy = FLOORS[2].y;

    // MEMORI Lavender Hollywood-Bulb Vanity Mirror beside k-memori (1.5 x 0.72 footprint)
    const mvG = new THREE.Group();
    mvG.position.set(-145.6, fy, -7.5);
    mvG.add(mesh(new THREE.BoxGeometry(1.45, 2.35, 0.16), M.lavender, 0, 1.18, 0));
    // Crisp top header plaque
    const mvSign = makeSignMat('MEMORI 추억', 'SELF-PHOTO PREP', '#5b4d96', '#ffffff', '#fbcfe8', 256, 64);
    mvG.add(mesh(new THREE.PlaneGeometry(1.24, 0.28), mvSign, 0, 2.12, 0.086));
    // Burgundy vanity console + cream marble top + brass pull
    mvG.add(mesh(new THREE.BoxGeometry(1.15, 0.70, 0.42), M.burgundy, 0, 0.35, 0.25));
    mvG.add(mesh(new THREE.BoxGeometry(1.20, 0.04, 0.46), M.creamMarble, 0, 0.72, 0.25));
    mvG.add(mesh(new THREE.BoxGeometry(0.28, 0.025, 0.03), M.brassGold, 0, 0.56, 0.47));
    // Circular chrome-framed reflective vanity mirror + 10 warm Hollywood bulbs
    mvG.add(mesh(new THREE.CylinderGeometry(0.47, 0.47, 0.05, 16), M.chrome, 0, 1.38, 0.095, Math.PI / 2, 0, 0));
    mvG.add(mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.055, 16), M.mirrorGlass, 0, 1.38, 0.10, Math.PI / 2, 0, 0));
    for (let bi = 0; bi < 10; bi++) {
      const ang = (bi / 10) * Math.PI * 2;
      mvG.add(mesh(G.vanityBulb, M.warmLed, Math.cos(ang) * 0.445, 1.38 + Math.sin(ang) * 0.445, 0.13));
    }
    group.add(mvG);

    // 1F Oval Ring — Matte-White Bench-Planter Island along Oval Balustrade
    addBenchPlanter(2, 144.0, 14.4, 0, 3.2, M.darkWalnut);
  }

  // ==========================================================================
  // FLOOR 3 — 2F (y = 18.0) — Strictly clear of Rainbow Bridge x=36.2..39.8!
  // ==========================================================================
  {
    const fy = FLOORS[3].y;

    // Relocated clear of 2F Old Wing Surau / Restroom entrance (Locked Contract #696!)
    addDigitalTotem(3, -38.5, 18.2, Math.PI, true, '2F DIRECTORY', 'OLD WING • 1ST AVE LINK');

    // 25) 2F Oval South — AmBank Red ATM Booth (1.65 x 1.25 footprint)
    const amG = new THREE.Group();
    amG.position.set(126.0, fy, 16.5);
    amG.rotation.y = Math.PI;
    // Main crimson-red architectural surround + side privacy wings + brushed-steel kickplate
    amG.add(mesh(new THREE.BoxGeometry(1.55, 2.35, 1.06), M.amBankRed, 0, 1.18, -0.04));
    amG.add(mesh(new THREE.BoxGeometry(0.14, 2.35, 0.16), M.amBankRed, -0.705, 1.18, 0.52));
    amG.add(mesh(new THREE.BoxGeometry(0.14, 2.35, 0.16), M.amBankRed, 0.705, 1.18, 0.52));
    amG.add(mesh(new THREE.BoxGeometry(1.56, 0.12, 1.10), M.brushedSteel, 0, 0.06, -0.02));
    // Signature AmBank yellow crown canopy + under-canopy warm LED downlight
    amG.add(mesh(new THREE.BoxGeometry(1.60, 0.28, 1.20), M.amBankYellow, 0, 2.26, 0));
    amG.add(mesh(new THREE.BoxGeometry(1.24, 0.025, 0.08), M.warmLed, 0, 2.11, 0.54));
    const amSign = makeSignMat('AmBank ATM', '24-HOUR SELF SERVICE • MEPS', '#dc2626', '#ffffff', '#facc15', 512, 128);
    amG.add(mesh(new THREE.PlaneGeometry(1.32, 0.44), amSign, 0, 1.84, 0.505));
    // Recessed charcoal ATM fascia panel + illuminated touchscreen UI + keypad + card/cash slots
    amG.add(mesh(new THREE.BoxGeometry(1.22, 1.24, 0.06), M.charcoal, 0, 0.96, 0.49));
    const atmUiTex = makeSignTex('ambank-atm-screen-v1', 256, 256, (g, w, h) => {
      const gr = g.createLinearGradient(0, 0, 0, h);
      gr.addColorStop(0, '#7f1d1d');
      gr.addColorStop(0.32, '#dc2626');
      gr.addColorStop(1, '#1e293b');
      g.fillStyle = gr;
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#facc15';
      g.fillRect(0, 0, w, 34);
      g.fillStyle = '#7f1d1d';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '900 18px "Inter", sans-serif';
      fitFillText(g, 'AmBank', w / 2, 17, w - 20);
      g.fillStyle = '#ffffff';
      g.font = '700 14px "Inter", sans-serif';
      fitFillText(g, 'WELCOME • SELAMAT DATANG', w / 2, 64, w - 20);
      const btns = ['FAST CASH', 'WITHDRAWAL', 'BALANCE INQUIRY', 'CASH DEPOSIT'];
      btns.forEach((b, idx) => {
        const y0 = 96 + idx * 34;
        g.fillStyle = 'rgba(255,255,255,0.16)';
        g.fillRect(24, y0, w - 48, 24);
        g.fillStyle = '#fef08a';
        g.font = '700 12px "Inter", sans-serif';
        fitFillText(g, b, w / 2, y0 + 12, w - 56);
      });
    });
    amG.add(mesh(new THREE.BoxGeometry(0.62, 0.46, 0.04), M.matteBlack, -0.10, 1.32, 0.525));
    amG.add(mesh(new THREE.PlaneGeometry(0.56, 0.40), internMaterial(new THREE.MeshBasicMaterial({ map: atmUiTex })), -0.10, 1.32, 0.548));
    // Card slot with green LED bezel on right of screen
    amG.add(mesh(new THREE.BoxGeometry(0.18, 0.10, 0.04), M.matteBlack, 0.36, 1.32, 0.525));
    amG.add(mesh(new THREE.BoxGeometry(0.12, 0.02, 0.045), M.greenLed, 0.36, 1.32, 0.53));
    // Angled brushed-steel PIN keypad shelf + cash dispenser shutter
    amG.add(mesh(new THREE.BoxGeometry(0.54, 0.05, 0.18), M.brushedSteel, -0.06, 0.98, 0.56, 0.22, 0, 0));
    amG.add(mesh(new THREE.BoxGeometry(0.46, 0.14, 0.04), M.matteBlack, -0.06, 0.72, 0.525));
    group.add(amG);
    registerKiosk('2f-ambank', 'AmBank ATM BOOTH', '2F-OVAL-S', '24-Hour ATM Kiosk', 3, 126.0, 16.5);

    // 2F Oval South — Red-Orange Hourglass Lounge (5.2 x 1.0 collider, carpet <= y + 0.010)
    const hgG = new THREE.Group();
    hgG.position.set(148.0, fy, 16.5);
    // Floor carpet strictly <= y + 0.010 (clear of Reflector +0.022)
    hgG.add(mesh(new THREE.BoxGeometry(6.4, 0.004, 2.4), M.carpetDark, 0, 0.008, 0));
    hgG.add(mesh(new THREE.BoxGeometry(6.44, 0.002, 0.03), M.brassGold, 0, 0.009, 1.20));
    hgG.add(mesh(new THREE.BoxGeometry(6.44, 0.002, 0.03), M.brassGold, 0, 0.009, -1.20));
    for (let s = 0; s < 4; s++) {
      const sx = -2.25 + s * 1.5;
      hgG.add(mesh(G.stoolBaseRing, M.matteBlack, sx, 0.022, 0));
      hgG.add(mesh(G.stoolLower, M.hourglassCoral, sx, 0.145, 0));
      hgG.add(mesh(G.stoolWaist, M.brushedSteel, sx, 0.26, 0));
      hgG.add(mesh(G.stoolUpper, M.hourglassCoral, sx, 0.375, 0));
      hgG.add(mesh(G.stoolSeatCap, M.coralCushion, sx, 0.50, 0));
    }
    // Sleek center walnut & brass side table between middle stools (inside 5.2 x 1.0 collider)
    hgG.add(mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.035, 14), M.darkWalnut, 0, 0.45, 0));
    hgG.add(mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.42, 8), M.brassGold, 0, 0.22, 0));
    hgG.add(mesh(new THREE.CylinderGeometry(0.16, 0.17, 0.025, 12), M.matteBlack, 0, 0.022, 0));
    group.add(hgG);

    addBenchPlanter(3, -82.0, -14.8, 0, 3.0, M.darkWalnut);
  }

  // ==========================================================================
  // FLOOR 4 — 3F (y = 24.0) & FLOOR 5 — 4F (y = 30.0)
  // ==========================================================================
  {
    // Shifted 3F Highstreet directory totem cleanly East from (118.0, 15.5) -> (120.2, 15.5)
    addDigitalTotem(4, 120.2, 15.5, Math.PI, true, '3F DIRECTORY', 'TGV • NEXTGEN • THE LEDGE');

    addBenchPlanter(5, 96.0, -12.0, 0, 3.0, M.darkWalnut);
    addDigitalTotem(5, 92.5, -12.0, 0, false, '4F ENTERTAINMENT', 'GSC • WANGSA BOWL • CAMP5');
  }

  return {
    group,
    animatedObjects,
    update() {}
  };
}
