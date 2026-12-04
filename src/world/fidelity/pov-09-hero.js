// Dedicated AAA Hero Scene Module — POV-09: 2F 1UE PJPAC Entrance & Slatted Hall
// Round-29 Phase 4 Convergence Polish (Target >= 8.5/10 Fidelity & >= 8.5/10 AAA Quality)
// Locked Stage-A Camera: floor=3 (2F, y=18.0), x=-151.0, z=10.5, yaw=0.8551, pitch=0.01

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
function buildLetterShape(THREE, ch, h = 0.62) {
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

// Exact trapezoidal floor reflection quad matching mirror projection from eye (0, 1.68, 0)
function makeFloorReflectionQuad(THREE, xMin, xMax, yBot, yTop, zPlane, yFloor) {
  const eyeY = 1.68;
  const tTop = eyeY / (eyeY + yTop);
  const tBot = eyeY / (eyeY + yBot);

  const zNear = tTop * zPlane;
  const zFar = tBot * zPlane;
  const xNearL = tTop * xMin;
  const xNearR = tTop * xMax;
  const xFarL = tBot * xMin;
  const xFarR = tBot * xMax;

  const positions = new Float32Array([
    xNearL, yFloor, zNear,
    xNearR, yFloor, zNear,
    xFarR,  yFloor, zFar,
    xFarL,  yFloor, zFar
  ]);
  const normals = new Float32Array([
    0, 1, 0,
    0, 1, 0,
    0, 1, 0,
    0, 1, 0
  ]);
  const uvs = new Float32Array([
    0, 1,
    1, 1,
    1, 0,
    0, 0
  ]);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex([0, 1, 2, 0, 2, 3]);
  return geo;
}

export function build(ctx) {
  const { THREE, group, FLOORS } = ctx;
  const y2F = FLOORS && FLOORS[3] ? FLOORS[3].y : 18.0;

  // Root group aligned strictly to POV-09 locked Stage-A camera (-151.0, 18.0, 10.5, yaw=0.8551)
  const root = new THREE.Group();
  root.name = 'POV09_PJPAC_Hero';
  root.position.set(-151.0, y2F, 10.5);
  root.rotation.set(0, 0.8551, 0);
  group.add(root);

  const add = (parent, geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, renderOrder = 0, noMerge = false) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (rx || ry || rz) m.rotation.set(rx, ry, rz);
    if (renderOrder) m.renderOrder = renderOrder;
    if (noMerge) m.userData.noMerge = true;
    m.castShadow = false;
    m.receiveShadow = false;
    parent.add(m);
    return m;
  };

  // =========================================================================
  // SHARED CALIBRATED AAA PBR MATERIALS (Zero MeshPhysicalMaterial transmission!)
  // =========================================================================
  // Subtle architectural plaster texture with vertical top/bottom ambient-occlusion gradient
  const plasterTex = makeCanvasTexture(THREE, 256, 256, (g, w, h) => {
    const vg = g.createLinearGradient(0, 0, 0, h);
    vg.addColorStop(0.0, '#ddd9d1');
    vg.addColorStop(0.08, '#edeae4');
    vg.addColorStop(0.88, '#ebe8e1');
    vg.addColorStop(1.0, '#cfcac1');
    g.fillStyle = vg;
    g.fillRect(0, 0, w, h);
    // Subtle plaster micro-grain
    for (let i = 0; i < 650; i++) {
      const px = (i * 73) % w;
      const py = (i * 139) % h;
      g.fillStyle = i % 2 === 0 ? 'rgba(130,124,116,0.05)' : 'rgba(255,255,255,0.06)';
      g.fillRect(px, py, 2, 2);
    }
  });
  const whiteWallMat = new THREE.MeshStandardMaterial({
    map: plasterTex,
    roughness: 0.56,
    metalness: 0.02
  });
  const warmWhiteSoffitMat = new THREE.MeshStandardMaterial({
    color: '#e3dfd7',
    roughness: 0.52,
    metalness: 0.03
  });
  const portalJambGreyMat = new THREE.MeshStandardMaterial({
    color: '#4e5259',
    roughness: 0.44,
    metalness: 0.24
  });
  const baseboardMat = new THREE.MeshStandardMaterial({
    color: '#2c2f36',
    roughness: 0.38,
    metalness: 0.36
  });
  const blackMullionMat = new THREE.MeshStandardMaterial({
    color: '#11141a',
    roughness: 0.28,
    metalness: 0.72
  });
  // Ultra-deep dark acoustic ceiling plenum so colorful slats & fiery LED tubes pop with true contrast!
  const plenumDarkMat = new THREE.MeshStandardMaterial({
    color: '#0c0e13',
    roughness: 0.90,
    metalness: 0.08
  });
  const cableTrayMat = new THREE.MeshStandardMaterial({
    color: '#12141a',
    roughness: 0.34,
    metalness: 0.66
  });
  const steelMat = new THREE.MeshStandardMaterial({
    color: '#d4dce6',
    roughness: 0.18,
    metalness: 0.88
  });
  const mustardTubularMat = new THREE.MeshStandardMaterial({
    color: '#d9a51a',
    emissive: '#4f3704',
    emissiveIntensity: 0.18,
    roughness: 0.26,
    metalness: 0.30
  });
  // HDR glowing white front acrylic diffuser (> 0.92 threshold -> lush selective UnrealBloomPass halo!)
  const pjpacFaceGlowMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(2.25, 2.18, 1.98),
    toneMapped: false
  });
  const pjpacSideMat = new THREE.MeshStandardMaterial({
    color: '#e6e0d2',
    emissive: '#fff4d4',
    emissiveIntensity: 0.32,
    roughness: 0.32,
    metalness: 0.40
  });
  // Curtain wall glass with subtle realistic sky/interior diagonal specular sheen!
  const curtainGlassTex = makeCanvasTexture(THREE, 512, 512, (g, w, h) => {
    // Soft pale Fresnel reflection gradient (stronger at top/bottom glazing edges)
    const vg = g.createLinearGradient(0, 0, 0, h);
    vg.addColorStop(0.0, 'rgba(218, 236, 252, 0.34)');
    vg.addColorStop(0.28, 'rgba(204, 224, 242, 0.12)');
    vg.addColorStop(0.74, 'rgba(186, 210, 232, 0.10)');
    vg.addColorStop(1.0, 'rgba(195, 212, 224, 0.26)');
    g.fillStyle = vg;
    g.fillRect(0, 0, w, h);

    // Crisp diagonal architectural glass specular reflection ribbons
    g.fillStyle = 'rgba(255, 255, 255, 0.17)';
    g.beginPath(); g.moveTo(w * 0.12, 0); g.lineTo(w * 0.26, 0); g.lineTo(w * 0.04, h); g.lineTo(0, h); g.closePath(); g.fill();
    g.fillStyle = 'rgba(255, 255, 255, 0.12)';
    g.beginPath(); g.moveTo(w * 0.56, 0); g.lineTo(w * 0.65, 0); g.lineTo(w * 0.38, h); g.lineTo(w * 0.30, h); g.closePath(); g.fill();
    // Subtle warm interior ceiling-slat ghost reflection in upper glass
    g.fillStyle = 'rgba(255, 198, 152, 0.10)';
    g.fillRect(0, h * 0.06, w, h * 0.05);
    g.fillStyle = 'rgba(147, 197, 253, 0.09)';
    g.fillRect(0, h * 0.13, w, h * 0.04);
  }, { alpha: true });
  const curtainGlassMat = new THREE.MeshStandardMaterial({
    map: curtainGlassTex,
    roughness: 0.05,
    metalness: 0.38,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const clearGlassMat = new THREE.MeshStandardMaterial({
    color: '#d8ebf8',
    roughness: 0.06,
    metalness: 0.32,
    transparent: true,
    opacity: 0.18,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const nextGenGlassTex = makeCanvasTexture(THREE, 256, 256, (g, w, h) => {
    const vg = g.createLinearGradient(0, 0, 0, h);
    vg.addColorStop(0.0, 'rgba(32, 38, 52, 0.42)');
    vg.addColorStop(0.5, 'rgba(38, 44, 58, 0.26)');
    vg.addColorStop(1.0, 'rgba(28, 32, 42, 0.38)');
    g.fillStyle = vg;
    g.fillRect(0, 0, w, h);
    // Subtle sunlit right-window reflection streak across left glass
    g.fillStyle = 'rgba(232, 244, 255, 0.12)';
    g.beginPath(); g.moveTo(w * 0.22, 0); g.lineTo(w * 0.38, 0); g.lineTo(w * 0.14, h); g.lineTo(0, h); g.closePath(); g.fill();
  }, { alpha: true });
  const nextGenGlassMat = new THREE.MeshStandardMaterial({
    map: nextGenGlassTex,
    roughness: 0.07,
    metalness: 0.28,
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
    side: THREE.DoubleSide
  });

  // Grounded soft dark AO contact-shadow textures (radial disc + linear wall/baseboard crease!)
  const aoDiscTex = makeCanvasTexture(THREE, 128, 128, (g, w, h) => {
    const gr = g.createRadialGradient(w * 0.5, h * 0.5, 4, w * 0.5, h * 0.5, w * 0.5);
    gr.addColorStop(0.0, 'rgba(8,10,16,0.56)');
    gr.addColorStop(0.55, 'rgba(8,10,16,0.24)');
    gr.addColorStop(1.0, 'rgba(8,10,16,0.0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
  }, { alpha: true });
  const aoShadowMat = new THREE.MeshBasicMaterial({
    map: aoDiscTex,
    transparent: true,
    depthWrite: false
  });
  const aoEdgeTex = makeCanvasTexture(THREE, 128, 64, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, w, 0);
    gr.addColorStop(0.0, 'rgba(10, 12, 18, 0.44)');
    gr.addColorStop(0.32, 'rgba(10, 12, 18, 0.18)');
    gr.addColorStop(1.0, 'rgba(10, 12, 18, 0.0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
  }, { alpha: true });
  const aoEdgeMat = new THREE.MeshBasicMaterial({
    map: aoEdgeTex,
    transparent: true,
    depthWrite: false
  });

  // =========================================================================
  // 1. WARM GLOSSY CREAM DIAMOND-INLAID MARBLE FLOOR + CRISP READABLE 'PJPAC'
  //    FLOOR REFLECTION + BASEBOARD / JAMB CONTACT AO
  //    Main floor sits cleanly at y_local = 0.016 (strictly below 0.022 live
  //    planar Reflector -> zero Z-fighting + live reflections!)
  // =========================================================================
  {
    const floorTex = makeCanvasTexture(THREE, 1024, 1024, (g, w, h) => {
      g.fillStyle = '#b4a793';
      g.fillRect(0, 0, w, h);

      const cols = 4;
      const rows = 4;
      const tw = w / cols;
      const th = h / rows;
      // Richer warm honey-cream marble value so crisp white 'PJPAC' reflection pops with high contrast!
      const creams = ['#d3c6b2', '#ccc0ab', '#d8ccb9', '#c9bc9f', '#d5c8b5', '#cfc2ae'];

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x0 = c * tw;
          const y0 = r * th;
          g.fillStyle = creams[(r * 5 + c * 3) % creams.length];
          g.fillRect(x0 + 2, y0 + 2, tw - 4, th - 4);

          const vg = g.createLinearGradient(x0, y0, x0 + tw, y0 + th);
          vg.addColorStop(0, 'rgba(255,252,244,0.14)');
          vg.addColorStop(0.5, 'rgba(176,158,134,0.08)');
          vg.addColorStop(1, 'rgba(244,236,222,0.12)');
          g.fillStyle = vg;
          g.fillRect(x0 + 2, y0 + 2, tw - 4, th - 4);

          g.strokeStyle = 'rgba(156,142,122,0.24)';
          g.lineWidth = 1.6;
          g.beginPath();
          g.moveTo(x0 + 18 + ((r * 37 + c * 53) % 40), y0 + 12);
          g.bezierCurveTo(
            x0 + tw * 0.4, y0 + th * 0.36,
            x0 + tw * 0.65, y0 + th * 0.62,
            x0 + tw - 16, y0 + th - 14 - ((r * 29 + c * 19) % 32)
          );
          g.stroke();
        }
      }

      // Authentic 1UE rotated 45-degree diamond accent inlays (crimson, ochre-orange, denim-blue)
      const diamondCols = [
        ['#9e2a27', '#c56a24', '#395574', '#9e2a27'],
        ['#395574', '#9e2a27', '#cc762a', '#395574'],
        ['#c56a24', '#395574', '#9e2a27', '#c56a24'],
        ['#9e2a27', '#cc762a', '#395574', '#9e2a27']
      ];
      const dRad = 18;
      for (let r = 0; r <= rows; r++) {
        for (let c = 0; c <= cols; c++) {
          const cx = c * tw;
          const cy = r * th;
          const col = diamondCols[r % rows][c % cols];
          g.save();
          g.translate(cx, cy);
          g.rotate(Math.PI * 0.25);
          g.fillStyle = '#8f8474';
          g.fillRect(-dRad - 2, -dRad - 2, (dRad + 2) * 2, (dRad + 2) * 2);
          g.fillStyle = col;
          g.fillRect(-dRad, -dRad, dRad * 2, dRad * 2);
          g.fillStyle = 'rgba(255,255,255,0.16)';
          g.fillRect(-dRad, -dRad, dRad * 2, dRad * 0.7);
          g.restore();
        }
      }
    }, { repeatX: 1.5, repeatY: 4.5 });

    const fgFloorMat = new THREE.MeshStandardMaterial({
      map: floorTex,
      color: '#eee5d7',
      roughness: 0.13,
      metalness: 0.07,
      envMapIntensity: 0.96
    });
    add(root, new THREE.PlaneGeometry(5.5, 7.6), fgFloorMat, -0.14, 0.016, -2.25, -Math.PI * 0.5);

    const midFloorTex = floorTex.clone();
    midFloorTex.repeat.set(1.5, 2.2);
    midFloorTex.needsUpdate = true;
    const midFloorMat = new THREE.MeshStandardMaterial({
      map: midFloorTex,
      color: '#ccc0ae',
      roughness: 0.15,
      metalness: 0.06,
      envMapIntensity: 0.84
    });
    add(root, new THREE.PlaneGeometry(5.4, 7.5), midFloorMat, -0.14, 0.016, -9.75, -Math.PI * 0.5);

    // Metallic threshold strips + soft floor-wall contact AO creases along ALL baseboards & portal jambs!
    add(root, new THREE.BoxGeometry(4.62, 0.008, 0.09), steelMat, -0.14, 0.019, -5.98);
    add(root, new THREE.BoxGeometry(4.2, 0.008, 0.10), baseboardMat, -0.10, 0.019, -13.45);

    // Grounded soft floor-wall contact AO strips (batched cleanly!)
    add(root, new THREE.PlaneGeometry(0.42, 7.4), aoEdgeMat, -2.38, 0.026, -2.25, -Math.PI * 0.5, 0, 0);
    add(root, new THREE.PlaneGeometry(0.42, 7.4), aoEdgeMat, +2.16, 0.026, -2.25, -Math.PI * 0.5, 0, Math.PI);
    add(root, new THREE.PlaneGeometry(0.42, 5.2), aoEdgeMat, -2.54, 0.026, -8.80, -Math.PI * 0.5, 0, 0);
    add(root, new THREE.PlaneGeometry(0.42, 5.0), aoEdgeMat, +1.96, 0.026, -8.62, -Math.PI * 0.5, 0, Math.PI);
    // Portal jamb base contact AO pools
    add(root, new THREE.PlaneGeometry(0.82, 0.82), aoShadowMat, -2.40, 0.026, -6.00, -Math.PI * 0.5);
    add(root, new THREE.PlaneGeometry(0.82, 0.82), aoShadowMat, +2.12, 0.026, -6.00, -Math.PI * 0.5);

    // Deep receding dark indigo-slate theatre gallery floor (z = -13.5 .. -27.5)
    const tunnelFloorTex = makeCanvasTexture(THREE, 512, 512, (g, w, h) => {
      const gr = g.createLinearGradient(0, 0, 0, h);
      gr.addColorStop(0.0, '#141e38');
      gr.addColorStop(0.5, '#1b2440');
      gr.addColorStop(1.0, '#232b40');
      g.fillStyle = gr;
      g.fillRect(0, 0, w, h);
      const lg = g.createRadialGradient(w * 0.5, h * 0.22, 12, w * 0.5, h * 0.28, w * 0.48);
      lg.addColorStop(0.0, 'rgba(96, 138, 250, 0.40)');
      lg.addColorStop(0.5, 'rgba(124, 80, 224, 0.22)');
      lg.addColorStop(1.0, 'rgba(20, 26, 48, 0.0)');
      g.fillStyle = lg;
      g.fillRect(0, 0, w, h);
    });
    const tunnelFloorMat = new THREE.MeshStandardMaterial({
      map: tunnelFloorTex,
      roughness: 0.28,
      metalness: 0.12
    });
    add(root, new THREE.PlaneGeometry(4.4, 14.2), tunnelFloorMat, -0.02, 0.016, -20.55, -Math.PI * 0.5);

    // CRISP READABLE PERSPECTIVE-MATCHED FLOOR REFLECTION OF 'PJPAC' + LEFT LIGHTBOX!
    // Matches exact mirror reflection physics from eye (0, 1.68, 0) onto polished cream marble floor.
    const pjpacReflTex = makeCanvasTexture(THREE, 1024, 256, (g, w, h) => {
      // Subtle glossy sheen glow pool around reflected letters
      const halo = g.createRadialGradient(w * 0.5, h * 0.5, 20, w * 0.5, h * 0.5, w * 0.46);
      halo.addColorStop(0.0, 'rgba(255, 253, 242, 0.26)');
      halo.addColorStop(0.7, 'rgba(255, 248, 228, 0.08)');
      halo.addColorStop(1.0, 'rgba(255, 248, 228, 0.0)');
      g.fillStyle = halo;
      g.fillRect(0, 0, w, h);

      // Sharp, crisp, readable bright-white geometric letters (slight vertical gloss stretch!)
      g.save();
      g.shadowColor = 'rgba(255, 254, 246, 0.96)';
      g.shadowBlur = 7;
      g.fillStyle = 'rgba(255, 255, 252, 0.96)';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '900 176px "Arial Black", "Inter", Arial, sans-serif';
      const letters = ['P', 'J', 'P', 'A', 'C'];
      const xs = [0.10, 0.30, 0.50, 0.70, 0.90];
      for (let i = 0; i < letters.length; i++) {
        g.fillText(letters[i], w * xs[i], h * 0.52);
      }
      // Second sharp crisp core pass
      g.shadowBlur = 0;
      g.fillStyle = '#ffffff';
      for (let i = 0; i < letters.length; i++) {
        g.fillText(letters[i], w * xs[i], h * 0.52);
      }
      g.restore();
    }, { alpha: true });

    const pjpacReflMat = new THREE.MeshBasicMaterial({
      map: pjpacReflTex,
      color: new THREE.Color(1.48, 1.44, 1.36),
      transparent: true,
      opacity: 0.82,
      depthWrite: false,
      toneMapped: false
    });
    const pjpacReflGeo = makeFloorReflectionQuad(THREE, -1.50, 1.66, 2.64, 3.30, -11.28, 0.025);
    add(root, pjpacReflGeo, pjpacReflMat, 0, 0, 0, 0, 0, 0, 3, true);

    // Matching crisp bright square specular reflection of the left white column illuminated lightbox!
    const sqReflTex = makeCanvasTexture(THREE, 256, 256, (g, w, h) => {
      g.fillStyle = 'rgba(255, 254, 248, 0.25)';
      g.fillRect(18, 18, w - 36, h - 36);
      g.shadowColor = 'rgba(255, 253, 242, 0.95)';
      g.shadowBlur = 12;
      g.fillStyle = 'rgba(255, 255, 250, 0.92)';
      g.fillRect(36, 36, w - 72, h - 72);
    }, { alpha: true });
    const sqReflMat = new THREE.MeshBasicMaterial({
      map: sqReflTex,
      color: new THREE.Color(1.38, 1.35, 1.28),
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      toneMapped: false
    });
    const sqReflGeo = makeFloorReflectionQuad(THREE, -2.48, -1.74, 2.66, 3.40, -9.90, 0.025);
    add(root, sqReflGeo, sqReflMat, 0, 0, 0, 0, 0, 0, 3, true);
  }

  // =========================================================================
  // 2. FOREGROUND CEILING: DEEP DARK PLENUM + SLIM 3D TRANSVERSE MULTI-COLOR
  //    METAL BAFFLES + FIERY GLOWING ORANGE-RED RECESSED LINEAR LED TUBES +
  //    CENTRAL DARK CABLE TRAY (z_local = +1.4 .. -5.85)
  // =========================================================================
  {
    // Deep matte-black acoustic plenum directly behind slats (y = 4.08, strictly sealed below dkHalo_cyan 4.355!)
    add(root, new THREE.BoxGeometry(5.6, 0.14, 7.6), plenumDarkMat, -0.14, 4.10, -2.15);

    // Crisp matte-white perimeter border soffits flanking recessed baffle bay
    add(root, new THREE.BoxGeometry(0.68, 0.42, 7.5), warmWhiteSoffitMat, -2.42, 3.96, -2.15);
    add(root, new THREE.BoxGeometry(0.60, 0.42, 7.5), warmWhiteSoffitMat, +2.16, 3.96, -2.15);

    // Slimmer 0.105m-tall transverse baffles spaced 0.305m apart so deep dark plenum shadows &
    // fiery glowing orange-red linear LED tubes are prominently visible between rows (exact photo match!)
    const bafflePalette = [
      new THREE.MeshStandardMaterial({ color: '#c4c7cc', roughness: 0.34, metalness: 0.48 }), // 0: brushed silver-grey
      new THREE.MeshStandardMaterial({ color: '#e1e2e4', roughness: 0.36, metalness: 0.34 }), // 1: light grey-white
      new THREE.MeshStandardMaterial({ color: '#c83428', roughness: 0.32, metalness: 0.24 }), // 2: crimson-red
      new THREE.MeshStandardMaterial({ color: '#e46224', roughness: 0.32, metalness: 0.22 }), // 3: warm burnt orange
      new THREE.MeshStandardMaterial({ color: '#2b5d8c', roughness: 0.34, metalness: 0.28 }), // 4: steel denim blue
      new THREE.MeshStandardMaterial({ color: '#d89c22', roughness: 0.32, metalness: 0.26 })  // 5: mustard gold
    ];
    const leftSeq  = [0, 4, 2, 1, 3, 0, 5, 2, 1, 4, 3, 0, 2, 1, 5, 4, 0, 3, 2, 1, 0];
    const rightSeq = [1, 0, 1, 0, 1, 0, 2, 0, 1, 0, 1, 3, 0, 1, 0, 1, 4, 0, 1, 0, 1];

    const leftBaffleGeo  = new THREE.BoxGeometry(1.92, 0.105, 0.044);
    const rightBaffleGeo = new THREE.BoxGeometry(1.88, 0.105, 0.044);

    // HDR fiery orange-red linear LED tubes (> 0.92 lum -> true selective UnrealBloomPass glow!)
    const ledTubeMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(3.15, 0.62, 0.10),
      toneMapped: false
    });
    // Soft warm orange-red bounce halo strip sitting right behind each LED tube on the plenum
    const ledHaloMat = new THREE.MeshStandardMaterial({
      color: '#ff6a28',
      emissive: '#ff4212',
      emissiveIntensity: 1.45,
      roughness: 0.4
    });
    const ledTubeGeo  = new THREE.BoxGeometry(1.78, 0.045, 0.055);
    const ledHaloGeo  = new THREE.BoxGeometry(1.84, 0.025, 0.13);
    const ledRightGeo = new THREE.BoxGeometry(1.38, 0.042, 0.052);
    const ledRHaloGeo = new THREE.BoxGeometry(1.44, 0.025, 0.12);

    let idx = 0;
    for (let bz = 0.40; bz >= -5.75; bz -= 0.305) {
      const lMat = bafflePalette[leftSeq[idx % leftSeq.length]];
      const rMat = bafflePalette[rightSeq[idx % rightSeq.length]];
      add(root, leftBaffleGeo, lMat, -1.16, 3.92, bz);
      add(root, rightBaffleGeo, rMat, +0.96, 3.92, bz);

      // Fiery glowing orange-red linear LED tubes prominently nestled in visible open dark slat gaps (z = -3.7..-5.6, sy = 80..98%!)
      if (idx === 10 || idx === 13 || idx === 15 || idx === 17 || idx === 19) {
        const gz = bz - 0.15;
        add(root, ledTubeGeo, ledTubeMat, -1.12, 3.88, gz);
        add(root, ledHaloGeo, ledHaloMat, -1.12, 3.99, gz);
      }
      if (idx === 14 || idx === 17) {
        const gz = bz - 0.15;
        add(root, ledRightGeo, ledTubeMat, +0.78, 3.88, gz);
        add(root, ledRHaloGeo, ledHaloMat, +0.78, 3.99, gz);
      }
      idx++;
    }

    // Central matte-black steel cable tray / linear ceiling spine
    add(root, new THREE.BoxGeometry(0.36, 0.16, 7.2), cableTrayMat, -0.10, 3.88, -2.25);
    add(root, new THREE.BoxGeometry(0.42, 0.05, 7.2), blackMullionMat, -0.10, 3.80, -2.25);
    const clampGeo = new THREE.BoxGeometry(0.46, 0.06, 0.09);
    for (let cz = -0.2; cz >= -5.5; cz -= 0.88) {
      add(root, clampGeo, blackMullionMat, -0.10, 3.79, cz);
    }
    add(root, new THREE.CylinderGeometry(0.11, 0.11, 0.04, 14), whiteWallMat, +0.44, 3.80, -3.55);
  }

  // =========================================================================
  // 3. LEFT WALL: RECESSED BLACK-MULLIONED TINTED GLASS NEXTGEN PARTITION
  //    WITH CRISP UNCLIPPED SPEECH-BUBBLE DECALS + WHITE FIRE DOOR & KELUAR
  // =========================================================================
  {
    add(root, new THREE.BoxGeometry(0.24, 0.44, 6.12), whiteWallMat, -2.62, 3.68, -1.84);
    add(root, new THREE.BoxGeometry(0.26, 3.90, 0.18), whiteWallMat, -2.62, 1.95, -4.90);
    add(root, new THREE.BoxGeometry(0.22, 0.14, 6.12), baseboardMat, -2.66, 0.07, -1.84);

    // 3D Recessed NextGen Interior Shadow-Box behind glass (x = -2.82 .. -3.72)
    const ngInteriorWallTex = makeCanvasTexture(THREE, 512, 512, (g, w, h) => {
      const bg = g.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0.0, '#181b24');
      bg.addColorStop(0.35, '#262b38');
      bg.addColorStop(0.70, '#363a48');
      bg.addColorStop(1.0, '#565962');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);

      const glow1 = g.createRadialGradient(w * 0.28, h * 0.36, 12, w * 0.28, h * 0.36, 140);
      glow1.addColorStop(0.0, 'rgba(236, 72, 153, 0.30)');
      glow1.addColorStop(1.0, 'rgba(236, 72, 153, 0.0)');
      g.fillStyle = glow1;
      g.fillRect(0, 0, w, h);

      const glow2 = g.createRadialGradient(w * 0.72, h * 0.42, 12, w * 0.72, h * 0.42, 150);
      glow2.addColorStop(0.0, 'rgba(56, 189, 248, 0.24)');
      glow2.addColorStop(1.0, 'rgba(56, 189, 248, 0.0)');
      g.fillStyle = glow2;
      g.fillRect(0, 0, w, h);

      g.fillStyle = 'rgba(18, 20, 26, 0.46)';
      g.fillRect(w * 0.16, 0, 26, h);
      g.fillRect(w * 0.56, 0, 26, h);
      g.fillRect(w * 0.86, 0, 24, h);
      g.fillStyle = 'rgba(220, 226, 236, 0.18)';
      g.fillRect(0, h * 0.72, w, h * 0.28);
    });
    const ngInteriorWallMat = new THREE.MeshStandardMaterial({ map: ngInteriorWallTex, roughness: 0.62 });
    const ngInteriorFloorMat = new THREE.MeshStandardMaterial({ color: '#868990', roughness: 0.28, metalness: 0.08 });
    add(root, new THREE.PlaneGeometry(6.0, 3.65), ngInteriorWallMat, -3.62, 1.85, -1.85, 0, Math.PI * 0.5);
    add(root, new THREE.PlaneGeometry(0.95, 6.0), ngInteriorFloorMat, -3.18, 0.05, -1.85, -Math.PI * 0.5);
    add(root, new THREE.PlaneGeometry(0.95, 6.0), plenumDarkMat, -3.18, 3.58, -1.85, Math.PI * 0.5);
    const ngUpperRedLed = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 0.45, 0.18), toneMapped: false });
    add(root, new THREE.BoxGeometry(0.08, 0.05, 5.2), ngUpperRedLed, -3.28, 3.24, -2.0);
    add(root, new THREE.BoxGeometry(0.06, 0.06, 5.4), steelMat, -3.15, 0.86, -1.9);

    // Semi-transparent tinted glass sheet with subtle reflection streak
    add(root, new THREE.PlaneGeometry(6.0, 3.44), nextGenGlassMat, -2.74, 1.84, -1.85, 0, Math.PI * 0.5);

    const paneZBounds = [
      [-1.82, -2.42],
      [-2.42, -3.02],
      [-3.02, -3.62],
      [-3.62, -4.22],
      [-4.22, -4.82]
    ];
    const tintColors = ['#4d563c', '#5b6743', '#6e7648', '#684049', '#534a5d'];
    const tintGeo = new THREE.PlaneGeometry(0.55, 0.56);
    for (let i = 0; i < paneZBounds.length; i++) {
      const cz = (paneZBounds[i][0] + paneZBounds[i][1]) * 0.5;
      const tMat = new THREE.MeshStandardMaterial({
        color: tintColors[i],
        roughness: 0.16,
        metalness: 0.14,
        transparent: true,
        opacity: 0.54,
        depthWrite: false
      });
      add(root, tintGeo, tMat, -2.725, 1.37, cz, 0, Math.PI * 0.5);
    }

    // Crisp matte-black aluminum curtain-mullion grid
    const ngVertGeo = new THREE.BoxGeometry(0.08, 3.48, 0.055);
    for (const mz of [0.60, -0.60, -1.82, -2.42, -3.02, -3.62, -4.22, -4.82]) {
      add(root, ngVertGeo, blackMullionMat, -2.70, 1.84, mz);
    }
    const ngHorizGeo = new THREE.BoxGeometry(0.08, 0.055, 5.60);
    for (const hy of [0.16, 1.06, 1.68, 2.90, 3.55]) {
      add(root, ngHorizGeo, blackMullionMat, -2.70, hy, -2.06);
    }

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
        transparent: true,
        depthWrite: false
      });
    };

    const midBubbleGeo = new THREE.PlaneGeometry(0.50, 0.96);
    const topBubbleGeo = new THREE.PlaneGeometry(0.48, 0.56);

    add(root, midBubbleGeo, makeSpeechBubbleMat('#3b4232', null, ['COOL!'], { fontSizes: [112], tailDir: 'right' }), -2.715, 2.26, -2.72, 0, Math.PI * 0.5, 0, 3, true);
    add(root, midBubbleGeo, makeSpeechBubbleMat('#5b326c', '#4b2560', ["LET'S", 'PARTY'], { fontSizes: [88, 92], textCols: ['#ffffff', '#ec4899'], tailDir: 'right', sparks: true }), -2.715, 2.24, -3.32, 0, Math.PI * 0.5, 0, 3, true);
    add(root, topBubbleGeo, makeSpeechBubbleMat('#6ba442', null, ['We are', 'the Next Gen', 'Family!'], { fontSizes: [54, 52, 60], tailDir: 'right' }), -2.715, 3.22, -3.92, 0, Math.PI * 0.5, 0, 3, true);
    add(root, midBubbleGeo, makeSpeechBubbleMat('#612842', null, ['I am the', 'Next Gen', 'Mom!'], { fontSizes: [56, 62, 74], tailDir: 'right' }), -2.715, 2.22, -3.92, 0, Math.PI * 0.5, 0, 3, true);
    add(root, midBubbleGeo, makeSpeechBubbleMat('#b82d38', null, ['I am the', 'Next Gen', 'Dad!'], { fontSizes: [56, 62, 74], tailDir: 'right', badge: true }), -2.715, 2.22, -4.52, 0, Math.PI * 0.5, 0, 3, true);

    // ---- LEFT WHITE FIRE DOOR + GLOWING GREEN MALAYSIAN 'KELUAR' SIGN ----
    add(root, new THREE.BoxGeometry(0.24, 3.92, 1.02), whiteWallMat, -2.62, 1.96, -5.38);
    // Crisp recessed dark door-frame shadow reveal + flush steel door + stainless kickplate
    add(root, new THREE.BoxGeometry(0.06, 2.24, 0.80), baseboardMat, -2.51, 1.12, -5.36);
    const fireDoorMat = new THREE.MeshStandardMaterial({ map: plasterTex, color: '#e8e5df', roughness: 0.42, metalness: 0.14 });
    add(root, new THREE.BoxGeometry(0.05, 2.16, 0.72), fireDoorMat, -2.50, 1.10, -5.36);
    add(root, new THREE.BoxGeometry(0.056, 0.22, 0.70), steelMat, -2.495, 0.13, -5.36);
    add(root, new THREE.BoxGeometry(0.04, 0.24, 0.06), steelMat, -2.47, 1.02, -5.12);
    add(root, new THREE.BoxGeometry(0.08, 0.03, 0.14), steelMat, -2.45, 1.04, -5.16);
    add(root, new THREE.BoxGeometry(0.06, 0.11, 0.24), baseboardMat, -2.49, 0.055, -5.78);

    // Glowing Malaysian Green "KELUAR" Exit Sign (emissiveIntensity 2.15 -> soft emerald bloom!)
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
      emissiveIntensity: 2.15,
      roughness: 0.18
    });
    add(root, new THREE.BoxGeometry(0.08, 0.16, 0.42), [keluarGlowMat, baseboardMat, baseboardMat, baseboardMat, baseboardMat, baseboardMat], -2.48, 2.48, -5.36);
  }

  // =========================================================================
  // 4. WHITE ARCHITECTURAL PORTAL BULKHEAD + LOWERED UNCLIPPED '2F' SIGN +
  //    HDR GLOWING STACKED CIRCULAR LED RINGS (100% CLEAR OF LINTEL & 'PJPAC'!)
  // =========================================================================
  {
    // White portal bulkhead header raised slightly (+0.08m -> bottom at y = 3.56, sy = 74.3%)
    add(root, new THREE.BoxGeometry(5.38, 0.70, 0.34), whiteWallMat, -0.14, 3.91, -6.00);
    // Crisp dark soffit drip shadow edge under bulkhead lintel
    add(root, new THREE.BoxGeometry(4.42, 0.03, 0.35), portalJambGreyMat, -0.14, 3.56, -6.00);
    // Recessed dark-grey vertical inner portal reveals (x = -2.44, +2.16)
    add(root, new THREE.BoxGeometry(0.18, 3.58, 0.38), portalJambGreyMat, -2.44, 1.79, -6.00);
    add(root, new THREE.BoxGeometry(0.18, 3.58, 0.38), portalJambGreyMat, +2.16, 1.79, -6.00);
    add(root, new THREE.BoxGeometry(0.32, 3.58, 0.14), whiteWallMat, -2.56, 1.79, -5.86);
    add(root, new THREE.BoxGeometry(0.34, 3.58, 0.16), whiteWallMat, +2.32, 1.79, -5.88);

    // ---- SUSPENDED DARK-RED & MATTE-BLACK '2F' DIRECTIONAL SIGN ----
    // Lowered -0.28m (center y = 3.22, top y = 3.40 -> sy = 71.1%, 3.2% CLEAN GAP below bulkhead lintel 74.3%!)
    const signZ = -6.28;
    const signLeftTex = makeCanvasTexture(THREE, 256, 128, (g, w, h) => {
      g.fillStyle = '#5e1620';
      g.fillRect(0, 0, w, h);
      g.fillStyle = 'rgba(255,255,255,0.14)';
      g.fillRect(0, 0, w, 6);
      g.fillStyle = '#f8fafc';
      g.textAlign = 'left';
      g.textBaseline = 'middle';
      g.font = '700 22px Arial, sans-serif';
      g.fillText('↑  Lift • Toilet', 18, 42);
      g.fillStyle = '#fca5a5';
      g.font = '600 18px Arial, sans-serif';
      g.fillText('←  NextGen • WindLab', 18, 86);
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
    const signRightTex = makeCanvasTexture(THREE, 256, 128, (g, w, h) => {
      g.fillStyle = '#8b2121';
      g.fillRect(0, 0, w, h);
      g.fillStyle = 'rgba(255,255,255,0.14)';
      g.fillRect(0, 0, w, 6);
      g.fillStyle = '#ffffff';
      g.textAlign = 'left';
      g.textBaseline = 'middle';
      g.font = '800 24px Arial, sans-serif';
      g.fillText('↑  PJPAC Theatre', 18, 42);
      g.fillStyle = '#fde68a';
      g.font = '600 18px Arial, sans-serif';
      g.fillText('→  Saranghae Bridge', 18, 86);
    });

    const mkSignMat = (tex, emInt = 0.42) => new THREE.MeshStandardMaterial({
      map: tex,
      emissive: '#ffffff',
      emissiveMap: tex,
      emissiveIntensity: emInt,
      roughness: 0.28
    });
    const mSLeft = mkSignMat(signLeftTex, 0.36);
    const mS2F = mkSignMat(sign2FTex, 0.52);
    const mSRight = mkSignMat(signRightTex, 0.40);

    add(root, new THREE.BoxGeometry(0.76, 0.28, 0.06), [blackMullionMat, blackMullionMat, blackMullionMat, blackMullionMat, mSLeft, mSLeft], -0.78, 3.24, signZ);
    add(root, new THREE.BoxGeometry(0.40, 0.36, 0.09), [blackMullionMat, blackMullionMat, blackMullionMat, blackMullionMat, mS2F, mS2F], -0.18, 3.22, signZ + 0.02);
    add(root, new THREE.BoxGeometry(0.76, 0.28, 0.06), [blackMullionMat, blackMullionMat, blackMullionMat, blackMullionMat, mSRight, mSRight], +0.42, 3.24, signZ);
    add(root, new THREE.BoxGeometry(0.54, 0.24, 0.05), cableTrayMat, +1.08, 3.16, signZ - 0.35);

    // Crisp visible matte-black drop rods extending up from sign top (3.38) cleanly into dark plenum (4.10)
    const signRodGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.72, 6);
    for (const rx of [-0.95, -0.18, +0.58]) {
      add(root, signRodGeo, blackMullionMat, rx, 3.74, signZ);
    }

    // ---- THICKER HDR GLOWING STACKED CIRCULAR LED RINGS (TRUE SELECTIVE BLOOM > 0.92!) ----
    const ringSpecs = [
      { x: -0.20, y: 3.50, z: -7.95, r: 1.16, h: 0.145, hdr: new THREE.Color(2.65, 1.62, 0.14) }, // Warm glowing amber-gold
      { x: -0.06, y: 3.36, z: -8.50, r: 1.02, h: 0.135, hdr: new THREE.Color(0.38, 0.96, 3.55) }, // Vivid electric cobalt-blue
      { x: -0.78, y: 3.22, z: -9.15, r: 0.80, h: 0.115, hdr: new THREE.Color(3.15, 0.34, 1.52) }  // Vibrant glowing magenta-pink
    ];
    for (const rs of ringSpecs) {
      const bandGlowMat = new THREE.MeshBasicMaterial({
        color: rs.hdr,
        toneMapped: false,
        side: THREE.DoubleSide
      });
      add(root, new THREE.CylinderGeometry(rs.r, rs.r, rs.h, 28, 1, true), bandGlowMat, rs.x, rs.y, rs.z);
      add(root, new THREE.TorusGeometry(rs.r, rs.h * 0.36, 7, 28), bandGlowMat, rs.x, rs.y - rs.h * 0.44, rs.z, Math.PI * 0.5);
      add(root, new THREE.TorusGeometry(rs.r, 0.028, 6, 26), blackMullionMat, rs.x, rs.y + rs.h * 0.52, rs.z, Math.PI * 0.5);
      const rodTop = 4.14;
      const rodBot = rs.y + rs.h * 0.52;
      const rodLen = Math.max(0.10, rodTop - rodBot);
      const rRodGeo = new THREE.CylinderGeometry(0.012, 0.012, rodLen, 5);
      for (let k = 0; k < 3; k++) {
        const ang = (k / 3) * Math.PI * 2 + 0.5;
        add(root, rRodGeo, blackMullionMat, rs.x + Math.cos(ang) * rs.r, rodBot + rodLen * 0.5, rs.z + Math.sin(ang) * rs.r);
      }
    }

    // ---- INNER LOBBY CEILING (z = -6.15 .. -11.45, sealed at y = 4.16 < dkHalo_cyan 4.355!) ----
    add(root, new THREE.BoxGeometry(5.6, 0.12, 5.5), plenumDarkMat, -0.14, 4.16, -8.80);
    const innerSlatWhite = new THREE.MeshStandardMaterial({ color: '#eef2f6', emissive: '#e2e8f0', emissiveIntensity: 0.52, roughness: 0.34 });
    const innerSlatOrange = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 0.65, 0.16), toneMapped: false });
    const innerSlatGeo = new THREE.BoxGeometry(0.08, 0.12, 5.1);
    for (let i = 0; i < 11; i++) {
      const sx = -2.15 + i * 0.42;
      add(root, innerSlatGeo, (i === 2 || i === 8) ? innerSlatOrange : innerSlatWhite, sx, 4.00, -8.78);
    }
    // Inner-left matte warm-grey wall leading past portal to left white poster column
    add(root, new THREE.BoxGeometry(0.20, 4.16, 5.60), new THREE.MeshStandardMaterial({ map: plasterTex, color: '#d4d0c8', roughness: 0.56 }), -2.84, 2.08, -8.85);
    add(root, new THREE.BoxGeometry(0.06, 0.11, 5.60), baseboardMat, -2.72, 0.055, -8.85);
  }

  // =========================================================================
  // 5. INNER-RIGHT LIT GLASS ARCADE / RETAIL STOREFRONT WALL (x = +2.15)
  // =========================================================================
  {
    const arcadeTex = makeCanvasTexture(THREE, 1024, 512, (g, w, h) => {
      const bg = g.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0.0, '#0c0e16');
      bg.addColorStop(0.65, '#171a26');
      bg.addColorStop(1.0, '#272a34');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);

      // Bay 1 (near): hot-pink / magenta glowing retail sign + warm lit display cabinet
      g.fillStyle = '#e11d74';
      g.fillRect(36, 78, 170, 220);
      g.fillStyle = '#fdf2f8';
      g.font = '900 32px Arial, sans-serif';
      g.textAlign = 'center';
      g.fillText('ARCADE', 121, 148);
      g.fillStyle = '#facc15';
      g.fillRect(58, 178, 126, 20);
      g.fillStyle = '#38bdf8';
      g.fillRect(58, 212, 126, 20);
      g.fillStyle = '#fde68a';
      g.fillRect(46, 326, 150, 126);

      // Bay 2 (mid-near): bright cyan-emerald & turquoise neon vertical menu grid
      g.fillStyle = '#06b6d4';
      g.fillRect(256, 62, 198, 250);
      for (let r = 0; r < 6; r++) {
        g.fillStyle = r % 2 === 0 ? '#a7f3d0' : '#fef08a';
        g.fillRect(276, 82 + r * 36, 158, 20);
      }
      g.fillStyle = '#ec4899';
      g.fillRect(276, 336, 158, 96);

      // Bay 3 (mid-far): sleek dark glass entry doorway + warm glowing interior kiosk
      g.fillStyle = '#1e293b';
      g.fillRect(500, 56, 196, 420);
      const warmIn = g.createRadialGradient(598, 220, 15, 598, 220, 140);
      warmIn.addColorStop(0.0, 'rgba(253, 224, 71, 0.78)');
      warmIn.addColorStop(0.6, 'rgba(249, 115, 22, 0.36)');
      warmIn.addColorStop(1.0, 'rgba(30, 41, 59, 0.0)');
      g.fillStyle = warmIn;
      g.fillRect(500, 56, 196, 420);

      // Bay 4 (far): vibrant neon green + amber-orange arcade screen columns
      g.fillStyle = '#10b981';
      g.fillRect(746, 68, 224, 185);
      for (let r = 0; r < 5; r++) {
        g.fillStyle = r % 2 === 0 ? '#ecfdf5' : '#6ee7b7';
        g.fillRect(764, 84 + r * 32, 188, 16);
      }
      g.fillStyle = '#f97316';
      g.fillRect(746, 272, 224, 158);
      g.fillStyle = '#fff7ed';
      g.font = '900 30px Arial, sans-serif';
      g.fillText('PLAY ZONE', 858, 355);
    });

    const arcadeGlowMat = new THREE.MeshStandardMaterial({
      map: arcadeTex,
      emissive: '#ffffff',
      emissiveMap: arcadeTex,
      emissiveIntensity: 1.38,
      roughness: 0.22
    });
    add(root, new THREE.PlaneGeometry(4.85, 3.32), arcadeGlowMat, +2.48, 1.72, -8.62, 0, -Math.PI * 0.5);
    // Vertical HDR neon accent strips inside arcade glass for rich colorful bloom glow!
    const arcPinkNeon = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.7, 0.28, 1.25), toneMapped: false });
    const arcCyanNeon = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.22, 2.25, 1.75), toneMapped: false });
    const arcAmberNeon = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.55, 1.35, 0.18), toneMapped: false });
    add(root, new THREE.BoxGeometry(0.04, 1.85, 0.08), arcPinkNeon, +2.38, 2.15, -6.72);
    add(root, new THREE.BoxGeometry(0.04, 2.05, 0.08), arcCyanNeon, +2.38, 2.05, -7.70);
    add(root, new THREE.BoxGeometry(0.04, 1.85, 0.08), arcAmberNeon, +2.38, 1.85, -10.35);

    add(root, new THREE.BoxGeometry(0.40, 0.62, 5.05), cableTrayMat, +2.32, 3.74, -8.62);
    add(root, new THREE.BoxGeometry(0.40, 0.14, 5.05), baseboardMat, +2.32, 0.07, -8.62);
    add(root, new THREE.PlaneGeometry(4.92, 3.32), clearGlassMat, +2.16, 1.72, -8.62, 0, -Math.PI * 0.5);
    const arcMulGeo = new THREE.BoxGeometry(0.08, 3.40, 0.06);
    for (const az of [-6.25, -7.20, -8.15, -9.10, -10.05, -11.02]) {
      add(root, arcMulGeo, blackMullionMat, +2.15, 1.72, az);
    }
    add(root, new THREE.BoxGeometry(0.08, 0.07, 4.95), blackMullionMat, +2.15, 2.52, -8.62);
    add(root, new THREE.BoxGeometry(0.08, 0.07, 4.95), blackMullionMat, +2.15, 3.38, -8.62);
  }

  // =========================================================================
  // 6. HERO PJPAC PORTAL: LEFT WHITE COLUMN + HDR GLOWING LIGHTBOX + VERTICAL
  //    THEATRE POSTER SCREEN + ROUNDED TUBULAR MUSTARD-YELLOW SURROUND +
  //    OPEN-BACKED HDR GLOWING 3D WHITE 'PJPAC' CHANNEL LETTERS!
  // =========================================================================
  {
    const colX = -2.10;
    const colZ = -10.35;
    add(root, new THREE.BoxGeometry(0.88, 3.56, 0.88), whiteWallMat, colX, 1.78, colZ);
    // Crisp dark baseboard reveal & grounded AO contact shadow (batched cleanly!)
    add(root, new THREE.BoxGeometry(0.90, 0.10, 0.90), baseboardMat, colX, 0.05, colZ);
    add(root, new THREE.PlaneGeometry(1.65, 1.65), aoShadowMat, colX, 0.026, colZ, -Math.PI * 0.5);

    // Upper glowing square warm-white illuminated lightbox plaque (HDR bloom glow!)
    const colLightTex = makeCanvasTexture(THREE, 256, 256, (g, w, h) => {
      const gr = g.createRadialGradient(w * 0.5, h * 0.5, 10, w * 0.5, h * 0.5, w * 0.62);
      gr.addColorStop(0.0, '#ffffff');
      gr.addColorStop(0.75, '#fffdf4');
      gr.addColorStop(1.0, '#f3ebd6');
      g.fillStyle = gr;
      g.fillRect(0, 0, w, h);
      g.strokeStyle = 'rgba(180, 145, 70, 0.34)';
      g.lineWidth = 8;
      g.strokeRect(22, 22, w - 44, h - 44);
      g.fillStyle = 'rgba(165, 128, 52, 0.40)';
      g.font = '800 32px Arial, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText('PJPAC', w * 0.5, h * 0.50);
    });
    const colLightMat = new THREE.MeshBasicMaterial({
      map: colLightTex,
      color: new THREE.Color(1.72, 1.68, 1.56),
      toneMapped: false
    });
    add(root, new THREE.BoxGeometry(0.76, 0.72, 0.06), [whiteWallMat, whiteWallMat, whiteWallMat, whiteWallMat, colLightMat, whiteWallMat], colX, 3.04, colZ + 0.46);

    // Lower glowing vertical digital theatre poster screen inside sleek black bezel
    const posterTex = makeCanvasTexture(THREE, 512, 896, (g, w, h) => {
      const bg = g.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0.0, '#f4f6fa');
      bg.addColorStop(0.56, '#e2e8f2');
      bg.addColorStop(0.62, '#141a2e');
      bg.addColorStop(1.0, '#090d1a');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);

      const beam1 = g.createLinearGradient(w * 0.2, 0, w * 0.55, h * 0.65);
      beam1.addColorStop(0.0, 'rgba(99, 102, 241, 0.24)');
      beam1.addColorStop(1.0, 'rgba(99, 102, 241, 0.0)');
      g.fillStyle = beam1;
      g.beginPath(); g.moveTo(0, 0); g.lineTo(w * 0.45, 0); g.lineTo(w * 0.85, h * 0.65); g.lineTo(w * 0.2, h * 0.65); g.closePath(); g.fill();

      g.fillStyle = '#c81e3a';
      g.fillRect(36, 34, w - 72, 66);
      g.fillStyle = '#ffffff';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '900 32px Arial, sans-serif';
      g.fillText('PJPAC • STAGE 1', w * 0.5, 68);

      const halo = g.createRadialGradient(w * 0.5, h * 0.36, 16, w * 0.5, h * 0.36, 175);
      halo.addColorStop(0.0, 'rgba(250, 204, 21, 0.45)');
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
      emissiveIntensity: 1.45,
      roughness: 0.16
    });
    add(root, new THREE.BoxGeometry(0.76, 1.32, 0.06), blackMullionMat, colX, 1.88, colZ + 0.46);
    add(root, new THREE.PlaneGeometry(0.68, 1.24), posterGlowMat, colX, 1.88, colZ + 0.495);

    // ---- ROUNDED TUBULAR MUSTARD-YELLOW STRUCTURAL SURROUND (z = -11.20) ----
    const surPath = new THREE.CurvePath();
    const sZ = -11.20;
    const topY = 3.56;
    const rightX = +1.96;
    const elbowR = 0.44;
    surPath.add(new THREE.LineCurve3(
      new THREE.Vector3(-2.75, topY, sZ),
      new THREE.Vector3(rightX - elbowR, topY, sZ)
    ));
    surPath.add(new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(rightX - elbowR, topY, sZ),
      new THREE.Vector3(rightX, topY, sZ),
      new THREE.Vector3(rightX, topY - elbowR, sZ)
    ));
    surPath.add(new THREE.LineCurve3(
      new THREE.Vector3(rightX, topY - elbowR, sZ),
      new THREE.Vector3(rightX, 0.04, sZ)
    ));
    const surGeo = new THREE.TubeGeometry(surPath, 28, 0.165, 10, false);
    add(root, surGeo, mustardTubularMat, 0, 0, 0);
    add(root, new THREE.CylinderGeometry(0.20, 0.21, 0.08, 12), baseboardMat, rightX, 0.04, sZ);
    add(root, new THREE.PlaneGeometry(0.92, 0.92), aoShadowMat, rightX, 0.026, sZ, -Math.PI * 0.5);
    add(root, new THREE.BoxGeometry(5.1, 0.62, 0.24), plenumDarkMat, -0.15, 3.92, sZ - 0.16);

    // ---- OPEN-BACKED HDR GLOWING 3D WHITE 'PJPAC' CHANNEL LETTERS (z = -11.28) ----
    const letterZ = -11.28;
    const letterY = 2.97;
    const letterChars = ['P', 'J', 'P', 'A', 'C'];
    const letterXs = [-1.24, -0.62, +0.02, +0.68, +1.36];

    add(root, new THREE.BoxGeometry(3.22, 0.04, 0.04), blackMullionMat, +0.06, letterY + 0.24, letterZ - 0.06);
    for (const bx of [-1.24, 0.02, 1.36]) {
      add(root, new THREE.BoxGeometry(0.035, 0.38, 0.04), blackMullionMat, bx, letterY + 0.40, letterZ - 0.04);
    }

    const extrudeOpts = {
      depth: 0.14,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.012,
      bevelSegments: 1,
      curveSegments: 8
    };
    const letterGeoCache = new Map();
    for (let i = 0; i < letterChars.length; i++) {
      const ch = letterChars[i];
      let geo = letterGeoCache.get(ch);
      if (!geo) {
        geo = new THREE.ExtrudeGeometry(buildLetterShape(THREE, ch, 0.62), extrudeOpts);
        geo.translate(0, 0, -0.07);
        letterGeoCache.set(ch, geo);
      }
      add(root, geo, [pjpacFaceGlowMat, pjpacSideMat], letterXs[i], letterY, letterZ);
    }
  }

  // =========================================================================
  // 7. DEEP RECEDING DARK-VAULTED THEATRE GALLERY TUNNEL (z = -11.5 .. -27.5)
  // =========================================================================
  {
    const tunLen = 16.0;
    const tunMidZ = -19.50;

    const vaultTex = makeCanvasTexture(THREE, 256, 512, (g, w, h) => {
      const vg = g.createLinearGradient(0, h, 0, 0);
      vg.addColorStop(0.0, '#b5a694');
      vg.addColorStop(0.22, '#8b8a92');
      vg.addColorStop(0.55, '#666976');
      vg.addColorStop(1.0, '#464b5c');
      g.fillStyle = vg;
      g.fillRect(0, 0, w, h);
    });
    const vaultMat = new THREE.MeshStandardMaterial({
      map: vaultTex,
      roughness: 0.62,
      metalness: 0.08,
      side: THREE.DoubleSide
    });

    const archPts = [
      [-1.68, 0.02],
      [-1.68, 1.05],
      [-1.68, 1.88],
      [-1.62, 2.38],
      [-1.46, 2.80],
      [-1.18, 3.14],
      [-0.80, 3.36],
      [-0.34, 3.48],
      [+0.18, 3.52]
    ];
    for (let s = 0; s < archPts.length - 1; s++) {
      const [x0, y0] = archPts[s];
      const [x1, y1] = archPts[s + 1];
      const segLen = Math.hypot(x1 - x0, y1 - y0);
      add(root, new THREE.BoxGeometry(segLen + 0.04, 0.12, tunLen), vaultMat, (x0 + x1) * 0.5, (y0 + y1) * 0.5, tunMidZ, 0, 0, Math.atan2(y1 - y0, x1 - x0));
    }
    for (let rz = -12.6; rz >= -25.8; rz -= 2.4) {
      for (let s = 2; s < archPts.length - 1; s++) {
        const [x0, y0] = archPts[s];
        const [x1, y1] = archPts[s + 1];
        const segLen = Math.hypot(x1 - x0, y1 - y0);
        add(root, new THREE.BoxGeometry(segLen + 0.02, 0.05, 0.07), blackMullionMat, (x0 + x1) * 0.5 + 0.04, (y0 + y1) * 0.5 - 0.03, rz, 0, 0, Math.atan2(y1 - y0, x1 - x0));
      }
    }
    const vaultCoveMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.6, 0.55), toneMapped: false });
    add(root, new THREE.BoxGeometry(0.07, 0.035, tunLen - 0.6), vaultCoveMat, -1.60, 0.038, tunMidZ);

    add(root, new THREE.BoxGeometry(0.45, 3.60, 1.35), new THREE.MeshStandardMaterial({ color: '#9f9d99', roughness: 0.58 }), -1.94, 1.80, -11.45);

    const tunRightMat = new THREE.MeshStandardMaterial({ color: '#191d2c', roughness: 0.36, metalness: 0.34 });
    add(root, new THREE.BoxGeometry(0.18, 3.68, tunLen), tunRightMat, +1.96, 1.84, tunMidZ);
    const tunMulGeo = new THREE.BoxGeometry(0.08, 3.60, 0.07);
    for (let mz = -12.8; mz >= -26.4; mz -= 1.7) {
      add(root, tunMulGeo, blackMullionMat, +1.85, 1.80, mz);
    }

    // Glowing Cobalt-Blue / Violet-Indigo Tunnel Wave Ceiling Soffit
    const tunCeilTex = makeCanvasTexture(THREE, 512, 512, (g, w, h) => {
      const cg = g.createLinearGradient(0, 0, w, h);
      cg.addColorStop(0.0, '#1e3a8a');
      cg.addColorStop(0.45, '#3b5bdb');
      cg.addColorStop(0.75, '#6d28d9');
      cg.addColorStop(1.0, '#1d4ed8');
      g.fillStyle = cg;
      g.fillRect(0, 0, w, h);
      g.strokeStyle = 'rgba(219, 234, 254, 0.45)';
      g.lineWidth = 4;
      for (let x = 0; x <= w; x += 64) {
        g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke();
      }
      for (let y = 0; y <= h; y += 64) {
        g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke();
      }
    });
    const tunCeilBlueMat = new THREE.MeshStandardMaterial({
      map: tunCeilTex,
      emissive: '#4f6ef7',
      emissiveMap: tunCeilTex,
      emissiveIntensity: 1.55,
      roughness: 0.24,
      side: THREE.DoubleSide
    });
    add(root, new THREE.PlaneGeometry(2.15, 13.5), tunCeilBlueMat, +0.92, 3.12, -20.2, Math.PI * 0.5, 0, -0.14);
    add(root, new THREE.BoxGeometry(4.4, 0.14, tunLen + 0.6), plenumDarkMat, +0.12, 3.68, tunMidZ);

    // 2 Plush Rounded Yellow Upholstered Ottoman Benches inside Tunnel
    const yellowBenchMat = new THREE.MeshStandardMaterial({
      color: '#eab308',
      emissive: '#854d0e',
      emissiveIntensity: 0.28,
      roughness: 0.56,
      metalness: 0.04
    });
    const benchCushionGeo = new THREE.BoxGeometry(0.62, 0.22, 1.56);
    const benchEdgeGeo = new THREE.CylinderGeometry(0.11, 0.11, 1.56, 10);
    const benchLegGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.24, 6);
    for (const bz of [-18.4, -22.2]) {
      const bx = +0.76;
      add(root, benchCushionGeo, yellowBenchMat, bx, 0.34, bz);
      add(root, benchEdgeGeo, yellowBenchMat, bx - 0.31, 0.34, bz, Math.PI * 0.5);
      add(root, benchEdgeGeo, yellowBenchMat, bx + 0.31, 0.34, bz, Math.PI * 0.5);
      for (const lx of [-0.24, +0.24]) {
        for (const lz of [-0.62, +0.62]) {
          add(root, benchLegGeo, steelMat, bx + lx, 0.12, bz + lz);
        }
      }
      add(root, new THREE.PlaneGeometry(1.15, 1.95), aoShadowMat, bx, 0.026, bz, -Math.PI * 0.5);
    }

    // Distant Illuminated Blue/Purple & Warm-Amber Theatre Foyer Vista (z = -27.35)
    const farFoyerTex = makeCanvasTexture(THREE, 512, 512, (g, w, h) => {
      const bg = g.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0.0, '#111936');
      bg.addColorStop(0.45, '#1e2754');
      bg.addColorStop(0.80, '#2a224a');
      bg.addColorStop(1.0, '#161b30');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);

      const bGlow = g.createRadialGradient(w * 0.52, h * 0.30, 12, w * 0.52, h * 0.30, 210);
      bGlow.addColorStop(0.0, 'rgba(96, 165, 250, 0.88)');
      bGlow.addColorStop(0.5, 'rgba(139, 92, 246, 0.48)');
      bGlow.addColorStop(1.0, 'rgba(17, 25, 54, 0.0)');
      g.fillStyle = bGlow;
      g.fillRect(0, 0, w, h);

      const wGlow = g.createRadialGradient(w * 0.46, h * 0.66, 8, w * 0.46, h * 0.66, 130);
      wGlow.addColorStop(0.0, 'rgba(253, 224, 71, 0.82)');
      wGlow.addColorStop(0.55, 'rgba(245, 158, 11, 0.34)');
      wGlow.addColorStop(1.0, 'rgba(22, 27, 48, 0.0)');
      g.fillStyle = wGlow;
      g.fillRect(0, 0, w, h);

      g.fillStyle = 'rgba(15, 18, 32, 0.72)';
      g.fillRect(0, 0, 68, h);
      g.fillRect(w - 72, 0, 72, h);
      g.fillStyle = '#fde68a';
      g.fillRect(92, h * 0.48, 44, 96);
      g.fillStyle = '#93c5fd';
      g.fillRect(w - 146, h * 0.44, 52, 112);
    });
    const farFoyerMat = new THREE.MeshStandardMaterial({
      map: farFoyerTex,
      emissive: '#818cf8',
      emissiveMap: farFoyerTex,
      emissiveIntensity: 1.42,
      roughness: 0.32
    });
    add(root, new THREE.PlaneGeometry(4.0, 3.62), farFoyerMat, +0.12, 1.84, -27.35);

    const blueFinMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.36, 1.15, 3.2), toneMapped: false });
    const purpleFinMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.0, 0.55, 3.0), toneMapped: false });
    add(root, new THREE.BoxGeometry(0.06, 2.35, 0.14), blueFinMat, -1.52, 1.45, -24.0);
    add(root, new THREE.BoxGeometry(0.06, 2.35, 0.14), purpleFinMat, +1.76, 1.45, -24.5);
  }

  // =========================================================================
  // 8. RIGHT FULL-HEIGHT BLACK-MULLIONED CURTAIN WALL + SPECULAR GLASS SHEEN +
  //    BEVELED HOT-PINK PLANTERS W/ LUSH ALPHA FOLIAGE + RECESSED 3D GLAZED
  //    ONE WORLD HOTEL FACADE W/ ARCHITECTURAL SPANDREL AO DEPTH!
  // =========================================================================
  {
    // ---- 8A. RIGHT FULL-HEIGHT BLACK-MULLIONED CURTAIN WALL ----
    add(root, new THREE.BoxGeometry(0.18, 0.22, 6.90), whiteWallMat, +2.38, 3.74, -2.42);
    add(root, new THREE.BoxGeometry(0.24, 0.12, 6.90), baseboardMat, +2.38, 0.06, -2.42);

    // Glossy tempered curtain-wall glazing w/ subtle sky & interior specular sheen
    add(root, new THREE.PlaneGeometry(6.80, 3.58), curtainGlassMat, +2.42, 1.90, -2.42, 0, -Math.PI * 0.5);

    const cwHorizGeo = new THREE.BoxGeometry(0.13, 0.10, 6.90);
    for (const hy of [0.14, 1.06, 3.64]) {
      add(root, cwHorizGeo, blackMullionMat, +2.38, hy, -2.42);
    }
    const cwVertGeo = new THREE.BoxGeometry(0.13, 3.58, 0.095);
    for (const vz of [0.60, -0.60, -1.78, -2.85, -3.85, -4.85, -5.80]) {
      add(root, cwVertGeo, blackMullionMat, +2.38, 1.90, vz);
    }
    // Subtle foreground-right exterior perforated metallic sunshade fin
    const finTex = makeCanvasTexture(THREE, 128, 256, (g, w, h) => {
      g.fillStyle = '#8b949e';
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#38414d';
      for (let y = 4; y < h; y += 8) {
        for (let x = 4; x < w; x += 8) {
          g.fillRect(x, y, 4, 4);
        }
      }
    });
    const finMat = new THREE.MeshStandardMaterial({ map: finTex, roughness: 0.42, metalness: 0.65 });
    add(root, new THREE.BoxGeometry(0.32, 3.50, 0.06), finMat, +2.68, 1.85, -1.96, 0, -0.32, 0.10);

    // ---- 8B. 3D OUTDOOR SARANGHAE BRIDGE DECK + RAILINGS ----
    const deckTex = makeCanvasTexture(THREE, 512, 512, (g, w, h) => {
      g.fillStyle = '#8d949b';
      g.fillRect(0, 0, w, h);
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const v = 138 + ((r * 7 + c * 11) % 5) * 6;
          g.fillStyle = `rgb(${v},${v + 2},${v + 5})`;
          g.fillRect(c * 64 + 2, r * 64 + 2, 60, 60);
        }
      }
      g.strokeStyle = '#6c737c';
      g.lineWidth = 2;
      for (let k = 0; k <= 512; k += 64) {
        g.beginPath(); g.moveTo(k, 0); g.lineTo(k, 512); g.stroke();
        g.beginPath(); g.moveTo(0, k); g.lineTo(512, k); g.stroke();
      }
    }, { repeatX: 2, repeatY: 6 });
    const deckMat = new THREE.MeshStandardMaterial({
      map: deckTex,
      emissive: '#dbeafe',
      emissiveIntensity: 0.12,
      roughness: 0.74,
      metalness: 0.05
    });
    add(root, new THREE.BoxGeometry(3.45, 0.10, 12.8), deckMat, +4.18, 0.06, -6.90);
    const extConcreteMat = new THREE.MeshStandardMaterial({ color: '#cfd5dc', emissive: '#e2e8f0', emissiveIntensity: 0.12, roughness: 0.58 });
    add(root, new THREE.BoxGeometry(0.26, 0.24, 12.2), extConcreteMat, +4.08, 0.18, -6.90);
    // Crisp dark AO crease beside concrete coping curb on outdoor deck
    add(root, new THREE.PlaneGeometry(0.45, 12.0), aoEdgeMat, +3.74, 0.114, -6.90, -Math.PI * 0.5, 0, Math.PI);

    // Brushed stainless-steel bridge handrail, stanchions & 4 horizontal tension cables
    add(root, new THREE.CylinderGeometry(0.032, 0.032, 10.4, 8), steelMat, +4.08, 1.16, -6.80, Math.PI * 0.5);
    const cableGeo = new THREE.CylinderGeometry(0.009, 0.009, 10.4, 6);
    for (const cy of [0.46, 0.64, 0.82, 1.00]) {
      add(root, cableGeo, steelMat, +4.08, cy, -6.80, Math.PI * 0.5);
    }
    const postGeo = new THREE.BoxGeometry(0.045, 1.04, 0.045);
    for (let pz = -1.8; pz >= -11.6; pz -= 1.22) {
      add(root, postGeo, steelMat, +4.08, 0.66, pz, 0, 0, -0.06);
    }

    // ---- 8C. BEVELED RIBBED HOT-PINK PLANTERS + LUSH ORGANIC ALPHA-TEXTURED FOLIAGE ----
    const makePlanterMat = (baseHex, hiHex, shadowHex) => {
      const tex = makeCanvasTexture(THREE, 256, 256, (g, w, h) => {
        const vg = g.createLinearGradient(0, 0, 0, h);
        vg.addColorStop(0.0, hiHex);
        vg.addColorStop(0.12, baseHex);
        vg.addColorStop(0.78, baseHex);
        vg.addColorStop(1.0, shadowHex);
        g.fillStyle = vg;
        g.fillRect(0, 0, w, h);
        // Subtle architectural fluted ribs + vertical specular sheen
        for (let x = 0; x < w; x += 16) {
          g.fillStyle = 'rgba(255, 255, 255, 0.10)';
          g.fillRect(x, 0, 4, h);
          g.fillStyle = 'rgba(30, 8, 22, 0.14)';
          g.fillRect(x + 10, 0, 3, h);
        }
        // Dark under-lip shadow band
        g.fillStyle = 'rgba(35, 6, 20, 0.34)';
        g.fillRect(0, 22, w, 10);
      });
      return new THREE.MeshStandardMaterial({
        map: tex,
        roughness: 0.32,
        metalness: 0.14
      });
    };
    const hotPinkPlanterMat = makePlanterMat('#e62075', '#ff5da2', '#8f0d48');
    const crimsonPlanterMat = makePlanterMat('#d62436', '#f25768', '#7f111c');
    const soilMat = new THREE.MeshStandardMaterial({ color: '#2b211a', roughness: 0.94 });

    // Smooth LatheGeometry beveled planter pot profile (recessed shadow foot -> tapered body -> thick chamfered lip!)
    const potPts = [
      new THREE.Vector2(0.24, 0.00),
      new THREE.Vector2(0.26, 0.05),
      new THREE.Vector2(0.28, 0.07),
      new THREE.Vector2(0.33, 0.63),
      new THREE.Vector2(0.365, 0.66),
      new THREE.Vector2(0.37, 0.72),
      new THREE.Vector2(0.34, 0.74),
      new THREE.Vector2(0.30, 0.71)
    ];
    const potLatheGeo = new THREE.LatheGeometry(potPts, 16);

    // Rich 512x512 organic multi-leaf tropical Malaysian planter foliage (broad overlapping curved leaves,
    // midribs, dark interior shadows, sunlit lime-green speculars — ZERO spiky paper star blades!)
    const lushFoliageTex = makeCanvasTexture(THREE, 512, 512, (g, w, h) => {
      const drawBroadLeaf = (bx, by, len, wid, ang, colDark, colMid, colHi) => {
        g.save();
        g.translate(bx, by);
        g.rotate(ang);
        // Curved organic broadleaf silhouette (narrow petiole -> plump rounded heart/lanceolate blade -> tapered tip)
        const lg = g.createLinearGradient(0, 0, 0, -len);
        lg.addColorStop(0.0, colDark);
        lg.addColorStop(0.45, colMid);
        lg.addColorStop(1.0, colHi);
        g.fillStyle = lg;
        g.beginPath();
        g.moveTo(0, 0);
        g.bezierCurveTo(-wid * 0.25, -len * 0.15, -wid, -len * 0.45, -wid * 0.72, -len * 0.76);
        g.quadraticCurveTo(-wid * 0.35, -len * 0.96, 0, -len);
        g.quadraticCurveTo(wid * 0.35, -len * 0.96, wid * 0.72, -len * 0.76);
        g.bezierCurveTo(wid, -len * 0.45, wid * 0.25, -len * 0.15, 0, 0);
        g.closePath();
        g.fill();
        // Delicate darker margin shadow + crisp lighter leaf midrib & side veins
        g.strokeStyle = 'rgba(20, 48, 12, 0.26)';
        g.lineWidth = 2.5;
        g.stroke();
        g.strokeStyle = 'rgba(218, 245, 168, 0.48)';
        g.lineWidth = 3;
        g.beginPath(); g.moveTo(0, -8); g.lineTo(0, -len * 0.90); g.stroke();
        g.lineWidth = 1.6;
        for (let v = 0.28; v <= 0.76; v += 0.16) {
          g.beginPath(); g.moveTo(0, -len * v); g.lineTo(-wid * 0.52, -len * (v + 0.10)); g.stroke();
          g.beginPath(); g.moveTo(0, -len * v); g.lineTo(+wid * 0.52, -len * (v + 0.10)); g.stroke();
        }
        g.restore();
      };

      // Back shadow canopy layer (deep lush forest greens)
      drawBroadLeaf(245, 470, 290, 82, -0.78, '#173812', '#24521c', '#366e26');
      drawBroadLeaf(270, 470, 305, 86, +0.76, '#173812', '#24521c', '#366e26');
      drawBroadLeaf(256, 468, 345, 92, -0.34, '#1b4214', '#2d6220', '#44822e');
      drawBroadLeaf(262, 468, 355, 90, +0.32, '#1b4214', '#2d6220', '#44822e');
      drawBroadLeaf(256, 462, 378, 86, +0.02, '#1e4816', '#336c24', '#4d8f32');

      // Mid sunlit drooping tropical leaves (rich emerald & vibrant Malaysian garden green)
      drawBroadLeaf(248, 472, 265, 76, -1.02, '#1f4916', '#3a7c24', '#65a30d');
      drawBroadLeaf(266, 472, 272, 78, +1.00, '#1f4916', '#3a7c24', '#65a30d');
      drawBroadLeaf(254, 466, 310, 84, -0.52, '#24541a', '#438828', '#74b522');
      drawBroadLeaf(258, 466, 316, 82, +0.50, '#24541a', '#438828', '#74b522');

      // Front young sunlit lime-emerald crown shoots
      drawBroadLeaf(256, 474, 248, 68, -0.18, '#2d661e', '#559e28', '#8cd428');
      drawBroadLeaf(258, 474, 240, 66, +0.20, '#2d661e', '#559e28', '#8cd428');
      drawBroadLeaf(256, 478, 185, 58, +0.01, '#367522', '#68b22c', '#a3e635');
    }, { alpha: true });

    const leafCardMat = new THREE.MeshStandardMaterial({
      map: lushFoliageTex,
      roughness: 0.48,
      metalness: 0.04,
      transparent: false,
      alphaTest: 0.42,
      side: THREE.DoubleSide
    });

    const planterSpecs = [
      { x: +3.46, z: -3.65, mat: crimsonPlanterMat, scale: 0.98 },
      { x: +3.62, z: -5.35, mat: hotPinkPlanterMat, scale: 1.02 },
      { x: +3.72, z: -7.25, mat: hotPinkPlanterMat, scale: 1.02 },
      { x: +3.76, z: -9.50, mat: hotPinkPlanterMat, scale: 0.96 }
    ];
    const leafGeoMain = new THREE.PlaneGeometry(0.92, 0.78);
    const leafGeoLow  = new THREE.PlaneGeometry(0.76, 0.56);
    const soilGeo = new THREE.CylinderGeometry(0.30, 0.30, 0.03, 12);
    for (const ps of planterSpecs) {
      const pot = add(root, potLatheGeo, ps.mat, ps.x, 0.11, ps.z);
      pot.scale.set(ps.scale, ps.scale, ps.scale);
      add(root, soilGeo, soilMat, ps.x, 0.11 + 0.70 * ps.scale, ps.z);
      // 3-plane star + tilted crown cluster for lush full-volume organic botanical shrub from every angle!
      const fy = 0.11 + 0.70 * ps.scale + 0.31;
      add(root, leafGeoMain, leafCardMat, ps.x, fy, ps.z, 0.08, 0.25);
      add(root, leafGeoMain, leafCardMat, ps.x, fy, ps.z, -0.06, 1.30);
      add(root, leafGeoMain, leafCardMat, ps.x, fy, ps.z, 0.05, 2.35);
      add(root, leafGeoLow, leafCardMat, ps.x, fy - 0.10, ps.z, 0.38, 0.78);
      add(root, new THREE.PlaneGeometry(1.08, 1.08), aoShadowMat, ps.x, 0.114, ps.z, -Math.PI * 0.5);
    }

    // ---- 8D. 3D RECESSED GLAZED ONE WORLD HOTEL FACADE W/ ARCHITECTURAL SPANDREL CLADDING & AO ----
    // Textured warm-silver architectural composite cladding w/ horizontal panel seams & bottom soffit AO!
    const owhSpandrelTex = makeCanvasTexture(THREE, 512, 128, (g, w, h) => {
      const vg = g.createLinearGradient(0, 0, 0, h);
      vg.addColorStop(0.0, '#f0f2f5');
      vg.addColorStop(0.14, '#dfe4ea');
      vg.addColorStop(0.72, '#cfd6df');
      vg.addColorStop(0.88, '#9aa5b2');
      vg.addColorStop(1.0, '#6a7584');
      g.fillStyle = vg;
      g.fillRect(0, 0, w, h);
      // Architectural aluminum composite cladding panel joints
      g.strokeStyle = 'rgba(72, 82, 96, 0.36)';
      g.lineWidth = 2;
      for (let x = 0; x <= w; x += 64) {
        g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke();
      }
      g.fillStyle = 'rgba(255,255,255,0.34)';
      g.fillRect(0, 4, w, 5);
    }, { repeatX: 4, repeatY: 1 });
    const owhSpandrelMat = new THREE.MeshStandardMaterial({
      map: owhSpandrelTex,
      roughness: 0.40,
      metalness: 0.22
    });
    const owhSoffitAoMat = new THREE.MeshStandardMaterial({
      color: '#4b5563',
      roughness: 0.65,
      metalness: 0.18
    });
    const owhTrimSilverMat = new THREE.MeshStandardMaterial({
      color: '#9aa4b0',
      roughness: 0.32,
      metalness: 0.56
    });
    // High-res recessed architectural curtain-wall glazing with deep shadow mullions, interior depth & sky sheen!
    const owhGlazeTex = makeCanvasTexture(THREE, 1024, 512, (g, w, h) => {
      const gg = g.createLinearGradient(0, 0, 0, h);
      gg.addColorStop(0.0, '#4d6f8a');
      gg.addColorStop(0.28, '#365066');
      gg.addColorStop(0.65, '#25394a');
      gg.addColorStop(1.0, '#334859');
      g.fillStyle = gg;
      g.fillRect(0, 0, w, h);

      // Subtle architectural interior hotel suite floors, warm lit blinds & vertical depth partitions
      for (let col = 0; col < 8; col++) {
        const bx = col * 128;
        const lit = (col % 3 === 1);
        g.fillStyle = lit ? 'rgba(255, 240, 206, 0.18)' : 'rgba(18, 28, 38, 0.28)';
        g.fillRect(bx + 10, 44, 108, h - 88);
        // Horizontal architectural Venetian blinds
        g.fillStyle = 'rgba(195, 212, 228, 0.12)';
        for (let by = 52; by < 168; by += 14) {
          g.fillRect(bx + 14, by, 100, 4);
        }
      }

      // Crisp diagonal daylight sky & cloud specular reflection across tinted hotel glass
      g.fillStyle = 'rgba(219, 238, 254, 0.22)';
      g.beginPath(); g.moveTo(0, h * 0.14); g.lineTo(w, 0); g.lineTo(w, h * 0.24); g.lineTo(0, h * 0.42); g.closePath(); g.fill();
      g.fillStyle = 'rgba(240, 249, 255, 0.14)';
      g.beginPath(); g.moveTo(w * 0.20, h); g.lineTo(w * 0.72, 0); g.lineTo(w * 0.84, 0); g.lineTo(w * 0.34, h); g.closePath(); g.fill();

      // Deep architectural anodized curtain-wall mullions & horizontal transoms + top cast shadow under spandrels
      g.fillStyle = 'rgba(12, 18, 26, 0.42)';
      g.fillRect(0, 0, w, 36);
      g.strokeStyle = '#1b2430';
      g.lineWidth = 5;
      for (let x = 0; x <= w; x += 64) {
        g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke();
      }
      g.lineWidth = 4;
      for (let y = 128; y < h; y += 128) {
        g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke();
      }
    }, { repeatX: 2.5, repeatY: 1 });
    const owhGlazeMat = new THREE.MeshStandardMaterial({
      map: owhGlazeTex,
      emissive: '#385168',
      emissiveMap: owhGlazeTex,
      emissiveIntensity: 0.32,
      roughness: 0.12,
      metalness: 0.58
    });

    // Deep recessed glazed curtain-wall core (x = +5.84, deeply set behind projecting spandrels!)
    add(root, new THREE.PlaneGeometry(12.2, 4.24), owhGlazeMat, +5.84, 2.14, -7.20, 0, -Math.PI * 0.5);

    // Projecting 3D architectural clad horizontal spandrel floor slabs + crisp dark underside AO shadow soffits!
    const spandrelGeo = new THREE.BoxGeometry(0.56, 0.38, 12.2);
    const soffitAoGeo = new THREE.BoxGeometry(0.52, 0.08, 12.2);
    for (const sy of [0.28, 1.56, 2.86, 4.02]) {
      add(root, spandrelGeo, owhSpandrelMat, +5.54, sy, -7.20);
      add(root, soffitAoGeo, owhSoffitAoMat, +5.58, sy - 0.22, -7.20);
    }

    // Projecting 3D vertical architectural clad piers + slender metallic window mullions
    const owhPierGeo = new THREE.BoxGeometry(0.60, 4.20, 0.48);
    for (const pz of [-2.0, -5.2, -8.4, -11.6]) {
      add(root, owhPierGeo, owhSpandrelMat, +5.52, 2.12, pz);
    }
    const owhMulGeo = new THREE.BoxGeometry(0.26, 4.08, 0.07);
    for (let mz = -2.8; mz >= -12.2; mz -= 0.80) {
      add(root, owhMulGeo, owhTrimSilverMat, +5.70, 2.08, mz);
    }

    // Projecting 3D curved glazed corner rotunda bay (z = -5.60) with crisp FLAT-BAND architectural spandrels +
    // dark recessed shadow reveals (NO smooth white donut pipes!)
    const bayDrumGeo = new THREE.CylinderGeometry(1.06, 1.06, 3.85, 16, 1, true, Math.PI * 1.05, Math.PI * 0.90);
    add(root, bayDrumGeo, owhGlazeMat, +5.64, 2.05, -5.60);
    // Flat-profile architectural spandrel bands wrapping curved bay (protruding 0.16m proud of recessed glass!)
    const bayBandGeo   = new THREE.CylinderGeometry(1.22, 1.22, 0.32, 16, 1, true, Math.PI * 1.04, Math.PI * 0.92);
    const bayShadowGeo = new THREE.CylinderGeometry(1.16, 1.16, 0.09, 16, 1, true, Math.PI * 1.04, Math.PI * 0.92);
    for (const ry of [1.56, 2.86, 3.96]) {
      add(root, bayBandGeo, owhSpandrelMat, +5.64, ry, -5.60);
      add(root, bayShadowGeo, owhSoffitAoMat, +5.64, ry - 0.19, -5.60);
    }
    // Crisp curved vertical metallic mullions around the projecting glazed rotunda bay!
    const bayMulGeo = new THREE.BoxGeometry(0.08, 3.82, 0.08);
    for (let k = 0; k <= 5; k++) {
      const th = Math.PI * (1.10 + (k / 5) * 0.80);
      add(root, bayMulGeo, owhTrimSilverMat, +5.64 + Math.sin(th) * 1.10, 2.05, -5.60 + Math.cos(th) * 1.10);
    }

    // Projecting exterior laminated-glass & brushed-steel canopy awning in upper-right panes (y = 3.24)
    const canopyGlassMat = new THREE.MeshStandardMaterial({
      color: '#bae6fd',
      emissive: '#7dd3fc',
      emissiveIntensity: 0.22,
      roughness: 0.08,
      metalness: 0.38,
      transparent: true,
      opacity: 0.48,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    add(root, new THREE.BoxGeometry(1.15, 0.05, 6.2), canopyGlassMat, +4.78, 3.24, -6.20, 0, 0, 0.06);
    const canopyArmGeo = new THREE.BoxGeometry(1.18, 0.06, 0.06);
    for (const az of [-3.6, -5.2, -6.8, -8.4]) {
      add(root, canopyArmGeo, steelMat, +4.78, 3.21, az, 0, 0, 0.06);
    }

    // Recessed subtle warm-amber & sky-blue architectural ribbon accent tucked cleanly inside far window bay
    const owhWarmRecess = new THREE.MeshStandardMaterial({ color: '#d97706', emissive: '#b45309', emissiveIntensity: 0.35, roughness: 0.38 });
    add(root, new THREE.BoxGeometry(0.06, 0.18, 2.1), owhWarmRecess, +5.78, 2.24, -9.6);

    // ---- 8E. SUNLIT MALAYSIAN AFTERNOON SKY CAP & FAR SKY SEAL ----
    const skyTex = makeCanvasTexture(THREE, 512, 256, (g, w, h) => {
      const sg = g.createLinearGradient(0, 0, 0, h);
      sg.addColorStop(0.0, '#b5daf6');
      sg.addColorStop(0.55, '#daeefa');
      sg.addColorStop(1.0, '#f4f9fd');
      g.fillStyle = sg;
      g.fillRect(0, 0, w, h);
      g.fillStyle = 'rgba(255,255,255,0.72)';
      g.beginPath(); g.ellipse(w * 0.28, h * 0.42, 130, 42, 0, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.ellipse(w * 0.68, h * 0.56, 148, 48, 0, 0, Math.PI * 2); g.fill();
    });
    const skyCapMat = new THREE.MeshStandardMaterial({
      map: skyTex,
      emissive: '#e0f2fe',
      emissiveMap: skyTex,
      emissiveIntensity: 0.72,
      roughness: 0.85,
      side: THREE.DoubleSide
    });
    add(root, new THREE.PlaneGeometry(3.65, 13.4), skyCapMat, +4.22, 4.28, -6.90, Math.PI * 0.5);
    add(root, new THREE.PlaneGeometry(3.65, 4.24), skyCapMat, +4.22, 2.16, -13.25);
  }

  return { group };
}
