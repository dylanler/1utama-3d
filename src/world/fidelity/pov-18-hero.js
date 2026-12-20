// ============================================================================
// POV-18 HERO MODULE — 3F OLD WING TGV CINEMAS MAYBANK IMAX NEON FOYER (R35)
// 100% 360-DEGREE COHESIVE REAL-MALL ARCHITECTURE + 100% POV-18 FIDELITY:
//   - Declared owner of EZ101-IMAX (externalShowcaseLots = ['EZ101-IMAX']).
//   - Zero black cuboid boxes, zero hanging plenum skirts, zero dead ends!
//   - Wide open 360-degree walkable 3F Old Wing North concourse around AND
//     between the twin curved brushed-chrome & crimson-trimmed frosted-white
//     glass TGV arrival balustrades (double-sided 360-degree finished w/
//     closed curved chrome return posts & stainless deck plinths).
//   - Grounded architectural brushed-bronze corner planter beside right newel
//     with sculpted multi-stem 3D curved fenestrated Monstera deliciosa plant
//     whose upper fronds frame the top-right corner cleanly (zero floating!).
//   - Flush 3D vertically fluted crimson-washed white arrival wall solidly
//     anchored into the real 3F North facade (z = -21.66 .. -21.01), brushed
//     antique-bronze baseboard & pilasters, monumental 3D extruded dark-crimson
//     'TGV Cinemas' + 5 shooting stars + 'PAWAGAM' w/ pure crimson HDR halos.
//   - Matte backlit diffuser 'Maybank IMAX' lightbox (roughness 0.78, emissive
//     0.72 -> razor-sharp jet-black 'Maybank' text, zero specular glare!) +
//     dark-red '3' (Cinema/Toilet) pilaster cleanly separated on West pier.
//   - Full-height flush dark-bronze coffered laser-cut filigree ceiling
//     (y = fy + 5.28m >= fy + 5.28m clearance contract!) stepping into
//     pure-crimson-washed foyer soffit (y = fy + 5.34m) + glossy dark
//     obsidian-charcoal & antique-bronze striped floor (y = fy + 0.036).
// ============================================================================

import { fitFillText, fitStrokeText } from '../../graphics/textFit.js';
import { internMaterial } from '../../engine/materialRegistry.js';
import { getTierTexScale } from '../../engine/textureEngine.js';

export const externalShowcaseLots = ['EZ101-IMAX'];

function makeCanvasTex(THREE, w, h, drawFn, opts = {}) {
  const {
    repeatX = 1,
    repeatY = 1,
    linear = false,
    clamp = true,
    isSignage = false,
    logicalW = w,
    logicalH = h
  } = opts;

  if (typeof document === 'undefined' || !document.createElement) {
    const data = new Uint8Array([160, 18, 28, 255]);
    const fallback = new THREE.DataTexture(data, 1, 1);
    if (!linear && THREE.SRGBColorSpace) fallback.colorSpace = THREE.SRGBColorSpace;
    if (isSignage) {
      fallback.userData = { ...(fallback.userData || {}), isSignage: true };
      fallback.wrapS = THREE.ClampToEdgeWrapping;
      fallback.wrapT = THREE.ClampToEdgeWrapping;
      fallback.anisotropy = 8;
    }
    fallback.needsUpdate = true;
    return fallback;
  }

  const canvas = document.createElement('canvas');
  const scale = isSignage ? Math.max(0.5, getTierTexScale()) : getTierTexScale();
  const rw = Math.max(64, Math.round((w * scale) / 8) * 8);
  const rh = Math.max(64, Math.round((h * scale) / 8) * 8);
  canvas.width = rw;
  canvas.height = rh;
  const g = canvas.getContext('2d', { willReadFrequently: true });
  if (g) {
    if (rw !== logicalW || rh !== logicalH) {
      g.save();
      g.scale(rw / logicalW, rh / logicalH);
      drawFn(g, logicalW, logicalH);
      g.restore();
    } else {
      drawFn(g, logicalW, logicalH);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  if (!linear && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
  if (isSignage) {
    tex.userData = { ...(tex.userData || {}), isSignage: true };
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.anisotropy = 8;
  } else {
    tex.anisotropy = 2;
    if (repeatX !== 1 || repeatY !== 1 || !clamp) {
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(repeatX, repeatY);
    } else {
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
    }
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
// AUTHENTIC TGV CALLIGRAPHIC BRAND PATHS (shared across 3D wall & balustrades)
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
      fitStrokeText(g, 'Cinemas', cx, cy, bw * 0.62);
    }
    if (fillStyle) {
      g.fillStyle = fillStyle;
      fitFillText(g, 'Cinemas', cx, cy, bw * 0.62);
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
      fitStrokeText(g, 'PAWAGAM', ux, uy, bw * 0.145);
    }
    if (fillStyle) {
      g.fillStyle = fillStyle;
      fitFillText(g, 'PAWAGAM', ux, uy, bw * 0.145);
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

// 360-degree finished curved pill/D-nose balustrade glass silhouette (smooth on BOTH inner & outer ends!)
function buildFinishedBalustradeShape(THREE, width, height, innerR, outerR, noseDir) {
  const s = new THREE.Shape();
  const rIn = Math.min(innerR, height * 0.48, width * 0.42);
  const rOut = Math.min(outerR, height * 0.36, width * 0.28);
  const segsIn = 28;
  const segsOut = 14;

  if (noseDir > 0) {
    // Left outer corner rounded (rOut), Right inner nose full smooth D-curve (rIn)
    s.moveTo(0, 0);
    s.lineTo(width - rIn, 0);
    for (let i = 0; i <= segsIn; i++) {
      const a = -Math.PI / 2 + (i / segsIn) * Math.PI;
      const x = width - rIn + Math.cos(a) * rIn;
      const y = height - rIn + Math.sin(a) * rIn;
      if (i === 0) s.lineTo(width - rIn, Math.max(0, height - 2 * rIn));
      s.lineTo(x, y);
    }
    s.lineTo(rOut, height);
    for (let i = 0; i <= segsOut; i++) {
      const a = Math.PI / 2 + (i / segsOut) * (Math.PI / 2);
      s.lineTo(rOut + Math.cos(a) * rOut, height - rOut + Math.sin(a) * rOut);
    }
    s.lineTo(0, 0);
    s.closePath();
  } else {
    // Mirrored: Left inner nose full smooth D-curve (rIn), Right outer corner rounded (rOut)
    s.moveTo(width, 0);
    s.lineTo(width, height - rOut);
    for (let i = 0; i <= segsOut; i++) {
      const a = (i / segsOut) * (Math.PI / 2);
      s.lineTo(width - rOut + Math.cos(a) * rOut, height - rOut + Math.sin(a) * rOut);
    }
    s.lineTo(rIn, height);
    for (let i = 0; i <= segsIn; i++) {
      const a = Math.PI / 2 + (i / segsIn) * Math.PI;
      s.lineTo(rIn + Math.cos(a) * rIn, height - rIn + Math.sin(a) * rIn);
    }
    s.lineTo(rIn, 0);
    s.closePath();
  }
  return s;
}

// Smooth 3D swept handrail curve wrapping cleanly from outer return post over top & around curved inner nose!
function buildFinishedRimCurve(THREE, width, height, innerR, outerR, noseDir, inset = 0) {
  const rIn = Math.max(0.08, Math.min(innerR, height * 0.48, width * 0.42) - inset);
  const rOut = Math.max(0.06, Math.min(outerR, height * 0.36, width * 0.28) - inset);
  const topY = height - inset;
  const pts = [];
  const segsOut = 12;
  const segsIn = 34;

  if (noseDir > 0) {
    const ox = outerR;
    const oy = height - outerR;
    const ix = width - innerR;
    const iy = height - innerR;
    pts.push(new THREE.Vector3(inset, 0.22, 0));
    pts.push(new THREE.Vector3(inset, oy, 0));
    for (let i = 0; i <= segsOut; i++) {
      const a = Math.PI - (i / segsOut) * (Math.PI / 2);
      pts.push(new THREE.Vector3(ox + Math.cos(a) * rOut, oy + Math.sin(a) * rOut, 0));
    }
    pts.push(new THREE.Vector3((ox + ix) * 0.5, topY, 0));
    for (let i = 0; i <= segsIn; i++) {
      const a = Math.PI / 2 - (i / segsIn) * Math.PI * 1.08;
      pts.push(new THREE.Vector3(ix + Math.cos(a) * rIn, iy + Math.sin(a) * rIn, 0));
    }
    pts.push(new THREE.Vector3(ix - rIn * 0.22, Math.max(0.10, iy - rIn * 1.02), 0));
  } else {
    const ox = width - outerR;
    const oy = height - outerR;
    const ix = innerR;
    const iy = height - innerR;
    pts.push(new THREE.Vector3(width - inset, 0.22, 0));
    pts.push(new THREE.Vector3(width - inset, oy, 0));
    for (let i = 0; i <= segsOut; i++) {
      const a = (i / segsOut) * (Math.PI / 2);
      pts.push(new THREE.Vector3(ox + Math.cos(a) * rOut, oy + Math.sin(a) * rOut, 0));
    }
    pts.push(new THREE.Vector3((ox + ix) * 0.5, topY, 0));
    for (let i = 0; i <= segsIn; i++) {
      const a = Math.PI / 2 + (i / segsIn) * Math.PI * 1.08;
      pts.push(new THREE.Vector3(ix + Math.cos(a) * rIn, iy + Math.sin(a) * rIn, 0));
    }
    pts.push(new THREE.Vector3(ix + rIn * 0.22, Math.max(0.10, iy - rIn * 1.02), 0));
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

  // Flush perimeter coordinates (real 3F North cinema facade z=-21.66..-21.01 -> ZERO corridor walls!)
  const wallCenterX = -105.2;
  const wallW = 20.4; // x = -115.4 .. -95.0
  const wallBackZ = -21.38; // z = -21.66 .. -21.10
  const fluteCenterZ = -21.06; // front edge -21.01
  const logoCenterX = -105.65;
  const logoCenterY = fy + 2.52;
  const soffitY = fy + 5.34;
  const laserCeilY = fy + 5.28;
  const fasciaZ = -19.75;
  const floorY = fy + 0.036;

  const addMesh = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, parent = group) => {
    const internedMat = Array.isArray(mat) ? mat.map(internMaterial) : internMaterial(mat);
    const m = new THREE.Mesh(geo, internedMat);
    m.position.set(x, y, z);
    if (rx !== 0 || ry !== 0 || rz !== 0) m.rotation.set(rx, ry, rz);
    m.castShadow = false;
    m.receiveShadow = false;
    parent.add(m);
    return m;
  };

  // Soft radial AO contact shadow for floor-grounded landing props
  const aoDiscTex = makeCanvasTex(THREE, 128, 128, (g, w, h) => {
    const rg = g.createRadialGradient(w * 0.5, h * 0.5, 4, w * 0.5, h * 0.5, w * 0.5);
    rg.addColorStop(0.0, 'rgba(6, 2, 4, 0.72)');
    rg.addColorStop(0.55, 'rgba(10, 3, 5, 0.34)');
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
    roughness: 0.08,
    metalness: 0.96,
    envMapIntensity: 1.50
  });
  const crimsonChromeMat = new THREE.MeshStandardMaterial({
    color: '#f0cfd4',
    emissive: '#b8001c',
    emissiveIntensity: 0.36,
    roughness: 0.09,
    metalness: 0.94,
    envMapIntensity: 1.45
  });
  const stainlessSkirtMat = new THREE.MeshStandardMaterial({
    color: '#524d51',
    emissive: '#38040c',
    emissiveIntensity: 0.14,
    roughness: 0.24,
    metalness: 0.86
  });

  // ==========================================================================
  // 1. FLUSH FULL-HEIGHT 3D VERTICALLY FLUTED WHITE CINEMA ARRIVAL WALL +
  //    BRUSHED ANTIQUE-BRONZE BASEBOARD & FINISHED SIDE RETURN PILASTERS
  // ==========================================================================
  {
    const wallH = 5.34;
    const logoU = (logoCenterX - (wallCenterX - wallW * 0.5)) / wallW;
    const imaxU = (-112.55 - (wallCenterX - wallW * 0.5)) / wallW;

    const wallBackTex = makeCanvasTex(THREE, 512, 256, (g, w, h) => {
      const bg = g.createLinearGradient(0, 0, w, 0);
      bg.addColorStop(0.0, '#4a453f');
      bg.addColorStop(0.22, '#625659');
      bg.addColorStop(0.48, '#764850');
      bg.addColorStop(0.75, '#4c4448');
      bg.addColorStop(1.0, '#2d282b');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);

      const cx = w * logoU;
      const cy = h * 0.46;
      const r1 = g.createRadialGradient(cx, cy, 18, cx, cy, w * 0.33);
      r1.addColorStop(0.0, 'rgba(235, 0, 26, 0.96)');
      r1.addColorStop(0.36, 'rgba(196, 0, 24, 0.80)');
      r1.addColorStop(0.68, 'rgba(128, 0, 18, 0.36)');
      r1.addColorStop(1.0, 'rgba(70, 0, 12, 0.0)');
      g.fillStyle = r1;
      g.fillRect(0, 0, w, h);

      const y1 = g.createRadialGradient(w * imaxU, h * 0.48, 8, w * imaxU, h * 0.48, w * 0.14);
      y1.addColorStop(0.0, 'rgba(245, 208, 62, 0.46)');
      y1.addColorStop(0.55, 'rgba(200, 155, 36, 0.14)');
      y1.addColorStop(1.0, 'rgba(160, 120, 24, 0.0)');
      g.fillStyle = y1;
      g.fillRect(0, 0, w, h);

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
    }, { logicalW: 1024, logicalH: 512 });

    const wallBackEmissiveTex = makeCanvasTex(THREE, 256, 128, (g, w, h) => {
      g.fillStyle = '#030102';
      g.fillRect(0, 0, w, h);
      const rg = g.createRadialGradient(w * logoU, h * 0.46, 10, w * logoU, h * 0.46, w * 0.28);
      rg.addColorStop(0.0, '#ff001e');
      rg.addColorStop(0.38, '#b80018');
      rg.addColorStop(0.74, '#3c000c');
      rg.addColorStop(1.0, '#040102');
      g.fillStyle = rg;
      g.fillRect(0, 0, w, h);
      const yg = g.createRadialGradient(w * imaxU, h * 0.48, 4, w * imaxU, h * 0.48, w * 0.11);
      yg.addColorStop(0.0, '#9e7818');
      yg.addColorStop(1.0, 'rgba(0,0,0,0)');
      g.fillStyle = yg;
      g.fillRect(0, 0, w, h);
    }, { logicalW: 512, logicalH: 256 });

    const wallBackMat = new THREE.MeshStandardMaterial({
      map: wallBackTex,
      emissive: '#ffffff',
      emissiveMap: wallBackEmissiveTex,
      emissiveIntensity: 0.74,
      roughness: 0.46,
      metalness: 0.04
    });

    addMesh(
      new THREE.BoxGeometry(wallW, wallH, 0.56),
      [darkBronzeTrimMat, darkBronzeTrimMat, darkBronzeTrimMat, darkBronzeTrimMat, wallBackMat, darkBronzeTrimMat],
      wallCenterX,
      fy + wallH * 0.5,
      wallBackZ
    );

    const sidePilasterGeo = new THREE.BoxGeometry(0.24, wallH + 0.04, 0.64);
    for (const px of [wallCenterX - wallW * 0.5 - 0.12, wallCenterX + wallW * 0.5 + 0.12]) {
      addMesh(sidePilasterGeo, darkBronzeTrimMat, px, fy + wallH * 0.5, wallBackZ + 0.02);
    }

    // Flush vertical antique-bronze architectural reveal mullions framing the hero TGV bay
    const revealMullionGeo = new THREE.BoxGeometry(0.068, wallH - 0.38, 0.11);
    for (const mx of [-110.55, -100.45]) {
      addMesh(revealMullionGeo, darkBronzeTrimMat, mx, fy + 0.38 + (wallH - 0.38) * 0.5, -21.04);
    }

    // Flush top wall-to-soffit dark-bronze shadow-gap cornice + recessed crimson LED wall-washer strip
    addMesh(new THREE.BoxGeometry(wallW + 0.12, 0.06, 0.14), darkBronzeTrimMat, wallCenterX, fy + 5.31, -21.05);
    const coveWashLedMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(2.1, 0.06, 0.15),
      toneMapped: false
    });
    addMesh(new THREE.BoxGeometry(9.8, 0.016, 0.022), coveWashLedMat, logoCenterX, fy + 5.276, -21.01);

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
        emissive: '#967416',
        emissiveMap: fluteVertTex,
        emissiveIntensity: 0.18,
        roughness: 0.42,
        metalness: 0.04
      })
    };

    const fluteH = 4.96;
    const fluteGeo = new THREE.CylinderGeometry(0.095, 0.095, fluteH, 8, 1, true);
    fluteGeo.scale(1.0, 1.0, 0.52);

    for (let fx = -115.16; fx <= -95.24; fx += 0.24) {
      const dLogo = Math.abs(fx - logoCenterX);
      let mat;
      if (fx < -110.7) mat = fluteZoneMats.leftYellow;
      else if (dLogo < 2.65) mat = fluteZoneMats.core;
      else if (dLogo < 4.35) mat = fluteZoneMats.mid;
      else if (dLogo < 6.05) mat = fluteZoneMats.soft;
      else mat = fluteZoneMats.dimRight;
      addMesh(fluteGeo, mat, fx, fy + 0.38 + fluteH * 0.5, fluteCenterZ);
    }

    // Dark Brushed Antique-Bronze Baseboard flush along North wall bottom
    const bronzeBaseTex = makeCanvasTex(THREE, 512, 64, (g, w, h) => {
      const bg = g.createLinearGradient(0, 0, w, 0);
      bg.addColorStop(0.0, '#1e1611');
      bg.addColorStop(0.24, '#2d2018');
      bg.addColorStop(0.48, '#3e271c');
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
    }, { logicalW: 1024, logicalH: 128 });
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
    // Subtle recessed crimson toe-kick LED grazing strip along hero TGV centerpiece bay
    addMesh(new THREE.BoxGeometry(8.6, 0.016, 0.016), coveWashLedMat, logoCenterX, fy + 0.046, -21.006);

    // Beveled Architectural Ceiling Bulkhead Rib on Right (strictly overhead y >= fy + 4.98m > storeH 4.96m!)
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
    beamShape.lineTo(1.25, 0.28);
    beamShape.lineTo(1.25, 0.36);
    beamShape.lineTo(0, 0.36);
    beamShape.closePath();
    const beamGeo = new THREE.ExtrudeGeometry(beamShape, {
      depth: 0.32,
      bevelEnabled: true,
      bevelThickness: 0.016,
      bevelSize: 0.014,
      bevelSegments: 2
    });
    normalizePlanarUVs(beamGeo, -0.02, 1.27, -0.02, 0.38);
    const beamMesh = new THREE.Mesh(beamGeo, [beamSideMat, darkBronzeTrimMat]);
    beamMesh.rotation.set(0, -Math.PI / 2, 0);
    beamMesh.position.set(-100.6, fy + 4.98, -21.12);
    beamMesh.castShadow = false;
    beamMesh.receiveShadow = false;
    group.add(beamMesh);
  }

  // ==========================================================================
  // 2. MONUMENTAL 3D EXTRUDED DARK-CRIMSON 'TGV Cinemas' + 5 CASCADING STARS
  //    + 'PAWAGAM' FLUSH ON NORTH FACADE W/ PURE CRIMSON HDR BACKLIT HALOS
  // ==========================================================================
  let tgvHaloMat = null;
  {
    const logoW = 6.20;
    const logoH = 2.48;
    const fluteFrontZ = -21.01;
    const letterZ = fluteFrontZ + 0.082;

    const haloW = 8.80;
    const haloH = 3.85;
    const haloTex = makeCanvasTex(THREE, 512, 256, (g, w, h) => {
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
    }, { isSignage: true, logicalW: 1024, logicalH: 512 });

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
    tgvHaloMat.userData = { animated: true, noIntern: true };
    const haloPlane = addMesh(new THREE.PlaneGeometry(haloW, haloH), tgvHaloMat, logoCenterX, logoCenterY, fluteFrontZ + 0.012);
    haloPlane.renderOrder = 2;
    haloPlane.userData.noMerge = true;
    animatedObjects.push(haloPlane);

    const darkCrimsonFrontMat = new THREE.MeshStandardMaterial({
      color: '#2d0308',
      emissive: '#220105',
      emissiveIntensity: 0.24,
      roughness: 0.26,
      metalness: 0.30,
      envMapIntensity: 1.25
    });
    const darkCrimsonSideMat = new THREE.MeshStandardMaterial({
      color: '#1b0205',
      emissive: '#580410',
      emissiveIntensity: 0.36,
      roughness: 0.30,
      metalness: 0.48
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
    const escutcheonGeo = new THREE.CylinderGeometry(0.024, 0.026, 0.012, 8);
    for (const st of tgvShapes.stars) {
      const sBackGeo = new THREE.ExtrudeGeometry(st.shape, backShellOpts);
      addMesh(sBackGeo, neonBackShellMat, logoCenterX, logoCenterY, letterZ - 0.022);
      const sFrontGeo = new THREE.ExtrudeGeometry(st.shape, letterExtrudeOpts);
      addMesh(sFrontGeo, [darkCrimsonFrontMat, darkCrimsonSideMat], logoCenterX, logoCenterY, letterZ);
      addMesh(pinGeo, darkBronzeTrimMat, logoCenterX + st.cx, logoCenterY + st.cy, fluteFrontZ + 0.044, Math.PI / 2, 0, 0);
      addMesh(escutcheonGeo, darkBronzeTrimMat, logoCenterX + st.cx, logoCenterY + st.cy, fluteFrontZ + 0.008, Math.PI / 2, 0, 0);
    }

    const standoffOffsets = [
      [-2.28, 0.42], [-1.75, 0.72], [-2.28, -0.22], [-1.62, -0.06],
      [-0.95, -0.26], [-0.24, 0.18], [0.28, 0.44],
      [-0.95, -0.82], [0.20, -0.82], [1.55, -0.82], [2.42, -0.82]
    ];
    for (const [ox, oy] of standoffOffsets) {
      addMesh(pinGeo, darkBronzeTrimMat, logoCenterX + ox, logoCenterY + oy, fluteFrontZ + 0.044, Math.PI / 2, 0, 0);
      addMesh(escutcheonGeo, darkBronzeTrimMat, logoCenterX + ox, logoCenterY + oy, fluteFrontZ + 0.008, Math.PI / 2, 0, 0);
    }

    // Hi-DPI fabricated channel-letter typography for 'Cinemas' & 'PAWAGAM' (1024x512 drawn in 2048x1024 logical space)
    const textFrontTex = makeCanvasTex(THREE, 1024, 512, (g, w, h) => {
      g.clearRect(0, 0, w, h);
      g.textAlign = 'left';
      g.textBaseline = 'alphabetic';
      const cSize = Math.round(h * 0.252);
      g.font = `400 ${cSize}px "Plus Jakarta Sans", "Montserrat", "Segoe UI", Arial, sans-serif`;
      g.strokeStyle = 'rgba(130, 18, 34, 0.55)';
      g.lineWidth = 4;
      g.lineJoin = 'round';
      fitStrokeText(g, 'Cinemas', w * 0.312, h * (1.0 - 0.088), w * 0.62);
      g.fillStyle = '#36040a';
      fitFillText(g, 'Cinemas', w * 0.312, h * (1.0 - 0.088), w * 0.62);

      g.textBaseline = 'middle';
      const pSize = Math.round(h * 0.078);
      g.font = `500 ${pSize}px "Oswald", "Montserrat", Arial, sans-serif`;
      g.fillStyle = '#2d0409';
      fitFillText(g, 'PAWAGAM', w * 0.042, h * (1.0 - 0.858), w * 0.145);
    }, { isSignage: true, logicalW: 2048, logicalH: 1024 });
    const textGlowBackTex = makeCanvasTex(THREE, 1024, 512, (g, w, h) => {
      g.clearRect(0, 0, w, h);
      g.textAlign = 'left';
      g.textBaseline = 'alphabetic';
      const cSize = Math.round(h * 0.252);
      g.font = `400 ${cSize}px "Plus Jakarta Sans", "Montserrat", "Segoe UI", Arial, sans-serif`;
      g.strokeStyle = '#ff1c34';
      g.lineWidth = 22;
      g.lineJoin = 'round';
      fitStrokeText(g, 'Cinemas', w * 0.312, h * (1.0 - 0.088), w * 0.62);
      g.fillStyle = '#ffc0c8';
      fitFillText(g, 'Cinemas', w * 0.312, h * (1.0 - 0.088), w * 0.62);

      // Subtle warm-crimson halo behind 'PAWAGAM' for crisp readability against fluted wall
      g.textBaseline = 'middle';
      const pSize = Math.round(h * 0.078);
      g.font = `500 ${pSize}px "Oswald", "Montserrat", Arial, sans-serif`;
      g.strokeStyle = '#ff1c34';
      g.lineWidth = 10;
      fitStrokeText(g, 'PAWAGAM', w * 0.042, h * (1.0 - 0.858), w * 0.145);
      g.fillStyle = '#ff9aa8';
      fitFillText(g, 'PAWAGAM', w * 0.042, h * (1.0 - 0.858), w * 0.145);
    }, { isSignage: true, logicalW: 2048, logicalH: 1024 });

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
      roughness: 0.26,
      metalness: 0.26
    });

    const textPlaneGeo = new THREE.PlaneGeometry(logoW, logoH);
    addMesh(textPlaneGeo, textBackGlowMat, logoCenterX, logoCenterY, letterZ - 0.018);
    for (let s = 0; s < 4; s++) {
      addMesh(textPlaneGeo, textSideSliceMat, logoCenterX, logoCenterY, letterZ + s * 0.012);
    }
    addMesh(textPlaneGeo, textFrontFaceMat, logoCenterX, logoCenterY, letterZ + 0.050);
  }

  // ==========================================================================
  // 3. COHESIVE FULL-HEIGHT OVERHEAD LASER-CUT FILIGREE CEILING COFFER
  //    (y = fy + 5.28m) STEPPING INTO SMOOTH CRIMSON-WASHED SOFFIT (y = fy + 5.34m)
  // ==========================================================================
  {
    const ceilW = 21.0;
    const ceilCenterX = -105.2;

    const soffitDepth = 1.80;
    const soffitZ = -20.65;
    const soffitAlbedoTex = makeCanvasTex(THREE, 512, 256, (g, w, h) => {
      const base = g.createLinearGradient(0, 0, w, 0);
      base.addColorStop(0.0, '#6a625e');
      base.addColorStop(0.24, '#84767a');
      base.addColorStop(0.48, '#8c7278');
      base.addColorStop(0.76, '#62565a');
      base.addColorStop(1.0, '#443d40');
      g.fillStyle = base;
      g.fillRect(0, 0, w, h);

      const cr1 = g.createRadialGradient(w * 0.48, h * 0.86, 14, w * 0.48, h * 0.64, w * 0.42);
      cr1.addColorStop(0.0, 'rgba(255, 0, 26, 0.96)');
      cr1.addColorStop(0.32, 'rgba(220, 0, 28, 0.82)');
      cr1.addColorStop(0.62, 'rgba(155, 10, 30, 0.44)');
      cr1.addColorStop(1.0, 'rgba(56, 8, 18, 0.0)');
      g.fillStyle = cr1;
      g.fillRect(0, 0, w, h);

      const yl = g.createRadialGradient(w * 0.14, h * 0.84, 8, w * 0.15, h * 0.72, w * 0.16);
      yl.addColorStop(0.0, 'rgba(240, 204, 68, 0.40)');
      yl.addColorStop(0.55, 'rgba(195, 154, 48, 0.12)');
      yl.addColorStop(1.0, 'rgba(150, 110, 30, 0.0)');
      g.fillStyle = yl;
      g.fillRect(0, 0, w, h);
    }, { logicalW: 1024, logicalH: 512 });

    const soffitEmissiveTex = makeCanvasTex(THREE, 256, 128, (g, w, h) => {
      g.fillStyle = '#070305';
      g.fillRect(0, 0, w, h);
      const rg = g.createRadialGradient(w * 0.48, h * 0.84, 12, w * 0.48, h * 0.62, w * 0.40);
      rg.addColorStop(0.0, '#ff001e');
      rg.addColorStop(0.34, '#c4001c');
      rg.addColorStop(0.68, '#520614');
      rg.addColorStop(1.0, '#080305');
      g.fillStyle = rg;
      g.fillRect(0, 0, w, h);
    }, { logicalW: 512, logicalH: 256 });

    const soffitMat = new THREE.MeshStandardMaterial({
      map: soffitAlbedoTex,
      emissive: '#ffffff',
      emissiveMap: soffitEmissiveTex,
      emissiveIntensity: 0.72,
      roughness: 0.62,
      metalness: 0.02
    });
    addMesh(new THREE.PlaneGeometry(ceilW, soffitDepth), soffitMat, ceilCenterX, soffitY, soffitZ, Math.PI / 2, 0, 0);

    const pinBezelGeo = new THREE.CylinderGeometry(0.044, 0.048, 0.012, 12);
    const pinCoreGeo = new THREE.CylinderGeometry(0.032, 0.032, 0.014, 12);
    const pinBezelMat = new THREE.MeshStandardMaterial({ color: '#383034', roughness: 0.35, metalness: 0.6 });
    const pinCoreMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(2.6, 2.5, 2.4),
      toneMapped: false
    });
    for (const [px, pz] of [
      [-111.4, -20.55],
      [-107.6, -20.42],
      [-103.2, -20.42],
      [-98.6, -20.55]
    ]) {
      addMesh(pinBezelGeo, pinBezelMat, px, soffitY - 0.005, pz);
      addMesh(pinCoreGeo, pinCoreMat, px, soffitY - 0.007, pz);
    }

    const sprStemGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.046, 6);
    const sprCapGeo = new THREE.CylinderGeometry(0.018, 0.014, 0.008, 8);
    for (const [sx, sz] of [
      [-109.2, -20.12],
      [-105.4, -20.12],
      [-101.4, -20.12]
    ]) {
      addMesh(sprStemGeo, mirrorChromeMat, sx, soffitY - 0.024, sz);
      addMesh(sprCapGeo, mirrorChromeMat, sx, soffitY - 0.048, sz);
    }

    const laserDepth = 8.30;
    const laserCenterZ = fasciaZ + laserDepth * 0.5;
    const laserPlenumMat = new THREE.MeshBasicMaterial({ color: '#060405' });
    addMesh(new THREE.PlaneGeometry(ceilW, laserDepth), laserPlenumMat, ceilCenterX, laserCeilY + 0.08, laserCenterZ, Math.PI / 2, 0, 0);

    // 4-sided brushed dark-bronze ceiling coffer cornice (8cm slim flush architectural tray, bottom >= fy + 5.28m!)
    addMesh(new THREE.BoxGeometry(ceilW + 0.16, 0.08, 0.14), darkBronzeTrimMat, ceilCenterX, fy + 5.32, fasciaZ);
    addMesh(new THREE.BoxGeometry(ceilW + 0.16, 0.08, 0.14), darkBronzeTrimMat, ceilCenterX, fy + 5.32, -11.45);
    addMesh(new THREE.BoxGeometry(0.14, 0.08, laserDepth + 0.14), darkBronzeTrimMat, ceilCenterX - ceilW * 0.5, fy + 5.32, laserCenterZ);
    addMesh(new THREE.BoxGeometry(0.14, 0.08, laserDepth + 0.14), darkBronzeTrimMat, ceilCenterX + ceilW * 0.5, fy + 5.32, laserCenterZ);

    // Recessed indirect crimson LED cove lip along step-up fascia (z = -19.83, strictly overhead!)
    const fasciaCoveMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(1.95, 0.06, 0.16),
      toneMapped: false
    });
    addMesh(new THREE.BoxGeometry(11.6, 0.018, 0.022), fasciaCoveMat, logoCenterX, fy + 5.326, fasciaZ - 0.075);

    // Architectural modular T-bar ceiling coffer grid mullions (bottom = fy + 5.28m -> zero headroom reduction!)
    const cofferMullionZGeo = new THREE.BoxGeometry(0.08, 0.036, laserDepth);
    for (const mx of [-108.7, -101.7]) {
      addMesh(cofferMullionZGeo, darkBronzeTrimMat, mx, fy + 5.298, laserCenterZ);
    }
    const cofferMullionXGeo = new THREE.BoxGeometry(ceilW, 0.036, 0.08);
    for (const mz of [-17.0, -14.2]) {
      addMesh(cofferMullionXGeo, darkBronzeTrimMat, ceilCenterX, fy + 5.298, mz);
    }

    // Flush warm-white pin downlights seated cleanly at filigree coffer intersections
    for (const [dx, dz] of [
      [-112.2, -17.0], [-105.2, -17.0], [-98.2, -17.0],
      [-112.2, -14.2], [-105.2, -14.2], [-98.2, -14.2]
    ]) {
      addMesh(pinBezelGeo, pinBezelMat, dx, laserCeilY + 0.004, dz);
      addMesh(pinCoreGeo, pinCoreMat, dx, laserCeilY + 0.002, dz);
    }

    const makeFiligreePanelTex = (baseHex, highlightHex, crimsonTintAlpha) =>
      makeCanvasTex(
        THREE,
        512,
        512,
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
        { repeatX: 4, repeatY: 4, clamp: false, logicalW: 1024, logicalH: 1024 }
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

    addMesh(new THREE.PlaneGeometry(7.0, laserDepth), laserSideMat, -112.2, laserCeilY, laserCenterZ, Math.PI / 2, 0, 0);
    addMesh(new THREE.PlaneGeometry(7.0, laserDepth), laserCenterMat, -105.2, laserCeilY, laserCenterZ, Math.PI / 2, 0, 0);
    addMesh(new THREE.PlaneGeometry(7.0, laserDepth), laserSideMat, -98.2, laserCeilY, laserCenterZ, Math.PI / 2, 0, 0);
  }

  // ==========================================================================
  // 4. FLUSH WEST PIER: MATTE BACKLIT DIFFUSER 'Maybank IMAX' LIGHTBOX
  //    (roughness: 0.78, emissive: 0.72 -> CRISP JET-BLACK 'Maybank' TEXT!)
  //    + DARK-RED '3' (Cinema / Toilet) ARCHITECTURAL PILASTER
  // ==========================================================================
  {
    const imaxW = 3.38;
    const imaxH = 1.44;
    const imaxX = -112.55;
    const imaxY = fy + 2.48;
    const imaxZ = -21.04;

    // Hi-DPI backlit acrylic Maybank IMAX lightbox (1024x512 drawn in 2048x1024 logical space)
    const imaxTex = makeCanvasTex(THREE, 1024, 512, (g, w, h) => {
      const splitY = Math.round(h * 0.56);

      // Rich saturated Maybank tiger-yellow backlit acrylic (never blown out!)
      const yg = g.createLinearGradient(0, 0, 0, splitY);
      yg.addColorStop(0.0, '#ffd828');
      yg.addColorStop(0.50, '#f5c400');
      yg.addColorStop(1.0, '#e5b200');
      g.fillStyle = yg;
      g.fillRect(0, 0, w, splitY);

      // Subtle horizontal acrylic diffuser micro-sheen
      g.fillStyle = 'rgba(255, 250, 210, 0.08)';
      for (let y = 12; y < splitY - 12; y += 16) g.fillRect(16, y, w - 32, 3);

      g.strokeStyle = 'rgba(120, 82, 0, 0.28)';
      g.lineWidth = 14;
      g.strokeRect(7, 7, w - 14, splitY - 14);

      // Pure jet-black Maybank geometric tiger emblem (scaled 2x crisp)
      const tx = 228;
      const ty = splitY * 0.50;
      g.fillStyle = '#000000';
      g.beginPath();
      g.arc(tx, ty, 120, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#f8ca08';
      g.beginPath();
      g.moveTo(tx - 70, ty - 50);
      g.lineTo(tx - 30, ty - 78);
      g.lineTo(tx, ty - 36);
      g.lineTo(tx + 30, ty - 78);
      g.lineTo(tx + 70, ty - 50);
      g.lineTo(tx + 52, ty + 46);
      g.lineTo(tx, ty + 78);
      g.lineTo(tx - 52, ty + 46);
      g.closePath();
      g.fill();
      g.fillStyle = '#000000';
      g.fillRect(tx - 44, ty - 18, 34, 18);
      g.fillRect(tx + 10, ty - 18, 34, 18);
      g.beginPath();
      g.moveTo(tx - 22, ty + 14);
      g.lineTo(tx + 22, ty + 14);
      g.lineTo(tx, ty + 46);
      g.closePath();
      g.fill();

      // Ultra-crisp heavy jet-black 'Maybank' typography (0 specular washout!)
      g.fillStyle = '#000000';
      g.textAlign = 'left';
      g.textBaseline = 'middle';
      g.font = '900 264px "Plus Jakarta Sans", "Montserrat", Arial, sans-serif';
      fitFillText(g, 'Maybank', 388, splitY * 0.52, w - 470);

      g.fillStyle = '#07080d';
      g.fillRect(0, splitY - 6, w, 20);

      const bg = g.createLinearGradient(0, splitY, 0, h);
      bg.addColorStop(0.0, '#071d40');
      bg.addColorStop(0.50, '#0c3370');
      bg.addColorStop(1.0, '#05132b');
      g.fillStyle = bg;
      g.fillRect(0, splitY + 14, w, h - splitY - 14);

      const aura = g.createRadialGradient(w * 0.50, splitY + (h - splitY) * 0.52, 28, w * 0.50, splitY + (h - splitY) * 0.52, w * 0.42);
      aura.addColorStop(0.0, 'rgba(56, 189, 248, 0.58)');
      aura.addColorStop(0.62, 'rgba(37, 99, 235, 0.22)');
      aura.addColorStop(1.0, 'rgba(15, 23, 42, 0.0)');
      g.fillStyle = aura;
      g.fillRect(0, splitY + 14, w, h - splitY - 14);

      g.save();
      g.shadowColor = '#38bdf8';
      g.shadowBlur = 30;
      g.fillStyle = '#e0f2fe';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '900 268px "Montserrat", "Inter", Arial, sans-serif';
      fitFillText(g, 'I M A X', w * 0.50, splitY + (h - splitY) * 0.54, w - 240);
      g.restore();

      g.fillStyle = '#38bdf8';
      g.fillRect(56, h - 30, w - 112, 8);
    }, { isSignage: true, logicalW: 2048, logicalH: 1024 });

    // Matte backlit diffuser (roughness: 0.78, metalness: 0.0, envMapIntensity: 0.12) eliminates specular glare over 'Maybank'!
    const imaxFaceMat = new THREE.MeshStandardMaterial({
      map: imaxTex,
      emissive: '#ffffff',
      emissiveMap: imaxTex,
      emissiveIntensity: 0.72,
      roughness: 0.78,
      metalness: 0.0,
      envMapIntensity: 0.12
    });

    addMesh(new THREE.BoxGeometry(imaxW + 0.08, imaxH + 0.08, 0.28), darkBronzeTrimMat, imaxX, imaxY, imaxZ);
    addMesh(new THREE.PlaneGeometry(imaxW, imaxH), imaxFaceMat, imaxX, imaxY, imaxZ + 0.144);
    // Subtle cyan edge-glow accent lip along underside of Maybank IMAX frame
    const imaxCyanLipMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(0.25, 1.35, 2.0),
      toneMapped: false
    });
    addMesh(new THREE.BoxGeometry(imaxW - 0.18, 0.014, 0.016), imaxCyanLipMat, imaxX, imaxY - imaxH * 0.5 - 0.044, imaxZ + 0.12);

    // Flush brushed-bronze 'IMAX HALL · LEVEL 3' architectural sub-plaque below Maybank IMAX lightbox
    const imaxPlaqueTex = makeCanvasTex(THREE, 1024, 192, (g, w, h) => {
      const pg = g.createLinearGradient(0, 0, w, 0);
      pg.addColorStop(0.0, '#1e1612');
      pg.addColorStop(0.5, '#2f231c');
      pg.addColorStop(1.0, '#1a1310');
      g.fillStyle = pg;
      g.fillRect(0, 0, w, h);
      g.strokeStyle = 'rgba(218, 178, 136, 0.45)';
      g.lineWidth = 6;
      g.strokeRect(8, 8, w - 16, h - 16);
      g.fillStyle = '#38bdf8';
      g.fillRect(28, h * 0.5 - 24, 8, 48);
      g.fillStyle = '#f0e4d6';
      g.textAlign = 'left';
      g.textBaseline = 'middle';
      g.font = '700 54px "Plus Jakarta Sans", "Montserrat", Arial, sans-serif';
      fitFillText(g, 'IMAX WITH LASER  ·  HALL ENTRANCE', 58, h * 0.5, w - 180);
      g.fillStyle = '#f5c400';
      g.textAlign = 'right';
      g.font = '700 44px "Plus Jakarta Sans", Arial, sans-serif';
      fitFillText(g, 'L3', w - 34, h * 0.5, 90);
    }, { isSignage: true });
    const imaxPlaqueMat = new THREE.MeshStandardMaterial({
      map: imaxPlaqueTex,
      emissive: '#ffffff',
      emissiveMap: imaxPlaqueTex,
      emissiveIntensity: 0.34,
      roughness: 0.44,
      metalness: 0.25
    });
    addMesh(new THREE.BoxGeometry(2.44, 0.36, 0.04), darkBronzeTrimMat, imaxX, fy + 1.08, -21.02);
    addMesh(new THREE.PlaneGeometry(2.38, 0.31), imaxPlaqueMat, imaxX, fy + 1.08, -20.996);

    // Dark-Red '3' (Cinema / Toilet) Marker Pilaster cleanly flush on West cinema pier (z=-21.02, 0 walkway protrusion!)
    const totemX = -110.16;
    const totemZ = -21.02;
    const totemW = 0.62;
    const totemH = 2.86;
    const totemD = 0.34;

    // Hi-DPI 512x1024 architectural directory pilaster graphic
    const totemTex = makeCanvasTex(THREE, 512, 1024, (g, w, h) => {
      const bg = g.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0.0, '#64151b');
      bg.addColorStop(0.45, '#4c1015');
      bg.addColorStop(1.0, '#32090c');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);

      g.strokeStyle = 'rgba(218, 178, 136, 0.42)';
      g.lineWidth = 8;
      g.strokeRect(16, 16, w - 32, h - 32);

      g.fillStyle = 'rgba(225, 188, 152, 0.72)';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '600 28px "Plus Jakarta Sans", Arial, sans-serif';
      fitFillText(g, 'OLD WING · LEVEL', w * 0.5, 68, w - 80);

      g.fillStyle = '#ede0d2';
      g.font = '700 284px "Plus Jakarta Sans", "Montserrat", Arial, sans-serif';
      fitFillText(g, '3', w * 0.5, 232, w - 96);

      g.fillStyle = 'rgba(225, 188, 152, 0.58)';
      g.fillRect(84, 384, w - 168, 6);

      g.fillStyle = '#e8d8ca';
      g.font = '600 68px "Plus Jakarta Sans", Arial, sans-serif';
      fitFillText(g, 'Cinema', w * 0.5, 464, w - 80);
      fitFillText(g, 'Toilet', w * 0.5, 552, w - 80);

      // Crisp cinema clapperboard + restroom pictograms
      g.fillStyle = '#d4b8a6';
      g.fillRect(w * 0.5 - 76, 624, 60, 42);
      g.fillStyle = '#4c1015';
      g.fillRect(w * 0.5 - 68, 634, 44, 24);
      g.fillStyle = '#d4b8a6';
      g.beginPath();
      g.arc(w * 0.5 + 28, 632, 9, 0, Math.PI * 2);
      g.arc(w * 0.5 + 62, 632, 9, 0, Math.PI * 2);
      g.fill();
      g.fillRect(w * 0.5 + 20, 646, 16, 26);
      g.fillRect(w * 0.5 + 54, 646, 16, 26);

      g.fillStyle = 'rgba(225, 188, 152, 0.35)';
      g.fillRect(84, 728, w - 168, 4);

      g.fillStyle = '#e0cab8';
      g.font = '600 32px "Plus Jakarta Sans", Arial, sans-serif';
      fitFillText(g, 'TGV CINEMAS', w * 0.5, 792, w - 80);
      g.fillStyle = '#f5c400';
      g.font = '700 30px "Plus Jakarta Sans", Arial, sans-serif';
      fitFillText(g, 'MAYBANK IMAX', w * 0.5, 842, w - 80);
    }, { isSignage: true });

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
    // Brushed dark-bronze crown cap on top of pilaster
    addMesh(new THREE.BoxGeometry(totemW + 0.04, 0.04, totemD + 0.04), darkBronzeTrimMat, totemX, floorY + 0.08 + totemH + 0.02, totemZ);

    // 4B. Flush East Wall Bay: Twin Backlit Cinema Experience Poster Lightboxes (z = -21.02, zero corridor protrusion!)
    const posterFrameGeo = new THREE.BoxGeometry(1.52, 2.26, 0.06);
    const posterFaceGeo = new THREE.PlaneGeometry(1.38, 2.12);

    const makeCinemaPosterMat = (drawPoster) => {
      const tex = makeCanvasTex(THREE, 512, 768, drawPoster, { isSignage: true, logicalW: 768, logicalH: 1152 });
      return new THREE.MeshStandardMaterial({
        map: tex,
        emissive: '#ffffff',
        emissiveMap: tex,
        emissiveIntensity: 0.62,
        roughness: 0.72,
        metalness: 0.02,
        envMapIntensity: 0.14
      });
    };

    const imaxPosterMat = makeCinemaPosterMat((g, w, h) => {
      const bg = g.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0.0, '#040b18');
      bg.addColorStop(0.45, '#0a2248');
      bg.addColorStop(0.82, '#06152f');
      bg.addColorStop(1.0, '#030812');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);

      const orb = g.createRadialGradient(w * 0.5, h * 0.42, 24, w * 0.5, h * 0.42, w * 0.52);
      orb.addColorStop(0.0, 'rgba(56, 189, 248, 0.68)');
      orb.addColorStop(0.42, 'rgba(37, 99, 235, 0.30)');
      orb.addColorStop(1.0, 'rgba(4, 11, 24, 0.0)');
      g.fillStyle = orb;
      g.fillRect(0, 0, w, h);

      // Stylized curved IMAX screen arc
      g.strokeStyle = '#38bdf8';
      g.lineWidth = 10;
      g.beginPath();
      g.moveTo(w * 0.12, h * 0.48);
      g.quadraticCurveTo(w * 0.5, h * 0.32, w * 0.88, h * 0.48);
      g.stroke();

      g.fillStyle = '#f5c400';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '800 44px "Plus Jakarta Sans", Arial, sans-serif';
      fitFillText(g, 'MAYBANK  ·  TGV 1 UTAMA', w * 0.5, 110, w - 100);

      g.fillStyle = '#e0f2fe';
      g.font = '900 132px "Montserrat", Arial, sans-serif';
      fitFillText(g, 'I M A X', w * 0.5, h * 0.58, w - 110);

      g.fillStyle = '#7dd3fc';
      g.font = '700 48px "Plus Jakarta Sans", Arial, sans-serif';
      fitFillText(g, 'WITH LASER', w * 0.5, h * 0.67, w - 120);

      g.fillStyle = 'rgba(224, 242, 254, 0.82)';
      g.font = '500 34px "Plus Jakarta Sans", Arial, sans-serif';
      fitFillText(g, '12-CHANNEL IMMERSIVE SOUND', w * 0.5, h * 0.78, w - 100);
      fitFillText(g, 'EXPERIENCE IT ON LEVEL 3', w * 0.5, h * 0.84, w - 100);

      g.strokeStyle = 'rgba(56, 189, 248, 0.55)';
      g.lineWidth = 6;
      g.strokeRect(24, 24, w - 48, h - 48);
    });

    const indulgePosterMat = makeCinemaPosterMat((g, w, h) => {
      const bg = g.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0.0, '#160408');
      bg.addColorStop(0.48, '#3b0712');
      bg.addColorStop(1.0, '#120306');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);

      const glow = g.createRadialGradient(w * 0.5, h * 0.38, 20, w * 0.5, h * 0.38, w * 0.54);
      glow.addColorStop(0.0, 'rgba(235, 22, 48, 0.58)');
      glow.addColorStop(0.55, 'rgba(150, 12, 32, 0.22)');
      glow.addColorStop(1.0, 'rgba(18, 3, 6, 0.0)');
      g.fillStyle = glow;
      g.fillRect(0, 0, w, h);

      g.fillStyle = '#e5c17b';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '700 40px "Plus Jakarta Sans", Arial, sans-serif';
      fitFillText(g, 'NOW SHOWING AT 1 UTAMA', w * 0.5, 118, w - 100);

      g.fillStyle = '#fff3f5';
      g.font = '800 104px "Montserrat", Arial, sans-serif';
      fitFillText(g, 'INDULGE', w * 0.5, h * 0.42, w - 100);

      g.fillStyle = '#e5c17b';
      g.fillRect(w * 0.22, h * 0.50, w * 0.56, 5);

      g.fillStyle = '#ffd4da';
      g.font = '700 54px "Plus Jakarta Sans", Arial, sans-serif';
      fitFillText(g, 'BEANIE  ·  CLASSIC', w * 0.5, h * 0.58, w - 100);

      g.fillStyle = 'rgba(255, 232, 236, 0.84)';
      g.font = '500 34px "Plus Jakarta Sans", Arial, sans-serif';
      fitFillText(g, 'FINE DINING & RECLINER HALLS', w * 0.5, h * 0.72, w - 100);
      fitFillText(g, 'TGV CINEMAS · OLD WING 3F', w * 0.5, h * 0.80, w - 100);

      g.strokeStyle = 'rgba(229, 193, 123, 0.55)';
      g.lineWidth = 6;
      g.strokeRect(24, 24, w - 48, h - 48);
    });

    for (const [px, pMat] of [
      [-99.10, imaxPosterMat],
      [-96.85, indulgePosterMat]
    ]) {
      addMesh(posterFrameGeo, darkBronzeTrimMat, px, fy + 2.38, -21.03);
      addMesh(posterFaceGeo, pMat, px, fy + 2.38, -20.996);
    }
  }

  // ==========================================================================
  // 5. 360-DEGREE FINISHED CURVED BRUSHED-CHROME & CRIMSON-TRIMMED FROSTED-WHITE
  //    GLASS TGV ESCALATOR ARRIVAL BALUSTRADES + GROUNDED CORNER MONSTERA PLANTER
  //    - Wide 1.67m walkable passage straight between them (x=-106.72..-105.05)
  //    - Wide 5.3m open corridor North & 3.9m South -> 100% 360-deg open flow!
  //    - Rounded brushed-chrome outer return posts & double-sided frosted glass
  //      printed w/ 'TGV' + 5 stars (0 raw backfaces / 0 chopped ends in ROAM-10!)
  // ==========================================================================
  {
    const makeBalustradeTexture = (isLeftCrimson) =>
      makeCanvasTex(THREE, 1024, 512, (g, w, h) => {
        if (isLeftCrimson) {
          const bg = g.createLinearGradient(0, 0, w, h);
          bg.addColorStop(0.0, '#c8041c');
          bg.addColorStop(0.32, '#eb0822');
          bg.addColorStop(0.66, '#d63e52');
          bg.addColorStop(1.0, '#b8a2a8');
          g.fillStyle = bg;
          g.fillRect(0, 0, w, h);

          const hs = g.createRadialGradient(w * 0.64, h * 0.30, 14, w * 0.64, h * 0.36, w * 0.46);
          hs.addColorStop(0.0, 'rgba(255, 0, 26, 0.96)');
          hs.addColorStop(0.50, 'rgba(220, 0, 28, 0.64)');
          hs.addColorStop(1.0, 'rgba(150, 0, 20, 0.0)');
          g.fillStyle = hs;
          g.fillRect(0, 0, w, h);

          const sheen = g.createLinearGradient(0, 0, w * 0.85, h * 0.55);
          sheen.addColorStop(0.0, 'rgba(255, 224, 228, 0.30)');
          sheen.addColorStop(0.28, 'rgba(255, 210, 218, 0.06)');
          sheen.addColorStop(0.52, 'rgba(255, 235, 240, 0.22)');
          sheen.addColorStop(1.0, 'rgba(255, 220, 224, 0.0)');
          g.fillStyle = sheen;
          g.fillRect(0, 0, w, h);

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
          const bg = g.createLinearGradient(0, 0, 0, h);
          bg.addColorStop(0.0, '#b8828e');
          bg.addColorStop(0.16, '#cfd0d8');
          bg.addColorStop(0.58, '#bfc4ce');
          bg.addColorStop(1.0, '#969ca8');
          g.fillStyle = bg;
          g.fillRect(0, 0, w, h);

          const rimRed = g.createRadialGradient(w * 0.32, h * 0.08, 10, w * 0.36, h * 0.14, w * 0.42);
          rimRed.addColorStop(0.0, 'rgba(220, 14, 38, 0.54)');
          rimRed.addColorStop(0.52, 'rgba(175, 22, 44, 0.20)');
          rimRed.addColorStop(1.0, 'rgba(130, 18, 36, 0.0)');
          g.fillStyle = rimRed;
          g.fillRect(0, 0, w, h);

          const spec = g.createLinearGradient(0, 0, w, h);
          spec.addColorStop(0.0, 'rgba(255, 255, 255, 0.26)');
          spec.addColorStop(0.24, 'rgba(255, 255, 255, 0.05)');
          spec.addColorStop(0.46, 'rgba(255, 255, 255, 0.18)');
          spec.addColorStop(0.72, 'rgba(30, 34, 46, 0.06)');
          spec.addColorStop(1.0, 'rgba(24, 28, 40, 0.20)');
          g.fillStyle = spec;
          g.fillRect(0, 0, w, h);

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
      }, { isSignage: true, logicalW: 1024, logicalH: 512 });

    const leftGlassTex = makeBalustradeTexture(true);
    const rightGlassTex = makeBalustradeTexture(false);

    const leftGlassMat = new THREE.MeshStandardMaterial({
      map: leftGlassTex,
      emissive: '#ef001c',
      emissiveMap: leftGlassTex,
      emissiveIntensity: 0.72,
      roughness: 0.10,
      metalness: 0.14,
      envMapIntensity: 1.35
    });
    const rightGlassMat = new THREE.MeshStandardMaterial({
      map: rightGlassTex,
      emissive: '#94182a',
      emissiveMap: rightGlassTex,
      emissiveIntensity: 0.20,
      roughness: 0.10,
      metalness: 0.16,
      envMapIntensity: 1.40
    });

    const leftHandrailMat = new THREE.MeshStandardMaterial({
      color: '#1b0408',
      emissive: '#9a0018',
      emissiveIntensity: 0.42,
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
      color: new THREE.Color(1.85, 0.06, 0.14),
      toneMapped: false
    });

    const skirtCapGeo = new THREE.CylinderGeometry(0.070, 0.070, 0.25, 10);
    const glassSpigotGeo = new THREE.BoxGeometry(0.09, 0.065, 0.078);
    const jewelDiscGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.012, 10);
    const jewelGreenMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(0.22, 1.85, 0.65),
      toneMapped: false
    });

    const buildEscalatorNewel = ({ anchorX, anchorZ, rotY, width, height, innerR, outerR, noseDir, isLeft }) => {
      const nGrp = new THREE.Group();
      nGrp.position.set(anchorX, floorY, anchorZ);
      nGrp.rotation.set(0, rotY, 0);

      // 1) Solid 360-deg double-sided curved frosted glass panel (rounded on BOTH inner & outer corners!)
      const gShape = buildFinishedBalustradeShape(THREE, width, height - 0.06, innerR - 0.04, outerR - 0.03, noseDir);
      const gGeo = new THREE.ExtrudeGeometry(gShape, {
        depth: 0.038,
        bevelEnabled: false,
        curveSegments: 14
      });
      gGeo.translate(0, 0.04, -0.019);
      normalizePlanarUVs(gGeo, 0, width, 0.04, height - 0.02);
      const glassMat = isLeft ? leftGlassMat : rightGlassMat;
      addMesh(gGeo, [glassMat, mirrorChromeMat], 0, 0, 0, 0, 0, 0, nGrp);

      // 2) Ultra-smooth 3D swept glossy elastomer handrail wrapping outer return, top & curved inner nose
      const outerCurve = buildFinishedRimCurve(THREE, width, height, innerR, outerR, noseDir, 0.0);
      addMesh(
        new THREE.TubeGeometry(outerCurve, 44, 0.052, 8, false),
        isLeft ? leftHandrailMat : rightHandrailMat,
        0,
        0,
        0,
        0,
        0,
        0,
        nGrp
      );

      // 3) Mirror-brushed chrome inner trim channel right beneath the handrail
      const chromeCurve = buildFinishedRimCurve(THREE, width, height, innerR, outerR, noseDir, 0.054);
      addMesh(
        new THREE.TubeGeometry(chromeCurve, 40, 0.022, 6, false),
        isLeft ? crimsonChromeMat : mirrorChromeMat,
        0,
        0,
        0,
        0,
        0,
        0,
        nGrp
      );

      // 4) Fiery crimson rim highlight tracing upper inner curve on left rail (visible on BOTH front & back!)
      if (isLeft) {
        const rimCurve = buildFinishedRimCurve(THREE, width, height, innerR, outerR, noseDir, 0.080);
        addMesh(new THREE.TubeGeometry(rimCurve, 32, 0.009, 6, false), redRimLipMat, 0, 0, 0.020, 0, 0, 0, nGrp);
      }

      // 5) Brushed stainless steel deck skirt plinth & rounded end bullnose caps on BOTH ends (360-deg finished!)
      const skirtW = width - innerR * 0.34;
      const skirtX = noseDir > 0 ? skirtW * 0.5 : width - skirtW * 0.5;
      addMesh(new THREE.BoxGeometry(skirtW, 0.25, 0.14), stainlessSkirtMat, skirtX, 0.125, 0, 0, 0, 0, nGrp);
      const innerCapX = noseDir > 0 ? width - innerR * 0.34 : innerR * 0.34;
      const outerCapX = noseDir > 0 ? 0.02 : width - 0.02;
      addMesh(skirtCapGeo, stainlessSkirtMat, innerCapX, 0.125, 0, 0, 0, 0, nGrp);
      addMesh(skirtCapGeo, stainlessSkirtMat, outerCapX, 0.125, 0, 0, 0, 0, nGrp);
      // Brushed-chrome glass clamping spigots seated on deck plinth
      const sp1 = noseDir > 0 ? width * 0.26 : width * 0.74;
      const sp2 = noseDir > 0 ? width * 0.62 : width * 0.38;
      addMesh(glassSpigotGeo, mirrorChromeMat, sp1, 0.275, 0, 0, 0, 0, nGrp);
      addMesh(glassSpigotGeo, mirrorChromeMat, sp2, 0.275, 0, 0, 0, 0, nGrp);
      // Recessed arrival direction indicator jewel on inner bullnose end-cap
      const jewelX = innerCapX + (noseDir > 0 ? 0.068 : -0.068);
      addMesh(jewelDiscGeo, isLeft ? redRimLipMat : jewelGreenMat, jewelX, 0.16, 0, 0, 0, Math.PI / 2, nGrp);

      group.add(nGrp);
      const midWorldX = anchorX + Math.cos(rotY) * (width * 0.5);
      const midWorldZ = anchorZ - Math.sin(rotY) * (width * 0.5);
      addContactShadow(midWorldX, midWorldZ, width + 0.26, 0.52);
    };

    // Left curved TGV balustrade (nose x=-106.72, top y=fy+1.38 -> sx=0..22.5%, sy=0..33.2%!)
    buildEscalatorNewel({
      anchorX: -108.56,
      anchorZ: -15.62,
      rotY: -0.14,
      width: 1.86,
      height: 1.34,
      innerR: 0.56,
      outerR: 0.24,
      noseDir: 1,
      isLeft: true
    });

    // Right curved TGV balustrade (nose x=-105.06, top y=fy+1.33 -> sx=64.5..100%, sy=0..30.5%!)
    buildEscalatorNewel({
      anchorX: -105.06,
      anchorZ: -15.34,
      rotY: 0.14,
      width: 2.08,
      height: 1.29,
      innerR: 0.54,
      outerR: 0.24,
      noseDir: -1,
      isLeft: false
    });

    // Sleek flush brushed grooved steel escalator landing threshold comb-plate between balustrades
    const combTex = makeCanvasTex(THREE, 512, 512, (g, w, h) => {
      g.fillStyle = '#242226';
      g.fillRect(0, 0, w, h);
      for (let x = 0; x < w; x += 12) {
        g.fillStyle = x % 24 === 0 ? '#403e46' : '#161418';
        g.fillRect(x, 0, 6, h);
      }
      // Recessed stainless access-plate seam & fasteners
      g.strokeStyle = 'rgba(180, 185, 198, 0.26)';
      g.lineWidth = 4;
      g.strokeRect(10, 34, w - 20, h - 68);
      g.fillStyle = '#d4a616';
      g.fillRect(0, 0, w, 14);
      g.fillStyle = '#c8081e';
      g.fillRect(0, 14, w, 10);
      g.fillRect(0, h - 24, w, 10);
      g.fillStyle = '#d4a616';
      g.fillRect(0, h - 14, w, 14);
    }, { repeatX: 3, repeatY: 1 });
    const combMat = new THREE.MeshStandardMaterial({
      map: combTex,
      roughness: 0.24,
      metalness: 0.84
    });
    addMesh(new THREE.PlaneGeometry(1.76, 1.35), combMat, -105.89, floorY + 0.004, -15.35, -Math.PI / 2, 0, 0);

    // 5B. Grounded 360-Degree Corner Potted Monstera Deliciosa Planter beside Right Balustrade
    //     Reaches naturally into POV-18 top-right margin (ZERO floating mid-air leaves in ROAM-10!)
    const potX = -103.05;
    const potZ = -15.62;
    const potMat = new THREE.MeshStandardMaterial({
      color: '#2b221e',
      roughness: 0.34,
      metalness: 0.65
    });
    const soilTex = makeCanvasTex(THREE, 128, 128, (g, w, h) => {
      g.fillStyle = '#1b1410';
      g.fillRect(0, 0, w, h);
      for (let i = 0; i < 65; i++) {
        const px = ((i * 53) % (w - 12)) + 6;
        const py = ((i * 37) % (h - 12)) + 6;
        g.fillStyle = i % 3 === 0 ? '#322923' : '#241c17';
        g.beginPath();
        g.arc(px, py, 3 + (i % 4), 0, Math.PI * 2);
        g.fill();
      }
    });
    const soilMat = new THREE.MeshStandardMaterial({ map: soilTex, roughness: 0.88, metalness: 0.04 });
    const stemMat = new THREE.MeshStandardMaterial({ color: '#244014', roughness: 0.65, metalness: 0.04 });

    addContactShadow(potX, potZ, 0.72, 0.72);
    addMesh(new THREE.CylinderGeometry(0.24, 0.19, 0.68, 14), potMat, potX, floorY + 0.34, potZ);
    addMesh(new THREE.CylinderGeometry(0.252, 0.252, 0.045, 14), darkBronzeTrimMat, potX, floorY + 0.68, potZ);
    addMesh(new THREE.CylinderGeometry(0.228, 0.224, 0.028, 14), darkBronzeTrimMat, potX, floorY + 0.36, potZ);
    addMesh(new THREE.CylinderGeometry(0.22, 0.22, 0.02, 12), soilMat, potX, floorY + 0.66, potZ);

    // Shaded 512x512 fenestrated Monstera deliciosa leaf texture w/ opaque destination-out notches
    const monsteraTex = makeCanvasTex(THREE, 256, 256, (g, w, h) => {
      g.clearRect(0, 0, w, h);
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

      const sheen = g.createRadialGradient(w * 0.42, h * 0.34, 16, w * 0.45, h * 0.42, w * 0.38);
      sheen.addColorStop(0.0, 'rgba(128, 174, 72, 0.36)');
      sheen.addColorStop(0.55, 'rgba(72, 118, 36, 0.12)');
      sheen.addColorStop(1.0, 'rgba(20, 42, 10, 0.0)');
      g.fillStyle = sheen;
      g.fill();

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

      g.strokeStyle = 'rgba(138, 178, 76, 0.78)';
      g.lineWidth = 8;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(w * 0.08, h * 0.50);
      g.quadraticCurveTo(w * 0.50, h * 0.47, w * 0.90, h * 0.46);
      g.stroke();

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
    }, { logicalW: 512, logicalH: 512 });

    const monsteraMat = new THREE.MeshStandardMaterial({
      map: monsteraTex,
      emissive: '#1e080c',
      emissiveIntensity: 0.16,
      alphaTest: 0.45,
      roughness: 0.34,
      metalness: 0.04,
      side: THREE.DoubleSide
    });

    const makeCurvedLeafGeo = (lw, lh, archDroop) => {
      const geo = new THREE.PlaneGeometry(lw, lh, 5, 3);
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const u = Math.max(0, Math.min(1, (x + lw * 0.5) / lw));
        const droopY = -Math.pow(Math.max(0, 1.0 - u), 1.8) * archDroop;
        const cupZ = Math.sin(u * Math.PI) * 0.05 - Math.abs(y) * 0.16;
        pos.setY(i, y + droopY);
        pos.setZ(i, cupZ);
      }
      geo.computeVertexNormals();
      return geo;
    };

    const leafGeoMain = makeCurvedLeafGeo(0.56, 0.40, 0.11);
    const leafGeoSub = makeCurvedLeafGeo(0.46, 0.34, 0.09);

    // Sculpted botanical stems arching cleanly from the grounded planter pot up to every leaf!
    const stemDefs = [
      { tip: [-103.56, fy + 2.38, -15.48], mid: [-103.22, fy + 1.62, -15.56], geo: leafGeoMain, rot: [0.14, -0.22, -0.14] },
      { tip: [-103.40, fy + 2.18, -15.44], mid: [-103.16, fy + 1.48, -15.54], geo: leafGeoSub, rot: [-0.06, -0.30, -0.32] },
      { tip: [-102.78, fy + 1.72, -15.72], mid: [-102.96, fy + 1.24, -15.66], geo: leafGeoSub, rot: [0.22, 2.55, 0.18] },
      { tip: [-103.06, fy + 1.48, -15.92], mid: [-103.04, fy + 1.12, -15.74], geo: leafGeoSub, rot: [0.28, 1.45, -0.12] },
      { tip: [-102.82, fy + 1.26, -15.44], mid: [-102.95, fy + 0.96, -15.52], geo: leafGeoSub, rot: [0.18, -2.35, 0.14] },
      { tip: [-103.32, fy + 1.22, -15.80], mid: [-103.18, fy + 0.94, -15.70], geo: leafGeoSub, rot: [0.24, 0.72, -0.16] }
    ];
    for (const sd of stemDefs) {
      const c = new THREE.CatmullRomCurve3([
        new THREE.Vector3(potX, floorY + 0.64, potZ),
        new THREE.Vector3(sd.mid[0], sd.mid[1], sd.mid[2]),
        new THREE.Vector3(sd.tip[0] + 0.14, sd.tip[1] - 0.02, sd.tip[2])
      ]);
      addMesh(new THREE.TubeGeometry(c, 10, 0.015, 5, false), stemMat, 0, 0, 0);
      addMesh(sd.geo, monsteraMat, sd.tip[0], sd.tip[1], sd.tip[2], sd.rot[0], sd.rot[1], sd.rot[2]);
    }
  }

  // ==========================================================================
  // 6. GLOSSY DARK OBSIDIAN-CHARCOAL & ANTIQUE-BRONZE STRIPED FOYER FLOOR
  //    (y = fy + 0.036, low grazing env glare -> rich stripes from ALL 360 deg!)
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

    const floorAlbedoTex = makeCanvasTex(THREE, 512, 512, (g, w, h) => {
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

        const plankCenterU = (curX + sw * 0.5) / w;
        const distFromLogo = Math.abs(plankCenterU - 0.48);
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

        const distFromImax = Math.abs(plankCenterU - 0.15);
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

      const wallAo = g.createLinearGradient(0, 0, 0, 30);
      wallAo.addColorStop(0.0, 'rgba(4, 1, 2, 0.78)');
      wallAo.addColorStop(1.0, 'rgba(4, 1, 2, 0.0)');
      g.fillStyle = wallAo;
      g.fillRect(0, 0, w, 30);
    }, { logicalW: 1024, logicalH: 1024 });

    const floorEmissiveTex = makeCanvasTex(THREE, 256, 256, (g, w, h) => {
      g.fillStyle = '#020102';
      g.fillRect(0, 0, w, h);
      let curX = 0;
      for (const sp of stripeSpecs) {
        const sw = sp.w * w;
        const u = (curX + sw * 0.5) / w;
        const dLogo = Math.abs(u - 0.48);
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
    }, { logicalW: 512, logicalH: 512 });

    const floorRoughnessTex = makeCanvasTex(THREE, 512, 512, (g, w, h) => {
      g.fillStyle = '#242424';
      g.fillRect(0, 0, w, h);
      let curX = 0;
      for (let i = 0; i < stripeSpecs.length; i++) {
        const sp = stripeSpecs[i];
        const sw = sp.w * w;
        // Obsidian tiles = tighter mirror polish; bronze-stone stripes = satin sheen
        const rv = Math.round(28 + (1.0 - sp.gloss) * 34);
        g.fillStyle = `rgb(${rv},${rv},${rv})`;
        g.fillRect(curX, 0, sw + 1, h);
        // Matte grout seams
        g.fillStyle = '#c8c8c8';
        g.fillRect(curX, 0, 2, h);
        for (let ty = (i % 2) * 55; ty < h; ty += 110) g.fillRect(curX, ty, sw, 2);
        curX += sw;
      }
    }, { linear: true });

    // Calibrated envMapIntensity: 0.45 keeps stripes dark & glossy even at grazing ROAM-10 angles!
    const foyerFloorMat = new THREE.MeshStandardMaterial({
      map: floorAlbedoTex,
      roughnessMap: floorRoughnessTex,
      emissive: '#ffffff',
      emissiveMap: floorEmissiveTex,
      emissiveIntensity: 0.70,
      roughness: 1.0,
      metalness: 0.24,
      envMapIntensity: 0.45
    });
    addMesh(new THREE.PlaneGeometry(flW, flD), foyerFloorMat, flCenterX, floorY, flCenterZ, -Math.PI / 2, 0, 0);

    const floorTrimSideGeo = new THREE.BoxGeometry(0.14, 0.006, flD);
    for (const bx of [flCenterX - flW * 0.5, flCenterX + flW * 0.5]) {
      addMesh(floorTrimSideGeo, darkBronzeTrimMat, bx, floorY + 0.001, flCenterZ);
    }
    addMesh(new THREE.BoxGeometry(flW + 0.14, 0.006, 0.14), darkBronzeTrimMat, flCenterX, floorY + 0.001, -11.45);
  }

  // ==========================================================================
  // 7. CALIBRATED PURE-CRIMSON ARCHITECTURAL LIGHTING RIG (FLOOR-4 GATED!)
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
  addFoyerLight('#ff001a', 3.8, 11.0, 1.65, -105.4, fy + 3.75, -17.50);
  addFoyerLight('#ff0016', 4.2, 5.5, 1.78, -107.18, fy + 1.40, -16.05);
  // Warm yellow Maybank spill elevated cleanly above sign face (zero specular glare on 'Maybank' text!)
  addFoyerLight('#ffd034', 1.5, 4.4, 1.85, -112.55, fy + 3.65, -20.10);

  function onFloorChange(floorIdx) {
    const active = floorIdx === 4;
    for (let i = 0; i < foyerLights.length; i++) {
      const l = foyerLights[i];
      if (l.userData && l.userData._harvestedLight) {
        l.userData._active = active;
        l.visible = false;
      } else {
        l.visible = active;
      }
    }
  }

  function update(_dt, elapsed) {
    const t = Number.isFinite(elapsed) ? elapsed : 0;
    const pulse = 1.0 + Math.sin(t * 1.85) * 0.04;
    if (tgvHaloMat) {
      tgvHaloMat.emissiveIntensity = 1.42 * pulse;
    }
    for (let i = 0; i < foyerLights.length; i++) {
      const l = foyerLights[i];
      if (!l.visible && !(l.userData && l.userData._harvestedLight && l.userData._active)) continue;
      const base = l.userData.baseIntensity || 4.0;
      l.intensity = base * (1.0 + Math.sin(t * 1.85 + i * 0.7) * 0.05);
    }
  }

  return {
    group,
    animatedObjects,
    onFloorChange,
    update
  };
}
