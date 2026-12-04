// Round-30 Phase 2 360°-Cohesive Open Walk-Through Architectural Gallery:
// POV-10 / 3F 1UE PJPAC Neon-Purple Arched Gallery Promenade (floor 4, y = 24.0)
// ZERO freestanding corridor-blocking walls, ZERO diagonal stage wedges, ZERO fake
// backdrop slabs, ZERO dead-end traps, ZERO FrontSide-only exposed backfaces!
// Strictly disjoint file ownership: src/world/fidelity/pov-10-hero.js

export function build(ctx) {
  const { THREE, group, FLOORS } = ctx;
  const y3F = FLOORS && FLOORS[4] ? FLOORS[4].y : 24.0;

  // =========================================================================
  // 1. CANVAS TEXTURE FACTORY (strictly { willReadFrequently: true }, SSR-safe)
  // =========================================================================
  function makeTex(w, h, drawFn, { repeatX = 1, repeatY = 1, srgb = true, alpha = false } = {}) {
    if (typeof document === 'undefined') {
      const data = new Uint8Array([180, 180, 190, 255]);
      const dt = new THREE.DataTexture(data, 1, 1);
      dt.needsUpdate = true;
      return dt;
    }
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const g = c.getContext('2d', { willReadFrequently: true });
    if (alpha) g.clearRect(0, 0, w, h);
    drawFn(g, w, h);
    const tex = new THREE.CanvasTexture(c);
    if (srgb && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 2;
    if (repeatX !== 1 || repeatY !== 1) {
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(repeatX, repeatY);
    }
    tex.needsUpdate = true;
    return tex;
  }

  function seededRand(seed) {
    let s = seed | 0;
    return () => {
      s = (s * 1664525 + 1013904223) | 0;
      return ((s >>> 0) % 100000) / 100000;
    };
  }

  function placeMesh(parent, geo, mat, x, y, z, rx = 0, ry = 0, rz = 0) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (rx || ry || rz) m.rotation.set(rx, ry, rz);
    m.castShadow = false;
    m.receiveShadow = false;
    parent.add(m);
    return m;
  }

  // World-axial 3F 1UE Open Walk-Through Architectural Gallery Group (y = y3F = 24.0)
  // Aligned 1:1 with real 3F 1UE architecture:
  //   - West perimeter wall:  x = -182.45 (strictly outside walkXMin = -182.2)
  //   - North perimeter wall: z = -19.50  (strictly outside walkZ = 19.4; OPEN across SKYWALKER x=-171.2..-163.8 & -146.5..-135.0!)
  //   - South perimeter wall: z = +19.50  (strictly outside walkZ = 19.4)
  //   - East gallery opening: x = -149.2  (100% OPEN East <-> West to 1UE escalators, Chess void, Hologate VR & Old Wing!)
  const galleryG = new THREE.Group();
  galleryG.name = 'POV10_3F_1UE_OpenPurpleGallery';
  galleryG.position.set(0, y3F, 0);
  group.add(galleryG);

  const X_WEST = -182.25;
  const X_EAST = -149.20;
  const GAL_LEN = X_EAST - X_WEST; // 33.05m open East-West promenade
  const GAL_MID_X = (X_WEST + X_EAST) * 0.5; // -165.725

  const Z_NORTH = -19.45;
  const Z_SOUTH = 19.45;
  const Z_SPINE = -1.20; // Overhead longitudinal spine dividing North purple ceiling & South vaulted arch canopy!

  const Y_FLOOR = 0.028;       // Strictly above y + 0.022 planar Reflector -> zero Z-fighting!
  const Y_PURPLE_CEIL = 4.08;  // Well above 3.2m corridor headroom!
  const Y_SOFFIT_BOT = 3.66;   // Crisp dropped foreground-East white soffit (clear above 3.2m headroom!)
  const Y_VAULT_EAVE = 3.56;   // Overhead vaulted canopy eave height at South cornice (100% open below!)
  const Y_VAULT_CREST = 4.92;  // Overhead vaulted canopy apex at central spine!

  // =========================================================================
  // 2. SHARED PROCEDURAL PBR TEXTURES & MATERIALS (ALL DOUBLE-SIDED / SOLID!)
  // =========================================================================
  const matteBlackMat = new THREE.MeshStandardMaterial({
    color: '#191b20',
    roughness: 0.34,
    metalness: 0.54
  });
  const deepBlackMat = new THREE.MeshStandardMaterial({
    color: '#121318',
    roughness: 0.42,
    metalness: 0.45
  });
  const brushedSilverMat = new THREE.MeshStandardMaterial({
    color: '#d4dae2',
    roughness: 0.22,
    metalness: 0.86
  });
  const lightGreyMullionMat = new THREE.MeshStandardMaterial({
    color: '#dcdbe3',
    roughness: 0.36,
    metalness: 0.34
  });
  const redSprinklerMat = new THREE.MeshStandardMaterial({
    color: '#dc2626',
    roughness: 0.30,
    metalness: 0.48
  });

  // Smooth matte warm-light-grey plaster texture (ZERO stripes, tactile micro-grain!)
  const smoothPlasterTex = makeTex(512, 512, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0.00, '#c8c5c0');
    gr.addColorStop(0.55, '#c0bdb8');
    gr.addColorStop(0.90, '#b5b1ac');
    gr.addColorStop(1.00, '#9e9a96');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
    const rand = seededRand(10101);
    for (let i = 0; i < 2400; i++) {
      const s = 1 + rand() * 3.2;
      g.fillStyle = rand() > 0.5 ? 'rgba(255,252,248,0.036)' : 'rgba(55,52,48,0.036)';
      g.fillRect(rand() * w, rand() * h, s, s);
    }
  });
  const plasterMat = new THREE.MeshStandardMaterial({
    map: smoothPlasterTex,
    roughness: 0.70,
    metalness: 0.03
  });

  // Tactile Architectural Matte White Gypsum Plaster Soffit Texture
  const whiteSoffitTex = makeTex(512, 512, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0.00, '#eae8e3');
    gr.addColorStop(0.68, '#e1dfda');
    gr.addColorStop(0.92, '#d8d4de');
    gr.addColorStop(1.00, '#cfc9d8');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
    const rand = seededRand(31415);
    for (let i = 0; i < 3000; i++) {
      const s = 1 + rand() * 3.6;
      g.fillStyle = rand() > 0.5 ? 'rgba(255,255,252,0.045)' : 'rgba(90,86,82,0.032)';
      g.fillRect(rand() * w, rand() * h, s, s);
    }
    g.strokeStyle = 'rgba(70, 66, 74, 0.14)';
    g.lineWidth = 3;
    g.strokeRect(14, 14, w - 28, h - 28);
  });
  const whiteSoffitMat = new THREE.MeshStandardMaterial({
    map: whiteSoffitTex,
    roughness: 0.64,
    metalness: 0.03
  });
  const whiteTrimMat = new THREE.MeshStandardMaterial({
    color: '#e4e2dd',
    roughness: 0.56,
    metalness: 0.05
  });

  // Shaded Royal-Purple Architectural Column Pier Texture
  const purplePierTex = makeTex(256, 512, (g, w, h) => {
    const hg = g.createLinearGradient(0, 0, w, 0);
    hg.addColorStop(0.00, '#4f2a82');
    hg.addColorStop(0.14, '#673ca3');
    hg.addColorStop(0.86, '#6b40a8');
    hg.addColorStop(1.00, '#4a267a');
    g.fillStyle = hg;
    g.fillRect(0, 0, w, h);
    const vg = g.createLinearGradient(0, 0, 0, h);
    vg.addColorStop(0.00, 'rgba(20, 8, 42, 0.36)');
    vg.addColorStop(0.08, 'rgba(20, 8, 42, 0.0)');
    vg.addColorStop(0.90, 'rgba(20, 8, 42, 0.0)');
    vg.addColorStop(1.00, 'rgba(18, 8, 36, 0.42)');
    g.fillStyle = vg;
    g.fillRect(0, 0, w, h);
  });
  const purplePierMat = new THREE.MeshStandardMaterial({
    map: purplePierTex,
    roughness: 0.46,
    metalness: 0.08
  });
  const purpleCurbMat = new THREE.MeshStandardMaterial({
    color: '#4a2a78',
    roughness: 0.42,
    metalness: 0.12
  });

  // Soft radial AO contact-shadow texture (y = Y_FLOOR + 0.004, renderOrder = 4)
  const contactShadowTex = makeTex(128, 128, (g, w, h) => {
    const rad = g.createRadialGradient(w * 0.5, h * 0.5, 4, w * 0.5, h * 0.5, w * 0.48);
    rad.addColorStop(0.00, 'rgba(10, 4, 24, 0.58)');
    rad.addColorStop(0.45, 'rgba(12, 5, 28, 0.32)');
    rad.addColorStop(0.80, 'rgba(12, 5, 28, 0.09)');
    rad.addColorStop(1.00, 'rgba(12, 5, 28, 0.0)');
    g.fillStyle = rad;
    g.fillRect(0, 0, w, h);
  }, { alpha: true });
  const contactShadowMat = new THREE.MeshBasicMaterial({
    map: contactShadowTex,
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2
  });

  function addContactAO(x, z, sx, sz) {
    const m = placeMesh(galleryG, new THREE.PlaneGeometry(sx, sz), contactShadowMat, x, Y_FLOOR + 0.004, z, -Math.PI * 0.5);
    m.renderOrder = 4;
    return m;
  }

  // =========================================================================
  // 3. SEAMLESS SATIN-GLOSS DEEP VIOLET-INDIGO TERRAZZO GALLERY FLOOR
  //    Cleanly notched around 3F Olive Lift shaft (x=-179.9..-176.9, z=13..16)
  //    & strictly clear of Giant Chess void, Escalators & Hologate VR!
  // =========================================================================
  const floorTex = makeTex(1024, 512, (g, w, h) => {
    // Smooth cross-gallery lighting response:
    // North edge (v=0): bright daylight & purple ceiling sheen -> center: rich deep violet-indigo terrazzo
    // South edge (v=1): warm golden cove bounce from South gallery wall!
    const bg = g.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.00, '#8878be'); // sunlit North perimeter daylight reflection
    bg.addColorStop(0.14, '#7254b2'); // glowing lavender ceiling reflection band
    bg.addColorStop(0.46, '#5c4490'); // deep satin royal violet-indigo concourse
    bg.addColorStop(0.76, '#563e88');
    bg.addColorStop(0.92, '#7d6896');
    bg.addColorStop(1.00, '#c6b6a2'); // warm cove floor bounce hugging South perimeter
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    // Subtle luminous overhead lavender-purple ceiling reflection sheen
    const ceilRefl = g.createLinearGradient(0, h * 0.06, 0, h * 0.48);
    ceilRefl.addColorStop(0.0, 'rgba(218, 178, 255, 0.0)');
    ceilRefl.addColorStop(0.45, 'rgba(218, 178, 255, 0.14)');
    ceilRefl.addColorStop(1.0, 'rgba(218, 178, 255, 0.0)');
    g.fillStyle = ceilRefl;
    g.fillRect(0, h * 0.06, w, h * 0.42);

    // Ultra-fine subtle seamless terrazzo stone micro-aggregate (ZERO loud polka dots!)
    const rand = seededRand(424242);
    for (let i = 0; i < 8500; i++) {
      const x = rand() * w;
      const y = rand() * h;
      const sz = 1 + rand() * 1.6;
      const pick = rand();
      if (pick < 0.35) g.fillStyle = 'rgba(218, 204, 245, 0.055)';
      else if (pick < 0.72) g.fillStyle = 'rgba(30, 16, 62, 0.065)';
      else g.fillStyle = 'rgba(150, 126, 202, 0.055)';
      g.fillRect(x, y, sz, sz);
    }

    // Subtle hairline architectural control joints
    g.strokeStyle = 'rgba(28, 16, 54, 0.07)';
    g.lineWidth = 1;
    for (let x = 128; x < w; x += 128) {
      g.beginPath();
      g.moveTo(x, 0);
      g.lineTo(x, h);
      g.stroke();
    }
  }, { repeatX: 3, repeatY: 1 });

  const floorMat = new THREE.MeshStandardMaterial({
    map: floorTex,
    roughness: 0.17,
    metalness: 0.16,
    envMapIntensity: 1.22
  });
  const floorPatchMat = new THREE.MeshStandardMaterial({
    color: '#5c448e',
    roughness: 0.18,
    metalness: 0.15,
    envMapIntensity: 1.15
  });

  // Rect 1: Wide main gallery floor North & Center (x = -182.2..-149.2, z = -19.3..+12.7) -> 100% clear of Olive Lift!
  placeMesh(galleryG, new THREE.PlaneGeometry(33.0, 32.0), floorMat, -165.7, Y_FLOOR, -3.3, -Math.PI * 0.5);
  // Rect 2: South gallery strip East of Olive Lift (x = -176.6..-149.2, z = +12.7..+19.3)
  placeMesh(galleryG, new THREE.PlaneGeometry(27.4, 6.6), floorPatchMat, -162.9, Y_FLOOR, 16.0, -Math.PI * 0.5);
  // Rect 3: SW corner West of Olive Lift (x = -182.2..-180.2, z = +12.7..+19.3)
  placeMesh(galleryG, new THREE.PlaneGeometry(2.0, 6.6), floorPatchMat, -181.2, Y_FLOOR, 16.0, -Math.PI * 0.5);
  // Rect 4: South walkway margin behind Olive Lift (x = -180.2..-176.6, z = +16.3..+19.3)
  placeMesh(galleryG, new THREE.PlaneGeometry(3.6, 3.0), floorPatchMat, -178.4, Y_FLOOR, 17.8, -Math.PI * 0.5);

  // =========================================================================
  // 4. OVERHEAD GLOWING TRANSLUCENT LAVENDER-PURPLE GRIDDED LED CEILING LIGHTBOX
  //    + DROPPED TEXTURED WHITE SOFFIT BULKHEAD + DOUBLE-SIDED '← KELUAR'
  //    (ALL STRICTLY ABOVE y = 3.35m HEADROOM -> 0 CORRIDOR-BLOCKING WALLS!)
  // =========================================================================
  const purpleDiffuserTex = makeTex(512, 512, (g, w, h) => {
    const base = g.createLinearGradient(0, 0, w, 0);
    base.addColorStop(0.0, '#be87ff');
    base.addColorStop(0.5, '#ad68ff');
    base.addColorStop(1.0, '#9e56fa');
    g.fillStyle = base;
    g.fillRect(0, 0, w, h);
    const cols = 4;
    const rows = 4;
    const cw = w / cols;
    const rh = h / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = (c + 0.5) * cw;
        const cy = (r + 0.5) * rh;
        const glow = g.createRadialGradient(cx, cy, 8, cx, cy, cw * 0.65);
        glow.addColorStop(0.0, 'rgba(248, 234, 255, 0.56)');
        glow.addColorStop(0.60, 'rgba(206, 160, 255, 0.20)');
        glow.addColorStop(1.0, 'rgba(130, 62, 224, 0.14)');
        g.fillStyle = glow;
        g.fillRect(c * cw, r * rh, cw, rh);
      }
    }
  }, { repeatX: 4.5, repeatY: 2.5 });

  const purpleLightboxMat = new THREE.MeshStandardMaterial({
    map: purpleDiffuserTex,
    emissive: '#bf82ff',
    emissiveMap: purpleDiffuserTex,
    emissiveIntensity: 1.42,
    roughness: 0.20,
    side: THREE.DoubleSide
  });

  // Glowing translucent lavender-purple gridded ceiling spanning North half (x = -182.2..-153.2, z = -19.2..-1.2)
  const pCeilX0 = X_WEST;
  const pCeilX1 = -153.20;
  const pCeilLen = pCeilX1 - pCeilX0; // 29.05m
  const pCeilMidX = (pCeilX0 + pCeilX1) * 0.5;
  const pCeilZ0 = -19.20;
  const pCeilZ1 = Z_SPINE; // -1.20
  const pCeilW = pCeilZ1 - pCeilZ0; // 18.0m
  const pCeilMidZ = (pCeilZ0 + pCeilZ1) * 0.5; // -10.20

  placeMesh(galleryG, new THREE.PlaneGeometry(pCeilLen, pCeilW), purpleLightboxMat, pCeilMidX, Y_PURPLE_CEIL, pCeilMidZ, Math.PI * 0.5);
  // Solid double-sided architectural plenum backing capping top of purple ceiling cleanly
  placeMesh(galleryG, new THREE.BoxGeometry(pCeilLen + 0.12, 0.12, pCeilW + 0.12), whiteTrimMat, pCeilMidX, Y_PURPLE_CEIL + 0.10, pCeilMidZ);

  // True 3D Light-Grey Aluminum Grid Mullions proud 2.5cm below the glowing purple ceiling!
  const longRailGeo = new THREE.BoxGeometry(pCeilLen, 0.044, 0.085);
  for (let i = 0; i <= 6; i++) {
    const mz = pCeilZ0 + (pCeilW * i) / 6;
    placeMesh(galleryG, longRailGeo, lightGreyMullionMat, pCeilMidX, Y_PURPLE_CEIL - 0.022, mz);
  }
  const crossRailGeo = new THREE.BoxGeometry(0.085, 0.042, pCeilW);
  for (let mx = pCeilX0; mx <= pCeilX1 + 0.05; mx += 2.24) {
    placeMesh(galleryG, crossRailGeo, lightGreyMullionMat, mx, Y_PURPLE_CEIL - 0.020, pCeilMidZ);
  }

  // Dropped Smooth Warm-White Architectural Plaster Soffit Bulkhead at East Gallery Entry
  // (x = -153.20..-149.20, z = -19.20..-1.20, y = 3.66..5.40m -> 100% solid 360° finished, ZERO walkway obstruction!)
  const soffitW = 4.00;
  const soffitMidX = -151.20;
  const soffitH = 1.74;
  placeMesh(galleryG, new THREE.BoxGeometry(soffitW, soffitH, pCeilW), whiteSoffitMat, soffitMidX, Y_SOFFIT_BOT + soffitH * 0.5, pCeilMidZ);
  placeMesh(galleryG, new THREE.BoxGeometry(0.032, 0.032, pCeilW), lightGreyMullionMat, -153.20, Y_SOFFIT_BOT + 0.016, pCeilMidZ);

  // Subtle recessed architectural pin-downlights & 3D chrome/red fire sprinkler stubs on white soffit underside
  const spotLensMat = new THREE.MeshStandardMaterial({
    color: '#fffbeb',
    emissive: '#ffefc2',
    emissiveIntensity: 1.60,
    roughness: 0.15
  });
  const downlightBezelGeo = new THREE.CylinderGeometry(0.09, 0.09, 0.016, 10);
  const downlightLensGeo = new THREE.CircleGeometry(0.066, 10);
  for (const dz of [-15.5, -10.2, -4.8]) {
    placeMesh(galleryG, downlightBezelGeo, lightGreyMullionMat, soffitMidX, Y_SOFFIT_BOT - 0.006, dz);
    placeMesh(galleryG, downlightLensGeo, spotLensMat, soffitMidX, Y_SOFFIT_BOT - 0.016, dz, Math.PI * 0.5);
  }
  // 3D brushed-chrome escutcheon + fire sprinkler deflector stub on white soffit edge
  placeMesh(galleryG, new THREE.CylinderGeometry(0.044, 0.048, 0.014, 10), brushedSilverMat, -153.02, Y_SOFFIT_BOT - 0.007, -3.40);
  placeMesh(galleryG, new THREE.CylinderGeometry(0.012, 0.012, 0.055, 6, 1, true), brushedSilverMat, -153.02, Y_SOFFIT_BOT - 0.036, -3.40);
  placeMesh(galleryG, new THREE.CylinderGeometry(0.024, 0.016, 0.022, 8), redSprinklerMat, -153.02, Y_SOFFIT_BOT - 0.068, -3.40);

  // Double-sided Flush Glowing Cyan-Green '← KELUAR' Exit Sign mounted cleanly under White Soffit (y = 3.36..3.64m!)
  const keluarTex = makeTex(512, 192, (g, w, h) => {
    const kg = g.createLinearGradient(0, 0, 0, h);
    kg.addColorStop(0.0, '#14bfb7');
    kg.addColorStop(0.5, '#0ca8a1');
    kg.addColorStop(1.0, '#09928c');
    g.fillStyle = kg;
    g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(204, 251, 241, 0.90)';
    g.lineWidth = 6;
    g.strokeRect(4, 4, w - 8, h - 8);
    g.fillStyle = '#ffffff';
    g.strokeStyle = '#ffffff';
    g.lineWidth = 13;
    g.lineCap = 'round';
    g.lineJoin = 'round';
    g.beginPath();
    g.moveTo(92, h * 0.50);
    g.lineTo(36, h * 0.50);
    g.stroke();
    g.beginPath();
    g.moveTo(62, h * 0.29);
    g.lineTo(34, h * 0.50);
    g.lineTo(62, h * 0.71);
    g.stroke();
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.font = '900 78px Arial, sans-serif';
    g.fillText('KELUAR', 114, h * 0.52);
  });
  const keluarFaceMat = new THREE.MeshStandardMaterial({
    map: keluarTex,
    emissive: '#34e0cc',
    emissiveMap: keluarTex,
    emissiveIntensity: 1.52,
    roughness: 0.16
  });
  // Flush white-aluminum top housing seated directly against white soffit underside (ZERO hanging rods!)
  const keluarX = -153.02;
  const keluarZ = -4.20;
  placeMesh(galleryG, new THREE.BoxGeometry(0.11, 0.036, 0.96), whiteTrimMat, keluarX, Y_SOFFIT_BOT - 0.018, keluarZ);
  placeMesh(
    galleryG,
    new THREE.BoxGeometry(0.088, 0.27, 0.94),
    [keluarFaceMat, keluarFaceMat, whiteTrimMat, whiteTrimMat, whiteTrimMat, whiteTrimMat],
    keluarX,
    Y_SOFFIT_BOT - 0.171,
    keluarZ
  );

  // =========================================================================
  // 5. OVERHEAD 36-SEGMENT SMOOTH CURVED MATTE-GREY VAULTED CEILING CANOPY +
  //    THIN MATTE-BLACK STRUCTURAL ARCH RIBS + TRACK SPOTLIGHTS
  //    (Sweeps overhead y = 3.56m..4.92m -> 100% OPEN UNDERNEATH FOR 360° ROAM!)
  // =========================================================================
  function buildOverheadVaultProfile(arcSegs = 32) {
    const pts = [];
    // Sweeps smoothly from South perimeter cornice (z = +19.35, y = Y_VAULT_EAVE = 3.56)
    // up in a graceful architectural barrel curve to central spine (z = Z_SPINE = -1.20, y = Y_VAULT_CREST = 4.92)!
    const spanZ = 19.35 - Z_SPINE; // 20.55m
    const riseY = Y_VAULT_CREST - Y_VAULT_EAVE; // 1.36m
    for (let i = 0; i <= arcSegs; i++) {
      const t = i / arcSegs;
      const th = t * Math.PI * 0.5; // 0 at South cornice -> PI/2 at North spine crest
      const z = Z_SPINE + spanZ * Math.cos(th);
      const y = Y_VAULT_EAVE + riseY * Math.sin(th);
      // Downward-facing inward unit normal (0, -cos(alpha), -sin(alpha))
      const dz = -spanZ * Math.sin(th);
      const dy = riseY * Math.cos(th);
      let ny = -Math.abs(dz);
      let nz = -dy;
      const nl = Math.hypot(ny, nz) || 1;
      pts.push({ z, y, ny: ny / nl, nz: nz / nl, v: t });
    }
    return pts;
  }

  function createOverheadCanopyGeometry(profile, x0, x1, xSegs = 10) {
    const nP = profile.length;
    const cols = xSegs + 1;
    const positions = new Float32Array(nP * cols * 3);
    const normals = new Float32Array(nP * cols * 3);
    const uvs = new Float32Array(nP * cols * 2);
    const indices = [];

    let vi = 0;
    for (let ix = 0; ix <= xSegs; ix++) {
      const tx = ix / xSegs;
      const x = x0 + (x1 - x0) * tx;
      for (let ip = 0; ip < nP; ip++) {
        const p = profile[ip];
        positions[vi * 3] = x;
        positions[vi * 3 + 1] = p.y;
        positions[vi * 3 + 2] = p.z;
        normals[vi * 3] = 0;
        normals[vi * 3 + 1] = p.ny;
        normals[vi * 3 + 2] = p.nz;
        uvs[vi * 2] = tx;
        uvs[vi * 2 + 1] = p.v;
        vi++;
      }
    }
    for (let ix = 0; ix < xSegs; ix++) {
      for (let ip = 0; ip < nP - 1; ip++) {
        const a = ix * nP + ip;
        const b = (ix + 1) * nP + ip;
        const c = ix * nP + (ip + 1);
        const d = (ix + 1) * nP + (ip + 1);
        indices.push(a, c, b, b, c, d);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    return geo;
  }

  function createOverheadRibGeometry(profile, halfX = 0.045, depthN = 0.065) {
    const nP = profile.length;
    const positions = [];
    const normals = [];
    const uvs = [];
    const indices = [];
    function pushQuad(ax, ay, az, bx, by, bz, cx, cy, cz, dx, dy, dz, nx, ny, nz) {
      const base = positions.length / 3;
      positions.push(ax, ay, az, bx, by, bz, cx, cy, cz, dx, dy, dz);
      for (let k = 0; k < 4; k++) normals.push(nx, ny, nz);
      uvs.push(0, 0, 1, 0, 1, 1, 0, 1);
      indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
    }
    for (let i = 0; i < nP - 1; i++) {
      const p0 = profile[i];
      const p1 = profile[i + 1];
      const i0y = p0.y + p0.ny * depthN;
      const i0z = p0.z + p0.nz * depthN;
      const i1y = p1.y + p1.ny * depthN;
      const i1z = p1.z + p1.nz * depthN;
      // Underside rib face
      pushQuad(
        -halfX, i0y, i0z,
        +halfX, i0y, i0z,
        +halfX, i1y, i1z,
        -halfX, i1y, i1z,
        0, p0.ny, p0.nz
      );
      // East (+X) & West (-X) finished rib cheeks (100% double-sided 360° solid!)
      pushQuad(
        +halfX, p0.y, p0.z,
        +halfX, i0y, i0z,
        +halfX, i1y, i1z,
        +halfX, p1.y, p1.z,
        1, 0, 0
      );
      pushQuad(
        -halfX, i0y, i0z,
        -halfX, p0.y, p0.z,
        -halfX, p1.y, p1.z,
        -halfX, i1y, i1z,
        -1, 0, 0
      );
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    return geo;
  }

  const vaultCeilTex = makeTex(1024, 512, (g, w, h) => {
    // v=0 (South cornice warm bounce) -> v=1 (Central spine matte-grey w/ subtle lavender bounce)
    const vg = g.createLinearGradient(0, h, 0, 0);
    vg.addColorStop(0.00, '#c6b49e'); // warm uplight glow licking up from South floor cove
    vg.addColorStop(0.28, '#9a9492');
    vg.addColorStop(0.68, '#808088'); // smooth luminous matte architectural grey vault
    vg.addColorStop(1.00, '#6c6b76'); // refined shading near central track spine
    g.fillStyle = vg;
    g.fillRect(0, 0, w, h);

    // Subtle bay-by-bay warm lighting scallops between ribs
    const bays = 12;
    const bw = w / bays;
    for (let i = 0; i < bays; i++) {
      const cx = (i + 0.5) * bw;
      const rad = g.createRadialGradient(cx, h * 0.90, 6, cx, h * 0.58, bw * 1.15);
      rad.addColorStop(0.0, 'rgba(255, 226, 178, 0.22)');
      rad.addColorStop(1.0, 'rgba(255, 226, 178, 0.0)');
      g.fillStyle = rad;
      g.fillRect(i * bw, h * 0.15, bw, h * 0.85);
    }
    const rand = seededRand(77733);
    for (let i = 0; i < 2400; i++) {
      g.fillStyle = rand() > 0.5 ? 'rgba(255,250,242,0.03)' : 'rgba(25,25,30,0.032)';
      g.fillRect(rand() * w, rand() * h, 2, 2);
    }
  });
  const vaultCeilMat = new THREE.MeshStandardMaterial({
    map: vaultCeilTex,
    emissive: '#cbb094',
    emissiveIntensity: 0.18,
    roughness: 0.64,
    metalness: 0.05,
    side: THREE.DoubleSide
  });

  const canopyProfile = buildOverheadVaultProfile(32);
  const canopyGeo = createOverheadCanopyGeometry(canopyProfile, X_WEST, X_EAST, 10);
  placeMesh(galleryG, canopyGeo, vaultCeilMat, 0, 0, 0);

  // 13 thin smooth matte-black structural ceiling arch ribs spanning East-West overhead!
  const ribProfile = buildOverheadVaultProfile(20);
  const overheadRibGeo = createOverheadRibGeometry(ribProfile, 0.042, 0.068);
  for (let i = 0; i <= 12; i++) {
    const rx = X_WEST + 0.35 + ((GAL_LEN - 0.70) * i) / 12;
    placeMesh(galleryG, overheadRibGeo, matteBlackMat, rx, 0, 0);
  }

  // Solid double-sided architectural ceiling spine fascia uniting vault crest (4.92m) & purple ceiling (4.08m)
  placeMesh(galleryG, new THREE.BoxGeometry(GAL_LEN, 0.94, 0.14), whiteTrimMat, GAL_MID_X, 4.50, Z_SPINE);
  placeMesh(galleryG, new THREE.BoxGeometry(GAL_LEN, 0.10, 0.18), matteBlackMat, GAL_MID_X, Y_VAULT_CREST - 0.04, Z_SPINE + 0.06);

  // Continuous row of Black Theatrical Track Spotlights along the Central Vault Spine (y = 4.68m!)
  placeMesh(galleryG, new THREE.BoxGeometry(GAL_LEN - 0.8, 0.05, 0.06), deepBlackMat, GAL_MID_X, Y_VAULT_CREST - 0.18, Z_SPINE + 0.18);
  const spotHoodGeo = new THREE.CylinderGeometry(0.042, 0.048, 0.17, 7, 1, true);
  const spotStemGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.09, 5, 1, true);
  const spotLensGeo = new THREE.CircleGeometry(0.038, 7);
  for (let i = 0; i < 14; i++) {
    const sx = X_WEST + 1.2 + i * 2.35;
    if (sx > X_EAST - 0.8) break;
    const spotG = new THREE.Group();
    spotG.position.set(sx, Y_VAULT_CREST - 0.25, Z_SPINE + 0.20);
    spotG.rotation.set(0.68, 0, 0.10); // Angled southward & down across vaulted ceiling + gallery
    placeMesh(spotG, spotStemGeo, deepBlackMat, 0, 0.06, 0);
    placeMesh(spotG, spotHoodGeo, matteBlackMat, 0, -0.02, 0);
    placeMesh(spotG, spotLensGeo, spotLensMat, 0, -0.105, 0, Math.PI * 0.5);
    galleryG.add(spotG);
  }

  // =========================================================================
  // 6. REAL PERIMETER WALL DRESSINGS (FLUSH AT x = -182.35 & z = ±19.48)
  //    STRICTLY OUTSIDE WALKABLE ZONE -> 0 CORRIDOR BLOCKERS, 0 TRAPPED POCKETS!
  // =========================================================================
  const warmWallDiffuseTex = makeTex(1024, 512, (g, w, h) => {
    const vg = g.createLinearGradient(0, h, 0, 0);
    vg.addColorStop(0.00, '#f6e4c4'); // radiant warm-amber floor cove uplight glow
    vg.addColorStop(0.10, '#e2c79f');
    vg.addColorStop(0.32, '#c0ae96');
    vg.addColorStop(0.60, '#9a9492');
    vg.addColorStop(1.00, '#7c7b82');
    g.fillStyle = vg;
    g.fillRect(0, 0, w, h);
    const numBays = 8;
    const bw = w / numBays;
    for (let i = 0; i < numBays; i++) {
      const cx = (i + 0.5) * bw;
      const rad = g.createRadialGradient(cx, h * 0.88, 6, cx, h * 0.55, bw * 1.15);
      rad.addColorStop(0.0, 'rgba(255, 228, 178, 0.28)');
      rad.addColorStop(1.0, 'rgba(255, 228, 178, 0.0)');
      g.fillStyle = rad;
      g.fillRect(i * bw, h * 0.18, bw, h * 0.82);
    }
  });
  const warmWallEmissiveTex = makeTex(256, 256, (g, w, h) => {
    const eg = g.createLinearGradient(0, h, 0, 0);
    eg.addColorStop(0.00, '#ffe2b2');
    eg.addColorStop(0.14, '#daa870');
    eg.addColorStop(0.45, '#68523c');
    eg.addColorStop(1.00, '#1c1a20');
    g.fillStyle = eg;
    g.fillRect(0, 0, w, h);
  });
  const warmGalleryWallMat = new THREE.MeshStandardMaterial({
    map: warmWallDiffuseTex,
    emissive: '#e8c494',
    emissiveMap: warmWallEmissiveTex,
    emissiveIntensity: 0.48,
    roughness: 0.64,
    metalness: 0.05
  });
  const warmCoveLedMat = new THREE.MeshStandardMaterial({
    color: '#fffbf0',
    emissive: '#fff0c4',
    emissiveIntensity: 1.80,
    roughness: 0.16
  });

  // ---- 6A. REAL SOUTH PERIMETER WALL (z = +19.50, x = -182.1..-149.4) ----
  // Flush warm-uplighted matte-grey architectural gallery wall + horizontal mid-seam rib + vertical ribs + floor cove LED!
  placeMesh(galleryG, new THREE.BoxGeometry(32.6, 3.65, 0.12), warmGalleryWallMat, -165.75, 1.85, Z_SOUTH + 0.06);
  // Single horizontal matte-black springline mid-seam rib + warm linear floor cove uplight
  placeMesh(galleryG, new THREE.BoxGeometry(32.6, 0.048, 0.05), matteBlackMat, -165.75, 2.15, Z_SOUTH - 0.01);
  placeMesh(galleryG, new THREE.BoxGeometry(32.6, 0.045, 0.09), deepBlackMat, -165.75, Y_FLOOR + 0.02, Z_SOUTH - 0.04);
  placeMesh(galleryG, new THREE.BoxGeometry(32.6, 0.028, 0.05), warmCoveLedMat, -165.75, Y_FLOOR + 0.042, Z_SOUTH - 0.04);
  // Vertical matte-black structural wall pilasters joining seamlessly into the 13 overhead ceiling arch ribs!
  const wallRibGeo = new THREE.BoxGeometry(0.084, 3.62, 0.065);
  for (let i = 0; i <= 12; i++) {
    const rx = X_WEST + 0.35 + ((GAL_LEN - 0.70) * i) / 12;
    placeMesh(galleryG, wallRibGeo, matteBlackMat, rx, 1.84, Z_SOUTH - 0.02);
  }

  // ---- 6B. REAL WEST PERIMETER WALL (x = -182.35, z = -19.2..+19.2) ----
  // Divided naturally into 3 cohesive zones visible dead-ahead in POV-10 and when walking West:
  //   (1) SW Poster Gallery Wall (z = +11.2..+19.2): smooth light-grey plaster + 4 frameless acrylic posters + 4-icon WC plaque!
  //   (2) Central Warm-Uplighted Arch Gallery Wall (z = -5.5..+11.2): ribbed warm-washed grey panels + backlit PJPAC LIVE poster!
  //   (3) NW Warm-Lit Open PJPAC Stage 1 Theatre Refreshment Bar & Box Office Lounge (z = -17.5..-5.5)!

  // (1) SW Smooth Matte Light-Grey Poster Gallery Wall Flush on West Perimeter
  placeMesh(galleryG, new THREE.BoxGeometry(0.14, 4.10, 8.0), plasterMat, X_WEST - 0.08, 2.08, 15.20);
  placeMesh(galleryG, new THREE.BoxGeometry(0.04, 0.08, 8.0), matteBlackMat, X_WEST - 0.01, Y_FLOOR + 0.04, 15.20);

  // (2) Central West Warm-Uplighted Matte-Grey Ribbed Gallery Wall
  placeMesh(galleryG, new THREE.BoxGeometry(0.14, 4.10, 16.7), warmGalleryWallMat, X_WEST - 0.08, 2.08, 2.85);
  placeMesh(galleryG, new THREE.BoxGeometry(0.05, 0.048, 16.7), matteBlackMat, X_WEST + 0.01, 2.15, 2.85);
  placeMesh(galleryG, new THREE.BoxGeometry(0.09, 0.045, 16.7), deepBlackMat, X_WEST + 0.04, Y_FLOOR + 0.02, 2.85);
  placeMesh(galleryG, new THREE.BoxGeometry(0.05, 0.028, 16.7), warmCoveLedMat, X_WEST + 0.04, Y_FLOOR + 0.042, 2.85);
  const westWallRibGeo = new THREE.BoxGeometry(0.065, 4.05, 0.084);
  for (let wz = -5.0; wz <= 11.0; wz += 2.65) {
    placeMesh(galleryG, westWallRibGeo, matteBlackMat, X_WEST + 0.02, 2.06, wz);
  }

  // (3) NW Warm-Lit Open PJPAC Theatre Refreshment Bar & Lounge recessed cleanly along West Wall (z = -17.5..-5.5)
  {
    const foyerTimberMat = new THREE.MeshStandardMaterial({ color: '#5c3f2b', roughness: 0.54, metalness: 0.08 });
    const darkFoyerMat = new THREE.MeshStandardMaterial({ color: '#1e1c24', roughness: 0.46, metalness: 0.22 });
    const warmBarGlowMat = new THREE.MeshStandardMaterial({
      color: '#fff3d6',
      emissive: '#ffcf78',
      emissiveIntensity: 1.50,
      roughness: 0.18
    });
    const cyanBarScreenMat = new THREE.MeshStandardMaterial({
      color: '#bae6fd',
      emissive: '#38bdf8',
      emissiveIntensity: 1.46,
      roughness: 0.16
    });
    const barMidZ = -10.50;
    const barBackX = X_WEST - 0.08;
    // Recessed dark architectural back wall & backlit golden refreshment shelves flush on West wall
    placeMesh(galleryG, new THREE.BoxGeometry(0.14, 4.08, 12.0), darkFoyerMat, barBackX, 2.06, -11.50);
    placeMesh(galleryG, new THREE.BoxGeometry(0.08, 2.35, 6.40), warmBarGlowMat, X_WEST + 0.02, 1.92, barMidZ);
    for (const sy of [1.28, 1.82, 2.36]) {
      placeMesh(galleryG, new THREE.BoxGeometry(0.28, 0.06, 6.30), darkFoyerMat, X_WEST + 0.16, sy, barMidZ);
    }
    // Glowing cyan digital bar/showtimes screen
    placeMesh(galleryG, new THREE.BoxGeometry(0.06, 0.56, 1.35), cyanBarScreenMat, X_WEST + 0.12, 1.68, barMidZ - 0.80);

    // Overhead dark timber bar canopy valance + 4 glowing warm amber pendant globes (strictly > 3.2m clear or tucked at wall!)
    placeMesh(galleryG, new THREE.BoxGeometry(1.15, 0.42, 7.0), darkFoyerMat, X_WEST + 0.56, 3.68, barMidZ);
    const pendantCordGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.62, 5, 1, true);
    const pendantBulbGeo = new THREE.SphereGeometry(0.10, 8, 6);
    for (let p = 0; p < 4; p++) {
      const pz = barMidZ - 2.4 + p * 1.6;
      placeMesh(galleryG, pendantCordGeo, deepBlackMat, X_WEST + 0.85, 3.20, pz);
      placeMesh(galleryG, pendantBulbGeo, warmBarGlowMat, X_WEST + 0.85, 2.86, pz);
    }
    // Sleek bar counter tucked cleanly against West perimeter (x = -181.35, leaving 32m open gallery East!)
    placeMesh(galleryG, new THREE.BoxGeometry(0.68, 1.04, 6.20), darkFoyerMat, X_WEST + 0.92, Y_FLOOR + 0.52, barMidZ);
    placeMesh(galleryG, new THREE.BoxGeometry(0.80, 0.08, 6.34), foyerTimberMat, X_WEST + 0.92, Y_FLOOR + 1.08, barMidZ);
    placeMesh(galleryG, new THREE.BoxGeometry(0.04, 0.045, 6.10), warmBarGlowMat, X_WEST + 1.28, Y_FLOOR + 0.96, barMidZ);
    addContactAO(X_WEST + 0.96, barMidZ, 1.10, 6.60);

    // 4 slender barstools neatly tucked right alongside counter front
    const stoolSeatGeo = new THREE.CylinderGeometry(0.18, 0.16, 0.06, 7);
    const stoolLegGeo = new THREE.CylinderGeometry(0.024, 0.030, 0.74, 6, 1, true);
    for (let s = 0; s < 4; s++) {
      const sz = barMidZ - 2.1 + s * 1.4;
      placeMesh(galleryG, stoolSeatGeo, foyerTimberMat, X_WEST + 1.56, Y_FLOOR + 0.76, sz);
      placeMesh(galleryG, stoolLegGeo, brushedSilverMat, X_WEST + 1.56, Y_FLOOR + 0.38, sz);
      addContactAO(X_WEST + 1.56, sz, 0.42, 0.42);
    }
  }

  // =========================================================================
  // 7. 4 SLEEK FRAMELESS ACRYLIC THEATRE POSTERS + BRUSHED-SILVER 4-ICON WC
  //    PLAQUE + BACKLIT PJPAC SHOW POSTER (FLUSH ON REAL PERIMETER WALLS!)
  // =========================================================================
  const acrylicBackingMat = new THREE.MeshStandardMaterial({
    color: '#e8eef4',
    roughness: 0.14,
    metalness: 0.18,
    transparent: true,
    opacity: 0.34,
    depthWrite: false
  });
  const standoffGeo = new THREE.CylinderGeometry(0.0085, 0.0085, 0.038, 6, 1, true);

  // Poster 1: Moody Emerald Forest Botanical Drama ("MOIFO")
  const poster1Tex = makeTex(512, 768, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.0, '#102412');
    bg.addColorStop(0.35, '#254a1f');
    bg.addColorStop(0.75, '#193317');
    bg.addColorStop(1.0, '#0a140b');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
    const mist = g.createRadialGradient(w * 0.52, h * 0.36, 18, w * 0.52, h * 0.40, 220);
    mist.addColorStop(0.0, 'rgba(210, 245, 165, 0.78)');
    mist.addColorStop(0.45, 'rgba(118, 186, 86, 0.38)');
    mist.addColorStop(1.0, 'rgba(16, 36, 18, 0.0)');
    g.fillStyle = mist;
    g.fillRect(0, 0, w, h);
    const rand = seededRand(8101);
    for (let i = 0; i < 90; i++) {
      g.save();
      g.translate(rand() * w, rand() * h * 0.88);
      g.rotate((rand() - 0.5) * 2.2);
      g.fillStyle = rand() > 0.45
        ? `rgba(${34 + Math.floor(rand() * 40)}, ${82 + Math.floor(rand() * 55)}, ${28 + Math.floor(rand() * 25)}, ${0.38 + rand() * 0.35})`
        : `rgba(175, 224, 128, ${0.14 + rand() * 0.22})`;
      g.beginPath();
      g.ellipse(0, 0, 18 + rand() * 42, 8 + rand() * 18, 0, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }
    g.fillStyle = '#f7fee7';
    g.textAlign = 'center';
    g.font = '800 72px Georgia, serif';
    g.fillText('MOIFO', w * 0.5, h * 0.48);
    g.fillStyle = '#d9f99d';
    g.font = '600 18px Arial, sans-serif';
    g.fillText('CONTEMPORARY THEATRE  •  STAGE 1', w * 0.5, h * 0.54);
    g.fillStyle = 'rgba(8, 16, 10, 0.86)';
    g.fillRect(0, h * 0.86, w, h * 0.14);
    g.fillStyle = '#cbd5e1';
    g.font = '700 18px Arial, sans-serif';
    g.fillText('PJPAC  •  1 UTAMA E', w * 0.5, h * 0.92);
    g.fillStyle = '#86efac';
    g.font = '600 14px Arial, sans-serif';
    g.fillText('ONETIX.COM.MY', w * 0.5, h * 0.96);
  });

  // Poster 2: High-Contrast Crimson, Monochrome Portrait & White Editorial Drama Poster
  const poster2Tex = makeTex(512, 768, (g, w, h) => {
    g.fillStyle = '#f2f0ec';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#b91c1c';
    g.fillRect(0, 0, w * 0.56, h * 0.60);
    g.fillStyle = '#ffffff';
    g.textAlign = 'left';
    g.font = '900 34px Arial, sans-serif';
    g.fillText('ACTORS', 24, 72);
    g.fillText('STUDIO', 24, 114);
    g.font = '700 20px Arial, sans-serif';
    g.fillStyle = '#fecaca';
    g.fillText('LIVE DRAMA', 24, 162);
    g.fillText('FESTIVAL 2025', 24, 192);
    g.fillStyle = '#ffffff';
    g.font = '800 54px Georgia, serif';
    g.fillText('KL', 26, 286);
    g.fillStyle = '#18181b';
    g.fillRect(w * 0.56, 0, w * 0.44, h * 0.60);
    const pGlow = g.createRadialGradient(w * 0.78, h * 0.28, 12, w * 0.78, h * 0.30, 140);
    pGlow.addColorStop(0.0, '#e4e4e7');
    pGlow.addColorStop(0.55, '#71717a');
    pGlow.addColorStop(1.0, '#18181b');
    g.fillStyle = pGlow;
    g.fillRect(w * 0.56, 0, w * 0.44, h * 0.60);
    g.fillStyle = '#27272a';
    g.beginPath();
    g.ellipse(w * 0.78, h * 0.24, 48, 60, 0.08, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#18181b';
    g.font = '800 22px Arial, sans-serif';
    g.fillText('SHOWTIMES & PROGRAMME', 28, h * 0.66);
    g.fillStyle = '#52525b';
    g.font = '600 15px Arial, sans-serif';
    for (let r = 0; r < 5; r++) {
      g.fillText(`0${r + 1}  •  STAGE 1 / NERO HALL`, 28, h * 0.70 + r * 26);
    }
    g.fillStyle = '#111217';
    g.fillRect(0, h * 0.90, w, h * 0.10);
    g.fillStyle = '#f8fafc';
    g.textAlign = 'center';
    g.font = '800 19px Arial, sans-serif';
    g.fillText('PJPAC  •  1 UTAMA SHOPPING CENTRE', w * 0.5, h * 0.955);
  });

  // Poster 3: Opulent Crimson & Gold Chinese Heritage Concert Poster
  const poster3Tex = makeTex(768, 512, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0.0, '#6e1118');
    bg.addColorStop(0.55, '#4c0a10');
    bg.addColorStop(1.0, '#1f0507');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
    const cx = w * 0.33;
    const cy = h * 0.43;
    g.strokeStyle = '#eab308';
    g.lineWidth = 7;
    g.beginPath();
    g.arc(cx, cy, 114, 0, Math.PI * 2);
    g.stroke();
    g.strokeStyle = '#fde047';
    g.lineWidth = 5;
    for (let k = -2; k <= 2; k++) {
      g.beginPath();
      g.moveTo(cx - 68, cy + k * 26);
      g.lineTo(cx + 68, cy + k * 26);
      g.stroke();
      g.beginPath();
      g.moveTo(cx + k * 26, cy - 68);
      g.lineTo(cx + k * 26, cy + 68);
      g.stroke();
    }
    const px = w * 0.75;
    const py = h * 0.43;
    g.fillStyle = '#181316';
    g.beginPath();
    g.ellipse(px, h * 0.88, 120, 136, 0, Math.PI, Math.PI * 2);
    g.fill();
    const faceGrad = g.createRadialGradient(px - 14, py - 12, 8, px, py, 74);
    faceGrad.addColorStop(0.0, '#f0cfb4');
    faceGrad.addColorStop(0.55, '#c69878');
    faceGrad.addColorStop(1.0, '#6e4632');
    g.fillStyle = faceGrad;
    g.beginPath();
    g.ellipse(px, py, 54, 68, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#1c1917';
    g.beginPath();
    g.ellipse(px, py - 42, 56, 32, 0, Math.PI, Math.PI * 2);
    g.fill();
    g.fillStyle = 'rgba(20, 4, 6, 0.84)';
    g.fillRect(0, h * 0.80, w, h * 0.20);
    g.fillStyle = '#fde047';
    g.textAlign = 'left';
    g.font = '800 32px Georgia, serif';
    g.fillText('ORIENTAL SYMPHONY GALA', 34, h * 0.90);
    g.fillStyle = '#fca5a5';
    g.font = '600 17px Arial, sans-serif';
    g.fillText('STAGE 1 THEATRE  •  PJPAC 1 UTAMA', 34, h * 0.96);
  });

  // Poster 4: Iconic Black-and-Gold "THE WORLD BALLET TRIAL"
  const poster4Tex = makeTex(512, 640, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0.0, '#0a090c');
    bg.addColorStop(0.45, '#181512');
    bg.addColorStop(1.0, '#070608');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
    const beam = g.createRadialGradient(w * 0.58, h * 0.68, 12, w * 0.56, h * 0.68, 220);
    beam.addColorStop(0.0, 'rgba(232, 206, 152, 0.36)');
    beam.addColorStop(0.48, 'rgba(158, 124, 68, 0.14)');
    beam.addColorStop(1.0, 'rgba(7, 6, 8, 0.0)');
    g.fillStyle = beam;
    g.fillRect(0, 0, w, h);
    const dx = w * 0.56;
    const dy = h * 0.65;
    const rimStroke = g.createLinearGradient(dx - 80, dy - 30, dx + 80, dy + 110);
    rimStroke.addColorStop(0.0, '#f3e1c0');
    rimStroke.addColorStop(0.5, '#a88c66');
    rimStroke.addColorStop(1.0, '#2a221a');
    g.strokeStyle = rimStroke;
    g.lineWidth = 18;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(dx - 38, dy + 14);
    g.bezierCurveTo(dx - 92, dy + 28, dx - 104, dy + 86, dx - 68, dy + 132);
    g.stroke();
    g.beginPath();
    g.moveTo(dx + 38, dy + 14);
    g.bezierCurveTo(dx + 96, dy + 28, dx + 102, dy + 84, dx + 68, dy + 132);
    g.stroke();
    const torsoGrad = g.createRadialGradient(dx - 16, dy + 22, 6, dx, dy + 56, 115);
    torsoGrad.addColorStop(0.0, '#dfd0b4');
    torsoGrad.addColorStop(0.38, '#7a6448');
    torsoGrad.addColorStop(0.78, '#28211a');
    torsoGrad.addColorStop(1.0, '#0f0d0b');
    g.fillStyle = torsoGrad;
    g.beginPath();
    g.moveTo(dx - 48, dy + 8);
    g.quadraticCurveTo(dx, dy - 6, dx + 48, dy + 8);
    g.quadraticCurveTo(dx + 36, dy + 78, dx + 28, dy + 150);
    g.lineTo(dx - 28, dy + 150);
    g.quadraticCurveTo(dx - 36, dy + 78, dx - 48, dy + 8);
    g.closePath();
    g.fill();
    const headGrad = g.createRadialGradient(dx - 10, dy - 48, 3, dx, dy - 42, 32);
    headGrad.addColorStop(0.0, '#e8d7bc');
    headGrad.addColorStop(0.45, '#7c6448');
    headGrad.addColorStop(1.0, '#161310');
    g.fillStyle = headGrad;
    g.beginPath();
    g.ellipse(dx, dy - 42, 23, 30, -0.10, 0, Math.PI * 2);
    g.fill();
    const goldText = g.createLinearGradient(0, 36, 0, 265);
    goldText.addColorStop(0.0, '#fef08a');
    goldText.addColorStop(0.45, '#d4af37');
    goldText.addColorStop(1.0, '#a17c22');
    g.fillStyle = goldText;
    g.textAlign = 'left';
    g.font = '800 34px Georgia, serif';
    g.fillText('THE', 32, 74);
    g.font = '900 50px Georgia, serif';
    g.fillText('WORLD', 32, 132);
    g.fillText('BALLET', 32, 190);
    g.fillText('TRIAL', 32, 248);
    g.fillStyle = '#ca9a2e';
    g.fillRect(32, 266, 172, 3);
    g.strokeStyle = 'rgba(212, 175, 55, 0.55)';
    g.lineWidth = 4;
    g.strokeRect(10, 10, w - 20, h - 20);
    g.fillStyle = 'rgba(8, 7, 9, 0.78)';
    g.fillRect(14, h - 54, w - 28, 40);
    g.fillStyle = '#f3e3b4';
    g.textAlign = 'center';
    g.font = '700 17px Arial, sans-serif';
    g.fillText('STAGE 1  •  PJPAC 1 UTAMA', w * 0.5, h - 28);
  });

  // Backlit PJPAC LIVE Poster
  const pjpacLiveTex = makeTex(256, 384, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0.0, '#1e0b36');
    bg.addColorStop(0.5, '#6b21a8');
    bg.addColorStop(1.0, '#0f0720');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
    const glow = g.createRadialGradient(w * 0.55, h * 0.42, 10, w * 0.55, h * 0.42, 115);
    glow.addColorStop(0, 'rgba(244, 114, 182, 0.85)');
    glow.addColorStop(0.6, 'rgba(168, 85, 247, 0.35)');
    glow.addColorStop(1, 'rgba(30, 11, 54, 0)');
    g.fillStyle = glow;
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#fdf4ff';
    g.textAlign = 'center';
    g.font = '900 28px Georgia, serif';
    g.fillText('PJPAC LIVE', w * 0.5, h * 0.84);
    g.fillStyle = '#f0abfc';
    g.font = '700 14px Arial, sans-serif';
    g.fillText('NERO EVENT SPACE', w * 0.5, h * 0.92);
  });

  // Brushed-Silver Vertical 4-Icon Restroom Plaque
  const wcPlaqueTex = makeTex(256, 640, (g, w, h) => {
    const mg = g.createLinearGradient(0, 0, w, h);
    mg.addColorStop(0.0, '#bbb7af');
    mg.addColorStop(0.5, '#a7a39b');
    mg.addColorStop(1.0, '#8d8981');
    g.fillStyle = mg;
    g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 3) {
      g.fillStyle = y % 6 === 0 ? 'rgba(255,255,255,0.065)' : 'rgba(30,28,26,0.05)';
      g.fillRect(0, y, w, 1.5);
    }
    g.strokeStyle = 'rgba(40,38,34,0.45)';
    g.lineWidth = 6;
    g.strokeRect(3, 3, w - 6, h - 6);
    const cx = w * 0.5;
    g.fillStyle = '#18181b';
    g.strokeStyle = '#18181b';
    g.beginPath(); g.arc(cx, 54, 17, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.roundRect(cx - 26, 78, 52, 54, 12); g.fill();
    g.fillRect(cx - 18, 124, 15, 50); g.fillRect(cx + 3, 124, 15, 50);
    g.beginPath(); g.arc(cx, 206, 17, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.moveTo(cx - 18, 230); g.lineTo(cx + 18, 230); g.lineTo(cx + 34, 294); g.lineTo(cx - 34, 294); g.closePath(); g.fill();
    g.fillRect(cx - 15, 292, 12, 36); g.fillRect(cx + 3, 292, 12, 36);
    g.beginPath(); g.arc(cx - 4, 366, 14, 0, Math.PI * 2); g.fill();
    g.lineWidth = 11; g.lineCap = 'round'; g.lineJoin = 'round';
    g.beginPath(); g.moveTo(cx - 6, 386); g.lineTo(cx - 6, 426); g.lineTo(cx + 28, 426); g.lineTo(cx + 38, 458); g.stroke();
    g.lineWidth = 9; g.beginPath(); g.arc(cx - 8, 444, 26, 0.35, Math.PI * 1.65); g.stroke();
    g.lineWidth = 13; g.beginPath(); g.moveTo(cx + 42, 558); g.lineTo(cx - 34, 558); g.stroke();
    g.beginPath(); g.moveTo(cx - 10, 530); g.lineTo(cx - 38, 558); g.lineTo(cx - 10, 586); g.stroke();
  });

  const posterMats = [poster1Tex, poster2Tex, poster3Tex, poster4Tex].map((t) =>
    new THREE.MeshStandardMaterial({ map: t, roughness: 0.30, metalness: 0.04 })
  );
  const pjpacLiveMat = new THREE.MeshStandardMaterial({
    map: pjpacLiveTex,
    emissive: '#c084fc',
    emissiveMap: pjpacLiveTex,
    emissiveIntensity: 0.38,
    roughness: 0.24
  });
  const wcPlaqueMat = new THREE.MeshStandardMaterial({ map: wcPlaqueTex, roughness: 0.32, metalness: 0.64 });

  // Mount sleek frameless acrylic posters flush on West SW Poster Wall (facing +X into open gallery!)
  function addFlushPosterWest(mat, z, y, w, h) {
    const xFace = X_WEST + 0.036;
    placeMesh(galleryG, new THREE.BoxGeometry(0.008, h + 0.08, w + 0.08), acrylicBackingMat, xFace - 0.008, y, z);
    placeMesh(galleryG, new THREE.PlaneGeometry(w, h), mat, xFace, y, z, 0, Math.PI * 0.5);
    const sz = w * 0.5 + 0.02;
    const sy = h * 0.5 + 0.02;
    for (const dz of [-sz, sz]) {
      for (const dy of [-sy, sy]) {
        placeMesh(galleryG, standoffGeo, brushedSilverMat, xFace - 0.018, y + dy, z + dz, 0, 0, Math.PI * 0.5);
      }
    }
  }

  // Mount sleek frameless acrylic posters flush on South Gallery Wall (facing -Z into open gallery!)
  function addFlushPosterSouth(mat, x, y, w, h) {
    const zFace = Z_SOUTH - 0.042;
    placeMesh(galleryG, new THREE.BoxGeometry(w + 0.08, h + 0.08, 0.008), acrylicBackingMat, x, y, zFace + 0.008);
    placeMesh(galleryG, new THREE.PlaneGeometry(w, h), mat, x, y, zFace, 0, Math.PI);
    const sx = w * 0.5 + 0.02;
    const sy = h * 0.5 + 0.02;
    for (const dx of [-sx, sx]) {
      for (const dy of [-sy, sy]) {
        placeMesh(galleryG, standoffGeo, brushedSilverMat, x + dx, y + dy, zFace + 0.018, Math.PI * 0.5);
      }
    }
  }

  // Curated 4-poster gallery showcase on West SW perimeter (z = 12.6..17.6, visible in POV-10 left!)
  addFlushPosterWest(poster1Tex ? posterMats[0] : posterMats[0], 15.80, 2.75, 0.92, 1.32);
  addFlushPosterWest(posterMats[1], 14.35, 2.75, 0.92, 1.32);
  addFlushPosterWest(posterMats[2], 15.80, 1.18, 1.18, 0.78);
  addFlushPosterWest(posterMats[3], 14.35, 1.18, 0.92, 1.20);
  // Brushed-silver vertical 4-icon Restroom Plaque right beside SW posters
  placeMesh(
    galleryG,
    new THREE.BoxGeometry(0.018, 0.72, 0.28),
    [wcPlaqueMat, brushedSilverMat, brushedSilverMat, brushedSilverMat, brushedSilverMat, brushedSilverMat],
    X_WEST + 0.024,
    1.68,
    13.25
  );
  // Backlit PJPAC LIVE show poster inset cleanly into West warm-uplighted wall bay
  placeMesh(galleryG, new THREE.BoxGeometry(0.03, 1.56, 1.04), deepBlackMat, X_WEST + 0.015, 1.48, 4.15);
  placeMesh(galleryG, new THREE.PlaneGeometry(0.98, 1.48), pjpacLiveMat, X_WEST + 0.036, 1.48, 4.15, 0, Math.PI * 0.5);

  // Curated 4-poster gallery showcase flush on South perimeter wall (x = -163.5..-155.5, z = +19.45)
  addFlushPosterSouth(posterMats[0], -156.5, 2.55, 0.92, 1.32);
  addFlushPosterSouth(posterMats[1], -158.1, 2.55, 0.92, 1.32);
  addFlushPosterSouth(posterMats[2], -156.5, 1.10, 1.14, 0.74);
  addFlushPosterSouth(posterMats[3], -158.1, 1.10, 0.92, 1.18);
  placeMesh(
    galleryG,
    new THREE.BoxGeometry(0.28, 0.72, 0.018),
    [brushedSilverMat, brushedSilverMat, brushedSilverMat, brushedSilverMat, brushedSilverMat, wcPlaqueMat],
    -159.4,
    1.62,
    Z_SOUTH - 0.024
  );

  // =========================================================================
  // 8. REAL NORTH PERIMETER ARCHITECTURAL CURTAIN WALL DRESSING, MULTI-TONE
  //    DIAGONAL METALLIC FINS, ROYAL-PURPLE PIERS, PLUSH PIPED YELLOW & CORAL
  //    OTTOMAN BENCHES & FIDDLE-LEAF FIG PLANTERS!
  //    (100% OPEN across 3F SKYWALKER doorway x = -171.2..-163.8 & East deck!)
  // =========================================================================
  const glassSheenTex = makeTex(512, 512, (g, w, h) => {
    const gg = g.createLinearGradient(0, 0, 0, h);
    gg.addColorStop(0.00, 'rgba(218, 200, 255, 0.40)');
    gg.addColorStop(0.28, 'rgba(196, 162, 248, 0.26)');
    gg.addColorStop(0.55, 'rgba(208, 228, 250, 0.14)');
    gg.addColorStop(1.00, 'rgba(132, 114, 184, 0.28)');
    g.fillStyle = gg;
    g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255, 255, 255, 0.20)';
    g.beginPath();
    g.moveTo(w * 0.12, 0); g.lineTo(w * 0.24, 0); g.lineTo(w * 0.08, h); g.lineTo(0, h);
    g.closePath();
    g.fill();
  }, { repeatX: 4, repeatY: 1, alpha: true });

  const curtainGlassMat = new THREE.MeshStandardMaterial({
    color: '#e2e8ff',
    map: glassSheenTex,
    emissive: '#a870f0',
    emissiveIntensity: 0.12,
    roughness: 0.05,
    metalness: 0.38,
    envMapIntensity: 1.40,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
    side: THREE.DoubleSide
  });

  const finMats = [
    new THREE.MeshStandardMaterial({ color: '#bc5e36', roughness: 0.30, metalness: 0.64 }),
    new THREE.MeshStandardMaterial({ color: '#7c5a44', roughness: 0.28, metalness: 0.70 }),
    new THREE.MeshStandardMaterial({ color: '#d0d5dd', roughness: 0.22, metalness: 0.80 }),
    new THREE.MeshStandardMaterial({ color: '#8f96a2', roughness: 0.28, metalness: 0.74 })
  ];
  const vMullionGeo = new THREE.BoxGeometry(0.10, 4.10, 0.14);
  const slenderFinGeo = new THREE.BoxGeometry(0.12, 4.25, 0.26);

  // Two solid North perimeter glazing + diagonal metallic fin segments (strictly outside walkZ = 19.4,
  // leaving the 7.4m SKYWALKER terrace portal x = -171.2..-163.8 100% OPEN!)
  const northSpans = [
    { x0: -181.8, x1: -171.8 },
    { x0: -163.2, x1: -147.2 }
  ];
  let finIdx = 0;
  for (const sp of northSpans) {
    const len = sp.x1 - sp.x0;
    const midX = (sp.x0 + sp.x1) * 0.5;
    // Purple floor skirting curb flush at real North perimeter
    placeMesh(galleryG, new THREE.BoxGeometry(len, 0.10, 0.14), purpleCurbMat, midX, Y_FLOOR + 0.05, Z_NORTH + 0.02);
    // Specular purple-tinted glazing panel flush on North perimeter wall
    placeMesh(galleryG, new THREE.PlaneGeometry(len, 4.05), curtainGlassMat, midX, 2.08, Z_NORTH - 0.04);
    // Horizontal anodized black guard transom, base rail & ceiling tie
    placeMesh(galleryG, new THREE.BoxGeometry(len, 0.10, 0.14), matteBlackMat, midX, 1.05, Z_NORTH - 0.02);
    placeMesh(galleryG, new THREE.BoxGeometry(len, 0.11, 0.15), matteBlackMat, midX, Y_PURPLE_CEIL, Z_NORTH - 0.02);
    // Vertical matte-black mullions + recessed slender multi-tone diagonal exterior accent fins
    for (let mx = sp.x0; mx <= sp.x1 + 0.05; mx += 1.65) {
      placeMesh(galleryG, vMullionGeo, matteBlackMat, mx, 2.08, Z_NORTH - 0.02);
      if (mx + 0.55 <= sp.x1 - 0.55) {
        const tilt = finIdx % 3 === 0 ? -0.17 : 0.19;
        placeMesh(galleryG, slenderFinGeo, finMats[finIdx % finMats.length], mx + 0.55, 2.10, Z_NORTH - 0.22, 0, 0, tilt);
      }
      finIdx++;
    }
  }

  // Matte Royal-Purple Structural Perimeter Column Piers cleanly framing North glazing & SKYWALKER portal!
  for (const px of [-171.9, -163.1, -155.2, -147.3]) {
    placeMesh(galleryG, new THREE.BoxGeometry(0.46, Y_PURPLE_CEIL - Y_FLOOR, 0.42), purplePierMat, px, (Y_PURPLE_CEIL + Y_FLOOR) * 0.5, Z_NORTH + 0.22);
    placeMesh(galleryG, new THREE.BoxGeometry(0.48, 0.06, 0.44), matteBlackMat, px, Y_FLOOR + 0.03, Z_NORTH + 0.22);
    addContactAO(px, Z_NORTH + 0.22, 0.72, 0.68);
  }

  // =========================================================================
  // 9. PLUSH ROUNDED YELLOW & CORAL-ORANGE OTTOMAN BENCHES W/ 3D PIPING +
  //    WHITE FIDDLE-LEAF FIG PLANTERS (TUCKED STRICTLY AT REAL PERIMETERS!)
  // =========================================================================
  function makeUpholsteryMat(hexBase, hexDark, hexLight, seed) {
    const tex = makeTex(256, 256, (g, w, h) => {
      g.fillStyle = hexBase;
      g.fillRect(0, 0, w, h);
      const sheen = g.createRadialGradient(w * 0.5, h * 0.5, 12, w * 0.5, h * 0.5, w * 0.58);
      sheen.addColorStop(0.0, hexLight);
      sheen.addColorStop(0.65, hexBase);
      sheen.addColorStop(1.0, hexDark);
      g.fillStyle = sheen;
      g.fillRect(0, 0, w, h);
      const rand = seededRand(seed);
      for (let y = 0; y < h; y += 3) {
        g.fillStyle = y % 6 === 0 ? 'rgba(255,255,255,0.085)' : 'rgba(25,14,8,0.075)';
        g.fillRect(0, y, w, 1.4);
      }
      for (let x = 0; x < w; x += 3) {
        g.fillStyle = x % 6 === 0 ? 'rgba(255,255,255,0.065)' : 'rgba(25,14,8,0.065)';
        g.fillRect(x, 0, 1.4, h);
      }
      for (let i = 0; i < 900; i++) {
        g.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.06)' : 'rgba(18,10,4,0.06)';
        g.fillRect(rand() * w, rand() * h, 2, 2);
      }
      g.strokeStyle = 'rgba(28, 16, 8, 0.18)';
      g.lineWidth = 2;
      g.strokeRect(18, 18, w - 36, h - 36);
    });
    return new THREE.MeshStandardMaterial({ map: tex, roughness: 0.88, metalness: 0.02 });
  }

  const yellowUpholMat = makeUpholsteryMat('#eccb26', '#cfa916', '#f7df54', 901);
  const yellowPipeMat = new THREE.MeshStandardMaterial({ color: '#c49f12', roughness: 0.82 });
  const coralOrangeMat = makeUpholsteryMat('#e56638', '#bf4a22', '#f28258', 902);
  const coralPipeMat = new THREE.MeshStandardMaterial({ color: '#b5431c', roughness: 0.82 });
  const apricotBenchMat = makeUpholsteryMat('#e59568', '#c47246', '#f2ae86', 903);
  const apricotPipeMat = new THREE.MeshStandardMaterial({ color: '#b8683e', roughness: 0.82 });

  // Long axis along X (1.36m wide x 0.66m deep) so benches tuck cleanly parallel to North & South perimeter walls!
  function createRoundedOttomanGeo(lenX = 1.36, depthZ = 0.66, r = 0.11, coreH = 0.125, bevel = 0.044) {
    const hx = lenX * 0.5 - bevel;
    const hz = depthZ * 0.5 - bevel;
    const cr = Math.min(r, hx * 0.8, hz * 0.8);
    const sh = new THREE.Shape();
    sh.moveTo(-hx + cr, -hz);
    sh.lineTo(hx - cr, -hz);
    sh.quadraticCurveTo(hx, -hz, hx, -hz + cr);
    sh.lineTo(hx, hz - cr);
    sh.quadraticCurveTo(hx, hz, hx - cr, hz);
    sh.lineTo(-hx + cr, hz);
    sh.quadraticCurveTo(-hx, hz, -hx, hz - cr);
    sh.lineTo(-hx, -hz + cr);
    sh.quadraticCurveTo(-hx, -hz, -hx + cr, -hz);
    const geo = new THREE.ExtrudeGeometry(sh, {
      depth: coreH,
      bevelEnabled: true,
      bevelThickness: bevel,
      bevelSize: bevel,
      bevelSegments: 2,
      curveSegments: 4
    });
    geo.rotateX(-Math.PI * 0.5);
    return geo;
  }

  function createPipingLoopGeo(lenX = 1.30, depthZ = 0.60, r = 0.095, tubeR = 0.0085) {
    const hx = lenX * 0.5;
    const hz = depthZ * 0.5;
    const pts = [];
    const corners = [
      { cx: hx - r, cz: -hz + r, a0: -Math.PI * 0.5, a1: 0 },
      { cx: hx - r, cz: hz - r, a0: 0, a1: Math.PI * 0.5 },
      { cx: -hx + r, cz: hz - r, a0: Math.PI * 0.5, a1: Math.PI },
      { cx: -hx + r, cz: -hz + r, a0: Math.PI, a1: Math.PI * 1.5 }
    ];
    for (const c of corners) {
      for (let i = 0; i <= 3; i++) {
        const a = c.a0 + (c.a1 - c.a0) * (i / 3);
        pts.push(new THREE.Vector3(c.cx + Math.cos(a) * r, 0, c.cz + Math.sin(a) * r));
      }
    }
    const curve = new THREE.CatmullRomCurve3(pts, true);
    return new THREE.TubeGeometry(curve, 16, tubeR, 4, true);
  }

  const ottomanGeo = createRoundedOttomanGeo(1.36, 0.66, 0.11, 0.125, 0.044);
  const pipingGeo = createPipingLoopGeo(1.30, 0.60, 0.095, 0.0085);
  const legGeo = new THREE.CylinderGeometry(0.022, 0.019, 0.25, 7, 1, true);
  const glideGeo = new THREE.CylinderGeometry(0.022, 0.023, 0.018, 6);
  const underFrameMat = new THREE.MeshStandardMaterial({ color: '#262830', roughness: 0.52, metalness: 0.45 });
  const underFrameGeo = new THREE.BoxGeometry(1.14, 0.028, 0.48);

  // All 7 plush piped benches tucked strictly against real North & South perimeter walls (|z| = 18.65)!
  const benchSpecs = [
    // North perimeter (clearing SKYWALKER doorway x = -171.2..-163.8!)
    { x: -178.4, z: -18.65, mat: yellowUpholMat, pipe: yellowPipeMat },
    { x: -175.0, z: -18.65, mat: coralOrangeMat, pipe: coralPipeMat },
    { x: -160.0, z: -18.65, mat: yellowUpholMat, pipe: yellowPipeMat },
    { x: -157.0, z: -18.65, mat: coralOrangeMat, pipe: coralPipeMat },
    { x: -151.6, z: -18.65, mat: apricotBenchMat, pipe: apricotPipeMat },
    // South perimeter (clearing Olive Lift z <= 16.0!)
    { x: -168.5, z: 18.65, mat: yellowUpholMat, pipe: yellowPipeMat },
    { x: -164.5, z: 18.65, mat: coralOrangeMat, pipe: coralPipeMat }
  ];
  for (const bs of benchSpecs) {
    placeMesh(galleryG, ottomanGeo, bs.mat, bs.x, Y_FLOOR + 0.255, bs.z);
    placeMesh(galleryG, underFrameGeo, underFrameMat, bs.x, Y_FLOOR + 0.238, bs.z);
    placeMesh(galleryG, pipingGeo, bs.pipe, bs.x, Y_FLOOR + 0.420, bs.z);
    placeMesh(galleryG, pipingGeo, bs.pipe, bs.x, Y_FLOOR + 0.258, bs.z);
    addContactAO(bs.x, bs.z, 1.66, 0.96);
    for (const lx of [-0.52, 0.52]) {
      for (const lz of [-0.22, 0.22]) {
        placeMesh(galleryG, legGeo, brushedSilverMat, bs.x + lx, Y_FLOOR + 0.125, bs.z + lz);
        placeMesh(galleryG, glideGeo, deepBlackMat, bs.x + lx, Y_FLOOR + 0.009, bs.z + lz);
        addContactAO(bs.x + lx, bs.z + lz, 0.15, 0.15);
      }
    }
  }

  // Two White Square Architectural Planters w/ Lush Sculpted Fiddle-Leaf Fig Trees flanking SKYWALKER piers!
  {
    const planterMat = new THREE.MeshStandardMaterial({ color: '#f2f2ef', roughness: 0.44, metalness: 0.04 });
    const soilMat = new THREE.MeshStandardMaterial({ color: '#3b2e26', roughness: 0.92 });
    const barkMat = new THREE.MeshStandardMaterial({ color: '#5c4636', roughness: 0.86 });

    const figLeafTex = makeTex(256, 256, (g, w, h) => {
      g.clearRect(0, 0, w, h);
      const lg = g.createLinearGradient(0, h, 0, 0);
      lg.addColorStop(0.0, '#1d4721');
      lg.addColorStop(0.5, '#2d6a32');
      lg.addColorStop(1.0, '#448c42');
      g.fillStyle = lg;
      g.beginPath();
      g.moveTo(w * 0.50, h * 0.96);
      g.bezierCurveTo(w * 0.18, h * 0.88, w * 0.14, h * 0.64, w * 0.27, h * 0.48);
      g.bezierCurveTo(w * 0.10, h * 0.30, w * 0.16, h * 0.06, w * 0.50, h * 0.03);
      g.bezierCurveTo(w * 0.84, h * 0.06, w * 0.90, h * 0.30, w * 0.73, h * 0.48);
      g.bezierCurveTo(w * 0.86, h * 0.64, w * 0.82, h * 0.88, w * 0.50, h * 0.96);
      g.closePath();
      g.fill();
      g.strokeStyle = '#92c46c';
      g.lineWidth = 4;
      g.beginPath();
      g.moveTo(w * 0.50, h * 0.95);
      g.lineTo(w * 0.50, h * 0.10);
      g.stroke();
      g.lineWidth = 2.2;
      for (let v = 0; v < 5; v++) {
        const vy = h * (0.24 + v * 0.14);
        const span = w * (v < 2 ? 0.26 : 0.20);
        g.beginPath();
        g.moveTo(w * 0.50, vy + 12);
        g.quadraticCurveTo(w * 0.50 - span * 0.5, vy, w * 0.50 - span, vy - 12);
        g.moveTo(w * 0.50, vy + 12);
        g.quadraticCurveTo(w * 0.50 + span * 0.5, vy, w * 0.50 + span, vy - 12);
        g.stroke();
      }
    }, { alpha: true });

    const figLeafMat = new THREE.MeshStandardMaterial({
      map: figLeafTex,
      alphaTest: 0.45,
      roughness: 0.36,
      metalness: 0.04,
      side: THREE.DoubleSide
    });
    const potGeo = new THREE.CylinderGeometry(0.38, 0.32, 0.58, 4);
    const rimGeo = new THREE.BoxGeometry(0.56, 0.045, 0.56);
    const soilGeo = new THREE.BoxGeometry(0.48, 0.03, 0.48);
    const leafGeo = new THREE.PlaneGeometry(0.35, 0.44, 1, 2);
    const lPos = leafGeo.attributes.position;
    for (let k = 0; k < lPos.count; k++) {
      const ly = lPos.getY(k);
      lPos.setZ(k, -0.042 * (ly - 0.04) * (ly - 0.04) * 4);
    }
    leafGeo.computeVertexNormals();

    const planterSpots = [
      { px: -172.8, pz: -18.65, seed: 5519 },
      { px: -162.2, pz: -18.65, seed: 5591 }
    ];
    for (const ps of planterSpots) {
      placeMesh(galleryG, potGeo, planterMat, ps.px, Y_FLOOR + 0.29, ps.pz, 0, Math.PI * 0.25);
      placeMesh(galleryG, rimGeo, planterMat, ps.px, Y_FLOOR + 0.57, ps.pz);
      placeMesh(galleryG, soilGeo, soilMat, ps.px, Y_FLOOR + 0.55, ps.pz);
      addContactAO(ps.px, ps.pz, 0.86, 0.86);

      const stems = [
        { ox: 0.00, oz: 0.00, h: 1.24, tx: 0.05, tz: -0.04 },
        { ox: -0.07, oz: 0.06, h: 0.98, tx: -0.14, tz: 0.12 },
        { ox: 0.08, oz: -0.05, h: 0.90, tx: 0.14, tz: -0.10 }
      ];
      for (const st of stems) {
        placeMesh(galleryG, new THREE.CylinderGeometry(0.015, 0.028, st.h, 6, 1, true), barkMat, ps.px + st.ox, Y_FLOOR + 0.55 + st.h * 0.5, ps.pz + st.oz, st.tz, 0, -st.tx);
      }
      const randLeaf = seededRand(ps.seed);
      for (let i = 0; i < 36; i++) {
        const tier = i / 36;
        const ang = i * 2.39996;
        const rad = (0.14 + (1 - Math.abs(tier - 0.48)) * 0.36) * (0.85 + randLeaf() * 0.30);
        const ly = Y_FLOOR + 0.98 + tier * 0.96;
        const lx = ps.px + Math.cos(ang) * rad;
        const lz = ps.pz + Math.sin(ang) * rad;
        const tilt = 0.42 + (1 - tier) * 0.58;
        const m = placeMesh(galleryG, leafGeo, figLeafMat, lx, ly, lz, tilt, -ang + Math.PI * 0.5, (randLeaf() - 0.5) * 0.35);
        m.scale.setScalar(0.80 + randLeaf() * 0.42);
      }
    }
  }

  return { group };
}
