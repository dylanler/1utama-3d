// ============================================================================
// STAGE 3 FIDELITY WORLD 3D: MALL-WIDE SIGNAGE, WAYFINDING & CEILING BANNERS
// Photo-matched to 2025 1 Utama Shopping Centre walkthrough:
//   1. Wing Color-Coded Overhead Hanging Directional Signs (1UE 4-panel staggered,
//      Old Wing terracotta, Promenade slate-blue, Rainforest green, Highstreet rose,
//      LUXE G champagne-gold, Oval olive-chartreuse)
//   2. Iconic Old Wing Backlit "1 UTAMA Wi Fi HOTSPOT" Pill Signs & Green "KELUAR" Exits
//   3. Uniform Old Wing Maroon Ceiling Tenant Blade Signs & New Wing White Lot Plaques
//   4. Authentic 2025 Column Wraps (ONESHOP Polka-Dot, ONE CARD Diamond, Decathlon, Tanyu, HLA, Samsung)
//   5. Photo-Matched Digital Directory Totems (ONECARD Gold/Red Cube Toppers & Slim Silver Oval Totems)
//   6. Multi-Story Vertical Atrium Banners (Treetop Adventure, Secret Garden, WindLab) & Wall Plaques
// ============================================================================
import {
  createPillWayfindingTexture,
  createOldWingSignTexture,
  createOldWingLevelBannerTexture,
  createLuxeBladeTexture,
  create1UEPanelTexture,
  createWifiPillTexture,
  createKeluarExitTexture,
  createColumnWrapTexture,
  createAtriumBannerFidelityTexture,
  createTotemScreenTexture,
  createOneCardCubeFaceTexture,
  createWallPlaqueTexture,
  createHighstreetLecternTexture,
  createFireHoseReelTexture
} from '../../graphics/fidelity/sys-signage-wayfinding.js';

export function build(ctx) {
  const { THREE, FLOORS, MALL_FACILITIES, interactables, group } = ctx;

  // Shared hardware & trim materials (batched automatically into minimal draw calls)
  const darkMetalMat = new THREE.MeshStandardMaterial({ color: '#1f2328', roughness: 0.42, metalness: 0.65 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: '#d0d7de', roughness: 0.22, metalness: 0.88 });
  const mirrorChromeMat = new THREE.MeshStandardMaterial({ color: '#e6ecf2', roughness: 0.08, metalness: 0.96, envMapIntensity: 1.35 });
  const matteWhiteMat = new THREE.MeshStandardMaterial({ color: '#f1f5f9', roughness: 0.35, metalness: 0.12 });
  const maroonTrimMat = new THREE.MeshStandardMaterial({ color: '#541422', roughness: 0.45, metalness: 0.25 });
  const greenTrimMat = new THREE.MeshStandardMaterial({ color: '#0d5e57', roughness: 0.4, metalness: 0.2 });
  const bronzeTrimMat = new THREE.MeshStandardMaterial({ color: '#8c734b', roughness: 0.38, metalness: 0.62 });
  const fireRedMat = new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.30, metalness: 0.35 });
  const totemLedMat = new THREE.MeshStandardMaterial({
    color: '#dc2626',
    emissive: '#ef4444',
    emissiveIntensity: 0.85,
    roughness: 0.25,
    metalness: 0.1
  });
  const highstreetRoseMat = new THREE.MeshStandardMaterial({ color: '#b06275', roughness: 0.38, metalness: 0.22 });

  // Shared unit geometries (reused across all instances for low memory & clean batching)
  const unitRodGeo = new THREE.CylinderGeometry(0.018, 0.018, 1.0, 6);
  const unitEscutcheonGeo = new THREE.CylinderGeometry(0.056, 0.056, 0.022, 8);
  const unitCollarGeo = new THREE.CylinderGeometry(0.034, 0.034, 0.038, 8);
  const pillBoardGeo = new THREE.BoxGeometry(3.45, 0.72, 0.08);
  const owBoardGeo = new THREE.BoxGeometry(4.1, 0.76, 0.09);
  const uePanelGeo = new THREE.BoxGeometry(0.94, 0.66, 0.06);
  const wifiPillGeo = new THREE.BoxGeometry(1.18, 0.46, 0.09);
  const keluarGeo = new THREE.BoxGeometry(0.92, 0.34, 0.07);
  const wallPlaqueGeo = new THREE.BoxGeometry(1.65, 0.56, 0.04);
  const wallPlaqueBackGeo = new THREE.BoxGeometry(1.71, 0.62, 0.024);

  const floorCeilY = (fIdx) => (fIdx === 5 ? 36.35 : FLOORS[fIdx].y + 5.38);

  function addTwinRods(x, topOfSignY, ceilY, z, span, rotY, mat = darkMetalMat) {
    const h = Math.max(0.18, ceilY - topOfSignY);
    const cy = topOfSignY + h * 0.5;
    for (const off of [-span, span]) {
      const rx = x + Math.cos(rotY) * off;
      const rz = z - Math.sin(rotY) * off;
      const rod = new THREE.Mesh(unitRodGeo, mat);
      rod.scale.set(1, h, 1);
      rod.position.set(rx, cy, rz);
      const esc = new THREE.Mesh(unitEscutcheonGeo, mat);
      esc.position.set(rx, ceilY - 0.011, rz);
      const collar = new THREE.Mesh(unitCollarGeo, mat);
      collar.position.set(rx, topOfSignY + 0.019, rz);
      group.add(rod, esc, collar);
    }
  }

  function makeSignFaceMat(tex, emissiveIntensity = 0.24) {
    if (tex) {
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      tex.anisotropy = 8;
      tex.userData = { ...(tex.userData || {}), isSignage: true };
    }
    return new THREE.MeshStandardMaterial({
      map: tex,
      emissive: '#ffffff',
      emissiveMap: tex,
      emissiveIntensity,
      roughness: 0.38,
      metalness: 0.06
    });
  }

  // ==========================================================================
  // 1. WING COLOR-CODED OVERHEAD HANGING DIRECTIONAL SIGNS
  //    (All corridor signs use rotY = Math.PI/2 -> Face 4 (+Z) faces WESTBOUND
  //     walkers heading -X; Face 5 (-Z) faces EASTBOUND walkers heading +X.
  //     Separate front & back textures ensure ← / → / ↑ NEVER invert 180°!)
  // ==========================================================================

  // 1A. 1 Utama E Staggered 4-Panel Color-Coded Hanging Signs (zero bogus 3F TGV link!)
  const ueFloorSpecs = [
    {
      f: 0, code: 'LG',
      w1: ['Restrooms', 'Lift • Surau', '←'], w2: ['E-Street', 'Dining • P', '↑'], w4: ['FlowRider', 'Surf Arena', '↑'],
      e1: ['Old Wing', 'Centre Court', '↑'], e2: ['Promenade', 'Rainforest', '↑'], e4: ['Restrooms', 'Lift • Surau', '→']
    },
    {
      f: 1, code: 'GF',
      w1: ['Restrooms', 'Lift • Baby', '←'], w2: ['MRT Pintu B', 'Bandar Utama', '↑'], w4: ['One World Hotel', 'Mixue • Sports', '↑'],
      e1: ['Old Wing', 'Centre Court', '↑'], e2: ['Promenade', 'Rainforest • Oval', '↑'], e4: ['Restrooms', 'Lift • Baby', '→']
    },
    {
      f: 2, code: '1F',
      w1: ['Restrooms', 'Lift • Baby', '←'], w2: ['District K', 'Game On', '↑'], w4: ['RollerWa', 'Mission Q', '↑'],
      e1: ['Old Wing', 'Nitori • AEON', '↑'], e2: ['Promenade', 'Rainforest • Oval', '↑'], e4: ['Restrooms', 'Lift • Baby', '→']
    },
    {
      f: 3, code: '2F',
      w1: ['Restrooms', 'Lift • Baby', '←'], w2: ['PJPAC', 'Stage 1 • Nero', '↑'], w4: ['WindLab', 'Saranghae Bridge', '↑'],
      e1: ['Old Wing', 'Harvey Norman', '↑'], e2: ['Promenade', 'Rainforest • Oval', '↑'], e4: ['Restrooms', 'Lift • Baby', '→']
    },
    {
      f: 4, code: '3F',
      w1: ['Restrooms', 'Lift', '←'], w2: ['Skywalker', 'Rooftop Park', '↑'], w4: ['PJPAC Studio 2', 'NextGen Upper', '↑'],
      e1: ['Escalator to 2F', 'Centre Court (2F)', '↑'], e2: ['Lift Lobby', 'Car Park', '↑'], e4: ['Restrooms', 'Baby Room', '→']
    }
  ];

  for (const spec of ueFloorSpecs) {
    const fy = FLOORS[spec.f].y;
    const ceilY = floorCeilY(spec.f);
    const baseY = fy + 4.32;

    const mNavyW = makeSignFaceMat(create1UEPanelTexture('#252c48', spec.w1[0], spec.w1[1], spec.w1[2], false), 0.18);
    const mNavyE = makeSignFaceMat(create1UEPanelTexture('#252c48', spec.e1[0], spec.e1[1], spec.e1[2], false), 0.18);
    const mBurgW = makeSignFaceMat(create1UEPanelTexture('#7c2228', spec.w2[0], spec.w2[1], spec.w2[2], false), 0.18);
    const mBurgE = makeSignFaceMat(create1UEPanelTexture('#7c2228', spec.e2[0], spec.e2[1], spec.e2[2], false), 0.18);
    const mHub = makeSignFaceMat(create1UEPanelTexture('#232428', spec.code, '', '', true), 0.22);
    const mOrgW = makeSignFaceMat(create1UEPanelTexture('#d45d28', spec.w4[0], spec.w4[1], spec.w4[2], false), 0.22);
    const mOrgE = makeSignFaceMat(create1UEPanelTexture('#d45d28', spec.e4[0], spec.e4[1], spec.e4[2], false), 0.22);

    const panels = [
      { dx: -1.44, dy: -0.14, matW: mNavyW, matE: mNavyE },
      { dx: -0.48, dy: 0.08, matW: mBurgW, matE: mBurgE },
      { dx: 0.48, dy: -0.06, matW: mHub, matE: mHub },
      { dx: 1.44, dy: 0.04, matW: mOrgW, matE: mOrgE }
    ];

    // ONE clean staggered 4-panel sign per floor (2F/3F shifted east to -143.0 cleanly outside POV-09/POV-10 PJPAC galleries!)
    const ueLocs = spec.f >= 3 ? [{ x: -143.0, z: 11.6 }] : [{ x: -158.0, z: 11.6 }];
    for (const loc of ueLocs) {
      const rotY = Math.PI / 2;
      for (const p of panels) {
        const mesh = new THREE.Mesh(
          uePanelGeo,
          [darkMetalMat, darkMetalMat, darkMetalMat, darkMetalMat, p.matW, p.matE]
        );
        const px = loc.x + Math.cos(rotY) * p.dx;
        const pz = loc.z - Math.sin(rotY) * p.dx;
        const py = baseY + p.dy;
        mesh.position.set(px, py, pz);
        mesh.rotation.y = rotY;
        group.add(mesh);

        const rodH = Math.max(0.2, ceilY - (py + 0.33));
        const rod = new THREE.Mesh(unitRodGeo, darkMetalMat);
        rod.scale.set(1, rodH, 1);
        rod.position.set(px, py + 0.33 + rodH * 0.5, pz);
        const esc = new THREE.Mesh(unitEscutcheonGeo, darkMetalMat);
        esc.position.set(px, ceilY - 0.011, pz);
        const collar = new THREE.Mesh(unitCollarGeo, darkMetalMat);
        collar.position.set(px, py + 0.33 + 0.019, pz);
        group.add(rod, esc, collar);
      }
    }
  }

  // Helper for photo-matched POV-14 / POV-15 dark-maroon Old Wing Level banners (front + mirrored back)
  function makeOldWingLevelBannerMat(levelCode, row1, row2) {
    return makeSignFaceMat(createOldWingLevelBannerTexture(levelCode, row1, row2), 0.34);
  }

  // 1B. Old Wing Terracotta-Maroon Horizontal Hanging Directional Signs (LG–3F, separate Westbound/Eastbound faces!)
  const owFloorLabels = ['LG', 'G', '1', '2', '3'];
  for (let f = 0; f <= 4; f++) {
    const fy = FLOORS[f].y;
    const ceilY = floorCeilY(f);
    const y = fy + 4.34;
    const lbl = owFloorLabels[f];
    const is3F = f === 4;
    const is2F = f === 3;

    // North corridor (-102, -15.6): South (+Z) = Centre Court (LEFT westbound / RIGHT eastbound)
    const matNorthWestbound = makeSignFaceMat(
      createOldWingSignTexture(
        lbl,
        is3F ? '↑ TGV MAYBANK IMAX' : '↑ 1 UTAMA E • MRT',
        is3F ? '↑ Escalator to 2F' : '↑ One World Hotel',
        is2F ? '← CENTRE COURT • Cust. Svc' : '← CENTRE COURT',
        '→ Restrooms • Lift'
      ),
      0.22
    );
    const matNorthEastbound = makeSignFaceMat(
      createOldWingSignTexture(
        lbl,
        is3F ? '↑ TGV HALLS 1–7' : '↑ PROMENADE • OVAL',
        is3F ? '↑ Bites • Escalator' : '↑ AEON • Rainforest',
        is2F ? '→ CENTRE COURT • Cust. Svc' : '→ CENTRE COURT',
        '← Restrooms • Lift'
      ),
      0.22
    );

    // South corridor (-46, +15.6): North (-Z) = AEON/Centre Court (RIGHT westbound / LEFT eastbound); South (+Z) = Restrooms/Surau
    const matSouthWestbound = makeSignFaceMat(
      createOldWingSignTexture(
        lbl,
        is3F ? '↑ TGV MAYBANK IMAX' : is2F ? '↑ CENTRE COURT • Cust. Svc' : '↑ CENTRE COURT',
        is3F ? '↑ Escalator to 2F' : '↑ 1 UTAMA E • MRT',
        '→ AEON • Lift',
        '← Restrooms • Surau'
      ),
      0.22
    );
    const matSouthEastbound = makeSignFaceMat(
      createOldWingSignTexture(
        lbl,
        is3F ? '↑ CAR PARK LOBBY' : '↑ PROMENADE • OVAL',
        is3F ? '↑ Escalator to 2F' : '↑ Rainforest • Parkson',
        '← AEON • Lift',
        '→ Restrooms • Surau'
      ),
      0.22
    );

    const owPlacements = [
      // On 3F (f===4), shift North sign East to x=-72.0 cleanly outside POV-18 perforated ceiling corner (-105.6,-13.6) per #487/#496!
      { x: is3F ? -72.0 : -102, z: -15.6, matW: matNorthWestbound, matE: matNorthEastbound },
      { x: -46, z: 15.6, matW: matSouthWestbound, matE: matSouthEastbound }
    ];
    // Photo-matched POV-14 (GF Sephora South corridor) & POV-15 (1F HOOGA South corridor) w/ mirrored back-faces!
    if (f === 1) {
      owPlacements.push({
        x: -88.5,
        z: 16.5,
        matW: makeOldWingLevelBannerMat('G', '↑  UNIQLO  •  1 UTAMA E  •  MRT', '←  SEPHORA  •  LOVE & CO.  •  Restrooms'),
        matE: makeOldWingLevelBannerMat('G', '↑  CENTRE COURT  •  AEON  •  PROMENADE', '→  SEPHORA  •  LOVE & CO.  •  Restrooms')
      });
    } else if (f === 2) {
      owPlacements.push({
        x: -101.5,
        z: 16.5,
        matW: makeOldWingLevelBannerMat('1', '↑  NITORI  •  1 UTAMA E  •  DISTRICT K', '←  HOOGA  •  iORA  •  Escalator  •  Lift'),
        matE: makeOldWingLevelBannerMat('1', '↑  CENTRE COURT  •  AEON  •  PROMENADE', '→  HOOGA  •  iORA  •  Escalator  •  Lift')
      });
    }
    for (const p of owPlacements) {
      const board = new THREE.Mesh(
        owBoardGeo,
        [darkMetalMat, darkMetalMat, darkMetalMat, darkMetalMat, p.matW, p.matE]
      );
      board.position.set(p.x, y, p.z);
      board.rotation.y = Math.PI / 2;
      group.add(board);
      addTwinRods(p.x, y + 0.38, ceilY, p.z, 1.55, Math.PI / 2, darkMetalMat);
    }
  }

  // 1C. Promenade Slate-Blue, Rainforest Green, Highstreet Rose & Oval Olive Pill Signs
  //     (Distinct Westbound frontTex & Eastbound backTex — Promenade One World/MRT strictly points West ←!)
  const wingPillConfigs = [
    // Promenade (GF only — LG/1F/2F Promenade hanging signs are owned exclusively by pov-19/pov-21/pov-22-hero.js,
    // eliminating the 1.04m LG sign clash with pov-19-hero.js at (-18.2, 3.36, 0.3)!)
    ...[1].flatMap((f) => {
      const code = FLOORS[f].code;
      const frontTex = createPillWayfindingTexture({
        wingName: 'PROMENADE',
        floorCode: code,
        outerHex: '#5d7491',
        pillHex: '#3c516b',
        emblem: 'wave',
        leftText: '← One World • MRT',
        leftSub: '↑ 1 Utama E • Old Wing',
        rightText: '↑ Centre Court • AEON',
        rightSub: '→ Toilet • Lift'
      });
      const backTex = createPillWayfindingTexture({
        wingName: 'PROMENADE',
        floorCode: code,
        outerHex: '#5d7491',
        pillHex: '#3c516b',
        emblem: 'wave',
        leftText: '← Toilet • Lift',
        leftSub: '← One World • MRT',
        rightText: '↑ Rainforest • Oval',
        rightSub: '↑ Highstreet • Parkson'
      });
      return [{ f, x: -19.2, z: 0.0, rotY: Math.PI / 2, frontTex, backTex }];
    }),

    // Rainforest (LG, G, 1F, 2F, 3F) — forest-green pill signs (clear of 2F Rainbow Bridge x=36.2..39.8!)
    ...[0, 1, 2, 3, 4].flatMap((f) => {
      const code = FLOORS[f].code;
      const frontTex = createPillWayfindingTexture({
        wingName: 'RAINFOREST',
        floorCode: code,
        outerHex: '#2a5c45',
        pillHex: '#1b3f2f',
        emblem: 'leaf',
        leftText: '↑ Promenade • Old Wing',
        leftSub: '← 1 Utama E • MRT',
        rightText: f === 3 ? '← Food District' : '← Koi Pond • Treetop',
        rightSub: '→ Secret Garden Lift'
      });
      const backTex = createPillWayfindingTexture({
        wingName: 'RAINFOREST',
        floorCode: code,
        outerHex: '#2a5c45',
        pillHex: '#1b3f2f',
        emblem: 'leaf',
        leftText: '← Secret Garden Lift',
        leftSub: f === 3 ? '→ Food District' : '→ Koi Pond • Treetop',
        rightText: '↑ Highstreet • Oval',
        rightSub: f === 4 ? '↑ The Ledge • XZQT' : '↑ Parkson • GSC 4F'
      });
      return [
        { f, x: 27.5, z: -17.2, rotY: Math.PI / 2, frontTex, backTex },
        { f, x: 48.5, z: 17.2, rotY: Math.PI / 2, frontTex, backTex }
      ];
    }),

    // Highstreet (1F, 2F, 3F dusty-rose mauve — GF LUXE G skipped here so zone-newwing-lg-g owns it exclusively!)
    ...[2, 3, 4].flatMap((f) => {
      const code = FLOORS[f].code;
      const frontTex = createPillWayfindingTexture({
        wingName: 'HIGHSTREET',
        floorCode: code,
        outerHex: '#b06275',
        pillHex: '#8f4255',
        darkText: false,
        emblem: 'grid',
        leftText: '↑ Rainforest • Promenade',
        leftSub: '← Old Wing • 1UE',
        rightText: '→ Lift • ATM',
        rightSub: '← Toilet • Baby'
      });
      const backTex = createPillWayfindingTexture({
        wingName: 'HIGHSTREET',
        floorCode: code,
        outerHex: '#b06275',
        pillHex: '#8f4255',
        darkText: false,
        emblem: 'grid',
        leftText: '← Lift • ATM',
        leftSub: '→ Toilet • Baby',
        rightText: f === 4 ? '↑ The Oval • XZQT' : '↑ The Oval • Parkson',
        rightSub: f >= 3 ? '↑ GSC 4F • Camp5' : '→ Prayer Room (3F)'
      });
      return [
        { f, x: 76.5, z: -13.2, rotY: Math.PI / 2, frontTex, backTex },
        { f, x: 93.5, z: 13.2, rotY: Math.PI / 2, frontTex, backTex }
      ];
    }),

    // The Oval (LG, G, 1F, 2F, 3F) — exact olive-chartreuse pill aesthetic! (3F shows The Ledge • XZQT, NOT Parkson!)
    ...[0, 1, 2, 3, 4].flatMap((f) => {
      const code = FLOORS[f].code;
      const frontTex = createPillWayfindingTexture({
        wingName: 'OVAL',
        floorCode: code,
        outerHex: '#a6ad32',
        pillHex: '#5c6618',
        emblem: 'oval',
        leftText: '↑ Highstreet • Rainforest',
        leftSub: '← Promenade • Old Wing',
        rightText: '→ Toilet (OKU/Baby)',
        rightSub: '← Prayer Room (3F)'
      });
      const backTex = createPillWayfindingTexture({
        wingName: 'OVAL',
        floorCode: code,
        outerHex: '#a6ad32',
        pillHex: '#5c6618',
        emblem: 'oval',
        leftText: '← Toilet (OKU/Baby)',
        leftSub: '→ Prayer Room (3F)',
        rightText: f === 4 ? '↑ The Ledge • XZQT' : '↑ Parkson • Lifts',
        rightSub: '↑ Secret Garden (UR)'
      });
      return [
        { f, x: 125.5, z: -17.0, rotY: Math.PI / 2, frontTex, backTex },
        { f, x: 150.5, z: 17.0, rotY: Math.PI / 2, frontTex, backTex }
      ];
    })
  ];

  const pillMatCache = new Map();
  const getPillMat = (tex) => {
    let mat = pillMatCache.get(tex);
    if (!mat) {
      mat = makeSignFaceMat(tex, 0.22);
      pillMatCache.set(tex, mat);
    }
    return mat;
  };
  for (const cfg of wingPillConfigs) {
    const frontMat = getPillMat(cfg.frontTex);
    const backMat = getPillMat(cfg.backTex);
    const fy = FLOORS[cfg.f].y;
    const ceilY = floorCeilY(cfg.f);
    const y = fy + 4.35;
    const board = new THREE.Mesh(
      pillBoardGeo,
      [darkMetalMat, darkMetalMat, darkMetalMat, darkMetalMat, frontMat, backMat]
    );
    board.position.set(cfg.x, y, cfg.z);
    board.rotation.y = cfg.rotY;
    group.add(board);
    addTwinRods(cfg.x, y + 0.36, ceilY, cfg.z, 1.25, cfg.rotY, chromeMat);
  }

  // 1D. POV-26 HERO: SLEEK SUSPENDED CHAMPAGNE-GOLD & MATTE-BLACK "LUXE G" DIRECTIONAL BLADE!
  //     Separate Westbound (Face 4) & Eastbound (Face 5) arrow faces!
  {
    const luxeFrontMat = makeSignFaceMat(
      createLuxeBladeTexture([
        { y: 50, cols: [['→  Toilet', 244], ['Lift', 520]] },
        { y: 114, cols: [['↑  Rainforest', 244], ['Promenade', 520], ['Old Wing', 790]] },
        { y: 178, cols: [['←  Valet Parking', 244], ['Taxi • E-Hailing', 520]] }
      ]),
      0.36
    );
    const luxeBackMat = makeSignFaceMat(
      createLuxeBladeTexture([
        { y: 50, cols: [['←  Toilet', 244], ['Lift', 520]] },
        { y: 114, cols: [['↑  The Oval', 244], ['Main Entrance', 520], ['Central Park', 790]] },
        { y: 178, cols: [['→  Valet Parking', 244], ['Taxi • E-Hailing', 520]] }
      ]),
      0.36
    );
    const champagneTrimMat = new THREE.MeshStandardMaterial({ color: '#cbb074', roughness: 0.28, metalness: 0.72 });

    const fyGF = FLOORS[1].y;
    const ceilGF = floorCeilY(1);
    const luxeY = fyGF + 4.22;
    // Placed cleanly in West LUXE G concourse (64.5, -15.2) so zone-newwing-lg-g.js remains single-owner of (79.5, 10.6) in POV-26 (zero double sign!)
    const luxeBoard = new THREE.Mesh(
      new THREE.BoxGeometry(3.85, 0.84, 0.09),
      [champagneTrimMat, champagneTrimMat, champagneTrimMat, champagneTrimMat, luxeFrontMat, luxeBackMat]
    );
    luxeBoard.position.set(64.5, luxeY, -15.2);
    luxeBoard.rotation.y = Math.PI / 2;
    group.add(luxeBoard);
    addTwinRods(64.5, luxeY + 0.42, ceilGF, -15.2, 1.52, Math.PI / 2, darkMetalMat);
  }

  // ==========================================================================
  // 2. ICONIC OLD WING "1 UTAMA Wi Fi HOTSPOT" PILL SIGNS & GREEN "KELUAR" EXITS
  // ==========================================================================
  const wifiMat = makeSignFaceMat(createWifiPillTexture(), 0.42);
  const wifiPlacements = [
    // Old Wing GF & 1F clear corridor centerlines ONLY
    // (Removed f:2 (-58,-15.6) colliding with Boost Juice roof in POV-16 & f:3 corridor-ceiling signs obstructing POV-17!)
    { f: 1, x: -115, z: -15.6 },
    { f: 1, x: -58, z: -15.6 },
    { f: 1, x: -38, z: 15.6 },
    { f: 2, x: -115, z: -15.6 },
    { f: 2, x: -38, z: 15.6 }
  ];
  for (const wp of wifiPlacements) {
    const fy = FLOORS[wp.f].y;
    const ceilY = floorCeilY(wp.f);
    const y = fy + 4.42;
    const sign = new THREE.Mesh(
      wifiPillGeo,
      [maroonTrimMat, maroonTrimMat, maroonTrimMat, maroonTrimMat, wifiMat, wifiMat]
    );
    sign.position.set(wp.x, y, wp.z);
    sign.rotation.y = Math.PI / 2;
    group.add(sign);
    addTwinRods(wp.x, y + 0.23, ceilY, wp.z, 0.38, Math.PI / 2, chromeMat);
  }

  // Malaysian Green Illuminated "KELUAR →" Emergency Exit Signs above facility portals & corridors
  const keluarRightMat = makeSignFaceMat(createKeluarExitTexture('right'), 0.52);
  const keluarLeftMat = makeSignFaceMat(createKeluarExitTexture('left'), 0.52);

  for (const fac of MALL_FACILITIES) {
    if (fac.floor > 5) continue;
    const fy = FLOORS[fac.floor].y;
    const ceilY = floorCeilY(fac.floor);
    const y = fy + 4.58;
    let kx = fac.x;
    let kz = fac.z;
    let rotY = 0;
    if (fac.side === 'S') {
      kz -= 1.65;
      rotY = Math.PI;
    } else if (fac.side === 'N') {
      kz += 1.65;
      rotY = 0;
    } else if (fac.side === 'W') {
      kx += 1.65;
      rotY = Math.PI / 2;
    } else if (fac.side === 'E') {
      kx -= 1.65;
      rotY = -Math.PI / 2;
    }
    if (fac.floor === 1 && kx > 70 && kx < 105 && Math.abs(kz) > 11.5) continue; // Keep GF LUXE G hanging signs clear of KELUAR!
    if (kx < -173 && kz > 10) continue; // 1UE lift lobby mounts flush KELUAR on lift header
    const km = fac.side === 'W' || fac.side === 'N' ? keluarRightMat : keluarLeftMat;
    const box = new THREE.Mesh(
      keluarGeo,
      [greenTrimMat, greenTrimMat, greenTrimMat, greenTrimMat, km, km]
    );
    box.position.set(kx, y, kz);
    box.rotation.y = rotY;
    group.add(box);
    addTwinRods(kx, y + 0.17, ceilY, kz, 0.32, rotY, chromeMat);
  }

  // (Section 3 per-store blade signs & lot plaques removed: core storefronts own tenant blades cleanly,
  //  preventing double blade signs in 1F-03 and eliminating ~300+ redundant canvas textures!)

  // ==========================================================================
  // 4. AUTHENTIC 2025 COLUMN WRAPS (ONESHOP, ONE CARD, DECATHLON, TANYU, HLA, SAMSUNG)
  //    Highstreet wraps raised to y=1.65..4.60 so fluted dusty-rose lower bases stay visible!
  // ==========================================================================
  const colWrapDefs = [
    // 1UE / Old Wing transition columns shifted cleanly West to x = -133.4, z = ±10.6 (Contract #5 — clear of S620B Babyshop & S621A Monsoon-ID!)
    ...[1, 2, 3].map((f) => ({ x: -133.4, z: -10.6, f, r: 0.468, h: 2.85, yOff: 2.65, variant: 'oneshop-polka' })),
    ...[1, 2, 3].map((f) => ({ x: -133.4, z: 10.6, f, r: 0.468, h: 2.85, yOff: 2.65, variant: 'onecard-diamond' })),

    // Highstreet void rim columns (raised upper-shaft wraps exposing fluted dusty-rose base bands!)
    { x: 70.2, z: -6.8, f: 2, r: 0.54, h: 2.95, yOff: 3.12, variant: 'decathlon' },
    { x: 85.0, z: 6.8, f: 2, r: 0.54, h: 2.95, yOff: 3.12, variant: 'hla' },
    { x: 99.8, z: -6.8, f: 2, r: 0.54, h: 2.95, yOff: 3.12, variant: 'oneshop-polka' },
    { x: 70.2, z: 6.8, f: 0, r: 0.54, h: 2.95, yOff: 3.12, variant: 'samsung-s25' },
    { x: 85.0, z: -6.8, f: 3, r: 0.54, h: 2.95, yOff: 3.12, variant: 'onecard-diamond' }
  ];

  // 1F Oval South-East LED column upper-2/3 Tanyu wrap (r=0.72 cleanly clears vertical LED ribs!)
  const tanyuAngle = (7.5 / 10) * Math.PI * 2;
  colWrapDefs.push({
    x: 138 + Math.cos(tanyuAngle) * 20.4,
    z: Math.sin(tanyuAngle) * 13.7,
    f: 2,
    r: 0.72,
    h: 2.35,
    yOff: 3.45,
    variant: 'tanyu'
  });

  const wrapMatCache = new Map();
  for (const cw of colWrapDefs) {
    let mat = wrapMatCache.get(cw.variant);
    if (!mat) {
      const wrapTex = createColumnWrapTexture(cw.variant);
      if (wrapTex) {
        wrapTex.anisotropy = 8;
        wrapTex.userData = { ...(wrapTex.userData || {}), isSignage: true };
      }
      mat = new THREE.MeshStandardMaterial({
        map: wrapTex,
        roughness: 0.34,
        metalness: 0.08
      });
      wrapMatCache.set(cw.variant, mat);
    }
    const sleeve = new THREE.Mesh(
      new THREE.CylinderGeometry(cw.r, cw.r, cw.h, 20, 1, true),
      mat
    );
    const cy = FLOORS[cw.f].y + cw.yOff;
    sleeve.position.set(cw.x, cy, cw.z);
    // Anodized metallic top & bottom vinyl-wrap collar trim rings
    const trimGeo = new THREE.CylinderGeometry(cw.r + 0.008, cw.r + 0.008, 0.042, 16, 1, true);
    const topRing = new THREE.Mesh(trimGeo, darkMetalMat);
    topRing.position.set(cw.x, cy + cw.h * 0.5 - 0.02, cw.z);
    const botRing = new THREE.Mesh(trimGeo, darkMetalMat);
    botRing.position.set(cw.x, cy - cw.h * 0.5 + 0.02, cw.z);
    group.add(sleeve, topRing, botRing);
  }

  // ==========================================================================
  // 5. PHOTO-MATCHED VERTICAL HANGING ATRIUM BANNERS
  // ==========================================================================
  const fidelityBanners = [
    // Old Wing Centre Court banner (purged duplicate 3rd Treetop Adventure banner at (-88, 21.8, -9.8) per #579/#580 —
    // pov-17-hero.js owns the single centered photographic Treetop Adventure banner!)
    { x: -88, y: 21.8, z: 9.8, ceilY: 30.0, w: 1.95, h: 6.2, variant: 'secret-garden' },
    // Highstreet void west pair (shifted from x=85 -> x=68.5 cleanly out of POV-29 Starship Galactica sightline!)
    { x: 68.5, y: 21.0, z: -5.6, ceilY: 29.35, w: 1.7, h: 6.2, variant: 'windlab-1ue' },
    { x: 68.5, y: 21.0, z: 5.6, ceilY: 29.35, w: 1.7, h: 6.2, variant: 'treetop-adventure' },
    // GF Rainforest Treetop Adventure weekday pricing banners (seg-06 01:28:03)
    { x: 26, y: 9.25, z: -13.6, ceilY: 11.38, w: 1.25, h: 2.5, variant: 'treetop-pricing' },
    { x: 48, y: 9.25, z: -13.6, ceilY: 11.38, w: 1.25, h: 2.5, variant: 'treetop-pricing' }
  ];

  for (const bn of fidelityBanners) {
    const tex = createAtriumBannerFidelityTexture(bn.variant);
    if (tex) {
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      tex.anisotropy = 8;
      tex.userData = { ...(tex.userData || {}), isSignage: true };
    }
    const faceMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.44, metalness: 0.05 });
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(bn.w, bn.h, 0.07),
      [bronzeTrimMat, bronzeTrimMat, bronzeTrimMat, bronzeTrimMat, faceMat, faceMat]
    );
    mesh.position.set(bn.x, bn.y, bn.z);
    // Weighted brushed-bronze top & bottom banner tension dowel bars
    const dowelGeo = new THREE.CylinderGeometry(0.034, 0.034, bn.w + 0.14, 10);
    const topDowel = new THREE.Mesh(dowelGeo, bronzeTrimMat);
    topDowel.rotation.z = Math.PI / 2;
    topDowel.position.set(bn.x, bn.y + bn.h * 0.5 + 0.02, bn.z);
    const botDowel = new THREE.Mesh(dowelGeo, bronzeTrimMat);
    botDowel.rotation.z = Math.PI / 2;
    botDowel.position.set(bn.x, bn.y - bn.h * 0.5 - 0.02, bn.z);
    group.add(mesh, topDowel, botDowel);

    const topY = bn.y + bn.h * 0.5 + 0.03;
    addTwinRods(bn.x, topY, bn.ceilY, bn.z, bn.w * 0.36, 0, chromeMat);
  }

  // ==========================================================================
  // 6. PHOTO-MATCHED DIGITAL DIRECTORY TOTEMS & PROMO POSTER STANDS
  // ==========================================================================
  const oneCardScreenMat = makeSignFaceMat(createTotemScreenTexture('onecard-dir'), 0.48);
  const ovalSilverScreenMat = makeSignFaceMat(createTotemScreenTexture('oval-silver-dir'), 0.48);
  const sportsPlayMat = makeSignFaceMat(createTotemScreenTexture('sports-play-poster'), 0.25);
  const secretGardenMat = makeSignFaceMat(createTotemScreenTexture('secret-garden-trail'), 0.22);

  const goldCubeMat = makeSignFaceMat(createOneCardCubeFaceTexture('gold'), 0.45);
  const redCubeMat = makeSignFaceMat(createOneCardCubeFaceTexture('red'), 0.45);
  const topperCubeMats = [goldCubeMat, redCubeMat, darkMetalMat, darkMetalMat, redCubeMat, goldCubeMat];

  const totemBodyGeo = new THREE.BoxGeometry(0.92, 2.16, 0.22);
  const totemBezelGeo = new THREE.BoxGeometry(0.80, 1.46, 0.226);
  const totemLedGeo = new THREE.BoxGeometry(0.024, 1.92, 0.032);
  const totemBaseGeo = new THREE.BoxGeometry(1.08, 0.08, 0.54);
  const totemScreenGeo = new THREE.PlaneGeometry(0.76, 1.42);
  const totemNeckFlangeGeo = new THREE.CylinderGeometry(0.082, 0.092, 0.04, 10);
  const topperCubeGeo = new THREE.BoxGeometry(0.46, 0.46, 0.46);
  const posterBodyGeo = new THREE.BoxGeometry(0.84, 1.80, 0.12);
  const posterRailGeo = new THREE.BoxGeometry(0.78, 0.032, 0.132);
  const posterFaceGeo = new THREE.PlaneGeometry(0.74, 1.38);

  // 6A. ONECARD Matte-Black Interactive Totems with 2-Sided Gold/Crimson Illuminated Topper Cube
  const oneCardTotems = [
    // Relocated east of x=-166 (clear of FlowRider POV-06, POV-03/04/05, relocated GF concierge (-163.5,-14.5) & k-photoism!)
    { x: -160.2, f: 1, z: -13.8, rotY: 0.4, label: '1 Utama E GF MRT ONECARD Directory' },
    // Relocated clear of S101B LEGO storefront (Locked Contract #696!)
    { x: -120.5, f: 3, z: 11.8, rotY: -0.35, label: '2F Old Wing West ONECARD Directory' },
    // Relocated clear of F220A ECESIS doorway, POV-21 sightline & 1F Promenade void (Locked Contract #696!)
    { x: 6.8, f: 2, z: -6.2, rotY: 0, label: '1F Promenade ONECARD Directory' },
    { x: -46.5, f: 2, z: 14.8, rotY: Math.PI, label: '1F Old Wing Centre Court ONECARD Directory' },
    { x: 125.0, f: 3, z: -16.8, rotY: 0, label: '2F Oval North ONECARD Directory' }
  ];

  for (const t of oneCardTotems) {
    const fy = FLOORS[t.f].y;
    const tg = new THREE.Group();
    tg.position.set(t.x, fy, t.z);
    tg.rotation.y = t.rotY;

    const base = new THREE.Mesh(totemBaseGeo, darkMetalMat);
    base.position.y = 0.04;
    const body = new THREE.Mesh(totemBodyGeo, darkMetalMat);
    body.position.y = 1.08;
    const bezel = new THREE.Mesh(totemBezelGeo, chromeMat);
    bezel.position.y = 1.22;
    const ledL = new THREE.Mesh(totemLedGeo, totemLedMat);
    ledL.position.set(-0.464, 1.12, 0);
    const ledR = new THREE.Mesh(totemLedGeo, totemLedMat);
    ledR.position.set(0.464, 1.12, 0);
    const scrF = new THREE.Mesh(totemScreenGeo, oneCardScreenMat);
    scrF.position.set(0, 1.22, 0.118);
    const scrB = new THREE.Mesh(totemScreenGeo, oneCardScreenMat);
    scrB.position.set(0, 1.22, -0.118);
    scrB.rotation.y = Math.PI;
    const neckFlange = new THREE.Mesh(totemNeckFlangeGeo, chromeMat);
    neckFlange.position.y = 2.18;
    const neck = new THREE.Mesh(unitRodGeo, chromeMat);
    neck.scale.set(2.2, 0.18, 2.2);
    neck.position.y = 2.24;
    const cube = new THREE.Mesh(topperCubeGeo, topperCubeMats);
    cube.position.y = 2.52;

    tg.add(base, body, bezel, ledL, ledR, scrF, scrB, neckFlange, neck, cube);
    group.add(tg);

    interactables.push({
      id: `fid-totem-${t.x}-${t.f}`,
      position: new THREE.Vector3(t.x, fy + 1.3, t.z),
      radius: 4.5,
      prompt: `[E] Open ${t.label} & Fast-Travel Map`,
      actionType: 'open-directory'
    });
  }

  // 6B. Razor-Thin (10cm) Mirrored-Chrome Ad & Directory Totems (LUXE G + Oval + Highstreet)
  const slimChromeBodyGeo = new THREE.BoxGeometry(0.85, 2.16, 0.10);
  const slimChromeBezelGeo = new THREE.BoxGeometry(0.79, 1.88, 0.106);
  const slimChromePlinthGeo = new THREE.BoxGeometry(0.89, 0.035, 0.20);
  const slimChromeBaseGeo = new THREE.BoxGeometry(0.96, 0.06, 0.40);
  const slimChromeScreenGeo = new THREE.PlaneGeometry(0.75, 1.84);
  const silverTotems = [
    // Relocated clear of G Highstreet palm bench (Locked Contract #696!)
    { x: 79.5, f: 1, z: -13.2, rotY: 0.12, label: 'LUXE G West Mirrored-Chrome Ad Totem' },
    { x: 102.5, f: 1, z: 13.2, rotY: Math.PI - 0.12, label: 'LUXE G East Mirrored-Chrome Ad Totem' },
    { x: 152.0, f: 2, z: -15.5, rotY: -0.3, label: '1F Oval East Digital Directory' },
    { x: 138.0, f: 3, z: 16.5, rotY: Math.PI, label: '2F Oval South Digital Directory' },
    { x: 85.0, f: 2, z: 12.8, rotY: Math.PI, label: '1F Highstreet Digital Directory' },
    { x: -46.0, f: 3, z: -14.8, rotY: 0, label: '2F Old Wing East Digital Directory' }
  ];

  for (const st of silverTotems) {
    const fy = FLOORS[st.f].y;
    const tg = new THREE.Group();
    tg.position.set(st.x, fy, st.z);
    tg.rotation.y = st.rotY;

    const base = new THREE.Mesh(slimChromeBaseGeo, mirrorChromeMat);
    base.position.y = 0.03;
    const plinth = new THREE.Mesh(slimChromePlinthGeo, chromeMat);
    plinth.position.y = 0.075;
    const body = new THREE.Mesh(slimChromeBodyGeo, mirrorChromeMat);
    body.position.y = 1.08;
    const bezel = new THREE.Mesh(slimChromeBezelGeo, darkMetalMat);
    bezel.position.y = 1.12;
    const scrF = new THREE.Mesh(slimChromeScreenGeo, ovalSilverScreenMat);
    scrF.position.set(0, 1.12, 0.056);
    const scrB = new THREE.Mesh(slimChromeScreenGeo, ovalSilverScreenMat);
    scrB.position.set(0, 1.12, -0.056);
    scrB.rotation.y = Math.PI;

    tg.add(base, plinth, body, bezel, scrF, scrB);
    group.add(tg);

    interactables.push({
      id: `fid-silver-${st.x}-${st.f}`,
      position: new THREE.Vector3(st.x, fy + 1.3, st.z),
      radius: 4.5,
      prompt: `[E] Open ${st.label} & Fast-Travel Map`,
      actionType: 'open-directory'
    });
  }

  // 6D. 4 Sloped Matte-Black Lectern Touchscreen Directories on 1F Highstreet (#128!)
  {
    const lecternScreenMat = makeSignFaceMat(createHighstreetLecternTexture(), 0.52);
    const lecBaseGeo = new THREE.BoxGeometry(0.68, 0.06, 0.56);
    const lecPedGeo = new THREE.BoxGeometry(0.32, 1.00, 0.24);
    const lecAccentGeo = new THREE.BoxGeometry(0.24, 0.56, 0.018);
    const lecHeadGeo = new THREE.BoxGeometry(0.74, 0.08, 0.54);
    const lecBezelGeo = new THREE.BoxGeometry(0.68, 0.014, 0.48);
    const lecFaceGeo = new THREE.PlaneGeometry(0.64, 0.44);
    const hsLecterns = [
      { x: 75.0, z: -8.6, rotY: 0, label: '1F Highstreet NW Touchscreen Lectern' },
      { x: 92.5, z: -8.6, rotY: 0, label: '1F Highstreet NE Touchscreen Lectern' },
      // (Removed SW lectern at (75.0, 8.6) that clipped bottom-right edge of POV-28!)
      { x: 92.5, z: 8.6, rotY: Math.PI, label: '1F Highstreet SE Touchscreen Lectern' }
    ];
    const f1Y = FLOORS[2].y;
    for (const lc of hsLecterns) {
      const lg = new THREE.Group();
      lg.position.set(lc.x, f1Y, lc.z);
      lg.rotation.y = lc.rotY;
      const base = new THREE.Mesh(lecBaseGeo, darkMetalMat);
      base.position.y = 0.03;
      const ped = new THREE.Mesh(lecPedGeo, darkMetalMat);
      ped.position.y = 0.50;
      const accent = new THREE.Mesh(lecAccentGeo, highstreetRoseMat);
      accent.position.set(0, 0.52, 0.125);
      const head = new THREE.Mesh(lecHeadGeo, darkMetalMat);
      head.position.set(0, 1.04, 0.04);
      head.rotation.x = 0.58; // ~33 deg ergonomic reading slope
      const bezel = new THREE.Mesh(lecBezelGeo, chromeMat);
      bezel.position.set(0, 1.078, 0.060);
      bezel.rotation.x = 0.58;
      const screen = new THREE.Mesh(lecFaceGeo, lecternScreenMat);
      screen.position.set(0, 1.088, 0.066);
      screen.rotation.x = -Math.PI / 2 + 0.58;
      lg.add(base, ped, accent, head, bezel, screen);
      group.add(lg);

      interactables.push({
        id: `fid-lectern-${lc.x}-${lc.z}`,
        position: new THREE.Vector3(lc.x, f1Y + 1.1, lc.z),
        radius: 4.0,
        prompt: `[E] Use ${lc.label}`,
        actionType: 'open-directory'
      });
    }
  }

  // 6C. Freestanding Brushed-Steel Promo Poster Stands ("SPORTS & PLAY" + "The SECRET GARDEN Trail")
  const posterStands = [
    { x: 153.6, f: 2, z: -15.0, rotY: -0.3, mat: sportsPlayMat }, // Right beside 1F Oval silver totem (Photo 6!)
    { x: -48.2, f: 2, z: 14.8, rotY: Math.PI, mat: secretGardenMat } // 1F Old Wing Centre Court (seg-04)
  ];
  for (const ps of posterStands) {
    const fy = FLOORS[ps.f].y;
    const pg = new THREE.Group();
    pg.position.set(ps.x, fy, ps.z);
    pg.rotation.y = ps.rotY;
    const base = new THREE.Mesh(totemBaseGeo, chromeMat);
    base.scale.set(0.85, 1, 0.85);
    base.position.y = 0.04;
    const body = new THREE.Mesh(posterBodyGeo, chromeMat);
    body.position.y = 0.90;
    const topRail = new THREE.Mesh(posterRailGeo, darkMetalMat);
    topRail.position.y = 1.70;
    const botRail = new THREE.Mesh(posterRailGeo, darkMetalMat);
    botRail.position.y = 0.30;
    const faceF = new THREE.Mesh(posterFaceGeo, ps.mat);
    faceF.position.set(0, 1.0, 0.064);
    const faceB = new THREE.Mesh(posterFaceGeo, ps.mat);
    faceB.position.set(0, 1.0, -0.064);
    faceB.rotation.y = Math.PI;
    pg.add(base, body, topRail, botRail, faceF, faceB);
    group.add(pg);
  }

  // ==========================================================================
  // 7. ARCHITECTURAL WALL DIRECTIONAL PLAQUES & MRT WELCOME HEADER
  // ==========================================================================
  const wallPlaques = [
    { x: 13.8, f: 2, z: -12.6, yOff: 2.35, rotY: Math.PI / 2, variant: 'rf-1f' },
    { x: -131.2, f: 2, z: 15.2, yOff: 2.35, rotY: -Math.PI / 2, variant: 'estreet-1ue' },
    { x: -29.4, f: 3, z: -15.2, yOff: 2.35, rotY: -Math.PI / 2, variant: 'first-ave' },
    { x: -131.2, f: 3, z: -14.8, yOff: 2.35, rotY: -Math.PI / 2, variant: 'pjpac-stack' },
    { x: -64.0, f: 1, z: 21.8, yOff: 2.35, rotY: Math.PI, variant: 'water-police' },
    // Relocated off GF FlowRider void (-182.2, 0) flush onto solid North GF 1UE perimeter fascia wall!
    { x: -175.0, f: 1, z: -19.85, yOff: 4.35, rotY: 0, variant: 'mrt-welcome', scaleX: 2.2, scaleY: 1.3 }
  ];

  for (const wp of wallPlaques) {
    const pMat = makeSignFaceMat(createWallPlaqueTexture(wp.variant), 0.24);
    const mesh = new THREE.Mesh(
      wallPlaqueGeo,
      [darkMetalMat, darkMetalMat, darkMetalMat, darkMetalMat, pMat, pMat]
    );
    const wy = FLOORS[wp.f].y + wp.yOff;
    mesh.position.set(wp.x, wy, wp.z);
    mesh.rotation.y = wp.rotY;
    const backFrame = new THREE.Mesh(wallPlaqueBackGeo, chromeMat);
    backFrame.position.set(wp.x - Math.sin(wp.rotY) * 0.014, wy, wp.z - Math.cos(wp.rotY) * 0.014);
    backFrame.rotation.y = wp.rotY;
    if (wp.scaleX || wp.scaleY) {
      mesh.scale.set(wp.scaleX || 1, wp.scaleY || 1, 1);
      backFrame.scale.set(wp.scaleX || 1, wp.scaleY || 1, 1);
    }
    group.add(backFrame, mesh);
  }

  // ==========================================================================
  // 8. BATCHED CORRIDOR SAFETY PROPS: FLUSH FIRE HOSE REEL CABINETS + TWIN BINS
  //    (All castShadow=false & shared geometries/materials for 1-2 draw calls!)
  // ==========================================================================
  {
    const fhrMat = new THREE.MeshStandardMaterial({
      map: createFireHoseReelTexture(),
      roughness: 0.38,
      metalness: 0.15
    });
    const fhrBoxGeo = new THREE.BoxGeometry(0.66, 1.22, 0.14);
    const fhrFaceGeo = new THREE.PlaneGeometry(0.62, 1.18);
    const bellGeo = new THREE.CylinderGeometry(0.085, 0.095, 0.055, 12);
    const indicatorGeo = new THREE.BoxGeometry(0.05, 0.05, 0.04);
    const binCylGeo = new THREE.CylinderGeometry(0.19, 0.18, 0.74, 12);
    const binBaseGeo = new THREE.CylinderGeometry(0.185, 0.195, 0.045, 12);
    const binTopGeo = new THREE.TorusGeometry(0.18, 0.022, 6, 12);

    const fhrSpots = [
      { f: 1, x: -129.6, z: -15.5, rotY: Math.PI / 2 },
      { f: 1, x: -29.8, z: 18.2, rotY: -Math.PI / 2 },
      { f: 1, x: 64.5, z: -19.2, rotY: 0 },
      { f: 1, x: 112.5, z: 19.2, rotY: Math.PI },
      { f: 2, x: -129.6, z: 15.5, rotY: Math.PI / 2 },
      { f: 2, x: -29.8, z: -18.2, rotY: -Math.PI / 2 },
      { f: 2, x: 64.5, z: 19.2, rotY: Math.PI },
      { f: 2, x: 112.5, z: -19.2, rotY: 0 },
      { f: 3, x: -129.6, z: -15.5, rotY: Math.PI / 2 },
      { f: 3, x: 112.5, z: 19.2, rotY: Math.PI }
    ];

    for (const sp of fhrSpots) {
      const fy = FLOORS[sp.f].y;
      const fg = new THREE.Group();
      fg.position.set(sp.x, fy, sp.z);
      fg.rotation.y = sp.rotY;
      const cab = new THREE.Mesh(fhrBoxGeo, matteWhiteMat);
      cab.position.set(0, 1.15, 0.07);
      const face = new THREE.Mesh(fhrFaceGeo, fhrMat);
      face.position.set(0, 1.15, 0.145);
      const bell = new THREE.Mesh(bellGeo, fireRedMat);
      bell.rotation.x = Math.PI / 2;
      bell.position.set(0, 1.98, 0.04);
      const indicator = new THREE.Mesh(indicatorGeo, totemLedMat);
      indicator.position.set(0.16, 1.98, 0.03);
      fg.add(cab, face, bell, indicator);
      group.add(fg);
    }

    const twinBinSpots = [
      { f: 1, x: -115.2, z: -13.2 },
      { f: 1, x: -33.2, z: 11.4 },
      { f: 1, x: 70.2, z: -11.4 },
      { f: 1, x: 99.8, z: 11.4 },
      // (Removed f:2 (-115.2, 13.2) isolated foreground bins in POV-15 & f:2 (70.2, 11.4) mid-floor bin in POV-28!)
      { f: 2, x: 99.8, z: -11.4 },
      { f: 3, x: 70.2, z: -11.4 }
    ];

    for (const bs of twinBinSpots) {
      const fy = FLOORS[bs.f].y;
      for (const ox of [-0.24, 0.24]) {
        const cyl = new THREE.Mesh(binCylGeo, chromeMat);
        cyl.position.set(bs.x + ox, fy + 0.37, bs.z);
        const kick = new THREE.Mesh(binBaseGeo, darkMetalMat);
        kick.position.set(bs.x + ox, fy + 0.022, bs.z);
        const rim = new THREE.Mesh(binTopGeo, darkMetalMat);
        rim.rotation.x = Math.PI / 2;
        rim.position.set(bs.x + ox, fy + 0.74, bs.z);
        group.add(cyl, kick, rim);
      }
    }
  }

  // Ensure zero shadow-casting overhead on decorative signage meshes (locked 60 FPS)
  group.traverse((obj) => {
    if (obj.isMesh) {
      obj.castShadow = false;
      obj.receiveShadow = false;
    }
  });

  return { group };
}
