// ============================================================================
// STAGE 3 FIDELITY MODULE: sys-indoor-architecture (Round-35 Photo-Matched)
// Non-overlapping mall-wide indoor architectural accents:
//  - 1F Highstreet North 5-ring stepped slate-blue oval medallions, ribbed
//    acoustic ceiling, downlights & milk-glass globe pendants
//  - 1F & 2F Oval 3D dropped rounded-diamond warm-taupe acoustic ceiling
//    islands w/ glowing recessed cove edges & dual pinhole downlights
//  - 2F Oval radial dark-slate brick-to-wood-plank floor transition w/ brass trim
//  - 2F Old Wing cylindrical column 3-tier slate-blue fluted base collars
//  - Old Wing Centre Court illuminated under-slab track spotlights, vaulted
//    skylight purlins, steel wind-brace tie trusses & West stained-glass oculus
//  - Old Wing Centre Court oak balustrade rails, corner newel caps & medallions
//  - Concourse planters (brass-rimmed, broad-leaf foliage) & multi-slat benches
// ============================================================================
import { createFidelityCanvasTexture } from '../../graphics/fidelity/index.js';
import { internMaterial } from '../../engine/materialRegistry.js';

function buildRoundedDiamondShape(THREE, halfLen, halfWid, cornerFrac = 0.24) {
  const f = Math.min(0.42, Math.max(0.05, cornerFrac));
  const pts = [
    [halfLen, 0],
    [0, halfWid],
    [-halfLen, 0],
    [0, -halfWid]
  ];
  const sh = new THREE.Shape();
  for (let i = 0; i < 4; i++) {
    const prev = pts[(i + 3) % 4];
    const curr = pts[i];
    const next = pts[(i + 1) % 4];
    const pInX = curr[0] + (prev[0] - curr[0]) * f;
    const pInY = curr[1] + (prev[1] - curr[1]) * f;
    const pOutX = curr[0] + (next[0] - curr[0]) * f;
    const pOutY = curr[1] + (next[1] - curr[1]) * f;
    if (i === 0) sh.moveTo(pInX, pInY);
    else sh.lineTo(pInX, pInY);
    sh.quadraticCurveTo(curr[0], curr[1], pOutX, pOutY);
  }
  sh.closePath();
  return sh;
}

function buildRadialEllipseRibbonGeo(THREE, cx, cz, rxIn, rzIn, rxOut, rzOut, aStart, aEnd, segs = 96, uScale = 0.52) {
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];

  const arcSteps = Math.max(8, segs);
  const rxMid = (rxIn + rxOut) * 0.5;
  const rzMid = (rzIn + rzOut) * 0.5;
  let arcDist = 0;
  let prevX = cx + Math.cos(aStart) * rxMid;
  let prevZ = cz + Math.sin(aStart) * rzMid;

  for (let i = 0; i <= arcSteps; i++) {
    const t = i / arcSteps;
    const a = aStart + t * (aEnd - aStart);
    const ca = Math.cos(a);
    const sa = Math.sin(a);

    const xm = cx + ca * rxMid;
    const zm = cz + sa * rzMid;
    if (i > 0) {
      arcDist += Math.hypot(xm - prevX, zm - prevZ);
      prevX = xm;
      prevZ = zm;
    }

    const xIn = cx + ca * rxIn;
    const zIn = cz + sa * rzIn;
    const xOut = cx + ca * rxOut;
    const zOut = cz + sa * rzOut;
    const u = arcDist * uScale;

    positions.push(xIn, 0, zIn, xOut, 0, zOut);
    normals.push(0, 1, 0, 0, 1, 0);
    uvs.push(u, 0, u, 1);

    if (i < arcSteps) {
      const b = i * 2;
      // Upward (+Y) front-facing winding along increasing angle (T x R = +Y)
      indices.push(b, b + 2, b + 3, b, b + 3, b + 1);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

export function build(ctx) {
  const { THREE, FLOORS, BOUNDS, group } = ctx;

  // 1. Old Wing Centre Court Vaulted End-Wall Compass-Rose Stained-Glass Oculus (256x256 compact leaded glass!)
  const oculusTex = createFidelityCanvasTexture(THREE, 'sys-arch-oculus-v2', 256, 256, (g, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    g.clearRect(0, 0, w, h);
    g.save();
    g.scale(w / 512, h / 512);
    const scx = 256;
    const scy = 256;
    g.beginPath();
    g.arc(scx, scy, 246, 0, Math.PI * 2);
    g.fillStyle = '#f3efe6';
    g.fill();
    g.beginPath();
    g.arc(scx, scy, 228, 0, Math.PI * 2);
    g.fillStyle = '#1d4ed8';
    g.fill();
    // Outer stained-glass turquoise/cobalt petal ring
    const outerCols = ['#0284c7', '#2563eb', '#0ea5e9', '#1d4ed8'];
    for (let i = 0; i < 16; i++) {
      const a0 = (i / 16) * Math.PI * 2;
      const a1 = ((i + 1) / 16) * Math.PI * 2;
      g.beginPath();
      g.moveTo(scx, scy);
      g.arc(scx, scy, 226, a0, a1);
      g.closePath();
      g.fillStyle = outerCols[i % outerCols.length];
      g.fill();
      g.strokeStyle = '#1e293b';
      g.lineWidth = 3;
      g.stroke();
    }
    // 8-point vivid crimson, gold, amber & turquoise compass-rose sunburst
    const segColors = ['#ef4444', '#facc15', '#38bdf8', '#f97316'];
    for (let i = 0; i < 8; i++) {
      const a0 = (i / 8) * Math.PI * 2;
      const a1 = ((i + 0.5) / 8) * Math.PI * 2;
      const a2 = ((i + 1) / 8) * Math.PI * 2;
      g.beginPath();
      g.moveTo(scx, scy);
      g.lineTo(scx + Math.cos(a0) * 218, scy + Math.sin(a0) * 218);
      g.lineTo(scx + Math.cos(a1) * 116, scy + Math.sin(a1) * 116);
      g.closePath();
      g.fillStyle = segColors[i % segColors.length];
      g.fill();
      g.strokeStyle = '#0f172a';
      g.lineWidth = 4;
      g.stroke();

      g.beginPath();
      g.moveTo(scx, scy);
      g.lineTo(scx + Math.cos(a1) * 116, scy + Math.sin(a1) * 116);
      g.lineTo(scx + Math.cos(a2) * 218, scy + Math.sin(a2) * 218);
      g.closePath();
      g.fillStyle = '#fef9c3';
      g.fill();
      g.stroke();
    }
    g.beginPath();
    g.arc(scx, scy, 56, 0, Math.PI * 2);
    g.fillStyle = '#fbbf24';
    g.fill();
    g.strokeStyle = '#7c2d12';
    g.lineWidth = 6;
    g.stroke();
    g.beginPath();
    g.arc(scx, scy, 26, 0, Math.PI * 2);
    g.fillStyle = '#fef3c7';
    g.fill();
    g.strokeStyle = '#1f2937';
    g.lineWidth = 5;
    g.beginPath();
    g.arc(scx, scy, 142, 0, Math.PI * 2);
    g.stroke();
    g.beginPath();
    g.arc(scx, scy, 226, 0, Math.PI * 2);
    g.stroke();
    g.restore();
  });

  // 1C. 1F Highstreet Ribbed Cream-Beige Linear Acoustic Ceiling Panel Texture
  const hsRibbedTex = createFidelityCanvasTexture(THREE, 'sys-arch-hs1f-ribbed', 256, 256, (g, w, h) => {
    g.fillStyle = '#ede6d8';
    g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 8) {
      g.fillStyle = '#d3c9b7';
      g.fillRect(0, y, w, 3);
      g.fillStyle = '#f6f2ea';
      g.fillRect(0, y + 3, w, 2);
    }
  });
  hsRibbedTex.wrapS = THREE.RepeatWrapping;
  hsRibbedTex.wrapT = THREE.RepeatWrapping;
  hsRibbedTex.repeat.set(16, 2);

  // 1D. 2F Oval Radial Dark-Slate Brick-to-Wood-Plank Floor Transition Texture
  const ovalSlateBrickTex = createFidelityCanvasTexture(
    THREE,
    'sys-arch-oval2f-slate-brick',
    512,
    256,
    (g, w, h) => {
      // Base dark charcoal mortar bed
      g.fillStyle = '#1f2329';
      g.fillRect(0, 0, w, h);

      // Inner stone coping band flush against Oval glass balustrade (v: 0..0.08)
      g.fillStyle = '#2d323a';
      g.fillRect(0, 0, w, 18);
      g.fillStyle = '#474e59';
      g.fillRect(0, 18, w, 3);

      // Running-bond dark-slate stone bricks transitioning radially outward (v: 0.08..0.92)
      const brickPalette = ['#313740', '#3a414c', '#2b3038', '#434a56', '#353b45', '#2e333c'];
      const rows = 7;
      const yTop = 22;
      const yBot = 234;
      const rowH = (yBot - yTop) / rows;
      const cols = 4;
      const brickW = w / cols;

      for (let r = 0; r < rows; r++) {
        const y0 = yTop + r * rowH;
        const offset = (r % 2) * (brickW * 0.5);
        for (let c = -1; c <= cols; c++) {
          const x0 = c * brickW + offset;
          const idx = Math.abs(r * 7 + c * 3) % brickPalette.length;
          g.fillStyle = brickPalette[idx];
          g.fillRect(x0 + 2, y0 + 2, brickW - 4, rowH - 4);
          // Subtle top chamfer sheen & honed slate micro-vein
          g.fillStyle = 'rgba(255,255,255,0.055)';
          g.fillRect(x0 + 3, y0 + 3, brickW - 6, 3);
          g.fillStyle = 'rgba(0,0,0,0.12)';
          g.fillRect(x0 + 3, y0 + rowH - 5, brickW - 6, 2);
        }
      }

      // Outer brushed-brass & dark-bronze threshold divider separating slate brick from honey-oak planks
      g.fillStyle = '#23262c';
      g.fillRect(0, 234, w, 5);
      g.fillStyle = '#c5a86a';
      g.fillRect(0, 239, w, 10);
      g.fillStyle = '#e5cf99';
      g.fillRect(0, 241, w, 2);
      g.fillStyle = '#3b2e22';
      g.fillRect(0, 249, w, 7);
    },
    { wrapS: THREE.RepeatWrapping, wrapT: THREE.ClampToEdgeWrapping }
  );
  ovalSlateBrickTex.anisotropy = 8;

  // 1E. 2F Old Wing Cylindrical Column Fluted Slate-Blue Collar Texture
  const owFlutedSlateTex = createFidelityCanvasTexture(
    THREE,
    'sys-arch-ow2f-fluted-slate',
    256,
    128,
    (g, w, h) => {
      g.fillStyle = '#cbd5e1';
      g.fillRect(0, 0, w, h);
      const flutes = 16;
      const fw = w / flutes;
      for (let i = 0; i < flutes; i++) {
        const x = i * fw;
        const grad = g.createLinearGradient(x, 0, x + fw, 0);
        grad.addColorStop(0.0, '#788ea3');
        grad.addColorStop(0.22, '#dce5ef');
        grad.addColorStop(0.50, '#eef3f8');
        grad.addColorStop(0.78, '#b2c3d4');
        grad.addColorStop(1.0, '#6a7f94');
        g.fillStyle = grad;
        g.fillRect(x, 0, fw, h);
      }
      // Subtle top & bottom shadow grooves
      g.fillStyle = 'rgba(15,23,42,0.22)';
      g.fillRect(0, 0, w, 6);
      g.fillRect(0, h - 6, w, 6);
    },
    { wrapS: THREE.RepeatWrapping, wrapT: THREE.ClampToEdgeWrapping }
  );
  owFlutedSlateTex.repeat.set(2, 1);
  owFlutedSlateTex.anisotropy = 4;

  // 2. Shared PBR Materials
  const whiteGypsumMat = new THREE.MeshStandardMaterial({ color: '#f3f1ec', roughness: 0.56, metalness: 0.04 });
  const medOakMat = new THREE.MeshStandardMaterial({ color: '#9c6b3f', roughness: 0.46, metalness: 0.08 });
  const walnutWoodMat = new THREE.MeshStandardMaterial({ color: '#4d3524', roughness: 0.52, metalness: 0.06 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: '#cfd7e0', roughness: 0.20, metalness: 0.88, envMapIntensity: 0.95 });
  const brushedBrassMat = new THREE.MeshStandardMaterial({ color: '#c5a86a', roughness: 0.30, metalness: 0.78, envMapIntensity: 0.85 });
  const darkSteelMat = new THREE.MeshStandardMaterial({ color: '#242932', roughness: 0.36, metalness: 0.74 });
  const pastelPinkWoodMat = new THREE.MeshStandardMaterial({ color: '#e8b4be', roughness: 0.52, metalness: 0.04 });
  const creamPlanterMat = new THREE.MeshStandardMaterial({ color: '#f0ece4', roughness: 0.42, metalness: 0.05 });
  const foliageDeepMat = new THREE.MeshStandardMaterial({ color: '#2d6a3e', roughness: 0.68, metalness: 0.02, side: THREE.DoubleSide });
  const foliageBrightMat = new THREE.MeshStandardMaterial({ color: '#478d4e', roughness: 0.64, metalness: 0.02, side: THREE.DoubleSide });
  const soilMat = new THREE.MeshStandardMaterial({ color: '#2e2218', roughness: 0.94 });
  const globePendantMat = new THREE.MeshStandardMaterial({
    color: '#fffef8',
    emissive: '#fff4d6',
    emissiveIntensity: 1.48,
    roughness: 0.16,
    metalness: 0.02
  });
  const spotLensMat = new THREE.MeshStandardMaterial({
    color: '#fffdf2',
    emissive: '#ffefc8',
    emissiveIntensity: 1.65,
    roughness: 0.12,
    metalness: 0.02
  });
  const hsSlateBlueMat = new THREE.MeshStandardMaterial({
    color: '#445263',
    roughness: 0.42,
    metalness: 0.14
  });
  const hsSlateMidMat = new THREE.MeshStandardMaterial({
    color: '#5a6a7d',
    roughness: 0.44,
    metalness: 0.10
  });
  const hsSlateLightMat = new THREE.MeshStandardMaterial({
    color: '#7a8a9c',
    roughness: 0.46,
    metalness: 0.08
  });
  const hsRibbedAcousticMat = new THREE.MeshStandardMaterial({
    map: hsRibbedTex,
    roughness: 0.56,
    metalness: 0.04
  });
  const oculusMat = new THREE.MeshStandardMaterial({
    map: oculusTex,
    emissive: '#fff8e0',
    emissiveMap: oculusTex,
    emissiveIntensity: 1.38,
    transparent: true,
    roughness: 0.20,
    side: THREE.DoubleSide
  });
  // Oval 3D dropped rounded-diamond acoustic ceiling island materials
  const ovalTaupeIslandMat = new THREE.MeshStandardMaterial({
    color: '#635a4f',
    roughness: 0.80,
    metalness: 0.04,
    envMapIntensity: 0.20
  });
  const ovalCoveGlowMat = new THREE.MeshStandardMaterial({
    color: '#fffef8',
    emissive: '#fff4da',
    emissiveIntensity: 1.55,
    roughness: 0.18,
    metalness: 0.02
  });
  const ovalBronzeRevealMat = new THREE.MeshStandardMaterial({
    color: '#22252b',
    roughness: 0.42,
    metalness: 0.62
  });
  const ovalSlateBrickMat = new THREE.MeshStandardMaterial({
    map: ovalSlateBrickTex,
    roughness: 0.42,
    metalness: 0.08,
    envMapIntensity: 0.55
  });
  // 2F Old Wing 3-tier slate-blue fluted column base collar materials
  const owSlateTier1Mat = new THREE.MeshStandardMaterial({
    color: '#3c526b',
    map: owFlutedSlateTex,
    roughness: 0.44,
    metalness: 0.14,
    envMapIntensity: 0.55
  });
  const owSlateTier2Mat = new THREE.MeshStandardMaterial({
    color: '#526d8a',
    map: owFlutedSlateTex,
    roughness: 0.44,
    metalness: 0.12,
    envMapIntensity: 0.55
  });
  const owSlateTier3Mat = new THREE.MeshStandardMaterial({
    color: '#6b88a6',
    map: owFlutedSlateTex,
    roughness: 0.46,
    metalness: 0.10,
    envMapIntensity: 0.55
  });

  const animatedObjects = [];

  // ==========================================================================
  // B3. 1F Highstreet North Signature 5-Ring Stepped Dark Slate-Blue Concentric
  //     Oval Ceiling Medallions, Ribbed Acoustic Ceiling, Downlights & Globes
  // ==========================================================================
  {
    const cy = FLOORS[2].y + 5.26;
    const acousticPadGeo = new THREE.BoxGeometry(58.0, 0.10, 4.65);
    const bulkheadFlatGeo = new THREE.BoxGeometry(58.4, 0.26, 0.34);
    const bulkheadRoundGeo = new THREE.CylinderGeometry(0.17, 0.17, 58.4, 12);
    const ringSpecs = [
      { r: 2.38, tube: 0.125, dy: -0.14, mat: hsSlateBlueMat },
      { r: 1.94, tube: 0.110, dy: -0.09, mat: whiteGypsumMat },
      { r: 1.52, tube: 0.100, dy: -0.04, mat: hsSlateMidMat },
      { r: 1.12, tube: 0.090, dy: 0.00, mat: hsSlateLightMat },
      { r: 0.74, tube: 0.075, dy: 0.03, mat: whiteGypsumMat }
    ];
    const ringGeos = ringSpecs.map((rs) => new THREE.TorusGeometry(rs.r, rs.tube, 10, 36));
    const coreGlowGeo = new THREE.CircleGeometry(0.66, 24);
    const dropRodGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.60, 6);
    const globeGeo = new THREE.SphereGeometry(0.30, 16, 12);
    const downlightBezelGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.03, 12);
    const downlightLensGeo = new THREE.CircleGeometry(0.085, 12);

    // North Highstreet (z = -11.5) ONLY — pov-28-hero.js owns South Highstreet (z = +11.5)
    for (const cz of [-11.5]) {
      const pad = new THREE.Mesh(acousticPadGeo, hsRibbedAcousticMat);
      pad.position.set(84.0, cy, cz);
      pad.castShadow = false;
      group.add(pad);
      for (const side of [-1, 1]) {
        const bz = cz + side * 2.42;
        const bhFlat = new THREE.Mesh(bulkheadFlatGeo, hsSlateBlueMat);
        bhFlat.position.set(84.0, cy - 0.10, bz);
        bhFlat.castShadow = false;
        const bhRound = new THREE.Mesh(bulkheadRoundGeo, hsSlateBlueMat);
        bhRound.rotation.z = Math.PI / 2;
        bhRound.position.set(84.0, cy - 0.18, bz - side * 0.08);
        bhRound.castShadow = false;
        group.add(bhFlat, bhRound);
      }

      for (const gx of [61.5, 70.5, 79.5, 88.5, 97.5, 106.5]) {
        for (let ri = 0; ri < ringSpecs.length; ri++) {
          const rs = ringSpecs[ri];
          const ring = new THREE.Mesh(ringGeos[ri], rs.mat);
          ring.rotation.x = Math.PI / 2;
          ring.scale.set(1.28, 0.80, 1.0);
          ring.position.set(gx, cy + rs.dy, cz);
          ring.castShadow = false;
          group.add(ring);
        }
        const coreGlow = new THREE.Mesh(coreGlowGeo, globePendantMat);
        coreGlow.rotation.x = Math.PI / 2;
        coreGlow.scale.set(1.28, 0.80, 1.0);
        coreGlow.position.set(gx, cy - 0.03, cz);
        const rod = new THREE.Mesh(dropRodGeo, chromeMat);
        rod.position.set(gx, cy - 0.34, cz);
        rod.castShadow = false;
        const globe = new THREE.Mesh(globeGeo, globePendantMat);
        globe.position.set(gx, cy - 0.78, cz);
        globe.castShadow = false;
        group.add(coreGlow, rod, globe);
      }

      // Recessed warm ceiling downlights between medallions along North Highstreet acoustic pad
      for (const dx of [57.0, 66.0, 75.0, 84.0, 93.0, 102.0, 111.0]) {
        for (const dz of [-1.45, 1.45]) {
          const bezel = new THREE.Mesh(downlightBezelGeo, darkSteelMat);
          bezel.position.set(dx, cy - 0.055, cz + dz);
          bezel.castShadow = false;
          const lens = new THREE.Mesh(downlightLensGeo, spotLensMat);
          lens.rotation.x = Math.PI / 2;
          lens.position.set(dx, cy - 0.072, cz + dz);
          lens.castShadow = false;
          group.add(bezel, lens);
        }
      }
    }
  }

  // ==========================================================================
  // B4. Old Wing Centre Court Under-Slab Illuminated Track Spotlights (1F-3F)
  // ==========================================================================
  {
    const trackRailGeo = new THREE.BoxGeometry(44.0, 0.06, 0.08);
    const spotHeadGeo = new THREE.CylinderGeometry(0.07, 0.085, 0.22, 8);
    const spotLensGeo = new THREE.CircleGeometry(0.068, 8);
    for (const fIdx of [2, 3, 4]) {
      const railY = FLOORS[fIdx].y - 0.62;
      for (const zE of [-10.25, 10.25]) {
        const rail = new THREE.Mesh(trackRailGeo, darkSteelMat);
        rail.position.set(-74.0, railY, zE);
        rail.castShadow = false;
        group.add(rail);
        const tilt = zE < 0 ? -0.45 : 0.45;
        for (let sx = -94.0; sx <= -54.0; sx += 5.0) {
          const sg = new THREE.Group();
          sg.position.set(sx, railY - 0.14, zE);
          sg.rotation.x = tilt;
          const spot = new THREE.Mesh(spotHeadGeo, darkSteelMat);
          spot.castShadow = false;
          const lens = new THREE.Mesh(spotLensGeo, spotLensMat);
          lens.rotation.x = Math.PI / 2;
          lens.position.y = -0.112;
          lens.castShadow = false;
          sg.add(spot, lens);
          group.add(sg);
        }
      }
    }
  }

  // ==========================================================================
  // B5. Old Wing Centre Court Vaulted Skylight Purlins, Wind-Brace Tie Trusses
  //     & West Stained-Glass Compass-Rose Oculus
  // ==========================================================================
  {
    const cc = BOUNDS.centreCourtVoid;
    const ccW = cc.xMax - cc.xMin;
    const ccD = cc.zMax - cc.zMin;
    const ccCX = (cc.xMin + cc.xMax) * 0.5;
    const purlinGeo = new THREE.CylinderGeometry(0.065, 0.065, ccW, 8);
    for (const frac of [0.22, 0.38, 0.50, 0.62, 0.78]) {
      const a = frac * Math.PI;
      const py = 30.08 + Math.sin(a) * 10.55 * 0.36;
      const pz = Math.cos(a) * 10.55;
      const purlin = new THREE.Mesh(purlinGeo, darkSteelMat);
      purlin.rotation.z = Math.PI / 2;
      purlin.position.set(ccCX, py, pz);
      purlin.castShadow = false;
      group.add(purlin);
    }

    // Horizontal dark-steel tension tie-rods & central space-frame collar rings spanning skylight vault
    const tieRodGeo = new THREE.CylinderGeometry(0.036, 0.036, ccD + 0.1, 8);
    const kingPostGeo = new THREE.CylinderGeometry(0.032, 0.032, 3.65, 8);
    const nodeRingGeo = new THREE.TorusGeometry(0.24, 0.045, 6, 16);
    for (const tx of [-93.5, -80.5, -67.5, -54.5]) {
      const tie = new THREE.Mesh(tieRodGeo, darkSteelMat);
      tie.rotation.x = Math.PI / 2;
      tie.position.set(tx, 30.22, 0);
      tie.castShadow = false;
      const king = new THREE.Mesh(kingPostGeo, darkSteelMat);
      king.position.set(tx, 32.04, 0);
      king.castShadow = false;
      const node = new THREE.Mesh(nodeRingGeo, chromeMat);
      node.rotation.y = Math.PI / 2;
      node.position.set(tx, 30.22, 0);
      node.castShadow = false;
      group.add(tie, king, node);
    }

    // West end-wall stained-glass compass-rose oculus strictly centered on vault axis (z=0, y=30.35)
    // (East oculus owned by pov-17-hero.js)
    const oculusGeo = new THREE.CircleGeometry(3.15, 36);
    const oculusFrameGeo = new THREE.TorusGeometry(3.22, 0.16, 10, 36);
    const oc = new THREE.Mesh(oculusGeo, oculusMat);
    oc.rotation.y = Math.PI / 2;
    oc.position.set(cc.xMin + 0.20, 30.35, 0);
    oc.castShadow = false;
    const fr = new THREE.Mesh(oculusFrameGeo, whiteGypsumMat);
    fr.rotation.y = Math.PI / 2;
    fr.position.set(cc.xMin + 0.20, 30.35, 0);
    fr.castShadow = false;
    group.add(oc, fr);
  }

  // ==========================================================================
  // B6. 1F & 2F OVAL 3D DROPPED ROUNDED-DIAMOND TAUPE ACOUSTIC CEILING ISLANDS
  //     WITH GLOWING RECESSED COVE EDGES (strictly y = floorY + 5.14..5.27m,
  //     flush below pov-30-hero.js 5.28m plane & 0.18m above 4.96m storefronts!)
  // ==========================================================================
  {
    const ov = BOUNDS.ovalVoid || { cx: 138.0, cz: 0.0, rx: 19.5, rz: 12.8 };
    const rxRing = ov.rx + 3.55; // 23.05m
    const rzRing = ov.rz + 3.05; // 15.85m

    // Shared 3D beveled rounded-diamond acoustic island geometry + recessed cove halo + bronze reveal collar
    const islandShape = buildRoundedDiamondShape(THREE, 1.85, 1.18, 0.26);
    const islandGeo = new THREE.ExtrudeGeometry(islandShape, {
      depth: 0.088,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.018,
      bevelSegments: 2,
      curveSegments: 8
    });

    const coveOuterShape = buildRoundedDiamondShape(THREE, 1.93, 1.25, 0.26);
    const coveInnerHole = buildRoundedDiamondShape(THREE, 1.72, 1.07, 0.26);
    coveOuterShape.holes.push(coveInnerHole);
    const coveGlowGeo = new THREE.ExtrudeGeometry(coveOuterShape, {
      depth: 0.026,
      bevelEnabled: false,
      curveSegments: 8
    });

    const revealShape = buildRoundedDiamondShape(THREE, 1.68, 1.04, 0.26);
    const revealGeo = new THREE.ExtrudeGeometry(revealShape, {
      depth: 0.042,
      bevelEnabled: false,
      curveSegments: 6
    });

    const pinholeBezelGeo = new THREE.CylinderGeometry(0.085, 0.085, 0.018, 10);
    const pinholeLensGeo = new THREE.CircleGeometry(0.064, 10);

    const islandStations = 16;
    for (const fIdx of [2, 3]) {
      const ceilTopY = FLOORS[fIdx].y + 5.27;
      for (let i = 0; i < islandStations; i++) {
        const a = ((i + 0.5) / islandStations) * Math.PI * 2;
        const ix = ov.cx + Math.cos(a) * rxRing;
        const iz = ov.cz + Math.sin(a) * rzRing;

        // Keep strictly clear of East panoramic lift shaft/bridge and West Highstreet connector escalators
        if (ix > 153.5 && Math.abs(iz) < 6.4) continue;
        if (ix < 117.2) continue;

        const tx = -Math.sin(a) * rxRing;
        const tz = Math.cos(a) * rzRing;
        const rotY = Math.atan2(-tz, tx);

        const ig = new THREE.Group();
        ig.position.set(ix, ceilTopY, iz);
        ig.rotation.y = rotY;

        // Recessed dark-bronze shadow collar tucked right against the 5.28m ceiling plane
        const reveal = new THREE.Mesh(revealGeo, ovalBronzeRevealMat);
        reveal.rotation.x = Math.PI / 2;
        reveal.position.y = 0.0;
        reveal.castShadow = false;

        // Glowing warm-white recessed cove perimeter light halo framing the dropped island
        const cove = new THREE.Mesh(coveGlowGeo, ovalCoveGlowMat);
        cove.rotation.x = Math.PI / 2;
        cove.position.y = -0.018;
        cove.castShadow = false;

        // Dropped 3D beveled warm-taupe acoustic island body (y: ceilTopY - 0.040 .. ceilTopY - 0.140)
        const body = new THREE.Mesh(islandGeo, ovalTaupeIslandMat);
        body.rotation.x = Math.PI / 2;
        body.position.y = -0.040;
        body.castShadow = false;

        ig.add(reveal, cove, body);

        // Dual flush recessed warm pinhole downlights centered along each island's major axis
        for (const ox of [-0.62, 0.62]) {
          const pb = new THREE.Mesh(pinholeBezelGeo, ovalBronzeRevealMat);
          pb.position.set(ox, -0.141, 0);
          pb.castShadow = false;
          const pl = new THREE.Mesh(pinholeLensGeo, spotLensMat);
          pl.rotation.x = Math.PI / 2;
          pl.position.set(ox, -0.151, 0);
          pl.castShadow = false;
          ig.add(pb, pl);
        }

        group.add(ig);
      }
    }
  }

  // ==========================================================================
  // C1. 2F OVAL RADIAL DARK-SLATE BRICK-TO-WOOD-PLANK FLOOR TRANSITION
  //     Seated strictly at y = Y2F + 0.011 (below Reflector y + 0.022 -> ZERO Z-fighting!)
  // ==========================================================================
  {
    const ov = BOUNDS.ovalVoid || { cx: 138.0, cz: 0.0, rx: 19.5, rz: 12.8 };
    const y2F = FLOORS[3].y;
    const bridgeGap = 0.42; // Cleanly parts flush at East lift bridge edges (|z| <= 5.2m)
    const slateRibbonGeo = buildRadialEllipseRibbonGeo(
      THREE,
      ov.cx,
      ov.cz,
      ov.rx + 0.24,
      ov.rz + 0.24,
      ov.rx + 2.55,
      ov.rz + 2.25,
      bridgeGap,
      Math.PI * 2 - bridgeGap,
      96,
      0.52
    );
    const slateRibbon = new THREE.Mesh(slateRibbonGeo, ovalSlateBrickMat);
    slateRibbon.position.y = y2F + 0.011;
    slateRibbon.receiveShadow = true;
    slateRibbon.castShadow = false;
    group.add(slateRibbon);
  }

  // ==========================================================================
  // C2. 2F OLD WING CYLINDRICAL COLUMNS — 3-TIER SLATE-BLUE FLUTED BASE COLLARS
  //     Wraps all 8 Old Wing Centre Court columns (x=-99,-82,-65,-49; z=±11.3)
  //     from y = 18.00m to y = 19.045m (flush below existing 19.075m CC wrap!)
  // ==========================================================================
  {
    const y2F = FLOORS[3].y;
    const kickGeo = new THREE.CylinderGeometry(0.688, 0.696, 0.045, 24);
    const tierSpecs = [
      { r: 0.675, y0: 0.04, h: 0.32, trimR: 0.684, mat: owSlateTier1Mat },
      { r: 0.635, y0: 0.37, h: 0.33, trimR: 0.644, mat: owSlateTier2Mat },
      { r: 0.595, y0: 0.71, h: 0.32, trimR: 0.604, mat: owSlateTier3Mat }
    ];
    const tierGeos = tierSpecs.map((ts) => new THREE.CylinderGeometry(ts.r, ts.r, ts.h, 24));
    const trimGeos = tierSpecs.map((ts) => new THREE.CylinderGeometry(ts.trimR, ts.trimR, 0.022, 24));
    const fluteRibGeos = tierSpecs.map((ts) => new THREE.BoxGeometry(0.026, ts.h - 0.02, 0.026));

    for (const cx of [-99, -82, -65, -49]) {
      for (const cz of [-11.3, 11.3]) {
        const kick = new THREE.Mesh(kickGeo, darkSteelMat);
        kick.position.set(cx, y2F + 0.0225, cz);
        kick.castShadow = false;
        group.add(kick);

        for (let ti = 0; ti < tierSpecs.length; ti++) {
          const ts = tierSpecs[ti];
          const midY = y2F + ts.y0 + ts.h * 0.5;

          const drum = new THREE.Mesh(tierGeos[ti], ts.mat);
          drum.position.set(cx, midY, cz);
          drum.castShadow = false;

          const trim = new THREE.Mesh(trimGeos[ti], chromeMat);
          trim.position.set(cx, y2F + ts.y0 + ts.h + 0.011, cz);
          trim.castShadow = false;

          group.add(drum, trim);

          // 16 genuine 3D vertical fluted ribs around each stepped slate-blue tier
          for (let f = 0; f < 16; f++) {
            const fa = (f / 16) * Math.PI * 2;
            const rib = new THREE.Mesh(fluteRibGeos[ti], ts.mat);
            rib.position.set(cx + Math.cos(fa) * (ts.r + 0.004), midY, cz + Math.sin(fa) * (ts.r + 0.004));
            rib.rotation.y = -fa;
            rib.castShadow = false;
            group.add(rib);
          }
        }
      }
    }
  }

  // ==========================================================================
  // D1. Old Wing Centre Court Atrium Warm Medium-Oak Top Rails, Corner Newels
  //     & Geometric Diamond Medallions (1F, 2F, 3F)
  // ==========================================================================
  {
    const cc = BOUNDS.centreCourtVoid;
    const ccW = cc.xMax - cc.xMin;
    const ccD = cc.zMax - cc.zMin;
    const ccCX = (cc.xMin + cc.xMax) * 0.5;
    const oakLongGeo = new THREE.BoxGeometry(ccW + 0.12, 0.065, 0.12);
    const oakShortGeo = new THREE.BoxGeometry(0.12, 0.065, ccD + 0.12);
    const newelCapGeo = new THREE.CylinderGeometry(0.082, 0.088, 0.11, 12);
    const medFrameGeo = new THREE.BoxGeometry(0.32, 0.32, 0.05);
    const medDiamondGeo = new THREE.BoxGeometry(0.18, 0.18, 0.06);

    for (const fIdx of [2, 3, 4]) {
      const fy = FLOORS[fIdx].y;
      for (const zE of [cc.zMin, cc.zMax]) {
        const rail = new THREE.Mesh(oakLongGeo, medOakMat);
        rail.position.set(ccCX, fy + 1.11, zE);
        rail.castShadow = false;
        group.add(rail);
        for (let mx = cc.xMin + 3.0; mx <= cc.xMax - 3.0; mx += 4.2) {
          const sq = new THREE.Mesh(medFrameGeo, darkSteelMat);
          sq.position.set(mx, fy + 0.58, zE);
          sq.castShadow = false;
          const dm = new THREE.Mesh(medDiamondGeo, chromeMat);
          dm.position.set(mx, fy + 0.58, zE);
          dm.rotation.z = Math.PI / 4;
          dm.castShadow = false;
          group.add(sq, dm);
        }
      }
      for (const xE of [cc.xMin, cc.xMax]) {
        const rail = new THREE.Mesh(oakShortGeo, medOakMat);
        rail.position.set(xE, fy + 1.11, 0);
        rail.castShadow = false;
        group.add(rail);
        for (const zE of [cc.zMin, cc.zMax]) {
          const cap = new THREE.Mesh(newelCapGeo, chromeMat);
          cap.position.set(xE, fy + 1.12, zE);
          cap.castShadow = false;
          group.add(cap);
        }
      }
    }
  }

  // ==========================================================================
  // E. CONCOURSE PLANTERS (BRASS-RIMMED, BROAD-LEAF FOLIAGE) & MULTI-SLAT BENCHES
  // ==========================================================================
  {
    const leafCardGeo = new THREE.PlaneGeometry(0.26, 0.56);
    const rectPlanterGeo = new THREE.BoxGeometry(1.75, 0.52, 0.62);
    const rectRimGeo = new THREE.BoxGeometry(1.79, 0.032, 0.66);
    const rectSoilGeo = new THREE.BoxGeometry(1.62, 0.06, 0.50);
    const sqPlanterGeo = new THREE.BoxGeometry(0.76, 0.50, 0.76);
    const sqRimGeo = new THREE.BoxGeometry(0.80, 0.032, 0.80);
    const sqSoilGeo = new THREE.BoxGeometry(0.66, 0.05, 0.66);
    const trashBinGeo = new THREE.CylinderGeometry(0.20, 0.18, 0.74, 12);
    const trashRimGeo = new THREE.TorusGeometry(0.195, 0.018, 6, 16);
    const benchSlatGeo = new THREE.BoxGeometry(2.15, 0.045, 0.11);
    const benchBackSlatGeo = new THREE.BoxGeometry(2.15, 0.11, 0.045);
    const benchLegGeo = new THREE.BoxGeometry(0.08, 0.42, 0.48);
    const benchSpineGeo = new THREE.BoxGeometry(0.06, 0.36, 0.05);

    function addFoliageTuftRow(x, y, z, count, spreadX) {
      for (let i = 0; i < count; i++) {
        const ox = count === 1 ? 0 : ((i / (count - 1)) - 0.5) * spreadX;
        for (let b = 0; b < 5; b++) {
          const ang = (b / 5) * Math.PI * 2 + i * 0.6;
          const card = new THREE.Mesh(leafCardGeo, (i + b) % 2 === 0 ? foliageDeepMat : foliageBrightMat);
          card.position.set(x + ox + Math.cos(ang) * 0.11, y + 0.28 + (b % 2) * 0.08, z + Math.sin(ang) * 0.11);
          card.rotation.set(0.32, ang, 0.15);
          card.castShadow = false;
          group.add(card);
        }
      }
    }

    function addSlattedBench(x, y, z, rotY, woodMat) {
      const bg = new THREE.Group();
      bg.position.set(x, y, z);
      bg.rotation.y = rotY;
      // 4 crisp spaced timber seat slats
      for (let s = 0; s < 4; s++) {
        const slat = new THREE.Mesh(benchSlatGeo, woodMat);
        slat.position.set(0, 0.44, -0.195 + s * 0.13);
        slat.castShadow = false;
        bg.add(slat);
      }
      // 3 angled timber backrest slats
      for (let b = 0; b < 3; b++) {
        const bSlat = new THREE.Mesh(benchBackSlatGeo, woodMat);
        bSlat.position.set(0, 0.56 + b * 0.135, -0.22 - b * 0.018);
        bSlat.rotation.x = -0.14;
        bSlat.castShadow = false;
        bg.add(bSlat);
      }
      for (const lx of [-0.88, 0.88]) {
        const leg = new THREE.Mesh(benchLegGeo, darkSteelMat);
        leg.position.set(lx, 0.21, 0);
        leg.castShadow = false;
        const spine = new THREE.Mesh(benchSpineGeo, darkSteelMat);
        spine.position.set(lx, 0.66, -0.26);
        spine.rotation.x = -0.14;
        spine.castShadow = false;
        bg.add(leg, spine);
      }
      group.add(bg);
    }

    // E1. 2F Old Wing West Void — Dark-Wood Slatted Benches + Low White Square Planters + Stainless Bins
    const ow2FY = FLOORS[3].y;
    const owBenchSpots = [
      { x: -103.5, z: -12.6, rotY: 0 },
      { x: -103.5, z: 12.6, rotY: Math.PI },
      { x: -89.5, z: -12.6, rotY: 0 },
      { x: -57.5, z: 12.6, rotY: Math.PI }
    ];
    for (const bs of owBenchSpots) {
      addSlattedBench(bs.x, ow2FY, bs.z, bs.rotY, walnutWoodMat);
      const pot = new THREE.Mesh(sqPlanterGeo, creamPlanterMat);
      pot.position.set(bs.x + 1.55, ow2FY + 0.25, bs.z);
      pot.castShadow = false;
      const rim = new THREE.Mesh(sqRimGeo, brushedBrassMat);
      rim.position.set(bs.x + 1.55, ow2FY + 0.505, bs.z);
      rim.castShadow = false;
      const soil = new THREE.Mesh(sqSoilGeo, soilMat);
      soil.position.set(bs.x + 1.55, ow2FY + 0.49, bs.z);
      soil.castShadow = false;
      group.add(pot, rim, soil);
      addFoliageTuftRow(bs.x + 1.55, ow2FY + 0.50, bs.z, 1, 0);

      const bin = new THREE.Mesh(trashBinGeo, chromeMat);
      bin.position.set(bs.x - 1.48, ow2FY + 0.37, bs.z);
      bin.castShadow = false;
      const binRim = new THREE.Mesh(trashRimGeo, darkSteelMat);
      binRim.rotation.x = Math.PI / 2;
      binRim.position.set(bs.x - 1.48, ow2FY + 0.74, bs.z);
      binRim.castShadow = false;
      group.add(bin, binRim);
    }

    // E2. 2F Old Wing East Corridor — Low Cream-White Rectangular Planters (omitted (-41.0, 14.8) colliding w/ k-mynews2f per R34 #695)
    for (const [px, pz] of [[-41.0, -14.8], [-34.5, -14.8], [-34.5, 14.8]]) {
      const box = new THREE.Mesh(rectPlanterGeo, creamPlanterMat);
      box.position.set(px, ow2FY + 0.26, pz);
      box.castShadow = false;
      const rim = new THREE.Mesh(rectRimGeo, brushedBrassMat);
      rim.position.set(px, ow2FY + 0.525, pz);
      rim.castShadow = false;
      const soil = new THREE.Mesh(rectSoilGeo, soilMat);
      soil.position.set(px, ow2FY + 0.50, pz);
      soil.castShadow = false;
      group.add(box, rim, soil);
      addFoliageTuftRow(px, ow2FY + 0.51, pz, 3, 1.15);
    }

    // E3. 2F 1UE South Corridor — Cleanly spaced planter (-172.0, 13.6) & pastel-pink park bench (-159.6, 13.6)
    {
      const pz = 13.6;
      const ux = -172.0;
      const box = new THREE.Mesh(rectPlanterGeo, creamPlanterMat);
      box.position.set(ux, ow2FY + 0.26, pz);
      box.castShadow = false;
      const rim = new THREE.Mesh(rectRimGeo, brushedBrassMat);
      rim.position.set(ux, ow2FY + 0.525, pz);
      rim.castShadow = false;
      const soil = new THREE.Mesh(rectSoilGeo, soilMat);
      soil.position.set(ux, ow2FY + 0.50, pz);
      soil.castShadow = false;
      group.add(box, rim, soil);
      addFoliageTuftRow(ux, ow2FY + 0.51, pz, 3, 1.10);
      addSlattedBench(-159.6, ow2FY, pz, Math.PI, pastelPinkWoodMat);
    }

    // E4. GF 1UE Central Hub — Dark-Walnut Slatted Bench shifted to (-169.0, -11.0) clear of MRT skywalk
    const ueGFY = FLOORS[1].y;
    addSlattedBench(-169.0, ueGFY, -11.0, 0, walnutWoodMat);
  }

  // Globally intern all static materials across this module for cross-module batching & minimal shaders
  group.traverse((obj) => {
    if (!obj.isMesh || !obj.material) return;
    if (Array.isArray(obj.material)) {
      for (let i = 0; i < obj.material.length; i++) obj.material[i] = internMaterial(obj.material[i]);
    } else {
      obj.material = internMaterial(obj.material);
    }
  });

  return {
    group,
    animatedObjects,
    update() {}
  };
}
