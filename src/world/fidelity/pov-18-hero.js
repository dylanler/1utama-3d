// ============================================================================
// POV-18 HERO MODULE — 3F OLD WING TGV CINEMAS MAYBANK IMAX NEON FOYER
// Locked camera: { floor: 4 (y=24.0), x: -105.6, z: -13.6, yaw: 0.02, pitch: 0.04 }
// Photo-matched to real 2025 1 Utama walkthrough (turn_040_00547s.jpg):
//   1. Enclosed moody crimson-bathed 3F arrival foyer (zero daylight bleed)
//   2. Foreground bottom-left & bottom-right curved chrome/red-rimmed frosted-white
//      glass TGV escalator balustrades printed w/ dark 'TGV' + 5 cascading stars
//   3. Full-width 3D vertically fluted white arrival wall + brushed bronze baseboard
//      + thick 3D extruded dark-crimson 'TGV Cinemas' script, 5 shooting stars &
//      'PAWAGAM' offset ~9cm off flutes with blazing HDR crimson backlit halos
//   4. Dark metallic laser-cut geometric star-perforated ceiling panels stepping
//      via dark-bronze fascia into smooth red-washed white foyer soffit w/ pin lights
//   5. Immediate eye-level left bright backlit yellow/black 'Maybank IMAX' lightbox
//      beside dark-red rectangular '3' (Cinema/Toilet) marker totem
//   6. Glossy striped dark-grey & warm-bronze plank floor catching crimson streaks
// ============================================================================

function makeCanvasTex(THREE, w, h, drawFn, opts = {}) {
  const {
    repeatX = 1,
    repeatY = 1,
    linear = false,
    clamp = true
  } = opts;

  if (typeof document === 'undefined' || !document.createElement) {
    const data = new Uint8Array([180, 40, 50, 255]);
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

// Trace authentic TGV brush "T", cursive "g", notched ribbon "V" & stars on Canvas2D
function drawTgvBrand2D(g, ox, oy, bw, bh, opts = {}) {
  const {
    fillStyle = '#3e060e',
    strokeStyle = null,
    lineWidth = 0,
    includeCinemas = true,
    includePawagam = true,
    starScale = 1.0
  } = opts;

  const px = (u) => ox + u * bw;
  const py = (v) => oy + (1.0 - v) * bh; // convert y-up normalized to canvas y-down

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

  // 1) Bold calligraphic brush "T" (sweeping diagonal roof + bold slanted stem)
  g.beginPath();
  g.moveTo(px(0.035), py(0.620));
  g.quadraticCurveTo(px(0.180), py(0.755), px(0.395), py(0.955)); // dramatic upper spear
  g.lineTo(px(0.365), py(0.835));
  g.quadraticCurveTo(px(0.285), py(0.775), px(0.248), py(0.730));
  // Slanted downward stem of T
  g.quadraticCurveTo(px(0.195), py(0.565), px(0.145), py(0.345));
  g.lineTo(px(0.102), py(0.370));
  g.quadraticCurveTo(px(0.145), py(0.555), px(0.188), py(0.700));
  g.quadraticCurveTo(px(0.115), py(0.662), px(0.045), py(0.600));
  g.closePath();
  paintPath();

  // 2) Flowing cursive calligraphic "g" (bowl + lower tail loop)
  g.beginPath();
  g.moveTo(px(0.295), py(0.555));
  g.quadraticCurveTo(px(0.220), py(0.590), px(0.165), py(0.490));
  g.quadraticCurveTo(px(0.132), py(0.415), px(0.180), py(0.358));
  g.quadraticCurveTo(px(0.228), py(0.320), px(0.282), py(0.388));
  // Descender plunging down-left into cursive hook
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
  // Inner counter cutout of "g" bowl when filling solid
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

  // 3) Sweeping calligraphic brush "V" with distinctive notched swallowtail ribbon tip
  g.beginPath();
  g.moveTo(px(0.318), py(0.505));
  g.quadraticCurveTo(px(0.360), py(0.470), px(0.374), py(0.355));
  g.quadraticCurveTo(px(0.455), py(0.515), px(0.578), py(0.752));
  g.lineTo(px(0.608), py(0.768)); // upper swallowtail tip
  g.lineTo(px(0.585), py(0.678)); // signature inner notch
  g.lineTo(px(0.642), py(0.618)); // lower swallowtail flare
  g.quadraticCurveTo(px(0.495), py(0.485), px(0.382), py(0.285));
  g.lineTo(px(0.352), py(0.295));
  g.quadraticCurveTo(px(0.340), py(0.415), px(0.298), py(0.478));
  g.closePath();
  paintPath();

  // 4) 5 Cascading 5-pointed shooting stars (+ trailing tiny accent glint)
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
    const cSize = Math.round(bh * 0.255);
    g.font = `500 ${cSize}px "Plus Jakarta Sans", "Montserrat", "Segoe UI", Arial, sans-serif`;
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

  // 6) Crisp condensed uppercase "PAWAGAM" tucked above left T crossbar
  if (includePawagam) {
    g.save();
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    const pSize = Math.round(bh * 0.088);
    g.font = `700 ${pSize}px "Oswald", "Montserrat", Arial, sans-serif`;
    const ux = px(0.035);
    const uy = py(0.845);
    if (strokeStyle && lineWidth > 0) {
      g.strokeStyle = strokeStyle;
      g.lineWidth = Math.max(2, lineWidth * 0.45);
      g.strokeText('PAWAGAM', ux, uy, bw * 0.16);
    }
    if (fillStyle) {
      g.fillStyle = fillStyle;
      g.fillText('PAWAGAM', ux, uy, bw * 0.16);
    }
    g.restore();
  }
}

// Build true 3D THREE.Shape paths for the extruded TGV brush letters & stars
function createTgv3DShapes(THREE, bw, bh) {
  const sx = (u) => (u - 0.5) * bw;
  const sy = (v) => (v - 0.5) * bh;

  // 1) "T" brush shape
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

  // 2) Cursive "g" upper bowl w/ authentic counter hole + sweeping tail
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

  // 3) Sweeping notched-tail brush "V"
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

  // 4) 5 Cascading 5-pointed stars (+ trailing sparkle)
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

// Build a curved D-nose escalator balustrade shape in local XY
// noseDir: +1 => rounded nose on RIGHT (+X), -1 => rounded nose on LEFT (-X)
function buildBalustradeShape(THREE, width, height, noseR, noseDir) {
  const s = new THREE.Shape();
  const r = Math.min(noseR, height * 0.48, width * 0.45);
  const segs = 16;

  if (noseDir > 0) {
    // Straight left edge at x=0, top at y=height, semicircular D-nose on right at x=width
    s.moveTo(0, 0);
    s.lineTo(width - r, 0);
    // Lower curve up to mid-nose and upper curve to top
    for (let i = 0; i <= segs; i++) {
      const a = -Math.PI / 2 + (i / segs) * Math.PI;
      const x = width - r + Math.cos(a) * r;
      const y = height - r + Math.sin(a) * r;
      if (i === 0) {
        s.lineTo(width - r, Math.max(0, height - 2 * r));
      }
      s.lineTo(x, y);
    }
    s.lineTo(0, height);
    s.closePath();
  } else {
    // Mirrored: straight right edge at x=width, semicircular D-nose on left at x=0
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

// Build a smooth 3D CatmullRomCurve3 tracing the outer curved contour of a balustrade newel
function buildBalustradeRimCurve(THREE, width, height, noseR, noseDir, inset = 0) {
  const r = Math.max(0.08, Math.min(noseR, height * 0.48, width * 0.45) - inset);
  const topY = height - inset;
  const pts = [];
  const segs = 20;

  if (noseDir > 0) {
    const cx = width - noseR;
    const cy = height - noseR;
    pts.push(new THREE.Vector3(0, topY, 0));
    pts.push(new THREE.Vector3(cx * 0.5, topY, 0));
    for (let i = 0; i <= segs; i++) {
      const a = Math.PI / 2 - (i / segs) * Math.PI * 1.12;
      pts.push(new THREE.Vector3(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 0));
    }
    pts.push(new THREE.Vector3(cx - r * 0.35, Math.max(0.06, cy - r * 1.02), 0));
  } else {
    const cx = noseR;
    const cy = height - noseR;
    pts.push(new THREE.Vector3(width, topY, 0));
    pts.push(new THREE.Vector3(width - (width - cx) * 0.5, topY, 0));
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

  const wallZ = -19.42; // Strictly in front of legacy stanchions (-19.6), E-kiosks (-20.2) & legacy wall (-21.58), clear behind crowd lane (-18.2)!
  const logoCenterX = -106.85;
  const logoCenterY = fy + 1.58;
  const soffitY = fy + 3.16;
  const laserCeilY = fy + 2.98;
  const fasciaZ = -16.05;
  const floorY = fy + 0.036; // Cleanly above legacy fy+0.028 foyerFloor & fy+0.022 planar Reflector (0 Z-fighting!)

  const addMesh = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, parent = group) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (rx !== 0 || ry !== 0 || rz !== 0) m.rotation.set(rx, ry, rz);
    m.castShadow = false;
    m.receiveShadow = false;
    parent.add(m);
    return m;
  };

  // Soft dark radial AO contact-shadow texture for grounded floor props
  const aoDiscTex = makeCanvasTex(THREE, 128, 128, (g, w, h) => {
    const rg = g.createRadialGradient(w * 0.5, h * 0.5, 4, w * 0.5, h * 0.5, w * 0.5);
    rg.addColorStop(0.0, 'rgba(8, 3, 5, 0.72)');
    rg.addColorStop(0.55, 'rgba(12, 4, 6, 0.34)');
    rg.addColorStop(1.0, 'rgba(12, 4, 6, 0.0)');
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

  // Shared Architectural Trim Materials
  const darkCharcoalMat = new THREE.MeshStandardMaterial({
    color: '#181416',
    roughness: 0.44,
    metalness: 0.42
  });
  const darkPlenumMat = new THREE.MeshStandardMaterial({
    color: '#0e0a0c',
    roughness: 0.82,
    metalness: 0.12
  });
  const darkBronzeTrimMat = new THREE.MeshStandardMaterial({
    color: '#2d221d',
    roughness: 0.32,
    metalness: 0.74
  });
  const brushedChromeMat = new THREE.MeshStandardMaterial({
    color: '#dce2e8',
    roughness: 0.16,
    metalness: 0.90
  });
  const crimsonChromeMat = new THREE.MeshStandardMaterial({
    color: '#e8d0d4',
    emissive: '#b81028',
    emissiveIntensity: 0.34,
    roughness: 0.14,
    metalness: 0.92
  });
  const stainlessSkirtMat = new THREE.MeshStandardMaterial({
    color: '#6e6a6d',
    emissive: '#4a0c16',
    emissiveIntensity: 0.14,
    roughness: 0.28,
    metalness: 0.84
  });

  // ==========================================================================
  // 1. FULL-WIDTH 3D VERTICALLY FLUTED WHITE ARRIVAL WALL + BRUSHED BRONZE
  //    BASEBOARD + RIGHT CEILING BULKHEAD BEAM + DAYLIGHT ENCLOSURE SEAL
  // ==========================================================================
  {
    const wallW = 18.0;
    const wallH = 3.22;
    const wallCenterX = -105.5;

    // 1A. Backing architectural wall behind vertical flutes w/ rich crimson radiosity + yellow left spill
    const wallBackTex = makeCanvasTex(THREE, 1024, 512, (g, w, h) => {
      // Moody dim warm-grey base transitioning darker on far right
      const bg = g.createLinearGradient(0, 0, w, 0);
      bg.addColorStop(0.0, '#7c756c');
      bg.addColorStop(0.22, '#a89c9e');
      bg.addColorStop(0.45, '#bfa6aa');
      bg.addColorStop(0.70, '#7e7376');
      bg.addColorStop(1.0, '#443e40');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);

      // Saturated theatrical crimson glow behind TGV Cinemas (u ~ 0.425 corresponds to x = -106.85)
      const cx = w * 0.425;
      const cy = h * 0.50;
      const r1 = g.createRadialGradient(cx, cy, 18, cx, cy, w * 0.34);
      r1.addColorStop(0.0, 'rgba(255, 22, 46, 0.98)');
      r1.addColorStop(0.32, 'rgba(235, 14, 38, 0.88)');
      r1.addColorStop(0.62, 'rgba(182, 12, 34, 0.44)');
      r1.addColorStop(1.0, 'rgba(120, 8, 24, 0.0)');
      g.fillStyle = r1;
      g.fillRect(0, 0, w, h);

      // Warm yellow spill on far left from Maybank IMAX lightbox (u ~ 0.204 = x:-110.82)
      const y1 = g.createRadialGradient(w * 0.204, h * 0.46, 8, w * 0.204, h * 0.46, w * 0.16);
      y1.addColorStop(0.0, 'rgba(255, 226, 88, 0.72)');
      y1.addColorStop(0.55, 'rgba(235, 188, 52, 0.25)');
      y1.addColorStop(1.0, 'rgba(220, 160, 40, 0.0)');
      g.fillStyle = y1;
      g.fillRect(0, 0, w, h);

      // Vertical shadow AO at soffit top & baseboard bottom
      const vAo = g.createLinearGradient(0, 0, 0, h);
      vAo.addColorStop(0.0, 'rgba(16, 4, 8, 0.46)');
      vAo.addColorStop(0.14, 'rgba(16, 4, 8, 0.0)');
      vAo.addColorStop(0.84, 'rgba(16, 4, 8, 0.0)');
      vAo.addColorStop(1.0, 'rgba(10, 4, 6, 0.58)');
      g.fillStyle = vAo;
      g.fillRect(0, 0, w, h);

      // Subtle vertical recess grooves matching the 3D flute pitch
      for (let x = 0; x < w; x += 12) {
        g.fillStyle = 'rgba(16, 4, 8, 0.34)';
        g.fillRect(x, 0, 3, h);
        g.fillStyle = 'rgba(255, 245, 246, 0.12)';
        g.fillRect(x + 4, 0, 4, h);
      }
    });

    const wallBackEmissiveTex = makeCanvasTex(THREE, 512, 256, (g, w, h) => {
      g.fillStyle = '#060203';
      g.fillRect(0, 0, w, h);
      const rg = g.createRadialGradient(w * 0.425, h * 0.50, 8, w * 0.425, h * 0.50, w * 0.30);
      rg.addColorStop(0.0, '#ff1834');
      rg.addColorStop(0.42, '#c80c24');
      rg.addColorStop(0.78, '#4a0612');
      rg.addColorStop(1.0, '#080204');
      g.fillStyle = rg;
      g.fillRect(0, 0, w, h);
      const yg = g.createRadialGradient(w * 0.204, h * 0.46, 4, w * 0.204, h * 0.46, w * 0.12);
      yg.addColorStop(0.0, '#d9a426');
      yg.addColorStop(1.0, 'rgba(0,0,0,0)');
      g.fillStyle = yg;
      g.fillRect(0, 0, w, h);
    });

    const wallBackMat = new THREE.MeshStandardMaterial({
      map: wallBackTex,
      emissive: '#ffffff',
      emissiveMap: wallBackEmissiveTex,
      emissiveIntensity: 0.72,
      roughness: 0.42,
      metalness: 0.04
    });
    addMesh(new THREE.BoxGeometry(wallW, wallH, 0.14), wallBackMat, wallCenterX, fy + wallH * 0.5, wallZ - 0.08);

    // 1B. True 3D Vertically Fluted White Architectural Wall Ribs (79 rhythmic half-depth reed flutes!)
    //     Vertical AO + bounce shading texture so every flute catches warm crimson glow mid-wall and soft shadow at top/bottom!
    const fluteVertTex = makeCanvasTex(THREE, 64, 256, (g, w, h) => {
      const vg = g.createLinearGradient(0, 0, 0, h);
      vg.addColorStop(0.0, '#8e8688');
      vg.addColorStop(0.14, '#dcd6d8');
      vg.addColorStop(0.50, '#ffffff');
      vg.addColorStop(0.86, '#cfc7ca');
      vg.addColorStop(1.0, '#726a6d');
      g.fillStyle = vg;
      g.fillRect(0, 0, w, h);
      // Crisp cylindrical highlight & shadow groove across flute curvature
      const hg = g.createLinearGradient(0, 0, w, 0);
      hg.addColorStop(0.0, 'rgba(18, 4, 8, 0.42)');
      hg.addColorStop(0.28, 'rgba(255, 250, 250, 0.18)');
      hg.addColorStop(0.50, 'rgba(255, 255, 255, 0.26)');
      hg.addColorStop(0.75, 'rgba(200, 180, 185, 0.06)');
      hg.addColorStop(1.0, 'rgba(12, 2, 6, 0.48)');
      g.fillStyle = hg;
      g.fillRect(0, 0, w, h);
    });

    const fluteZoneMats = {
      core: new THREE.MeshStandardMaterial({
        color: '#ffe2e6',
        map: fluteVertTex,
        emissive: '#ff122a',
        emissiveMap: fluteVertTex,
        emissiveIntensity: 0.78,
        roughness: 0.34,
        metalness: 0.04
      }),
      mid: new THREE.MeshStandardMaterial({
        color: '#eed4d8',
        map: fluteVertTex,
        emissive: '#d6102a',
        emissiveMap: fluteVertTex,
        emissiveIntensity: 0.46,
        roughness: 0.36,
        metalness: 0.04
      }),
      soft: new THREE.MeshStandardMaterial({
        color: '#c8b8bc',
        map: fluteVertTex,
        emissive: '#8f1024',
        emissiveMap: fluteVertTex,
        emissiveIntensity: 0.19,
        roughness: 0.40,
        metalness: 0.05
      }),
      dimRight: new THREE.MeshStandardMaterial({
        color: '#827a7d',
        map: fluteVertTex,
        emissive: '#380a14',
        emissiveMap: fluteVertTex,
        emissiveIntensity: 0.07,
        roughness: 0.46,
        metalness: 0.05
      }),
      leftYellow: new THREE.MeshStandardMaterial({
        color: '#dcd6c2',
        map: fluteVertTex,
        emissive: '#c89b24',
        emissiveMap: fluteVertTex,
        emissiveIntensity: 0.24,
        roughness: 0.38,
        metalness: 0.04
      })
    };

    const fluteH = 2.82;
    const fluteGeo = new THREE.CylinderGeometry(0.092, 0.092, fluteH, 8, 1, true);
    fluteGeo.scale(1.0, 1.0, 0.56); // Sleek architectural semi-cylindrical flute relief (front sits at wallZ + 0.052)

    for (let fx = -114.0; fx <= -96.82; fx += 0.22) {
      const dLogo = Math.abs(fx - logoCenterX);
      let mat;
      if (fx < -110.2) mat = fluteZoneMats.leftYellow;
      else if (dLogo < 1.95) mat = fluteZoneMats.core;
      else if (dLogo < 3.15) mat = fluteZoneMats.mid;
      else if (dLogo < 4.55) mat = fluteZoneMats.soft;
      else mat = fluteZoneMats.dimRight;
      addMesh(fluteGeo, mat, fx, fy + 0.36 + fluteH * 0.5, wallZ);
    }

    // 1C. Full-Width Brushed Dark-Bronze Architectural Baseboard (y = fy+0.036 .. fy+0.36)
    const bronzeBaseTex = makeCanvasTex(THREE, 1024, 128, (g, w, h) => {
      // Rich dark satin champagne-bronze w/ horizontal fine brushed grain
      const bg = g.createLinearGradient(0, 0, w, 0);
      bg.addColorStop(0.0, '#3a2c22');
      bg.addColorStop(0.25, '#523c2d');
      bg.addColorStop(0.43, '#6e4736');
      bg.addColorStop(0.65, '#4b382b');
      bg.addColorStop(1.0, '#29201a');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);

      // Specular crimson reflection band across center of bronze baseboard under TGV logo
      const cr = g.createRadialGradient(w * 0.425, h * 0.45, 10, w * 0.425, h * 0.45, w * 0.24);
      cr.addColorStop(0.0, 'rgba(255, 38, 56, 0.62)');
      cr.addColorStop(0.55, 'rgba(195, 22, 38, 0.28)');
      cr.addColorStop(1.0, 'rgba(120, 14, 24, 0.0)');
      g.fillStyle = cr;
      g.fillRect(0, 0, w, h);

      // Subtle vertical architectural bronze panel joints & horizontal metallic sheen streaks
      g.fillStyle = 'rgba(255, 232, 200, 0.07)';
      for (let y = 4; y < h; y += 6) g.fillRect(0, y, w, 1);
      g.fillStyle = 'rgba(255, 224, 196, 0.22)';
      g.fillRect(0, 6, w, 4); // top chamfer specular catch
      g.fillStyle = 'rgba(12, 6, 4, 0.45)';
      g.fillRect(0, h - 10, w, 10); // bottom floor AO contact seam
      for (let x = 128; x < w; x += 128) {
        g.fillStyle = 'rgba(15, 8, 6, 0.35)';
        g.fillRect(x, 0, 2, h);
      }
    });
    const bronzeBaseMat = new THREE.MeshStandardMaterial({
      map: bronzeBaseTex,
      emissive: '#8f1622',
      emissiveMap: bronzeBaseTex,
      emissiveIntensity: 0.24,
      roughness: 0.24,
      metalness: 0.80
    });
    addMesh(new THREE.BoxGeometry(wallW, 0.324, 0.11), bronzeBaseMat, wallCenterX, fy + 0.036 + 0.162, wallZ + 0.015);
    // Crisp dark shadow-reveal strip between bronze baseboard and fluted wall
    addMesh(new THREE.BoxGeometry(wallW, 0.022, 0.12), darkCharcoalMat, wallCenterX, fy + 0.365, wallZ + 0.014);

    // 1D. Real Architectural Slanted Right Ceiling Bulkhead Beam (exact photo detail sx=70..77%!)
    const beamCrimsonMat = new THREE.MeshStandardMaterial({
      color: '#eabcc2',
      emissive: '#e41630',
      emissiveIntensity: 0.52,
      roughness: 0.40,
      metalness: 0.04
    });
    const beamUndersideMat = new THREE.MeshStandardMaterial({
      color: '#c89ca4',
      emissive: '#b8142a',
      emissiveIntensity: 0.34,
      roughness: 0.44,
      metalness: 0.04
    });
    const beamShape = new THREE.Shape();
    beamShape.moveTo(0, 0);
    beamShape.lineTo(1.12, 0.36);
    beamShape.lineTo(1.12, 0.44);
    beamShape.lineTo(0, 0.44);
    beamShape.closePath();
    const beamGeo = new THREE.ExtrudeGeometry(beamShape, { depth: 0.34, bevelEnabled: false });
    // Rotate -PI/2 around Y: local +X -> +Z (forward from wall), local +Z -> -X (left crimson-lit face!)
    const beamMesh = new THREE.Mesh(beamGeo, [beamCrimsonMat, beamUndersideMat]);
    beamMesh.rotation.set(0, -Math.PI / 2, 0);
    beamMesh.position.set(-102.72, fy + 2.74, wallZ - 0.02);
    beamMesh.castShadow = false;
    beamMesh.receiveShadow = false;
    group.add(beamMesh);

    // 1E. Perimeter Daylight-Bleed Seal (blocks ALL exterior/corridor daylight seams while leaving z=-18.2 crowd lane clear!)
    // Upper soffit-to-slab light-blocker skirt wrapping the foyer ceiling perimeter
    addMesh(new THREE.BoxGeometry(wallW + 0.4, 2.2, 0.12), darkPlenumMat, wallCenterX, soffitY + 1.1, wallZ - 0.14);
    addMesh(new THREE.BoxGeometry(wallW + 0.4, 2.2, 0.12), darkPlenumMat, wallCenterX, soffitY + 1.1, fasciaZ);
    addMesh(new THREE.BoxGeometry(0.16, 2.2, 7.2), darkPlenumMat, -114.5, soffitY + 1.1, -16.0);
    addMesh(new THREE.BoxGeometry(0.16, 2.2, 7.2), darkPlenumMat, -96.5, soffitY + 1.1, -16.0);
    // Side enclosure baffles (split cleanly around the z=-18.2 shopper corridor so crowd never clips!)
    for (const sx of [-114.35, -96.65]) {
      addMesh(new THREE.BoxGeometry(0.18, 3.22, 0.85), darkCharcoalMat, sx, fy + 1.61, -19.12);
      addMesh(new THREE.BoxGeometry(0.18, 3.22, 4.4), darkCharcoalMat, sx, fy + 1.61, -15.10);
      addMesh(new THREE.BoxGeometry(0.18, 1.05, 1.75), darkCharcoalMat, sx, fy + 2.68, -18.0);
    }
  }

  // ==========================================================================
  // 2. HERO 3D EXTRUDED DARK-CRIMSON 'TGV Cinemas' + 5 CASCADING SHOOTING
  //    STARS + 'PAWAGAM' OFFSET ~9cm OFF FLUTES W/ INTENSE CRIMSON BACKLIT HALO
  // ==========================================================================
  let tgvHaloMat = null;
  {
    const logoW = 4.65;
    const logoH = 1.92;
    const fluteFrontZ = wallZ + 0.052; // -19.368
    const letterZ = fluteFrontZ + 0.088; // ~8.8cm proud of flutes!

    // 2A. Intense Multi-Layer Backlit Crimson Neon Halo Wall-Wash (triggers HDR Selective Bloom!)
    const haloW = 6.75;
    const haloH = 3.05;
    const haloTex = makeCanvasTex(THREE, 1024, 512, (g, w, h) => {
      g.clearRect(0, 0, w, h);

      // Broad theatrical crimson radial aura across fluted wall behind logo
      const aura = g.createRadialGradient(w * 0.48, h * 0.50, 24, w * 0.48, h * 0.50, w * 0.47);
      aura.addColorStop(0.0, 'rgba(255, 26, 48, 0.86)');
      aura.addColorStop(0.36, 'rgba(232, 12, 34, 0.64)');
      aura.addColorStop(0.70, 'rgba(180, 6, 26, 0.24)');
      aura.addColorStop(1.0, 'rgba(140, 0, 18, 0.0)');
      g.fillStyle = aura;
      g.fillRect(0, 0, w, h);

      // Map exact brand box inside halo canvas
      const bw = w * (logoW / haloW);
      const bh = h * (logoH / haloH);
      const ox = (w - bw) * 0.5;
      const oy = (h - bh) * 0.5;

      // Pass 1: Wide saturated scarlet-red stroke glow
      g.save();
      g.shadowColor = '#ff001e';
      g.shadowBlur = 46;
      drawTgvBrand2D(g, ox, oy, bw, bh, {
        fillStyle: '#ff0822',
        strokeStyle: '#ff0822',
        lineWidth: 26,
        includeCinemas: true,
        includePawagam: true,
        starScale: 1.06
      });
      g.restore();

      // Pass 2: Blazing bright neon crimson-coral mid-halo
      g.save();
      g.shadowColor = '#ff203c';
      g.shadowBlur = 24;
      drawTgvBrand2D(g, ox, oy, bw, bh, {
        fillStyle: '#ff4256',
        strokeStyle: '#ff384c',
        lineWidth: 16,
        includeCinemas: true,
        includePawagam: true,
        starScale: 1.04
      });
      g.restore();

      // Pass 3: White-hot rosy-coral inner neon tube edge hugging every character & star!
      g.save();
      g.shadowColor = '#ff8a96';
      g.shadowBlur = 10;
      drawTgvBrand2D(g, ox, oy, bw, bh, {
        fillStyle: '#ffd0d6',
        strokeStyle: '#ffb8c0',
        lineWidth: 7,
        includeCinemas: true,
        includePawagam: true,
        starScale: 1.02
      });
      g.restore();
    });

    tgvHaloMat = new THREE.MeshStandardMaterial({
      map: haloTex,
      emissive: '#ff1832',
      emissiveMap: haloTex,
      emissiveIntensity: 1.72,
      transparent: true,
      depthWrite: false,
      roughness: 0.4,
      metalness: 0.0
    });
    const haloPlane = addMesh(new THREE.PlaneGeometry(haloW, haloH), tgvHaloMat, logoCenterX, logoCenterY, fluteFrontZ + 0.012);
    haloPlane.renderOrder = 2;
    haloPlane.userData.noMerge = true;
    animatedObjects.push(haloPlane);

    // 2B. True 3D Extruded Dark-Crimson Channel Letters ("T", "g", "V") + 5 Cascading Shooting Stars
    const darkCrimsonFrontMat = new THREE.MeshStandardMaterial({
      color: '#46050e',
      emissive: '#380309',
      emissiveIntensity: 0.24,
      roughness: 0.20,
      metalness: 0.36
    });
    const darkCrimsonSideMat = new THREE.MeshStandardMaterial({
      color: '#2b0308',
      emissive: '#6e0816',
      emissiveIntensity: 0.32,
      roughness: 0.28,
      metalness: 0.55
    });
    const neonBackShellMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(2.25, 0.22, 0.30),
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
      // Glowing HDR crimson LED backing tray behind each 3D letter
      const backGeo = new THREE.ExtrudeGeometry(sh, backShellOpts);
      addMesh(backGeo, neonBackShellMat, logoCenterX, logoCenterY, letterZ - 0.022);
      // Thick beveled dark-crimson 3D metal channel letter
      const frontGeo = new THREE.ExtrudeGeometry(sh, letterExtrudeOpts);
      addMesh(frontGeo, [darkCrimsonFrontMat, darkCrimsonSideMat], logoCenterX, logoCenterY, letterZ);
    }

    // 5 Cascading 3D Extruded Stars (+ tiny trailing sparkle) with backlit HDR neon trays
    const pinGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.095, 6);
    for (const st of tgvShapes.stars) {
      const sBackGeo = new THREE.ExtrudeGeometry(st.shape, backShellOpts);
      addMesh(sBackGeo, neonBackShellMat, logoCenterX, logoCenterY, letterZ - 0.022);
      const sFrontGeo = new THREE.ExtrudeGeometry(st.shape, letterExtrudeOpts);
      addMesh(sFrontGeo, [darkCrimsonFrontMat, darkCrimsonSideMat], logoCenterX, logoCenterY, letterZ);
      // Standoff mounting pin anchoring each star ~9cm proud of flutes
      addMesh(pinGeo, darkBronzeTrimMat, logoCenterX + st.cx, logoCenterY + st.cy, fluteFrontZ + 0.046, Math.PI / 2, 0, 0);
    }

    // Additional metallic standoff mounting pins under T, g, V & Cinemas
    const standoffOffsets = [
      [-1.72, 0.34], [-1.35, 0.56], [-1.72, -0.18], [-1.25, -0.05],
      [-0.72, -0.20], [-0.18, 0.14], [0.22, 0.34],
      [-0.72, -0.64], [0.15, -0.64], [1.18, -0.64], [1.85, -0.64]
    ];
    for (const [ox, oy] of standoffOffsets) {
      addMesh(pinGeo, darkBronzeTrimMat, logoCenterX + ox, logoCenterY + oy, fluteFrontZ + 0.046, Math.PI / 2, 0, 0);
    }

    // 2C. Razor-Sharp 3D Stacked Extruded "Cinemas" & "PAWAGAM" Channel Lettering (alphaTest: 0.5 -> crisp zero-sort 3D depth!)
    const textFrontTex = makeCanvasTex(THREE, 1024, 512, (g, w, h) => {
      g.clearRect(0, 0, w, h);
      // Crisp geometric "Cinemas"
      g.textAlign = 'left';
      g.textBaseline = 'alphabetic';
      const cSize = Math.round(h * 0.255);
      g.font = `500 ${cSize}px "Plus Jakarta Sans", "Montserrat", "Segoe UI", Arial, sans-serif`;
      g.fillStyle = '#4c0711';
      g.fillText('Cinemas', w * 0.312, h * (1.0 - 0.088), w * 0.62);
      // Crisp condensed "PAWAGAM"
      g.textBaseline = 'middle';
      const pSize = Math.round(h * 0.088);
      g.font = `700 ${pSize}px "Oswald", "Montserrat", Arial, sans-serif`;
      g.fillStyle = '#3c060e';
      g.fillText('PAWAGAM', w * 0.035, h * (1.0 - 0.845), w * 0.16);
    });
    const textGlowBackTex = makeCanvasTex(THREE, 1024, 512, (g, w, h) => {
      g.clearRect(0, 0, w, h);
      g.textAlign = 'left';
      g.textBaseline = 'alphabetic';
      const cSize = Math.round(h * 0.255);
      g.font = `500 ${cSize}px "Plus Jakarta Sans", "Montserrat", "Segoe UI", Arial, sans-serif`;
      g.strokeStyle = '#ff5266';
      g.lineWidth = 10;
      g.lineJoin = 'round';
      g.strokeText('Cinemas', w * 0.312, h * (1.0 - 0.088), w * 0.62);
      g.fillStyle = '#ff9aa6';
      g.fillText('Cinemas', w * 0.312, h * (1.0 - 0.088), w * 0.62);
      g.textBaseline = 'middle';
      const pSize = Math.round(h * 0.088);
      g.font = `700 ${pSize}px "Oswald", "Montserrat", Arial, sans-serif`;
      g.strokeStyle = '#ff384c';
      g.lineWidth = 6;
      g.strokeText('PAWAGAM', w * 0.035, h * (1.0 - 0.845), w * 0.16);
      g.fillStyle = '#ff808e';
      g.fillText('PAWAGAM', w * 0.035, h * (1.0 - 0.845), w * 0.16);
    });

    const textBackGlowMat = new THREE.MeshBasicMaterial({
      map: textGlowBackTex,
      color: new THREE.Color(2.0, 0.32, 0.42),
      alphaTest: 0.42,
      toneMapped: false
    });
    const textSideSliceMat = new THREE.MeshStandardMaterial({
      map: textFrontTex,
      color: '#2c0308',
      emissive: '#680a16',
      emissiveIntensity: 0.28,
      alphaTest: 0.5,
      roughness: 0.32,
      metalness: 0.45
    });
    const textFrontFaceMat = new THREE.MeshStandardMaterial({
      map: textFrontTex,
      color: '#ffffff',
      emissive: '#3c040b',
      emissiveIntensity: 0.22,
      alphaTest: 0.5,
      roughness: 0.20,
      metalness: 0.30
    });

    const textPlaneGeo = new THREE.PlaneGeometry(logoW, logoH);
    addMesh(textPlaneGeo, textBackGlowMat, logoCenterX, logoCenterY, letterZ - 0.018);
    // 4 tightly stacked 3D extruded channel layers (total thickness ~4.8cm)
    for (let s = 0; s < 3; s++) {
      addMesh(textPlaneGeo, textSideSliceMat, logoCenterX, logoCenterY, letterZ + s * 0.014);
    }
    addMesh(textPlaneGeo, textFrontFaceMat, logoCenterX, logoCenterY, letterZ + 0.048);
  }

  // ==========================================================================
  // 3. OVERHEAD CEILING: DARK METALLIC LASER-CUT GEOMETRIC STAR-PERFORATED
  //    PANELS STEPPING INTO SMOOTH RED-WASHED WHITE FOYER SOFFIT W/ PIN LIGHTS
  // ==========================================================================
  {
    const ceilW = 18.0;
    const ceilCenterX = -105.5;

    // 3A. Smooth White Foyer Soffit Flooded in Saturated Theatrical Crimson Glow (z = -19.52 .. -16.05)
    const soffitDepth = 3.50;
    const soffitZ = -17.78;
    const soffitAlbedoTex = makeCanvasTex(THREE, 1024, 512, (g, w, h) => {
      // Base velvety matte warm-ivory plaster ceiling
      const base = g.createLinearGradient(0, 0, w, 0);
      base.addColorStop(0.0, '#c8beb4');
      base.addColorStop(0.25, '#dcd0d2');
      base.addColorStop(0.50, '#dfcfd2');
      base.addColorStop(0.78, '#a6989b');
      base.addColorStop(1.0, '#6c6266');
      g.fillStyle = base;
      g.fillRect(0, 0, w, h);

      // Massive velvety crimson wash flooding upward from TGV wall!
      // Note: PlaneGeometry rotated +PI/2 around X maps v=0 (canvas bottom y=h) to wallZ (-Z) & v=1 (y=0) to fasciaZ (+Z)!
      const cr1 = g.createRadialGradient(w * 0.425, h * 0.84, 18, w * 0.44, h * 0.66, w * 0.44);
      cr1.addColorStop(0.0, 'rgba(255, 16, 38, 0.98)');
      cr1.addColorStop(0.28, 'rgba(242, 22, 48, 0.88)');
      cr1.addColorStop(0.56, 'rgba(218, 42, 68, 0.56)');
      cr1.addColorStop(0.82, 'rgba(170, 38, 56, 0.22)');
      cr1.addColorStop(1.0, 'rgba(120, 24, 38, 0.0)');
      g.fillStyle = cr1;
      g.fillRect(0, 0, w, h);

      // Soft rose-pink secondary ceiling bounce extending forward toward the fascia edge (y=0)
      const cr2 = g.createRadialGradient(w * 0.46, h * 0.35, 20, w * 0.46, h * 0.35, w * 0.38);
      cr2.addColorStop(0.0, 'rgba(240, 74, 96, 0.48)');
      cr2.addColorStop(0.60, 'rgba(212, 82, 102, 0.22)');
      cr2.addColorStop(1.0, 'rgba(180, 60, 78, 0.0)');
      g.fillStyle = cr2;
      g.fillRect(0, 0, w, h);

      // Subtle warm yellow bounce on far-left edge from Maybank IMAX lightbox (u=0.204, near wallZ y=0.86)!
      const yl = g.createRadialGradient(w * 0.204, h * 0.86, 10, w * 0.204, h * 0.75, w * 0.18);
      yl.addColorStop(0.0, 'rgba(255, 224, 96, 0.54)');
      yl.addColorStop(0.55, 'rgba(235, 194, 88, 0.18)');
      yl.addColorStop(1.0, 'rgba(220, 180, 70, 0.0)');
      g.fillStyle = yl;
      g.fillRect(0, 0, w, h);

      // Subtle shadow line along fascia step (y=0) & wall corner (y=h)
      const edgeAo = g.createLinearGradient(0, 0, 0, h);
      edgeAo.addColorStop(0.0, 'rgba(20, 8, 12, 0.36)');
      edgeAo.addColorStop(0.10, 'rgba(0, 0, 0, 0.0)');
      edgeAo.addColorStop(0.90, 'rgba(0, 0, 0, 0.0)');
      edgeAo.addColorStop(1.0, 'rgba(28, 4, 10, 0.28)');
      g.fillStyle = edgeAo;
      g.fillRect(0, 0, w, h);
    });

    const soffitEmissiveTex = makeCanvasTex(THREE, 512, 256, (g, w, h) => {
      g.fillStyle = '#0e0709';
      g.fillRect(0, 0, w, h);
      const rg = g.createRadialGradient(w * 0.425, h * 0.82, 12, w * 0.44, h * 0.62, w * 0.42);
      rg.addColorStop(0.0, '#ff1834');
      rg.addColorStop(0.36, '#d91632');
      rg.addColorStop(0.68, '#7a1626');
      rg.addColorStop(1.0, '#12080a');
      g.fillStyle = rg;
      g.fillRect(0, 0, w, h);
      const yg = g.createRadialGradient(w * 0.204, h * 0.84, 4, w * 0.204, h * 0.78, w * 0.14);
      yg.addColorStop(0.0, '#c8a238');
      yg.addColorStop(1.0, 'rgba(0,0,0,0)');
      g.fillStyle = yg;
      g.fillRect(0, 0, w, h);
    });

    const soffitMat = new THREE.MeshStandardMaterial({
      map: soffitAlbedoTex,
      emissive: '#ffffff',
      emissiveMap: soffitEmissiveTex,
      emissiveIntensity: 0.78,
      roughness: 0.56,
      metalness: 0.03
    });
    // PlaneGeometry rotated +PI/2 around X: local +Y points +Z (toward camera), so texture top (y=0) sits at wallZ (-Z)!
    addMesh(new THREE.PlaneGeometry(ceilW, soffitDepth), soffitMat, ceilCenterX, soffitY, soffitZ, Math.PI / 2, 0, 0);

    // 3B. Tiny Recessed Pin Downlights, Chrome Fire Sprinklers & Far-Right Ceiling Sensor
    const pinBezelGeo = new THREE.CylinderGeometry(0.056, 0.064, 0.016, 14);
    const pinCoreGeo = new THREE.CylinderGeometry(0.034, 0.034, 0.018, 12);
    const pinCoreMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(2.4, 2.32, 2.20),
      toneMapped: false
    });
    for (const [px, pz] of [
      [-107.55, -17.65],
      [-103.65, -17.85],
      [-110.85, -17.75]
    ]) {
      addMesh(pinBezelGeo, darkCharcoalMat, px, soffitY - 0.006, pz);
      addMesh(pinCoreGeo, pinCoreMat, px, soffitY - 0.008, pz);
    }

    // Tiny recessed fire-sprinkler heads (authentic micro-realism!)
    const sprCollarGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.012, 8);
    const sprStemGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.048, 6);
    const sprCapGeo = new THREE.CylinderGeometry(0.018, 0.014, 0.008, 8);
    for (const [sx, sz] of [
      [-106.55, -16.95],
      [-103.85, -18.55],
      [-102.15, -17.30]
    ]) {
      addMesh(sprCollarGeo, darkCharcoalMat, sx, soffitY - 0.005, sz);
      addMesh(sprStemGeo, brushedChromeMat, sx, soffitY - 0.028, sz);
      addMesh(sprCapGeo, brushedChromeMat, sx, soffitY - 0.052, sz);
    }
    // Small dark circular sensor/speaker puck on far-right soffit
    addMesh(new THREE.CylinderGeometry(0.11, 0.12, 0.042, 14), darkCharcoalMat, -101.25, soffitY - 0.02, -18.65);

    // 3C. Bold Dark-Bronze Architectural Fascia Step Beam separating laser-cut panels from smooth soffit
    addMesh(new THREE.BoxGeometry(ceilW, 0.24, 0.14), darkBronzeTrimMat, ceilCenterX, fy + 3.06, fasciaZ);
    addMesh(new THREE.BoxGeometry(ceilW, 0.025, 0.16), darkCharcoalMat, ceilCenterX, fy + 2.935, fasciaZ);

    // 3D. Dark Metallic Laser-Cut Geometric Star-Perforated Ceiling Panels (two-layer 3D depth!)
    const laserDepth = 3.55;
    const laserCenterZ = fasciaZ + laserDepth * 0.5; // -16.05 .. -12.50

    // Upper dark recessed plenum ceiling (11cm above the laser-cut screen!)
    addMesh(new THREE.PlaneGeometry(ceilW, laserDepth), darkPlenumMat, ceilCenterX, laserCeilY + 0.11, laserCenterZ, Math.PI / 2, 0, 0);
    // Tiny bright white pinhole sparkle peeking through upper-right laser-cut panel (exact photo touch!)
    addMesh(new THREE.CircleGeometry(0.055, 10), pinCoreMat, -103.35, laserCeilY + 0.102, -15.35, Math.PI / 2, 0, 0);

    // Intricate laser-cut geometric star-burst & triangular-lattice metallic ceiling panels (alphaTest cutout!)
    const laserPanelTex = makeCanvasTex(THREE, 1024, 512, (g, w, h) => {
      // Fill solid metallic panel base first, then punch geometric laser-cut star/petal holes via destination-out!
      const mg = g.createLinearGradient(0, 0, w, 0);
      mg.addColorStop(0.0, '#4a4245');
      mg.addColorStop(0.28, '#7a4850');
      mg.addColorStop(0.48, '#a64452'); // catches vivid crimson bounce in center!
      mg.addColorStop(0.72, '#62484e');
      mg.addColorStop(1.0, '#3e383b');
      g.fillStyle = mg;
      g.fillRect(0, 0, w, h);

      // Subtle crimson radial wash across central laser-cut panels (bottom y=h sits at fasciaZ toward crimson wall!)
      const rg = g.createRadialGradient(w * 0.45, h * 0.78, 16, w * 0.45, h * 0.68, w * 0.36);
      rg.addColorStop(0.0, 'rgba(255, 36, 56, 0.72)');
      rg.addColorStop(0.55, 'rgba(210, 24, 44, 0.34)');
      rg.addColorStop(1.0, 'rgba(140, 12, 26, 0.0)');
      g.fillStyle = rg;
      g.fillRect(0, 0, w, h);

      // Punch authentic geometric radial star-burst & diamond/triangle perforations per modular tile!
      g.save();
      g.globalCompositeOperation = 'destination-out';
      const cols = 8;
      const rows = 4;
      const tw = w / cols;
      const th = h / rows;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x0 = c * tw;
          const y0 = r * th;
          const cx = x0 + tw * 0.5;
          const cy = y0 + th * 0.5;
          const rad = Math.min(tw, th) * 0.41;

          // 8 radiating triangular/kite laser-cut petals around each tile center
          for (let k = 0; k < 8; k++) {
            const a0 = (k * Math.PI) / 4;
            const a1 = a0 + Math.PI / 8;
            const a2 = a0 + Math.PI / 4 - 0.10;
            g.beginPath();
            g.moveTo(cx + Math.cos(a0 + 0.12) * (rad * 0.22), cy + Math.sin(a0 + 0.12) * (rad * 0.22));
            g.lineTo(cx + Math.cos(a0 + 0.08) * (rad * 0.94), cy + Math.sin(a0 + 0.08) * (rad * 0.94));
            g.lineTo(cx + Math.cos(a1) * (rad * 0.62), cy + Math.sin(a1) * (rad * 0.62));
            g.closePath();
            g.fill();

            // Outer alternating angular shard cutouts near tile corners
            g.beginPath();
            g.moveTo(cx + Math.cos(a1 + 0.04) * (rad * 0.78), cy + Math.sin(a1 + 0.04) * (rad * 0.78));
            g.lineTo(cx + Math.cos(a2) * (rad * 1.12), cy + Math.sin(a2) * (rad * 1.12));
            g.lineTo(cx + Math.cos(a0 + 0.04) * (rad * 1.06), cy + Math.sin(a0 + 0.04) * (rad * 1.06));
            g.closePath();
            g.fill();
          }

          // Central diamond eyelet cutout
          g.beginPath();
          g.moveTo(cx, cy - rad * 0.15);
          g.lineTo(cx + rad * 0.15, cy);
          g.lineTo(cx, cy + rad * 0.15);
          g.lineTo(cx - rad * 0.15, cy);
          g.closePath();
          g.fill();
        }
      }
      g.restore();

      // Crisp dark metallic panel joint seams dividing the laser-cut ceiling grid cleanly!
      g.strokeStyle = '#1b1416';
      g.lineWidth = 6;
      for (let x = 0; x <= w; x += w / 8) {
        g.beginPath();
        g.moveTo(x, 0);
        g.lineTo(x, h);
        g.stroke();
      }
      for (let y = 0; y <= h; y += h / 4) {
        g.beginPath();
        g.moveTo(0, y);
        g.lineTo(w, y);
        g.stroke();
      }
    });

    const laserEmissiveTex = makeCanvasTex(THREE, 512, 256, (g, w, h) => {
      g.fillStyle = '#080506';
      g.fillRect(0, 0, w, h);
      const rg = g.createRadialGradient(w * 0.46, h * 0.78, 10, w * 0.46, h * 0.70, w * 0.34);
      rg.addColorStop(0.0, '#e61830');
      rg.addColorStop(0.55, '#68101c');
      rg.addColorStop(1.0, '#0a0608');
      g.fillStyle = rg;
      g.fillRect(0, 0, w, h);
    });

    const laserPanelMat = new THREE.MeshStandardMaterial({
      map: laserPanelTex,
      emissive: '#ffffff',
      emissiveMap: laserEmissiveTex,
      emissiveIntensity: 0.56,
      alphaTest: 0.5,
      roughness: 0.36,
      metalness: 0.62,
      side: THREE.DoubleSide
    });
    addMesh(new THREE.PlaneGeometry(ceilW, laserDepth), laserPanelMat, ceilCenterX, laserCeilY, laserCenterZ, Math.PI / 2, 0, 0);
  }

  // ==========================================================================
  // 4. IMMEDIATE EYE-LEVEL LEFT: BRIGHT BACKLIT YELLOW-AND-BLACK 'Maybank IMAX'
  //    LIGHTBOX BESIDE DARK-RED RECTANGULAR '3' (Cinema/Toilet) MARKER TOTEM
  // ==========================================================================
  {
    // 4A. Luminous Yellow & Black 'Maybank' + Electric-Blue 'IMAX' Backlit Lightbox
    const imaxW = 2.28;
    const imaxH = 1.28;
    const imaxX = -110.82;
    const imaxY = fy + 1.74;
    const imaxZ = -19.16;

    const imaxTex = makeCanvasTex(THREE, 1024, 512, (g, w, h) => {
      const splitY = Math.round(h * 0.56);

      // Top 56%: Bright luminous Maybank signature yellow backlit lightbox!
      const yg = g.createLinearGradient(0, 0, 0, splitY);
      yg.addColorStop(0.0, '#fff27a');
      yg.addColorStop(0.45, '#fde047');
      yg.addColorStop(1.0, '#facc15');
      g.fillStyle = yg;
      g.fillRect(0, 0, w, splitY);

      // Subtle inner lightbox diffuser edge shading
      g.strokeStyle = 'rgba(180, 120, 0, 0.25)';
      g.lineWidth = 10;
      g.strokeRect(5, 5, w - 10, splitY - 10);

      // Stylized Maybank geometric black tiger-head emblem on left
      const tx = 128;
      const ty = splitY * 0.50;
      g.fillStyle = '#111111';
      g.beginPath();
      g.arc(tx, ty, 64, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#fde047';
      g.beginPath();
      g.moveTo(tx - 38, ty - 26);
      g.lineTo(tx - 16, ty - 42);
      g.lineTo(tx, ty - 20);
      g.lineTo(tx + 16, ty - 42);
      g.lineTo(tx + 38, ty - 26);
      g.lineTo(tx + 28, ty + 24);
      g.lineTo(tx, ty + 42);
      g.lineTo(tx - 28, ty + 24);
      g.closePath();
      g.fill();
      g.fillStyle = '#111111';
      // Bold tiger eye/brow stripes
      g.fillRect(tx - 24, ty - 10, 18, 9);
      g.fillRect(tx + 6, ty - 10, 18, 9);
      g.beginPath();
      g.moveTo(tx - 12, ty + 8);
      g.lineTo(tx + 12, ty + 8);
      g.lineTo(tx, ty + 24);
      g.closePath();
      g.fill();

      // Bold matte-black 'Maybank' typography cleanly framed on left-center (100% unobstructed!)
      g.fillStyle = '#0e0f12';
      g.textAlign = 'left';
      g.textBaseline = 'middle';
      g.font = '900 132px "Plus Jakarta Sans", "Montserrat", Arial, sans-serif';
      g.fillText('Maybank', 214, splitY * 0.52, w - 250);

      // Sleek matte-black divider bar
      g.fillStyle = '#0c0d12';
      g.fillRect(0, splitY - 4, w, 12);

      // Bottom 44%: Deep glowing IMAX cinema blue-black backlit banner!
      const bg = g.createLinearGradient(0, splitY, 0, h);
      bg.addColorStop(0.0, '#092248');
      bg.addColorStop(0.50, '#0f3674');
      bg.addColorStop(1.0, '#071734');
      g.fillStyle = bg;
      g.fillRect(0, splitY + 8, w, h - splitY - 8);

      // Radiant electric-blue IMAX backlit cinema aura
      const aura = g.createRadialGradient(w * 0.44, splitY + (h - splitY) * 0.52, 16, w * 0.44, splitY + (h - splitY) * 0.52, w * 0.42);
      aura.addColorStop(0.0, 'rgba(56, 189, 248, 0.55)');
      aura.addColorStop(0.65, 'rgba(37, 99, 235, 0.20)');
      aura.addColorStop(1.0, 'rgba(15, 23, 42, 0.0)');
      g.fillStyle = aura;
      g.fillRect(0, splitY + 8, w, h - splitY - 8);

      // Crisp wide-tracked luminous white/ice-blue 'IMAX' typography
      g.save();
      g.shadowColor = '#38bdf8';
      g.shadowBlur = 22;
      g.fillStyle = '#e0f2fe';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '900 136px "Montserrat", "Inter", Arial, sans-serif';
      g.fillText('I M A X', w * 0.44, splitY + (h - splitY) * 0.54, w - 120);
      g.restore();

      // Subtle glowing blue bottom edge line
      g.fillStyle = '#38bdf8';
      g.fillRect(28, h - 18, w - 56, 4);
    });

    const imaxFaceMat = new THREE.MeshStandardMaterial({
      map: imaxTex,
      emissive: '#ffffff',
      emissiveMap: imaxTex,
      emissiveIntensity: 1.38,
      roughness: 0.18,
      metalness: 0.08
    });

    // Recessed architectural aluminum lightbox housing + glowing face
    addMesh(new THREE.BoxGeometry(imaxW + 0.08, imaxH + 0.08, 0.16), darkBronzeTrimMat, imaxX, imaxY, imaxZ);
    addMesh(new THREE.PlaneGeometry(imaxW, imaxH), imaxFaceMat, imaxX, imaxY, imaxZ + 0.084);

    // 4B. Dark-Red Rectangular '3' (Cinema / Toilet) Floor Marker Totem right beside Maybank IMAX!
    const totemX = -109.25;
    const totemZ = -18.35;
    const totemW = 0.44;
    const totemH = 1.96;
    const totemD = 0.22;

    const totemTex = makeCanvasTex(THREE, 256, 512, (g, w, h) => {
      // Deep moody 1 Utama Old Wing burgundy-crimson body
      const bg = g.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0.0, '#6a181e');
      bg.addColorStop(0.45, '#541217');
      bg.addColorStop(1.0, '#3a0b0f');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);

      // Subtle top rim highlight catching yellow/crimson foyer glow
      const topGlow = g.createLinearGradient(0, 0, 0, 56);
      topGlow.addColorStop(0.0, 'rgba(255, 198, 130, 0.24)');
      topGlow.addColorStop(1.0, 'rgba(255, 198, 130, 0.0)');
      g.fillStyle = topGlow;
      g.fillRect(0, 0, w, 56);

      // Side metallic hairline accent border
      g.strokeStyle = 'rgba(218, 178, 136, 0.36)';
      g.lineWidth = 4;
      g.strokeRect(8, 8, w - 16, h - 16);

      // Large crisp warm-ivory numeral '3' in upper section (clearly visible above left balustrade!)
      g.fillStyle = '#e8d8c8';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '600 148px "Plus Jakarta Sans", "Montserrat", Arial, sans-serif';
      g.fillText('3', w * 0.5, 108);

      // Thin warm bronze divider rule
      g.fillStyle = 'rgba(225, 188, 152, 0.55)';
      g.fillRect(46, 186, w - 92, 3);

      // Crisp legible sub-labels: 'Cinema' & 'Toilet'
      g.fillStyle = '#e6d6c8';
      g.font = '600 32px "Plus Jakarta Sans", Arial, sans-serif';
      g.fillText('Cinema', w * 0.5, 224);
      g.fillText('Toilet', w * 0.5, 268);

      // Minimalist restroom & cinema icons beneath
      g.fillStyle = '#d4b8a6';
      // Small cinema screen icon
      g.fillRect(w * 0.5 - 38, 304, 30, 20);
      g.fillStyle = '#541217';
      g.fillRect(w * 0.5 - 34, 308, 22, 12);
      // Small toilet pictogram pair
      g.fillStyle = '#d4b8a6';
      g.beginPath();
      g.arc(w * 0.5 + 14, 308, 4, 0, Math.PI * 2);
      g.arc(w * 0.5 + 30, 308, 4, 0, Math.PI * 2);
      g.fill();
      g.fillRect(w * 0.5 + 10, 314, 8, 12);
      g.fillRect(w * 0.5 + 26, 314, 8, 12);
    });

    const totemFaceMat = new THREE.MeshStandardMaterial({
      map: totemTex,
      emissive: '#5a0e16',
      emissiveMap: totemTex,
      emissiveIntensity: 0.30,
      roughness: 0.34,
      metalness: 0.14
    });
    const totemSideMat = new THREE.MeshStandardMaterial({
      color: '#460f14',
      emissive: '#3a080e',
      emissiveIntensity: 0.18,
      roughness: 0.36,
      metalness: 0.22
    });

    // Grounded contact shadow + bronze plinth shoe + slim dark-red monolith + top bronze cap
    addContactShadow(totemX, totemZ, 0.85, 0.58);
    addMesh(new THREE.BoxGeometry(totemW + 0.04, 0.09, totemD + 0.04), darkBronzeTrimMat, totemX, floorY + 0.045, totemZ);
    addMesh(
      new THREE.BoxGeometry(totemW, totemH, totemD),
      [totemSideMat, totemSideMat, darkBronzeTrimMat, darkBronzeTrimMat, totemFaceMat, totemSideMat],
      totemX,
      floorY + 0.09 + totemH * 0.5,
      totemZ
    );
    // Slim bronze vertical edge reveal trims
    for (const dx of [-totemW * 0.5 - 0.01, totemW * 0.5 + 0.01]) {
      addMesh(new THREE.BoxGeometry(0.02, totemH + 0.02, totemD + 0.015), darkBronzeTrimMat, totemX + dx, floorY + 0.09 + totemH * 0.5, totemZ);
    }

    // 4C. Subtle Far-Left Stainless Escalator Landing Guardrail Bar framing Maybank IMAX
    const railTubeMat = brushedChromeMat;
    const guardCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-112.45, fy + 1.56, -17.35),
      new THREE.Vector3(-111.55, fy + 1.38, -17.42),
      new THREE.Vector3(-110.55, fy + 1.24, -17.48)
    ]);
    addMesh(new THREE.TubeGeometry(guardCurve, 12, 0.022, 8, false), railTubeMat, 0, 0, 0);
    addMesh(new THREE.CylinderGeometry(0.024, 0.026, 1.25, 8), railTubeMat, -110.55, floorY + 0.625, -17.48);
  }

  // ==========================================================================
  // 5. FOREGROUND BOTTOM-LEFT & BOTTOM-RIGHT CURVED CHROME/RED-RIMMED
  //    FROSTED-WHITE GLASS TGV ESCALATOR BALUSTRADES PRINTED W/ 'TGV' + 5 STARS
  // ==========================================================================
  {
    const makeBalustradeTexture = (isLeftCrimson) =>
      makeCanvasTex(THREE, 1024, 512, (g, w, h) => {
        if (isLeftCrimson) {
          // Left balustrade: pearl-white frosted glass bathed in INTENSE saturated crimson red bounce!
          const bg = g.createLinearGradient(0, 0, w, h);
          bg.addColorStop(0.0, '#ff1226');
          bg.addColorStop(0.35, '#ff263c');
          bg.addColorStop(0.68, '#f06274');
          bg.addColorStop(1.0, '#d8b4bc');
          g.fillStyle = bg;
          g.fillRect(0, 0, w, h);

          // Intense crimson neon bloom hotspot across the upper curved glass
          const hs = g.createRadialGradient(w * 0.62, h * 0.34, 16, w * 0.62, h * 0.38, w * 0.48);
          hs.addColorStop(0.0, 'rgba(255, 22, 42, 0.94)');
          hs.addColorStop(0.55, 'rgba(235, 16, 38, 0.60)');
          hs.addColorStop(1.0, 'rgba(180, 12, 30, 0.0)');
          g.fillStyle = hs;
          g.fillRect(0, 0, w, h);

          // Subtle milky glass frosting sheen along curved rim
          const sheen = g.createLinearGradient(0, 0, 0, h * 0.24);
          sheen.addColorStop(0.0, 'rgba(255, 220, 224, 0.42)');
          sheen.addColorStop(1.0, 'rgba(255, 220, 224, 0.0)');
          g.fillStyle = sheen;
          g.fillRect(0, 0, w, h * 0.24);

          // Printed dark crimson-charcoal 'TGV' brush script + 5 stars centered cleanly inside visible curved nose (u=0.30..0.94)!
          g.save();
          g.translate(w * 0.62, h * 0.62);
          g.rotate(-0.12);
          drawTgvBrand2D(g, -w * 0.31, -h * 0.34, w * 0.62, h * 0.68, {
            fillStyle: '#4a0c16',
            strokeStyle: null,
            includeCinemas: false,
            includePawagam: false,
            starScale: 1.15
          });
          g.restore();
        } else {
          // Right balustrade: crisp silky frosted milk-white/silver glass w/ warm crimson-rose top rim glow!
          const bg = g.createLinearGradient(0, 0, 0, h);
          bg.addColorStop(0.0, '#cfa0a8');
          bg.addColorStop(0.18, '#dcd9df');
          bg.addColorStop(0.60, '#cfd2da');
          bg.addColorStop(1.0, '#a6abb6');
          g.fillStyle = bg;
          g.fillRect(0, 0, w, h);

          // Soft crimson bounce reflection hugging the upper curve of the right frosted glass
          const rimRed = g.createRadialGradient(w * 0.34, h * 0.10, 10, w * 0.38, h * 0.14, w * 0.45);
          rimRed.addColorStop(0.0, 'rgba(225, 36, 56, 0.56)');
          rimRed.addColorStop(0.55, 'rgba(186, 48, 66, 0.22)');
          rimRed.addColorStop(1.0, 'rgba(150, 40, 56, 0.0)');
          g.fillStyle = rimRed;
          g.fillRect(0, 0, w, h);

          // Subtle diagonal frosted-glass specular reflection streak
          const spec = g.createLinearGradient(0, 0, w, h);
          spec.addColorStop(0.0, 'rgba(255, 255, 255, 0.16)');
          spec.addColorStop(0.45, 'rgba(255, 255, 255, 0.04)');
          spec.addColorStop(1.0, 'rgba(40, 44, 56, 0.14)');
          g.fillStyle = spec;
          g.fillRect(0, 0, w, h);

          // Razor-sharp dark charcoal-violet 'TGV' calligraphic brush logo + 5 stars cleanly inside visible right panel (u=0.08..0.70)!
          g.save();
          g.translate(w * 0.39, h * 0.60);
          g.rotate(-0.08);
          drawTgvBrand2D(g, -w * 0.31, -h * 0.34, w * 0.62, h * 0.66, {
            fillStyle: '#362634',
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
      emissive: '#ff1228',
      emissiveMap: leftGlassTex,
      emissiveIntensity: 0.86,
      roughness: 0.16,
      metalness: 0.10
    });
    const rightGlassMat = new THREE.MeshStandardMaterial({
      map: rightGlassTex,
      emissive: '#a82c3e',
      emissiveMap: rightGlassTex,
      emissiveIntensity: 0.24,
      roughness: 0.16,
      metalness: 0.12
    });

    const leftHandrailMat = new THREE.MeshStandardMaterial({
      color: '#22080c',
      emissive: '#a80c1e',
      emissiveIntensity: 0.48,
      roughness: 0.14,
      metalness: 0.28
    });
    const rightHandrailMat = new THREE.MeshStandardMaterial({
      color: '#341618',
      emissive: '#64141c',
      emissiveIntensity: 0.24,
      roughness: 0.16,
      metalness: 0.24
    });
    const redRimLipMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(1.75, 0.16, 0.24),
      toneMapped: false
    });

    const buildEscalatorNewel = ({ anchorX, anchorZ, rotY, width, height, noseR, noseDir, isLeft }) => {
      const nGrp = new THREE.Group();
      nGrp.position.set(anchorX, floorY, anchorZ);
      nGrp.rotation.set(0, rotY, 0);

      // 1) True 3D extruded curved D-nose frosted glass panel (normalized planar UVs -> 100% crisp TGV graphic!)
      const gShape = buildBalustradeShape(THREE, width, height - 0.06, noseR - 0.04, noseDir);
      const gGeo = new THREE.ExtrudeGeometry(gShape, {
        depth: 0.036,
        bevelEnabled: false,
        curveSegments: 10
      });
      gGeo.translate(0, 0.04, -0.018);
      normalizePlanarUVs(gGeo, 0, width, 0.04, height - 0.02);
      const glassMat = isLeft ? leftGlassMat : rightGlassMat;
      addMesh(gGeo, [glassMat, brushedChromeMat], 0, 0, 0, 0, 0, 0, nGrp);

      // 2) True 3D swept glossy curved elastomer handrail loop wrapping top & curved nose
      const outerCurve = buildBalustradeRimCurve(THREE, width, height, noseR, noseDir, 0.0);
      addMesh(
        new THREE.TubeGeometry(outerCurve, 24, 0.052, 8, false),
        isLeft ? leftHandrailMat : rightHandrailMat,
        0,
        0,
        0,
        0,
        0,
        0,
        nGrp
      );

      // 3) True 3D swept brushed-chrome inner trim channel right beneath the handrail
      const chromeCurve = buildBalustradeRimCurve(THREE, width, height, noseR, noseDir, 0.054);
      addMesh(
        new THREE.TubeGeometry(chromeCurve, 20, 0.022, 6, false),
        isLeft ? crimsonChromeMat : brushedChromeMat,
        0,
        0,
        0,
        0,
        0,
        0,
        nGrp
      );

      // 4) Vivid crimson edge specular rim-highlight tube along the curved inner lip
      if (isLeft) {
        const rimCurve = buildBalustradeRimCurve(THREE, width, height, noseR, noseDir, 0.078);
        addMesh(new THREE.TubeGeometry(rimCurve, 18, 0.010, 6, false), redRimLipMat, 0, 0, 0.018, 0, 0, 0, nGrp);
      }

      // 5) Brushed stainless steel escalator deck skirt plinth & curved nose cap at base
      addMesh(new THREE.BoxGeometry(width - noseR * 0.35, 0.26, 0.14), stainlessSkirtMat, noseDir > 0 ? (width - noseR * 0.35) * 0.5 : width - (width - noseR * 0.35) * 0.5, 0.13, 0, 0, 0, 0, nGrp);
      addMesh(new THREE.CylinderGeometry(0.072, 0.072, 0.26, 12), stainlessSkirtMat, noseDir > 0 ? width - noseR * 0.32 : noseR * 0.32, 0.13, 0, 0, 0, 0, nGrp);

      group.add(nGrp);
      // Grounded AO contact shadow beneath balustrade plinth
      const midWorldX = anchorX + Math.cos(rotY) * (width * 0.5);
      const midWorldZ = anchorZ - Math.sin(rotY) * (width * 0.5);
      addContactShadow(midWorldX, midWorldZ, width + 0.3, 0.55);
    };

    // Left foreground curved TGV balustrade (nose at x ≈ -106.72, top y ≈ fy+1.38 -> sx=0..23%, sy=0..34%!)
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

    // Right foreground curved TGV balustrade (nose at x ≈ -105.05, top y ≈ fy+1.33 -> sx=63..100%, sy=0..31%!)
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

    // Brushed grooved steel escalator landing comb-plate deck between the balustrades & crimson threshold seam
    const combTex = makeCanvasTex(THREE, 256, 256, (g, w, h) => {
      g.fillStyle = '#38363a';
      g.fillRect(0, 0, w, h);
      for (let x = 0; x < w; x += 8) {
        g.fillStyle = x % 16 === 0 ? '#504e54' : '#242226';
        g.fillRect(x, 0, 4, h);
      }
      g.fillStyle = '#e01830';
      g.fillRect(0, 0, w, 12);
    }, { repeatX: 4, repeatY: 2 });
    const combMat = new THREE.MeshStandardMaterial({
      map: combTex,
      roughness: 0.30,
      metalness: 0.78
    });
    addMesh(new THREE.PlaneGeometry(3.2, 1.9), combMat, -105.85, floorY + 0.004, -14.55, -Math.PI / 2, 0, 0);
  }

  // ==========================================================================
  // 6. GLOSSY STRIPED DARK-GREY & WARM-BRONZE PLANK FLOOR CATCHING VIVID
  //    CRIMSON LIGHT STREAKS (y = fy + 0.036, zero Z-fighting!)
  // ==========================================================================
  {
    const flW = 18.0;
    const flD = 6.95;
    const flCenterX = -105.5;
    const flCenterZ = -16.02;

    // Alternating longitudinal dark-grey & warm-bronze plank bands running North-South (converging cleanly toward wall!)
    const stripeSpecs = [
      { w: 0.055, col: '#222022', gloss: 0.45 },
      { w: 0.058, col: '#4a3629', gloss: 0.85 },
      { w: 0.050, col: '#1f1d1f', gloss: 0.40 },
      { w: 0.062, col: '#5a4030', gloss: 0.92 },
      { w: 0.052, col: '#252326', gloss: 0.45 },
      { w: 0.064, col: '#5f4332', gloss: 0.96 },
      { w: 0.048, col: '#1e1c1e', gloss: 0.42 },
      { w: 0.066, col: '#664836', gloss: 1.00 }, // prime center warm-bronze reflection band!
      { w: 0.050, col: '#232124', gloss: 0.48 },
      { w: 0.066, col: '#614433', gloss: 0.96 }, // prime center warm-bronze reflection band!
      { w: 0.052, col: '#1e1c1f', gloss: 0.42 },
      { w: 0.064, col: '#543c2d', gloss: 0.88 },
      { w: 0.052, col: '#262428', gloss: 0.44 },
      { w: 0.062, col: '#4b3629', gloss: 0.78 },
      { w: 0.055, col: '#201e21', gloss: 0.38 },
      { w: 0.062, col: '#463327', gloss: 0.70 },
      { w: 0.082, col: '#1e1d20', gloss: 0.35 }
    ];

    const floorAlbedoTex = makeCanvasTex(THREE, 1024, 1024, (g, w, h) => {
      g.fillStyle = '#1f1d20';
      g.fillRect(0, 0, w, h);

      // Draw longitudinal alternating dark-grey & warm-bronze floor planks
      let curX = 0;
      for (let i = 0; i < stripeSpecs.length; i++) {
        const sp = stripeSpecs[i];
        const sw = sp.w * w;
        g.fillStyle = sp.col;
        g.fillRect(curX, 0, sw + 1, h);

        // Subtle polished stone/wood grain striations along plank length
        g.fillStyle = 'rgba(255, 240, 224, 0.035)';
        for (let k = 6; k < sw - 4; k += 10) {
          g.fillRect(curX + k, 0, 3, h);
        }
        // Subtle transverse plank tile seams
        g.fillStyle = 'rgba(10, 6, 8, 0.28)';
        for (let ty = (i % 2) * 110; ty < h; ty += 220) {
          g.fillRect(curX, ty, sw, 2);
        }
        // Crisp dark longitudinal plank divider seam
        g.fillStyle = 'rgba(8, 4, 6, 0.56)';
        g.fillRect(curX, 0, 2, h);

        // Per-plank anisotropic vivid crimson mirror-reflection streak right below TGV wall!
        // Note: on PlaneGeometry rotated -PI/2 around X, texture top (y=0) sits at wallZ (-Z)!
        const plankCenterU = (curX + sw * 0.5) / w;
        const distFromLogo = Math.abs(plankCenterU - 0.43);
        if (distFromLogo < 0.22) {
          const strength = Math.max(0, 1.0 - distFromLogo / 0.22) * sp.gloss;
          const streakGrad = g.createLinearGradient(0, 0, 0, h * 0.88);
          streakGrad.addColorStop(0.0, `rgba(255, 22, 38, ${(0.88 * strength).toFixed(3)})`);
          streakGrad.addColorStop(0.28, `rgba(242, 18, 36, ${(0.76 * strength).toFixed(3)})`);
          streakGrad.addColorStop(0.58, `rgba(210, 14, 30, ${(0.44 * strength).toFixed(3)})`);
          streakGrad.addColorStop(1.0, 'rgba(140, 8, 20, 0.0)');
          g.fillStyle = streakGrad;
          g.fillRect(curX + 2, 0, Math.max(1, sw - 3), h * 0.88);

          // Hot scarlet specular core gleam on the lighter warm-bronze planks
          if (sp.gloss > 0.85) {
            const coreG = g.createLinearGradient(0, 0, 0, h * 0.58);
            coreG.addColorStop(0.0, `rgba(255, 112, 92, ${(0.48 * strength).toFixed(3)})`);
            coreG.addColorStop(0.50, `rgba(255, 36, 46, ${(0.34 * strength).toFixed(3)})`);
            coreG.addColorStop(1.0, 'rgba(220, 16, 32, 0.0)');
            g.fillStyle = coreG;
            g.fillRect(curX + sw * 0.16, 0, sw * 0.68, h * 0.58);
          }
        }

        // Subtle warm-amber floor reflection streak on far-left under Maybank IMAX
        const distFromImax = Math.abs(plankCenterU - 0.19);
        if (distFromImax < 0.09) {
          const yStr = (1.0 - distFromImax / 0.09) * 0.42 * sp.gloss;
          const yg = g.createLinearGradient(0, 0, 0, h * 0.52);
          yg.addColorStop(0.0, `rgba(255, 212, 72, ${yStr.toFixed(3)})`);
          yg.addColorStop(1.0, 'rgba(220, 160, 40, 0.0)');
          g.fillStyle = yg;
          g.fillRect(curX + 2, 0, Math.max(1, sw - 3), h * 0.52);
        }

        curX += sw;
      }

      // Soft dark wall-base contact shadow line right along wallZ (y=0)
      const wallAo = g.createLinearGradient(0, 0, 0, 26);
      wallAo.addColorStop(0.0, 'rgba(10, 2, 4, 0.65)');
      wallAo.addColorStop(1.0, 'rgba(10, 2, 4, 0.0)');
      g.fillStyle = wallAo;
      g.fillRect(0, 0, w, 26);
    });

    const floorEmissiveTex = makeCanvasTex(THREE, 512, 512, (g, w, h) => {
      g.fillStyle = '#050304';
      g.fillRect(0, 0, w, h);
      let curX = 0;
      for (const sp of stripeSpecs) {
        const sw = sp.w * w;
        const u = (curX + sw * 0.5) / w;
        const dLogo = Math.abs(u - 0.43);
        if (dLogo < 0.21) {
          const s = Math.max(0, 1.0 - dLogo / 0.21) * sp.gloss;
          const sg = g.createLinearGradient(0, 0, 0, h * 0.82);
          sg.addColorStop(0.0, `rgba(255, 20, 38, ${(0.90 * s).toFixed(3)})`);
          sg.addColorStop(0.45, `rgba(218, 14, 32, ${(0.56 * s).toFixed(3)})`);
          sg.addColorStop(1.0, 'rgba(80, 4, 12, 0.0)');
          g.fillStyle = sg;
          g.fillRect(curX + 2, 0, Math.max(1, sw - 3), h * 0.82);
        }
        curX += sw;
      }
    });

    const foyerFloorMat = new THREE.MeshStandardMaterial({
      map: floorAlbedoTex,
      emissive: '#ffffff',
      emissiveMap: floorEmissiveTex,
      emissiveIntensity: 0.72,
      roughness: 0.12,
      metalness: 0.26
    });
    addMesh(new THREE.PlaneGeometry(flW, flD), foyerFloorMat, flCenterX, floorY, flCenterZ, -Math.PI / 2, 0, 0);
  }

  // ==========================================================================
  // 7. FAR-RIGHT FRAMING DETAILS (DARK ARCH PORTAL HEADER & MONSTERA FRONDS)
  // ==========================================================================
  {
    // Subtle dark architectural portal header beam peeking at far-right edge (exact photo framing!)
    addMesh(new THREE.BoxGeometry(1.4, 0.16, 0.22), darkCharcoalMat, -99.8, fy + 2.46, -17.85);
    addMesh(new THREE.BoxGeometry(0.18, 2.46, 0.22), darkCharcoalMat, -99.3, fy + 1.24, -17.85);

    // Sculpted dark-green tropical Monstera leaf frond cluster peeking organically at top-right edge!
    const monsteraTex = makeCanvasTex(THREE, 256, 256, (g, w, h) => {
      g.clearRect(0, 0, w, h);
      // Organic heart-shaped glossy dark-green Monstera deliciosa leaf
      const lg = g.createLinearGradient(20, 20, w - 20, h - 20);
      lg.addColorStop(0.0, '#4f7a2c');
      lg.addColorStop(0.50, '#365c1f');
      lg.addColorStop(1.0, '#1e3811');
      g.fillStyle = lg;
      g.beginPath();
      g.moveTo(w * 0.10, h * 0.52);
      g.bezierCurveTo(w * 0.18, h * 0.12, w * 0.72, h * 0.08, w * 0.92, h * 0.44);
      g.bezierCurveTo(w * 0.96, h * 0.78, w * 0.46, h * 0.94, w * 0.10, h * 0.52);
      g.closePath();
      g.fill();

      // Authentic fenestrated Monstera side notches punched cleanly via destination-out
      g.save();
      g.globalCompositeOperation = 'destination-out';
      for (const [nx, ny, rx, ry, ang] of [
        [0.42, 0.24, 0.14, 0.042, 0.45],
        [0.64, 0.28, 0.13, 0.038, 0.35],
        [0.46, 0.74, 0.14, 0.042, -0.45],
        [0.68, 0.72, 0.12, 0.036, -0.32]
      ]) {
        g.beginPath();
        g.ellipse(w * nx, h * ny, w * rx, h * ry, ang, 0, Math.PI * 2);
        g.fill();
      }
      g.restore();

      // Central midrib & subtle side veins
      g.strokeStyle = 'rgba(130, 178, 72, 0.65)';
      g.lineWidth = 4;
      g.beginPath();
      g.moveTo(w * 0.12, h * 0.52);
      g.quadraticCurveTo(w * 0.52, h * 0.48, w * 0.88, h * 0.46);
      g.stroke();
    });
    const monsteraMat = new THREE.MeshStandardMaterial({
      map: monsteraTex,
      alphaTest: 0.5,
      roughness: 0.42,
      metalness: 0.04,
      side: THREE.DoubleSide
    });
    const leafGeo = new THREE.PlaneGeometry(0.62, 0.44);
    addMesh(leafGeo, monsteraMat, -103.52, fy + 2.38, -15.48, 0.12, -0.25, -0.18);
    addMesh(leafGeo, monsteraMat, -103.32, fy + 2.18, -15.42, -0.08, -0.35, -0.38);
  }

  // ==========================================================================
  // 8. THEATRICAL CRIMSON ARCHITECTURAL LIGHTING RIG (FLOOR-4 GATED!)
  // ==========================================================================
  const addFoyerLight = (hex, intensity, distance, decay, x, y, z) => {
    const l = new THREE.PointLight(hex, intensity, distance, decay);
    l.position.set(x, y, z);
    l.userData.baseIntensity = intensity;
    group.add(l);
    foyerLights.push(l);
    return l;
  };

  // Intense crimson wall-washer casting real 3D specular highlights across flutes, bronze & striped floor
  addFoyerLight('#ff0a24', 18.0, 12.5, 1.52, logoCenterX, fy + 1.82, -18.52);
  // Upward theatrical red soffit & ceiling bounce light
  addFoyerLight('#ff1834', 14.5, 11.5, 1.55, -106.25, fy + 2.66, -17.35);
  // Fiery crimson bounce hitting foreground left curved escalator balustrade & chrome trim
  addFoyerLight('#ff1028', 10.0, 6.8, 1.62, -107.15, fy + 1.38, -16.10);
  // Warm golden-yellow glow spilling subtly from the backlit Maybank IMAX lightbox on the left
  addFoyerLight('#ffd848', 5.8, 5.2, 1.72, -110.85, fy + 1.82, -18.55);

  function onFloorChange(floorIdx) {
    const active = floorIdx === 4;
    for (let i = 0; i < foyerLights.length; i++) {
      foyerLights[i].visible = active;
    }
  }

  function update(_dt, elapsed) {
    const pulse = 1.0 + Math.sin(elapsed * 1.85) * 0.045;
    if (tgvHaloMat) {
      tgvHaloMat.emissiveIntensity = 1.72 * pulse;
    }
    for (let i = 0; i < foyerLights.length; i++) {
      const l = foyerLights[i];
      if (!l.visible) continue;
      const base = l.userData.baseIntensity || 10.0;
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
