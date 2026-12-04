// ============================================================================
// POV-31 HERO BUILDER — 2F–5F THE OVAL CATHEDRAL (Phase 4 Final Polish)
// Dome Maintenance Hoist, Clean 4-Cable Rigging, Anchored Crisscrossing
// Escalators w/ 3D Illuminated White Ribbed Undersides & WINDLAB Wrap,
// 2F Dark-Coffer Diamond Ceiling + HONOR / REMAX / POP MART + 6 Shoppers,
// 3F XZQT + SALE Banners, 4F CELLINI & 5F stanzo Glazed Luxury Showrooms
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
    color: '#f1f3f5',
    roughness: 0.36,
    metalness: 0.08
  });

  // Shaded non-emissive architectural light-grey plaster for balcony fascias & bulkheads
  // (0 emissive & <= 0.85 albedo so balconies NEVER bloom white under selective UnrealBloom!)
  const balconyPlasterTex = makeCanvasTex(256, 256, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.0, '#dedcd6');
    g.addColorStop(0.55, '#ceccc6');
    g.addColorStop(0.88, '#b2b4ba');
    g.addColorStop(1.0, '#8d929b');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
  });
  const balconyPlasterMat = new THREE.MeshStandardMaterial({
    color: '#d8d6d0',
    map: balconyPlasterTex,
    emissive: '#000000',
    emissiveIntensity: 0.0,
    roughness: 0.54,
    metalness: 0.04,
    side: THREE.DoubleSide
  });

  // Deep shadowed charcoal-slate acoustic coffer ceiling behind 2F white diamond LED channels
  const darkCofferCeilTex = makeCanvasTex(256, 256, (c, w, h) => {
    c.fillStyle = '#252932';
    c.fillRect(0, 0, w, h);
    const g = c.createRadialGradient(w * 0.5, h * 0.5, 10, w * 0.5, h * 0.5, w * 0.65);
    g.addColorStop(0, '#343944');
    g.addColorStop(1, '#1d2129');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
  }, { repeatX: 4, repeatY: 2 });
  const darkCofferCeilMat = new THREE.MeshStandardMaterial({
    map: darkCofferCeilTex,
    roughness: 0.78,
    metalness: 0.06,
    side: THREE.DoubleSide
  });

  const soffitShadowMat = new THREE.MeshStandardMaterial({
    color: '#1b1f27',
    roughness: 0.72,
    metalness: 0.18,
    side: THREE.DoubleSide
  });
  const darkAnodizedMat = new THREE.MeshStandardMaterial({
    color: '#1a1e25',
    roughness: 0.34,
    metalness: 0.72
  });
  // Sleek warm gunmetal-charcoal column flute core (softer, more refined than harsh pitch-black barcode!)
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
  const gunmetalCladMat = new THREE.MeshStandardMaterial({
    color: '#303640',
    roughness: 0.28,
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
  const brushedBrassMat = new THREE.MeshStandardMaterial({
    color: '#d4af52',
    roughness: 0.26,
    metalness: 0.84
  });
  const rubberHandrailMat = new THREE.MeshStandardMaterial({
    color: '#13161b',
    roughness: 0.26,
    metalness: 0.18
  });

  // Subtle dark-tinted reflective architectural showroom glass (creates true glass depth over warm 3D rooms!)
  const showroomGlassMat = new THREE.MeshStandardMaterial({
    color: '#1c2632',
    roughness: 0.08,
    metalness: 0.36,
    transparent: true,
    opacity: 0.24,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const escGlassMat = new THREE.MeshStandardMaterial({
    color: '#cfe4ee',
    roughness: 0.08,
    metalness: 0.16,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const domeDaylightVeilMat = new THREE.MeshStandardMaterial({
    color: '#d6e4ef',
    emissive: '#c8dceb',
    emissiveIntensity: 0.24,
    roughness: 0.30,
    metalness: 0.05,
    transparent: true,
    opacity: 0.24,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const whiteLedBloomMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#fffef5',
    emissiveIntensity: 1.38,
    roughness: 0.18,
    metalness: 0.0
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
    emissiveIntensity: 1.34,
    roughness: 0.18,
    metalness: 0.0,
    side: THREE.DoubleSide
  });
  // Warm softly illuminated landing soffit panel strictly below 1.25 bloom threshold (crisp architectural glow, zero fog!)
  const landingGlowMat = new THREE.MeshStandardMaterial({
    color: '#f2ece0',
    emissive: '#f0e6d2',
    emissiveIntensity: 0.68,
    roughness: 0.32,
    metalness: 0.0,
    side: THREE.DoubleSide
  });
  const hotPinkMat = new THREE.MeshStandardMaterial({
    color: '#d9116a',
    emissive: '#d9116a',
    emissiveIntensity: 0.72,
    roughness: 0.28,
    metalness: 0.08
  });
  const popYellowMat = new THREE.MeshStandardMaterial({
    color: '#f5cc27',
    emissive: '#eab308',
    emissiveIntensity: 0.42,
    roughness: 0.34,
    metalness: 0.04
  });
  const honorWhiteMat = new THREE.MeshStandardMaterial({
    color: '#dce2ea',
    emissive: '#000000',
    emissiveIntensity: 0.0,
    roughness: 0.34,
    metalness: 0.14
  });
  const neutralApronMat = new THREE.MeshStandardMaterial({
    color: '#d4d2cc',
    roughness: 0.48,
    metalness: 0.06
  });

  // Rich moody showroom interior furniture materials
  const walnutFloorMat = new THREE.MeshStandardMaterial({ color: '#4c3828', roughness: 0.46, metalness: 0.05 });
  const darkStoneFloorMat = new THREE.MeshStandardMaterial({ color: '#383634', roughness: 0.38, metalness: 0.08 });
  const darkShowroomCeilMat = new THREE.MeshStandardMaterial({ color: '#242220', roughness: 0.72, metalness: 0.06, side: THREE.DoubleSide });
  const sofaCognacMat = new THREE.MeshStandardMaterial({ color: '#9c5228', roughness: 0.54, metalness: 0.05 });
  const sofaCreamMat = new THREE.MeshStandardMaterial({ color: '#e6dfd3', roughness: 0.68, metalness: 0.02 });
  const sofaCharcoalMat = new THREE.MeshStandardMaterial({ color: '#262b34', roughness: 0.66, metalness: 0.05 });
  const sofaTaupeMat = new THREE.MeshStandardMaterial({ color: '#827668', roughness: 0.64, metalness: 0.04 });
  const marbleTopMat = new THREE.MeshStandardMaterial({ color: '#f3efe8', roughness: 0.22, metalness: 0.06 });

  // Shopper silhouette materials (grounded casual dark wardrobe matching photo silhouettes)
  const shopperDarkMat = new THREE.MeshStandardMaterial({ color: '#1b1f26', roughness: 0.76, metalness: 0.04 });
  const shopperNavyMat = new THREE.MeshStandardMaterial({ color: '#253245', roughness: 0.74, metalness: 0.04 });
  const shopperOliveMat = new THREE.MeshStandardMaterial({ color: '#3b4238', roughness: 0.78, metalness: 0.04 });
  const shopperCreamMat = new THREE.MeshStandardMaterial({ color: '#d8d3c9', roughness: 0.74, metalness: 0.02 });
  const shopperSkinMat = new THREE.MeshStandardMaterial({ color: '#c49674', roughness: 0.68, metalness: 0.02 });

  // Grounded soft radial AO contact shadow disc material
  const aoDiscTex = makeCanvasTex(128, 128, (c, w, h) => {
    const g = c.createRadialGradient(w * 0.5, h * 0.5, 4, w * 0.5, h * 0.5, w * 0.48);
    g.addColorStop(0, 'rgba(10, 12, 16, 0.62)');
    g.addColorStop(0.55, 'rgba(10, 12, 16, 0.28)');
    g.addColorStop(1, 'rgba(10, 12, 16, 0.0)');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
  });
  const aoDiscMat = new THREE.MeshStandardMaterial({
    map: aoDiscTex,
    transparent: true,
    depthWrite: false,
    roughness: 1.0,
    metalness: 0.0
  });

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
    yg.addColorStop(0, '#9e8210');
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
    c.font = '900 78px "Montserrat", "Arial Black", sans-serif';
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

  // 3. Illuminated Transverse White-Slatted Ribbed Escalator Underside Texture (512x256)
  //    High-contrast deep charcoal interstitial gaps between sharp glowing white transverse slats!
  const escSlatTex = makeCanvasTex(512, 256, (c, w, h) => {
    c.fillStyle = '#0d1016';
    c.fillRect(0, 0, w, h);
    const step = 24;
    for (let x = 0; x < w; x += step) {
      c.fillStyle = '#ffffff';
      c.fillRect(x, 14, 11, h - 28);
      c.fillStyle = '#2b323e';
      c.fillRect(x + 11, 14, 4, h - 28);
      c.fillStyle = '#0a0d12';
      c.fillRect(x + 15, 14, 9, h - 28);
    }
    c.fillStyle = '#2a303a';
    c.fillRect(0, 0, w, 12);
    c.fillRect(0, h - 12, w, 12);
  }, { repeatX: 6, repeatY: 1 });
  const escSlatMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    map: escSlatTex,
    emissive: '#fffdf7',
    emissiveMap: escSlatTex,
    emissiveIntensity: 0.96,
    roughness: 0.28,
    metalness: 0.10
  });

  // 5. 3F XZQT Bold Vertical Black & Red SALE Banner (512x1024)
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

  // 6. 3F XZQT Horizontal Showroom Plaque (512x160)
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
    c.fillStyle = '#0f1217';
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
    emissiveIntensity: 1.08,
    roughness: 0.26,
    metalness: 0.18
  });

  // 8. 5F LEFT HERO: Razor-Sharp Glowing Pure-White Lowercase "s t a n z o" over Deep Dark Backing (1024x256)
  //    NO shadowBlur alpha smear — crisp high-contrast dark gallery glass + blazing white backlit letters!
  const stanzoLeftTex = makeCanvasTex(1024, 256, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#131720');
    bg.addColorStop(1, '#1d222d');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#ffffff';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '800 166px "Montserrat", "Segoe UI", Arial, sans-serif';
    c.fillText('s t a n z o', w * 0.5, h * 0.56);
  });
  const stanzoLeftMat = new THREE.MeshStandardMaterial({
    map: stanzoLeftTex,
    emissive: '#ffffff',
    emissiveMap: stanzoLeftTex,
    emissiveIntensity: 1.55,
    roughness: 0.18,
    metalness: 0.08,
    side: THREE.DoubleSide
  });

  // 9. 5F RIGHT HERO: Crisp Right-Side-Up Vertical Matte-Black "stanzo" Banner (512x1024)
  //    Clean upright stacked vertical typography (S-T-A-N-Z-O reading clearly top-to-bottom — ZERO mirroring!)
  //    PLUS matching subtle horizontal header reading clearly from 2F!
  const stanzoVertTex = makeCanvasTex(512, 1024, (c, w, h) => {
    c.fillStyle = '#090b0f';
    c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(255,255,255,0.22)';
    c.lineWidth = 8;
    c.strokeRect(14, 14, w - 28, h - 28);
    // Cleanly readable vertical bottom-to-top rotated -90° ONLY if big/crisp — even cleaner:
    // crisp stacked lowercase letters reading naturally top-to-bottom 's / t / a / n / z / o' (zero sideways ambiguity!)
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

  // 10A. Moody Dark-Warm Luxury Furniture Showroom Interior Backwall (3F XZQT & 4F CELLINI — 1024x512)
  //      Deep espresso/charcoal gallery backdrop lit by dramatic warm golden wall-wash spotlight cones!
  const showroomWallTex = makeCanvasTex(1024, 512, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.0, '#181512');
    bg.addColorStop(0.28, '#2c251f');
    bg.addColorStop(0.74, '#3e3328');
    bg.addColorStop(1.0, '#1d1915');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    for (let x = 0; x < w; x += 256) {
      // Dark smoked-walnut architectural louver feature column
      c.fillStyle = '#241a12';
      c.fillRect(x, 0, 48, h);
      for (let s = 4; s < 46; s += 9) {
        c.fillStyle = '#3b2b1d';
        c.fillRect(x + s, 0, 3, h);
      }

      // Warm golden theatrical wall-wash spotlight pool
      const sp = c.createRadialGradient(x + 152, 95, 12, x + 152, 190, 148);
      sp.addColorStop(0.0, 'rgba(255, 224, 155, 0.92)');
      sp.addColorStop(0.45, 'rgba(180, 132, 76, 0.42)');
      sp.addColorStop(1.0, 'rgba(30, 24, 19, 0.0)');
      c.fillStyle = sp;
      c.fillRect(x + 48, 0, 208, h);

      // Warm backlit luxury framed gallery art canvas
      c.fillStyle = '#12100e';
      c.fillRect(x + 100, 132, 104, 142);
      const art = c.createLinearGradient(x + 106, 138, x + 198, 268);
      art.addColorStop(0.0, '#d8c29d');
      art.addColorStop(0.5, '#8c663d');
      art.addColorStop(1.0, '#2b221a');
      c.fillStyle = art;
      c.fillRect(x + 106, 138, 92, 130);

      // Warm recessed floor-base cove glow line
      c.fillStyle = 'rgba(255, 214, 142, 0.45)';
      c.fillRect(x + 56, h - 22, 192, 6);
    }
  }, { repeatX: 2, repeatY: 1 });
  const showroomWallMat = new THREE.MeshStandardMaterial({
    map: showroomWallTex,
    emissive: '#ffdfae',
    emissiveMap: showroomWallTex,
    emissiveIntensity: 0.72,
    roughness: 0.56,
    metalness: 0.06,
    side: THREE.DoubleSide
  });

  // 10B. 5F Moody Architectural Gallery Backwall (Dark charcoal-bronze w/ warm golden right highlight)
  const gallery5FLeftMat = new THREE.MeshStandardMaterial({
    color: '#191e26',
    emissive: '#141922',
    emissiveIntensity: 0.25,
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
    // Warm architectural coffer skylight glow on upper right gallery ceiling
    const gl = c.createRadialGradient(w * 0.35, h * 0.28, 12, w * 0.35, h * 0.45, 220);
    gl.addColorStop(0, 'rgba(255, 244, 210, 0.92)');
    gl.addColorStop(1, 'rgba(255, 220, 160, 0.0)');
    c.fillStyle = gl;
    c.fillRect(0, 0, w, h);
  });
  const gallery5FRightMat = new THREE.MeshStandardMaterial({
    map: gallery5FRightTex,
    emissive: '#ffe8bc',
    emissiveMap: gallery5FRightTex,
    emissiveIntensity: 0.72,
    roughness: 0.50,
    metalness: 0.05,
    side: THREE.DoubleSide
  });

  // 11. 2F HONOR Lit Tech Flagship Fascia & Interior (1024x256 / 1024x512)
  const honorSignTex = makeCanvasTex(1024, 256, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#eef2f6');
    g.addColorStop(0.5, '#ffffff');
    g.addColorStop(1, '#dce3ec');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#1e293b';
    c.fillRect(0, 0, w, 14);
    c.fillRect(0, h - 10, w, 10);
    c.fillStyle = '#0f172a';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '800 122px "Montserrat", "Segoe UI", Arial, sans-serif';
    c.fillText('H O N O R', w * 0.5, h * 0.53);
  });
  const honorSignMat = new THREE.MeshStandardMaterial({
    map: honorSignTex,
    emissive: '#ffffff',
    emissiveMap: honorSignTex,
    emissiveIntensity: 0.68,
    roughness: 0.26,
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
    emissiveIntensity: 0.46,
    roughness: 0.38,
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
    emissive: '#ff2f8e',
    emissiveMap: popMartSignTex,
    emissiveIntensity: 0.86,
    roughness: 0.26,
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
    emissiveIntensity: 0.52,
    roughness: 0.34,
    metalness: 0.04
  });

  // 14. Neutral Modern Luxury East Gallery Screen (masks far-right red SK-II bleed cleanly!)
  const eastGalleryTex = makeCanvasTex(512, 512, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#eae6de');
    bg.addColorStop(0.24, '#f4f1ea');
    bg.addColorStop(0.26, '#272b33');
    bg.addColorStop(0.95, '#3b3732');
    bg.addColorStop(1, '#23262c');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    // Subtle neutral sunlit boutique vitrine bays
    for (let x = 28; x < w - 28; x += 156) {
      const vg = c.createLinearGradient(x, 148, x, 460);
      vg.addColorStop(0, '#4f463a');
      vg.addColorStop(0.45, '#d6c7ae');
      vg.addColorStop(1, '#635747');
      c.fillStyle = vg;
      c.fillRect(x, 148, 132, 320);
      c.strokeStyle = '#1b1e24';
      c.lineWidth = 6;
      c.strokeRect(x, 148, 132, 320);
    }
  });
  const eastGalleryMat = new THREE.MeshStandardMaterial({
    map: eastGalleryTex,
    emissive: '#f5e8d0',
    emissiveMap: eastGalleryTex,
    emissiveIntensity: 0.32,
    roughness: 0.42,
    metalness: 0.08
  });

  // Helper: add a lean open-ended tubular strut oriented between two 3D points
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
  // 1. CENTERED OVERHEAD DOME MAINTENANCE HOIST DRUM, DEEPENED OPEN RING
  //    TRUSS, YELLOW-AND-BLACK PULLEY BLOCK & 4 CLEAN TAUT SUSPENSION CABLES
  //    (Centered at (138.0, 34.2, 0.0); ZERO 16-cable spider web!)
  // ==========================================================================
  {
    const hx = ov.cx;
    const hy = 34.2;
    const hz = ov.cz;

    // Clean matte-white architectural drum outer shroud (open-bottomed)
    const shroud = new THREE.Mesh(new THREE.CylinderGeometry(2.38, 2.35, 2.28, 18, 1, true), satinWhiteMat);
    shroud.position.set(hx, hy + 0.14, hz);
    staticStage.add(shroud);

    // Sleek brushed-steel top & bottom beveled lip rings
    for (const ry of [hy + 1.28, hy - 1.00]) {
      const lip = new THREE.Mesh(new THREE.TorusGeometry(2.37, 0.058, 4, 14), brushedSteelMat);
      lip.rotation.x = Math.PI / 2;
      lip.position.set(hx, ry, hz);
      staticStage.add(lip);
    }

    // Deep recessed dark mechanical interior cavity inside drum bottom
    const recessDisc = new THREE.Mesh(new THREE.CircleGeometry(2.30, 12), darkAnodizedMat);
    recessDisc.rotation.x = Math.PI / 2;
    recessDisc.position.set(hx, hy - 0.56, hz);
    staticStage.add(recessDisc);

    // DEEPENED OPEN 3D CIRCULAR STEEL RING TRUSS UNDERCARRIAGE (y = hy-1.26 .. hy-0.78!)
    const ringUpper = new THREE.Mesh(new THREE.TorusGeometry(2.22, 0.052, 4, 12), satinWhiteMat);
    ringUpper.rotation.x = Math.PI / 2;
    ringUpper.position.set(hx, hy - 0.80, hz);
    const ringLower = new THREE.Mesh(new THREE.TorusGeometry(2.14, 0.054, 4, 12), satinWhiteMat);
    ringLower.rotation.x = Math.PI / 2;
    ringLower.position.set(hx, hy - 1.24, hz);
    const ringMid = new THREE.Mesh(new THREE.TorusGeometry(1.38, 0.044, 4, 10), brushedSteelMat);
    ringMid.rotation.x = Math.PI / 2;
    ringMid.position.set(hx, hy - 1.18, hz);
    const ringHub = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.052, 4, 8), darkAnodizedMat);
    ringHub.rotation.x = Math.PI / 2;
    ringHub.position.set(hx, hy - 1.16, hz);
    staticStage.add(ringUpper, ringLower, ringMid, ringHub);

    // 8 deep vertical lattice struts + diagonal web + radial spokes inside open ring truss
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

    // Dark-teal industrial hoist winch motor housing & grooved horizontal cable drum
    const winchCasing = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.74, 0.92), winchTealMat);
    winchCasing.position.set(hx, hy - 1.42, hz);
    const winchGear = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.30, 1.02, 10), darkAnodizedMat);
    winchGear.rotation.z = Math.PI / 2;
    winchGear.position.set(hx, hy - 1.50, hz);
    staticStage.add(winchCasing, winchGear);

    // Open 4-Post Descending Steel Truss Work Cradle (y = 30.35 .. 33.00)
    const cradleTopY = hy - 1.18;
    const cradleMidY = hy - 3.38;
    const cradleBotY = hy - 3.84;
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
        new THREE.Vector3(hx + cx0, cradleTopY - 0.55, hz + cz0),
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

    // Cantilevered lower steel work-cradle stabilizer bumper bars
    for (const sgn of [-1, 1]) {
      const outX = new THREE.Mesh(new THREE.BoxGeometry(2.65, 0.085, 0.085), satinWhiteMat);
      outX.position.set(hx, cradleBotY, hz + sgn * halfW);
      const outZ = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.085, 2.65), satinWhiteMat);
      outZ.position.set(hx + sgn * halfW, cradleBotY, hz);
      staticStage.add(outX, outZ);
    }

    // Vertical twin wire hoist cables dropping straight from winch to yellow-black pulley block
    const pulleyY = hy - 2.62; // 31.58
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

    // Signature Yellow-and-Black Hazard-Striped Pulley Sheave Block + Forged Steel Hook
    const pulleyBlock = new THREE.Mesh(new THREE.CylinderGeometry(0.40, 0.40, 0.30, 12), pulleyMat);
    pulleyBlock.rotation.x = Math.PI / 2;
    pulleyBlock.position.set(hx, pulleyY, hz);
    const pulleyClevis = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.24, 0.34), darkAnodizedMat);
    pulleyClevis.position.set(hx, pulleyY + 0.36, hz);
    const hookShank = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.28, 6, 1, true), darkAnodizedMat);
    hookShank.position.set(hx, pulleyY - 0.44, hz);
    const hookCurve = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.044, 5, 10, Math.PI * 1.4), darkAnodizedMat);
    hookCurve.position.set(hx, pulleyY - 0.64, hz);
    hookCurve.rotation.z = Math.PI * 0.72;
    staticStage.add(pulleyBlock, pulleyClevis, hookShank, hookCurve);

    // 4 CLEAN TAUT STRUCTURAL SUSPENSION CABLES TO DOME RING (Replaces 16-cable spider web!)
    // 2 primary upper diagonal guy cables sweeping cleanly up-left & up-right to dome ring beam (y=41.25)
    // + 2 clean lateral stabilizer cables anchoring cleanly into the 5F white concrete parapet collar (y=36.45, ZERO glass piercing!)
    const upperGuyDegs = [218, 322];
    for (const deg of upperGuyDegs) {
      const a = (deg * Math.PI) / 180;
      const pStart = new THREE.Vector3(hx + Math.cos(a) * 2.36, hy + 1.08, hz + Math.sin(a) * 2.36);
      const pEnd = new THREE.Vector3(hx + Math.cos(a) * (ov.rx + 0.08), 41.22, hz + Math.sin(a) * (ov.rz + 0.08));
      addStrut(staticStage, pStart, pEnd, 0.048, darkSteelCableMat, 5);
      // Sleek turnbuckle sleeve near hoist drum
      addStrut(staticStage, pStart.clone().lerp(pEnd, 0.14), pStart.clone().lerp(pEnd, 0.20), 0.072, brushedSteelMat, 5);
    }
    const lateralDegs = [192, 348];
    for (const deg of lateralDegs) {
      const a = (deg * Math.PI) / 180;
      const pStart = new THREE.Vector3(hx + Math.cos(a) * 2.36, hy - 0.10, hz + Math.sin(a) * 2.36);
      const pEnd = new THREE.Vector3(hx + Math.cos(a) * (ov.rx + 0.02), 36.22, hz + Math.sin(a) * (ov.rz + 0.02));
      addStrut(staticStage, pStart, pEnd, 0.042, darkSteelCableMat, 5);
    }
  }

  // ==========================================================================
  // 2. SUNLIT STEEL-TRUSSED SKYLIGHT DOME, CATWALK & TOP-RIGHT BRIDGE CLADDING
  // ==========================================================================
  {
    const domeBaseY = 41.2;
    const domeH = 5.25;

    // Bright sunlit tropical daylight glass glaze veil inside the elliptical dome
    const veilGeo = new THREE.SphereGeometry(1, 16, 6, 0, Math.PI * 2, 0, Math.PI * 0.49);
    const veilMesh = new THREE.Mesh(veilGeo, domeDaylightVeilMat);
    veilMesh.scale.set(ov.rx + 0.2, domeH - 0.08, ov.rz + 0.2);
    veilMesh.position.set(ov.cx, domeBaseY + 0.05, ov.cz);
    staticStage.add(veilMesh);

    // 2 Concentric Structural Steel Elliptical Purlin Rings inside the skylight dome
    for (const phi of [0.34, 0.72]) {
      const rScale = Math.cos(phi);
      const ry = domeBaseY + Math.sin(phi) * domeH;
      const segs = 16;
      for (let i = 0; i < segs; i++) {
        const a1 = (i / segs) * Math.PI * 2;
        const a2 = ((i + 1) / segs) * Math.PI * 2;
        const p1 = new THREE.Vector3(ov.cx + Math.cos(a1) * (ov.rx + 0.28) * rScale, ry, ov.cz + Math.sin(a1) * (ov.rz + 0.28) * rScale);
        const p2 = new THREE.Vector3(ov.cx + Math.cos(a2) * (ov.rx + 0.28) * rScale, ry, ov.cz + Math.sin(a2) * (ov.rz + 0.28) * rScale);
        addStrut(staticStage, p1, p2, 0.072, brushedSteelMat, 4);
      }
    }

    // Iconic Grey Ribbed Overhead Dome Maintenance Steel Catwalk Truss (upper-left to dome center)
    const cwStart = new THREE.Vector3(124.8, 40.95, -6.3);
    const cwEnd = new THREE.Vector3(135.2, 43.45, -1.6);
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
    // (Removed glowing white top-right bridgeSoffitWrap + bridgeGlowStrip slab per #345/#358!)
  }

  // ==========================================================================
  // 3. 5F `stanzo` LUXURY GALLERY TIER (y = 35.6 .. 41.2)
  // ==========================================================================
  {
    const parapet5F = buildEllipseArcWall(ov.rx + 0.02, ov.rz + 0.02, 35.58, 36.82, 188, 352, 26, balconyPlasterMat);
    const shadow5F = buildEllipseArcWall(ov.rx + 0.01, ov.rz + 0.01, 35.48, 35.60, 188, 352, 24, soffitShadowMat);
    const crown5F = buildEllipseArcWall(ov.rx + 0.04, ov.rz + 0.04, 40.52, 41.24, 188, 352, 26, balconyPlasterMat);
    staticStage.add(parapet5F, shadow5F, crown5F);

    const wings5F = [
      { d0: 192, d1: 236, isLeft: true },
      { d0: 304, d1: 344, isLeft: false }
    ];
    for (const w of wings5F) {
      const back5F = buildEllipseArcWall(
        ov.rx + 0.94,
        ov.rz + 0.94,
        36.75,
        40.55,
        w.d0,
        w.d1,
        12,
        w.isLeft ? gallery5FLeftMat : gallery5FRightMat
      );
      const glass5F = buildEllipseArcWall(ov.rx + 0.14, ov.rz + 0.14, 36.80, 40.52, w.d0, w.d1, 12, showroomGlassMat);
      const ceilGlow5F = buildEllipseSectorFloor(
        ov.rx + 0.16,
        ov.rz + 0.16,
        ov.rx + 0.94,
        ov.rz + 0.94,
        40.44,
        w.d0,
        w.d1,
        10,
        w.isLeft ? darkShowroomCeilMat : landingGlowMat,
        true
      );
      staticStage.add(back5F, glass5F, ceilGlow5F);

      // Clean dark-anodized mullions (mulCount = 6 so right bay centers at 320.6° cleanly between mullions!)
      const mulCount = 6;
      for (let m = 0; m <= mulCount; m++) {
        const deg = w.d0 + (m / mulCount) * (w.d1 - w.d0);
        // Keep left glowing stanzo sign bay unobstructed in center
        if (w.isLeft && deg > 195 && deg < 221) continue;
        const a = (deg * Math.PI) / 180;
        const mx = ov.cx + Math.cos(a) * (ov.rx + 0.12);
        const mz = ov.cz + Math.sin(a) * (ov.rz + 0.12);
        const mul = new THREE.Mesh(new THREE.BoxGeometry(0.075, 3.74, 0.095), darkAnodizedMat);
        mul.position.set(mx, 38.66, mz);
        mul.rotation.y = Math.atan2(-Math.sin(a) * ov.rx, Math.cos(a) * ov.rz);
        staticStage.add(mul);
      }
      for (const ty of [39.42]) {
        const tr = buildEllipseArcWall(ov.rx + 0.11, ov.rz + 0.11, ty - 0.035, ty + 0.035, w.d0, w.d1, 10, darkAnodizedMat);
        staticStage.add(tr);
      }
    }

    // HERO NW 5F: Razor-Sharp Glowing Pure-White Lowercase "s t a n z o" Block Letters over Dark Glazed Bay!
    // Placed proudly at ov.rx + 0.08 so ZERO glass washout or mullion clipping occurs!
    const stanzoLeftArc = buildEllipseArcWall(ov.rx + 0.08, ov.rz + 0.08, 37.02, 39.02, 194, 222, 10, stanzoLeftMat);
    staticStage.add(stanzoLeftArc);

    // HERO NE 5F: Crisp Right-Side-Up Vertical Matte-Black "stanzo" Banner dead-center between mullions (320.6°)!
    {
      const a = (320.6 * Math.PI) / 180;
      const bx = ov.cx + Math.cos(a) * (ov.rx + 0.22);
      const bz = ov.cz + Math.sin(a) * (ov.rz + 0.22);
      const banner = new THREE.Mesh(new THREE.PlaneGeometry(1.78, 3.64), stanzoVertMat);
      banner.position.set(bx, 38.66, bz);
      banner.lookAt(ov.cx, 38.66, ov.cz);
      staticStage.add(banner);
    }

    // Center 5F Architectural White Recessed Escalator Crown Bulkhead (237..303°)
    const center5FBack = buildEllipseArcWall(ov.rx + 1.45, ov.rz + 1.45, 36.75, 40.55, 237, 303, 10, balconyPlasterMat);
    const center5FCeil = buildEllipseSectorFloor(ov.rx + 0.04, ov.rz + 0.04, ov.rx + 1.45, ov.rz + 1.45, 40.48, 237, 303, 10, landingGlowMat, true);
    staticStage.add(center5FBack, center5FCeil);
  }

  // ==========================================================================
  // 4 & 5. STACKED 3F `XZQT` + 4F `CELLINI` CURVED GLAZED LUXURY FURNITURE
  //        SHOWROOMS WITH MOODY WARM-LIT 3D INTERIORS & PENDANT GLOBES
  // ==========================================================================
  function addFurnitureVignette(parent, x, y, z, rotY, variant = 0) {
    const fg = new THREE.Group();
    fg.position.set(x, y, z);
    fg.rotation.y = rotY;

    // Elevated dark-walnut display plinth (h=0.42m) so 3D sofas/tables sit cleanly ABOVE the Oval slab occlusion line!
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.42, 2.2), walnutFloorMat);
    plinth.position.set(0, 0.23, 0);
    fg.add(plinth);
    const py = 0.44;

    const sofaMat = variant === 0 ? sofaCognacMat : variant === 1 ? sofaCreamMat : variant === 2 ? sofaCharcoalMat : sofaTaupeMat;

    if (variant === 2) {
      // Sculptural Italian Marble Dining Table + 4 High-Back Upholstered Dining Chairs
      const dTop = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.09, 1.08), marbleTopMat);
      dTop.position.set(0, py + 0.80, 0);
      const dPedL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.78, 0.56), darkAnodizedMat);
      dPedL.position.set(-0.72, py + 0.39, 0);
      const dPedR = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.78, 0.56), darkAnodizedMat);
      dPedR.position.set(0.72, py + 0.39, 0);
      fg.add(dTop, dPedL, dPedR);
      for (const cx of [-0.62, 0.62]) {
        for (const cz of [-0.72, 0.72]) {
          const seat = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.10, 0.46), sofaCreamMat);
          seat.position.set(cx, py + 0.48, cz);
          const back = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.56, 0.09), sofaCreamMat);
          back.position.set(cx, py + 0.78, cz + (cz > 0 ? 0.20 : -0.20));
          fg.add(seat, back);
        }
      }
    } else {
      // Bold Sculpted High-Back Modern Italian Sectional Sofa + Marble Coffee Table
      const base = new THREE.Mesh(new THREE.BoxGeometry(2.68, 0.42, 0.98), sofaMat);
      base.position.set(0, py + 0.21, -0.34);
      const back = new THREE.Mesh(new THREE.BoxGeometry(2.68, 0.74, 0.24), sofaMat);
      back.position.set(0, py + 0.72, -0.74);
      const armL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.56, 0.98), sofaMat);
      armL.position.set(-1.24, py + 0.48, -0.34);
      const armR = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.56, 0.98), sofaMat);
      armR.position.set(1.24, py + 0.48, -0.34);
      const cTop = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.08, 0.72), marbleTopMat);
      cTop.position.set(0.22, py + 0.44, 0.54);
      const cBase = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.38, 0.48), brushedBrassMat);
      cBase.position.set(0.22, py + 0.21, 0.54);
      fg.add(base, back, armL, armR, cTop, cBase);
    }

    // Tall Sculpted Brushed-Brass Designer Floor Lamp w/ Bright Warm Glowing Shade (reaches yFloor + 2.75m!)
    const lPole = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.036, 2.05, 4, 1, true), brushedBrassMat);
    lPole.position.set(1.48, py + 1.02, -0.35);
    const lShade = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.36, 0.42, 8, 1, true), warmDownlightMat);
    lShade.position.set(1.48, py + 2.15, -0.35);
    fg.add(lPole, lShade);

    // Warm Glowing Twin Suspended Designer Pendant Globes (unmistakably visible through upper tinted glass!)
    const globeGeo = new THREE.SphereGeometry(0.24, 6, 4);
    const pendOffsets = [
      [-0.48, 3.65, 0.16],
      [0.42, 3.32, 0.22]
    ];
    for (const [px, pyG, pz] of pendOffsets) {
      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 4.95 - pyG, 4, 1, true), darkAnodizedMat);
      cord.position.set(px, (4.95 + pyG) * 0.5, pz);
      const globe = new THREE.Mesh(globeGeo, warmDownlightMat);
      globe.position.set(px, pyG, pz);
      fg.add(cord, globe);
    }

    parent.add(fg);
  }

  const showroomTiers = [
    { yFloor: Y3F, yCeil: Y3F + 5.08, floorMat: walnutFloorMat, isCellini: false },
    { yFloor: Y4F, yCeil: Y4F + 5.08, floorMat: darkStoneFloorMat, isCellini: true }
  ];

  const showroomArcs = [
    { d0: 192, d1: 236, side: 'NW' },
    { d0: 304, d1: 342, side: 'NE' }
  ];

  const glassRx = ov.rx + 1.75;
  const glassRz = ov.rz + 1.75;
  const backRx = ov.rx + 5.05;
  const backRz = ov.rz + 5.05;

  for (const tier of showroomTiers) {
    const y0 = tier.yFloor;
    const y1 = tier.yCeil;
    const h = y1 - y0;

    // Shaded curved balcony fascia + crisp dark recessed underside AO drip groove!
    const rimBand = buildEllipseArcWall(ov.rx + 0.06, ov.rz + 0.06, y0 - 0.98, y0 - 0.02, 188, 352, 28, balconyPlasterMat);
    const rimShadow = buildEllipseArcWall(ov.rx + 0.05, ov.rz + 0.05, y0 - 1.08, y0 - 0.96, 188, 352, 26, soffitShadowMat);
    staticStage.add(rimBand, rimShadow);

    for (const arc of showroomArcs) {
      const shFloor = buildEllipseSectorFloor(glassRx - 0.05, glassRz - 0.05, backRx, backRz, y0 + 0.04, arc.d0, arc.d1, 10, tier.floorMat, false);
      const shCeil = buildEllipseSectorFloor(glassRx - 0.05, glassRz - 0.05, backRx, backRz, y1 - 0.04, arc.d0, arc.d1, 10, darkShowroomCeilMat, true);
      const shBack = buildEllipseArcWall(backRx, backRz, y0, y1, arc.d0, arc.d1, 12, showroomWallMat);
      const shGlass = buildEllipseArcWall(glassRx, glassRz, y0 + 0.06, y1 - 0.06, arc.d0, arc.d1, 12, showroomGlassMat);
      staticStage.add(shFloor, shCeil, shBack, shGlass);

      for (const endDeg of [arc.d0, arc.d1]) {
        const a = (endDeg * Math.PI) / 180;
        const pIn = new THREE.Vector3(ov.cx + Math.cos(a) * glassRx, y0 + h * 0.5, ov.cz + Math.sin(a) * glassRz);
        const pOut = new THREE.Vector3(ov.cx + Math.cos(a) * backRx, y0 + h * 0.5, ov.cz + Math.sin(a) * backRz);
        const wLen = pIn.distanceTo(pOut);
        const endWall = new THREE.Mesh(new THREE.BoxGeometry(0.14, h, wLen), balconyPlasterMat);
        endWall.position.copy(pIn).lerp(pOut, 0.5);
        endWall.rotation.y = Math.atan2(pOut.x - pIn.x, pOut.z - pIn.z);
        staticStage.add(endWall);
      }

      // 6 clean glass bays per wing — every sign centered strictly at a bay midpoint (m + 0.5) -> ZERO mullion slicing!
      const mulN = 6;
      const bayCenter = (idx) => arc.d0 + ((idx + 0.5) / mulN) * (arc.d1 - arc.d0);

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

      // Warm glowing ceiling spot pools inside moody showroom ceiling
      for (let dl = 0; dl < 6; dl++) {
        const a = (bayCenter(dl) * Math.PI) / 180;
        const dx = ov.cx + Math.cos(a) * (glassRx + 1.25);
        const dz = ov.cz + Math.sin(a) * (glassRz + 1.25);
        const spot = new THREE.Mesh(new THREE.CircleGeometry(0.22, 8), warmDownlightMat);
        spot.rotation.x = Math.PI / 2;
        spot.position.set(dx, y1 - 0.06, dz);
        staticStage.add(spot);
      }

      // Populate 3 rich 3D elevated luxury furniture vignettes close behind the tinted glass (dr = +2.65m)!
      for (let v = 0; v < 3; v++) {
        const deg = arc.d0 + ((v + 0.5) / 3) * (arc.d1 - arc.d0);
        const a = (deg * Math.PI) / 180;
        const fx = ov.cx + Math.cos(a) * (glassRx + 0.95);
        const fz = ov.cz + Math.sin(a) * (glassRz + 0.95);
        const faceYaw = Math.atan2(ov.cx - fx, ov.cz - fz);
        addFurnitureVignette(staticStage, fx, y0, fz, faceYaw, (v + (tier.isCellini ? 1 : 0)) % 4);
      }

      // BAY-CENTERED SIGNAGE (100% clear between vertical mullions — ZERO mullion clipping!)
      if (tier.isCellini) {
        const bayIndices = arc.side === 'NW' ? [2] : [1, 4];
        for (const bi of bayIndices) {
          const a = (bayCenter(bi) * Math.PI) / 180;
          const sx = ov.cx + Math.cos(a) * (glassRx - 0.08);
          const sz = ov.cz + Math.sin(a) * (glassRz - 0.08);
          const plaque = new THREE.Mesh(new THREE.PlaneGeometry(3.45, 0.82), celliniMat);
          plaque.position.set(sx, y0 + 4.30, sz);
          plaque.lookAt(ov.cx, y0 + 4.30, ov.cz);
          staticStage.add(plaque);
        }
      } else {
        const saleBay = arc.side === 'NW' ? 2 : 4;
        {
          const a = (bayCenter(saleBay) * Math.PI) / 180;
          const bx = ov.cx + Math.cos(a) * (glassRx - 0.06);
          const bz = ov.cz + Math.sin(a) * (glassRz - 0.06);
          const saleBanner = new THREE.Mesh(new THREE.PlaneGeometry(1.88, 3.68), xzqtSaleMat);
          saleBanner.position.set(bx, y0 + 2.95, bz);
          saleBanner.lookAt(ov.cx, y0 + 2.95, ov.cz);
          staticStage.add(saleBanner);
        }
        const plaqueBay = arc.side === 'NW' ? 4 : 1;
        {
          const a = (bayCenter(plaqueBay) * Math.PI) / 180;
          const px = ov.cx + Math.cos(a) * (glassRx - 0.06);
          const pz = ov.cz + Math.sin(a) * (glassRz - 0.06);
          const xzPlaque = new THREE.Mesh(new THREE.PlaneGeometry(2.35, 0.72), xzqtPlaqueMat);
          xzPlaque.position.set(px, y0 + 3.92, pz);
          xzPlaque.lookAt(ov.cx, y0 + 3.92, ov.cz);
          staticStage.add(xzPlaque);
        }
      }
    }
  }

  // ==========================================================================
  // 6. ANCHORED 3-TIER CRISSCROSSING OVAL ATRIUM ESCALATORS
  //    - Solid protruding white floor-slab landing bulkheads (2F, 3F, 4F, 5F)
  //      extending cleanly from Oval perimeter into EVERY escalator head!
  //    - Thickened brushed-stainless/gunmetal side trusses (0.96m)
  //    - TRUE 3D TRANSVERSE ILLUMINATED WHITE LOUVER SLAT UNDERSIDES!
  //    - Curved glass entry balustrades & refined 18-flute LED columns (2F–4F)
  // ==========================================================================
  function addOvalEscalatorFlight({ xStart, xEnd, y0, y1, z, sideMat, isFrontHero = true }) {
    const dx = xEnd - xStart;
    const dy = y1 - y0;
    const len = Math.hypot(dx, dy);
    const dirSign = dx >= 0 ? 1 : -1;
    const absAngle = Math.atan2(dy, Math.abs(dx));
    const cosA = Math.cos(absAngle);
    const sinA = Math.sin(absAngle);
    const w = 1.62;

    const eg = new THREE.Group();
    eg.position.set((xStart + xEnd) * 0.5, (y0 + y1) * 0.5, z);
    eg.rotation.z = dirSign > 0 ? absAngle : -absAngle;

    const setH = (mesh, H, zOff = 0) => {
      mesh.position.set(dirSign * H * sinA, H * cosA, zOff);
    };

    // Thickened architectural darker brushed-stainless / gunmetal structural side truss (1.06m deep!)
    const truss = new THREE.Mesh(new THREE.BoxGeometry(len + 0.78, 1.06, w * 0.96), gunmetalCladMat);
    setH(truss, -0.56, 0);
    eg.add(truss);

    // Beveled brushed-stainless outer upper & lower structural flange beams
    for (const hTrim of [-0.04, -1.06]) {
      const flange = new THREE.Mesh(new THREE.BoxGeometry(len + 0.80, 0.085, w * 1.04), brushedSteelMat);
      setH(flange, hTrim, 0);
      eg.add(flange);
    }

    // Outer branded side graphic panel (WINDLAB) seated 100% FLUSH on solid metallic side truss facing South (+Z)
    if (sideMat) {
      const sidePanel = new THREE.Mesh(new THREE.BoxGeometry(len + 0.42, 0.86, 0.024), sideMat);
      setH(sidePanel, -0.56, w * 0.486);
      eg.add(sidePanel);
    }

    // TRUE 3D TRANSVERSE ILLUMINATED WHITE SLATTED/RIBBED LOUVER UNDERSIDE CHASSIS
    // Deep matte-charcoal recessed louver backing trough so dark interstitial gaps between white slats pop crisply!
    const soffitBack = new THREE.Mesh(new THREE.BoxGeometry(len + 0.56, 0.14, w * 0.94), isFrontHero ? soffitShadowMat : escSlatMat);
    setH(soffitBack, -1.14, 0);
    eg.add(soffitBack);

    if (isFrontHero) {
      const louverSideGeo = new THREE.BoxGeometry(len + 0.52, 0.24, 0.075);
      for (const zs of [-1, 1]) {
        const lSide = new THREE.Mesh(louverSideGeo, darkAnodizedMat);
        setH(lSide, -1.20, zs * (w * 0.46));
        eg.add(lSide);
      }
      const slatCount = 14;
      const slatGeo = new THREE.BoxGeometry(0.15, 0.16, w * 0.86);
      for (let s = 0; s < slatCount; s++) {
        const frac = (s + 0.5) / slatCount - 0.5;
        const slat = new THREE.Mesh(slatGeo, whiteLedBloomMat);
        slat.position.set(dirSign * (-1.24 * sinA) + frac * (len - 0.45), -1.24 * cosA, 0);
        eg.add(slat);
      }
    }

    // Dual frameless glass balustrades + sleek matte-black moving handrails
    for (const zs of [-1, 1]) {
      const zBal = zs * (w * 0.47);
      const glass = new THREE.Mesh(new THREE.BoxGeometry(len + 0.15, 0.96, 0.035), escGlassMat);
      setH(glass, 0.44, zBal);
      const rail = new THREE.Mesh(new THREE.BoxGeometry(len + 0.65, 0.095, 0.10), rubberHandrailMat);
      setH(rail, 0.94, zBal);
      eg.add(glass, rail);
    }

    if (isFrontHero) {
      // Stepped brushed-aluminum escalator treads + curved handrail end newels
      const stepN = 5;
      for (let s = 0; s < stepN; s++) {
        const f = (s + 0.5) / stepN - 0.5;
        const st = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.22, w * 0.76), brushedSteelMat);
        st.position.set(f * (len - 0.8), -0.06, 0);
        st.rotation.z = dirSign > 0 ? -absAngle : absAngle;
        eg.add(st);
      }
      for (const endSgn of [-1, 1]) {
        const ex = endSgn < 0 ? xStart : xEnd;
        const ey = endSgn < 0 ? y0 : y1;
        for (const zs of [-1, 1]) {
          const newel = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.048, 4, 5, Math.PI), rubberHandrailMat);
          newel.position.set(ex - endSgn * 0.16 * dirSign, ey + 0.50, z + zs * (w * 0.47));
          newel.rotation.z = endSgn * dirSign > 0 ? -Math.PI / 2 : Math.PI / 2;
          staticStage.add(newel);
        }
      }
    }

    staticStage.add(eg);
  }

  {
    const xL = 131.4;
    const xR = 144.6;
    const zFront = -11.35;
    const zRear = -13.35;

    // Tier 1: 2F->3F HERO WINDLAB Black & Yellow Branded Escalator (flush-mounted!) + Crisscross Rear Return
    // (Removed 1F->2F floating lowerGreenEscMat stub per #302 so GF POV-30 has ZERO floating green planks!)
    addOvalEscalatorFlight({ xStart: xL, xEnd: xR, y0: Y2F, y1: Y3F, z: zFront, sideMat: windlabMat, isFrontHero: true });
    addOvalEscalatorFlight({ xStart: xR, xEnd: xL, y0: Y2F, y1: Y3F, z: zRear, sideMat: gunmetalCladMat, isFrontHero: false });

    // Tier 2: 3F->4F HERO Brushed-Steel Escalator w/ 3D Illuminated White Ribbed Louver Underside + Rear Crisscross
    addOvalEscalatorFlight({ xStart: xL, xEnd: xR, y0: Y3F, y1: Y4F, z: zFront, sideMat: gunmetalCladMat, isFrontHero: true });
    addOvalEscalatorFlight({ xStart: xR, xEnd: xL, y0: Y3F, y1: Y4F, z: zRear, sideMat: gunmetalCladMat, isFrontHero: false });

    // Tier 3: 4F->5F HERO Upper Brushed-Steel Escalator w/ 3D Illuminated White Ribbed Louver Underside + Rear Crisscross
    addOvalEscalatorFlight({ xStart: xL, xEnd: xR, y0: Y4F, y1: Y5F, z: zFront, sideMat: gunmetalCladMat, isFrontHero: true });
    addOvalEscalatorFlight({ xStart: xR, xEnd: xL, y0: Y4F, y1: Y5F, z: zRear, sideMat: gunmetalCladMat, isFrontHero: false });

    // SOLID PROTRUDING WHITE HORIZONTAL FLOOR-SLAB LANDING BULKHEADS ON EVERY FLOOR (2F, 3F, 4F, 5F!)
    // Bridges 100% seamlessly from curved Oval perimeter slabs (x=123.6 / x=152.4) straight into EVERY escalator head!
    for (const fy of [Y2F, Y3F, Y4F, Y5F]) {
      const bulkConfigs = [
        { xMin: 123.6, xMax: 132.1 }, // Left protruding bulkhead anchoring left escalator ends
        { xMin: 143.9, xMax: 152.4 }  // Right protruding bulkhead anchoring right escalator ends
      ];
      for (const bc of bulkConfigs) {
        const bw = bc.xMax - bc.xMin;
        const bcx = (bc.xMin + bc.xMax) * 0.5;
        const bz = -12.45;
        const bd = 4.45;

        // Solid white architectural protruding floor-slab bulkhead
        const bulk = new THREE.Mesh(new THREE.BoxGeometry(bw, 1.12, bd), balconyPlasterMat);
        bulk.position.set(bcx, fy - 0.56, bz);
        // Dark recessed AO shadow drip reveal along bottom front edge of bulkhead
        const aoLip = new THREE.Mesh(new THREE.BoxGeometry(bw + 0.04, 0.10, 0.14), soffitShadowMat);
        aoLip.position.set(bcx, fy - 1.14, bz + bd * 0.5 - 0.06);
        // Bright glowing white recessed soffit ceiling panel directly underneath each landing!
        const glowUnder = new THREE.Mesh(new THREE.PlaneGeometry(bw - 0.35, bd - 0.45), landingGlowMat);
        glowUnder.rotation.x = Math.PI / 2;
        glowUnder.position.set(bcx, fy - 1.135, bz);
        // Front & inner-return clear glass entry balustrades + brushed-steel handrail
        const fGlass = new THREE.Mesh(new THREE.BoxGeometry(bw - 0.08, 1.04, 0.036), escGlassMat);
        fGlass.position.set(bcx, fy + 0.52, bz + bd * 0.5 - 0.06);
        const fRail = new THREE.Mesh(new THREE.BoxGeometry(bw, 0.06, 0.075), brushedSteelMat);
        fRail.position.set(bcx, fy + 1.06, bz + bd * 0.5 - 0.06);
        staticStage.add(bulk, aoLip, glowUnder, fGlass, fRail);
      }

      // Upper continuous white horizontal landing header beam tying left & right bulkheads across the rear stairwell wall
      if (fy >= Y3F) {
        const rearHeader = new THREE.Mesh(new THREE.BoxGeometry(14.0, 1.12, 1.15), balconyPlasterMat);
        rearHeader.position.set(ov.cx, fy - 0.56, -14.15);
        const rearGlow = new THREE.Mesh(new THREE.PlaneGeometry(13.6, 1.05), landingGlowMat);
        rearGlow.rotation.x = Math.PI / 2;
        rearGlow.position.set(ov.cx, fy - 1.135, -14.15);
        const rearGlass = new THREE.Mesh(new THREE.BoxGeometry(12.2, 1.04, 0.035), escGlassMat);
        rearGlass.position.set(ov.cx, fy + 0.52, -13.62);
        const rearRail = new THREE.Mesh(new THREE.BoxGeometry(12.2, 0.055, 0.07), brushedSteelMat);
        rearRail.position.set(ov.cx, fy + 1.06, -13.62);
        staticStage.add(rearHeader, rearGlow, rearGlass, rearRail);
      }
    }

    // REFINED SLEEK SLIM-FLUTED LED COLUMNS (2F, 3F, 4F Escalator Flanks + ALL 4F CELLINI Oval Ring Columns!)
    // Warm gunmetal-charcoal cylinder + slender warm-white LED flutes + brushed chrome divider rings
    const slimFluteGeo = new THREE.BoxGeometry(0.024, 4.78, 0.048);
    function addLedFlutedColumn(cx, fy, cz, coreR = 0.48, fluteCount = 9) {
      const core = new THREE.Mesh(new THREE.CylinderGeometry(coreR, coreR, 4.92, 8, 1, true), colFluteCoreMat);
      core.position.set(cx, fy + 2.52, cz);
      staticStage.add(core);
      for (const dy of [0.22, 4.82]) {
        const ring = new THREE.Mesh(new THREE.CylinderGeometry(coreR + 0.032, coreR + 0.032, 0.048, 8, 1, true), brushedSteelMat);
        ring.position.set(cx, fy + dy, cz);
        staticStage.add(ring);
      }
      for (let r = 0; r < fluteCount; r++) {
        const ra = (r / fluteCount) * Math.PI * 2;
        const flute = new THREE.Mesh(slimFluteGeo, colLedFluteMat);
        flute.position.set(cx + Math.cos(ra) * (coreR + 0.015), fy + 2.52, cz + Math.sin(ra) * (coreR + 0.015));
        flute.rotation.y = -ra;
        staticStage.add(flute);
      }
    }
    for (const fy of [Y2F, Y3F, Y4F]) {
      for (const cx of [130.6, 145.4]) {
        addLedFlutedColumn(cx, fy, -11.45, 0.48, 9);
      }
    }
    // Wrap all 4 visible 4F CELLINI-level Oval perimeter columns (col[5..8] at rx=20.4, rz=13.7, r=0.56)
    // so 4F matches 1F/2F/3F dark-fluted LED column rhythm seamlessly (zero plain beige 4F columns!)
    for (const colIdx of [5, 6, 7, 8]) {
      const a = ((colIdx + 0.5) / 10) * Math.PI * 2;
      const cx = ov.cx + Math.cos(a) * 20.4;
      const cz = Math.sin(a) * 13.7;
      addLedFlutedColumn(cx, Y4F, cz, 0.595, 10);
    }
  }

  // ==========================================================================
  // 7. 2F DARK-COFFER DIAMOND-CRISSCROSS CEILING, FULL-HEIGHT LIT PORTALS
  //    (MASKS PHO VIETZ & FAR-RIGHT RED SK-II!) + 6 SILHOUETTED SHOPPERS
  // ==========================================================================
  {
    // 7A. Deep Dark-Coffer 2F Ceiling w/ High-Contrast Glowing White ±45° Diamond LED Channels!
    const ceilY = Y2F + 5.04; // 23.04
    const bays2FCeil = [
      { xMin: 109.5, xMax: 130.0, zMin: -22.1, zMax: -12.6 },
      { xMin: 146.0, xMax: 171.2, zMin: -22.1, zMax: -12.6 }
    ];

    for (const b of bays2FCeil) {
      const bw = b.xMax - b.xMin;
      const bd = b.zMax - b.zMin;
      const bcx = (b.xMin + b.xMax) * 0.5;
      const bcz = (b.zMin + b.zMax) * 0.5;

      // Deep shadowed architectural slate-charcoal acoustic coffer ceiling so white diamond LEDs blaze cleanly!
      const backing = new THREE.Mesh(new THREE.PlaneGeometry(bw, bd), darkCofferCeilMat);
      backing.rotation.x = Math.PI / 2;
      backing.position.set(bcx, ceilY + 0.09, bcz);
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
              const rib = new THREE.Mesh(new THREE.BoxGeometry(segL, 0.12, 0.17), whiteLedBloomMat);
              rib.position.copy(pA).lerp(pB, 0.5);
              rib.rotation.y = -Math.atan2(pB.z - pA.z, pB.x - pA.x);
              staticStage.add(rib);
            }
          }
        }
      }
    }

    // 7B. Continuous Full-Height 2F North Upper Soffit Fascia Apron (y = 22.05..23.16, z = -22.02)
    //     100% MASKS legacy yellow PHO VIETZ above HONOR, CILI KAMPUNG, DRAGON-I & MR.DIY fascias!
    {
      const northApron = new THREE.Mesh(new THREE.BoxGeometry(62.0, 1.15, 0.22), neutralApronMat);
      northApron.position.set(140.4, Y2F + 4.62, -22.04);
      const apronShadow = new THREE.Mesh(new THREE.BoxGeometry(62.0, 0.08, 0.26), soffitShadowMat);
      apronShadow.position.set(140.4, Y2F + 4.02, -22.02);
      staticStage.add(northApron, apronShadow);
    }

    // 7C. 2F LEFT LIT PORTAL: `HONOR` Tech Flagship (x = 111.0..124.8, z = -22.05, full-height clean header!)
    {
      const cx = 117.9;
      const w = 13.8;
      const zFront = -22.02;
      const zBack = -22.92;

      const back = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.4, 4.35), honorIntMat);
      back.position.set(cx, Y2F + 2.18, zBack);
      const ceil = new THREE.Mesh(new THREE.PlaneGeometry(w, 0.9), whiteLedBloomMat);
      ceil.rotation.x = Math.PI / 2;
      ceil.position.set(cx, Y2F + 4.38, (zFront + zBack) * 0.5);

      const fascia = new THREE.Mesh(new THREE.BoxGeometry(w, 1.65, 0.26), honorWhiteMat);
      fascia.position.set(cx, Y2F + 4.28, zFront);
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(7.6, 1.02), honorSignMat);
      sign.position.set(cx, Y2F + 3.92, zFront + 0.145);
      for (const dx of [-w * 0.5 + 0.35, w * 0.5 - 0.35]) {
        const pier = new THREE.Mesh(new THREE.BoxGeometry(0.70, 5.10, 0.95), honorWhiteMat);
        pier.position.set(cx + dx, Y2F + 2.55, (zFront + zBack) * 0.5);
        staticStage.add(pier);
      }
      for (const tx of [-3.0, 0.0, 3.0]) {
        const tbl = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.88, 0.52), honorWhiteMat);
        tbl.position.set(cx + tx, Y2F + 0.44, zBack + 0.32);
        staticStage.add(tbl);
      }
      staticStage.add(back, ceil, fascia, sign);
    }

    // 7D. 2F CENTER LIT PORTAL: `REMAX` Tech & Audio (x = 140.8..149.4, z = -22.02 -> cleanly under WINDLAB truss!)
    {
      const cx = 145.1;
      const w = 8.6;
      const zFront = -22.02;
      const zBack = -22.92;

      const back = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.4, 4.25), remaxIntMat);
      back.position.set(cx, Y2F + 2.12, zBack);
      const fascia = new THREE.Mesh(new THREE.BoxGeometry(w, 1.75, 0.26), darkAnodizedMat);
      fascia.position.set(cx, Y2F + 3.85, zFront);
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 0.96), remaxSignMat);
      sign.position.set(cx, Y2F + 3.15, zFront + 0.145);
      for (const dx of [-w * 0.5 + 0.28, w * 0.5 - 0.28]) {
        const pier = new THREE.Mesh(new THREE.BoxGeometry(0.56, 4.95, 0.92), darkAnodizedMat);
        pier.position.set(cx + dx, Y2F + 2.48, (zFront + zBack) * 0.5);
        staticStage.add(pier);
      }
      staticStage.add(back, fascia, sign);
    }

    // 7E. 2F RIGHT LIT PORTAL: HOT-PINK `POP MART` Flagship (x = 152.0..170.5, z = -22.02!)
    //     Full-height hot-pink upper band + crisp glowing white POP MART sign centered cleanly at x = 163.0!
    {
      const cx = 161.25;
      const w = 18.5;
      const zFront = -22.02;
      const zBack = -22.92;

      const back = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.5, 4.35), popMartIntMat);
      back.position.set(cx, Y2F + 2.18, zBack);
      const ceil = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.4, 0.88), whiteLedBloomMat);
      ceil.rotation.x = Math.PI / 2;
      ceil.position.set(cx, Y2F + 4.36, (zFront + zBack) * 0.5);

      const fascia = new THREE.Mesh(new THREE.BoxGeometry(w, 1.56, 0.28), hotPinkMat);
      fascia.position.set(cx, Y2F + 4.22, zFront);

      const signMain = new THREE.Mesh(new THREE.PlaneGeometry(6.8, 1.10), popMartSignMat);
      signMain.position.set(163.0, Y2F + 3.92, zFront + 0.155);

      for (const dx of [-w * 0.5 + 0.38, w * 0.5 - 0.38]) {
        const pier = new THREE.Mesh(new THREE.BoxGeometry(0.76, 5.05, 0.95), hotPinkMat);
        pier.position.set(cx + dx, Y2F + 2.52, (zFront + zBack) * 0.5);
        staticStage.add(pier);
      }
      for (const bx of [156.0, 161.8, 166.4]) {
        const counter = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.96, 0.54), popYellowMat);
        counter.position.set(bx, Y2F + 0.48, zBack + 0.30);
        staticStage.add(counter);
      }
      staticStage.add(back, ceil, fascia, signMain);
    }

    // 7F. Clean Neutral Modern East Oval 1F/2F Gallery Screen (x = 171.2, z = -22.6..-4.8, y = 12.0..23.16)
    //     100% MASKS stray far-right red SK-II banners bleeding on 1F & 2F (zero impact on GF Parkson POV-32!)
    {
      for (const fy of [12.0, Y2F]) {
        const eastScreen = new THREE.Mesh(new THREE.PlaneGeometry(17.8, 5.18), eastGalleryMat);
        eastScreen.rotation.y = -Math.PI / 2;
        eastScreen.position.set(171.15, fy + 2.59, -13.7);
        staticStage.add(eastScreen);
      }
    }

    // 7G. 6 Sculpted Silhouetted Shoppers along the 2F North Oval Parapet (in front of HONOR & POP MART!)
    function addShopperSilhouette(x, z, rotY, hScale, topMat, botMat, bagMat = null) {
      const sg = new THREE.Group();
      sg.position.set(x, Y2F, z);
      sg.rotation.y = rotY;
      sg.scale.setScalar(hScale);

      // Grounded soft dark AO contact-shadow disc cleanly above planar Reflectors (y = floorY + 0.027)
      const ao = new THREE.Mesh(new THREE.PlaneGeometry(0.86, 0.86), aoDiscMat);
      ao.rotation.x = -Math.PI / 2;
      ao.position.set(0, 0.027, 0);
      sg.add(ao);

      // Legs
      for (const lx of [-0.11, 0.11]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.052, 0.82, 5, 1, true), botMat);
        leg.position.set(lx, 0.42, lx > 0 ? 0.03 : -0.03);
        sg.add(leg);
      }
      // Torso & shoulders
      const torso = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.56, 0.22), topMat);
      torso.position.set(0, 1.10, 0);
      // Arms
      for (const ax of [-0.23, 0.23]) {
        const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.040, 0.54, 4, 1, true), topMat);
        arm.position.set(ax, 1.06, 0.02);
        arm.rotation.z = ax < 0 ? 0.12 : -0.12;
        sg.add(arm);
      }
      // Head
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.115, 6, 4), shopperSkinMat);
      head.position.set(0, 1.53, 0);
      const hair = new THREE.Mesh(new THREE.SphereGeometry(0.12, 6, 4, 0, Math.PI * 2, 0, Math.PI * 0.62), shopperDarkMat);
      hair.position.set(0, 1.55, -0.01);
      sg.add(torso, head, hair);

      if (bagMat) {
        const bag = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.28, 0.10), bagMat);
        bag.position.set(0.27, 0.68, 0.04);
        sg.add(bag);
      }

      staticStage.add(sg);
    }

    // 1 shopper by HONOR parapet + iconic cluster of 4 strolling/leaning by hot-pink POP MART + 1 far right
    addShopperSilhouette(121.6, -13.4, 0.35, 1.02, shopperDarkMat, shopperDarkMat, null);
    addShopperSilhouette(153.2, -13.2, -0.45, 0.96, shopperDarkMat, shopperNavyMat, popYellowMat);
    addShopperSilhouette(155.1, -13.6, 0.15, 1.05, shopperDarkMat, shopperDarkMat, null);
    addShopperSilhouette(157.0, -13.9, -0.25, 0.94, shopperCreamMat, shopperDarkMat, hotPinkMat);
    addShopperSilhouette(159.3, -14.1, 0.42, 1.00, shopperOliveMat, shopperDarkMat, null);
    addShopperSilhouette(165.4, -14.6, -0.60, 0.98, shopperNavyMat, shopperDarkMat, null);
  }

  // ==========================================================================
  // INTERNAL PURE-THREE STATIC GEOMETRY BATCHER (~46 draw calls, <12k tris!)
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
    if (bucket.material === aoDiscMat) {
      merged.renderOrder = 4;
    } else if (bucket.material.transparent) {
      merged.renderOrder = bucket.material.map ? 1 : 2;
    }
    cathedralGrp.add(merged);
  }

  group.add(cathedralGrp);

  return { group };
}
