// ============================================================================
// FIDELITY WORLD 3D MODULE: sys-outdoor-views (Elevated Real-Life Edition)
// - Flush-level MRT-to-1UE GF entrance threshold (wide frameless automatic
//   sliding glass doors, dark linear slatted ceiling, dual green KELUAR signs,
//   cream ceramic tiles with scattered red/ochre/blue diamond inlays)
// - Deep 3D MRT Bandar Utama (Pintu B) Station Diorama behind sliding glass doors
//   (glossy sky-blue/cyan ACP wall cladding #3898c8, black cylindrical columns
//    with skincare ad wraps, dark striped stone floor + beige/tan tactile strip,
//    glass balustrades, Platform Screen Doors, freestanding silver directional
//    sign stand, Platform 1/2 LCD arrival board)
// - MRT covered skywalk with full-height horizontal silver-blue metallic
//   exterior sun-shading louvers & diagonal blue truss bracing
// - Iconic 1 Utama Exterior Architecture (curved silver barrel-vault entrance
//   canopies, golden-ochre grooved corner tower w/ red/gold "1" emblem &
//   AEON/Harvey Norman/UNIQLO stack, One World Hotel crown & resort pool,
//   LUXE G valet porte-cochere, cobblestone pavers, viaduct piers & skyline)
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
  createCobblestonePaverTexture,
  createMrtSkyBlueAcpTexture,
  createMrtColumnSkincareAdTexture,
  createMrtStripedStoneFloorTexture,
  create1UEEntranceDiamondTileTexture,
  createSkywalkDirectionalStandTexture,
  createKeluarExitSignTexture,
  createMrtPsdHeaderTexture
} from '../../graphics/fidelity/sys-outdoor-views.js';

import { internMaterial } from '../../engine/materialRegistry.js';

function pruneArchBoxes(THREE, root, boxes) {
  if (!root || typeof root.traverse !== 'function') return;
  root.updateMatrixWorld(true);
  const v0 = new THREE.Vector3();
  const v1 = new THREE.Vector3();
  const v2 = new THREE.Vector3();
  const meshBox = new THREE.Box3();
  const inBox = (v, b) =>
    v.x >= b.minX && v.x <= b.maxX &&
    v.y >= b.minY && v.y <= b.maxY &&
    v.z >= b.minZ && v.z <= b.maxZ;
  root.traverse((obj) => {
    if (!obj.isMesh || obj.isInstancedMesh || obj.isSkinnedMesh || obj.isReflector || !obj.geometry) return;
    const g = obj.geometry;
    const pos = g.attributes && g.attributes.position;
    if (!pos) return;
    if (!g.boundingBox) g.computeBoundingBox();
    meshBox.copy(g.boundingBox).applyMatrix4(obj.matrixWorld);
    const active = boxes.filter(
      (b) =>
        meshBox.max.x >= b.minX && meshBox.min.x <= b.maxX &&
        meshBox.max.y >= b.minY && meshBox.min.y <= b.maxY &&
        meshBox.max.z >= b.minZ && meshBox.min.z <= b.maxZ
    );
    if (active.length === 0) return;
    const idx = g.index;
    const triTotal = Math.floor((idx ? idx.count : pos.count) / 3);
    let modified = false;
    for (let t = 0; t < triTotal; t++) {
      const i0 = idx ? idx.getX(t * 3) : t * 3;
      const i1 = idx ? idx.getX(t * 3 + 1) : t * 3 + 1;
      const i2 = idx ? idx.getX(t * 3 + 2) : t * 3 + 2;
      v0.fromBufferAttribute(pos, i0).applyMatrix4(obj.matrixWorld);
      v1.fromBufferAttribute(pos, i1).applyMatrix4(obj.matrixWorld);
      v2.fromBufferAttribute(pos, i2).applyMatrix4(obj.matrixWorld);
      for (let bi = 0; bi < active.length; bi++) {
        const b = active[bi];
        if (inBox(v0, b) && inBox(v1, b) && inBox(v2, b)) {
          if (idx) {
            idx.setX(t * 3 + 1, i0);
            idx.setX(t * 3 + 2, i0);
          } else {
            const x0 = pos.getX(i0), y0 = pos.getY(i0), z0 = pos.getZ(i0);
            pos.setXYZ(i1, x0, y0, z0);
            pos.setXYZ(i2, x0, y0, z0);
          }
          modified = true;
          break;
        }
      }
    }
    if (modified) {
      if (idx) idx.needsUpdate = true;
      else pos.needsUpdate = true;
    }
  });
}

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
  const steelBlueMat = new THREE.MeshStandardMaterial({ color: '#5a82a6', roughness: 0.42, metalness: 0.36 });
  const mrtSkyBlueAcpMat = new THREE.MeshStandardMaterial({
    map: createMrtSkyBlueAcpTexture(),
    roughness: 0.24,
    metalness: 0.36
  });
  const mrtColumnBlackMat = new THREE.MeshStandardMaterial({ color: '#181c22', roughness: 0.28, metalness: 0.42 });
  const mrtColAdTex = createMrtColumnSkincareAdTexture();
  const mrtColAdMat = new THREE.MeshStandardMaterial({
    map: mrtColAdTex,
    emissive: '#ffffff',
    emissiveMap: mrtColAdTex,
    emissiveIntensity: 0.16,
    roughness: 0.32,
    metalness: 0.06
  });
  const mrtStripedFloorMat = new THREE.MeshStandardMaterial({
    map: createMrtStripedStoneFloorTexture(),
    roughness: 0.22,
    metalness: 0.18
  });
  const entranceDiamondTileMat = new THREE.MeshStandardMaterial({
    map: create1UEEntranceDiamondTileTexture(),
    roughness: 0.30,
    metalness: 0.05
  });
  const tactileBeigeMat = new THREE.MeshStandardMaterial({ color: '#cbb896', roughness: 0.54, metalness: 0.04 });
  const louverSilverBlueMat = new THREE.MeshStandardMaterial({ color: '#8fb2cc', roughness: 0.30, metalness: 0.62 });
  const trussBlueMat = new THREE.MeshStandardMaterial({ color: '#3b6f9c', roughness: 0.38, metalness: 0.54 });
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

    // Surgically open the base 1UE GF West curtain wall (x=-187.8/-187.1) across the MRT concourse portal
    // and restore flanking daylight curtain panels outside z=-6.25..+6.25 so PSDs & wall art are 100% unobstructed!
    if (ctx.architecture && ctx.architecture.root) {
      pruneArchBoxes(THREE, ctx.architecture.root, [
        { minX: -188.0, maxX: -186.9, minY: GF_Y - 0.05, maxY: GF_Y + 6.05, minZ: -23.5, maxZ: 23.5 }
      ]);
    }
    const ueDaylightFlankMat = new THREE.MeshBasicMaterial({ color: '#dceefb', side: THREE.DoubleSide });
    for (const flankSign of [-1, 1]) {
      const fz = flankSign * 14.625;
      addMesh(new THREE.PlaneGeometry(16.75, 6.0), ueDaylightFlankMat, -187.8, GF_Y + 3.0, fz, 0, Math.PI * 0.5, 0);
      addMesh(new THREE.PlaneGeometry(16.75, 6.0), clearSlidingGlassMat, -187.1, GF_Y + 3.0, fz, 0, Math.PI * 0.5, 0);
      for (const my of [GF_Y + 1.85, GF_Y + 3.65, GF_Y + 5.88]) {
        addMesh(new THREE.BoxGeometry(0.20, 0.11, 16.75), steelDarkMat, -187.1, my, fz);
      }
      for (let mz = 9; mz <= 21; mz += 3) {
        addMesh(new THREE.BoxGeometry(0.20, 6.0, 0.11), steelDarkMat, -187.1, GF_Y + 3.0, flankSign * mz);
      }
    }

    // A1. Flush-Level MRT-to-1UE GF Entrance Threshold (no steps, wide frameless automatic sliding glass doors)
    // Cream ceramic tiles with scattered red/ochre/blue diamond inlays (strictly GF_Y + 0.008, below Reflector +0.022)
    addMesh(new THREE.BoxGeometry(3.1, 0.012, 6.4), entranceDiamondTileMat, -181.8, GF_Y + 0.006, 0);
    // Flush brushed-stainless threshold transition strip bridging mall floor to dark MRT stone floor
    addMesh(new THREE.BoxGeometry(0.22, 0.030, 6.2), brushedSteelMat, -183.35, GF_Y + 0.015, 0);

    // Dark linear slatted ceiling over 1UE entrance vestibule (x = -183.35..-180.35)
    addMesh(new THREE.BoxGeometry(3.1, 0.14, 6.6), steelDarkMat, -181.8, GF_Y + 4.86, 0);
    const slatGeo = new THREE.BoxGeometry(0.10, 0.18, 6.4);
    for (let sx = -180.45; sx >= -183.2; sx -= 0.34) {
      addMesh(slatGeo, bronzeArchMat, sx, GF_Y + 4.68, 0);
    }
    for (const lz of [-1.6, 1.6]) {
      addMesh(new THREE.BoxGeometry(2.7, 0.05, 0.10), warmLedMat, -181.8, GF_Y + 4.58, lz);
    }

    // Sleek dark-framed entrance jambs flanking the flush threshold (zero circulation obstruction)
    for (const wz of [-3.18, 3.18]) {
      addMesh(new THREE.BoxGeometry(2.85, 4.9, 0.24), limestoneMat, -181.95, GF_Y + 2.45, wz);
      addMesh(new THREE.BoxGeometry(2.88, 0.14, 0.28), brushedSteelMat, -181.95, GF_Y + 0.07, wz);
    }

    // Wide Frameless Automatic Sliding Glass Doors at x = -183.35 (flush at GF_Y = 6.0)
    addMesh(new THREE.BoxGeometry(0.24, 0.34, 6.3), steelDarkMat, -183.35, GF_Y + 2.94, 0); // Anodized sensor header
    addMesh(new THREE.BoxGeometry(0.28, 0.09, 0.42), brushedSteelMat, -183.35, GF_Y + 2.94, 0); // Motion sensor pod
    // Glazed upper transom with slim dark mullions
    addMesh(new THREE.BoxGeometry(0.05, 1.56, 6.1), clearSlidingGlassMat, -183.35, GF_Y + 3.88, 0);
    for (const dz of [-3.05, -1.52, 1.52, 3.05]) {
      addMesh(new THREE.BoxGeometry(0.08, 1.56, 0.08), steelDarkMat, -183.35, GF_Y + 3.88, dz);
    }
    // Outer fixed frameless glass sidelights + parted automatic sliding leaves (clear central walk path!)
    for (const leafZ of [-2.38, 2.38]) {
      addMesh(new THREE.BoxGeometry(0.04, 2.74, 1.32), clearSlidingGlassMat, -183.35, GF_Y + 1.37, leafZ);
      addMesh(new THREE.BoxGeometry(0.06, 0.09, 1.32), brushedSteelMat, -183.35, GF_Y + 0.045, leafZ);
      addMesh(new THREE.BoxGeometry(0.048, 0.07, 1.30), frostedStripeMat, -183.35, GF_Y + 1.46, leafZ);
      addMesh(new THREE.BoxGeometry(0.048, 0.07, 1.30), frostedStripeMat, -183.35, GF_Y + 0.96, leafZ);
    }
    for (const slideZ of [-1.42, 1.42]) {
      addMesh(new THREE.BoxGeometry(0.04, 2.74, 0.68), clearSlidingGlassMat, -183.42, GF_Y + 1.37, slideZ);
      addMesh(new THREE.BoxGeometry(0.06, 0.08, 0.68), brushedSteelMat, -183.42, GF_Y + 0.04, slideZ);
      addMesh(new THREE.BoxGeometry(0.048, 0.07, 0.66), frostedStripeMat, -183.42, GF_Y + 1.46, slideZ);
    }

    // Deep 3D MRT Bandar Utama Station Concourse Diorama behind sliding doors (x = -183.4..-194.2, z = -6.2..+6.2)
    // Glossy dark striped stone / charcoal porcelain floor raised cleanly above 1UE mall slab & GF_Y+0.022 Reflector!
    addMesh(new THREE.BoxGeometry(10.8, 0.26, 12.6), mrtStripedFloorMat, -188.8, GF_Y - 0.102, 0); // top at GF_Y + 0.028
    addMesh(new THREE.BoxGeometry(7.6, 0.012, 0.34), tactileBeigeMat, -187.3, GF_Y + 0.028, 0); // top at GF_Y + 0.034

    // Glossy sky-blue/cyan ACP wall cladding (#3898c8) along escalator voids + glass balustrades
    const mrtColGeo = new THREE.CylinderGeometry(0.34, 0.34, 4.8, 12);
    const mrtColBaseGeo = new THREE.CylinderGeometry(0.38, 0.38, 0.16, 12);
    const mrtColWrapGeo = new THREE.CylinderGeometry(0.36, 0.36, 2.25, 12, 1, true);
    for (const side of [-1, 1]) {
      addMesh(new THREE.BoxGeometry(10.8, 4.9, 0.24), mrtSkyBlueAcpMat, -188.8, GF_Y + 2.45, side * 6.18);
      addMesh(new THREE.BoxGeometry(10.8, 0.14, 0.28), brushedSteelMat, -188.8, GF_Y + 0.098, side * 6.14);
      // Glass balustrades with brushed-steel top handrail & base shoe flanking escalator void
      addMesh(new THREE.BoxGeometry(7.6, 1.06, 0.05), clearSlidingGlassMat, -187.4, GF_Y + 0.60, side * 4.75);
      addMesh(new THREE.BoxGeometry(7.65, 0.07, 0.09), brushedSteelMat, -187.4, GF_Y + 1.16, side * 4.75);
      addMesh(new THREE.BoxGeometry(7.65, 0.10, 0.10), steelDarkMat, -187.4, GF_Y + 0.078, side * 4.75);

      // Black cylindrical columns with illuminated skincare ad wraps (in front of PSDs at x=-191.4)
      for (const px of [-185.2, -188.2, -190.6]) {
        addMesh(mrtColGeo, mrtColumnBlackMat, px, GF_Y + 2.42, side * 3.85);
        addMesh(mrtColBaseGeo, brushedSteelMat, px, GF_Y + 0.108, side * 3.85);
        addMesh(mrtColWrapGeo, mrtColAdMat, px, GF_Y + 2.15, side * 3.85, 0, side > 0 ? 0 : Math.PI, 0);
      }
    }

    // Freestanding silver-framed '1 Utama / 1 FIRST AVE / IBM / KPMG <-' directional sign stand (exact 5:8 aspect ratio!)
    const dirStandTex = createSkywalkDirectionalStandTexture();
    const dirStandMat = new THREE.MeshStandardMaterial({
      map: dirStandTex,
      emissive: '#ffffff',
      emissiveMap: dirStandTex,
      emissiveIntensity: 0.28,
      roughness: 0.28,
      metalness: 0.12
    });
    addMesh(new THREE.BoxGeometry(0.36, 0.08, 0.94), brushedSteelMat, -184.35, GF_Y + 0.068, -2.55);
    addMesh(new THREE.BoxGeometry(0.10, 1.84, 0.88), silverAluminumMat, -184.35, GF_Y + 1.02, -2.55);
    addMesh(new THREE.PlaneGeometry(0.80, 1.28), dirStandMat, -184.29, GF_Y + 1.24, -2.55, 0, Math.PI * 0.5, 0);
    addMesh(new THREE.PlaneGeometry(0.80, 1.28), dirStandMat, -184.41, GF_Y + 1.24, -2.55, 0, -Math.PI * 0.5, 0);

    // Angled silver-aluminum slatted ceiling with continuous cool-white LED tubes
    addMesh(new THREE.BoxGeometry(10.8, 0.18, 12.6), steelDarkMat, -188.8, GF_Y + 4.86, 0);
    for (let sx = -183.8; sx >= -193.8; sx -= 0.72) {
      addMesh(new THREE.BoxGeometry(0.14, 0.20, 12.0), silverAluminumMat, sx, GF_Y + 4.56, 0, 0, 0, 0.18);
    }
    for (const tz of [-2.2, 0, 2.2]) {
      addMesh(new THREE.BoxGeometry(10.0, 0.07, 0.10), coolLedTubeMat, -188.8, GF_Y + 4.38, tz);
    }

    // Hanging blue LCD Train Arrival Board (Platform 1 KAJANG / Platform 2 KWASA DAMANSARA — exact 4:1!)
    const lcdTex = createMrtArrivalLcdTexture();
    const lcdMat = new THREE.MeshStandardMaterial({
      map: lcdTex,
      emissive: '#ffffff',
      emissiveMap: lcdTex,
      emissiveIntensity: 0.75,
      roughness: 0.18
    });
    addMesh(new THREE.BoxGeometry(0.14, 0.90, 3.32), steelDarkMat, -186.2, GF_Y + 3.28, 0);
    addMesh(new THREE.PlaneGeometry(3.20, 0.80), lcdMat, -186.12, GF_Y + 3.28, 0, 0, Math.PI * 0.5, 0);
    for (const rz of [-1.25, 1.25]) {
      addMesh(new THREE.CylinderGeometry(0.02, 0.02, 0.98, 6), brushedSteelMat, -186.2, GF_Y + 4.20, rz);
    }

    // Bilingual MRT Wayfinding Header inside vestibule (exact 4:1!)
    const wfTex = createMrtWayfindingSignTexture();
    const wfMat = new THREE.MeshStandardMaterial({
      map: wfTex,
      emissive: '#ffffff',
      emissiveMap: wfTex,
      emissiveIntensity: 0.42,
      roughness: 0.3
    });
    addMesh(new THREE.BoxGeometry(0.12, 0.68, 2.52), steelDarkMat, -184.25, GF_Y + 3.52, 0);
    addMesh(new THREE.PlaneGeometry(2.40, 0.60), wfMat, -184.18, GF_Y + 3.52, 0, 0, Math.PI * 0.5, 0);

    // 4 Stainless Automatic MRT Fare Gates inside concourse on dark striped stone floor
    for (const fz of [-2.4, -0.8, 0.8, 2.4]) {
      addMesh(new THREE.BoxGeometry(1.35, 1.02, 0.24), brushedSteelMat, -187.4, GF_Y + 0.538, fz);
      addMesh(new THREE.BoxGeometry(0.14, 0.14, 0.14), keluarGreenMat, -186.72, GF_Y + 0.948, fz);
    }

    // Platform Screen Doors (PSD) at x=-191.4 with 2.8m trackway depth behind them & exact 8:1 Kajang Line route header
    const psdHeaderTex = createMrtPsdHeaderTexture();
    const psdHeaderMat = new THREE.MeshStandardMaterial({
      map: psdHeaderTex,
      emissive: '#ffffff',
      emissiveMap: psdHeaderTex,
      emissiveIntensity: 0.45,
      roughness: 0.26
    });
    addMesh(new THREE.BoxGeometry(0.20, 0.54, 11.4), steelDarkMat, -191.4, GF_Y + 2.48, 0);
    addMesh(new THREE.BoxGeometry(0.22, 0.06, 11.4), keluarGreenMat, -191.38, GF_Y + 2.24, 0);
    addMesh(new THREE.PlaneGeometry(3.84, 0.48), psdHeaderMat, -191.29, GF_Y + 2.48, 0, 0, Math.PI * 0.5, 0);
    addMesh(new THREE.BoxGeometry(0.06, 2.20, 11.2), clearSlidingGlassMat, -191.4, GF_Y + 1.13, 0);
    for (let pz = -5.4; pz <= 5.4; pz += 1.8) {
      addMesh(new THREE.BoxGeometry(0.10, 2.24, 0.08), steelDarkMat, -191.4, GF_Y + 1.15, pz);
    }
    for (const pz of [-2.7, 0, 2.7]) {
      addMesh(new THREE.BoxGeometry(0.08, 0.06, 0.52), keluarGreenMat, -191.30, GF_Y + 2.24, pz);
    }

    // Deep recessed trackway backdrop wall (x = -194.25, 2.85m behind PSDs — zero visual collision with PSD mullions!)
    addMesh(new THREE.BoxGeometry(0.28, 4.95, 12.6), mrtSkyBlueAcpMat, -194.25, GF_Y + 2.48, 0);
    addMesh(new THREE.BoxGeometry(0.18, 2.25, 12.2), concreteDarkMat, -194.12, GF_Y + 1.15, 0);
    addMesh(new THREE.BoxGeometry(0.14, 0.12, 12.0), coolLedTubeMat, -194.08, GF_Y + 2.34, 0);

    // BANDAR UTAMA STATION striped geometric wall art (exact 2:1!) cleanly separated from PSDs:
    // 1) Upper concourse frieze above PSD header (y = GF_Y + 3.62, cleanly above PSD top GF_Y + 2.75)
    // 2) Prominent North & South side concourse feature walls (z = ±6.02, facing inward)
    const mrtArtTex = createMrtStationWallArtTexture();
    const mrtArtMat = new THREE.MeshStandardMaterial({
      map: mrtArtTex,
      emissive: '#ffffff',
      emissiveMap: mrtArtTex,
      emissiveIntensity: 0.34,
      roughness: 0.38
    });
    addMesh(new THREE.BoxGeometry(0.12, 1.72, 3.36), steelDarkMat, -194.12, GF_Y + 3.62, 0);
    addMesh(new THREE.PlaneGeometry(3.2, 1.6), mrtArtMat, -194.05, GF_Y + 3.62, 0, 0, Math.PI * 0.5, 0);
    for (const side of [-1, 1]) {
      addMesh(new THREE.BoxGeometry(5.36, 2.74, 0.10), steelDarkMat, -188.6, GF_Y + 2.52, side * 6.06);
      addMesh(new THREE.PlaneGeometry(5.2, 2.6), mrtArtMat, -188.6, GF_Y + 2.52, side * 6.00, 0, side > 0 ? Math.PI : 0, 0);
    }

    // Dual illuminated green KELUAR exit signs (exact 4:1!) & flanking Orange-Gold Welcome Murals (exact 2:1!) on 1UE side
    const keluarTex = createKeluarExitSignTexture();
    const keluarSignMat = new THREE.MeshStandardMaterial({
      map: keluarTex,
      emissive: '#ffffff',
      emissiveMap: keluarTex,
      emissiveIntensity: 0.65,
      roughness: 0.25
    });
    for (const kz of [-2.15, 2.15]) {
      addMesh(new THREE.BoxGeometry(0.14, 0.36, 1.20), steelDarkMat, -182.85, GF_Y + 4.46, kz);
      addMesh(new THREE.PlaneGeometry(1.12, 0.28), keluarSignMat, -182.77, GF_Y + 4.46, kz, 0, Math.PI * 0.5, 0);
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
      addMesh(new THREE.BoxGeometry(0.14, 3.3, 6.4), steelDarkMat, -182.85, GF_Y + 2.35, wz);
      addMesh(new THREE.PlaneGeometry(6.2, 3.1), welcomeMat, -182.77, GF_Y + 2.35, wz, 0, Math.PI * 0.5, 0);
    }

    // A2. Exterior Covered MRT Skywalk Stub strictly WEST of station concourse (x=-194.4..-198.4, zero interior clipping!)
    // Full-height horizontal silver-blue metallic exterior sun-shading louvers + diagonal blue truss bracing
    const skyStart = new THREE.Vector3(-194.4, GF_Y, 0);
    const skyEnd = new THREE.Vector3(-198.4, GF_Y, 0);
    const skyMid = skyStart.clone().add(skyEnd).multiplyScalar(0.5);
    const skyLen = skyStart.distanceTo(skyEnd);
    const skyYaw = Math.atan2(skyEnd.x - skyStart.x, skyEnd.z - skyStart.z);
    const skyG = new THREE.Group();
    skyG.position.copy(skyMid);
    skyG.rotation.y = skyYaw;
    group.add(skyG);

    addMesh(new THREE.BoxGeometry(6.6, 0.42, skyLen), concreteLightMat, 0, -0.21, 0, 0, 0, 0, 1, 1, 1, skyG);
    const louverBladeGeo = new THREE.BoxGeometry(0.16, 0.08, skyLen);
    const diagTrussGeo = new THREE.BoxGeometry(0.12, 4.4, 0.14);
    for (const sx of [-3.18, 3.18]) {
      // Interior glass balustrade + stainless top rail
      addMesh(new THREE.BoxGeometry(0.08, 1.25, skyLen), clearSlidingGlassMat, sx * 0.92, 0.65, 0, 0, 0, 0, 1, 1, 1, skyG);
      addMesh(new THREE.BoxGeometry(0.10, 0.08, skyLen), brushedSteelMat, sx * 0.92, 1.32, 0, 0, 0, 0, 1, 1, 1, skyG);
      // Full-height horizontal silver-blue metallic sun-shading louvers
      for (let ly = 0.45; ly <= 4.05; ly += 0.36) {
        addMesh(louverBladeGeo, louverSilverBlueMat, sx, ly, 0, 0, 0, sx < 0 ? 0.28 : -0.28, 1, 1, 1, skyG);
      }
      // Diagonal blue steel truss bracing behind louvers
      addMesh(diagTrussGeo, trussBlueMat, sx * 0.97, 2.25, -0.75, 0.56, 0, 0, 1, 1, 1, skyG);
      addMesh(diagTrussGeo, trussBlueMat, sx * 0.97, 2.25, 0.75, -0.56, 0, 0, 1, 1, 1, skyG);
      addMesh(new THREE.BoxGeometry(0.16, 4.35, 0.16), trussBlueMat, sx * 0.97, 2.18, 0, 0, 0, 0, 1, 1, 1, skyG);
    }
    const roofArc = new THREE.CylinderGeometry(3.4, 3.4, skyLen, 12, 1, true, -Math.PI * 0.5, Math.PI);
    addMesh(roofArc, polycarbCanopyMat, 0, 4.35, 0, Math.PI * 0.5, 0, 0, 1, 1, 0.36, skyG);

    // A3. MRT Kajang Line Elevated Viaduct Upgrade along z = 58 (starts east of x=-168 so POV-01 stays unobstructed!)
    const pierShaftGeo = new THREE.BoxGeometry(2.1, 11.4, 2.2);
    const pierArmGeo = new THREE.BoxGeometry(1.8, 3.6, 1.4);
    const pierCapGeo = new THREE.BoxGeometry(2.6, 1.1, 7.2);
    for (let px = -164; px <= 200; px += 28) {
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
      addMesh(new THREE.BoxGeometry(375, 2.1, 0.24), acousticBarrierMat, 17.5, 9.8, bz);
      addMesh(new THREE.BoxGeometry(375, 0.35, 0.28), concreteLightMat, 17.5, 8.65, bz);
    }

    // A4. MRT Bandar Utama (KG09) Elevated Station Structure (relocated to x=-258, z=88 — strictly outside POV-01 frustum & behind POV-02!)
    const stX = -258;
    const stZ = 88;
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
      addMesh(new THREE.CylinderGeometry(0.14, 0.16, 0.96, 12), bronzeArchMat, bx, GF_Y + 0.48, 23.18);
      addMesh(new THREE.CylinderGeometry(0.11, 0.11, 0.18, 12), warmLedMat, bx, GF_Y + 0.86, 23.18);
    }
    // Valet Concierge Desk (clear of POV-26 F&B column at x=75.60, plaques visible from BOTH interior & exterior!)
    const deskX = vx - 2.95;
    addMesh(new THREE.BoxGeometry(1.15, 1.08, 0.62), bronzeArchMat, deskX, GF_Y + 0.54, 23.22);
    addMesh(new THREE.BoxGeometry(1.22, 0.08, 0.68), brassGoldMat, deskX, GF_Y + 1.10, 23.22);
    const valetDeskTex = createOutdoorSignTexture('VALET PARKING', 'LUXE G CONCIERGE', '#1c1814', '#f8fafc', '#d4af37');
    const valetDeskMat = new THREE.MeshStandardMaterial({
      map: valetDeskTex,
      emissive: '#ffffff',
      emissiveMap: valetDeskTex,
      emissiveIntensity: 0.28,
      roughness: 0.30,
      metalness: 0.20
    });
    addMesh(new THREE.PlaneGeometry(1.00, 0.25), valetDeskMat, deskX, GF_Y + 0.72, 22.89, 0, Math.PI, 0);
    addMesh(new THREE.PlaneGeometry(1.00, 0.25), valetDeskMat, deskX, GF_Y + 0.72, 23.55);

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
    // Framed monument fascia sign cabinet cleanly seated atop canopy parapet & proud of brass trim (exact 4:1!)
    const valetSignTex = createOutdoorSignTexture('1 UTAMA  •  LUXE G', 'MAIN ENTRANCE  •  VALET PARKING  •  CENTRAL PARK', '#1c1814', '#ffffff', '#d4af37');
    const valetSignMat = new THREE.MeshStandardMaterial({ map: valetSignTex, emissive: '#ffffff', emissiveMap: valetSignTex, emissiveIntensity: 0.34, roughness: 0.28 });
    addMesh(new THREE.BoxGeometry(10.8, 2.9, 0.44), bronzeArchMat, vx, 12.65, 40.38);
    addMesh(new THREE.BoxGeometry(11.0, 0.14, 0.52), brassGoldMat, vx, 14.12, 40.38);
    addMesh(new THREE.BoxGeometry(11.0, 0.14, 0.52), brassGoldMat, vx, 11.18, 40.38);
    addMesh(new THREE.PlaneGeometry(10.4, 2.6), valetSignMat, vx, 12.65, 40.62);

    // Interlocking cobblestone drop-off pavers + architectural bronze/LED valet bollards
    const cobbleMat = new THREE.MeshStandardMaterial({ map: createCobblestonePaverTexture(), roughness: 0.78, metalness: 0.04 });
    addMesh(new THREE.BoxGeometry(42.0, 0.24, 18.0), cobbleMat, vx, -6.38, 36.5);
    addMesh(new THREE.BoxGeometry(40.0, 0.14, 11.0), concreteDarkMat, vx, -6.22, 37.5);
    const valetBollardBodyGeo = new THREE.CylinderGeometry(0.09, 0.11, 0.86, 8);
    const valetBollardGlowGeo = new THREE.CylinderGeometry(0.095, 0.095, 0.10, 8);
    for (let bx = vx - 14.0; bx <= vx + 14.0; bx += 3.5) {
      addMesh(valetBollardBodyGeo, bronzeArchMat, bx, -5.82, 31.4);
      addMesh(valetBollardGlowGeo, warmLedMat, bx, -5.48, 31.4);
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
    // Strictly split around Promenade Bridge (x=-26.85, z=-11..+11), 1UE <-> Old Wing (x=-128.25, z=-24.4..+24.4),
    // AND recessed to low podium height across POV-02 (x=-128.3..-84.0, y<=11.6) so full-height cladding clears POV-02 right edge!
    const owH = 36.8;
    const owMidY = -6.5 + owH * 0.5;
    addMesh(new THREE.BoxGeometry(57.3, owH, 0.24), oldWingExtMat, -55.35, owMidY, 26.85);
    addMesh(new THREE.BoxGeometry(44.3, 18.1, 0.24), oldWingExtMat, -106.15, 2.55, 26.85);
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
    // POV-02 GROUNDED COBBLESTONE DROP-OFF APRON ONLY
    // (Purged legacy Phase-2 tower, red emblem, 4-tier stack, parapet, canopies,
    //  maroon parking totem & light pole per #240 so pov-02-hero.js owns them cleanly!)
    // ========================================================================
    {
      const dropY = 5.85;
      // Grounded GF Old Wing South Drop-Off cobblestone deck apron (z=26.9..56.0)
      addMesh(new THREE.BoxGeometry(58.0, 0.36, 29.0), cobbleMat, -118.0, dropY - 0.18, 41.4);
      addMesh(new THREE.BoxGeometry(58.0, 12.2, 0.6), concreteMidMat, -118.0, -0.35, 55.6);
    }

    // (Removed striped rotunda cylinder at (-145.0, 30.8) that clipped the far-left edge of POV-02!)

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
    // South wall steps down cleanly east of x=-143 so upper-left sky of POV-02 stays open!
    const ueH = 36.5;
    const ueMidY = -6.5 + ueH * 0.5;
    addMesh(new THREE.BoxGeometry(44.8, ueH, 0.24), ueExtMat, -165.4, ueMidY, 24.85);
    addMesh(new THREE.BoxGeometry(14.8, 20.0, 0.24), ueExtMat, -135.6, 3.5, 24.85);
    // West wall (x=-188.05): FULLY SEALED except the exact MRT concourse portal opening (z=-6.15..+6.15, y=6.0..11.2)!
    // Lower base (y=-6.5..6.0), upper floors (y=11.2..30.0), and solid GF flanking panels (z=-24.85..-6.15 & z=+6.15..+24.85)!
    addMesh(new THREE.BoxGeometry(0.28, 12.5, 49.8), ueExtMat, -188.05, -0.25, 0);
    addMesh(new THREE.BoxGeometry(0.28, 18.8, 49.8), ueExtMat, -188.05, 20.6, 0);
    addMesh(new THREE.BoxGeometry(0.28, 5.25, 18.7), ueExtMat, -188.05, 8.625, -15.5);
    addMesh(new THREE.BoxGeometry(0.28, 5.25, 18.7), ueExtMat, -188.05, 8.625, 15.5);
    // Hollow 4-sided dark-steel architectural portal frame around MRT concourse opening (unobstructed!)
    addMesh(new THREE.BoxGeometry(0.85, 0.42, 12.8), steelDarkMat, -188.35, 11.08, 0); // Top lintel
    addMesh(new THREE.BoxGeometry(0.85, 0.28, 12.8), steelDarkMat, -188.35, 5.86, 0);  // Bottom sill
    addMesh(new THREE.BoxGeometry(0.85, 5.4, 0.36), steelDarkMat, -188.35, 8.55, -6.22); // North jamb
    addMesh(new THREE.BoxGeometry(0.85, 5.4, 0.36), steelDarkMat, -188.35, 8.55, 6.22);  // South jamb
    // Sealed flat architectural concrete roof slab capping 1UE at y=30.05
    addMesh(new THREE.BoxGeometry(60.0, 0.45, 50.0), concreteMidMat, -158.0, 30.05, 0);
    // Sleek dark-bronze horizontal facade bands across 1UE West wall (y=10.6 split cleanly around MRT portal!)
    for (const wy of [4.2, 16.8, 23.0, 29.2]) {
      addMesh(new THREE.BoxGeometry(0.42, 0.48, 50.2), steelDarkMat, -188.25, wy, 0);
    }
    addMesh(new THREE.BoxGeometry(0.42, 0.48, 18.9), steelDarkMat, -188.25, 10.6, -15.65);
    addMesh(new THREE.BoxGeometry(0.42, 0.48, 18.9), steelDarkMat, -188.25, 10.6, 15.65);
    // North wall (z=-24.85): split cleanly around 3F SKYWALKER doorway (x=-171.8..-163.2, y=24..30) & 2F Saranghae Bridge (x=-148.5..-135.0, y=18..30)!
    addMesh(new THREE.BoxGeometry(16.0, ueH, 0.24), ueExtMat, -179.8, ueMidY, -24.85);
    addMesh(new THREE.BoxGeometry(8.6, 30.45, 0.24), ueExtMat, -167.5, 8.725, -24.85);
    addMesh(new THREE.BoxGeometry(14.7, ueH, 0.24), ueExtMat, -155.85, ueMidY, -24.85);
    addMesh(new THREE.BoxGeometry(13.5, 24.45, 0.24), ueExtMat, -141.75, 5.725, -24.85);
    addMesh(new THREE.BoxGeometry(6.8, ueH, 0.24), ueExtMat, -131.6, ueMidY, -24.85);

    const finGeo = new THREE.BoxGeometry(0.32, 22.0, 1.45);
    // Clamped to fx <= -146 per #240 so easternmost 3 bronze fins never poke into POV-02 upper-left!
    for (let fx = -184; fx <= -146; fx += 4.2) {
      addMesh(finGeo, finBronzeMat, fx, 16.5, 25.55, 0, 0, 0.16);
    }
    for (let fx = -184; fx <= -150; fx += 4.2) {
      if (fx >= -172.5 && fx <= -162.5) continue;
      addMesh(finGeo, finBronzeMat, fx, 16.5, -25.55, 0, 0, -0.16);
    }

    // (Purged legacy Phase-2 POV-01 props — old nwPylonG, boxy viaG + pov01MrtTrain, monG, sbG,
    //  boxy cars, Play-Doh verge trees & roads — per #243 Option B while keeping real 1UE West wall intact
    //  so pov-01-hero.js owns the complete AAA Lebuh Bandar Utama / MRT viaduct / 1UE pylon scene cleanly!)

    // (Deleted duplicated secondary South-West 1UE pylon at (-194.5, 28.5) that peeked behind the hero pylon in POV-01!)

    // C3. New Wing Warm Limestone & Bronze Ribbon-Glass Exterior Cladding
    // South wall: LG–3F (y=-6.5..29.8) stays at z=+27.85 (split around GF LUXE G Valet porte-cochere x=73.6..85.6, y=5.9..11.8);
    // 4F–5F Entertainment Zone (y=29.8..36.3) steps back cleanly to z=+30.85 behind 7m-deep EZ401 Wangsa Bowl / EZ402 / EZ502 / EZ503 rooms!
    const nwH = 42.8;
    const nwMidY = -6.5 + nwH * 0.5;
    const nwLowerH = 36.3; // y = -6.5 .. +29.8
    const nwLowerMidY = -6.5 + nwLowerH * 0.5;
    addMesh(new THREE.BoxGeometry(62.7, nwLowerH, 0.24), newWingExtMat, 42.25, nwLowerMidY, 27.85);
    addMesh(new THREE.BoxGeometry(92.1, nwLowerH, 0.24), newWingExtMat, 131.65, nwLowerMidY, 27.85);
    // LUXE G Valet Porte-Cochere exterior bay (x=73.6..85.6): clean warm limestone podium & upper spandrel
    // (replaces vertically compressed newWingExtMat UV repeat!) + illuminated bronze-mullioned glazed entrance portal
    addMesh(new THREE.BoxGeometry(12.0, 12.4, 0.28), limestoneMat, 79.6, -0.3, 27.85);
    for (const ty of [-5.8, -1.8, 2.2, 5.75]) {
      addMesh(new THREE.BoxGeometry(12.1, 0.16, 0.34), bronzeArchMat, 79.6, ty, 27.86);
    }
    addMesh(new THREE.BoxGeometry(12.0, 18.0, 0.28), limestoneMat, 79.6, 20.8, 27.85);
    for (const ry of [15.4, 22.8]) {
      addMesh(new THREE.BoxGeometry(11.6, 3.2, 0.12), tealGlassMat, 79.6, ry, 28.00);
      addMesh(new THREE.BoxGeometry(12.0, 0.22, 0.34), bronzeArchMat, 79.6, ry + 1.65, 27.90);
      addMesh(new THREE.BoxGeometry(12.0, 0.16, 0.34), brassGoldMat, 79.6, ry - 1.65, 27.90);
    }
    // Illuminated LUXE G Exterior Entrance Glazed Portal (z=27.64..27.94, eliminates pitch-black void y=5.9..11.8!)
    const luxeExtLobbyBackMat = new THREE.MeshStandardMaterial({
      color: '#efe5d2',
      emissive: '#f4dfbc',
      emissiveIntensity: 0.42,
      roughness: 0.45
    });
    addMesh(new THREE.BoxGeometry(11.9, 5.9, 0.12), luxeExtLobbyBackMat, 79.6, 8.85, 27.68);
    addMesh(new THREE.BoxGeometry(11.6, 5.6, 0.06), clearSlidingGlassMat, 79.6, 8.85, 27.88);
    addMesh(new THREE.BoxGeometry(12.1, 0.26, 0.36), bronzeArchMat, 79.6, 11.72, 27.86);
    addMesh(new THREE.BoxGeometry(11.8, 0.22, 0.28), bronzeArchMat, 79.6, 9.05, 27.88);
    addMesh(new THREE.BoxGeometry(11.6, 0.12, 0.08), frostedStripeMat, 79.6, 7.35, 27.92);
    for (const mx of [73.7, 76.0, 78.4, 80.8, 83.2, 85.5]) {
      addMesh(new THREE.BoxGeometry(0.16, 5.9, 0.30), bronzeArchMat, mx, 8.85, 27.88);
    }
    addMesh(new THREE.BoxGeometry(11.4, 0.10, 0.18), warmLedMat, 79.6, 11.54, 27.82);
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
    poolWaterMat.userData = { animated: true, noIntern: true };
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
      // Relocated 1 POWERHOUSE sign cleanly outside POV-01's right frustum & behind POV-02!
      { x: -258, y: 66.0, z: 96.0, w: 24, h: 4.2, title: '1 POWERHOUSE', sub: 'MRT BANDAR UTAMA INTEGRATED HUB', bg: '#18181b', fg: '#ffffff', ac: '#f59e0b' }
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
      const bMat = beaconRedMat.clone();
      bMat.userData = { animated: true, noIntern: true };
      const bm = new THREE.Mesh(beaconGeo, bMat);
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
    // Round-34 #696: Shifted wz=-0.5 -> -5.5 so glass railing is 5m+ clear of UR rainforest-garden-lift exit doors (z=0.0)!
    for (const wz of [-5.5, 8.5]) {
      addMesh(new THREE.BoxGeometry(0.08, 1.55, 2.6), tealGlassMat, 14.3, UR_Y + 0.78, wz);
      addMesh(new THREE.BoxGeometry(0.14, 0.08, 2.68), bronzeArchMat, 14.3, UR_Y + 1.56, wz);
    }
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
