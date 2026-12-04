// ============================================================================
// POV-31 HERO BUILDER — 2F–5F THE OVAL CATHEDRAL
// Dome Maintenance Hoist, Skylight Trusses, Crisscrossing Escalators,
// 2F Diamond Ceiling + HONOR / REMAX / POP MART, 3F XZQT + SALE Banners,
// 4F CELLINI & 5F stanzo Multi-Storey Glazed Showrooms
// Locked Camera: floor 3 (2F), (132.0, 19.68, 14.2), yaw -0.18, pitch +0.36
// ============================================================================

export function build(ctx) {
  const { THREE, group, FLOORS } = ctx;
  const ov = (ctx.BOUNDS && ctx.BOUNDS.ovalVoid) || { cx: 138.0, cz: 0.0, rx: 19.5, rz: 12.8 };

  const Y2F = FLOORS && FLOORS[3] ? FLOORS[3].y : 18.0;
  const Y3F = FLOORS && FLOORS[4] ? FLOORS[4].y : 24.0;
  const Y4F = FLOORS && FLOORS[5] ? FLOORS[5].y : 30.0;
  const Y5F = FLOORS && FLOORS[6] ? FLOORS[6].y : 36.0;

  // Root multi-floor cathedral group: marked noMerge so 4F/5F/Hoist/Dome remain 100% visible
  // when viewing from Floor 3 (2F) (index.js floorWingCells culls |fIdx - floorIdx| > 1).
  // Static geometry inside is internally batched by material for ultra-low draw calls!
  const cathedralGrp = new THREE.Group();
  cathedralGrp.name = 'POV31_OvalCathedralHero';
  cathedralGrp.userData.noMerge = true;

  // Staging group whose static meshes are merged by material into cathedralGrp at end of build
  const staticStage = new THREE.Group();

  // ==========================================================================
  // PROCEDURAL CANVAS2D TEXTURE HELPER (Always willReadFrequently: true)
  // ==========================================================================
  function makeCanvasTex(w, h, drawFn, { repeatX = 1, repeatY = 1, srgb = true } = {}) {
    if (typeof document === 'undefined') return null;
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
  // SHARED PBR MATERIALS
  // ==========================================================================
  const satinWhiteMat = new THREE.MeshStandardMaterial({
    color: '#f3f4f6',
    roughness: 0.34,
    metalness: 0.08
  });
  const brightPlasterMat = new THREE.MeshStandardMaterial({
    color: '#f8f8f6',
    emissive: '#f5f3ec',
    emissiveIntensity: 0.24,
    roughness: 0.42,
    metalness: 0.04,
    side: THREE.DoubleSide
  });
  const warmGreyCeilMat = new THREE.MeshStandardMaterial({
    color: '#8f949c',
    roughness: 0.68,
    metalness: 0.05,
    side: THREE.DoubleSide
  });
  const darkAnodizedMat = new THREE.MeshStandardMaterial({
    color: '#1b1f26',
    roughness: 0.36,
    metalness: 0.68
  });
  const charcoalColCoreMat = new THREE.MeshStandardMaterial({
    color: '#161a22',
    roughness: 0.40,
    metalness: 0.48
  });
  const darkSteelCableMat = new THREE.MeshStandardMaterial({
    color: '#1f242c',
    roughness: 0.32,
    metalness: 0.82
  });
  const brushedSteelMat = new THREE.MeshStandardMaterial({
    color: '#b8c1cc',
    roughness: 0.26,
    metalness: 0.82
  });
  const gunmetalCladMat = new THREE.MeshStandardMaterial({
    color: '#5c6470',
    roughness: 0.30,
    metalness: 0.78
  });
  const catwalkGreyMat = new THREE.MeshStandardMaterial({
    color: '#6b7280',
    roughness: 0.46,
    metalness: 0.62
  });
  const winchTealMat = new THREE.MeshStandardMaterial({
    color: '#164e3f',
    roughness: 0.38,
    metalness: 0.55
  });
  const brushedBrassMat = new THREE.MeshStandardMaterial({
    color: '#d4af52',
    roughness: 0.26,
    metalness: 0.84
  });
  const rubberHandrailMat = new THREE.MeshStandardMaterial({
    color: '#13161b',
    roughness: 0.28,
    metalness: 0.16
  });
  const showroomGlassMat = new THREE.MeshStandardMaterial({
    color: '#d6eaf5',
    roughness: 0.10,
    metalness: 0.18,
    transparent: true,
    opacity: 0.17,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const escGlassMat = new THREE.MeshStandardMaterial({
    color: '#dff2f8',
    roughness: 0.08,
    metalness: 0.14,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const domeDaylightVeilMat = new THREE.MeshStandardMaterial({
    color: '#eef6fc',
    emissive: '#e4f0fa',
    emissiveIntensity: 0.62,
    roughness: 0.25,
    metalness: 0.05,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const whiteLedBloomMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#fffef8',
    emissiveIntensity: 1.48,
    roughness: 0.18,
    metalness: 0.0
  });
  const warmDownlightMat = new THREE.MeshStandardMaterial({
    color: '#fff8e1',
    emissive: '#ffe9b8',
    emissiveIntensity: 1.38,
    roughness: 0.20,
    metalness: 0.0,
    side: THREE.DoubleSide
  });
  const landingGlowMat = new THREE.MeshStandardMaterial({
    color: '#fffdf7',
    emissive: '#fff8e8',
    emissiveIntensity: 1.25,
    roughness: 0.22,
    metalness: 0.0,
    side: THREE.DoubleSide
  });
  const hotPinkMat = new THREE.MeshStandardMaterial({
    color: '#ec1878',
    emissive: '#ec1878',
    emissiveIntensity: 1.12,
    roughness: 0.26,
    metalness: 0.08
  });
  const popYellowMat = new THREE.MeshStandardMaterial({
    color: '#fde047',
    emissive: '#facc15',
    emissiveIntensity: 0.72,
    roughness: 0.30,
    metalness: 0.04
  });
  const honorWhiteMat = new THREE.MeshStandardMaterial({
    color: '#f4f7fb',
    emissive: '#dbeafe',
    emissiveIntensity: 0.42,
    roughness: 0.24,
    metalness: 0.14
  });

  // Showroom interior furniture PBR materials
  const walnutFloorMat = new THREE.MeshStandardMaterial({ color: '#7a593c', roughness: 0.48, metalness: 0.04 });
  const travertineFloorMat = new THREE.MeshStandardMaterial({ color: '#ded5c7', roughness: 0.42, metalness: 0.04 });
  const sofaCognacMat = new THREE.MeshStandardMaterial({ color: '#9a522a', roughness: 0.56, metalness: 0.05 });
  const sofaCreamMat = new THREE.MeshStandardMaterial({ color: '#ede7dc', roughness: 0.72, metalness: 0.02 });
  const sofaCharcoalMat = new THREE.MeshStandardMaterial({ color: '#2f3540', roughness: 0.68, metalness: 0.04 });
  const sofaTaupeMat = new THREE.MeshStandardMaterial({ color: '#8f8375', roughness: 0.66, metalness: 0.04 });
  const rugDarkMat = new THREE.MeshStandardMaterial({ color: '#454340', roughness: 0.92, metalness: 0.0 });
  const marbleTopMat = new THREE.MeshStandardMaterial({ color: '#f3efe8', roughness: 0.24, metalness: 0.06 });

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

  // 2. Iconic Black & Yellow WINDLAB Escalator Side Wrap (1024x256)
  const windlabTex = makeCanvasTex(1024, 256, (c, w, h) => {
    c.fillStyle = '#14171c';
    c.fillRect(0, 0, w, h);

    const yg = c.createLinearGradient(w * 0.36, 0, w * 0.96, h);
    yg.addColorStop(0, '#a38912');
    yg.addColorStop(0.32, '#eab308');
    yg.addColorStop(0.68, '#facc15');
    yg.addColorStop(1, '#4b5563');
    c.fillStyle = yg;
    c.beginPath();
    c.moveTo(w * 0.34, h);
    c.lineTo(w * 0.48, 0);
    c.lineTo(w * 0.88, 0);
    c.lineTo(w * 0.76, h);
    c.closePath();
    c.fill();

    c.fillStyle = '#272c35';
    c.fillRect(0, 0, w, 16);
    c.fillRect(0, h - 16, w, 16);

    c.strokeStyle = '#f8fafc';
    c.lineWidth = 8;
    c.beginPath();
    c.arc(82, h * 0.5, 42, 0, Math.PI * 2);
    c.stroke();
    c.strokeStyle = '#facc15';
    c.lineWidth = 5;
    c.beginPath();
    c.arc(82, h * 0.5, 24, 0.4, Math.PI * 1.7);
    c.stroke();

    c.fillStyle = '#ffffff';
    c.textAlign = 'left';
    c.textBaseline = 'middle';
    c.font = '900 54px "Montserrat", "Segoe UI", Arial, sans-serif';
    c.fillText('WINDLAB', 142, h * 0.48);
    c.fillStyle = '#d1d5db';
    c.font = '700 20px "Montserrat", Arial, sans-serif';
    c.fillText('INDOOR SKYDIVING', 146, h * 0.76);

    c.fillStyle = '#111827';
    c.font = '900 76px "Montserrat", "Arial Black", sans-serif';
    c.fillText('FLY', w * 0.50, h * 0.50);

    c.fillStyle = '#1f2937';
    c.font = '800 30px "Montserrat", Arial, sans-serif';
    c.fillText('SECOND FLOOR', w * 0.66, h * 0.38);
    c.fillStyle = '#ffffff';
    c.font = '700 26px "Montserrat", Arial, sans-serif';
    c.fillText('1 UTAMA E  »', w * 0.66, h * 0.66);
  });
  const windlabMat = new THREE.MeshStandardMaterial({
    map: windlabTex,
    emissive: '#ffffff',
    emissiveMap: windlabTex,
    emissiveIntensity: 0.28,
    roughness: 0.30,
    metalness: 0.16
  });

  // 3. Lower 1F->2F Green Oval Escalator Side Wrap (512x128)
  const lowerGreenEscTex = makeCanvasTex(512, 128, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0, '#14532d');
    g.addColorStop(0.5, '#2e7d32');
    g.addColorStop(1, '#1b4332');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#bef264';
    c.fillRect(0, 0, w, 6);
    c.fillRect(0, h - 6, w, 6);
    c.fillStyle = '#ffffff';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '800 28px "Montserrat", Arial, sans-serif';
    c.fillText('THE OVAL  •  RAINFOREST  ↑  2F', w * 0.5, h * 0.52);
  });
  const lowerGreenEscMat = new THREE.MeshStandardMaterial({
    map: lowerGreenEscTex,
    emissive: '#14532d',
    emissiveIntensity: 0.22,
    roughness: 0.34,
    metalness: 0.12
  });

  // 4. Illuminated White-Slatted Ribbed Escalator Underside Soffit (512x256)
  const escSlatTex = makeCanvasTex(512, 256, (c, w, h) => {
    c.fillStyle = '#eef2f6';
    c.fillRect(0, 0, w, h);
    const step = 20;
    for (let x = 0; x < w; x += step) {
      c.fillStyle = '#ffffff';
      c.fillRect(x, 16, step - 6, h - 32);
      c.fillStyle = '#7c8796';
      c.fillRect(x + step - 6, 16, 4, h - 32);
      c.fillStyle = '#334155';
      c.fillRect(x + step - 2, 16, 2, h - 32);
    }
    c.fillStyle = '#ffffff';
    c.fillRect(0, 0, w, 14);
    c.fillRect(0, h - 14, w, 14);
  }, { repeatX: 5, repeatY: 1 });
  const escSlatMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    map: escSlatTex,
    emissive: '#fffcf5',
    emissiveMap: escSlatTex,
    emissiveIntensity: 1.24,
    roughness: 0.24,
    metalness: 0.08
  });

  // 5. 3F XZQT Bold Vertical Black & Red SALE Banner (512x1024)
  const xzqtSaleTex = makeCanvasTex(512, 1024, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#090a0d');
    bg.addColorStop(0.5, '#12141a');
    bg.addColorStop(1, '#08090c');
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
    c.font = '900 154px "Montserrat", "Arial Black", sans-serif';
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
    emissiveIntensity: 0.42,
    roughness: 0.42,
    metalness: 0.06,
    side: THREE.DoubleSide
  });

  // 6. 3F XZQT Horizontal Showroom Plaque (512x160)
  const xzqtPlaqueTex = makeCanvasTex(512, 160, (c, w, h) => {
    c.fillStyle = '#101216';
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
    c.fillText('ITALIAN DESIGNER LIVING  •  3F', w * 0.5, h * 0.79);
  });
  const xzqtPlaqueMat = new THREE.MeshStandardMaterial({
    map: xzqtPlaqueTex,
    emissive: '#ffffff',
    emissiveMap: xzqtPlaqueTex,
    emissiveIntensity: 0.78,
    roughness: 0.28,
    metalness: 0.14
  });

  // 7. 4F CELLINI Clean Single-Band Header Plaque (1024x256)
  const celliniTex = makeCanvasTex(1024, 256, (c, w, h) => {
    c.fillStyle = '#111419';
    c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(226, 232, 240, 0.35)';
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
    emissiveIntensity: 1.05,
    roughness: 0.26,
    metalness: 0.18
  });

  // 8. 5F Glowing Lowercase "stanzo" Illuminated Letters Banner (1024x256, alpha transparent)
  const stanzoLettersTex = makeCanvasTex(1024, 256, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.shadowColor = 'rgba(255, 255, 255, 0.85)';
    c.shadowBlur = 18;
    c.fillStyle = '#ffffff';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '700 164px "Montserrat", "Segoe UI", Arial, sans-serif';
    c.fillText('s t a n z o', w * 0.5, h * 0.54);
  });
  const stanzoLettersMat = new THREE.MeshStandardMaterial({
    map: stanzoLettersTex,
    emissive: '#ffffff',
    emissiveMap: stanzoLettersTex,
    emissiveIntensity: 1.52,
    transparent: true,
    alphaTest: 0.08,
    roughness: 0.15,
    metalness: 0.0,
    side: THREE.DoubleSide
  });

  // 9. 5F Vertical Matte-Black "stanzo" Banner (256x768)
  const stanzoVertTex = makeCanvasTex(256, 768, (c, w, h) => {
    c.fillStyle = '#0e1014';
    c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(255,255,255,0.22)';
    c.lineWidth = 4;
    c.strokeRect(8, 8, w - 16, h - 16);
    c.save();
    c.translate(w * 0.5, h * 0.52);
    c.rotate(-Math.PI / 2);
    c.fillStyle = '#f8fafc';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '600 96px "Montserrat", "Segoe UI", Arial, sans-serif';
    c.fillText('stanzo', 0, 0);
    c.restore();
  });
  const stanzoVertMat = new THREE.MeshStandardMaterial({
    map: stanzoVertTex,
    emissive: '#ffffff',
    emissiveMap: stanzoVertTex,
    emissiveIntensity: 0.52,
    roughness: 0.36,
    metalness: 0.08,
    side: THREE.DoubleSide
  });

  // 10. Warm Sunlit Luxury Furniture Showroom Interior Backwall (1024x512)
  const showroomWallTex = makeCanvasTex(1024, 512, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#5a4938');
    bg.addColorStop(0.28, '#9b866d');
    bg.addColorStop(0.70, '#c8b8a2');
    bg.addColorStop(1, '#7c6a56');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    for (let x = 0; x < w; x += 256) {
      c.fillStyle = '#624831';
      c.fillRect(x, 0, 62, h);
      for (let s = 4; s < 60; s += 10) {
        c.fillStyle = '#473220';
        c.fillRect(x + s, 0, 3, h);
      }
      const ng = c.createRadialGradient(x + 158, 120, 20, x + 158, 220, 175);
      ng.addColorStop(0, '#fff7e0');
      ng.addColorStop(0.55, '#dfd3c1');
      ng.addColorStop(1, '#a99781');
      c.fillStyle = ng;
      c.fillRect(x + 76, 36, 166, h - 76);

      c.fillStyle = '#262320';
      c.fillRect(x + 104, 130, 110, 152);
      const art = c.createLinearGradient(x + 110, 136, x + 208, 276);
      art.addColorStop(0, '#e8dcc8');
      art.addColorStop(0.5, '#b88e5a');
      art.addColorStop(1, '#3b332b');
      c.fillStyle = art;
      c.fillRect(x + 110, 136, 98, 140);

      const sp = c.createRadialGradient(x + 158, 28, 6, x + 158, 50, 92);
      sp.addColorStop(0, 'rgba(255, 250, 230, 0.95)');
      sp.addColorStop(1, 'rgba(255, 240, 200, 0)');
      c.fillStyle = sp;
      c.fillRect(x + 64, 0, 188, 140);
    }
  }, { repeatX: 2, repeatY: 1 });
  const showroomWallMat = new THREE.MeshStandardMaterial({
    map: showroomWallTex,
    emissive: '#ffe9c6',
    emissiveMap: showroomWallTex,
    emissiveIntensity: 0.64,
    roughness: 0.56,
    metalness: 0.04,
    side: THREE.DoubleSide
  });

  // 11. 2F HONOR Lit Tech Flagship Fascia & Interior (1024x256 / 1024x512)
  const honorSignTex = makeCanvasTex(1024, 256, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#e2e8f0');
    g.addColorStop(0.5, '#f8fafc');
    g.addColorStop(1, '#cbd5e1');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#1e293b';
    c.fillRect(0, 0, w, 14);
    c.fillRect(0, h - 10, w, 10);
    c.fillStyle = '#0f172a';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '800 118px "Montserrat", "Segoe UI", Arial, sans-serif';
    c.fillText('H O N O R', w * 0.5, h * 0.53);
  });
  const honorSignMat = new THREE.MeshStandardMaterial({
    map: honorSignTex,
    emissive: '#ffffff',
    emissiveMap: honorSignTex,
    emissiveIntensity: 1.25,
    roughness: 0.22,
    metalness: 0.12
  });

  const honorIntTex = makeCanvasTex(1024, 512, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#ffffff');
    bg.addColorStop(0.6, '#f1f5f9');
    bg.addColorStop(1, '#dbeafe');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    const posters = [
      { x: 70, col1: '#0284c7', col2: '#38bdf8', title: 'MAGIC V3', sub: 'ULTRA-SLIM AI' },
      { x: 372, col1: '#1e293b', col2: '#60a5fa', title: 'HONOR 200', sub: 'PORTRAIT MASTER' },
      { x: 674, col1: '#0f766e', col2: '#5eead4', title: 'MAGICBOOK', sub: 'EXPERIENCE STORE' }
    ];
    for (const p of posters) {
      const pg = c.createLinearGradient(p.x, 70, p.x + 260, 360);
      pg.addColorStop(0, p.col1);
      pg.addColorStop(1, p.col2);
      c.fillStyle = pg;
      c.fillRect(p.x, 68, 260, 290);
      c.strokeStyle = '#ffffff';
      c.lineWidth = 8;
      c.strokeRect(p.x, 68, 260, 290);
      c.fillStyle = '#ffffff';
      c.textAlign = 'center';
      c.font = '800 34px "Montserrat", Arial, sans-serif';
      c.fillText(p.title, p.x + 130, 175);
      c.font = '600 20px "Montserrat", Arial, sans-serif';
      c.fillText(p.sub, p.x + 130, 224);
    }
    c.fillStyle = '#e2e8f0';
    c.fillRect(0, 390, w, 122);
  });
  const honorIntMat = new THREE.MeshStandardMaterial({
    map: honorIntTex,
    emissive: '#ffffff',
    emissiveMap: honorIntTex,
    emissiveIntensity: 0.92,
    roughness: 0.34,
    metalness: 0.05
  });

  // 12. 2F REMAX Dark Tech Portal Fascia & Interior (1024x256 / 512x512)
  const remaxSignTex = makeCanvasTex(1024, 256, (c, w, h) => {
    c.fillStyle = '#0f1218';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#0284c7';
    c.fillRect(140, 56, 108, 144);
    c.fillStyle = '#ffffff';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '900 84px "Montserrat", Arial, sans-serif';
    c.fillText('R', 194, h * 0.52);
    c.textAlign = 'left';
    c.font = '900 112px "Montserrat", "Arial Black", sans-serif';
    c.fillText('REMAX', 274, h * 0.53);
    c.fillStyle = '#38bdf8';
    c.fillRect(0, h - 12, w, 12);
  });
  const remaxSignMat = new THREE.MeshStandardMaterial({
    map: remaxSignTex,
    emissive: '#ffffff',
    emissiveMap: remaxSignTex,
    emissiveIntensity: 1.28,
    roughness: 0.24,
    metalness: 0.16
  });

  const remaxIntTex = makeCanvasTex(512, 512, (c, w, h) => {
    c.fillStyle = '#181c24';
    c.fillRect(0, 0, w, h);
    for (let row = 0; row < 4; row++) {
      const y0 = 60 + row * 96;
      c.fillStyle = '#fef3c7';
      c.fillRect(32, y0, w - 64, 10);
      for (let col = 0; col < 6; col++) {
        c.fillStyle = (row + col) % 3 === 0 ? '#facc15' : (row + col) % 3 === 1 ? '#38bdf8' : '#f4f4f5';
        c.fillRect(46 + col * 72, y0 + 18, 48, 56);
      }
    }
    c.fillStyle = '#27272a';
    c.fillRect(0, 446, w, 66);
  });
  const remaxIntMat = new THREE.MeshStandardMaterial({
    map: remaxIntTex,
    emissive: '#fff7e0',
    emissiveMap: remaxIntTex,
    emissiveIntensity: 0.72,
    roughness: 0.42,
    metalness: 0.10
  });

  // 13. 2F HOT-PINK POP MART Flagship Fascia & Bright Blind-Box Interior (1024x256 / 1024x512)
  const popMartSignTex = makeCanvasTex(1024, 256, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0, '#db166e');
    g.addColorStop(0.5, '#f01c7f');
    g.addColorStop(1, '#db166e');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#ffffff';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '900 132px "Montserrat", "Arial Black", sans-serif';
    c.fillText('POP MART', w * 0.5, h * 0.54);
    c.fillStyle = '#fdf2f8';
    c.fillRect(0, h - 10, w, 10);
  });
  const popMartSignMat = new THREE.MeshStandardMaterial({
    map: popMartSignTex,
    emissive: '#ff4fa3',
    emissiveMap: popMartSignTex,
    emissiveIntensity: 1.38,
    roughness: 0.22,
    metalness: 0.06
  });

  const popMartIntTex = makeCanvasTex(1024, 512, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#fffdf5');
    bg.addColorStop(0.65, '#fdf2f8');
    bg.addColorStop(1, '#fef08a');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    const archCols = ['#f472b6', '#facc15', '#38bdf8', '#c084fc'];
    for (let i = 0; i < 4; i++) {
      const ax = 46 + i * 238;
      c.fillStyle = archCols[i];
      c.beginPath();
      c.roundRect(ax, 42, 206, 360, [95, 95, 12, 12]);
      c.fill();
      c.fillStyle = '#ffffff';
      c.beginPath();
      c.roundRect(ax + 16, 58, 174, 330, [80, 80, 8, 8]);
      c.fill();
      for (let r = 0; r < 5; r++) {
        const sy = 104 + r * 54;
        c.fillStyle = '#e5e7eb';
        c.fillRect(ax + 24, sy + 36, 158, 6);
        for (let b = 0; b < 5; b++) {
          c.fillStyle = archCols[(i + r + b) % 4];
          c.fillRect(ax + 28 + b * 31, sy + 6, 24, 30);
        }
      }
    }
    c.fillStyle = '#fde047';
    c.fillRect(0, 412, w, 100);
    c.fillStyle = '#ec1878';
    c.fillRect(0, 412, w, 10);
  });
  const popMartIntMat = new THREE.MeshStandardMaterial({
    map: popMartIntTex,
    emissive: '#ffffff',
    emissiveMap: popMartIntTex,
    emissiveIntensity: 0.96,
    roughness: 0.30,
    metalness: 0.04
  });

  // Helper: add a lean open-ended tubular strut oriented between two 3D points (10 tris per strut!)
  const tmpUp = new THREE.Vector3(0, 1, 0);
  const tmpDir = new THREE.Vector3();
  const tmpMid = new THREE.Vector3();
  const tmpQuat = new THREE.Quaternion();
  function addStrut(parent, p1, p2, radius, mat, radialSegs = 5) {
    tmpDir.subVectors(p2, p1);
    const len = tmpDir.length();
    if (len < 0.001) return null;
    tmpMid.addVectors(p1, p2).multiplyScalar(0.5);
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, len, radialSegs, 1, true), mat);
    mesh.position.copy(tmpMid);
    tmpQuat.setFromUnitVectors(tmpUp, tmpDir.clone().normalize());
    mesh.quaternion.copy(tmpQuat);
    parent.add(mesh);
    return mesh;
  }

  // Helper: curved arc ribbon mesh on ellipse (cx, cz, rx, rz) from deg0 to deg1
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

  // Helper: curved annular horizontal floor/ceiling sector between (rxIn, rzIn) and (rxOut, rzOut)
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
  // 1. CENTERED OVERHEAD DOME MAINTENANCE HOIST DRUM, TRUSS CRADLE,
  //    YELLOW-AND-BLACK PULLEY BLOCK & 8 RADIAL TENSION CABLES
  //    (Enriches OvalApexMaintenanceHoist centered at (138.0, 34.2, 0.0))
  // ==========================================================================
  {
    const hx = ov.cx;
    const hy = 34.2;
    const hz = ov.cz;

    // Crisp outer cylindrical matte-white drum shroud wrapping cleanly outside legacy drum
    const shroud = new THREE.Mesh(new THREE.CylinderGeometry(2.35, 2.33, 2.12, 20, 1, true), satinWhiteMat);
    shroud.position.set(hx, hy + 0.08, hz);
    staticStage.add(shroud);

    // Beveled brushed-steel top & bottom drum lip rings
    for (const ry of [hy + 1.14, hy - 0.98]) {
      const lip = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.055, 4, 18), brushedSteelMat);
      lip.rotation.x = Math.PI / 2;
      lip.position.set(hx, ry, hz);
      staticStage.add(lip);
    }

    // Recessed dark mechanical shadow ceiling tucked inside drum bottom for deep undercarriage contrast
    const recessDisc = new THREE.Mesh(new THREE.CircleGeometry(2.28, 16), darkAnodizedMat);
    recessDisc.rotation.x = Math.PI / 2;
    recessDisc.position.set(hx, hy - 0.76, hz);
    staticStage.add(recessDisc);

    // Open circular spoked light-steel truss lattice ring visible inside underside of drum
    const outerTrussRing = new THREE.Mesh(new THREE.TorusGeometry(2.18, 0.052, 4, 16), satinWhiteMat);
    outerTrussRing.rotation.x = Math.PI / 2;
    outerTrussRing.position.set(hx, hy - 0.92, hz);
    const midTrussRing = new THREE.Mesh(new THREE.TorusGeometry(1.42, 0.044, 4, 12), brushedSteelMat);
    midTrussRing.rotation.x = Math.PI / 2;
    midTrussRing.position.set(hx, hy - 0.94, hz);
    const innerHubRing = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.050, 4, 10), darkAnodizedMat);
    innerHubRing.rotation.x = Math.PI / 2;
    innerHubRing.position.set(hx, hy - 0.96, hz);
    staticStage.add(outerTrussRing, midTrussRing, innerHubRing);

    // 10 radial steel spokes + alternating cross-braces inside drum underside
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      const pIn = new THREE.Vector3(hx + Math.cos(a) * 0.76, hy - 0.95, hz + Math.sin(a) * 0.76);
      const pOut = new THREE.Vector3(hx + Math.cos(a) * 2.18, hy - 0.91, hz + Math.sin(a) * 2.18);
      addStrut(staticStage, pIn, pOut, 0.032, satinWhiteMat, 4);
      if (i % 2 === 0) {
        const aNext = ((i + 1) / 10) * Math.PI * 2;
        const pMidNext = new THREE.Vector3(hx + Math.cos(aNext) * 1.42, hy - 0.78, hz + Math.sin(aNext) * 1.42);
        addStrut(staticStage, pOut, pMidNext, 0.024, darkAnodizedMat, 4);
      }
    }

    // Dark-teal / industrial charcoal electric hoist winch motor housing & horizontal grooved drum
    const winchCasing = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.68, 0.88), winchTealMat);
    winchCasing.position.set(hx, hy - 1.24, hz);
    const winchGear = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.98, 10), darkAnodizedMat);
    winchGear.rotation.z = Math.PI / 2;
    winchGear.position.set(hx, hy - 1.32, hz);
    staticStage.add(winchCasing, winchGear);

    // Open 4-Post Descending Steel Truss Undercarriage Cradle (y = 30.38 .. 33.26)
    const cradleTopY = hy - 0.94;
    const cradleMidY = hy - 3.38;
    const cradleBotY = hy - 3.82;
    const halfW = 0.92;
    const corners = [
      [-halfW, -halfW],
      [halfW, -halfW],
      [halfW, halfW],
      [-halfW, halfW]
    ];

    for (let i = 0; i < 4; i++) {
      const [cx0, cz0] = corners[i];
      const [cx1, cz1] = corners[(i + 1) % 4];
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.085, cradleTopY - cradleBotY, 0.085), satinWhiteMat);
      post.position.set(hx + cx0, (cradleTopY + cradleBotY) * 0.5, hz + cz0);
      staticStage.add(post);

      addStrut(
        staticStage,
        new THREE.Vector3(hx + cx0, cradleTopY - 0.55, hz + cz0),
        new THREE.Vector3(hx + cx0 * 1.52, cradleTopY, hz + cz0 * 1.52),
        0.028,
        darkAnodizedMat,
        4
      );
      addStrut(
        staticStage,
        new THREE.Vector3(hx + cx0, cradleMidY, hz + cz0),
        new THREE.Vector3(hx + cx1, cradleMidY, hz + cz1),
        0.036,
        satinWhiteMat,
        4
      );
      addStrut(
        staticStage,
        new THREE.Vector3(hx + cx0, cradleBotY, hz + cz0),
        new THREE.Vector3(hx + cx1, cradleBotY, hz + cz1),
        0.044,
        satinWhiteMat,
        4
      );
      addStrut(
        staticStage,
        new THREE.Vector3(hx + cx0, cradleBotY, hz + cz0),
        new THREE.Vector3(hx + (cx0 + cx1) * 0.5, cradleMidY, hz + (cz0 + cz1) * 0.5),
        0.024,
        darkAnodizedMat,
        4
      );
      addStrut(
        staticStage,
        new THREE.Vector3(hx + (cx0 + cx1) * 0.5, cradleMidY, hz + (cz0 + cz1) * 0.5),
        new THREE.Vector3(hx + cx1, cradleBotY, hz + cz1),
        0.024,
        darkAnodizedMat,
        4
      );
    }

    // Cantilevered lower steel work-cradle stabilizer outrigger bars
    for (const sgn of [-1, 1]) {
      const outX = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.075, 0.075), satinWhiteMat);
      outX.position.set(hx, cradleBotY, hz + sgn * halfW);
      const outZ = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.075, 2.55), satinWhiteMat);
      outZ.position.set(hx + sgn * halfW, cradleBotY, hz);
      staticStage.add(outX, outZ);
    }

    // Vertical twin wire hoist cables dropping straight from winch to yellow-black pulley block
    const pulleyY = hy - 2.55; // 31.65
    for (const dx of [-0.14, 0.14]) {
      for (const dz of [-0.08, 0.08]) {
        addStrut(
          staticStage,
          new THREE.Vector3(hx + dx, hy - 1.35, hz + dz),
          new THREE.Vector3(hx + dx, pulleyY + 0.25, hz + dz),
          0.015,
          darkSteelCableMat,
          4
        );
      }
    }

    // Signature Yellow-and-Black Hazard-Striped Pulley Sheave Block + Forged Steel Hook
    const pulleyBlock = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.28, 12), pulleyMat);
    pulleyBlock.rotation.x = Math.PI / 2;
    pulleyBlock.position.set(hx, pulleyY, hz);
    const pulleyClevis = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.22, 0.32), darkAnodizedMat);
    pulleyClevis.position.set(hx, pulleyY + 0.34, hz);
    const hookShank = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.28, 6, 1, true), darkAnodizedMat);
    hookShank.position.set(hx, pulleyY - 0.42, hz);
    const hookCurve = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.042, 5, 10, Math.PI * 1.4), darkAnodizedMat);
    hookCurve.position.set(hx, pulleyY - 0.62, hz);
    hookCurve.rotation.z = Math.PI * 0.72;
    staticStage.add(pulleyBlock, pulleyClevis, hookShank, hookCurve);

    // 8 Crisp Radial Dome Tension Cables stretching cleanly from Hoist Drum out into Skylight Ring
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      const pStart = new THREE.Vector3(hx + Math.cos(a) * 2.34, hy + 0.96, hz + Math.sin(a) * 2.34);
      const pEnd = new THREE.Vector3(hx + Math.cos(a) * (ov.rx + 0.25), 41.25, hz + Math.sin(a) * (ov.rz + 0.25));
      addStrut(staticStage, pStart, pEnd, 0.032, darkSteelCableMat, 4);

      const tbPos = pStart.clone().lerp(pEnd, 0.16);
      const tbEnd = pStart.clone().lerp(pEnd, 0.21);
      addStrut(staticStage, tbPos, tbEnd, 0.055, brushedSteelMat, 4);
    }

    // 4 Prominent Lateral Stabilizer Tension Cables stretching left & right to 5F upper ring
    for (const deg of [198, 224, 316, 342]) {
      const a = (deg * Math.PI) / 180;
      const pStart = new THREE.Vector3(hx + Math.cos(a) * 2.34, hy - 0.15, hz + Math.sin(a) * 2.34);
      const pEnd = new THREE.Vector3(hx + Math.cos(a) * (ov.rx + 0.15), 37.35, hz + Math.sin(a) * (ov.rz + 0.15));
      addStrut(staticStage, pStart, pEnd, 0.028, darkSteelCableMat, 4);
    }
  }

  // ==========================================================================
  // 2. SUNLIT STEEL-TRUSSED SKYLIGHT DOME & MAINTENANCE ACCESS CATWALK
  // ==========================================================================
  {
    const domeBaseY = 41.2;
    const domeH = 5.25;

    // Soft bright sunlit tropical daylight glass glaze veil inside the elliptical dome
    const veilGeo = new THREE.SphereGeometry(1, 20, 8, 0, Math.PI * 2, 0, Math.PI * 0.49);
    const veilMesh = new THREE.Mesh(veilGeo, domeDaylightVeilMat);
    veilMesh.scale.set(ov.rx + 0.2, domeH - 0.08, ov.rz + 0.2);
    veilMesh.position.set(ov.cx, domeBaseY + 0.05, ov.cz);
    staticStage.add(veilMesh);

    // 3 Concentric Structural Steel Elliptical Purlin Rings inside the skylight dome
    const purlinPhis = [0.26, 0.56, 0.88];
    for (const phi of purlinPhis) {
      const rScale = Math.cos(phi);
      const ry = domeBaseY + Math.sin(phi) * domeH;
      const segs = 18;
      for (let i = 0; i < segs; i++) {
        const a1 = (i / segs) * Math.PI * 2;
        const a2 = ((i + 1) / segs) * Math.PI * 2;
        const p1 = new THREE.Vector3(ov.cx + Math.cos(a1) * (ov.rx + 0.28) * rScale, ry, ov.cz + Math.sin(a1) * (ov.rz + 0.28) * rScale);
        const p2 = new THREE.Vector3(ov.cx + Math.cos(a2) * (ov.rx + 0.28) * rScale, ry, ov.cz + Math.sin(a2) * (ov.rz + 0.28) * rScale);
        addStrut(staticStage, p1, p2, 0.075, brushedSteelMat, 4);
      }
    }

    // Iconic Grey Ribbed Overhead Dome Maintenance Steel Catwalk Truss (upper-left to dome center)
    const cwStart = new THREE.Vector3(124.8, 40.85, -6.4);
    const cwEnd = new THREE.Vector3(135.2, 43.35, -1.6);
    const cwDir = new THREE.Vector3().subVectors(cwEnd, cwStart).normalize();
    const cwSide = new THREE.Vector3(-cwDir.z, 0, cwDir.x).normalize().multiplyScalar(0.56);

    for (const sgn of [-1, 1]) {
      const off = cwSide.clone().multiplyScalar(sgn);
      addStrut(staticStage, cwStart.clone().add(off), cwEnd.clone().add(off), 0.085, catwalkGreyMat, 4);
      const lowOff = off.clone().add(new THREE.Vector3(0, -0.28, 0));
      addStrut(staticStage, cwStart.clone().add(lowOff), cwEnd.clone().add(lowOff), 0.045, darkAnodizedMat, 4);
    }
    for (let r = 0; r <= 14; r++) {
      const t = r / 14;
      const pt = cwStart.clone().lerp(cwEnd, t);
      addStrut(staticStage, pt.clone().sub(cwSide), pt.clone().add(cwSide), 0.048, catwalkGreyMat, 4);
    }
  }

  // ==========================================================================
  // 3. 5F `stanzo` LUXURY GALLERY TIER (y = 35.6 .. 41.2)
  // ==========================================================================
  {
    const parapet5F = buildEllipseArcWall(ov.rx + 0.02, ov.rz + 0.02, 35.58, 36.78, 188, 352, 28, brightPlasterMat);
    const crown5F = buildEllipseArcWall(ov.rx + 0.04, ov.rz + 0.04, 40.52, 41.24, 188, 352, 28, brightPlasterMat);
    const cove5F = buildEllipseArcWall(ov.rx - 0.01, ov.rz - 0.01, 35.56, 35.66, 188, 352, 24, warmDownlightMat);
    staticStage.add(parapet5F, crown5F, cove5F);

    const wings5F = [
      { d0: 192, d1: 236 },
      { d0: 304, d1: 344 }
    ];
    for (const w of wings5F) {
      const back5F = buildEllipseArcWall(ov.rx + 0.94, ov.rz + 0.94, 36.75, 40.55, w.d0, w.d1, 12, showroomWallMat);
      const glass5F = buildEllipseArcWall(ov.rx + 0.14, ov.rz + 0.14, 36.78, 40.52, w.d0, w.d1, 12, showroomGlassMat);
      const ceilGlow5F = buildEllipseSectorFloor(ov.rx + 0.16, ov.rz + 0.16, ov.rx + 0.94, ov.rz + 0.94, 40.44, w.d0, w.d1, 10, landingGlowMat, true);
      staticStage.add(back5F, glass5F, ceilGlow5F);

      const mulCount = 7;
      for (let m = 0; m <= mulCount; m++) {
        const a = ((w.d0 + (m / mulCount) * (w.d1 - w.d0)) * Math.PI) / 180;
        const mx = ov.cx + Math.cos(a) * (ov.rx + 0.12);
        const mz = ov.cz + Math.sin(a) * (ov.rz + 0.12);
        const mul = new THREE.Mesh(new THREE.BoxGeometry(0.075, 3.78, 0.095), darkAnodizedMat);
        mul.position.set(mx, 38.65, mz);
        mul.rotation.y = Math.atan2(-Math.sin(a) * ov.rx, Math.cos(a) * ov.rz);
        staticStage.add(mul);
      }
      for (const ty of [37.95, 39.42]) {
        const tr = buildEllipseArcWall(ov.rx + 0.11, ov.rz + 0.11, ty - 0.035, ty + 0.035, w.d0, w.d1, 10, darkAnodizedMat);
        staticStage.add(tr);
      }
    }

    // HERO NW 5F Glowing Lowercase "s t a n z o" Dimensional Backlit Letters (ang = 195..223°, y = 37.0..39.0)
    const stanzoLeftArc = buildEllipseArcWall(ov.rx + 0.26, ov.rz + 0.26, 37.0, 39.0, 195, 223, 10, stanzoLettersMat);
    staticStage.add(stanzoLeftArc);

    // HERO NE 5F Sleek Vertical Matte-Black "stanzo" Banner inside Sunlit Right Gallery (ang = 322°)
    {
      const a = (322 * Math.PI) / 180;
      const bx = ov.cx + Math.cos(a) * (ov.rx + 0.34);
      const bz = ov.cz + Math.sin(a) * (ov.rz + 0.34);
      const banner = new THREE.Mesh(new THREE.PlaneGeometry(1.42, 3.62), stanzoVertMat);
      banner.position.set(bx, 38.65, bz);
      banner.lookAt(ov.cx, 38.65, ov.cz);
      staticStage.add(banner);
    }

    // Center 5F Architectural White Recessed Escalator Crown Bulkhead (237..303°)
    const center5FBack = buildEllipseArcWall(ov.rx + 0.85, ov.rz + 0.85, 36.75, 40.55, 237, 303, 10, brightPlasterMat);
    const center5FCeil = buildEllipseSectorFloor(ov.rx + 0.04, ov.rz + 0.04, ov.rx + 0.85, ov.rz + 0.85, 40.48, 237, 303, 10, landingGlowMat, true);
    staticStage.add(center5FBack, center5FCeil);
  }

  // ==========================================================================
  // 4 & 5. STACKED 3F `XZQT` + 4F `CELLINI` CURVED GLAZED LUXURY FURNITURE
  //        SHOWROOMS WITH DEEP WARM-LIT 3D INTERIORS (y = 24.0..35.4)
  // ==========================================================================
  function addFurnitureVignette(parent, x, y, z, rotY, variant = 0) {
    const fg = new THREE.Group();
    fg.position.set(x, y, z);
    fg.rotation.y = rotY;

    const rug = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.03, 2.3), rugDarkMat);
    rug.position.set(0, 0.055, 0);
    fg.add(rug);

    const sofaMat = variant === 0 ? sofaCognacMat : variant === 1 ? sofaCreamMat : variant === 2 ? sofaCharcoalMat : sofaTaupeMat;

    if (variant === 2) {
      // Italian Designer Marble Dining Table + 4 Upholstered Dining Chairs
      const dTop = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.08, 1.05), marbleTopMat);
      dTop.position.set(0, 0.78, 0);
      const dPedL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.74, 0.56), darkAnodizedMat);
      dPedL.position.set(-0.72, 0.37, 0);
      const dPedR = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.74, 0.56), darkAnodizedMat);
      dPedR.position.set(0.72, 0.37, 0);
      fg.add(dTop, dPedL, dPedR);
      for (const cx of [-0.62, 0.62]) {
        for (const cz of [-0.72, 0.72]) {
          const seat = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.09, 0.46), sofaTaupeMat);
          seat.position.set(cx, 0.48, cz);
          const back = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.44, 0.08), sofaTaupeMat);
          back.position.set(cx, 0.72, cz + (cz > 0 ? 0.20 : -0.20));
          const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.46, 4, 1, true), darkAnodizedMat);
          leg.position.set(cx, 0.23, cz);
          fg.add(seat, back, leg);
        }
      }
    } else {
      // Sculpted Modern Italian Sectional Sofa + Marble Coffee Table
      const base = new THREE.Mesh(new THREE.BoxGeometry(2.65, 0.36, 0.96), sofaMat);
      base.position.set(0, 0.26, -0.42);
      const back = new THREE.Mesh(new THREE.BoxGeometry(2.65, 0.54, 0.22), sofaMat);
      back.position.set(0, 0.66, -0.82);
      const armL = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.48, 0.96), sofaMat);
      armL.position.set(-1.24, 0.48, -0.42);
      const armR = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.48, 0.96), sofaMat);
      armR.position.set(1.24, 0.48, -0.42);
      const chaise = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.36, 0.85), sofaMat);
      chaise.position.set(-0.86, 0.26, 0.44);
      const cTop = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.07, 0.68), marbleTopMat);
      cTop.position.set(0.35, 0.40, 0.58);
      const cBase = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.34, 0.48), brushedBrassMat);
      cBase.position.set(0.35, 0.20, 0.58);
      fg.add(base, back, armL, armR, chaise, cTop, cBase);
    }

    // Tall Brushed-Brass Designer Floor Lamp with Warm Glowing Shade
    const lBase = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.22, 0.05, 6), brushedBrassMat);
    lBase.position.set(1.52, 0.075, -0.46);
    const lPole = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.030, 1.88, 4, 1, true), brushedBrassMat);
    lPole.position.set(1.52, 1.00, -0.46);
    const lShade = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.30, 0.36, 8, 1, true), warmDownlightMat);
    lShade.position.set(1.52, 2.02, -0.46);
    fg.add(lBase, lPole, lShade);

    // Suspended Warm Glowing Showroom Chandelier Ring overhead
    const chCord = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1.05, 4, 1, true), darkAnodizedMat);
    chCord.position.set(0, 4.42, 0.15);
    const chRing = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.042, 4, 10), warmDownlightMat);
    chRing.rotation.x = Math.PI / 2;
    chRing.position.set(0, 3.88, 0.15);
    fg.add(chCord, chRing);

    parent.add(fg);
  }

  const showroomTiers = [
    { yFloor: Y3F, yCeil: Y3F + 5.08, floorMat: walnutFloorMat, isCellini: false },
    { yFloor: Y4F, yCeil: Y4F + 5.08, floorMat: travertineFloorMat, isCellini: true }
  ];

  const showroomArcs = [
    { d0: 192, d1: 236, side: 'NW' },
    { d0: 304, d1: 342, side: 'NE' }
  ];

  const glassRx = ov.rx + 1.75;
  const glassRz = ov.rz + 1.75;
  const backRx = ov.rx + 5.15;
  const backRz = ov.rz + 5.15;

  for (const tier of showroomTiers) {
    const y0 = tier.yFloor;
    const y1 = tier.yCeil;
    const h = y1 - y0;

    // Smooth satin-white curved balcony fascia overlay along 3F & 4F rims
    const rimBand = buildEllipseArcWall(ov.rx + 0.06, ov.rz + 0.06, y0 - 0.96, y0 - 0.03, 188, 352, 28, brightPlasterMat);
    staticStage.add(rimBand);

    for (const arc of showroomArcs) {
      const shFloor = buildEllipseSectorFloor(glassRx - 0.05, glassRz - 0.05, backRx, backRz, y0 + 0.04, arc.d0, arc.d1, 10, tier.floorMat, false);
      const shCeil = buildEllipseSectorFloor(glassRx - 0.05, glassRz - 0.05, backRx, backRz, y1 - 0.04, arc.d0, arc.d1, 10, brightPlasterMat, true);
      const shBack = buildEllipseArcWall(backRx, backRz, y0, y1, arc.d0, arc.d1, 12, showroomWallMat);
      const shGlass = buildEllipseArcWall(glassRx, glassRz, y0 + 0.06, y1 - 0.06, arc.d0, arc.d1, 12, showroomGlassMat);
      staticStage.add(shFloor, shCeil, shBack, shGlass);

      for (const endDeg of [arc.d0, arc.d1]) {
        const a = (endDeg * Math.PI) / 180;
        const pIn = new THREE.Vector3(ov.cx + Math.cos(a) * glassRx, y0 + h * 0.5, ov.cz + Math.sin(a) * glassRz);
        const pOut = new THREE.Vector3(ov.cx + Math.cos(a) * backRx, y0 + h * 0.5, ov.cz + Math.sin(a) * backRz);
        const wLen = pIn.distanceTo(pOut);
        const endWall = new THREE.Mesh(new THREE.BoxGeometry(0.14, h, wLen), brightPlasterMat);
        endWall.position.copy(pIn).lerp(pOut, 0.5);
        endWall.rotation.y = Math.atan2(pOut.x - pIn.x, pOut.z - pIn.z);
        staticStage.add(endWall);
      }

      const mulN = 8;
      for (let m = 0; m <= mulN; m++) {
        const a = ((arc.d0 + (m / mulN) * (arc.d1 - arc.d0)) * Math.PI) / 180;
        const mx = ov.cx + Math.cos(a) * (glassRx - 0.02);
        const mz = ov.cz + Math.sin(a) * (glassRz - 0.02);
        const mul = new THREE.Mesh(new THREE.BoxGeometry(0.085, h, 0.11), darkAnodizedMat);
        mul.position.set(mx, y0 + h * 0.5, mz);
        mul.rotation.y = Math.atan2(-Math.sin(a) * glassRx, Math.cos(a) * glassRz);
        staticStage.add(mul);
      }
      for (const ty of [y0 + 1.15, y0 + 3.68]) {
        const tr = buildEllipseArcWall(glassRx - 0.03, glassRz - 0.03, ty - 0.04, ty + 0.04, arc.d0, arc.d1, 12, darkAnodizedMat);
        staticStage.add(tr);
      }

      // Lean recessed circular showroom ceiling downlight discs (8 tris each!)
      for (let dl = 0; dl < 6; dl++) {
        const a = ((arc.d0 + ((dl + 0.5) / 6) * (arc.d1 - arc.d0)) * Math.PI) / 180;
        const dx = ov.cx + Math.cos(a) * (glassRx + 1.55);
        const dz = ov.cz + Math.sin(a) * (glassRz + 1.55);
        const spot = new THREE.Mesh(new THREE.CircleGeometry(0.20, 8), warmDownlightMat);
        spot.rotation.x = Math.PI / 2;
        spot.position.set(dx, y1 - 0.06, dz);
        staticStage.add(spot);
      }

      // Populate 3 rich 3D luxury furniture showroom vignettes along each wing!
      for (let v = 0; v < 3; v++) {
        const deg = arc.d0 + ((v + 0.5) / 3) * (arc.d1 - arc.d0);
        const a = (deg * Math.PI) / 180;
        const fx = ov.cx + Math.cos(a) * (glassRx + 1.85);
        const fz = ov.cz + Math.sin(a) * (glassRz + 1.85);
        const faceYaw = Math.atan2(ov.cx - fx, ov.cz - fz);
        addFurnitureVignette(staticStage, fx, y0, fz, faceYaw, (v + (tier.isCellini ? 1 : 0)) % 4);
      }

      // TIER-SPECIFIC AUTHENTIC SIGNAGE (Clean, legible, ZERO 4x tiling, ZERO column clipping!)
      if (tier.isCellini) {
        const signDegs = arc.side === 'NW' ? [210] : [316, 334];
        for (const sd of signDegs) {
          const a = (sd * Math.PI) / 180;
          const sx = ov.cx + Math.cos(a) * (glassRx + 0.14);
          const sz = ov.cz + Math.sin(a) * (glassRz + 0.14);
          const plaque = new THREE.Mesh(new THREE.PlaneGeometry(4.0, 0.86), celliniMat);
          plaque.position.set(sx, y0 + 4.22, sz);
          plaque.lookAt(ov.cx, y0 + 4.22, ov.cz);
          staticStage.add(plaque);
        }
      } else {
        const saleDeg = arc.side === 'NW' ? 210 : 330;
        {
          const a = (saleDeg * Math.PI) / 180;
          const bx = ov.cx + Math.cos(a) * (glassRx + 0.16);
          const bz = ov.cz + Math.sin(a) * (glassRz + 0.16);
          const saleBanner = new THREE.Mesh(new THREE.PlaneGeometry(1.92, 3.72), xzqtSaleMat);
          saleBanner.position.set(bx, y0 + 2.95, bz);
          saleBanner.lookAt(ov.cx, y0 + 2.95, ov.cz);
          staticStage.add(saleBanner);
        }
        const plaqueDeg = arc.side === 'NW' ? 225 : 316;
        {
          const a = (plaqueDeg * Math.PI) / 180;
          const px = ov.cx + Math.cos(a) * (glassRx + 0.16);
          const pz = ov.cz + Math.sin(a) * (glassRz + 0.16);
          const xzPlaque = new THREE.Mesh(new THREE.PlaneGeometry(2.45, 0.74), xzqtPlaqueMat);
          xzPlaque.position.set(px, y0 + 3.92, pz);
          xzPlaque.lookAt(ov.cx, y0 + 3.92, ov.cz);
          staticStage.add(xzPlaque);
        }
      }
    }
  }

  // ==========================================================================
  // 6. 3-TIER CRISSCROSSING OVAL ATRIUM ESCALATORS + ILLUMINATED WHITE
  //    SLATTED RIBBED UNDERSIDES + WINDLAB WRAP + STEPPED LANDINGS
  // ==========================================================================
  function addOvalCrisscrossEscalator({ xStart, xEnd, y0, y1, z, sideMat, includeSteps = true, includeNewels = true }) {
    const dx = xEnd - xStart;
    const dy = y1 - y0;
    const len = Math.hypot(dx, dy);
    const dirSign = dx >= 0 ? 1 : -1;
    const absAngle = Math.atan2(dy, Math.abs(dx));
    const cosA = Math.cos(absAngle);
    const sinA = Math.sin(absAngle);
    const w = 1.56;

    const eg = new THREE.Group();
    eg.position.set((xStart + xEnd) * 0.5, (y0 + y1) * 0.5, z);
    eg.rotation.z = dirSign > 0 ? absAngle : -absAngle;

    const setH = (mesh, H, zOff = 0) => {
      mesh.position.set(dirSign * H * sinA, H * cosA, zOff);
    };

    const truss = new THREE.Mesh(new THREE.BoxGeometry(len + 0.35, 0.62, w * 0.94), gunmetalCladMat);
    setH(truss, -0.44, 0);
    eg.add(truss);

    if (sideMat) {
      const sidePanel = new THREE.Mesh(new THREE.BoxGeometry(len + 0.15, 0.88, 0.04), sideMat);
      setH(sidePanel, -0.14, w * 0.495);
      eg.add(sidePanel);
    }

    // ICONIC ILLUMINATED WHITE-SLATTED RIBBED UNDERSIDE SOFFIT!
    const soffit = new THREE.Mesh(new THREE.BoxGeometry(len + 0.25, 0.075, w * 0.90), escSlatMat);
    setH(soffit, -0.78, 0);
    eg.add(soffit);

    for (const zs of [-1, 1]) {
      const zBal = zs * (w * 0.46);
      const glass = new THREE.Mesh(new THREE.BoxGeometry(len - 0.1, 0.94, 0.032), escGlassMat);
      setH(glass, 0.42, zBal);
      const rail = new THREE.Mesh(new THREE.BoxGeometry(len + 0.42, 0.085, 0.095), rubberHandrailMat);
      setH(rail, 0.92, zBal);
      const trim = new THREE.Mesh(new THREE.BoxGeometry(len + 0.28, 0.055, 0.055), brushedSteelMat);
      setH(trim, -0.05, zBal);
      eg.add(glass, rail, trim);
    }

    if (includeSteps) {
      const stepN = 12;
      for (let s = 0; s < stepN; s++) {
        const f = (s + 0.5) / stepN - 0.5;
        const st = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.22, w * 0.76), brushedSteelMat);
        st.position.set(f * (len - 0.6), -0.06, 0);
        st.rotation.z = dirSign > 0 ? -absAngle : absAngle;
        eg.add(st);
      }
    }

    if (includeNewels) {
      for (const endSgn of [-1, 1]) {
        const ex = endSgn < 0 ? xStart : xEnd;
        const ey = endSgn < 0 ? y0 : y1;
        for (const zs of [-1, 1]) {
          const newel = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.045, 4, 7, Math.PI), rubberHandrailMat);
          newel.position.set(ex - endSgn * 0.18 * dirSign, ey + 0.50, z + zs * (w * 0.46));
          newel.rotation.z = endSgn * dirSign > 0 ? -Math.PI / 2 : Math.PI / 2;
          staticStage.add(newel);
        }
      }
    }

    staticStage.add(eg);
  }

  {
    const xL = 131.0;
    const xR = 145.4;
    const zFront = -11.45;
    const zRear = -12.88;

    // Tier 0: Lower 1F->2F green-wrapped escalator peeking at bottom center
    addOvalCrisscrossEscalator({
      xStart: xL,
      xEnd: xR,
      y0: 12.0,
      y1: Y2F,
      z: zFront,
      sideMat: lowerGreenEscMat,
      includeSteps: false,
      includeNewels: false
    });

    // Tier 1: 2F->3F HERO WINDLAB Black & Yellow Branded Escalator + Reverse Crisscross Behind!
    addOvalCrisscrossEscalator({
      xStart: xL,
      xEnd: xR,
      y0: Y2F,
      y1: Y3F,
      z: zFront,
      sideMat: windlabMat,
      includeSteps: true,
      includeNewels: true
    });
    addOvalCrisscrossEscalator({
      xStart: xR,
      xEnd: xL,
      y0: Y2F,
      y1: Y3F,
      z: zRear,
      sideMat: gunmetalCladMat,
      includeSteps: false,
      includeNewels: false
    });

    // Tier 2: 3F->4F HERO Crisscross Pair w/ Luminous White-Slatted Undersides!
    addOvalCrisscrossEscalator({
      xStart: xL,
      xEnd: xR,
      y0: Y3F,
      y1: Y4F,
      z: zFront,
      sideMat: gunmetalCladMat,
      includeSteps: true,
      includeNewels: true
    });
    addOvalCrisscrossEscalator({
      xStart: xR,
      xEnd: xL,
      y0: Y3F,
      y1: Y4F,
      z: zRear,
      sideMat: gunmetalCladMat,
      includeSteps: false,
      includeNewels: false
    });

    // Tier 3: 4F->5F HERO Upper Crisscross Pair w/ Luminous White-Slatted Undersides!
    addOvalCrisscrossEscalator({
      xStart: xL,
      xEnd: xR,
      y0: Y4F,
      y1: Y5F,
      z: zFront,
      sideMat: gunmetalCladMat,
      includeSteps: true,
      includeNewels: true
    });
    addOvalCrisscrossEscalator({
      xStart: xR,
      xEnd: xL,
      y0: Y4F,
      y1: Y5F,
      z: zRear,
      sideMat: gunmetalCladMat,
      includeSteps: false,
      includeNewels: false
    });

    // Stepped White Architectural Escalator Landing Decks + Glowing White Ceiling Undersides (2F..5F)
    for (const fy of [Y2F, Y3F, Y4F, Y5F]) {
      for (const lx of [xL - 1.15, xR + 1.15]) {
        const deck = new THREE.Mesh(new THREE.BoxGeometry(2.75, 0.92, 3.65), brightPlasterMat);
        deck.position.set(lx, fy - 0.48, -12.15);
        const glowUnder = new THREE.Mesh(new THREE.PlaneGeometry(2.55, 3.35), landingGlowMat);
        glowUnder.rotation.x = Math.PI / 2;
        glowUnder.position.set(lx, fy - 0.955, -12.15);
        const lGlass = new THREE.Mesh(new THREE.BoxGeometry(2.65, 1.02, 0.035), escGlassMat);
        lGlass.position.set(lx, fy + 0.51, -10.38);
        const lRail = new THREE.Mesh(new THREE.BoxGeometry(2.70, 0.055, 0.07), brushedSteelMat);
        lRail.position.set(lx, fy + 1.04, -10.38);
        staticStage.add(deck, glowUnder, lGlass, lRail);
      }
    }

    // Twin Flanking Dark-Charcoal 14-Rib Glowing White LED Lantern Columns framing the Escalator Stack (2F & 3F)
    const ribGeo = new THREE.BoxGeometry(0.048, 4.78, 0.075);
    for (const fy of [Y2F, Y3F]) {
      for (const cx of [130.6, 145.4]) {
        const cz = -11.78;
        const core = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.54, 4.92, 12, 1, true), charcoalColCoreMat);
        core.position.set(cx, fy + 2.58, cz);
        staticStage.add(core);
        for (const dy of [0.55, 2.05, 3.55]) {
          const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.585, 0.585, 0.055, 12, 1, true), brushedSteelMat);
          ring.position.set(cx, fy + dy, cz);
          staticStage.add(ring);
        }
        for (let r = 0; r < 14; r++) {
          const ra = (r / 14) * Math.PI * 2;
          const rib = new THREE.Mesh(ribGeo, whiteLedBloomMat);
          rib.position.set(cx + Math.cos(ra) * 0.562, fy + 2.58, cz + Math.sin(ra) * 0.562);
          rib.rotation.y = -ra;
          staticStage.add(rib);
        }
      }
    }
  }

  // ==========================================================================
  // 7. 2F LUMINOUS WHITE DIAMOND-CRISSCROSS CEILING GRID & LIT PORTALS
  //    (HONOR Left | REMAX Center-Right | HOT-PINK POP MART Right)
  // ==========================================================================
  {
    // 7A. True 3D Luminous White Diamond-Crisscross 2F Ceiling Grid flanking both sides of the escalators!
    const ceilY = Y2F + 5.06; // 23.06 (cleanly below 23.26 slab & louver soffit!)
    const bays2FCeil = [
      { xMin: 109.5, xMax: 130.2, zMin: -21.9, zMax: -12.6 },
      { xMin: 145.8, xMax: 170.0, zMin: -21.9, zMax: -12.6 }
    ];

    for (const b of bays2FCeil) {
      const bw = b.xMax - b.xMin;
      const bd = b.zMax - b.zMin;
      const bcx = (b.xMin + b.xMax) * 0.5;
      const bcz = (b.zMin + b.zMax) * 0.5;

      const backing = new THREE.Mesh(new THREE.PlaneGeometry(bw, bd), warmGreyCeilMat);
      backing.rotation.x = Math.PI / 2;
      backing.position.set(bcx, ceilY + 0.08, bcz);
      staticStage.add(backing);

      const spacing = 2.65;
      for (const slope of [1, -1]) {
        const cMin = (b.zMin - slope * (slope > 0 ? b.xMax : b.xMin)) - spacing;
        const cMax = (b.zMax - slope * (slope > 0 ? b.xMin : b.xMax)) + spacing;
        for (let c0 = cMin; c0 <= cMax; c0 += spacing) {
          const pts = [];
          const tryPt = (x, z) => {
            if (x >= b.xMin - 0.01 && x <= b.xMax + 0.01 && z >= b.zMin - 0.01 && z <= b.zMax + 0.01) {
              if (!pts.some((p) => Math.hypot(p.x - x, p.z - z) < 0.05)) {
                pts.push(new THREE.Vector3(x, ceilY, z));
              }
            }
          };
          tryPt(b.xMin, slope * b.xMin + c0);
          tryPt(b.xMax, slope * b.xMax + c0);
          tryPt((b.zMin - c0) / slope, b.zMin);
          tryPt((b.zMax - c0) / slope, b.zMax);
          if (pts.length === 2) {
            const pA = pts[0];
            const pB = pts[1];
            const segL = pA.distanceTo(pB);
            if (segL > 0.6) {
              const rib = new THREE.Mesh(new THREE.BoxGeometry(segL, 0.11, 0.16), whiteLedBloomMat);
              rib.position.copy(pA).lerp(pB, 0.5);
              rib.rotation.y = -Math.atan2(pB.z - pA.z, pB.x - pA.x);
              staticStage.add(rib);
            }
          }
        }
      }
    }

    // 7B. 2F LEFT LIT PORTAL: `HONOR` Tech Flagship (x = 111.5..124.5, z = -22.15 -> sx = 14..29%, UNBLOCKED!)
    {
      const cx = 118.0;
      const w = 13.0;
      const zFront = -22.15;
      const zBack = -22.95;

      const back = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.4, 4.35), honorIntMat);
      back.position.set(cx, Y2F + 2.18, zBack);
      const ceil = new THREE.Mesh(new THREE.PlaneGeometry(w, 0.9), whiteLedBloomMat);
      ceil.rotation.x = Math.PI / 2;
      ceil.position.set(cx, Y2F + 4.38, (zFront + zBack) * 0.5);

      const fascia = new THREE.Mesh(new THREE.BoxGeometry(w, 1.02, 0.24), honorWhiteMat);
      fascia.position.set(cx, Y2F + 3.82, zFront);
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 0.92), honorSignMat);
      sign.position.set(cx, Y2F + 3.82, zFront + 0.13);
      for (const dx of [-w * 0.5 + 0.35, w * 0.5 - 0.35]) {
        const pier = new THREE.Mesh(new THREE.BoxGeometry(0.70, 4.42, 0.90), honorWhiteMat);
        pier.position.set(cx + dx, Y2F + 2.21, (zFront + zBack) * 0.5);
        staticStage.add(pier);
      }
      for (const tx of [-3.0, 0.0, 3.0]) {
        const tbl = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.88, 0.52), honorWhiteMat);
        tbl.position.set(cx + tx, Y2F + 0.44, zBack + 0.32);
        staticStage.add(tbl);
      }
      staticStage.add(back, ceil, fascia, sign);
    }

    // 7C. 2F CENTER LIT PORTAL: `REMAX` Tech & Audio (x = 141.0..149.2, z = -22.15 -> cleanly under WINDLAB truss!)
    {
      const cx = 145.1;
      const w = 8.2;
      const zFront = -22.15;
      const zBack = -22.95;

      const back = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.4, 4.25), remaxIntMat);
      back.position.set(cx, Y2F + 2.12, zBack);
      const fascia = new THREE.Mesh(new THREE.BoxGeometry(w, 1.02, 0.24), darkAnodizedMat);
      fascia.position.set(cx, Y2F + 3.15, zFront);
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 0.94), remaxSignMat);
      sign.position.set(cx, Y2F + 3.15, zFront + 0.13);
      for (const dx of [-w * 0.5 + 0.28, w * 0.5 - 0.28]) {
        const pier = new THREE.Mesh(new THREE.BoxGeometry(0.56, 4.25, 0.88), darkAnodizedMat);
        pier.position.set(cx + dx, Y2F + 2.12, (zFront + zBack) * 0.5);
        staticStage.add(pier);
      }
      staticStage.add(back, fascia, sign);
    }

    // 7D. 2F RIGHT LIT PORTAL: HOT-PINK `POP MART` Flagship (x = 152.0..169.5, z = -22.15!)
    //     Bold glowing white POP MART logo centered cleanly at x = 163.0 (sx = 73..79%, 100% CLEAR of col[8]!)
    {
      const cx = 160.75;
      const w = 17.5;
      const zFront = -22.15;
      const zBack = -22.95;

      const back = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.5, 4.35), popMartIntMat);
      back.position.set(cx, Y2F + 2.18, zBack);
      const ceil = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.4, 0.88), whiteLedBloomMat);
      ceil.rotation.x = Math.PI / 2;
      ceil.position.set(cx, Y2F + 4.36, (zFront + zBack) * 0.5);

      const fascia = new THREE.Mesh(new THREE.BoxGeometry(w, 1.18, 0.26), hotPinkMat);
      fascia.position.set(cx, Y2F + 3.74, zFront);

      const signMain = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 1.06), popMartSignMat);
      signMain.position.set(163.0, Y2F + 3.74, zFront + 0.145);

      for (const dx of [-w * 0.5 + 0.38, w * 0.5 - 0.38]) {
        const pier = new THREE.Mesh(new THREE.BoxGeometry(0.76, 4.42, 0.90), hotPinkMat);
        pier.position.set(cx + dx, Y2F + 2.21, (zFront + zBack) * 0.5);
        staticStage.add(pier);
      }
      for (const bx of [156.0, 161.8, 166.4]) {
        const counter = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.96, 0.54), popYellowMat);
        counter.position.set(bx, Y2F + 0.48, zBack + 0.30);
        staticStage.add(counter);
      }
      staticStage.add(back, ceil, fascia, signMain);
    }
  }

  // ==========================================================================
  // INTERNAL PURE-THREE STATIC GEOMETRY BATCHER (~40 draw calls, <11k tris!)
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
