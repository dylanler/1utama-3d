// ============================================================================
// POV-30 HERO MODULE — The Oval 6-Story Grand Atrium (360° Persistent Architecture)
// Round-32 Phase 2 Systemic Cleanliness & Cohesion:
//   - SINGLE 360° Oval Geometric Diamond-LED Ceiling Owner (1F y=17.28m, 2F y=23.28m):
//     * Deleted stale `oval-rim` rectangle hole (131.4..144.6, -19.8..-15.2)
//     * Sweeps unbroken 360° across x = 112..173, z = -23..+23 at floorY + 5.28m
//       (>= 5.28m clearance above storeH=4.96 -> ZERO clipped signs, ZERO 3-ceiling clash!)
//     * Cleanly notched on West edge for Highstreet connector escalators (nw-up/dn)
//       and punched strictly for the real Oval atrium void & East panoramic lift shaft
//   - Persistent 360° Curved Backlit Milk-White LG->GF Oval Rim Diffuser Panels &
//     Matte Warm-Stone 1F/2F Balcony Edge Fascias (exact flush butt-joints against
//     East lift bridge AND West/East cantilevered `oval-x` escalator landing decks!)
//   - ZERO Straddling Mutant Brand-A-over-Brand-B Storefront Overlays (Bug #6):
//     ALL GF / 1F / 2F perimeter stores render cleanly 1:1 from mallLayout.js +
//     mallArchitecture.js with zero duplicated/colliding facades!
//   - ZERO onFloorChange pop-in, ZERO corridor wall cells, ZERO MeshPhysicalMaterial!
// ============================================================================

import { internMaterial } from '../../engine/materialRegistry.js';
import { compileStaticBatch } from '../../engine/chunkCompiler.js';
import { getTierTexScale } from '../../engine/textureEngine.js';

function makeCanvasTexture(THREE, width, height, drawFn, { repeatX = 1, repeatY = 1, wrapRepeat = false, isSignage = false } = {}) {
  if (typeof document === 'undefined') {
    const data = new Uint8Array([220, 216, 210, 255]);
    const fallback = new THREE.DataTexture(data, 1, 1);
    fallback.needsUpdate = true;
    return fallback;
  }
  const s = isSignage ? Math.max(0.5, getTierTexScale()) : getTierTexScale();
  const rw = Math.max(64, Math.round((width * s) / 8) * 8);
  const rh = Math.max(64, Math.round((height * s) / 8) * 8);
  const canvas = document.createElement('canvas');
  canvas.width = rw;
  canvas.height = rh;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.save();
  if (rw !== width || rh !== height) {
    ctx.scale(rw / width, rh / height);
  }
  drawFn(ctx, width, height);
  ctx.restore();
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  if (wrapRepeat || repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  } else {
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
  }
  tex.anisotropy = 8;
  return tex;
}

// Lightweight ribbon strip geometry builder along exact elliptical Oval rim arc spans (1 draw call per tier!)
// Arc spans cleanly butt flush against East lift bridge (|a| <= 0.37) and North West/East cantilevered
// `oval-x` escalator landing decks (a in [4.267, 4.448] and [4.977, 5.158]) with 0.000m gaps or overlap!
const OVAL_RIM_ARC_SPANS = [
  [0.37, 4.267],               // South -> West -> North-West up to West oval-x landing deck
  [4.448, 4.977],              // Center-North rim cleanly between West & East oval-x landing decks
  [5.158, Math.PI * 2 - 0.37]  // North-East from East oval-x landing deck down to East lift bridge
];

function buildEllipticalBandGeo(THREE, cx, cz, rx, rz, yBot, yTop, segsPerFullCircle = 64, uvTileU = 1, arcSpans = OVAL_RIM_ARC_SPANS) {
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];
  let vCursor = 0;

  for (const [aStart, aEnd] of arcSpans) {
    const span = aEnd - aStart;
    if (span <= 1e-4) continue;
    const count = Math.max(2, Math.ceil((span / (Math.PI * 2)) * segsPerFullCircle));
    for (let i = 0; i < count; i++) {
      const a0 = aStart + (i / count) * span;
      const a1 = aStart + ((i + 1) / count) * span;

      const x0 = cx + Math.cos(a0) * rx;
      const z0 = cz + Math.sin(a0) * rz;
      const x1 = cx + Math.cos(a1) * rx;
      const z1 = cz + Math.sin(a1) * rz;

      // Inward-facing normal pointing toward atrium center
      const nx0 = -Math.cos(a0) / rx;
      const nz0 = -Math.sin(a0) / rz;
      const nl0 = Math.hypot(nx0, nz0) || 1;
      const nx1 = -Math.cos(a1) / rx;
      const nz1 = -Math.sin(a1) / rz;
      const nl1 = Math.hypot(nx1, nz1) || 1;

      const u0 = (a0 / (Math.PI * 2)) * uvTileU;
      const u1 = (a1 / (Math.PI * 2)) * uvTileU;

      positions.push(
        x0, yBot, z0,
        x1, yBot, z1,
        x1, yTop, z1,
        x0, yTop, z0
      );
      normals.push(
        nx0 / nl0, 0, nz0 / nl0,
        nx1 / nl1, 0, nz1 / nl1,
        nx1 / nl1, 0, nz1 / nl1,
        nx0 / nl0, 0, nz0 / nl0
      );
      uvs.push(u0, 0, u1, 0, u1, 1, u0, 1);

      indices.push(
        vCursor, vCursor + 1, vCursor + 2,
        vCursor, vCursor + 2, vCursor + 3
      );
      vCursor += 4;
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

// ----------------------------------------------------------------------------
// 1. HIGH-RES PROCEDURAL OVAL CEILING & BACKLIT MILK-WHITE RIM TEXTURES
// ----------------------------------------------------------------------------

function createDarkTaupeDiamondCeilingTextures(THREE) {
  // Real 1 Utama Oval 1F/2F ceilings: large ~5.4m geometric diamonds in deep warm
  // matte dark-taupe acoustic coffers cut by razor-sharp crisp glowing white LED tubes!
  const draw = (ctx, w, h, isEmissive) => {
    ctx.fillStyle = isEmissive ? '#000000' : '#2d2a26';
    ctx.fillRect(0, 0, w, h);

    if (!isEmissive) {
      // Deep warm matte taupe-charcoal recessed acoustic diamond coffers
      const fillDiamond = (cx, cy, half) => {
        const rg = ctx.createRadialGradient(cx, cy, half * 0.12, cx, cy, half * 0.96);
        rg.addColorStop(0.0, '#443f39');
        rg.addColorStop(0.68, '#322e29');
        rg.addColorStop(1.0, '#211e1b');
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.moveTo(cx, cy - half);
        ctx.lineTo(cx + half, cy);
        ctx.lineTo(cx, cy + half);
        ctx.lineTo(cx - half, cy);
        ctx.closePath();
        ctx.fill();
      };

      fillDiamond(w * 0.5, h * 0.5, w * 0.48);
      fillDiamond(0, 0, w * 0.48);
      fillDiamond(w, 0, w * 0.48);
      fillDiamond(0, h, w * 0.48);
      fillDiamond(w, h, w * 0.48);

      // Recessed dark shadow-gap channels flanking each white LED strip
      ctx.strokeStyle = '#151311';
      ctx.lineWidth = Math.max(12, w * 0.043);
      for (const [x0, y0, x1, y1] of [
        [-w * 0.5, 0, w * 0.5, h],
        [w * 0.5, 0, w * 1.5, h],
        [w * 0.5, 0, -w * 0.5, h],
        [w * 1.5, 0, w * 0.5, h]
      ]) {
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      }
    }

    // Razor-sharp crisp pure-white linear LED geometric diamond tubes (NO blurry fog washout!)
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = isEmissive ? Math.max(6, w * 0.0176) : Math.max(7, w * 0.0195);
    for (const [x0, y0, x1, y1] of [
      [-w * 0.5, 0, w * 0.5, h],
      [w * 0.5, 0, w * 1.5, h],
      [w * 0.5, 0, -w * 0.5, h],
      [w * 1.5, 0, w * 0.5, h]
    ]) {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    }

    // Crisp recessed warm pinhole downlights centered in each diamond coffer
    const dlOuterR = Math.max(6, w * 0.0156);
    const dlInnerR = Math.max(4, w * 0.0098);
    for (const [dx, dy] of [
      [w * 0.5, h * 0.5],
      [0, 0], [w, 0], [0, h], [w, h]
    ]) {
      if (!isEmissive) {
        ctx.fillStyle = '#1a1816';
        ctx.beginPath();
        ctx.arc(dx, dy, dlOuterR, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = isEmissive ? '#ffefc8' : '#fffdf4';
      ctx.beginPath();
      ctx.arc(dx, dy, dlInnerR, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  // ShapeGeometry UVs are in world meters -> repeat = 1 / 5.4m (~5.4m per diamond bay!)
  const rep = 0.185;
  const map = makeCanvasTexture(THREE, 512, 512, (c, w, h) => draw(c, w, h, false), { repeatX: rep, repeatY: rep, wrapRepeat: true });
  const emissiveMap = makeCanvasTexture(THREE, 512, 512, (c, w, h) => draw(c, w, h, true), { repeatX: rep, repeatY: rep, wrapRepeat: true });
  return { map, emissiveMap };
}

function createBacklitMilkDiffuserTextures(THREE) {
  // Continuous luminous frosted milk-white backlit translucent lightbox panels w/ crisp slim vertical dark mullions!
  // wrapRepeat: true is CRITICAL because buildEllipticalBandGeo tiles U across 0..28 panels!
  const draw = (ctx, w, h, isEmissive) => {
    const bg = ctx.createRadialGradient(w * 0.5, h * 0.5, 20, w * 0.5, h * 0.5, w * 0.68);
    if (isEmissive) {
      bg.addColorStop(0.0, '#fffbf0');
      bg.addColorStop(0.76, '#f4ecdc');
      bg.addColorStop(1.0, '#ddd4c0');
    } else {
      bg.addColorStop(0.0, '#ffffff');
      bg.addColorStop(0.76, '#f6f1e6');
      bg.addColorStop(1.0, '#e4ddd0');
    }
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Crisp slim dark-bronze vertical panel mullions dividing every curved diffuser panel
    ctx.fillStyle = isEmissive ? '#000000' : '#262a32';
    ctx.fillRect(0, 0, 5, h);
    ctx.fillRect(w - 5, 0, 5, h);
    // Crisp slim top & bottom dark-bronze shadow reveal trims
    ctx.fillRect(0, 0, w, 8);
    ctx.fillRect(0, h - 8, w, 8);
  };

  return {
    map: makeCanvasTexture(THREE, 256, 256, (c, w, h) => draw(c, w, h, false), { repeatX: 1, repeatY: 1, wrapRepeat: true }),
    emissiveMap: makeCanvasTexture(THREE, 256, 256, (c, w, h) => draw(c, w, h, true), { repeatX: 1, repeatY: 1, wrapRepeat: true })
  };
}

// ----------------------------------------------------------------------------
// 2. MAIN MODULE EXPORT — build(ctx) (100% persistent across LG..3F, 0 pop-in!)
// ----------------------------------------------------------------------------

export function build(ctx) {
  const { THREE, group, FLOORS } = ctx;
  const ov = (ctx.BOUNDS && ctx.BOUNDS.ovalVoid) || { cx: 138.0, cz: 0.0, rx: 19.5, rz: 12.8 };

  const YGF = FLOORS && FLOORS[1] ? FLOORS[1].y : 6.0;
  const Y1F = FLOORS && FLOORS[2] ? FLOORS[2].y : 12.0;
  const Y2F = FLOORS && FLOORS[3] ? FLOORS[3].y : 18.0;

  const root = new THREE.Group();
  root.name = 'POV30_OvalGrandAtrium_Persistent';
  group.add(root);

  // Persistent multi-storey Oval atrium architectural shell (noMerge=true keeps 1F & 2F
  // dark-taupe diamond LED ceilings & backlit rim fascia 100% visible when standing on
  // GF POV-30 AND 2F POV-31 with ZERO onFloorChange pop-in and ultra-lean 13 draw calls!)
  const atriumShell = new THREE.Group();
  atriumShell.name = 'POV30_OvalMultiFloorAtriumShell';
  atriumShell.userData.noMerge = true;
  root.add(atriumShell);

  // ---- Shared Calibrated PBR Materials (ZERO MeshPhysicalMaterial / transmission!) ----
  const milkPair = createBacklitMilkDiffuserTextures(THREE);
  const backlitMilkFasciaMat = internMaterial(new THREE.MeshStandardMaterial({
    map: milkPair.map,
    emissive: '#ffffff',
    emissiveMap: milkPair.emissiveMap,
    emissiveIntensity: 0.84, // Luminous warm frosted milk-white backlit Oval glow across all curved panels!
    roughness: 0.28,
    metalness: 0.04,
    side: THREE.DoubleSide
  }));

  const warmTaupeBalconyMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#9b958c', // Deepened matte warm-stone 1F & 2F Oval balcony fascia (eliminates whiteout!)
    roughness: 0.76,
    metalness: 0.04,
    envMapIntensity: 0.16,
    side: THREE.DoubleSide
  }));

  const darkBronzeTrimMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#20242c',
    roughness: 0.38,
    metalness: 0.68,
    side: THREE.DoubleSide
  }));

  const diamondTex = createDarkTaupeDiamondCeilingTextures(THREE);
  const diamondCeilMat = internMaterial(new THREE.MeshStandardMaterial({
    map: diamondTex.map,
    emissive: '#ffffff',
    emissiveMap: diamondTex.emissiveMap,
    emissiveIntensity: 1.48, // Crisp glowing pure-white diamond channels in deep matte taupe coffers!
    roughness: 0.86,
    metalness: 0.04,
    envMapIntensity: 0.14,
    side: THREE.DoubleSide
  }));

  // ==========================================================================
  // 1. SINGLE UNBROKEN 360° OVAL DARK-TAUPE GEOMETRIC DIAMOND LED CEILING (1F & 2F)
  //    Seated cleanly at y = 17.28m (1F) & y = 23.28m (2F) — floorY + 5.28m!
  //    * Strictly above storeH = 4.96m (ZERO ceiling-clipped store signs!)
  //    * Sweeps unbroken 360° across x = 112..173, z = -23..+23 (stale oval-rim
  //      North rectangle hole DELETED -> ZERO 3-ceiling clash!)
  //    * Clean West notches for Highstreet connector escalators (nw-up/dn x<=114.46, z=±17.4)
  //      and exact interior cutouts ONLY for the real Oval void & East panoramic lift shaft!
  // ==========================================================================
  {
    const rxIn = ov.rx + 0.12; // 19.62
    const rzIn = ov.rz + 0.12; // 12.92

    function makeEllipseHole(cx, cz, rx, rz, segs = 56) {
      const p = new THREE.Path();
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        const x = cx + Math.cos(a) * rx;
        const z = cz + Math.sin(a) * rz;
        if (i === 0) p.moveTo(x, z);
        else p.lineTo(x, z);
      }
      p.closePath();
      return p;
    }

    function makeRectHole(xMin, xMax, zMin, zMax) {
      const p = new THREE.Path();
      p.moveTo(xMin, zMin);
      p.lineTo(xMax, zMin);
      p.lineTo(xMax, zMax);
      p.lineTo(xMin, zMax);
      p.closePath();
      return p;
    }

    // Full 360° Oval perimeter soffit polygon spanning x = 112.0..173.0, z = -23.0..+23.0
    // with clean West perimeter notches clearing nw-up/dn escalator headroom (xMax = 114.46, z = ±17.4)
    const ceilShape = new THREE.Shape();
    ceilShape.moveTo(112.0, -23.0);
    ceilShape.lineTo(173.0, -23.0);
    ceilShape.lineTo(173.0, 23.0);
    ceilShape.lineTo(112.0, 23.0);
    // Clean West notch around South Highstreet connector escalator (nw-dn: x<=114.46, z in [16.72..18.08])
    ceilShape.lineTo(112.0, 18.22);
    ceilShape.lineTo(114.65, 18.22);
    ceilShape.lineTo(114.65, 16.58);
    ceilShape.lineTo(112.0, 16.58);
    // Clean West notch around North Highstreet connector escalator (nw-up: x<=114.46, z in [-18.08..-16.72])
    ceilShape.lineTo(112.0, -16.58);
    ceilShape.lineTo(114.65, -16.58);
    ceilShape.lineTo(114.65, -18.22);
    ceilShape.lineTo(112.0, -18.22);
    ceilShape.closePath();

    // Hole 1: Real Oval open atrium void
    ceilShape.holes.push(makeEllipseHole(ov.cx, ov.cz, rxIn, rzIn, 56));
    // Hole 2: East twin panoramic lift shaft (x = 158.2..162.4, z = -4.4..+4.4)
    ceilShape.holes.push(makeRectHole(158.2, 162.4, -4.4, 4.4));

    const ceilGeo = new THREE.ShapeGeometry(ceilShape);
    for (const ceilY of [Y1F + 5.28, Y2F + 5.28]) {
      // rotation.x = +PI/2 maps Shape (x, z) -> World (x, ceilY, z) facing DOWN (-Y)
      const ceilMesh = new THREE.Mesh(ceilGeo, diamondCeilMat);
      ceilMesh.position.set(0, ceilY, 0);
      ceilMesh.rotation.set(Math.PI / 2, 0, 0);
      atriumShell.add(ceilMesh);

      // Single-draw-call dark-bronze inner soffit rim collar encircling the 1F & 2F Oval void edge
      const collarGeo = buildEllipticalBandGeo(THREE, ov.cx, ov.cz, rxIn, rzIn, ceilY - 0.12, ceilY + 0.04, 64, 1);
      atriumShell.add(new THREE.Mesh(collarGeo, darkBronzeTrimMat));
    }
  }

  // ==========================================================================
  // 2. PERSISTENT 360° BACKLIT MILK-WHITE LG->GF RIM FASCIA + MATTE WARM-STONE
  //    1F & 2F BALCONY SLAB EDGE FASCIAS (1 draw call each! 0 wall cells!)
  //    Strictly between slab underside and floor surface (never crosses y = floorY + 1.15m!)
  //    Cleanly parted at East lift bridge AND West/East cantilevered oval-x landings!
  // ==========================================================================
  {
    const rxRim = ov.rx - 0.05; // 19.45 (flush proud of void collar facing atrium!)
    const rzRim = ov.rz - 0.05; // 12.75

    // 2A. Iconic LG->GF Continuous Backlit Milk-White Diffuser Fascia (y = 4.38..5.98, 28 curved panels!)
    const milkGeo = buildEllipticalBandGeo(THREE, ov.cx, ov.cz, rxRim, rzRim, YGF - 1.60, YGF - 0.02, 64, 28);
    atriumShell.add(new THREE.Mesh(milkGeo, backlitMilkFasciaMat));
    // Crisp dark-bronze top & bottom horizontal reveal rails framing the LG->GF backlit fascia
    atriumShell.add(new THREE.Mesh(buildEllipticalBandGeo(THREE, ov.cx, ov.cz, rxRim - 0.02, rzRim - 0.02, YGF - 0.05, YGF + 0.01, 64, 1), darkBronzeTrimMat));
    atriumShell.add(new THREE.Mesh(buildEllipticalBandGeo(THREE, ov.cx, ov.cz, rxRim - 0.02, rzRim - 0.02, YGF - 1.66, YGF - 1.58, 64, 1), darkBronzeTrimMat));

    // 2B. Matte Warm-Stone 1F (y = 10.68..11.96) & 2F (y = 16.68..17.96) Balcony Slab Edge Fascias
    //     Replaces blown-out chalk-white upper rims w/ authentic high-contrast matte taupe plaster & crisp dark reveals!
    for (const fy of [Y1F, Y2F]) {
      const stoneBandGeo = buildEllipticalBandGeo(THREE, ov.cx, ov.cz, rxRim, rzRim, fy - 1.32, fy - 0.04, 64, 1);
      atriumShell.add(new THREE.Mesh(stoneBandGeo, warmTaupeBalconyMat));
      const topRevealGeo = buildEllipticalBandGeo(THREE, ov.cx, ov.cz, rxRim - 0.02, rzRim - 0.02, fy - 0.06, fy + 0.01, 64, 1);
      const botRevealGeo = buildEllipticalBandGeo(THREE, ov.cx, ov.cz, rxRim - 0.02, rzRim - 0.02, fy - 1.38, fy - 1.30, 64, 1);
      atriumShell.add(new THREE.Mesh(topRevealGeo, darkBronzeTrimMat), new THREE.Mesh(botRevealGeo, darkBronzeTrimMat));
    }
  }

  // Locally compile persistent atriumShell meshes (collapsing 13 -> ~4 indexed draw calls while keeping noMerge persistence!)
  atriumShell.userData.noMerge = false;
  compileStaticBatch(atriumShell, { enableVertexPbr: true, freezeMatrices: true, pruneEmptyGroups: true });
  atriumShell.userData.noMerge = true;
  for (let i = 0; i < atriumShell.children.length; i++) {
    atriumShell.children[i].userData.noMerge = true;
  }

  return { group: root };
}
