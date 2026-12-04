// Round-30 Cohesive 360-Degree Architectural Hero Module — 2F 1UE PJPAC, Ceiling Rings & NextGen Glazing
// ZERO corridor-blocking walls, ZERO diagonal stage sets, ZERO exposed 1-sided backfaces!
// Anchored strictly to real 2F 1UE architecture (y2F = 18.0):
//   1. Flush West S611 PJPAC portal (x = -183.2..-181.95): rounded tubular mustard-yellow surround,
//      open-backed glowing 3D white 'PJPAC' extruded channel letters (overhead y >= 21.25),
//      flush vertical digital theatre poster screen on central white PJPAC column & pier lightboxes.
//   2. Overhead 2F 1UE concourse ceiling (y >= 21.48): 3 stacked HDR glowing circular LED rings
//      (amber-gold, electric cobalt-blue, hot-pink) + double-sided mirrored-arrow '2F' directional sign.
//   3. Flush North S603-S610 NextGen perimeter glazing (z = -19.76..-19.72, strictly outside walkZ=-19.4):
//      matte-black curtain mullions, tinted lower glass bands & 5 crisp unclipped speech-bubble decals.

function makeCanvasTexture(THREE, w, h, drawFn, { repeatX = 1, repeatY = 1, alpha = false } = {}) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d', { willReadFrequently: true });
  if (alpha) g.clearRect(0, 0, w, h);
  drawFn(g, w, h);
  const tex = new THREE.CanvasTexture(c);
  if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 2;
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.needsUpdate = true;
  return tex;
}

// Clean geometric extruded 3D letterforms for open-backed glowing white "P J P A C" channel letters
function buildLetterShape(THREE, ch, h = 0.72) {
  const s = new THREE.Shape();
  const hole = new THREE.Path();
  const w = ch === 'J' ? h * 0.62 : ch === 'A' ? h * 0.80 : h * 0.72;
  const t = h * 0.21;
  const hw = w * 0.5;
  const hh = h * 0.5;

  if (ch === 'P') {
    const rOut = h * 0.27;
    const rIn = Math.max(0.03, rOut - t * 0.86);
    const cy = hh - rOut;
    const xStemR = -hw + t;
    const xArcC = hw - rOut;
    s.moveTo(-hw, -hh);
    s.lineTo(xStemR, -hh);
    s.lineTo(xStemR, cy - rOut);
    s.lineTo(xArcC, cy - rOut);
    s.absarc(xArcC, cy, rOut, -Math.PI * 0.5, Math.PI * 0.5, false);
    s.lineTo(-hw, hh);
    s.closePath();

    hole.moveTo(xStemR, cy - rIn);
    hole.lineTo(xArcC, cy - rIn);
    hole.absarc(xArcC, cy, rIn, -Math.PI * 0.5, Math.PI * 0.5, false);
    hole.lineTo(xStemR, cy + rIn);
    hole.closePath();
    s.holes.push(hole);
  } else if (ch === 'J') {
    const rOut = w * 0.48;
    const rIn = Math.max(0.03, rOut - t);
    const cx = hw - rOut;
    const cy = -hh + rOut;
    s.moveTo(hw, hh);
    s.lineTo(hw - t, hh);
    s.lineTo(hw - t, cy);
    s.absarc(cx, cy, rIn, 0, -Math.PI * 0.92, true);
    const angEnd = -Math.PI * 0.92;
    s.lineTo(cx + Math.cos(angEnd) * rOut, cy + Math.sin(angEnd) * rOut);
    s.absarc(cx, cy, rOut, angEnd, 0, false);
    s.lineTo(hw, hh);
    s.closePath();
  } else if (ch === 'A') {
    const topHalf = t * 0.58;
    const barY = -hh + h * 0.24;
    const barH = t * 0.84;
    s.moveTo(-hw, -hh);
    s.lineTo(-hw + t * 1.05, -hh);
    s.lineTo(-hw + t * 1.05 + (barY + hh) * 0.42, barY);
    s.lineTo(hw - t * 1.05 - (barY + hh) * 0.42, barY);
    s.lineTo(hw - t * 1.05, -hh);
    s.lineTo(hw, -hh);
    s.lineTo(topHalf, hh);
    s.lineTo(-topHalf, hh);
    s.closePath();

    const triBot = barY + barH;
    const triTop = hh - t * 1.25;
    const triHalf = Math.max(0.025, (hh - triBot) * 0.34 - t * 0.42);
    hole.moveTo(-triHalf, triBot);
    hole.lineTo(triHalf, triBot);
    hole.lineTo(0, triTop);
    hole.closePath();
    s.holes.push(hole);
  } else if (ch === 'C') {
    const rOut = hh;
    const rIn = Math.max(0.04, rOut - t * 0.96);
    const aStart = 0.52;
    const aEnd = Math.PI * 2 - 0.52;
    const xShift = 0.03;
    s.moveTo(xShift + Math.cos(aStart) * rOut, Math.sin(aStart) * rOut);
    s.absarc(xShift, 0, rOut, aStart, aEnd, false);
    s.lineTo(xShift + Math.cos(aEnd) * rIn, Math.sin(aEnd) * rIn);
    s.absarc(xShift, 0, rIn, aEnd, aStart, true);
    s.closePath();
  }
  return s;
}

export function build(ctx) {
  const { THREE, group, FLOORS } = ctx;
  const y2F = FLOORS && FLOORS[3] ? FLOORS[3].y : 18.0;

  const root = new THREE.Group();
  root.name = 'POV09_2F_1UE_PJPAC_Cohesive';
  group.add(root);

  const add = (parent, geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, renderOrder = 0) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (rx || ry || rz) m.rotation.set(rx, ry, rz);
    if (renderOrder) m.renderOrder = renderOrder;
    m.castShadow = false;
    m.receiveShadow = false;
    parent.add(m);
    return m;
  };

  // =========================================================================
  // SHARED CALIBRATED AAA PBR MATERIALS (Zero MeshPhysicalMaterial transmission!)
  // =========================================================================
  const blackMullionMat = new THREE.MeshStandardMaterial({
    color: '#12151b',
    roughness: 0.28,
    metalness: 0.72
  });
  const darkBaseMat = new THREE.MeshStandardMaterial({
    color: '#252830',
    roughness: 0.40,
    metalness: 0.36
  });
  const mustardTubularMat = new THREE.MeshStandardMaterial({
    color: '#dba61a',
    emissive: '#4d3504',
    emissiveIntensity: 0.18,
    roughness: 0.26,
    metalness: 0.30
  });
  const pjpacFaceGlowMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(2.25, 2.18, 1.98),
    toneMapped: false
  });
  const pjpacSideMat = new THREE.MeshStandardMaterial({
    color: '#e6e0d2',
    emissive: '#fff4d4',
    emissiveIntensity: 0.30,
    roughness: 0.32,
    metalness: 0.40
  });
  const whiteTrimMat = new THREE.MeshStandardMaterial({
    color: '#ece9e2',
    roughness: 0.48,
    metalness: 0.04
  });

  // Grounded soft dark AO disc for perimeter base collars
  const aoDiscTex = makeCanvasTexture(THREE, 128, 128, (g, w, h) => {
    const gr = g.createRadialGradient(w * 0.5, h * 0.5, 4, w * 0.5, h * 0.5, w * 0.5);
    gr.addColorStop(0.0, 'rgba(8,10,16,0.52)');
    gr.addColorStop(0.55, 'rgba(8,10,16,0.22)');
    gr.addColorStop(1.0, 'rgba(8,10,16,0.0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
  }, { alpha: true });
  const aoShadowMat = new THREE.MeshBasicMaterial({
    map: aoDiscTex,
    transparent: true,
    depthWrite: false
  });

  // =========================================================================
  // 1. REAL 2F WEST S611 PJPAC PORTAL (x = -183.2..-181.95, z = -6.6..+6.6)
  //    Flush against the real West PJPAC storefront — ZERO corridor blockage!
  // =========================================================================
  {
    // 1A. Continuous Rounded Tubular Mustard-Yellow Architectural Surround (split cleanly into flush
    // vertical legs strictly behind walkXMin=-182.2 + overhead rounded header strictly y >= 21.46!)
    const legX = -182.38;
    const topX = -181.72;
    const topY = y2F + 3.96;
    const elbowStartY = y2F + 3.48; // 21.48 (> 21.20 torso ceiling!)
    const halfSpan = 6.02;
    const elbowR = 0.48;
    // Flush vertical side legs along real West yellow piers (strictly maxX = -182.215 < walkXMin -182.2!)
    const legCylGeo = new THREE.CylinderGeometry(0.165, 0.165, elbowStartY - (y2F + 0.04), 10);
    const legMidY = (elbowStartY + y2F + 0.04) * 0.5;
    for (const sz of [-halfSpan, +halfSpan]) {
      add(root, legCylGeo, mustardTubularMat, legX, legMidY, sz);
    }
    // Overhead smooth curved tubular top beam + twin 3D rounded elbows (strictly y >= 21.46 -> 0 torso cells!)
    const topPath = new THREE.CurvePath();
    topPath.add(new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(legX, elbowStartY, -halfSpan),
      new THREE.Vector3(topX, topY, -halfSpan),
      new THREE.Vector3(topX, topY, -halfSpan + elbowR)
    ));
    topPath.add(new THREE.LineCurve3(
      new THREE.Vector3(topX, topY, -halfSpan + elbowR),
      new THREE.Vector3(topX, topY, +halfSpan - elbowR)
    ));
    topPath.add(new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(topX, topY, +halfSpan - elbowR),
      new THREE.Vector3(topX, topY, +halfSpan),
      new THREE.Vector3(legX, elbowStartY, +halfSpan)
    ));
    const surTopGeo = new THREE.TubeGeometry(topPath, 34, 0.165, 10, false);
    add(root, surTopGeo, mustardTubularMat, 0, 0, 0);

    // Grounded steel base collars & soft AO under both tubular surround legs
    const collarGeo = new THREE.CylinderGeometry(0.19, 0.20, 0.09, 12);
    const aoLegGeo = new THREE.PlaneGeometry(0.92, 0.92);
    for (const sz of [-halfSpan, +halfSpan]) {
      add(root, collarGeo, darkBaseMat, legX, y2F + 0.045, sz);
      add(root, aoLegGeo, aoShadowMat, legX, y2F + 0.027, sz, -Math.PI * 0.5, 0, 0, 4);
    }

    // 1B. Open-Backed Glowing 3D White 'P J P A C' Channel Letters (Strictly Overhead y = 21.24..21.88!)
    // Facing +X East straight into the 2F 1UE concourse, cleanly proud of mallArchitecture yCanopy (-181.85)!
    const letterX = -181.72;
    const letterY = y2F + 3.56; // Bottom = 21.24 (> 21.20 torso ceiling!), Top = 21.88
    const letterChars = ['P', 'J', 'P', 'A', 'C'];
    // Reading left-to-right when facing West (-X): left is +Z (South), right is -Z (North)!
    const letterZs = [+2.52, +1.26, 0.00, -1.28, -2.58];

    // Slim dark-steel mounting carrier bar & vertical hanger struts connecting to yellow top tube
    add(root, new THREE.BoxGeometry(0.05, 0.05, 6.10), blackMullionMat, letterX - 0.08, letterY + 0.20, -0.03);
    for (const bz of [+2.52, 0.00, -2.58]) {
      add(root, new THREE.BoxGeometry(0.05, 0.28, 0.04), blackMullionMat, letterX - 0.08, letterY + 0.34, bz);
    }

    const extrudeOpts = {
      depth: 0.16,
      bevelEnabled: true,
      bevelThickness: 0.016,
      bevelSize: 0.012,
      bevelSegments: 1,
      curveSegments: 8
    };
    const letterGeoCache = new Map();
    for (let i = 0; i < letterChars.length; i++) {
      const ch = letterChars[i];
      let geo = letterGeoCache.get(ch);
      if (!geo) {
        geo = new THREE.ExtrudeGeometry(buildLetterShape(THREE, ch, 0.64), extrudeOpts);
        geo.translate(0, 0, -0.08);
        letterGeoCache.set(ch, geo);
      }
      // Rotate +PI/2 around Y so letter front (+Z) faces +X East and left-to-right reads along -Z (South->North)!
      add(root, geo, [pjpacFaceGlowMat, pjpacSideMat], letterX, letterY, letterZs[i], 0, Math.PI * 0.5);
    }

    // 1C. Glowing Vertical Digital Theatre Poster Screen Flush on Real Central Matte-White PJPAC Column!
    // Sits cleanly at x = -182.03 (flush on front +X face of mallArchitecture.js pjCol at x=-182.08, z=0),
    // directly beneath the existing square PJPAC monogram lightbox (y = 19.95..20.81).
    const posterTex = makeCanvasTexture(THREE, 512, 896, (g, w, h) => {
      const bg = g.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0.0, '#f4f6fa');
      bg.addColorStop(0.56, '#e2e8f2');
      bg.addColorStop(0.62, '#141a2e');
      bg.addColorStop(1.0, '#090d1a');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);

      const beam = g.createLinearGradient(w * 0.2, 0, w * 0.55, h * 0.65);
      beam.addColorStop(0.0, 'rgba(99, 102, 241, 0.24)');
      beam.addColorStop(1.0, 'rgba(99, 102, 241, 0.0)');
      g.fillStyle = beam;
      g.beginPath(); g.moveTo(0, 0); g.lineTo(w * 0.45, 0); g.lineTo(w * 0.85, h * 0.65); g.lineTo(w * 0.2, h * 0.65); g.closePath(); g.fill();

      g.fillStyle = '#c81e3a';
      g.fillRect(36, 34, w - 72, 66);
      g.fillStyle = '#ffffff';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '900 32px Arial, sans-serif';
      g.fillText('PJPAC • STAGE 1', w * 0.5, 68);

      const halo = g.createRadialGradient(w * 0.5, h * 0.36, 16, w * 0.5, h * 0.36, 175);
      halo.addColorStop(0.0, 'rgba(250, 204, 21, 0.46)');
      halo.addColorStop(0.6, 'rgba(236, 72, 153, 0.16)');
      halo.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
      g.fillStyle = halo;
      g.fillRect(36, 110, w - 72, 420);

      g.fillStyle = '#181f38';
      g.beginPath();
      g.moveTo(w * 0.50, h * 0.24);
      g.bezierCurveTo(w * 0.36, h * 0.34, w * 0.24, h * 0.52, w * 0.20, h * 0.60);
      g.lineTo(w * 0.80, h * 0.60);
      g.bezierCurveTo(w * 0.72, h * 0.48, w * 0.62, h * 0.34, w * 0.50, h * 0.24);
      g.closePath();
      g.fill();
      g.beginPath();
      g.arc(w * 0.50, h * 0.20, 26, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = '#181f38';
      g.lineWidth = 14;
      g.lineCap = 'round';
      g.beginPath(); g.moveTo(w * 0.46, h * 0.26); g.quadraticCurveTo(w * 0.32, h * 0.20, w * 0.26, h * 0.14); g.stroke();
      g.beginPath(); g.moveTo(w * 0.54, h * 0.26); g.quadraticCurveTo(w * 0.68, h * 0.21, w * 0.74, h * 0.16); g.stroke();

      g.fillStyle = '#facc15';
      g.fillRect(58, h * 0.635, w - 116, 4);
      g.fillStyle = '#ffffff';
      g.font = '900 46px "Georgia", serif';
      g.fillText('SYMPHONY', w * 0.5, h * 0.705);
      g.font = '800 38px "Georgia", serif';
      g.fillStyle = '#fde68a';
      g.fillText('GALA LIVE', w * 0.5, h * 0.768);
      g.fillStyle = '#cbd5e1';
      g.font = '600 22px Arial, sans-serif';
      g.fillText('NERO EVENT SPACE • 1 UTAMA E', w * 0.5, h * 0.845);
      g.fillStyle = '#38bdf8';
      g.font = '700 20px Arial, sans-serif';
      g.fillText('TICKETS AT ONETIX.COM.MY', w * 0.5, h * 0.905);
    });
    const posterGlowMat = new THREE.MeshStandardMaterial({
      map: posterTex,
      emissive: '#ffffff',
      emissiveMap: posterTex,
      emissiveIntensity: 1.32,
      roughness: 0.18
    });
    const posterBoxMats = [posterGlowMat, blackMullionMat, blackMullionMat, blackMullionMat, blackMullionMat, blackMullionMat];
    // Solid 6-sided sleek digital poster bezel flush on central PJPAC column + flanking West piers (x <= -182.04)
    add(root, new THREE.BoxGeometry(0.06, 1.32, 0.78), blackMullionMat, -182.05, y2F + 1.16, 0.0);
    add(root, new THREE.BoxGeometry(0.04, 1.24, 0.70), posterBoxMats, -182.03, y2F + 1.16, 0.0);

    // Secondary editorial performing-arts show poster on flanking West PJPAC piers (strictly x = -182.26 < walkXMin!)
    const show2Tex = makeCanvasTexture(THREE, 512, 896, (g, w, h) => {
      const bg = g.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0.0, '#121024');
      bg.addColorStop(0.55, '#2b164e');
      bg.addColorStop(1.0, '#0c0d18');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);

      const spot = g.createRadialGradient(w * 0.5, h * 0.36, 18, w * 0.5, h * 0.36, 210);
      spot.addColorStop(0.0, 'rgba(250, 204, 21, 0.55)');
      spot.addColorStop(0.5, 'rgba(168, 85, 247, 0.30)');
      spot.addColorStop(1.0, 'rgba(18, 16, 36, 0.0)');
      g.fillStyle = spot;
      g.fillRect(0, 0, w, h);

      g.strokeStyle = '#eab308';
      g.lineWidth = 6;
      g.strokeRect(28, 28, w - 56, h - 56);
      g.fillStyle = '#fde047';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '800 28px Arial, sans-serif';
      g.fillText('PETALING JAYA', w * 0.5, 92);
      g.fillText('PERFORMING ARTS CENTRE', w * 0.5, 130);

      // Stylized golden theatre curtain arch motif
      g.strokeStyle = 'rgba(253, 224, 71, 0.72)';
      g.lineWidth = 10;
      g.beginPath(); g.arc(w * 0.5, h * 0.44, 132, Math.PI, 0, false); g.stroke();
      g.fillStyle = '#ffffff';
      g.font = '900 54px "Georgia", serif';
      g.fillText('THE WORLD', w * 0.5, h * 0.54);
      g.fillStyle = '#facc15';
      g.font = '900 52px "Georgia", serif';
      g.fillText('BALLET', w * 0.5, h * 0.62);
      g.fillStyle = '#ffffff';
      g.font = '800 44px "Georgia", serif';
      g.fillText('SEASON', w * 0.5, h * 0.695);
      g.fillStyle = '#cbd5e1';
      g.font = '600 22px Arial, sans-serif';
      g.fillText('STAGE 1 THEATRE • LEVEL 2', w * 0.5, h * 0.82);
      g.fillStyle = '#38bdf8';
      g.font = '700 20px Arial, sans-serif';
      g.fillText('1 UTAMA E • PJPAC.COM.MY', w * 0.5, h * 0.88);
    });
    const show2GlowMat = new THREE.MeshStandardMaterial({
      map: show2Tex,
      emissive: '#ffffff',
      emissiveMap: show2Tex,
      emissiveIntensity: 1.25,
      roughness: 0.18
    });
    const show2BoxMats = [show2GlowMat, blackMullionMat, blackMullionMat, blackMullionMat, blackMullionMat, blackMullionMat];
    for (const pz of [-6.60, +6.60]) {
      add(root, new THREE.BoxGeometry(0.08, 1.56, 0.92), blackMullionMat, -182.28, y2F + 1.85, pz);
      add(root, new THREE.BoxGeometry(0.05, 1.46, 0.82), show2BoxMats, -182.25, y2F + 1.85, pz);
    }

    // Glowing Malaysian Green 'KELUAR' Exit Sign flush on West PJPAC South flank (x = -182.26, overhead y = 20.68)
    const keluarTex = makeCanvasTexture(THREE, 256, 96, (g, w, h) => {
      g.fillStyle = '#0c9a68';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#ffffff';
      g.lineWidth = 4;
      g.strokeRect(5, 5, w - 10, h - 10);
      g.fillStyle = '#ffffff';
      g.fillRect(14, 14, 48, 68);
      g.fillStyle = '#0c9a68';
      g.beginPath(); g.arc(38, 28, 7, 0, Math.PI * 2); g.fill();
      g.fillRect(33, 37, 11, 20);
      g.fillRect(25, 42, 24, 6);
      g.fillRect(27, 56, 8, 16);
      g.fillRect(41, 56, 8, 16);
      g.fillStyle = '#ffffff';
      g.font = '900 38px Arial, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText('KELUAR', 158, h * 0.52);
    });
    const keluarGlowMat = new THREE.MeshStandardMaterial({
      map: keluarTex,
      emissive: '#34d399',
      emissiveMap: keluarTex,
      emissiveIntensity: 2.05,
      roughness: 0.18
    });
    add(root, new THREE.BoxGeometry(0.08, 0.18, 0.46), [keluarGlowMat, darkBaseMat, darkBaseMat, darkBaseMat, darkBaseMat, darkBaseMat], -182.28, y2F + 2.68, +8.15);
  }

  // =========================================================================
  // 2. OVERHEAD 2F 1UE STACKED GLOWING CIRCULAR LED RINGS + DOUBLE-SIDED '2F'
  //    WAYFINDING SIGN (Strictly Overhead y >= 21.48 -> ZERO corridor collision!)
  //    Clear of mallArchitecture.js dkHalos (-156.5,-1.8 & -150.5,-3.2) and
  //    pjpacSkybridgeGroup ceiling wells (x <= -167.3).
  // =========================================================================
  {
    const ringSpecs = [
      { x: -162.8, y: y2F + 4.10, z: +2.4, r: 1.42, h: 0.155, hdr: new THREE.Color(2.65, 1.62, 0.14) }, // Warm glowing amber-gold
      { x: -163.8, y: y2F + 3.82, z: +1.6, r: 1.22, h: 0.145, hdr: new THREE.Color(0.38, 0.96, 3.55) }, // Vivid electric cobalt-blue
      { x: -164.9, y: y2F + 3.56, z: +2.6, r: 0.96, h: 0.125, hdr: new THREE.Color(3.15, 0.34, 1.52) }  // Vibrant glowing magenta-pink
    ];
    const ceilAnchorY = y2F + 5.36; // Flush into real 2F ceiling soffit (y = 23.36)
    for (const rs of ringSpecs) {
      const bandGlowMat = new THREE.MeshBasicMaterial({
        color: rs.hdr,
        toneMapped: false,
        side: THREE.DoubleSide
      });
      add(root, new THREE.CylinderGeometry(rs.r, rs.r, rs.h, 30, 1, true), bandGlowMat, rs.x, rs.y, rs.z);
      add(root, new THREE.TorusGeometry(rs.r, rs.h * 0.36, 7, 30), bandGlowMat, rs.x, rs.y - rs.h * 0.44, rs.z, Math.PI * 0.5);
      add(root, new THREE.TorusGeometry(rs.r, 0.030, 6, 28), blackMullionMat, rs.x, rs.y + rs.h * 0.52, rs.z, Math.PI * 0.5);
      const rodBot = rs.y + rs.h * 0.52;
      const rodLen = Math.max(0.20, ceilAnchorY - rodBot);
      const rodGeo = new THREE.CylinderGeometry(0.014, 0.014, rodLen, 5);
      for (let k = 0; k < 3; k++) {
        const ang = (k / 3) * Math.PI * 2 + 0.4;
        add(root, rodGeo, blackMullionMat, rs.x + Math.cos(ang) * rs.r, rodBot + rodLen * 0.5, rs.z + Math.sin(ang) * rs.r);
      }
    }

    // Double-sided suspended dark-red & matte-black '2F' wayfinding sign with true mirrored directional arrows!
    // Positioned cleanly overhead at x = -159.4, y = 21.82..22.24, z = +3.8 (perpendicular to E-W walkway).
    const makeWayPanelTex = (bgHex, line1, line2, subCol) => makeCanvasTexture(THREE, 320, 128, (g, w, h) => {
      g.fillStyle = bgHex;
      g.fillRect(0, 0, w, h);
      g.fillStyle = 'rgba(255,255,255,0.14)';
      g.fillRect(0, 0, w, 6);
      g.fillStyle = '#ffffff';
      g.textAlign = 'left';
      g.textBaseline = 'middle';
      g.font = '800 24px Arial, sans-serif';
      g.fillText(line1, 18, 44);
      g.fillStyle = subCol;
      g.font = '600 19px Arial, sans-serif';
      g.fillText(line2, 18, 88);
    });
    const sign2FTex = makeCanvasTexture(THREE, 192, 192, (g, w, h) => {
      g.fillStyle = '#15171c';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#383c48';
      g.lineWidth = 6;
      g.strokeRect(4, 4, w - 8, h - 8);
      g.fillStyle = '#ffffff';
      g.font = '800 88px "Inter", Arial, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText('2F', w * 0.5, h * 0.54);
    });
    const mkSignMat = (tex, emI = 0.42) => new THREE.MeshStandardMaterial({
      map: tex,
      emissive: '#ffffff',
      emissiveMap: tex,
      emissiveIntensity: emI,
      roughness: 0.28
    });

    // Facing +X (East — seen by walkers approaching West toward PJPAC!): North is Right (→), South is Left (←)
    const eastLeftMat  = mkSignMat(makeWayPanelTex('#5e1620', '←  Lift • Toilet', '↑  PJPAC Theatre', '#fca5a5'), 0.36);
    const eastRightMat = mkSignMat(makeWayPanelTex('#8b2121', '→  NextGen • WindLab', '→  Saranghae Bridge', '#fde68a'), 0.40);
    // Facing -X (West — seen by walkers exiting PJPAC heading East toward Old Wing!): North is Left (←), South is Right (→)
    const westLeftMat  = mkSignMat(makeWayPanelTex('#8b2121', '←  NextGen • Saranghae', '↑  Old Wing • Promenade', '#fde68a'), 0.40);
    const westRightMat = mkSignMat(makeWayPanelTex('#5e1620', '→  Giant Chess View', '↑  Escalators • Lift', '#fca5a5'), 0.36);
    const hub2FMat     = mkSignMat(sign2FTex, 0.50);

    // BoxGeometry material slots: [0:+X(East), 1:-X(West), 2:+Y, 3:-Y, 4:+Z, 5:-Z]
    const sx = -159.4;
    const sy = y2F + 4.02;
    const sz = +3.8;
    // South wing panel (+Z from center): Left when facing West (eastLeftMat on +X), Right when facing East (westRightMat on -X)
    add(root, new THREE.BoxGeometry(0.08, 0.32, 0.96), [eastLeftMat, westRightMat, blackMullionMat, blackMullionMat, blackMullionMat, blackMullionMat], sx, sy, sz + 0.72);
    // Central proud matte-black '2F' hub
    add(root, new THREE.BoxGeometry(0.11, 0.42, 0.46), [hub2FMat, hub2FMat, blackMullionMat, blackMullionMat, blackMullionMat, blackMullionMat], sx, sy - 0.02, sz);
    // North wing panel (-Z from center): Right when facing West (eastRightMat on +X), Left when facing East (westLeftMat on -X)
    add(root, new THREE.BoxGeometry(0.08, 0.32, 0.96), [eastRightMat, westLeftMat, blackMullionMat, blackMullionMat, blackMullionMat, blackMullionMat], sx, sy, sz - 0.72);
    // Suspension rods up to real ceiling (y = 23.36)
    const sRodBot = sy + 0.18;
    const sRodLen = ceilAnchorY - sRodBot;
    const sRodGeo = new THREE.CylinderGeometry(0.015, 0.015, sRodLen, 6);
    for (const rz of [sz - 0.96, sz, sz + 0.96]) {
      add(root, sRodGeo, blackMullionMat, sx, sRodBot + sRodLen * 0.5, rz);
    }
  }

  // =========================================================================
  // 3. REAL 2F NORTH S603-S610 NEXTGEN PERIMETER GLAZING & SPEECH-BUBBLE DECALS
  //    Strictly flush at z = -19.76..-19.72 (strictly behind walkZ = -19.4!)
  //    Left bay of S603-S610 NextGen (x = -160.0..-154.72) — ZERO corridor cells!
  // =========================================================================
  {
    const gZ = -19.76; // Strictly behind walkZ = -19.4 and clear of carousel (-152.5,-17.6) & pillar (-156.8,-17.6)!
    const xStart = -160.00;
    const paneW = 1.30; // 4 crisp panes spanning x = -160.00 .. -154.80 (stops clear of rainbow col at -154.53!)
    const totalW = paneW * 4;
    const xMid = xStart + totalW * 0.5;

    // Clean white perimeter framing header & dark anodized curb flush on NextGen facade
    add(root, new THREE.BoxGeometry(totalW + 0.24, 0.24, 0.14), whiteTrimMat, xMid, y2F + 3.84, gZ);
    add(root, new THREE.BoxGeometry(totalW + 0.24, 0.12, 0.14), darkBaseMat, xMid, y2F + 0.06, gZ);

    // Matte-black anodized aluminum curtain-mullion grid (5 vertical posts + 5 horizontal rails)
    const vMulGeo = new THREE.BoxGeometry(0.065, 3.68, 0.08);
    for (let i = 0; i <= 4; i++) {
      add(root, vMulGeo, blackMullionMat, xStart + i * paneW, y2F + 1.94, gZ);
    }
    const hMulGeo = new THREE.BoxGeometry(totalW + 0.06, 0.06, 0.08);
    for (const hy of [0.14, 1.04, 1.72, 2.98, 3.74]) {
      add(root, hMulGeo, blackMullionMat, xMid, y2F + hy, gZ);
    }

    // Translucent pastel-tinted lower-mid glass bands (y = 1.08..1.68) matching real NextGen storefront panes
    const tintCols = ['#525d40', '#636f48', '#684049', '#534a5d'];
    const tintGeo = new THREE.PlaneGeometry(paneW - 0.08, 0.62);
    for (let i = 0; i < 4; i++) {
      const tMat = new THREE.MeshStandardMaterial({
        color: tintCols[i],
        roughness: 0.16,
        metalness: 0.14,
        transparent: true,
        opacity: 0.52,
        depthWrite: false,
        side: THREE.DoubleSide
      });
      add(root, tintGeo, tMat, xStart + (i + 0.5) * paneW, y2F + 1.38, gZ + 0.01);
    }

    // Alpha-cutout DoubleSide crisp NextGen speech-bubble vinyl decals (zero transparency sorting issues,
    // zero exposed backfaces, 100% batchable with 0 noMerge overhead!)
    const makeSpeechBubbleMat = (bgCol, accentCol, lines, { fontSizes, textCols, tailDir = 'right', sparks = false, badge = false }) => {
      const tex = makeCanvasTexture(THREE, 512, 512, (g, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.44;
        const rx = w * 0.42;
        const ry = h * 0.36;

        if (sparks) {
          g.strokeStyle = '#fde047';
          g.lineWidth = 10;
          g.lineCap = 'round';
          g.beginPath(); g.moveTo(92, 68); g.lineTo(126, 108); g.stroke();
          g.beginPath(); g.moveTo(138, 40); g.lineTo(156, 86); g.stroke();
        }

        g.save();
        g.fillStyle = bgCol;
        g.strokeStyle = '#ffffff';
        g.lineWidth = 14;
        g.lineJoin = 'round';

        g.beginPath();
        g.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
        g.fill();
        g.stroke();

        const txBase = tailDir === 'right' ? cx + rx * 0.12 : cx - rx * 0.12;
        const txTip = tailDir === 'right' ? cx + rx * 0.42 : cx - rx * 0.40;
        g.beginPath();
        g.moveTo(txBase - 34, cy + ry * 0.80);
        g.lineTo(txTip, cy + ry * 1.30);
        g.lineTo(txBase + 34, cy + ry * 0.78);
        g.closePath();
        g.fill();
        g.beginPath();
        g.moveTo(txBase - 34, cy + ry * 0.86);
        g.lineTo(txTip, cy + ry * 1.30);
        g.lineTo(txBase + 34, cy + ry * 0.84);
        g.stroke();
        g.beginPath();
        g.ellipse(cx, cy, rx - 7, ry - 7, 0, 0, Math.PI * 2);
        g.fill();

        const sheen = g.createLinearGradient(cx, cy - ry, cx, cy + ry);
        sheen.addColorStop(0.0, 'rgba(255,255,255,0.14)');
        sheen.addColorStop(0.5, 'rgba(255,255,255,0.0)');
        sheen.addColorStop(1.0, 'rgba(0,0,0,0.14)');
        g.fillStyle = sheen;
        g.beginPath();
        g.ellipse(cx, cy, rx - 8, ry - 8, 0, 0, Math.PI * 2);
        g.fill();

        g.textAlign = 'center';
        g.textBaseline = 'middle';
        const n = lines.length;
        const totalSpan = n === 1 ? 0 : n === 2 ? 98 : 134;
        for (let i = 0; i < n; i++) {
          const ly = n === 1 ? cy : (cy - totalSpan * 0.5) + (i / (n - 1)) * totalSpan;
          const fs = fontSizes[i] || 56;
          g.font = `900 ${fs}px "Trebuchet MS", "Arial Black", Arial, sans-serif`;
          if (accentCol && i === 0 && n === 2 && sparks) {
            g.lineWidth = 9;
            g.strokeStyle = '#ffffff';
            g.strokeText(lines[i], cx, ly, rx * 1.65);
            g.fillStyle = accentCol;
            g.fillText(lines[i], cx, ly, rx * 1.65);
          } else {
            g.fillStyle = (textCols && textCols[i]) || '#ffffff';
            g.fillText(lines[i], cx, ly, rx * 1.66);
          }
        }

        if (badge) {
          g.fillStyle = '#ffffff';
          g.beginPath();
          g.arc(w * 0.80, h * 0.82, 34, 0, Math.PI * 2);
          g.fill();
          g.fillStyle = '#1f2937';
          g.beginPath(); g.arc(w * 0.77, h * 0.80, 5, 0, Math.PI * 2); g.fill();
          g.beginPath(); g.arc(w * 0.83, h * 0.80, 5, 0, Math.PI * 2); g.fill();
          g.strokeStyle = '#1f2937';
          g.lineWidth = 4;
          g.beginPath(); g.arc(w * 0.80, h * 0.82, 14, 0.2, Math.PI - 0.2); g.stroke();
        }
        g.restore();
      }, { alpha: true });

      return new THREE.MeshStandardMaterial({
        map: tex,
        emissive: '#ffffff',
        emissiveMap: tex,
        emissiveIntensity: 0.22,
        roughness: 0.26,
        transparent: false,
        alphaTest: 0.45,
        side: THREE.DoubleSide
      });
    };

    const midBubbleGeo = new THREE.PlaneGeometry(1.04, 1.06);
    const topBubbleGeo = new THREE.PlaneGeometry(0.92, 0.62);
    const dZ = gZ + 0.045; // Strictly z = -19.715 (outside walkZ = -19.4!)

    // Pane 1: "COOL!"
    add(root, midBubbleGeo, makeSpeechBubbleMat('#3b4232', null, ['COOL!'], { fontSizes: [112], tailDir: 'right' }), xStart + 0.5 * paneW, y2F + 2.34, dZ);
    // Pane 2: "LET'S PARTY"
    add(root, midBubbleGeo, makeSpeechBubbleMat('#5b326c', '#4b2560', ["LET'S", 'PARTY'], { fontSizes: [88, 92], textCols: ['#ffffff', '#ec4899'], tailDir: 'right', sparks: true }), xStart + 1.5 * paneW, y2F + 2.34, dZ);
    // Pane 3 Top: "We are the Next Gen Family!"
    add(root, topBubbleGeo, makeSpeechBubbleMat('#6ba442', null, ['We are', 'the Next Gen', 'Family!'], { fontSizes: [54, 52, 60], tailDir: 'right' }), xStart + 2.5 * paneW, y2F + 3.36, dZ);
    // Pane 3 Mid: "I am the Next Gen Mom!"
    add(root, midBubbleGeo, makeSpeechBubbleMat('#612842', null, ['I am the', 'Next Gen', 'Mom!'], { fontSizes: [56, 62, 74], tailDir: 'right' }), xStart + 2.5 * paneW, y2F + 2.34, dZ);
    // Pane 4 Mid: "I am the Next Gen Dad!"
    add(root, midBubbleGeo, makeSpeechBubbleMat('#b82d38', null, ['I am the', 'Next Gen', 'Dad!'], { fontSizes: [56, 62, 74], tailDir: 'right', badge: true }), xStart + 3.5 * paneW, y2F + 2.34, dZ);
  }

  return { group };
}
