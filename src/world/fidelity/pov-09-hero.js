// Dedicated AAA Hero Scene Module — POV-09: 2F 1UE PJPAC Entrance & Slatted Hall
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
function buildLetterShape(THREE, ch, h = 0.64) {
  const s = new THREE.Shape();
  const hole = new THREE.Path();
  const w = ch === 'J' ? h * 0.62 : ch === 'A' ? h * 0.80 : h * 0.72;
  const t = h * 0.21; // bold architectural stroke thickness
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

// Build exact trapezoidal floor reflection quad matching mirror projection from eye (0, 1.68, 0)
function makeFloorReflectionQuad(THREE, xMin, xMax, yBot, yTop, zPlane, yFloor) {
  const eyeY = 1.68;
  const tTop = eyeY / (eyeY + yTop); // nearer to camera (lower on screen = top of upside-down letters)
  const tBot = eyeY / (eyeY + yBot); // further from camera (higher on screen = bottom of upside-down letters)

  const zNear = tTop * zPlane;
  const zFar = tBot * zPlane;
  const xNearL = tTop * xMin;
  const xNearR = tTop * xMax;
  const xFarL = tBot * xMin;
  const xFarR = tBot * xMax;

  const positions = new Float32Array([
    xNearL, yFloor, zNear, // 0: near-left (top-left of canvas -> u=0, v=1)
    xNearR, yFloor, zNear, // 1: near-right (top-right of canvas -> u=1, v=1)
    xFarR,  yFloor, zFar,  // 2: far-right (bottom-right of canvas -> u=1, v=0)
    xFarL,  yFloor, zFar   // 3: far-left (bottom-left of canvas -> u=0, v=0)
  ]);
  const normals = new Float32Array([
    0, 1, 0,
    0, 1, 0,
    0, 1, 0,
    0, 1, 0
  ]);
  // Canvas top is v=1 in Three.js CanvasTexture (flipY=true) -> near edge gets top of letters (upside-down!)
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
  // Local -Z points straight down the PJPAC entrance hall; Local +X points right toward the curtain wall.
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
  // SHARED CALIBRATED AAA PBR MATERIALS
  // =========================================================================
  const whiteWallMat = new THREE.MeshStandardMaterial({
    color: '#efede8',
    roughness: 0.52,
    metalness: 0.03
  });
  const warmWhiteSoffitMat = new THREE.MeshStandardMaterial({
    color: '#e8e5de',
    roughness: 0.48,
    metalness: 0.04
  });
  const portalJambGreyMat = new THREE.MeshStandardMaterial({
    color: '#5a5d63',
    roughness: 0.46,
    metalness: 0.22
  });
  const baseboardMat = new THREE.MeshStandardMaterial({
    color: '#3c3f46',
    roughness: 0.40,
    metalness: 0.35
  });
  const blackMullionMat = new THREE.MeshStandardMaterial({
    color: '#12151b',
    roughness: 0.32,
    metalness: 0.68
  });
  const plenumDarkMat = new THREE.MeshStandardMaterial({
    color: '#191b22',
    roughness: 0.78,
    metalness: 0.14
  });
  const cableTrayMat = new THREE.MeshStandardMaterial({
    color: '#15171d',
    roughness: 0.38,
    metalness: 0.62
  });
  const steelMat = new THREE.MeshStandardMaterial({
    color: '#d4dce6',
    roughness: 0.20,
    metalness: 0.88
  });
  const mustardTubularMat = new THREE.MeshStandardMaterial({
    color: '#d8a61c',
    emissive: '#4d3604',
    emissiveIntensity: 0.16,
    roughness: 0.28,
    metalness: 0.28
  });
  const pjpacFaceGlowMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#fffcf0',
    emissiveIntensity: 1.85,
    roughness: 0.15,
    metalness: 0.02
  });
  const pjpacSideMat = new THREE.MeshStandardMaterial({
    color: '#e5dfd2',
    emissive: '#fff4d6',
    emissiveIntensity: 0.24,
    roughness: 0.34,
    metalness: 0.38
  });
  const clearGlassMat = new THREE.MeshStandardMaterial({
    color: '#d8ebf8',
    roughness: 0.06,
    metalness: 0.30,
    transparent: true,
    opacity: 0.16,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const nextGenGlassMat = new THREE.MeshStandardMaterial({
    color: '#2d3340',
    roughness: 0.08,
    metalness: 0.26,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const aoDiscTex = makeCanvasTexture(THREE, 128, 128, (g, w, h) => {
    const gr = g.createRadialGradient(w * 0.5, h * 0.5, 4, w * 0.5, h * 0.5, w * 0.5);
    gr.addColorStop(0.0, 'rgba(10,12,18,0.46)');
    gr.addColorStop(0.55, 'rgba(10,12,18,0.20)');
    gr.addColorStop(1.0, 'rgba(10,12,18,0.0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
  }, { alpha: true });
  const aoShadowMat = new THREE.MeshBasicMaterial({
    map: aoDiscTex,
    transparent: true,
    depthWrite: false
  });

  // =========================================================================
  // 1. WARM GLOSSY CREAM DIAMOND-INLAID MARBLE FLOOR + SPECULAR PJPAC REFLECTION
  //    Sits cleanly at y_local = 0.016 (above 0.000 slab & 0.014 gobo, strictly
  //    below 0.022 live planar Reflector -> zero Z-fighting + live reflections!)
  // =========================================================================
  {
    const floorTex = makeCanvasTexture(THREE, 1024, 1024, (g, w, h) => {
      // Warm champagne-taupe grout base
      g.fillStyle = '#bfb4a2';
      g.fillRect(0, 0, w, h);

      const cols = 4;
      const rows = 4;
      const tw = w / cols;
      const th = h / rows;
      const creams = ['#dfd5c5', '#d9cebc', '#e3dacb', '#d7cbb8', '#e0d6c6', '#dcd1bf'];

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x0 = c * tw;
          const y0 = r * th;
          const tone = creams[(r * 5 + c * 3) % creams.length];
          g.fillStyle = tone;
          g.fillRect(x0 + 2, y0 + 2, tw - 4, th - 4);

          // Soft warm glossy marble clouding & delicate veining
          const vg = g.createLinearGradient(x0, y0, x0 + tw, y0 + th);
          vg.addColorStop(0, 'rgba(255,252,244,0.16)');
          vg.addColorStop(0.5, 'rgba(195,180,158,0.06)');
          vg.addColorStop(1, 'rgba(245,238,225,0.14)');
          g.fillStyle = vg;
          g.fillRect(x0 + 2, y0 + 2, tw - 4, th - 4);

          g.strokeStyle = 'rgba(176,162,142,0.22)';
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
        ['#a42d2a', '#c96f28', '#3c5978', '#a42d2a'],
        ['#3c5978', '#a42d2a', '#d27c2e', '#3c5978'],
        ['#c96f28', '#3c5978', '#a42d2a', '#c96f28'],
        ['#a42d2a', '#d27c2e', '#3c5978', '#a42d2a']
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
          // Thin darker inset border
          g.fillStyle = '#9c9282';
          g.fillRect(-dRad - 2, -dRad - 2, (dRad + 2) * 2, (dRad + 2) * 2);
          g.fillStyle = col;
          g.fillRect(-dRad, -dRad, dRad * 2, dRad * 2);
          // Subtle polished porcelain top highlight
          g.fillStyle = 'rgba(255,255,255,0.16)';
          g.fillRect(-dRad, -dRad, dRad * 2, dRad * 0.7);
          g.restore();
        }
      }
    }, { repeatX: 1.5, repeatY: 4.5 });

    // Sunlit foreground marble floor (z = +1.5 .. -6.0)
    const fgFloorMat = new THREE.MeshStandardMaterial({
      map: floorTex,
      color: '#f5eee3',
      roughness: 0.14,
      metalness: 0.06,
      envMapIntensity: 0.95
    });
    add(root, new THREE.PlaneGeometry(5.5, 7.6), fgFloorMat, -0.14, 0.016, -2.25, -Math.PI * 0.5);

    // Slightly warmer shaded inner-lobby marble floor (z = -6.0 .. -13.4)
    const midFloorTex = floorTex.clone();
    midFloorTex.repeat.set(1.5, 2.2);
    midFloorTex.needsUpdate = true;
    const midFloorMat = new THREE.MeshStandardMaterial({
      map: midFloorTex,
      color: '#d9cebe',
      roughness: 0.16,
      metalness: 0.06,
      envMapIntensity: 0.82
    });
    add(root, new THREE.PlaneGeometry(5.4, 7.5), midFloorMat, -0.14, 0.016, -9.75, -Math.PI * 0.5);

    // Brushed metallic expansion threshold strip cleanly separating foreground hall & inner lobby
    add(root, new THREE.BoxGeometry(4.62, 0.008, 0.09), steelMat, -0.14, 0.019, -5.98);
    // Secondary threshold transition into dark PJPAC theatre gallery
    add(root, new THREE.BoxGeometry(4.2, 0.008, 0.10), baseboardMat, -0.10, 0.019, -13.45);

    // Deep receding dark indigo-slate theatre gallery floor (z = -13.5 .. -27.5)
    const tunnelFloorTex = makeCanvasTexture(THREE, 512, 512, (g, w, h) => {
      const gr = g.createLinearGradient(0, 0, 0, h);
      gr.addColorStop(0.0, '#18223d');
      gr.addColorStop(0.5, '#1e2742');
      gr.addColorStop(1.0, '#272f44');
      g.fillStyle = gr;
      g.fillRect(0, 0, w, h);
      // Soft distant blue/purple light pool reflection
      const lg = g.createRadialGradient(w * 0.5, h * 0.22, 12, w * 0.5, h * 0.28, w * 0.48);
      lg.addColorStop(0.0, 'rgba(92, 130, 245, 0.34)');
      lg.addColorStop(0.5, 'rgba(110, 75, 210, 0.18)');
      lg.addColorStop(1.0, 'rgba(20, 26, 48, 0.0)');
      g.fillStyle = lg;
      g.fillRect(0, 0, w, h);
    });
    const tunnelFloorMat = new THREE.MeshStandardMaterial({
      map: tunnelFloorTex,
      roughness: 0.32,
      metalness: 0.10
    });
    add(root, new THREE.PlaneGeometry(4.4, 14.2), tunnelFloorMat, -0.02, 0.016, -20.55, -Math.PI * 0.5);

    // Crisp perspective-matched specular reflection boost for glowing "PJPAC" + left lightbox on foreground cream marble!
    // Aligned 0.00px with live planar Reflector via exact mirror projection from eye (0, 1.68, 0).
    const pjpacReflTex = makeCanvasTexture(THREE, 512, 256, (g, w, h) => {
      // Soft warm specular glow halo
      const halo = g.createRadialGradient(w * 0.5, h * 0.5, 16, w * 0.5, h * 0.5, w * 0.48);
      halo.addColorStop(0.0, 'rgba(255, 253, 244, 0.32)');
      halo.addColorStop(0.65, 'rgba(255, 248, 226, 0.12)');
      halo.addColorStop(1.0, 'rgba(255, 248, 226, 0.0)');
      g.fillStyle = halo;
      g.fillRect(0, 0, w, h);

      // Softly diffused bright-white letters matching 3D "P J P A C" spacing
      g.save();
      g.shadowColor = 'rgba(255, 252, 238, 0.92)';
      g.shadowBlur = 18;
      g.fillStyle = 'rgba(255, 254, 250, 0.88)';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '900 132px "Arial Black", "Inter", Arial, sans-serif';
      const letters = ['P', 'J', 'P', 'A', 'C'];
      const xs = [0.11, 0.30, 0.50, 0.70, 0.89];
      for (let i = 0; i < letters.length; i++) {
        g.fillText(letters[i], w * xs[i], h * 0.52);
      }
      g.restore();
    }, { alpha: true });

    const pjpacReflMat = new THREE.MeshBasicMaterial({
      map: pjpacReflTex,
      transparent: true,
      opacity: 0.48,
      depthWrite: false
    });
    const pjpacReflGeo = makeFloorReflectionQuad(THREE, -1.48, 1.66, 2.68, 3.34, -11.28, 0.025);
    add(root, pjpacReflGeo, pjpacReflMat, 0, 0, 0, 0, 0, 0, 3, true);

    // Matching specular reflection of the bright left white column lightbox square
    const sqReflTex = makeCanvasTexture(THREE, 256, 256, (g, w, h) => {
      const gr = g.createRadialGradient(w * 0.5, h * 0.5, 10, w * 0.5, h * 0.5, w * 0.5);
      gr.addColorStop(0.0, 'rgba(255,253,246,0.88)');
      gr.addColorStop(0.55, 'rgba(255,251,238,0.62)');
      gr.addColorStop(0.85, 'rgba(255,248,230,0.16)');
      gr.addColorStop(1.0, 'rgba(255,248,230,0.0)');
      g.fillStyle = gr;
      g.fillRect(0, 0, w, h);
    }, { alpha: true });
    const sqReflMat = new THREE.MeshBasicMaterial({
      map: sqReflTex,
      transparent: true,
      opacity: 0.52,
      depthWrite: false
    });
    const sqReflGeo = makeFloorReflectionQuad(THREE, -2.48, -1.74, 2.66, 3.40, -9.90, 0.025);
    add(root, sqReflGeo, sqReflMat, 0, 0, 0, 0, 0, 0, 3, true);
  }

  // =========================================================================
  // 2. FOREGROUND CEILING: 3D TRANSVERSE MULTI-COLOR METAL BAFFLES +
  //    GLOWING ORANGE-RED LINEAR LED TUBES + CENTRAL DARK CABLE TRAY
  //    (z_local = +1.4 .. -5.85, plenum sealed at y = 4.24 < dkHalo_cyan 4.355)
  // =========================================================================
  {
    // Solid dark acoustic plenum above baffles (seals off upper mall ceiling & stray halos!)
    add(root, new THREE.BoxGeometry(5.6, 0.12, 7.6), plenumDarkMat, -0.14, 4.24, -2.15);

    // Crisp matte-white perimeter border soffits flanking the recessed baffle bay
    add(root, new THREE.BoxGeometry(0.68, 0.46, 7.5), warmWhiteSoffitMat, -2.42, 3.96, -2.15);
    add(root, new THREE.BoxGeometry(0.60, 0.46, 7.5), warmWhiteSoffitMat, +2.16, 3.96, -2.15);

    // 25 True 3D TRANSVERSE (left-to-right across X!) metal acoustic baffles
    const bafflePalette = [
      new THREE.MeshStandardMaterial({ color: '#c4c7cc', roughness: 0.36, metalness: 0.45 }), // 0: brushed silver-grey
      new THREE.MeshStandardMaterial({ color: '#e3e4e6', roughness: 0.38, metalness: 0.32 }), // 1: crisp light grey-white
      new THREE.MeshStandardMaterial({ color: '#c83428', roughness: 0.34, metalness: 0.24 }), // 2: vibrant crimson-red
      new THREE.MeshStandardMaterial({ color: '#e46224', roughness: 0.34, metalness: 0.22 }), // 3: warm burnt orange
      new THREE.MeshStandardMaterial({ color: '#2b5d8c', roughness: 0.36, metalness: 0.28 }), // 4: steel denim blue
      new THREE.MeshStandardMaterial({ color: '#d89c22', roughness: 0.34, metalness: 0.26 })  // 5: mustard gold
    ];
    // Left-half colorful rhythm (matching turn_102_01439s.jpg: colorful left/center + crisp grey/silver right!)
    const leftSeq = [0, 4, 2, 1, 3, 0, 5, 2, 1, 4, 3, 0, 2, 1, 5, 4, 0, 3, 2, 1, 0, 4, 3, 1, 0];
    const rightSeq = [1, 0, 1, 1, 0, 1, 2, 0, 1, 0, 1, 3, 0, 1, 1, 0, 4, 1, 0, 1, 0, 1, 2, 0, 1];

    const leftBaffleGeo = new THREE.BoxGeometry(1.92, 0.20, 0.042);
    const rightBaffleGeo = new THREE.BoxGeometry(1.88, 0.20, 0.042);
    const ledTubeMat = new THREE.MeshStandardMaterial({
      color: '#ff9044',
      emissive: '#ff4212',
      emissiveIntensity: 1.85,
      roughness: 0.15
    });
    const ledTubeGeo = new THREE.BoxGeometry(1.75, 0.045, 0.055);
    const ledRightGeo = new THREE.BoxGeometry(1.20, 0.042, 0.050);

    let idx = 0;
    for (let bz = 0.45; bz >= -5.75; bz -= 0.255) {
      const lMat = bafflePalette[leftSeq[idx % leftSeq.length]];
      const rMat = bafflePalette[rightSeq[idx % rightSeq.length]];
      add(root, leftBaffleGeo, lMat, -1.16, 3.92, bz);
      add(root, rightBaffleGeo, rMat, +0.96, 3.92, bz);

      // Glowing orange-red transverse linear LED tubes nestled between baffle rows!
      if (idx === 3 || idx === 7 || idx === 11 || idx === 16 || idx === 20) {
        add(root, ledTubeGeo, ledTubeMat, -1.12, 3.90, bz - 0.125);
        if (idx === 7 || idx === 16) {
          add(root, ledRightGeo, ledTubeMat, +0.62, 3.90, bz - 0.125);
        }
      }
      idx++;
    }

    // Central matte-black steel cable tray / linear ceiling spine running cleanly down the hall
    add(root, new THREE.BoxGeometry(0.36, 0.14, 7.2), cableTrayMat, -0.10, 3.86, -2.25);
    add(root, new THREE.BoxGeometry(0.42, 0.05, 7.2), blackMullionMat, -0.10, 3.79, -2.25);
    // Crisp transverse clamp brackets along cable tray
    const clampGeo = new THREE.BoxGeometry(0.46, 0.06, 0.09);
    for (let cz = -0.2; cz >= -5.5; cz -= 0.88) {
      add(root, clampGeo, blackMullionMat, -0.10, 3.78, cz);
    }
    // Subtle round matte-white ceiling fire-alarm/speaker disc right of spine (authentic photo detail!)
    add(root, new THREE.CylinderGeometry(0.11, 0.11, 0.04, 16), whiteWallMat, +0.44, 3.78, -3.55);
  }

  // =========================================================================
  // 3. LEFT WALL: RECESSED BLACK-MULLIONED TINTED GLASS NEXTGEN PARTITION
  //    WITH CRISP UNCLIPPED SPEECH-BUBBLE DECALS + WHITE FIRE DOOR & KELUAR
  // =========================================================================
  {
    // Crisp white outer architectural surround framing the recessed NextGen glass bay
    // Top white header fascia (z = +1.2 .. -4.88)
    add(root, new THREE.BoxGeometry(0.24, 0.44, 6.12), whiteWallMat, -2.62, 3.68, -1.84);
    // White vertical framing pier between NextGen glass (z = -4.85) & white fire door wall
    add(root, new THREE.BoxGeometry(0.26, 3.90, 0.18), whiteWallMat, -2.62, 1.95, -4.90);
    // Recessed dark baseboard curb under NextGen glass
    add(root, new THREE.BoxGeometry(0.22, 0.14, 6.12), baseboardMat, -2.66, 0.07, -1.84);

    // 3D Recessed NextGen Interior Shadow-Box behind glass (x = -2.82 .. -3.72, z = +1.0 .. -4.85)
    // Gives authentic architectural depth & interior reflections through transparent tinted glass!
    const ngInteriorWallTex = makeCanvasTexture(THREE, 512, 512, (g, w, h) => {
      const bg = g.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0.0, '#1c1f29');
      bg.addColorStop(0.35, '#2b303e');
      bg.addColorStop(0.70, '#3a3e4c');
      bg.addColorStop(1.0, '#5a5d66');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);

      // Soft ambient indoor theme-park neon wash & warm interior corridor pillars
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

      // Subtle vertical interior columns & light floor reflection band
      g.fillStyle = 'rgba(20, 22, 28, 0.42)';
      g.fillRect(w * 0.16, 0, 26, h);
      g.fillRect(w * 0.56, 0, 26, h);
      g.fillRect(w * 0.86, 0, 24, h);
      g.fillStyle = 'rgba(220, 226, 236, 0.18)';
      g.fillRect(0, h * 0.72, w, h * 0.28);
    });
    const ngInteriorWallMat = new THREE.MeshStandardMaterial({
      map: ngInteriorWallTex,
      roughness: 0.62
    });
    const ngInteriorFloorMat = new THREE.MeshStandardMaterial({ color: '#8e9096', roughness: 0.30, metalness: 0.08 });
    add(root, new THREE.PlaneGeometry(6.0, 3.65), ngInteriorWallMat, -3.62, 1.85, -1.85, 0, Math.PI * 0.5);
    add(root, new THREE.PlaneGeometry(0.95, 6.0), ngInteriorFloorMat, -3.18, 0.05, -1.85, -Math.PI * 0.5);
    add(root, new THREE.PlaneGeometry(0.95, 6.0), plenumDarkMat, -3.18, 3.58, -1.85, Math.PI * 0.5);
    // Warm red-orange overhead LED reflection tube visible inside upper NextGen glass (authentic photo touch!)
    const ngUpperRedLed = new THREE.MeshStandardMaterial({
      color: '#ff5232',
      emissive: '#ef2a18',
      emissiveIntensity: 1.45,
      roughness: 0.2
    });
    add(root, new THREE.BoxGeometry(0.08, 0.05, 5.2), ngUpperRedLed, -3.28, 3.24, -2.0);
    // Subtle brushed interior bench/rail behind lower glass
    add(root, new THREE.BoxGeometry(0.06, 0.06, 5.4), steelMat, -3.15, 0.86, -1.9);

    // Semi-transparent tinted glass sheet across the full NextGen partition
    add(root, new THREE.PlaneGeometry(6.0, 3.44), nextGenGlassMat, -2.74, 1.84, -1.85, 0, Math.PI * 0.5);

    // Translucent pastel tinted mid-lower glass panels (y = 1.06 .. 1.66) matching real NextGen glass colors
    const paneZBounds = [
      [-1.82, -2.42], // Pane 0 (near left edge)
      [-2.42, -3.02], // Pane 1: COOL!
      [-3.02, -3.62], // Pane 2: LET'S PARTY
      [-3.62, -4.22], // Pane 3: Next Gen Family / Mom
      [-4.22, -4.82]  // Pane 4: Next Gen Dad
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

    // Crisp matte-black aluminum curtain-mullion grid (5 vertical posts + 4 horizontal rails)
    // Mullions sit proud of glass at x = -2.70; speech bubbles sit strictly INSIDE each pane!
    const ngVertGeo = new THREE.BoxGeometry(0.08, 3.48, 0.055);
    const ngVertZs = [0.60, -0.60, -1.82, -2.42, -3.02, -3.62, -4.22, -4.82];
    for (const mz of ngVertZs) {
      add(root, ngVertGeo, blackMullionMat, -2.70, 1.84, mz);
    }
    const ngHorizGeo = new THREE.BoxGeometry(0.08, 0.055, 5.60);
    for (const hy of [0.16, 1.06, 1.68, 2.90, 3.55]) {
      add(root, ngHorizGeo, blackMullionMat, -2.70, hy, -2.06);
    }

    // Helper: draw crisp transparent-alpha hand-styled NextGen speech-bubble decal cleanly inside a pane
    const makeSpeechBubbleMat = (bgCol, accentCol, lines, { fontSizes, textCols, tailDir = 'right', sparks = false, badge = false }) => {
      const tex = makeCanvasTexture(THREE, 512, 512, (g, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.44;
        const rx = w * 0.42;
        const ry = h * 0.36;

        // Playful yellow lightning/motion sparks top-left (for LET'S PARTY!)
        if (sparks) {
          g.strokeStyle = '#fde047';
          g.lineWidth = 10;
          g.lineCap = 'round';
          g.beginPath(); g.moveTo(92, 68); g.lineTo(126, 108); g.stroke();
          g.beginPath(); g.moveTo(138, 40); g.lineTo(156, 86); g.stroke();
        }

        // Speech-bubble body + tail drawn as unified path with clean white border
        g.save();
        g.fillStyle = bgCol;
        g.strokeStyle = '#ffffff';
        g.lineWidth = 14;
        g.lineJoin = 'round';

        g.beginPath();
        g.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
        g.fill();
        g.stroke();

        // Pointed speech tail seamlessly merged into lower bubble rim
        const txBase = tailDir === 'right' ? cx + rx * 0.12 : cx - rx * 0.12;
        const txTip = tailDir === 'right' ? cx + rx * 0.42 : cx - rx * 0.40;
        g.beginPath();
        g.moveTo(txBase - 34, cy + ry * 0.80);
        g.lineTo(txTip, cy + ry * 1.30);
        g.lineTo(txBase + 34, cy + ry * 0.78);
        g.closePath();
        g.fill();
        // White tail outline on outer edges only
        g.beginPath();
        g.moveTo(txBase - 34, cy + ry * 0.86);
        g.lineTo(txTip, cy + ry * 1.30);
        g.lineTo(txBase + 34, cy + ry * 0.84);
        g.stroke();
        // Re-fill inner junction cleanly so white ellipse stroke doesn't cut across tail base
        g.beginPath();
        g.ellipse(cx, cy, rx - 7, ry - 7, 0, 0, Math.PI * 2);
        g.fill();

        // Optional subtle inner sheen gradient for rich vinyl decal print feel
        const sheen = g.createLinearGradient(cx, cy - ry, cx, cy + ry);
        sheen.addColorStop(0.0, 'rgba(255,255,255,0.12)');
        sheen.addColorStop(0.5, 'rgba(255,255,255,0.0)');
        sheen.addColorStop(1.0, 'rgba(0,0,0,0.12)');
        g.fillStyle = sheen;
        g.beginPath();
        g.ellipse(cx, cy, rx - 8, ry - 8, 0, 0, Math.PI * 2);
        g.fill();

        // Crisp centered typography with strict safe padding (never clipped!)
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
          // Small white circular mascot smiley badge bottom-right (authentic photo detail!)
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

    // Place all 5 crisp speech-bubble decals strictly INSIDE their individual mullion panes (zero slicing!)
    // Pane width = 0.60m (clear inside mullions = 0.54m); mid pane height = 1.22m (clear = 1.14m); top pane height = 0.65m
    const midBubbleGeo = new THREE.PlaneGeometry(0.50, 0.96);
    const topBubbleGeo = new THREE.PlaneGeometry(0.48, 0.56);

    // 1) Pane 1 (z = -2.72): "COOL!" (dark olive-charcoal bubble)
    const coolMat = makeSpeechBubbleMat('#3b4232', null, ['COOL!'], { fontSizes: [112], tailDir: 'right' });
    add(root, midBubbleGeo, coolMat, -2.715, 2.26, -2.72, 0, Math.PI * 0.5, 0, 3, true);

    // 2) Pane 2 (z = -3.32): "LET'S PARTY" (deep purple bubble, hot-pink PARTY + yellow sparks)
    const partyMat = makeSpeechBubbleMat('#5b326c', '#4b2560', ["LET'S", 'PARTY'], {
      fontSizes: [88, 92],
      textCols: ['#ffffff', '#ec4899'],
      tailDir: 'right',
      sparks: true
    });
    add(root, midBubbleGeo, partyMat, -2.715, 2.24, -3.32, 0, Math.PI * 0.5, 0, 3, true);

    // 3) Pane 3 Top (z = -3.92, y = 3.22): "We are the Next Gen Family!" (bright leaf green)
    const familyMat = makeSpeechBubbleMat('#6ba442', null, ['We are', 'the Next Gen', 'Family!'], {
      fontSizes: [54, 52, 60],
      tailDir: 'right'
    });
    add(root, topBubbleGeo, familyMat, -2.715, 3.22, -3.92, 0, Math.PI * 0.5, 0, 3, true);

    // 4) Pane 3 Mid (z = -3.92, y = 2.22): "I am the Next Gen Mom!" (deep plum-burgundy)
    const momMat = makeSpeechBubbleMat('#612842', null, ['I am the', 'Next Gen', 'Mom!'], {
      fontSizes: [56, 62, 74],
      tailDir: 'right'
    });
    add(root, midBubbleGeo, momMat, -2.715, 2.22, -3.92, 0, Math.PI * 0.5, 0, 3, true);

    // 5) Pane 4 Mid (z = -4.52, y = 2.22): "I am the Next Gen Dad!" (vibrant crimson red + smiley badge)
    const dadMat = makeSpeechBubbleMat('#b82d38', null, ['I am the', 'Next Gen', 'Dad!'], {
      fontSizes: [56, 62, 74],
      tailDir: 'right',
      badge: true
    });
    add(root, midBubbleGeo, dadMat, -2.715, 2.22, -4.52, 0, Math.PI * 0.5, 0, 3, true);

    // ---- LEFT WHITE FIRE DOOR + GLOWING GREEN MALAYSIAN 'KELUAR' SIGN (z = -4.90 .. -5.85) ----
    // Solid matte-white plaster wall bay
    add(root, new THREE.BoxGeometry(0.24, 3.92, 1.02), whiteWallMat, -2.62, 1.96, -5.38);
    // Dark recessed door jamb shadow surround
    add(root, new THREE.BoxGeometry(0.06, 2.22, 0.78), portalJambGreyMat, -2.51, 1.11, -5.36);
    // Recessed matte-white flush steel fire exit door
    const fireDoorMat = new THREE.MeshStandardMaterial({ color: '#e6e4de', roughness: 0.42, metalness: 0.12 });
    add(root, new THREE.BoxGeometry(0.05, 2.16, 0.70), fireDoorMat, -2.50, 1.10, -5.36);
    // Brushed stainless door handle plate + lever
    add(root, new THREE.BoxGeometry(0.04, 0.24, 0.06), steelMat, -2.47, 1.02, -5.12);
    add(root, new THREE.BoxGeometry(0.08, 0.03, 0.14), steelMat, -2.45, 1.04, -5.16);
    // Baseboard along fire-door wall edges
    add(root, new THREE.BoxGeometry(0.06, 0.11, 0.24), baseboardMat, -2.49, 0.055, -5.78);

    // Glowing Malaysian Green "KELUAR" Exit Sign flush-mounted above fire door (y = 2.48)
    const keluarTex = makeCanvasTexture(THREE, 256, 96, (g, w, h) => {
      g.fillStyle = '#0c8f62';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#ffffff';
      g.lineWidth = 4;
      g.strokeRect(5, 5, w - 10, h - 10);
      // White running-man pictogram box left
      g.fillStyle = '#ffffff';
      g.fillRect(14, 14, 48, 68);
      g.fillStyle = '#0c8f62';
      g.beginPath(); g.arc(38, 28, 7, 0, Math.PI * 2); g.fill();
      g.fillRect(33, 37, 11, 20);
      g.fillRect(25, 42, 24, 6);
      g.fillRect(27, 56, 8, 16);
      g.fillRect(41, 56, 8, 16);
      // Bold crisp "KELUAR" typography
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
      emissiveIntensity: 1.55,
      roughness: 0.20
    });
    add(root, new THREE.BoxGeometry(0.08, 0.16, 0.42), [keluarGlowMat, baseboardMat, baseboardMat, baseboardMat, baseboardMat, baseboardMat], -2.48, 2.48, -5.36);
  }

  // =========================================================================
  // 4. WHITE ARCHITECTURAL PORTAL BULKHEAD + SUSPENDED DARK-RED/BLACK '2F'
  //    SIGN + THICKER GLOWING STACKED CIRCULAR LED RINGS (CLEAR OF 'PJPAC'!)
  // =========================================================================
  {
    // Matte-white horizontal overhead portal bulkhead spanning full width (z = -5.85 .. -6.15)
    add(root, new THREE.BoxGeometry(5.38, 0.78, 0.34), whiteWallMat, -0.14, 3.86, -6.00);
    // Crisp dark-grey inner portal reveal pilasters framing the entrance opening (x = -2.40, +2.12)
    add(root, new THREE.BoxGeometry(0.18, 3.52, 0.38), portalJambGreyMat, -2.44, 1.76, -6.00);
    add(root, new THREE.BoxGeometry(0.18, 3.52, 0.38), portalJambGreyMat, +2.16, 1.76, -6.00);
    // Crisp white left return cheek transitioning from x=-2.62 to portal jamb -2.44
    add(root, new THREE.BoxGeometry(0.32, 3.52, 0.14), whiteWallMat, -2.56, 1.76, -5.86);
    // Crisp white right return cheek connecting curtain wall (+2.38) to right portal jamb (+2.16)
    add(root, new THREE.BoxGeometry(0.34, 3.52, 0.16), whiteWallMat, +2.32, 1.76, -5.88);

    // ---- SUSPENDED DARK-RED & MATTE-BLACK '2F' DIRECTIONAL SIGN (z = -6.32, y = 3.22..3.64) ----
    const signZ = -6.32;
    // Left dark burgundy-maroon panel (Toilet / Lift icons + arrow)
    const signLeftTex = makeCanvasTexture(THREE, 256, 128, (g, w, h) => {
      g.fillStyle = '#5e1620';
      g.fillRect(0, 0, w, h);
      g.fillStyle = 'rgba(255,255,255,0.12)';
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
    // Center proud matte-black square '2F' hub panel
    const sign2FTex = makeCanvasTexture(THREE, 192, 192, (g, w, h) => {
      g.fillStyle = '#18191e';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#333640';
      g.lineWidth = 6;
      g.strokeRect(4, 4, w - 8, h - 8);
      g.fillStyle = '#ffffff';
      g.font = '800 84px "Inter", Arial, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText('2F', w * 0.5, h * 0.54);
    });
    // Right brick-crimson destination panel (PJPAC • Saranghae Bridge)
    const signRightTex = makeCanvasTexture(THREE, 256, 128, (g, w, h) => {
      g.fillStyle = '#8b2121';
      g.fillRect(0, 0, w, h);
      g.fillStyle = 'rgba(255,255,255,0.12)';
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

    const mkSignMat = (tex, emInt = 0.35) => new THREE.MeshStandardMaterial({
      map: tex,
      emissive: '#ffffff',
      emissiveMap: tex,
      emissiveIntensity: emInt,
      roughness: 0.30
    });
    const mSLeft = mkSignMat(signLeftTex, 0.30);
    const mS2F = mkSignMat(sign2FTex, 0.42);
    const mSRight = mkSignMat(signRightTex, 0.34);

    // 3-panel staggered sign assembly + far-right dark navy wing accent
    add(root, new THREE.BoxGeometry(0.76, 0.30, 0.06), [blackMullionMat, blackMullionMat, blackMullionMat, blackMullionMat, mSLeft, mSLeft], -0.78, 3.52, signZ);
    add(root, new THREE.BoxGeometry(0.42, 0.38, 0.09), [blackMullionMat, blackMullionMat, blackMullionMat, blackMullionMat, mS2F, mS2F], -0.18, 3.48, signZ + 0.02);
    add(root, new THREE.BoxGeometry(0.76, 0.30, 0.06), [blackMullionMat, blackMullionMat, blackMullionMat, blackMullionMat, mSRight, mSRight], +0.42, 3.50, signZ);
    add(root, new THREE.BoxGeometry(0.56, 0.26, 0.05), cableTrayMat, +1.08, 3.40, signZ - 0.35);

    // Thin black suspension drop rods anchoring 2F sign cleanly to ceiling plenum (top <= 4.22)
    const rodGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.56, 6);
    for (const rx of [-0.95, -0.18, +0.58]) {
      add(root, rodGeo, blackMullionMat, rx, 3.92, signZ);
    }

    // ---- THICKER GLOWING STACKED CIRCULAR LED RINGS (HIGH & 100% CLEAR ABOVE 'PJPAC'!) ----
    // Sculpted as vertical glowing LED diffuser bands with dark upper rim + glowing lower torus lip
    const ringSpecs = [
      { x: -0.22, y: 3.68, z: -7.85, r: 1.24, h: 0.145, col: '#fde047', em: '#f59e0b', emI: 1.80 }, // Amber-yellow (top/front)
      { x: -0.06, y: 3.53, z: -8.45, r: 1.08, h: 0.135, col: '#93c5fd', em: '#2563eb', emI: 1.90 }, // Electric cobalt blue (mid)
      { x: -0.78, y: 3.38, z: -9.15, r: 0.84, h: 0.115, col: '#fbcfe8', em: '#ec4899', emI: 1.85 }  // Vibrant hot pink (lower-left)
    ];
    for (const rs of ringSpecs) {
      const bandGlowMat = new THREE.MeshStandardMaterial({
        color: rs.col,
        emissive: rs.em,
        emissiveIntensity: rs.emI,
        roughness: 0.16,
        side: THREE.DoubleSide
      });
      // Chunky vertical glowing LED ribbon cylinder
      add(root, new THREE.CylinderGeometry(rs.r, rs.r, rs.h, 28, 1, true), bandGlowMat, rs.x, rs.y, rs.z);
      // Glowing bottom lip torus for smooth rounded highlight from low eye angle
      add(root, new THREE.TorusGeometry(rs.r, rs.h * 0.34, 7, 28), bandGlowMat, rs.x, rs.y - rs.h * 0.44, rs.z, Math.PI * 0.5);
      // Slim dark-metal upper structural rim cap
      add(root, new THREE.TorusGeometry(rs.r, 0.028, 6, 26), blackMullionMat, rs.x, rs.y + rs.h * 0.52, rs.z, Math.PI * 0.5);
      // 3 crisp suspension cables strictly terminating flush into ceiling plenum (y = 4.22)
      const rodTop = 4.22;
      const rodBot = rs.y + rs.h * 0.52;
      const rodLen = Math.max(0.10, rodTop - rodBot);
      const rRodGeo = new THREE.CylinderGeometry(0.012, 0.012, rodLen, 5);
      for (let k = 0; k < 3; k++) {
        const ang = (k / 3) * Math.PI * 2 + 0.5;
        add(root, rRodGeo, blackMullionMat, rs.x + Math.cos(ang) * rs.r, rodBot + rodLen * 0.5, rs.z + Math.sin(ang) * rs.r);
      }
    }

    // ---- INNER LOBBY CEILING (z = -6.15 .. -11.45, sealed at y = 4.24 < dkHalo_cyan 4.355!) ----
    add(root, new THREE.BoxGeometry(5.6, 0.12, 5.5), plenumDarkMat, -0.14, 4.24, -8.80);
    // Receding bright white & colored linear ceiling light/acoustic strips inside portal
    const innerSlatWhite = new THREE.MeshStandardMaterial({
      color: '#f1f5f9',
      emissive: '#e2e8f0',
      emissiveIntensity: 0.45,
      roughness: 0.35
    });
    const innerSlatOrange = new THREE.MeshStandardMaterial({
      color: '#fb923c',
      emissive: '#ea580c',
      emissiveIntensity: 0.72,
      roughness: 0.35
    });
    const innerSlatGeo = new THREE.BoxGeometry(0.08, 0.14, 5.1);
    for (let i = 0; i < 11; i++) {
      const sx = -2.15 + i * 0.42;
      const mat = (i === 2 || i === 8) ? innerSlatOrange : innerSlatWhite;
      add(root, innerSlatGeo, mat, sx, 4.06, -8.78);
    }
    // Inner-left matte warm-grey wall leading past portal to left white poster column (x = -2.84)
    add(root, new THREE.BoxGeometry(0.20, 4.20, 5.60), new THREE.MeshStandardMaterial({ color: '#d8d5ce', roughness: 0.56 }), -2.84, 2.10, -8.85);
    add(root, new THREE.BoxGeometry(0.06, 0.11, 5.60), baseboardMat, -2.72, 0.055, -8.85);
  }

  // =========================================================================
  // 5. INNER-RIGHT LIT GLASS ARCADE / RETAIL STOREFRONT WALL (x = +2.15)
  //    Tapered recessed depth strictly hidden behind right portal pier so ZERO
  //    bleed into exterior right curtain wall!
  // =========================================================================
  {
    const arcadeTex = makeCanvasTexture(THREE, 1024, 512, (g, w, h) => {
      // Dark atmospheric arcade/retail interior backdrop
      const bg = g.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0.0, '#0e1018');
      bg.addColorStop(0.65, '#191c28');
      bg.addColorStop(1.0, '#2a2d36');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);

      // Vibrant backlit neon retail/arcade lightboxes & vertical glowing game menu columns (matches photo!)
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

      // Bay 3 (mid-far): sleek dark entry glass door reflection + warm glowing interior kiosk
      g.fillStyle = '#1e293b';
      g.fillRect(500, 56, 196, 420);
      const warmIn = g.createRadialGradient(598, 220, 15, 598, 220, 140);
      warmIn.addColorStop(0.0, 'rgba(253, 224, 71, 0.72)');
      warmIn.addColorStop(0.6, 'rgba(249, 115, 22, 0.32)');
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
      emissiveIntensity: 1.08,
      roughness: 0.24
    });

    // Recessed glowing storefront interior wall (x = +2.48, strictly inside shadow of portal pier!)
    add(root, new THREE.PlaneGeometry(4.85, 3.32), arcadeGlowMat, +2.48, 1.72, -8.62, 0, -Math.PI * 0.5);
    // Top fascia & bottom dark curb framing inner-right glass storefront
    add(root, new THREE.BoxGeometry(0.40, 0.62, 5.05), cableTrayMat, +2.32, 3.74, -8.62);
    add(root, new THREE.BoxGeometry(0.40, 0.14, 5.05), baseboardMat, +2.32, 0.07, -8.62);
    // Storefront clear glass pane
    add(root, new THREE.PlaneGeometry(4.92, 3.32), clearGlassMat, +2.16, 1.72, -8.62, 0, -Math.PI * 0.5);
    // Crisp dark-steel vertical mullions & door transoms
    const arcMulGeo = new THREE.BoxGeometry(0.08, 3.40, 0.06);
    for (const az of [-6.25, -7.20, -8.15, -9.10, -10.05, -11.02]) {
      add(root, arcMulGeo, blackMullionMat, +2.15, 1.72, az);
    }
    add(root, new THREE.BoxGeometry(0.08, 0.07, 4.95), blackMullionMat, +2.15, 2.52, -8.62);
    add(root, new THREE.BoxGeometry(0.08, 0.07, 4.95), blackMullionMat, +2.15, 3.38, -8.62);
  }

  // =========================================================================
  // 6. HERO PJPAC PORTAL: LEFT WHITE COLUMN + GLOWING LIGHTBOX + VERTICAL
  //    THEATRE POSTER SCREEN + ROUNDED TUBULAR MUSTARD-YELLOW SURROUND +
  //    OPEN-BACKED GLOWING 3D WHITE 'PJPAC' CHANNEL LETTERS!
  // =========================================================================
  {
    // ---- 6A. LEFT-SIDE WHITE ARCHITECTURAL COLUMN (x = -2.10, z = -10.35) ----
    const colX = -2.10;
    const colZ = -10.35;
    add(root, new THREE.BoxGeometry(0.88, 3.56, 0.88), whiteWallMat, colX, 1.78, colZ);
    // Subtle dark architectural shadow-gap plinth & grounded AO contact shadow
    add(root, new THREE.BoxGeometry(0.90, 0.09, 0.90), baseboardMat, colX, 0.045, colZ);
    add(root, new THREE.PlaneGeometry(1.55, 1.55), aoShadowMat, colX, 0.027, colZ, -Math.PI * 0.5, 0, 0, 4, true);

    // Upper glowing square warm-white illuminated lightbox plaque (y = 3.04, matches bright square reflection!)
    const colLightTex = makeCanvasTexture(THREE, 256, 256, (g, w, h) => {
      const gr = g.createRadialGradient(w * 0.5, h * 0.5, 10, w * 0.5, h * 0.5, w * 0.62);
      gr.addColorStop(0.0, '#ffffff');
      gr.addColorStop(0.7, '#fffdf4');
      gr.addColorStop(1.0, '#f4ebd4');
      g.fillStyle = gr;
      g.fillRect(0, 0, w, h);
      // Subtle geometric theatrical emblem watermark
      g.strokeStyle = 'rgba(180, 145, 70, 0.36)';
      g.lineWidth = 8;
      g.strokeRect(24, 24, w - 48, h - 48);
      g.fillStyle = 'rgba(165, 128, 52, 0.42)';
      g.font = '800 32px Arial, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText('PJPAC', w * 0.5, h * 0.50);
    });
    const colLightMat = new THREE.MeshStandardMaterial({
      map: colLightTex,
      emissive: '#fffcf0',
      emissiveMap: colLightTex,
      emissiveIntensity: 1.72,
      roughness: 0.16
    });
    add(root, new THREE.BoxGeometry(0.76, 0.72, 0.06), [whiteWallMat, whiteWallMat, whiteWallMat, whiteWallMat, colLightMat, whiteWallMat], colX, 3.04, colZ + 0.46);

    // Lower glowing vertical digital theatre poster screen inside sleek black bezel (y = 1.88)
    const posterTex = makeCanvasTexture(THREE, 512, 896, (g, w, h) => {
      // High-contrast editorial performing-arts show poster (matches crisp white-top / dark-navy-bottom stage poster in photo!)
      const bg = g.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0.0, '#f4f6fa');
      bg.addColorStop(0.56, '#e2e8f2');
      bg.addColorStop(0.62, '#141a2e');
      bg.addColorStop(1.0, '#090d1a');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);

      // Dramatic theatrical stage spotlight beams descending from upper corners
      const beam1 = g.createLinearGradient(w * 0.2, 0, w * 0.55, h * 0.65);
      beam1.addColorStop(0.0, 'rgba(99, 102, 241, 0.24)');
      beam1.addColorStop(1.0, 'rgba(99, 102, 241, 0.0)');
      g.fillStyle = beam1;
      g.beginPath(); g.moveTo(0, 0); g.lineTo(w * 0.45, 0); g.lineTo(w * 0.85, h * 0.65); g.lineTo(w * 0.2, h * 0.65); g.closePath(); g.fill();

      // Crimson theatrical header ribbon
      g.fillStyle = '#c81e3a';
      g.fillRect(36, 34, w - 72, 66);
      g.fillStyle = '#ffffff';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '900 32px Arial, sans-serif';
      g.fillText('PJPAC • STAGE 1', w * 0.5, 68);

      // Stylized shaded editorial stage performer silhouette (elegant sweeping gown & spotlight halo)
      const halo = g.createRadialGradient(w * 0.5, h * 0.36, 16, w * 0.5, h * 0.36, 175);
      halo.addColorStop(0.0, 'rgba(250, 204, 21, 0.45)');
      halo.addColorStop(0.6, 'rgba(236, 72, 153, 0.16)');
      halo.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
      g.fillStyle = halo;
      g.fillRect(36, 110, w - 72, 420);

      g.fillStyle = '#181f38';
      // Sweeping stage cloak/gown curves
      g.beginPath();
      g.moveTo(w * 0.50, h * 0.24);
      g.bezierCurveTo(w * 0.36, h * 0.34, w * 0.24, h * 0.52, w * 0.20, h * 0.60);
      g.lineTo(w * 0.80, h * 0.60);
      g.bezierCurveTo(w * 0.72, h * 0.48, w * 0.62, h * 0.34, w * 0.50, h * 0.24);
      g.closePath();
      g.fill();
      // Graceful performer head & raised arms silhouette
      g.beginPath();
      g.arc(w * 0.50, h * 0.20, 26, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = '#181f38';
      g.lineWidth = 14;
      g.lineCap = 'round';
      g.beginPath(); g.moveTo(w * 0.46, h * 0.26); g.quadraticCurveTo(w * 0.32, h * 0.20, w * 0.26, h * 0.14); g.stroke();
      g.beginPath(); g.moveTo(w * 0.54, h * 0.26); g.quadraticCurveTo(w * 0.68, h * 0.21, w * 0.74, h * 0.16); g.stroke();

      // Golden accent sparkle & title band on lower dark stage panel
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
      emissiveIntensity: 1.28,
      roughness: 0.18
    });
    // Slim matte-black digital kiosk bezel + glowing screen face proud of white column
    add(root, new THREE.BoxGeometry(0.76, 1.32, 0.06), blackMullionMat, colX, 1.88, colZ + 0.46);
    add(root, new THREE.PlaneGeometry(0.68, 1.24), posterGlowMat, colX, 1.88, colZ + 0.495);

    // ---- 6B. ROUNDED TUBULAR MUSTARD-YELLOW STRUCTURAL SURROUND (z = -11.20) ----
    // Continuous curved architectural tube sweeping across top (y=3.66) + smooth 90-deg rounded right elbow down to floor!
    const surPath = new THREE.CurvePath();
    const sZ = -11.20;
    const topY = 3.64;
    const rightX = +1.96;
    const elbowR = 0.44;
    // Horizontal top beam running cleanly from behind left column (-2.75) to start of rounded elbow
    surPath.add(new THREE.LineCurve3(
      new THREE.Vector3(-2.75, topY, sZ),
      new THREE.Vector3(rightX - elbowR, topY, sZ)
    ));
    // Smooth quarter-circle rounded architectural elbow
    surPath.add(new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(rightX - elbowR, topY, sZ),
      new THREE.Vector3(rightX, topY, sZ),
      new THREE.Vector3(rightX, topY - elbowR, sZ)
    ));
    // Vertical right tubular leg descending straight to the floor
    surPath.add(new THREE.LineCurve3(
      new THREE.Vector3(rightX, topY - elbowR, sZ),
      new THREE.Vector3(rightX, 0.04, sZ)
    ));
    const surGeo = new THREE.TubeGeometry(surPath, 28, 0.165, 10, false);
    add(root, surGeo, mustardTubularMat, 0, 0, 0);
    // Floor mounting collar & AO contact shadow under right yellow leg
    add(root, new THREE.CylinderGeometry(0.20, 0.21, 0.08, 12), baseboardMat, rightX, 0.04, sZ);
    add(root, new THREE.PlaneGeometry(0.85, 0.85), aoShadowMat, rightX, 0.027, sZ, -Math.PI * 0.5, 0, 0, 4, true);
    // Subtle dark structural top recess behind tubular yellow surround sealing inner lobby to tunnel vault
    add(root, new THREE.BoxGeometry(5.1, 0.58, 0.24), plenumDarkMat, -0.15, 3.96, sZ - 0.16);

    // ---- 6C. OPEN-BACKED GLOWING 3D WHITE 'PJPAC' CHANNEL LETTERS (z = -11.28) ----
    // Mounted cleanly on slim black horizontal support rail under the yellow tube — ZERO solid backing box!
    const letterZ = -11.28;
    const letterY = 3.01;
    const letterChars = ['P', 'J', 'P', 'A', 'C'];
    const letterXs = [-1.24, -0.62, +0.02, +0.68, +1.36];

    // Slim dark steel carrier rail & vertical hanger brackets behind letters (open air visible between every letter!)
    add(root, new THREE.BoxGeometry(3.22, 0.04, 0.04), blackMullionMat, +0.06, letterY + 0.24, letterZ - 0.06);
    for (const bx of [-1.24, 0.02, 1.36]) {
      add(root, new THREE.BoxGeometry(0.035, 0.42, 0.04), blackMullionMat, bx, letterY + 0.44, letterZ - 0.04);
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
        geo = new THREE.ExtrudeGeometry(buildLetterShape(THREE, ch, 0.64), extrudeOpts);
        geo.translate(0, 0, -0.07);
        letterGeoCache.set(ch, geo);
      }
      // Material index 0 = glowing front/back faces; index 1 = satin champagne-white metal side returns
      add(root, geo, [pjpacFaceGlowMat, pjpacSideMat], letterXs[i], letterY, letterZ);
    }
  }

  // =========================================================================
  // 7. DEEP RECEDING DARK-VAULTED THEATRE GALLERY TUNNEL (z = -11.5 .. -27.5)
  //    Smooth curved matte-grey left vault + glowing blue/purple ceiling wave +
  //    plush yellow ottoman benches + distant theatrical blue/purple glow!
  // =========================================================================
  {
    const tunLen = 16.0;
    const tunMidZ = -19.50;

    // 7A. Smooth 12-segment curved matte-grey left vaulted wall + warm base uplight wash
    const vaultTex = makeCanvasTexture(THREE, 256, 512, (g, w, h) => {
      const vg = g.createLinearGradient(0, h, 0, 0);
      vg.addColorStop(0.0, '#b5a898');
      vg.addColorStop(0.22, '#8b8a92');
      vg.addColorStop(0.55, '#686b78');
      vg.addColorStop(1.0, '#494e60');
      g.fillStyle = vg;
      g.fillRect(0, 0, w, h);
    });
    const vaultMat = new THREE.MeshStandardMaterial({
      map: vaultTex,
      roughness: 0.64,
      metalness: 0.08,
      side: THREE.DoubleSide
    });

    // Smooth continuous arch profile (x, y) from left base (-1.68, 0.02) vertically up to 1.85m, then smooth arc to crown (+0.18, 3.52)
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
      const mx = (x0 + x1) * 0.5;
      const my = (y0 + y1) * 0.5;
      const ang = Math.atan2(y1 - y0, x1 - x0);
      add(root, new THREE.BoxGeometry(segLen + 0.04, 0.12, tunLen), vaultMat, mx, my, tunMidZ, 0, 0, ang);
    }
    // Slender matte-black structural arch ribs receding along tunnel every 2.4m
    for (let rz = -12.6; rz >= -25.8; rz -= 2.4) {
      for (let s = 2; s < archPts.length - 1; s++) {
        const [x0, y0] = archPts[s];
        const [x1, y1] = archPts[s + 1];
        const segLen = Math.hypot(x1 - x0, y1 - y0);
        add(root, new THREE.BoxGeometry(segLen + 0.02, 0.05, 0.07), blackMullionMat, (x0 + x1) * 0.5 + 0.04, (y0 + y1) * 0.5 - 0.03, rz, 0, 0, Math.atan2(y1 - y0, x1 - x0));
      }
    }
    // Subtle warm linear floor cove uplight washing the left vault base
    const vaultCoveMat = new THREE.MeshStandardMaterial({
      color: '#fef3c7',
      emissive: '#f59e0b',
      emissiveIntensity: 1.15,
      roughness: 0.2
    });
    add(root, new THREE.BoxGeometry(0.08, 0.04, tunLen - 0.6), vaultCoveMat, -1.60, 0.04, tunMidZ);

    // Left vertical cheek sealing between left poster column (x=-2.10) & left vault mouth (x=-1.68)
    add(root, new THREE.BoxGeometry(0.45, 3.60, 1.35), new THREE.MeshStandardMaterial({ color: '#a8a6a2', roughness: 0.58 }), -1.94, 1.80, -11.45);

    // 7B. Right dark-glazed & black-mullioned tunnel wall (x = +1.92, z = -11.5 .. -27.5)
    const tunRightMat = new THREE.MeshStandardMaterial({
      color: '#1b1f2e',
      roughness: 0.36,
      metalness: 0.32
    });
    add(root, new THREE.BoxGeometry(0.18, 3.68, tunLen), tunRightMat, +1.96, 1.84, tunMidZ);
    const tunMulGeo = new THREE.BoxGeometry(0.08, 3.60, 0.07);
    for (let mz = -12.8; mz >= -26.4; mz -= 1.7) {
      add(root, tunMulGeo, blackMullionMat, +1.85, 1.80, mz);
    }

    // 7C. Iconic Glowing Cobalt-Blue / Violet-Indigo Tunnel Wave Ceiling Soffit (visible directly under 'PJPAC'!)
    const tunCeilTex = makeCanvasTexture(THREE, 512, 512, (g, w, h) => {
      const cg = g.createLinearGradient(0, 0, w, h);
      cg.addColorStop(0.0, '#1e3a8a');
      cg.addColorStop(0.45, '#3b5bdb');
      cg.addColorStop(0.75, '#6d28d9');
      cg.addColorStop(1.0, '#1d4ed8');
      g.fillStyle = cg;
      g.fillRect(0, 0, w, h);
      // Crisp luminous architectural lightbox grid seams
      g.strokeStyle = 'rgba(219, 234, 254, 0.42)';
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
      emissiveIntensity: 1.25,
      roughness: 0.25,
      side: THREE.DoubleSide
    });
    // Angled luminous blue/violet wave ceiling panel spanning right-upper tunnel ceiling
    add(root, new THREE.PlaneGeometry(2.15, 13.5), tunCeilBlueMat, +0.92, 3.12, -20.2, Math.PI * 0.5, 0, -0.14);
    // Dark acoustic cap sealing the tunnel top strictly below dkHalo_cyan (4.355)
    add(root, new THREE.BoxGeometry(4.4, 0.14, tunLen + 0.6), plenumDarkMat, +0.12, 3.68, tunMidZ);

    // 7D. Plush Rounded Yellow Upholstered Ottoman Benches inside Tunnel (z = -18.4, -22.2)
    const yellowBenchMat = new THREE.MeshStandardMaterial({
      color: '#eab308',
      emissive: '#854d0e',
      emissiveIntensity: 0.26,
      roughness: 0.58,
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
      add(root, new THREE.PlaneGeometry(1.15, 1.95), aoShadowMat, bx, 0.027, bz, -Math.PI * 0.5, 0, 0, 4, true);
    }

    // 7E. Distant Atmospheric Blue/Purple & Warm-Amber Theatre Foyer Vista (z = -27.2)
    // Eliminates flat dead-end brown wall completely — reads as an illuminated deep performing-arts foyer!
    const farFoyerTex = makeCanvasTexture(THREE, 512, 512, (g, w, h) => {
      const bg = g.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0.0, '#111936');
      bg.addColorStop(0.45, '#1e2754');
      bg.addColorStop(0.80, '#2a224a');
      bg.addColorStop(1.0, '#161b30');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);

      // Electric-blue & magenta-purple ambient theatrical light pools
      const bGlow = g.createRadialGradient(w * 0.52, h * 0.30, 12, w * 0.52, h * 0.30, 210);
      bGlow.addColorStop(0.0, 'rgba(96, 165, 250, 0.85)');
      bGlow.addColorStop(0.5, 'rgba(139, 92, 246, 0.45)');
      bGlow.addColorStop(1.0, 'rgba(17, 25, 54, 0.0)');
      g.fillStyle = bGlow;
      g.fillRect(0, 0, w, h);

      // Warm golden-amber theatre foyer doorway glow down low
      const wGlow = g.createRadialGradient(w * 0.46, h * 0.66, 8, w * 0.46, h * 0.66, 130);
      wGlow.addColorStop(0.0, 'rgba(253, 224, 71, 0.78)');
      wGlow.addColorStop(0.55, 'rgba(245, 158, 11, 0.32)');
      wGlow.addColorStop(1.0, 'rgba(22, 27, 48, 0.0)');
      g.fillStyle = wGlow;
      g.fillRect(0, 0, w, h);

      // Subtle receding foyer doorway frames & backlit mini-poster strips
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
      emissiveIntensity: 1.25,
      roughness: 0.35
    });
    add(root, new THREE.PlaneGeometry(4.0, 3.62), farFoyerMat, +0.12, 1.84, -27.35);

    // Glowing vertical electric-blue & violet light fins along far left/right tunnel edges
    const blueFinMat = new THREE.MeshStandardMaterial({
      color: '#93c5fd',
      emissive: '#3b82f6',
      emissiveIntensity: 1.65,
      roughness: 0.2
    });
    const purpleFinMat = new THREE.MeshStandardMaterial({
      color: '#e9d5ff',
      emissive: '#a855f7',
      emissiveIntensity: 1.55,
      roughness: 0.2
    });
    add(root, new THREE.BoxGeometry(0.06, 2.35, 0.14), blueFinMat, -1.52, 1.45, -24.0);
    add(root, new THREE.BoxGeometry(0.06, 2.35, 0.14), purpleFinMat, +1.76, 1.45, -24.5);
  }

  // =========================================================================
  // 8. RIGHT FULL-HEIGHT BLACK-MULLIONED CURTAIN WALL & TRUE 3D SUNLIT
  //    OUTDOOR DIORAMA (SARANGHAE DECK, STAINLESS RAILINGS, HOT-PINK
  //    PLANTERS & RECESSED GLAZED ONE WORLD HOTEL FACADE!)
  //    Strictly contained within x_local = +2.38 .. +5.92 (zero overlap w/
  //    escalators at +6.80, dkHalo_pink at +10.67, or chessHole!)
  // =========================================================================
  {
    // ---- 8A. RIGHT FULL-HEIGHT BLACK-MULLIONED CURTAIN WALL (x = +2.38, z = +1.0 .. -5.85) ----
    // Crisp matte-white ceiling/floor curb reveals framing curtain wall
    add(root, new THREE.BoxGeometry(0.18, 0.22, 6.90), whiteWallMat, +2.38, 3.74, -2.42);
    add(root, new THREE.BoxGeometry(0.24, 0.12, 6.90), baseboardMat, +2.38, 0.06, -2.42);

    // Clear panoramic glass sheet
    add(root, new THREE.PlaneGeometry(6.80, 3.58), clearGlassMat, +2.42, 1.90, -2.42, 0, -Math.PI * 0.5);

    // Sleek matte-black anodized aluminum horizontal transoms & vertical mullions
    const cwHorizGeo = new THREE.BoxGeometry(0.13, 0.10, 6.90);
    for (const hy of [0.14, 1.06, 3.64]) {
      add(root, cwHorizGeo, blackMullionMat, +2.38, hy, -2.42);
    }
    const cwVertGeo = new THREE.BoxGeometry(0.13, 3.58, 0.095);
    const cwVertZs = [0.60, -0.60, -1.78, -2.85, -3.85, -4.85, -5.80];
    for (const vz of cwVertZs) {
      add(root, cwVertGeo, blackMullionMat, +2.38, 1.90, vz);
    }
    // Subtle foreground-right exterior perforated metallic sunshade louver fin (matches far-right corner of photo!)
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

    // ---- 8B. 3D OUTDOOR SARANGHAE BRIDGE DECK (x = +2.48 .. +5.90, z = -0.5 .. -13.2) ----
    const deckTex = makeCanvasTexture(THREE, 512, 512, (g, w, h) => {
      g.fillStyle = '#9aa0a6';
      g.fillRect(0, 0, w, h);
      // Sunlit outdoor architectural slate/concrete paving grid
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const v = 148 + ((r * 7 + c * 11) % 5) * 6;
          g.fillStyle = `rgb(${v},${v + 2},${v + 4})`;
          g.fillRect(c * 64 + 2, r * 64 + 2, 60, 60);
        }
      }
      g.strokeStyle = '#757c84';
      g.lineWidth = 2;
      for (let k = 0; k <= 512; k += 64) {
        g.beginPath(); g.moveTo(k, 0); g.lineTo(k, 512); g.stroke();
        g.beginPath(); g.moveTo(0, k); g.lineTo(512, k); g.stroke();
      }
    }, { repeatX: 2, repeatY: 6 });
    const deckMat = new THREE.MeshStandardMaterial({
      map: deckTex,
      emissive: '#dbeafe',
      emissiveIntensity: 0.14,
      roughness: 0.72,
      metalness: 0.04
    });
    add(root, new THREE.BoxGeometry(3.45, 0.10, 12.8), deckMat, +4.18, 0.06, -6.90);
    // Raised light-concrete exterior coping curb along bridge railing line
    const extConcreteMat = new THREE.MeshStandardMaterial({ color: '#d8dce0', emissive: '#e2e8f0', emissiveIntensity: 0.16, roughness: 0.56 });
    add(root, new THREE.BoxGeometry(0.26, 0.24, 12.2), extConcreteMat, +4.08, 0.18, -6.90);

    // ---- 8C. 3D STAINLESS-STEEL BRIDGE RAILINGS (x = +4.08, z = -1.6 .. -11.8) ----
    // Brushed tubular top handrail + vertical stanchions + 4 taut stainless horizontal cables
    add(root, new THREE.CylinderGeometry(0.032, 0.032, 10.4, 8), steelMat, +4.08, 1.16, -6.80, Math.PI * 0.5);
    const cableGeo = new THREE.CylinderGeometry(0.009, 0.009, 10.4, 6);
    for (const cy of [0.46, 0.64, 0.82, 1.00]) {
      add(root, cableGeo, steelMat, +4.08, cy, -6.80, Math.PI * 0.5);
    }
    const postGeo = new THREE.BoxGeometry(0.045, 1.04, 0.045);
    for (let pz = -1.8; pz >= -11.6; pz -= 1.22) {
      add(root, postGeo, steelMat, +4.08, 0.66, pz, 0, 0, -0.06);
    }

    // ---- 8D. 3D HOT-PINK SARANGHAE PLANTERS + LAYERED TROPICAL FOLIAGE ----
    const hotPinkPlanterMat = new THREE.MeshStandardMaterial({
      color: '#eb2378',
      emissive: '#831843',
      emissiveIntensity: 0.18,
      roughness: 0.34,
      metalness: 0.12
    });
    const crimsonAccentMat = new THREE.MeshStandardMaterial({
      color: '#dc2638',
      emissive: '#7f1d1d',
      emissiveIntensity: 0.16,
      roughness: 0.36,
      metalness: 0.10
    });
    const soilMat = new THREE.MeshStandardMaterial({ color: '#3b2f26', roughness: 0.92 });
    const leafTex = makeCanvasTexture(THREE, 256, 256, (g, w, h) => {
      // Multi-blade lush tropical lime/emerald botanical foliage cluster (transparent alpha — zero crude circles!)
      const blades = [
        { ang: -0.62, len: 108, col: '#4d7c0f' },
        { ang: -0.34, len: 128, col: '#65a30d' },
        { ang: -0.08, len: 138, col: '#84cc16' },
        { ang: +0.18, len: 132, col: '#65a30d' },
        { ang: +0.44, len: 118, col: '#4d7c0f' },
        { ang: +0.68, len: 98,  col: '#3f6212' }
      ];
      for (const b of blades) {
        g.save();
        g.translate(w * 0.5, h * 0.94);
        g.rotate(b.ang);
        g.fillStyle = b.col;
        g.beginPath();
        g.moveTo(0, 0);
        g.quadraticCurveTo(-24, -b.len * 0.52, 0, -b.len);
        g.quadraticCurveTo(24, -b.len * 0.52, 0, 0);
        g.closePath();
        g.fill();
        g.strokeStyle = 'rgba(217, 249, 157, 0.45)';
        g.lineWidth = 2;
        g.beginPath(); g.moveTo(0, -6); g.lineTo(0, -b.len * 0.85); g.stroke();
        g.restore();
      }
    }, { alpha: true });
    const leafCardMat = new THREE.MeshStandardMaterial({
      map: leafTex,
      roughness: 0.58,
      transparent: false,
      alphaTest: 0.40,
      side: THREE.DoubleSide
    });

    const planterSpecs = [
      { x: +3.46, z: -3.65, mat: crimsonAccentMat, rTop: 0.34, rBot: 0.28, h: 0.72 }, // Near-right crimson accent planter (sx ~92%!)
      { x: +3.62, z: -5.35, mat: hotPinkPlanterMat, rTop: 0.36, rBot: 0.30, h: 0.74 }, // Hero mid-right hot-pink planter!
      { x: +3.72, z: -7.25, mat: hotPinkPlanterMat, rTop: 0.36, rBot: 0.30, h: 0.74 }, // Second hot-pink planter!
      { x: +3.76, z: -9.50, mat: hotPinkPlanterMat, rTop: 0.34, rBot: 0.28, h: 0.70 }  // Distant hot-pink planter
    ];
    const leafGeo = new THREE.PlaneGeometry(0.76, 0.72);
    for (const ps of planterSpecs) {
      add(root, new THREE.CylinderGeometry(ps.rTop, ps.rBot, ps.h, 14), ps.mat, ps.x, 0.11 + ps.h * 0.5, ps.z);
      // Molded top planter lip rim + soil bed
      add(root, new THREE.CylinderGeometry(ps.rTop + 0.03, ps.rTop + 0.02, 0.07, 14), ps.mat, ps.x, 0.11 + ps.h - 0.02, ps.z);
      add(root, new THREE.CylinderGeometry(ps.rTop - 0.03, ps.rTop - 0.03, 0.03, 12), soilMat, ps.x, 0.11 + ps.h, ps.z);
      // Crossed lush botanical foliage cards
      add(root, leafGeo, leafCardMat, ps.x, 0.11 + ps.h + 0.28, ps.z, 0, 0.35);
      add(root, leafGeo, leafCardMat, ps.x, 0.11 + ps.h + 0.28, ps.z, 0, 1.92);
      // Grounded AO shadow on deck
      add(root, new THREE.PlaneGeometry(0.95, 0.95), aoShadowMat, ps.x, 0.115, ps.z, -Math.PI * 0.5, 0, 0, 4, true);
    }

    // ---- 8E. 3D RECESSED GLAZED ONE WORLD HOTEL FACADE (x = +5.05 .. +5.90, z = -1.2 .. -13.2) ----
    // True multi-layered 3D architectural relief: projecting white/silver spandrel slabs +
    // deeply recessed reflective curtain glazing + projecting glazed glass canopy + curved bay!
    const owhSpandrelMat = new THREE.MeshStandardMaterial({
      color: '#e8ebef',
      emissive: '#f1f5f9',
      emissiveIntensity: 0.28,
      roughness: 0.42,
      metalness: 0.12
    });
    const owhTrimSilverMat = new THREE.MeshStandardMaterial({
      color: '#c4cdd6',
      emissive: '#e2e8f0',
      emissiveIntensity: 0.18,
      roughness: 0.34,
      metalness: 0.46
    });
    const owhGlazeTex = makeCanvasTexture(THREE, 512, 512, (g, w, h) => {
      // Deep architectural curtain-wall glass reflection gradient (sky blue -> slate teal -> warm interior hints)
      const gg = g.createLinearGradient(0, 0, 0, h);
      gg.addColorStop(0.0, '#6a8ba4');
      gg.addColorStop(0.35, '#466178');
      gg.addColorStop(0.70, '#364b5e');
      gg.addColorStop(1.0, '#4f6474');
      g.fillStyle = gg;
      g.fillRect(0, 0, w, h);
      // Diagonal soft sky cloud specular band across hotel windows
      g.fillStyle = 'rgba(224, 242, 254, 0.24)';
      g.beginPath(); g.moveTo(0, h * 0.15); g.lineTo(w, 0); g.lineTo(w, h * 0.28); g.lineTo(0, h * 0.45); g.closePath(); g.fill();
      // Subtle interior room horizontal Venetian blind lines & warm office ceiling lights
      for (let i = 0; i < 4; i++) {
        g.fillStyle = 'rgba(255, 247, 224, 0.14)';
        g.fillRect(22 + i * 124, h * 0.42, 92, 42);
      }
      g.strokeStyle = 'rgba(20, 28, 38, 0.45)';
      g.lineWidth = 4;
      for (let x = 0; x <= w; x += 64) {
        g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke();
      }
    }, { repeatX: 3, repeatY: 1 });
    const owhGlazeMat = new THREE.MeshStandardMaterial({
      map: owhGlazeTex,
      emissive: '#6485a1',
      emissiveMap: owhGlazeTex,
      emissiveIntensity: 0.36,
      roughness: 0.14,
      metalness: 0.52
    });

    // Deep recessed glazed curtain-wall core (x = +5.82)
    add(root, new THREE.PlaneGeometry(12.2, 4.24), owhGlazeMat, +5.82, 2.14, -7.20, 0, -Math.PI * 0.5);

    // Projecting 3D horizontal white/silver architectural spandrel floor slabs (0.48m deep relief!)
    const spandrelGeo = new THREE.BoxGeometry(0.52, 0.42, 12.2);
    for (const sy of [0.28, 1.56, 2.86, 4.02]) {
      add(root, spandrelGeo, owhSpandrelMat, +5.56, sy, -7.20);
      add(root, new THREE.BoxGeometry(0.56, 0.06, 12.2), owhTrimSilverMat, +5.54, sy - 0.22, -7.20);
    }

    // Projecting 3D vertical masonry piers & slender silver aluminum window mullions (true architectural shadow relief!)
    const owhPierGeo = new THREE.BoxGeometry(0.56, 4.20, 0.52);
    for (const pz of [-2.0, -5.2, -8.4, -11.6]) {
      add(root, owhPierGeo, owhSpandrelMat, +5.54, 2.12, pz);
    }
    const owhMulGeo = new THREE.BoxGeometry(0.24, 4.08, 0.08);
    for (let mz = -2.8; mz >= -12.2; mz -= 0.80) {
      add(root, owhMulGeo, owhTrimSilverMat, +5.70, 2.08, mz);
    }

    // Projecting 3D curved glazed corner bay bulging toward -X (centered in prominent right window bay z = -5.60!)
    // CylinderGeometry uses x = r*sin(theta), z = r*cos(theta) -> theta in [1.05*PI, 1.95*PI] faces -X cleanly!
    const bayDrumGeo = new THREE.CylinderGeometry(1.12, 1.12, 3.85, 14, 1, true, Math.PI * 1.05, Math.PI * 0.90);
    add(root, bayDrumGeo, owhGlazeMat, +5.62, 2.05, -5.60);
    // Horizontal curved spandrel rings bulging toward -X (Torus in XY rotated +PI/2 around X -> XZ; then rotated around Y so arc centers on -X!)
    const bayRingGeo = new THREE.TorusGeometry(1.15, 0.14, 7, 14, Math.PI * 0.90);
    bayRingGeo.rotateX(Math.PI * 0.5);
    bayRingGeo.rotateY(-Math.PI * 0.55);
    for (const ry of [1.56, 2.86, 3.96]) {
      add(root, bayRingGeo, owhSpandrelMat, +5.62, ry, -5.60);
    }

    // Projecting exterior laminated-glass & steel canopy awning visible in upper-right panes (y = 3.24)
    const canopyGlassMat = new THREE.MeshStandardMaterial({
      color: '#bae6fd',
      emissive: '#93c5fd',
      emissiveIntensity: 0.26,
      roughness: 0.10,
      metalness: 0.35,
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    add(root, new THREE.BoxGeometry(1.15, 0.05, 6.2), canopyGlassMat, +4.78, 3.24, -6.20, 0, 0, 0.06);
    const canopyArmGeo = new THREE.BoxGeometry(1.18, 0.06, 0.06);
    for (const az of [-3.6, -5.2, -6.8, -8.4]) {
      add(root, canopyArmGeo, steelMat, +4.78, 3.21, az, 0, 0, 0.06);
    }

    // Subtle warm terracotta-orange & cobalt-blue accent architectural band visible on mid-far building ribbon
    const owhOrangeBand = new THREE.MeshStandardMaterial({ color: '#ea580c', emissive: '#c2410c', emissiveIntensity: 0.42, roughness: 0.35 });
    const owhBlueBand = new THREE.MeshStandardMaterial({ color: '#2563eb', emissive: '#1d4ed8', emissiveIntensity: 0.38, roughness: 0.35 });
    add(root, new THREE.BoxGeometry(0.14, 0.22, 2.4), owhOrangeBand, +5.52, 2.28, -9.2);
    add(root, new THREE.BoxGeometry(0.14, 0.20, 1.8), owhBlueBand, +5.52, 2.52, -10.8);

    // ---- 8F. SUNLIT MALAYSIAN AFTERNOON SKY CAP & FAR SKY SEAL ----
    // Completely prevents indoor mall baffles/halos above y=4.35 from bleeding into the sunlit outdoor sky!
    const skyTex = makeCanvasTexture(THREE, 512, 256, (g, w, h) => {
      const sg = g.createLinearGradient(0, 0, 0, h);
      sg.addColorStop(0.0, '#b9dcf6');
      sg.addColorStop(0.55, '#dceefa');
      sg.addColorStop(1.0, '#f4f9fd');
      g.fillStyle = sg;
      g.fillRect(0, 0, w, h);
      // Soft bright tropical afternoon cumulus wisps
      g.fillStyle = 'rgba(255,255,255,0.68)';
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
    // Overhead outdoor daylight sky cap (y = 4.28, strictly below 1UE indoor ceiling baffles & halos!)
    add(root, new THREE.PlaneGeometry(3.65, 13.4), skyCapMat, +4.22, 4.28, -6.90, Math.PI * 0.5);
    // Far-end sunlit sky seal closing outdoor vista cleanly at z = -13.25 (y = 0.04..4.28)
    add(root, new THREE.PlaneGeometry(3.65, 4.24), skyCapMat, +4.22, 2.16, -13.25);
  }

  return { group };
}
