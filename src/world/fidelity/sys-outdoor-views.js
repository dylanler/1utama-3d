// ============================================================================
// FIDELITY WORLD 3D MODULE: sys-outdoor-views
// Outdoor Views, Entrances & Surrounding Skyline for 1 Utama 3D
// - MRT Bandar Utama (Pintu B) 8-step portal, covered skywalk & Kajang Line viaduct
// - GF LUXE Main Entrance & Exterior Valet Porte-Cochere + Central Park rain trees
// - Authentic 2025 Exterior Mall Facade Cladding (Old Wing mustard-ochre stripes,
//   1UE concrete + yellow stripe + bronze diagonal fins + towering pylon monolith,
//   New Wing limestone/bronze curtain bands + seafoam chevron louver fins)
// - One World Hotel resort pool deck, 1 First Avenue / KPMG / 1 Powerhouse crowns,
//   2F First Avenue steel truss skybridge, Bandar Utama terraced housing &
//   Lebuh Bandar Utama boulevard greenery/monuments
// - UR Secret Garden panoramic rooftop horizon overlooks & brass binoculars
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
  createSkylineCompassPlaqueTexture
} from '../../graphics/fidelity/sys-outdoor-views.js';

export function build(ctx) {
  const { THREE, group } = ctx;
  const animatedObjects = [];
  const beacons = [];
  let poolWaterMesh = null;

  // ==========================================================================
  // SHARED PBR MATERIALS (Auto-batched by batchStaticMeshesByMaterial!)
  // ==========================================================================
  const concreteLightMat = new THREE.MeshStandardMaterial({ color: '#c4c7ca', roughness: 0.82, metalness: 0.05 });
  const concreteMidMat = new THREE.MeshStandardMaterial({ color: '#9ca3af', roughness: 0.86, metalness: 0.05 });
  const concreteDarkMat = new THREE.MeshStandardMaterial({ color: '#5c6470', roughness: 0.88, metalness: 0.06 });
  const acousticBarrierMat = new THREE.MeshStandardMaterial({ color: '#9aa3ad', roughness: 0.62, metalness: 0.32 });
  const steelBlueMat = new THREE.MeshStandardMaterial({ color: '#738ca6', roughness: 0.44, metalness: 0.38 });
  const steelDarkMat = new THREE.MeshStandardMaterial({ color: '#272c34', roughness: 0.42, metalness: 0.68 });
  const brushedSteelMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.28, metalness: 0.82 });
  const bronzeArchMat = new THREE.MeshStandardMaterial({ color: '#4a3d31', roughness: 0.34, metalness: 0.68 });
  const finBronzeMat = new THREE.MeshStandardMaterial({ color: '#9a6c4c', roughness: 0.46, metalness: 0.42 });
  const brassGoldMat = new THREE.MeshStandardMaterial({ color: '#c8a44d', roughness: 0.28, metalness: 0.78 });
  const limestoneMat = new THREE.MeshStandardMaterial({ color: '#e6dfd2', roughness: 0.64, metalness: 0.04 });
  const creamTileMat = new THREE.MeshStandardMaterial({ color: '#ebe4d6', roughness: 0.36, metalness: 0.04 });
  const tactileYellowMat = new THREE.MeshStandardMaterial({ color: '#eab308', roughness: 0.56, metalness: 0.06 });
  const seafoamFinMat = new THREE.MeshStandardMaterial({
    color: '#78a898',
    roughness: 0.28,
    metalness: 0.18,
    transparent: true,
    opacity: 0.84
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

  // Shared geometries for instanced/repeated props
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

  function addBinocularsStand(x, y, z, yaw, plaqueHeading, plaqueLines) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = yaw;
    group.add(g);

    // Tapered brushed-brass pedestal + dual eyepieces
    addMesh(new THREE.CylinderGeometry(0.18, 0.26, 0.12, 12), steelDarkMat, 0, 0.06, 0, 0, 0, 0, 1, 1, 1, g);
    addMesh(new THREE.CylinderGeometry(0.055, 0.095, 1.24, 10), brassGoldMat, 0, 0.72, 0, 0, 0, 0, 1, 1, 1, g);
    addMesh(new THREE.BoxGeometry(0.28, 0.12, 0.22), steelDarkMat, 0, 1.36, 0, 0, 0, 0, 1, 1, 1, g);
    for (const bx of [-0.075, 0.075]) {
      addMesh(new THREE.CylinderGeometry(0.055, 0.042, 0.42, 10), brassGoldMat, bx, 1.44, 0.04, Math.PI * 0.5, 0, 0, 1, 1, 1, g);
    }

    // Companion angled engraved horizon compass plaque facing the viewer (-Z local)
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
  // SECTION A: MRT BANDAR UTAMA (PINTU B) PORTAL, SKYWALK & KAJANG LINE VIADUCT
  // ==========================================================================
  {
    const GF_Y = 6.0;

    // A1. Interior 1UE GF Pintu B 8-step cream-tiled staircase + handrails + tactile paving
    // Portal sits at x = -183.2, z = 0, facing +X into 1UE GF (walkXMin = -182.2)
    const stepCount = 8;
    const stepW = 5.4;
    const stepRun = 0.25;
    const stepRise = 0.11;
    const stairStartX = -181.05;
    for (let i = 0; i < stepCount; i++) {
      const h = (i + 1) * stepRise;
      const sx = stairStartX - i * stepRun - stepRun * 0.5;
      addMesh(new THREE.BoxGeometry(stepRun + 0.02, h, stepW), creamTileMat, sx, GF_Y + h * 0.5, 0);
      // Dark anti-slip nosing strip
      addMesh(new THREE.BoxGeometry(0.04, 0.025, stepW - 0.06), steelDarkMat, sx + stepRun * 0.48, GF_Y + h + 0.005, 0);
    }
    // Yellow tactile warning paving strip at bottom landing
    addMesh(new THREE.BoxGeometry(0.42, 0.025, stepW), tactileYellowMat, stairStartX + 0.28, GF_Y + 0.015, 0);

    // 3 Brushed stainless-steel tubular handrails (left, center, right)
    const railLen = Math.hypot(stepCount * stepRun, stepCount * stepRise);
    const railSlope = Math.atan2(stepCount * stepRise, stepCount * stepRun);
    const railMidX = stairStartX - stepCount * stepRun * 0.5;
    const railMidY = GF_Y + stepCount * stepRise * 0.5 + 0.92;
    for (const rz of [-2.55, 0, 2.55]) {
      addMesh(new THREE.CylinderGeometry(0.028, 0.028, railLen + 0.2, 8), brushedSteelMat, railMidX, railMidY, rz, 0, 0, Math.PI * 0.5 - railSlope);
      addMesh(new THREE.CylinderGeometry(0.026, 0.026, 0.94, 8), brushedSteelMat, stairStartX - 0.06, GF_Y + 0.47, rz);
      addMesh(new THREE.CylinderGeometry(0.026, 0.026, 0.94, 8), brushedSteelMat, stairStartX - stepCount * stepRun + 0.08, GF_Y + stepCount * stepRise + 0.47, rz);
    }

    // Twin glowing green KELUAR exit signs above the Pintu B portal
    for (const kz of [-2.4, 2.4]) {
      addMesh(new THREE.BoxGeometry(0.14, 0.34, 0.95), steelDarkMat, -182.85, GF_Y + 4.72, kz);
      addMesh(new THREE.PlaneGeometry(0.84, 0.24), keluarGreenMat, -182.77, GF_Y + 4.72, kz, 0, Math.PI * 0.5, 0);
    }

    // Orange-gold "1 UTAMA SHOPPING CENTRE" Welcome Murals flanking the portal (verified 02:01:39)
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

    // Recessed MRT Bandar Utama Station striped geometric wall art & automatic fare gates visible inside portal
    const mrtArtTex = createMrtStationWallArtTexture();
    const mrtArtMat = new THREE.MeshStandardMaterial({
      map: mrtArtTex,
      emissive: '#ffffff',
      emissiveMap: mrtArtTex,
      emissiveIntensity: 0.32,
      roughness: 0.38
    });
    addMesh(new THREE.PlaneGeometry(11.4, 4.5), mrtArtMat, -184.98, GF_Y + 2.75, 0, 0, Math.PI * 0.5, 0);
    // 4 Stainless automatic MRT fare gates silhouetted inside the glass vestibule
    for (const fz of [-2.4, -0.8, 0.8, 2.4]) {
      addMesh(new THREE.BoxGeometry(1.1, 1.02, 0.22), brushedSteelMat, -184.2, GF_Y + 0.56, fz);
      addMesh(new THREE.BoxGeometry(0.12, 0.14, 0.14), keluarGreenMat, -183.68, GF_Y + 0.94, fz);
    }

    // A2. Exterior Elevated Covered MRT Skywalk Bridge (1UE West -> MRT Station at x=-196, z=58)
    const skyStart = new THREE.Vector3(-187.8, 8.8, 0);
    const skyEnd = new THREE.Vector3(-196.0, 9.2, 54.5);
    const skyMid = skyStart.clone().add(skyEnd).multiplyScalar(0.5);
    const skyLen = skyStart.distanceTo(skyEnd);
    const skyYaw = Math.atan2(skyEnd.x - skyStart.x, skyEnd.z - skyStart.z);
    const skyG = new THREE.Group();
    skyG.position.copy(skyMid);
    skyG.rotation.y = skyYaw;
    group.add(skyG);

    // Bridge floor deck + steel-blue side parapets + ribbed translucent polycarbonate arched roof
    addMesh(new THREE.BoxGeometry(4.8, 0.52, skyLen), concreteLightMat, 0, -0.26, 0, 0, 0, 0, 1, 1, 1, skyG);
    for (const sx of [-2.28, 2.28]) {
      addMesh(new THREE.BoxGeometry(0.24, 1.35, skyLen), steelBlueMat, sx, 0.68, 0, 0, 0, 0, 1, 1, 1, skyG);
      addMesh(new THREE.BoxGeometry(0.14, 1.85, skyLen), tealGlassMat, sx, 2.25, 0, 0, 0, 0, 1, 1, 1, skyG);
    }
    const roofArc = new THREE.CylinderGeometry(2.6, 2.6, skyLen, 12, 1, true, -Math.PI * 0.5, Math.PI);
    addMesh(roofArc, polycarbCanopyMat, 0, 3.15, 0, Math.PI * 0.5, 0, 0, 1, 1, 0.42, skyG);
    // Transverse steel portal ribs & support piers under skywalk
    for (let zOff = -skyLen * 0.45; zOff <= skyLen * 0.45; zOff += 5.5) {
      addMesh(new THREE.BoxGeometry(5.05, 0.16, 0.22), steelDarkMat, 0, 3.2, zOff, 0, 0, 0, 1, 1, 1, skyG);
      for (const sx of [-2.35, 2.35]) {
        addMesh(new THREE.BoxGeometry(0.16, 3.3, 0.18), steelDarkMat, sx, 1.6, zOff, 0, 0, 0, 1, 1, 1, skyG);
      }
    }
    for (const pz of [-16, 0, 16]) {
      addMesh(new THREE.CylinderGeometry(0.55, 0.65, 15.6, 10), concreteMidMat, 0, -8.0, pz, 0, 0, 0, 1, 1, 1, skyG);
    }

    // A3. MRT Kajang Line Elevated Viaduct Upgrade along z = 58 (Flared Concrete Y-Piers + Noise Barriers)
    const pierShaftGeo = new THREE.BoxGeometry(2.1, 11.4, 2.2);
    const pierArmGeo = new THREE.BoxGeometry(1.8, 3.6, 1.4);
    const pierCapGeo = new THREE.BoxGeometry(2.6, 1.1, 7.2);
    for (let px = -248; px <= 200; px += 28) {
      if (px > -24 && px < 8) continue; // Keep Lebuh Bandar Utama 6-lane carriageway clear
      addMesh(pierShaftGeo, concreteLightMat, px, -0.8, 58);
      addMesh(pierArmGeo, concreteLightMat, px, 5.8, 56.2, -0.45, 0, 0);
      addMesh(pierArmGeo, concreteLightMat, px, 5.8, 59.8, 0.45, 0, 0);
      addMesh(pierCapGeo, concreteMidMat, px, 7.2, 58);
    }
    // Twin portal piers straddling Lebuh Bandar Utama
    for (const px of [-26.5, 10.5]) {
      addMesh(pierShaftGeo, concreteLightMat, px, -0.8, 58);
      addMesh(pierCapGeo, concreteMidMat, px, 7.2, 58);
    }
    // Corrugated grey acoustic noise barriers flanking both sides of the Kajang Line viaduct (verified 00:00:00, 01:10:09)
    for (const bz of [54.85, 61.15]) {
      addMesh(new THREE.BoxGeometry(490, 2.1, 0.24), acousticBarrierMat, -20, 9.8, bz);
      addMesh(new THREE.BoxGeometry(490, 0.35, 0.28), concreteLightMat, -20, 8.65, bz);
    }

    // A4. MRT Bandar Utama (SBK09) Elevated Station Structure at x = -196, z = 58
    const stX = -196;
    const stZ = 58;
    // Station concourse box + curved silver roof canopy + platform lift shafts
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

    // B1. Interior GF LUXE Entrance Architectural Trim & Valet Concierge Podium (x=79.6, z=23.2, facing -Z)
    addMesh(new THREE.BoxGeometry(11.4, 0.22, 0.24), brassGoldMat, vx, GF_Y + 5.08, 22.88);
    for (const bx of [vx - 5.2, vx + 5.2]) {
      addMesh(new THREE.BoxGeometry(0.18, 5.1, 0.22), brassGoldMat, bx, GF_Y + 2.55, 22.88);
      // Warm-LED architectural bollard flanking entrance
      addMesh(new THREE.CylinderGeometry(0.14, 0.16, 0.96, 12), bronzeArchMat, bx, GF_Y + 0.48, 22.25);
      addMesh(new THREE.CylinderGeometry(0.11, 0.11, 0.18, 12), warmLedMat, bx, GF_Y + 0.86, 22.25);
    }
    // Sleek matte-bronze & brass Valet Concierge podium tucked neatly to west flank
    addMesh(new THREE.BoxGeometry(1.15, 1.08, 0.62), bronzeArchMat, vx - 4.15, GF_Y + 0.54, 21.95);
    addMesh(new THREE.BoxGeometry(1.22, 0.08, 0.68), brassGoldMat, vx - 4.15, GF_Y + 1.10, 21.95);

    // B2. Exterior Grand LUXE G Valet Porte-Cochere (z = 27.8 .. 43.5, y = -6.5 .. 12.2)
    // Cantilevered bronze & champagne-gold porte-cochere roof
    addMesh(new THREE.BoxGeometry(24.0, 0.95, 12.5), bronzeArchMat, vx, 11.4, 34.0);
    addMesh(new THREE.BoxGeometry(24.3, 0.24, 12.8), brassGoldMat, vx, 10.92, 34.0);
    // Glowing recessed warm soffit downlights under porte-cochere
    for (let dx = vx - 9.0; dx <= vx + 9.0; dx += 4.5) {
      for (const dz of [30.8, 36.8]) {
        addMesh(new THREE.CylinderGeometry(0.28, 0.28, 0.08, 10), warmLedMat, dx, 10.86, dz);
      }
    }
    // 4 Honed-limestone grand porte-cochere structural piers down to exterior ground (-6.5)
    for (const px of [vx - 9.8, vx - 3.6, vx + 3.6, vx + 9.8]) {
      addMesh(new THREE.BoxGeometry(1.35, 17.6, 1.35), limestoneMat, px, 2.3, 38.6);
      addMesh(new THREE.BoxGeometry(1.48, 0.35, 1.48), brassGoldMat, px, 10.65, 38.6);
    }
    // Illuminated LUXE G Valet Porte-Cochere Fascia Sign facing South (+Z)
    const valetSignTex = createOutdoorSignTexture('1 UTAMA  •  LUXE G', 'MAIN ENTRANCE  •  VALET PARKING  •  CENTRAL PARK', '#1c1814', '#ffffff', '#d4af37');
    const valetSignMat = new THREE.MeshStandardMaterial({ map: valetSignTex, emissive: '#ffffff', emissiveMap: valetSignTex, emissiveIntensity: 0.34, roughness: 0.28 });
    addMesh(new THREE.PlaneGeometry(14.0, 1.8), valetSignMat, vx, 11.4, 40.42);

    // Curved granite drop-off apron & 2 parked luxury valet SUVs
    addMesh(new THREE.BoxGeometry(42.0, 0.24, 18.0), concreteLightMat, vx, -6.38, 36.5);
    addMesh(new THREE.BoxGeometry(40.0, 0.14, 11.0), concreteDarkMat, vx, -6.22, 37.5);
    for (const [cx, cz, col] of [[vx - 4.8, 36.2, '#18181b'], [vx + 6.2, 36.6, '#cbd5e1']]) {
      const carMat = new THREE.MeshStandardMaterial({ color: col, roughness: 0.22, metalness: 0.65 });
      addMesh(new THREE.BoxGeometry(4.6, 1.05, 2.05), carMat, cx, -5.55, cz);
      addMesh(new THREE.BoxGeometry(2.6, 0.72, 1.82), steelDarkMat, cx - 0.2, -4.72, cz);
    }

    // Lush Central Park Tropical Rain Trees & Royal Palms flanking South New Wing Forecourt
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
  // SECTION C: AUTHENTIC 2025 EXTERIOR MALL FACADE CLADDING & 1UE PYLON MONOLITH
  // ==========================================================================
  {
    const oldWingTex = createOldWingExteriorCladdingTexture();
    const oldWingExtMat = new THREE.MeshStandardMaterial({ map: oldWingTex, roughness: 0.66, metalness: 0.08 });
    const ueExtTex = create1UEExteriorCladdingTexture();
    const ueExtMat = new THREE.MeshStandardMaterial({ map: ueExtTex, roughness: 0.68, metalness: 0.12 });
    const newWingExtTex = createNewWingExteriorCladdingTexture();
    const newWingExtMat = new THREE.MeshStandardMaterial({ map: newWingExtTex, roughness: 0.52, metalness: 0.24 });

    // C1. Old Wing Mustard-Ochre Horizontally Striped Exterior Cladding (x: -128.2..-26.8, z: ±26.85)
    // Offset +0.36m outward from wallBackMat (z=±26.4) -> ZERO Z-fighting & ZERO interior overlap!
    const owH = 36.8;
    const owMidY = -6.5 + owH * 0.5;
    addMesh(new THREE.BoxGeometry(101.6, owH, 0.24), oldWingExtMat, -77.5, owMidY, 26.85);
    addMesh(new THREE.BoxGeometry(101.6, owH, 0.24), oldWingExtMat, -77.5, owMidY, -26.85);
    // Old Wing West & East end exterior cladding
    addMesh(new THREE.BoxGeometry(0.24, owH, 53.8), oldWingExtMat, -128.25, owMidY, 0);
    addMesh(new THREE.BoxGeometry(0.24, owH, 53.8), oldWingExtMat, -26.85, owMidY, 0);

    // Bold Magenta-Pink Vertical AEON Exterior Signs & Red-and-Yellow "1" Rooftop Emblems (verified 00:27:03)
    const aeonTex = createAeonExteriorSignTexture();
    const aeonMat = new THREE.MeshStandardMaterial({ map: aeonTex, emissive: '#ffffff', emissiveMap: aeonTex, emissiveIntensity: 0.28, roughness: 0.34 });
    const emblemTex = createOneUtamaEmblemTexture();
    const emblemMat = new THREE.MeshStandardMaterial({ map: emblemTex, transparent: true, emissive: '#ffffff', emissiveMap: emblemTex, emissiveIntensity: 0.24, roughness: 0.32, side: THREE.DoubleSide });

    // NW Corner (visible from 2F Saranghae Bridge & UR Secret Garden!) and SW Corner
    addMesh(new THREE.BoxGeometry(0.42, 11.0, 5.6), steelDarkMat, -128.55, 19.5, -18.5);
    addMesh(new THREE.PlaneGeometry(5.2, 10.6), aeonMat, -128.78, 19.5, -18.5, 0, -Math.PI * 0.5, 0);
    addMesh(new THREE.BoxGeometry(5.6, 11.0, 0.42), steelDarkMat, -121.0, 19.5, 27.15);
    addMesh(new THREE.PlaneGeometry(5.2, 10.6), aeonMat, -121.0, 19.5, 27.38);

    // Iconic Circular Red-and-Yellow "1" Emblems mounted on Old Wing parapet corners
    for (const [ex, ez, ry] of [[-124.5, -26.8, Math.PI], [-124.5, 26.8, 0], [-30.0, 26.8, 0]]) {
      addMesh(new THREE.CylinderGeometry(0.18, 0.18, 3.2, 8), steelDarkMat, ex, 31.6, ez);
      addMesh(new THREE.PlaneGeometry(4.6, 4.6), emblemMat, ex, 33.4, ez + (ry === 0 ? 0.2 : -0.2), 0, ry, 0);
    }

    // Old Wing South-West & Centre Court Curved Silver Glass-and-Steel Cantilevered Canopies (verified 01:41:45, 01:48:15)
    for (const [cx, cw, cy] of [[-112.0, 18.0, 10.2], [-74.0, 22.0, 10.8]]) {
      addMesh(new THREE.BoxGeometry(cw, 0.32, 6.2), polycarbCanopyMat, cx, cy, 30.1, 0.08, 0, 0);
      addMesh(new THREE.BoxGeometry(cw + 0.4, 0.24, 0.32), brushedSteelMat, cx, cy - 0.22, 33.15);
      // Angled tension tie-rods anchoring canopy to exterior facade
      for (let rx = cx - cw * 0.42; rx <= cx + cw * 0.42; rx += 4.2) {
        addMesh(new THREE.CylinderGeometry(0.05, 0.05, 6.8, 6), brushedSteelMat, rx, cy + 1.45, 29.8, 0.48, 0, 0);
      }
      // Landscaped exterior planter beds flanking entrance forecourt
      for (const s of [-1, 1]) {
        addMesh(new THREE.BoxGeometry(4.2, 0.85, 2.2), concreteLightMat, cx + s * (cw * 0.44), -6.05, 31.5);
        addMesh(rainCanopyGeo, foliageMidMat, cx + s * (cw * 0.44), -5.0, 31.5, 0, 0, 0, 2.0, 0.9, 1.1);
      }
    }
    // Old Wing North-East E-Hailing / Taxi Drop-Off Cantilevered Silver Awning (verified 01:51:35)
    addMesh(new THREE.BoxGeometry(18.0, 0.28, 4.8), brushedSteelMat, -36.0, 9.6, -29.3, -0.06, 0, 0);

    // C2. 1 Utama E Exterior Cladding + Angled Bronze/Copper Diagonal Facade Fins (verified 00:00:00, 00:25:03, 00:27:03)
    const ueH = 36.5;
    const ueMidY = -6.5 + ueH * 0.5;
    // South wall (full span)
    addMesh(new THREE.BoxGeometry(59.6, ueH, 0.24), ueExtMat, -158.0, ueMidY, 24.85);
    // West wall (leaving opening for MRT Skywalk at z=-3..+3, y=6..12)
    addMesh(new THREE.BoxGeometry(0.24, ueH, 21.6), ueExtMat, -187.85, ueMidY, -14.0);
    addMesh(new THREE.BoxGeometry(0.24, ueH, 21.6), ueExtMat, -187.85, ueMidY, 14.0);
    addMesh(new THREE.BoxGeometry(0.24, 17.5, 6.4), ueExtMat, -187.85, 21.25, 0);
    // North wall (split cleanly around 2F Saranghae Bridge doorway x=-146..-135!)
    addMesh(new THREE.BoxGeometry(41.8, ueH, 0.24), ueExtMat, -166.9, ueMidY, -24.85);
    addMesh(new THREE.BoxGeometry(6.8, ueH, 0.24), ueExtMat, -131.6, ueMidY, -24.85);

    // Angled Bronze/Copper-Brown Diagonal Architectural Facade Fins on 1UE South & North-West
    const finGeo = new THREE.BoxGeometry(0.32, 22.0, 1.45);
    for (let fx = -184; fx <= -132; fx += 4.2) {
      addMesh(finGeo, finBronzeMat, fx, 16.5, 25.55, 0, 0, 0.16);
    }
    for (let fx = -184; fx <= -150; fx += 4.2) {
      addMesh(finGeo, finBronzeMat, fx, 16.5, -25.55, 0, 0, -0.16);
    }

    // Towering Angled Off-White 1 Utama E Exterior Pylon Monolith (x=-194.5, z=28.5, 38m tall — verified 00:00:00)
    const pylonTex = create1UEPylonTexture();
    const pylonFaceMat = new THREE.MeshStandardMaterial({ map: pylonTex, emissive: '#ffffff', emissiveMap: pylonTex, emissiveIntensity: 0.16, roughness: 0.42 });
    const pylonG = new THREE.Group();
    pylonG.position.set(-194.5, -6.5, 28.5);
    pylonG.rotation.y = 0.28;
    group.add(pylonG);
    addMesh(new THREE.BoxGeometry(6.4, 38.0, 2.2), limestoneMat, 0, 19.0, 0, 0, 0, -0.04, 1, 1, 1, pylonG);
    addMesh(new THREE.PlaneGeometry(6.1, 36.8), pylonFaceMat, 0, 19.0, 1.14, 0, 0, -0.04, 1, 1, 1, pylonG);
    addMesh(new THREE.PlaneGeometry(6.1, 36.8), pylonFaceMat, 0, 19.0, -1.14, 0, Math.PI, 0.04, 1, 1, 1, pylonG);

    // C3. New Wing Warm Limestone & Bronze Ribbon-Glass Exterior Cladding (x: 11..177.6, z: ±27.85)
    const nwH = 42.8;
    const nwMidY = -6.5 + nwH * 0.5;
    addMesh(new THREE.BoxGeometry(166.8, nwH, 0.24), newWingExtMat, 94.3, nwMidY, 27.85);
    addMesh(new THREE.BoxGeometry(166.8, nwH, 0.24), newWingExtMat, 94.3, nwMidY, -27.85);
    addMesh(new THREE.BoxGeometry(0.24, nwH, 55.8), newWingExtMat, 177.65, nwMidY, 0);

    // Seafoam-Green Chevron-Angled Architectural Glass Louver Fins at 1UE/Old Wing Courtyard Edge (verified 02:05:39)
    const chevronFinGeo = new THREE.BoxGeometry(1.15, 9.2, 0.18);
    for (let fz = 14.5; fz <= 23.5; fz += 1.8) {
      addMesh(chevronFinGeo, seafoamFinMat, -129.2, 13.5, fz, 0, 0.22, 0.18);
      addMesh(chevronFinGeo, seafoamFinMat, -129.2, 22.4, fz, 0, 0.22, -0.18);
    }
  }

  // ==========================================================================
  // SECTION D: ONE WORLD HOTEL RESORT POOL, FIRST AVE / KPMG / BANDAR UTAMA SKYLINE
  // ==========================================================================
  {
    // D1. One World Hotel Elevated Resort Pool Deck (adjacent to existing tower at x=-12, z=-88, podium top y=17.5)
    const owhX = -12;
    const poolY = 17.65;
    // Extended south resort deck terrace (z = -71..-55)
    addMesh(new THREE.BoxGeometry(56.0, 24.1, 16.0), limestoneMat, owhX, 5.55, -63.0);
    // Shimmering turquoise resort swimming pool basin + animated water plane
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

    // Sculpted Terracotta-Brown Rock / Elephant Waterslide Feature on West Pool Deck (verified 00:26:39)
    addMesh(rainCanopyGeo, terracottaRockMat, owhX - 15.5, poolY + 2.2, -62.5, 0.2, 0.4, 0, 5.2, 2.8, 3.8);
    addMesh(rainCanopyGeo, terracottaRockMat, owhX - 12.2, poolY + 1.4, -61.8, -0.1, 1.1, 0, 3.4, 1.9, 2.6);
    addMesh(new THREE.BoxGeometry(5.5, 0.25, 1.2), steelBlueMat, owhX - 10.0, poolY + 1.4, -62.2, 0, 0, -0.38);

    // 6 Burgundy-Red Resort Patio Umbrellas & Sun Loungers (verified 00:26:39)
    for (let i = 0; i < 6; i++) {
      const ux = owhX - 6.0 + i * 5.2;
      const uz = i % 2 === 0 ? -56.8 : -68.2;
      addMesh(umbrellaPoleGeo, steelDarkMat, ux, poolY + 1.15, uz);
      addMesh(umbrellaConeGeo, burgundyUmbrellaMat, ux, poolY + 2.35, uz);
      addMesh(new THREE.BoxGeometry(0.75, 0.26, 1.95), whiteLoungerMat, ux + 0.9, poolY + 0.16, uz);
    }
    // Resort royal palms framing One World Hotel pool terrace
    for (const px of [owhX - 24, owhX - 19, owhX - 6, owhX + 16, owhX + 23]) {
      addTropicalTree(px, poolY, -56.4, 0.92, true);
    }
    // Off-white horizontal precast window-hood cornice ledges wrapping One World Hotel main shaft
    for (let cy = 26; cy <= 74; cy += 8) {
      addMesh(new THREE.BoxGeometry(49.2, 0.55, 25.2), limestoneMat, owhX, cy, -88);
    }

    // D2. Illuminated Rooftop Crown Signs on 1 First Avenue, KPMG / Plaza IBM & 1 Powerhouse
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

    // Pulsing Red Aviation Warning Beacons on Bandar Utama Towers & Merdeka 118
    const beaconCoords = [
      [48, 108.5, 92],     // 1 First Avenue
      [-62, 76.2, 86],     // KPMG Tower
      [-12, 95.5, -88],    // One World Hotel
      [465, 269.0, 390]    // Merdeka 118 Spire Tip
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

    // D3. 2F First Avenue Diagonal Steel-Truss Skybridge (Old Wing SE -> 1 First Avenue — verified 00:15:48)
    const faStart = new THREE.Vector3(-30.0, 18.0, 27.0);
    const faEnd = new THREE.Vector3(36.0, 80.0, 18.0);
    // Connect horizontally at y=18.0 from (-30, 18, 27) to (36, 18, 80)
    faEnd.set(36.0, 18.0, 80.0);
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
      // Exterior diagonal steel Warren truss chords
      for (let tz = -faLen * 0.46; tz <= faLen * 0.46; tz += 5.0) {
        addMesh(new THREE.BoxGeometry(0.18, 4.1, 0.18), steelDarkMat, sx * 1.04, 1.95, tz, 0, 0, 0, 1, 1, 1, faG);
        addMesh(new THREE.BoxGeometry(0.14, 5.8, 0.14), steelDarkMat, sx * 1.04, 1.95, tz + 2.5, 0.85, 0, 0, 1, 1, 1, faG);
      }
    }
    // Bridge mid-span concrete support pier (strictly outside Lebuh Bandar Utama carriageway)
    addMesh(new THREE.CylinderGeometry(0.75, 0.9, 24.5, 10), concreteMidMat, 0, -12.4, 12.0, 0, 0, 0, 1, 1, 1, faG);

    // D4. Bandar Utama Terraced Housing & Greenery Foreground (East/SE before KL Skyline — verified 00:26:03)
    const houseBodyGeo = new THREE.BoxGeometry(10.5, 6.2, 7.2);
    const houseRoofGeo = new THREE.ConeGeometry(7.2, 2.8, 4);
    for (let row = 0; row < 6; row++) {
      for (let col = 0; col < 7; col++) {
        const hx = 202 + row * 22 + (col % 2) * 5;
        const hz = -86 + col * 42 + (row % 2) * 9;
        // Skip direct overlap with existing low-rise pjTowers around x=225..235
        if (hx > 210 && hx < 252 && hz > -75 && hz < 48) continue;
        addMesh(houseBodyGeo, houseWallMat, hx, -3.4, hz);
        addMesh(houseRoofGeo, terracottaRoofMat, hx, 1.1, hz, 0, Math.PI * 0.25, 0, 1.05, 1, 0.78);
        if ((row + col) % 2 === 0) {
          addTropicalTree(hx + 7.5, -6.5, hz + 5.2, 0.95, false);
        }
      }
    }

    // D5. Lebuh Bandar Utama Boulevard Landscaped Median, Streetlights, BANDAR UTAMA Monument & Billboard
    // Raised central median strictly outside mall footprint (z = -185..-34 and z = 34..185)
    for (const [zStart, zEnd] of [[-185, -34], [34, 185]]) {
      const mLen = zEnd - zStart;
      const mMid = (zStart + zEnd) * 0.5;
      addMesh(new THREE.BoxGeometry(2.2, 0.32, mLen), concreteLightMat, -8.0, -6.34, mMid);
      addMesh(new THREE.BoxGeometry(1.7, 0.14, mLen - 1.0), foliageDeepMat, -8.0, -6.14, mMid);
      for (let mz = zStart + 8; mz <= zEnd - 8; mz += 22) {
        addTropicalTree(-8.0, -6.1, mz, 0.95, true);
        // Twin-arm silver boulevard streetlamp
        const lz = mz + 11;
        if (lz < zEnd - 4) {
          addMesh(new THREE.CylinderGeometry(0.09, 0.14, 9.2, 8), brushedSteelMat, -8.0, -1.7, lz);
          addMesh(new THREE.BoxGeometry(3.4, 0.12, 0.14), brushedSteelMat, -8.0, 2.85, lz);
          addMesh(new THREE.BoxGeometry(0.55, 0.12, 0.26), warmLedMat, -9.5, 2.76, lz);
          addMesh(new THREE.BoxGeometry(0.55, 0.12, 0.26), warmLedMat, -6.5, 2.76, lz);
        }
      }
    }

    // Warm Beige-Stone "BANDAR UTAMA" Ground-Level Monument Wall at MRT Intersection (verified 00:00:00)
    const buMonTex = createOutdoorSignTexture('BANDAR UTAMA', 'PETALING JAYA  •  SELANGOR', '#d8cdb8', '#3b3024', '#b45309');
    const buMonMat = new THREE.MeshStandardMaterial({ map: buMonTex, roughness: 0.72 });
    addMesh(new THREE.BoxGeometry(14.5, 3.8, 1.4), limestoneMat, -29.0, -4.6, 48.0, 0, 0.35, 0);
    addMesh(new THREE.PlaneGeometry(13.6, 3.2), buMonMat, -28.75, -4.5, 48.72, 0, 0.35, 0);

    // Red-and-White Sunway International Schools Roadside Billboard (verified 00:00:00)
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

    // E1. South Bandar Utama / MRT / KPMG / LUXE Valet Panoramic Overlook (hugging south parapet z=28.3)
    addBinocularsStand(
      92.0,
      UR_Y,
      28.2,
      0,
      'SOUTH VISTA • BANDAR UTAMA',
      '← 1 First Avenue Corporate Tower\n↓ LUXE G Valet & Central Park\n↓ MRT Bandar Utama (KG09) Viaduct\n→ KPMG Tower & Plaza IBM'
    );

    // E2. West One World Hotel / Old Wing / 1UE Panoramic Overlook (hugging west parapet x=15.2)
    addBinocularsStand(
      15.2,
      UR_Y,
      4.0,
      -Math.PI * 0.5,
      'WEST VISTA • 1 UTAMA & ONE WORLD',
      '↗ One World Hotel & Resort Pool\n← Old Wing 1995 Heritage Skylight\n← 1 Utama E & Iconic Pylon\n↙ MRT Kajang Line Skywalk'
    );

    // E3. East KL Skyline Engraved 360° Compass Plaque complementing existing East Deck binoculars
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

    // E4. Subtle Architectural Bronze-Capped Glass Wind-Baffle Screens flanking South & West Viewing Bays
    for (const wx of [87.5, 98.5]) {
      addMesh(new THREE.BoxGeometry(2.6, 1.55, 0.08), tealGlassMat, wx, UR_Y + 0.78, 28.9);
      addMesh(new THREE.BoxGeometry(2.68, 0.08, 0.14), bronzeArchMat, wx, UR_Y + 1.56, 28.9);
    }
    for (const wz of [-0.5, 8.5]) {
      addMesh(new THREE.BoxGeometry(0.08, 1.55, 2.6), tealGlassMat, 14.3, UR_Y + 0.78, wz);
      addMesh(new THREE.BoxGeometry(0.14, 0.08, 2.68), bronzeArchMat, 14.3, UR_Y + 1.56, wz);
    }
  }

  // Subtle animation: One World Hotel pool shimmer + skyline aviation warning beacon pulses
  function update(_dt, elapsed) {
    if (poolWaterMesh && poolWaterMesh.material) {
      poolWaterMesh.material.emissiveIntensity = 0.2 + Math.sin(elapsed * 2.1) * 0.06;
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
