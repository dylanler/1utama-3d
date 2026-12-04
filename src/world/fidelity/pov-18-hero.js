// ============================================================================
// POV-18 HERO MODULE — 3F OLD WING TGV CINEMAS MAYBANK IMAX NEON FOYER (R30)
// 100% 360-DEGREE COHESIVE REAL-MALL ARCHITECTURE (ZERO CORRIDOR BLOCKERS!):
//   - Zero mid-corridor walls, zero pitch-black enclosure boxes, zero dangling
//     plenum skirts, zero freestanding escalator stubs, zero exposed backfaces!
//   - 3F Old Wing North corridor (z = -20.0 .. -11.4) is 100% WIDE OPEN & WALKABLE.
//   - Flush 3D vertically fluted crimson-washed white cinema arrival facade
//     anchored solidly into the real 3F North wall (z = -21.62 .. -21.01) w/
//     finished brushed antique-bronze side return pilasters & baseboard.
//   - Monumental 3D extruded dark-crimson 'TGV Cinemas' script + 5 cascading
//     shooting stars + refined 'PAWAGAM' mounted proud off flutes w/ HDR pure
//     crimson backlit halos (all letters above y = fy + 1.48m).
//   - Flush West pier backlit yellow/black 'Maybank' + electric-blue 'IMAX'
//     lightbox (emissive <= 0.82) beside dark-red '3' (Cinema/Toilet) pilaster.
//   - Cohesive full-height overhead dark-bronze laser-cut geometric/floral
//     filigree ceiling coffer (y = fy + 4.68m) stepping smoothly into pure-
//     crimson-washed foyer soffit (y = fy + 4.80m) w/ pin downlights & sprinklers.
//   - Glossy dark obsidian-charcoal & antique-bronze striped foyer floor inlay
//     (y = fy + 0.036, zero Z-fighting) catching vivid crimson mirror streaks.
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
// AUTHENTIC TGV CALLIGRAPHIC BRAND PATHS (shared across 3D extrusions & halos)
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

// ============================================================================
// MAIN BUILD ENTRY — 100% OPEN, FLUSH-PERIMETER 3F OLD WING NORTH TGV FOYER
// ============================================================================
export function build(ctx) {
  const { THREE, group, FLOORS } = ctx;
  const fy = FLOORS && FLOORS[4] ? FLOORS[4].y : 24.0;
  const animatedObjects = [];
  const foyerLights = [];

  // Flush perimeter coordinates (real 3F North facade z=-21.62..-21.01, strictly behind player walkZ=-21.4 + r=0.42 -> -20.98!)
  const wallCenterX = -105.2;
  const wallW = 20.4; // x = -115.4 .. -95.0 (flush w/ full 3F cinema bay, 0 side blockers!)
  const wallBackZ = -21.38; // BoxGeometry depth 0.56 -> z = -21.66 .. -21.10 (solidly anchored into North mall wall!)
  const fluteCenterZ = -21.06; // Half-depth flutes project to z = -21.01 (0 walkable cells touched!)
  const logoCenterX = -105.4;
  const logoCenterY = fy + 2.66; // Cleanly elevated above 1.85m E-kiosks & 0.92m stanchions!
  const soffitY = fy + 4.80; // Flush 6cm beneath zone-oldwing-1f-3f ceiling (28.86) & real 3F slab (29.38)
  const laserCeilY = fy + 4.68; // Sleek 12cm recessed architectural coffer tray (4.68m open headroom!)
  const fasciaZ = -18.75;
  const floorY = fy + 0.036; // Cleanly above fy+0.028 legacy floor & fy+0.022 Reflectors (0 Z-fighting!)

  const addMesh = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, parent = group) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (rx !== 0 || ry !== 0 || rz !== 0) m.rotation.set(rx, ry, rz);
    m.castShadow = false;
    m.receiveShadow = false;
    parent.add(m);
    return m;
  };

  // Shared Architectural Trim Materials
  const darkCharcoalMat = new THREE.MeshStandardMaterial({
    color: '#181416',
    roughness: 0.44,
    metalness: 0.42
  });
  const darkBronzeTrimMat = new THREE.MeshStandardMaterial({
    color: '#2d221c',
    roughness: 0.30,
    metalness: 0.78
  });
  const mirrorChromeMat = new THREE.MeshStandardMaterial({
    color: '#e2e8f0',
    roughness: 0.10,
    metalness: 0.94,
    envMapIntensity: 1.45
  });

  // ==========================================================================
  // 1. FLUSH FULL-HEIGHT 3D VERTICALLY FLUTED WHITE CINEMA ARRIVAL WALL +
  //    BRUSHED ANTIQUE-BRONZE BASEBOARD & FINISHED SIDE RETURN PILASTERS
  //    (Solid architectural depth z = -21.66..-21.01 -> ZERO backfaces / gaps!)
  // ==========================================================================
  {
    const wallH = 4.78;
    const logoU = (logoCenterX - (wallCenterX - wallW * 0.5)) / wallW; // ~0.49
    const imaxU = (-112.4 - (wallCenterX - wallW * 0.5)) / wallW; // ~0.147

    const wallBackTex = makeCanvasTex(THREE, 1024, 512, (g, w, h) => {
      const bg = g.createLinearGradient(0, 0, w, 0);
      bg.addColorStop(0.0, '#4a453f');
      bg.addColorStop(0.22, '#625659');
      bg.addColorStop(0.49, '#764850');
      bg.addColorStop(0.75, '#4c4448');
      bg.addColorStop(1.0, '#2d282b');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);

      // Pure saturated theatrical crimson wash centered behind TGV Cinemas
      const cx = w * logoU;
      const cy = h * 0.44;
      const r1 = g.createRadialGradient(cx, cy, 18, cx, cy, w * 0.33);
      r1.addColorStop(0.0, 'rgba(235, 0, 26, 0.96)');
      r1.addColorStop(0.36, 'rgba(196, 0, 24, 0.80)');
      r1.addColorStop(0.68, 'rgba(128, 0, 18, 0.36)');
      r1.addColorStop(1.0, 'rgba(70, 0, 12, 0.0)');
      g.fillStyle = r1;
      g.fillRect(0, 0, w, h);

      // Subtle warm yellow spill on West pier around Maybank IMAX
      const y1 = g.createRadialGradient(w * imaxU, h * 0.48, 8, w * imaxU, h * 0.48, w * 0.14);
      y1.addColorStop(0.0, 'rgba(245, 208, 62, 0.48)');
      y1.addColorStop(0.55, 'rgba(200, 155, 36, 0.16)');
      y1.addColorStop(1.0, 'rgba(160, 120, 24, 0.0)');
      g.fillStyle = y1;
      g.fillRect(0, 0, w, h);

      // Vertical shadow AO at soffit & baseboard junctions
      const vAo = g.createLinearGradient(0, 0, 0, h);
      vAo.addColorStop(0.0, 'rgba(10, 2, 5, 0.62)');
      vAo.addColorStop(0.14, 'rgba(10, 2, 5, 0.0)');
      vAo.addColorStop(0.86, 'rgba(10, 2, 5, 0.0)');
      vAo.addColorStop(1.0, 'rgba(8, 2, 4, 0.72)');
      g.fillStyle = vAo;
      g.fillRect(0, 0, w, h);

      for (let x = 0; x < w; x += 12) {
        g.fillStyle = 'rgba(10, 2, 4, 0.42)';
        g.fillRect(x, 0, 3, h);
        g.fillStyle = 'rgba(255, 232, 236, 0.08)';
        g.fillRect(x + 4, 0, 4, h);
      }
    });

    const wallBackEmissiveTex = makeCanvasTex(THREE, 512, 256, (g, w, h) => {
      g.fillStyle = '#030102';
      g.fillRect(0, 0, w, h);
      const rg = g.createRadialGradient(w * logoU, h * 0.44, 10, w * logoU, h * 0.44, w * 0.28);
      rg.addColorStop(0.0, '#ff001e');
      rg.addColorStop(0.38, '#b80018');
      rg.addColorStop(0.74, '#3c000c');
      rg.addColorStop(1.0, '#040102');
      g.fillStyle = rg;
      g.fillRect(0, 0, w, h);
      const yg = g.createRadialGradient(w * imaxU, h * 0.48, 4, w * imaxU, h * 0.48, w * 0.11);
      yg.addColorStop(0.0, '#a8801c');
      yg.addColorStop(1.0, 'rgba(0,0,0,0)');
      g.fillStyle = yg;
      g.fillRect(0, 0, w, h);
    });

    const wallBackMat = new THREE.MeshStandardMaterial({
      map: wallBackTex,
      emissive: '#ffffff',
      emissiveMap: wallBackEmissiveTex,
      emissiveIntensity: 0.74,
      roughness: 0.46,
      metalness: 0.04
    });

    // Solid architectural boxed facade anchored cleanly into North mall wall (finished bronze sides on West & East!)
    addMesh(
      new THREE.BoxGeometry(wallW, wallH, 0.56),
      [darkBronzeTrimMat, darkBronzeTrimMat, darkBronzeTrimMat, darkBronzeTrimMat, wallBackMat, darkBronzeTrimMat],
      wallCenterX,
      fy + wallH * 0.5,
      wallBackZ
    );

    // Finished architectural brushed dark-bronze vertical side framing pilasters capping West & East ends cleanly
    for (const px of [wallCenterX - wallW * 0.5 - 0.12, wallCenterX + wallW * 0.5 + 0.12]) {
      addMesh(new THREE.BoxGeometry(0.24, wallH + 0.04, 0.64), darkBronzeTrimMat, px, fy + wallH * 0.5, wallBackZ + 0.02);
    }

    // True 3D Vertically Fluted White Architectural Wall Ribs (84 crisp semi-cylindrical reeds across full 4.38m height!)
    const fluteVertTex = makeCanvasTex(THREE, 64, 256, (g, w, h) => {
      const vg = g.createLinearGradient(0, 0, 0, h);
      vg.addColorStop(0.0, '#6c6468');
      vg.addColorStop(0.14, '#c4bcbf');
      vg.addColorStop(0.46, '#eae4e6');
      vg.addColorStop(0.86, '#b4acb0');
      vg.addColorStop(1.0, '#50484c');
      g.fillStyle = vg;
      g.fillRect(0, 0, w, h);

      const hg = g.createLinearGradient(0, 0, w, 0);
      hg.addColorStop(0.0, 'rgba(8, 1, 4, 0.56)');
      hg.addColorStop(0.24, 'rgba(255, 245, 248, 0.16)');
      hg.addColorStop(0.50, 'rgba(255, 255, 255, 0.24)');
      hg.addColorStop(0.76, 'rgba(180, 160, 168, 0.04)');
      hg.addColorStop(1.0, 'rgba(6, 1, 3, 0.62)');
      g.fillStyle = hg;
      g.fillRect(0, 0, w, h);
    });

    const fluteZoneMats = {
      core: new THREE.MeshStandardMaterial({
        color: '#b89aa0',
        map: fluteVertTex,
        emissive: '#ef001c',
        emissiveMap: fluteVertTex,
        emissiveIntensity: 0.76,
        roughness: 0.38,
        metalness: 0.04
      }),
      mid: new THREE.MeshStandardMaterial({
        color: '#9c8a8f',
        map: fluteVertTex,
        emissive: '#b80018',
        emissiveMap: fluteVertTex,
        emissiveIntensity: 0.42,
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
      dimRight: new THREE.MeshStandardMaterial({
        color: '#4c464a',
        map: fluteVertTex,
        emissive: '#220006',
        emissiveMap: fluteVertTex,
        emissiveIntensity: 0.05,
        roughness: 0.50,
        metalness: 0.05
      }),
      leftYellow: new THREE.MeshStandardMaterial({
        color: '#969080',
        map: fluteVertTex,
        emissive: '#9e7a18',
        emissiveMap: fluteVertTex,
        emissiveIntensity: 0.20,
        roughness: 0.42,
        metalness: 0.04
      })
    };

    const fluteH = 4.40;
    const fluteGeo = new THREE.CylinderGeometry(0.095, 0.095, fluteH, 8, 1, true);
    fluteGeo.scale(1.0, 1.0, 0.52); // Front edge cleanly at z = -21.01 (strictly behind walkZ collision line!)

    for (let fx = -115.16; fx <= -95.24; fx += 0.24) {
      const dLogo = Math.abs(fx - logoCenterX);
      let mat;
      if (fx < -110.6) mat = fluteZoneMats.leftYellow;
      else if (dLogo < 2.65) mat = fluteZoneMats.core;
      else if (dLogo < 4.35) mat = fluteZoneMats.mid;
      else if (dLogo < 6.05) mat = fluteZoneMats.soft;
      else mat = fluteZoneMats.dimRight;
      addMesh(fluteGeo, mat, fx, fy + 0.38 + fluteH * 0.5, fluteCenterZ);
    }

    // Dark Brushed Antique-Bronze Architectural Baseboard flush along wall bottom (z = -21.05)
    const bronzeBaseTex = makeCanvasTex(THREE, 1024, 128, (g, w, h) => {
      const bg = g.createLinearGradient(0, 0, w, 0);
      bg.addColorStop(0.0, '#1e1611');
      bg.addColorStop(0.24, '#2d2018');
      bg.addColorStop(0.49, '#3e271c');
      bg.addColorStop(0.74, '#2b1f18');
      bg.addColorStop(1.0, '#16110e');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);

      const cr = g.createRadialGradient(w * logoU, h * 0.48, 10, w * logoU, h * 0.48, w * 0.24);
      cr.addColorStop(0.0, 'rgba(210, 14, 28, 0.46)');
      cr.addColorStop(0.55, 'rgba(130, 8, 18, 0.18)');
      cr.addColorStop(1.0, 'rgba(60, 4, 8, 0.0)');
      g.fillStyle = cr;
      g.fillRect(0, 0, w, h);

      for (const sx of [0.30, 0.44, 0.52, 0.60, 0.68]) {
        const sg = g.createLinearGradient(w * sx - 18, 0, w * sx + 18, 0);
        sg.addColorStop(0.0, 'rgba(255, 224, 190, 0.0)');
        sg.addColorStop(0.5, 'rgba(255, 212, 178, 0.16)');
        sg.addColorStop(1.0, 'rgba(255, 224, 190, 0.0)');
        g.fillStyle = sg;
        g.fillRect(w * sx - 18, 8, 36, h - 16);
      }

      g.fillStyle = 'rgba(255, 225, 192, 0.05)';
      for (let y = 4; y < h; y += 5) g.fillRect(0, y, w, 1);
      g.fillStyle = 'rgba(220, 176, 138, 0.18)';
      g.fillRect(0, 5, w, 3);
      g.fillStyle = 'rgba(6, 2, 2, 0.62)';
      g.fillRect(0, h - 12, w, 12);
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
    addMesh(new THREE.BoxGeometry(wallW, 0.34, 0.14), bronzeBaseMat, wallCenterX, fy + 0.036 + 0.17, -21.08);
    addMesh(new THREE.BoxGeometry(wallW, 0.026, 0.15), darkCharcoalMat, wallCenterX, fy + 0.382, -21.08);

    // Subtle Beveled Architectural Ceiling Bulkhead Rib on Right (strictly overhead y >= fy + 4.34m!)
    const bulkheadSideTex = makeCanvasTex(THREE, 256, 256, (g, w, h) => {
      const bg = g.createLinearGradient(0, h, w, 0);
      bg.addColorStop(0.0, '#b8283c');
      bg.addColorStop(0.45, '#7c323e');
      bg.addColorStop(0.85, '#463238');
      bg.addColorStop(1.0, '#2a2226');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);
    });
    const beamSideMat = new THREE.MeshStandardMaterial({
      map: bulkheadSideTex,
      emissive: '#b8001a',
      emissiveMap: bulkheadSideTex,
      emissiveIntensity: 0.30,
      roughness: 0.54,
      metalness: 0.04
    });
    const beamShape = new THREE.Shape();
    beamShape.moveTo(0, 0);
    beamShape.lineTo(1.25, 0.36);
    beamShape.lineTo(1.25, 0.44);
    beamShape.lineTo(0, 0.44);
    beamShape.closePath();
    const beamGeo = new THREE.ExtrudeGeometry(beamShape, {
      depth: 0.32,
      bevelEnabled: true,
      bevelThickness: 0.016,
      bevelSize: 0.014,
      bevelSegments: 2
    });
    normalizePlanarUVs(beamGeo, -0.02, 1.27, -0.02, 0.46);
    const beamMesh = new THREE.Mesh(beamGeo, [beamSideMat, darkBronzeTrimMat]);
    beamMesh.rotation.set(0, -Math.PI / 2, 0);
    beamMesh.position.set(-100.6, fy + 4.36, -21.12);
    beamMesh.castShadow = false;
    beamMesh.receiveShadow = false;
    group.add(beamMesh);
  }

  // ==========================================================================
  // 2. MONUMENTAL 3D EXTRUDED DARK-CRIMSON 'TGV Cinemas' + 5 CASCADING STARS
  //    + 'PAWAGAM' FLUSH ON NORTH FACADE (z = -20.96, y = fy + 1.46 .. +3.86)
  // ==========================================================================
  let tgvHaloMat = null;
  {
    const logoW = 6.20;
    const logoH = 2.48;
    const fluteFrontZ = -21.01;
    const letterZ = fluteFrontZ + 0.082; // ~8.2cm proud of flutes, strictly above y = fy + 1.48m!

    const haloW = 8.80;
    const haloH = 3.85;
    const haloTex = makeCanvasTex(THREE, 1024, 512, (g, w, h) => {
      g.clearRect(0, 0, w, h);

      const aura = g.createRadialGradient(w * 0.48, h * 0.50, 18, w * 0.48, h * 0.50, w * 0.46);
      aura.addColorStop(0.0, 'rgba(235, 0, 24, 0.48)');
      aura.addColorStop(0.38, 'rgba(195, 0, 22, 0.34)');
      aura.addColorStop(0.72, 'rgba(130, 0, 16, 0.14)');
      aura.addColorStop(1.0, 'rgba(80, 0, 10, 0.0)');
      g.fillStyle = aura;
      g.fillRect(0, 0, w, h);

      const bw = w * (logoW / haloW);
      const bh = h * (logoH / haloH);
      const ox = (w - bw) * 0.5;
      const oy = (h - bh) * 0.5;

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
    const neonBackShellMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(2.4, 0.06, 0.14),
      toneMapped: false
    });

    const tgvShapes = createTgv3DShapes(THREE, logoW, logoH);
    const letterExtrudeOpts = {
      depth: 0.052,
      bevelEnabled: true,
      bevelThickness: 0.009,
      bevelSize: 0.007,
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

    const pinGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.09, 6);
    for (const st of tgvShapes.stars) {
      const sBackGeo = new THREE.ExtrudeGeometry(st.shape, backShellOpts);
      addMesh(sBackGeo, neonBackShellMat, logoCenterX, logoCenterY, letterZ - 0.022);
      const sFrontGeo = new THREE.ExtrudeGeometry(st.shape, letterExtrudeOpts);
      addMesh(sFrontGeo, [darkCrimsonFrontMat, darkCrimsonSideMat], logoCenterX, logoCenterY, letterZ);
      addMesh(pinGeo, darkBronzeTrimMat, logoCenterX + st.cx, logoCenterY + st.cy, fluteFrontZ + 0.044, Math.PI / 2, 0, 0);
    }

    const standoffOffsets = [
      [-2.28, 0.42], [-1.75, 0.72], [-2.28, -0.22], [-1.62, -0.06],
      [-0.95, -0.26], [-0.24, 0.18], [0.28, 0.44],
      [-0.95, -0.82], [0.20, -0.82], [1.55, -0.82], [2.42, -0.82]
    ];
    for (const [ox, oy] of standoffOffsets) {
      addMesh(pinGeo, darkBronzeTrimMat, logoCenterX + ox, logoCenterY + oy, fluteFrontZ + 0.044, Math.PI / 2, 0, 0);
    }

    // Razor-sharp 3D extruded "Cinemas" & slender "PAWAGAM"
    const textFrontTex = makeCanvasTex(THREE, 1024, 512, (g, w, h) => {
      g.clearRect(0, 0, w, h);
      g.textAlign = 'left';
      g.textBaseline = 'alphabetic';
      const cSize = Math.round(h * 0.252);
      g.font = `400 ${cSize}px "Plus Jakarta Sans", "Montserrat", "Segoe UI", Arial, sans-serif`;
      g.fillStyle = '#36040a';
      g.fillText('Cinemas', w * 0.312, h * (1.0 - 0.088), w * 0.62);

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
      addMesh(textPlaneGeo, textSideSliceMat, logoCenterX, logoCenterY, letterZ + s * 0.015);
    }
    addMesh(textPlaneGeo, textFrontFaceMat, logoCenterX, logoCenterY, letterZ + 0.050);
  }

  // ==========================================================================
  // 3. COHESIVE FULL-HEIGHT OVERHEAD LASER-CUT FILIGREE CEILING COFFER
  //    (y = fy + 4.68m) STEPPING INTO SMOOTH CRIMSON-WASHED SOFFIT (y = fy + 4.80m)
  //    Flush beneath real 3F Old Wing ceiling — ZERO dangling dark box!
  // ==========================================================================
  {
    const ceilW = 21.0; // x = -115.7 .. -94.7
    const ceilCenterX = -105.2;

    // 3A. Smooth Crimson-Washed Foyer Soffit (z = -21.55 .. -18.75, y = fy + 4.80m)
    const soffitDepth = 2.80;
    const soffitZ = -20.15;
    const soffitAlbedoTex = makeCanvasTex(THREE, 1024, 512, (g, w, h) => {
      const base = g.createLinearGradient(0, 0, w, 0);
      base.addColorStop(0.0, '#6a625e');
      base.addColorStop(0.24, '#84767a');
      base.addColorStop(0.49, '#8c7278');
      base.addColorStop(0.76, '#62565a');
      base.addColorStop(1.0, '#443d40');
      g.fillStyle = base;
      g.fillRect(0, 0, w, h);

      // Pure saturated crimson ceiling wash directly above TGV logo (canvas bottom y=h maps to North wallZ!)
      const cr1 = g.createRadialGradient(w * 0.49, h * 0.86, 14, w * 0.49, h * 0.64, w * 0.42);
      cr1.addColorStop(0.0, 'rgba(255, 0, 26, 0.96)');
      cr1.addColorStop(0.32, 'rgba(220, 0, 28, 0.82)');
      cr1.addColorStop(0.62, 'rgba(155, 10, 30, 0.44)');
      cr1.addColorStop(1.0, 'rgba(56, 8, 18, 0.0)');
      g.fillStyle = cr1;
      g.fillRect(0, 0, w, h);

      // Subtle warm yellow glow on far-left corner over Maybank IMAX
      const yl = g.createRadialGradient(w * 0.15, h * 0.84, 8, w * 0.16, h * 0.72, w * 0.16);
      yl.addColorStop(0.0, 'rgba(240, 204, 68, 0.42)');
      yl.addColorStop(0.55, 'rgba(195, 154, 48, 0.14)');
      yl.addColorStop(1.0, 'rgba(150, 110, 30, 0.0)');
      g.fillStyle = yl;
      g.fillRect(0, 0, w, h);
    });

    const soffitEmissiveTex = makeCanvasTex(THREE, 512, 256, (g, w, h) => {
      g.fillStyle = '#070305';
      g.fillRect(0, 0, w, h);
      const rg = g.createRadialGradient(w * 0.49, h * 0.84, 12, w * 0.49, h * 0.62, w * 0.40);
      rg.addColorStop(0.0, '#ff001e');
      rg.addColorStop(0.34, '#c4001c');
      rg.addColorStop(0.68, '#520614');
      rg.addColorStop(1.0, '#080305');
      g.fillStyle = rg;
      g.fillRect(0, 0, w, h);
    });

    const soffitMat = new THREE.MeshStandardMaterial({
      map: soffitAlbedoTex,
      emissive: '#ffffff',
      emissiveMap: soffitEmissiveTex,
      emissiveIntensity: 0.72,
      roughness: 0.62,
      metalness: 0.02
    });
    addMesh(new THREE.PlaneGeometry(ceilW, soffitDepth), soffitMat, ceilCenterX, soffitY, soffitZ, Math.PI / 2, 0, 0);

    // Tiny crisp recessed HDR pin downlights & chrome sprinklers along smooth soffit
    const pinBezelGeo = new THREE.CylinderGeometry(0.044, 0.048, 0.012, 12);
    const pinCoreGeo = new THREE.CylinderGeometry(0.032, 0.032, 0.014, 12);
    const pinBezelMat = new THREE.MeshStandardMaterial({ color: '#383034', roughness: 0.35, metalness: 0.6 });
    const pinCoreMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(2.6, 2.5, 2.4),
      toneMapped: false
    });
    for (const [px, pz] of [
      [-111.4, -20.1],
      [-107.6, -19.9],
      [-103.2, -19.9],
      [-98.6, -20.1]
    ]) {
      addMesh(pinBezelGeo, pinBezelMat, px, soffitY - 0.005, pz);
      addMesh(pinCoreGeo, pinCoreMat, px, soffitY - 0.007, pz);
    }

    const sprStemGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.046, 6);
    const sprCapGeo = new THREE.CylinderGeometry(0.018, 0.014, 0.008, 8);
    for (const [sx, sz] of [
      [-109.2, -19.5],
      [-105.4, -19.5],
      [-101.4, -19.5]
    ]) {
      addMesh(sprStemGeo, mirrorChromeMat, sx, soffitY - 0.024, sz);
      addMesh(sprCapGeo, mirrorChromeMat, sx, soffitY - 0.048, sz);
    }

    // 3B. Fine Intricate Dark-Bronze Laser-Cut Geometric/Floral Filigree Ceiling Coffer
    //     Spans z = -18.75 .. -11.45 at y = fy + 4.68m, cleanly framed by slim 14cm dark-bronze architectural coffer trim!
    const laserDepth = 7.30;
    const laserCenterZ = fasciaZ + laserDepth * 0.5; // -15.10

    // Pitch-dark recessed ceiling plenum 11cm above the laser-cut filigree screen
    const laserPlenumMat = new THREE.MeshBasicMaterial({ color: '#060405' });
    addMesh(new THREE.PlaneGeometry(ceilW, laserDepth), laserPlenumMat, ceilCenterX, laserCeilY + 0.11, laserCenterZ, Math.PI / 2, 0, 0);

    // Slim 14cm brushed dark-bronze 4-sided architectural coffer cornice framing ALL edges cleanly (360° finished!)
    addMesh(new THREE.BoxGeometry(ceilW + 0.16, 0.14, 0.14), darkBronzeTrimMat, ceilCenterX, fy + 4.74, fasciaZ);
    addMesh(new THREE.BoxGeometry(ceilW + 0.16, 0.14, 0.14), darkBronzeTrimMat, ceilCenterX, fy + 4.74, -11.45);
    addMesh(new THREE.BoxGeometry(0.14, 0.14, laserDepth + 0.14), darkBronzeTrimMat, ceilCenterX - ceilW * 0.5, fy + 4.74, laserCenterZ);
    addMesh(new THREE.BoxGeometry(0.14, 0.14, laserDepth + 0.14), darkBronzeTrimMat, ceilCenterX + ceilW * 0.5, fy + 4.74, laserCenterZ);

    const makeFiligreePanelTex = (baseHex, highlightHex, crimsonTintAlpha) =>
      makeCanvasTex(
        THREE,
        1024,
        1024,
        (g, w, h) => {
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

          // CRITICAL: Explicit opaque '#000000' fillStyle so destination-out punches TRUE 0-alpha filigree holes!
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

              g.beginPath();
              g.arc(cx, cy, R * 0.13, 0, Math.PI * 2);
              g.fill();
            }
          }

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

          g.strokeStyle = '#120d0e';
          g.lineWidth = 14;
          g.strokeRect(7, 7, w - 14, h - 14);
          g.strokeStyle = 'rgba(220, 175, 160, 0.18)';
          g.lineWidth = 3;
          g.strokeRect(24, 24, w - 48, h - 48);
        },
        { repeatX: 4, repeatY: 4, clamp: false }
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

    // Left (7.0m), Center crimson-kissed (7.0m), Right (7.0m) modular filigree coffer strips
    addMesh(new THREE.PlaneGeometry(7.0, laserDepth), laserSideMat, -112.2, laserCeilY, laserCenterZ, Math.PI / 2, 0, 0);
    addMesh(new THREE.PlaneGeometry(7.0, laserDepth), laserCenterMat, -105.2, laserCeilY, laserCenterZ, Math.PI / 2, 0, 0);
    addMesh(new THREE.PlaneGeometry(7.0, laserDepth), laserSideMat, -98.2, laserCeilY, laserCenterZ, Math.PI / 2, 0, 0);
  }

  // ==========================================================================
  // 4. FLUSH WEST CINEMA PIER: BACKLIT YELLOW-AND-BLACK 'Maybank IMAX' LIGHTBOX
  //    (emissive <= 0.82) + DARK-RED '3' (Cinema/Toilet) ARCHITECTURAL PILASTER
  // ==========================================================================
  {
    // 4A. Flush 'Maybank IMAX' Lightbox cleanly cladding West cinema pier (z = -21.02, zero corridor protrusion!)
    const imaxW = 3.48;
    const imaxH = 1.44;
    const imaxX = -112.40;
    const imaxY = fy + 2.48;
    const imaxZ = -21.04;

    const imaxTex = makeCanvasTex(THREE, 1024, 512, (g, w, h) => {
      const splitY = Math.round(h * 0.56);

      const yg = g.createLinearGradient(0, 0, 0, splitY);
      yg.addColorStop(0.0, '#fff48a');
      yg.addColorStop(0.48, '#fde047');
      yg.addColorStop(1.0, '#f5c410');
      g.fillStyle = yg;
      g.fillRect(0, 0, w, splitY);

      g.strokeStyle = 'rgba(180, 120, 0, 0.20)';
      g.lineWidth = 8;
      g.strokeRect(4, 4, w - 8, splitY - 8);

      const tx = 112;
      const ty = splitY * 0.50;
      g.fillStyle = '#08080a';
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
      g.fillStyle = '#08080a';
      g.fillRect(tx - 21, ty - 9, 16, 8);
      g.fillRect(tx + 5, ty - 9, 16, 8);
      g.beginPath();
      g.moveTo(tx - 10, ty + 7);
      g.lineTo(tx + 10, ty + 7);
      g.lineTo(tx, ty + 22);
      g.closePath();
      g.fill();

      g.fillStyle = '#050507';
      g.textAlign = 'left';
      g.textBaseline = 'middle';
      g.font = '900 124px "Plus Jakarta Sans", "Montserrat", Arial, sans-serif';
      g.fillText('Maybank', 188, splitY * 0.52, w - 230);

      g.fillStyle = '#0a0b10';
      g.fillRect(0, splitY - 3, w, 10);

      const bg = g.createLinearGradient(0, splitY, 0, h);
      bg.addColorStop(0.0, '#082046');
      bg.addColorStop(0.50, '#0e3678');
      bg.addColorStop(1.0, '#061530');
      g.fillStyle = bg;
      g.fillRect(0, splitY + 7, w, h - splitY - 7);

      const aura = g.createRadialGradient(w * 0.50, splitY + (h - splitY) * 0.52, 14, w * 0.50, splitY + (h - splitY) * 0.52, w * 0.42);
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
      g.font = '900 132px "Montserrat", "Inter", Arial, sans-serif';
      g.fillText('I M A X', w * 0.50, splitY + (h - splitY) * 0.54, w - 120);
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

    addMesh(new THREE.BoxGeometry(imaxW + 0.08, imaxH + 0.08, 0.28), darkBronzeTrimMat, imaxX, imaxY, imaxZ);
    addMesh(new THREE.PlaneGeometry(imaxW, imaxH), imaxFaceMat, imaxX, imaxY, imaxZ + 0.144);

    // 4B. Dark-Red Architectural '3' (Cinema / Toilet) Marker Pilaster flush beside Maybank IMAX
    //     Cleanly upgrades legacy lvl3Pillar at (-110.2, -20.55), strictly inside 3f-tgv-ekiosks footprint (0 corridor obstruction!)
    const totemX = -110.20;
    const totemZ = -20.55;
    const totemW = 0.66;
    const totemH = 2.86;
    const totemD = 0.46;

    const totemTex = makeCanvasTex(THREE, 256, 512, (g, w, h) => {
      const bg = g.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0.0, '#64151b');
      bg.addColorStop(0.45, '#4c1015');
      bg.addColorStop(1.0, '#32090c');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);

      g.strokeStyle = 'rgba(218, 178, 136, 0.36)';
      g.lineWidth = 4;
      g.strokeRect(8, 8, w - 16, h - 16);

      g.fillStyle = '#ede0d2';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '700 142px "Plus Jakarta Sans", "Montserrat", Arial, sans-serif';
      g.fillText('3', w * 0.5, 112);

      g.fillStyle = 'rgba(225, 188, 152, 0.55)';
      g.fillRect(42, 188, w - 84, 3);

      g.fillStyle = '#e8d8ca';
      g.font = '600 34px "Plus Jakarta Sans", Arial, sans-serif';
      g.fillText('Cinema', w * 0.5, 228);
      g.fillText('Toilet', w * 0.5, 272);

      g.fillStyle = '#d4b8a6';
      g.fillRect(w * 0.5 - 38, 308, 30, 20);
      g.fillStyle = '#4c1015';
      g.fillRect(w * 0.5 - 34, 312, 22, 12);
      g.fillStyle = '#d4b8a6';
      g.beginPath();
      g.arc(w * 0.5 + 14, 312, 4, 0, Math.PI * 2);
      g.arc(w * 0.5 + 30, 312, 4, 0, Math.PI * 2);
      g.fill();
      g.fillRect(w * 0.5 + 10, 318, 8, 12);
      g.fillRect(w * 0.5 + 26, 318, 8, 12);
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
      emissiveIntensity: 0.14,
      roughness: 0.36,
      metalness: 0.24
    });

    addMesh(new THREE.BoxGeometry(totemW + 0.04, 0.08, totemD + 0.04), darkBronzeTrimMat, totemX, floorY + 0.04, totemZ);
    addMesh(
      new THREE.BoxGeometry(totemW, totemH, totemD),
      [totemSideMat, totemSideMat, darkBronzeTrimMat, darkBronzeTrimMat, totemFaceMat, totemSideMat],
      totemX,
      floorY + 0.08 + totemH * 0.5,
      totemZ
    );
  }

  // ==========================================================================
  // 5. GLOSSY DARK OBSIDIAN-CHARCOAL & ANTIQUE-BRONZE STRIPED FOYER FLOOR
  //    (y = fy + 0.036, spanning full open corridor z = -21.25 .. -11.45)
  // ==========================================================================
  {
    const flW = 21.0;
    const flD = 9.80;
    const flCenterX = -105.2;
    const flCenterZ = -16.35;

    const stripeSpecs = [
      { w: 0.055, col: '#141316', gloss: 0.36 },
      { w: 0.058, col: '#281d16', gloss: 0.78 },
      { w: 0.050, col: '#111013', gloss: 0.34 },
      { w: 0.062, col: '#30221a', gloss: 0.86 },
      { w: 0.052, col: '#151417', gloss: 0.38 },
      { w: 0.064, col: '#36261c', gloss: 0.94 },
      { w: 0.048, col: '#100f12', gloss: 0.36 },
      { w: 0.066, col: '#3b291e', gloss: 1.00 },
      { w: 0.050, col: '#141316', gloss: 0.42 },
      { w: 0.066, col: '#36261c', gloss: 0.96 },
      { w: 0.052, col: '#111013', gloss: 0.36 },
      { w: 0.064, col: '#2e2018', gloss: 0.84 },
      { w: 0.052, col: '#151418', gloss: 0.38 },
      { w: 0.062, col: '#281d16', gloss: 0.72 },
      { w: 0.055, col: '#121114', gloss: 0.34 },
      { w: 0.062, col: '#241a15', gloss: 0.64 },
      { w: 0.082, col: '#111013', gloss: 0.32 }
    ];

    const floorAlbedoTex = makeCanvasTex(THREE, 1024, 1024, (g, w, h) => {
      g.fillStyle = '#111013';
      g.fillRect(0, 0, w, h);

      let curX = 0;
      for (let i = 0; i < stripeSpecs.length; i++) {
        const sp = stripeSpecs[i];
        const sw = sp.w * w;
        g.fillStyle = sp.col;
        g.fillRect(curX, 0, sw + 1, h);

        g.fillStyle = 'rgba(255, 224, 200, 0.025)';
        for (let k = 6; k < sw - 4; k += 10) g.fillRect(curX + k, 0, 3, h);
        g.fillStyle = 'rgba(4, 2, 3, 0.42)';
        for (let ty = (i % 2) * 110; ty < h; ty += 220) g.fillRect(curX, ty, sw, 2);
        g.fillStyle = 'rgba(4, 1, 2, 0.74)';
        g.fillRect(curX, 0, 3, h);

        // Vivid pure-crimson mirror-reflection streaks directly below TGV Cinemas wall!
        const plankCenterU = (curX + sw * 0.5) / w;
        const distFromLogo = Math.abs(plankCenterU - 0.49);
        if (distFromLogo < 0.24) {
          const strength = Math.max(0, 1.0 - distFromLogo / 0.24) * sp.gloss;
          const streakGrad = g.createLinearGradient(0, 0, 0, h * 0.85);
          streakGrad.addColorStop(0.0, `rgba(255, 0, 24, ${(0.88 * strength).toFixed(3)})`);
          streakGrad.addColorStop(0.32, `rgba(218, 0, 22, ${(0.68 * strength).toFixed(3)})`);
          streakGrad.addColorStop(0.64, `rgba(148, 0, 18, ${(0.34 * strength).toFixed(3)})`);
          streakGrad.addColorStop(1.0, 'rgba(80, 0, 10, 0.0)');
          g.fillStyle = streakGrad;
          g.fillRect(curX + 3, 0, Math.max(1, sw - 4), h * 0.85);
        }

        // Subtle warm golden-yellow floor reflection glint under West Maybank IMAX pier
        const distFromImax = Math.abs(plankCenterU - 0.16);
        if (distFromImax < 0.09) {
          const yStr = (1.0 - distFromImax / 0.09) * 0.34 * sp.gloss;
          const yg = g.createLinearGradient(0, 0, 0, h * 0.44);
          yg.addColorStop(0.0, `rgba(240, 192, 48, ${yStr.toFixed(3)})`);
          yg.addColorStop(1.0, 'rgba(180, 128, 24, 0.0)');
          g.fillStyle = yg;
          g.fillRect(curX + 3, 0, Math.max(1, sw - 4), h * 0.44);
        }

        curX += sw;
      }

      // Soft dark wall-base AO seam at North baseboard (y=0)
      const wallAo = g.createLinearGradient(0, 0, 0, 30);
      wallAo.addColorStop(0.0, 'rgba(4, 1, 2, 0.78)');
      wallAo.addColorStop(1.0, 'rgba(4, 1, 2, 0.0)');
      g.fillStyle = wallAo;
      g.fillRect(0, 0, w, 30);
    });

    const floorEmissiveTex = makeCanvasTex(THREE, 512, 512, (g, w, h) => {
      g.fillStyle = '#020102';
      g.fillRect(0, 0, w, h);
      let curX = 0;
      for (const sp of stripeSpecs) {
        const sw = sp.w * w;
        const u = (curX + sw * 0.5) / w;
        const dLogo = Math.abs(u - 0.49);
        if (dLogo < 0.22) {
          const s = Math.max(0, 1.0 - dLogo / 0.22) * sp.gloss;
          const sg = g.createLinearGradient(0, 0, 0, h * 0.80);
          sg.addColorStop(0.0, `rgba(255, 0, 24, ${(0.90 * s).toFixed(3)})`);
          sg.addColorStop(0.42, `rgba(190, 0, 22, ${(0.50 * s).toFixed(3)})`);
          sg.addColorStop(1.0, 'rgba(40, 0, 6, 0.0)');
          g.fillStyle = sg;
          g.fillRect(curX + 2, 0, Math.max(1, sw - 3), h * 0.80);
        }
        curX += sw;
      }
    });

    const foyerFloorMat = new THREE.MeshStandardMaterial({
      map: floorAlbedoTex,
      emissive: '#ffffff',
      emissiveMap: floorEmissiveTex,
      emissiveIntensity: 0.70,
      roughness: 0.09,
      metalness: 0.36,
      envMapIntensity: 1.40
    });
    addMesh(new THREE.PlaneGeometry(flW, flD), foyerFloorMat, flCenterX, floorY, flCenterZ, -Math.PI / 2, 0, 0);

    // Sleek flush brushed dark-bronze floor transition border strips cleanly blending West/East/South edges!
    for (const bx of [flCenterX - flW * 0.5, flCenterX + flW * 0.5]) {
      addMesh(new THREE.BoxGeometry(0.14, 0.006, flD), darkBronzeTrimMat, bx, floorY + 0.001, flCenterZ);
    }
    addMesh(new THREE.BoxGeometry(flW + 0.14, 0.006, 0.14), darkBronzeTrimMat, flCenterX, floorY + 0.001, -11.45);
  }

  // ==========================================================================
  // 6. CALIBRATED PURE-CRIMSON ARCHITECTURAL LIGHTING RIG (FLOOR-4 GATED!)
  // ==========================================================================
  const addFoyerLight = (hex, intensity, distance, decay, x, y, z) => {
    const l = new THREE.PointLight(hex, intensity, distance, decay);
    l.position.set(x, y, z);
    l.userData.baseIntensity = intensity;
    group.add(l);
    foyerLights.push(l);
    return l;
  };

  addFoyerLight('#ff0018', 5.2, 12.0, 1.65, logoCenterX, fy + 3.05, -19.25);
  addFoyerLight('#ff001a', 3.8, 11.0, 1.65, -105.2, fy + 3.75, -17.50);
  addFoyerLight('#ffd034', 2.2, 4.8, 1.80, -112.4, fy + 2.48, -19.85);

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
      const base = l.userData.baseIntensity || 4.0;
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
