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
import { internMaterial } from '../../engine/materialRegistry.js';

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
    creamPlaster: internMaterial(new THREE.MeshStandardMaterial({ color: '#e6e2d8', roughness: 0.62, metalness: 0.04 })),
    warmOak: internMaterial(new THREE.MeshStandardMaterial({ color: '#b58d5e', roughness: 0.52, metalness: 0.05 })),
    darkWalnut: internMaterial(new THREE.MeshStandardMaterial({ color: '#4a3222', roughness: 0.56, metalness: 0.06 })),
    espressoWood: internMaterial(new THREE.MeshStandardMaterial({ color: '#2b1e16', roughness: 0.44, metalness: 0.12 })),
    brassGold: internMaterial(new THREE.MeshStandardMaterial({ color: '#cfa648', roughness: 0.28, metalness: 0.82 })),
    chrome: internMaterial(new THREE.MeshStandardMaterial({ color: '#d4dae2', roughness: 0.18, metalness: 0.88 })),
    brushedSteel: internMaterial(new THREE.MeshStandardMaterial({ color: '#9ca3af', roughness: 0.32, metalness: 0.76 })),
    glassClear: internMaterial(new THREE.MeshStandardMaterial({ color: '#e0f2fe', roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.34 })),
    terracotta: internMaterial(new THREE.MeshStandardMaterial({ color: '#b94a3e', roughness: 0.54, metalness: 0.06 })),
    myTukarOrange: internMaterial(new THREE.MeshStandardMaterial({ color: '#ea580c', roughness: 0.4, metalness: 0.1 })),
    uobBlue: internMaterial(new THREE.MeshStandardMaterial({ color: '#1d4ed8', roughness: 0.38, metalness: 0.12 })),
    amBankRed: internMaterial(new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.36, metalness: 0.12 })),
    amBankYellow: internMaterial(new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.36, metalness: 0.1 })),
    foliageGreen: internMaterial(new THREE.MeshStandardMaterial({ color: '#2f6f3e', roughness: 0.72, metalness: 0.02, side: THREE.DoubleSide })),
    foliageBright: internMaterial(new THREE.MeshStandardMaterial({ color: '#478d4e', roughness: 0.66, metalness: 0.02, side: THREE.DoubleSide })),
    turfGreen: internMaterial(new THREE.MeshStandardMaterial({ color: '#4f8a2a', roughness: 0.92, metalness: 0.0 })),
    lavender: internMaterial(new THREE.MeshStandardMaterial({ color: '#7c72b8', roughness: 0.48, metalness: 0.06 })),
    burgundy: internMaterial(new THREE.MeshStandardMaterial({ color: '#5b1e2d', roughness: 0.5, metalness: 0.1 })),
    pastelBlue: internMaterial(new THREE.MeshStandardMaterial({ color: '#93c5fd', roughness: 0.44, metalness: 0.06 })),
    pastelPink: internMaterial(new THREE.MeshStandardMaterial({ color: '#f9a8d4', roughness: 0.44, metalness: 0.06 })),
    hourglassCoral: internMaterial(new THREE.MeshStandardMaterial({ color: '#d94e34', roughness: 0.34, metalness: 0.12 })),
    warmLed: internMaterial(new THREE.MeshBasicMaterial({ color: '#fff3c4' })),
    coolLed: internMaterial(new THREE.MeshBasicMaterial({ color: '#e0f2fe' })),
    carpetDark: internMaterial(new THREE.MeshStandardMaterial({ color: '#272a30', roughness: 0.92, metalness: 0.0 })),
    hazardYellow: internMaterial(new THREE.MeshBasicMaterial({ color: '#eab308' }))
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
    tg.add(mesh(new THREE.BoxGeometry(0.76, 2.16, 0.16), bodyMat, 0, 1.08, 0));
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
    const scrMat = internMaterial(new THREE.MeshBasicMaterial({ map: scrTex }));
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

    // (Purged duplicate 13) bhG BOX HUNT (-137,-11.5), ffG FARM FRESH (-137,+11.5 — also floating
    //  over 1F Giant Chess void!) & 16) alG ALTHOUGH PATISSERIE (93.5,12.2): canonical single-owner
    //  kiosks k-boxhunt (FK102), k-farmfresh (FK109) & k-although-1f (FK5B) live in mallArchitecture.js!)

    // MEMORI Lavender Hollywood-Bulb Vanity Mirror beside k-memori
    const mvG = new THREE.Group();
    mvG.position.set(-145.6, fy, -7.5);
    mvG.add(mesh(new THREE.BoxGeometry(1.45, 2.35, 0.16), M.lavender, 0, 1.18, 0));
    mvG.add(mesh(new THREE.BoxGeometry(1.15, 0.72, 0.42), M.burgundy, 0, 0.36, 0.25));
    mvG.add(mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.05, 16), M.chrome, 0, 1.38, 0.10, Math.PI / 2, 0, 0));
    group.add(mvG);

    // (Removed non-existent obstructing VANZO walkway pavilion from 1F Promenade for clean POV-21!)

    // (Purged legacy hollow 15) bjG Boost Juice wrap at (-58.5, -15.5) — pov-16-hero.js owns AAA Boost Juice
    //  exclusively and @arch-fixer skipped k-boost in #383 so POV-17's 1F balcony stays 100% clean!)

    // 18) 1F Oval Ring — Matte-White Bench-Planter Island along Oval Balustrade
    // (Removed West duplicate at (134.0, 14.4) overlapping 1F Oval rim bench 0.60π (131.40, 13.93) per #701/#706!)
    addBenchPlanter(2, 144.0, 14.4, 0, 3.2, M.darkWalnut);
  }

  // ==========================================================================
  // FLOOR 3 — 2F (y = 18.0) — Strictly clear of Rainbow Bridge x=36.2..39.8!
  // ==========================================================================
  {
    const fy = FLOORS[3].y;

    // (Purged duplicate 21) UOB/myTukar, 22) opposite-wall South Rest N Go (-33.5,+15.2),
    //  23) z-fighting Champignon (-86.5,+15.0), 24) duplicate December Way Kidspark (-158,-11.5)
    //  & unverified Egg Waffle stall (-168,10.5): canonical single-owner kiosks k-restngo-2f (-37.5,-14.8),
    //  k-champignon-2f (-86.5,+15.2) & k-december-kidspark (-135.4,-8.6) live in mallArchitecture.js
    //  with flush architectural trim in zone-oldwing-1f-3f.js & zone-1ue.js!)
    // Relocated clear of 2F Old Wing Surau / Restroom entrance (Locked Contract #696!)
    addDigitalTotem(3, -38.5, 18.2, Math.PI, true, '2F DIRECTORY', 'OLD WING • 1ST AVE LINK');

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
    // (Deleted overlapping 3F Oval bench-planter at (124.0, 15.5) that collided with 3F Oval palm bench per #693/#695/#696!)
    // Shifted 3F Highstreet directory totem cleanly East from (118.0, 15.5) -> (120.2, 15.5) (>5.7m clear of HS-3F-S escalator mouth & 6.4m West of palm bench!)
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
