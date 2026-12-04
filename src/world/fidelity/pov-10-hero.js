// Round-29 Phase 3B Hero Scene: POV-10 — 3F 1UE PJPAC Neon-Purple Arched Gallery Tunnel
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

  // Deterministic pseudo-random helper for crisp repeatable terrazzo/foliage grain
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
  // 2. HIGH-SUBDIVISION SMOOTH ARCH PROFILE (36 SEGMENTS!)
  // =========================================================================
  function buildArchProfile(vertSegs = 6, arcSegs = 32, insetNormal = 0) {
    const pts = [];
    // Vertical lower section: y from Y_FLOOR to Y_SPRING at x = X_ARCH_WALL
    for (let i = 0; i < vertSegs; i++) {
      const t = i / vertSegs;
      const y = Y_FLOOR + (Y_SPRING - Y_FLOOR) * t;
      pts.push({ x: X_ARCH_WALL + insetNormal, y, nx: 1, ny: 0 });
    }
    // Smooth quarter-ellipse arc: theta from PI down to PI/2
    for (let i = 0; i <= arcSegs; i++) {
      const t = i / arcSegs;
      const th = Math.PI - t * (Math.PI * 0.5);
      const bx = X_SPINE + ARCH_RX * Math.cos(th);
      const by = Y_SPRING + ARCH_RY * Math.sin(th);
      // Tangent dP/dt = (+ARCH_RX*sin(th), -ARCH_RY*cos(th)) * (PI/2)
      // Inward normal points toward (+X, -Y) center of ellipse: (-cos(th)/ARCH_RX, -sin(th)/ARCH_RY)
      let nx = -Math.cos(th) / ARCH_RX;
      let ny = -Math.sin(th) / ARCH_RY;
      const nl = Math.hypot(nx, ny) || 1;
      nx /= nl;
      ny /= nl;
      pts.push({ x: bx + nx * insetNormal, y: by + ny * insetNormal, nx, ny });
    }
    // Compute cumulative arc length for clean distortion-free UVs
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

  // Lofted smooth vaulted tunnel surface geometry (38 profile verts x 16 depth slices)
  function createVaultSurfaceGeometry(profile, zStart, zEnd, zSegs = 16) {
    const nP = profile.length;
    const cols = zSegs + 1;
    const positions = new Float32Array(nP * cols * 3);
    const normals = new Float32Array(nP * cols * 3);
    const uvs = new Float32Array(nP * cols * 2);
    const indices = [];

    let vi = 0;
    for (let iz = 0; iz <= zSegs; iz++) {
      const tz = iz / zSegs;
      const z = zStart + (zEnd - zStart) * tz; // zStart (-3.57) -> zEnd (-23.50)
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
        // Winding (a, b, c) & (b, d, c) -> inward normal (+X on wall, -Y at crest)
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

  // Smooth thin 3-sided rectangular matte-black arch rib geometry along exact curve!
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
      // Inner face facing into tunnel
      pushQuad(
        i0x, i0y, +halfW,
        i0x, i0y, -halfW,
        i1x, i1y, -halfW,
        i1x, i1y, +halfW,
        mnx / ml, mny / ml, 0
      );
      // Front (+Z) rib side facing camera
      pushQuad(
        p0.x, p0.y, +halfW,
        i0x, i0y, +halfW,
        i1x, i1y, +halfW,
        p1.x, p1.y, +halfW,
        0, 0, 1
      );
      // Back (-Z) rib side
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
    roughness: 0.36,
    metalness: 0.52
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
    color: '#d8d7df',
    roughness: 0.38,
    metalness: 0.32
  });
  const smoothPlasterTex = makeTex(512, 512, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0.0, '#c6c3be');
    gr.addColorStop(0.55, '#bebbb6');
    gr.addColorStop(1.0, '#b3afa9');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
    // Subtle micro-plaster mottling (ZERO horizontal stripes!)
    const rand = seededRand(10101);
    for (let i = 0; i < 1800; i++) {
      const x = rand() * w;
      const y = rand() * h;
      const r = 1 + rand() * 3;
      g.fillStyle = rand() > 0.5 ? 'rgba(255,252,248,0.035)' : 'rgba(60,56,52,0.035)';
      g.fillRect(x, y, r, r);
    }
  });
  const bulkheadPlasterMat = new THREE.MeshStandardMaterial({
    map: smoothPlasterTex,
    roughness: 0.68,
    metalness: 0.03
  });
  const whiteSoffitMat = new THREE.MeshStandardMaterial({
    color: '#e5e3de',
    roughness: 0.58,
    metalness: 0.04
  });
  const purplePierMat = new THREE.MeshStandardMaterial({
    color: '#63389c',
    roughness: 0.52,
    metalness: 0.08
  });
  const purpleCurbMat = new THREE.MeshStandardMaterial({
    color: '#4c2c7a',
    roughness: 0.44,
    metalness: 0.10
  });
  const redSprinklerMat = new THREE.MeshStandardMaterial({
    color: '#dc2626',
    roughness: 0.32,
    metalness: 0.45
  });

  // Soft radial AO contact-shadow texture (y = Y_FLOOR + 0.004, renderOrder = 4)
  const contactShadowTex = makeTex(128, 128, (g, w, h) => {
    const rad = g.createRadialGradient(w * 0.5, h * 0.5, 4, w * 0.5, h * 0.5, w * 0.48);
    rad.addColorStop(0.0, 'rgba(12, 6, 26, 0.56)');
    rad.addColorStop(0.45, 'rgba(14, 7, 30, 0.30)');
    rad.addColorStop(0.80, 'rgba(14, 7, 30, 0.08)');
    rad.addColorStop(1.0, 'rgba(14, 7, 30, 0.0)');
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

  function addContactAO(x, z, sx, sz, opacityScale = 1.0) {
    const m = placeMesh(tunnelG, new THREE.PlaneGeometry(sx, sz), contactShadowMat, x, Y_FLOOR + 0.004, z, -Math.PI * 0.5);
    m.renderOrder = 4;
    if (opacityScale !== 1.0) {
      m.scale.set(1, 1, 1);
    }
    return m;
  }

  // =========================================================================
  // 4. SATIN-GLOSS DEEP VIOLET-INDIGO TERRAZZO FLOOR WITH REFLECTIONS & AO
  // =========================================================================
  const floorTex = makeTex(1024, 512, (g, w, h) => {
    // Cross-corridor lighting gradient:
    // Left (u=0): warm golden floor-cove bounce -> center: deep royal violet-indigo terrazzo
    // Center-right: luminous lavender ceiling reflection -> right edge: bright window daylight specular sheen!
    const bg = g.createLinearGradient(0, 0, w, 0);
    bg.addColorStop(0.00, '#cfc1aa'); // direct warm cove reflection hugging left arch base
    bg.addColorStop(0.05, '#927fa0');
    bg.addColorStop(0.16, '#5c458c');
    bg.addColorStop(0.38, '#533c84');
    bg.addColorStop(0.56, '#674aa3'); // overhead purple lightbox glow band
    bg.addColorStop(0.74, '#6e52aa');
    bg.addColorStop(0.86, '#8775b8'); // crisp cool window daylight specular glint
    bg.addColorStop(0.94, '#644a92');
    bg.addColorStop(1.00, '#3b2560'); // dark glass curb shadow
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    // Subtle soft longitudinal reflection streaks from window bays & overhead purple grid
    const winRefl = g.createLinearGradient(w * 0.78, 0, w * 0.96, 0);
    winRefl.addColorStop(0.0, 'rgba(215, 225, 255, 0.0)');
    winRefl.addColorStop(0.45, 'rgba(225, 232, 255, 0.20)');
    winRefl.addColorStop(0.85, 'rgba(200, 212, 248, 0.08)');
    winRefl.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
    g.fillStyle = winRefl;
    g.fillRect(w * 0.78, 0, w * 0.18, h);

    // Soft diffuse purple ceiling reflection bands down center-right aisle
    for (let y = 0; y < h; y += 64) {
      const band = g.createLinearGradient(0, y, 0, y + 54);
      band.addColorStop(0.0, 'rgba(216, 180, 254, 0.0)');
      band.addColorStop(0.5, 'rgba(216, 180, 254, 0.09)');
      band.addColorStop(1.0, 'rgba(216, 180, 254, 0.0)');
      g.fillStyle = band;
      g.fillRect(w * 0.48, y, w * 0.36, 54);
    }

    // Fine polished terrazzo aggregate mineral chips (dense, subtle, photorealistic!)
    const rand = seededRand(424242);
    for (let i = 0; i < 6500; i++) {
      const x = rand() * w;
      const y = rand() * h;
      const sz = 1 + rand() * 2.4;
      const pick = rand();
      if (pick < 0.38) g.fillStyle = 'rgba(235, 224, 255, 0.11)';
      else if (pick < 0.74) g.fillStyle = 'rgba(28, 16, 56, 0.14)';
      else g.fillStyle = 'rgba(176, 152, 220, 0.12)';
      g.fillRect(x, y, sz, sz * 0.85);
    }

    // Faint hairline architectural terrazzo expansion seams (very subtle, zero loud stripes!)
    g.strokeStyle = 'rgba(25, 16, 48, 0.14)';
    g.lineWidth = 1.5;
    for (let y = 128; y < h; y += 128) {
      g.beginPath();
      g.moveTo(0, y);
      g.lineTo(w, y);
      g.stroke();
    }
    for (const xf of [0.34, 0.68]) {
      g.beginPath();
      g.moveTo(w * xf, 0);
      g.lineTo(w * xf, h);
      g.stroke();
    }
  }, { repeatX: 1, repeatY: 4 });

  const floorMat = new THREE.MeshStandardMaterial({
    map: floorTex,
    roughness: 0.22,
    metalness: 0.14,
    envMapIntensity: 1.05
  });
  // Main gallery corridor floor (x = -2.20..+2.92, z = +2.20..-23.55)
  const mainFloorW = 5.12;
  const mainFloorL = 25.75;
  placeMesh(tunnelG, new THREE.PlaneGeometry(mainFloorW, mainFloorL), floorMat, 0.36, Y_FLOOR, -10.675, -Math.PI * 0.5);

  // Foreground vestibule left floor patch beneath bulkhead & poster wall (x = -4.60..-2.18, z = +2.20..-3.06)
  const vestFloorMat = new THREE.MeshStandardMaterial({ color: '#645484', roughness: 0.26, metalness: 0.12 });
  placeMesh(tunnelG, new THREE.PlaneGeometry(2.46, 5.28), vestFloorMat, -3.39, Y_FLOOR, -0.43, -Math.PI * 0.5);

  // Sleek deep purple-painted floor skirting curb along base of right glass curtain wall
  placeMesh(tunnelG, new THREE.BoxGeometry(0.14, 0.09, mainFloorL), purpleCurbMat, X_GLASS - 0.07, Y_FLOOR + 0.045, -10.675);

  // =========================================================================
  // 5. HIGH-SUBDIVISION SMOOTH CURVED VAULTED TUNNEL WALL + BLACK RIBS +
  //    SINGLE MID-SEAM RIB + WARM FLOOR COVE UPLIGHTS + TRACK SPOTLIGHTS
  // =========================================================================
  // High-res warm-amber uplighted matte-grey curved wall texture (u along tunnel depth, v = 0 floor -> 1 crest)
  const vaultDiffuseTex = makeTex(1024, 512, (g, w, h) => {
    // Remember Canvas y = h is v = 0 (floor cove), Canvas y = 0 is v = 1 (upper arch crest)!
    const vg = g.createLinearGradient(0, h, 0, 0);
    vg.addColorStop(0.00, '#f3dfc0'); // radiant warm cream-amber directly above floor cove
    vg.addColorStop(0.07, '#dec39c');
    vg.addColorStop(0.20, '#c2ad92'); // rich warm-amber linear uplight wash
    vg.addColorStop(0.36, '#a3978d'); // warm taupe reaching mid-seam springline
    vg.addColorStop(0.46, '#908986'); // warm glow gently licking above mid-seam onto curve
    vg.addColorStop(0.64, '#73737a'); // smooth matte architectural grey curve
    vg.addColorStop(0.84, '#5a5b63'); // deeper neutral matte charcoal-grey vault
    vg.addColorStop(1.00, '#46474f'); // crisp subtle AO shadow near track crest
    g.fillStyle = vg;
    g.fillRect(0, 0, w, h);

    // Subtle soft bay-by-bay warm uplight scallops peaking cleanly between structural arch ribs!
    const numBays = 14;
    const bayW = w / numBays;
    for (let i = 0; i < numBays; i++) {
      const cx = (i + 0.5) * bayW;
      const rad = g.createRadialGradient(cx, h * 0.88, 6, cx, h * 0.62, bayW * 1.15);
      rad.addColorStop(0.0, 'rgba(255, 224, 170, 0.24)');
      rad.addColorStop(0.45, 'rgba(245, 206, 152, 0.11)');
      rad.addColorStop(1.0, 'rgba(245, 206, 152, 0.0)');
      g.fillStyle = rad;
      g.fillRect(i * bayW, h * 0.25, bayW, h * 0.75);
    }

    // Subtle fine matte plaster micro-texture (zero blocky seams!)
    const rand = seededRand(77733);
    for (let i = 0; i < 3200; i++) {
      const x = rand() * w;
      const y = rand() * h;
      g.fillStyle = rand() > 0.5 ? 'rgba(255,250,240,0.028)' : 'rgba(25,25,30,0.032)';
      g.fillRect(x, y, 2, 2);
    }
  });

  // Emissive mask: ONLY the lower warm floor cove uplight glow is self-illuminated; upper vault stays pure matte grey!
  const vaultEmissiveTex = makeTex(512, 512, (g, w, h) => {
    const eg = g.createLinearGradient(0, h, 0, 0);
    eg.addColorStop(0.00, '#ffdfb0');
    eg.addColorStop(0.08, '#e8be84');
    eg.addColorStop(0.22, '#a68256');
    eg.addColorStop(0.40, '#4f3f2c');
    eg.addColorStop(0.56, '#1a1612');
    eg.addColorStop(0.74, '#000000');
    eg.addColorStop(1.00, '#000000');
    g.fillStyle = eg;
    g.fillRect(0, 0, w, h);
  });

  const vaultMat = new THREE.MeshStandardMaterial({
    map: vaultDiffuseTex,
    emissive: '#e6b87c',
    emissiveMap: vaultEmissiveTex,
    emissiveIntensity: 0.48,
    roughness: 0.66,
    metalness: 0.05,
    side: THREE.DoubleSide
  });

  const smoothProfile = buildArchProfile(4, 32, 0); // 36 smooth segments (32 arc subdivisions!)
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
  placeMesh(tunnelG, new THREE.BoxGeometry(0.08, Y_CREST - Y_PURPLE_CEIL + 0.12, VAULT_LEN + 0.12), whiteSoffitMat, X_SPINE + 0.04, (Y_CREST + Y_PURPLE_CEIL) * 0.5 + 0.02, VAULT_MID_Z);

  // Warm-Amber Recessed Linear Floor Cove Uplight Channel (glowing crisp white-amber line at arch base!)
  placeMesh(tunnelG, new THREE.BoxGeometry(0.11, 0.045, VAULT_LEN + 0.15), deepBlackMat, X_ARCH_WALL + 0.045, Y_FLOOR + 0.015, VAULT_MID_Z);
  const warmCoveLedMat = new THREE.MeshStandardMaterial({
    color: '#fff9ea',
    emissive: '#ffebbf',
    emissiveIntensity: 1.75,
    roughness: 0.18
  });
  placeMesh(tunnelG, new THREE.BoxGeometry(0.055, 0.028, VAULT_LEN + 0.10), warmCoveLedMat, X_ARCH_WALL + 0.038, Y_FLOOR + 0.038, VAULT_MID_Z);

  // One sleek vertical glowing theatre show poster inside the left vaulted tunnel wall (Bay 3, matching photo!)
  const innerShowTex = makeTex(256, 384, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0.0, '#1e0b36');
    bg.addColorStop(0.5, '#6b21a8');
    bg.addColorStop(1.0, '#0f0720');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
    // Dramatic magenta stage spotlight silhouette
    const glow = g.createRadialGradient(w * 0.55, h * 0.42, 10, w * 0.55, h * 0.42, 115);
    glow.addColorStop(0, 'rgba(244, 114, 182, 0.85)');
    glow.addColorStop(0.6, 'rgba(168, 85, 247, 0.35)');
    glow.addColorStop(1, 'rgba(30, 11, 54, 0)');
    g.fillStyle = glow;
    g.fillRect(0, 0, w, h);
    // Performer silhouette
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
    emissiveIntensity: 0.32,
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
    emissiveIntensity: 1.55,
    roughness: 0.15
  });
  for (let i = 0; i < 15; i++) {
    const sz = Z_VAULT_START - 0.28 - i * 1.32;
    if (sz < Z_VAULT_END + 0.3) break;
    const spotG = new THREE.Group();
    spotG.position.set(X_SPINE - 0.11, Y_CREST - 0.21, sz);
    // Angle spotlight downward & toward the curved grey tunnel wall (-X, -Y)
    spotG.rotation.set(0.14, 0, -0.78);
    placeMesh(spotG, spotStemGeo, deepBlackMat, 0, 0.06, 0);
    placeMesh(spotG, spotHoodGeo, matteBlackMat, 0, -0.02, 0);
    placeMesh(spotG, spotLensGeo, spotLensMat, 0, -0.099, 0, Math.PI * 0.5);
    tunnelG.add(spotG);
  }
  // Small crisp white architectural emergency light housing tucked at upper-right arch mouth (matching photo!)
  placeMesh(tunnelG, new THREE.BoxGeometry(0.18, 0.14, 0.14), whiteSoffitMat, X_SPINE - 0.22, Y_CREST - 0.22, Z_VAULT_START - 0.16);
  placeMesh(tunnelG, new THREE.CircleGeometry(0.032, 8), spotLensMat, X_SPINE - 0.22, Y_CREST - 0.22, Z_VAULT_START - 0.088);

  // =========================================================================
  // 6. FLUSH SMOOTH MATTE LIGHT-GREY FOREGROUND ARCH MOUTH BULKHEAD
  //    (ZERO UPPER-LEFT GAP! Extruded Shape w/ Exact 32-Seg Arch Cutout!)
  // =========================================================================
  {
    const bShape = new THREE.Shape();
    // Outer boundary: wraps cleanly past left frustum edge (-4.60) and up to 3F ceiling (4.70)
    bShape.moveTo(-4.60, Y_FLOOR);
    bShape.lineTo(X_ARCH_WALL, Y_FLOOR);
    // Trace exact smooth arch opening upward to crest (X_SPINE, Y_CREST)
    bShape.lineTo(X_ARCH_WALL, Y_SPRING);
    const arcN = 32;
    for (let i = 1; i <= arcN; i++) {
      const th = Math.PI - (i / arcN) * (Math.PI * 0.5);
      bShape.lineTo(X_SPINE + ARCH_RX * Math.cos(th), Y_SPRING + ARCH_RY * Math.sin(th));
    }
    // Close top-right & top-left solidly -> ZERO upper-left gap!
    bShape.lineTo(X_SPINE + 0.04, Y_CREST);
    bShape.lineTo(X_SPINE + 0.04, 4.72);
    bShape.lineTo(-4.60, 4.72);
    bShape.closePath();

    const bulkheadGeo = new THREE.ExtrudeGeometry(bShape, {
      depth: BULKHEAD_DEPTH,
      bevelEnabled: true,
      bevelThickness: 0.014,
      bevelSize: 0.014,
      bevelSegments: 1,
      curveSegments: 32
    });
    // Placed at z = Z_VAULT_START (-3.57) -> extrudes +Z forward to z = -3.05!
    placeMesh(tunnelG, bulkheadGeo, bulkheadPlasterMat, 0, 0, Z_VAULT_START);

    // Subtle left vestibule return wall & upper vestibule soffit enclosing space behind camera
    placeMesh(tunnelG, new THREE.BoxGeometry(0.18, 4.70, 5.40), bulkheadPlasterMat, -4.55, 2.38, -0.35);
    placeMesh(tunnelG, new THREE.BoxGeometry(4.80, 0.16, 5.40), whiteSoffitMat, -2.25, 4.62, -0.35);
  }

  // =========================================================================
  // 7. LEFT COLUMN OF 4 SLEEK FRAMELESS ACRYLIC THEATRE POSTERS +
  //    BRUSHED-SILVER VERTICAL 4-ICON RESTROOM PLAQUE (z = -3.01)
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
    const zFace = Z_BULKHEAD_FRONT + 0.046; // Strictly >= 3.2cm proud of beveled plaster face (-3.036)!
    // Slightly larger frameless clear acrylic sandwich backing plate
    placeMesh(tunnelG, new THREE.BoxGeometry(w + 0.075, h + 0.075, 0.008), acrylicBackingMat, x, y, zFace - 0.008);
    // Crisp matte-gloss printed poster panel (zero chunky outer border!)
    const pMat = new THREE.MeshStandardMaterial({
      map: tex,
      roughness: 0.32,
      metalness: 0.04
    });
    placeMesh(tunnelG, new THREE.PlaneGeometry(w, h), pMat, x, y, zFace);
    // 4 tiny brushed-stainless corner standoff bolts anchoring acrylic to plaster wall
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
    // Misty glowing emerald moonlight shafts
    const mist = g.createRadialGradient(w * 0.52, h * 0.36, 18, w * 0.52, h * 0.40, 220);
    mist.addColorStop(0.0, 'rgba(210, 245, 165, 0.78)');
    mist.addColorStop(0.45, 'rgba(118, 186, 86, 0.38)');
    mist.addColorStop(1.0, 'rgba(16, 36, 18, 0.0)');
    g.fillStyle = mist;
    g.fillRect(0, 0, w, h);
    // Painterly organic forest leaves & dappled silhouettes
    const rand = seededRand(8101);
    for (let i = 0; i < 90; i++) {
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
    // Ethereal central dancer silhouette framed in emerald light
    g.fillStyle = 'rgba(12, 24, 14, 0.72)';
    g.beginPath();
    g.ellipse(w * 0.48, h * 0.24, 34, 42, -0.1, 0, Math.PI * 2);
    g.fill();
    g.beginPath();
    g.moveTo(w * 0.28, h * 0.62);
    g.quadraticCurveTo(w * 0.46, h * 0.32, w * 0.66, h * 0.65);
    g.closePath();
    g.fill();
    // Crisp tracked white serif display title
    g.fillStyle = '#f7fee7';
    g.textAlign = 'center';
    g.font = '800 72px Georgia, serif';
    g.fillText('MOIFO', w * 0.5, h * 0.48);
    g.fillStyle = '#d9f99d';
    g.font = '600 18px Arial, sans-serif';
    g.fillText('CONTEMPORARY THEATRE  •  STAGE 1', w * 0.5, h * 0.54);
    // Clean dark theatrical credit footer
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
    // Crisp off-white editorial paper base
    g.fillStyle = '#f2f0ec';
    g.fillRect(0, 0, w, h);
    // Bold crimson-vermilion upper-left typographic block (exact match to photo!)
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

    // Dramatic monochrome silver-gelatin portrait block on upper-right!
    g.fillStyle = '#18181b';
    g.fillRect(w * 0.56, 0, w * 0.44, h * 0.60);
    const pGlow = g.createRadialGradient(w * 0.78, h * 0.28, 12, w * 0.78, h * 0.30, 140);
    pGlow.addColorStop(0.0, '#e4e4e7');
    pGlow.addColorStop(0.55, '#71717a');
    pGlow.addColorStop(1.0, '#18181b');
    g.fillStyle = pGlow;
    g.fillRect(w * 0.56, 0, w * 0.44, h * 0.60);
    // Shaded sculptural bust/profile in high-contrast B&W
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

    // Lower white editorial typography schedule grid
    g.fillStyle = '#18181b';
    g.font = '800 22px Arial, sans-serif';
    g.fillText('SHOWTIMES & PROGRAMME', 28, h * 0.66);
    g.fillStyle = '#52525b';
    g.font = '600 15px Arial, sans-serif';
    for (let r = 0; r < 5; r++) {
      g.fillText(`0${r + 1}  •  STAGE 1 / NERO HALL`, 28, h * 0.70 + r * 26);
      g.fillText(`APR ${14 + r}  •  20:00`, w * 0.62, h * 0.70 + r * 26);
    }
    // Matte-black bottom footer strip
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

    // Radiant golden circular lattice medallion on the left half
    const cx = w * 0.34;
    const cy = h * 0.44;
    const halo = g.createRadialGradient(cx, cy, 18, cx, cy, 185);
    halo.addColorStop(0.0, 'rgba(253, 224, 71, 0.55)');
    halo.addColorStop(0.55, 'rgba(217, 119, 6, 0.25)');
    halo.addColorStop(1.0, 'rgba(76, 10, 16, 0.0)');
    g.fillStyle = halo;
    g.fillRect(0, 0, w * 0.7, h);

    g.strokeStyle = '#eab308';
    g.lineWidth = 7;
    g.beginPath();
    g.arc(cx, cy, 118, 0, Math.PI * 2);
    g.stroke();
    g.lineWidth = 3;
    g.beginPath();
    g.arc(cx, cy, 102, 0, Math.PI * 2);
    g.stroke();
    // Traditional ornamental lattice bars inside medallion
    g.strokeStyle = '#fde047';
    g.lineWidth = 5;
    for (let k = -2; k <= 2; k++) {
      g.beginPath();
      g.moveTo(cx - 72, cy + k * 28);
      g.lineTo(cx + 72, cy + k * 28);
      g.stroke();
      g.beginPath();
      g.moveTo(cx + k * 28, cy - 72);
      g.lineTo(cx + k * 28, cy + 72);
      g.stroke();
    }

    // Dignified warmly-lit editorial portrait of concert maestro on the right half
    const px = w * 0.76;
    const py = h * 0.44;
    // Suit jacket shoulders
    g.fillStyle = '#181316';
    g.beginPath();
    g.ellipse(px, h * 0.90, 128, 145, 0, Math.PI, Math.PI * 2);
    g.fill();
    // Crisp white collar & crimson tie V
    g.fillStyle = '#f8fafc';
    g.beginPath();
    g.moveTo(px - 28, h * 0.65);
    g.lineTo(px + 28, h * 0.65);
    g.lineTo(px, h * 0.80);
    g.closePath();
    g.fill();
    // Warm shaded face oval with realistic cheek/brow highlights
    const faceGrad = g.createRadialGradient(px - 14, py - 10, 8, px, py, 74);
    faceGrad.addColorStop(0.0, '#f3d5bc');
    faceGrad.addColorStop(0.65, '#cfa282');
    faceGrad.addColorStop(1.0, '#78503a');
    g.fillStyle = faceGrad;
    g.beginPath();
    g.ellipse(px, py, 56, 72, 0, 0, Math.PI * 2);
    g.fill();
    // Groomed dark hair sweep
    g.fillStyle = '#1c1917';
    g.beginPath();
    g.ellipse(px, py - 44, 58, 34, 0, Math.PI, Math.PI * 2);
    g.fill();
    // Thin dark spectacles
    g.strokeStyle = '#18181b';
    g.lineWidth = 4;
    g.strokeRect(px - 38, py - 12, 30, 20);
    g.strokeRect(px + 8, py - 12, 30, 20);
    g.beginPath();
    g.moveTo(px - 8, py - 3);
    g.lineTo(px + 8, py - 3);
    g.stroke();

    // Bottom gold & crimson title strip
    g.fillStyle = 'rgba(20, 4, 6, 0.82)';
    g.fillRect(0, h * 0.80, w, h * 0.20);
    g.fillStyle = '#fde047';
    g.textAlign = 'left';
    g.font = '800 32px Georgia, serif';
    g.fillText('ORIENTAL SYMPHONY GALA', 34, h * 0.90);
    g.fillStyle = '#fca5a5';
    g.font = '600 17px Arial, sans-serif';
    g.fillText('STAGE 1 THEATRE  •  PJPAC 1 UTAMA', 34, h * 0.96);
  });

  // Poster 4 (Bottom): Iconic Black-and-Gold "THE WORLD BALLET TRIAL"
  const poster4Tex = makeTex(512, 640, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0.0, '#0c0b0e');
    bg.addColorStop(0.45, '#191714');
    bg.addColorStop(1.0, '#080709');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    // Subtle warm golden theatre beam from upper-right illuminating dancer below
    const beam = g.createRadialGradient(w * 0.62, h * 0.66, 15, w * 0.58, h * 0.68, 220);
    beam.addColorStop(0.0, 'rgba(234, 210, 156, 0.42)');
    beam.addColorStop(0.50, 'rgba(168, 134, 72, 0.16)');
    beam.addColorStop(1.0, 'rgba(8, 7, 9, 0.0)');
    g.fillStyle = beam;
    g.fillRect(0, 0, w, h);

    // Sculpted chiaroscuro classical ballet dancer torso & raised arms (stage photography look!)
    const dx = w * 0.56;
    const dy = h * 0.64;
    // Left raised graceful arm
    g.strokeStyle = '#d6c3a5';
    g.lineWidth = 22;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(dx - 34, dy + 10);
    g.quadraticCurveTo(dx - 115, dy + 35, dx - 92, dy + 118);
    g.stroke();
    // Right arched arm
    g.beginPath();
    g.moveTo(dx + 34, dy + 10);
    g.quadraticCurveTo(dx + 118, dy + 42, dx + 88, dy + 122);
    g.stroke();
    // Sculpted rim-lit torso & shoulders
    const torsoGrad = g.createLinearGradient(dx - 50, dy - 20, dx + 55, dy + 120);
    torsoGrad.addColorStop(0.0, '#f5e6cf');
    torsoGrad.addColorStop(0.45, '#9c8364');
    torsoGrad.addColorStop(1.0, '#241e18');
    g.fillStyle = torsoGrad;
    g.beginPath();
    g.moveTo(dx - 52, dy + 6);
    g.lineTo(dx + 52, dy + 6);
    g.lineTo(dx + 34, dy + 148);
    g.lineTo(dx - 34, dy + 148);
    g.closePath();
    g.fill();
    // Poised dancer head
    const headGrad = g.createRadialGradient(dx - 8, dy - 56, 4, dx, dy - 48, 36);
    headGrad.addColorStop(0.0, '#f5e7d0');
    headGrad.addColorStop(0.65, '#8c7252');
    headGrad.addColorStop(1.0, '#1f1a15');
    g.fillStyle = headGrad;
    g.beginPath();
    g.ellipse(dx, dy - 48, 28, 34, -0.08, 0, Math.PI * 2);
    g.fill();

    // Brushed metallic-gold stacked serif uppercase title in upper-left (EXACT photo layout!)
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

    // Thin metallic gold accent rule
    g.fillStyle = '#ca9a2e';
    g.fillRect(32, 266, 172, 3);
    g.fillStyle = '#e7dcc8';
    g.font = '600 16px Arial, sans-serif';
    g.fillText('MALAYSIA EDITION  •  2025', 32, 296);

    // Subtle crisp gold border hairline & venue footer
    g.strokeStyle = 'rgba(212, 175, 55, 0.55)';
    g.lineWidth = 4;
    g.strokeRect(10, 10, w - 20, h - 20);
    g.fillStyle = 'rgba(8, 7, 9, 0.72)';
    g.fillRect(14, h - 54, w - 28, 40);
    g.fillStyle = '#f3e3b4';
    g.textAlign = 'center';
    g.font = '700 17px Arial, sans-serif';
    g.fillText('STAGE 1  •  PJPAC 1 UTAMA', w * 0.5, h - 28);
  });

  // Mount all 4 frameless acrylic posters in one crisp vertical column on bulkhead left!
  addFramelessAcrylicPoster(poster1Tex, -2.93, 3.00, 0.56, 0.82); // Top: Green MOIFO
  addFramelessAcrylicPoster(poster2Tex, -2.93, 1.99, 0.56, 0.84); // 2nd: Crimson/BW
  addFramelessAcrylicPoster(poster3Tex, -2.94, 1.15, 0.72, 0.46); // 3rd: Chinese Gold/Crimson (landscape)
  addFramelessAcrylicPoster(poster4Tex, -2.93, 0.42, 0.56, 0.72); // Bottom: THE WORLD BALLET TRIAL

  // Brushed-Silver Vertical 4-Icon Restroom Plaque (Male / Female / Wheelchair / Left Arrow)
  const wcPlaqueTex = makeTex(256, 640, (g, w, h) => {
    // Satin brushed pewter-silver metal finish
    const mg = g.createLinearGradient(0, 0, w, h);
    mg.addColorStop(0.0, '#b9b5ad');
    mg.addColorStop(0.42, '#a7a39b');
    mg.addColorStop(0.75, '#99958d');
    mg.addColorStop(1.0, '#8d8981');
    g.fillStyle = mg;
    g.fillRect(0, 0, w, h);
    // Fine horizontal brushed-aluminum grain
    for (let y = 0; y < h; y += 3) {
      g.fillStyle = y % 6 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(30,28,26,0.05)';
      g.fillRect(0, y, w, 1.5);
    }
    // Crisp beveled frame edge
    g.strokeStyle = 'rgba(40,38,34,0.45)';
    g.lineWidth = 6;
    g.strokeRect(3, 3, w - 6, h - 6);

    const cx = w * 0.5;
    g.fillStyle = '#18181b';
    g.strokeStyle = '#18181b';

    // Icon 1 (y ~ 105): Crisp ISO Male pictogram
    g.beginPath();
    g.arc(cx, 54, 17, 0, Math.PI * 2);
    g.fill();
    g.beginPath();
    g.roundRect(cx - 26, 78, 52, 54, 12);
    g.fill();
    g.fillRect(cx - 18, 124, 15, 50);
    g.fillRect(cx + 3, 124, 15, 50);

    // Icon 2 (y ~ 260): Crisp ISO Female pictogram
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

    // Icon 3 (y ~ 420): Crisp ISO Wheelchair pictogram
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

    // Icon 4 (y ~ 558): Crisp bold Left-Pointing Arrow (←)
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
    roughness: 0.34,
    metalness: 0.62
  });
  placeMesh(tunnelG, new THREE.BoxGeometry(0.24, 0.64, 0.016), [brushedSilverMat, brushedSilverMat, brushedSilverMat, brushedSilverMat, wcPlaqueMat, brushedSilverMat], -2.34, 1.50, Z_BULKHEAD_FRONT + 0.034);

  // =========================================================================
  // 8. DROPPED WHITE FOREGROUND-RIGHT SOFFIT BULKHEAD + FLUSH CYAN-GREEN
  //    '← KELUAR' BOX + GLOWING LAVENDER-PURPLE GRIDDED CEILING LIGHTBOX
  // =========================================================================
  // Dropped smooth warm-white foreground-right soffit bulkhead (x = 0.08..2.74, y = 2.86..4.72, z = -1.10..-3.65)
  // Notice x = 2.74 stops slightly clear of right curtain glass (2.88) so tall upper-right glass shows past soffit corner!
  placeMesh(tunnelG, new THREE.BoxGeometry(2.66, 1.86, 2.55), whiteSoffitMat, 1.41, 3.79, -2.375);
  // Tiny red fire-sprinkler/sensor head tucked neatly at upper-right bulkhead corner (matching photo!)
  placeMesh(tunnelG, new THREE.CylinderGeometry(0.022, 0.028, 0.06, 8), redSprinklerMat, 2.76, Y_SOFFIT_BOT + 0.03, -3.08, 0, 0, Math.PI * 0.5);

  // Flush-mounted glowing cyan-green '← KELUAR' exit box DIRECTLY under white soffit (ZERO hanging rods!)
  const keluarTex = makeTex(512, 192, (g, w, h) => {
    const kg = g.createLinearGradient(0, 0, 0, h);
    kg.addColorStop(0.0, '#12b5ae');
    kg.addColorStop(0.5, '#0ca39c');
    kg.addColorStop(1.0, '#0a8f8a');
    g.fillStyle = kg;
    g.fillRect(0, 0, w, h);
    // Subtle luminous inner acrylic rim
    g.strokeStyle = 'rgba(204, 251, 241, 0.85)';
    g.lineWidth = 6;
    g.strokeRect(4, 4, w - 8, h - 8);
    // Bold pure-white left arrow + KELUAR
    g.fillStyle = '#ffffff';
    g.strokeStyle = '#ffffff';
    g.lineWidth = 14;
    g.lineCap = 'round';
    g.lineJoin = 'round';
    // Left arrow
    g.beginPath();
    g.moveTo(96, h * 0.50);
    g.lineTo(36, h * 0.50);
    g.stroke();
    g.beginPath();
    g.moveTo(64, h * 0.28);
    g.lineTo(32, h * 0.50);
    g.lineTo(64, h * 0.72);
    g.stroke();
    // Crisp bold KELUAR typography
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.font = '900 88px Arial, sans-serif';
    g.fillText('KELUAR', 112, h * 0.53);
  });
  const keluarFaceMat = new THREE.MeshStandardMaterial({
    map: keluarTex,
    emissive: '#2dd4bf',
    emissiveMap: keluarTex,
    emissiveIntensity: 1.42,
    roughness: 0.16
  });
  const keluarX = 2.40;
  const keluarZ = -3.48;
  // Flush white-aluminum top housing strip seated directly against soffit bottom (y = Y_SOFFIT_BOT)
  placeMesh(tunnelG, new THREE.BoxGeometry(0.84, 0.036, 0.11), whiteSoffitMat, keluarX, Y_SOFFIT_BOT - 0.018, keluarZ);
  // Glowing cyan-green exit sign box directly beneath housing (ZERO poles/rods!)
  placeMesh(
    tunnelG,
    new THREE.BoxGeometry(0.82, 0.27, 0.085),
    [whiteSoffitMat, whiteSoffitMat, whiteSoffitMat, whiteSoffitMat, keluarFaceMat, keluarFaceMat],
    keluarX,
    Y_SOFFIT_BOT - 0.171,
    keluarZ
  );

  // Glowing Translucent Lavender-Purple Gridded LED Ceiling Lightbox (z = -3.65 .. -23.50, x = 0.08 .. 2.86)
  const purpleDiffuserTex = makeTex(512, 512, (g, w, h) => {
    const base = g.createLinearGradient(0, 0, w, 0);
    base.addColorStop(0.0, '#b77dff');
    base.addColorStop(0.5, '#a662fa');
    base.addColorStop(1.0, '#9952f5');
    g.fillStyle = base;
    g.fillRect(0, 0, w, h);
    // Soft backlit translucent acrylic cassette hotspots (3 cols x 4 rows per tile)
    const cols = 3;
    const rows = 4;
    const cw = w / cols;
    const rh = h / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = (c + 0.5) * cw;
        const cy = (r + 0.5) * rh;
        const glow = g.createRadialGradient(cx, cy, 8, cx, cy, cw * 0.62);
        glow.addColorStop(0.0, 'rgba(242, 224, 255, 0.48)');
        glow.addColorStop(0.65, 'rgba(196, 148, 255, 0.16)');
        glow.addColorStop(1.0, 'rgba(128, 60, 220, 0.12)');
        g.fillStyle = glow;
        g.fillRect(c * cw, r * rh, cw, rh);
      }
    }
  }, { repeatX: 1, repeatY: 4.5 });

  const purpleLightboxMat = new THREE.MeshStandardMaterial({
    map: purpleDiffuserTex,
    emissive: '#b574ff',
    emissiveMap: purpleDiffuserTex,
    emissiveIntensity: 1.28,
    roughness: 0.22,
    side: THREE.DoubleSide
  });
  const purpleW = X_GLASS - X_SPINE; // 2.80m
  const purpleLen = Z_VAULT_END - (-3.65); // -19.85m
  const purpleLenAbs = Math.abs(purpleLen);
  const purpleMidZ = (-3.65 + Z_VAULT_END) * 0.5;
  const purpleMidX = (X_SPINE + X_GLASS) * 0.5;

  // Translucent glowing purple ceiling diffuser surface
  placeMesh(tunnelG, new THREE.PlaneGeometry(purpleW, purpleLenAbs), purpleLightboxMat, purpleMidX, Y_PURPLE_CEIL, purpleMidZ, Math.PI * 0.5);
  // Opaque light-sealing plenum backing above purple lightbox
  placeMesh(tunnelG, new THREE.BoxGeometry(purpleW + 0.10, 0.10, purpleLenAbs + 0.10), whiteSoffitMat, purpleMidX, Y_PURPLE_CEIL + 0.10, purpleMidZ);

  // TRUE 3D LIGHT-GREY ALUMINUM GRID MULLIONS proud 2.5cm below the glowing purple diffuser!
  // 4 longitudinal light-grey rails creating 3 crisp bays across the width
  for (let i = 0; i <= 3; i++) {
    const mx = X_SPINE + 0.04 + (purpleW - 0.08) * (i / 3);
    placeMesh(tunnelG, new THREE.BoxGeometry(0.068, 0.042, purpleLenAbs), lightGreyMullionMat, mx, Y_PURPLE_CEIL - 0.022, purpleMidZ);
  }
  // 18 transverse light-grey cross-mullions every 1.12m receding to far foyer!
  const crossMullionGeo = new THREE.BoxGeometry(purpleW, 0.038, 0.056);
  for (let mz = -3.72; mz >= Z_VAULT_END + 0.1; mz -= 1.12) {
    placeMesh(tunnelG, crossMullionGeo, lightGreyMullionMat, purpleMidX, Y_PURPLE_CEIL - 0.020, mz);
  }

  // =========================================================================
  // 9. OPEN WARM-LIT THEATRE FOYER / BAR AT FAR TUNNEL END (z = -23.5..-31.6)
  //    (ZERO dead-end billboard — true architectural depth & warm bar glow!)
  // =========================================================================
  {
    const foyerLen = Z_VAULT_END - Z_FOYER_END; // 8.10m
    const foyerMidZ = (Z_VAULT_END + Z_FOYER_END) * 0.5;
    const foyerFloorMat = new THREE.MeshStandardMaterial({ color: '#4c3e58', roughness: 0.34, metalness: 0.10 });
    const warmFoyerWallMat = new THREE.MeshStandardMaterial({
      color: '#c9b396',
      emissive: '#b8864c',
      emissiveIntensity: 0.28,
      roughness: 0.56
    });
    const darkFoyerMat = new THREE.MeshStandardMaterial({ color: '#26232c', roughness: 0.48, metalness: 0.18 });
    const warmBarGlowMat = new THREE.MeshStandardMaterial({
      color: '#fff3d6',
      emissive: '#ffcf7d',
      emissiveIntensity: 1.48,
      roughness: 0.20
    });
    const cyanBarScreenMat = new THREE.MeshStandardMaterial({
      color: '#bae6fd',
      emissive: '#38bdf8',
      emissiveIntensity: 1.38,
      roughness: 0.18
    });

    // Foyer floor, warm plaster ceiling, back wall & side walls
    placeMesh(tunnelG, new THREE.PlaneGeometry(7.2, foyerLen + 0.4), foyerFloorMat, 0.45, Y_FLOOR, foyerMidZ, -Math.PI * 0.5);
    placeMesh(tunnelG, new THREE.PlaneGeometry(7.2, foyerLen + 0.4), darkFoyerMat, 0.45, 3.62, foyerMidZ, Math.PI * 0.5);
    placeMesh(tunnelG, new THREE.BoxGeometry(7.2, 3.70, 0.24), warmFoyerWallMat, 0.45, 1.88, Z_FOYER_END);
    placeMesh(tunnelG, new THREE.BoxGeometry(0.28, 3.70, foyerLen), bulkheadPlasterMat, -2.55, 1.88, foyerMidZ);
    placeMesh(tunnelG, new THREE.BoxGeometry(0.28, 3.70, foyerLen), darkFoyerMat, 3.55, 1.88, foyerMidZ);

    // Clean matte-grey exit pier terminating left arch smoothly into brighter foyer
    placeMesh(tunnelG, new THREE.BoxGeometry(0.45, 3.85, 0.55), bulkheadPlasterMat, -2.35, 1.95, Z_VAULT_END - 0.25);

    // Warm-lit Theatre Refreshment Bar Counter & Glowing Back-Bar Shelves (visible at vanishing point!)
    const barZ = -28.4;
    placeMesh(tunnelG, new THREE.BoxGeometry(2.90, 1.04, 0.68), darkFoyerMat, 0.25, Y_FLOOR + 0.52, barZ);
    placeMesh(tunnelG, new THREE.BoxGeometry(3.00, 0.07, 0.78), warmFoyerWallMat, 0.25, Y_FLOOR + 1.07, barZ);
    // Warm under-counter LED strip
    placeMesh(tunnelG, new THREE.BoxGeometry(2.84, 0.04, 0.04), warmBarGlowMat, 0.25, Y_FLOOR + 0.96, barZ + 0.36);
    // Backlit golden refreshment bar backwall & display shelves
    placeMesh(tunnelG, new THREE.BoxGeometry(3.40, 2.55, 0.16), warmBarGlowMat, 0.25, 1.85, -30.55);
    for (const sy of [1.25, 1.75, 2.25]) {
      placeMesh(tunnelG, new THREE.BoxGeometry(3.30, 0.05, 0.26), darkFoyerMat, 0.25, sy, -30.38);
    }
    // Iconic small glowing blue-cyan bar POS / digital menu highlight visible at exact vanishing point of photo!
    placeMesh(tunnelG, new THREE.BoxGeometry(0.72, 0.44, 0.06), cyanBarScreenMat, 0.35, 1.62, -29.95);
    // 4 slender barstools in front of the theatre refreshment bar
    const stoolSeatGeo = new THREE.CylinderGeometry(0.18, 0.16, 0.06, 7);
    const stoolLegGeo = new THREE.CylinderGeometry(0.025, 0.032, 0.74, 6, 1, true);
    for (let s = 0; s < 4; s++) {
      const sx = -0.78 + s * 0.68;
      placeMesh(tunnelG, stoolSeatGeo, deepBlackMat, sx, Y_FLOOR + 0.76, barZ + 0.62);
      placeMesh(tunnelG, stoolLegGeo, brushedSilverMat, sx, Y_FLOOR + 0.38, barZ + 0.62);
    }

    // Right foyer warm-lit theatre arcade bays & glowing recessed ceiling downlights
    for (let bz = -24.8; bz >= -30.2; bz -= 2.4) {
      placeMesh(tunnelG, new THREE.BoxGeometry(0.24, 3.60, 0.28), deepBlackMat, 3.22, 1.82, bz);
      placeMesh(tunnelG, new THREE.PlaneGeometry(1.75, 2.85), warmFoyerWallMat, 3.38, 1.65, bz - 1.2, 0, -Math.PI * 0.5);
      // Warm foyer ceiling downlight disc
      placeMesh(tunnelG, new THREE.CircleGeometry(0.16, 8), warmBarGlowMat, 0.35, 3.58, bz, Math.PI * 0.5);
      placeMesh(tunnelG, new THREE.CircleGeometry(0.14, 8), warmBarGlowMat, 2.10, 3.58, bz, Math.PI * 0.5);
    }
    // Warm backlit theatre lobby glow strips framing the foyer entrance
    placeMesh(tunnelG, new THREE.BoxGeometry(0.12, 2.65, 0.10), warmBarGlowMat, -1.95, 1.60, Z_VAULT_END - 0.60);
    // Distant café table + 2 chairs on right foyer edge
    placeMesh(tunnelG, new THREE.CylinderGeometry(0.36, 0.36, 0.04, 8), warmFoyerWallMat, 2.15, Y_FLOOR + 0.74, -25.8);
    placeMesh(tunnelG, new THREE.CylinderGeometry(0.04, 0.05, 0.72, 6, 1, true), deepBlackMat, 2.15, Y_FLOOR + 0.36, -25.8);
  }

  // =========================================================================
  // 10. PLUSH ROUNDED YELLOW & CORAL-ORANGE OTTOMAN BENCHES ON SLENDER SILVER
  //     LEGS + PURPLE WINDOW PIER + WHITE FIDDLE-LEAF FIG PLANTER + SUITCASE
  //     + SCULPTED SEATED VISITORS
  // =========================================================================
  function makeFabricMat(hexColor, seed) {
    const tex = makeTex(256, 256, (g, w, h) => {
      g.fillStyle = hexColor;
      g.fillRect(0, 0, w, h);
      const rand = seededRand(seed);
      // Fine woven linen/boucle upholstery micro-texture + soft cushion seam sheen
      for (let y = 0; y < h; y += 3) {
        g.fillStyle = y % 6 === 0 ? 'rgba(255,255,255,0.055)' : 'rgba(20,12,8,0.05)';
        g.fillRect(0, y, w, 1.5);
      }
      for (let x = 0; x < w; x += 4) {
        g.fillStyle = x % 8 === 0 ? 'rgba(255,255,255,0.035)' : 'rgba(20,12,8,0.035)';
        g.fillRect(x, 0, 1.5, h);
      }
      for (let i = 0; i < 600; i++) {
        g.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)';
        g.fillRect(rand() * w, rand() * h, 2, 2);
      }
    }, { repeatX: 2, repeatY: 2 });
    return new THREE.MeshStandardMaterial({ map: tex, roughness: 0.80, metalness: 0.02 });
  }

  const yellowUpholMat = makeFabricMat('#eccb26', 901);
  const coralOrangeMat = makeFabricMat('#e56638', 902);
  const apricotBenchMat = makeFabricMat('#e59568', 903);

  // Rounded-rectangle plush beveled ottoman cushion geometry (ExtrudeGeometry -> pillowy edges!)
  function createRoundedOttomanGeo(w = 0.62, len = 1.14, r = 0.11, coreH = 0.13, bevel = 0.044) {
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
    // Rotate flat so cushion spans X (width) x Z (length), extruded upward along +Y!
    geo.rotateX(-Math.PI * 0.5);
    return geo;
  }

  const ottomanGeo = createRoundedOttomanGeo(0.62, 1.12, 0.11, 0.12, 0.044); // total thickness ~0.208m
  const legGeo = new THREE.CylinderGeometry(0.022, 0.019, 0.245, 7, 1, true);
  const glideGeo = new THREE.CylinderGeometry(0.022, 0.023, 0.018, 6);

  const benchSpecs = [
    { x: 1.94, z: -4.25, mat: yellowUpholMat },   // Bench 1: Canary Yellow (foreground)
    { x: 1.98, z: -7.15, mat: coralOrangeMat },   // Bench 2: Coral-Orange
    { x: 1.98, z: -9.85, mat: apricotBenchMat },  // Bench 3: Warm Apricot-Coral
    { x: 1.98, z: -14.80, mat: yellowUpholMat },  // Bench 4: Canary Yellow
    { x: 1.98, z: -18.20, mat: coralOrangeMat }   // Bench 5: Coral-Orange
  ];
  for (const bs of benchSpecs) {
    // Plush rounded cushion hovering cleanly at y = 0.25..0.46 on slender silver legs
    placeMesh(tunnelG, ottomanGeo, bs.mat, bs.x, Y_FLOOR + 0.255, bs.z);
    // Soft grounded ottoman AO shadow pad beneath entire bench
    addContactAO(bs.x, bs.z, 0.92, 1.42);
    // 4 slender cylindrical brushed-silver corner legs + black floor glides
    for (const lx of [-0.21, 0.21]) {
      for (const lz of [-0.43, 0.43]) {
        placeMesh(tunnelG, legGeo, brushedSilverMat, bs.x + lx, Y_FLOOR + 0.125, bs.z + lz);
        placeMesh(tunnelG, glideGeo, deepBlackMat, bs.x + lx, Y_FLOOR + 0.009, bs.z + lz);
        addContactAO(bs.x + lx, bs.z + lz, 0.14, 0.14);
      }
    }
  }

  // Glossy Deep-Plum Rolling Cabin Suitcase tucked right between Bench 1 & Bench 2 (matching photo!)
  {
    const sx = 2.06;
    const sz = -5.78;
    const suitcaseMat = new THREE.MeshStandardMaterial({ color: '#4c2c72', roughness: 0.26, metalness: 0.22 });
    placeMesh(tunnelG, new THREE.BoxGeometry(0.24, 0.50, 0.36), suitcaseMat, sx, Y_FLOOR + 0.30, sz, 0, 0.18, 0);
    // Molded horizontal ribs on hardshell face
    for (const ry of [0.18, 0.30, 0.42]) {
      placeMesh(tunnelG, new THREE.BoxGeometry(0.252, 0.02, 0.34), suitcaseMat, sx, Y_FLOOR + ry, sz, 0, 0.18, 0);
    }
    // Twin slender silver telescopic handle rods + black grip bar
    const rodGeo = new THREE.CylinderGeometry(0.009, 0.009, 0.34, 5, 1, true);
    for (const dz of [-0.075, 0.075]) {
      placeMesh(tunnelG, rodGeo, brushedSilverMat, sx + 0.04, Y_FLOOR + 0.72, sz + dz);
    }
    placeMesh(tunnelG, new THREE.BoxGeometry(0.028, 0.026, 0.19), deepBlackMat, sx + 0.04, Y_FLOOR + 0.89, sz);
    // 4 tiny spinner wheels + grounded shadow
    const wheelGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.02, 6);
    for (const wx of [-0.08, 0.08]) {
      for (const wz of [-0.13, 0.13]) {
        placeMesh(tunnelG, wheelGeo, deepBlackMat, sx + wx, Y_FLOOR + 0.024, sz + wz, 0, 0, Math.PI * 0.5);
      }
    }
    addContactAO(sx, sz, 0.42, 0.54);
  }

  // Anatomically Sculpted Seated Malaysian Visitors on Bench 1 (Yellow) & Bench 2 (Coral-Orange)
  // Lean shared smooth capsule/sphere geometries (< 650 tris/visitor!), knees cleanly over seat, shoes on floor!
  const vHipsGeo = new THREE.CapsuleGeometry(0.125, 0.14, 2, 7);
  const vTorsoGeo = new THREE.CapsuleGeometry(0.155, 0.28, 2, 8);
  const vJacketGeo = new THREE.CapsuleGeometry(0.088, 0.28, 2, 6);
  const vNeckGeo = new THREE.CylinderGeometry(0.052, 0.058, 0.09, 6, 1, true);
  const vHeadGeo = new THREE.SphereGeometry(0.098, 9, 7);
  const vHairGeo = new THREE.SphereGeometry(0.104, 9, 6, 0, Math.PI * 2, 0, Math.PI * 0.62);
  const vUpperArmGeo = new THREE.CapsuleGeometry(0.048, 0.20, 2, 6);
  const vForearmGeo = new THREE.CapsuleGeometry(0.036, 0.20, 2, 6);
  const vHandGeo = new THREE.SphereGeometry(0.036, 5, 4);
  const vThighGeo = new THREE.CapsuleGeometry(0.072, 0.32, 2, 7);
  const vCalfGeo = new THREE.CapsuleGeometry(0.054, 0.34, 2, 6);
  const vShoeGeo = new THREE.CapsuleGeometry(0.046, 0.13, 2, 6);
  const vPhoneBodyGeo = new THREE.BoxGeometry(0.075, 0.014, 0.135);
  const vPhoneScrGeo = new THREE.PlaneGeometry(0.064, 0.118);
  const vShoeMat = new THREE.MeshStandardMaterial({ color: '#1b1d22', roughness: 0.68 });
  const vPhoneGlowMat = new THREE.MeshStandardMaterial({
    color: '#e0f2fe',
    emissive: '#93c5fd',
    emissiveIntensity: 0.95,
    roughness: 0.15
  });

  function addSeatedVisitor({ x, z, rotY, shirtHex, pantsHex, skinHex, hairHex, jacketHex = null }) {
    const vg = new THREE.Group();
    vg.position.set(x, Y_FLOOR, z);
    vg.rotation.set(0, rotY, 0);
    tunnelG.add(vg);

    const shirtMat = new THREE.MeshStandardMaterial({ color: shirtHex, roughness: 0.84 });
    const pantsMat = new THREE.MeshStandardMaterial({ color: pantsHex, roughness: 0.86 });
    const skinMat = new THREE.MeshStandardMaterial({ color: skinHex, roughness: 0.62 });
    const hairMat = new THREE.MeshStandardMaterial({ color: hairHex, roughness: 0.72 });
    const jacketMat = jacketHex ? new THREE.MeshStandardMaterial({ color: jacketHex, roughness: 0.82 }) : null;

    // Pelvis / seated hips resting snugly on cushion top (y = 0.45)
    const hips = placeMesh(vg, vHipsGeo, pantsMat, 0, 0.50, -0.02, 0, 0, Math.PI * 0.5);
    hips.scale.set(1.0, 0.92, 0.95);

    // Tapered natural torso slightly leaning forward reading smartphone
    const torsoG = new THREE.Group();
    torsoG.position.set(0, 0.54, -0.03);
    torsoG.rotation.set(0.18, 0, 0);
    vg.add(torsoG);

    const torso = placeMesh(torsoG, vTorsoGeo, shirtMat, 0, 0.24, 0);
    torso.scale.set(1.08, 1.0, 0.74);

    if (jacketMat) {
      const jL = placeMesh(torsoG, vJacketGeo, jacketMat, -0.105, 0.24, 0.015);
      const jR = placeMesh(torsoG, vJacketGeo, jacketMat, 0.105, 0.24, 0.015);
      jL.scale.set(0.95, 1.0, 0.82);
      jR.scale.set(0.95, 1.0, 0.82);
    }

    // Neck & tilted head looking down slightly toward phone
    placeMesh(torsoG, vNeckGeo, skinMat, 0, 0.49, 0.01);
    const headG = new THREE.Group();
    headG.position.set(0, 0.59, 0.03);
    headG.rotation.set(0.32, -0.14, 0);
    torsoG.add(headG);
    const head = placeMesh(headG, vHeadGeo, skinMat, 0, 0, 0);
    head.scale.set(0.92, 1.12, 0.98);
    // Styled hair crown & back hair volume
    const hair = placeMesh(headG, vHairGeo, hairMat, 0, 0.014, -0.012);
    hair.scale.set(0.95, 1.08, 1.04);

    // Relaxed arms bent at elbows holding smartphone in front of chest
    const sleeveMat = jacketMat || shirtMat;
    for (const side of [-1, 1]) {
      placeMesh(torsoG, vUpperArmGeo, sleeveMat, side * 0.20, 0.25, 0.05, -0.45, 0, side * 0.16);
      placeMesh(torsoG, vForearmGeo, jacketMat ? sleeveMat : skinMat, side * 0.12, 0.14, 0.21, Math.PI * 0.42, -side * 0.48, 0);
      placeMesh(torsoG, vHandGeo, skinMat, side * 0.045, 0.14, 0.30);
    }
    // Smartphone cradled in hands
    placeMesh(torsoG, vPhoneBodyGeo, deepBlackMat, 0, 0.145, 0.31, -0.35, 0, 0);
    placeMesh(torsoG, vPhoneScrGeo, vPhoneGlowMat, 0, 0.153, 0.312, -Math.PI * 0.5 - 0.35, 0, 0);

    // Properly bent seated legs: horizontal thighs over cushion edge + vertical calves + shoes planted at y=0.04!
    for (const side of [-1, 1]) {
      const lx = side * 0.115;
      placeMesh(vg, vThighGeo, pantsMat, lx, 0.51, 0.18, Math.PI * 0.48, side * 0.06, 0);
      placeMesh(vg, vCalfGeo, pantsMat, lx + side * 0.02, 0.26, 0.38, -0.06, 0, 0);
      const shoe = placeMesh(vg, vShoeGeo, vShoeMat, lx + side * 0.02, 0.044, 0.45, Math.PI * 0.5, side * 0.08, 0);
      shoe.scale.set(1.05, 1.0, 0.78);
    }
    // Grounded contact shadow under visitor's feet on the purple terrazzo floor!
    const footWorldX = x + Math.sin(rotY) * 0.44;
    const footWorldZ = z + Math.cos(rotY) * 0.44;
    addContactAO(footWorldX, footWorldZ, 0.56, 0.44);
  }

  // Visitor 1 on Foreground Yellow Bench (Man in black crew-neck tee & charcoal pants facing corridor, matching photo!)
  addSeatedVisitor({
    x: 1.88,
    z: -4.42,
    rotY: -Math.PI * 0.5 + 0.18,
    shirtHex: '#18181c',
    pantsHex: '#1e2028',
    skinHex: '#e2bc9c',
    hairHex: '#191615'
  });

  // Visitor 2 on 2nd Coral-Orange Bench (Visitor in chambray denim jacket over white tee, matching photo!)
  addSeatedVisitor({
    x: 1.92,
    z: -7.28,
    rotY: -Math.PI * 0.5 - 0.12,
    shirtHex: '#f1f5f9',
    jacketHex: '#4f6278',
    pantsHex: '#2c3240',
    skinHex: '#ebd0b8',
    hairHex: '#201b18'
  });

  // Matte Royal-Purple Structural Window Column Piers (matching photo!)
  for (const pz of [-8.45, -16.80]) {
    placeMesh(tunnelG, new THREE.BoxGeometry(0.40, Y_PURPLE_CEIL - Y_FLOOR, 0.46), purplePierMat, X_GLASS - 0.20, (Y_PURPLE_CEIL + Y_FLOOR) * 0.5, pz);
    addContactAO(X_GLASS - 0.20, pz, 0.62, 0.68);
  }

  // White Square Architectural Planter + Lush Sculpted Fiddle-Leaf Fig Tree (Ficus lyrata)
  {
    const px = 1.92;
    const pz = -12.35;
    const planterMat = new THREE.MeshStandardMaterial({ color: '#f4f4f2', roughness: 0.44, metalness: 0.04 });
    const soilMat = new THREE.MeshStandardMaterial({ color: '#3b2e26', roughness: 0.92 });
    const barkMat = new THREE.MeshStandardMaterial({ color: '#5c4636', roughness: 0.86 });

    // Clean matte-white tapered architectural planter box + rim lip + dark soil bed
    placeMesh(tunnelG, new THREE.CylinderGeometry(0.37, 0.31, 0.58, 4), planterMat, px, Y_FLOOR + 0.29, pz, 0, Math.PI * 0.25);
    placeMesh(tunnelG, new THREE.BoxGeometry(0.55, 0.045, 0.55), planterMat, px, Y_FLOOR + 0.57, pz);
    placeMesh(tunnelG, new THREE.BoxGeometry(0.47, 0.03, 0.47), soilMat, px, Y_FLOOR + 0.55, pz);
    addContactAO(px, pz, 0.78, 0.78);

    // Custom Alpha-Cutout Violin-Shaped Fiddle-Leaf Fig Blade Texture (ZERO green spheres!)
    const figLeafTex = makeTex(256, 256, (g, w, h) => {
      g.clearRect(0, 0, w, h);
      const lg = g.createLinearGradient(0, h, 0, 0);
      lg.addColorStop(0.0, '#1e4a22');
      lg.addColorStop(0.5, '#2d6a32');
      lg.addColorStop(1.0, '#448c42');
      g.fillStyle = lg;
      // Authentic lyre / fiddle-shaped leaf silhouette
      g.beginPath();
      g.moveTo(w * 0.50, h * 0.96);
      g.bezierCurveTo(w * 0.18, h * 0.88, w * 0.14, h * 0.64, w * 0.27, h * 0.48);
      g.bezierCurveTo(w * 0.10, h * 0.30, w * 0.16, h * 0.06, w * 0.50, h * 0.03);
      g.bezierCurveTo(w * 0.84, h * 0.06, w * 0.90, h * 0.30, w * 0.73, h * 0.48);
      g.bezierCurveTo(w * 0.86, h * 0.64, w * 0.82, h * 0.88, w * 0.50, h * 0.96);
      g.closePath();
      g.fill();
      // Subtle glossy waxy highlight & pale-chartreuse midrib + lateral veins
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

    // Multi-stemmed woody trunk + 42 individually fanned broad fiddle-leaf blades!
    const stems = [
      { ox: 0.00, oz: 0.00, h: 1.18, tx: 0.05, tz: -0.04 },
      { ox: -0.07, oz: 0.06, h: 0.95, tx: -0.14, tz: 0.12 },
      { ox: 0.08, oz: -0.05, h: 0.88, tx: 0.14, tz: -0.10 }
    ];
    for (const st of stems) {
      placeMesh(tunnelG, new THREE.CylinderGeometry(0.014, 0.026, st.h, 7), barkMat, px + st.ox, Y_FLOOR + 0.55 + st.h * 0.5, pz + st.oz, st.tz, 0, -st.tx);
    }
    const leafGeo = new THREE.PlaneGeometry(0.34, 0.42, 1, 2);
    // Gentle organic cup-curve on leaf geometry
    const lPos = leafGeo.attributes.position;
    for (let k = 0; k < lPos.count; k++) {
      const ly = lPos.getY(k);
      lPos.setZ(k, -0.042 * (ly - 0.04) * (ly - 0.04) * 4);
    }
    leafGeo.computeVertexNormals();

    const randLeaf = seededRand(5519);
    for (let i = 0; i < 42; i++) {
      const tier = i / 42; // 0 bottom crown -> 1 top crown
      const ang = i * 2.39996; // golden angle phyllotaxis!
      const rad = (0.14 + (1 - Math.abs(tier - 0.48)) * 0.34) * (0.85 + randLeaf() * 0.30);
      const ly = Y_FLOOR + 0.96 + tier * 0.92;
      const lx = px + Math.cos(ang) * rad;
      const lz = pz + Math.sin(ang) * rad;
      const tilt = 0.42 + (1 - tier) * 0.58;
      const m = placeMesh(tunnelG, leafGeo, figLeafMat, lx, ly, lz, tilt, -ang + Math.PI * 0.5, (randLeaf() - 0.5) * 0.35);
      const sc = 0.78 + randLeaf() * 0.44;
      m.scale.setScalar(sc);
    }
  }

  // =========================================================================
  // 11. FULL-HEIGHT BLACK-FRAMED PANORAMIC GLASS CURTAIN WALL + SPECULAR SHEEN
  //     + SLENDER MULTI-TONE DIAGONAL METALLIC EXTERIOR FINS + LUSH TREES
  //     + DETAILED 3D SUNLIT PJ TOWERS
  // =========================================================================
  const glassSpanLen = 25.4; // z = +1.90 .. -23.50
  const glassMidZ = -10.80;

  // Realistic glass specular/fresnel sheen map (subtle cool daylight reflections + delicate diagonal glints)
  const glassSheenTex = makeTex(512, 512, (g, w, h) => {
    const gg = g.createLinearGradient(0, 0, 0, h);
    gg.addColorStop(0.0, 'rgba(224, 242, 254, 0.34)');
    gg.addColorStop(0.45, 'rgba(205, 224, 248, 0.16)');
    gg.addColorStop(0.75, 'rgba(186, 178, 225, 0.22)'); // subtle purple interior bounce on glass
    gg.addColorStop(1.0, 'rgba(148, 163, 184, 0.28)');
    g.fillStyle = gg;
    g.fillRect(0, 0, w, h);
    // Crisp architectural specular reflection streaks
    g.fillStyle = 'rgba(255, 255, 255, 0.18)';
    g.beginPath();
    g.moveTo(w * 0.12, 0);
    g.lineTo(w * 0.24, 0);
    g.lineTo(w * 0.08, h);
    g.lineTo(0, h);
    g.closePath();
    g.fill();
    g.beginPath();
    g.moveTo(w * 0.62, 0);
    g.lineTo(w * 0.70, 0);
    g.lineTo(w * 0.52, h);
    g.lineTo(w * 0.45, h);
    g.closePath();
    g.fill();
  }, { repeatX: 6, repeatY: 1, alpha: true });

  const curtainGlassMat = new THREE.MeshStandardMaterial({
    color: '#d8ecfc',
    map: glassSheenTex,
    roughness: 0.06,
    metalness: 0.32,
    envMapIntensity: 1.32,
    transparent: true,
    opacity: 0.24,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  placeMesh(tunnelG, new THREE.PlaneGeometry(glassSpanLen, 4.55), curtainGlassMat, X_GLASS, 2.30, glassMidZ, 0, -Math.PI * 0.5);

  // Sleek full-height matte-black anodized aluminum curtain-wall mullions & guard transoms
  const vMullionGeo = new THREE.BoxGeometry(0.14, 4.55, 0.085);
  for (let mz = 1.65; mz >= Z_VAULT_END - 0.1; mz -= 1.15) {
    placeMesh(tunnelG, vMullionGeo, matteBlackMat, X_GLASS, 2.30, mz);
  }
  // Horizontal guard transom rail (y = 1.02), base shoe (0.10), ceiling tie (3.44), upper header (4.42)
  placeMesh(tunnelG, new THREE.BoxGeometry(0.15, 0.10, glassSpanLen), matteBlackMat, X_GLASS, 1.02, glassMidZ);
  placeMesh(tunnelG, new THREE.BoxGeometry(0.15, 0.09, glassSpanLen), matteBlackMat, X_GLASS, 0.08, glassMidZ);
  placeMesh(tunnelG, new THREE.BoxGeometry(0.15, 0.11, glassSpanLen), matteBlackMat, X_GLASS, Y_PURPLE_CEIL + 0.03, glassMidZ);
  placeMesh(tunnelG, new THREE.BoxGeometry(0.16, 0.12, glassSpanLen), matteBlackMat, X_GLASS, 4.46, glassMidZ);

  // Subtle red fire-alarm/sprinkler accent nodes along upper window mullions (photo-authentic micro-detail!)
  placeMesh(tunnelG, new THREE.BoxGeometry(0.05, 0.08, 0.05), redSprinklerMat, X_GLASS - 0.08, 3.06, -5.25);

  // Slender Multi-Tone Metallic Diagonal Exterior Facade Fins (Terracotta-Copper, Bronze, Champagne-Silver, Slate-Pewter!)
  const finMats = [
    new THREE.MeshStandardMaterial({ color: '#bd5f38', roughness: 0.32, metalness: 0.62 }), // warm terracotta-copper
    new THREE.MeshStandardMaterial({ color: '#7d5b44', roughness: 0.30, metalness: 0.68 }), // metallic bronze
    new THREE.MeshStandardMaterial({ color: '#cfd4dc', roughness: 0.24, metalness: 0.78 }), // brushed champagne-silver
    new THREE.MeshStandardMaterial({ color: '#8f96a2', roughness: 0.30, metalness: 0.72 })  // satin slate-pewter
  ];
  const slenderFinGeo = new THREE.BoxGeometry(0.32, 5.45, 0.105);
  let finIdx = 0;
  for (let fz = 1.55; fz >= Z_VAULT_END + 0.2; fz -= 0.92) {
    // Rhythmic slender criss-cross diagonal tilt matching 1 Utama E's real architectural fins!
    const tilt = finIdx % 3 === 0 ? -0.17 : 0.19;
    const xOff = X_GLASS + 0.56 + (finIdx % 2) * 0.26;
    placeMesh(tunnelG, slenderFinGeo, finMats[finIdx % finMats.length], xOff, 2.25, fz, tilt, 0, 0);
    finIdx++;
  }

  // Lush Green Tropical Malaysian Trees visible right outside the lower-right glass curtain wall!
  const tropicalTreeTex = makeTex(256, 256, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    const rand = seededRand(30307);
    // Layered organic rain-tree & palm frond leaves (zero solid green circles!)
    for (let i = 0; i < 68; i++) {
      const a = rand() * Math.PI * 2;
      const dist = Math.sqrt(rand()) * w * 0.38;
      const cx = w * 0.5 + Math.cos(a) * dist;
      const cy = h * 0.52 + Math.sin(a) * dist * 0.85;
      const rx = 14 + rand() * 24;
      const ry = 7 + rand() * 12;
      const shade = rand();
      g.save();
      g.translate(cx, cy);
      g.rotate(a + (rand() - 0.5) * 0.8);
      if (shade < 0.32) g.fillStyle = '#1e4f24';
      else if (shade < 0.72) g.fillStyle = '#337634';
      else g.fillStyle = '#5da143';
      g.beginPath();
      g.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }
    // Delicate palm-frond tips poking upward
    g.strokeStyle = '#6db54b';
    g.lineWidth = 3;
    for (let f = 0; f < 9; f++) {
      const fa = -Math.PI * 0.85 + (f / 8) * Math.PI * 0.7;
      g.beginPath();
      g.moveTo(w * 0.5, h * 0.52);
      g.quadraticCurveTo(w * 0.5 + Math.cos(fa) * 65, h * 0.32, w * 0.5 + Math.cos(fa) * 112, h * 0.52 + Math.sin(fa) * 105);
      g.stroke();
    }
  }, { alpha: true });

  const tropicalTreeMat = new THREE.MeshStandardMaterial({
    map: tropicalTreeTex,
    alphaTest: 0.42,
    roughness: 0.68,
    metalness: 0.02,
    side: THREE.DoubleSide
  });
  const treeCardGeo = new THREE.PlaneGeometry(2.35, 2.05);
  const randTree = seededRand(4419);
  for (let tz = 0.6; tz >= -21.5; tz -= 1.85) {
    const tx = X_GLASS + 1.38 + (randTree() - 0.5) * 0.32;
    const ty = 0.62 + (randTree() - 0.5) * 0.30;
    placeMesh(tunnelG, treeCardGeo, tropicalTreeMat, tx, ty, tz, 0, -Math.PI * 0.5 + (randTree() - 0.5) * 0.45, (randTree() - 0.5) * 0.14);
    placeMesh(tunnelG, treeCardGeo, tropicalTreeMat, tx + 0.18, ty - 0.15, tz - 0.42, 0, -Math.PI * 0.5 + 0.55, 0.08);
  }

  // Detailed 3D Sunlit PJ Office / One World Hotel Towers + Bright Tropical Afternoon Sky Backdrop!
  const concreteSlabMat = new THREE.MeshStandardMaterial({
    color: '#dcdcd8',
    emissive: '#cfd4dc',
    emissiveIntensity: 0.24,
    roughness: 0.58,
    metalness: 0.06
  });
  const recessedTowerGlassMat = new THREE.MeshStandardMaterial({
    color: '#4b5a6b',
    roughness: 0.18,
    metalness: 0.58
  });
  const towerPierMat = new THREE.MeshStandardMaterial({
    color: '#e6e6e2',
    emissive: '#d8dce2',
    emissiveIntensity: 0.22,
    roughness: 0.52
  });

  // 3D Sculpted Recessed Multi-Storey PJ / One World Hotel Facade Blocks right outside the trees!
  const towerSpecs = [
    { z: -0.6, len: 5.4, x: X_GLASS + 2.08, yBot: 1.05, yTop: 4.85, tiers: 5 },
    { z: -7.2, len: 6.2, x: X_GLASS + 2.22, yBot: 1.15, yTop: 4.95, tiers: 5 },
    { z: -15.0, len: 6.8, x: X_GLASS + 2.18, yBot: 1.10, yTop: 4.75, tiers: 4 },
    { z: -22.2, len: 5.6, x: X_GLASS + 2.30, yBot: 1.00, yTop: 4.55, tiers: 4 }
  ];
  for (const tw of towerSpecs) {
    const th = tw.yTop - tw.yBot;
    const tmy = (tw.yBot + tw.yTop) * 0.5;
    // Recessed dark tinted curtain-glass core
    placeMesh(tunnelG, new THREE.BoxGeometry(0.18, th, tw.len), recessedTowerGlassMat, tw.x + 0.14, tmy, tw.z);
    // Projecting horizontal sunlit concrete balcony/spandrel slabs (true 3D architectural relief!)
    for (let t = 0; t <= tw.tiers; t++) {
      const sy = tw.yBot + (th * t) / tw.tiers;
      placeMesh(tunnelG, new THREE.BoxGeometry(0.38, 0.22, tw.len + 0.12), concreteSlabMat, tw.x, sy, tw.z);
    }
    // Projecting vertical architectural concrete piers / sunshades
    const numPiers = Math.max(2, Math.round(tw.len / 1.9));
    for (let p = 0; p <= numPiers; p++) {
      const pz = tw.z - tw.len * 0.5 + (tw.len * p) / numPiers;
      placeMesh(tunnelG, new THREE.BoxGeometry(0.32, th + 0.16, 0.24), towerPierMat, tw.x + 0.02, tmy, pz);
    }
  }

  // Bright Sunlit Malaysian Afternoon Overcast Sky & Distant Bandar Utama Skyline Backdrop
  const pjSkyTex = makeTex(1024, 512, (g, w, h) => {
    const sky = g.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0.00, '#dbeafe');
    sky.addColorStop(0.32, '#eaf2f8');
    sky.addColorStop(0.62, '#e2e8f0');
    sky.addColorStop(1.00, '#9fb8a8');
    g.fillStyle = sky;
    g.fillRect(0, 0, w, h);

    // Soft bright overcast tropical cloud bands
    const rand = seededRand(6061);
    for (let i = 0; i < 18; i++) {
      const cx = rand() * w;
      const cy = rand() * h * 0.42;
      const cw = 90 + rand() * 190;
      const ch = 22 + rand() * 44;
      const cl = g.createRadialGradient(cx, cy, 8, cx, cy, cw * 0.55);
      cl.addColorStop(0, 'rgba(255, 255, 255, 0.62)');
      cl.addColorStop(1, 'rgba(255, 255, 255, 0.0)');
      g.fillStyle = cl;
      g.fillRect(cx - cw, cy - ch, cw * 2, ch * 2);
    }

    // Distant sunlit PJ / KPMG / Bandar Utama high-rise silhouettes
    const towers = [
      [30, 120, 115, 360, '#d8dce2'],
      [175, 85, 130, 395, '#e2e6ec'],
      [340, 145, 145, 335, '#cfd6df'],
      [510, 95, 135, 385, '#dce2ea'],
      [685, 130, 140, 350, '#d5dce4'],
      [855, 105, 130, 375, '#e0e5ec']
    ];
    for (const [bx, by, bw, bh, bc] of towers) {
      g.fillStyle = bc;
      g.fillRect(bx, by, bw, bh);
      g.fillStyle = 'rgba(71, 85, 105, 0.34)';
      for (let wy = by + 16; wy < h - 30; wy += 22) {
        g.fillRect(bx + 10, wy, bw - 20, 9);
      }
    }
    // Lower distant lush green treetop band
    const greens = g.createLinearGradient(0, h * 0.72, 0, h);
    greens.addColorStop(0, 'rgba(62, 118, 58, 0.0)');
    greens.addColorStop(0.35, 'rgba(46, 102, 48, 0.85)');
    greens.addColorStop(1, 'rgba(28, 72, 34, 0.98)');
    g.fillStyle = greens;
    g.fillRect(0, h * 0.70, w, h * 0.30);
  });
  const pjSkyMat = new THREE.MeshStandardMaterial({
    map: pjSkyTex,
    emissive: '#ffffff',
    emissiveMap: pjSkyTex,
    emissiveIntensity: 0.62,
    roughness: 0.45
  });
  // Placed compactly at X_GLASS + 2.58 (5.46m local -> strictly clear of 3F-02 cam at 6.05m!)
  placeMesh(tunnelG, new THREE.PlaneGeometry(28.5, 5.6), pjSkyMat, X_GLASS + 2.58, 2.38, -11.5, 0, -Math.PI * 0.5);

  return { group };
}
