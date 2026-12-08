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
//   4. Clean Vertical Dark-Fluted LED Column Wraps Strictly Concentric with
//      ALL 8 Real Collided Oval Columns (cx=138, cz=0, rx=20.4, rz=13.7) on 4F!
//   Note: Perimeter 3F/4F Oval anchor storefronts (OV301, OV302, OV303, OV401,
//      OV501, EZ502, EZ503) render cleanly 1:1 from mallArchitecture.js (Hi-DPI
//      2048x256 fascias & furniture interiors -> 0 fascia ray blocks, 0 overlays!).
// ZERO east-wall curtain, ZERO mid-walkway shell, ZERO UR wall cells, ZERO pop-in!
// ============================================================================

import { fitFillText } from '../../graphics/textFit.js';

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
  function makeCanvasTex(w, h, drawFn, { repeatX = 1, repeatY = 1, srgb = true, isSignage = false } = {}) {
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
    tex.wrapS = !isSignage && repeatX > 1 ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
    tex.wrapT = !isSignage && repeatY > 1 ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
    if (!isSignage) tex.repeat.set(repeatX, repeatY);
    tex.anisotropy = isSignage ? 8 : 2;
    if (isSignage) tex.userData = { ...(tex.userData || {}), isSignage: true };
    tex.needsUpdate = true;
    return tex;
  }

  // ==========================================================================
  // SHARED CALIBRATED PBR MATERIALS
  // ==========================================================================
  const shroudPanelTex = makeCanvasTex(512, 256, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.0, '#dde3ea');
    bg.addColorStop(0.18, '#f4f6f8');
    bg.addColorStop(0.82, '#eef1f5');
    bg.addColorStop(1.0, '#cfd6df');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    // Crisp vertical architectural cladding panel seams
    const panels = 8;
    const pw = w / panels;
    for (let i = 0; i < panels; i++) {
      const px = i * pw;
      c.fillStyle = 'rgba(38, 46, 58, 0.28)';
      c.fillRect(px, 0, 2, h);
      c.fillStyle = 'rgba(255, 255, 255, 0.65)';
      c.fillRect(px + 2, 0, 1.5, h);
      // Recessed louver ventilation slots in upper & lower band
      c.fillStyle = 'rgba(42, 48, 58, 0.42)';
      for (let s = 0; s < 4; s++) {
        c.fillRect(px + 10, 22 + s * 9, pw - 20, 4);
        c.fillRect(px + 10, h - 54 + s * 9, pw - 20, 4);
      }
    }
    // Horizontal anodized datum reveal lines
    c.fillStyle = 'rgba(42, 50, 62, 0.34)';
    c.fillRect(0, 66, w, 3);
    c.fillRect(0, h - 68, w, 3);
  }, { repeatX: 4, repeatY: 1 });
  const shroudPanelMat = new THREE.MeshStandardMaterial({
    color: '#f3f5f8',
    map: shroudPanelTex,
    roughness: 0.34,
    metalness: 0.16
  });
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
    color: '#d4af5e',
    roughness: 0.28,
    metalness: 0.82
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
  const winchDrumTex = makeCanvasTex(256, 128, (c, w, h) => {
    c.fillStyle = '#252b34';
    c.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 6) {
      c.fillStyle = '#47505e';
      c.fillRect(x, 0, 3, h);
      c.fillStyle = '#12161c';
      c.fillRect(x + 3, 0, 2, h);
    }
  }, { repeatX: 2, repeatY: 1 });
  const winchDrumMat = new THREE.MeshStandardMaterial({
    map: winchDrumTex,
    roughness: 0.32,
    metalness: 0.78
  });
  const amberBeaconMat = new THREE.MeshStandardMaterial({
    color: '#f59e0b',
    emissive: '#f59e0b',
    emissiveIntensity: 1.1,
    roughness: 0.22,
    metalness: 0.1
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
  const centerLandingSoffitTex = makeCanvasTex(512, 256, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.0, '#d8ccb8');
    bg.addColorStop(0.5, '#ede4d4');
    bg.addColorStop(1.0, '#d2c4ae');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    // Subtle acoustic panel seams
    c.strokeStyle = 'rgba(64, 54, 42, 0.24)';
    c.lineWidth = 2;
    for (let x = 0; x <= w; x += 128) {
      c.beginPath();
      c.moveTo(x, 0);
      c.lineTo(x, h);
      c.stroke();
    }
    // Recessed linear warm-white LED cove slots
    c.fillStyle = 'rgba(255, 248, 224, 0.85)';
    c.fillRect(16, 26, w - 32, 10);
    c.fillRect(16, h - 36, w - 32, 10);
    // Rhythmic recessed downlight bezels with soft warm halos
    for (let i = 0; i < 4; i++) {
      const dx = 64 + i * 128;
      const dy = h * 0.5;
      const g = c.createRadialGradient(dx, dy, 4, dx, dy, 44);
      g.addColorStop(0, 'rgba(255, 252, 238, 0.96)');
      g.addColorStop(0.35, 'rgba(255, 236, 188, 0.45)');
      g.addColorStop(1, 'rgba(255, 230, 175, 0)');
      c.fillStyle = g;
      c.beginPath();
      c.arc(dx, dy, 44, 0, Math.PI * 2);
      c.fill();
      c.strokeStyle = 'rgba(84, 72, 56, 0.55)';
      c.lineWidth = 3;
      c.beginPath();
      c.arc(dx, dy, 12, 0, Math.PI * 2);
      c.stroke();
    }
  }, { repeatX: 3, repeatY: 1 });
  const landingGlowMat = new THREE.MeshStandardMaterial({
    color: '#f2eadc',
    map: centerLandingSoffitTex,
    emissive: '#ebdcb8',
    emissiveMap: centerLandingSoffitTex,
    emissiveIntensity: 0.54,
    roughness: 0.38,
    metalness: 0.04,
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

  // Warm sunlit golden-cream luxury showroom coffered ceiling soffit for 3F & 4F Oval galleries (512x512 Hi-DPI)
  const warmShowroomSoffitTex = makeCanvasTex(512, 512, (c, w, h) => {
    c.fillStyle = '#c4ae8c';
    c.fillRect(0, 0, w, h);
    const g = c.createRadialGradient(w * 0.5, h * 0.5, 20, w * 0.5, h * 0.5, w * 0.65);
    g.addColorStop(0, '#f6e9d2');
    g.addColorStop(0.62, '#d5bf9c');
    g.addColorStop(1, '#968060');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    // Outer shadow-gap reveal + stepped inner acoustic coffer bevel
    c.strokeStyle = 'rgba(44, 34, 24, 0.46)';
    c.lineWidth = 8;
    c.strokeRect(4, 4, w - 8, h - 8);
    c.strokeStyle = 'rgba(255, 246, 226, 0.42)';
    c.lineWidth = 4;
    c.strokeRect(24, 24, w - 48, h - 48);
    c.strokeStyle = 'rgba(72, 56, 38, 0.32)';
    c.lineWidth = 3;
    c.strokeRect(32, 32, w - 64, h - 64);
    // Recessed brushed-brass downlight bezel + warm radial bloom
    const lg = c.createRadialGradient(w * 0.5, h * 0.5, 6, w * 0.5, h * 0.5, 76);
    lg.addColorStop(0, 'rgba(255, 252, 236, 0.98)');
    lg.addColorStop(0.38, 'rgba(255, 234, 180, 0.48)');
    lg.addColorStop(1, 'rgba(255, 224, 165, 0)');
    c.fillStyle = lg;
    c.fillRect(w * 0.5 - 80, h * 0.5 - 80, 160, 160);
    c.strokeStyle = 'rgba(148, 118, 66, 0.72)';
    c.lineWidth = 5;
    c.beginPath();
    c.arc(w * 0.5, h * 0.5, 22, 0, Math.PI * 2);
    c.stroke();
  }, { repeatX: 6, repeatY: 3 });
  const warmShowroomSoffitMat = new THREE.MeshStandardMaterial({
    color: '#efe4d0',
    map: warmShowroomSoffitTex,
    emissive: '#ffdca2',
    emissiveMap: warmShowroomSoffitTex,
    emissiveIntensity: 0.46,
    roughness: 0.56,
    metalness: 0.06,
    side: THREE.DoubleSide
  });

  // 3F XZQT Italian Designer Living Showroom Panorama (1024x512): smoked walnut, travertine, cognac leather & marble
  const xzqtInteriorTex = makeCanvasTex(1024, 512, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.00, '#2d241c');
    bg.addColorStop(0.18, '#6e5740');
    bg.addColorStop(0.48, '#c8ad84');
    bg.addColorStop(0.76, '#9e815a');
    bg.addColorStop(1.00, '#2a2118');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    const bayW = w / 4;
    for (let i = 0; i < 4; i++) {
      const bx = i * bayW;
      // Smoked-walnut fluted architectural divider pier
      c.fillStyle = '#2d2016';
      c.fillRect(bx, 0, 24, h);
      c.fillStyle = '#4f3825';
      c.fillRect(bx + 5, 0, 4, h);
      c.fillRect(bx + 13, 0, 4, h);

      // Warm travertine feature wall with directional gallery spotlight wash
      const cx = bx + bayW * 0.54;
      const wash = c.createRadialGradient(cx, h * 0.24, 10, cx, h * 0.42, bayW * 0.70);
      wash.addColorStop(0.0, 'rgba(255, 246, 218, 0.94)');
      wash.addColorStop(0.45, 'rgba(228, 190, 130, 0.50)');
      wash.addColorStop(1.0, 'rgba(54, 40, 26, 0.0)');
      c.fillStyle = wash;
      c.fillRect(bx + 24, 10, bayW - 24, h - 20);

      // Matte-black ceiling track rail + 3 warm pendant globes
      c.fillStyle = '#181a1f';
      c.fillRect(bx + 36, 10, bayW - 52, 8);
      for (const ox of [-40, 0, 40]) {
        c.strokeStyle = 'rgba(32, 26, 20, 0.78)';
        c.lineWidth = 2.5;
        c.beginPath();
        c.moveTo(cx + ox, 16);
        c.lineTo(cx + ox, h * (0.24 + (ox === 0 ? 0.06 : 0)));
        c.stroke();
        const py = h * (0.26 + (ox === 0 ? 0.06 : 0));
        const cg = c.createRadialGradient(cx + ox, py, 2, cx + ox, py, 22);
        cg.addColorStop(0, '#ffffff');
        cg.addColorStop(0.35, '#ffebb4');
        cg.addColorStop(1, 'rgba(255, 208, 118, 0)');
        c.fillStyle = cg;
        c.beginPath();
        c.arc(cx + ox, py, 22, 0, Math.PI * 2);
        c.fill();
      }

      // Framed contemporary minimalist gallery artwork / backlit niche
      c.fillStyle = '#1c1611';
      c.fillRect(cx - 58, h * 0.37, 116, 118);
      const artG = c.createLinearGradient(cx - 52, h * 0.39, cx + 52, h * 0.61);
      artG.addColorStop(0, i % 2 === 0 ? '#efe3ce' : '#d8cfc0');
      artG.addColorStop(0.55, i % 2 === 0 ? '#b68952' : '#7a6856');
      artG.addColorStop(1, '#36271a');
      c.fillStyle = artG;
      c.fillRect(cx - 52, h * 0.39, 104, 106);

      // Low-profile cognac leather & charcoal bouclé Italian sectional + Nero Marquina table
      const sofaCol = i % 2 === 0 ? '#6e3f23' : '#2d3139';
      const cushCol = i % 2 === 0 ? '#9c623d' : '#535964';
      c.fillStyle = sofaCol;
      c.fillRect(bx + 40, h * 0.70, bayW - 64, h * 0.19);
      c.fillStyle = cushCol;
      c.fillRect(bx + 48, h * 0.72, bayW - 80, h * 0.09);
      c.fillStyle = '#1f2228';
      c.fillRect(cx - 42, h * 0.86, 84, 13);
      c.fillStyle = '#d8b45c';
      c.fillRect(bx + bayW - 44, h * 0.54, 5, h * 0.38);
      c.fillStyle = '#fff0c4';
      c.fillRect(bx + bayW - 56, h * 0.48, 28, 22);

      // Linear ceiling & baseboard warm LED accent lines
      c.fillStyle = 'rgba(255, 242, 206, 0.62)';
      c.fillRect(bx + 26, 22, bayW - 32, 5);
      c.fillStyle = 'rgba(255, 224, 165, 0.38)';
      c.fillRect(bx + 26, h - 18, bayW - 32, 5);
    }

    // Subtle diagonal glass specular reflection streaks
    c.fillStyle = 'rgba(255, 252, 244, 0.08)';
    for (let s = 0; s < 5; s++) {
      c.beginPath();
      c.moveTo(s * 220, 0);
      c.lineTo(s * 220 + 64, 0);
      c.lineTo(s * 220 - 86, h);
      c.lineTo(s * 220 - 150, h);
      c.closePath();
      c.fill();
    }
  });
  const xzqtInteriorMat = new THREE.MeshStandardMaterial({
    map: xzqtInteriorTex,
    emissive: '#ffe0a8',
    emissiveMap: xzqtInteriorTex,
    emissiveIntensity: 0.64,
    roughness: 0.28,
    metalness: 0.14,
    side: THREE.DoubleSide
  });

  // 4F CELLINI Luxury Showroom Panorama (1024x512): warm champagne-oak, backlit stone arches & cream bouclé
  const celliniInteriorTex = makeCanvasTex(1024, 512, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.00, '#4a3d2e');
    bg.addColorStop(0.18, '#9a805f');
    bg.addColorStop(0.48, '#e3cca4');
    bg.addColorStop(0.78, '#c2a57a');
    bg.addColorStop(1.00, '#443627');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    const bayW = w / 4;
    for (let i = 0; i < 4; i++) {
      const bx = i * bayW;
      // Warm champagne-oak fluted pilaster
      c.fillStyle = '#5c4630';
      c.fillRect(bx, 0, 22, h);
      c.fillStyle = '#856949';
      c.fillRect(bx + 6, 0, 4, h);
      c.fillRect(bx + 14, 0, 3, h);

      // Backlit arched stone feature alcove
      const cx = bx + bayW * 0.54;
      const archG = c.createRadialGradient(cx, h * 0.42, 16, cx, h * 0.45, bayW * 0.55);
      archG.addColorStop(0.0, 'rgba(255, 248, 228, 0.94)');
      archG.addColorStop(0.55, 'rgba(238, 208, 156, 0.52)');
      archG.addColorStop(1.0, 'rgba(92, 72, 48, 0.0)');
      c.fillStyle = archG;
      c.beginPath();
      c.arc(cx, h * 0.42, 66, Math.PI, 0);
      c.lineTo(cx + 66, h * 0.86);
      c.lineTo(cx - 66, h * 0.86);
      c.closePath();
      c.fill();

      // Suspended brushed-brass halo ring chandelier
      c.strokeStyle = '#d4af52';
      c.lineWidth = 4;
      c.beginPath();
      c.ellipse(cx, h * 0.25, 44, 11, 0, 0, Math.PI * 2);
      c.stroke();
      const rg = c.createRadialGradient(cx, h * 0.25, 4, cx, h * 0.25, 46);
      rg.addColorStop(0, 'rgba(255, 252, 236, 0.90)');
      rg.addColorStop(0.5, 'rgba(255, 230, 168, 0.36)');
      rg.addColorStop(1, 'rgba(255, 220, 148, 0)');
      c.fillStyle = rg;
      c.fillRect(cx - 48, h * 0.16, 96, 96);

      // Sculpted cream bouclé / warm-espresso sofa & white quartz dining table
      const sofaCol = i % 2 === 0 ? '#d8ccb8' : '#4d3a2c';
      const cushCol = i % 2 === 0 ? '#efe6d6' : '#735a46';
      c.fillStyle = sofaCol;
      c.fillRect(bx + 44, h * 0.71, bayW - 72, h * 0.18);
      c.fillStyle = cushCol;
      c.fillRect(bx + 52, h * 0.73, bayW - 88, h * 0.08);
      c.fillStyle = '#f5f0e6';
      c.fillRect(cx - 38, h * 0.86, 76, 13);

      // Warm linear crown & plinth LED accents
      c.fillStyle = 'rgba(255, 246, 218, 0.66)';
      c.fillRect(bx + 26, 12, bayW - 32, 6);
      c.fillStyle = 'rgba(255, 232, 180, 0.38)';
      c.fillRect(bx + 26, h - 18, bayW - 32, 5);
    }

    c.fillStyle = 'rgba(255, 252, 244, 0.09)';
    for (let s = 0; s < 5; s++) {
      c.beginPath();
      c.moveTo(s * 220 + 30, 0);
      c.lineTo(s * 220 + 90, 0);
      c.lineTo(s * 220 - 60, h);
      c.lineTo(s * 220 - 120, h);
      c.closePath();
      c.fill();
    }
  });
  const celliniInteriorMat = new THREE.MeshStandardMaterial({
    map: celliniInteriorTex,
    emissive: '#ffe4b2',
    emissiveMap: celliniInteriorTex,
    emissiveIntensity: 0.68,
    roughness: 0.28,
    metalness: 0.14,
    side: THREE.DoubleSide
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

  // 1B. Dome Hoist Industrial Safety Capacity Plaque (512x192)
  const hoistPlaqueTex = makeCanvasTex(512, 192, (c, w, h) => {
    c.fillStyle = '#11141a';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#facc15';
    c.fillRect(8, 8, w - 16, 46);
    c.strokeStyle = '#facc15';
    c.lineWidth = 6;
    c.strokeRect(8, 8, w - 16, h - 16);
    c.fillStyle = '#0d1015';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '900 28px "Montserrat", Arial, sans-serif';
    fitFillText(c, 'OVAL DOME MAINTENANCE HOIST', w * 0.5, 32, w * 0.88, 12);
    c.fillStyle = '#f8fafc';
    c.font = '800 44px "Montserrat", Arial, sans-serif';
    fitFillText(c, 'SWL 500 KG', w * 0.5, 102, w * 0.84, 16);
    c.fillStyle = '#94a3b8';
    c.font = '600 20px "Montserrat", Arial, sans-serif';
    fitFillText(c, 'AUTHORIZED PERSONNEL ONLY', w * 0.5, 152, w * 0.84, 10);
  }, { isSignage: true });
  const hoistPlaqueMat = new THREE.MeshStandardMaterial({
    map: hoistPlaqueTex,
    roughness: 0.34,
    metalness: 0.24
  });

  // 2. 3F XZQT Bold Vertical Black & Red SALE Banner (512x1024)
  const xzqtSaleTex = makeCanvasTex(512, 1024, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#090b10');
    bg.addColorStop(0.45, '#151820');
    bg.addColorStop(1, '#07090d');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    // Subtle fabric sheen & double hairline border
    c.strokeStyle = 'rgba(255,255,255,0.20)';
    c.lineWidth = 5;
    c.strokeRect(14, 14, w - 28, h - 28);
    c.strokeStyle = 'rgba(212, 175, 94, 0.32)';
    c.lineWidth = 2;
    c.strokeRect(24, 24, w - 48, h - 48);

    c.fillStyle = '#f8fafc';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '800 76px "Montserrat", "Segoe UI", Arial, sans-serif';
    fitFillText(c, 'XZQT', w * 0.5, h * 0.15, w * 0.80, 20);
    c.fillStyle = '#cbd5e1';
    c.font = '600 22px "Montserrat", Arial, sans-serif';
    fitFillText(c, 'WHERE DESIGN MATTERS', w * 0.5, h * 0.215, w * 0.80, 11);

    c.fillStyle = '#dc2626';
    c.fillRect(w * 0.20, h * 0.285, w * 0.60, 5);

    c.fillStyle = '#ef233c';
    c.font = '900 162px "Montserrat", "Arial Black", sans-serif';
    fitFillText(c, 'SALE', w * 0.5, h * 0.48, w * 0.82, 32);

    c.fillStyle = '#f1f5f9';
    c.font = '700 34px "Montserrat", Arial, sans-serif';
    fitFillText(c, 'UP TO 50% OFF', w * 0.5, h * 0.655, w * 0.80, 14);
    c.fillStyle = '#ffffff';
    c.font = '800 42px "Montserrat", Arial, sans-serif';
    fitFillText(c, 'STOREWIDE', w * 0.5, h * 0.755, w * 0.80, 16);
    fitFillText(c, 'DISCOUNTS', w * 0.5, h * 0.825, w * 0.80, 16);

    c.fillStyle = '#d4af5e';
    c.font = '600 20px "Montserrat", Arial, sans-serif';
    fitFillText(c, '3F  •  THE OVAL  •  OV301', w * 0.5, h * 0.915, w * 0.78, 10);
  }, { isSignage: true });
  const xzqtSaleMat = new THREE.MeshStandardMaterial({
    map: xzqtSaleTex,
    emissive: '#ffffff',
    emissiveMap: xzqtSaleTex,
    emissiveIntensity: 0.44,
    roughness: 0.42,
    metalness: 0.06,
    side: THREE.DoubleSide
  });

  // 3. 3F XZQT Horizontal Showroom Fascia Plaque (1024x256 Hi-DPI)
  const xzqtPlaqueTex = makeCanvasTex(1024, 256, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#13161d');
    bg.addColorStop(1, '#0a0c10');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(212, 175, 94, 0.55)';
    c.lineWidth = 5;
    c.strokeRect(10, 10, w - 20, h - 20);
    c.fillStyle = '#ffffff';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '800 116px "Montserrat", Arial, sans-serif';
    fitFillText(c, 'XZQT', w * 0.5, h * 0.43, w * 0.80, 28);
    c.fillStyle = '#fde68a';
    c.font = '600 28px "Montserrat", Arial, sans-serif';
    fitFillText(c, 'ITALIAN DESIGNER LIVING  •  OV301', w * 0.5, h * 0.79, w * 0.84, 12);
  }, { isSignage: true });
  const xzqtPlaqueMat = new THREE.MeshStandardMaterial({
    map: xzqtPlaqueTex,
    emissive: '#ffffff',
    emissiveMap: xzqtPlaqueTex,
    emissiveIntensity: 0.82,
    roughness: 0.28,
    metalness: 0.14,
    side: THREE.DoubleSide
  });

  // 4. 4F CELLINI Clean Single-Band Header Plaque (1024x256 Hi-DPI)
  const celliniTex = makeCanvasTex(1024, 256, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#14171e');
    bg.addColorStop(1, '#0b0d12');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(218, 194, 146, 0.52)';
    c.lineWidth = 6;
    c.strokeRect(10, 10, w - 20, h - 20);
    c.fillStyle = '#ffffff';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '700 106px Georgia, "Times New Roman", serif';
    fitFillText(c, 'C E L L I N I', w * 0.5, h * 0.45, w * 0.82, 24);
    c.fillStyle = '#e5d4b0';
    c.font = '600 24px "Montserrat", Arial, sans-serif';
    fitFillText(c, 'DESIGNED FOR LIVING  •  OV401', w * 0.5, h * 0.80, w * 0.78, 11);
  }, { isSignage: true });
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
    bg.addColorStop(0, '#11151e');
    bg.addColorStop(0.5, '#1a202c');
    bg.addColorStop(1, '#121620');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    // Subtle architectural dark-anodized fascia seam lines
    c.fillStyle = 'rgba(255, 255, 255, 0.06)';
    for (let x = 128; x < w; x += 256) {
      c.fillRect(x, 0, 2, h);
    }
    c.fillStyle = '#ffffff';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '800 164px "Montserrat", "Segoe UI", Arial, sans-serif';
    fitFillText(c, 's t a n z o', w * 0.5, h * 0.54, w * 0.82, 28);
  }, { isSignage: true });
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
    const bg = c.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#080a0e');
    bg.addColorStop(0.5, '#12151c');
    bg.addColorStop(1, '#07090c');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(255,255,255,0.24)';
    c.lineWidth = 8;
    c.strokeRect(14, 14, w - 28, h - 28);
    c.fillStyle = '#ffffff';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '700 128px "Montserrat", "Segoe UI", Arial, sans-serif';
    const letters = ['s', 't', 'a', 'n', 'z', 'o'];
    for (let i = 0; i < letters.length; i++) {
      fitFillText(c, letters[i], w * 0.5, 138 + i * 148, w * 0.72, 28);
    }
  }, { isSignage: true });
  const stanzoVertMat = new THREE.MeshStandardMaterial({
    map: stanzoVertTex,
    emissive: '#ffffff',
    emissiveMap: stanzoVertTex,
    emissiveIntensity: 0.72,
    roughness: 0.34,
    metalness: 0.08,
    side: THREE.DoubleSide
  });

  // 7. 5F Architectural Clerestory Gallery Backwalls (1024x512 NW moody dark showroom / NE sunlit golden gallery)
  const gallery5FLeftTex = makeCanvasTex(1024, 512, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.0, '#12161e');
    bg.addColorStop(0.45, '#1e2430');
    bg.addColorStop(1.0, '#10141b');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    const bayW = w / 4;
    for (let i = 0; i < 4; i++) {
      const bx = i * bayW;
      const cx = bx + bayW * 0.5;
      // Dark bronze-walnut vertical slat feature piers
      c.fillStyle = '#0c0f14';
      c.fillRect(bx, 0, 20, h);
      // Warm architectural recessed ceiling spotlight cone
      const sp = c.createRadialGradient(cx, h * 0.22, 8, cx, h * 0.42, bayW * 0.58);
      sp.addColorStop(0.0, 'rgba(255, 232, 186, 0.36)');
      sp.addColorStop(0.5, 'rgba(180, 148, 102, 0.16)');
      sp.addColorStop(1.0, 'rgba(20, 24, 32, 0.0)');
      c.fillStyle = sp;
      c.fillRect(bx + 20, 0, bayW - 20, h);
      // Minimalist backlit display shelving & low-profile gallery silhouette
      c.fillStyle = 'rgba(255, 236, 198, 0.24)';
      c.fillRect(cx - 54, h * 0.42, 108, 4);
      c.fillRect(cx - 54, h * 0.56, 108, 4);
      c.fillStyle = '#282e3a';
      c.fillRect(bx + 44, h * 0.72, bayW - 88, h * 0.18);
    }
  });
  const gallery5FLeftMat = new THREE.MeshStandardMaterial({
    color: '#d8dde6',
    map: gallery5FLeftTex,
    emissive: '#9aa4b8',
    emissiveMap: gallery5FLeftTex,
    emissiveIntensity: 0.34,
    roughness: 0.56,
    metalness: 0.14,
    side: THREE.DoubleSide
  });
  const gallery5FRightTex = makeCanvasTex(1024, 512, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0.0, '#3a2e22');
    bg.addColorStop(0.38, '#cfa972');
    bg.addColorStop(0.66, '#f4e2bc');
    bg.addColorStop(1.0, '#46382b');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    const bayW = w / 4;
    for (let i = 0; i < 4; i++) {
      const bx = i * bayW;
      const cx = bx + bayW * 0.52;
      c.fillStyle = '#4a3826';
      c.fillRect(bx, 0, 18, h);
      const gl = c.createRadialGradient(cx, h * 0.26, 12, cx, h * 0.44, bayW * 0.65);
      gl.addColorStop(0, 'rgba(255, 248, 224, 0.88)');
      gl.addColorStop(1, 'rgba(255, 220, 160, 0.0)');
      c.fillStyle = gl;
      c.fillRect(bx + 18, 0, bayW - 18, h);
      // Suspended minimalist ring pendant & warm gallery artwork frame
      c.strokeStyle = 'rgba(186, 146, 74, 0.82)';
      c.lineWidth = 3;
      c.beginPath();
      c.ellipse(cx, h * 0.24, 34, 8, 0, 0, Math.PI * 2);
      c.stroke();
      c.fillStyle = '#3b2e22';
      c.fillRect(cx - 46, h * 0.38, 92, 96);
      c.fillStyle = '#e7d5b4';
      c.fillRect(cx - 40, h * 0.40, 80, 84);
      // Warm crown cove light
      c.fillStyle = 'rgba(255, 248, 224, 0.60)';
      c.fillRect(bx + 22, 10, bayW - 28, 6);
    }
  });
  const gallery5FRightMat = new THREE.MeshStandardMaterial({
    map: gallery5FRightTex,
    emissive: '#ffe8bc',
    emissiveMap: gallery5FRightTex,
    emissiveIntensity: 0.68,
    roughness: 0.48,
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

    const shroud = new THREE.Mesh(new THREE.CylinderGeometry(2.38, 2.35, 2.28, 18, 1, true), shroudPanelMat);
    shroud.position.set(hx, hy + 0.14, hz);
    staticStage.add(shroud);

    for (const ry of [hy + 1.28, hy - 1.00]) {
      const lip = new THREE.Mesh(new THREE.TorusGeometry(2.37, 0.058, 4, 14), brushedSteelMat);
      lip.rotation.set(Math.PI / 2, 0, 0);
      lip.position.set(hx, ry, hz);
      staticStage.add(lip);
    }

    // Perimeter warm-white LED crown ring tucked under the lower shroud rim
    const shroudLedRing = new THREE.Mesh(new THREE.TorusGeometry(2.30, 0.028, 4, 16), colLedFluteMat);
    shroudLedRing.rotation.set(Math.PI / 2, 0, 0);
    shroudLedRing.position.set(hx, hy - 0.98, hz);
    staticStage.add(shroudLedRing);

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

    // 8 compact architectural high-bay floodlights mounted around ringLower aimed down into the Oval atrium
    const spotBodyGeo = new THREE.CylinderGeometry(0.11, 0.14, 0.22, 8);
    const spotLensGeo = new THREE.CircleGeometry(0.125, 8);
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

      const spotBody = new THREE.Mesh(spotBodyGeo, darkAnodizedMat);
      spotBody.position.set(pBot.x, pBot.y - 0.13, pBot.z);
      const spotLens = new THREE.Mesh(spotLensGeo, warmDownlightMat);
      spotLens.rotation.set(Math.PI / 2, 0, 0);
      spotLens.position.set(pBot.x, pBot.y - 0.245, pBot.z);
      staticStage.add(spotBody, spotLens);
    }

    const winchCasing = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.74, 0.92), winchTealMat);
    winchCasing.position.set(hx, hy - 1.42, hz);
    const winchGear = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.30, 1.02, 10), winchDrumMat);
    winchGear.rotation.set(0, 0, Math.PI / 2);
    winchGear.position.set(hx, hy - 1.50, hz);
    // Crisp South-facing industrial capacity data plate & amber status beacons on winch housing
    const hoistPlaque = new THREE.Mesh(new THREE.PlaneGeometry(0.68, 0.25), hoistPlaqueMat);
    hoistPlaque.position.set(hx, hy - 1.40, hz + 0.468);
    const beaconGeo = new THREE.CylinderGeometry(0.045, 0.052, 0.09, 6);
    for (const bx of [-0.30, 0.30]) {
      const beacon = new THREE.Mesh(beaconGeo, amberBeaconMat);
      beacon.position.set(hx + bx, hy - 1.01, hz + 0.34);
      staticStage.add(beacon);
    }
    staticStage.add(winchCasing, winchGear, hoistPlaque);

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
      // Slim safety handrail along skylight maintenance catwalk
      const railOff = off.clone().add(new THREE.Vector3(0, 0.86, 0));
      addStrut(staticStage, cwStart.clone().add(railOff), cwEnd.clone().add(railOff), 0.032, brushedSteelMat, 4);
    }
    for (let r = 0; r <= 10; r++) {
      const pt = cwStart.clone().lerp(cwEnd, r / 10);
      addStrut(staticStage, pt.clone().sub(cwSide), pt.clone().add(cwSide), 0.048, catwalkGreyMat, 4);
      if (r % 2 === 0) {
        for (const sgn of [-1, 1]) {
          const pBase = pt.clone().add(cwSide.clone().multiplyScalar(sgn));
          addStrut(staticStage, pBase, pBase.clone().add(new THREE.Vector3(0, 0.86, 0)), 0.026, brushedSteelMat, 4);
        }
      }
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
      const sill5F = buildEllipseArcWall(rxGlass, rzGlass, 36.82, 36.90, w.d0, w.d1, 10, darkAnodizedMat);
      const transom = buildEllipseArcWall(rxGlass, rzGlass, 39.38, 39.46, w.d0, w.d1, 10, darkAnodizedMat);
      const head5F = buildEllipseArcWall(rxGlass, rzGlass, 40.42, 40.50, w.d0, w.d1, 10, darkAnodizedMat);
      staticStage.add(back5F, sill5F, transom, head5F);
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
      // Brushed-aluminum top & bottom banner tension bars
      const barGeo = new THREE.BoxGeometry(1.84, 0.055, 0.055);
      for (const dy of [-1.79, 1.79]) {
        const bar = new THREE.Mesh(barGeo, brushedSteelMat);
        bar.position.set(bx, 38.66 + dy, bz);
        bar.lookAt(ov.cx, 38.66 + dy, ov.cz);
        staticStage.add(bar);
      }
    }
  }

  // ==========================================================================
  // 3. WARM GOLDEN-LIT 3F (XZQT) & 4F (CELLINI) MULTI-PANE DARK-MULLIONED
  //    GLAZED SHOWROOM GALLERY FACADES (`y >= floorY + 2.18m` -> FULL WALKING
  //    HEADROOM UNDERNEATH, ZERO TORSO OBSTRUCTION, ZERO CORRIDOR WALL CELLS!)
  //    Replaces flat black ceiling stickers w/ real luminous luxury furniture
  //    showroom glass facades, crisp dark mullions, horizontal transoms,
  //    warm chandeliers, backlit CELLINI plaques & bold red/black XZQT SALE!
  // ==========================================================================
  {
    const globeGeo = new THREE.SphereGeometry(0.18, 7, 5);
    const canopyGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.04, 8);
    const brassRingGeo = new THREE.TorusGeometry(0.22, 0.018, 4, 10);
    const cordGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.68, 4, 1, true);
    const celliniBackGeo = new THREE.BoxGeometry(3.22, 0.80, 0.05);
    const xzqtBackGeo = new THREE.BoxGeometry(2.62, 0.78, 0.05);
    const saleBarGeo = new THREE.BoxGeometry(1.90, 0.048, 0.048);
    const tierOverheadDefs = [
      { yFloor: Y3F, isCellini: false, yBotOff: 2.25 }, // 2.25m clear headroom underneath -> 0 torso cells!
      { yFloor: Y4F, isCellini: true, yBotOff: 2.25 }   // 2.25m clear headroom underneath -> seals 4F opening from rail to ceil!
    ];
    const galleryArcs = [
      { d0: 190, d1: 236, side: 'NW' },
      { d0: 304, d1: 348, side: 'NE' }
    ];

    for (const td of tierOverheadDefs) {
      const yCeil = td.yFloor + 5.29; // Strictly >= floorY + 5.28m (29.29m / 35.29m, 6.5cm clear below ceiling slab!)
      const yValBot = td.yFloor + td.yBotOff;
      const yValTop = yCeil - 0.02;
      const valH = yValTop - yValBot;
      const yMid = yValBot + valH * 0.52;
      const tierGalleryMat = td.isCellini ? celliniInteriorMat : xzqtInteriorMat;

      for (const arc of galleryArcs) {
        // Warm golden-lit coffered showroom ceiling cap strictly crowning our glazed gallery (rx+0.14..rx+2.55 -> 0 concourse ceiling overlap!)
        const soffitRing = buildEllipseSectorFloor(
          ov.rx + 0.14,
          ov.rz + 0.14,
          ov.rx + 2.55,
          ov.rz + 2.55,
          yCeil,
          arc.d0,
          arc.d1,
          12,
          warmShowroomSoffitMat,
          true
        );
        staticStage.add(soffitRing);

        // Crisp dark-anodized outer fascia drip molding framing the glowing showroom gallery ceiling
        const drip = buildEllipseArcWall(ov.rx + 0.08, ov.rz + 0.08, yCeil - 0.10, yCeil, arc.d0, arc.d1, 12, darkAnodizedMat);
        staticStage.add(drip);

        // Multi-pane dark-anodized curved showroom storefront curtain wall strictly above walking headroom!
        //   - Inner mullions & tinted glass at rx = ov.rx + 2.05, rz = ov.rz + 2.05 (cleanly behind 4F LED columns!)
        //   - Distinct 3F XZQT vs 4F CELLINI luxury furniture showroom panoramas recessed 0.42m behind glass!
        const valRx = ov.rx + 2.05;
        const valRz = ov.rz + 2.05;
        const backRx = ov.rx + 2.48;
        const backRz = ov.rz + 2.48;

        const galleryBack = buildEllipseArcWall(backRx, backRz, yValBot, yValTop, arc.d0, arc.d1, 12, tierGalleryMat);
        const valGlass = buildEllipseArcWall(valRx, valRz, yValBot, yValTop, arc.d0, arc.d1, 10, showroomGlassMat);
        const valBotRail = buildEllipseArcWall(valRx - 0.02, valRz - 0.02, yValBot, yValBot + 0.09, arc.d0, arc.d1, 10, darkAnodizedMat);
        const valMidTransom = buildEllipseArcWall(valRx - 0.02, valRz - 0.02, yMid - 0.04, yMid + 0.04, arc.d0, arc.d1, 10, darkAnodizedMat);
        const valTopRail = buildEllipseArcWall(valRx - 0.02, valRz - 0.02, yValTop - 0.09, yValTop, arc.d0, arc.d1, 10, darkAnodizedMat);
        // Slim architectural warm-white LED grazing cove tucked cleanly behind top transom
        const valLedCove = buildEllipseArcWall(valRx + 0.04, valRz + 0.04, yValTop - 0.13, yValTop - 0.095, arc.d0, arc.d1, 10, colLedFluteMat);
        staticStage.add(galleryBack, valGlass, valBotRail, valMidTransom, valTopRail, valLedCove);

        // 7 Crisp Vertical Dark-Anodized Window Mullions dividing each curved wing into 7 architectural showroom bays
        const mulN = 7;
        const bayCenter = (idx) => arc.d0 + ((idx + 0.5) / mulN) * (arc.d1 - arc.d0);
        for (let m = 0; m <= mulN; m++) {
          const a = ((arc.d0 + (m / mulN) * (arc.d1 - arc.d0)) * Math.PI) / 180;
          const mx = ov.cx + Math.cos(a) * (valRx - 0.02);
          const mz = ov.cz + Math.sin(a) * (valRz - 0.02);
          const mul = new THREE.Mesh(new THREE.BoxGeometry(0.085, valH, 0.11), darkAnodizedMat);
          mul.position.set(mx, (yValBot + yValTop) * 0.5, mz);
          mul.rotation.set(0, Math.atan2(-Math.sin(a) * valRx, Math.cos(a) * valRz), 0);
          staticStage.add(mul);
        }

        // Warm glowing designer pendant chandelier globes with brushed-brass canopies & halo collars
        for (let dl = 0; dl < 5; dl++) {
          const a = (bayCenter(dl + 1) * Math.PI) / 180;
          const gx = ov.cx + Math.cos(a) * (valRx + 0.24);
          const gz = ov.cz + Math.sin(a) * (valRz + 0.24);
          const canopy = new THREE.Mesh(canopyGeo, brushedBrassMat);
          canopy.position.set(gx, yValTop - 0.02, gz);
          const cord = new THREE.Mesh(cordGeo, darkAnodizedMat);
          cord.position.set(gx, yValTop - 0.36, gz);
          const globe = new THREE.Mesh(globeGeo, warmDownlightMat);
          globe.position.set(gx, yValTop - 0.72, gz);
          const brassRing = new THREE.Mesh(brassRingGeo, brushedBrassMat);
          brassRing.rotation.set(Math.PI / 2, 0, 0);
          brassRing.position.set(gx, yValTop - 0.72, gz);
          staticStage.add(canopy, cord, globe, brassRing);
        }

        // Authentic Showroom Window Signage Mounted Cleanly Inside the Glazed Mullion Bays (matching turn_334_04684s.jpg!)
        if (td.isCellini) {
          // 4F CELLINI: crisp illuminated single-band plaques w/ slim 3D anodized backing framed inside upper bays!
          const bayIdxs = arc.side === 'NW' ? [1, 4] : [1, 5];
          for (const bi of bayIdxs) {
            const a = (bayCenter(bi) * Math.PI) / 180;
            const sx = ov.cx + Math.cos(a) * (valRx - 0.05);
            const sz = ov.cz + Math.sin(a) * (valRz - 0.05);
            const bx = ov.cx + Math.cos(a) * (valRx - 0.015);
            const bz = ov.cz + Math.sin(a) * (valRz - 0.015);
            const housing = new THREE.Mesh(celliniBackGeo, darkAnodizedMat);
            housing.position.set(bx, yValTop - 0.68, bz);
            housing.lookAt(ov.cx, yValTop - 0.68, ov.cz);
            const plaque = new THREE.Mesh(new THREE.PlaneGeometry(3.15, 0.74), celliniMat);
            plaque.position.set(sx, yValTop - 0.68, sz);
            plaque.lookAt(ov.cx, yValTop - 0.68, ov.cz);
            staticStage.add(housing, plaque);
          }
        } else {
          // 3F XZQT: bold vertical black-with-crimson "XZQT / SALE / STOREWIDE DISCOUNTS" window banners w/ tension bars!
          const saleBayIdx = arc.side === 'NW' ? 2 : 4;
          {
            const a = (bayCenter(saleBayIdx) * Math.PI) / 180;
            const sx = ov.cx + Math.cos(a) * (valRx - 0.05);
            const sz = ov.cz + Math.sin(a) * (valRz - 0.05);
            const saleH = valH - 0.22;
            const saleW = 1.82;
            const cy = (yValBot + yValTop) * 0.5;
            const banner = new THREE.Mesh(new THREE.PlaneGeometry(saleW, saleH), xzqtSaleMat);
            banner.position.set(sx, cy, sz);
            banner.lookAt(ov.cx, cy, ov.cz);
            staticStage.add(banner);
            for (const dy of [-saleH * 0.5, saleH * 0.5]) {
              const bar = new THREE.Mesh(saleBarGeo, brushedSteelMat);
              bar.position.set(sx, cy + dy, sz);
              bar.lookAt(ov.cx, cy + dy, ov.cz);
              staticStage.add(bar);
            }
          }
          // Adjacent crisp backlit XZQT header plaque w/ slim 3D anodized backing inside upper window bay
          const plaqueBayIdx = arc.side === 'NW' ? 4 : 2;
          {
            const a = (bayCenter(plaqueBayIdx) * Math.PI) / 180;
            const sx = ov.cx + Math.cos(a) * (valRx - 0.05);
            const sz = ov.cz + Math.sin(a) * (valRz - 0.05);
            const bx = ov.cx + Math.cos(a) * (valRx - 0.015);
            const bz = ov.cz + Math.sin(a) * (valRz - 0.015);
            const housing = new THREE.Mesh(xzqtBackGeo, darkAnodizedMat);
            housing.position.set(bx, yValTop - 0.66, bz);
            housing.lookAt(ov.cx, yValTop - 0.66, ov.cz);
            const plaque = new THREE.Mesh(new THREE.PlaneGeometry(2.55, 0.72), xzqtPlaqueMat);
            plaque.position.set(sx, yValTop - 0.66, sz);
            plaque.lookAt(ov.cx, yValTop - 0.66, ov.cz);
            staticStage.add(housing, plaque);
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
    const plinthGeo = new THREE.CylinderGeometry(0.635, 0.635, 0.14, 12, 1, true);
    const capGeo = new THREE.CylinderGeometry(0.635, 0.635, 0.18, 12, 1, true);

    for (let i = 0; i < 10; i++) {
      const a = ((i + 0.5) / 10) * Math.PI * 2;
      if (Math.abs(Math.sin(a)) < 0.28) continue;
      if (Math.abs(Math.sin(a)) < 0.36 && Math.cos(a) > 0) continue;
      const cx = ov.cx + Math.cos(a) * 20.4;
      const cz = ov.cz + Math.sin(a) * 13.7;

      const core = new THREE.Mesh(coreGeo, colFluteCoreMat);
      core.position.set(cx, Y4F + 2.52, cz);
      const plinth = new THREE.Mesh(plinthGeo, darkAnodizedMat);
      plinth.position.set(cx, Y4F + 0.07, cz);
      const cap = new THREE.Mesh(capGeo, darkAnodizedMat);
      cap.position.set(cx, Y4F + 5.07, cz);
      staticStage.add(core, plinth, cap);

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
  // INTERNAL PURE-THREE STATIC GEOMETRY BATCHER (~20 draw calls, <8k tris!)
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
