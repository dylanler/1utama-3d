// Round-29 Phase 4 AAA Hero Scene: POV-10 — 3F 1UE PJPAC Neon-Purple Arched Gallery Tunnel
// Locked camera: { floor: 4 (y=24.0), x: -152.5, z: 8.5, yaw: 1.027, pitch: 0.01 }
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

  // Helper: position & rotate mesh cleanly via .position.set() / .rotation.set()
  function placeMesh(parent, geo, mat, x, y, z, rx = 0, ry = 0, rz = 0) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (rx || ry || rz) m.rotation.set(rx, ry, rz);
    m.castShadow = false;
    m.receiveShadow = false;
    parent.add(m);
    return m;
  }

  // Root local coordinate frame locked directly to POV-10 camera axis!
  // Camera eye sits at local (0, 1.68, 0) looking along local -Z (pitch +0.01 rad).
  const tunnelG = new THREE.Group();
  tunnelG.name = 'POV10_PJPAC_PurpleArchedTunnel';
  tunnelG.position.set(-152.5, y3F, 8.5);
  tunnelG.rotation.set(0, 1.027, 0);
  group.add(tunnelG);

  // Core calibrated tunnel dimensions (verified 1:1 against turn_121_01695s.jpg!)
  const Z_BULKHEAD_FRONT = -3.05;
  const BULKHEAD_DEPTH = 0.52;
  const Z_VAULT_START = Z_BULKHEAD_FRONT - BULKHEAD_DEPTH; // -3.57
  const Z_VAULT_END = -23.50;
  const VAULT_LEN = Z_VAULT_START - Z_VAULT_END; // 19.93m
  const VAULT_MID_Z = (Z_VAULT_START + Z_VAULT_END) * 0.5;
  const Z_FOYER_END = -31.60;

  const X_ARCH_WALL = -2.14;
  const X_SPINE = 0.08;
  const Y_SPRING = 2.12;
  const Y_CREST = 3.88;
  const ARCH_RX = X_SPINE - X_ARCH_WALL; // 2.22m
  const ARCH_RY = Y_CREST - Y_SPRING;    // 1.76m

  const X_GLASS = 2.88;
  const Y_PURPLE_CEIL = 3.42;
  const Y_SOFFIT_BOT = 2.86;
  const Y_FLOOR = 0.028; // Strictly above y + 0.022 planar Reflector -> zero Z-fighting!

  // =========================================================================
  // 2. HIGH-SUBDIVISION SMOOTH ARCH PROFILE & LOFTED GEOMETRIES
  // =========================================================================
  function buildArchProfile(vertSegs = 4, arcSegs = 36, insetNormal = 0) {
    const pts = [];
    for (let i = 0; i < vertSegs; i++) {
      const t = i / vertSegs;
      const y = Y_FLOOR + (Y_SPRING - Y_FLOOR) * t;
      pts.push({ x: X_ARCH_WALL + insetNormal, y, nx: 1, ny: 0 });
    }
    for (let i = 0; i <= arcSegs; i++) {
      const t = i / arcSegs;
      const th = Math.PI - t * (Math.PI * 0.5);
      const bx = X_SPINE + ARCH_RX * Math.cos(th);
      const by = Y_SPRING + ARCH_RY * Math.sin(th);
      let nx = -Math.cos(th) / ARCH_RX;
      let ny = -Math.sin(th) / ARCH_RY;
      const nl = Math.hypot(nx, ny) || 1;
      nx /= nl;
      ny /= nl;
      pts.push({ x: bx + nx * insetNormal, y: by + ny * insetNormal, nx, ny });
    }
    let totalLen = 0;
    pts[0].s = 0;
    for (let i = 1; i < pts.length; i++) {
      totalLen += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
      pts[i].s = totalLen;
    }
    for (let i = 0; i < pts.length; i++) {
      pts[i].v = pts[i].s / (totalLen || 1);
    }
    return pts;
  }

  // Smooth lofted arch surface with exact analytical inward vertex normals (ZERO facet banding!)
  function createVaultSurfaceGeometry(profile, zStart, zEnd, zSegs = 8) {
    const nP = profile.length;
    const cols = zSegs + 1;
    const positions = new Float32Array(nP * cols * 3);
    const normals = new Float32Array(nP * cols * 3);
    const uvs = new Float32Array(nP * cols * 2);
    const indices = [];

    let vi = 0;
    for (let iz = 0; iz <= zSegs; iz++) {
      const tz = iz / zSegs;
      const z = zStart + (zEnd - zStart) * tz;
      for (let ip = 0; ip < nP; ip++) {
        const p = profile[ip];
        positions[vi * 3] = p.x;
        positions[vi * 3 + 1] = p.y;
        positions[vi * 3 + 2] = z;
        normals[vi * 3] = p.nx;
        normals[vi * 3 + 1] = p.ny;
        normals[vi * 3 + 2] = 0;
        uvs[vi * 2] = tz;
        uvs[vi * 2 + 1] = p.v;
        vi++;
      }
    }
    for (let iz = 0; iz < zSegs; iz++) {
      for (let ip = 0; ip < nP - 1; ip++) {
        const a = iz * nP + ip;
        const b = (iz + 1) * nP + ip;
        const c = iz * nP + (ip + 1);
        const d = (iz + 1) * nP + (ip + 1);
        indices.push(a, b, c, b, d, c);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    return geo;
  }

  // Smooth thin 3-sided rectangular matte-black arch rib geometry along exact curve
  function createSmoothArchRibGeometry(profile, halfW = 0.019, depthN = 0.036) {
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
      const i0x = p0.x + p0.nx * depthN;
      const i0y = p0.y + p0.ny * depthN;
      const i1x = p1.x + p1.nx * depthN;
      const i1y = p1.y + p1.ny * depthN;
      const mnx = (p0.nx + p1.nx) * 0.5;
      const mny = (p0.ny + p1.ny) * 0.5;
      const ml = Math.hypot(mnx, mny) || 1;
      pushQuad(
        i0x, i0y, +halfW,
        i0x, i0y, -halfW,
        i1x, i1y, -halfW,
        i1x, i1y, +halfW,
        mnx / ml, mny / ml, 0
      );
      pushQuad(
        p0.x, p0.y, +halfW,
        i0x, i0y, +halfW,
        i1x, i1y, +halfW,
        p1.x, p1.y, +halfW,
        0, 0, 1
      );
      pushQuad(
        i0x, i0y, -halfW,
        p0.x, p0.y, -halfW,
        p1.x, p1.y, -halfW,
        i1x, i1y, -halfW,
        0, 0, -1
      );
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    return geo;
  }

  // =========================================================================
  // 3. SHARED PROCEDURAL PBR TEXTURES & MATERIALS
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

  // Tactile matte light-grey plaster bulkhead texture (subtle plaster grain + soft vertical lighting falloff)
  const smoothPlasterTex = makeTex(512, 512, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0.00, '#c8c5c0');
    gr.addColorStop(0.50, '#c0bdb8');
    gr.addColorStop(0.88, '#b5b1ac');
    gr.addColorStop(1.00, '#9e9a96'); // subtle wall-base shadow transition
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
    const rand = seededRand(10101);
    for (let i = 0; i < 2800; i++) {
      const x = rand() * w;
      const y = rand() * h;
      const r = 1 + rand() * 3.5;
      g.fillStyle = rand() > 0.5 ? 'rgba(255,252,248,0.038)' : 'rgba(55,52,48,0.038)';
      g.fillRect(x, y, r, r);
    }
  });
  const bulkheadPlasterMat = new THREE.MeshStandardMaterial({
    map: smoothPlasterTex,
    roughness: 0.72,
    metalness: 0.03
  });

  // Smooth butter-shaded plaster arch-mouth reveal texture (soft ambient occlusion toward tunnel depth)
  const archRevealTex = makeTex(512, 512, (g, w, h) => {
    // u = 0 (outer front edge z=-3.05) -> u = 1 (inner tunnel junction z=-3.57)
    const hg = g.createLinearGradient(0, 0, w, 0);
    hg.addColorStop(0.00, '#c4c1bc');
    hg.addColorStop(0.68, '#b5b2ad');
    hg.addColorStop(0.92, '#9a9794');
    hg.addColorStop(1.00, '#787676'); // crisp architectural AO crease meeting inner black arch rib
    g.fillStyle = hg;
    g.fillRect(0, 0, w, h);
    // Warm subtle floor bounce at bottom of reveal (y = h -> v = 0)
    const vg = g.createLinearGradient(0, h, 0, 0);
    vg.addColorStop(0.00, 'rgba(235, 206, 165, 0.28)');
    vg.addColorStop(0.30, 'rgba(235, 206, 165, 0.06)');
    vg.addColorStop(0.75, 'rgba(30, 28, 34, 0.08)');
    vg.addColorStop(1.00, 'rgba(24, 22, 30, 0.22)');
    g.fillStyle = vg;
    g.fillRect(0, 0, w, h);
    const rand = seededRand(20209);
    for (let i = 0; i < 1800; i++) {
      g.fillStyle = rand() > 0.5 ? 'rgba(255,252,246,0.03)' : 'rgba(40,38,36,0.03)';
      g.fillRect(rand() * w, rand() * h, 2, 2);
    }
  });
  const archRevealMat = new THREE.MeshStandardMaterial({
    map: archRevealTex,
    roughness: 0.70,
    metalness: 0.03,
    side: THREE.DoubleSide
  });

  // Tactile Architectural Matte White Gypsum Plaster Soffit Texture (subtle plaster grain, panel joint & violet edge bounce!)
  const whiteSoffitTex = makeTex(512, 512, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0.00, '#e8e6e1');
    gr.addColorStop(0.65, '#dfddd8');
    gr.addColorStop(0.90, '#d8d4de'); // delicate subtle lavender bounce near purple ceiling edge
    gr.addColorStop(1.00, '#cfc9d8');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
    // Fine gypsum troweled plaster mottling
    const rand = seededRand(31415);
    for (let i = 0; i < 3600; i++) {
      const x = rand() * w;
      const y = rand() * h;
      const s = 1 + rand() * 4;
      g.fillStyle = rand() > 0.5 ? 'rgba(255,255,252,0.045)' : 'rgba(90,86,82,0.035)';
      g.fillRect(x, y, s, s);
    }
    // Crisp architectural drywall shadow-gap reveal border near perimeter
    g.strokeStyle = 'rgba(70, 66, 74, 0.14)';
    g.lineWidth = 3;
    g.strokeRect(14, 14, w - 28, h - 28);
  });
  const whiteSoffitMat = new THREE.MeshStandardMaterial({
    map: whiteSoffitTex,
    roughness: 0.66,
    metalness: 0.03
  });
  const whiteTrimMat = new THREE.MeshStandardMaterial({
    color: '#e4e2dd',
    roughness: 0.56,
    metalness: 0.05
  });

  // Shaded Royal-Purple Architectural Column Pier Texture (subtle edge AO & satin paint sheen)
  const purplePierTex = makeTex(256, 512, (g, w, h) => {
    const hg = g.createLinearGradient(0, 0, w, 0);
    hg.addColorStop(0.00, '#4f2a82');
    hg.addColorStop(0.14, '#673ca3');
    hg.addColorStop(0.84, '#6b40a8');
    hg.addColorStop(1.00, '#4a267a');
    g.fillStyle = hg;
    g.fillRect(0, 0, w, h);
    // Top ceiling-junction & bottom floor-baseboard ambient occlusion shading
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
  const redSprinklerMat = new THREE.MeshStandardMaterial({
    color: '#dc2626',
    roughness: 0.30,
    metalness: 0.48
  });

  // Soft radial AO contact-shadow texture (y = Y_FLOOR + 0.004, renderOrder = 4)
  const contactShadowTex = makeTex(128, 128, (g, w, h) => {
    const rad = g.createRadialGradient(w * 0.5, h * 0.5, 4, w * 0.5, h * 0.5, w * 0.48);
    rad.addColorStop(0.00, 'rgba(10, 4, 24, 0.62)');
    rad.addColorStop(0.42, 'rgba(12, 5, 28, 0.34)');
    rad.addColorStop(0.78, 'rgba(12, 5, 28, 0.10)');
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

  // Linear wall-base AO gradient strip texture (soft dark crease hugging wall-floor junctions!)
  const wallBaseAoTex = makeTex(64, 128, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0.00, 'rgba(14, 8, 28, 0.48)');
    gr.addColorStop(0.35, 'rgba(14, 8, 28, 0.18)');
    gr.addColorStop(1.00, 'rgba(14, 8, 28, 0.0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
  }, { alpha: true });
  const wallBaseAoMat = new THREE.MeshBasicMaterial({
    map: wallBaseAoTex,
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2
  });

  function addContactAO(x, z, sx, sz) {
    const m = placeMesh(tunnelG, new THREE.PlaneGeometry(sx, sz), contactShadowMat, x, Y_FLOOR + 0.004, z, -Math.PI * 0.5);
    m.renderOrder = 4;
    return m;
  }

  // =========================================================================
  // 4. SEAMLESS SATIN-GLOSS DEEP VIOLET-INDIGO TERRAZZO FLOOR + BASEBOARD AO
  //    (Softened seamless luxury epoxy-terrazzo — ZERO vertical seam bands!)
  // =========================================================================
  const floorTex = makeTex(1024, 512, (g, w, h) => {
    // Smooth continuous physical lighting reflection profile across corridor width:
    // Left edge: warm golden cove spill -> center: satin royal violet-indigo terrazzo
    // Center-right: luminous lavender ceiling reflection -> right: cool daylight window reflection!
    const bg = g.createLinearGradient(0, 0, w, 0);
    bg.addColorStop(0.00, '#dfd0b8'); // warm floor-cove linear LED reflection
    bg.addColorStop(0.04, '#a690ae');
    bg.addColorStop(0.14, '#604992');
    bg.addColorStop(0.34, '#563f8a');
    bg.addColorStop(0.54, '#6c4eab'); // rich overhead purple lightbox reflection sheen
    bg.addColorStop(0.72, '#7556b4');
    bg.addColorStop(0.84, '#9282c4'); // smooth continuous window daylight specular reflection
    bg.addColorStop(0.93, '#6c529e');
    bg.addColorStop(1.00, '#3a2460'); // dark curb ambient shadow
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    // Soft continuous cool-white daylight reflection ribbon parallel to panoramic windows
    const winRefl = g.createLinearGradient(w * 0.74, 0, w * 0.95, 0);
    winRefl.addColorStop(0.00, 'rgba(220, 232, 255, 0.0)');
    winRefl.addColorStop(0.45, 'rgba(232, 240, 255, 0.24)');
    winRefl.addColorStop(0.82, 'rgba(210, 224, 252, 0.10)');
    winRefl.addColorStop(1.00, 'rgba(0, 0, 0, 0.0)');
    g.fillStyle = winRefl;
    g.fillRect(w * 0.74, 0, w * 0.21, h);

    // Subtle luminous diffused lavender-purple ceiling reflection bands down the glossy aisle
    const ceilRefl = g.createLinearGradient(w * 0.44, 0, w * 0.80, 0);
    ceilRefl.addColorStop(0.0, 'rgba(218, 178, 255, 0.0)');
    ceilRefl.addColorStop(0.5, 'rgba(218, 178, 255, 0.14)');
    ceilRefl.addColorStop(1.0, 'rgba(218, 178, 255, 0.0)');
    g.fillStyle = ceilRefl;
    g.fillRect(w * 0.44, 0, w * 0.36, h);

    // Ultra-fine subtle seamless terrazzo stone micro-speckle (low-contrast luxury polish, ZERO loud polka dots!)
    const rand = seededRand(424242);
    for (let i = 0; i < 9000; i++) {
      const x = rand() * w;
      const y = rand() * h;
      const sz = 1 + rand() * 1.6;
      const pick = rand();
      if (pick < 0.35) g.fillStyle = 'rgba(218, 204, 245, 0.055)';
      else if (pick < 0.72) g.fillStyle = 'rgba(30, 16, 62, 0.065)';
      else g.fillStyle = 'rgba(150, 126, 202, 0.055)';
      g.fillRect(x, y, sz, sz);
    }

    // Barely-perceptible micro hairline transverse terrazzo control joints (ZERO vertical stripes!)
    g.strokeStyle = 'rgba(28, 16, 54, 0.07)';
    g.lineWidth = 1;
    for (let y = 128; y < h; y += 128) {
      g.beginPath();
      g.moveTo(0, y);
      g.lineTo(w, y);
      g.stroke();
    }
  }, { repeatX: 1, repeatY: 3 });

  const floorMat = new THREE.MeshStandardMaterial({
    map: floorTex,
    roughness: 0.16,
    metalness: 0.16,
    envMapIntensity: 1.25
  });
  const mainFloorW = 5.12;
  const mainFloorL = 25.75;
  placeMesh(tunnelG, new THREE.PlaneGeometry(mainFloorW, mainFloorL), floorMat, 0.36, Y_FLOOR, -10.675, -Math.PI * 0.5);

  // Foreground vestibule left floor patch beneath bulkhead & poster wall (matching deep violet satin finish)
  const vestFloorMat = new THREE.MeshStandardMaterial({
    color: '#634d92',
    roughness: 0.18,
    metalness: 0.15,
    envMapIntensity: 1.15
  });
  placeMesh(tunnelG, new THREE.PlaneGeometry(2.46, 5.28), vestFloorMat, -3.39, Y_FLOOR, -0.43, -Math.PI * 0.5);

  // Sleek recessed dark-charcoal architectural baseboard + soft AO shadow crease along left bulkhead wall-floor junction!
  placeMesh(tunnelG, new THREE.BoxGeometry(2.48, 0.075, 0.03), matteBlackMat, -3.38, Y_FLOOR + 0.037, Z_BULKHEAD_FRONT + 0.015);
  const leftBaseAo = placeMesh(tunnelG, new THREE.PlaneGeometry(2.54, 0.36), wallBaseAoMat, -3.36, Y_FLOOR + 0.004, Z_BULKHEAD_FRONT + 0.20, -Math.PI * 0.5);
  leftBaseAo.renderOrder = 4;

  // Sleek deep purple-painted floor skirting curb + subtle inner edge AO along right glass curtain wall
  placeMesh(tunnelG, new THREE.BoxGeometry(0.14, 0.09, mainFloorL), purpleCurbMat, X_GLASS - 0.07, Y_FLOOR + 0.045, -10.675);

  // =========================================================================
  // 5. HIGH-SUBDIVISION SMOOTH CURVED VAULTED TUNNEL WALL + BLACK RIBS +
  //    SINGLE MID-SEAM RIB + WARM FLOOR COVE UPLIGHTS + TRACK SPOTLIGHTS
  // =========================================================================
  // Lifted upper-vault ambient bounce + radiant warm-amber linear floor uplight falloff gradient!
  const vaultDiffuseTex = makeTex(1024, 512, (g, w, h) => {
    const vg = g.createLinearGradient(0, h, 0, 0);
    vg.addColorStop(0.00, '#f8e6c8'); // radiant warm cream-amber directly above recessed floor LED cove
    vg.addColorStop(0.07, '#e5cba4');
    vg.addColorStop(0.20, '#ccb698'); // rich warm-amber linear uplight wash
    vg.addColorStop(0.36, '#b0a396'); // warm taupe reaching mid-seam springline
    vg.addColorStop(0.48, '#9d9694'); // warm glow gently licking past mid-seam onto curve
    vg.addColorStop(0.68, '#87868d'); // lifted luminous neutral matte architectural mid-grey curve!
    vg.addColorStop(0.86, '#74747d'); // soft ambient bounced upper vault (never crushed dark!)
    vg.addColorStop(1.00, '#5e5f68'); // refined architectural shading at track crest
    g.fillStyle = vg;
    g.fillRect(0, 0, w, h);

    // Soft bay-by-bay warm uplight wall-wash scallops peaking cleanly between ribs
    const numBays = 14;
    const bayW = w / numBays;
    for (let i = 0; i < numBays; i++) {
      const cx = (i + 0.5) * bayW;
      const rad = g.createRadialGradient(cx, h * 0.88, 6, cx, h * 0.60, bayW * 1.25);
      rad.addColorStop(0.00, 'rgba(255, 228, 178, 0.28)');
      rad.addColorStop(0.48, 'rgba(248, 212, 160, 0.13)');
      rad.addColorStop(1.00, 'rgba(248, 212, 160, 0.0)');
      g.fillStyle = rad;
      g.fillRect(i * bayW, h * 0.22, bayW, h * 0.78);
    }

    // Subtle cool-lavender ambient bounce along the upper-right vault edge facing the purple lightbox
    const bounce = g.createLinearGradient(0, 0, 0, h * 0.34);
    bounce.addColorStop(0.0, 'rgba(186, 162, 220, 0.12)');
    bounce.addColorStop(1.0, 'rgba(186, 162, 220, 0.0)');
    g.fillStyle = bounce;
    g.fillRect(0, 0, w, h * 0.34);

    // Fine matte architectural plaster/powder-coat micro-grain
    const rand = seededRand(77733);
    for (let i = 0; i < 3600; i++) {
      const x = rand() * w;
      const y = rand() * h;
      g.fillStyle = rand() > 0.5 ? 'rgba(255,250,242,0.03)' : 'rgba(25,25,30,0.032)';
      g.fillRect(x, y, 2, 2);
    }
  });

  // Emissive mask: warm floor-cove glow + gentle ambient lift on upper curve so ribs read crisply!
  const vaultEmissiveTex = makeTex(512, 512, (g, w, h) => {
    const eg = g.createLinearGradient(0, h, 0, 0);
    eg.addColorStop(0.00, '#ffe4b8');
    eg.addColorStop(0.08, '#edc68c');
    eg.addColorStop(0.24, '#b59062');
    eg.addColorStop(0.44, '#66523e');
    eg.addColorStop(0.66, '#302c32');
    eg.addColorStop(1.00, '#22212a'); // subtle lifted ambient bounce on upper vault!
    g.fillStyle = eg;
    g.fillRect(0, 0, w, h);
  });

  const vaultMat = new THREE.MeshStandardMaterial({
    map: vaultDiffuseTex,
    emissive: '#e8c494',
    emissiveMap: vaultEmissiveTex,
    emissiveIntensity: 0.52,
    roughness: 0.64,
    metalness: 0.05,
    side: THREE.DoubleSide
  });

  const smoothProfile = buildArchProfile(4, 36, 0); // 40 smooth segments!
  const vaultGeo = createVaultSurfaceGeometry(smoothProfile, Z_VAULT_START, Z_VAULT_END, 8);
  placeMesh(tunnelG, vaultGeo, vaultMat, 0, 0, 0);

  // Outer light-blocking shell hood above vault so zero stray ceiling glare bleeds in
  placeMesh(tunnelG, new THREE.BoxGeometry(2.45, 0.14, VAULT_LEN + 0.6), bulkheadPlasterMat, -1.05, Y_CREST + 0.12, VAULT_MID_Z);

  // Thin matte-black structural arch ribs (14 smooth continuous 26-segment ribs every 1.48m!)
  const ribProfile = buildArchProfile(2, 24, 0.002);
  const smoothRibGeo = createSmoothArchRibGeometry(ribProfile, 0.019, 0.036);
  for (let i = 0; i < 14; i++) {
    const rz = Z_VAULT_START - 0.08 - i * 1.48;
    if (rz < Z_VAULT_END - 0.05) break;
    placeMesh(tunnelG, smoothRibGeo, matteBlackMat, 0, 0, rz);
  }

  // ONLY ONE horizontal longitudinal matte-black mid-seam rib along springline (y = Y_SPRING)
  placeMesh(tunnelG, new THREE.BoxGeometry(0.044, 0.042, VAULT_LEN), matteBlackMat, X_ARCH_WALL + 0.020, Y_SPRING, VAULT_MID_Z);

  // Slim matte-black upper-right crest terminator trim along tunnel spine
  placeMesh(tunnelG, new THREE.BoxGeometry(0.06, 0.12, VAULT_LEN + 0.10), matteBlackMat, X_SPINE - 0.01, Y_CREST - 0.02, VAULT_MID_Z);

  // Vertical smooth matte-white plaster step closing gap between arch crest (3.88) and purple ceiling (3.42)
  placeMesh(tunnelG, new THREE.BoxGeometry(0.08, Y_CREST - Y_PURPLE_CEIL + 0.12, VAULT_LEN + 0.12), whiteTrimMat, X_SPINE + 0.04, (Y_CREST + Y_PURPLE_CEIL) * 0.5 + 0.02, VAULT_MID_Z);

  // Warm-Amber Recessed Linear Floor Cove Uplight Channel (selective HDR bloom + warm floor spill!)
  placeMesh(tunnelG, new THREE.BoxGeometry(0.11, 0.045, VAULT_LEN + 0.15), deepBlackMat, X_ARCH_WALL + 0.045, Y_FLOOR + 0.015, VAULT_MID_Z);
  const warmCoveLedMat = new THREE.MeshStandardMaterial({
    color: '#fffbf0',
    emissive: '#fff0c4',
    emissiveIntensity: 1.85,
    roughness: 0.16
  });
  placeMesh(tunnelG, new THREE.BoxGeometry(0.058, 0.028, VAULT_LEN + 0.10), warmCoveLedMat, X_ARCH_WALL + 0.040, Y_FLOOR + 0.038, VAULT_MID_Z);

  // Soft golden floor-cove light-spill glow strip along the tunnel base edge
  const coveSpillTex = makeTex(64, 64, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, w, 0);
    gr.addColorStop(0.0, 'rgba(255, 232, 184, 0.42)');
    gr.addColorStop(0.45, 'rgba(245, 212, 158, 0.14)');
    gr.addColorStop(1.0, 'rgba(245, 212, 158, 0.0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
  }, { alpha: true });
  const coveSpillMat = new THREE.MeshBasicMaterial({
    map: coveSpillTex,
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1
  });
  const coveSpill = placeMesh(tunnelG, new THREE.PlaneGeometry(0.55, VAULT_LEN), coveSpillMat, X_ARCH_WALL + 0.34, Y_FLOOR + 0.005, VAULT_MID_Z, -Math.PI * 0.5);
  coveSpill.renderOrder = 3;

  // One sleek vertical glowing theatre show poster inside the left vaulted tunnel wall (Bay 3, matching photo!)
  const innerShowTex = makeTex(256, 384, (g, w, h) => {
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
    g.fillStyle = '#120624';
    g.beginPath();
    g.ellipse(w * 0.54, h * 0.34, 24, 30, 0, 0, Math.PI * 2);
    g.fill();
    g.beginPath();
    g.moveTo(w * 0.25, h * 0.78);
    g.quadraticCurveTo(w * 0.52, h * 0.40, w * 0.82, h * 0.78);
    g.closePath();
    g.fill();
    g.fillStyle = '#fdf4ff';
    g.textAlign = 'center';
    g.font = '900 28px Georgia, serif';
    g.fillText('PJPAC LIVE', w * 0.5, h * 0.84);
    g.fillStyle = '#f0abfc';
    g.font = '700 14px Arial, sans-serif';
    g.fillText('NERO EVENT SPACE', w * 0.5, h * 0.92);
  });
  const innerShowMat = new THREE.MeshStandardMaterial({
    map: innerShowTex,
    emissive: '#c084fc',
    emissiveMap: innerShowTex,
    emissiveIntensity: 0.36,
    roughness: 0.24
  });
  placeMesh(tunnelG, new THREE.BoxGeometry(0.03, 1.24, 0.82), deepBlackMat, X_ARCH_WALL + 0.022, 1.28, -7.12);
  placeMesh(tunnelG, new THREE.PlaneGeometry(0.76, 1.18), innerShowMat, X_ARCH_WALL + 0.040, 1.28, -7.12, 0, Math.PI * 0.5);

  // Continuous row of Black Theatrical Track Spotlights along Upper-Right Arch Crest!
  placeMesh(tunnelG, new THREE.BoxGeometry(0.055, 0.045, VAULT_LEN - 0.3), deepBlackMat, X_SPINE - 0.10, Y_CREST - 0.14, VAULT_MID_Z);
  const spotHoodGeo = new THREE.CylinderGeometry(0.038, 0.044, 0.155, 7, 1, true);
  const spotStemGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.085, 5, 1, true);
  const spotLensGeo = new THREE.CircleGeometry(0.036, 7);
  const spotLensMat = new THREE.MeshStandardMaterial({
    color: '#fffbeb',
    emissive: '#ffefc2',
    emissiveIntensity: 1.65,
    roughness: 0.15
  });
  for (let i = 0; i < 15; i++) {
    const sz = Z_VAULT_START - 0.28 - i * 1.32;
    if (sz < Z_VAULT_END + 0.3) break;
    const spotG = new THREE.Group();
    spotG.position.set(X_SPINE - 0.11, Y_CREST - 0.21, sz);
    spotG.rotation.set(0.14, 0, -0.78);
    placeMesh(spotG, spotStemGeo, deepBlackMat, 0, 0.06, 0);
    placeMesh(spotG, spotHoodGeo, matteBlackMat, 0, -0.02, 0);
    placeMesh(spotG, spotLensGeo, spotLensMat, 0, -0.099, 0, Math.PI * 0.5);
    tunnelG.add(spotG);
  }
  // Small crisp white architectural emergency fixture tucked at upper-right arch mouth (matching photo!)
  placeMesh(tunnelG, new THREE.BoxGeometry(0.18, 0.14, 0.14), whiteTrimMat, X_SPINE - 0.22, Y_CREST - 0.22, Z_VAULT_START - 0.16);
  placeMesh(tunnelG, new THREE.CircleGeometry(0.032, 8), spotLensMat, X_SPINE - 0.22, Y_CREST - 0.22, Z_VAULT_START - 0.088);

  // =========================================================================
  // 6. FLUSH SMOOTH MATTE LIGHT-GREY FOREGROUND ARCH MOUTH BULKHEAD +
  //    BUTTER-SMOOTH 56-SEGMENT ANALYTICAL-NORMAL PLASTER ARCH REVEAL LINER!
  // =========================================================================
  {
    const bShape = new THREE.Shape();
    bShape.moveTo(-4.60, Y_FLOOR);
    bShape.lineTo(X_ARCH_WALL, Y_FLOOR);
    bShape.lineTo(X_ARCH_WALL, Y_SPRING);
    const arcN = 48;
    for (let i = 1; i <= arcN; i++) {
      const th = Math.PI - (i / arcN) * (Math.PI * 0.5);
      bShape.lineTo(X_SPINE + ARCH_RX * Math.cos(th), Y_SPRING + ARCH_RY * Math.sin(th));
    }
    bShape.lineTo(X_SPINE + 0.04, Y_CREST);
    bShape.lineTo(X_SPINE + 0.04, 4.72);
    bShape.lineTo(-4.60, 4.72);
    bShape.closePath();

    const bulkheadGeo = new THREE.ExtrudeGeometry(bShape, {
      depth: BULKHEAD_DEPTH,
      bevelEnabled: false,
      curveSegments: 48
    });
    placeMesh(tunnelG, bulkheadGeo, bulkheadPlasterMat, 0, 0, Z_VAULT_START);

    // 56-segment smooth-normal lofted plaster reveal sleeve lining the arch mouth (ZERO facet banding!)
    const revealProfile = buildArchProfile(4, 52, 0.005);
    const revealGeo = createVaultSurfaceGeometry(revealProfile, Z_BULKHEAD_FRONT, Z_VAULT_START, 2);
    placeMesh(tunnelG, revealGeo, archRevealMat, 0, 0, 0);

    // Left vestibule return wall & upper vestibule soffit enclosing space cleanly behind camera
    placeMesh(tunnelG, new THREE.BoxGeometry(0.18, 4.70, 5.40), bulkheadPlasterMat, -4.55, 2.38, -0.35);
    placeMesh(tunnelG, new THREE.BoxGeometry(4.80, 0.16, 5.40), whiteTrimMat, -2.25, 4.62, -0.35);
  }

  // =========================================================================
  // 7. LEFT COLUMN OF 4 SLEEK FRAMELESS ACRYLIC THEATRE POSTERS +
  //    BRUSHED-SILVER VERTICAL 4-ICON RESTROOM PLAQUE (z = -3.004)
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

  function addFramelessAcrylicPoster(tex, x, y, w, h) {
    const zFace = Z_BULKHEAD_FRONT + 0.042;
    placeMesh(tunnelG, new THREE.BoxGeometry(w + 0.075, h + 0.075, 0.008), acrylicBackingMat, x, y, zFace - 0.008);
    const pMat = new THREE.MeshStandardMaterial({
      map: tex,
      roughness: 0.30,
      metalness: 0.04
    });
    placeMesh(tunnelG, new THREE.PlaneGeometry(w, h), pMat, x, y, zFace);
    const sx = w * 0.5 + 0.018;
    const sy = h * 0.5 + 0.018;
    for (const dx of [-sx, sx]) {
      for (const dy of [-sy, sy]) {
        placeMesh(tunnelG, standoffGeo, brushedSilverMat, x + dx, y + dy, zFace - 0.018, Math.PI * 0.5);
      }
    }
  }

  // Poster 1 (Top): Moody Emerald Forest Botanical Drama ("MOIFO")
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
    for (let i = 0; i < 95; i++) {
      const lx = rand() * w;
      const ly = rand() * h * 0.88;
      const rx = 18 + rand() * 44;
      const ry = 8 + rand() * 18;
      const ang = (rand() - 0.5) * 2.2;
      g.save();
      g.translate(lx, ly);
      g.rotate(ang);
      g.fillStyle = rand() > 0.45
        ? `rgba(${34 + Math.floor(rand() * 40)}, ${82 + Math.floor(rand() * 55)}, ${28 + Math.floor(rand() * 25)}, ${0.38 + rand() * 0.35})`
        : `rgba(175, 224, 128, ${0.14 + rand() * 0.22})`;
      g.beginPath();
      g.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }
    g.fillStyle = 'rgba(12, 24, 14, 0.72)';
    g.beginPath();
    g.ellipse(w * 0.48, h * 0.24, 34, 42, -0.1, 0, Math.PI * 2);
    g.fill();
    g.beginPath();
    g.moveTo(w * 0.28, h * 0.62);
    g.quadraticCurveTo(w * 0.46, h * 0.32, w * 0.66, h * 0.65);
    g.closePath();
    g.fill();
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

  // Poster 2 (2nd): High-Contrast Crimson-Red, Monochrome Portrait & Crisp White Editorial Poster
  const poster2Tex = makeTex(512, 768, (g, w, h) => {
    g.fillStyle = '#f2f0ec';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#b91c1c';
    g.fillRect(0, 0, w * 0.56, h * 0.60);
    g.fillStyle = 'rgba(255,255,255,0.12)';
    g.fillRect(0, h * 0.18, w * 0.56, 2);
    g.fillRect(0, h * 0.36, w * 0.56, 2);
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
    g.font = '600 16px Arial, sans-serif';
    g.fillStyle = '#fee2e2';
    g.fillText('NERO EVENT SPACE', 26, 336);
    g.fillText('8:00 PM  •  RM 68', 26, 366);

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
    g.fillStyle = '#d4d4d8';
    g.beginPath();
    g.ellipse(w * 0.75, h * 0.22, 30, 42, -0.05, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#18181b';
    g.beginPath();
    g.moveTo(w * 0.58, h * 0.60);
    g.quadraticCurveTo(w * 0.78, h * 0.34, w * 0.98, h * 0.60);
    g.closePath();
    g.fill();

    g.fillStyle = '#18181b';
    g.font = '800 22px Arial, sans-serif';
    g.fillText('SHOWTIMES & PROGRAMME', 28, h * 0.66);
    g.fillStyle = '#52525b';
    g.font = '600 15px Arial, sans-serif';
    for (let r = 0; r < 5; r++) {
      g.fillText(`0${r + 1}  •  STAGE 1 / NERO HALL`, 28, h * 0.70 + r * 26);
      g.fillText(`APR ${14 + r}  •  20:00`, w * 0.62, h * 0.70 + r * 26);
    }
    g.fillStyle = '#111217';
    g.fillRect(0, h * 0.90, w, h * 0.10);
    g.fillStyle = '#f8fafc';
    g.textAlign = 'center';
    g.font = '800 19px Arial, sans-serif';
    g.fillText('PJPAC  •  1 UTAMA SHOPPING CENTRE', w * 0.5, h * 0.955);
  });

  // Poster 3 (3rd, landscape): Opulent Crimson & Gold Chinese Heritage Concert Poster
  const poster3Tex = makeTex(768, 512, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0.0, '#6e1118');
    bg.addColorStop(0.55, '#4c0a10');
    bg.addColorStop(1.0, '#1f0507');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    const cx = w * 0.33;
    const cy = h * 0.43;
    const halo = g.createRadialGradient(cx, cy, 18, cx, cy, 185);
    halo.addColorStop(0.0, 'rgba(253, 224, 71, 0.55)');
    halo.addColorStop(0.55, 'rgba(217, 119, 6, 0.25)');
    halo.addColorStop(1.0, 'rgba(76, 10, 16, 0.0)');
    g.fillStyle = halo;
    g.fillRect(0, 0, w * 0.7, h);

    g.strokeStyle = '#eab308';
    g.lineWidth = 7;
    g.beginPath();
    g.arc(cx, cy, 116, 0, Math.PI * 2);
    g.stroke();
    g.lineWidth = 3;
    g.beginPath();
    g.arc(cx, cy, 100, 0, Math.PI * 2);
    g.stroke();
    g.strokeStyle = '#fde047';
    g.lineWidth = 5;
    for (let k = -2; k <= 2; k++) {
      g.beginPath();
      g.moveTo(cx - 70, cy + k * 27);
      g.lineTo(cx + 70, cy + k * 27);
      g.stroke();
      g.beginPath();
      g.moveTo(cx + k * 27, cy - 70);
      g.lineTo(cx + k * 27, cy + 70);
      g.stroke();
    }

    // Painterly warmly-lit portrait of concert maestro on the right half
    const px = w * 0.75;
    const py = h * 0.43;
    const rim = g.createRadialGradient(px, py + 20, 20, px, py + 20, 165);
    rim.addColorStop(0.0, 'rgba(255, 200, 120, 0.28)');
    rim.addColorStop(1.0, 'rgba(31, 5, 7, 0.0)');
    g.fillStyle = rim;
    g.fillRect(w * 0.50, 0, w * 0.50, h);
    g.fillStyle = '#181316';
    g.beginPath();
    g.ellipse(px, h * 0.88, 124, 140, 0, Math.PI, Math.PI * 2);
    g.fill();
    g.fillStyle = '#ece8e1';
    g.beginPath();
    g.moveTo(px - 24, h * 0.64);
    g.lineTo(px + 24, h * 0.64);
    g.lineTo(px, h * 0.77);
    g.closePath();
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
    g.strokeStyle = '#27272a';
    g.lineWidth = 3.5;
    g.strokeRect(px - 36, py - 10, 28, 18);
    g.strokeRect(px + 8, py - 10, 28, 18);
    g.beginPath();
    g.moveTo(px - 8, py - 2);
    g.lineTo(px + 8, py - 2);
    g.stroke();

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

  // Poster 4 (Bottom): Iconic Black-and-Gold "THE WORLD BALLET TRIAL" (refined painterly chiaroscuro dancer!)
  const poster4Tex = makeTex(512, 640, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0.0, '#0a090c');
    bg.addColorStop(0.45, '#181512');
    bg.addColorStop(1.0, '#070608');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    // Atmospheric stage haze & warm spotlight cone illuminating ballet dancer
    const beam = g.createRadialGradient(w * 0.58, h * 0.68, 12, w * 0.56, h * 0.68, 220);
    beam.addColorStop(0.0, 'rgba(232, 206, 152, 0.36)');
    beam.addColorStop(0.48, 'rgba(158, 124, 68, 0.14)');
    beam.addColorStop(1.0, 'rgba(7, 6, 8, 0.0)');
    g.fillStyle = beam;
    g.fillRect(0, 0, w, h);

    // Painterly sculpted chiaroscuro classical ballet dancer silhouette (backlit rim photography!)
    const dx = w * 0.56;
    const dy = h * 0.65;
    // Softly shaded muscular back/shoulders with subtle gold rim highlight on upper shoulder contour
    const rimStroke = g.createLinearGradient(dx - 80, dy - 30, dx + 80, dy + 110);
    rimStroke.addColorStop(0.0, '#f3e1c0');
    rimStroke.addColorStop(0.5, '#a88c66');
    rimStroke.addColorStop(1.0, '#2a221a');

    // Graceful curved left & right ballet arms tapering naturally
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

    // Anatomical V-tapered dancer torso in deep dramatic chiaroscuro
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

    // Subtle neck & poised slightly-turned shadowed profile head
    g.fillStyle = '#4e3e2c';
    g.fillRect(dx - 11, dy - 22, 22, 28);
    const headGrad = g.createRadialGradient(dx - 10, dy - 48, 3, dx, dy - 42, 32);
    headGrad.addColorStop(0.0, '#e8d7bc');
    headGrad.addColorStop(0.45, '#7c6448');
    headGrad.addColorStop(1.0, '#161310');
    g.fillStyle = headGrad;
    g.beginPath();
    g.ellipse(dx, dy - 42, 23, 30, -0.10, 0, Math.PI * 2);
    g.fill();

    // Brushed metallic-gold stacked serif uppercase title in upper-left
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
    g.fillStyle = '#e7dcc8';
    g.font = '600 16px Arial, sans-serif';
    g.fillText('MALAYSIA EDITION  •  2025', 32, 296);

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

  addFramelessAcrylicPoster(poster1Tex, -2.93, 3.00, 0.56, 0.82);
  addFramelessAcrylicPoster(poster2Tex, -2.93, 1.99, 0.56, 0.84);
  addFramelessAcrylicPoster(poster3Tex, -2.94, 1.15, 0.72, 0.46);
  addFramelessAcrylicPoster(poster4Tex, -2.93, 0.42, 0.56, 0.72);

  // Brushed-Silver Vertical 4-Icon Restroom Plaque (Male / Female / Wheelchair / Left Arrow)
  const wcPlaqueTex = makeTex(256, 640, (g, w, h) => {
    const mg = g.createLinearGradient(0, 0, w, h);
    mg.addColorStop(0.0, '#bbb7af');
    mg.addColorStop(0.42, '#a9a59d');
    mg.addColorStop(0.75, '#9b978f');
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

    // Male pictogram
    g.beginPath();
    g.arc(cx, 54, 17, 0, Math.PI * 2);
    g.fill();
    g.beginPath();
    g.roundRect(cx - 26, 78, 52, 54, 12);
    g.fill();
    g.fillRect(cx - 18, 124, 15, 50);
    g.fillRect(cx + 3, 124, 15, 50);

    // Female pictogram
    g.beginPath();
    g.arc(cx, 206, 17, 0, Math.PI * 2);
    g.fill();
    g.beginPath();
    g.moveTo(cx - 18, 230);
    g.lineTo(cx + 18, 230);
    g.lineTo(cx + 34, 294);
    g.lineTo(cx - 34, 294);
    g.closePath();
    g.fill();
    g.fillRect(cx - 15, 292, 12, 36);
    g.fillRect(cx + 3, 292, 12, 36);

    // Wheelchair pictogram
    g.beginPath();
    g.arc(cx - 4, 366, 14, 0, Math.PI * 2);
    g.fill();
    g.lineWidth = 11;
    g.lineCap = 'round';
    g.lineJoin = 'round';
    g.beginPath();
    g.moveTo(cx - 6, 386);
    g.lineTo(cx - 6, 426);
    g.lineTo(cx + 28, 426);
    g.lineTo(cx + 38, 458);
    g.stroke();
    g.lineWidth = 9;
    g.beginPath();
    g.arc(cx - 8, 444, 26, 0.35, Math.PI * 1.65);
    g.stroke();

    // Bold Left Arrow (←)
    g.lineWidth = 13;
    g.beginPath();
    g.moveTo(cx + 42, 558);
    g.lineTo(cx - 34, 558);
    g.stroke();
    g.beginPath();
    g.moveTo(cx - 10, 530);
    g.lineTo(cx - 38, 558);
    g.lineTo(cx - 10, 586);
    g.stroke();
  });
  const wcPlaqueMat = new THREE.MeshStandardMaterial({
    map: wcPlaqueTex,
    roughness: 0.32,
    metalness: 0.64
  });
  placeMesh(
    tunnelG,
    new THREE.BoxGeometry(0.24, 0.64, 0.016),
    [brushedSilverMat, brushedSilverMat, brushedSilverMat, brushedSilverMat, wcPlaqueMat, brushedSilverMat],
    -2.34,
    1.50,
    Z_BULKHEAD_FRONT + 0.022
  );

  // =========================================================================
  // 8. DROPPED TEXTURED WHITE FOREGROUND-RIGHT SOFFIT BULKHEAD + FIRE SPRINKLER
  //    STUB + FLUSH CYAN-GREEN '← KELUAR' + GLOWING LAVENDER CEILING LIGHTBOX
  // =========================================================================
  placeMesh(tunnelG, new THREE.BoxGeometry(2.66, 1.86, 2.55), whiteSoffitMat, 1.41, 3.79, -2.375);
  // Crisp thin architectural corner shadow-reveal bead along bottom front/rear edge of white soffit
  placeMesh(tunnelG, new THREE.BoxGeometry(2.68, 0.024, 0.024), lightGreyMullionMat, 1.41, Y_SOFFIT_BOT + 0.012, -3.65);
  // Subtle recessed architectural downlight trim bezel on foreground white soffit underside
  placeMesh(tunnelG, new THREE.CylinderGeometry(0.085, 0.085, 0.016, 12), lightGreyMullionMat, 1.18, Y_SOFFIT_BOT - 0.005, -2.95);
  placeMesh(tunnelG, new THREE.CircleGeometry(0.064, 10), spotLensMat, 1.18, Y_SOFFIT_BOT - 0.014, -2.95, Math.PI * 0.5);

  // Realistic 3D ceiling fire sprinkler stub + chrome escutcheon collar & crimson deflector on soffit corner!
  {
    const sx = 2.66;
    const sz = -3.48;
    // Escutcheon ceiling plate
    placeMesh(tunnelG, new THREE.CylinderGeometry(0.042, 0.046, 0.014, 10), brushedSilverMat, sx, Y_SOFFIT_BOT - 0.007, sz);
    // Vertical stub pipe + red glass bulb/deflector cage
    placeMesh(tunnelG, new THREE.CylinderGeometry(0.012, 0.012, 0.055, 7, 1, true), brushedSilverMat, sx, Y_SOFFIT_BOT - 0.036, sz);
    placeMesh(tunnelG, new THREE.CylinderGeometry(0.024, 0.016, 0.022, 8), redSprinklerMat, sx, Y_SOFFIT_BOT - 0.068, sz);
    // Side corner red fire-alarm sensor stub on outer right edge (exact photo detail!)
    placeMesh(tunnelG, new THREE.CylinderGeometry(0.018, 0.022, 0.075, 7), redSprinklerMat, 2.77, Y_SOFFIT_BOT + 0.03, -3.28, 0, 0, Math.PI * 0.5);
  }

  // Flush-mounted glowing cyan-green '← KELUAR' box DIRECTLY under white soffit (safe margins, crisp glow!)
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

    // Bold pure-white left arrow + crisp KELUAR with generous right breathing margin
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
    emissiveIntensity: 1.55,
    roughness: 0.16
  });
  const keluarX = 2.38;
  const keluarZ = -3.48;
  placeMesh(tunnelG, new THREE.BoxGeometry(0.86, 0.036, 0.11), whiteTrimMat, keluarX, Y_SOFFIT_BOT - 0.018, keluarZ);
  placeMesh(
    tunnelG,
    new THREE.BoxGeometry(0.84, 0.27, 0.085),
    [whiteTrimMat, whiteTrimMat, whiteTrimMat, whiteTrimMat, keluarFaceMat, keluarFaceMat],
    keluarX,
    Y_SOFFIT_BOT - 0.171,
    keluarZ
  );

  // Glowing Translucent Lavender-Purple Gridded LED Ceiling Lightbox (z = -3.65 .. -23.50)
  const purpleDiffuserTex = makeTex(512, 512, (g, w, h) => {
    const base = g.createLinearGradient(0, 0, w, 0);
    base.addColorStop(0.0, '#be87ff');
    base.addColorStop(0.5, '#ad68ff');
    base.addColorStop(1.0, '#9e56fa');
    g.fillStyle = base;
    g.fillRect(0, 0, w, h);
    const cols = 3;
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
  }, { repeatX: 1, repeatY: 4.5 });

  const purpleLightboxMat = new THREE.MeshStandardMaterial({
    map: purpleDiffuserTex,
    emissive: '#bf82ff',
    emissiveMap: purpleDiffuserTex,
    emissiveIntensity: 1.48,
    roughness: 0.20,
    side: THREE.DoubleSide
  });
  const purpleW = X_GLASS - X_SPINE; // 2.80m
  const purpleLenAbs = Math.abs(Z_VAULT_END - (-3.65));
  const purpleMidZ = (-3.65 + Z_VAULT_END) * 0.5;
  const purpleMidX = (X_SPINE + X_GLASS) * 0.5;

  placeMesh(tunnelG, new THREE.PlaneGeometry(purpleW, purpleLenAbs), purpleLightboxMat, purpleMidX, Y_PURPLE_CEIL, purpleMidZ, Math.PI * 0.5);
  placeMesh(tunnelG, new THREE.BoxGeometry(purpleW + 0.10, 0.10, purpleLenAbs + 0.10), whiteTrimMat, purpleMidX, Y_PURPLE_CEIL + 0.10, purpleMidZ);

  // TRUE 3D LIGHT-GREY ALUMINUM GRID MULLIONS proud 2.4cm below glowing purple diffuser
  for (let i = 0; i <= 3; i++) {
    const mx = X_SPINE + 0.04 + (purpleW - 0.08) * (i / 3);
    placeMesh(tunnelG, new THREE.BoxGeometry(0.068, 0.042, purpleLenAbs), lightGreyMullionMat, mx, Y_PURPLE_CEIL - 0.022, purpleMidZ);
  }
  const crossMullionGeo = new THREE.BoxGeometry(purpleW, 0.038, 0.056);
  for (let mz = -3.72; mz >= Z_VAULT_END + 0.1; mz -= 1.12) {
    placeMesh(tunnelG, crossMullionGeo, lightGreyMullionMat, purpleMidX, Y_PURPLE_CEIL - 0.020, mz);
  }

  // =========================================================================
  // 9. OPEN WARM-LIT THEATRE FOYER / BAR AT FAR TUNNEL END (z = -23.5..-31.6)
  // =========================================================================
  {
    const foyerLen = Z_VAULT_END - Z_FOYER_END; // 8.10m
    const foyerMidZ = (Z_VAULT_END + Z_FOYER_END) * 0.5;
    const foyerFloorMat = new THREE.MeshStandardMaterial({ color: '#453852', roughness: 0.28, metalness: 0.12 });
    const foyerTimberMat = new THREE.MeshStandardMaterial({ color: '#5c3f2b', roughness: 0.54, metalness: 0.08 });
    const warmFoyerWallMat = new THREE.MeshStandardMaterial({
      color: '#bfa584',
      emissive: '#a8753e',
      emissiveIntensity: 0.30,
      roughness: 0.58
    });
    const darkFoyerMat = new THREE.MeshStandardMaterial({ color: '#1e1c24', roughness: 0.46, metalness: 0.22 });
    const warmBarGlowMat = new THREE.MeshStandardMaterial({
      color: '#fff3d6',
      emissive: '#ffcf78',
      emissiveIntensity: 1.55,
      roughness: 0.18
    });
    const cyanBarScreenMat = new THREE.MeshStandardMaterial({
      color: '#bae6fd',
      emissive: '#38bdf8',
      emissiveIntensity: 1.50,
      roughness: 0.16
    });

    placeMesh(tunnelG, new THREE.PlaneGeometry(7.2, foyerLen + 0.4), foyerFloorMat, 0.45, Y_FLOOR, foyerMidZ, -Math.PI * 0.5);
    placeMesh(tunnelG, new THREE.PlaneGeometry(7.2, foyerLen + 0.4), darkFoyerMat, 0.45, 3.62, foyerMidZ, Math.PI * 0.5);
    placeMesh(tunnelG, new THREE.BoxGeometry(7.2, 3.70, 0.24), darkFoyerMat, 0.45, 1.88, Z_FOYER_END);
    placeMesh(tunnelG, new THREE.BoxGeometry(0.28, 3.70, foyerLen), bulkheadPlasterMat, -2.55, 1.88, foyerMidZ);
    placeMesh(tunnelG, new THREE.BoxGeometry(0.28, 3.70, foyerLen), darkFoyerMat, 3.55, 1.88, foyerMidZ);

    // Clean matte-grey exit pier terminating left arch smoothly into theatre foyer
    placeMesh(tunnelG, new THREE.BoxGeometry(0.45, 3.85, 0.55), bulkheadPlasterMat, -2.35, 1.95, Z_VAULT_END - 0.25);

    // Atmospheric Dark-Timber & Warm-Lit Theatre Refreshment Bar Counter
    const barZ = -28.0;
    placeMesh(tunnelG, new THREE.BoxGeometry(3.10, 1.04, 0.68), darkFoyerMat, 0.20, Y_FLOOR + 0.52, barZ);
    placeMesh(tunnelG, new THREE.BoxGeometry(3.22, 0.08, 0.80), foyerTimberMat, 0.20, Y_FLOOR + 1.08, barZ);
    placeMesh(tunnelG, new THREE.BoxGeometry(3.00, 0.045, 0.04), warmBarGlowMat, 0.20, Y_FLOOR + 0.96, barZ + 0.36);

    // Overhead dark bar canopy valance + 3 glowing warm amber pendant globes
    placeMesh(tunnelG, new THREE.BoxGeometry(3.50, 0.42, 1.15), darkFoyerMat, 0.20, 3.12, barZ);
    const pendantCordGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.56, 5, 1, true);
    const pendantBulbGeo = new THREE.SphereGeometry(0.095, 8, 6);
    for (const px of [-0.82, 0.20, 1.22]) {
      placeMesh(tunnelG, pendantCordGeo, deepBlackMat, px, 2.66, barZ + 0.15);
      placeMesh(tunnelG, pendantBulbGeo, warmBarGlowMat, px, 2.34, barZ + 0.15);
    }

    // Backlit golden bar shelving niche + glowing cyan digital menu screen at exact vanishing point!
    placeMesh(tunnelG, new THREE.BoxGeometry(3.30, 2.15, 0.14), warmBarGlowMat, 0.20, 1.82, -30.50);
    for (const sy of [1.22, 1.72, 2.22]) {
      placeMesh(tunnelG, new THREE.BoxGeometry(3.26, 0.06, 0.28), darkFoyerMat, 0.20, sy, -30.34);
    }
    placeMesh(tunnelG, new THREE.BoxGeometry(0.84, 0.46, 0.06), cyanBarScreenMat, 0.32, 1.62, -29.85);

    // 4 slender barstools lined cleanly along counter front
    const stoolSeatGeo = new THREE.CylinderGeometry(0.18, 0.16, 0.06, 7);
    const stoolLegGeo = new THREE.CylinderGeometry(0.024, 0.030, 0.74, 6, 1, true);
    for (let s = 0; s < 4; s++) {
      const sx = -0.82 + s * 0.68;
      placeMesh(tunnelG, stoolSeatGeo, foyerTimberMat, sx, Y_FLOOR + 0.76, barZ + 0.62);
      placeMesh(tunnelG, stoolLegGeo, brushedSilverMat, sx, Y_FLOOR + 0.38, barZ + 0.62);
    }

    // Right foyer warm-lit theatre arcade bays & glowing recessed ceiling downlights
    for (let bz = -24.8; bz >= -30.2; bz -= 2.4) {
      placeMesh(tunnelG, new THREE.BoxGeometry(0.24, 3.60, 0.28), deepBlackMat, 3.22, 1.82, bz);
      placeMesh(tunnelG, new THREE.PlaneGeometry(1.75, 2.85), warmFoyerWallMat, 3.38, 1.65, bz - 1.2, 0, -Math.PI * 0.5);
      placeMesh(tunnelG, new THREE.CircleGeometry(0.14, 8), warmBarGlowMat, 0.35, 3.58, bz, Math.PI * 0.5);
      placeMesh(tunnelG, new THREE.CircleGeometry(0.14, 8), warmBarGlowMat, 2.10, 3.58, bz, Math.PI * 0.5);
    }
    placeMesh(tunnelG, new THREE.BoxGeometry(0.10, 2.55, 0.10), warmBarGlowMat, -1.95, 1.56, Z_VAULT_END - 0.60);
    placeMesh(tunnelG, new THREE.CylinderGeometry(0.36, 0.36, 0.04, 8), foyerTimberMat, 2.15, Y_FLOOR + 0.74, -25.8);
    placeMesh(tunnelG, new THREE.CylinderGeometry(0.04, 0.05, 0.72, 6, 1, true), deepBlackMat, 2.15, Y_FLOOR + 0.36, -25.8);
  }

  // =========================================================================
  // 10. PLUSH ROUNDED YELLOW & CORAL-ORANGE OTTOMAN BENCHES W/ CRISP 3D
  //     CUSHION PIPING & WOVEN FABRIC ROUGHNESS + PURPLE PIERS + WHITE
  //     FIDDLE-LEAF FIG PLANTER (ZERO blocky seated mannequins!)
  // =========================================================================
  function makeUpholsteryMat(hexBase, hexDark, hexLight, seed) {
    const tex = makeTex(256, 256, (g, w, h) => {
      // Soft pillowy radial crown shading + warm woven textile base
      g.fillStyle = hexBase;
      g.fillRect(0, 0, w, h);
      const sheen = g.createRadialGradient(w * 0.5, h * 0.5, 12, w * 0.5, h * 0.5, w * 0.58);
      sheen.addColorStop(0.0, hexLight);
      sheen.addColorStop(0.65, hexBase);
      sheen.addColorStop(1.0, hexDark);
      g.fillStyle = sheen;
      g.fillRect(0, 0, w, h);

      // Rich woven linen / boucle cross-hatch fabric micro-grain
      const rand = seededRand(seed);
      for (let y = 0; y < h; y += 3) {
        g.fillStyle = y % 6 === 0 ? 'rgba(255,255,255,0.085)' : 'rgba(25,14,8,0.075)';
        g.fillRect(0, y, w, 1.4);
      }
      for (let x = 0; x < w; x += 3) {
        g.fillStyle = x % 6 === 0 ? 'rgba(255,255,255,0.065)' : 'rgba(25,14,8,0.065)';
        g.fillRect(x, 0, 1.4, h);
      }
      for (let i = 0; i < 1200; i++) {
        g.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.06)' : 'rgba(18,10,4,0.06)';
        g.fillRect(rand() * w, rand() * h, 2, 2);
      }
      // Subtle tailored stitched seam hairline inset around cushion face
      g.strokeStyle = 'rgba(28, 16, 8, 0.18)';
      g.lineWidth = 2;
      g.strokeRect(18, 18, w - 36, h - 36);
    }, { repeatX: 1, repeatY: 1 });
    return new THREE.MeshStandardMaterial({ map: tex, roughness: 0.88, metalness: 0.02 });
  }

  const yellowUpholMat = makeUpholsteryMat('#eccb26', '#cfa916', '#f7df54', 901);
  const yellowPipeMat = new THREE.MeshStandardMaterial({ color: '#c49f12', roughness: 0.82 });
  const coralOrangeMat = makeUpholsteryMat('#e56638', '#bf4a22', '#f28258', 902);
  const coralPipeMat = new THREE.MeshStandardMaterial({ color: '#b5431c', roughness: 0.82 });
  const apricotBenchMat = makeUpholsteryMat('#e59568', '#c47246', '#f2ae86', 903);
  const apricotPipeMat = new THREE.MeshStandardMaterial({ color: '#b8683e', roughness: 0.82 });

  function createRoundedOttomanGeo(w = 0.64, len = 1.16, r = 0.11, coreH = 0.125, bevel = 0.044) {
    const hw = w * 0.5 - bevel;
    const hl = len * 0.5 - bevel;
    const cr = Math.min(r, hw * 0.8, hl * 0.8);
    const sh = new THREE.Shape();
    sh.moveTo(-hw + cr, -hl);
    sh.lineTo(hw - cr, -hl);
    sh.quadraticCurveTo(hw, -hl, hw, -hl + cr);
    sh.lineTo(hw, hl - cr);
    sh.quadraticCurveTo(hw, hl, hw - cr, hl);
    sh.lineTo(-hw + cr, hl);
    sh.quadraticCurveTo(-hw, hl, -hw, hl - cr);
    sh.lineTo(-hw, -hl + cr);
    sh.quadraticCurveTo(-hw, -hl, -hw + cr, -hl);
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

  // Crisp 3D stitched perimeter welt cushion piping loop following rounded ottoman contour!
  function createPipingLoopGeo(w = 0.58, len = 1.10, r = 0.095, tubeR = 0.0085) {
    const hw = w * 0.5;
    const hl = len * 0.5;
    const pts = [];
    const corners = [
      { cx: hw - r, cz: -hl + r, a0: -Math.PI * 0.5, a1: 0 },
      { cx: hw - r, cz: hl - r, a0: 0, a1: Math.PI * 0.5 },
      { cx: -hw + r, cz: hl - r, a0: Math.PI * 0.5, a1: Math.PI },
      { cx: -hw + r, cz: -hl + r, a0: Math.PI, a1: Math.PI * 1.5 }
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

  const ottomanGeo = createRoundedOttomanGeo(0.64, 1.16, 0.11, 0.125, 0.044);
  const pipingGeo = createPipingLoopGeo(0.585, 1.105, 0.095, 0.0085);
  const legGeo = new THREE.CylinderGeometry(0.022, 0.019, 0.25, 8, 1, true);
  const glideGeo = new THREE.CylinderGeometry(0.022, 0.023, 0.018, 7);
  const underFrameMat = new THREE.MeshStandardMaterial({ color: '#262830', roughness: 0.52, metalness: 0.45 });
  const underFrameGeo = new THREE.BoxGeometry(0.46, 0.028, 0.96);

  const benchSpecs = [
    { x: 1.94, z: -4.25, mat: yellowUpholMat, pipe: yellowPipeMat },   // Bench 1: Canary Yellow (foreground)
    { x: 1.98, z: -7.15, mat: coralOrangeMat, pipe: coralPipeMat },    // Bench 2: Coral-Orange
    { x: 1.98, z: -9.85, mat: apricotBenchMat, pipe: apricotPipeMat }, // Bench 3: Warm Apricot-Coral
    { x: 1.98, z: -14.80, mat: yellowUpholMat, pipe: yellowPipeMat },  // Bench 4: Canary Yellow
    { x: 1.98, z: -18.20, mat: coralOrangeMat, pipe: coralPipeMat }    // Bench 5: Coral-Orange
  ];
  for (const bs of benchSpecs) {
    // Plush rounded cushion on slender silver legs + dark steel recessed under-chassis
    placeMesh(tunnelG, ottomanGeo, bs.mat, bs.x, Y_FLOOR + 0.255, bs.z);
    placeMesh(tunnelG, underFrameGeo, underFrameMat, bs.x, Y_FLOOR + 0.238, bs.z);
    // Crisp 3D stitched welt piping rimming top shoulder & lower cushion hem!
    placeMesh(tunnelG, pipingGeo, bs.pipe, bs.x, Y_FLOOR + 0.420, bs.z);
    placeMesh(tunnelG, pipingGeo, bs.pipe, bs.x, Y_FLOOR + 0.258, bs.z);
    // Grounded soft ambient shadow pad beneath entire ottoman
    addContactAO(bs.x, bs.z, 0.98, 1.50);
    // 4 slender cylindrical brushed-silver corner legs + black floor glides + foot AO
    for (const lx of [-0.215, 0.215]) {
      for (const lz of [-0.44, 0.44]) {
        placeMesh(tunnelG, legGeo, brushedSilverMat, bs.x + lx, Y_FLOOR + 0.125, bs.z + lz);
        placeMesh(tunnelG, glideGeo, deepBlackMat, bs.x + lx, Y_FLOOR + 0.009, bs.z + lz);
        addContactAO(bs.x + lx, bs.z + lz, 0.15, 0.15);
      }
    }
  }

  // Matte Royal-Purple Structural Window Column Piers (with recessed base/top reveal trim & AO!)
  for (const pz of [-8.45, -16.80]) {
    placeMesh(tunnelG, new THREE.BoxGeometry(0.40, Y_PURPLE_CEIL - Y_FLOOR, 0.46), purplePierMat, X_GLASS - 0.20, (Y_PURPLE_CEIL + Y_FLOOR) * 0.5, pz);
    placeMesh(tunnelG, new THREE.BoxGeometry(0.42, 0.06, 0.48), matteBlackMat, X_GLASS - 0.20, Y_FLOOR + 0.03, pz);
    addContactAO(X_GLASS - 0.20, pz, 0.68, 0.74);
  }

  // White Square Architectural Planter + Lush Sculpted Fiddle-Leaf Fig Tree (Ficus lyrata)
  {
    const px = 1.92;
    const pz = -12.35;
    const planterMat = new THREE.MeshStandardMaterial({ color: '#f2f2ef', roughness: 0.44, metalness: 0.04 });
    const soilMat = new THREE.MeshStandardMaterial({ color: '#3b2e26', roughness: 0.92 });
    const barkMat = new THREE.MeshStandardMaterial({ color: '#5c4636', roughness: 0.86 });

    placeMesh(tunnelG, new THREE.CylinderGeometry(0.37, 0.31, 0.58, 4), planterMat, px, Y_FLOOR + 0.29, pz, 0, Math.PI * 0.25);
    placeMesh(tunnelG, new THREE.BoxGeometry(0.55, 0.045, 0.55), planterMat, px, Y_FLOOR + 0.57, pz);
    placeMesh(tunnelG, new THREE.BoxGeometry(0.47, 0.03, 0.47), soilMat, px, Y_FLOOR + 0.55, pz);
    addContactAO(px, pz, 0.84, 0.84);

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

    const stems = [
      { ox: 0.00, oz: 0.00, h: 1.18, tx: 0.05, tz: -0.04 },
      { ox: -0.07, oz: 0.06, h: 0.95, tx: -0.14, tz: 0.12 },
      { ox: 0.08, oz: -0.05, h: 0.88, tx: 0.14, tz: -0.10 }
    ];
    for (const st of stems) {
      placeMesh(tunnelG, new THREE.CylinderGeometry(0.014, 0.026, st.h, 6, 1, true), barkMat, px + st.ox, Y_FLOOR + 0.55 + st.h * 0.5, pz + st.oz, st.tz, 0, -st.tx);
    }
    const leafGeo = new THREE.PlaneGeometry(0.34, 0.42, 1, 2);
    const lPos = leafGeo.attributes.position;
    for (let k = 0; k < lPos.count; k++) {
      const ly = lPos.getY(k);
      lPos.setZ(k, -0.042 * (ly - 0.04) * (ly - 0.04) * 4);
    }
    leafGeo.computeVertexNormals();

    const randLeaf = seededRand(5519);
    for (let i = 0; i < 44; i++) {
      const tier = i / 44;
      const ang = i * 2.39996;
      const rad = (0.14 + (1 - Math.abs(tier - 0.48)) * 0.34) * (0.85 + randLeaf() * 0.30);
      const ly = Y_FLOOR + 0.96 + tier * 0.92;
      const lx = px + Math.cos(ang) * rad;
      const lz = pz + Math.sin(ang) * rad;
      const tilt = 0.42 + (1 - tier) * 0.58;
      const m = placeMesh(tunnelG, leafGeo, figLeafMat, lx, ly, lz, tilt, -ang + Math.PI * 0.5, (randLeaf() - 0.5) * 0.35);
      m.scale.setScalar(0.78 + randLeaf() * 0.44);
    }
  }

  // =========================================================================
  // 11. FULL-HEIGHT BLACK-FRAMED CURTAIN WALL + PURPLE-REFLECTIVE FRESNEL GLASS
  //     + SLENDER MULTI-TONE DIAGONAL METALLIC FINS + LUSH ALPHA-LEAF TROPICAL
  //     CANOPY TREES + DETAILED 3D RECESSED-WINDOW PJ HOTEL/OFFICE TOWERS!
  // =========================================================================
  const glassSpanLen = 25.4;
  const glassMidZ = -10.80;

  // Upgraded glass specular/Fresnel texture with unmistakably real purple ceiling-lightbox reflection sheen!
  const glassSheenTex = makeTex(512, 512, (g, w, h) => {
    const gg = g.createLinearGradient(0, 0, 0, h);
    gg.addColorStop(0.00, 'rgba(218, 200, 255, 0.42)'); // upper interior purple ceiling ghost reflection!
    gg.addColorStop(0.24, 'rgba(196, 162, 248, 0.30)');
    gg.addColorStop(0.50, 'rgba(208, 228, 250, 0.14)');
    gg.addColorStop(0.78, 'rgba(176, 152, 224, 0.24)'); // lower lavender floor bounce glint
    gg.addColorStop(1.00, 'rgba(132, 114, 184, 0.32)');
    g.fillStyle = gg;
    g.fillRect(0, 0, w, h);

    // Subtle reflected lavender ceiling grid-panel reflections in upper glass third
    g.fillStyle = 'rgba(224, 192, 255, 0.26)';
    for (let x = 24; x < w; x += 128) {
      g.fillRect(x, 22, 92, 54);
      g.fillRect(x + 12, 92, 86, 44);
    }

    // Crisp angled Fresnel specular reflection streaks across glass panes
    g.fillStyle = 'rgba(255, 255, 255, 0.22)';
    g.beginPath();
    g.moveTo(w * 0.08, 0);
    g.lineTo(w * 0.22, 0);
    g.lineTo(w * 0.05, h);
    g.lineTo(0, h);
    g.closePath();
    g.fill();
    g.beginPath();
    g.moveTo(w * 0.56, 0);
    g.lineTo(w * 0.66, 0);
    g.lineTo(w * 0.46, h);
    g.lineTo(w * 0.38, h);
    g.closePath();
    g.fill();
  }, { repeatX: 6, repeatY: 1, alpha: true });

  const curtainGlassMat = new THREE.MeshStandardMaterial({
    color: '#e2e8ff',
    map: glassSheenTex,
    emissive: '#a870f0',
    emissiveIntensity: 0.12,
    roughness: 0.05,
    metalness: 0.38,
    envMapIntensity: 1.45,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  placeMesh(tunnelG, new THREE.PlaneGeometry(glassSpanLen, 4.55), curtainGlassMat, X_GLASS, 2.30, glassMidZ, 0, -Math.PI * 0.5);

  // Sleek full-height matte-black anodized aluminum curtain-wall mullions & guard transoms
  const vMullionGeo = new THREE.BoxGeometry(0.14, 4.55, 0.085);
  for (let mz = 1.65; mz >= Z_VAULT_END - 0.1; mz -= 1.15) {
    placeMesh(tunnelG, vMullionGeo, matteBlackMat, X_GLASS, 2.30, mz);
  }
  placeMesh(tunnelG, new THREE.BoxGeometry(0.15, 0.10, glassSpanLen), matteBlackMat, X_GLASS, 1.02, glassMidZ);
  placeMesh(tunnelG, new THREE.BoxGeometry(0.15, 0.09, glassSpanLen), matteBlackMat, X_GLASS, 0.08, glassMidZ);
  placeMesh(tunnelG, new THREE.BoxGeometry(0.15, 0.11, glassSpanLen), matteBlackMat, X_GLASS, Y_PURPLE_CEIL + 0.03, glassMidZ);
  placeMesh(tunnelG, new THREE.BoxGeometry(0.16, 0.12, glassSpanLen), matteBlackMat, X_GLASS, 4.46, glassMidZ);
  placeMesh(tunnelG, new THREE.BoxGeometry(0.05, 0.08, 0.05), redSprinklerMat, X_GLASS - 0.08, 3.06, -5.25);

  // Slender Multi-Tone Metallic Diagonal Exterior Facade Fins (Terracotta-Copper, Bronze, Champagne-Silver, Slate-Pewter!)
  const finMats = [
    new THREE.MeshStandardMaterial({ color: '#bc5e36', roughness: 0.30, metalness: 0.64 }),
    new THREE.MeshStandardMaterial({ color: '#7c5a44', roughness: 0.28, metalness: 0.70 }),
    new THREE.MeshStandardMaterial({ color: '#d0d5dd', roughness: 0.22, metalness: 0.80 }),
    new THREE.MeshStandardMaterial({ color: '#8f96a2', roughness: 0.28, metalness: 0.74 })
  ];
  const slenderFinGeo = new THREE.BoxGeometry(0.32, 5.45, 0.105);
  let finIdx = 0;
  for (let fz = 1.55; fz >= Z_VAULT_END + 0.2; fz -= 0.92) {
    const tilt = finIdx % 3 === 0 ? -0.17 : 0.19;
    const xOff = X_GLASS + 0.56 + (finIdx % 2) * 0.26;
    placeMesh(tunnelG, slenderFinGeo, finMats[finIdx % finMats.length], xOff, 2.25, fz, tilt, 0, 0);
    finIdx++;
  }

  // Lush Organic Alpha-Textured Malaysian Rain-Tree Canopy (ZERO spiky cardboard cutouts!)
  const tropicalCanopyTex = makeTex(512, 512, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    const rand = seededRand(88317);

    // Subtle dark woody branching boughs hidden deep inside canopy base
    g.strokeStyle = '#3b2d22';
    g.lineCap = 'round';
    for (let b = 0; b < 5; b++) {
      g.lineWidth = 7 - b * 0.8;
      g.beginPath();
      g.moveTo(w * 0.50, h * 0.96);
      const bx = w * (0.24 + b * 0.13);
      const by = h * (0.48 + (b % 2) * 0.12);
      g.quadraticCurveTo(w * 0.50 + (bx - w * 0.50) * 0.4, h * 0.72, bx, by);
      g.stroke();
    }

    // 3 organic depth passes of clustered botanical teardrop leaves (shadowed deep interior -> lush mid emerald -> sunlit crown tips!)
    const drawTeardropLeaf = (cx, cy, len, wid, ang, col) => {
      g.save();
      g.translate(cx, cy);
      g.rotate(ang);
      g.fillStyle = col;
      g.beginPath();
      g.moveTo(-len * 0.5, 0);
      g.quadraticCurveTo(0, -wid, len * 0.5, 0);
      g.quadraticCurveTo(0, wid, -len * 0.5, 0);
      g.closePath();
      g.fill();
      g.restore();
    };

    const clusters = [
      [0.50, 0.36, 0.26], [0.30, 0.48, 0.24], [0.70, 0.46, 0.24],
      [0.20, 0.66, 0.22], [0.46, 0.62, 0.26], [0.76, 0.64, 0.22],
      [0.36, 0.78, 0.22], [0.62, 0.78, 0.22]
    ];
    const palettes = [
      ['#15361b', '#1c4622', '#204f26'], // Pass 1: deep shadowed understory leaves
      ['#265c2b', '#2f6d31', '#3b7c38'], // Pass 2: rich mid-canopy emerald foliage
      ['#4d8e3e', '#62a446', '#7cb854']  // Pass 3: sunlit dappled outer canopy tips
    ];
    for (let pass = 0; pass < 3; pass++) {
      const count = pass === 0 ? 110 : pass === 1 ? 150 : 95;
      for (let i = 0; i < count; i++) {
        const cl = clusters[Math.floor(rand() * clusters.length)];
        const a = rand() * Math.PI * 2;
        const rad = Math.sqrt(rand()) * cl[2] * w * (pass === 2 ? 0.92 : 1.0);
        const lx = cl[0] * w + Math.cos(a) * rad;
        const ly = (cl[1] - pass * 0.03) * h + Math.sin(a) * rad * 0.80;
        const len = (18 + rand() * 24) * (pass === 2 ? 0.85 : 1.05);
        const wid = len * (0.34 + rand() * 0.14);
        const pal = palettes[pass];
        drawTeardropLeaf(lx, ly, len, wid, a + (rand() - 0.5) * 1.1, pal[Math.floor(rand() * pal.length)]);
      }
    }
  }, { alpha: true });

  const tropicalCanopyMat = new THREE.MeshStandardMaterial({
    map: tropicalCanopyTex,
    alphaTest: 0.42,
    roughness: 0.68,
    metalness: 0.02,
    side: THREE.DoubleSide
  });
  const canopyCardGeo = new THREE.PlaneGeometry(2.55, 2.25);
  const randTree = seededRand(4419);
  for (let tz = 0.8; tz >= -21.5; tz -= 1.75) {
    const tx = X_GLASS + 1.36 + (randTree() - 0.5) * 0.28;
    const ty = 0.66 + (randTree() - 0.5) * 0.24;
    // Layered front & depth-staggered organic canopy planes
    placeMesh(tunnelG, canopyCardGeo, tropicalCanopyMat, tx, ty, tz, 0, -Math.PI * 0.5 + (randTree() - 0.5) * 0.36, (randTree() - 0.5) * 0.10);
    placeMesh(tunnelG, canopyCardGeo, tropicalCanopyMat, tx + 0.32, ty + 0.16, tz - 0.65, 0, -Math.PI * 0.5 + 0.42, -0.06);
  }

  // Detailed 3D Recessed-Window PJ Office / One World Hotel Architectural Facades!
  // Rich sunlit curtain-glass window bay texture (vertical aluminum mullions, sky reflections, office blinds & slab shadow!)
  const towerWindowTex = makeTex(512, 512, (g, w, h) => {
    const skyRef = g.createLinearGradient(0, 0, 0, h);
    skyRef.addColorStop(0.00, '#5a6e82');
    skyRef.addColorStop(0.45, '#7c92a6');
    skyRef.addColorStop(0.85, '#526273');
    skyRef.addColorStop(1.00, '#3c4856');
    g.fillStyle = skyRef;
    g.fillRect(0, 0, w, h);

    // Individual recessed window bays with realistic interior room depth, blinds & daylight highlights
    const rand = seededRand(61234);
    const cols = 8;
    const rows = 4;
    const cw = w / cols;
    const rh = h / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x0 = c * cw + 4;
        const y0 = r * rh + 6;
        const pw = cw - 8;
        const ph = rh - 10;
        // Varied interior office/hotel room luminance & subtle warm-lit window panes
        const mood = rand();
        if (mood < 0.22) g.fillStyle = 'rgba(235, 224, 198, 0.32)'; // warm lit interior
        else if (mood < 0.62) g.fillStyle = 'rgba(182, 206, 228, 0.24)'; // bright sky reflection
        else g.fillStyle = 'rgba(28, 36, 48, 0.44)'; // deep shaded room
        g.fillRect(x0, y0, pw, ph);
        // Subtle horizontal Venetian blind slats on half of windows
        if (rand() > 0.45) {
          g.fillStyle = 'rgba(230, 236, 242, 0.16)';
          const bh = ph * (0.28 + rand() * 0.35);
          for (let by = y0 + 4; by < y0 + bh; by += 6) {
            g.fillRect(x0 + 2, by, pw - 4, 2);
          }
        }
        // Soft architectural slab overhang drop shadow across top of each window pane
        const sh = g.createLinearGradient(0, y0, 0, y0 + 26);
        sh.addColorStop(0, 'rgba(14, 18, 26, 0.56)');
        sh.addColorStop(1, 'rgba(14, 18, 26, 0.0)');
        g.fillStyle = sh;
        g.fillRect(x0, y0, pw, 26);
      }
    }
    // Crisp metallic aluminum vertical & horizontal window mullions
    g.fillStyle = '#2d3540';
    for (let c = 0; c <= cols; c++) g.fillRect(c * cw - 2.5, 0, 5, h);
    for (let r = 0; r <= rows; r++) g.fillRect(0, r * rh - 3, w, 6);
  }, { repeatX: 1, repeatY: 1 });

  // Cast architectural concrete balcony spandrel texture (subtle panel joints & soffit overhang shading)
  const towerConcreteTex = makeTex(512, 128, (g, w, h) => {
    const cg = g.createLinearGradient(0, 0, 0, h);
    cg.addColorStop(0.00, '#ecece8');
    cg.addColorStop(0.58, '#dfdfd9');
    cg.addColorStop(0.84, '#c7c8c4');
    cg.addColorStop(1.00, '#a6a8a8'); // recessed slab drip-edge underside shadow
    g.fillStyle = cg;
    g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(72, 74, 78, 0.22)';
    g.lineWidth = 2;
    for (let x = 64; x < w; x += 64) {
      g.beginPath();
      g.moveTo(x, 0);
      g.lineTo(x, h);
      g.stroke();
    }
    const rand = seededRand(5051);
    for (let i = 0; i < 600; i++) {
      g.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.04)' : 'rgba(50,52,56,0.04)';
      g.fillRect(rand() * w, rand() * h, 2, 2);
    }
  });

  const recessedTowerGlassMat = new THREE.MeshStandardMaterial({
    map: towerWindowTex,
    emissive: '#7892aa',
    emissiveMap: towerWindowTex,
    emissiveIntensity: 0.34,
    roughness: 0.16,
    metalness: 0.48
  });
  const concreteSlabMat = new THREE.MeshStandardMaterial({
    map: towerConcreteTex,
    emissive: '#d8dce2',
    emissiveIntensity: 0.22,
    roughness: 0.58,
    metalness: 0.06
  });
  const towerPierMat = new THREE.MeshStandardMaterial({
    color: '#e6e6e2',
    emissive: '#d8dce2',
    emissiveIntensity: 0.20,
    roughness: 0.54
  });
  const balconyRailMat = new THREE.MeshStandardMaterial({
    color: '#6b7280',
    roughness: 0.34,
    metalness: 0.72
  });

  // 3D Sculpted Recessed Multi-Storey PJ / One World Hotel Towers with real setback depth, rails & sky gaps!
  const towerSpecs = [
    { z: -0.4, len: 5.0, x: X_GLASS + 2.02, yBot: 1.10, yTop: 4.45, tiers: 4 },
    { z: -7.0, len: 5.6, x: X_GLASS + 2.18, yBot: 1.15, yTop: 4.15, tiers: 4 },
    { z: -14.8, len: 6.2, x: X_GLASS + 2.12, yBot: 1.10, yTop: 3.95, tiers: 3 },
    { z: -22.0, len: 5.2, x: X_GLASS + 2.26, yBot: 1.00, yTop: 3.85, tiers: 3 }
  ];
  for (const tw of towerSpecs) {
    const th = tw.yTop - tw.yBot;
    const tmy = (tw.yBot + tw.yTop) * 0.5;
    // Deeply recessed textured curtain-glass window core (0.28m setback behind slabs!)
    placeMesh(tunnelG, new THREE.BoxGeometry(0.16, th, tw.len), recessedTowerGlassMat, tw.x + 0.24, tmy, tw.z);
    // Projecting horizontal concrete balcony/spandrel slabs + crisp slender metal balustrade handrail
    for (let t = 0; t <= tw.tiers; t++) {
      const sy = tw.yBot + (th * t) / tw.tiers;
      placeMesh(tunnelG, new THREE.BoxGeometry(0.44, 0.20, tw.len + 0.10), concreteSlabMat, tw.x, sy, tw.z);
      if (t < tw.tiers) {
        placeMesh(tunnelG, new THREE.BoxGeometry(0.03, 0.04, tw.len), balconyRailMat, tw.x - 0.18, sy + 0.24, tw.z);
      }
    }
    // Projecting vertical architectural concrete sunshade piers
    const numPiers = Math.max(2, Math.round(tw.len / 1.85));
    for (let p = 0; p <= numPiers; p++) {
      const pz = tw.z - tw.len * 0.5 + (tw.len * p) / numPiers;
      placeMesh(tunnelG, new THREE.BoxGeometry(0.36, th + 0.14, 0.22), towerPierMat, tw.x + 0.04, tmy, pz);
    }
  }

  // Bright Sunlit Malaysian Afternoon Overcast Sky & Distant Bandar Utama Skyline Backdrop
  const pjSkyTex = makeTex(1024, 512, (g, w, h) => {
    const sky = g.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0.00, '#c8dff5');
    sky.addColorStop(0.28, '#e6f0f8');
    sky.addColorStop(0.58, '#edf2f7');
    sky.addColorStop(1.00, '#9cb5a4');
    g.fillStyle = sky;
    g.fillRect(0, 0, w, h);

    // Soft bright overcast tropical cloud formations
    const rand = seededRand(6061);
    for (let i = 0; i < 22; i++) {
      const cx = rand() * w;
      const cy = rand() * h * 0.44;
      const cw = 90 + rand() * 190;
      const ch = 22 + rand() * 44;
      const cl = g.createRadialGradient(cx, cy, 8, cx, cy, cw * 0.55);
      cl.addColorStop(0, 'rgba(255, 255, 255, 0.72)');
      cl.addColorStop(1, 'rgba(255, 255, 255, 0.0)');
      g.fillStyle = cl;
      g.fillRect(cx - cw, cy - ch, cw * 2, ch * 2);
    }

    // Soft atmospheric distant PJ high-rise silhouettes
    const towers = [
      [30, 155, 115, 330, '#d2d8e0'],
      [175, 115, 130, 370, '#dce2ea'],
      [340, 175, 145, 310, '#cbd4de'],
      [510, 125, 135, 360, '#d8e0e8'],
      [685, 160, 140, 325, '#d0d8e2'],
      [855, 130, 130, 355, '#dce2ea']
    ];
    for (const [bx, by, bw, bh, bc] of towers) {
      g.fillStyle = bc;
      g.fillRect(bx, by, bw, bh);
      g.fillStyle = 'rgba(84, 102, 122, 0.26)';
      for (let wy = by + 16; wy < h - 30; wy += 22) {
        g.fillRect(bx + 10, wy, bw - 20, 8);
      }
    }
    const greens = g.createLinearGradient(0, h * 0.72, 0, h);
    greens.addColorStop(0, 'rgba(56, 112, 54, 0.0)');
    greens.addColorStop(0.35, 'rgba(42, 94, 44, 0.85)');
    greens.addColorStop(1, 'rgba(24, 66, 30, 0.98)');
    g.fillStyle = greens;
    g.fillRect(0, h * 0.70, w, h * 0.30);
  });
  const pjSkyMat = new THREE.MeshStandardMaterial({
    map: pjSkyTex,
    emissive: '#ffffff',
    emissiveMap: pjSkyTex,
    emissiveIntensity: 0.64,
    roughness: 0.45
  });
  placeMesh(tunnelG, new THREE.PlaneGeometry(28.5, 5.6), pjSkyMat, X_GLASS + 2.58, 2.38, -11.5, 0, -Math.PI * 0.5);

  return { group };
}
