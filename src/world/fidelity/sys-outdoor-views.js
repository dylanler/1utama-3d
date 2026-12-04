// ============================================================================
// FIDELITY WORLD 3D MODULE: sys-outdoor-views (Elevated Real-Life Edition)
// - Deep 3D MRT Bandar Utama (Pintu B) Station Diorama behind sliding glass doors
//   (pastel-pink stair walls, steel-blue piers, dark granite floor + yellow tactile
//    guide strip, slatted silver ceiling + LED tubes, Platform 1/2 LCD arrival boards)
// - Iconic 1 Utama Exterior Architecture (curved silver barrel-vault entrance canopies,
//   golden-ochre grooved corner tower w/ red/gold "1" emblem & AEON/Harvey Norman/UNIQLO
//   stack, curved ochre/cream/terracotta rotunda drum, carpark ivy, bollards,
//   cobblestone pavers & cylindrical MRT viaduct piers + rain trees at Old Wing NE)
// - Lebuh Bandar Utama precast concrete block retaining wall & ribbed steel bridge underside
// - Zero duplicate seafoam louver fins colliding with 1F Tutu Toe / Giant Chess!
// ============================================================================
import {
  createOldWingExteriorCladdingTexture,
  create1UEExteriorCladdingTexture,
  createNewWingExteriorCladdingTexture,
  create1UEPylonTexture,
  createAeonExteriorSignTexture,
  createOneUtamaEmblemTexture,
  createMrtStationWallArtTexture,
  create1UtamaWelcomeMuralTexture,
  createOutdoorSignTexture,
  createSunwayBillboardTexture,
  createSkylineCompassPlaqueTexture,
  createMrtArrivalLcdTexture,
  createMrtWayfindingSignTexture,
  createOchreTowerAnchorStackTexture,
  createRotundaBandedDrumTexture,
  createHighwayRetainingWallTexture,
  createCobblestonePaverTexture
} from '../../graphics/fidelity/sys-outdoor-views.js';

export function build(ctx) {
  const { THREE, group } = ctx;
  const animatedObjects = [];
  const beacons = [];
  let poolWaterMesh = null;
  let pov01MrtTrain = null;

  // Local high-res CanvasTexture helper (no getImageData -> zero willReadFrequently warnings!)
  function makeCrispTex(w, h, drawFn, { repeatX = 1, repeatY = 1 } = {}) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const g = c.getContext('2d');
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

  // ==========================================================================
  // SHARED PBR MATERIALS (Auto-batched by batchStaticMeshesByMaterial!)
  // ==========================================================================
  const concreteLightMat = new THREE.MeshStandardMaterial({ color: '#c4c7ca', roughness: 0.82, metalness: 0.05 });
  const concreteMidMat = new THREE.MeshStandardMaterial({ color: '#9ca3af', roughness: 0.86, metalness: 0.05 });
  const concreteDarkMat = new THREE.MeshStandardMaterial({ color: '#5c6470', roughness: 0.88, metalness: 0.06 });
  const darkGraniteMat = new THREE.MeshStandardMaterial({ color: '#2b3036', roughness: 0.34, metalness: 0.14 });
  const acousticBarrierMat = new THREE.MeshStandardMaterial({ color: '#9aa3ad', roughness: 0.62, metalness: 0.32 });
  const steelBlueMat = new THREE.MeshStandardMaterial({ color: '#5a82a6', roughness: 0.42, metalness: 0.36 });
  const pastelPinkWallMat = new THREE.MeshStandardMaterial({ color: '#e8c5cf', roughness: 0.62, metalness: 0.03 });
  const goldenOchreMat = new THREE.MeshStandardMaterial({ color: '#d49530', roughness: 0.56, metalness: 0.10 });
  const ochreGrooveMat = new THREE.MeshStandardMaterial({ color: '#9e6b1e', roughness: 0.68, metalness: 0.08 });
  const steelDarkMat = new THREE.MeshStandardMaterial({ color: '#272c34', roughness: 0.42, metalness: 0.68 });
  const brushedSteelMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.24, metalness: 0.84 });
  const silverAluminumMat = new THREE.MeshStandardMaterial({ color: '#dce2e8', roughness: 0.22, metalness: 0.88, side: THREE.DoubleSide });
  const bronzeArchMat = new THREE.MeshStandardMaterial({ color: '#4a3d31', roughness: 0.34, metalness: 0.68 });
  const finBronzeMat = new THREE.MeshStandardMaterial({ color: '#9a6c4c', roughness: 0.46, metalness: 0.42 });
  const brassGoldMat = new THREE.MeshStandardMaterial({ color: '#c8a44d', roughness: 0.28, metalness: 0.78 });
  const limestoneMat = new THREE.MeshStandardMaterial({ color: '#e6dfd2', roughness: 0.64, metalness: 0.04 });
  const creamTileMat = new THREE.MeshStandardMaterial({ color: '#ebe4d6', roughness: 0.36, metalness: 0.04 });
  const tactileYellowMat = new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.48, metalness: 0.06 });
  const bollardRedMat = new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.36, metalness: 0.25 });
  const clearSlidingGlassMat = new THREE.MeshStandardMaterial({
    color: '#d8eef8',
    roughness: 0.08,
    metalness: 0.18,
    transparent: true,
    opacity: 0.28
  });
  const frostedStripeMat = new THREE.MeshStandardMaterial({
    color: '#f8fafc',
    roughness: 0.42,
    transparent: true,
    opacity: 0.72
  });
  const polycarbCanopyMat = new THREE.MeshStandardMaterial({
    color: '#d8e8f5',
    roughness: 0.26,
    metalness: 0.12,
    transparent: true,
    opacity: 0.68,
    side: THREE.DoubleSide
  });
  const tealGlassMat = new THREE.MeshStandardMaterial({
    color: '#536b75',
    roughness: 0.18,
    metalness: 0.35,
    transparent: true,
    opacity: 0.58
  });
  const warmLedMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.3, 1.12, 0.78) });
  const coolLedTubeMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.28, 1.38, 1.48) });
  const keluarGreenMat = new THREE.MeshBasicMaterial({ color: '#10b981' });
  const beaconRedMat = new THREE.MeshBasicMaterial({ color: '#ef4444' });

  // Botanical shared materials
  const trunkMat = new THREE.MeshStandardMaterial({ color: '#5c4632', roughness: 0.90, metalness: 0.02 });
  const foliageDeepMat = new THREE.MeshStandardMaterial({ color: '#24522e', roughness: 0.84, metalness: 0.02 });
  const foliageMidMat = new THREE.MeshStandardMaterial({ color: '#346e38', roughness: 0.82, metalness: 0.02 });
  const foliageBrightMat = new THREE.MeshStandardMaterial({ color: '#4b8a42', roughness: 0.80, metalness: 0.02 });
  const terracottaRockMat = new THREE.MeshStandardMaterial({ color: '#bd7258', roughness: 0.84, metalness: 0.04 });
  const terracottaRoofMat = new THREE.MeshStandardMaterial({ color: '#a85644', roughness: 0.78, metalness: 0.06 });
  const houseWallMat = new THREE.MeshStandardMaterial({ color: '#ece7dd', roughness: 0.76, metalness: 0.02 });
  const burgundyUmbrellaMat = new THREE.MeshStandardMaterial({ color: '#8b2635', roughness: 0.74, metalness: 0.04, side: THREE.DoubleSide });
  const whiteLoungerMat = new THREE.MeshStandardMaterial({ color: '#f1f5f9', roughness: 0.58, metalness: 0.04 });

  // Shared geometries for repeated props
  const palmTrunkGeo = new THREE.CylinderGeometry(0.18, 0.28, 1.0, 7);
  const rainCanopyGeo = new THREE.IcosahedronGeometry(1.0, 1);
  const palmFrondGeo = new THREE.BoxGeometry(0.42, 0.06, 2.6);
  const umbrellaConeGeo = new THREE.ConeGeometry(1.65, 0.55, 8, 1, true);
  const umbrellaPoleGeo = new THREE.CylinderGeometry(0.04, 0.04, 2.3, 6);

  function addMesh(geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1, parent = group) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (rx || ry || rz) m.rotation.set(rx, ry, rz);
    if (sx !== 1 || sy !== 1 || sz !== 1) m.scale.set(sx, sy, sz);
    m.castShadow = false;
    m.receiveShadow = false;
    parent.add(m);
    return m;
  }

  function addTropicalTree(x, y, z, scale = 1.0, isPalm = false) {
    if (isPalm) {
      const h = 7.2 * scale;
      addMesh(palmTrunkGeo, trunkMat, x, y + h * 0.5, z, 0, 0, 0, scale, h, scale);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const fx = x + Math.sin(a) * 1.15 * scale;
        const fz = z + Math.cos(a) * 1.15 * scale;
        addMesh(
          palmFrondGeo,
          i % 2 === 0 ? foliageMidMat : foliageBrightMat,
          fx,
          y + h + 0.1 * scale,
          fz,
          0.32,
          a,
          0,
          scale,
          scale,
          scale
        );
      }
    } else {
      const h = 4.6 * scale;
      addMesh(palmTrunkGeo, trunkMat, x, y + h * 0.5, z, 0, 0, 0, 1.35 * scale, h, 1.35 * scale);
      addMesh(rainCanopyGeo, foliageDeepMat, x, y + h + 1.4 * scale, z, 0, 0, 0, 3.6 * scale, 2.1 * scale, 3.4 * scale);
      addMesh(rainCanopyGeo, foliageMidMat, x + 1.5 * scale, y + h + 1.8 * scale, z - 0.8 * scale, 0, 0.7, 0, 2.5 * scale, 1.6 * scale, 2.4 * scale);
      addMesh(rainCanopyGeo, foliageBrightMat, x - 1.4 * scale, y + h + 2.0 * scale, z + 0.9 * scale, 0, 1.4, 0, 2.3 * scale, 1.5 * scale, 2.2 * scale);
    }
  }

  // Helper: True Curved Silver-Aluminum Barrel-Vault Cantilevered Canopy (#122 item 6!)
  function addBarrelVaultCanopy(cx, cy, cz, spanW, depth, facingSign) {
    // Main curved silver aluminum barrel vault roof shell
    const vaultR = depth * 0.55;
    const vaultGeo = new THREE.CylinderGeometry(vaultR, vaultR, spanW, 14, 1, true, -Math.PI * 0.42, Math.PI * 0.84);
    addMesh(vaultGeo, silverAluminumMat, cx, cy - 0.35, cz, 0, 0, Math.PI * 0.5, 0.46, 1, 1);
    // Outer leading edge brushed-aluminum fascia beam
    addMesh(new THREE.BoxGeometry(spanW + 0.4, 0.24, 0.28), brushedSteelMat, cx, cy - 0.24, cz + facingSign * (depth * 0.5));
    // Transverse curved structural aluminum ribs & angled tension tie-rods
    const ribGeo = new THREE.TorusGeometry(vaultR, 0.08, 6, 14, Math.PI * 0.84);
    const ribCount = Math.max(3, Math.round(spanW / 4.2));
    for (let i = 0; i <= ribCount; i++) {
      const rx = cx - spanW * 0.48 + (i / ribCount) * (spanW * 0.96);
      addMesh(ribGeo, steelDarkMat, rx, cy - 0.35, cz, 0, Math.PI * 0.5, Math.PI * 0.08, 1, 0.46, 1);
      addMesh(
        new THREE.CylinderGeometry(0.048, 0.048, depth * 1.05, 6),
        brushedSteelMat,
        rx,
        cy + 1.35,
        cz - facingSign * (depth * 0.08),
        facingSign * 0.46,
        0,
        0
      );
    }
    // Recessed soffit LED strip
    addMesh(new THREE.BoxGeometry(spanW - 0.6, 0.06, 0.14), warmLedMat, cx, cy + 0.12, cz);
  }

  function addBinocularsStand(x, y, z, yaw, plaqueHeading, plaqueLines) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = yaw;
    group.add(g);

    addMesh(new THREE.CylinderGeometry(0.18, 0.26, 0.12, 12), steelDarkMat, 0, 0.06, 0, 0, 0, 0, 1, 1, 1, g);
    addMesh(new THREE.CylinderGeometry(0.055, 0.095, 1.24, 10), brassGoldMat, 0, 0.72, 0, 0, 0, 0, 1, 1, 1, g);
    addMesh(new THREE.BoxGeometry(0.28, 0.12, 0.22), steelDarkMat, 0, 1.36, 0, 0, 0, 0, 1, 1, 1, g);
    for (const bx of [-0.075, 0.075]) {
      addMesh(new THREE.CylinderGeometry(0.055, 0.042, 0.42, 10), brassGoldMat, bx, 1.44, 0.04, Math.PI * 0.5, 0, 0, 1, 1, 1, g);
    }

    const pTex = createSkylineCompassPlaqueTexture(plaqueHeading, plaqueLines);
    const pMat = new THREE.MeshStandardMaterial({ map: pTex, roughness: 0.36, metalness: 0.32 });
    const pHolder = new THREE.Group();
    pHolder.position.set(1.55, 1.04, 0);
    pHolder.rotation.y = Math.PI;
    g.add(pHolder);
    addMesh(new THREE.CylinderGeometry(0.045, 0.06, 0.98, 8), steelDarkMat, 1.55, 0.49, 0, 0, 0, 0, 1, 1, 1, g);
    addMesh(new THREE.BoxGeometry(1.48, 0.76, 0.07), bronzeArchMat, 0, 0, 0, -0.45, 0, 0, 1, 1, 1, pHolder);
    addMesh(new THREE.PlaneGeometry(1.38, 0.68), pMat, 0, 0.018, 0.042, -0.45, 0, 0, 1, 1, 1, pHolder);
  }

  // ==========================================================================
  // SECTION A: DEEP 3D MRT BANDAR UTAMA (PINTU B) STATION DIORAMA & VIADUCT
  //            (#122 item 5 & #128!)
  // ==========================================================================
  {
    const GF_Y = 6.0;

    // A1. 1UE GF Pintu B 8-step cream-tiled staircase + pastel-pink stair walls + handrails
    const stepCount = 8;
    const stepW = 5.4;
    const stepRun = 0.25;
    const stepRise = 0.11;
    const stairStartX = -181.05;
    const topLandingY = GF_Y + stepCount * stepRise; // 6.88

    for (let i = 0; i < stepCount; i++) {
      const h = (i + 1) * stepRise;
      const sx = stairStartX - i * stepRun - stepRun * 0.5;
      addMesh(new THREE.BoxGeometry(stepRun + 0.02, h, stepW), creamTileMat, sx, GF_Y + h * 0.5, 0);
      addMesh(new THREE.BoxGeometry(0.04, 0.022, stepW - 0.06), steelDarkMat, sx + stepRun * 0.48, GF_Y + h + 0.004, 0);
    }
    // Yellow tactile warning strip at bottom landing (strictly GF_Y + 0.008, below Reflector +0.022)
    addMesh(new THREE.BoxGeometry(0.42, 0.006, stepW), tactileYellowMat, stairStartX + 0.28, GF_Y + 0.008, 0);

    // Pastel-pink stair vestibule side walls flanking the 8-step stairs (#122 item 5!)
    for (const wz of [-2.95, 2.95]) {
      addMesh(new THREE.BoxGeometry(2.55, 5.1, 0.26), pastelPinkWallMat, -182.2, GF_Y + 2.55, wz);
      addMesh(new THREE.BoxGeometry(2.58, 0.16, 0.30), brushedSteelMat, -182.2, GF_Y + 0.08, wz);
    }

    // 3 Brushed stainless-steel tubular handrails
    const railLen = Math.hypot(stepCount * stepRun, stepCount * stepRise);
    const railSlope = Math.atan2(stepCount * stepRise, stepCount * stepRun);
    const railMidX = stairStartX - stepCount * stepRun * 0.5;
    const railMidY = GF_Y + stepCount * stepRise * 0.5 + 0.92;
    for (const rz of [-2.55, 0, 2.55]) {
      addMesh(new THREE.CylinderGeometry(0.028, 0.028, railLen + 0.2, 8), brushedSteelMat, railMidX, railMidY, rz, 0, 0, Math.PI * 0.5 - railSlope);
      addMesh(new THREE.CylinderGeometry(0.026, 0.026, 0.94, 8), brushedSteelMat, stairStartX - 0.06, GF_Y + 0.47, rz);
      addMesh(new THREE.CylinderGeometry(0.026, 0.026, 0.94, 8), brushedSteelMat, stairStartX - stepCount * stepRun + 0.08, topLandingY + 0.47, rz);
    }

    // Automatic Brushed-Aluminum Sliding Glass Doors at top of stairs (x = -183.35)
    addMesh(new THREE.BoxGeometry(0.24, 0.44, 6.2), brushedSteelMat, -183.35, topLandingY + 2.92, 0); // Sensor header
    addMesh(new THREE.BoxGeometry(0.16, 1.75, 6.2), silverAluminumMat, -183.35, topLandingY + 4.02, 0); // Louvered transom
    for (const dz of [-2.65, -1.35, 1.35, 2.65]) {
      addMesh(new THREE.BoxGeometry(0.10, 2.74, 0.10), brushedSteelMat, -183.35, topLandingY + 1.37, dz);
    }
    // 4 transparent sliding glass door leaves + twin frosted safety stripes
    for (const leafZ of [-2.0, -0.72, 0.72, 2.0]) {
      addMesh(new THREE.BoxGeometry(0.04, 2.68, 1.24), clearSlidingGlassMat, -183.35, topLandingY + 1.34, leafZ);
      addMesh(new THREE.BoxGeometry(0.048, 0.09, 1.22), frostedStripeMat, -183.35, topLandingY + 1.48, leafZ);
      addMesh(new THREE.BoxGeometry(0.048, 0.09, 1.22), frostedStripeMat, -183.35, topLandingY + 0.98, leafZ);
    }

    // Deep 3D MRT Station Concourse Diorama behind sliding doors (x = -183.4..-192.2, z = -6.2..+6.2)
    // Dark speckled granite floor + continuous bright yellow tactile guide strip
    addMesh(new THREE.BoxGeometry(9.2, 0.24, 12.6), darkGraniteMat, -187.8, topLandingY - 0.12, 0);
    addMesh(new THREE.BoxGeometry(8.6, 0.012, 0.34), tactileYellowMat, -187.7, topLandingY + 0.008, 0);
    // Flanking pastel-pink lower concourse walls & signature steel-blue piers (#5a82a6)
    for (const side of [-1, 1]) {
      addMesh(new THREE.BoxGeometry(9.2, 4.9, 0.24), pastelPinkWallMat, -187.8, topLandingY + 2.45, side * 6.18);
      for (const px of [-185.4, -188.6, -191.2]) {
        addMesh(new THREE.BoxGeometry(0.68, 4.8, 0.68), steelBlueMat, px, topLandingY + 2.4, side * 3.85);
        addMesh(new THREE.BoxGeometry(0.76, 0.14, 0.76), brushedSteelMat, px, topLandingY + 0.07, side * 3.85);
      }
    }
    // Angled silver-aluminum slatted ceiling with continuous cool-white LED tubes
    addMesh(new THREE.BoxGeometry(9.2, 0.18, 12.6), steelDarkMat, -187.8, topLandingY + 4.82, 0);
    for (let sx = -183.8; sx >= -191.8; sx -= 0.72) {
      addMesh(new THREE.BoxGeometry(0.14, 0.24, 12.0), silverAluminumMat, sx, topLandingY + 4.42, 0, 0, 0, 0.18);
    }
    for (const tz of [-2.2, 0, 2.2]) {
      addMesh(new THREE.BoxGeometry(8.4, 0.07, 0.10), coolLedTubeMat, -187.8, topLandingY + 4.18, tz);
    }

    // Hanging blue LCD Train Arrival Board (Platform 1 KAJANG / Platform 2 KWASA DAMANSARA)
    const lcdTex = createMrtArrivalLcdTexture();
    const lcdMat = new THREE.MeshStandardMaterial({
      map: lcdTex,
      emissive: '#ffffff',
      emissiveMap: lcdTex,
      emissiveIntensity: 0.75,
      roughness: 0.18
    });
    addMesh(new THREE.BoxGeometry(0.14, 0.96, 3.15), steelDarkMat, -186.2, topLandingY + 3.22, 0);
    addMesh(new THREE.PlaneGeometry(3.02, 0.86), lcdMat, -186.12, topLandingY + 3.22, 0, 0, Math.PI * 0.5, 0);
    for (const rz of [-1.25, 1.25]) {
      addMesh(new THREE.CylinderGeometry(0.02, 0.02, 0.88, 6), brushedSteelMat, -186.2, topLandingY + 4.05, rz);
    }

    // Bilingual MRT Wayfinding Header inside vestibule
    const wfTex = createMrtWayfindingSignTexture();
    const wfMat = new THREE.MeshStandardMaterial({
      map: wfTex,
      emissive: '#ffffff',
      emissiveMap: wfTex,
      emissiveIntensity: 0.42,
      roughness: 0.3
    });
    addMesh(new THREE.BoxGeometry(0.12, 0.58, 3.25), steelDarkMat, -184.25, topLandingY + 3.45, 0);
    addMesh(new THREE.PlaneGeometry(3.15, 0.52), wfMat, -184.18, topLandingY + 3.45, 0, 0, Math.PI * 0.5, 0);

    // 4 Stainless Automatic MRT Fare Gates inside concourse on dark granite floor
    for (const fz of [-2.4, -0.8, 0.8, 2.4]) {
      addMesh(new THREE.BoxGeometry(1.35, 1.02, 0.24), brushedSteelMat, -187.4, topLandingY + 0.51, fz);
      addMesh(new THREE.BoxGeometry(0.14, 0.14, 0.14), keluarGreenMat, -186.72, topLandingY + 0.92, fz);
    }

    // Deep back concourse BANDAR UTAMA STATION striped geometric wall art (x = -192.1)
    const mrtArtTex = createMrtStationWallArtTexture();
    const mrtArtMat = new THREE.MeshStandardMaterial({
      map: mrtArtTex,
      emissive: '#ffffff',
      emissiveMap: mrtArtTex,
      emissiveIntensity: 0.34,
      roughness: 0.38
    });
    addMesh(new THREE.PlaneGeometry(11.6, 4.6), mrtArtMat, -192.15, topLandingY + 2.35, 0, 0, Math.PI * 0.5, 0);

    // Twin glowing green KELUAR exit signs & flanking Orange-Gold Welcome Murals on 1UE side
    for (const kz of [-2.4, 2.4]) {
      addMesh(new THREE.BoxGeometry(0.14, 0.34, 0.95), steelDarkMat, -182.85, GF_Y + 4.72, kz);
      addMesh(new THREE.PlaneGeometry(0.84, 0.24), keluarGreenMat, -182.77, GF_Y + 4.72, kz, 0, Math.PI * 0.5, 0);
    }
    const welcomeTex = create1UtamaWelcomeMuralTexture();
    const welcomeMat = new THREE.MeshStandardMaterial({
      map: welcomeTex,
      emissive: '#ffffff',
      emissiveMap: welcomeTex,
      emissiveIntensity: 0.24,
      roughness: 0.36
    });
    for (const wz of [-10.2, 10.2]) {
      addMesh(new THREE.BoxGeometry(0.14, 3.3, 6.6), steelDarkMat, -182.85, GF_Y + 2.35, wz);
      addMesh(new THREE.PlaneGeometry(6.4, 3.1), welcomeMat, -182.77, GF_Y + 2.35, wz, 0, Math.PI * 0.5, 0);
    }

    // A2. Exterior Elevated Covered MRT Skywalk Bridge (1UE West -> MRT Station at x=-196, z=58)
    const skyStart = new THREE.Vector3(-192.0, 8.8, 0);
    const skyEnd = new THREE.Vector3(-196.0, 9.2, 54.5);
    const skyMid = skyStart.clone().add(skyEnd).multiplyScalar(0.5);
    const skyLen = skyStart.distanceTo(skyEnd);
    const skyYaw = Math.atan2(skyEnd.x - skyStart.x, skyEnd.z - skyStart.z);
    const skyG = new THREE.Group();
    skyG.position.copy(skyMid);
    skyG.rotation.y = skyYaw;
    group.add(skyG);

    addMesh(new THREE.BoxGeometry(4.8, 0.52, skyLen), concreteLightMat, 0, -0.26, 0, 0, 0, 0, 1, 1, 1, skyG);
    for (const sx of [-2.28, 2.28]) {
      addMesh(new THREE.BoxGeometry(0.24, 1.35, skyLen), steelBlueMat, sx, 0.68, 0, 0, 0, 0, 1, 1, 1, skyG);
      addMesh(new THREE.BoxGeometry(0.14, 1.85, skyLen), tealGlassMat, sx, 2.25, 0, 0, 0, 0, 1, 1, 1, skyG);
    }
    const roofArc = new THREE.CylinderGeometry(2.6, 2.6, skyLen, 12, 1, true, -Math.PI * 0.5, Math.PI);
    addMesh(roofArc, polycarbCanopyMat, 0, 3.15, 0, Math.PI * 0.5, 0, 0, 1, 1, 0.42, skyG);
    for (let zOff = -skyLen * 0.45; zOff <= skyLen * 0.45; zOff += 5.5) {
      addMesh(new THREE.BoxGeometry(5.05, 0.16, 0.22), steelDarkMat, 0, 3.2, zOff, 0, 0, 0, 1, 1, 1, skyG);
      for (const sx of [-2.35, 2.35]) {
        addMesh(new THREE.BoxGeometry(0.16, 3.3, 0.18), steelDarkMat, sx, 1.6, zOff, 0, 0, 0, 1, 1, 1, skyG);
      }
    }
    for (const pz of [-16, 0, 16]) {
      addMesh(new THREE.CylinderGeometry(0.55, 0.65, 15.6, 10), concreteMidMat, 0, -8.0, pz, 0, 0, 0, 1, 1, 1, skyG);
    }

    // A3. MRT Kajang Line Elevated Viaduct Upgrade along z = 58
    const pierShaftGeo = new THREE.BoxGeometry(2.1, 11.4, 2.2);
    const pierArmGeo = new THREE.BoxGeometry(1.8, 3.6, 1.4);
    const pierCapGeo = new THREE.BoxGeometry(2.6, 1.1, 7.2);
    for (let px = -248; px <= 200; px += 28) {
      if (px > -24 && px < 8) continue;
      addMesh(pierShaftGeo, concreteLightMat, px, -0.8, 58);
      addMesh(pierArmGeo, concreteLightMat, px, 5.8, 56.2, -0.45, 0, 0);
      addMesh(pierArmGeo, concreteLightMat, px, 5.8, 59.8, 0.45, 0, 0);
      addMesh(pierCapGeo, concreteMidMat, px, 7.2, 58);
    }
    for (const px of [-26.5, 10.5]) {
      addMesh(pierShaftGeo, concreteLightMat, px, -0.8, 58);
      addMesh(pierCapGeo, concreteMidMat, px, 7.2, 58);
    }
    for (const bz of [54.85, 61.15]) {
      addMesh(new THREE.BoxGeometry(490, 2.1, 0.24), acousticBarrierMat, -20, 9.8, bz);
      addMesh(new THREE.BoxGeometry(490, 0.35, 0.28), concreteLightMat, -20, 8.65, bz);
    }

    // A4. MRT Bandar Utama (KG09) Elevated Station Structure at x = -196, z = 58
    const stX = -196;
    const stZ = 58;
    addMesh(new THREE.BoxGeometry(72, 4.8, 13.5), steelBlueMat, stX, 11.4, stZ);
    addMesh(new THREE.BoxGeometry(74, 0.65, 15.2), brushedSteelMat, stX, 14.2, stZ);
    const stRoof = new THREE.CylinderGeometry(8.6, 8.6, 76, 16, 1, true, -Math.PI * 0.5, Math.PI);
    addMesh(stRoof, brushedSteelMat, stX, 15.8, stZ, 0, 0, Math.PI * 0.5, 0.34, 1, 1);
    for (const lx of [stX - 24, stX + 24]) {
      addMesh(new THREE.BoxGeometry(3.8, 22.0, 3.8), tealGlassMat, lx, 4.5, stZ - 8.2);
      addMesh(new THREE.BoxGeometry(4.1, 0.5, 4.1), steelDarkMat, lx, 15.6, stZ - 8.2);
    }
    const mrtStSignTex = createOutdoorSignTexture('MRT BANDAR UTAMA (KG09)', 'KAJANG LINE  •  PINTU B  •  PARK & RIDE', '#0f172a', '#ffffff', '#10b981');
    const mrtStSignMat = new THREE.MeshStandardMaterial({ map: mrtStSignTex, emissive: '#ffffff', emissiveMap: mrtStSignTex, emissiveIntensity: 0.36, roughness: 0.32 });
    addMesh(new THREE.PlaneGeometry(24, 3.6), mrtStSignMat, stX, 14.6, stZ - 7.75, 0, Math.PI, 0);
    addMesh(new THREE.PlaneGeometry(24, 3.6), mrtStSignMat, stX, 14.6, stZ + 7.75);
  }

  // ==========================================================================
  // SECTION B: GF LUXE MAIN ENTRANCE & EXTERIOR VALET PORTE-COCHERE + CENTRAL PARK
  // ==========================================================================
  {
    const GF_Y = 6.0;
    const vx = 79.6;

    addMesh(new THREE.BoxGeometry(11.4, 0.22, 0.24), brassGoldMat, vx, GF_Y + 5.08, 22.88);
    for (const bx of [vx - 5.2, vx + 5.2]) {
      addMesh(new THREE.BoxGeometry(0.18, 5.1, 0.22), brassGoldMat, bx, GF_Y + 2.55, 22.88);
      addMesh(new THREE.CylinderGeometry(0.14, 0.16, 0.96, 12), bronzeArchMat, bx, GF_Y + 0.48, 22.25);
      addMesh(new THREE.CylinderGeometry(0.11, 0.11, 0.18, 12), warmLedMat, bx, GF_Y + 0.86, 22.25);
    }
    addMesh(new THREE.BoxGeometry(1.15, 1.08, 0.62), bronzeArchMat, vx - 4.15, GF_Y + 0.54, 21.95);
    addMesh(new THREE.BoxGeometry(1.22, 0.08, 0.68), brassGoldMat, vx - 4.15, GF_Y + 1.10, 21.95);

    // Exterior Grand LUXE G Valet Porte-Cochere
    addMesh(new THREE.BoxGeometry(24.0, 0.95, 12.5), bronzeArchMat, vx, 11.4, 34.0);
    addMesh(new THREE.BoxGeometry(24.3, 0.24, 12.8), brassGoldMat, vx, 10.92, 34.0);
    for (let dx = vx - 9.0; dx <= vx + 9.0; dx += 4.5) {
      for (const dz of [30.8, 36.8]) {
        addMesh(new THREE.CylinderGeometry(0.28, 0.28, 0.08, 10), warmLedMat, dx, 10.86, dz);
      }
    }
    for (const px of [vx - 9.8, vx - 3.6, vx + 3.6, vx + 9.8]) {
      addMesh(new THREE.BoxGeometry(1.35, 17.6, 1.35), limestoneMat, px, 2.3, 38.6);
      addMesh(new THREE.BoxGeometry(1.48, 0.35, 1.48), brassGoldMat, px, 10.65, 38.6);
    }
    const valetSignTex = createOutdoorSignTexture('1 UTAMA  •  LUXE G', 'MAIN ENTRANCE  •  VALET PARKING  •  CENTRAL PARK', '#1c1814', '#ffffff', '#d4af37');
    const valetSignMat = new THREE.MeshStandardMaterial({ map: valetSignTex, emissive: '#ffffff', emissiveMap: valetSignTex, emissiveIntensity: 0.34, roughness: 0.28 });
    addMesh(new THREE.PlaneGeometry(14.0, 1.8), valetSignMat, vx, 11.4, 40.42);

    // Interlocking cobblestone drop-off pavers + yellow/red safety bollards
    const cobbleMat = new THREE.MeshStandardMaterial({ map: createCobblestonePaverTexture(), roughness: 0.78, metalness: 0.04 });
    addMesh(new THREE.BoxGeometry(42.0, 0.24, 18.0), cobbleMat, vx, -6.38, 36.5);
    addMesh(new THREE.BoxGeometry(40.0, 0.14, 11.0), concreteDarkMat, vx, -6.22, 37.5);
    for (let bx = vx - 14.0; bx <= vx + 14.0; bx += 3.5) {
      addMesh(new THREE.CylinderGeometry(0.09, 0.10, 0.85, 8), Math.abs(bx) % 7 < 3.5 ? tactileYellowMat : bollardRedMat, bx, -5.82, 31.4);
    }

    for (const [cx, cz, col] of [[vx - 4.8, 36.2, '#18181b'], [vx + 6.2, 36.6, '#cbd5e1']]) {
      const carMat = new THREE.MeshStandardMaterial({ color: col, roughness: 0.22, metalness: 0.65 });
      addMesh(new THREE.BoxGeometry(4.6, 1.05, 2.05), carMat, cx, -5.55, cz);
      addMesh(new THREE.BoxGeometry(2.6, 0.72, 1.82), steelDarkMat, cx - 0.2, -4.72, cz);
    }

    const centralParkTrees = [
      [34, 42, 1.25, false], [46, 46, 1.15, true], [56, 43, 1.3, false],
      [66, 47, 1.1, true], [92, 46, 1.2, true], [104, 43, 1.35, false],
      [118, 45, 1.15, true], [132, 42, 1.3, false], [146, 45, 1.2, false],
      [42, 33, 1.0, true], [114, 33, 1.05, true], [138, 33, 1.1, true]
    ];
    for (const [tx, tz, sc, isPalm] of centralParkTrees) {
      addTropicalTree(tx, -6.5, tz, sc, isPalm);
    }
  }

  // ==========================================================================
  // SECTION C: ICONIC 1 UTAMA EXTERIOR ARCHITECTURE & FACADE CLADDING (#122 #6)
  // ==========================================================================
  {
    const oldWingTex = createOldWingExteriorCladdingTexture();
    const oldWingExtMat = new THREE.MeshStandardMaterial({ map: oldWingTex, roughness: 0.66, metalness: 0.08 });
    const ueExtTex = create1UEExteriorCladdingTexture();
    const ueExtMat = new THREE.MeshStandardMaterial({ map: ueExtTex, roughness: 0.68, metalness: 0.12 });
    const newWingExtTex = createNewWingExteriorCladdingTexture();
    const newWingExtMat = new THREE.MeshStandardMaterial({ map: newWingExtTex, roughness: 0.52, metalness: 0.24 });
    const cobbleMat = new THREE.MeshStandardMaterial({ map: createCobblestonePaverTexture(), roughness: 0.80, metalness: 0.04 });

    // C1. Old Wing Mustard-Ochre Horizontally Striped Exterior Cladding
    // Strictly split around Promenade Bridge (x=-26.85, z=-11..+11) & 1UE <-> Old Wing (x=-128.25, z=-24.4..+24.4)
    // so ZERO exterior cladding walls ever seal across interior mall corridors!
    const owH = 36.8;
    const owMidY = -6.5 + owH * 0.5;
    addMesh(new THREE.BoxGeometry(101.6, owH, 0.24), oldWingExtMat, -77.5, owMidY, 26.85);
    addMesh(new THREE.BoxGeometry(101.6, owH, 0.24), oldWingExtMat, -77.5, owMidY, -26.85);
    // Old Wing West outer corner cheeks ONLY (leaves entire 1UE <-> Old Wing interior transition z=-24.4..+24.4 100% open!)
    addMesh(new THREE.BoxGeometry(0.24, owH, 2.5), oldWingExtMat, -128.25, owMidY, -25.65);
    addMesh(new THREE.BoxGeometry(0.24, owH, 2.5), oldWingExtMat, -128.25, owMidY, 25.65);
    // Old Wing East flanking cheeks ONLY (leaves entire Promenade Bridge opening z=-11.0..+11.0 100% open across LG..3F!)
    addMesh(new THREE.BoxGeometry(0.24, owH, 15.9), oldWingExtMat, -26.85, owMidY, -18.95);
    addMesh(new THREE.BoxGeometry(0.24, owH, 15.9), oldWingExtMat, -26.85, owMidY, 18.95);

    // Golden-Ochre (#d49530) Horizontal-Grooved Corner Tower w/ Red/Gold "1" Emblem + 4-Tier Anchor Stack!
    const anchorStackTex = createOchreTowerAnchorStackTexture();
    const anchorStackMat = new THREE.MeshStandardMaterial({
      map: anchorStackTex,
      emissive: '#ffffff',
      emissiveMap: anchorStackTex,
      emissiveIntensity: 0.22,
      roughness: 0.34
    });
    const emblemTex = createOneUtamaEmblemTexture();
    const emblemMat = new THREE.MeshStandardMaterial({
      map: emblemTex,
      transparent: true,
      emissive: '#ffffff',
      emissiveMap: emblemTex,
      emissiveIntensity: 0.28,
      roughness: 0.32,
      side: THREE.DoubleSide
    });

    for (const [tx, tz, faceRot] of [[-29.5, 28.4, 0], [-125.5, -28.4, Math.PI]]) {
      addMesh(new THREE.BoxGeometry(9.6, 38.4, 3.6), goldenOchreMat, tx, 12.7, tz);
      for (let gy = -2.0; gy <= 30.0; gy += 3.2) {
        addMesh(new THREE.BoxGeometry(9.8, 0.22, 3.8), ochreGrooveMat, tx, gy, tz);
      }
      const frontZ = tz + (faceRot === 0 ? 1.86 : -1.86);
      addMesh(new THREE.PlaneGeometry(5.6, 13.6), anchorStackMat, tx, 16.5, frontZ, 0, faceRot, 0);
      addMesh(new THREE.PlaneGeometry(5.2, 5.2), emblemMat, tx, 27.6, frontZ + (faceRot === 0 ? 0.08 : -0.08), 0, faceRot, 0);
    }

    // ========================================================================
    // POV-02 HERO: OLD WING SOUTH DROP-OFF GOLDEN-OCHRE TOWER, 4-TIER ANCHOR
    // STACK (AEON / HARVEY NORMAN / UNIQLO / TOYS"R"US), CASCADING IVY CARPARK
    // PARAPET, MAROON ONECARD PARKING TOTEM, WHITE CANOPIES & TWIN LIGHT POLE
    // (Rotunda drum & barrel-vault canopy cleanly cleared from (-118.5, 48)!)
    // ========================================================================
    {
      const dropY = 5.85;
      const towerX = -118.0;
      const towerZ = 28.2;

      // Grounded GF Old Wing South Drop-Off cobblestone deck apron (z=26.9..56.0)
      addMesh(new THREE.BoxGeometry(58.0, 0.36, 29.0), cobbleMat, -118.0, dropY - 0.18, 41.4);
      addMesh(new THREE.BoxGeometry(58.0, 12.2, 0.6), concreteMidMat, -118.0, -0.35, 55.6);

      // Iconic Golden-Ochre Grooved Corner Tower (main mass + stepped rear crown)
      addMesh(new THREE.BoxGeometry(11.4, 31.8, 4.4), goldenOchreMat, towerX, 9.4, towerZ);
      addMesh(new THREE.BoxGeometry(8.6, 4.2, 3.4), goldenOchreMat, towerX - 0.6, 25.0, towerZ - 0.4);
      addMesh(new THREE.BoxGeometry(11.9, 0.48, 4.8), ochreGrooveMat, towerX, 25.35, towerZ);
      for (let gy = 6.4; gy <= 24.4; gy += 1.55) {
        addMesh(new THREE.BoxGeometry(11.65, 0.16, 4.6), ochreGrooveMat, towerX, gy, towerZ);
      }

      // Red-and-Gold Circular "1 Utama" Crown Emblem prominently mounted on upper tower
      const crownEmblemTex = makeCrispTex(512, 512, (g, w, h) => {
        g.clearRect(0, 0, w, h);
        // Outer metallic gold ring
        g.fillStyle = '#eab308';
        g.beginPath();
        g.arc(256, 256, 232, 0, Math.PI * 2);
        g.fill();
        // Rich crimson inner disc
        const rg = g.createRadialGradient(220, 200, 30, 256, 256, 210);
        rg.addColorStop(0, '#dc2626');
        rg.addColorStop(1, '#88131d');
        g.fillStyle = rg;
        g.beginPath();
        g.arc(256, 256, 206, 0, Math.PI * 2);
        g.fill();
        // Inner cream-gold hairline ring
        g.strokeStyle = '#fef08a';
        g.lineWidth = 10;
        g.beginPath();
        g.arc(256, 256, 192, 0, Math.PI * 2);
        g.stroke();
        // Classic bold golden "1" + "Utama" script below
        g.fillStyle = '#fef08a';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.font = '900 220px Georgia, serif';
        g.fillText('1', 256, 218);
        g.font = 'italic 700 66px Georgia, serif';
        g.fillStyle = '#ffffff';
        g.fillText('Utama', 256, 362);
      });
      const crownEmblemMat = new THREE.MeshStandardMaterial({
        map: crownEmblemTex,
        transparent: true,
        emissive: '#ffffff',
        emissiveMap: crownEmblemTex,
        emissiveIntensity: 0.34,
        roughness: 0.28,
        side: THREE.DoubleSide
      });
      addMesh(new THREE.CylinderGeometry(2.38, 2.38, 0.32, 28), brassGoldMat, towerX, 22.4, towerZ + 2.28, Math.PI * 0.5, 0, 0);
      addMesh(new THREE.PlaneGeometry(4.55, 4.55), crownEmblemMat, towerX, 22.4, towerZ + 2.48);

      // Vertical 4-Tier Exterior Anchor Lightboxes (AEON / Harvey Norman / UNIQLO / Toys"R"Us)
      const fourTierTex = makeCrispTex(512, 1024, (g, w, h) => {
        // Architectural light cream-silver vertical spine
        g.fillStyle = '#f4f1ea';
        g.fillRect(0, 0, w, h);
        g.strokeStyle = '#94a3b8';
        g.lineWidth = 8;
        g.strokeRect(4, 4, w - 8, h - 8);

        const pad = 22;
        const bw = w - pad * 2;
        const bh = 214;

        // Tier 1: Magenta AEON
        const y1 = 24;
        g.fillStyle = '#9c1f69';
        g.fillRect(pad, y1, bw, bh);
        g.strokeStyle = '#d9468f';
        g.lineWidth = 6;
        g.strokeRect(pad + 6, y1 + 6, bw - 12, bh - 12);
        g.fillStyle = '#ffffff';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.font = '900 104px "Inter", Arial, sans-serif';
        g.fillText('ÆON', w * 0.5, y1 + bh * 0.48);
        g.font = '700 24px "Inter", Arial, sans-serif';
        g.fillStyle = '#fbcfe8';
        g.fillText('DEPARTMENT STORE', w * 0.5, y1 + bh * 0.80);

        // Tier 2: Harvey Norman (crisp white w/ deep navy/black lettering & gold underline)
        const y2 = y1 + bh + 26;
        g.fillStyle = '#ffffff';
        g.fillRect(pad, y2, bw, bh);
        g.strokeStyle = '#1e293b';
        g.lineWidth = 8;
        g.strokeRect(pad, y2, bw, bh);
        g.fillStyle = '#111827';
        g.font = '900 58px Georgia, serif';
        g.fillText('Harvey', w * 0.5, y2 + bh * 0.34);
        g.fillText('Norman', w * 0.5, y2 + bh * 0.66);
        g.fillStyle = '#eab308';
        g.fillRect(pad + 46, y2 + bh - 28, bw - 92, 10);

        // Tier 3: Red UNIQLO twin squares on bright white
        const y3 = y2 + bh + 26;
        g.fillStyle = '#ffffff';
        g.fillRect(pad, y3, bw, bh);
        g.strokeStyle = '#cbd5e1';
        g.lineWidth = 6;
        g.strokeRect(pad, y3, bw, bh);
        const sq = 166;
        const sqY = y3 + (bh - sq) * 0.5;
        g.fillStyle = '#dc2626';
        g.fillRect(w * 0.5 - sq - 16, sqY, sq, sq);
        g.fillRect(w * 0.5 + 16, sqY, sq, sq);
        g.fillStyle = '#ffffff';
        g.font = '900 52px "Inter", Arial, sans-serif';
        g.fillText('UNI', w * 0.5 - sq * 0.5 - 16, sqY + 56);
        g.fillText('QLO', w * 0.5 - sq * 0.5 - 16, sqY + 116);
        g.fillText('ユニ', w * 0.5 + sq * 0.5 + 16, sqY + 56);
        g.fillText('クロ', w * 0.5 + sq * 0.5 + 16, sqY + 116);

        // Tier 4: Multicolor Toys"R"Us on crisp white
        const y4 = y3 + bh + 26;
        g.fillStyle = '#ffffff';
        g.fillRect(pad, y4, bw, bh);
        g.strokeStyle = '#38bdf8';
        g.lineWidth = 8;
        g.strokeRect(pad, y4, bw, bh);
        const letters = [
          ['T', '#0284c7'], ['o', '#f97316'], ['y', '#16a34a'], ['s', '#eab308'],
          ['“', '#1e293b'], ['Я', '#2563eb'], ['”', '#1e293b'], ['U', '#9333ea'], ['s', '#dc2626']
        ];
        g.font = '900 72px "Comic Sans MS", Arial, sans-serif';
        const startX = 64;
        const stepX = 48;
        letters.forEach(([ch, col], idx) => {
          g.fillStyle = col;
          g.fillText(ch, startX + idx * stepX, y4 + bh * 0.52);
        });
        g.fillStyle = '#fef08a';
        g.beginPath();
        g.arc(startX + 5 * stepX, y4 + bh * 0.50, 12, 0, Math.PI * 2);
        g.fill();
      });
      const fourTierMat = new THREE.MeshStandardMaterial({
        map: fourTierTex,
        emissive: '#ffffff',
        emissiveMap: fourTierTex,
        emissiveIntensity: 0.30,
        roughness: 0.26
      });
      const stackG = new THREE.Group();
      stackG.position.set(towerX + 0.5, 14.3, towerZ + 2.55);
      stackG.rotation.y = 0.08;
      group.add(stackG);
      addMesh(new THREE.BoxGeometry(5.65, 11.4, 0.56), bronzeArchMat, 0, 0, 0, 0, 0, 0, 1, 1, 1, stackG);
      addMesh(new THREE.PlaneGeometry(5.38, 11.1), fourTierMat, 0, 0, 0.30, 0, 0, 0, 1, 1, 1, stackG);

      // Ochre-and-cream banded multi-storey carpark parapet to LEFT of tower (x=-136..-123.8)
      addMesh(new THREE.BoxGeometry(13.8, 12.6, 2.2), goldenOchreMat, -130.5, 11.8, 27.9);
      for (const [by, bh, bMat] of [
        [8.4, 1.05, limestoneMat], [10.6, 0.72, steelDarkMat], [12.3, 1.05, limestoneMat],
        [14.5, 0.72, steelDarkMat], [16.2, 1.15, limestoneMat], [17.8, 0.45, ochreGrooveMat]
      ]) {
        addMesh(new THREE.BoxGeometry(14.0, bh, 2.38), bMat, -130.5, by, 27.95);
      }

      // Lush sculpted cascading ivy foliage draping naturally over carpark parapet (multi-layered leaf sprays, ZERO egg blobs!)
      const ivyLeafGeo = new THREE.BoxGeometry(0.46, 0.38, 0.24);
      const ivyClusterMats = [foliageDeepMat, foliageMidMat, foliageBrightMat];
      for (let ix = 0; ix < 24; ix++) {
        const px = -135.2 + ix * 0.48;
        const drapeDepth = 1.4 + Math.sin(ix * 0.85) * 0.95 + (ix % 3) * 0.35;
        const steps = Math.max(3, Math.round(drapeDepth * 2.4));
        for (let s = 0; s < steps; s++) {
          const t = s / steps;
          const ly = 13.5 - t * drapeDepth * 1.45 + Math.cos(ix + s) * 0.14;
          const lz = 29.15 + Math.sin(t * Math.PI) * 0.42 + (s % 2) * 0.14;
          const sc = 1.18 - t * 0.35;
          addMesh(
            ivyLeafGeo,
            ivyClusterMats[(ix + s) % 3],
            px + Math.sin(s * 1.7) * 0.12,
            ly,
            lz,
            0.22 * (s % 2 ? 1 : -1),
            (ix * 0.4 + s * 0.9) % 3.14,
            0.18 * (ix % 2 ? 1 : -1),
            sc * 1.2,
            sc,
            sc
          );
        }
      }

      // Sculpted leafy tropical trees peeking cleanly to the right of the ochre tower
      addTropicalTree(-111.0, dropY, 31.8, 0.95, false);
      addTropicalTree(-105.5, dropY, 32.5, 1.05, false);

      // White Outdoor Event Canopies (peaked marquee tents framing lower-left & lower-right foreground!)
      const whiteCanopyMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.62, metalness: 0.04, side: THREE.DoubleSide });
      const canopyConfigs = [
        { x: -122.4, z: 39.2, w: 8.4, d: 6.2, eaveY: dropY + 2.55, peakH: 1.55 },
        { x: -108.4, z: 38.2, w: 8.8, d: 6.8, eaveY: dropY + 3.15, peakH: 2.05 }
      ];
      for (const cc of canopyConfigs) {
        // Pyramid tent roof
        const roofGeo = new THREE.ConeGeometry(Math.hypot(cc.w, cc.d) * 0.52, cc.peakH, 4);
        addMesh(roofGeo, whiteCanopyMat, cc.x, cc.eaveY + cc.peakH * 0.5, cc.z, 0, Math.PI * 0.25, 0, cc.w / Math.hypot(cc.w, cc.d) * 1.38, 1, cc.d / Math.hypot(cc.w, cc.d) * 1.38);
        // Perimeter valence skirt
        addMesh(new THREE.BoxGeometry(cc.w, 0.34, 0.08), whiteCanopyMat, cc.x, cc.eaveY - 0.14, cc.z + cc.d * 0.5);
        addMesh(new THREE.BoxGeometry(cc.w, 0.34, 0.08), whiteCanopyMat, cc.x, cc.eaveY - 0.14, cc.z - cc.d * 0.5);
        addMesh(new THREE.BoxGeometry(0.08, 0.34, cc.d), whiteCanopyMat, cc.x - cc.w * 0.5, cc.eaveY - 0.14, cc.z);
        addMesh(new THREE.BoxGeometry(0.08, 0.34, cc.d), whiteCanopyMat, cc.x + cc.w * 0.5, cc.eaveY - 0.14, cc.z);
        // Galvanized corner support poles
        const poleH = cc.eaveY - dropY;
        for (const sx of [-1, 1]) {
          for (const sz of [-1, 1]) {
            addMesh(new THREE.CylinderGeometry(0.045, 0.045, poleH, 6), brushedSteelMat, cc.x + sx * (cc.w * 0.48), dropY + poleH * 0.5, cc.z + sz * (cc.d * 0.48));
          }
        }
      }

      // Maroon "ONECARD PREFERRED PARKING" Rate Totem (First 4 Hours RM 4.00) on right foreground
      const parkingTotemTex = makeCrispTex(512, 512, (g, w, h) => {
        g.fillStyle = '#741b2e';
        g.fillRect(0, 0, w, h);
        g.strokeStyle = '#f8fafc';
        g.lineWidth = 8;
        g.strokeRect(12, 12, w - 24, h - 24);

        // Top left bold white bordered "P" parking box
        g.strokeStyle = '#ffffff';
        g.lineWidth = 10;
        g.strokeRect(36, 42, 150, 175);
        g.fillStyle = '#ffffff';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.font = '900 132px "Inter", Arial, sans-serif';
        g.fillText('P', 111, 134);

        // Top right "ONECARD PREFERRED PARKING"
        g.textAlign = 'left';
        g.font = '900 44px "Inter", Arial, sans-serif';
        g.fillStyle = '#fef08a';
        g.fillText('ONECARD', 214, 78);
        g.fillStyle = '#ffffff';
        g.font = '800 38px "Inter", Arial, sans-serif';
        g.fillText('PREFERRED', 214, 132);
        g.fillText('PARKING', 214, 182);

        // Divider bar
        g.fillStyle = 'rgba(255,255,255,0.65)';
        g.fillRect(36, 250, w - 72, 4);

        // Rate rows
        g.font = '700 34px "Inter", Arial, sans-serif';
        g.fillStyle = '#ffffff';
        g.fillText('First 4 Hours', 40, 320);
        g.textAlign = 'right';
        g.font = '900 40px "Inter", Arial, sans-serif';
        g.fillStyle = '#fef08a';
        g.fillText('RM 4.00', w - 40, 320);

        g.textAlign = 'left';
        g.font = '700 30px "Inter", Arial, sans-serif';
        g.fillStyle = '#f1f5f9';
        g.fillText('Subsequent Hour', 40, 396);
        g.textAlign = 'right';
        g.font = '800 34px "Inter", Arial, sans-serif';
        g.fillText('RM 2.00', w - 40, 396);

        g.textAlign = 'center';
        g.font = '700 22px "Inter", Arial, sans-serif';
        g.fillStyle = '#fda4af';
        g.fillText('1 UTAMA SHOPPING CENTRE  •  OLD WING', w * 0.5, 462);
      });
      const parkingTotemMat = new THREE.MeshStandardMaterial({
        map: parkingTotemTex,
        emissive: '#ffffff',
        emissiveMap: parkingTotemTex,
        emissiveIntensity: 0.16,
        roughness: 0.32
      });
      const maroonMetalMat = new THREE.MeshStandardMaterial({ color: '#5c1424', roughness: 0.42, metalness: 0.28 });
      const ptX = -114.8, ptZ = 39.8;
      addMesh(new THREE.BoxGeometry(2.45, 3.25, 0.28), maroonMetalMat, ptX, dropY + 2.05, ptZ);
      addMesh(new THREE.PlaneGeometry(2.34, 2.34), parkingTotemMat, ptX, dropY + 2.42, ptZ + 0.155);
      addMesh(new THREE.BoxGeometry(2.65, 0.36, 0.48), concreteDarkMat, ptX, dropY + 0.18, ptZ);

      // Twin-Arm Grey Galvanized Parking Lot Light Pole silhouetted beside tower
      const lpX = -121.1, lpZ = 36.2;
      addMesh(new THREE.CylinderGeometry(0.085, 0.145, 8.2, 10), brushedSteelMat, lpX, dropY + 4.1, lpZ);
      addMesh(new THREE.BoxGeometry(0.42, 0.38, 0.42), concreteMidMat, lpX, dropY + 0.19, lpZ);
      for (const s of [-1, 1]) {
        addMesh(new THREE.CylinderGeometry(0.045, 0.055, 1.85, 8), brushedSteelMat, lpX + s * 0.78, dropY + 8.38, lpZ, 0, 0, -s * 1.18);
        addMesh(new THREE.BoxGeometry(0.68, 0.12, 0.28), steelDarkMat, lpX + s * 1.68, dropY + 8.72, lpZ);
        addMesh(new THREE.BoxGeometry(0.56, 0.05, 0.22), coolLedTubeMat, lpX + s * 1.68, dropY + 8.64, lpZ);
      }
    }

    // Relocated Rotunda Drum strictly clear of POV-02 (-143.5, z=30.5) & Barrel-Vault Canopies east of drop-off tower
    const rotundaMat = new THREE.MeshStandardMaterial({ map: createRotundaBandedDrumTexture(), roughness: 0.58, metalness: 0.06 });
    addMesh(new THREE.CylinderGeometry(5.6, 5.6, 34.5, 22), rotundaMat, -145.0, 10.75, 30.8);
    addMesh(new THREE.CylinderGeometry(5.95, 5.95, 0.65, 22), brushedSteelMat, -145.0, 28.1, 30.8);

    // True Curved Silver-Aluminum Barrel-Vault Cantilevered Entrance Canopies strictly east of POV-02 drop-off tower!
    for (const [cx, cw, cy] of [[-88.0, 18.0, 10.4], [-60.0, 22.0, 10.8]]) {
      addBarrelVaultCanopy(cx, cy, 30.2, cw, 6.6, 1);
      addMesh(new THREE.BoxGeometry(cw + 4.0, 0.20, 9.5), cobbleMat, cx, -6.40, 32.0);
      for (let bx = cx - cw * 0.44; bx <= cx + cw * 0.44; bx += 2.8) {
        addMesh(new THREE.CylinderGeometry(0.09, 0.10, 0.85, 8), Math.round(bx) % 2 === 0 ? tactileYellowMat : bollardRedMat, bx, -5.85, 35.6);
      }
      for (const s of [-1, 1]) {
        addMesh(new THREE.BoxGeometry(4.2, 0.85, 2.2), concreteLightMat, cx + s * (cw * 0.46), -6.05, 31.5);
        addMesh(rainCanopyGeo, foliageMidMat, cx + s * (cw * 0.46), -5.0, 31.5, 0, 0, 0, 2.0, 0.9, 1.1);
      }
    }

    // Old Wing NE Yellow-Curb Drop-Off: Barrel-Vault Canopy + Cobblestone Apron + Bollards + Cylindrical MRT Viaduct Piers & Rain Trees!
    addBarrelVaultCanopy(-36.0, 10.0, -29.8, 18.0, 5.8, -1);
    addMesh(new THREE.BoxGeometry(24.0, 0.20, 11.0), cobbleMat, -36.0, -6.40, -32.2);
    addMesh(new THREE.BoxGeometry(24.0, 0.18, 0.35), tactileYellowMat, -36.0, -6.28, -37.2); // Yellow drop-off curb
    for (let bx = -44.0; bx <= -28.0; bx += 3.2) {
      addMesh(new THREE.CylinderGeometry(0.09, 0.10, 0.84, 8), Math.round(bx) % 2 === 0 ? tactileYellowMat : bollardRedMat, bx, -5.85, -35.8);
    }
    for (const px of [-48.0, -34.0, -20.0]) {
      addMesh(new THREE.CylinderGeometry(0.95, 1.05, 13.5, 14), concreteLightMat, px, 0.25, -43.5);
      addMesh(new THREE.BoxGeometry(3.4, 1.0, 3.2), concreteMidMat, px, 7.2, -43.5);
    }
    for (const [tx, tz, sc] of [[-52, -39, 1.15], [-40, -45, 1.25], [-26, -42, 1.1], [-58, -34, 1.2]]) {
      addTropicalTree(tx, -6.5, tz, sc, false);
    }

    // C2. 1 Utama E Exterior Cladding — SEALED West Wall (ZERO hollow cutaway hole in POV-01!) + Angled Bronze Fins
    const ueH = 36.5;
    const ueMidY = -6.5 + ueH * 0.5;
    addMesh(new THREE.BoxGeometry(59.6, ueH, 0.24), ueExtMat, -158.0, ueMidY, 24.85);
    // West wall (x=-188.05): FULLY SEALED except the exact covered MRT skywalk opening (z=-3.1..+3.1, y=6.0..11.2)!
    // Lower base (y=-6.5..6.0), upper floors (y=11.2..30.0), and solid GF flanking panels (z=-24.85..-3.1 & z=+3.1..+24.85)!
    addMesh(new THREE.BoxGeometry(0.28, 12.5, 49.8), ueExtMat, -188.05, -0.25, 0);
    addMesh(new THREE.BoxGeometry(0.28, 18.8, 49.8), ueExtMat, -188.05, 20.6, 0);
    addMesh(new THREE.BoxGeometry(0.28, 5.25, 21.75), ueExtMat, -188.05, 8.625, -13.975);
    addMesh(new THREE.BoxGeometry(0.28, 5.25, 21.75), ueExtMat, -188.05, 8.625, 13.975);
    // Dark steel architectural collar sealing around the MRT skywalk portal at z=-3.1..+3.1
    addMesh(new THREE.BoxGeometry(0.85, 5.4, 6.4), steelDarkMat, -188.35, 8.65, 0);
    // Sealed flat architectural concrete roof slab capping 1UE at y=30.05
    addMesh(new THREE.BoxGeometry(60.0, 0.45, 50.0), concreteMidMat, -158.0, 30.05, 0);
    // Sleek dark-bronze horizontal facade bands across 1UE West wall for realistic contemporary mall look
    for (const wy of [4.2, 10.6, 16.8, 23.0, 29.2]) {
      addMesh(new THREE.BoxGeometry(0.42, 0.48, 50.2), steelDarkMat, -188.25, wy, 0);
    }
    // North wall (z=-24.85): split cleanly around 3F SKYWALKER doorway (x=-171.8..-163.2, y=24..30) & 2F Saranghae Bridge (x=-148.5..-135.0, y=18..30)!
    addMesh(new THREE.BoxGeometry(16.0, ueH, 0.24), ueExtMat, -179.8, ueMidY, -24.85);
    addMesh(new THREE.BoxGeometry(8.6, 30.45, 0.24), ueExtMat, -167.5, 8.725, -24.85);
    addMesh(new THREE.BoxGeometry(14.7, ueH, 0.24), ueExtMat, -155.85, ueMidY, -24.85);
    addMesh(new THREE.BoxGeometry(13.5, 24.45, 0.24), ueExtMat, -141.75, 5.725, -24.85);
    addMesh(new THREE.BoxGeometry(6.8, ueH, 0.24), ueExtMat, -131.6, ueMidY, -24.85);

    const finGeo = new THREE.BoxGeometry(0.32, 22.0, 1.45);
    for (let fx = -184; fx <= -132; fx += 4.2) {
      addMesh(finGeo, finBronzeMat, fx, 16.5, 25.55, 0, 0, 0.16);
    }
    for (let fx = -184; fx <= -150; fx += 4.2) {
      if (fx >= -172.5 && fx <= -162.5) continue;
      addMesh(finGeo, finBronzeMat, fx, 16.5, -25.55, 0, 0, -0.16);
    }

    // ========================================================================
    // POV-01 HERO: LEBUH BANDAR UTAMA SIGNALIZED INTERSECTION + YELLOW BOX
    // JUNCTION + MALAYSIAN CARS + ELEVATED MRT KAJANG LINE VIADUCT & LIVE TRAIN
    // + TALL ANGLED 1 UTAMA E PYLON + CURVED MONUMENT SIGN + SUNWAY BILLBOARD
    // (Strictly exterior x <= -188.2 or z <= -26.0, zero interior overlap!)
    // ========================================================================
    {
      const streetY = 0.0; // Street grade matching 1UE LG level on West Lebuh Bandar Utama!

      // 1. Lush Petaling Jaya green roadside turf & urban verge covering the ugly window-grid ground plane!
      const vergeTex = makeCrispTex(512, 512, (g, w, h) => {
        g.fillStyle = '#2d5028';
        g.fillRect(0, 0, w, h);
        for (let i = 0; i < 420; i++) {
          const rx = (i * 73) % w;
          const ry = (i * 137) % h;
          const rad = 10 + (i % 18);
          g.fillStyle = i % 3 === 0 ? '#3a6832' : i % 3 === 1 ? '#244220' : '#467a3b';
          g.beginPath();
          g.arc(rx, ry, rad, 0, Math.PI * 2);
          g.fill();
        }
      }, { repeatX: 12, repeatY: 12 });
      const vergeMat = new THREE.MeshStandardMaterial({ map: vergeTex, roughness: 0.94, metalness: 0.02 });
      // Strictly outside 1UE (x = -295..-188.3 covers full west vista; north strip x = -188.3..-135, z = -110..-26.5)
      addMesh(new THREE.PlaneGeometry(107.0, 210.0), vergeMat, -241.8, streetY - 0.08, -10.0, -Math.PI * 0.5);
      addMesh(new THREE.PlaneGeometry(68.0, 84.0), vergeMat, -162.0, streetY - 0.08, -68.5, -Math.PI * 0.5);

      // 2. Lebuh Bandar Utama Multi-Lane Signalized Intersection w/ Yellow Hatched Box Junction!
      const interTex = makeCrispTex(1024, 1024, (g, w, h) => {
        // Weathered dark Malaysian asphalt base
        g.fillStyle = '#2d3138';
        g.fillRect(0, 0, w, h);
        for (let i = 0; i < 1600; i++) {
          const ax = (i * 97) % w;
          const ay = (i * 193) % h;
          g.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.05)';
          g.fillRect(ax, ay, 8, 8);
        }
        // Corner concrete sidewalks / curbs
        g.fillStyle = '#525862';
        g.fillRect(0, 0, 210, 210);
        g.fillRect(w - 210, 0, 210, 210);
        g.fillRect(0, h - 210, 210, 210);
        g.fillRect(w - 210, h - 210, 210, 210);
        // Black-and-white Malaysian curb stripes around intersection corners
        g.strokeStyle = '#e5e7eb';
        g.lineWidth = 10;
        g.strokeRect(205, 0, 0, 205);
        g.strokeRect(0, 205, 205, 0);

        // White dashed lane dividers (4 lanes N-S & 4 lanes E-W)
        g.strokeStyle = 'rgba(241, 245, 249, 0.88)';
        g.lineWidth = 8;
        g.setLineDash([34, 28]);
        for (const lx of [315, 415, 609, 709]) {
          g.beginPath(); g.moveTo(lx, 0); g.lineTo(lx, 210); g.stroke();
          g.beginPath(); g.moveTo(lx, h - 210); g.lineTo(lx, h); g.stroke();
        }
        for (const ly of [315, 415, 609, 709]) {
          g.beginPath(); g.moveTo(0, ly); g.lineTo(210, ly); g.stroke();
          g.beginPath(); g.moveTo(w - 210, ly); g.lineTo(w, ly); g.stroke();
        }
        g.setLineDash([]);

        // Double yellow center median lines
        g.fillStyle = '#eab308';
        for (const off of [-8, 4]) {
          g.fillRect(512 + off, 0, 5, 220);
          g.fillRect(512 + off, h - 220, 5, 220);
          g.fillRect(0, 512 + off, 220, 5);
          g.fillRect(w - 220, 512 + off, 220, 5);
        }

        // Crisp white stop bars & zebra pedestrian crosswalks
        g.fillStyle = '#f8fafc';
        g.fillRect(225, 208, 275, 16);
        g.fillRect(524, h - 224, 275, 16);
        g.fillRect(208, 524, 16, 275);
        g.fillRect(w - 224, 225, 16, 275);

        // Bold Malaysian YELLOW HATCHED BOX JUNCTION in center!
        const bx = 250, by = 250, bw = 524, bh = 524;
        g.save();
        g.beginPath();
        g.rect(bx, by, bw, bh);
        g.clip();
        g.strokeStyle = '#facc15';
        g.lineWidth = 10;
        for (let k = -bh; k < bw + bh; k += 58) {
          g.beginPath();
          g.moveTo(bx + k, by);
          g.lineTo(bx + k + bh, by + bh);
          g.stroke();
          g.beginPath();
          g.moveTo(bx + k + bh, by);
          g.lineTo(bx + k, by + bh);
          g.stroke();
        }
        g.restore();
        g.strokeStyle = '#facc15';
        g.lineWidth = 14;
        g.strokeRect(bx, by, bw, bh);
      });
      const interMat = new THREE.MeshStandardMaterial({ map: interTex, roughness: 0.72, metalness: 0.06 });
      const asphaltRoadMat = new THREE.MeshStandardMaterial({ color: '#2b2f36', roughness: 0.78, metalness: 0.05 });

      // Main intersection pad centered in POV-01 lower-center sightline (-197.5, streetY, -16.5) -> d~26..36m!
      addMesh(new THREE.PlaneGeometry(34.0, 34.0), interMat, -198.5, streetY + 0.01, -18.5, -Math.PI * 0.5, 0, 0.14);
      // Connecting asphalt avenues extending N/S & E/W out of frame
      addMesh(new THREE.PlaneGeometry(18.5, 130.0), asphaltRoadMat, -199.5, streetY - 0.01, 22.0, -Math.PI * 0.5, 0, 0.14);
      addMesh(new THREE.PlaneGeometry(18.5, 85.0), asphaltRoadMat, -203.0, streetY - 0.01, -68.0, -Math.PI * 0.5, 0, 0.14);
      addMesh(new THREE.PlaneGeometry(90.0, 17.5), asphaltRoadMat, -248.0, streetY - 0.01, -24.5, -Math.PI * 0.5, 0, 0.14);

      // Signalized traffic light gantries at intersection corners
      const redSigMat = new THREE.MeshBasicMaterial({ color: '#ef4444' });
      const greenSigMat = new THREE.MeshBasicMaterial({ color: '#22c55e' });
      for (const [sx, sz, ry, isGreen] of [
        [-207.5, -24.5, 0.25, true],
        [-192.5, -27.5, -1.35, false],
        [-205.0, -7.5, 1.85, false]
      ]) {
        addMesh(new THREE.CylinderGeometry(0.11, 0.14, 6.2, 8), steelDarkMat, sx, streetY + 3.1, sz);
        addMesh(new THREE.BoxGeometry(3.6, 0.16, 0.16), steelDarkMat, sx + Math.cos(ry) * 1.6, streetY + 6.0, sz - Math.sin(ry) * 1.6, 0, ry, 0);
        addMesh(new THREE.BoxGeometry(0.42, 1.05, 0.32), steelDarkMat, sx + Math.cos(ry) * 2.5, streetY + 5.7, sz - Math.sin(ry) * 2.5, 0, ry, 0);
        addMesh(new THREE.SphereGeometry(0.11, 8, 8), isGreen ? greenSigMat : redSigMat, sx + Math.cos(ry) * 2.5, streetY + (isGreen ? 5.42 : 5.95), sz - Math.sin(ry) * 2.5 - 0.16);
      }

      // 11 Realistic 3D Malaysian Cars (Myvi/Bezza/HR-V/Proton sedans & SUVs) crossing & queued at Lebuh Bandar Utama!
      const mCarSpecs = [
        [-201.5, -20.5, 0.15, '#f8fafc', false],  // White Myvi crossing box
        [-196.8, -19.2, 0.22, '#cbd5e1', true],   // Silver HR-V SUV
        [-194.2, -16.8, 0.14, '#1e293b', false],  // Dark metallic Civic
        [-200.2, -12.8, 0.14, '#dc2626', false],  // Crimson Proton X50
        [-196.2, -11.4, 0.14, '#e2e8f0', true],   // Pearl white SUV
        [-204.5, -16.5, 1.72, '#f1f5f9', false],  // Turning white hatchback
        [-208.5, -19.0, 1.72, '#475569', true],   // Grey SUV
        [-195.0, -25.0, -2.98, '#f8fafc', false], // Oncoming white sedan
        [-198.4, -27.2, -2.98, '#334155', false], // Oncoming charcoal sedan
        [-193.5, -6.5, 0.14, '#94a3b8', true],    // Silver MPV approaching pylon
        [-197.2, -5.2, 0.14, '#f8fafc', false]    // White Bezza
      ];
      const carWinMat = new THREE.MeshStandardMaterial({ color: '#111827', roughness: 0.12, metalness: 0.45 });
      const carWheelGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.24, 10);
      const carWheelMat = new THREE.MeshStandardMaterial({ color: '#18181b', roughness: 0.85 });
      const carHeadMat = new THREE.MeshBasicMaterial({ color: '#fef9c3' });
      const carTailMat = new THREE.MeshBasicMaterial({ color: '#ef4444' });
      for (const [cx, cz, ry, colHex, isSuv] of mCarSpecs) {
        const cg = new THREE.Group();
        cg.position.set(cx, streetY, cz);
        cg.rotation.y = ry;
        group.add(cg);
        const paint = new THREE.MeshStandardMaterial({ color: colHex, roughness: 0.24, metalness: 0.52 });
        const len = isSuv ? 4.45 : 4.05;
        const bodyH = isSuv ? 0.82 : 0.66;
        const cabH = isSuv ? 0.68 : 0.56;
        addMesh(new THREE.BoxGeometry(1.78, bodyH, len), paint, 0, 0.32 + bodyH * 0.5, 0, 0, 0, 0, 1, 1, 1, cg);
        addMesh(new THREE.BoxGeometry(1.58, cabH, len * (isSuv ? 0.64 : 0.52)), carWinMat, 0, 0.32 + bodyH + cabH * 0.46, -0.18, 0, 0, 0, 1, 1, 1, cg);
        addMesh(new THREE.BoxGeometry(1.52, 0.08, len * (isSuv ? 0.58 : 0.46)), paint, 0, 0.32 + bodyH + cabH * 0.92, -0.18, 0, 0, 0, 1, 1, 1, cg);
        addMesh(new THREE.BoxGeometry(1.52, 0.16, 0.06), carHeadMat, 0, 0.66, len * 0.5 + 0.02, 0, 0, 0, 1, 1, 1, cg);
        addMesh(new THREE.BoxGeometry(1.52, 0.16, 0.06), carTailMat, 0, 0.72, -len * 0.5 - 0.02, 0, 0, 0, 1, 1, 1, cg);
        for (const wx of [-0.88, 0.88]) {
          for (const wz of [-1.25, 1.25]) {
            addMesh(carWheelGeo, carWheelMat, wx, 0.32, wz, 0, 0, Math.PI * 0.5, 1, 1, 1, cg);
          }
        }
      }

      // 3. Elevated Concrete MRT Kajang Line Viaduct w/ Ribbed Acoustic Barriers & Live 4-Car MRT Train!
      // Sweeps cleanly across POV-01 left-to-center (strictly exterior x <= -190.5) right behind the 1UE pylon!
      const viaStart = new THREE.Vector3(-210.0, 12.6, -54.0);
      const viaEnd = new THREE.Vector3(-191.5, 13.4, 38.0);
      const viaMid = viaStart.clone().add(viaEnd).multiplyScalar(0.5);
      const viaLen = viaStart.distanceTo(viaEnd);
      const viaYaw = Math.atan2(viaEnd.x - viaStart.x, viaEnd.z - viaStart.z);
      const viaG = new THREE.Group();
      viaG.position.copy(viaMid);
      viaG.rotation.y = viaYaw;
      group.add(viaG);

      // Tapered precast concrete box-girder deck + soffit bevel
      addMesh(new THREE.BoxGeometry(7.2, 1.35, viaLen), concreteLightMat, 0, -0.68, 0, 0, 0, 0, 1, 1, 1, viaG);
      addMesh(new THREE.BoxGeometry(5.2, 0.95, viaLen), concreteMidMat, 0, -1.65, 0, 0, 0, 0, 1, 1, 1, viaG);
      // Track bed ballast & twin steel rails
      addMesh(new THREE.BoxGeometry(6.4, 0.14, viaLen), concreteDarkMat, 0, 0.07, 0, 0, 0, 0, 1, 1, 1, viaG);
      for (const rx of [-1.75, -0.85, 0.85, 1.75]) {
        addMesh(new THREE.BoxGeometry(0.10, 0.12, viaLen), brushedSteelMat, rx, 0.18, 0, 0, 0, 0, 1, 1, 1, viaG);
      }
      // Ribbed concrete/aluminum acoustic noise barriers on both sides of viaduct
      const ribbedBarrierTex = makeCrispTex(512, 128, (g, w, h) => {
        g.fillStyle = '#aeb6bf';
        g.fillRect(0, 0, w, h);
        for (let y = 0; y < h; y += 16) {
          g.fillStyle = y % 32 === 0 ? '#949ea8' : '#c2c9d1';
          g.fillRect(0, y, w, 10);
        }
        g.strokeStyle = '#64748b';
        g.lineWidth = 4;
        for (let x = 0; x < w; x += 64) {
          g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke();
        }
        g.fillStyle = '#e2e8f0';
        g.fillRect(0, 0, w, 12);
      }, { repeatX: 16, repeatY: 1 });
      const ribbedBarrierMat = new THREE.MeshStandardMaterial({ map: ribbedBarrierTex, roughness: 0.62, metalness: 0.22 });
      for (const side of [-1, 1]) {
        addMesh(new THREE.BoxGeometry(0.26, 1.65, viaLen), ribbedBarrierMat, side * 3.55, 0.82, 0, 0, 0, 0, 1, 1, 1, viaG);
        addMesh(new THREE.BoxGeometry(0.36, 0.16, viaLen), concreteLightMat, side * 3.55, 1.68, 0, 0, 0, 0, 1, 1, 1, viaG);
      }
      // Concrete hammerhead piers supporting the viaduct cleanly down to streetY
      for (let pz = -viaLen * 0.42; pz <= viaLen * 0.42; pz += 18.0) {
        addMesh(new THREE.BoxGeometry(2.3, 12.2, 2.3), concreteLightMat, 0, -7.8, pz, 0, 0, 0, 1, 1, 1, viaG);
        addMesh(new THREE.BoxGeometry(5.6, 1.15, 2.8), concreteMidMat, 0, -2.2, pz, 0, 0, 0, 1, 1, 1, viaG);
      }

      // Live 4-Car MRT Kajang Line Siemens Inspiro Train approaching Bandar Utama on the viaduct!
      const trainRoot = new THREE.Group();
      trainRoot.position.copy(viaMid);
      trainRoot.rotation.y = viaYaw;
      group.add(trainRoot);

      pov01MrtTrain = new THREE.Group();
      pov01MrtTrain.userData.noMerge = true;
      // Centered near z_local = -4.0 -> emerges dramatically at center of POV-01 beside 1UE pylon!
      pov01MrtTrain.position.set(-1.3, 0.28, -4.0);
      trainRoot.add(pov01MrtTrain);

      const mrtBodyMat = new THREE.MeshStandardMaterial({ color: '#eef2f6', roughness: 0.24, metalness: 0.48 });
      const mrtBlueMat = new THREE.MeshStandardMaterial({ color: '#1d4ed8', roughness: 0.30, metalness: 0.22 });
      const mrtDarkCabMat = new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.12, metalness: 0.55 });
      const mrtLedHeadMat = new THREE.MeshBasicMaterial({ color: '#fef9c3' });

      for (let car = 0; car < 4; car++) {
        const cz = car * 11.4;
        addMesh(new THREE.BoxGeometry(2.82, 2.85, 10.8), mrtBodyMat, 0, 1.48, cz, 0, 0, 0, 1, 1, 1, pov01MrtTrain);
        // Roof HVAC shroud
        addMesh(new THREE.BoxGeometry(2.15, 0.34, 8.8), concreteMidMat, 0, 3.05, cz, 0, 0, 0, 1, 1, 1, pov01MrtTrain);
        // Dark tinted continuous window band + Kajang Line blue/green stripe
        addMesh(new THREE.BoxGeometry(2.88, 0.92, 9.8), mrtDarkCabMat, 0, 1.82, cz, 0, 0, 0, 1, 1, 1, pov01MrtTrain);
        addMesh(new THREE.BoxGeometry(2.90, 0.28, 10.82), mrtBlueMat, 0, 1.02, cz, 0, 0, 0, 1, 1, 1, pov01MrtTrain);
        addMesh(new THREE.BoxGeometry(2.90, 0.14, 10.82), keluarGreenMat, 0, 0.78, cz, 0, 0, 0, 1, 1, 1, pov01MrtTrain);
        if (car === 0) {
          // Aerodynamic sloped front nose cab facing -Z (toward POV-01 camera!)
          addMesh(new THREE.BoxGeometry(2.74, 2.45, 1.45), mrtBodyMat, 0, 1.38, -5.8, 0.24, 0, 0, 1, 1, 1, pov01MrtTrain);
          addMesh(new THREE.BoxGeometry(2.38, 1.18, 0.22), mrtDarkCabMat, 0, 1.86, -6.54, 0.24, 0, 0, 1, 1, 1, pov01MrtTrain);
          addMesh(new THREE.BoxGeometry(0.42, 0.18, 0.10), mrtLedHeadMat, -0.82, 0.94, -6.58, 0, 0, 0, 1, 1, 1, pov01MrtTrain);
          addMesh(new THREE.BoxGeometry(0.42, 0.18, 0.10), mrtLedHeadMat, 0.82, 0.94, -6.58, 0, 0, 0, 1, 1, 1, pov01MrtTrain);
        }
      }
      animatedObjects.push(pov01MrtTrain);

      // 4. Tall Angled Light-Grey 1 Utama E Hero Pylon (right third of POV-01, crisp red '1 UTAMA', 'DISTRICT K 지구K', 'WINDLAB', 'FLOWRIDER'!)
      const heroPylonTex = makeCrispTex(512, 1024, (g, w, h) => {
        const bg = g.createLinearGradient(0, 0, w, h);
        bg.addColorStop(0, '#e5e7eb');
        bg.addColorStop(0.5, '#d8dde3');
        bg.addColorStop(1, '#c5cbd3');
        g.fillStyle = bg;
        g.fillRect(0, 0, w, h);

        // Subtle brushed aluminum panel seam lines
        g.strokeStyle = 'rgba(71, 85, 105, 0.22)';
        g.lineWidth = 3;
        for (let py = 128; py < h; py += 128) {
          g.beginPath(); g.moveTo(0, py); g.lineTo(w, py); g.stroke();
        }

        // Top 1 Utama golden stylized "1" + crimson "1 UTAMA" wordmark
        g.fillStyle = '#eab308';
        g.beginPath();
        g.arc(w * 0.5, 104, 58, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = '#b91c1c';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.font = '900 84px Georgia, serif';
        g.fillText('1', w * 0.5, 108);

        g.fillStyle = '#c81e1e';
        g.font = '900 64px "Inter", Arial, sans-serif';
        g.fillText('1 UTAMA', w * 0.5, 214);
        g.fillStyle = '#334155';
        g.font = '700 22px "Inter", Arial, sans-serif';
        g.fillText('SHOPPING CENTRE  •  E', w * 0.5, 258);

        // Divider
        g.fillStyle = '#94a3b8';
        g.fillRect(64, 294, w - 128, 4);

        // DISTRICT K 지구K
        g.fillStyle = '#1e293b';
        g.font = '900 50px "Inter", Arial, sans-serif';
        g.fillText('DISTRICT', w * 0.5, 368);
        g.fillStyle = '#334155';
        g.font = '900 54px "Noto Sans KR", Arial, sans-serif';
        g.fillText('지구', w * 0.5 - 58, 444);
        g.fillStyle = '#e11d48';
        g.font = '900 96px "Inter", Arial, sans-serif';
        g.fillText('K', w * 0.5 + 68, 446);

        g.fillStyle = '#94a3b8';
        g.fillRect(64, 514, w - 128, 3);

        // WINDLAB Indoor Skydiving
        g.fillStyle = '#0369a1';
        g.font = '900 62px "Inter", Arial, sans-serif';
        g.fillText('WINDLAB', w * 0.5, 594);
        g.fillStyle = '#334155';
        g.font = '700 24px "Inter", Arial, sans-serif';
        g.fillText('INDOOR SKYDIVING', w * 0.5, 642);

        g.fillStyle = '#94a3b8';
        g.fillRect(64, 686, w - 128, 3);

        // FLOWRIDER Surf the Wave
        g.fillStyle = '#0284c7';
        g.font = 'italic 900 56px "Inter", Arial, sans-serif';
        g.fillText('FLOWRIDER', w * 0.5, 764);
        g.fillStyle = '#0ea5e9';
        g.font = '700 24px "Inter", Arial, sans-serif';
        g.fillText('SURF THE WAVE  •  1 UTAMA', w * 0.5, 812);

        // Dark charcoal architectural plinth footer
        g.fillStyle = '#334155';
        g.fillRect(0, h - 128, w, 128);
      });
      const heroPylonMat = new THREE.MeshStandardMaterial({
        map: heroPylonTex,
        emissive: '#ffffff',
        emissiveMap: heroPylonTex,
        emissiveIntensity: 0.14,
        roughness: 0.38,
        metalness: 0.16
      });
      const pylonGreyMat = new THREE.MeshStandardMaterial({ color: '#cfd5dc', roughness: 0.44, metalness: 0.18 });
      const nwPylonG = new THREE.Group();
      // Placed cleanly at (-200.8, streetY, -5.2) -> right third (ndcX ~ +0.46) of POV-01, cleanly facing camera!
      nwPylonG.position.set(-200.8, streetY, -5.2);
      nwPylonG.rotation.y = Math.atan2(-212.0 - (-200.8), -34.0 - (-5.2));
      group.add(nwPylonG);
      addMesh(new THREE.BoxGeometry(6.8, 28.0, 2.1), pylonGreyMat, 0, 14.0, 0, 0, 0, -0.055, 1, 1, 1, nwPylonG);
      addMesh(new THREE.PlaneGeometry(6.45, 26.8), heroPylonMat, 0, 14.0, 1.09, 0, 0, -0.055, 1, 1, 1, nwPylonG);
      addMesh(new THREE.PlaneGeometry(6.45, 26.8), heroPylonMat, 0, 14.0, -1.09, 0, Math.PI, 0.055, 1, 1, 1, nwPylonG);
      // Dark architectural plinth base & subtle angled cap
      addMesh(new THREE.BoxGeometry(7.6, 1.8, 2.8), steelDarkMat, 0.55, 0.9, 0, 0, 0, 0, 1, 1, 1, nwPylonG);

      // 5. Curved Dark-Charcoal Precast Retaining Wall & "1 UTAMA SHOPPING CENTRE" Roadside Monument Sign
      const monTex = makeCrispTex(1024, 256, (g, w, h) => {
        // Dark ribbed charcoal precast stone
        g.fillStyle = '#272b33';
        g.fillRect(0, 0, w, h);
        g.fillStyle = 'rgba(255,255,255,0.05)';
        for (let rx = 0; rx < w; rx += 18) g.fillRect(rx, 0, 6, h);
        g.fillStyle = '#d4af37';
        g.fillRect(0, 0, w, 12);
        g.fillRect(0, h - 12, w, 12);
        // Red & gold emblem on left
        g.fillStyle = '#eab308';
        g.beginPath(); g.arc(118, h * 0.5, 62, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#b91c1c';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.font = '900 88px Georgia, serif';
        g.fillText('1', 118, h * 0.52);
        // Bold silver-white metallic lettering
        g.textAlign = 'left';
        g.fillStyle = '#f8fafc';
        g.font = '900 66px "Inter", Arial, sans-serif';
        g.fillText('1 UTAMA', 214, 96);
        g.fillStyle = '#e2e8f0';
        g.font = '700 42px "Inter", Arial, sans-serif';
        g.fillText('SHOPPING CENTRE', 214, 168);
      });
      const monMat = new THREE.MeshStandardMaterial({
        map: monTex,
        emissive: '#ffffff',
        emissiveMap: monTex,
        emissiveIntensity: 0.22,
        roughness: 0.45
      });
      const monG = new THREE.Group();
      monG.position.set(-193.2, streetY + 2.2, -11.5);
      monG.rotation.y = Math.atan2(-212.0 - (-193.2), -34.0 - (-11.5));
      group.add(monG);
      addMesh(new THREE.BoxGeometry(11.4, 3.8, 1.35), concreteDarkMat, 0, 0, 0, 0, 0, 0, 1, 1, 1, monG);
      addMesh(new THREE.BoxGeometry(11.8, 0.35, 1.65), concreteLightMat, 0, 2.05, 0, 0, 0, 0, 1, 1, 1, monG);
      addMesh(new THREE.PlaneGeometry(10.8, 3.0), monMat, 0, 0.1, 0.72, 0, 0, 0, 1, 1, 1, monG);

      // 6. Vertical "SUNWAY INTERNATIONAL SCHOOLS — OPEN DAY" Digital Highway Billboard (upper-left of POV-01!)
      const sunwayVertTex = makeCrispTex(512, 1024, (g, w, h) => {
        // White top brand header
        g.fillStyle = '#ffffff';
        g.fillRect(0, 0, w, 250);
        g.fillStyle = '#dc2626';
        g.fillRect(0, 0, w, 26);
        g.fillStyle = '#1e3a8a';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.font = '900 72px "Inter", Arial, sans-serif';
        g.fillText('SUNWAY', w * 0.5, 114);
        g.fillStyle = '#475569';
        g.font = '800 30px "Inter", Arial, sans-serif';
        g.fillText('INTERNATIONAL SCHOOLS', w * 0.5, 192);

        // Bold crimson OPEN DAY hero block
        const rg = g.createLinearGradient(0, 250, 0, 740);
        rg.addColorStop(0, '#dc2626');
        rg.addColorStop(1, '#991b1b');
        g.fillStyle = rg;
        g.fillRect(0, 250, w, 490);
        g.fillStyle = '#ffffff';
        g.font = '900 82px "Inter", Arial, sans-serif';
        g.fillText('OPEN DAY', w * 0.5, 370);
        g.fillStyle = '#fde047';
        g.font = '900 62px "Inter", Arial, sans-serif';
        g.fillText('19 APRIL', w * 0.5, 482);
        g.fillStyle = '#ffffff';
        g.font = '700 38px "Inter", Arial, sans-serif';
        g.fillText('10AM – 3PM', w * 0.5, 570);
        g.fillStyle = '#fee2e2';
        g.font = '700 28px "Inter", Arial, sans-serif';
        g.fillText('SUNWAY CITY KL • SUNWAY ISKANDAR', w * 0.5, 668);

        // Crisp white bottom footer
        g.fillStyle = '#ffffff';
        g.fillRect(0, 740, w, h - 740);
        g.fillStyle = '#1e293b';
        g.font = '900 44px "Inter", Arial, sans-serif';
        g.fillText('PROGRAMME', w * 0.5, 835);
        g.fillText('TALKS', w * 0.5, 895);
        g.fillStyle = '#dc2626';
        g.fillRect(96, 950, w - 192, 16);
      });
      const sunwayVertMat = new THREE.MeshStandardMaterial({
        map: sunwayVertTex,
        emissive: '#ffffff',
        emissiveMap: sunwayVertTex,
        emissiveIntensity: 0.34,
        roughness: 0.28
      });
      const sbG = new THREE.Group();
      sbG.position.set(-181.5, streetY, -31.0);
      sbG.rotation.y = Math.atan2(-212.0 - (-181.5), -34.0 - (-31.0));
      group.add(sbG);
      // Heavy steel monopole rising cleanly behind viaduct
      addMesh(new THREE.CylinderGeometry(0.45, 0.58, 16.5, 10), steelDarkMat, 0, 8.25, 0, 0, 0, 0, 1, 1, 1, sbG);
      addMesh(new THREE.BoxGeometry(6.2, 11.4, 0.65), steelDarkMat, 0, 20.0, 0, 0, 0, 0, 1, 1, 1, sbG);
      addMesh(new THREE.PlaneGeometry(5.8, 10.9), sunwayVertMat, 0, 20.0, 0.36, 0, 0, 0, 1, 1, 1, sbG);

      // 7. Lush Green PJ Roadside Verge, Trees & Leafy Bandar Utama Terraced Roofs (masks blank left box cleanly!)
      const pjVergeTrees = [
        // Foreground bottom lush leafy canopy framing the lower intersection (just like REAL POV-01!)
        [-203.0, -25.8, 0.88, false], [-200.2, -29.2, 0.95, false], [-206.5, -21.5, 0.85, false],
        [-195.8, -32.0, 1.05, false], [-192.5, -24.5, 0.92, false], [-190.2, -19.0, 0.82, false],
        // Tall lush green treeline behind viaduct & masking 3F SKYWALKER blank corner box on left
        [-184.0, -37.5, 1.55, false], [-177.5, -36.0, 1.85, false], [-172.0, -38.5, 2.05, false],
        [-186.5, -44.0, 1.45, false], [-178.0, -48.0, 1.60, false], [-168.0, -45.0, 1.75, false],
        [-192.0, -48.0, 1.35, false], [-212.0, -14.0, 1.15, true]
      ];
      for (const [tx, tz, sc, isPalm] of pjVergeTrees) {
        addTropicalTree(tx, streetY, tz, sc, isPalm);
      }
      // Leafy PJ terraced houses with terracotta pitched roofs in left background behind the viaduct
      const pjHouseBody = new THREE.BoxGeometry(9.0, 5.8, 6.6);
      const pjHouseRoof = new THREE.ConeGeometry(6.4, 2.6, 4);
      for (const [hx, hz] of [
        [-184, -52], [-174, -54], [-164, -56], [-180, -64], [-170, -66], [-160, -68]
      ]) {
        addMesh(pjHouseBody, houseWallMat, hx, streetY + 2.9, hz);
        addMesh(pjHouseRoof, terracottaRoofMat, hx, streetY + 7.1, hz, 0, Math.PI * 0.25, 0, 1.05, 1, 0.78);
      }
    }

    // Secondary South-West 1 Utama E Pylon beside MRT Station at (-194.5, 28.5)
    const pylonTex = create1UEPylonTexture();
    const pylonFaceMat = new THREE.MeshStandardMaterial({ map: pylonTex, emissive: '#ffffff', emissiveMap: pylonTex, emissiveIntensity: 0.16, roughness: 0.42 });
    const pylonG = new THREE.Group();
    pylonG.position.set(-194.5, -6.5, 28.5);
    pylonG.rotation.y = 0.28;
    group.add(pylonG);
    addMesh(new THREE.BoxGeometry(6.4, 38.0, 2.2), limestoneMat, 0, 19.0, 0, 0, 0, -0.04, 1, 1, 1, pylonG);
    addMesh(new THREE.PlaneGeometry(6.1, 36.8), pylonFaceMat, 0, 19.0, 1.14, 0, 0, -0.04, 1, 1, 1, pylonG);
    addMesh(new THREE.PlaneGeometry(6.1, 36.8), pylonFaceMat, 0, 19.0, -1.14, 0, Math.PI, 0.04, 1, 1, 1, pylonG);

    // C3. New Wing Warm Limestone & Bronze Ribbon-Glass Exterior Cladding
    // South wall: LG–3F (y=-6.5..29.8) stays at z=+27.85 (split around GF LUXE G Valet porte-cochere x=73.6..85.6, y=5.9..11.8);
    // 4F–5F Entertainment Zone (y=29.8..36.3) steps back cleanly to z=+30.85 behind 7m-deep EZ401 Wangsa Bowl / EZ402 / EZ502 / EZ503 rooms!
    const nwH = 42.8;
    const nwMidY = -6.5 + nwH * 0.5;
    const nwLowerH = 36.3; // y = -6.5 .. +29.8
    const nwLowerMidY = -6.5 + nwLowerH * 0.5;
    addMesh(new THREE.BoxGeometry(62.7, nwLowerH, 0.24), newWingExtMat, 42.25, nwLowerMidY, 27.85);
    addMesh(new THREE.BoxGeometry(92.1, nwLowerH, 0.24), newWingExtMat, 131.65, nwLowerMidY, 27.85);
    addMesh(new THREE.BoxGeometry(12.0, 12.4, 0.24), newWingExtMat, 79.6, -0.3, 27.85);
    addMesh(new THREE.BoxGeometry(12.0, 18.0, 0.24), newWingExtMat, 79.6, 20.8, 27.85);
    addMesh(new THREE.BoxGeometry(166.8, 6.5, 0.24), newWingExtMat, 94.3, 33.05, 30.85);
    addMesh(new THREE.BoxGeometry(166.8, nwH, 0.24), newWingExtMat, 94.3, nwMidY, -27.85);
    addMesh(new THREE.BoxGeometry(0.24, nwH, 58.8), newWingExtMat, 177.65, nwMidY, 1.5);
    // (Removed duplicate seafoam chevron louver fins at x=-129.2 that blocked 1F Tutu Toe & collided with Giant Chess!)

    // C4. 1UE-to-Promenade Lebuh Bandar Utama Highway Cut: Precast Concrete Block Retaining Walls & Ribbed Bridge Underside (#124 item 11!)
    const retainingMat = new THREE.MeshStandardMaterial({
      map: createHighwayRetainingWallTexture(),
      roughness: 0.84,
      metalness: 0.05
    });
    for (const [zMid, zLen] of [[-28.5, 34.0], [28.5, 34.0]]) {
      for (const rx of [-25.6, 9.6]) {
        // Textured precast block retaining wall lining both sides of Lebuh Bandar Utama cut
        addMesh(new THREE.BoxGeometry(1.1, 8.8, zLen), retainingMat, rx, -2.1, zMid);
        // Precast coping cap + dark-steel highway safety rail
        addMesh(new THREE.BoxGeometry(1.35, 0.36, zLen + 0.2), concreteLightMat, rx, 2.48, zMid);
        addMesh(new THREE.BoxGeometry(0.14, 0.95, zLen), steelDarkMat, rx + (rx < 0 ? 0.45 : -0.45), 3.12, zMid);
      }
    }
    // Ribbed dark-steel bridge underside cladding & structural I-beam girders beneath Promenade Link Bridge (x=-26..+10)
    addMesh(new THREE.BoxGeometry(36.2, 0.26, 19.6), steelDarkMat, -8.0, -0.42, 0);
    for (let gx = -24.5; gx <= 8.5; gx += 3.3) {
      addMesh(new THREE.BoxGeometry(0.28, 0.56, 19.4), concreteDarkMat, gx, -0.78, 0);
    }
    for (const gz of [-9.4, -4.7, 0, 4.7, 9.4]) {
      addMesh(new THREE.BoxGeometry(36.0, 0.24, 0.22), brushedSteelMat, -8.0, -0.62, gz);
    }
  }

  // ==========================================================================
  // SECTION D: ONE WORLD HOTEL RESORT POOL, FIRST AVE / KPMG / BANDAR UTAMA SKYLINE
  // ==========================================================================
  {
    const owhX = -12;
    const poolY = 17.65;
    addMesh(new THREE.BoxGeometry(56.0, 24.1, 16.0), limestoneMat, owhX, 5.55, -63.0);
    addMesh(new THREE.BoxGeometry(27.2, 0.35, 9.6), creamTileMat, owhX + 6.0, poolY + 0.08, -62.5);
    const poolWaterMat = new THREE.MeshStandardMaterial({
      color: '#06b6d4',
      emissive: '#0891b2',
      emissiveIntensity: 0.22,
      roughness: 0.14,
      metalness: 0.28
    });
    poolWaterMesh = new THREE.Mesh(new THREE.PlaneGeometry(25.8, 8.4), poolWaterMat);
    poolWaterMesh.rotation.x = -Math.PI * 0.5;
    poolWaterMesh.position.set(owhX + 6.0, poolY + 0.28, -62.5);
    poolWaterMesh.userData.noMerge = true;
    group.add(poolWaterMesh);
    animatedObjects.push(poolWaterMesh);

    addMesh(rainCanopyGeo, terracottaRockMat, owhX - 15.5, poolY + 2.2, -62.5, 0.2, 0.4, 0, 5.2, 2.8, 3.8);
    addMesh(rainCanopyGeo, terracottaRockMat, owhX - 12.2, poolY + 1.4, -61.8, -0.1, 1.1, 0, 3.4, 1.9, 2.6);
    addMesh(new THREE.BoxGeometry(5.5, 0.25, 1.2), steelBlueMat, owhX - 10.0, poolY + 1.4, -62.2, 0, 0, -0.38);

    for (let i = 0; i < 6; i++) {
      const ux = owhX - 6.0 + i * 5.2;
      const uz = i % 2 === 0 ? -56.8 : -68.2;
      addMesh(umbrellaPoleGeo, steelDarkMat, ux, poolY + 1.15, uz);
      addMesh(umbrellaConeGeo, burgundyUmbrellaMat, ux, poolY + 2.35, uz);
      addMesh(new THREE.BoxGeometry(0.75, 0.26, 1.95), whiteLoungerMat, ux + 0.9, poolY + 0.16, uz);
    }
    for (const px of [owhX - 24, owhX - 19, owhX - 6, owhX + 16, owhX + 23]) {
      addTropicalTree(px, poolY, -56.4, 0.92, true);
    }
    for (let cy = 26; cy <= 74; cy += 8) {
      addMesh(new THREE.BoxGeometry(49.2, 0.55, 25.2), limestoneMat, owhX, cy, -88);
    }

    const crownSpecs = [
      { x: 48, y: 103.5, z: 79.4, w: 24, h: 4.4, title: '1 FIRST AVENUE', sub: 'BANDAR UTAMA CORPORATE TOWER', bg: '#0f172a', fg: '#ffffff', ac: '#38bdf8' },
      { x: -62, y: 73.2, z: 73.4, w: 22, h: 4.2, title: 'KPMG  •  PLAZA IBM', sub: '8 FIRST AVENUE • BANDAR UTAMA', bg: '#1e3a8a', fg: '#ffffff', ac: '#fde047' },
      { x: -188, y: 71.2, z: 69.4, w: 24, h: 4.2, title: '1 POWERHOUSE', sub: 'MRT BANDAR UTAMA INTEGRATED HUB', bg: '#18181b', fg: '#ffffff', ac: '#f59e0b' }
    ];
    for (const cs of crownSpecs) {
      const sTex = createOutdoorSignTexture(cs.title, cs.sub, cs.bg, cs.fg, cs.ac);
      const sMat = new THREE.MeshStandardMaterial({ map: sTex, emissive: '#ffffff', emissiveMap: sTex, emissiveIntensity: 0.42, roughness: 0.30 });
      addMesh(new THREE.BoxGeometry(cs.w + 0.6, cs.h + 0.6, 0.65), steelDarkMat, cs.x, cs.y, cs.z);
      addMesh(new THREE.PlaneGeometry(cs.w, cs.h), sMat, cs.x, cs.y, cs.z - 0.36, 0, Math.PI, 0);
    }

    const beaconCoords = [
      [48, 108.5, 92],
      [-62, 76.2, 86],
      [-12, 95.5, -88],
      [465, 269.0, 390]
    ];
    const beaconGeo = new THREE.SphereGeometry(0.65, 8, 8);
    for (const [bx, by, bz] of beaconCoords) {
      const bm = new THREE.Mesh(beaconGeo, beaconRedMat.clone());
      bm.position.set(bx, by, bz);
      bm.userData.noMerge = true;
      group.add(bm);
      animatedObjects.push(bm);
      beacons.push(bm);
    }

    // 2F First Avenue Diagonal Steel-Truss Skybridge
    const faStart = new THREE.Vector3(-30.0, 18.0, 27.0);
    const faEnd = new THREE.Vector3(36.0, 18.0, 80.0);
    const faMid = faStart.clone().add(faEnd).multiplyScalar(0.5);
    const faLen = faStart.distanceTo(faEnd);
    const faYaw = Math.atan2(faEnd.x - faStart.x, faEnd.z - faStart.z);
    const faG = new THREE.Group();
    faG.position.copy(faMid);
    faG.rotation.y = faYaw;
    group.add(faG);

    addMesh(new THREE.BoxGeometry(5.2, 0.55, faLen), concreteLightMat, 0, -0.28, 0, 0, 0, 0, 1, 1, 1, faG);
    addMesh(new THREE.BoxGeometry(5.4, 0.45, faLen), concreteMidMat, 0, 4.15, 0, 0, 0, 0, 1, 1, 1, faG);
    for (const sx of [-2.45, 2.45]) {
      addMesh(new THREE.BoxGeometry(0.14, 3.85, faLen), tealGlassMat, sx, 1.95, 0, 0, 0, 0, 1, 1, 1, faG);
      for (let tz = -faLen * 0.46; tz <= faLen * 0.46; tz += 5.0) {
        addMesh(new THREE.BoxGeometry(0.18, 4.1, 0.18), steelDarkMat, sx * 1.04, 1.95, tz, 0, 0, 0, 1, 1, 1, faG);
        addMesh(new THREE.BoxGeometry(0.14, 5.8, 0.14), steelDarkMat, sx * 1.04, 1.95, tz + 2.5, 0.85, 0, 0, 1, 1, 1, faG);
      }
    }
    addMesh(new THREE.CylinderGeometry(0.75, 0.9, 24.5, 10), concreteMidMat, 0, -12.4, 12.0, 0, 0, 0, 1, 1, 1, faG);

    // Bandar Utama Terraced Housing & Greenery Foreground
    const houseBodyGeo = new THREE.BoxGeometry(10.5, 6.2, 7.2);
    const houseRoofGeo = new THREE.ConeGeometry(7.2, 2.8, 4);
    for (let row = 0; row < 6; row++) {
      for (let col = 0; col < 7; col++) {
        const hx = 202 + row * 22 + (col % 2) * 5;
        const hz = -86 + col * 42 + (row % 2) * 9;
        if (hx > 210 && hx < 252 && hz > -75 && hz < 48) continue;
        addMesh(houseBodyGeo, houseWallMat, hx, -3.4, hz);
        addMesh(houseRoofGeo, terracottaRoofMat, hx, 1.1, hz, 0, Math.PI * 0.25, 0, 1.05, 1, 0.78);
        if ((row + col) % 2 === 0) {
          addTropicalTree(hx + 7.5, -6.5, hz + 5.2, 0.95, false);
        }
      }
    }

    // Lebuh Bandar Utama Boulevard Landscaped Median, Streetlights, BANDAR UTAMA Monument & Billboard
    for (const [zStart, zEnd] of [[-185, -34], [34, 185]]) {
      const mLen = zEnd - zStart;
      const mMid = (zStart + zEnd) * 0.5;
      addMesh(new THREE.BoxGeometry(2.2, 0.32, mLen), concreteLightMat, -8.0, -6.34, mMid);
      addMesh(new THREE.BoxGeometry(1.7, 0.14, mLen - 1.0), foliageDeepMat, -8.0, -6.14, mMid);
      for (let mz = zStart + 8; mz <= zEnd - 8; mz += 22) {
        addTropicalTree(-8.0, -6.1, mz, 0.95, true);
        const lz = mz + 11;
        if (lz < zEnd - 4) {
          addMesh(new THREE.CylinderGeometry(0.09, 0.14, 9.2, 8), brushedSteelMat, -8.0, -1.7, lz);
          addMesh(new THREE.BoxGeometry(3.4, 0.12, 0.14), brushedSteelMat, -8.0, 2.85, lz);
          addMesh(new THREE.BoxGeometry(0.55, 0.12, 0.26), warmLedMat, -9.5, 2.76, lz);
          addMesh(new THREE.BoxGeometry(0.55, 0.12, 0.26), warmLedMat, -6.5, 2.76, lz);
        }
      }
    }

    const buMonTex = createOutdoorSignTexture('BANDAR UTAMA', 'PETALING JAYA  •  SELANGOR', '#d8cdb8', '#3b3024', '#b45309');
    const buMonMat = new THREE.MeshStandardMaterial({ map: buMonTex, roughness: 0.72 });
    addMesh(new THREE.BoxGeometry(14.5, 3.8, 1.4), limestoneMat, -29.0, -4.6, 48.0, 0, 0.35, 0);
    addMesh(new THREE.PlaneGeometry(13.6, 3.2), buMonMat, -28.75, -4.5, 48.72, 0, 0.35, 0);

    const sunwayTex = createSunwayBillboardTexture();
    const sunwayMat = new THREE.MeshStandardMaterial({ map: sunwayTex, emissive: '#ffffff', emissiveMap: sunwayTex, emissiveIntensity: 0.2, roughness: 0.42 });
    addMesh(new THREE.CylinderGeometry(0.42, 0.52, 14.0, 10), steelDarkMat, -35.0, 0.5, 74.0);
    addMesh(new THREE.BoxGeometry(14.4, 7.2, 0.55), steelDarkMat, -35.0, 8.6, 74.0, 0, 0.25, 0);
    addMesh(new THREE.PlaneGeometry(13.8, 6.7), sunwayMat, -34.92, 8.6, 73.68, 0, Math.PI + 0.25, 0);
  }

  // ==========================================================================
  // SECTION E: UR SECRET GARDEN PANORAMIC ROOFTOP VIEWS ENHANCEMENT (y = 37.0)
  // ==========================================================================
  {
    const UR_Y = 37.0;

    addBinocularsStand(
      92.0,
      UR_Y,
      28.2,
      0,
      'SOUTH VISTA • BANDAR UTAMA',
      '← 1 First Avenue Corporate Tower\n↓ LUXE G Valet & Central Park\n↓ MRT Bandar Utama (KG09) Viaduct\n→ KPMG Tower & Plaza IBM'
    );

    addBinocularsStand(
      15.2,
      UR_Y,
      4.0,
      -Math.PI * 0.5,
      'WEST VISTA • 1 UTAMA & ONE WORLD',
      '↗ One World Hotel & Resort Pool\n← Old Wing 1995 Heritage Skylight\n← 1 Utama E & Iconic Pylon\n↙ MRT Kajang Line Skywalk'
    );

    const eastPlaqueTex = createSkylineCompassPlaqueTexture(
      'EAST VISTA • KL SKYLINE',
      '↗ Petronas Twin Towers (KLCC)\n→ Menara KL (KL Tower)\n↘ Merdeka 118 Mega-Spire\n↓ Bandar Utama Hills & Terraces'
    );
    const eastPlaqueMat = new THREE.MeshStandardMaterial({ map: eastPlaqueTex, roughness: 0.36, metalness: 0.32 });
    const eastHolder = new THREE.Group();
    eastHolder.position.set(173.7, UR_Y + 1.04, -6.2);
    eastHolder.rotation.y = -Math.PI * 0.5;
    group.add(eastHolder);
    addMesh(new THREE.CylinderGeometry(0.045, 0.06, 0.98, 8), steelDarkMat, 173.7, UR_Y + 0.49, -6.2);
    addMesh(new THREE.BoxGeometry(1.48, 0.76, 0.07), bronzeArchMat, 0, 0, 0, -0.45, 0, 0, 1, 1, 1, eastHolder);
    addMesh(new THREE.PlaneGeometry(1.38, 0.68), eastPlaqueMat, 0, 0.018, 0.042, -0.45, 0, 0, 1, 1, 1, eastHolder);

    for (const wx of [87.5, 98.5]) {
      addMesh(new THREE.BoxGeometry(2.6, 1.55, 0.08), tealGlassMat, wx, UR_Y + 0.78, 28.9);
      addMesh(new THREE.BoxGeometry(2.68, 0.08, 0.14), bronzeArchMat, wx, UR_Y + 1.56, 28.9);
    }
    for (const wz of [-0.5, 8.5]) {
      addMesh(new THREE.BoxGeometry(0.08, 1.55, 2.6), tealGlassMat, 14.3, UR_Y + 0.78, wz);
      addMesh(new THREE.BoxGeometry(0.14, 0.08, 2.68), bronzeArchMat, 14.3, UR_Y + 1.56, wz);
    }
  }

  function update(_dt, elapsed) {
    if (poolWaterMesh && poolWaterMesh.material) {
      poolWaterMesh.material.emissiveIntensity = 0.2 + Math.sin(elapsed * 2.1) * 0.06;
    }
    if (pov01MrtTrain) {
      // Smooth continuous approach glide keeping the 4-car Kajang Line train framed on the POV-01 viaduct
      const cycle = (elapsed * 3.2) % 24.0;
      pov01MrtTrain.position.z = 5.0 - cycle * 0.55;
    }
    for (let i = 0; i < beacons.length; i++) {
      const pulse = Math.sin(elapsed * 2.6 + i * 1.3) > 0.35 ? 1.0 : 0.22;
      beacons[i].material.color.setRGB(pulse, pulse * 0.12, pulse * 0.12);
    }
  }

  return {
    group,
    animatedObjects,
    update
  };
}
