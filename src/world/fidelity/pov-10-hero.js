// Round-31 Phase 3 360°-Cohesive AAA Hero Scene:
// POV-10 — 3F 1UE North Perimeter PJPAC Arched Gallery (floor 4, y = 24.0)
// Round-35 photo-match (vid-02 29:45): turquoise/cyan backlit coffered ceiling grid, neutral dark
// slate-grey square floor tiles, matte-black window piers/curbs, neutral low-iron glazing, and
// alternating lime-green & coral-pink upholstered benches + stainless bin beside the white fig planter.
// Real 4-sided enclosed PJPAC Stage 1 Theatre / Restroom volume (x=[-180,-155], z=[-13,-3],
// synced 1:1 with collisionSystem.js!), 6.45m-wide North Arched Gallery (z=[-19.45,-13.0]),
// BOTH 3F SKYWALKER North doorways 100% OPEN, brushed-steel threshold trim at x=-149.2 (TR-06),
// 0 dead ends, 0 uncollided corridor walls, 0 1-sided backfaces, 0 floor-switch visibility pop-in!
// Recommended locked camera: { floor: 4, x: -150.4, z: -16.22, yaw: 1.5708, pitch: 0.01, yOff: 0 }
// Strictly disjoint file ownership: src/world/fidelity/pov-10-hero.js

import { fitFillText } from '../../graphics/textFit.js';

export const externalShowcaseLots = ['T602'];

export function build(ctx) {
  const { THREE, group, FLOORS } = ctx;
  const y3F = FLOORS && FLOORS[4] ? FLOORS[4].y : 24.0;

  // =========================================================================
  // 1. CANVAS TEXTURE FACTORY (strictly { willReadFrequently: true }, SSR-safe)
  // =========================================================================
  function makeTex(w, h, drawFn, { repeatX = 1, repeatY = 1, srgb = true, alpha = false, isSignage = false } = {}) {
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
    if (isSignage) {
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      tex.anisotropy = 8;
      tex.userData = { ...(tex.userData || {}), isSignage: true };
    } else {
      tex.anisotropy = 2;
      if (repeatX !== 1 || repeatY !== 1) {
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.RepeatWrapping;
        tex.repeat.set(repeatX, repeatY);
      }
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

  // Root world-aligned 3F 1UE North Perimeter PJPAC Arched Gallery Group
  const rootG = new THREE.Group();
  rootG.name = 'POV10_3F_1UE_PJPAC_NorthGallery';
  rootG.position.set(0, y3F, 0);
  group.add(rootG);

  // Exact Architectural Bounds (synced 1:1 with collisionSystem.js!)
  const X_THRESH_E = -149.20; // Brushed-steel threshold transition strip (fixes TR-06!)
  const X_THEATRE_E = -155.00; // East face of 4-sided PJPAC Stage 1 Theatre / Bulkhead
  const BULKHEAD_DEPTH = 0.58;
  const X_VAULT_START = X_THEATRE_E - BULKHEAD_DEPTH; // -155.58
  const X_THEATRE_W = -180.00; // West exit arch of theatre opening into West Foyer/Bar & cross-aisle
  const X_WEST_WALL = -182.25; // Real 3F West perimeter wall
  const VAULT_LEN = X_VAULT_START - X_THEATRE_W; // 24.42m
  const VAULT_MID_X = (X_VAULT_START + X_THEATRE_W) * 0.5;

  const Z_THEATRE_S = -3.00;   // South facade of 4-sided theatre volume (22m open concourse South!)
  const Z_ARCH_WALL = -13.00;  // North arch wall of theatre volume (LEFT of POV-10 looking West!)
  const Z_SPINE = -16.20;      // Center ceiling spine dividing grey vault & glowing cyan coffered lightbox
  const Z_GLASS = -19.45;      // Real North exterior curtain wall (RIGHT of POV-10 looking West!)

  const Y_FLOOR = 0.028;       // Strictly above y + 0.022 planar Reflector -> zero Z-fighting!
  const Y_SPRING = 2.30;       // Horizontal mid-seam rib height
  const Y_CREST = 4.55;        // Smooth arch vault apex
  const Y_PURPLE_CEIL = 3.92;  // Glowing turquoise/cyan backlit coffered ceiling lightbox
  const Y_SOFFIT_BOT = 3.18;   // Dropped smooth textured warm-white foreground soffit bulkhead
  const Y_TOP = 5.30;          // 10cm clear below mallArchitecture 3F ceiling slab (29.40m) & >= 5.28m clearance!
  const ARCH_RZ = Z_ARCH_WALL - Z_SPINE; // 3.20m
  const ARCH_RY = Y_CREST - Y_SPRING;    // 2.25m

  // =========================================================================
  // 2. HIGH-SUBDIVISION SMOOTH ARCH PROFILE & LOFTED GEOMETRIES (IN Z-Y PLANE!)
  //    Vault runs along -X (from X_VAULT_START = -155.58 to X_THEATRE_W = -180.00).
  //    Profile sweeps from vertical wall (z = -13.00, y = Y_FLOOR..Y_SPRING)
  //    northward/upward (-Z, +Y) to spine crest (z = -16.20, y = 4.55)!
  // =========================================================================
  function buildArchProfile(vertSegs = 4, arcSegs = 36, insetNormal = 0) {
    const pts = [];
    // Vertical lower wall at z = Z_ARCH_WALL (-13.00), inward normal points NORTH (-Z)
    for (let i = 0; i < vertSegs; i++) {
      const t = i / vertSegs;
      const y = Y_FLOOR + (Y_SPRING - Y_FLOOR) * t;
      pts.push({ z: Z_ARCH_WALL - insetNormal, y, nz: -1, ny: 0 });
    }
    // Smooth quarter-ellipse arc: th from 0 (South wall z = Z_SPINE + ARCH_RZ) to PI/2 (crest z = Z_SPINE)
    for (let i = 0; i <= arcSegs; i++) {
      const t = i / arcSegs;
      const th = t * (Math.PI * 0.5);
      const bz = Z_SPINE + ARCH_RZ * Math.cos(th);
      const by = Y_SPRING + ARCH_RY * Math.sin(th);
      // Inward normal points toward center of ellipse (Z_SPINE, Y_SPRING): (-cos(th)/ARCH_RZ, -sin(th)/ARCH_RY)
      let nz = -Math.cos(th) / ARCH_RZ;
      let ny = -Math.sin(th) / ARCH_RY;
      const nl = Math.hypot(nz, ny) || 1;
      nz /= nl;
      ny /= nl;
      pts.push({ z: bz + nz * insetNormal, y: by + ny * insetNormal, nz, ny });
    }
    let totalLen = 0;
    pts[0].s = 0;
    for (let i = 1; i < pts.length; i++) {
      totalLen += Math.hypot(pts[i].z - pts[i - 1].z, pts[i].y - pts[i - 1].y);
      pts[i].s = totalLen;
    }
    for (let i = 0; i < pts.length; i++) {
      pts[i].v = pts[i].s / (totalLen || 1);
    }
    return pts;
  }

  // Smooth lofted vaulted surface along X (xStart > xEnd, heading West -X) w/ analytical inward normals!
  function createVaultSurfaceGeometry(profile, xStart, xEnd, xSegs = 8) {
    const nP = profile.length;
    const cols = xSegs + 1;
    const positions = new Float32Array(nP * cols * 3);
    const normals = new Float32Array(nP * cols * 3);
    const uvs = new Float32Array(nP * cols * 2);
    const indices = [];

    let vi = 0;
    for (let ix = 0; ix <= xSegs; ix++) {
      const tx = ix / xSegs;
      const x = xStart + (xEnd - xStart) * tx;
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
        // Edge (b - a) = (-dx, 0, 0), Edge (c - a) = (0, +dy, -dz) -> cross gives (0, -dx*dz, -dx*dy) = INWARD (-Z, -Y)!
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

  // Smooth thin 3-sided matte-black structural arch rib following exact Z-Y curve!
  function createSmoothArchRibGeometry(profile, halfX = 0.022, depthN = 0.042) {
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
      const i0z = p0.z + p0.nz * depthN;
      const i0y = p0.y + p0.ny * depthN;
      const i1z = p1.z + p1.nz * depthN;
      const i1y = p1.y + p1.ny * depthN;
      const mnz = (p0.nz + p1.nz) * 0.5;
      const mny = (p0.ny + p1.ny) * 0.5;
      const ml = Math.hypot(mnz, mny) || 1;
      // Inner face facing into gallery (-Z / -Y)
      pushQuad(
        +halfX, i0y, i0z,
        -halfX, i0y, i0z,
        -halfX, i1y, i1z,
        +halfX, i1y, i1z,
        0, mny / ml, mnz / ml
      );
      // East (+X) cheek facing camera
      pushQuad(
        +halfX, p0.y, p0.z,
        +halfX, i0y, i0z,
        +halfX, i1y, i1z,
        +halfX, p1.y, p1.z,
        1, 0, 0
      );
      // West (-X) cheek (finished 360°!)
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

  // =========================================================================
  // 3. SHARED PROCEDURAL PBR TEXTURES & MATERIALS
  // =========================================================================
  const matteBlackMat = new THREE.MeshStandardMaterial({ color: '#191b20', roughness: 0.34, metalness: 0.54 });
  const deepBlackMat = new THREE.MeshStandardMaterial({ color: '#121318', roughness: 0.42, metalness: 0.45 });
  const brushedSilverMat = new THREE.MeshStandardMaterial({ color: '#d4dae2', roughness: 0.22, metalness: 0.86 });
  const lightGreyMullionMat = new THREE.MeshStandardMaterial({ color: '#dcdbe3', roughness: 0.36, metalness: 0.34 });
  const redSprinklerMat = new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.30, metalness: 0.48 });
  const bronzeTrimMat = new THREE.MeshStandardMaterial({ color: '#b48b57', roughness: 0.30, metalness: 0.72 });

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
  const bulkheadPlasterMat = new THREE.MeshStandardMaterial({
    map: smoothPlasterTex,
    roughness: 0.72,
    metalness: 0.03
  });

  // Smooth butter-shaded plaster arch-mouth reveal texture (ZERO ExtrudeGeometry facet banding!)
  const archRevealTex = makeTex(512, 512, (g, w, h) => {
    const hg = g.createLinearGradient(0, 0, w, 0);
    hg.addColorStop(0.00, '#c4c1bc');
    hg.addColorStop(0.68, '#b5b2ad');
    hg.addColorStop(0.92, '#9a9794');
    hg.addColorStop(1.00, '#787676');
    g.fillStyle = hg;
    g.fillRect(0, 0, w, h);
    const vg = g.createLinearGradient(0, h, 0, 0);
    vg.addColorStop(0.00, 'rgba(235, 206, 165, 0.28)');
    vg.addColorStop(0.30, 'rgba(235, 206, 165, 0.06)');
    vg.addColorStop(0.75, 'rgba(30, 28, 34, 0.08)');
    vg.addColorStop(1.00, 'rgba(24, 22, 30, 0.22)');
    g.fillStyle = vg;
    g.fillRect(0, 0, w, h);
  });
  const archRevealMat = new THREE.MeshStandardMaterial({
    map: archRevealTex,
    roughness: 0.70,
    metalness: 0.03,
    side: THREE.DoubleSide
  });

  // Tactile Architectural Matte White Gypsum Plaster Soffit Texture
  const whiteSoffitTex = makeTex(512, 512, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0.00, '#eae8e3');
    gr.addColorStop(0.68, '#e1dfda');
    gr.addColorStop(0.92, '#d6e2e4');
    gr.addColorStop(1.00, '#c8dce0');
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
  const whiteSoffitMat = new THREE.MeshStandardMaterial({ map: whiteSoffitTex, roughness: 0.64, metalness: 0.03 });
  const whiteTrimMat = new THREE.MeshStandardMaterial({ color: '#e4e2dd', roughness: 0.56, metalness: 0.05 });

  // Matte-black powder-coated window column pier texture (photo-matched: black mullion piers, not purple)
  const windowPierTex = makeTex(256, 512, (g, w, h) => {
    const hg = g.createLinearGradient(0, 0, w, 0);
    hg.addColorStop(0.00, '#15171b');
    hg.addColorStop(0.14, '#24272d');
    hg.addColorStop(0.86, '#272a30');
    hg.addColorStop(1.00, '#141619');
    g.fillStyle = hg;
    g.fillRect(0, 0, w, h);
    const vg = g.createLinearGradient(0, 0, 0, h);
    vg.addColorStop(0.00, 'rgba(6, 8, 10, 0.36)');
    vg.addColorStop(0.08, 'rgba(6, 8, 10, 0.0)');
    vg.addColorStop(0.90, 'rgba(6, 8, 10, 0.0)');
    vg.addColorStop(1.00, 'rgba(6, 8, 10, 0.42)');
    g.fillStyle = vg;
    g.fillRect(0, 0, w, h);
  });
  const windowPierMat = new THREE.MeshStandardMaterial({ map: windowPierTex, roughness: 0.48, metalness: 0.32 });
  const windowCurbMat = new THREE.MeshStandardMaterial({ color: '#1c1e22', roughness: 0.44, metalness: 0.30 });

  // Grounded radial AO contact-shadow texture (y = Y_FLOOR + 0.004, renderOrder = 4)
  const contactShadowTex = makeTex(128, 128, (g, w, h) => {
    const rad = g.createRadialGradient(w * 0.5, h * 0.5, 4, w * 0.5, h * 0.5, w * 0.48);
    rad.addColorStop(0.00, 'rgba(8, 9, 11, 0.62)');
    rad.addColorStop(0.42, 'rgba(10, 11, 13, 0.34)');
    rad.addColorStop(0.78, 'rgba(10, 11, 13, 0.10)');
    rad.addColorStop(1.00, 'rgba(10, 11, 13, 0.0)');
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

  const wallBaseAoTex = makeTex(128, 64, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, w, 0);
    gr.addColorStop(0.00, 'rgba(10, 11, 13, 0.50)');
    gr.addColorStop(0.35, 'rgba(10, 11, 13, 0.18)');
    gr.addColorStop(1.00, 'rgba(10, 11, 13, 0.0)');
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
    const m = placeMesh(rootG, new THREE.PlaneGeometry(sx, sz), contactShadowMat, x, Y_FLOOR + 0.004, z, -Math.PI * 0.5);
    m.renderOrder = 4;
    return m;
  }

  // =========================================================================
  // 4. NEUTRAL DARK SLATE-GREY SQUARE FLOOR TILES +
  //    BRUSHED-STEEL THRESHOLD TRANSITION STRIP AT x = -149.2 (TR-06 FIX!)
  // =========================================================================
  const floorTex = makeTex(1024, 512, (g, w, h) => {
    // PlaneGeometry(lenX, widthZ) rotated -PI/2:
    // Canvas y = 0 (v = 1) -> North glass (-Z, z = -19.45); Canvas y = h (v = 0) -> South arch wall (+Z, z = -13.00)!
    g.fillStyle = '#3c4148';
    g.fillRect(0, 0, w, h);

    // True square neutral dark slate-grey commercial floor tiles (10 cols x 8 rows per 8.48m x 6.45m repeat -> ~0.85m x 0.81m tiles)
    const rand = seededRand(424242);
    const cols = 10;
    const rows = 8;
    const tw = w / cols;
    const th = h / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const delta = Math.floor((rand() - 0.5) * 14);
        const cr = 58 + delta;
        const cg = 63 + delta;
        const cb = 70 + delta;
        g.fillStyle = `rgb(${cr},${cg},${cb})`;
        g.fillRect(c * tw + 1.5, r * th + 1.5, tw - 3, th - 3);
        // Subtle matte-satin honed bevel highlight on top/left tile edge
        g.fillStyle = 'rgba(255, 255, 255, 0.032)';
        g.fillRect(c * tw + 2, r * th + 2, tw - 4, 2);
      }
    }

    // Crisp recessed dark-charcoal square grout joints
    g.strokeStyle = 'rgba(18, 20, 24, 0.72)';
    g.lineWidth = 2.4;
    for (let c = 0; c <= cols; c++) {
      const x = c * tw;
      g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke();
    }
    for (let r = 0; r <= rows; r++) {
      const y = r * th;
      g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke();
    }

    // Subtle stone micro-aggregate grain
    for (let i = 0; i < 6500; i++) {
      const x = rand() * w;
      const y = rand() * h;
      const sz = 1 + rand() * 1.6;
      const pick = rand();
      if (pick < 0.38) g.fillStyle = 'rgba(220, 226, 232, 0.042)';
      else if (pick < 0.76) g.fillStyle = 'rgba(16, 18, 22, 0.060)';
      else g.fillStyle = 'rgba(120, 128, 138, 0.045)';
      g.fillRect(x, y, sz, sz);
    }

    // Natural lighting reflections across the neutral dark slate tiles:
    // 1. Subtle curb shadow along North glass (z = -19.45)
    const curbSh = g.createLinearGradient(0, 0, 0, h * 0.09);
    curbSh.addColorStop(0.0, 'rgba(12, 14, 18, 0.45)');
    curbSh.addColorStop(1.0, 'rgba(12, 14, 18, 0.0)');
    g.fillStyle = curbSh;
    g.fillRect(0, 0, w, h * 0.09);

    // 2. Neutral cool daylight reflection ribbon beside North curtain wall
    const winRefl = g.createLinearGradient(0, h * 0.04, 0, h * 0.28);
    winRefl.addColorStop(0.00, 'rgba(218, 232, 244, 0.0)');
    winRefl.addColorStop(0.48, 'rgba(226, 238, 248, 0.22)');
    winRefl.addColorStop(1.00, 'rgba(210, 226, 240, 0.0)');
    g.fillStyle = winRefl;
    g.fillRect(0, h * 0.04, w, h * 0.24);

    // 3. Soft turquoise/cyan coffered ceiling reflection sheen
    const ceilRefl = g.createLinearGradient(0, h * 0.16, 0, h * 0.56);
    ceilRefl.addColorStop(0.0, 'rgba(72, 224, 232, 0.0)');
    ceilRefl.addColorStop(0.5, 'rgba(72, 224, 232, 0.14)');
    ceilRefl.addColorStop(1.0, 'rgba(72, 224, 232, 0.0)');
    g.fillStyle = ceilRefl;
    g.fillRect(0, h * 0.16, w, h * 0.40);

    // 4. Warm-amber linear floor-cove LED reflection along South arch wall base (z = -13.00)
    const coveRefl = g.createLinearGradient(0, h * 0.86, 0, h);
    coveRefl.addColorStop(0.0, 'rgba(255, 226, 178, 0.0)');
    coveRefl.addColorStop(0.65, 'rgba(255, 226, 178, 0.14)');
    coveRefl.addColorStop(1.0, 'rgba(255, 232, 192, 0.34)');
    g.fillStyle = coveRefl;
    g.fillRect(0, h * 0.86, w, h * 0.14);
  }, { repeatX: 4, repeatY: 1 });

  const floorMat = new THREE.MeshStandardMaterial({
    map: floorTex,
    roughness: 0.22,
    metalness: 0.12,
    envMapIntensity: 1.15
  });
  const vestFloorMat = new THREE.MeshStandardMaterial({
    color: '#3c4148',
    roughness: 0.24,
    metalness: 0.12,
    envMapIntensity: 1.05
  });

  // Main 6.45m-wide North Arched Gallery Floor (extends flush into recessed West Foyer x=-183.12..-149.20, z=-19.45..-13.00)
  const X_WEST_FLOOR = -183.12;
  const mainLenX = X_THRESH_E - X_WEST_FLOOR; // 33.92m
  const mainMidX = (X_THRESH_E + X_WEST_FLOOR) * 0.5;
  const mainWidZ = Z_ARCH_WALL - Z_GLASS; // 6.45m
  const mainMidZ = (Z_ARCH_WALL + Z_GLASS) * 0.5; // -16.225
  placeMesh(rootG, new THREE.PlaneGeometry(mainLenX, mainWidZ), floorMat, mainMidX, Y_FLOOR, mainMidZ, -Math.PI * 0.5);

  // Foreground East Poster Vestibule Floor Extension (clear of 3F palm planter at (-152.0, -10.5), r=1.68 -> xMin=-153.68!)
  placeMesh(rootG, new THREE.PlaneGeometry(1.18, 2.60), vestFloorMat, -154.41, Y_FLOOR, -11.70, -Math.PI * 0.5);
  placeMesh(rootG, new THREE.PlaneGeometry(4.62, 0.65), vestFloorMat, -151.51, Y_FLOOR, -12.675, -Math.PI * 0.5);

  // SLEEK BRUSHED-STEEL FLOOR THRESHOLD TRANSITION STRIPS at x = -149.20 & vestibule edge (FIXES TR-06, clear of (-152,-10.5) planter!)
  placeMesh(rootG, new THREE.BoxGeometry(0.14, 0.010, 7.12), brushedSilverMat, X_THRESH_E, Y_FLOOR + 0.003, -15.89);
  placeMesh(rootG, new THREE.BoxGeometry(0.03, 0.012, 7.12), matteBlackMat, X_THRESH_E + 0.07, Y_FLOOR + 0.003, -15.89);
  placeMesh(rootG, new THREE.BoxGeometry(4.68, 0.010, 0.12), brushedSilverMat, -151.51, Y_FLOOR + 0.003, -12.35);
  placeMesh(rootG, new THREE.BoxGeometry(0.12, 0.010, 2.02), brushedSilverMat, -153.82, Y_FLOOR + 0.003, -11.38);
  placeMesh(rootG, new THREE.BoxGeometry(1.24, 0.010, 0.12), brushedSilverMat, -154.41, Y_FLOOR + 0.003, -10.40);

  // Sleek recessed dark-charcoal baseboard + flat floor AO shadow crease under foreground East poster bulkhead!
  placeMesh(rootG, new THREE.BoxGeometry(0.03, 0.08, 2.60), matteBlackMat, X_THEATRE_E + 0.015, Y_FLOOR + 0.04, -11.70);
  const eastBaseAo = placeMesh(rootG, new THREE.PlaneGeometry(0.38, 2.62), wallBaseAoMat, X_THEATRE_E + 0.19, Y_FLOOR + 0.004, -11.70, -Math.PI * 0.5);
  eastBaseAo.renderOrder = 4;

  // =========================================================================
  // 5. HIGH-SUBDIVISION 40-SEGMENT SMOOTH CURVED MATTE-GREY VAULTED TUNNEL
  //    WALL + THIN BLACK RIBS + SINGLE MID-SEAM RIB + WARM FLOOR COVE UPLIGHT
  //    + CONTINUOUS BLACK TRACK SPOTLIGHTS (x = -155.58 .. -180.00)
  // =========================================================================
  const vaultDiffuseTex = makeTex(1024, 512, (g, w, h) => {
    const vg = g.createLinearGradient(0, h, 0, 0);
    vg.addColorStop(0.00, '#f8e6c8'); // radiant warm cream-amber directly above recessed floor LED cove
    vg.addColorStop(0.07, '#e5cba4');
    vg.addColorStop(0.20, '#ccb698'); // smooth warm-amber linear uplight wash
    vg.addColorStop(0.36, '#b0a396'); // warm taupe reaching mid-seam springline
    vg.addColorStop(0.48, '#9d9694'); // warm glow gently licking past mid-seam onto curve
    vg.addColorStop(0.68, '#87868d'); // lifted luminous neutral matte architectural mid-grey curve
    vg.addColorStop(0.86, '#74747d'); // soft ambient bounced upper vault
    vg.addColorStop(1.00, '#5e5f68'); // refined shading at track crest
    g.fillStyle = vg;
    g.fillRect(0, 0, w, h);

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
    const bounce = g.createLinearGradient(0, 0, 0, h * 0.34);
    bounce.addColorStop(0.0, 'rgba(104, 224, 232, 0.13)');
    bounce.addColorStop(1.0, 'rgba(104, 224, 232, 0.0)');
    g.fillStyle = bounce;
    g.fillRect(0, 0, w, h * 0.34);

    const rand = seededRand(77733);
    for (let i = 0; i < 3200; i++) {
      g.fillStyle = rand() > 0.5 ? 'rgba(255,250,242,0.03)' : 'rgba(25,25,30,0.032)';
      g.fillRect(rand() * w, rand() * h, 2, 2);
    }
  });

  const vaultEmissiveTex = makeTex(512, 512, (g, w, h) => {
    const eg = g.createLinearGradient(0, h, 0, 0);
    eg.addColorStop(0.00, '#ffe4b8');
    eg.addColorStop(0.08, '#edc68c');
    eg.addColorStop(0.24, '#b59062');
    eg.addColorStop(0.44, '#66523e');
    eg.addColorStop(0.66, '#302c32');
    eg.addColorStop(1.00, '#22212a');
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
  const vaultGeo = createVaultSurfaceGeometry(smoothProfile, X_VAULT_START, X_THEATRE_W, 8);
  placeMesh(rootG, vaultGeo, vaultMat, 0, 0, 0);

  // Thin matte-black structural arch ribs (15 smooth continuous 26-segment ribs every 1.72m!)
  const ribProfile = buildArchProfile(2, 24, 0.002);
  const smoothRibGeo = createSmoothArchRibGeometry(ribProfile, 0.021, 0.040);
  for (let i = 0; i < 15; i++) {
    const rx = X_VAULT_START - 0.10 - i * 1.72;
    if (rx < X_THEATRE_W - 0.05) break;
    placeMesh(rootG, smoothRibGeo, matteBlackMat, rx, 0, 0);
  }

  // ONLY ONE horizontal longitudinal matte-black mid-seam rib along springline (y = Y_SPRING)
  placeMesh(rootG, new THREE.BoxGeometry(VAULT_LEN, 0.046, 0.048), matteBlackMat, VAULT_MID_X, Y_SPRING, Z_ARCH_WALL - 0.022);

  // Slim matte-black upper-right crest terminator trim + vertical white plaster step closing spine gap!
  placeMesh(rootG, new THREE.BoxGeometry(VAULT_LEN + 0.12, 0.12, 0.07), matteBlackMat, VAULT_MID_X, Y_CREST - 0.02, Z_SPINE + 0.01);
  placeMesh(rootG, new THREE.BoxGeometry(VAULT_LEN + 0.14, Y_CREST - Y_PURPLE_CEIL + 0.14, 0.09), whiteTrimMat, VAULT_MID_X, (Y_CREST + Y_PURPLE_CEIL) * 0.5 + 0.02, Z_SPINE - 0.04);

  // Warm-Amber Recessed Linear Floor Cove Uplight Channel + soft golden floor-spill strip!
  placeMesh(rootG, new THREE.BoxGeometry(VAULT_LEN + 0.15, 0.045, 0.11), deepBlackMat, VAULT_MID_X, Y_FLOOR + 0.015, Z_ARCH_WALL - 0.045);
  const warmCoveLedMat = new THREE.MeshStandardMaterial({
    color: '#fffbf0',
    emissive: '#fff0c4',
    emissiveIntensity: 1.85,
    roughness: 0.16
  });
  placeMesh(rootG, new THREE.BoxGeometry(VAULT_LEN + 0.10, 0.028, 0.058), warmCoveLedMat, VAULT_MID_X, Y_FLOOR + 0.038, Z_ARCH_WALL - 0.042);

  const coveSpillTex = makeTex(64, 64, (g, w, h) => {
    const gr = g.createLinearGradient(0, h, 0, 0);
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
  const coveSpill = placeMesh(rootG, new THREE.PlaneGeometry(VAULT_LEN, 0.60), coveSpillMat, VAULT_MID_X, Y_FLOOR + 0.005, Z_ARCH_WALL - 0.36, -Math.PI * 0.5);
  coveSpill.renderOrder = 3;

  // Sleek vertical backlit PJPAC LIVE show poster inside left vaulted wall (Bay 3, facing North -Z!)
  const innerShowTex = makeTex(512, 768, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0.0, '#1e0b36');
    bg.addColorStop(0.5, '#6b21a8');
    bg.addColorStop(1.0, '#0f0720');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
    const glow = g.createRadialGradient(w * 0.55, h * 0.42, 20, w * 0.55, h * 0.42, 230);
    glow.addColorStop(0, 'rgba(244, 114, 182, 0.85)');
    glow.addColorStop(0.6, 'rgba(168, 85, 247, 0.35)');
    glow.addColorStop(1, 'rgba(30, 11, 54, 0)');
    g.fillStyle = glow;
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#120624';
    g.beginPath(); g.ellipse(w * 0.54, h * 0.34, 48, 60, 0, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.moveTo(w * 0.25, h * 0.78); g.quadraticCurveTo(w * 0.52, h * 0.40, w * 0.82, h * 0.78); g.closePath(); g.fill();
    g.fillStyle = '#fdf4ff';
    g.textAlign = 'center';
    g.font = '900 56px Georgia, serif';
    fitFillText(g, 'PJPAC LIVE', w * 0.5, h * 0.84, w * 0.86, 16);
    g.fillStyle = '#f0abfc';
    g.font = '700 28px Arial, sans-serif';
    fitFillText(g, 'NERO EVENT SPACE', w * 0.5, h * 0.92, w * 0.86, 12);
  }, { isSignage: true });
  const innerShowMat = new THREE.MeshStandardMaterial({
    map: innerShowTex,
    emissive: '#c084fc',
    emissiveMap: innerShowTex,
    emissiveIntensity: 0.38,
    roughness: 0.24
  });
  placeMesh(rootG, new THREE.BoxGeometry(0.92, 1.38, 0.032), deepBlackMat, -159.90, 1.38, Z_ARCH_WALL - 0.022);
  placeMesh(rootG, new THREE.PlaneGeometry(0.86, 1.32), innerShowMat, -159.90, 1.38, Z_ARCH_WALL - 0.042, 0, Math.PI);

  // Continuous row of Black Theatrical Track Spotlights along Upper-Right Arch Crest!
  placeMesh(rootG, new THREE.BoxGeometry(VAULT_LEN - 0.3, 0.05, 0.06), deepBlackMat, VAULT_MID_X, Y_CREST - 0.16, Z_SPINE + 0.14);
  const spotHoodGeo = new THREE.CylinderGeometry(0.042, 0.048, 0.17, 7, 1, true);
  const spotStemGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.09, 5, 1, true);
  const spotLensGeo = new THREE.CircleGeometry(0.038, 7);
  const spotLensMat = new THREE.MeshStandardMaterial({
    color: '#fffbeb',
    emissive: '#ffefc2',
    emissiveIntensity: 1.65,
    roughness: 0.15
  });
  for (let i = 0; i < 15; i++) {
    const sx = X_VAULT_START - 0.35 - i * 1.62;
    if (sx < X_THEATRE_W + 0.4) break;
    const spotG = new THREE.Group();
    spotG.position.set(sx, Y_CREST - 0.24, Z_SPINE + 0.16);
    // Angle spotlight downward & southward (+Z) onto curved matte-grey vault wall!
    spotG.rotation.set(0.76, 0, -0.14);
    placeMesh(spotG, spotStemGeo, deepBlackMat, 0, 0.06, 0);
    placeMesh(spotG, spotHoodGeo, matteBlackMat, 0, -0.02, 0);
    placeMesh(spotG, spotLensGeo, spotLensMat, 0, -0.105, 0, Math.PI * 0.5);
    rootG.add(spotG);
  }
  // Small crisp white architectural emergency light housing tucked at upper-right arch mouth!
  placeMesh(rootG, new THREE.BoxGeometry(0.16, 0.16, 0.20), whiteTrimMat, X_VAULT_START - 0.18, Y_CREST - 0.24, Z_SPINE + 0.28);
  placeMesh(rootG, new THREE.CircleGeometry(0.036, 8), spotLensMat, X_VAULT_START - 0.098, Y_CREST - 0.24, Z_SPINE + 0.28, 0, Math.PI * 0.5);

  // =========================================================================
  // 6. REAL 4-SIDED ENCLOSED PJPAC STAGE 1 THEATRE / RESTROOM VOLUME
  //    (x ∈ [-180.0, -155.0], z ∈ [-13.0, -3.0] — SYNCED 1:1 W/ COLLIDER!)
  //    Finished 360° architecture on ALL 4 sides -> 0 dead ends, 0 1-sided backfaces!
  // =========================================================================
  {
    // 6A. Flush Smooth Matte Light-Grey Arch Mouth Bulkhead (x = -155.58..-155.00, z = -16.22..-10.40)
    //     Shape is in (x_s = -z, y_s = y) then rotated +PI/2 around Y so +Z extrudes along +X (-155.58 -> -155.00)!
    //     Wait: rotating local (u, v, w) by ry = +PI/2 gives world (+w, +v, -u) -> u = -z!
    const bShape = new THREE.Shape();
    bShape.moveTo(10.40, Y_FLOOR);  // z = -10.40
    bShape.lineTo(13.00, Y_FLOOR);  // z = -13.00 (Arch left jamb!)
    bShape.lineTo(13.00, Y_SPRING);
    const arcN = 48;
    for (let i = 1; i <= arcN; i++) {
      const th = (i / arcN) * (Math.PI * 0.5);
      const bz = Z_SPINE + ARCH_RZ * Math.cos(th); // -13.00 -> -16.20
      const by = Y_SPRING + ARCH_RY * Math.sin(th); // 2.30 -> 4.55
      bShape.lineTo(-bz, by);
    }
    bShape.lineTo(16.24, Y_CREST);
    bShape.lineTo(16.24, Y_TOP);
    bShape.lineTo(10.40, Y_TOP);
    bShape.closePath();

    const bulkheadGeo = new THREE.ExtrudeGeometry(bShape, {
      depth: BULKHEAD_DEPTH,
      bevelEnabled: false,
      curveSegments: 48
    });
    // Placed at x = X_VAULT_START (-155.58), rotated +PI/2 around Y -> extrudes +X to -155.00!
    placeMesh(rootG, bulkheadGeo, bulkheadPlasterMat, X_VAULT_START, 0, 0, 0, Math.PI * 0.5);

    // 56-segment smooth analytical-normal plaster arch-mouth reveal sleeve (ZERO facet banding!)
    const revealProfile = buildArchProfile(4, 52, 0.006);
    const revealGeo = createVaultSurfaceGeometry(revealProfile, X_THEATRE_E, X_VAULT_START, 2);
    placeMesh(rootG, revealGeo, archRevealMat, 0, 0, 0);

    // Clean smooth West exit arch bulkhead frame at x = -180.00 opening into West Foyer/Bar!
    const westExitGeo = new THREE.ExtrudeGeometry(bShape, {
      depth: 0.36,
      bevelEnabled: false,
      curveSegments: 36
    });
    placeMesh(rootG, westExitGeo, bulkheadPlasterMat, X_THEATRE_W - 0.18, 0, 0, 0, Math.PI * 0.5);

    // 6B. Solid 4-Sided Enclosed PJPAC Stage 1 Theatre Building Volume (x=-180..-155, z=-13..-3, y=0.03..5.42)
    //     Finished 360° Luxury Performing Arts Centre Lobby on West (ROAM-06), South & East (TR-06):
    //     Warm architectural light-grey plaster, fluted honey-oak pilasters, double oak/bronze acoustic doors,
    //     warm brass up/down wall sconces, illuminated PJPAC • STAGE 1 headers & backlit Broadway show posters!
    const lobbyPlasterTex = makeTex(512, 512, (g, w, h) => {
      const vg = g.createLinearGradient(0, 0, 0, h);
      vg.addColorStop(0.00, '#c0bdb7'); // subtle top cornice shadow
      vg.addColorStop(0.10, '#d2cfc9'); // warm architectural light-grey plaster
      vg.addColorStop(0.65, '#cbc8c1');
      vg.addColorStop(0.92, '#c2beb6');
      vg.addColorStop(1.00, '#aba7a0'); // subtle grounded baseboard crease
      g.fillStyle = vg;
      g.fillRect(0, 0, w, h);
      // Subtle recessed architectural plaster shadow-gap panel lines
      g.strokeStyle = 'rgba(65, 62, 58, 0.16)';
      g.lineWidth = 2;
      g.beginPath(); g.moveTo(0, h * 0.34); g.lineTo(w, h * 0.34); g.stroke();
      for (let x = 128; x < w; x += 128) {
        g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke();
      }
      const rand = seededRand(61803);
      for (let i = 0; i < 2600; i++) {
        const s = 1 + rand() * 3.0;
        g.fillStyle = rand() > 0.5 ? 'rgba(255,252,246,0.042)' : 'rgba(60,56,52,0.034)';
        g.fillRect(rand() * w, rand() * h, s, s);
      }
    }, { repeatX: 4, repeatY: 1 });
    const lobbyPlasterMat = new THREE.MeshStandardMaterial({ map: lobbyPlasterTex, roughness: 0.68, metalness: 0.03 });

    const oakPilasterTex = makeTex(256, 512, (g, w, h) => {
      const hg = g.createLinearGradient(0, 0, w, 0);
      hg.addColorStop(0.00, '#9c6e40');
      hg.addColorStop(0.18, '#be8f5c');
      hg.addColorStop(0.50, '#c99b68');
      hg.addColorStop(0.82, '#b68654');
      hg.addColorStop(1.00, '#8d6136');
      g.fillStyle = hg;
      g.fillRect(0, 0, w, h);
      // Crisp fluted vertical warm honey-oak wood slats + fine grain
      for (let x = 0; x < w; x += 16) {
        g.fillStyle = 'rgba(255, 236, 205, 0.12)';
        g.fillRect(x, 0, 5, h);
        g.fillStyle = 'rgba(54, 32, 12, 0.22)';
        g.fillRect(x + 11, 0, 4, h);
      }
      const rand = seededRand(90912);
      for (let i = 0; i < 900; i++) {
        g.fillStyle = rand() > 0.5 ? 'rgba(255,242,216,0.06)' : 'rgba(52,30,12,0.06)';
        g.fillRect(rand() * w, rand() * h, 2, 18 + rand() * 44);
      }
      // Crisp dark-charcoal architectural base plinth + champagne collar baked seamlessly into pilaster
      g.fillStyle = '#191b20';
      g.fillRect(0, h - 18, w, 18);
      g.fillStyle = '#c9a66b';
      g.fillRect(0, h - 22, w, 4);
    });
    const oakPilasterMat = new THREE.MeshStandardMaterial({ map: oakPilasterTex, roughness: 0.46, metalness: 0.06 });
    const oakDoorMat = new THREE.MeshStandardMaterial({ map: oakPilasterTex, color: '#a87d52', roughness: 0.44, metalness: 0.08 });
    const sconceGlowMat = new THREE.MeshStandardMaterial({
      color: '#fff9ea',
      emissive: '#ffda92',
      emissiveIntensity: 1.55,
      roughness: 0.16
    });
    const sconceWashTex = makeTex(64, 128, (g, w, h) => {
      const topG = g.createRadialGradient(w * 0.5, h * 0.34, 2, w * 0.5, h * 0.14, w * 0.48);
      topG.addColorStop(0.0, 'rgba(255, 224, 158, 0.50)');
      topG.addColorStop(0.55, 'rgba(255, 214, 138, 0.16)');
      topG.addColorStop(1.0, 'rgba(255, 214, 138, 0.0)');
      g.fillStyle = topG;
      g.fillRect(0, 0, w, h * 0.50);
      const botG = g.createRadialGradient(w * 0.5, h * 0.66, 2, w * 0.5, h * 0.86, w * 0.48);
      botG.addColorStop(0.0, 'rgba(255, 224, 158, 0.46)');
      botG.addColorStop(0.55, 'rgba(255, 214, 138, 0.14)');
      botG.addColorStop(1.0, 'rgba(255, 214, 138, 0.0)');
      g.fillStyle = botG;
      g.fillRect(0, h * 0.50, w, h * 0.50);
    }, { alpha: true });
    const sconceWashMat = new THREE.MeshBasicMaterial({
      map: sconceWashTex,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1
    });

    // Core enclosed theatre auditorium structural mass (strictly inside [-180.0..-155.0] x [-13.0..-3.0], top at y=29.30m -> 10cm clear below 29.40m slab!)
    // Note: Keep z <= -13.02 clear on North face so our 40-segment curved vault surface shows cleanly!
    placeMesh(rootG, new THREE.BoxGeometry(24.96, Y_TOP - 0.03, 9.92), lobbyPlasterMat, -167.50, (Y_TOP + 0.03) * 0.5, -7.98);
    // Solid ceiling hood sealing top of curved vault cleanly below 3F slab (x=-180..-155, z=-16.2..-13.0, top y=29.30m!)
    const hoodH = Y_TOP - Y_CREST;
    placeMesh(rootG, new THREE.BoxGeometry(25.10, hoodH, 3.24), whiteTrimMat, -167.50, Y_CREST + hoodH * 0.5, -14.60);

    // Backlit Champagne-Gold & Obsidian PJPAC Stage 1 Architectural Header Fascia (hi-DPI 1024x256 + fitFillText + isSignage!)
    const stage1SignTex = makeTex(1024, 256, (g, w, h) => {
      const bg = g.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0.0, '#18171e');
      bg.addColorStop(0.5, '#121118');
      bg.addColorStop(1.0, '#1b1922');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#d8b464';
      g.lineWidth = 8;
      g.strokeRect(12, 12, w - 24, h - 24);
      g.fillStyle = '#fef3c7';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '800 76px Georgia, serif';
      fitFillText(g, 'P J P A C   •   S T A G E  1', w * 0.5, h * 0.42, w * 0.80, 16);
      g.fillStyle = '#d4c39c';
      g.font = '600 32px Arial, sans-serif';
      fitFillText(g, 'PERFORMING ARTS CENTRE  •  NERO EVENT SPACE', w * 0.5, h * 0.77, w * 0.80, 12);
    }, { isSignage: true });
    const stage1SignMat = new THREE.MeshStandardMaterial({
      map: stage1SignTex,
      emissive: '#fde68a',
      emissiveMap: stage1SignTex,
      emissiveIntensity: 0.82,
      roughness: 0.24
    });

    // Shared sleek architectural rectangular brass up/down wall sconce + door handle geometries (< 12k tris!)
    const sconceBodyGeo = new THREE.BoxGeometry(0.085, 0.28, 0.055);
    const sconceGlowGeo = new THREE.BoxGeometry(0.068, 0.305, 0.042);
    const sconceWashGeo = new THREE.PlaneGeometry(0.44, 1.35);
    const doorHandleGeo = new THREE.BoxGeometry(0.026, 0.92, 0.032);

    function addLobbySconce(x, y, z, ry) {
      const sg = new THREE.Group();
      sg.position.set(x, y, z);
      if (ry) sg.rotation.set(0, ry, 0);
      placeMesh(sg, sconceBodyGeo, bronzeTrimMat, 0, 0, 0.028);
      placeMesh(sg, sconceGlowGeo, sconceGlowMat, 0, 0, 0.026);
      placeMesh(sg, sconceWashGeo, sconceWashMat, 0, 0, 0.008);
      rootG.add(sg);
    }

    function addOakDoubleDoor(x, z, ry) {
      const dg = new THREE.Group();
      dg.position.set(x, Y_FLOOR, z);
      if (ry) dg.rotation.set(0, ry, 0);
      // Brushed champagne-bronze portal frame + twin fluted oak acoustic door leaves + bar handles
      placeMesh(dg, new THREE.BoxGeometry(2.32, 2.66, 0.06), bronzeTrimMat, 0, 1.33, 0.03);
      placeMesh(dg, new THREE.BoxGeometry(1.04, 2.54, 0.06), oakDoorMat, -0.55, 1.27, 0.05);
      placeMesh(dg, new THREE.BoxGeometry(1.04, 2.54, 0.06), oakDoorMat, +0.55, 1.27, 0.05);
      placeMesh(dg, new THREE.BoxGeometry(0.03, 2.54, 0.07), deepBlackMat, 0, 1.27, 0.055);
      placeMesh(dg, doorHandleGeo, bronzeTrimMat, -0.14, 1.26, 0.105);
      placeMesh(dg, doorHandleGeo, bronzeTrimMat, +0.14, 1.26, 0.105);
      rootG.add(dg);
    }

    // 6B-1. WEST PJPAC THEATRE LOBBY FACADE (x = -180.0, z = -10.4..-3.0, facing -X — HERO OF ROAM-06!)
    {
      const xW = X_THEATRE_W;
      // Continuous matte-black baseboard, champagne-bronze dado rail & crisp white crown cornice
      placeMesh(rootG, new THREE.BoxGeometry(0.08, 0.14, 7.42), matteBlackMat, xW - 0.03, Y_FLOOR + 0.07, -6.70);
      placeMesh(rootG, new THREE.BoxGeometry(0.07, 0.08, 7.42), bronzeTrimMat, xW - 0.03, 3.58, -6.70);
      placeMesh(rootG, new THREE.BoxGeometry(0.12, 0.14, 7.44), whiteTrimMat, xW - 0.05, Y_TOP - 0.07, -6.70);
      // 4 sculpted fluted honey-oak pilasters + 4 warm brass up/down sconces framing 3 rhythmic lobby bays
      for (const pz of [-10.22, -8.00, -5.40, -3.18]) {
        placeMesh(rootG, new THREE.BoxGeometry(0.11, 5.14, 0.28), oakPilasterMat, xW - 0.05, 2.60, pz);
        addLobbySconce(xW - 0.105, 2.48, pz, -Math.PI * 0.5);
      }
      // Center bay: double oak & bronze Stage 1 Theatre Doors + backlit PJPAC • STAGE 1 header
      addOakDoubleDoor(xW - 0.01, -6.70, -Math.PI * 0.5);
      placeMesh(rootG, new THREE.BoxGeometry(0.06, 0.80, 3.60), matteBlackMat, xW - 0.03, 4.30, -6.70);
      placeMesh(rootG, new THREE.PlaneGeometry(3.48, 0.72), stage1SignMat, xW - 0.065, 4.30, -6.70, 0, -Math.PI * 0.5);

      // Sleek dark baseboard + brushed-bronze directional plaque on West arch pier (x = -180.18, z = -11.70)
      placeMesh(rootG, new THREE.BoxGeometry(0.03, 0.12, 2.60), matteBlackMat, xW - 0.19, Y_FLOOR + 0.06, -11.70);
      const westDirTex = makeTex(512, 214, (g, w, h) => {
        g.fillStyle = '#1b1a22';
        g.fillRect(0, 0, w, h);
        g.strokeStyle = '#d4af62';
        g.lineWidth = 8;
        g.strokeRect(7, 7, w - 14, h - 14);
        g.fillStyle = '#f8e6b8';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.font = '800 38px Georgia, serif';
        fitFillText(g, '←  PJPAC GALLERY', w * 0.5, h * 0.38, w * 0.80, 12);
        g.fillStyle = '#cbd5e1';
        g.font = '600 24px Arial, sans-serif';
        fitFillText(g, 'SKYWALKER  •  RESTROOMS', w * 0.5, h * 0.72, w * 0.80, 11);
      }, { isSignage: true });
      const westDirMat = new THREE.MeshStandardMaterial({
        map: westDirTex,
        emissive: '#f5d48a',
        emissiveMap: westDirTex,
        emissiveIntensity: 0.42,
        roughness: 0.28,
        metalness: 0.45
      });
      placeMesh(rootG, new THREE.BoxGeometry(0.025, 0.40, 0.96), matteBlackMat, xW - 0.192, 2.15, -11.70);
      placeMesh(rootG, new THREE.PlaneGeometry(0.92, 0.36), westDirMat, xW - 0.207, 2.15, -11.70, 0, -Math.PI * 0.5);
    }

    // 6B-2. SOUTH PJPAC AUDITORIUM LOBBY FACADE (z = -3.0, x = -180..-155, facing +Z into open 3F Concourse!)
    {
      const zS = Z_THEATRE_S;
      placeMesh(rootG, new THREE.BoxGeometry(25.00, 0.14, 0.08), matteBlackMat, -167.50, Y_FLOOR + 0.07, zS + 0.03);
      placeMesh(rootG, new THREE.BoxGeometry(25.00, 0.08, 0.07), bronzeTrimMat, -167.50, 3.58, zS + 0.03);
      placeMesh(rootG, new THREE.BoxGeometry(25.06, 0.14, 0.12), whiteTrimMat, -167.50, Y_TOP - 0.07, zS + 0.05);
      // 6 sculpted fluted honey-oak pilasters + 6 warm brass sconces dividing 25m frontage into 5 grand bays
      for (const px of [-179.75, -174.80, -169.80, -164.80, -159.80, -155.25]) {
        placeMesh(rootG, new THREE.BoxGeometry(0.32, 5.14, 0.10), oakPilasterMat, px, 2.60, zS + 0.035);
        addLobbySconce(px, 2.48, zS + 0.085, 0);
      }
      // Grand backlit PJPAC • STAGE 1 marquee headers (clear above Hologate VR + framing open West/East bays)
      placeMesh(rootG, new THREE.BoxGeometry(5.80, 0.94, 0.06), matteBlackMat, -167.50, 4.32, zS + 0.03);
      placeMesh(rootG, new THREE.PlaneGeometry(5.68, 0.86), stage1SignMat, -167.50, 4.32, zS + 0.065);
      placeMesh(rootG, new THREE.PlaneGeometry(3.40, 0.72), stage1SignMat, -177.28, 4.30, zS + 0.065);
      placeMesh(rootG, new THREE.PlaneGeometry(3.40, 0.72), stage1SignMat, -157.52, 4.30, zS + 0.065);
      // Double oak & bronze acoustic entrance doors in open West & East bays (100% clear of Hologate VR!)
      addOakDoubleDoor(-177.28, zS + 0.01, 0);
      addOakDoubleDoor(-157.52, zS + 0.01, 0);
    }

    // 6B-3. EAST PJPAC THEATRE LOBBY FACADE (x = -155.0, z = -10.4..-3.0, facing +X toward 3F Escalators & TR-06!)
    {
      const xE = X_THEATRE_E;
      placeMesh(rootG, new THREE.BoxGeometry(0.08, 0.14, 7.42), matteBlackMat, xE + 0.03, Y_FLOOR + 0.07, -6.70);
      placeMesh(rootG, new THREE.BoxGeometry(0.07, 0.08, 7.42), bronzeTrimMat, xE + 0.03, 3.58, -6.70);
      placeMesh(rootG, new THREE.BoxGeometry(0.12, 0.14, 7.44), whiteTrimMat, xE + 0.05, Y_TOP - 0.07, -6.70);
      for (const pz of [-10.22, -8.00, -5.40, -3.18]) {
        placeMesh(rootG, new THREE.BoxGeometry(0.11, 5.14, 0.28), oakPilasterMat, xE + 0.05, 2.60, pz);
        addLobbySconce(xE + 0.105, 2.48, pz, Math.PI * 0.5);
      }
      addOakDoubleDoor(xE + 0.01, -6.70, Math.PI * 0.5);
      placeMesh(rootG, new THREE.BoxGeometry(0.06, 0.80, 3.60), matteBlackMat, xE + 0.03, 4.30, -6.70);
      placeMesh(rootG, new THREE.PlaneGeometry(3.48, 0.72), stage1SignMat, xE + 0.065, 4.30, -6.70, 0, Math.PI * 0.5);
    }
  }

  // =========================================================================
  // 7. LEFT COLUMN OF 4 EXACT FRAMELESS ACRYLIC THEATRE POSTERS +
  //    BRUSHED-SILVER VERTICAL 4-ICON RESTROOM PLAQUE ON EAST BULKHEAD
  //    (x = -154.96, facing +X straight into POV-10!)
  // =========================================================================
  const acrylicBackingMat = new THREE.MeshStandardMaterial({
    color: '#e8eef4',
    roughness: 0.14,
    metalness: 0.18,
    transparent: true,
    opacity: 0.34,
    depthWrite: false
  });
  const standoffGeo = new THREE.CylinderGeometry(0.010, 0.010, 0.042, 6, 1, true);

  function addFramelessAcrylicPoster(tex, z, y, w, h) {
    const xFace = X_THEATRE_E + 0.044;
    placeMesh(rootG, new THREE.BoxGeometry(0.008, h + 0.09, w + 0.09), acrylicBackingMat, xFace - 0.008, y, z);
    const pMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.30, metalness: 0.04 });
    placeMesh(rootG, new THREE.PlaneGeometry(w, h), pMat, xFace, y, z, 0, Math.PI * 0.5);
    const sz = w * 0.5 + 0.022;
    const sy = h * 0.5 + 0.022;
    for (const dz of [-sz, sz]) {
      for (const dy of [-sy, sy]) {
        placeMesh(rootG, standoffGeo, brushedSilverMat, xFace - 0.020, y + dy, z + dz, 0, 0, Math.PI * 0.5);
      }
    }
  }

  // Poster 1 (Top): Moody Emerald Forest Botanical Drama ("MOIFO")
  const poster1Tex = makeTex(512, 768, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.0, '#102412'); bg.addColorStop(0.35, '#254a1f');
    bg.addColorStop(0.75, '#193317'); bg.addColorStop(1.0, '#0a140b');
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    const mist = g.createRadialGradient(w * 0.52, h * 0.36, 18, w * 0.52, h * 0.40, 220);
    mist.addColorStop(0.0, 'rgba(210, 245, 165, 0.78)');
    mist.addColorStop(0.45, 'rgba(118, 186, 86, 0.38)');
    mist.addColorStop(1.0, 'rgba(16, 36, 18, 0.0)');
    g.fillStyle = mist; g.fillRect(0, 0, w, h);
    const rand = seededRand(8101);
    for (let i = 0; i < 95; i++) {
      g.save();
      g.translate(rand() * w, rand() * h * 0.88);
      g.rotate((rand() - 0.5) * 2.2);
      g.fillStyle = rand() > 0.45
        ? `rgba(${34 + Math.floor(rand() * 40)}, ${82 + Math.floor(rand() * 55)}, ${28 + Math.floor(rand() * 25)}, ${0.38 + rand() * 0.35})`
        : `rgba(175, 224, 128, ${0.14 + rand() * 0.22})`;
      g.beginPath(); g.ellipse(0, 0, 18 + rand() * 44, 8 + rand() * 18, 0, 0, Math.PI * 2); g.fill();
      g.restore();
    }
    g.fillStyle = 'rgba(12, 24, 14, 0.72)';
    g.beginPath(); g.ellipse(w * 0.48, h * 0.24, 34, 42, -0.1, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.moveTo(w * 0.28, h * 0.62); g.quadraticCurveTo(w * 0.46, h * 0.32, w * 0.66, h * 0.65); g.closePath(); g.fill();
    g.fillStyle = '#f7fee7'; g.textAlign = 'center'; g.font = '800 72px Georgia, serif';
    fitFillText(g, 'MOIFO', w * 0.5, h * 0.48, w * 0.88, 18);
    g.fillStyle = '#d9f99d'; g.font = '600 18px Arial, sans-serif';
    fitFillText(g, 'CONTEMPORARY THEATRE  •  STAGE 1', w * 0.5, h * 0.54, w * 0.88, 11);
    g.fillStyle = 'rgba(8, 16, 10, 0.86)'; g.fillRect(0, h * 0.86, w, h * 0.14);
    g.fillStyle = '#cbd5e1'; g.font = '700 18px Arial, sans-serif';
    fitFillText(g, 'PJPAC  •  1 UTAMA E', w * 0.5, h * 0.92, w * 0.88, 11);
    g.fillStyle = '#86efac'; g.font = '600 14px Arial, sans-serif';
    fitFillText(g, 'ONETIX.COM.MY', w * 0.5, h * 0.96, w * 0.88, 10);
  }, { isSignage: true });

  // Poster 2 (2nd): Crimson-Red, Monochrome Portrait & White Editorial Drama ("ACTORS STUDIO KL")
  const poster2Tex = makeTex(512, 768, (g, w, h) => {
    g.fillStyle = '#f2f0ec'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#b91c1c'; g.fillRect(0, 0, w * 0.56, h * 0.60);
    g.fillStyle = 'rgba(255,255,255,0.12)';
    g.fillRect(0, h * 0.18, w * 0.56, 2); g.fillRect(0, h * 0.36, w * 0.56, 2);
    g.fillStyle = '#ffffff'; g.textAlign = 'left'; g.font = '900 34px Arial, sans-serif';
    fitFillText(g, 'ACTORS', 24, 72, w * 0.48, 14); fitFillText(g, 'STUDIO', 24, 114, w * 0.48, 14);
    g.font = '700 20px Arial, sans-serif'; g.fillStyle = '#fecaca';
    fitFillText(g, 'LIVE DRAMA', 24, 162, w * 0.48, 11); fitFillText(g, 'FESTIVAL 2025', 24, 192, w * 0.48, 11);
    g.fillStyle = '#ffffff'; g.font = '800 54px Georgia, serif'; fitFillText(g, 'KL', 26, 286, w * 0.48, 18);
    g.font = '600 16px Arial, sans-serif'; g.fillStyle = '#fee2e2';
    fitFillText(g, 'NERO EVENT SPACE', 26, 336, w * 0.48, 10); fitFillText(g, '8:00 PM  •  RM 68', 26, 366, w * 0.48, 10);
    g.fillStyle = '#18181b'; g.fillRect(w * 0.56, 0, w * 0.44, h * 0.60);
    const pGlow = g.createRadialGradient(w * 0.78, h * 0.28, 12, w * 0.78, h * 0.30, 140);
    pGlow.addColorStop(0.0, '#e4e4e7'); pGlow.addColorStop(0.55, '#71717a'); pGlow.addColorStop(1.0, '#18181b');
    g.fillStyle = pGlow; g.fillRect(w * 0.56, 0, w * 0.44, h * 0.60);
    g.fillStyle = '#27272a'; g.beginPath(); g.ellipse(w * 0.78, h * 0.24, 48, 60, 0.08, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#d4d4d8'; g.beginPath(); g.ellipse(w * 0.75, h * 0.22, 30, 42, -0.05, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#18181b'; g.beginPath(); g.moveTo(w * 0.58, h * 0.60); g.quadraticCurveTo(w * 0.78, h * 0.34, w * 0.98, h * 0.60); g.closePath(); g.fill();
    g.fillStyle = '#18181b'; g.font = '800 22px Arial, sans-serif'; fitFillText(g, 'SHOWTIMES & PROGRAMME', 28, h * 0.66, w - 56, 12);
    g.fillStyle = '#52525b'; g.font = '600 15px Arial, sans-serif';
    for (let r = 0; r < 5; r++) {
      fitFillText(g, `0${r + 1}  •  STAGE 1 / NERO HALL`, 28, h * 0.70 + r * 26, w * 0.54, 10);
      fitFillText(g, `APR ${14 + r}  •  20:00`, w * 0.62, h * 0.70 + r * 26, w * 0.34, 10);
    }
    g.fillStyle = '#111217'; g.fillRect(0, h * 0.90, w, h * 0.10);
    g.fillStyle = '#f8fafc'; g.textAlign = 'center'; g.font = '800 19px Arial, sans-serif';
    fitFillText(g, 'PJPAC  •  1 UTAMA SHOPPING CENTRE', w * 0.5, h * 0.955, w * 0.90, 11);
  }, { isSignage: true });

  // Poster 3 (3rd, landscape): Crimson & Gold "ORIENTAL SYMPHONY GALA"
  const poster3Tex = makeTex(768, 512, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0.0, '#6e1118'); bg.addColorStop(0.55, '#4c0a10'); bg.addColorStop(1.0, '#1f0507');
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    const cx = w * 0.33, cy = h * 0.43;
    const halo = g.createRadialGradient(cx, cy, 18, cx, cy, 185);
    halo.addColorStop(0.0, 'rgba(253, 224, 71, 0.55)'); halo.addColorStop(0.55, 'rgba(217, 119, 6, 0.25)'); halo.addColorStop(1.0, 'rgba(76, 10, 16, 0.0)');
    g.fillStyle = halo; g.fillRect(0, 0, w * 0.7, h);
    g.strokeStyle = '#eab308'; g.lineWidth = 7; g.beginPath(); g.arc(cx, cy, 116, 0, Math.PI * 2); g.stroke();
    g.lineWidth = 3; g.beginPath(); g.arc(cx, cy, 100, 0, Math.PI * 2); g.stroke();
    g.strokeStyle = '#fde047'; g.lineWidth = 5;
    for (let k = -2; k <= 2; k++) {
      g.beginPath(); g.moveTo(cx - 70, cy + k * 27); g.lineTo(cx + 70, cy + k * 27); g.stroke();
      g.beginPath(); g.moveTo(cx + k * 27, cy - 70); g.lineTo(cx + k * 27, cy + 70); g.stroke();
    }
    const px = w * 0.75, py = h * 0.43;
    g.fillStyle = '#181316'; g.beginPath(); g.ellipse(px, h * 0.88, 124, 140, 0, Math.PI, Math.PI * 2); g.fill();
    g.fillStyle = '#ece8e1'; g.beginPath(); g.moveTo(px - 24, h * 0.64); g.lineTo(px + 24, h * 0.64); g.lineTo(px, h * 0.77); g.closePath(); g.fill();
    const faceGrad = g.createRadialGradient(px - 14, py - 12, 8, px, py, 74);
    faceGrad.addColorStop(0.0, '#f0cfb4'); faceGrad.addColorStop(0.55, '#c69878'); faceGrad.addColorStop(1.0, '#6e4632');
    g.fillStyle = faceGrad; g.beginPath(); g.ellipse(px, py, 54, 68, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#1c1917'; g.beginPath(); g.ellipse(px, py - 42, 56, 32, 0, Math.PI, Math.PI * 2); g.fill();
    g.strokeStyle = '#27272a'; g.lineWidth = 3.5;
    g.strokeRect(px - 36, py - 10, 28, 18); g.strokeRect(px + 8, py - 10, 28, 18);
    g.beginPath(); g.moveTo(px - 8, py - 2); g.lineTo(px + 8, py - 2); g.stroke();
    g.fillStyle = 'rgba(20, 4, 6, 0.84)'; g.fillRect(0, h * 0.80, w, h * 0.20);
    g.fillStyle = '#fde047'; g.textAlign = 'left'; g.font = '800 32px Georgia, serif';
    fitFillText(g, 'ORIENTAL SYMPHONY GALA', 34, h * 0.90, w - 68, 14);
    g.fillStyle = '#fca5a5'; g.font = '600 17px Arial, sans-serif';
    fitFillText(g, 'STAGE 1 THEATRE  •  PJPAC 1 UTAMA', 34, h * 0.96, w - 68, 11);
  }, { isSignage: true });

  // Poster 4 (Bottom): Iconic Black-and-Gold "THE WORLD BALLET TRIAL"
  const poster4Tex = makeTex(512, 640, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0.0, '#0a090c'); bg.addColorStop(0.45, '#181512'); bg.addColorStop(1.0, '#070608');
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    const beam = g.createRadialGradient(w * 0.58, h * 0.68, 12, w * 0.56, h * 0.68, 220);
    beam.addColorStop(0.0, 'rgba(232, 206, 152, 0.36)'); beam.addColorStop(0.48, 'rgba(158, 124, 68, 0.14)'); beam.addColorStop(1.0, 'rgba(7, 6, 8, 0.0)');
    g.fillStyle = beam; g.fillRect(0, 0, w, h);
    const dx = w * 0.56, dy = h * 0.65;
    const rimStroke = g.createLinearGradient(dx - 80, dy - 30, dx + 80, dy + 110);
    rimStroke.addColorStop(0.0, '#f3e1c0'); rimStroke.addColorStop(0.5, '#a88c66'); rimStroke.addColorStop(1.0, '#2a221a');
    g.strokeStyle = rimStroke; g.lineWidth = 18; g.lineCap = 'round';
    g.beginPath(); g.moveTo(dx - 38, dy + 14); g.bezierCurveTo(dx - 92, dy + 28, dx - 104, dy + 86, dx - 68, dy + 132); g.stroke();
    g.beginPath(); g.moveTo(dx + 38, dy + 14); g.bezierCurveTo(dx + 96, dy + 28, dx + 102, dy + 84, dx + 68, dy + 132); g.stroke();
    const torsoGrad = g.createRadialGradient(dx - 16, dy + 22, 6, dx, dy + 56, 115);
    torsoGrad.addColorStop(0.0, '#dfd0b4'); torsoGrad.addColorStop(0.38, '#7a6448'); torsoGrad.addColorStop(0.78, '#28211a'); torsoGrad.addColorStop(1.0, '#0f0d0b');
    g.fillStyle = torsoGrad;
    g.beginPath(); g.moveTo(dx - 48, dy + 8); g.quadraticCurveTo(dx, dy - 6, dx + 48, dy + 8);
    g.quadraticCurveTo(dx + 36, dy + 78, dx + 28, dy + 150); g.lineTo(dx - 28, dy + 150);
    g.quadraticCurveTo(dx - 36, dy + 78, dx - 48, dy + 8); g.closePath(); g.fill();
    g.fillStyle = '#4e3e2c'; g.fillRect(dx - 11, dy - 22, 22, 28);
    const headGrad = g.createRadialGradient(dx - 10, dy - 48, 3, dx, dy - 42, 32);
    headGrad.addColorStop(0.0, '#e8d7bc'); headGrad.addColorStop(0.45, '#7c6448'); headGrad.addColorStop(1.0, '#161310');
    g.fillStyle = headGrad; g.beginPath(); g.ellipse(dx, dy - 42, 23, 30, -0.10, 0, Math.PI * 2); g.fill();
    const goldText = g.createLinearGradient(0, 36, 0, 265);
    goldText.addColorStop(0.0, '#fef08a'); goldText.addColorStop(0.45, '#d4af37'); goldText.addColorStop(1.0, '#a17c22');
    g.fillStyle = goldText; g.textAlign = 'left'; g.font = '800 34px Georgia, serif'; fitFillText(g, 'THE', 32, 74, w * 0.45, 14);
    g.font = '900 50px Georgia, serif'; fitFillText(g, 'WORLD', 32, 132, w * 0.52, 18); fitFillText(g, 'BALLET', 32, 190, w * 0.52, 18); fitFillText(g, 'TRIAL', 32, 248, w * 0.52, 18);
    g.fillStyle = '#ca9a2e'; g.fillRect(32, 266, 172, 3);
    g.fillStyle = '#e7dcc8'; g.font = '600 16px Arial, sans-serif'; fitFillText(g, 'MALAYSIA EDITION  •  2025', 32, 296, w * 0.54, 10);
    g.strokeStyle = 'rgba(212, 175, 55, 0.55)'; g.lineWidth = 4; g.strokeRect(10, 10, w - 20, h - 20);
    g.fillStyle = 'rgba(8, 7, 9, 0.78)'; g.fillRect(14, h - 54, w - 28, 40);
    g.fillStyle = '#f3e3b4'; g.textAlign = 'center'; g.font = '700 17px Arial, sans-serif';
    fitFillText(g, 'STAGE 1  •  PJPAC 1 UTAMA', w * 0.5, h - 28, w - 56, 11);
  }, { isSignage: true });

  // Mount all 4 exact frameless acrylic theatre posters in ONE crisp column on East theatre bulkhead!
  addFramelessAcrylicPoster(poster1Tex, -11.75, 3.62, 0.78, 1.06); // Top: MOIFO
  addFramelessAcrylicPoster(poster2Tex, -11.75, 2.38, 0.78, 1.06); // 2nd: ACTORS STUDIO KL
  addFramelessAcrylicPoster(poster3Tex, -11.75, 1.32, 0.98, 0.62); // 3rd: ORIENTAL SYMPHONY GALA
  addFramelessAcrylicPoster(poster4Tex, -11.75, 0.50, 0.78, 0.88); // Bottom: THE WORLD BALLET TRIAL

  // Brushed-Silver Vertical 4-Icon Restroom Plaque (Male / Female / Wheelchair / Left Arrow)
  const wcPlaqueTex = makeTex(256, 640, (g, w, h) => {
    const mg = g.createLinearGradient(0, 0, w, h);
    mg.addColorStop(0.0, '#bbb7af'); mg.addColorStop(0.5, '#a7a39b'); mg.addColorStop(1.0, '#8d8981');
    g.fillStyle = mg; g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 3) {
      g.fillStyle = y % 6 === 0 ? 'rgba(255,255,255,0.065)' : 'rgba(30,28,26,0.05)';
      g.fillRect(0, y, w, 1.5);
    }
    g.strokeStyle = 'rgba(40,38,34,0.45)'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6);
    const cx = w * 0.5;
    g.fillStyle = '#18181b'; g.strokeStyle = '#18181b';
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
  }, { isSignage: true });
  const wcPlaqueMat = new THREE.MeshStandardMaterial({ map: wcPlaqueTex, roughness: 0.32, metalness: 0.64 });
  placeMesh(
    rootG,
    new THREE.BoxGeometry(0.018, 0.84, 0.32),
    [wcPlaqueMat, brushedSilverMat, brushedSilverMat, brushedSilverMat, brushedSilverMat, brushedSilverMat],
    X_THEATRE_E + 0.024,
    1.50,
    -12.58
  );

  // 7B. Backlit Framed PJPAC Broadway Theatre Show Posters on West (ROAM-06), South & East Lobby Facades
  //     (Reuses high-res poster1Tex..poster4Tex inside sleek matte-black + brushed-gold shadowboxes; 0 POV-10 change!)
  {
    function addBacklitLobbyPoster(tex, x, y, z, w, h, ry) {
      const pg = new THREE.Group();
      pg.position.set(x, y, z);
      if (ry) pg.rotation.set(0, ry, 0);
      placeMesh(pg, new THREE.BoxGeometry(w + 0.12, h + 0.12, 0.045), matteBlackMat, 0, 0, 0.022);
      placeMesh(pg, new THREE.BoxGeometry(w + 0.05, h + 0.05, 0.050), bronzeTrimMat, 0, 0, 0.024);
      const artMat = new THREE.MeshStandardMaterial({
        map: tex,
        emissive: '#fff4df',
        emissiveMap: tex,
        emissiveIntensity: 0.34,
        roughness: 0.22,
        metalness: 0.04
      });
      placeMesh(pg, new THREE.PlaneGeometry(w, h), artMat, 0, 0, 0.053);
      rootG.add(pg);
    }
    // West Lobby Facade (ROAM-06 hero view, flanking central Stage 1 oak double doors at z=-6.70!)
    addBacklitLobbyPoster(poster4Tex, X_THEATRE_W - 0.01, 1.88, -9.11, 1.12, 1.50, -Math.PI * 0.5);
    addBacklitLobbyPoster(poster1Tex, X_THEATRE_W - 0.01, 1.88, -4.29, 1.12, 1.50, -Math.PI * 0.5);
    // South Lobby Facade (open concourse bay East of Hologate VR, x=-164.80..-159.80!)
    addBacklitLobbyPoster(poster2Tex, -163.35, 1.88, Z_THEATRE_S + 0.01, 1.16, 1.54, 0);
    addBacklitLobbyPoster(poster4Tex, -161.25, 1.88, Z_THEATRE_S + 0.01, 1.16, 1.54, 0);
    // East Lobby Facade (facing 3F 1UE escalator plaza & TR-06!)
    addBacklitLobbyPoster(poster1Tex, X_THEATRE_E + 0.01, 1.88, -9.11, 1.12, 1.50, Math.PI * 0.5);
    addBacklitLobbyPoster(poster2Tex, X_THEATRE_E + 0.01, 1.88, -4.29, 1.12, 1.50, Math.PI * 0.5);
  }

  // =========================================================================
  // 8. DROPPED TEXTURED WHITE FOREGROUND SOFFIT BULKHEAD (x=-152.4..-155.35) +
  //    3D FIRE SPRINKLER + DOUBLE-SIDED FLUSH CYAN-GREEN '← KELUAR' +
  //    GLOWING TURQUOISE/CYAN BACKLIT COFFERED CEILING GRID (z=-16.20..-19.45)
  // =========================================================================
  const soffitW = 2.95; // x = -152.40 .. -155.35 (solid 360° finished box!)
  const soffitMidX = -153.875;
  const soffitZ0 = -19.30; // leaves crisp 15cm sunlit glass strip before z=-19.45, fully covers ← KELUAR!
  const soffitZ1 = Z_SPINE; // -16.20
  const soffitDepthZ = soffitZ1 - soffitZ0; // 3.10m
  const soffitMidZ = (soffitZ0 + soffitZ1) * 0.5; // -17.75
  const soffitH = Y_TOP - Y_SOFFIT_BOT; // 2.12m (top at 29.30m -> 10cm clear below 29.40m slab!)
  placeMesh(rootG, new THREE.BoxGeometry(soffitW, soffitH, soffitDepthZ), whiteSoffitMat, soffitMidX, Y_SOFFIT_BOT + soffitH * 0.5, soffitMidZ);
  placeMesh(rootG, new THREE.BoxGeometry(0.028, 0.028, soffitDepthZ), lightGreyMullionMat, -155.35, Y_SOFFIT_BOT + 0.014, soffitMidZ);

  // Recessed architectural pin-downlight bezel on foreground white soffit underside
  placeMesh(rootG, new THREE.CylinderGeometry(0.09, 0.09, 0.016, 10), lightGreyMullionMat, -154.15, Y_SOFFIT_BOT - 0.006, -17.35);
  placeMesh(rootG, new THREE.CircleGeometry(0.066, 10), spotLensMat, -154.15, Y_SOFFIT_BOT - 0.016, -17.35, Math.PI * 0.5);

  // 3D brushed-chrome escutcheon + crimson fire sprinkler deflector stub on white soffit right edge beside ← KELUAR!
  const keluarX = -154.15;
  const keluarZ = -18.74;
  placeMesh(rootG, new THREE.CylinderGeometry(0.042, 0.046, 0.014, 10), brushedSilverMat, keluarX, Y_SOFFIT_BOT - 0.007, -19.25);
  placeMesh(rootG, new THREE.CylinderGeometry(0.012, 0.012, 0.055, 6, 1, true), brushedSilverMat, keluarX, Y_SOFFIT_BOT - 0.036, -19.25);
  placeMesh(rootG, new THREE.CylinderGeometry(0.024, 0.016, 0.022, 8), redSprinklerMat, keluarX, Y_SOFFIT_BOT - 0.068, -19.25);
  placeMesh(rootG, new THREE.CylinderGeometry(0.018, 0.022, 0.075, 7), redSprinklerMat, keluarX, Y_SOFFIT_BOT + 0.03, -19.34, Math.PI * 0.5);

  // Flush-mounted Double-Sided Glowing Cyan-Green '← KELUAR' Box DIRECTLY under White Soffit (ZERO rods, ZERO overhang!)
  const keluarTex = makeTex(512, 192, (g, w, h) => {
    const kg = g.createLinearGradient(0, 0, 0, h);
    kg.addColorStop(0.0, '#14bfb7'); kg.addColorStop(0.5, '#0ca8a1'); kg.addColorStop(1.0, '#09928c');
    g.fillStyle = kg; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(204, 251, 241, 0.90)'; g.lineWidth = 6; g.strokeRect(4, 4, w - 8, h - 8);
    g.fillStyle = '#ffffff'; g.strokeStyle = '#ffffff'; g.lineWidth = 13; g.lineCap = 'round'; g.lineJoin = 'round';
    g.beginPath(); g.moveTo(92, h * 0.50); g.lineTo(36, h * 0.50); g.stroke();
    g.beginPath(); g.moveTo(62, h * 0.29); g.lineTo(34, h * 0.50); g.lineTo(62, h * 0.71); g.stroke();
    g.textAlign = 'left'; g.textBaseline = 'middle'; g.font = '900 78px Arial, sans-serif';
    fitFillText(g, 'KELUAR', 114, h * 0.52, w - 134, 18);
  }, { isSignage: true });
  const keluarFaceMat = new THREE.MeshStandardMaterial({
    map: keluarTex,
    emissive: '#34e0cc',
    emissiveMap: keluarTex,
    emissiveIntensity: 1.55,
    roughness: 0.16
  });
  placeMesh(rootG, new THREE.BoxGeometry(0.11, 0.038, 0.96), whiteTrimMat, keluarX, Y_SOFFIT_BOT - 0.019, keluarZ);
  placeMesh(
    rootG,
    new THREE.BoxGeometry(0.09, 0.30, 0.94),
    [keluarFaceMat, keluarFaceMat, whiteTrimMat, whiteTrimMat, whiteTrimMat, whiteTrimMat],
    keluarX,
    Y_SOFFIT_BOT - 0.188,
    keluarZ
  );

  // Glowing Translucent Turquoise/Cyan Backlit Coffered Ceiling Lightbox (x = -155.35..-180.00, z = -16.20..-19.44)
  const cyanDiffuserTex = makeTex(512, 512, (g, w, h) => {
    const base = g.createLinearGradient(0, 0, 0, h);
    base.addColorStop(0.0, '#0ea5b7'); base.addColorStop(0.5, '#16c8d6'); base.addColorStop(1.0, '#2ad9e4');
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    const cols = 4, rows = 3;
    const cw = w / cols, rh = h / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = (c + 0.5) * cw, cy = (r + 0.5) * rh;
        const glow = g.createRadialGradient(cx, cy, 8, cx, cy, cw * 0.65);
        glow.addColorStop(0.0, 'rgba(224, 252, 255, 0.72)');
        glow.addColorStop(0.58, 'rgba(94, 234, 212, 0.30)');
        glow.addColorStop(1.0, 'rgba(8, 128, 152, 0.24)');
        g.fillStyle = glow; g.fillRect(c * cw, r * rh, cw, rh);
        // Subtle recessed coffer perimeter bevel inside each cell
        g.strokeStyle = 'rgba(10, 96, 118, 0.34)';
        g.lineWidth = 4;
        g.strokeRect(c * cw + 3, r * rh + 3, cw - 6, rh - 6);
      }
    }
  }, { repeatX: 4.5, repeatY: 1 });

  const cyanLightboxMat = new THREE.MeshStandardMaterial({
    map: cyanDiffuserTex,
    emissive: '#22d3ee',
    emissiveMap: cyanDiffuserTex,
    emissiveIntensity: 1.38,
    roughness: 0.18,
    side: THREE.DoubleSide
  });
  const ceilLenX = -155.35 - X_THEATRE_W; // 24.65m
  const ceilMidX = (-155.35 + X_THEATRE_W) * 0.5;
  const ceilWidZ = Z_SPINE - Z_GLASS; // 3.25m
  const ceilMidZ = (Z_SPINE + Z_GLASS) * 0.5; // -17.825

  placeMesh(rootG, new THREE.PlaneGeometry(ceilLenX, ceilWidZ), cyanLightboxMat, ceilMidX, Y_PURPLE_CEIL, ceilMidZ, Math.PI * 0.5);
  placeMesh(rootG, new THREE.BoxGeometry(ceilLenX + 0.12, 0.12, ceilWidZ + 0.12), whiteTrimMat, ceilMidX, Y_PURPLE_CEIL + 0.10, ceilMidZ);

  // TRUE 3D COFFERED ALUMINUM GRID MULLIONS proud 6.8cm below glowing turquoise/cyan diffuser!
  for (let i = 0; i <= 3; i++) {
    const mz = Z_GLASS + 0.05 + (ceilWidZ - 0.10) * (i / 3);
    placeMesh(rootG, new THREE.BoxGeometry(ceilLenX, 0.068, 0.078), lightGreyMullionMat, ceilMidX, Y_PURPLE_CEIL - 0.034, mz);
  }
  const crossMullionGeo = new THREE.BoxGeometry(0.068, 0.064, ceilWidZ);
  for (let mx = -155.45; mx >= X_THEATRE_W + 0.1; mx -= 1.35) {
    placeMesh(rootG, crossMullionGeo, lightGreyMullionMat, mx, Y_PURPLE_CEIL - 0.032, ceilMidZ);
  }

  // =========================================================================
  // 9. OPEN WARM-LIT PJPAC WEST THEATRE FOYER & REFRESHMENT BAR
  //    Recessed cleanly into real West wall bay (x = -183.12..-182.22,
  //    behind 1ue-west-wall collider walkXMin = -182.2!) so the ENTIRE 2.2m
  //    West cross-aisle (x = -182.2..-180.0) stays 100% OPEN & WALKABLE!
  // =========================================================================
  {
    const foyerTimberMat = new THREE.MeshStandardMaterial({ color: '#5c3f2b', roughness: 0.54, metalness: 0.08 });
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
    const barZ = -16.22;
    const xBarBack = -183.10; // strictly behind walkXMin = -182.2 & proud of T602 glass at -183.2!
    // Recessed dark architectural back wall & backlit golden refreshment shelves (z ∈ [-19.38, -13.06], 0 South leak; bar ceiling @ 29.09..29.27m clears T602 fascia!)
    placeMesh(rootG, new THREE.BoxGeometry(0.14, 5.06, 6.32), darkFoyerMat, xBarBack, 2.56, barZ);
    placeMesh(rootG, new THREE.BoxGeometry(3.15, 0.18, 6.45), whiteTrimMat, -181.55, 5.18, barZ);
    placeMesh(rootG, new THREE.BoxGeometry(0.08, 2.45, 4.10), warmBarGlowMat, xBarBack + 0.10, 1.98, barZ);
    for (const sy of [1.30, 1.85, 2.40]) {
      placeMesh(rootG, new THREE.BoxGeometry(0.24, 0.06, 4.00), darkFoyerMat, xBarBack + 0.22, sy, barZ);
    }
    // Iconic small glowing blue-cyan bar POS / digital menu highlight at exact vanishing point!
    placeMesh(rootG, new THREE.BoxGeometry(0.06, 0.52, 1.05), cyanBarScreenMat, xBarBack + 0.18, 1.70, barZ - 0.35);

    // Overhead dark bar canopy valance + 3 glowing warm amber pendant globes (above head height!)
    placeMesh(rootG, new THREE.BoxGeometry(0.95, 0.44, 4.60), darkFoyerMat, xBarBack + 0.52, 3.68, barZ);
    const pendantCordGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.62, 5, 1, true);
    const pendantBulbGeo = new THREE.SphereGeometry(0.10, 8, 6);
    for (const pz of [barZ - 1.35, barZ, barZ + 1.35]) {
      placeMesh(rootG, pendantCordGeo, deepBlackMat, xBarBack + 0.72, 3.18, pz);
      placeMesh(rootG, pendantBulbGeo, warmBarGlowMat, xBarBack + 0.72, 2.84, pz);
    }
    // Slim warm-lit bar counter & stools tucked strictly behind walkXMin = -182.2 (ZERO corridor blockers!)
    placeMesh(rootG, new THREE.BoxGeometry(0.46, 1.04, 4.00), darkFoyerMat, xBarBack + 0.56, Y_FLOOR + 0.52, barZ);
    placeMesh(rootG, new THREE.BoxGeometry(0.56, 0.08, 4.14), foyerTimberMat, xBarBack + 0.56, Y_FLOOR + 1.08, barZ);
    placeMesh(rootG, new THREE.BoxGeometry(0.04, 0.045, 3.90), warmBarGlowMat, xBarBack + 0.81, Y_FLOOR + 0.96, barZ);
    addContactAO(xBarBack + 0.56, barZ, 0.78, 4.28);

    // 4 slender barstools tucked neatly along West bar apron (x = -182.34, behind -182.2 wall collider!)
    const stoolSeatGeo = new THREE.CylinderGeometry(0.14, 0.12, 0.06, 7);
    const stoolLegGeo = new THREE.CylinderGeometry(0.022, 0.026, 0.74, 6, 1, true);
    for (let s = 0; s < 4; s++) {
      const sz = barZ - 1.32 + s * 0.88;
      placeMesh(rootG, stoolSeatGeo, foyerTimberMat, xBarBack + 0.76, Y_FLOOR + 0.76, sz);
      placeMesh(rootG, stoolLegGeo, brushedSilverMat, xBarBack + 0.76, Y_FLOOR + 0.38, sz);
      addContactAO(xBarBack + 0.76, sz, 0.36, 0.36);
    }
  }

  // =========================================================================
  // 10. ALTERNATING LIME-GREEN & CORAL-PINK UPHOLSTERED OTTOMAN BENCHES ON
  //     SLENDER SILVER LEGS + STAINLESS BIN + BLACK WINDOW PIERS + WHITE
  //     FIDDLE-LEAF FIG PLANTER (z = -18.42..-19.22 — ZERO blocking of doors!)
  // =========================================================================
  function makeUpholsteryMat(hexBase, hexDark, hexLight, seed) {
    const tex = makeTex(256, 256, (g, w, h) => {
      g.fillStyle = hexBase; g.fillRect(0, 0, w, h);
      const sheen = g.createRadialGradient(w * 0.5, h * 0.5, 12, w * 0.5, h * 0.5, w * 0.58);
      sheen.addColorStop(0.0, hexLight); sheen.addColorStop(0.65, hexBase); sheen.addColorStop(1.0, hexDark);
      g.fillStyle = sheen; g.fillRect(0, 0, w, h);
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
      g.strokeStyle = 'rgba(28, 16, 8, 0.18)'; g.lineWidth = 2; g.strokeRect(18, 18, w - 36, h - 36);
    });
    return new THREE.MeshStandardMaterial({ map: tex, roughness: 0.88, metalness: 0.02 });
  }

  const limeGreenMat = makeUpholsteryMat('#84cc16', '#65a30d', '#a3e635', 901);
  const limePipeMat = new THREE.MeshStandardMaterial({ color: '#5c940d', roughness: 0.82 });
  const coralPinkMat = makeUpholsteryMat('#f26a7e', '#d64b61', '#fb8899', 902);
  const coralPinkPipeMat = new THREE.MeshStandardMaterial({ color: '#c44256', roughness: 0.82 });

  function createRoundedOttomanGeo(lenX = 1.32, depthZ = 0.68, r = 0.11, coreH = 0.125, bevel = 0.044) {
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

  function createPipingLoopGeo(lenX = 1.26, depthZ = 0.62, r = 0.095, tubeR = 0.0085) {
    const hx = lenX * 0.5, hz = depthZ * 0.5;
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
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 16, tubeR, 4, true);
  }

  const ottomanGeo = createRoundedOttomanGeo(1.32, 0.68, 0.11, 0.125, 0.044);
  const pipingGeo = createPipingLoopGeo(1.26, 0.62, 0.095, 0.0085);
  const legGeo = new THREE.CylinderGeometry(0.022, 0.019, 0.25, 7, 1, true);
  const glideGeo = new THREE.CylinderGeometry(0.022, 0.023, 0.018, 6);
  const underFrameMat = new THREE.MeshStandardMaterial({ color: '#262830', roughness: 0.52, metalness: 0.45 });
  const underFrameGeo = new THREE.BoxGeometry(1.10, 0.028, 0.50);

  // 5 alternating lime-green & coral-pink piped ottoman benches neatly along North window bay (clearing SKYWALKER doorway x=-171.2..-163.8!)
  const benchSpecs = [
    { x: -155.30, z: -18.42, mat: limeGreenMat, pipe: limePipeMat },     // Bench 1: Lime-Green (foreground)
    { x: -158.70, z: -18.42, mat: coralPinkMat, pipe: coralPinkPipeMat }, // Bench 2: Coral-Pink
    { x: -161.70, z: -18.42, mat: limeGreenMat, pipe: limePipeMat },     // Bench 3: Lime-Green
    { x: -173.80, z: -18.42, mat: coralPinkMat, pipe: coralPinkPipeMat }, // Bench 4: Coral-Pink (past SKYWALKER)
    { x: -177.10, z: -18.42, mat: limeGreenMat, pipe: limePipeMat }      // Bench 5: Lime-Green
  ];
  for (const bs of benchSpecs) {
    placeMesh(rootG, ottomanGeo, bs.mat, bs.x, Y_FLOOR + 0.255, bs.z);
    placeMesh(rootG, underFrameGeo, underFrameMat, bs.x, Y_FLOOR + 0.238, bs.z);
    placeMesh(rootG, pipingGeo, bs.pipe, bs.x, Y_FLOOR + 0.420, bs.z);
    placeMesh(rootG, pipingGeo, bs.pipe, bs.x, Y_FLOOR + 0.258, bs.z);
    addContactAO(bs.x, bs.z, 1.62, 0.98);
    for (const lx of [-0.50, 0.50]) {
      for (const lz of [-0.23, 0.23]) {
        placeMesh(rootG, legGeo, brushedSilverMat, bs.x + lx, Y_FLOOR + 0.125, bs.z + lz);
        placeMesh(rootG, glideGeo, deepBlackMat, bs.x + lx, Y_FLOOR + 0.009, bs.z + lz);
        addContactAO(bs.x + lx, bs.z + lz, 0.15, 0.15);
      }
    }
  }

  // Brushed Stainless-Steel Cylindrical Mall Waste Bin tucked neatly between Bench 1 & Bench 2 along North window bay
  {
    const bx = -157.00;
    const bz = -18.58;
    placeMesh(rootG, new THREE.CylinderGeometry(0.192, 0.196, 0.048, 14), deepBlackMat, bx, Y_FLOOR + 0.024, bz);
    placeMesh(rootG, new THREE.CylinderGeometry(0.190, 0.184, 0.72, 14), brushedSilverMat, bx, Y_FLOOR + 0.408, bz);
    placeMesh(rootG, new THREE.CylinderGeometry(0.196, 0.196, 0.036, 14), brushedSilverMat, bx, Y_FLOOR + 0.768, bz);
    placeMesh(rootG, new THREE.CircleGeometry(0.132, 14), deepBlackMat, bx, Y_FLOOR + 0.788, bz, -Math.PI * 0.5);
    addContactAO(bx, bz, 0.56, 0.56);
  }

  // Matte-Black Structural Window Column Piers framing North Curtain Wall & SKYWALKER Portal!
  for (const px of [-163.25, -171.75]) {
    placeMesh(rootG, new THREE.BoxGeometry(0.48, Y_PURPLE_CEIL - Y_FLOOR, 0.44), windowPierMat, px, (Y_PURPLE_CEIL + Y_FLOOR) * 0.5, Z_GLASS + 0.22);
    placeMesh(rootG, new THREE.BoxGeometry(0.50, 0.06, 0.46), matteBlackMat, px, Y_FLOOR + 0.03, Z_GLASS + 0.22);
    addContactAO(px, Z_GLASS + 0.22, 0.72, 0.70);
  }

  // White Square Architectural Planter w/ Lush 40-Leaf Sculpted Fiddle-Leaf Fig Tree nestled beside Window Pier!
  {
    const px = -162.80;
    const pz = -18.58;
    const planterMat = new THREE.MeshStandardMaterial({ color: '#f2f2ef', roughness: 0.44, metalness: 0.04 });
    const soilMat = new THREE.MeshStandardMaterial({ color: '#3b2e26', roughness: 0.92 });
    const barkMat = new THREE.MeshStandardMaterial({ color: '#5c4636', roughness: 0.86 });

    placeMesh(rootG, new THREE.CylinderGeometry(0.38, 0.32, 0.60, 4), planterMat, px, Y_FLOOR + 0.30, pz, 0, Math.PI * 0.25);
    placeMesh(rootG, new THREE.BoxGeometry(0.56, 0.045, 0.56), planterMat, px, Y_FLOOR + 0.59, pz);
    placeMesh(rootG, new THREE.BoxGeometry(0.48, 0.03, 0.48), soilMat, px, Y_FLOOR + 0.57, pz);
    addContactAO(px, pz, 0.86, 0.86);

    const figLeafTex = makeTex(256, 256, (g, w, h) => {
      g.clearRect(0, 0, w, h);
      const lg = g.createLinearGradient(0, h, 0, 0);
      lg.addColorStop(0.0, '#1d4721'); lg.addColorStop(0.5, '#2d6a32'); lg.addColorStop(1.0, '#448c42');
      g.fillStyle = lg;
      g.beginPath();
      g.moveTo(w * 0.50, h * 0.96);
      g.bezierCurveTo(w * 0.18, h * 0.88, w * 0.14, h * 0.64, w * 0.27, h * 0.48);
      g.bezierCurveTo(w * 0.10, h * 0.30, w * 0.16, h * 0.06, w * 0.50, h * 0.03);
      g.bezierCurveTo(w * 0.84, h * 0.06, w * 0.90, h * 0.30, w * 0.73, h * 0.48);
      g.bezierCurveTo(w * 0.86, h * 0.64, w * 0.82, h * 0.88, w * 0.50, h * 0.96);
      g.closePath(); g.fill();
      g.strokeStyle = '#92c46c'; g.lineWidth = 4;
      g.beginPath(); g.moveTo(w * 0.50, h * 0.95); g.lineTo(w * 0.50, h * 0.10); g.stroke();
      g.lineWidth = 2.2;
      for (let v = 0; v < 5; v++) {
        const vy = h * (0.24 + v * 0.14);
        const span = w * (v < 2 ? 0.26 : 0.20);
        g.beginPath();
        g.moveTo(w * 0.50, vy + 12); g.quadraticCurveTo(w * 0.50 - span * 0.5, vy, w * 0.50 - span, vy - 12);
        g.moveTo(w * 0.50, vy + 12); g.quadraticCurveTo(w * 0.50 + span * 0.5, vy, w * 0.50 + span, vy - 12);
        g.stroke();
      }
    }, { alpha: true });

    const figLeafMat = new THREE.MeshStandardMaterial({
      map: figLeafTex, alphaTest: 0.45, roughness: 0.36, metalness: 0.04, side: THREE.DoubleSide
    });
    const stems = [
      { ox: 0.00, oz: 0.00, h: 1.24, tx: 0.05, tz: -0.04 },
      { ox: -0.07, oz: 0.06, h: 0.98, tx: -0.14, tz: 0.12 },
      { ox: 0.08, oz: -0.05, h: 0.90, tx: 0.14, tz: -0.10 }
    ];
    for (const st of stems) {
      placeMesh(rootG, new THREE.CylinderGeometry(0.015, 0.028, st.h, 6, 1, true), barkMat, px + st.ox, Y_FLOOR + 0.57 + st.h * 0.5, pz + st.oz, st.tz, 0, -st.tx);
    }
    const leafGeo = new THREE.PlaneGeometry(0.35, 0.44, 1, 2);
    const lPos = leafGeo.attributes.position;
    for (let k = 0; k < lPos.count; k++) {
      const ly = lPos.getY(k);
      lPos.setZ(k, -0.042 * (ly - 0.04) * (ly - 0.04) * 4);
    }
    leafGeo.computeVertexNormals();
    const randLeaf = seededRand(5519);
    for (let i = 0; i < 40; i++) {
      const tier = i / 40;
      const ang = i * 2.39996;
      const rad = (0.14 + (1 - Math.abs(tier - 0.48)) * 0.36) * (0.85 + randLeaf() * 0.30);
      const ly = Y_FLOOR + 1.00 + tier * 0.98;
      const lx = px + Math.cos(ang) * rad;
      const lz = pz + Math.sin(ang) * rad;
      const tilt = 0.42 + (1 - tier) * 0.58;
      const m = placeMesh(rootG, leafGeo, figLeafMat, lx, ly, lz, tilt, -ang + Math.PI * 0.5, (randLeaf() - 0.5) * 0.35);
      m.scale.setScalar(0.80 + randLeaf() * 0.42);
    }
  }

  // =========================================================================
  // 11. FULL-HEIGHT BLACK-FRAMED NORTH CURTAIN WALL + NEUTRAL/CYAN GLASS
  //     + SLENDER MULTI-TONE DIAGONAL EXTERIOR FINS + LUSH ALPHA-LEAF CANOPY
  //     TREES + DETAILED 3D RECESSED-WINDOW ONE WORLD HOTEL / PJ TOWERS!
  //     (Strictly behind solid North perimeter z <= -19.45; West SKYWALKER
  //      portal x = -171.2..-163.8 stays 100% OPEN for walking straight out!)
  // =========================================================================
  const glassSheenTex = makeTex(512, 512, (g, w, h) => {
    const gg = g.createLinearGradient(0, 0, 0, h);
    gg.addColorStop(0.00, 'rgba(182, 238, 246, 0.34)');
    gg.addColorStop(0.24, 'rgba(132, 224, 236, 0.22)');
    gg.addColorStop(0.50, 'rgba(214, 234, 248, 0.12)');
    gg.addColorStop(0.78, 'rgba(168, 194, 212, 0.18)');
    gg.addColorStop(1.00, 'rgba(116, 134, 150, 0.24)');
    g.fillStyle = gg; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(148, 242, 248, 0.22)';
    for (let x = 24; x < w; x += 128) {
      g.fillRect(x, 22, 92, 54); g.fillRect(x + 12, 92, 86, 44);
    }
    g.fillStyle = 'rgba(255, 255, 255, 0.20)';
    g.beginPath(); g.moveTo(w * 0.08, 0); g.lineTo(w * 0.22, 0); g.lineTo(w * 0.05, h); g.lineTo(0, h); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(w * 0.56, 0); g.lineTo(w * 0.66, 0); g.lineTo(w * 0.46, h); g.lineTo(w * 0.38, h); g.closePath(); g.fill();
  }, { repeatX: 5, repeatY: 1, alpha: true });

  const curtainGlassMat = new THREE.MeshStandardMaterial({
    color: '#dff2f8',
    map: glassSheenTex,
    emissive: '#38bdf8',
    emissiveIntensity: 0.07,
    roughness: 0.05,
    metalness: 0.36,
    envMapIntensity: 1.45,
    transparent: true,
    opacity: 0.24,
    depthWrite: false,
    side: THREE.DoubleSide
  });

  const finMats = [
    new THREE.MeshStandardMaterial({ color: '#bc5e36', roughness: 0.30, metalness: 0.64 }), // warm terracotta-copper
    new THREE.MeshStandardMaterial({ color: '#7c5a44', roughness: 0.28, metalness: 0.70 }), // metallic bronze
    new THREE.MeshStandardMaterial({ color: '#d0d5dd', roughness: 0.22, metalness: 0.80 }), // brushed champagne-silver
    new THREE.MeshStandardMaterial({ color: '#8f96a2', roughness: 0.28, metalness: 0.74 })  // satin slate-pewter
  ];

  const tropicalCanopyTex = makeTex(512, 512, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    const rand = seededRand(88317);
    g.strokeStyle = '#3b2d22'; g.lineCap = 'round';
    for (let b = 0; b < 5; b++) {
      g.lineWidth = 7 - b * 0.8;
      g.beginPath(); g.moveTo(w * 0.50, h * 0.96);
      const bx = w * (0.24 + b * 0.13), by = h * (0.48 + (b % 2) * 0.12);
      g.quadraticCurveTo(w * 0.50 + (bx - w * 0.50) * 0.4, h * 0.72, bx, by);
      g.stroke();
    }
    const drawLeaf = (cx, cy, len, wid, ang, col) => {
      g.save(); g.translate(cx, cy); g.rotate(ang); g.fillStyle = col;
      g.beginPath(); g.moveTo(-len * 0.5, 0); g.quadraticCurveTo(0, -wid, len * 0.5, 0);
      g.quadraticCurveTo(0, wid, -len * 0.5, 0); g.closePath(); g.fill(); g.restore();
    };
    const clusters = [
      [0.50, 0.36, 0.26], [0.30, 0.48, 0.24], [0.70, 0.46, 0.24],
      [0.20, 0.66, 0.22], [0.46, 0.62, 0.26], [0.76, 0.64, 0.22],
      [0.36, 0.78, 0.22], [0.62, 0.78, 0.22]
    ];
    const palettes = [
      ['#15361b', '#1c4622', '#204f26'],
      ['#265c2b', '#2f6d31', '#3b7c38'],
      ['#4d8e3e', '#62a446', '#7cb854']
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
        const pal = palettes[pass];
        drawLeaf(lx, ly, len, len * (0.34 + rand() * 0.14), a + (rand() - 0.5) * 1.1, pal[Math.floor(rand() * pal.length)]);
      }
    }
  }, { alpha: true });

  const tropicalCanopyMat = new THREE.MeshStandardMaterial({
    map: tropicalCanopyTex, alphaTest: 0.42, roughness: 0.68, metalness: 0.02, side: THREE.DoubleSide
  });

  const towerWindowTex = makeTex(512, 512, (g, w, h) => {
    const skyRef = g.createLinearGradient(0, 0, 0, h);
    skyRef.addColorStop(0.00, '#5a6e82'); skyRef.addColorStop(0.45, '#7c92a6');
    skyRef.addColorStop(0.85, '#526273'); skyRef.addColorStop(1.00, '#3c4856');
    g.fillStyle = skyRef; g.fillRect(0, 0, w, h);
    const rand = seededRand(61234);
    const cols = 8, rows = 4, cw = w / cols, rh = h / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x0 = c * cw + 4, y0 = r * rh + 6, pw = cw - 8, ph = rh - 10;
        const mood = rand();
        if (mood < 0.22) g.fillStyle = 'rgba(235, 224, 198, 0.32)';
        else if (mood < 0.62) g.fillStyle = 'rgba(182, 206, 228, 0.24)';
        else g.fillStyle = 'rgba(28, 36, 48, 0.44)';
        g.fillRect(x0, y0, pw, ph);
        if (rand() > 0.45) {
          g.fillStyle = 'rgba(230, 236, 242, 0.16)';
          const bh = ph * (0.28 + rand() * 0.35);
          for (let by = y0 + 4; by < y0 + bh; by += 6) g.fillRect(x0 + 2, by, pw - 4, 2);
        }
        const sh = g.createLinearGradient(0, y0, 0, y0 + 26);
        sh.addColorStop(0, 'rgba(14, 18, 26, 0.56)'); sh.addColorStop(1, 'rgba(14, 18, 26, 0.0)');
        g.fillStyle = sh; g.fillRect(x0, y0, pw, 26);
      }
    }
    g.fillStyle = '#2d3540';
    for (let c = 0; c <= cols; c++) g.fillRect(c * cw - 2.5, 0, 5, h);
    for (let r = 0; r <= rows; r++) g.fillRect(0, r * rh - 3, w, 6);
  });

  const towerConcreteTex = makeTex(512, 128, (g, w, h) => {
    const cg = g.createLinearGradient(0, 0, 0, h);
    cg.addColorStop(0.00, '#ecece8'); cg.addColorStop(0.58, '#dfdfd9');
    cg.addColorStop(0.84, '#c7c8c4'); cg.addColorStop(1.00, '#a6a8a8');
    g.fillStyle = cg; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(72, 74, 78, 0.22)'; g.lineWidth = 2;
    for (let x = 64; x < w; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
  });

  const pjSkyTex = makeTex(1024, 512, (g, w, h) => {
    const sky = g.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0.00, '#c8dff5'); sky.addColorStop(0.28, '#e6f0f8');
    sky.addColorStop(0.58, '#edf2f7'); sky.addColorStop(1.00, '#9cb5a4');
    g.fillStyle = sky; g.fillRect(0, 0, w, h);
    const rand = seededRand(6061);
    for (let i = 0; i < 20; i++) {
      const cx = rand() * w, cy = rand() * h * 0.44, cw = 90 + rand() * 190, ch = 22 + rand() * 44;
      const cl = g.createRadialGradient(cx, cy, 8, cx, cy, cw * 0.55);
      cl.addColorStop(0, 'rgba(255, 255, 255, 0.72)'); cl.addColorStop(1, 'rgba(255, 255, 255, 0.0)');
      g.fillStyle = cl; g.fillRect(cx - cw, cy - ch, cw * 2, ch * 2);
    }
    const greens = g.createLinearGradient(0, h * 0.72, 0, h);
    greens.addColorStop(0, 'rgba(56, 112, 54, 0.0)');
    greens.addColorStop(0.35, 'rgba(42, 94, 44, 0.85)');
    greens.addColorStop(1, 'rgba(24, 66, 30, 0.98)');
    g.fillStyle = greens; g.fillRect(0, h * 0.70, w, h * 0.30);
  });

  const recessedTowerGlassMat = new THREE.MeshStandardMaterial({
    map: towerWindowTex, emissive: '#7892aa', emissiveMap: towerWindowTex, emissiveIntensity: 0.34, roughness: 0.16, metalness: 0.48
  });
  const concreteSlabMat = new THREE.MeshStandardMaterial({
    map: towerConcreteTex, emissive: '#d8dce2', emissiveIntensity: 0.22, roughness: 0.58, metalness: 0.06
  });
  const towerPierMat = new THREE.MeshStandardMaterial({ color: '#e6e6e2', emissive: '#d8dce2', emissiveIntensity: 0.20, roughness: 0.54 });
  const balconyRailMat = new THREE.MeshStandardMaterial({ color: '#6b7280', roughness: 0.34, metalness: 0.72 });
  const pjSkyMat = new THREE.MeshStandardMaterial({
    map: pjSkyTex, emissive: '#ffffff', emissiveMap: pjSkyTex, emissiveIntensity: 0.64, roughness: 0.45
  });

  const vMullionGeo = new THREE.BoxGeometry(0.095, 5.10, 0.15);
  const slenderFinGeo = new THREE.BoxGeometry(0.115, 5.04, 0.34);
  const canopyCardGeo = new THREE.PlaneGeometry(2.50, 2.15);

  // Two solid North exterior curtain-wall + recessed lightwell bays (STRICTLY outside walkable floor z <= -19.45!
  // Keeps West SKYWALKER doorway x = -171.5..-163.5 AND East SKYWALKER deck x = -146.5..-135.0 100% OPEN!)
  const curtainSpans = [
    { x0: -163.35, x1: -148.60, towers: [{ cx: -152.2, len: 5.8, yTop: 4.85 }, { cx: -159.6, len: 6.0, yTop: 4.45 }] },
    { x0: -182.20, x1: -171.65, towers: [{ cx: -176.9, len: 8.2, yTop: 4.55 }] }
  ];
  let finIdx = 0;
  const randTree = seededRand(4419);

  for (const sp of curtainSpans) {
    const len = sp.x1 - sp.x0;
    const midX = (sp.x0 + sp.x1) * 0.5;

    // Matte-black skirting curb + full-height black-mullioned neutral/cyan reflective glass curtain wall at z = Z_GLASS (-19.45)
    placeMesh(rootG, new THREE.BoxGeometry(len, 0.10, 0.15), windowCurbMat, midX, Y_FLOOR + 0.05, Z_GLASS + 0.06);
    placeMesh(rootG, new THREE.PlaneGeometry(len, 5.08), curtainGlassMat, midX, 2.58, Z_GLASS);
    placeMesh(rootG, new THREE.BoxGeometry(len, 0.11, 0.16), matteBlackMat, midX, 1.08, Z_GLASS);
    placeMesh(rootG, new THREE.BoxGeometry(len, 0.09, 0.16), matteBlackMat, midX, 0.09, Z_GLASS);
    placeMesh(rootG, new THREE.BoxGeometry(len, 0.12, 0.16), matteBlackMat, midX, Y_PURPLE_CEIL + 0.04, Z_GLASS);
    placeMesh(rootG, new THREE.BoxGeometry(len, 0.14, 0.16), matteBlackMat, midX, 5.08, Z_GLASS);

    // Rhythmic vertical matte-black mullions + slender diagonal metallic bronze/terracotta/silver exterior fins!
    for (let mx = sp.x1; mx >= sp.x0 - 0.05; mx -= 1.32) {
      placeMesh(rootG, vMullionGeo, matteBlackMat, mx, 2.58, Z_GLASS);
    }
    for (let fx = sp.x1 - 0.55; fx >= sp.x0 + 0.55; fx -= 1.02) {
      const tilt = finIdx % 3 === 0 ? -0.17 : 0.19;
      const zOff = Z_GLASS - 0.65 - (finIdx % 2) * 0.28;
      placeMesh(rootG, slenderFinGeo, finMats[finIdx % finMats.length], fx, 2.66, zOff, 0, 0, tilt);
      finIdx++;
    }

    // Lush 3-pass alpha-textured Malaysian tropical canopy trees strictly inside [sp.x0+1.45, sp.x1-1.45] & y>=floorY+0.12!
    for (let tx = sp.x1 - 1.45; tx >= sp.x0 + 1.45; tx -= 2.15) {
      const tz = Z_GLASS - 1.72 - (randTree() - 0.5) * 0.35;
      const ty = 1.32 + (randTree() - 0.5) * 0.18;
      placeMesh(rootG, canopyCardGeo, tropicalCanopyMat, tx, ty, tz, 0, (randTree() - 0.5) * 0.30, (randTree() - 0.5) * 0.06);
      const tx2 = Math.max(sp.x0 + 1.45, Math.min(sp.x1 - 1.45, tx - 0.65));
      placeMesh(rootG, canopyCardGeo, tropicalCanopyMat, tx2, ty + 0.14, tz - 0.45, 0, 0.36, -0.04);
    }

    // Detailed 3D Recessed-Window One World Hotel / PJ Office Tower facades (z = -22.8..-23.85) + Sky Backdrop (z = -24.08)!
    for (const tw of sp.towers) {
      const yBot = 1.25;
      const th = tw.yTop - yBot;
      const tmy = (yBot + tw.yTop) * 0.5;
      const tz = -23.15;
      placeMesh(rootG, new THREE.BoxGeometry(tw.len, th, 0.16), recessedTowerGlassMat, tw.cx, tmy, tz - 0.26);
      for (let t = 0; t <= 4; t++) {
        const sy = yBot + (th * t) / 4;
        placeMesh(rootG, new THREE.BoxGeometry(tw.len + 0.10, 0.20, 0.44), concreteSlabMat, tw.cx, sy, tz);
        if (t < 4) placeMesh(rootG, new THREE.BoxGeometry(tw.len, 0.04, 0.03), balconyRailMat, tw.cx, sy + 0.24, tz + 0.18);
      }
      const numPiers = Math.max(2, Math.round(tw.len / 2.0));
      for (let p = 0; p <= numPiers; p++) {
        const px = tw.cx - tw.len * 0.5 + (tw.len * p) / numPiers;
        placeMesh(rootG, new THREE.BoxGeometry(0.22, th + 0.14, 0.36), towerPierMat, px, tmy, tz - 0.04);
      }
    }
    // Bright Malaysian afternoon sky backdrop strictly matching span [sp.x0, sp.x1] (ZERO SKYWALKER overhang, top cleanly at 29.30m!)
    placeMesh(rootG, new THREE.PlaneGeometry(len, Y_TOP - 0.02), pjSkyMat, midX, (Y_TOP + 0.02) * 0.5, -24.08);
  }

  // Open West SKYWALKER Terrace Portal Overhead Clerestory Header ONLY (y = 3.92..5.10, x = -171.65..-163.35!)
  // Keeps y = 0.0..3.92 100% OPEN so players walk straight North onto 3F SKYWALKER terrace!
  placeMesh(rootG, new THREE.BoxGeometry(8.30, 0.12, 0.16), matteBlackMat, -167.50, Y_PURPLE_CEIL + 0.04, Z_GLASS);
  placeMesh(rootG, new THREE.BoxGeometry(8.30, 0.14, 0.16), matteBlackMat, -167.50, 5.08, Z_GLASS);
  placeMesh(rootG, new THREE.PlaneGeometry(8.30, 1.10), curtainGlassMat, -167.50, 4.50, Z_GLASS);

  // Subtle red fire-alarm sensor node on foreground right mullion
  placeMesh(rootG, new THREE.BoxGeometry(0.05, 0.08, 0.05), redSprinklerMat, -156.90, 3.25, Z_GLASS + 0.08);

  return { group };
}
