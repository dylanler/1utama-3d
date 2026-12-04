// ============================================================================
// POV-31 HERO BUILDER (ROUND-31 360° FREE-ROAM AAA RESTORATION)
//   THE OVAL CATHEDRAL (3F–5F / DOME):
//   1. Centered Overhead Dome Maintenance Hoist Drum, Open 3D Steel Ring Truss,
//      Yellow-Black Pulley Block, 4 Taut Suspension Cables, Skylight Purlins &
//      Maintenance Catwalk — strictly y >= 34.4m inside open Oval atrium void!
//   2. 5F `stanzo` Glazed Clerestory Gallery Ring (y = 36.75..40.55) strictly
//      flush INSIDE existing ovalDomeGrp glass (rx=19.58..19.78, rz=12.88..13.08
//      -> ZERO UR walkway cells!): glowing NW white lowercase `s t a n z o`
//      block letters + warm-gold backlit NE bay w/ upright matte-black `stanzo`!
//   3. Deepened 3F & 4F Dark-Charcoal Acoustic Coffered Ceiling Soffits
//      (eliminating the washed-out empty tan 4F ceiling void!) + Curved Overhead
//      Dark-Anodized Glazed Transom Fascia Valances (`y >= floorY + 3.40m` ->
//      full 3.4m walking headroom underneath, ZERO corridor obstruction!) with
//      glowing `C E L L I N I` & `XZQT` plaques + suspended designer globes!
//   4. Strictly Flush Perimeter-Recessed Luxury Furniture Showrooms (|z|>=22.6
//      or x>=172.2, r>=23.5m -> ZERO walkway cells!) on 3F OV301 XZQT,
//      4F OV401 CELLINI & 4F OV501 stanzo, complete w/ sculpted 3D Italian
//      leather sofas, marble coffee/dining tables, brass floor lamps & SALE!
//   5. Clean Vertical Dark-Fluted LED Column Wraps Strictly Concentric with
//      ALL 8 Real Collided Oval Columns (cx=138, cz=0, rx=20.4, rz=13.7) on 4F!
// ZERO east-wall curtain, ZERO mid-walkway shell, ZERO UR wall cells, ZERO pop-in!
// ============================================================================

export function build(ctx) {
  const { THREE, group, FLOORS } = ctx;
  const ov = (ctx.BOUNDS && ctx.BOUNDS.ovalVoid) || { cx: 138.0, cz: 0.0, rx: 19.5, rz: 12.8 };

  const Y3F = FLOORS && FLOORS[4] ? FLOORS[4].y : 24.0;
  const Y4F = FLOORS && FLOORS[5] ? FLOORS[5].y : 30.0;

  // Multi-floor Oval cathedral group (marked noMerge so dome hoist, 5F stanzo & upper
  // showrooms stay visible from lower Oval floors; internally batched by material!)
  const cathedralGrp = new THREE.Group();
  cathedralGrp.name = 'POV31_OvalCathedralHero';
  cathedralGrp.userData.noMerge = true;

  const staticStage = new THREE.Group();

  // ==========================================================================
  // PROCEDURAL CANVAS2D TEXTURE HELPER (Always willReadFrequently: true)
  // ==========================================================================
  function makeCanvasTex(w, h, drawFn, { repeatX = 1, repeatY = 1, srgb = true } = {}) {
    if (typeof document === 'undefined') {
      const data = new Uint8Array([220, 218, 212, 255]);
      const fallback = new THREE.DataTexture(data, 1, 1);
      fallback.needsUpdate = true;
      return fallback;
    }
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const c = canvas.getContext('2d', { willReadFrequently: true });
    if (!c) return null;
    drawFn(c, w, h);
    const tex = new THREE.CanvasTexture(canvas);
    if (srgb && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = repeatX > 1 ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
    tex.wrapT = repeatY > 1 ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
    tex.repeat.set(repeatX, repeatY);
    tex.anisotropy = 2;
    tex.needsUpdate = true;
    return tex;
  }

  // ==========================================================================
  // SHARED CALIBRATED PBR MATERIALS
  // ==========================================================================
  const satinWhiteMat = new THREE.MeshStandardMaterial({
    color: '#f1f3f5',
    roughness: 0.36,
    metalness: 0.08
  });
  const darkAnodizedMat = new THREE.MeshStandardMaterial({
    color: '#181c23',
    roughness: 0.34,
    metalness: 0.72
  });
  const colFluteCoreMat = new THREE.MeshStandardMaterial({
    color: '#2c323d',
    roughness: 0.36,
    metalness: 0.58
  });
  const darkSteelCableMat = new THREE.MeshStandardMaterial({
    color: '#1d222b',
    roughness: 0.30,
    metalness: 0.84
  });
  const brushedSteelMat = new THREE.MeshStandardMaterial({
    color: '#c0c8d2',
    roughness: 0.24,
    metalness: 0.85
  });
  const brushedBrassMat = new THREE.MeshStandardMaterial({
    color: '#d4af52',
    roughness: 0.26,
    metalness: 0.84
  });
  const catwalkGreyMat = new THREE.MeshStandardMaterial({
    color: '#5a616e',
    roughness: 0.46,
    metalness: 0.64
  });
  const winchTealMat = new THREE.MeshStandardMaterial({
    color: '#155040',
    roughness: 0.36,
    metalness: 0.56
  });
  const colLedFluteMat = new THREE.MeshStandardMaterial({
    color: '#fffef8',
    emissive: '#fff9ea',
    emissiveIntensity: 1.36,
    roughness: 0.20,
    metalness: 0.0
  });
  const warmDownlightMat = new THREE.MeshStandardMaterial({
    color: '#fff6da',
    emissive: '#ffe09e',
    emissiveIntensity: 1.32,
    roughness: 0.18,
    metalness: 0.0,
    side: THREE.DoubleSide
  });
  const landingGlowMat = new THREE.MeshStandardMaterial({
    color: '#efe7d8',
    emissive: '#ebdcb8',
    emissiveIntensity: 0.58,
    roughness: 0.36,
    metalness: 0.0,
    side: THREE.DoubleSide
  });
  const domeDaylightVeilMat = new THREE.MeshStandardMaterial({
    color: '#d6e4ef',
    emissive: '#c8dceb',
    emissiveIntensity: 0.22,
    roughness: 0.30,
    metalness: 0.05,
    transparent: true,
    opacity: 0.20,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const showroomGlassMat = new THREE.MeshStandardMaterial({
    color: '#18212b',
    roughness: 0.08,
    metalness: 0.38,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const soffitShadowMat = new THREE.MeshStandardMaterial({
    color: '#1c2028',
    roughness: 0.72,
    metalness: 0.18,
    side: THREE.DoubleSide
  });

  // Deep architectural warm-charcoal coffered ceiling soffit for 3F & 4F Oval galleries
  const darkSoffitTex = makeCanvasTex(256, 256, (c, w, h) => {
    c.fillStyle = '#2a2c32';
    c.fillRect(0, 0, w, h);
    const g = c.createRadialGradient(w * 0.5, h * 0.5, 10, w * 0.5, h * 0.5, w * 0.62);
    g.addColorStop(0, '#3a3b40');
    g.addColorStop(1, '#202228');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(15, 17, 22, 0.55)';
    c.lineWidth = 4;
    c.strokeRect(2, 2, w - 4, h - 4);
    // Warm subtle recessed architectural pin-light glow inside each coffer tile
    const lg = c.createRadialGradient(w * 0.5, h * 0.5, 2, w * 0.5, h * 0.5, 22);
    lg.addColorStop(0, 'rgba(255, 240, 200, 0.78)');
    lg.addColorStop(0.45, 'rgba(255, 224, 165, 0.22)');
    lg.addColorStop(1, 'rgba(255, 224, 165, 0)');
    c.fillStyle = lg;
    c.fillRect(w * 0.5 - 24, h * 0.5 - 24, 48, 48);
  }, { repeatX: 6, repeatY: 3 });
  const darkSoffitMat = new THREE.MeshStandardMaterial({
    color: '#c8c4bc',
    map: darkSoffitTex,
    roughness: 0.76,
    metalness: 0.08,
    side: THREE.DoubleSide
  });

  // Sculpted luxury furniture interior materials
  const walnutFloorMat = new THREE.MeshStandardMaterial({ color: '#4c3828', roughness: 0.46, metalness: 0.05 });
  const sofaCognacMat = new THREE.MeshStandardMaterial({ color: '#9c5228', roughness: 0.54, metalness: 0.05 });
  const sofaCreamMat = new THREE.MeshStandardMaterial({ color: '#e6dfd3', roughness: 0.68, metalness: 0.02 });
  const sofaCharcoalMat = new THREE.MeshStandardMaterial({ color: '#262b34', roughness: 0.66, metalness: 0.05 });
  const marbleTopMat = new THREE.MeshStandardMaterial({ color: '#f3efe8', roughness: 0.22, metalness: 0.06 });

  // ==========================================================================
  // PROCEDURAL HIGH-RES TEXTURES
  // ==========================================================================

  // 1. Yellow-and-Black Hazard-Striped Pulley Sheave Block (512x512)
  const pulleyTex = makeCanvasTex(512, 512, (c, w, h) => {
    c.fillStyle = '#facc15';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#111318';
    const stripeW = 46;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      c.beginPath();
      c.moveTo(x, 0);
      c.lineTo(x + stripeW, 0);
      c.lineTo(x + stripeW - h, h);
      c.lineTo(x - h, h);
      c.closePath();
      c.fill();
    }
    c.strokeStyle = '#1f2937';
    c.lineWidth = 22;
    c.strokeRect(11, 11, w - 22, h - 22);
    const rg = c.createRadialGradient(w * 0.5, h * 0.5, 16, w * 0.5, h * 0.5, 86);
    rg.addColorStop(0, '#9ca3af');
    rg.addColorStop(0.65, '#374151');
    rg.addColorStop(1, '#111827');
    c.fillStyle = rg;
    c.beginPath();
    c.arc(w * 0.5, h * 0.5, 82, 0, Math.PI * 2);
    c.fill();
  });
  const pulleyMat = new THREE.MeshStandardMaterial({
    map: pulleyTex,
    roughness: 0.36,
    metalness: 0.38
  });

  // 2. 3F XZQT Bold Vertical Black & Red SALE Banner (512x1024)
  const xzqtSaleTex = makeCanvasTex(512, 1024, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#07080b');
    bg.addColorStop(0.5, '#111318');
    bg.addColorStop(1, '#06070a');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    c.strokeStyle = 'rgba(255,255,255,0.16)';
    c.lineWidth = 6;
    c.strokeRect(14, 14, w - 28, h - 28);

    c.fillStyle = '#f8fafc';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '800 72px "Montserrat", "Segoe UI", Arial, sans-serif';
    c.fillText('XZQT', w * 0.5, h * 0.16);
    c.fillStyle = '#cbd5e1';
    c.font = '600 22px "Montserrat", Arial, sans-serif';
    c.fillText('WHERE DESIGN MATTERS', w * 0.5, h * 0.22);

    c.fillStyle = '#dc2626';
    c.fillRect(w * 0.22, h * 0.29, w * 0.56, 4);

    c.fillStyle = '#dc2626';
    c.font = '900 156px "Montserrat", "Arial Black", sans-serif';
    c.fillText('SALE', w * 0.5, h * 0.49);

    c.fillStyle = '#e5e7eb';
    c.font = '700 34px "Montserrat", Arial, sans-serif';
    c.fillText('UP TO 50% OFF', w * 0.5, h * 0.67);
    c.fillStyle = '#ffffff';
    c.font = '800 42px "Montserrat", Arial, sans-serif';
    c.fillText('STOREWIDE', w * 0.5, h * 0.77);
    c.fillText('DISCOUNTS', w * 0.5, h * 0.84);
  });
  const xzqtSaleMat = new THREE.MeshStandardMaterial({
    map: xzqtSaleTex,
    emissive: '#ffffff',
    emissiveMap: xzqtSaleTex,
    emissiveIntensity: 0.44,
    roughness: 0.42,
    metalness: 0.06,
    side: THREE.DoubleSide
  });

  // 3. 3F XZQT Horizontal Showroom Fascia Plaque (512x160)
  const xzqtPlaqueTex = makeCanvasTex(512, 160, (c, w, h) => {
    c.fillStyle = '#0e1014';
    c.fillRect(0, 0, w, h);
    c.strokeStyle = '#9ca3af';
    c.lineWidth = 4;
    c.strokeRect(6, 6, w - 12, h - 12);
    c.fillStyle = '#ffffff';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '800 68px "Montserrat", Arial, sans-serif';
    c.fillText('XZQT', w * 0.5, h * 0.44);
    c.fillStyle = '#fde68a';
    c.font = '600 18px "Montserrat", Arial, sans-serif';
    c.fillText('ITALIAN DESIGNER LIVING  •  OV301', w * 0.5, h * 0.79);
  });
  const xzqtPlaqueMat = new THREE.MeshStandardMaterial({
    map: xzqtPlaqueTex,
    emissive: '#ffffff',
    emissiveMap: xzqtPlaqueTex,
    emissiveIntensity: 0.80,
    roughness: 0.28,
    metalness: 0.14,
    side: THREE.DoubleSide
  });

  // 4. 4F CELLINI Clean Single-Band Header Plaque (1024x256)
  const celliniTex = makeCanvasTex(1024, 256, (c, w, h) => {
    c.fillStyle = '#0f1217';
    c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(226, 232, 240, 0.38)';
    c.lineWidth = 6;
    c.strokeRect(10, 10, w - 20, h - 20);
    c.fillStyle = '#ffffff';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '700 112px Georgia, "Times New Roman", serif';
    c.fillText('C E L L I N I', w * 0.5, h * 0.52);
  });
  const celliniMat = new THREE.MeshStandardMaterial({
    map: celliniTex,
    emissive: '#fffdf7',
    emissiveMap: celliniTex,
    emissiveIntensity: 1.06,
    roughness: 0.26,
    metalness: 0.18,
    side: THREE.DoubleSide
  });

  // 5. 5F NW HERO: Razor-Sharp Glowing Pure-White Lowercase "s t a n z o" Block Letters (1024x256)
  const stanzoHeaderTex = makeCanvasTex(1024, 256, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#131720');
    bg.addColorStop(1, '#1d222d');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#ffffff';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '800 164px "Montserrat", "Segoe UI", Arial, sans-serif';
    c.fillText('s t a n z o', w * 0.5, h * 0.55);
  });
  const stanzoHeaderMat = new THREE.MeshStandardMaterial({
    map: stanzoHeaderTex,
    emissive: '#ffffff',
    emissiveMap: stanzoHeaderTex,
    emissiveIntensity: 1.38,
    roughness: 0.18,
    metalness: 0.08,
    side: THREE.DoubleSide
  });

  // 6. 5F NE HERO: Crisp Upright Vertical Matte-Black "stanzo" Banner (512x1024)
  const stanzoVertTex = makeCanvasTex(512, 1024, (c, w, h) => {
    c.fillStyle = '#090b0f';
    c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(255,255,255,0.22)';
    c.lineWidth = 8;
    c.strokeRect(14, 14, w - 28, h - 28);
    c.fillStyle = '#ffffff';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '700 128px "Montserrat", "Segoe UI", Arial, sans-serif';
    const letters = ['s', 't', 'a', 'n', 'z', 'o'];
    for (let i = 0; i < letters.length; i++) {
      c.fillText(letters[i], w * 0.5, 138 + i * 148);
    }
  });
  const stanzoVertMat = new THREE.MeshStandardMaterial({
    map: stanzoVertTex,
    emissive: '#ffffff',
    emissiveMap: stanzoVertTex,
    emissiveIntensity: 0.72,
    roughness: 0.34,
    metalness: 0.08,
    side: THREE.DoubleSide
  });

  // 7. 5F Moody Architectural Gallery Backwalls (NW dark slate-bronze / NE sunlit golden showroom)
  const gallery5FLeftMat = new THREE.MeshStandardMaterial({
    color: '#191e26',
    emissive: '#141922',
    emissiveIntensity: 0.24,
    roughness: 0.62,
    metalness: 0.12,
    side: THREE.DoubleSide
  });
  const gallery5FRightTex = makeCanvasTex(512, 512, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0.0, '#2e251c');
    bg.addColorStop(0.42, '#c8a670');
    bg.addColorStop(0.65, '#f2dfb8');
    bg.addColorStop(1.0, '#362d24');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    const gl = c.createRadialGradient(w * 0.35, h * 0.28, 12, w * 0.35, h * 0.45, 220);
    gl.addColorStop(0, 'rgba(255, 244, 210, 0.90)');
    gl.addColorStop(1, 'rgba(255, 220, 160, 0.0)');
    c.fillStyle = gl;
    c.fillRect(0, 0, w, h);
  });
  const gallery5FRightMat = new THREE.MeshStandardMaterial({
    map: gallery5FRightTex,
    emissive: '#ffe8bc',
    emissiveMap: gallery5FRightTex,
    emissiveIntensity: 0.68,
    roughness: 0.50,
    metalness: 0.05,
    side: THREE.DoubleSide
  });

  // 8. Moody Warm-Lit Luxury Furniture Showroom Backwall Wash (1024x512)
  const showroomWallTex = makeCanvasTex(1024, 512, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.0, '#181512');
    bg.addColorStop(0.28, '#2c251f');
    bg.addColorStop(0.74, '#3e3328');
    bg.addColorStop(1.0, '#1d1915');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    for (let x = 0; x < w; x += 256) {
      c.fillStyle = '#241a12';
      c.fillRect(x, 0, 48, h);
      for (let s = 4; s < 46; s += 9) {
        c.fillStyle = '#3b2b1d';
        c.fillRect(x + s, 0, 3, h);
      }
      const sp = c.createRadialGradient(x + 152, 95, 12, x + 152, 190, 148);
      sp.addColorStop(0.0, 'rgba(255, 224, 155, 0.92)');
      sp.addColorStop(0.45, 'rgba(180, 132, 76, 0.42)');
      sp.addColorStop(1.0, 'rgba(30, 24, 19, 0.0)');
      c.fillStyle = sp;
      c.fillRect(x + 48, 0, 208, h);

      c.fillStyle = '#12100e';
      c.fillRect(x + 100, 132, 104, 142);
      const art = c.createLinearGradient(x + 106, 138, x + 198, 268);
      art.addColorStop(0.0, '#d8c29d');
      art.addColorStop(0.5, '#8c663d');
      art.addColorStop(1.0, '#2b221a');
      c.fillStyle = art;
      c.fillRect(x + 106, 138, 92, 130);

      c.fillStyle = 'rgba(255, 214, 142, 0.45)';
      c.fillRect(x + 56, h - 22, 192, 6);
    }
  }, { repeatX: 2, repeatY: 1 });
  const showroomWallMat = new THREE.MeshStandardMaterial({
    map: showroomWallTex,
    emissive: '#ffdfae',
    emissiveMap: showroomWallTex,
    emissiveIntensity: 0.62,
    roughness: 0.54,
    metalness: 0.06,
    side: THREE.DoubleSide
  });

  // ==========================================================================
  // GEOMETRY HELPERS
  // ==========================================================================
  const tmpUp = new THREE.Vector3(0, 1, 0);
  const tmpDir = new THREE.Vector3();
  const tmpMid = new THREE.Vector3();
  const tmpQuat = new THREE.Quaternion();
  function addStrut(parent, p1, p2, radius, mat, radialSegs = 4) {
    tmpDir.subVectors(p2, p1);
    const len = tmpDir.length();
    if (len < 0.001) return null;
    tmpMid.addVectors(p1, p2).multiplyScalar(0.5);
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, len, radialSegs, 1, true), mat);
    mesh.position.set(tmpMid.x, tmpMid.y, tmpMid.z);
    tmpQuat.setFromUnitVectors(tmpUp, tmpDir.clone().normalize());
    mesh.quaternion.copy(tmpQuat);
    parent.add(mesh);
    return mesh;
  }

  function buildEllipseArcWall(rx, rz, yBot, yTop, deg0, deg1, segs, mat) {
    const pos = [];
    const norm = [];
    const uv = [];
    const indices = [];
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const a = ((deg0 + t * (deg1 - deg0)) * Math.PI) / 180;
      const x = ov.cx + Math.cos(a) * rx;
      const z = ov.cz + Math.sin(a) * rz;
      const nx = -Math.cos(a) / rx;
      const nz = -Math.sin(a) / rz;
      const nl = Math.hypot(nx, nz) || 1;
      pos.push(x, yBot, z, x, yTop, z);
      norm.push(nx / nl, 0, nz / nl, nx / nl, 0, nz / nl);
      uv.push(t, 0, t, 1);
    }
    for (let i = 0; i < segs; i++) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      indices.push(a, c, b, b, c, d);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(norm, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geo.setIndex(indices);
    return new THREE.Mesh(geo, mat);
  }

  function buildEllipseSectorFloor(rxIn, rzIn, rxOut, rzOut, y, deg0, deg1, segs, mat, faceDown = false) {
    const pos = [];
    const norm = [];
    const uv = [];
    const indices = [];
    const ny = faceDown ? -1 : 1;
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const a = ((deg0 + t * (deg1 - deg0)) * Math.PI) / 180;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      pos.push(ov.cx + ca * rxIn, y, ov.cz + sa * rzIn);
      pos.push(ov.cx + ca * rxOut, y, ov.cz + sa * rzOut);
      norm.push(0, ny, 0, 0, ny, 0);
      uv.push(t * 4, 0, t * 4, 1);
    }
    for (let i = 0; i < segs; i++) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      if (faceDown) indices.push(a, b, c, b, d, c);
      else indices.push(a, c, b, b, c, d);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(norm, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geo.setIndex(indices);
    return new THREE.Mesh(geo, mat);
  }

  // ==========================================================================
  // 1. CENTERED OVERHEAD DOME MAINTENANCE HOIST DRUM, OPEN RING TRUSS,
  //    YELLOW-BLACK PULLEY BLOCK, 4 TAUT CABLES & SKYLIGHT CATWALK (y >= 34.4m)
  // ==========================================================================
  {
    const hx = ov.cx;
    const hy = 37.8;
    const hz = ov.cz;

    const shroud = new THREE.Mesh(new THREE.CylinderGeometry(2.38, 2.35, 2.28, 18, 1, true), satinWhiteMat);
    shroud.position.set(hx, hy + 0.14, hz);
    staticStage.add(shroud);

    for (const ry of [hy + 1.28, hy - 1.00]) {
      const lip = new THREE.Mesh(new THREE.TorusGeometry(2.37, 0.058, 4, 14), brushedSteelMat);
      lip.rotation.set(Math.PI / 2, 0, 0);
      lip.position.set(hx, ry, hz);
      staticStage.add(lip);
    }

    const recessDisc = new THREE.Mesh(new THREE.CircleGeometry(2.30, 12), darkAnodizedMat);
    recessDisc.rotation.set(Math.PI / 2, 0, 0);
    recessDisc.position.set(hx, hy - 0.56, hz);
    staticStage.add(recessDisc);

    const ringUpper = new THREE.Mesh(new THREE.TorusGeometry(2.22, 0.052, 4, 12), satinWhiteMat);
    ringUpper.rotation.set(Math.PI / 2, 0, 0);
    ringUpper.position.set(hx, hy - 0.80, hz);
    const ringLower = new THREE.Mesh(new THREE.TorusGeometry(2.14, 0.054, 4, 12), satinWhiteMat);
    ringLower.rotation.set(Math.PI / 2, 0, 0);
    ringLower.position.set(hx, hy - 1.24, hz);
    const ringMid = new THREE.Mesh(new THREE.TorusGeometry(1.38, 0.044, 4, 10), brushedSteelMat);
    ringMid.rotation.set(Math.PI / 2, 0, 0);
    ringMid.position.set(hx, hy - 1.18, hz);
    const ringHub = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.052, 4, 8), darkAnodizedMat);
    ringHub.rotation.set(Math.PI / 2, 0, 0);
    ringHub.position.set(hx, hy - 1.16, hz);
    staticStage.add(ringUpper, ringLower, ringMid, ringHub);

    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const aNext = ((i + 1) / 8) * Math.PI * 2;
      const pTop = new THREE.Vector3(hx + Math.cos(a) * 2.22, hy - 0.80, hz + Math.sin(a) * 2.22);
      const pBot = new THREE.Vector3(hx + Math.cos(a) * 2.14, hy - 1.24, hz + Math.sin(a) * 2.14);
      const pHub = new THREE.Vector3(hx + Math.cos(a) * 0.76, hy - 1.16, hz + Math.sin(a) * 0.76);
      const pTopNext = new THREE.Vector3(hx + Math.cos(aNext) * 2.22, hy - 0.80, hz + Math.sin(aNext) * 2.22);
      addStrut(staticStage, pTop, pBot, 0.032, satinWhiteMat, 4);
      addStrut(staticStage, pBot, pHub, 0.032, satinWhiteMat, 4);
      if (i % 2 === 0) addStrut(staticStage, pBot, pTopNext, 0.026, darkAnodizedMat, 4);
    }

    const winchCasing = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.74, 0.92), winchTealMat);
    winchCasing.position.set(hx, hy - 1.42, hz);
    const winchGear = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.30, 1.02, 10), darkAnodizedMat);
    winchGear.rotation.set(0, 0, Math.PI / 2);
    winchGear.position.set(hx, hy - 1.50, hz);
    staticStage.add(winchCasing, winchGear);

    const cradleTopY = hy - 1.18; // 36.62
    const cradleMidY = hy - 2.65; // 35.15
    const cradleBotY = hy - 3.08; // 34.72
    const halfW = 0.94;
    const corners = [
      [-halfW, -halfW],
      [halfW, -halfW],
      [halfW, halfW],
      [-halfW, halfW]
    ];

    for (let i = 0; i < 4; i++) {
      const [cx0, cz0] = corners[i];
      const [cx1, cz1] = corners[(i + 1) % 4];
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.095, cradleTopY - cradleBotY, 0.095), satinWhiteMat);
      post.position.set(hx + cx0, (cradleTopY + cradleBotY) * 0.5, hz + cz0);
      staticStage.add(post);

      addStrut(
        staticStage,
        new THREE.Vector3(hx + cx0, cradleTopY - 0.45, hz + cz0),
        new THREE.Vector3(hx + cx0 * 1.52, cradleTopY, hz + cz0 * 1.52),
        0.030,
        darkAnodizedMat,
        4
      );
      addStrut(
        staticStage,
        new THREE.Vector3(hx + cx0, cradleMidY, hz + cz0),
        new THREE.Vector3(hx + cx1, cradleMidY, hz + cz1),
        0.038,
        satinWhiteMat,
        4
      );
      addStrut(
        staticStage,
        new THREE.Vector3(hx + cx0, cradleBotY, hz + cz0),
        new THREE.Vector3(hx + cx1, cradleBotY, hz + cz1),
        0.048,
        satinWhiteMat,
        4
      );
      addStrut(
        staticStage,
        new THREE.Vector3(hx + cx0, cradleBotY, hz + cz0),
        new THREE.Vector3(hx + (cx0 + cx1) * 0.5, cradleMidY, hz + (cz0 + cz1) * 0.5),
        0.025,
        darkAnodizedMat,
        4
      );
      addStrut(
        staticStage,
        new THREE.Vector3(hx + (cx0 + cx1) * 0.5, cradleMidY, hz + (cz0 + cz1) * 0.5),
        new THREE.Vector3(hx + cx1, cradleBotY, hz + cz1),
        0.025,
        darkAnodizedMat,
        4
      );
    }

    for (const sgn of [-1, 1]) {
      const outX = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.085, 0.085), satinWhiteMat);
      outX.position.set(hx, cradleBotY, hz + sgn * halfW);
      const outZ = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.085, 2.55), satinWhiteMat);
      outZ.position.set(hx + sgn * halfW, cradleBotY, hz);
      staticStage.add(outX, outZ);
    }

    const pulleyY = hy - 2.48; // 35.32
    for (const dx of [-0.14, 0.14]) {
      addStrut(
        staticStage,
        new THREE.Vector3(hx + dx, hy - 1.52, hz),
        new THREE.Vector3(hx + dx, pulleyY + 0.28, hz),
        0.018,
        darkSteelCableMat,
        4
      );
    }
    const pulleyBlock = new THREE.Mesh(new THREE.CylinderGeometry(0.40, 0.40, 0.30, 12), pulleyMat);
    pulleyBlock.rotation.set(Math.PI / 2, 0, 0);
    pulleyBlock.position.set(hx, pulleyY, hz);
    const pulleyClevis = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.24, 0.34), darkAnodizedMat);
    pulleyClevis.position.set(hx, pulleyY + 0.36, hz);
    const hookShank = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.28, 6, 1, true), darkAnodizedMat);
    hookShank.position.set(hx, pulleyY - 0.44, hz);
    const hookCurve = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.044, 5, 10, Math.PI * 1.4), darkAnodizedMat);
    hookCurve.position.set(hx, pulleyY - 0.64, hz);
    hookCurve.rotation.set(0, 0, Math.PI * 0.72);
    staticStage.add(pulleyBlock, pulleyClevis, hookShank, hookCurve);

    for (const deg of [38, 142, 218, 322]) {
      const a = (deg * Math.PI) / 180;
      const pStart = new THREE.Vector3(hx + Math.cos(a) * 2.36, hy + 0.96, hz + Math.sin(a) * 2.36);
      const pEnd = new THREE.Vector3(hx + Math.cos(a) * (ov.rx + 0.04), 41.22, hz + Math.sin(a) * (ov.rz + 0.04));
      addStrut(staticStage, pStart, pEnd, 0.048, darkSteelCableMat, 5);
      addStrut(staticStage, pStart.clone().lerp(pEnd, 0.14), pStart.clone().lerp(pEnd, 0.20), 0.072, brushedSteelMat, 5);
    }

    const domeBaseY = 41.2;
    const domeH = 5.25;
    const veilGeo = new THREE.SphereGeometry(1, 16, 6, 0, Math.PI * 2, 0, Math.PI * 0.49);
    const veilMesh = new THREE.Mesh(veilGeo, domeDaylightVeilMat);
    veilMesh.scale.set(ov.rx + 0.15, domeH - 0.08, ov.rz + 0.15);
    veilMesh.position.set(ov.cx, domeBaseY + 0.05, ov.cz);
    staticStage.add(veilMesh);

    for (const phi of [0.34, 0.72]) {
      const rScale = Math.cos(phi);
      const ry = domeBaseY + Math.sin(phi) * domeH;
      const segs = 16;
      for (let i = 0; i < segs; i++) {
        const a1 = (i / segs) * Math.PI * 2;
        const a2 = ((i + 1) / segs) * Math.PI * 2;
        const p1 = new THREE.Vector3(ov.cx + Math.cos(a1) * (ov.rx + 0.26) * rScale, ry, ov.cz + Math.sin(a1) * (ov.rz + 0.26) * rScale);
        const p2 = new THREE.Vector3(ov.cx + Math.cos(a2) * (ov.rx + 0.26) * rScale, ry, ov.cz + Math.sin(a2) * (ov.rz + 0.26) * rScale);
        addStrut(staticStage, p1, p2, 0.072, brushedSteelMat, 4);
      }
    }

    const cwStart = new THREE.Vector3(124.8, 41.25, -6.3);
    const cwEnd = new THREE.Vector3(135.2, 43.55, -1.6);
    const cwDir = new THREE.Vector3().subVectors(cwEnd, cwStart).normalize();
    const cwSide = new THREE.Vector3(-cwDir.z, 0, cwDir.x).normalize().multiplyScalar(0.56);
    for (const sgn of [-1, 1]) {
      const off = cwSide.clone().multiplyScalar(sgn);
      addStrut(staticStage, cwStart.clone().add(off), cwEnd.clone().add(off), 0.085, catwalkGreyMat, 4);
      const lowOff = off.clone().add(new THREE.Vector3(0, -0.26, 0));
      addStrut(staticStage, cwStart.clone().add(lowOff), cwEnd.clone().add(lowOff), 0.044, darkAnodizedMat, 4);
    }
    for (let r = 0; r <= 10; r++) {
      const pt = cwStart.clone().lerp(cwEnd, r / 10);
      addStrut(staticStage, pt.clone().sub(cwSide), pt.clone().add(cwSide), 0.048, catwalkGreyMat, 4);
    }
  }

  // ==========================================================================
  // 2. 5F `stanzo` GLAZED CLERESTORY GALLERY TIER (y = 36.80..40.50)
  //    Strictly tucked INSIDE existing ovalDomeGrp glass (rx = ov.rx - 0.18 ..
  //    ov.rx - 0.04, rz = ov.rz - 0.18 .. ov.rz - 0.04) -> strictly inside the
  //    non-walkable open Oval void (ovE < 0.99 -> LITERALLY 0 UR WALKWAY CELLS!)
  // ==========================================================================
  {
    const rxBack = ov.rx - 0.04;
    const rzBack = ov.rz - 0.04;
    const rxGlass = ov.rx - 0.14;
    const rzGlass = ov.rz - 0.14;
    const rxSign = ov.rx - 0.18;
    const rzSign = ov.rz - 0.18;

    const wings5F = [
      { d0: 192, d1: 236, isLeft: true },
      { d0: 304, d1: 344, isLeft: false }
    ];
    for (const w of wings5F) {
      const back5F = buildEllipseArcWall(
        rxBack,
        rzBack,
        36.82,
        40.50,
        w.d0,
        w.d1,
        12,
        w.isLeft ? gallery5FLeftMat : gallery5FRightMat
      );
      const mulCount = 6;
      for (let m = 0; m <= mulCount; m++) {
        const deg = w.d0 + (m / mulCount) * (w.d1 - w.d0);
        if (w.isLeft && deg > 195 && deg < 223) continue;
        const a = (deg * Math.PI) / 180;
        const mx = ov.cx + Math.cos(a) * rxGlass;
        const mz = ov.cz + Math.sin(a) * rzGlass;
        const mul = new THREE.Mesh(new THREE.BoxGeometry(0.07, 3.68, 0.08), darkAnodizedMat);
        mul.position.set(mx, 38.66, mz);
        mul.rotation.set(0, Math.atan2(-Math.sin(a) * ov.rx, Math.cos(a) * ov.rz), 0);
        staticStage.add(mul);
      }
      const transom = buildEllipseArcWall(rxGlass, rzGlass, 39.38, 39.46, w.d0, w.d1, 10, darkAnodizedMat);
      staticStage.add(back5F, transom);
    }

    // NW 5F HERO: Razor-Sharp Glowing Pure-White Lowercase "s t a n z o" Block Letters!
    const stanzoLeftArc = buildEllipseArcWall(rxSign, rzSign, 37.08, 39.06, 194, 224, 10, stanzoHeaderMat);
    staticStage.add(stanzoLeftArc);

    // NE 5F HERO: Crisp Upright Vertical Matte-Black "stanzo" Banner dead-center between mullions (320.6°)!
    {
      const a = (320.6 * Math.PI) / 180;
      const bx = ov.cx + Math.cos(a) * rxSign;
      const bz = ov.cz + Math.sin(a) * rzSign;
      const banner = new THREE.Mesh(new THREE.PlaneGeometry(1.74, 3.58), stanzoVertMat);
      banner.position.set(bx, 38.66, bz);
      banner.lookAt(ov.cx, 38.66, ov.cz);
      staticStage.add(banner);
    }
  }

  // ==========================================================================
  // 3. DEEPENED 3F & 4F DARK-CHARCOAL COFFERED CEILING SOFFITS + OVERHEAD
  //    CURVED GLAZED TRANSOM VALANCES (`y >= floorY + 3.45m` -> FULL 3.45m
  //    WALKING HEADROOM UNDERNEATH, ZERO CORRIDOR OBSTRUCTION!)
  //    Eliminates the empty tan 4F ceiling void & restores glowing `CELLINI`
  //    + `XZQT` upper gallery presence in POV-31 with ZERO walkway blockage!
  // ==========================================================================
  {
    const globeGeo = new THREE.SphereGeometry(0.22, 8, 6);
    const tierOverheadDefs = [
      { yFloor: Y3F, isCellini: false },
      { yFloor: Y4F, isCellini: true }
    ];
    const galleryArcs = [
      { d0: 192, d1: 236, side: 'NW' },
      { d0: 304, d1: 344, side: 'NE' }
    ];

    for (const td of tierOverheadDefs) {
      const yCeil = td.yFloor + 5.12;
      const yValBot = td.yFloor + 3.52; // Strictly 3.52m above walking slab -> ZERO torso blockage!
      const yValTop = yCeil - 0.02;

      // Deep shadowed dark-charcoal architectural coffered ceiling soffit covering North NW & NE arcs
      // (Stops cleanly outside oval-rim escalator band 236..304° so zero escalator clipping!)
      for (const arc of galleryArcs) {
        const soffitRing = buildEllipseSectorFloor(
          ov.rx + 0.14,
          ov.rz + 0.14,
          ov.rx + 9.2,
          ov.rz + 8.8,
          yCeil,
          arc.d0,
          arc.d1,
          12,
          darkSoffitMat,
          true
        );
        staticStage.add(soffitRing);

        // Dark recessed drip reveal along inner balcony fascia edge
        const drip = buildEllipseArcWall(ov.rx + 0.08, ov.rz + 0.08, yCeil - 0.12, yCeil, arc.d0, arc.d1, 12, soffitShadowMat);
        staticStage.add(drip);

        // Sleek overhead dark-anodized glazed gallery transom valance (y = yFloor + 3.52 .. +5.10, rx = ov.rx + 1.85)
        const valRx = ov.rx + 1.85;
        const valRz = ov.rz + 1.85;
        const valGlass = buildEllipseArcWall(valRx, valRz, yValBot, yValTop, arc.d0, arc.d1, 10, showroomGlassMat);
        const valBotRail = buildEllipseArcWall(valRx - 0.02, valRz - 0.02, yValBot, yValBot + 0.09, arc.d0, arc.d1, 10, darkAnodizedMat);
        const valTopRail = buildEllipseArcWall(valRx - 0.02, valRz - 0.02, yValTop - 0.09, yValTop, arc.d0, arc.d1, 10, darkAnodizedMat);
        staticStage.add(valGlass, valBotRail, valTopRail);

        const mulN = 6;
        const bayCenter = (idx) => arc.d0 + ((idx + 0.5) / mulN) * (arc.d1 - arc.d0);
        for (let m = 0; m <= mulN; m++) {
          const a = ((arc.d0 + (m / mulN) * (arc.d1 - arc.d0)) * Math.PI) / 180;
          const mx = ov.cx + Math.cos(a) * (valRx - 0.02);
          const mz = ov.cz + Math.sin(a) * (valRz - 0.02);
          const mul = new THREE.Mesh(new THREE.BoxGeometry(0.08, yValTop - yValBot, 0.10), darkAnodizedMat);
          mul.position.set(mx, (yValBot + yValTop) * 0.5, mz);
          mul.rotation.set(0, Math.atan2(-Math.sin(a) * valRx, Math.cos(a) * valRz), 0);
          staticStage.add(mul);
        }

        // Warm glowing designer pendant globes & overhead ceiling spotlight discs inside gallery soffit
        for (let dl = 0; dl < 5; dl++) {
          const a = (bayCenter(dl) * Math.PI) / 180;
          const gx = ov.cx + Math.cos(a) * (valRx + 1.6);
          const gz = ov.cz + Math.sin(a) * (valRz + 1.6);
          const globe = new THREE.Mesh(globeGeo, warmDownlightMat);
          globe.position.set(gx, td.yFloor + 3.92, gz);
          const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 1.15, 4, 1, true), darkAnodizedMat);
          cord.position.set(gx, td.yFloor + 4.52, gz);
          staticStage.add(globe, cord);
        }

        // Crisp overhead backlit showroom brand plaques centered cleanly between mullions!
        if (td.isCellini) {
          const bayIdxs = arc.side === 'NW' ? [2] : [1, 4];
          for (const bi of bayIdxs) {
            const a = (bayCenter(bi) * Math.PI) / 180;
            const sx = ov.cx + Math.cos(a) * (valRx - 0.06);
            const sz = ov.cz + Math.sin(a) * (valRz - 0.06);
            const plaque = new THREE.Mesh(new THREE.PlaneGeometry(3.40, 0.80), celliniMat);
            plaque.position.set(sx, td.yFloor + 4.32, sz);
            plaque.lookAt(ov.cx, td.yFloor + 4.32, ov.cz);
            staticStage.add(plaque);
          }
        } else {
          const bayIdxs = arc.side === 'NW' ? [3] : [2];
          for (const bi of bayIdxs) {
            const a = (bayCenter(bi) * Math.PI) / 180;
            const sx = ov.cx + Math.cos(a) * (valRx - 0.06);
            const sz = ov.cz + Math.sin(a) * (valRz - 0.06);
            const plaque = new THREE.Mesh(new THREE.PlaneGeometry(2.65, 0.78), xzqtPlaqueMat);
            plaque.position.set(sx, td.yFloor + 4.30, sz);
            plaque.lookAt(ov.cx, td.yFloor + 4.30, ov.cz);
            staticStage.add(plaque);
          }
        }
      }

      // Soft warm ceiling cove over center escalator bay (236..304°, strictly overhead y = yCeil)
      const centerSoffit = buildEllipseSectorFloor(
        ov.rx + 0.14,
        ov.rz + 0.14,
        ov.rx + 2.8,
        ov.rz + 2.6,
        yCeil,
        236,
        304,
        8,
        landingGlowMat,
        true
      );
      staticStage.add(centerSoffit);
    }
  }

  // ==========================================================================
  // 4. CLEAN VERTICAL DARK-FLUTED LED COLUMN WRAPS ON REAL OVAL COLUMNS (4F)
  //    Strictly concentric with all 8 real collided Oval perimeter columns!
  // ==========================================================================
  {
    const slimFluteGeo = new THREE.BoxGeometry(0.026, 4.78, 0.052);
    const coreGeo = new THREE.CylinderGeometry(0.595, 0.595, 4.92, 12, 1, true);
    const ringGeo = new THREE.CylinderGeometry(0.625, 0.625, 0.048, 12, 1, true);

    for (let i = 0; i < 10; i++) {
      const a = ((i + 0.5) / 10) * Math.PI * 2;
      if (Math.abs(Math.sin(a)) < 0.28) continue;
      if (Math.abs(Math.sin(a)) < 0.36 && Math.cos(a) > 0) continue;
      const cx = ov.cx + Math.cos(a) * 20.4;
      const cz = ov.cz + Math.sin(a) * 13.7;

      const core = new THREE.Mesh(coreGeo, colFluteCoreMat);
      core.position.set(cx, Y4F + 2.52, cz);
      staticStage.add(core);

      for (const dy of [0.46, 1.54, 2.62, 3.70, 4.78]) {
        const ring = new THREE.Mesh(ringGeo, brushedSteelMat);
        ring.position.set(cx, Y4F + dy, cz);
        staticStage.add(ring);
      }

      const fluteCount = 12;
      for (let r = 0; r < fluteCount; r++) {
        const ra = (r / fluteCount) * Math.PI * 2;
        const flute = new THREE.Mesh(slimFluteGeo, colLedFluteMat);
        flute.position.set(cx + Math.cos(ra) * 0.610, Y4F + 2.52, cz + Math.sin(ra) * 0.610);
        flute.rotation.set(0, -ra, 0);
        staticStage.add(flute);
      }
    }
  }

  // ==========================================================================
  // 5. STRICTLY FLUSH PERIMETER-RECESSED LUXURY FURNITURE SHOWROOMS (r >= 23.5m)
  //    Every mesh sits strictly at |z| >= 22.60 (North/South, clear of
  //    x=132.4..143.6 oval-rim escalators!) or x >= 172.20 (East) -> ZERO
  //    walkway cells across all 7 floors, complete w/ sculpted 3D furniture!
  // ==========================================================================
  function addRecessedFurnitureVignette(x, yFloor, z, rotY, variant = 0) {
    const fg = new THREE.Group();
    fg.position.set(x, yFloor, z);
    fg.rotation.set(0, rotY, 0);

    const plinth = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.36, 1.7), walnutFloorMat);
    plinth.position.set(0, 0.18, 0);
    fg.add(plinth);
    const py = 0.36;

    const sofaMat = variant === 0 ? sofaCognacMat : variant === 1 ? sofaCreamMat : sofaCharcoalMat;
    const base = new THREE.Mesh(new THREE.BoxGeometry(2.48, 0.40, 0.84), sofaMat);
    base.position.set(0, py + 0.20, -0.26);
    const back = new THREE.Mesh(new THREE.BoxGeometry(2.48, 0.70, 0.22), sofaMat);
    back.position.set(0, py + 0.68, -0.58);
    const cTop = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.08, 0.56), marbleTopMat);
    cTop.position.set(0.12, py + 0.42, 0.44);
    const cBase = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.36, 0.38), brushedBrassMat);
    cBase.position.set(0.12, py + 0.20, 0.44);
    const lPole = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.032, 1.95, 4, 1, true), brushedBrassMat);
    lPole.position.set(1.36, py + 0.98, -0.24);
    const lShade = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.32, 0.38, 6, 1, true), warmDownlightMat);
    lShade.position.set(1.36, py + 2.02, -0.24);
    fg.add(base, back, cTop, cBase, lPole, lShade);
    staticStage.add(fg);
  }

  function addFlushNorthSouthBay({ yFloor, xMin, xMax, side, plaqueMat, bannerMat = null, withFurniture = true }) {
    const w = xMax - xMin;
    const cx = (xMin + xMax) * 0.5;
    const sgn = side === 'N' ? -1 : 1;
    const zFront = sgn * 22.64;
    const zBack = sgn * 24.85;
    const h = 5.05;
    const faceRotY = side === 'N' ? 0 : Math.PI;

    const back = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.2, h - 0.2), showroomWallMat);
    back.position.set(cx, yFloor + h * 0.5, zBack);
    back.rotation.set(0, faceRotY, 0);
    staticStage.add(back);

    const glass = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.1, h - 0.15), showroomGlassMat);
    glass.position.set(cx, yFloor + h * 0.5, zFront + sgn * 0.06);
    glass.rotation.set(0, faceRotY, 0);
    staticStage.add(glass);

    const header = new THREE.Mesh(new THREE.BoxGeometry(w, 0.92, 0.22), darkAnodizedMat);
    header.position.set(cx, yFloor + h - 0.46, zFront + sgn * 0.11);
    const botSill = new THREE.Mesh(new THREE.BoxGeometry(w, 0.14, 0.20), darkAnodizedMat);
    botSill.position.set(cx, yFloor + 0.07, zFront + sgn * 0.10);
    staticStage.add(header, botSill);

    const bays = Math.max(2, Math.round(w / 4.4));
    for (let m = 0; m <= bays; m++) {
      const mx = xMin + (m / bays) * w;
      const mul = new THREE.Mesh(new THREE.BoxGeometry(0.09, h, 0.14), darkAnodizedMat);
      mul.position.set(mx, yFloor + h * 0.5, zFront + sgn * 0.07);
      staticStage.add(mul);
    }

    if (plaqueMat) {
      const plaqueW = Math.min(4.8, w * 0.48);
      const plaque = new THREE.Mesh(new THREE.PlaneGeometry(plaqueW, 0.80), plaqueMat);
      plaque.position.set(cx, yFloor + h - 0.46, zFront - sgn * 0.015);
      plaque.rotation.set(0, faceRotY, 0);
      staticStage.add(plaque);
    }

    if (bannerMat && w >= 10.0) {
      const bx = xMin + ((Math.floor(bays * 0.5) + 0.5) / bays) * w;
      const banner = new THREE.Mesh(new THREE.PlaneGeometry(1.75, 3.45), bannerMat);
      banner.position.set(bx, yFloor + 2.15, zFront + sgn * 0.24);
      banner.rotation.set(0, faceRotY, 0);
      staticStage.add(banner);
    }

    if (withFurniture) {
      const vigCount = w >= 20 ? 2 : 1;
      for (let v = 0; v < vigCount; v++) {
        const vx = xMin + ((v + 0.5) / vigCount) * w;
        addRecessedFurnitureVignette(vx, yFloor, zFront + sgn * 1.15, faceRotY, (v + (yFloor > 28 ? 1 : 0)) % 3);
      }
    }
  }

  function addFlushEastBay({ yFloor, zMin, zMax, plaqueMat, bannerMat = null }) {
    const w = zMax - zMin;
    const cz = (zMin + zMax) * 0.5;
    const xFront = 172.22; // strictly behind walkXMax = 172.0 (r >= 34.2m!)
    const xBack = 174.45;
    const h = 5.05;

    const back = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.2, h - 0.2), showroomWallMat);
    back.position.set(xBack, yFloor + h * 0.5, cz);
    back.rotation.set(0, -Math.PI / 2, 0);
    staticStage.add(back);

    const glass = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.1, h - 0.15), showroomGlassMat);
    glass.position.set(xFront + 0.06, yFloor + h * 0.5, cz);
    glass.rotation.set(0, -Math.PI / 2, 0);
    staticStage.add(glass);

    const header = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.92, w), darkAnodizedMat);
    header.position.set(xFront + 0.11, yFloor + h - 0.46, cz);
    const botSill = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.14, w), darkAnodizedMat);
    botSill.position.set(xFront + 0.10, yFloor + 0.07, cz);
    staticStage.add(header, botSill);

    const bays = Math.max(4, Math.round(w / 4.8));
    for (let m = 0; m <= bays; m++) {
      const mz = zMin + (m / bays) * w;
      const mul = new THREE.Mesh(new THREE.BoxGeometry(0.14, h, 0.09), darkAnodizedMat);
      mul.position.set(xFront + 0.07, yFloor + h * 0.5, mz);
      staticStage.add(mul);
    }

    if (plaqueMat) {
      for (const pz of [cz - w * 0.24, cz + w * 0.24]) {
        const plaque = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 0.84), plaqueMat);
        plaque.position.set(xFront - 0.015, yFloor + h - 0.46, pz);
        plaque.rotation.set(0, -Math.PI / 2, 0);
        staticStage.add(plaque);
      }
    }

    if (bannerMat) {
      for (const bz of [cz - 6.8, cz + 6.8]) {
        const banner = new THREE.Mesh(new THREE.PlaneGeometry(1.75, 3.45), bannerMat);
        banner.position.set(xFront + 0.24, yFloor + 2.15, bz);
        banner.rotation.set(0, -Math.PI / 2, 0);
        staticStage.add(banner);
      }
    }

    for (const [vz, vIdx] of [[-12.0, 0], [0.0, 1], [12.0, 2]]) {
      addRecessedFurnitureVignette(xFront + 1.15, yFloor, vz, -Math.PI / 2, vIdx);
    }
  }

  // 5A. 3F OV301 XZQT Italian Designer Living (North left/right, East flagship & South right)
  addFlushNorthSouthBay({ yFloor: Y3F, xMin: 117.5, xMax: 131.5, side: 'N', plaqueMat: xzqtPlaqueMat, bannerMat: xzqtSaleMat });
  addFlushNorthSouthBay({ yFloor: Y3F, xMin: 144.5, xMax: 171.2, side: 'N', plaqueMat: xzqtPlaqueMat, bannerMat: xzqtSaleMat });
  addFlushEastBay({ yFloor: Y3F, zMin: -20.5, zMax: 20.5, plaqueMat: xzqtPlaqueMat, bannerMat: xzqtSaleMat });
  addFlushNorthSouthBay({ yFloor: Y3F, xMin: 144.5, xMax: 171.2, side: 'S', plaqueMat: xzqtPlaqueMat, bannerMat: xzqtSaleMat });

  // 5B. 4F OV401 CELLINI Contemporary Living (North left/right bays, r >= 23.5m!)
  addFlushNorthSouthBay({ yFloor: Y4F, xMin: 120.8, xMax: 131.5, side: 'N', plaqueMat: celliniMat });
  addFlushNorthSouthBay({ yFloor: Y4F, xMin: 144.5, xMax: 171.2, side: 'N', plaqueMat: celliniMat });

  // 5C. 4F–5F OV501 stanzo Collection (East Oval perimeter bay, r >= 34.2m!)
  addFlushEastBay({ yFloor: Y4F, zMin: -20.5, zMax: 20.5, plaqueMat: stanzoHeaderMat, bannerMat: stanzoVertMat });

  // ==========================================================================
  // INTERNAL PURE-THREE STATIC GEOMETRY BATCHER (~20 draw calls, <10k tris!)
  // ==========================================================================
  staticStage.updateMatrixWorld(true);
  const matBuckets = new Map();
  const tmpPos = new THREE.Vector3();
  const tmpNorm = new THREE.Vector3();
  const tmpNormMat = new THREE.Matrix3();

  staticStage.traverse((node) => {
    if (!node.isMesh || !node.geometry || !node.material || Array.isArray(node.material)) return;
    const src = node.geometry;
    const posAttr = src.attributes.position;
    if (!posAttr) return;

    const g = src.index ? src.toNonIndexed() : src;
    const pA = g.attributes.position;
    if (!g.attributes.normal) g.computeVertexNormals();
    const nA = g.attributes.normal;
    const uA = g.attributes.uv;
    const count = pA.count;

    const key = node.material.uuid;
    let bucket = matBuckets.get(key);
    if (!bucket) {
      bucket = { material: node.material, pos: [], norm: [], uv: [] };
      matBuckets.set(key, bucket);
    }

    const mw = node.matrixWorld;
    tmpNormMat.getNormalMatrix(mw);

    for (let i = 0; i < count; i++) {
      tmpPos.fromBufferAttribute(pA, i).applyMatrix4(mw);
      bucket.pos.push(tmpPos.x, tmpPos.y, tmpPos.z);

      tmpNorm.fromBufferAttribute(nA, i).applyMatrix3(tmpNormMat).normalize();
      bucket.norm.push(tmpNorm.x, tmpNorm.y, tmpNorm.z);

      if (uA) {
        bucket.uv.push(uA.getX(i), uA.getY(i));
      } else {
        bucket.uv.push(0, 0);
      }
    }

    if (g !== src) g.dispose();
  });

  for (const bucket of matBuckets.values()) {
    if (bucket.pos.length === 0) continue;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(bucket.pos, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(bucket.norm, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(bucket.uv, 2));
    geo.computeBoundingBox();
    geo.computeBoundingSphere();
    const merged = new THREE.Mesh(geo, bucket.material);
    merged.castShadow = false;
    merged.receiveShadow = false;
    merged.userData.noMerge = true;
    if (bucket.material.transparent) {
      merged.renderOrder = bucket.material.map ? 1 : 2;
    }
    cathedralGrp.add(merged);
  }

  group.add(cathedralGrp);

  return { group };
}
