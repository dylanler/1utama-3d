// ============================================================================
// Stage 3 Fidelity World Module: sys-booths-kiosks (Deduplicated & Clean)
// Retains ONLY unique, non-blocking concourse kiosks, lounges & totems.
// Purged every duplicate/blocking booth caught in #122-#128:
//  - LG Coconut Shake (LG-04), LG Mazda MX-5 monolith & 35th Anniv wall (LG-10)
//  - GF GokuGoku & Nadeje (G-05), Sensodyne Oral Health Check (G-03),
//    REPLICA & pebbles (G-09), duplicate 1UE Pop Mart/Busking/Security/Totem,
//    duplicate Rainforest Arboretum & Treetop Hut
//  - 1F duplicate Salon du Chocolat, HONOR stage & ketupat blobs (1F-04),
//    duplicate Nateskin/LUMI/AVEDA & Decathlon turf tent (78,-14.2)
//  - 2F duplicate Lung Ngen & colliding Eureka/Xiaomi Redmi Note 14 (2F-06)
//  - 3F TGV Banpresto overlap tgvG (3F-04)
// ============================================================================
import { createFidelityCanvasTexture } from '../../graphics/fidelity/index.js';

export function build(ctx) {
  const { THREE, FLOORS, interactables, group } = ctx;
  const animatedObjects = [];

  // --------------------------------------------------------------------------
  // Cached Texture Helpers (<= 512x256 / 256x256, anisotropy <= 2)
  // --------------------------------------------------------------------------
  function makeTex(key, w, h, drawFn) {
    return createFidelityCanvasTexture(THREE, key, w, h, drawFn);
  }

  function makeSignMat(title, sub, bg, fg = '#ffffff', accent = '#fbbf24', w = 512, h = 128) {
    const key = `kiosk-sign:${title}:${sub}:${bg}:${fg}:${w}x${h}`;
    const tex = makeTex(key, w, h, (g, cw, ch) => {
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
      g.fillText(title, cw / 2, sub ? ch * 0.42 : ch * 0.5, cw - 24);
      if (sub) {
        g.fillStyle = accent || '#e5e7eb';
        g.font = '600 15px "Inter", sans-serif';
        g.fillText(sub, cw / 2, ch * 0.77, cw - 24);
      }
    });
    return new THREE.MeshBasicMaterial({ map: tex });
  }

  // --------------------------------------------------------------------------
  // Shared PBR Materials & Reusable Geometries (batchStaticMeshesByMaterial)
  // --------------------------------------------------------------------------
  const M = {
    matteBlack: new THREE.MeshStandardMaterial({ color: '#16181d', roughness: 0.48, metalness: 0.25 }),
    charcoal: new THREE.MeshStandardMaterial({ color: '#2b2e35', roughness: 0.55, metalness: 0.18 }),
    satinWhite: new THREE.MeshStandardMaterial({ color: '#f3f2ee', roughness: 0.36, metalness: 0.06 }),
    glossWhite: new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.16, metalness: 0.08 }),
    creamPlaster: new THREE.MeshStandardMaterial({ color: '#e6e2d8', roughness: 0.62, metalness: 0.04 }),
    warmOak: new THREE.MeshStandardMaterial({ color: '#b58d5e', roughness: 0.52, metalness: 0.05 }),
    darkWalnut: new THREE.MeshStandardMaterial({ color: '#4a3222', roughness: 0.56, metalness: 0.06 }),
    espressoWood: new THREE.MeshStandardMaterial({ color: '#2b1e16', roughness: 0.44, metalness: 0.12 }),
    brassGold: new THREE.MeshStandardMaterial({ color: '#cfa648', roughness: 0.28, metalness: 0.82 }),
    chrome: new THREE.MeshStandardMaterial({ color: '#d4dae2', roughness: 0.18, metalness: 0.88 }),
    brushedSteel: new THREE.MeshStandardMaterial({ color: '#9ca3af', roughness: 0.32, metalness: 0.76 }),
    glassClear: new THREE.MeshStandardMaterial({ color: '#e0f2fe', roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.34 }),
    terracotta: new THREE.MeshStandardMaterial({ color: '#b94a3e', roughness: 0.54, metalness: 0.06 }),
    myTukarOrange: new THREE.MeshStandardMaterial({ color: '#ea580c', roughness: 0.4, metalness: 0.1 }),
    uobBlue: new THREE.MeshStandardMaterial({ color: '#1d4ed8', roughness: 0.38, metalness: 0.12 }),
    amBankRed: new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.36, metalness: 0.12 }),
    amBankYellow: new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.36, metalness: 0.1 }),
    foliageGreen: new THREE.MeshStandardMaterial({ color: '#2f6f3e', roughness: 0.72, metalness: 0.02, side: THREE.DoubleSide }),
    foliageBright: new THREE.MeshStandardMaterial({ color: '#478d4e', roughness: 0.66, metalness: 0.02, side: THREE.DoubleSide }),
    turfGreen: new THREE.MeshStandardMaterial({ color: '#4f8a2a', roughness: 0.92, metalness: 0.0 }),
    lavender: new THREE.MeshStandardMaterial({ color: '#7c72b8', roughness: 0.48, metalness: 0.06 }),
    burgundy: new THREE.MeshStandardMaterial({ color: '#5b1e2d', roughness: 0.5, metalness: 0.1 }),
    pastelBlue: new THREE.MeshStandardMaterial({ color: '#93c5fd', roughness: 0.44, metalness: 0.06 }),
    pastelPink: new THREE.MeshStandardMaterial({ color: '#f9a8d4', roughness: 0.44, metalness: 0.06 }),
    hourglassCoral: new THREE.MeshStandardMaterial({ color: '#d94e34', roughness: 0.34, metalness: 0.12 }),
    warmLed: new THREE.MeshBasicMaterial({ color: '#fff3c4' }),
    coolLed: new THREE.MeshBasicMaterial({ color: '#e0f2fe' }),
    carpetDark: new THREE.MeshStandardMaterial({ color: '#272a30', roughness: 0.92, metalness: 0.0 }),
    hazardYellow: new THREE.MeshBasicMaterial({ color: '#eab308' })
  };

  // Shared reusable geometries (zero low-poly dodecahedron blobs!)
  const G = {
    stanchionBase: new THREE.CylinderGeometry(0.14, 0.15, 0.04, 12),
    leafBlade: new THREE.PlaneGeometry(0.28, 0.58),
    tableTopSm: new THREE.CylinderGeometry(0.36, 0.36, 0.05, 14),
    tableStem: new THREE.CylinderGeometry(0.035, 0.045, 0.72, 8),
    binBody: new THREE.CylinderGeometry(0.18, 0.18, 0.76, 12)
  };

  function mesh(geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (rx || ry || rz) m.rotation.set(rx, ry, rz);
    m.castShadow = false;
    m.receiveShadow = true;
    return m;
  }

  function addCafeSet(parent, x, z, chairMat = M.charcoal, topMat = M.darkWalnut) {
    parent.add(mesh(G.tableTopSm, topMat, x, 0.74, z));
    parent.add(mesh(G.tableStem, M.matteBlack, x, 0.37, z));
    parent.add(mesh(G.stanchionBase, M.matteBlack, x, 0.02, z));
    for (const s of [-0.52, 0.52]) {
      parent.add(mesh(new THREE.BoxGeometry(0.40, 0.06, 0.40), chairMat, x + s, 0.45, z));
      parent.add(mesh(new THREE.BoxGeometry(0.06, 0.44, 0.38), chairMat, x + s * 1.32, 0.67, z));
      parent.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.44, 6), M.matteBlack, x + s, 0.22, z));
    }
  }

  function addDigitalTotem(floorIdx, x, z, rotY, isWhite, title, sub) {
    const fy = FLOORS[floorIdx].y;
    const tg = new THREE.Group();
    tg.position.set(x, fy, z);
    tg.rotation.y = rotY;
    const bodyMat = isWhite ? M.glossWhite : M.matteBlack;
    tg.add(mesh(new THREE.BoxGeometry(0.86, 0.08, 0.48), M.brushedSteel, 0, 0.04, 0));
    tg.add(mesh(new THREE.BoxGeometry(0.76, 2.08, 0.16), bodyMat, 0, 1.12, 0));
    const scrTex = makeTex(`kiosk-totem:${title}:${sub}`, 256, 256, (g, w, h) => {
      const gr = g.createLinearGradient(0, 0, 0, h);
      gr.addColorStop(0, '#0f172a');
      gr.addColorStop(0.5, '#1e3a8a');
      gr.addColorStop(1, '#0f172a');
      g.fillStyle = gr;
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#38bdf8';
      g.fillRect(14, 12, w - 28, 4);
      g.fillStyle = '#ffffff';
      g.textAlign = 'center';
      g.font = '800 18px "Inter", sans-serif';
      g.fillText('1 UTAMA', w / 2, 38);
      g.font = '700 14px "Inter", sans-serif';
      g.fillStyle = '#fde047';
      g.fillText(title, w / 2, 62, w - 20);
      g.fillStyle = '#e2e8f0';
      g.font = '600 11px "Inter", sans-serif';
      g.fillText(sub, w / 2, 82, w - 20);
      const labels = ['STORES', 'DINING', 'WAYFINDING', 'ONECARD', 'EVENTS'];
      labels.forEach((lb, idx) => {
        g.fillStyle = idx % 2 === 0 ? 'rgba(56,189,248,0.28)' : 'rgba(255,255,255,0.14)';
        g.fillRect(24, 102 + idx * 28, w - 48, 22);
        g.fillStyle = '#ffffff';
        g.font = '700 11px "Inter", sans-serif';
        g.fillText(lb, w / 2, 117 + idx * 28);
      });
    });
    const scrMat = new THREE.MeshBasicMaterial({ map: scrTex });
    tg.add(mesh(new THREE.PlaneGeometry(0.62, 1.44), scrMat, 0, 1.24, 0.085));
    tg.add(mesh(new THREE.PlaneGeometry(0.62, 1.44), scrMat, 0, 1.24, -0.085, 0, Math.PI, 0));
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
    bg.add(mesh(new THREE.BoxGeometry(len, 0.42, 0.92), M.satinWhite, 0, 0.21, 0));
    for (let s = -2; s <= 2; s++) {
      bg.add(mesh(new THREE.BoxGeometry(len - 0.14, 0.04, 0.12), woodMat, 0, 0.44, s * 0.16));
    }
    const px = len / 2 + 0.44;
    bg.add(mesh(new THREE.BoxGeometry(0.76, 0.56, 0.92), M.satinWhite, px, 0.28, 0));
    // Crisp crossed broad-leaf botanical blades instead of dodecahedron blobs
    for (let li = 0; li < 6; li++) {
      const ang = (li / 6) * Math.PI * 2;
      bg.add(
        mesh(
          G.leafBlade,
          li % 2 === 0 ? M.foliageGreen : M.foliageBright,
          px + Math.cos(ang) * 0.14,
          0.80 + (li % 2) * 0.09,
          Math.sin(ang) * 0.14,
          0.34,
          ang,
          0.16
        )
      );
    }
    bg.add(mesh(G.binBody, M.brushedSteel, -len / 2 - 0.36, 0.38, 0));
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

    // 13) 1F 1UE Link — BOX HUNT (FK102), FARM FRESH / MILKBAR (FK109) & MEMORI Vanity Mirror
    const bhG = new THREE.Group();
    bhG.position.set(-137.0, fy, -11.5);
    bhG.add(mesh(new THREE.BoxGeometry(3.8, 0.92, 1.65), M.glossWhite, 0, 0.46, 0));
    for (let sh = 0; sh < 3; sh++) {
      bhG.add(mesh(new THREE.BoxGeometry(3.5, 0.05, 0.48), M.glossWhite, 0, 1.18 + sh * 0.38, -0.45));
      bhG.add(mesh(new THREE.BoxGeometry(3.4, 0.03, 0.08), M.coolLed, 0, 1.15 + sh * 0.38, -0.24));
      for (let bx = 0; bx < 7; bx++) {
        const colMat = [M.pastelPink, M.pastelBlue, M.amBankYellow, M.lavender, M.terracotta][(sh + bx) % 5];
        bhG.add(mesh(new THREE.BoxGeometry(0.32, 0.26, 0.24), colMat, -1.42 + bx * 0.47, 1.33 + sh * 0.38, -0.45));
      }
    }
    const bhSign = makeSignMat('BOX HUNT', 'FK102 • BLIND-BOX COLLECTIBLES', '#111317', '#ffffff', '#38bdf8');
    bhG.add(mesh(new THREE.BoxGeometry(3.9, 0.48, 0.22), [M.matteBlack, M.matteBlack, M.matteBlack, M.coolLed, bhSign, bhSign], 0, 2.65, -0.45));
    group.add(bhG);
    registerKiosk('1f-boxhunt', 'BOX HUNT', 'FK102', 'Tiered LED Blind-Box & Collectibles Kiosk', 2, -137.0, -11.5);

    const ffG = new THREE.Group();
    ffG.position.set(-137.0, fy, 11.5);
    ffG.rotation.y = Math.PI;
    ffG.add(mesh(new THREE.BoxGeometry(4.4, 0.96, 1.9), M.satinWhite, 0, 0.48, 0));
    for (let sl = -8; sl <= 8; sl++) {
      ffG.add(mesh(new THREE.BoxGeometry(0.14, 0.62, 0.05), M.warmOak, sl * 0.25, 0.34, 0.97));
    }
    for (const gx of [-1.95, 0, 1.95]) {
      ffG.add(mesh(new THREE.BoxGeometry(0.14, 2.3, 0.14), M.glossWhite, gx, 1.15, 0.92));
      ffG.add(mesh(new THREE.BoxGeometry(0.14, 2.3, 0.14), M.glossWhite, gx, 1.15, -0.92));
      ffG.add(mesh(new THREE.BoxGeometry(0.14, 1.25, 0.14), M.glossWhite, gx, 2.68, 0.46, 0.72, 0, 0));
      ffG.add(mesh(new THREE.BoxGeometry(0.14, 1.25, 0.14), M.glossWhite, gx, 2.68, -0.46, -0.72, 0, 0));
    }
    ffG.add(mesh(new THREE.BoxGeometry(2.6, 0.46, 0.62), M.terracotta, 3.6, 0.23, 0.35));
    addCafeSet(ffG, 3.6, -0.65, M.charcoal, M.matteBlack);
    const ffSign = makeSignMat('FARM FRESH MILKBAR', 'FRESHNESS STRAIGHT FROM OUR FARM • FK109', '#14532d', '#ffffff', '#bef264');
    ffG.add(mesh(new THREE.BoxGeometry(4.1, 0.48, 0.16), [M.satinWhite, M.satinWhite, M.satinWhite, M.warmLed, ffSign, ffSign], 0, 2.42, 0.92));
    group.add(ffG);
    registerKiosk('1f-farmfresh', 'FARM FRESH MILKBAR', 'FK109', 'Gabled House-Frame Dairy Café & Terracotta Bench', 2, -137.0, 11.5);

    // MEMORI Lavender Hollywood-Bulb Vanity Mirror beside k-memori
    const mvG = new THREE.Group();
    mvG.position.set(-145.6, fy, -7.5);
    mvG.add(mesh(new THREE.BoxGeometry(1.45, 2.35, 0.16), M.lavender, 0, 1.18, 0));
    mvG.add(mesh(new THREE.BoxGeometry(1.15, 0.72, 0.42), M.burgundy, 0, 0.36, 0.25));
    mvG.add(mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.05, 16), M.chrome, 0, 1.38, 0.10, Math.PI / 2, 0, 0));
    group.add(mvG);

    // 14) 1F Promenade East — VANZO Luxury Car-Diffuser Pavilion (relocated cleanly out of POV-21 (-25.8,-5.8) sightline!)
    const vzG = new THREE.Group();
    vzG.position.set(-2.4, fy, -6.4);
    vzG.add(mesh(new THREE.BoxGeometry(3.8, 0.08, 2.2), M.matteBlack, 0, 0.04, 0));
    vzG.add(mesh(new THREE.BoxGeometry(3.1, 0.94, 1.25), M.matteBlack, 0, 0.51, 0));
    vzG.add(mesh(new THREE.BoxGeometry(3.2, 0.07, 1.32), M.glossWhite, 0, 1.01, 0));
    for (const px of [-1.72, 1.72]) {
      for (const pz of [-0.95, 0.95]) {
        vzG.add(mesh(new THREE.BoxGeometry(0.08, 2.65, 0.08), M.brassGold, px, 1.36, pz));
      }
    }
    const vzSign = makeSignMat('VANZO', 'SMART CAR DIFFUSER • LUXURY FRAGRANCE', '#111317', '#ffffff', '#cfa648');
    vzG.add(mesh(new THREE.BoxGeometry(3.75, 0.52, 2.15), [vzSign, vzSign, M.matteBlack, M.warmLed, vzSign, vzSign], 0, 2.92, 0));
    group.add(vzG);
    registerKiosk('1f-vanzo', 'VANZO FRAGRANCE', 'FK9', 'Black & Gold Smart Car Diffuser Pavilion', 2, -2.4, -6.4);

    // 15) POV-16 HERO: 1F Old Wing BOOST JUICE BARS (k-boost at x=-58.5, z=-15.5)
    //     Vibrant lime-green wrap ("the way you feel • LOVE LIFE") + 3 angled illuminated digital menu screens!
    {
      const bjG = new THREE.Group();
      bjG.position.set(-58.5, fy, -15.5);

      const limeMat = new THREE.MeshStandardMaterial({ color: '#65a30d', roughness: 0.28, metalness: 0.08 });
      const brightLimeMat = new THREE.MeshStandardMaterial({
        color: '#84cc16',
        emissive: '#4d7c0f',
        emissiveIntensity: 0.28,
        roughness: 0.24
      });

      const makeCrispCanvas = (w, h, fn) => {
        const c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        fn(c.getContext('2d'), w, h);
        const tex = new THREE.CanvasTexture(c);
        if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 2;
        tex.needsUpdate = true;
        return tex;
      };

      // Vibrant lime-green Boost counter wrap texture ("BOOST JUICE BARS • the way you feel")
      const boostWrapTex = makeCrispCanvas(512, 256, (g, w, h) => {
        const gr = g.createLinearGradient(0, 0, w, h);
        gr.addColorStop(0, '#84cc16');
        gr.addColorStop(0.55, '#65a30d');
        gr.addColorStop(1, '#4d7c0f');
        g.fillStyle = gr;
        g.fillRect(0, 0, w, h);
        // Playful berry/mango fruit splash circles
        g.fillStyle = 'rgba(254, 240, 138, 0.28)';
        g.beginPath(); g.arc(82, 188, 66, 0, Math.PI * 2); g.fill();
        g.fillStyle = 'rgba(236, 72, 153, 0.26)';
        g.beginPath(); g.arc(432, 72, 62, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#ffffff';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.font = 'italic 900 76px "Inter", Arial, sans-serif';
        g.fillText('boost', w * 0.5, 96);
        g.fillStyle = '#fef08a';
        g.font = '800 32px "Inter", Arial, sans-serif';
        g.fillText('JUICE BARS', w * 0.5, 156);
        g.fillStyle = '#ffffff';
        g.font = 'italic 700 28px Georgia, serif';
        g.fillText('the way you feel  •  LOVE LIFE', w * 0.5, 212);
      });
      const boostWrapMat = new THREE.MeshStandardMaterial({
        map: boostWrapTex,
        emissive: '#ffffff',
        emissiveMap: boostWrapTex,
        emissiveIntensity: 0.28,
        roughness: 0.26
      });

      // Wrap all 4 sides cleanly 6cm proud of k-boost's 4.4x2.3 counter base so lime-green wrap pops from EVERY angle (especially POV-16 west side!)
      bjG.add(mesh(new THREE.BoxGeometry(4.56, 1.00, 0.06), boostWrapMat, 0, 0.52, 1.20));
      bjG.add(mesh(new THREE.BoxGeometry(4.56, 1.00, 0.06), boostWrapMat, 0, 0.52, -1.20));
      bjG.add(mesh(new THREE.BoxGeometry(0.06, 1.00, 2.46), boostWrapMat, -2.28, 0.52, 0));
      bjG.add(mesh(new THREE.BoxGeometry(0.06, 1.00, 2.46), boostWrapMat, 2.28, 0.52, 0));

      // Vibrant lime-green canopy fascia header + glowing side fascia facing West into POV-16!
      const boostGantryTex = makeCrispCanvas(512, 128, (g, w, h) => {
        g.fillStyle = '#65a30d';
        g.fillRect(0, 0, w, h);
        g.fillStyle = '#fef08a';
        g.fillRect(0, h - 10, w, 10);
        g.fillStyle = '#ffffff';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.font = 'italic 900 56px "Inter", Arial, sans-serif';
        g.fillText('boost  JUICE BARS', w * 0.5, 54);
        g.fillStyle = '#ecfccb';
        g.font = '700 22px "Inter", Arial, sans-serif';
        g.fillText('THE WAY YOU FEEL  •  FRESH SMOOTHIES', w * 0.5, 98);
      });
      const boostGantryMat = new THREE.MeshStandardMaterial({
        map: boostGantryTex,
        emissive: '#ffffff',
        emissiveMap: boostGantryTex,
        emissiveIntensity: 0.44,
        roughness: 0.24
      });
      bjG.add(mesh(new THREE.BoxGeometry(4.64, 0.66, 0.26), [limeMat, limeMat, brightLimeMat, M.warmLed, boostGantryMat, boostGantryMat], 0, 2.86, 1.12));
      bjG.add(mesh(new THREE.BoxGeometry(4.64, 0.66, 0.26), [limeMat, limeMat, brightLimeMat, M.warmLed, boostGantryMat, boostGantryMat], 0, 2.86, -1.12));
      // West & East end-cap glowing lime-green headers facing straight toward POV-16 (-69.5, -14.2)!
      bjG.add(mesh(new THREE.BoxGeometry(0.24, 0.66, 2.48), [boostGantryMat, boostGantryMat, brightLimeMat, M.warmLed, limeMat, limeMat], -2.22, 2.86, 0));
      bjG.add(mesh(new THREE.BoxGeometry(0.24, 0.66, 2.48), [boostGantryMat, boostGantryMat, brightLimeMat, M.warmLed, limeMat, limeMat], 2.22, 2.86, 0));

      // 3 Angled Illuminated Digital Smoothie Menu TV Screens suspended beneath the west & front lime gantry!
      const boostMenuTex = makeCrispCanvas(256, 192, (g, w, h) => {
        g.fillStyle = '#14532d';
        g.fillRect(0, 0, w, h);
        g.fillStyle = '#84cc16';
        g.fillRect(0, 0, w, 38);
        g.fillStyle = '#111827';
        g.textAlign = 'center';
        g.font = '900 20px "Inter", Arial, sans-serif';
        g.fillText('MOST POPULAR', w * 0.5, 25);
        const rows = [
          ['MANGO MAGIC', 'RM 13.5'],
          ['ALL BERRY BANG', 'RM 13.5'],
          ['KING WILLIAM CHOC', 'RM 14.5'],
          ['GREEN TEA MANGO', 'RM 14.0']
        ];
        g.textAlign = 'left';
        rows.forEach(([nm, pr], idx) => {
          g.fillStyle = '#ffffff';
          g.font = '700 16px "Inter", Arial, sans-serif';
          g.fillText(nm, 12, 68 + idx * 32);
          g.fillStyle = '#fef08a';
          g.textAlign = 'right';
          g.fillText(pr, w - 12, 68 + idx * 32);
          g.textAlign = 'left';
        });
      });
      const boostMenuMat = new THREE.MeshBasicMaterial({ map: boostMenuTex });
      // 2 angled menu TVs facing West directly into POV-16 + 2 facing South!
      for (const mz of [-0.58, 0.58]) {
        bjG.add(mesh(new THREE.BoxGeometry(0.08, 0.62, 0.96), [boostMenuMat, boostMenuMat, M.matteBlack, M.matteBlack, M.matteBlack, M.matteBlack], -2.26, 2.24, mz, 0, 0, 0.24));
      }
      for (const mx of [-0.95, 0.95]) {
        bjG.add(mesh(new THREE.BoxGeometry(1.12, 0.62, 0.08), [M.matteBlack, M.matteBlack, M.matteBlack, M.matteBlack, boostMenuMat, boostMenuMat], mx, 2.24, 1.16, 0.24, 0, 0));
      }
      group.add(bjG);
    }

    // 16) 1F Highstreet-to-Oval — ALTHOUGH Patisserie Greenhouse (x=93.5, z=12.2)
    const alG = new THREE.Group();
    alG.position.set(93.5, fy, 12.2);
    alG.rotation.y = Math.PI;
    alG.add(mesh(new THREE.BoxGeometry(4.4, 0.94, 1.9), M.glossWhite, 0, 0.47, 0));
    for (const ax of [-2.1, 2.1]) {
      for (const az of [-0.9, 0.9]) {
        alG.add(mesh(new THREE.BoxGeometry(0.10, 2.5, 0.10), M.charcoal, ax, 1.25, az));
      }
      alG.add(mesh(new THREE.BoxGeometry(0.10, 1.35, 0.10), M.charcoal, ax, 2.88, 0.45, 0.72, 0, 0));
      alG.add(mesh(new THREE.BoxGeometry(0.10, 1.35, 0.10), M.charcoal, ax, 2.88, -0.45, -0.72, 0, 0));
    }
    alG.add(mesh(new THREE.BoxGeometry(4.3, 0.06, 1.35), M.glassClear, 0, 2.88, 0.45, 0.72, 0, 0));
    alG.add(mesh(new THREE.BoxGeometry(4.3, 0.06, 1.35), M.glassClear, 0, 2.88, -0.45, -0.72, 0, 0));
    const alSign = makeSignMat('ALTHOUGH PATISSERIE', 'GREENHOUSE CAFÉ • 1F HIGHSTREET', '#27272a', '#ffffff', '#ec4899');
    alG.add(mesh(new THREE.BoxGeometry(3.8, 0.48, 0.16), [M.charcoal, M.charcoal, M.charcoal, M.warmLed, alSign, alSign], 0, 2.48, 0.92));
    group.add(alG);
    registerKiosk('1f-although', 'ALTHOUGH PATISSERIE', 'FK5D', 'Pitched-Roof Steel & Glass Greenhouse Café', 2, 93.5, 12.2);

    // 18) 1F Oval Ring — Matte-White Bench-Planter Islands along Oval Balustrade
    addBenchPlanter(2, 134.0, 14.4, 0, 3.2, M.darkWalnut);
    addBenchPlanter(2, 144.0, 14.4, 0, 3.2, M.darkWalnut);
  }

  // ==========================================================================
  // FLOOR 3 — 2F (y = 18.0) — Strictly clear of Rainbow Bridge x=36.2..39.8!
  // ==========================================================================
  {
    const fy = FLOORS[3].y;

    // 21) 2F Old Wing East — myTukar + UOB Credit Card Kiosk Cluster (x=-56.0 & x=-63.5, z=14.8)
    const mtG = new THREE.Group();
    mtG.position.set(-56.0, fy, 14.8);
    mtG.rotation.y = Math.PI;
    mtG.add(mesh(new THREE.BoxGeometry(3.4, 0.96, 1.7), M.myTukarOrange, 0, 0.48, 0));
    mtG.add(mesh(new THREE.BoxGeometry(3.5, 0.06, 1.78), M.glossWhite, 0, 0.99, 0));
    for (let s = -4; s <= 4; s++) {
      mtG.add(mesh(new THREE.BoxGeometry(0.10, 2.55, 0.12), M.warmOak, s * 0.38, 1.28, -0.78));
    }
    const mtSign = makeSignMat('myTukar', 'RENEW CAR INSURANCE & ROAD TAX', '#ea580c', '#ffffff', '#fef08a');
    mtG.add(mesh(new THREE.BoxGeometry(3.45, 0.50, 0.18), [M.myTukarOrange, M.myTukarOrange, M.myTukarOrange, M.warmLed, mtSign, mtSign], 0, 2.65, -0.72));
    group.add(mtG);
    registerKiosk('2f-mytukar', 'myTukar PAVILION', 'SK108', 'Car Trade-In & Instant Road Tax Booth', 3, -56.0, 14.8);

    const uobG = new THREE.Group();
    uobG.position.set(-63.5, fy, 14.8);
    uobG.rotation.y = Math.PI;
    uobG.add(mesh(new THREE.BoxGeometry(3.4, 0.96, 1.7), M.uobBlue, 0, 0.48, 0));
    uobG.add(mesh(new THREE.BoxGeometry(3.5, 0.06, 1.78), M.glossWhite, 0, 0.99, 0));
    for (const ux of [-1.58, 1.58]) {
      uobG.add(mesh(new THREE.BoxGeometry(0.12, 2.58, 0.12), M.uobBlue, ux, 1.29, -0.72));
    }
    const uobSign = makeSignMat('UOB  |||||', 'KIOS KAD KREDIT • SK-103', '#1d4ed8', '#ffffff', '#f97316');
    uobG.add(mesh(new THREE.BoxGeometry(3.48, 0.52, 0.22), [M.uobBlue, M.uobBlue, M.uobBlue, M.coolLed, uobSign, uobSign], 0, 2.68, -0.72));
    group.add(uobG);
    registerKiosk('2f-uob', 'UOB CREDIT CARD KIOSK', 'SK103', 'UOB Cards & Luggage Promo Booth', 3, -63.5, 14.8);

    // 22) 2F Old Wing East Wellness Corridor — REST N GO Relaxation Zone + Directory Totem
    const rgG = new THREE.Group();
    rgG.position.set(-33.5, fy, 15.2);
    // Floor pad strictly <= y + 0.011 (clear of planar Reflector +0.022)
    rgG.add(mesh(new THREE.BoxGeometry(4.6, 0.004, 2.8), M.hazardYellow, 0, 0.007, 0));
    rgG.add(mesh(new THREE.BoxGeometry(4.36, 0.004, 2.56), M.carpetDark, 0, 0.010, 0));
    rgG.add(mesh(new THREE.BoxGeometry(1.15, 1.18, 2.45), M.darkWalnut, -1.7, 0.62, 0));
    rgG.add(mesh(new THREE.BoxGeometry(3.2, 1.08, 0.12), M.creamPlaster, 0.55, 0.56, 1.18));
    rgG.add(mesh(new THREE.BoxGeometry(3.2, 1.08, 0.12), M.creamPlaster, 0.55, 0.56, -1.18));
    const rgSign = makeSignMat('Rest N Go', 'RELAXATION ZONE • TAKE A BREAK', '#e2e0dc', '#292524', '#78350f', 256, 128);
    rgG.add(mesh(new THREE.PlaneGeometry(1.8, 0.68), rgSign, 0.55, 0.62, 1.25));
    for (let m = 0; m < 4; m++) {
      const mx = -0.55 + m * 0.78;
      rgG.add(mesh(new THREE.BoxGeometry(0.62, 0.42, 0.86), M.espressoWood, mx, 0.28, 0));
      rgG.add(mesh(new THREE.BoxGeometry(0.62, 0.78, 0.24), M.espressoWood, mx, 0.72, -0.34, -0.22, 0, 0));
    }
    group.add(rgG);
    registerKiosk('2f-restngo', 'Rest N Go RELAXATION ZONE', '2F-OW-E', 'Massage Chair Wellness Island', 3, -33.5, 15.2);
    addDigitalTotem(3, -33.5, 19.2, Math.PI, true, '2F DIRECTORY', 'OLD WING • 1ST AVE LINK');

    // 23) 2F Old Wing South — CHAMPIGNON Fluted Bakery Kiosk & Toys"R"Us Gachapon Bank
    const chG = new THREE.Group();
    chG.position.set(-86.5, fy, 15.0);
    chG.rotation.y = Math.PI;
    chG.add(mesh(new THREE.CylinderGeometry(1.75, 1.75, 0.96, 20), M.satinWhite, 0, 0.48, 0));
    chG.add(mesh(new THREE.CylinderGeometry(1.82, 1.82, 0.06, 20), M.warmOak, 0, 0.99, 0));
    chG.add(mesh(new THREE.CylinderGeometry(1.88, 1.88, 0.24, 20), M.warmOak, 0, 2.72, 0));
    for (let p = 0; p < 4; p++) {
      const a = (p / 4) * Math.PI * 2 + Math.PI / 4;
      chG.add(mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.72, 8), M.warmOak, Math.cos(a) * 1.55, 1.86, Math.sin(a) * 1.55));
    }
    const chSign = makeSignMat('Champignon', 'ARTISAN BAKERY & CAFÉ • 2F', '#f5f5f4', '#451a03', '#b58d5e');
    chG.add(mesh(new THREE.BoxGeometry(2.6, 0.44, 0.14), [M.warmOak, M.warmOak, M.warmOak, M.warmLed, chSign, chSign], 0, 2.72, 1.85));
    group.add(chG);
    registerKiosk('2f-champignon', 'Champignon BAKERY', 'SK111', 'Curved White Fluted-Panel Bakery Island', 3, -86.5, 15.0);

    // (Removed blocking gaG 3-monolith gachapon blocks at (-103.5, 15.5) that obstructed 35% of POV-17 —
    //  smaller Toys"R"Us gachapon machines remain neatly flush against the storefront at z=20.75 in zone-oldwing-1f-3f.js!)

    // 24) 2F 1UE — DECEMBER WAY KIDSPARK & EGG WAFFLE Stall
    const dwG = new THREE.Group();
    dwG.position.set(-158.0, fy, -11.5);
    dwG.add(mesh(new THREE.BoxGeometry(3.4, 0.94, 1.6), M.pastelBlue, 0, 0.47, 0));
    dwG.add(mesh(new THREE.BoxGeometry(3.45, 0.18, 1.64), M.pastelPink, 0, 0.86, 0));
    dwG.add(mesh(new THREE.TorusGeometry(1.75, 0.14, 8, 22, Math.PI), M.amBankYellow, 0, 1.15, -0.65));
    const dwSign = makeSignMat('DECEMBER WAY KIDSPARK', 'ELECTRIC RIDE-ON CARS • RM10 • 2F 1UE', '#ec4899', '#ffffff', '#fde047');
    dwG.add(mesh(new THREE.BoxGeometry(3.2, 0.48, 0.16), [M.pastelPink, M.pastelPink, M.pastelPink, M.warmLed, dwSign, dwSign], 0, 2.75, -0.65));
    const carCols = [M.pastelPink, M.amBankYellow, M.pastelBlue, M.lavender];
    carCols.forEach((cm, idx) => {
      const cx = -1.5 + idx * 1.0;
      dwG.add(mesh(new THREE.BoxGeometry(0.62, 0.34, 0.95), cm, cx, 0.24, 1.65));
      dwG.add(mesh(new THREE.BoxGeometry(0.52, 0.22, 0.42), M.glossWhite, cx, 0.48, 1.55));
    });
    group.add(dwG);
    registerKiosk('2f-kidspark', 'DECEMBER WAY KIDSPARK', 'SK602', 'Kids Electric Ride-On Car Rental Kiosk', 3, -158.0, -11.5);

    const ewG = new THREE.Group();
    ewG.position.set(-168.0, fy, 10.5);
    ewG.rotation.y = Math.PI;
    ewG.add(mesh(new THREE.BoxGeometry(3.2, 0.96, 1.6), M.satinWhite, 0, 0.48, 0));
    ewG.add(mesh(new THREE.BoxGeometry(3.28, 0.08, 1.68), M.warmOak, 0, 1.0, 0));
    for (const ex of [-1.52, 1.52]) {
      ewG.add(mesh(new THREE.BoxGeometry(0.10, 2.45, 0.10), M.warmOak, ex, 1.22, 0.72));
      ewG.add(mesh(new THREE.BoxGeometry(0.10, 2.45, 0.10), M.warmOak, ex, 1.22, -0.72));
    }
    ewG.add(mesh(new THREE.BoxGeometry(3.4, 0.14, 1.9), M.foliageGreen, 0, 2.52, 0));
    const ewSign = makeSignMat('EGG WAFFLE & SNACKS', '2F 1UE CURVED GALLERY', '#78350f', '#fef08a', '#86efac');
    ewG.add(mesh(new THREE.BoxGeometry(2.9, 0.42, 0.14), [M.warmOak, M.warmOak, M.warmOak, M.warmLed, ewSign, ewSign], 0, 2.28, 0.75));
    group.add(ewG);
    registerKiosk('2f-eggwaffle', 'EGG WAFFLE STALL', 'SK605', 'Garland-Draped Waffle & Snack Kiosk', 3, -168.0, 10.5);

    // 25) 2F Oval South — AmBank Red ATM Booth & Red-Orange Hourglass Lounge
    const amG = new THREE.Group();
    amG.position.set(126.0, fy, 16.5);
    amG.rotation.y = Math.PI;
    amG.add(mesh(new THREE.BoxGeometry(1.55, 2.35, 1.15), M.amBankRed, 0, 1.18, 0));
    amG.add(mesh(new THREE.BoxGeometry(1.60, 0.24, 1.20), M.amBankYellow, 0, 2.26, 0));
    const amSign = makeSignMat('AmBank ATM', '24-HOUR SELF SERVICE', '#dc2626', '#ffffff', '#facc15', 256, 128);
    amG.add(mesh(new THREE.PlaneGeometry(1.38, 0.56), amSign, 0, 1.82, 0.585));
    amG.add(mesh(new THREE.BoxGeometry(0.76, 0.52, 0.08), M.matteBlack, 0, 1.22, 0.58));
    group.add(amG);
    registerKiosk('2f-ambank', 'AmBank ATM BOOTH', '2F-OVAL-S', '24-Hour ATM Kiosk', 3, 126.0, 16.5);

    const hgG = new THREE.Group();
    hgG.position.set(148.0, fy, 16.5);
    // Floor carpet strictly <= y + 0.010 (clear of Reflector +0.022)
    hgG.add(mesh(new THREE.BoxGeometry(6.4, 0.004, 2.4), M.carpetDark, 0, 0.008, 0));
    for (let s = 0; s < 4; s++) {
      const sx = -2.25 + s * 1.5;
      hgG.add(mesh(new THREE.CylinderGeometry(0.32, 0.14, 0.24, 14), M.hourglassCoral, sx, 0.38, 0));
      hgG.add(mesh(new THREE.CylinderGeometry(0.14, 0.32, 0.24, 14), M.hourglassCoral, sx, 0.14, 0));
    }
    group.add(hgG);
    addBenchPlanter(3, -82.0, -14.8, 0, 3.0, M.darkWalnut);
  }

  // ==========================================================================
  // FLOOR 4 — 3F (y = 24.0) & FLOOR 5 — 4F (y = 30.0)
  // ==========================================================================
  {
    addBenchPlanter(4, 124.0, 15.5, 0, 3.0, M.darkWalnut);
    addDigitalTotem(4, 118.0, 15.5, Math.PI, true, '3F DIRECTORY', 'TGV • NEXTGEN • THE LEDGE');

    addBenchPlanter(5, 96.0, -12.0, 0, 3.0, M.darkWalnut);
    addDigitalTotem(5, 92.5, -12.0, 0, false, '4F ENTERTAINMENT', 'GSC • WANGSA BOWL • CAMP5');
  }

  return {
    group,
    animatedObjects,
    update() {}
  };
}
