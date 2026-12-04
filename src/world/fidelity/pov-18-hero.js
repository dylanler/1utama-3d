// ============================================================================
// POV-18 HERO MODULE — 3F OLD WING TGV CINEMAS MAYBANK IMAX NEON FOYER (P4 AAA)
// Locked camera: { floor: 4 (y=24.0), x: -105.6, z: -13.6, yaw: 0.02, pitch: 0.04 }
// Photo-matched to real 2025 1 Utama walkthrough (turn_040_00547s.jpg):
//   1. Enclosed moody theatrical crimson-bathed 3F arrival foyer (zero daylight bleed,
//      zero ACESFilmic peach blowout — pure saturated crimson #ff001c glow!)
//   2. High-tessellation foreground bottom-left & bottom-right curved chrome/rubber-rimmed
//      glossy frosted-white glass TGV escalator balustrades printed w/ dark 'TGV' + 5 stars
//   3. Full-width 3D vertically fluted white arrival wall + dark brushed antique-bronze
//      baseboard + beveled AO-shaded right ceiling bulkhead + thick 3D extruded dark-crimson
//      'TGV Cinemas' script, 5 shooting stars & refined 'PAWAGAM' offset ~9cm off flutes
//      with tight blazing HDR crimson backlit neon halos
//   4. Fine intricate dark-bronze laser-cut geometric/floral filigree ceiling panels stepping
//      via dark-bronze fascia into smooth pure-crimson-washed foyer soffit w/ tiny pin lights
//   5. Immediate eye-level left bright backlit yellow/black 'Maybank IMAX' lightbox cleanly
//      separated from dark-red rectangular '3' (Cinema/Toilet) marker totem
//   6. Dark glossy obsidian-charcoal & antique-bronze striped plank floor (roughness 0.08)
//      catching vivid pure-crimson mirror reflection streaks + curved 3D Monstera fronds
// ============================================================================

function makeCanvasTex(THREE, w, h, drawFn, opts = {}) {
  const {
    repeatX = 1,
    repeatY = 1,
    linear = false,
    clamp = true
  } = opts;

  if (typeof document === 'undefined' || !document.createElement) {
    const data = new Uint8Array([160, 18, 28, 255]);
    const fallback = new THREE.DataTexture(data, 1, 1);
    if (!linear && THREE.SRGBColorSpace) fallback.colorSpace = THREE.SRGBColorSpace;
    fallback.needsUpdate = true;
    return fallback;
  }

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const g = canvas.getContext('2d', { willReadFrequently: true });
  if (g) drawFn(g, w, h);

  const tex = new THREE.CanvasTexture(canvas);
  if (!linear && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 2;
  if (repeatX !== 1 || repeatY !== 1 || !clamp) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  } else {
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
  }
  tex.needsUpdate = true;
  return tex;
}

// Normalize ExtrudeGeometry UVs cleanly into [0,1]x[0,1] across shape bounds
function normalizePlanarUVs(geo, minX, maxX, minY, maxY) {
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  if (!pos || !uv) return;
  const dx = Math.max(1e-5, maxX - minX);
  const dy = Math.max(1e-5, maxY - minY);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    uv.setXY(i, (x - minX) / dx, (y - minY) / dy);
  }
  uv.needsUpdate = true;
}

// ----------------------------------------------------------------------------
// AUTHENTIC TGV CALLIGRAPHIC BRAND PATHS (shared across 3D extrusions,
// crimson backlit halo texture, and frosted escalator balustrade prints!)
// Normalized design box: x in [0..1], y in [0..1] (y-up for 3D, flipped for 2D)
// ----------------------------------------------------------------------------
const TGV_STAR_SPECS = [
  { x: 0.695, y: 0.565, r: 0.068, rot: -0.22 },
  { x: 0.742, y: 0.752, r: 0.062, rot: 0.14 },
  { x: 0.805, y: 0.625, r: 0.056, rot: -0.10 },
  { x: 0.862, y: 0.708, r: 0.044, rot: 0.24 },
  { x: 0.916, y: 0.802, r: 0.036, rot: -0.16 },
  { x: 0.958, y: 0.768, r: 0.024, rot: 0.12 }
];

function drawTgvBrand2D(g, ox, oy, bw, bh, opts = {}) {
  const {
    fillStyle = '#2d0309',
    strokeStyle = null,
    lineWidth = 0,
    includeCinemas = true,
    includePawagam = true,
    starScale = 1.0
  } = opts;

  const px = (u) => ox + u * bw;
  const py = (v) => oy + (1.0 - v) * bh;

  const paintPath = () => {
    if (strokeStyle && lineWidth > 0) {
      g.strokeStyle = strokeStyle;
      g.lineWidth = lineWidth;
      g.lineJoin = 'round';
      g.lineCap = 'round';
      g.stroke();
    }
    if (fillStyle) {
      g.fillStyle = fillStyle;
      g.fill();
    }
  };

  // 1) Bold calligraphic brush "T"
  g.beginPath();
  g.moveTo(px(0.035), py(0.620));
  g.quadraticCurveTo(px(0.180), py(0.755), px(0.395), py(0.955));
  g.lineTo(px(0.365), py(0.835));
  g.quadraticCurveTo(px(0.285), py(0.775), px(0.248), py(0.730));
  g.quadraticCurveTo(px(0.195), py(0.565), px(0.145), py(0.345));
  g.lineTo(px(0.102), py(0.370));
  g.quadraticCurveTo(px(0.145), py(0.555), px(0.188), py(0.700));
  g.quadraticCurveTo(px(0.115), py(0.662), px(0.045), py(0.600));
  g.closePath();
  paintPath();

  // 2) Flowing cursive calligraphic "g" w/ clean counter cutout
  g.beginPath();
  g.moveTo(px(0.295), py(0.555));
  g.quadraticCurveTo(px(0.220), py(0.590), px(0.165), py(0.490));
  g.quadraticCurveTo(px(0.132), py(0.415), px(0.180), py(0.358));
  g.quadraticCurveTo(px(0.228), py(0.320), px(0.282), py(0.388));
  g.quadraticCurveTo(px(0.242), py(0.220), px(0.178), py(0.085));
  g.quadraticCurveTo(px(0.148), py(0.035), px(0.132), py(0.068));
  g.quadraticCurveTo(px(0.136), py(0.140), px(0.225), py(0.245));
  g.quadraticCurveTo(px(0.282), py(0.305), px(0.328), py(0.342));
  g.lineTo(px(0.312), py(0.375));
  g.quadraticCurveTo(px(0.268), py(0.330), px(0.225), py(0.280));
  g.quadraticCurveTo(px(0.185), py(0.220), px(0.172), py(0.155));
  g.quadraticCurveTo(px(0.225), py(0.235), px(0.275), py(0.365));
  g.lineTo(px(0.332), py(0.515));
  g.closePath();
  g.moveTo(px(0.276), py(0.505));
  g.quadraticCurveTo(px(0.228), py(0.525), px(0.200), py(0.462));
  g.quadraticCurveTo(px(0.182), py(0.412), px(0.215), py(0.390));
  g.quadraticCurveTo(px(0.256), py(0.385), px(0.282), py(0.452));
  g.closePath();
  if (strokeStyle && lineWidth > 0) {
    g.strokeStyle = strokeStyle;
    g.lineWidth = lineWidth;
    g.stroke();
  }
  if (fillStyle) {
    g.fillStyle = fillStyle;
    g.fill('evenodd');
  }

  // 3) Sweeping calligraphic brush "V" w/ notched swallowtail tip
  g.beginPath();
  g.moveTo(px(0.318), py(0.505));
  g.quadraticCurveTo(px(0.360), py(0.470), px(0.374), py(0.355));
  g.quadraticCurveTo(px(0.455), py(0.515), px(0.578), py(0.752));
  g.lineTo(px(0.608), py(0.768));
  g.lineTo(px(0.585), py(0.678));
  g.lineTo(px(0.642), py(0.618));
  g.quadraticCurveTo(px(0.495), py(0.485), px(0.382), py(0.285));
  g.lineTo(px(0.352), py(0.295));
  g.quadraticCurveTo(px(0.340), py(0.415), px(0.298), py(0.478));
  g.closePath();
  paintPath();

  // 4) 5 Cascading 5-pointed shooting stars (+ trailing accent glint)
  for (const st of TGV_STAR_SPECS) {
    const cx = px(st.x);
    const cy = py(st.y);
    const rOut = st.r * Math.min(bw, bh) * 1.12 * starScale;
    const rIn = rOut * 0.40;
    g.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = st.rot + (i * Math.PI) / 5 - Math.PI / 2;
      const rad = i % 2 === 0 ? rOut : rIn;
      const sx = cx + Math.cos(a) * rad;
      const sy = cy + Math.sin(a) * rad;
      if (i === 0) g.moveTo(sx, sy);
      else g.lineTo(sx, sy);
    }
    g.closePath();
    paintPath();
  }

  // 5) Crisp modern geometric sans-serif "Cinemas" under V & stars
  if (includeCinemas) {
    g.save();
    g.textAlign = 'left';
    g.textBaseline = 'alphabetic';
    const cSize = Math.round(bh * 0.252);
    g.font = `400 ${cSize}px "Plus Jakarta Sans", "Montserrat", "Segoe UI", Arial, sans-serif`;
    const cx = px(0.312);
    const cy = py(0.088);
    if (strokeStyle && lineWidth > 0) {
      g.strokeStyle = strokeStyle;
      g.lineWidth = lineWidth;
      g.lineJoin = 'round';
      g.strokeText('Cinemas', cx, cy, bw * 0.62);
    }
    if (fillStyle) {
      g.fillStyle = fillStyle;
      g.fillText('Cinemas', cx, cy, bw * 0.62);
    }
    g.restore();
  }

  // 6) Slender condensed uppercase "PAWAGAM" tucked cleanly above left T crossbar
  if (includePawagam) {
    g.save();
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    const pSize = Math.round(bh * 0.080);
    g.font = `500 ${pSize}px "Oswald", "Montserrat", Arial, sans-serif`;
    const ux = px(0.042);
    const uy = py(0.858);
    if (strokeStyle && lineWidth > 0) {
      g.strokeStyle = strokeStyle;
      g.lineWidth = Math.max(2, lineWidth * 0.36);
      g.strokeText('PAWAGAM', ux, uy, bw * 0.145);
    }
    if (fillStyle) {
      g.fillStyle = fillStyle;
      g.fillText('PAWAGAM', ux, uy, bw * 0.145);
    }
    g.restore();
  }
}

// Build true 3D THREE.Shape paths for the extruded TGV brush letters & stars
function createTgv3DShapes(THREE, bw, bh) {
  const sx = (u) => (u - 0.5) * bw;
  const sy = (v) => (v - 0.5) * bh;

  const shapeT = new THREE.Shape();
  shapeT.moveTo(sx(0.035), sy(0.620));
  shapeT.quadraticCurveTo(sx(0.180), sy(0.755), sx(0.395), sy(0.955));
  shapeT.lineTo(sx(0.365), sy(0.835));
  shapeT.quadraticCurveTo(sx(0.285), sy(0.775), sx(0.248), sy(0.730));
  shapeT.quadraticCurveTo(sx(0.195), sy(0.565), sx(0.145), sy(0.345));
  shapeT.lineTo(sx(0.102), sy(0.370));
  shapeT.quadraticCurveTo(sx(0.145), sy(0.555), sx(0.188), sy(0.700));
  shapeT.quadraticCurveTo(sx(0.115), sy(0.662), sx(0.045), sy(0.600));
  shapeT.closePath();

  const shapeGBowl = new THREE.Shape();
  shapeGBowl.moveTo(sx(0.295), sy(0.555));
  shapeGBowl.quadraticCurveTo(sx(0.220), sy(0.590), sx(0.165), sy(0.490));
  shapeGBowl.quadraticCurveTo(sx(0.132), sy(0.415), sx(0.180), sy(0.358));
  shapeGBowl.quadraticCurveTo(sx(0.235), sy(0.320), sx(0.286), sy(0.392));
  shapeGBowl.lineTo(sx(0.330), sy(0.515));
  shapeGBowl.closePath();

  const holeG = new THREE.Path();
  holeG.moveTo(sx(0.274), sy(0.502));
  holeG.quadraticCurveTo(sx(0.228), sy(0.522), sx(0.200), sy(0.460));
  holeG.quadraticCurveTo(sx(0.184), sy(0.412), sx(0.215), sy(0.392));
  holeG.quadraticCurveTo(sx(0.256), sy(0.386), sx(0.280), sy(0.450));
  holeG.closePath();
  shapeGBowl.holes.push(holeG);

  const shapeGTail = new THREE.Shape();
  shapeGTail.moveTo(sx(0.284), sy(0.410));
  shapeGTail.quadraticCurveTo(sx(0.240), sy(0.225), sx(0.175), sy(0.085));
  shapeGTail.quadraticCurveTo(sx(0.148), sy(0.040), sx(0.132), sy(0.072));
  shapeGTail.quadraticCurveTo(sx(0.136), sy(0.142), sx(0.224), sy(0.248));
  shapeGTail.quadraticCurveTo(sx(0.280), sy(0.306), sx(0.325), sy(0.344));
  shapeGTail.lineTo(sx(0.310), sy(0.376));
  shapeGTail.quadraticCurveTo(sx(0.264), sy(0.328), sx(0.220), sy(0.276));
  shapeGTail.quadraticCurveTo(sx(0.184), sy(0.218), sx(0.172), sy(0.156));
  shapeGTail.quadraticCurveTo(sx(0.220), sy(0.235), sx(0.262), sy(0.380));
  shapeGTail.closePath();

  const shapeV = new THREE.Shape();
  shapeV.moveTo(sx(0.318), sy(0.505));
  shapeV.quadraticCurveTo(sx(0.360), sy(0.470), sx(0.374), sy(0.355));
  shapeV.quadraticCurveTo(sx(0.455), sy(0.515), sx(0.578), sy(0.752));
  shapeV.lineTo(sx(0.608), sy(0.768));
  shapeV.lineTo(sx(0.585), sy(0.678));
  shapeV.lineTo(sx(0.642), sy(0.618));
  shapeV.quadraticCurveTo(sx(0.495), sy(0.485), sx(0.382), sy(0.285));
  shapeV.lineTo(sx(0.352), sy(0.295));
  shapeV.quadraticCurveTo(sx(0.340), sy(0.415), sx(0.298), sy(0.478));
  shapeV.closePath();

  const starShapes = TGV_STAR_SPECS.map((st) => {
    const sh = new THREE.Shape();
    const cx = sx(st.x);
    const cy = sy(st.y);
    const rOut = st.r * Math.min(bw, bh) * 1.12;
    const rIn = rOut * 0.40;
    for (let i = 0; i < 10; i++) {
      const a = -st.rot + (i * Math.PI) / 5 + Math.PI / 2;
      const rad = i % 2 === 0 ? rOut : rIn;
      const vx = cx + Math.cos(a) * rad;
      const vy = cy + Math.sin(a) * rad;
      if (i === 0) sh.moveTo(vx, vy);
      else sh.lineTo(vx, vy);
    }
    sh.closePath();
    return { shape: sh, cx, cy };
  });

  return {
    letters: [shapeT, shapeGBowl, shapeGTail, shapeV],
    stars: starShapes
  };
}

// High-tessellation smooth curved D-nose escalator balustrade shape (32 arc segments!)
function buildBalustradeShape(THREE, width, height, noseR, noseDir) {
  const s = new THREE.Shape();
  const r = Math.min(noseR, height * 0.48, width * 0.45);
  const segs = 32;

  if (noseDir > 0) {
    s.moveTo(0, 0);
    s.lineTo(width - r, 0);
    for (let i = 0; i <= segs; i++) {
      const a = -Math.PI / 2 + (i / segs) * Math.PI;
      const x = width - r + Math.cos(a) * r;
      const y = height - r + Math.sin(a) * r;
      if (i === 0) s.lineTo(width - r, Math.max(0, height - 2 * r));
      s.lineTo(x, y);
    }
    s.lineTo(0, height);
    s.closePath();
  } else {
    s.moveTo(width, 0);
    s.lineTo(width, height);
    s.lineTo(r, height);
    for (let i = 0; i <= segs; i++) {
      const a = Math.PI / 2 + (i / segs) * Math.PI;
      const x = r + Math.cos(a) * r;
      const y = height - r + Math.sin(a) * r;
      s.lineTo(x, y);
    }
    s.lineTo(r, 0);
    s.closePath();
  }
  return s;
}

// High-tessellation smooth 3D curve tracing balustrade rim (48 arc points — zero faceting!)
function buildBalustradeRimCurve(THREE, width, height, noseR, noseDir, inset = 0) {
  const r = Math.max(0.08, Math.min(noseR, height * 0.48, width * 0.45) - inset);
  const topY = height - inset;
  const pts = [];
  const segs = 44;

  if (noseDir > 0) {
    const cx = width - noseR;
    const cy = height - noseR;
    pts.push(new THREE.Vector3(0, topY, 0));
    pts.push(new THREE.Vector3(cx * 0.35, topY, 0));
    pts.push(new THREE.Vector3(cx * 0.72, topY, 0));
    for (let i = 0; i <= segs; i++) {
      const a = Math.PI / 2 - (i / segs) * Math.PI * 1.12;
      pts.push(new THREE.Vector3(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 0));
    }
    pts.push(new THREE.Vector3(cx - r * 0.35, Math.max(0.06, cy - r * 1.02), 0));
  } else {
    const cx = noseR;
    const cy = height - noseR;
    pts.push(new THREE.Vector3(width, topY, 0));
    pts.push(new THREE.Vector3(width - (width - cx) * 0.35, topY, 0));
    pts.push(new THREE.Vector3(width - (width - cx) * 0.72, topY, 0));
    for (let i = 0; i <= segs; i++) {
      const a = Math.PI / 2 + (i / segs) * Math.PI * 1.12;
      pts.push(new THREE.Vector3(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 0));
    }
    pts.push(new THREE.Vector3(cx + r * 0.35, Math.max(0.06, cy - r * 1.02), 0));
  }

  return new THREE.CatmullRomCurve3(pts);
}

// ============================================================================
// MAIN BUILD ENTRY
// ============================================================================
export function build(ctx) {
  const { THREE, group, FLOORS } = ctx;
  const fy = FLOORS && FLOORS[4] ? FLOORS[4].y : 24.0;
  const animatedObjects = [];
  const foyerLights = [];

  const wallZ = -19.42;
  const logoCenterX = -106.85;
  const logoCenterY = fy + 1.58;
  const soffitY = fy + 3.16;
  const laserCeilY = fy + 2.98;
  const fasciaZ = -16.05;
  const floorY = fy + 0.036;

  const addMesh = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, parent = group) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (rx !== 0 || ry !== 0 || rz !== 0) m.rotation.set(rx, ry, rz);
    m.castShadow = false;
    m.receiveShadow = false;
    parent.add(m);
    return m;
  };

  // Soft dark radial AO contact-shadow texture
  const aoDiscTex = makeCanvasTex(THREE, 128, 128, (g, w, h) => {
    const rg = g.createRadialGradient(w * 0.5, h * 0.5, 4, w * 0.5, h * 0.5, w * 0.5);
    rg.addColorStop(0.0, 'rgba(6, 2, 4, 0.78)');
    rg.addColorStop(0.55, 'rgba(10, 3, 5, 0.38)');
    rg.addColorStop(1.0, 'rgba(10, 3, 5, 0.0)');
    g.fillStyle = rg;
    g.fillRect(0, 0, w, h);
  });
  const aoDiscMat = new THREE.MeshBasicMaterial({
    map: aoDiscTex,
    transparent: true,
    depthWrite: false
  });
  const addContactShadow = (x, z, w, d) => {
    const m = addMesh(new THREE.PlaneGeometry(w, d), aoDiscMat, x, floorY + 0.002, z, -Math.PI / 2, 0, 0);
    m.renderOrder = 4;
    return m;
  };

  // Shared Architectural Trim Materials (calibrated for moody theatrical cinema contrast)
  const darkCharcoalMat = new THREE.MeshStandardMaterial({
    color: '#141012',
    roughness: 0.46,
    metalness: 0.42
  });
  const darkPlenumMat = new THREE.MeshStandardMaterial({
    color: '#070506',
    roughness: 0.88,
    metalness: 0.08
  });
  const darkBronzeTrimMat = new THREE.MeshStandardMaterial({
    color: '#221915',
    roughness: 0.30,
    metalness: 0.78
  });
  const mirrorChromeMat = new THREE.MeshStandardMaterial({
    color: '#e2e8f0',
    roughness: 0.08,
    metalness: 0.96,
    envMapIntensity: 1.55
  });
  const crimsonChromeMat = new THREE.MeshStandardMaterial({
    color: '#f0cfd4',
    emissive: '#b8001c',
    emissiveIntensity: 0.36,
    roughness: 0.09,
    metalness: 0.94,
    envMapIntensity: 1.50
  });
  const stainlessSkirtMat = new THREE.MeshStandardMaterial({
    color: '#504b4f',
    emissive: '#38040c',
    emissiveIntensity: 0.14,
    roughness: 0.24,
    metalness: 0.86
  });

  // ==========================================================================
  // 1. FULL-WIDTH 3D VERTICALLY FLUTED WHITE ARRIVAL WALL + DARK ANTIQUE BRONZE
  //    BASEBOARD + BEVELED AO-SHADED RIGHT BULKHEAD + DAYLIGHT ENCLOSURE SEAL
  // ==========================================================================
  {
    const wallW = 18.0;
    const wallH = 3.22;
    const wallCenterX = -105.5;

    // 1A. Moody darkened backing wall w/ pure saturated crimson glow (ZERO peach/salmon!)
    const wallBackTex = makeCanvasTex(THREE, 1024, 512, (g, w, h) => {
      const bg = g.createLinearGradient(0, 0, w, 0);
      bg.addColorStop(0.0, '#4a453e');
      bg.addColorStop(0.24, '#5e5255');
      bg.addColorStop(0.43, '#72464e');
      bg.addColorStop(0.68, '#463f42');
      bg.addColorStop(1.0, '#262225');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);

      // Pure saturated crimson wash behind TGV Cinemas (zero green!)
      const cx = w * 0.425;
      const cy = h * 0.50;
      const r1 = g.createRadialGradient(cx, cy, 16, cx, cy, w * 0.31);
      r1.addColorStop(0.0, 'rgba(235, 0, 26, 0.96)');
      r1.addColorStop(0.34, 'rgba(196, 0, 24, 0.82)');
      r1.addColorStop(0.64, 'rgba(128, 0, 18, 0.38)');
      r1.addColorStop(1.0, 'rgba(70, 0, 12, 0.0)');
      g.fillStyle = r1;
      g.fillRect(0, 0, w, h);

      // Subtle warm yellow spill on far-left next to Maybank IMAX (u = 0.204)
      const y1 = g.createRadialGradient(w * 0.204, h * 0.46, 6, w * 0.204, h * 0.46, w * 0.14);
      y1.addColorStop(0.0, 'rgba(245, 208, 62, 0.52)');
      y1.addColorStop(0.55, 'rgba(200, 155, 36, 0.18)');
      y1.addColorStop(1.0, 'rgba(160, 120, 24, 0.0)');
      g.fillStyle = y1;
      g.fillRect(0, 0, w, h);

      // Deep vertical shadow AO at soffit & baseboard junctions
      const vAo = g.createLinearGradient(0, 0, 0, h);
      vAo.addColorStop(0.0, 'rgba(10, 2, 5, 0.64)');
      vAo.addColorStop(0.16, 'rgba(10, 2, 5, 0.0)');
      vAo.addColorStop(0.84, 'rgba(10, 2, 5, 0.0)');
      vAo.addColorStop(1.0, 'rgba(8, 2, 4, 0.72)');
      g.fillStyle = vAo;
      g.fillRect(0, 0, w, h);

      for (let x = 0; x < w; x += 12) {
        g.fillStyle = 'rgba(10, 2, 4, 0.44)';
        g.fillRect(x, 0, 3, h);
        g.fillStyle = 'rgba(255, 232, 236, 0.08)';
        g.fillRect(x + 4, 0, 4, h);
      }
    });

    const wallBackEmissiveTex = makeCanvasTex(THREE, 512, 256, (g, w, h) => {
      g.fillStyle = '#030102';
      g.fillRect(0, 0, w, h);
      const rg = g.createRadialGradient(w * 0.425, h * 0.50, 8, w * 0.425, h * 0.50, w * 0.27);
      rg.addColorStop(0.0, '#ff001e');
      rg.addColorStop(0.38, '#b80018');
      rg.addColorStop(0.74, '#3c000c');
      rg.addColorStop(1.0, '#040102');
      g.fillStyle = rg;
      g.fillRect(0, 0, w, h);
      const yg = g.createRadialGradient(w * 0.204, h * 0.46, 4, w * 0.204, h * 0.46, w * 0.10);
      yg.addColorStop(0.0, '#b88b1e');
      yg.addColorStop(1.0, 'rgba(0,0,0,0)');
      g.fillStyle = yg;
      g.fillRect(0, 0, w, h);
    });

    const wallBackMat = new THREE.MeshStandardMaterial({
      map: wallBackTex,
      emissive: '#ffffff',
      emissiveMap: wallBackEmissiveTex,
      emissiveIntensity: 0.76,
      roughness: 0.46,
      metalness: 0.04
    });
    addMesh(new THREE.BoxGeometry(wallW, wallH, 0.14), wallBackMat, wallCenterX, fy + wallH * 0.5, wallZ - 0.08);

    // 1B. True 3D Vertically Fluted White Architectural Wall Ribs (79 semi-cylindrical reeds)
    //     Calibrated moody diffuse + PURE crimson emissive grading (ZERO peach blowout, deep shadow falloff right!)
    const fluteVertTex = makeCanvasTex(THREE, 64, 256, (g, w, h) => {
      const vg = g.createLinearGradient(0, 0, 0, h);
      vg.addColorStop(0.0, '#6a6266');
      vg.addColorStop(0.14, '#c4bcbf');
      vg.addColorStop(0.50, '#eae4e6');
      vg.addColorStop(0.86, '#b4acb0');
      vg.addColorStop(1.0, '#50484c');
      g.fillStyle = vg;
      g.fillRect(0, 0, w, h);

      // Crisp concave/convex reed flute groove shadows
      const hg = g.createLinearGradient(0, 0, w, 0);
      hg.addColorStop(0.0, 'rgba(8, 1, 4, 0.58)');
      hg.addColorStop(0.24, 'rgba(255, 245, 248, 0.16)');
      hg.addColorStop(0.50, 'rgba(255, 255, 255, 0.24)');
      hg.addColorStop(0.76, 'rgba(180, 160, 168, 0.04)');
      hg.addColorStop(1.0, 'rgba(6, 1, 3, 0.64)');
      g.fillStyle = hg;
      g.fillRect(0, 0, w, h);
    });

    const fluteZoneMats = {
      core: new THREE.MeshStandardMaterial({
        color: '#b89aa0',
        map: fluteVertTex,
        emissive: '#ef001c',
        emissiveMap: fluteVertTex,
        emissiveIntensity: 0.78,
        roughness: 0.38,
        metalness: 0.04
      }),
      mid: new THREE.MeshStandardMaterial({
        color: '#9c8a8f',
        map: fluteVertTex,
        emissive: '#b80018',
        emissiveMap: fluteVertTex,
        emissiveIntensity: 0.44,
        roughness: 0.40,
        metalness: 0.04
      }),
      soft: new THREE.MeshStandardMaterial({
        color: '#7a7074',
        map: fluteVertTex,
        emissive: '#6e0012',
        emissiveMap: fluteVertTex,
        emissiveIntensity: 0.18,
        roughness: 0.44,
        metalness: 0.05
      }),
      dimMidRight: new THREE.MeshStandardMaterial({
        color: '#565054',
        map: fluteVertTex,
        emissive: '#280008',
        emissiveMap: fluteVertTex,
        emissiveIntensity: 0.06,
        roughness: 0.48,
        metalness: 0.05
      }),
      dimFarRight: new THREE.MeshStandardMaterial({
        color: '#3c383c',
        map: fluteVertTex,
        emissive: '#140004',
        emissiveMap: fluteVertTex,
        emissiveIntensity: 0.03,
        roughness: 0.52,
        metalness: 0.05
      }),
      leftYellow: new THREE.MeshStandardMaterial({
        color: '#948e7e',
        map: fluteVertTex,
        emissive: '#a88218',
        emissiveMap: fluteVertTex,
        emissiveIntensity: 0.22,
        roughness: 0.42,
        metalness: 0.04
      })
    };

    const fluteH = 2.82;
    const fluteGeo = new THREE.CylinderGeometry(0.092, 0.092, fluteH, 8, 1, true);
    fluteGeo.scale(1.0, 1.0, 0.56);

    for (let fx = -114.0; fx <= -96.82; fx += 0.22) {
      const dLogo = Math.abs(fx - logoCenterX);
      let mat;
      if (fx < -110.2) mat = fluteZoneMats.leftYellow;
      else if (dLogo < 1.85) mat = fluteZoneMats.core;
      else if (dLogo < 3.05) mat = fluteZoneMats.mid;
      else if (dLogo < 4.25) mat = fluteZoneMats.soft;
      else if (fx < -100.8) mat = fluteZoneMats.dimMidRight;
      else mat = fluteZoneMats.dimFarRight;
      addMesh(fluteGeo, mat, fx, fy + 0.36 + fluteH * 0.5, wallZ);
    }

    // 1C. Full-Width Dark Brushed Antique-Bronze Baseboard (deep metallic sheen + subtle vertical highlights!)
    const bronzeBaseTex = makeCanvasTex(THREE, 1024, 128, (g, w, h) => {
      const bg = g.createLinearGradient(0, 0, w, 0);
      bg.addColorStop(0.0, '#1e1611');
      bg.addColorStop(0.24, '#2d2018');
      bg.addColorStop(0.43, '#3c261c');
      bg.addColorStop(0.65, '#2b1f18');
      bg.addColorStop(1.0, '#16110e');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);

      // Subtle glossy metallic crimson-bronze reflection right beneath TGV logo
      const cr = g.createRadialGradient(w * 0.425, h * 0.48, 10, w * 0.425, h * 0.48, w * 0.22);
      cr.addColorStop(0.0, 'rgba(210, 14, 28, 0.48)');
      cr.addColorStop(0.55, 'rgba(130, 8, 18, 0.20)');
      cr.addColorStop(1.0, 'rgba(60, 4, 8, 0.0)');
      g.fillStyle = cr;
      g.fillRect(0, 0, w, h);

      // Authentic brushed bronze specular vertical sheen strips (like curved metal reflections in real photo!)
      for (const sx of [0.29, 0.41, 0.49, 0.56, 0.62]) {
        const sg = g.createLinearGradient(w * sx - 18, 0, w * sx + 18, 0);
        sg.addColorStop(0.0, 'rgba(255, 224, 190, 0.0)');
        sg.addColorStop(0.5, 'rgba(255, 212, 178, 0.16)');
        sg.addColorStop(1.0, 'rgba(255, 224, 190, 0.0)');
        g.fillStyle = sg;
        g.fillRect(w * sx - 18, 8, 36, h - 16);
      }

      // Fine horizontal brushed grain + crisp top specular chamfer + dark floor shadow seam
      g.fillStyle = 'rgba(255, 225, 192, 0.05)';
      for (let y = 4; y < h; y += 5) g.fillRect(0, y, w, 1);
      g.fillStyle = 'rgba(220, 176, 138, 0.18)';
      g.fillRect(0, 5, w, 3);
      g.fillStyle = 'rgba(6, 2, 2, 0.62)';
      g.fillRect(0, h - 12, w, 12);
      for (let x = 128; x < w; x += 128) {
        g.fillStyle = 'rgba(8, 4, 4, 0.48)';
        g.fillRect(x, 0, 2, h);
      }
    });
    const bronzeBaseMat = new THREE.MeshStandardMaterial({
      map: bronzeBaseTex,
      emissive: '#620610',
      emissiveMap: bronzeBaseTex,
      emissiveIntensity: 0.16,
      roughness: 0.20,
      metalness: 0.88,
      envMapIntensity: 1.35
    });
    addMesh(new THREE.BoxGeometry(wallW, 0.324, 0.11), bronzeBaseMat, wallCenterX, fy + 0.036 + 0.162, wallZ + 0.015);
    addMesh(new THREE.BoxGeometry(wallW, 0.024, 0.122), darkCharcoalMat, wallCenterX, fy + 0.365, wallZ + 0.014);

    // 1D. Beveled AO-Shaded Upper-Right Ceiling Bulkhead Beam (realistic shaded drywall + crimson side bounce!)
    const bulkheadSideTex = makeCanvasTex(THREE, 256, 256, (g, w, h) => {
      // Soft crimson side-bounce nearest TGV wall, graduating into deep moody shadow toward ceiling & right!
      const bg = g.createLinearGradient(0, h, w, 0);
      bg.addColorStop(0.0, '#b8283c');
      bg.addColorStop(0.45, '#7c323e');
      bg.addColorStop(0.85, '#463238');
      bg.addColorStop(1.0, '#2a2226');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);

      // Subtle architectural ceiling-junction AO & corner shadow
      const aoTop = g.createLinearGradient(0, 0, 0, h);
      aoTop.addColorStop(0.0, 'rgba(12, 4, 6, 0.56)');
      aoTop.addColorStop(0.28, 'rgba(12, 4, 6, 0.0)');
      aoTop.addColorStop(0.85, 'rgba(12, 4, 6, 0.12)');
      aoTop.addColorStop(1.0, 'rgba(12, 4, 6, 0.34)');
      g.fillStyle = aoTop;
      g.fillRect(0, 0, w, h);
    });
    const bulkheadUnderTex = makeCanvasTex(THREE, 256, 256, (g, w, h) => {
      const bg = g.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0.0, '#5a222c');
      bg.addColorStop(0.55, '#3b282e');
      bg.addColorStop(1.0, '#231d20');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);
    });

    const beamSideMat = new THREE.MeshStandardMaterial({
      map: bulkheadSideTex,
      emissive: '#b8001a',
      emissiveMap: bulkheadSideTex,
      emissiveIntensity: 0.34,
      roughness: 0.54,
      metalness: 0.04
    });
    const beamUnderMat = new THREE.MeshStandardMaterial({
      map: bulkheadUnderTex,
      emissive: '#6a0010',
      emissiveMap: bulkheadUnderTex,
      emissiveIntensity: 0.18,
      roughness: 0.58,
      metalness: 0.04
    });

    const beamShape = new THREE.Shape();
    beamShape.moveTo(0, 0);
    beamShape.lineTo(1.08, 0.36);
    beamShape.lineTo(1.08, 0.44);
    beamShape.lineTo(0, 0.44);
    beamShape.closePath();
    const beamGeo = new THREE.ExtrudeGeometry(beamShape, {
      depth: 0.30,
      bevelEnabled: true,
      bevelThickness: 0.016,
      bevelSize: 0.014,
      bevelSegments: 2
    });
    normalizePlanarUVs(beamGeo, -0.02, 1.10, -0.02, 0.46);
    const beamMesh = new THREE.Mesh(beamGeo, [beamSideMat, beamUnderMat]);
    beamMesh.rotation.set(0, -Math.PI / 2, 0);
    beamMesh.position.set(-102.72, fy + 2.74, wallZ - 0.02);
    beamMesh.castShadow = false;
    beamMesh.receiveShadow = false;
    group.add(beamMesh);
    // Subtle dark AO shadow-gap strip hugging the bulkhead-to-soffit seam
    addMesh(new THREE.BoxGeometry(0.36, 0.018, 1.12), darkCharcoalMat, -102.87, soffitY - 0.008, wallZ + 0.54);

    // 1E. Perimeter Daylight-Bleed Seal (crowd lane z=-18.2 remains 100% open!)
    addMesh(new THREE.BoxGeometry(wallW + 0.4, 2.2, 0.12), darkPlenumMat, wallCenterX, soffitY + 1.1, wallZ - 0.14);
    addMesh(new THREE.BoxGeometry(wallW + 0.4, 2.2, 0.12), darkPlenumMat, wallCenterX, soffitY + 1.1, fasciaZ);
    addMesh(new THREE.BoxGeometry(0.16, 2.2, 7.2), darkPlenumMat, -114.5, soffitY + 1.1, -16.0);
    addMesh(new THREE.BoxGeometry(0.16, 2.2, 7.2), darkPlenumMat, -96.5, soffitY + 1.1, -16.0);
    for (const sx of [-114.35, -96.65]) {
      addMesh(new THREE.BoxGeometry(0.18, 3.22, 0.85), darkCharcoalMat, sx, fy + 1.61, -19.12);
      addMesh(new THREE.BoxGeometry(0.18, 3.22, 4.4), darkCharcoalMat, sx, fy + 1.61, -15.10);
      addMesh(new THREE.BoxGeometry(0.18, 1.05, 1.75), darkCharcoalMat, sx, fy + 2.68, -18.0);
    }
  }

  // ==========================================================================
  // 2. HERO 3D EXTRUDED DARK-CRIMSON 'TGV Cinemas' + 5 CASCADING SHOOTING
  //    STARS + REFINED 'PAWAGAM' OFFSET ~9cm OFF FLUTES W/ PURE CRIMSON HALOS
  // ==========================================================================
  let tgvHaloMat = null;
  {
    const logoW = 4.65;
    const logoH = 1.92;
    const fluteFrontZ = wallZ + 0.052;
    const letterZ = fluteFrontZ + 0.088;

    // 2A. Intense Pure-Crimson Neon Backlit Wall-Wash tightly hugging every letter & star!
    const haloW = 6.75;
    const haloH = 3.05;
    const haloTex = makeCanvasTex(THREE, 1024, 512, (g, w, h) => {
      g.clearRect(0, 0, w, h);

      // Saturated pure-crimson ambient wall wash behind logo (soft aura so tight letter halos pop cleanly!)
      const aura = g.createRadialGradient(w * 0.48, h * 0.50, 18, w * 0.48, h * 0.50, w * 0.45);
      aura.addColorStop(0.0, 'rgba(235, 0, 24, 0.46)');
      aura.addColorStop(0.38, 'rgba(195, 0, 22, 0.34)');
      aura.addColorStop(0.72, 'rgba(130, 0, 16, 0.14)');
      aura.addColorStop(1.0, 'rgba(80, 0, 10, 0.0)');
      g.fillStyle = aura;
      g.fillRect(0, 0, w, h);

      const bw = w * (logoW / haloW);
      const bh = h * (logoH / haloH);
      const ox = (w - bw) * 0.5;
      const oy = (h - bh) * 0.5;

      // Pass 1: Wide blazing pure crimson neon halo around every letter & star
      g.save();
      g.shadowColor = '#ff001a';
      g.shadowBlur = 42;
      drawTgvBrand2D(g, ox, oy, bw, bh, {
        fillStyle: '#ff001c',
        strokeStyle: '#ff001c',
        lineWidth: 26,
        includeCinemas: true,
        includePawagam: false,
        starScale: 1.08
      });
      g.restore();

      // Pass 2: Saturated vibrant scarlet inner halo tightly framing every stroke
      g.save();
      g.shadowColor = '#ff0622';
      g.shadowBlur = 18;
      drawTgvBrand2D(g, ox, oy, bw, bh, {
        fillStyle: '#ff122a',
        strokeStyle: '#ff1028',
        lineWidth: 14,
        includeCinemas: true,
        includePawagam: false,
        starScale: 1.05
      });
      g.restore();

      // Pass 3: Razor-tight incandescent crimson-coral core hugging letter edges (calibrated for 1.25/0.14 bloom!)
      g.save();
      g.shadowColor = '#ff4258';
      g.shadowBlur = 7;
      drawTgvBrand2D(g, ox, oy, bw, bh, {
        fillStyle: '#ffa6b0',
        strokeStyle: '#ff7484',
        lineWidth: 6,
        includeCinemas: true,
        includePawagam: false,
        starScale: 1.03
      });
      g.restore();
    });

    tgvHaloMat = new THREE.MeshStandardMaterial({
      map: haloTex,
      emissive: '#ff0420',
      emissiveMap: haloTex,
      emissiveIntensity: 1.42,
      transparent: true,
      depthWrite: false,
      roughness: 0.4,
      metalness: 0.0
    });
    const haloPlane = addMesh(new THREE.PlaneGeometry(haloW, haloH), tgvHaloMat, logoCenterX, logoCenterY, fluteFrontZ + 0.012);
    haloPlane.renderOrder = 2;
    haloPlane.userData.noMerge = true;
    animatedObjects.push(haloPlane);

    // 2B. True 3D Extruded Deep-Maroon Channel Letters ("T", "g", "V") + 5 Cascading Shooting Stars
    //     Satin roughness 0.36 prevents glaring white PointLight hotspot blobs on the letter faces!
    const darkCrimsonFrontMat = new THREE.MeshStandardMaterial({
      color: '#2d0308',
      emissive: '#220105',
      emissiveIntensity: 0.22,
      roughness: 0.36,
      metalness: 0.20
    });
    const darkCrimsonSideMat = new THREE.MeshStandardMaterial({
      color: '#1b0205',
      emissive: '#580410',
      emissiveIntensity: 0.34,
      roughness: 0.32,
      metalness: 0.45
    });
    // Pure HDR crimson back-LED shell (high R, ultra-low G -> blooms pure scarlet red, never orange!)
    const neonBackShellMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(2.4, 0.06, 0.14),
      toneMapped: false
    });

    const tgvShapes = createTgv3DShapes(THREE, logoW, logoH);
    const letterExtrudeOpts = {
      depth: 0.048,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.006,
      bevelSegments: 1,
      curveSegments: 8
    };
    const backShellOpts = {
      depth: 0.016,
      bevelEnabled: false,
      curveSegments: 6
    };

    for (const sh of tgvShapes.letters) {
      const backGeo = new THREE.ExtrudeGeometry(sh, backShellOpts);
      addMesh(backGeo, neonBackShellMat, logoCenterX, logoCenterY, letterZ - 0.022);
      const frontGeo = new THREE.ExtrudeGeometry(sh, letterExtrudeOpts);
      addMesh(frontGeo, [darkCrimsonFrontMat, darkCrimsonSideMat], logoCenterX, logoCenterY, letterZ);
    }

    const pinGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.095, 6);
    for (const st of tgvShapes.stars) {
      const sBackGeo = new THREE.ExtrudeGeometry(st.shape, backShellOpts);
      addMesh(sBackGeo, neonBackShellMat, logoCenterX, logoCenterY, letterZ - 0.022);
      const sFrontGeo = new THREE.ExtrudeGeometry(st.shape, letterExtrudeOpts);
      addMesh(sFrontGeo, [darkCrimsonFrontMat, darkCrimsonSideMat], logoCenterX, logoCenterY, letterZ);
      addMesh(pinGeo, darkBronzeTrimMat, logoCenterX + st.cx, logoCenterY + st.cy, fluteFrontZ + 0.046, Math.PI / 2, 0, 0);
    }

    const standoffOffsets = [
      [-1.72, 0.34], [-1.35, 0.56], [-1.72, -0.18], [-1.25, -0.05],
      [-0.72, -0.20], [-0.18, 0.14], [0.22, 0.34],
      [-0.72, -0.64], [0.15, -0.64], [1.18, -0.64], [1.85, -0.64]
    ];
    for (const [ox, oy] of standoffOffsets) {
      addMesh(pinGeo, darkBronzeTrimMat, logoCenterX + ox, logoCenterY + oy, fluteFrontZ + 0.046, Math.PI / 2, 0, 0);
    }

    // 2C. Razor-Sharp 3D Extruded "Cinemas" & Refined Slender "PAWAGAM"
    const textFrontTex = makeCanvasTex(THREE, 1024, 512, (g, w, h) => {
      g.clearRect(0, 0, w, h);
      // Clean humanist geometric "Cinemas" (deep dark crimson silhouette)
      g.textAlign = 'left';
      g.textBaseline = 'alphabetic';
      const cSize = Math.round(h * 0.252);
      g.font = `400 ${cSize}px "Plus Jakarta Sans", "Montserrat", "Segoe UI", Arial, sans-serif`;
      g.fillStyle = '#36040a';
      g.fillText('Cinemas', w * 0.312, h * (1.0 - 0.088), w * 0.62);
      // Slender crisp condensed "PAWAGAM" (authentic delicate architectural sign lettering!)
      g.textBaseline = 'middle';
      const pSize = Math.round(h * 0.078);
      g.font = `500 ${pSize}px "Oswald", "Montserrat", Arial, sans-serif`;
      g.fillStyle = '#2d0409';
      g.fillText('PAWAGAM', w * 0.042, h * (1.0 - 0.858), w * 0.145);
    });
    const textGlowBackTex = makeCanvasTex(THREE, 1024, 512, (g, w, h) => {
      g.clearRect(0, 0, w, h);
      g.textAlign = 'left';
      g.textBaseline = 'alphabetic';
      const cSize = Math.round(h * 0.252);
      g.font = `400 ${cSize}px "Plus Jakarta Sans", "Montserrat", "Segoe UI", Arial, sans-serif`;
      g.strokeStyle = '#ff1c34';
      g.lineWidth = 11;
      g.lineJoin = 'round';
      g.strokeText('Cinemas', w * 0.312, h * (1.0 - 0.088), w * 0.62);
      g.fillStyle = '#ffc0c8';
      g.fillText('Cinemas', w * 0.312, h * (1.0 - 0.088), w * 0.62);
    });

    const textBackGlowMat = new THREE.MeshBasicMaterial({
      map: textGlowBackTex,
      color: new THREE.Color(2.3, 0.12, 0.22),
      alphaTest: 0.42,
      toneMapped: false
    });
    const textSideSliceMat = new THREE.MeshStandardMaterial({
      map: textFrontTex,
      color: '#1e0206',
      emissive: '#4c040d',
      emissiveIntensity: 0.24,
      alphaTest: 0.5,
      roughness: 0.36,
      metalness: 0.35
    });
    const textFrontFaceMat = new THREE.MeshStandardMaterial({
      map: textFrontTex,
      color: '#ffffff',
      emissive: '#280207',
      emissiveIntensity: 0.18,
      alphaTest: 0.5,
      roughness: 0.32,
      metalness: 0.20
    });

    const textPlaneGeo = new THREE.PlaneGeometry(logoW, logoH);
    addMesh(textPlaneGeo, textBackGlowMat, logoCenterX, logoCenterY, letterZ - 0.018);
    for (let s = 0; s < 3; s++) {
      addMesh(textPlaneGeo, textSideSliceMat, logoCenterX, logoCenterY, letterZ + s * 0.014);
    }
    addMesh(textPlaneGeo, textFrontFaceMat, logoCenterX, logoCenterY, letterZ + 0.048);
  }

  // ==========================================================================
  // 3. OVERHEAD CEILING: FINE INTRICATE DARK-BRONZE LASER-CUT GEOMETRIC/FLORAL
  //    FILIGREE PANELS STEPPING INTO SMOOTH CRIMSON-WASHED FOYER SOFFIT
  // ==========================================================================
  {
    const ceilW = 18.0;
    const ceilCenterX = -105.5;

    // 3A. Smooth White Foyer Soffit Flooded in Deep Saturated Crimson Glow (moody dim corners, ZERO peach blowout!)
    const soffitDepth = 3.50;
    const soffitZ = -17.78;
    const soffitAlbedoTex = makeCanvasTex(THREE, 1024, 512, (g, w, h) => {
      // Moody warm-grey/plum matte plaster base fading darker into left & right ceiling corners
      const base = g.createLinearGradient(0, 0, w, 0);
      base.addColorStop(0.0, '#625a58');
      base.addColorStop(0.24, '#7a6c70');
      base.addColorStop(0.46, '#846e74');
      base.addColorStop(0.74, '#5a4e52');
      base.addColorStop(1.0, '#363034');
      g.fillStyle = base;
      g.fillRect(0, 0, w, h);

      // Deep velvety pure-crimson ceiling wash right above TGV wall (canvas bottom y=h sits at wallZ!)
      const cr1 = g.createRadialGradient(w * 0.425, h * 0.86, 14, w * 0.44, h * 0.66, w * 0.42);
      cr1.addColorStop(0.0, 'rgba(255, 0, 26, 0.98)');
      cr1.addColorStop(0.30, 'rgba(220, 0, 28, 0.86)');
      cr1.addColorStop(0.58, 'rgba(165, 10, 32, 0.52)');
      cr1.addColorStop(0.84, 'rgba(102, 12, 26, 0.20)');
      cr1.addColorStop(1.0, 'rgba(56, 8, 18, 0.0)');
      g.fillStyle = cr1;
      g.fillRect(0, 0, w, h);

      // Soft theatrical rose-crimson forward bounce across mid-soffit toward fascia step
      const cr2 = g.createRadialGradient(w * 0.44, h * 0.34, 18, w * 0.44, h * 0.34, w * 0.36);
      cr2.addColorStop(0.0, 'rgba(218, 22, 46, 0.44)');
      cr2.addColorStop(0.58, 'rgba(154, 26, 46, 0.18)');
      cr2.addColorStop(1.0, 'rgba(90, 14, 28, 0.0)');
      g.fillStyle = cr2;
      g.fillRect(0, 0, w, h);

      // Subtle warm yellow glow kiss on far-left corner from Maybank IMAX
      const yl = g.createRadialGradient(w * 0.18, h * 0.86, 8, w * 0.19, h * 0.76, w * 0.16);
      yl.addColorStop(0.0, 'rgba(240, 204, 68, 0.44)');
      yl.addColorStop(0.55, 'rgba(195, 154, 48, 0.14)');
      yl.addColorStop(1.0, 'rgba(150, 110, 30, 0.0)');
      g.fillStyle = yl;
      g.fillRect(0, 0, w, h);

      // Vignette darkening along fascia step (y=0) & ceiling corners
      const edgeAo = g.createLinearGradient(0, 0, 0, h);
      edgeAo.addColorStop(0.0, 'rgba(12, 4, 6, 0.46)');
      edgeAo.addColorStop(0.14, 'rgba(0, 0, 0, 0.0)');
      edgeAo.addColorStop(0.90, 'rgba(0, 0, 0, 0.0)');
      edgeAo.addColorStop(1.0, 'rgba(14, 2, 5, 0.34)');
      g.fillStyle = edgeAo;
      g.fillRect(0, 0, w, h);
    });

    const soffitEmissiveTex = makeCanvasTex(THREE, 512, 256, (g, w, h) => {
      g.fillStyle = '#070305';
      g.fillRect(0, 0, w, h);
      const rg = g.createRadialGradient(w * 0.425, h * 0.84, 12, w * 0.44, h * 0.62, w * 0.40);
      rg.addColorStop(0.0, '#ff001e');
      rg.addColorStop(0.34, '#c8001c');
      rg.addColorStop(0.68, '#580614');
      rg.addColorStop(1.0, '#080305');
      g.fillStyle = rg;
      g.fillRect(0, 0, w, h);
      const yg = g.createRadialGradient(w * 0.18, h * 0.84, 4, w * 0.19, h * 0.78, w * 0.12);
      yg.addColorStop(0.0, '#967622');
      yg.addColorStop(1.0, 'rgba(0,0,0,0)');
      g.fillStyle = yg;
      g.fillRect(0, 0, w, h);
    });

    const soffitMat = new THREE.MeshStandardMaterial({
      map: soffitAlbedoTex,
      emissive: '#ffffff',
      emissiveMap: soffitEmissiveTex,
      emissiveIntensity: 0.78,
      roughness: 0.62,
      metalness: 0.02
    });
    addMesh(new THREE.PlaneGeometry(ceilW, soffitDepth), soffitMat, ceilCenterX, soffitY, soffitZ, Math.PI / 2, 0, 0);

    // 3B. Crisp Tiny Sparkling Recessed Pin Downlights, Chrome Fire Sprinklers & Far-Right Sensor
    const pinBezelGeo = new THREE.CylinderGeometry(0.042, 0.046, 0.012, 12);
    const pinCoreGeo = new THREE.CylinderGeometry(0.032, 0.032, 0.014, 12);
    const pinBezelMat = new THREE.MeshStandardMaterial({ color: '#383034', roughness: 0.35, metalness: 0.6 });
    const pinCoreMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(2.7, 2.6, 2.5),
      toneMapped: false
    });
    for (const [px, pz] of [
      [-107.55, -17.65],
      [-103.65, -17.85],
      [-110.85, -17.75]
    ]) {
      addMesh(pinBezelGeo, pinBezelMat, px, soffitY - 0.005, pz);
      addMesh(pinCoreGeo, pinCoreMat, px, soffitY - 0.007, pz);
    }

    const sprCollarGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.010, 8);
    const sprStemGeo = new THREE.CylinderGeometry(0.007, 0.007, 0.044, 6);
    const sprCapGeo = new THREE.CylinderGeometry(0.016, 0.012, 0.007, 8);
    for (const [sx, sz] of [
      [-106.55, -16.95],
      [-103.85, -18.55],
      [-102.15, -17.30]
    ]) {
      addMesh(sprCollarGeo, darkCharcoalMat, sx, soffitY - 0.004, sz);
      addMesh(sprStemGeo, mirrorChromeMat, sx, soffitY - 0.026, sz);
      addMesh(sprCapGeo, mirrorChromeMat, sx, soffitY - 0.048, sz);
    }
    addMesh(new THREE.CylinderGeometry(0.095, 0.105, 0.036, 14), darkCharcoalMat, -101.25, soffitY - 0.018, -18.65);

    // 3C. Sleek Dark-Bronze Architectural Fascia Step Beam separating filigree panels from smooth soffit
    addMesh(new THREE.BoxGeometry(ceilW, 0.24, 0.14), darkBronzeTrimMat, ceilCenterX, fy + 3.06, fasciaZ);
    addMesh(new THREE.BoxGeometry(ceilW, 0.022, 0.16), darkCharcoalMat, ceilCenterX, fy + 2.935, fasciaZ);

    // 3D. Fine Intricate Dark-Bronze Laser-Cut Geometric/Floral Filigree Ceiling Panels!
    //     High-resolution repeating modular panel texture (each 1024x1024 tile = 1.5m x 1.48m -> crisp fine filigree!)
    //     Split across Left / Center / Right sections so center catches vivid crimson bounce while sides stay moody dark bronze!
    const laserDepth = 3.55;
    const laserCenterZ = fasciaZ + laserDepth * 0.5;

    // Pitch-dark recessed ceiling plenum 12cm above the laser-cut filigree screen
    const laserPlenumMat = new THREE.MeshBasicMaterial({ color: '#060405' });
    addMesh(new THREE.PlaneGeometry(ceilW, laserDepth), laserPlenumMat, ceilCenterX, laserCeilY + 0.12, laserCenterZ, Math.PI / 2, 0, 0);
    // Tiny sparkling white pinhole downlight peeking through upper-right filigree panel (exact photo detail!)
    addMesh(new THREE.CircleGeometry(0.052, 10), pinCoreMat, -103.35, laserCeilY + 0.112, -15.35, Math.PI / 2, 0, 0);

    const makeFiligreePanelTex = (baseHex, highlightHex, crimsonTintAlpha) =>
      makeCanvasTex(
        THREE,
        1024,
        1024,
        (g, w, h) => {
          // Brushed dark-bronze metallic panel surface
          const mg = g.createLinearGradient(0, 0, w, h);
          mg.addColorStop(0.0, baseHex);
          mg.addColorStop(0.5, highlightHex);
          mg.addColorStop(1.0, baseHex);
          g.fillStyle = mg;
          g.fillRect(0, 0, w, h);

          if (crimsonTintAlpha > 0) {
            const cr = g.createRadialGradient(w * 0.5, h * 0.5, 40, w * 0.5, h * 0.5, w * 0.72);
            cr.addColorStop(0.0, `rgba(210, 14, 34, ${crimsonTintAlpha.toFixed(2)})`);
            cr.addColorStop(1.0, `rgba(120, 8, 22, ${(crimsonTintAlpha * 0.50).toFixed(2)})`);
            g.fillStyle = cr;
            g.fillRect(0, 0, w, h);
          }

          // Punch FINE INTRICATE laser-cut geometric star-rosette & floral-arabesque filigree via destination-out!
          // CRITICAL: Must explicitly set opaque fillStyle='#000000' (alpha=1.0) so destination-out punches TRUE 0-alpha holes!
          g.save();
          g.globalCompositeOperation = 'destination-out';
          g.fillStyle = '#000000';
          const pad = 32;
          const inner = w - pad * 2;
          const grid = 4;
          const cell = inner / grid;

          for (let r = 0; r < grid; r++) {
            for (let c = 0; c < grid; c++) {
              const cx = pad + (c + 0.5) * cell;
              const cy = pad + (r + 0.5) * cell;
              const R = cell * 0.45;

              // 8 crisp pointed floral-almond star petals radiating from each rosette center
              for (let k = 0; k < 8; k++) {
                const a = (k * Math.PI) / 4;
                const ca = Math.cos(a);
                const sa = Math.sin(a);
                const px1 = cx + ca * (R * 0.20);
                const py1 = cy + sa * (R * 0.20);
                const px2 = cx + ca * (R * 0.90);
                const py2 = cy + sa * (R * 0.90);
                const nx = -sa;
                const ny = ca;
                const midX = cx + ca * (R * 0.56);
                const midY = cy + sa * (R * 0.56);
                const wLeaf = R * 0.22;

                g.beginPath();
                g.moveTo(px1, py1);
                g.quadraticCurveTo(midX + nx * wLeaf, midY + ny * wLeaf, px2, py2);
                g.quadraticCurveTo(midX - nx * wLeaf, midY - ny * wLeaf, px1, py1);
                g.closePath();
                g.fill();

                // Secondary crisp geometric kite-diamond cutouts nestled between outer petal tips
                const aMid = a + Math.PI / 8;
                const cm = Math.cos(aMid);
                const sm = Math.sin(aMid);
                const nmX = -sm;
                const nmY = cm;
                const kIn = R * 0.58;
                const kOut = R * 1.06;
                const kMid = R * 0.84;
                const kW = R * 0.165;
                g.beginPath();
                g.moveTo(cx + cm * kIn, cy + sm * kIn);
                g.lineTo(cx + cm * kMid + nmX * kW, cy + sm * kMid + nmY * kW);
                g.lineTo(cx + cm * kOut, cy + sm * kOut);
                g.lineTo(cx + cm * kMid - nmX * kW, cy + sm * kMid - nmY * kW);
                g.closePath();
                g.fill();
              }

              // Central circular star-eyelet cutout
              g.beginPath();
              g.arc(cx, cy, R * 0.13, 0, Math.PI * 2);
              g.fill();
            }
          }

          // Interlocking diamond eyelets at every 2x2 rosette intersection
          for (let r = 1; r < grid; r++) {
            for (let c = 1; c < grid; c++) {
              const ix = pad + c * cell;
              const iy = pad + r * cell;
              const dr = cell * 0.14;
              g.beginPath();
              g.moveTo(ix, iy - dr);
              g.lineTo(ix + dr, iy);
              g.lineTo(ix, iy + dr);
              g.lineTo(ix - dr, iy);
              g.closePath();
              g.fill();
            }
          }
          g.restore();

          // Crisp architectural dark-bronze modular panel frame border & inner bevel groove
          g.strokeStyle = '#120d0e';
          g.lineWidth = 14;
          g.strokeRect(7, 7, w - 14, h - 14);
          g.strokeStyle = 'rgba(220, 175, 160, 0.18)';
          g.lineWidth = 3;
          g.strokeRect(24, 24, w - 48, h - 48);
        },
        { repeatX: 4, repeatY: 2.35, clamp: false }
      );

    const laserSideMat = new THREE.MeshStandardMaterial({
      map: makeFiligreePanelTex('#342d30', '#483f42', 0.06),
      emissive: '#38050c',
      emissiveIntensity: 0.12,
      alphaTest: 0.45,
      roughness: 0.36,
      metalness: 0.70,
      side: THREE.DoubleSide
    });
    const laserCenterMat = new THREE.MeshStandardMaterial({
      map: makeFiligreePanelTex('#3e282e', '#56323a', 0.28),
      emissive: '#8f0418',
      emissiveIntensity: 0.24,
      alphaTest: 0.45,
      roughness: 0.34,
      metalness: 0.68,
      side: THREE.DoubleSide
    });

    // Left (6.0m), Center crimson-kissed (6.0m), Right (6.0m) modular filigree strips -> seamless 18.0m ceiling!
    addMesh(new THREE.PlaneGeometry(6.0, laserDepth), laserSideMat, -111.5, laserCeilY, laserCenterZ, Math.PI / 2, 0, 0);
    addMesh(new THREE.PlaneGeometry(6.0, laserDepth), laserCenterMat, -105.5, laserCeilY, laserCenterZ, Math.PI / 2, 0, 0);
    addMesh(new THREE.PlaneGeometry(6.0, laserDepth), laserSideMat, -99.5, laserCeilY, laserCenterZ, Math.PI / 2, 0, 0);
  }

  // ==========================================================================
  // 4. IMMEDIATE EYE-LEVEL LEFT: BRIGHT BACKLIT YELLOW-AND-BLACK 'Maybank IMAX'
  //    LIGHTBOX CLEANLY SEPARATED FROM DARK-RED '3' (Cinema/Toilet) TOTEM
  // ==========================================================================
  {
    // 4A. Luminous Yellow & Black 'Maybank' + Electric-Blue 'IMAX' Lightbox
    const imaxW = 2.22;
    const imaxH = 1.24;
    const imaxX = -111.04;
    const imaxY = fy + 1.74;
    const imaxZ = -19.18;

    const imaxTex = makeCanvasTex(THREE, 1024, 512, (g, w, h) => {
      const splitY = Math.round(h * 0.56);

      // Luminous Maybank canary-yellow backlit acrylic
      const yg = g.createLinearGradient(0, 0, 0, splitY);
      yg.addColorStop(0.0, '#fff48a');
      yg.addColorStop(0.48, '#fde047');
      yg.addColorStop(1.0, '#f5c410');
      g.fillStyle = yg;
      g.fillRect(0, 0, w, splitY);

      g.strokeStyle = 'rgba(180, 120, 0, 0.20)';
      g.lineWidth = 8;
      g.strokeRect(4, 4, w - 8, splitY - 8);

      // Stylized Maybank geometric tiger emblem on left
      const tx = 112;
      const ty = splitY * 0.50;
      g.fillStyle = '#111111';
      g.beginPath();
      g.arc(tx, ty, 58, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#fde047';
      g.beginPath();
      g.moveTo(tx - 34, ty - 24);
      g.lineTo(tx - 14, ty - 38);
      g.lineTo(tx, ty - 18);
      g.lineTo(tx + 14, ty - 38);
      g.lineTo(tx + 34, ty - 24);
      g.lineTo(tx + 25, ty + 22);
      g.lineTo(tx, ty + 38);
      g.lineTo(tx - 25, ty + 22);
      g.closePath();
      g.fill();
      g.fillStyle = '#111111';
      g.fillRect(tx - 21, ty - 9, 16, 8);
      g.fillRect(tx + 5, ty - 9, 16, 8);
      g.beginPath();
      g.moveTo(tx - 10, ty + 7);
      g.lineTo(tx + 10, ty + 7);
      g.lineTo(tx, ty + 22);
      g.closePath();
      g.fill();

      // Bold pure-black 'Maybank' cleanly padded with right clearance margin (razor-sharp legibility!)
      g.fillStyle = '#050507';
      g.textAlign = 'left';
      g.textBaseline = 'middle';
      g.font = '900 120px "Plus Jakarta Sans", "Montserrat", Arial, sans-serif';
      g.fillText('Maybank', 188, splitY * 0.52, w - 280);

      // Sleek matte-charcoal divider
      g.fillStyle = '#0a0b10';
      g.fillRect(0, splitY - 3, w, 10);

      // Deep luminous IMAX blue backlit lower cinema display
      const bg = g.createLinearGradient(0, splitY, 0, h);
      bg.addColorStop(0.0, '#082046');
      bg.addColorStop(0.50, '#0e3678');
      bg.addColorStop(1.0, '#061530');
      g.fillStyle = bg;
      g.fillRect(0, splitY + 7, w, h - splitY - 7);

      const aura = g.createRadialGradient(w * 0.42, splitY + (h - splitY) * 0.52, 14, w * 0.42, splitY + (h - splitY) * 0.52, w * 0.40);
      aura.addColorStop(0.0, 'rgba(56, 189, 248, 0.58)');
      aura.addColorStop(0.62, 'rgba(37, 99, 235, 0.22)');
      aura.addColorStop(1.0, 'rgba(15, 23, 42, 0.0)');
      g.fillStyle = aura;
      g.fillRect(0, splitY + 7, w, h - splitY - 7);

      g.save();
      g.shadowColor = '#38bdf8';
      g.shadowBlur = 18;
      g.fillStyle = '#e0f2fe';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '900 128px "Montserrat", "Inter", Arial, sans-serif';
      g.fillText('I M A X', w * 0.42, splitY + (h - splitY) * 0.54, w - 180);
      g.restore();

      g.fillStyle = '#38bdf8';
      g.fillRect(28, h - 16, w - 56, 4);
    });

    const imaxFaceMat = new THREE.MeshStandardMaterial({
      map: imaxTex,
      emissive: '#ffffff',
      emissiveMap: imaxTex,
      emissiveIntensity: 0.82,
      roughness: 0.22,
      metalness: 0.04
    });

    // Slim refined recessed aluminum bezel (no clunky heavy black box!)
    addMesh(new THREE.BoxGeometry(imaxW + 0.05, imaxH + 0.05, 0.14), darkBronzeTrimMat, imaxX, imaxY, imaxZ);
    addMesh(new THREE.PlaneGeometry(imaxW, imaxH), imaxFaceMat, imaxX, imaxY, imaxZ + 0.074);

    // 4B. Dark-Red Rectangular '3' (Cinema / Toilet) Totem — cleanly separated right & forward clear of 'Maybank'!
    const totemX = -108.78;
    const totemZ = -18.18;
    const totemW = 0.40;
    const totemH = 1.98;
    const totemD = 0.20;

    const totemTex = makeCanvasTex(THREE, 256, 512, (g, w, h) => {
      const bg = g.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0.0, '#62141a');
      bg.addColorStop(0.45, '#4c1015');
      bg.addColorStop(1.0, '#32090c');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);

      const topGlow = g.createLinearGradient(0, 0, 0, 52);
      topGlow.addColorStop(0.0, 'rgba(255, 198, 128, 0.22)');
      topGlow.addColorStop(1.0, 'rgba(255, 198, 128, 0.0)');
      g.fillStyle = topGlow;
      g.fillRect(0, 0, w, 52);

      g.strokeStyle = 'rgba(218, 178, 136, 0.34)';
      g.lineWidth = 4;
      g.strokeRect(8, 8, w - 16, h - 16);

      // Lifted high onto upper half so '3', 'Cinema', 'Toilet' all read cleanly above left balustrade!
      g.fillStyle = '#e8d8c8';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '600 132px "Plus Jakarta Sans", "Montserrat", Arial, sans-serif';
      g.fillText('3', w * 0.5, 84);

      g.fillStyle = 'rgba(225, 188, 152, 0.52)';
      g.fillRect(46, 150, w - 92, 3);

      g.fillStyle = '#e6d6c8';
      g.font = '600 32px "Plus Jakarta Sans", Arial, sans-serif';
      g.fillText('Cinema', w * 0.5, 184);
      g.fillText('Toilet', w * 0.5, 224);

      // Crisp minimalist cinema & restroom icons right below
      g.fillStyle = '#d4b8a6';
      g.fillRect(w * 0.5 - 38, 254, 30, 20);
      g.fillStyle = '#4c1015';
      g.fillRect(w * 0.5 - 34, 258, 22, 12);
      g.fillStyle = '#d4b8a6';
      g.beginPath();
      g.arc(w * 0.5 + 14, 258, 4, 0, Math.PI * 2);
      g.arc(w * 0.5 + 30, 258, 4, 0, Math.PI * 2);
      g.fill();
      g.fillRect(w * 0.5 + 10, 264, 8, 12);
      g.fillRect(w * 0.5 + 26, 264, 8, 12);
    });

    const totemFaceMat = new THREE.MeshStandardMaterial({
      map: totemTex,
      emissive: '#4e0a12',
      emissiveMap: totemTex,
      emissiveIntensity: 0.28,
      roughness: 0.34,
      metalness: 0.16
    });
    const totemSideMat = new THREE.MeshStandardMaterial({
      color: '#3e0c11',
      emissive: '#2e060a',
      emissiveIntensity: 0.16,
      roughness: 0.36,
      metalness: 0.24
    });

    addContactShadow(totemX, totemZ, 0.80, 0.54);
    addMesh(new THREE.BoxGeometry(totemW + 0.04, 0.08, totemD + 0.04), darkBronzeTrimMat, totemX, floorY + 0.04, totemZ);
    addMesh(
      new THREE.BoxGeometry(totemW, totemH, totemD),
      [totemSideMat, totemSideMat, darkBronzeTrimMat, darkBronzeTrimMat, totemFaceMat, totemSideMat],
      totemX,
      floorY + 0.08 + totemH * 0.5,
      totemZ
    );
    for (const dx of [-totemW * 0.5 - 0.009, totemW * 0.5 + 0.009]) {
      addMesh(new THREE.BoxGeometry(0.018, totemH + 0.02, totemD + 0.014), darkBronzeTrimMat, totemX + dx, floorY + 0.08 + totemH * 0.5, totemZ);
    }

    // 4C. Sleek Brushed-Chrome Far-Left Escalator Guardrail Bar
    const guardCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-112.45, fy + 1.54, -17.35),
      new THREE.Vector3(-111.55, fy + 1.36, -17.42),
      new THREE.Vector3(-110.55, fy + 1.22, -17.48)
    ]);
    addMesh(new THREE.TubeGeometry(guardCurve, 16, 0.020, 8, false), mirrorChromeMat, 0, 0, 0);
    addMesh(new THREE.CylinderGeometry(0.022, 0.024, 1.24, 8), mirrorChromeMat, -110.55, floorY + 0.62, -17.48);
  }

  // ==========================================================================
  // 5. FOREGROUND BOTTOM-LEFT & BOTTOM-RIGHT HIGH-TESSELLATION CURVED CHROME /
  //    RUBBER-RIMMED FROSTED-WHITE GLASS TGV ESCALATOR BALUSTRADES
  // ==========================================================================
  {
    const makeBalustradeTexture = (isLeftCrimson) =>
      makeCanvasTex(THREE, 1024, 512, (g, w, h) => {
        if (isLeftCrimson) {
          // Left balustrade: silky pearl-frosted glass flooded in intense pure-crimson neon glow!
          const bg = g.createLinearGradient(0, 0, w, h);
          bg.addColorStop(0.0, '#c8041c');
          bg.addColorStop(0.32, '#eb0822');
          bg.addColorStop(0.66, '#d63e52');
          bg.addColorStop(1.0, '#b8a2a8');
          g.fillStyle = bg;
          g.fillRect(0, 0, w, h);

          // Blazing pure-crimson neon bounce hotspot across upper curved frosted glass
          const hs = g.createRadialGradient(w * 0.64, h * 0.30, 14, w * 0.64, h * 0.36, w * 0.46);
          hs.addColorStop(0.0, 'rgba(255, 0, 26, 0.96)');
          hs.addColorStop(0.50, 'rgba(220, 0, 28, 0.64)');
          hs.addColorStop(1.0, 'rgba(150, 0, 20, 0.0)');
          g.fillStyle = hs;
          g.fillRect(0, 0, w, h);

          // Glossy tempered-glass diagonal specular reflection band
          const sheen = g.createLinearGradient(0, 0, w * 0.85, h * 0.55);
          sheen.addColorStop(0.0, 'rgba(255, 224, 228, 0.30)');
          sheen.addColorStop(0.28, 'rgba(255, 210, 218, 0.06)');
          sheen.addColorStop(0.52, 'rgba(255, 235, 240, 0.22)');
          sheen.addColorStop(1.0, 'rgba(255, 220, 224, 0.0)');
          g.fillStyle = sheen;
          g.fillRect(0, 0, w, h);

          // Subtle dark gasket vignette framing inner edge of frosted glass
          const vig = g.createLinearGradient(0, 0, 0, h * 0.14);
          vig.addColorStop(0.0, 'rgba(40, 4, 10, 0.36)');
          vig.addColorStop(1.0, 'rgba(40, 4, 10, 0.0)');
          g.fillStyle = vig;
          g.fillRect(0, 0, w, h * 0.14);

          // Crisp dark crimson-charcoal 'TGV' brush script + 5 stars positioned prominently in left frame!
          g.save();
          g.translate(w * 0.61, h * 0.60);
          g.rotate(-0.12);
          drawTgvBrand2D(g, -w * 0.31, -h * 0.34, w * 0.62, h * 0.68, {
            fillStyle: '#3e0712',
            strokeStyle: null,
            includeCinemas: false,
            includePawagam: false,
            starScale: 1.16
          });
          g.restore();
        } else {
          // Right balustrade: glossy silky pearl-white frosted tempered glass w/ delicate crimson top-rim glow!
          const bg = g.createLinearGradient(0, 0, 0, h);
          bg.addColorStop(0.0, '#b8828e');
          bg.addColorStop(0.16, '#cfd0d8');
          bg.addColorStop(0.58, '#bfc4ce');
          bg.addColorStop(1.0, '#969ca8');
          g.fillStyle = bg;
          g.fillRect(0, 0, w, h);

          // Delicate pure-crimson top-edge glow kissing the upper curved glass
          const rimRed = g.createRadialGradient(w * 0.32, h * 0.08, 10, w * 0.36, h * 0.14, w * 0.42);
          rimRed.addColorStop(0.0, 'rgba(220, 14, 38, 0.56)');
          rimRed.addColorStop(0.52, 'rgba(175, 22, 44, 0.22)');
          rimRed.addColorStop(1.0, 'rgba(130, 18, 36, 0.0)');
          g.fillStyle = rimRed;
          g.fillRect(0, 0, w, h);

          // Crisp curved glass specular highlight streaks across translucent milk glass
          const spec = g.createLinearGradient(0, 0, w, h);
          spec.addColorStop(0.0, 'rgba(255, 255, 255, 0.28)');
          spec.addColorStop(0.24, 'rgba(255, 255, 255, 0.05)');
          spec.addColorStop(0.46, 'rgba(255, 255, 255, 0.20)');
          spec.addColorStop(0.72, 'rgba(30, 34, 46, 0.06)');
          spec.addColorStop(1.0, 'rgba(24, 28, 40, 0.20)');
          g.fillStyle = spec;
          g.fillRect(0, 0, w, h);

          // Crisp dark charcoal-violet 'TGV' calligraphic brush logo + 5 stars prominently framed on right!
          g.save();
          g.translate(w * 0.39, h * 0.58);
          g.rotate(-0.08);
          drawTgvBrand2D(g, -w * 0.31, -h * 0.34, w * 0.62, h * 0.66, {
            fillStyle: '#322230',
            strokeStyle: null,
            includeCinemas: false,
            includePawagam: false,
            starScale: 1.18
          });
          g.restore();
        }
      });

    const leftGlassTex = makeBalustradeTexture(true);
    const rightGlassTex = makeBalustradeTexture(false);

    const leftGlassMat = new THREE.MeshStandardMaterial({
      map: leftGlassTex,
      emissive: '#ef001c',
      emissiveMap: leftGlassTex,
      emissiveIntensity: 0.78,
      roughness: 0.08,
      metalness: 0.16,
      envMapIntensity: 1.45
    });
    const rightGlassMat = new THREE.MeshStandardMaterial({
      map: rightGlassTex,
      emissive: '#94182a',
      emissiveMap: rightGlassTex,
      emissiveIntensity: 0.22,
      roughness: 0.08,
      metalness: 0.18,
      envMapIntensity: 1.50
    });

    const leftHandrailMat = new THREE.MeshStandardMaterial({
      color: '#1b0408',
      emissive: '#9a0018',
      emissiveIntensity: 0.44,
      roughness: 0.10,
      metalness: 0.32,
      envMapIntensity: 1.40
    });
    const rightHandrailMat = new THREE.MeshStandardMaterial({
      color: '#2c1214',
      emissive: '#580a14',
      emissiveIntensity: 0.22,
      roughness: 0.12,
      metalness: 0.28,
      envMapIntensity: 1.35
    });
    const redRimLipMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(1.9, 0.06, 0.14),
      toneMapped: false
    });

    const buildEscalatorNewel = ({ anchorX, anchorZ, rotY, width, height, noseR, noseDir, isLeft }) => {
      const nGrp = new THREE.Group();
      nGrp.position.set(anchorX, floorY, anchorZ);
      nGrp.rotation.set(0, rotY, 0);

      // 1) High-tessellation 3D extruded curved D-nose frosted glass panel (40-segment curve!)
      const gShape = buildBalustradeShape(THREE, width, height - 0.06, noseR - 0.04, noseDir);
      const gGeo = new THREE.ExtrudeGeometry(gShape, {
        depth: 0.036,
        bevelEnabled: false,
        curveSegments: 16
      });
      gGeo.translate(0, 0.04, -0.018);
      normalizePlanarUVs(gGeo, 0, width, 0.04, height - 0.02);
      const glassMat = isLeft ? leftGlassMat : rightGlassMat;
      addMesh(gGeo, [glassMat, mirrorChromeMat], 0, 0, 0, 0, 0, 0, nGrp);

      // 2) Ultra-smooth 3D swept glossy elastomer handrail loop (48x10 -> glass-smooth zero faceting!)
      const outerCurve = buildBalustradeRimCurve(THREE, width, height, noseR, noseDir, 0.0);
      addMesh(
        new THREE.TubeGeometry(outerCurve, 48, 0.052, 10, false),
        isLeft ? leftHandrailMat : rightHandrailMat,
        0,
        0,
        0,
        0,
        0,
        0,
        nGrp
      );

      // 3) Gleaming mirror-brushed chrome inner trim channel right beneath the handrail (44x8!)
      const chromeCurve = buildBalustradeRimCurve(THREE, width, height, noseR, noseDir, 0.054);
      addMesh(
        new THREE.TubeGeometry(chromeCurve, 44, 0.022, 8, false),
        isLeft ? crimsonChromeMat : mirrorChromeMat,
        0,
        0,
        0,
        0,
        0,
        0,
        nGrp
      );

      // 4) Fine dark rubber glazing gasket trim separating chrome bead from frosted glass
      const gasketCurve = buildBalustradeRimCurve(THREE, width, height, noseR, noseDir, 0.074);
      addMesh(new THREE.TubeGeometry(gasketCurve, 36, 0.010, 6, false), darkCharcoalMat, 0, 0, 0.014, 0, 0, 0, nGrp);

      // 5) Fiery pure-crimson specular rim highlight tracing upper inner curve on left rail
      if (isLeft) {
        const rimCurve = buildBalustradeRimCurve(THREE, width, height, noseR, noseDir, 0.084);
        addMesh(new THREE.TubeGeometry(rimCurve, 32, 0.009, 6, false), redRimLipMat, 0, 0, 0.020, 0, 0, 0, nGrp);
      }

      // 6) Brushed stainless steel deck skirt plinth & curved nose cap at base
      addMesh(
        new THREE.BoxGeometry(width - noseR * 0.35, 0.26, 0.14),
        stainlessSkirtMat,
        noseDir > 0 ? (width - noseR * 0.35) * 0.5 : width - (width - noseR * 0.35) * 0.5,
        0.13,
        0,
        0,
        0,
        0,
        nGrp
      );
      addMesh(
        new THREE.CylinderGeometry(0.072, 0.072, 0.26, 14),
        stainlessSkirtMat,
        noseDir > 0 ? width - noseR * 0.32 : noseR * 0.32,
        0.13,
        0,
        0,
        0,
        0,
        nGrp
      );

      group.add(nGrp);
      const midWorldX = anchorX + Math.cos(rotY) * (width * 0.5);
      const midWorldZ = anchorZ - Math.sin(rotY) * (width * 0.5);
      addContactShadow(midWorldX, midWorldZ, width + 0.3, 0.55);
    };

    buildEscalatorNewel({
      anchorX: -108.58,
      anchorZ: -15.62,
      rotY: -0.14,
      width: 1.88,
      height: 1.34,
      noseR: 0.56,
      noseDir: 1,
      isLeft: true
    });

    buildEscalatorNewel({
      anchorX: -105.06,
      anchorZ: -15.34,
      rotY: 0.14,
      width: 2.15,
      height: 1.29,
      noseR: 0.54,
      noseDir: -1,
      isLeft: false
    });

    // Brushed grooved steel escalator landing comb-plate deck between balustrades
    const combTex = makeCanvasTex(THREE, 256, 256, (g, w, h) => {
      g.fillStyle = '#242226';
      g.fillRect(0, 0, w, h);
      for (let x = 0; x < w; x += 8) {
        g.fillStyle = x % 16 === 0 ? '#3a383e' : '#161418';
        g.fillRect(x, 0, 4, h);
      }
      g.fillStyle = '#c8081e';
      g.fillRect(0, 0, w, 10);
    }, { repeatX: 4, repeatY: 2 });
    const combMat = new THREE.MeshStandardMaterial({
      map: combTex,
      roughness: 0.26,
      metalness: 0.82
    });
    addMesh(new THREE.PlaneGeometry(3.2, 1.9), combMat, -105.85, floorY + 0.004, -14.55, -Math.PI / 2, 0, 0);
  }

  // ==========================================================================
  // 6. DARK GLOSSY OBSIDIAN-CHARCOAL & ANTIQUE-BRONZE STRIPED PLANK FLOOR
  //    (roughness: 0.08, catching vivid pure-crimson mirror reflection streaks!)
  // ==========================================================================
  {
    const flW = 18.0;
    const flD = 6.95;
    const flCenterX = -105.5;
    const flCenterZ = -16.02;

    // Deep dark obsidian-charcoal alternating with rich dark antique espresso-bronze planks (ZERO bright tan/salmon!)
    const stripeSpecs = [
      { w: 0.055, col: '#111012', gloss: 0.38 },
      { w: 0.058, col: '#241a14', gloss: 0.80 },
      { w: 0.050, col: '#0f0e10', gloss: 0.36 },
      { w: 0.062, col: '#2c1f17', gloss: 0.88 },
      { w: 0.052, col: '#131215', gloss: 0.40 },
      { w: 0.064, col: '#32231a', gloss: 0.94 },
      { w: 0.048, col: '#0e0d0f', gloss: 0.36 },
      { w: 0.066, col: '#36251b', gloss: 1.00 }, // prime glossy dark-bronze center mirror plank!
      { w: 0.050, col: '#121114', gloss: 0.42 },
      { w: 0.066, col: '#322219', gloss: 0.96 }, // prime glossy dark-bronze center mirror plank!
      { w: 0.052, col: '#0f0e10', gloss: 0.36 },
      { w: 0.064, col: '#2a1d16', gloss: 0.84 },
      { w: 0.052, col: '#131216', gloss: 0.38 },
      { w: 0.062, col: '#251a14', gloss: 0.72 },
      { w: 0.055, col: '#100f12', gloss: 0.34 },
      { w: 0.062, col: '#211813', gloss: 0.64 },
      { w: 0.082, col: '#0f0e11', gloss: 0.32 }
    ];

    const floorAlbedoTex = makeCanvasTex(THREE, 1024, 1024, (g, w, h) => {
      g.fillStyle = '#0e0d10';
      g.fillRect(0, 0, w, h);

      let curX = 0;
      for (let i = 0; i < stripeSpecs.length; i++) {
        const sp = stripeSpecs[i];
        const sw = sp.w * w;
        g.fillStyle = sp.col;
        g.fillRect(curX, 0, sw + 1, h);

        // Subtle dark polished mineral stone/timber sheen grain
        g.fillStyle = 'rgba(255, 224, 200, 0.025)';
        for (let k = 6; k < sw - 4; k += 10) {
          g.fillRect(curX + k, 0, 3, h);
        }
        // Subtle transverse joint seams
        g.fillStyle = 'rgba(4, 2, 3, 0.42)';
        for (let ty = (i % 2) * 110; ty < h; ty += 220) {
          g.fillRect(curX, ty, sw, 2);
        }
        // Crisp dark longitudinal plank divider seam
        g.fillStyle = 'rgba(4, 1, 2, 0.78)';
        g.fillRect(curX, 0, 3, h);

        // Per-plank vivid PURE-CRIMSON mirror-reflection streaks directly beneath TGV Cinemas!
        const plankCenterU = (curX + sw * 0.5) / w;
        const distFromLogo = Math.abs(plankCenterU - 0.43);
        if (distFromLogo < 0.21) {
          const strength = Math.max(0, 1.0 - distFromLogo / 0.21) * sp.gloss;
          const streakGrad = g.createLinearGradient(0, 0, 0, h * 0.88);
          streakGrad.addColorStop(0.0, `rgba(255, 0, 24, ${(0.92 * strength).toFixed(3)})`);
          streakGrad.addColorStop(0.32, `rgba(218, 0, 22, ${(0.74 * strength).toFixed(3)})`);
          streakGrad.addColorStop(0.64, `rgba(148, 0, 18, ${(0.38 * strength).toFixed(3)})`);
          streakGrad.addColorStop(1.0, 'rgba(80, 0, 10, 0.0)');
          g.fillStyle = streakGrad;
          g.fillRect(curX + 3, 0, Math.max(1, sw - 4), h * 0.88);

          // Crisp inner scarlet specular reflection ribbon on the glossy bronze planks
          if (sp.gloss > 0.85) {
            const coreG = g.createLinearGradient(0, 0, 0, h * 0.56);
            coreG.addColorStop(0.0, `rgba(255, 36, 52, ${(0.58 * strength).toFixed(3)})`);
            coreG.addColorStop(0.48, `rgba(225, 0, 24, ${(0.34 * strength).toFixed(3)})`);
            coreG.addColorStop(1.0, 'rgba(140, 0, 16, 0.0)');
            g.fillStyle = coreG;
            g.fillRect(curX + sw * 0.14, 0, sw * 0.72, h * 0.56);
          }
        }

        // Subtle warm golden-yellow floor reflection glint on far-left under Maybank IMAX
        const distFromImax = Math.abs(plankCenterU - 0.20);
        if (distFromImax < 0.08) {
          const yStr = (1.0 - distFromImax / 0.08) * 0.34 * sp.gloss;
          const yg = g.createLinearGradient(0, 0, 0, h * 0.44);
          yg.addColorStop(0.0, `rgba(240, 192, 48, ${yStr.toFixed(3)})`);
          yg.addColorStop(1.0, 'rgba(180, 128, 24, 0.0)');
          g.fillStyle = yg;
          g.fillRect(curX + 3, 0, Math.max(1, sw - 4), h * 0.44);
        }

        curX += sw;
      }

      // Deep dark AO baseboard contact shadow at wallZ (y=0)
      const wallAo = g.createLinearGradient(0, 0, 0, 32);
      wallAo.addColorStop(0.0, 'rgba(4, 1, 2, 0.82)');
      wallAo.addColorStop(1.0, 'rgba(4, 1, 2, 0.0)');
      g.fillStyle = wallAo;
      g.fillRect(0, 0, w, 32);
    });

    const floorEmissiveTex = makeCanvasTex(THREE, 512, 512, (g, w, h) => {
      g.fillStyle = '#020102';
      g.fillRect(0, 0, w, h);
      let curX = 0;
      for (const sp of stripeSpecs) {
        const sw = sp.w * w;
        const u = (curX + sw * 0.5) / w;
        const dLogo = Math.abs(u - 0.43);
        if (dLogo < 0.20) {
          const s = Math.max(0, 1.0 - dLogo / 0.20) * sp.gloss;
          const sg = g.createLinearGradient(0, 0, 0, h * 0.84);
          sg.addColorStop(0.0, `rgba(255, 0, 24, ${(0.96 * s).toFixed(3)})`);
          sg.addColorStop(0.42, `rgba(195, 0, 22, ${(0.56 * s).toFixed(3)})`);
          sg.addColorStop(1.0, 'rgba(40, 0, 6, 0.0)');
          g.fillStyle = sg;
          g.fillRect(curX + 2, 0, Math.max(1, sw - 3), h * 0.84);
        }
        curX += sw;
      }
    });

    const foyerFloorMat = new THREE.MeshStandardMaterial({
      map: floorAlbedoTex,
      emissive: '#ffffff',
      emissiveMap: floorEmissiveTex,
      emissiveIntensity: 0.78,
      roughness: 0.08,
      metalness: 0.38,
      envMapIntensity: 1.45
    });
    addMesh(new THREE.PlaneGeometry(flW, flD), foyerFloorMat, flCenterX, floorY, flCenterZ, -Math.PI / 2, 0, 0);
  }

  // ==========================================================================
  // 7. FAR-RIGHT FRAMING DETAILS (DARK ARCH PORTAL + 3D CURVED MONSTERA FRONDS)
  // ==========================================================================
  {
    addMesh(new THREE.BoxGeometry(1.4, 0.16, 0.22), darkCharcoalMat, -99.8, fy + 2.46, -17.85);
    addMesh(new THREE.BoxGeometry(0.18, 2.46, 0.22), darkCharcoalMat, -99.3, fy + 1.24, -17.85);

    // Rich painterly shaded 512x512 Monstera deliciosa leaf texture w/ glossy tropical ribs & organic rounded fenestrations!
    const monsteraTex = makeCanvasTex(THREE, 512, 512, (g, w, h) => {
      g.clearRect(0, 0, w, h);

      // Base organic lobed Monstera silhouette
      const lg = g.createLinearGradient(w * 0.08, h * 0.22, w * 0.92, h * 0.82);
      lg.addColorStop(0.0, '#3e6620');
      lg.addColorStop(0.38, '#284a14');
      lg.addColorStop(0.74, '#1b360d');
      lg.addColorStop(1.0, '#102207');
      g.fillStyle = lg;
      g.beginPath();
      g.moveTo(w * 0.06, h * 0.50);
      g.bezierCurveTo(w * 0.14, h * 0.16, w * 0.68, h * 0.10, w * 0.94, h * 0.42);
      g.bezierCurveTo(w * 0.96, h * 0.78, w * 0.50, h * 0.90, w * 0.06, h * 0.50);
      g.closePath();
      g.fill();

      // Glossy leaf-surface botanical highlights & curved lobe shading
      const sheen = g.createRadialGradient(w * 0.42, h * 0.34, 16, w * 0.45, h * 0.42, w * 0.38);
      sheen.addColorStop(0.0, 'rgba(128, 174, 72, 0.36)');
      sheen.addColorStop(0.55, 'rgba(72, 118, 36, 0.12)');
      sheen.addColorStop(1.0, 'rgba(20, 42, 10, 0.0)');
      g.fillStyle = sheen;
      g.fill();

      // Curved botanical lateral veins (shadow + highlight pair per vein!)
      const veinAngles = [
        [0.24, 0.48, 0.34, 0.22], [0.40, 0.48, 0.54, 0.18], [0.58, 0.47, 0.74, 0.24],
        [0.26, 0.51, 0.38, 0.76], [0.44, 0.50, 0.58, 0.80], [0.62, 0.49, 0.78, 0.74]
      ];
      for (const [x1, y1, x2, y2] of veinAngles) {
        g.strokeStyle = 'rgba(14, 30, 8, 0.48)';
        g.lineWidth = 7;
        g.beginPath();
        g.moveTo(w * x1, h * y1);
        g.quadraticCurveTo(w * ((x1 + x2) * 0.5), h * (y1 + (y2 - y1) * 0.35), w * x2, h * y2);
        g.stroke();

        g.strokeStyle = 'rgba(116, 164, 62, 0.52)';
        g.lineWidth = 3;
        g.beginPath();
        g.moveTo(w * x1, h * y1 - 2);
        g.quadraticCurveTo(w * ((x1 + x2) * 0.5), h * (y1 + (y2 - y1) * 0.35) - 2, w * x2, h * y2 - 2);
        g.stroke();
      }

      // Main central pale-olive leaf midrib
      g.strokeStyle = 'rgba(138, 178, 76, 0.78)';
      g.lineWidth = 8;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(w * 0.08, h * 0.50);
      g.quadraticCurveTo(w * 0.50, h * 0.47, w * 0.90, h * 0.46);
      g.stroke();

      // Organic deep rounded Monstera fenestration cuts reaching cleanly to outer margin
      // CRITICAL: Explicit opaque fillStyle='#000000' so destination-out punches true 0-alpha split-leaf notches!
      g.save();
      g.globalCompositeOperation = 'destination-out';
      g.fillStyle = '#000000';
      const cuts = [
        [0.32, 0.35, 0.26, 0.12, 0.36, 0.10],
        [0.52, 0.34, 0.48, 0.08, 0.58, 0.08],
        [0.72, 0.37, 0.72, 0.14, 0.80, 0.18],
        [0.36, 0.64, 0.32, 0.86, 0.42, 0.88],
        [0.56, 0.65, 0.54, 0.92, 0.64, 0.90],
        [0.74, 0.61, 0.76, 0.84, 0.84, 0.80]
      ];
      for (const [bx, by, ex1, ey1, ex2, ey2] of cuts) {
        g.beginPath();
        g.moveTo(w * bx, h * by);
        g.quadraticCurveTo(w * ((bx + ex1) * 0.5), h * ((by + ey1) * 0.5), w * ex1, h * ey1);
        g.lineTo(w * ex2, h * ey2);
        g.quadraticCurveTo(w * ((bx + ex2) * 0.5), h * ((by + ey2) * 0.5), w * bx, h * by);
        g.closePath();
        g.fill();
      }
      g.restore();
    });

    const monsteraMat = new THREE.MeshStandardMaterial({
      map: monsteraTex,
      emissive: '#1e080c',
      emissiveIntensity: 0.18,
      alphaTest: 0.45,
      roughness: 0.32,
      metalness: 0.06,
      side: THREE.DoubleSide
    });

    // Build organically curved 3D drooping leaf geometry (6x4 grid arched in 3D — clamped u avoids Float32 NaN!)
    const makeCurvedLeafGeo = (lw, lh, archDroop) => {
      const geo = new THREE.PlaneGeometry(lw, lh, 6, 4);
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const u = Math.max(0, Math.min(1, (x + lw * 0.5) / lw)); // 0 = left tip, 1 = right stem
        const droopY = -Math.pow(Math.max(0, 1.0 - u), 1.8) * archDroop;
        const cupZ = Math.sin(u * Math.PI) * 0.05 - Math.abs(y) * 0.18;
        pos.setY(i, y + droopY);
        pos.setZ(i, cupZ);
      }
      geo.computeVertexNormals();
      return geo;
    };

    const leafGeoMain = makeCurvedLeafGeo(0.56, 0.40, 0.11);
    const leafGeoSub = makeCurvedLeafGeo(0.46, 0.34, 0.09);
    // Tucked gracefully into far top-right edge (sx = 92..100%, sy = 71..84% — matches real photo framing!)
    addMesh(leafGeoMain, monsteraMat, -103.42, fy + 2.40, -15.48, 0.14, -0.22, -0.14);
    addMesh(leafGeoSub, monsteraMat, -103.22, fy + 2.22, -15.42, -0.06, -0.30, -0.32);
  }

  // ==========================================================================
  // 8. CALIBRATED PURE-CRIMSON THEATRICAL LIGHTING RIG (FLOOR-4 GATED!)
  //    Pure zero-green crimson (#ff0018) at calibrated intensities -> rich
  //    saturated red specular highlights w/ ZERO ACESFilmic peach blowout!
  // ==========================================================================
  const addFoyerLight = (hex, intensity, distance, decay, x, y, z) => {
    const l = new THREE.PointLight(hex, intensity, distance, decay);
    l.position.set(x, y, z);
    l.userData.baseIntensity = intensity;
    group.add(l);
    foyerLights.push(l);
    return l;
  };

  // Pure saturated crimson wall-washer (positioned cleanly clear of flutes & 'V' so zero specular blob!)
  addFoyerLight('#ff0018', 4.2, 10.5, 1.68, logoCenterX, fy + 2.18, -18.05);
  // Broad velvety crimson soffit & ceiling bounce (lowered away from soffit plane -> zero round ceiling hotspot!)
  addFoyerLight('#ff001a', 3.6, 10.0, 1.65, -106.25, fy + 2.15, -17.30);
  // Concentrated crimson bounce hitting foreground left curved balustrade chrome & frosted glass
  addFoyerLight('#ff0016', 4.4, 5.5, 1.78, -107.18, fy + 1.40, -16.05);
  // Calibrated warm yellow spill from Maybank IMAX onto far-left flutes
  addFoyerLight('#ffd034', 2.0, 4.2, 1.85, -111.04, fy + 1.82, -18.58);

  function onFloorChange(floorIdx) {
    const active = floorIdx === 4;
    for (let i = 0; i < foyerLights.length; i++) {
      foyerLights[i].visible = active;
    }
  }

  function update(_dt, elapsed) {
    const pulse = 1.0 + Math.sin(elapsed * 1.85) * 0.04;
    if (tgvHaloMat) {
      tgvHaloMat.emissiveIntensity = 1.42 * pulse;
    }
    for (let i = 0; i < foyerLights.length; i++) {
      const l = foyerLights[i];
      if (!l.visible) continue;
      const base = l.userData.baseIntensity || 4.5;
      l.intensity = base * (1.0 + Math.sin(elapsed * 1.85 + i * 0.7) * 0.05);
    }
  }

  return {
    group,
    animatedObjects,
    onFloorChange,
    update
  };
}
