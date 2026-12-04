import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { FLOORS, ESCALATOR_BANKS, ELEVATORS } from '../data/mallLayout.js';
import {
  createEscalatorStepTexture,
  createEscalatorStepNormalMap,
  createImaxEscalatorTexture,
  createEscalatorStandHereTexture
} from '../graphics/proceduralTextures.js';

function batchGroupLocal(group, excludeObjects = []) {
  const excluded = new Set(excludeObjects.filter(Boolean));
  group.updateWorldMatrix(true, true);
  const invGroupWorld = group.matrixWorld.clone().invert();
  const buckets = new Map();
  const meshesToRemove = [];

  function walk(node) {
    if (excluded.has(node) || node.userData?.noMerge || node.userData?.animated) return;
    if (
      node.isMesh &&
      !node.isInstancedMesh &&
      !node.isSkinnedMesh &&
      node.visible &&
      node.geometry &&
      node.geometry.attributes.position &&
      !Array.isArray(node.material) &&
      node.material &&
      !node.material.isShaderMaterial
    ) {
      let g = node.geometry.clone();
      if (g.index) g = g.toNonIndexed();
      const pos = g.attributes.position;
      if (pos && pos.count > 0) {
        let norm = g.attributes.normal;
        if (!norm) {
          g.computeVertexNormals();
          norm = g.attributes.normal;
        }
        let uv = g.attributes.uv;
        if (!uv) {
          uv = new THREE.BufferAttribute(new Float32Array(pos.count * 2), 2);
        }
        const cleanGeo = new THREE.BufferGeometry();
        cleanGeo.setAttribute('position', new THREE.BufferAttribute(pos.array.slice(), 3));
        cleanGeo.setAttribute('normal', new THREE.BufferAttribute(norm.array.slice(), 3));
        cleanGeo.setAttribute('uv', new THREE.BufferAttribute(uv.array.slice(), 2));
        g.dispose();

        const relMat = new THREE.Matrix4().multiplyMatrices(invGroupWorld, node.matrixWorld);
        cleanGeo.applyMatrix4(relMat);

        const key = `${node.material.uuid}_${node.receiveShadow ? 1 : 0}_${node.castShadow ? 1 : 0}_${node.renderOrder || 0}`;
        let b = buckets.get(key);
        if (!b) {
          b = {
            material: node.material,
            receiveShadow: node.receiveShadow,
            castShadow: node.castShadow,
            renderOrder: node.renderOrder || 0,
            geos: []
          };
          buckets.set(key, b);
        }
        b.geos.push(cleanGeo);
        meshesToRemove.push(node);
      } else {
        g.dispose();
      }
    }
    for (let i = 0; i < node.children.length; i++) {
      walk(node.children[i]);
    }
  }

  walk(group);

  for (const mesh of meshesToRemove) {
    if (mesh.parent) mesh.parent.remove(mesh);
  }

  // Prune empty non-excluded intermediate wrapper groups left behind after merging
  function pruneEmpty(node) {
    for (let i = node.children.length - 1; i >= 0; i--) {
      const ch = node.children[i];
      if (excluded.has(ch) || ch.userData?.noMerge || ch.userData?.animated) continue;
      if (ch.isGroup) {
        pruneEmpty(ch);
        if (ch.children.length === 0) node.remove(ch);
      }
    }
  }
  pruneEmpty(group);

  for (const b of buckets.values()) {
    if (b.geos.length === 0) continue;
    let mergedGeo = null;
    if (b.geos.length === 1) {
      mergedGeo = b.geos[0];
    } else {
      mergedGeo = mergeGeometries(b.geos, false);
      for (const g of b.geos) g.dispose();
    }
    if (!mergedGeo) continue;
    mergedGeo.computeBoundingSphere();
    const mergedMesh = new THREE.Mesh(mergedGeo, b.material);
    mergedMesh.receiveShadow = b.receiveShadow;
    mergedMesh.castShadow = b.castShadow;
    if (b.renderOrder) mergedMesh.renderOrder = b.renderOrder;
    group.add(mergedMesh);
  }
}

export function buildTraversalSystems(scene, interactables, onLiftArrived) {
  const root = new THREE.Group();
  root.name = 'TraversalSystems';
  scene.add(root);

  // ==========================================================================
  // 1. REAL 1 UTAMA HITACHI MOVING 3D STAIRCASE ESCALATORS (INSTANCED 3D STEPS!)
  // ==========================================================================
  const stepTex = createEscalatorStepTexture();
  stepTex.repeat.set(1, 1);
  const stepNorm = createEscalatorStepNormalMap();

  const stepMetalMat = new THREE.MeshStandardMaterial({
    color: '#edf2f7',
    map: stepTex,
    normalMap: stepNorm,
    normalScale: new THREE.Vector2(1.15, 1.15),
    roughness: 0.34,
    metalness: 0.68,
    envMapIntensity: 1.15
  });
  const stepYellowMat = new THREE.MeshStandardMaterial({
    color: '#facc15',
    roughness: 0.36,
    metalness: 0.14
  });
  const trussMat = new THREE.MeshStandardMaterial({
    color: '#cfd8e3',
    roughness: 0.22,
    metalness: 0.88,
    envMapIntensity: 1.35
  });
  const skirtDarkMat = new THREE.MeshStandardMaterial({
    color: '#252d3a',
    roughness: 0.32,
    metalness: 0.78,
    envMapIntensity: 1.05
  });
  const handrailBlackMat = new THREE.MeshStandardMaterial({
    color: '#161a22',
    roughness: 0.18,
    metalness: 0.28,
    envMapIntensity: 1.15
  });
  const handrailBurgundyMat = new THREE.MeshStandardMaterial({
    color: '#7c1d24',
    roughness: 0.22,
    metalness: 0.24,
    envMapIntensity: 1.05
  });
  const imaxBalTex = createImaxEscalatorTexture();
  const imaxBalMat = new THREE.MeshStandardMaterial({
    map: imaxBalTex,
    emissive: '#0284c7',
    emissiveIntensity: 0.18,
    roughness: 0.26,
    metalness: 0.16
  });
  const rfGreenEnamelMat = new THREE.MeshStandardMaterial({
    color: '#1b6338',
    emissive: '#0c361d',
    emissiveIntensity: 0.12,
    roughness: 0.24,
    metalness: 0.32,
    envMapIntensity: 1.12
  });
  const escGlassMat = new THREE.MeshPhysicalMaterial({
    color: '#d8f1ee',
    transparent: true,
    opacity: 0.34,
    roughness: 0.04,
    metalness: 0.12,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    envMapIntensity: 2.15,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const escGlassEdgeMat = new THREE.MeshStandardMaterial({ color: '#7cc7ba', roughness: 0.14, metalness: 0.55 });
  // Subtle warm champagne architectural skirt LEDs + dedicated warm-amber Promenade skirt LEDs
  const escSkirtLedMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.96, 0.84, 0.60) });
  const promAmberLedMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.08, 0.72, 0.24) });
  const greenBeaconMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.22, 1.15, 0.56) });
  const amberBeaconMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.15, 0.76, 0.22) });
  const combPlateMat = new THREE.MeshStandardMaterial({
    color: '#d8e1ec',
    map: stepTex,
    normalMap: stepNorm,
    normalScale: new THREE.Vector2(1.0, 1.0),
    roughness: 0.22,
    metalness: 0.90,
    envMapIntensity: 1.45
  });

  // Cached 512x128 Illuminated Warm-White Architectural Slatted Soffit for Oval & Highstreet Criss-Cross Escalators (POV-30, POV-31)
  const ovalWhiteSlatSoffitTex = (() => {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#f8f6f0';
    ctx.fillRect(0, 0, 512, 128);
    // Illuminated crisp horizontal diffuser slats & subtle architectural shadow reveals
    for (let y = 0; y < 128; y += 16) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, y + 2, 512, 10);
      ctx.fillStyle = '#cfd6df';
      ctx.fillRect(0, y + 12, 512, 4);
    }
    // Fine longitudinal seam ribs
    ctx.fillStyle = 'rgba(130, 144, 160, 0.28)';
    for (let x = 0; x < 512; x += 64) {
      ctx.fillRect(x, 0, 3, 128);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(4, 1);
    tex.anisotropy = 4;
    return tex;
  })();

  const tgvCrimsonLedMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.18, 0.14, 0.22) });
  const ovalSoffitGlowMat = new THREE.MeshStandardMaterial({
    color: '#f5f2eb',
    map: ovalWhiteSlatSoffitTex,
    emissive: '#fff4e0',
    emissiveIntensity: 0.68,
    roughness: 0.28,
    metalness: 0.06
  });
  const ovalWhiteCladMat = new THREE.MeshStandardMaterial({
    color: '#edeae3',
    roughness: 0.26,
    metalness: 0.10,
    envMapIntensity: 0.88
  });
  const ovalFramelessGlassMat = new THREE.MeshPhysicalMaterial({
    color: '#eaf6f8',
    transparent: true,
    opacity: 0.20,
    roughness: 0.03,
    metalness: 0.08,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    envMapIntensity: 1.95,
    side: THREE.DoubleSide,
    depthWrite: false
  });

  // Cached 256x256 Circular "STAND HERE" Footprint Decal for Escalator Comb Landing Plates (#099)
  const standHereTex = createEscalatorStandHereTexture();
  const standHereMat = new THREE.MeshStandardMaterial({
    map: standHereTex,
    alphaTest: 0.15,
    roughness: 0.48,
    metalness: 0.05,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2
  });

  const STEPS_PER_BANK = 34;
  const totalStepCount = ESCALATOR_BANKS.length * STEPS_PER_BANK;
  // Physical 3D Horizontal Grooved Brushed-Aluminum Stair Tread + Vertical Riser Block (1 InstancedMesh draw call!)
  const stepGeo = new THREE.BoxGeometry(0.42, 0.24, 1.18);
  const instSteps = new THREE.InstancedMesh(stepGeo, stepMetalMat, totalStepCount);
  instSteps.frustumCulled = false;
  instSteps.userData.noMerge = true;
  root.add(instSteps);

  // Slim 4.2cm Front Yellow Safety Nosing Lip ONLY (exposes full brushed ribbed aluminum treads — ZERO Playmobil solid yellow steps!)
  const stepTrimGeo = new THREE.BoxGeometry(0.044, 0.022, 1.19);
  const instStepTrims = new THREE.InstancedMesh(stepTrimGeo, stepYellowMat, totalStepCount);
  instStepTrims.frustumCulled = false;
  instStepTrims.userData.noMerge = true;
  root.add(instStepTrims);

  // Cached 512x128 Brushed Satin-Silver Architectural Escalator Underside & Truss Cladding (replaces pitch-black #000 undersides across 1UE, Old Wing & Promenade — ROAM-03/11/12!)
  const satinCladSoffitTex = (() => {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 128;
    const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 0, 128);
    g.addColorStop(0.0, '#d8dde3');
    g.addColorStop(0.5, '#e4e7ec');
    g.addColorStop(1.0, '#cfd5dd');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 128);
    // Crisp architectural transverse brushed-aluminum cladding panel seams & subtle bevel highlights
    for (let x = 0; x < 512; x += 64) {
      ctx.fillStyle = 'rgba(72, 82, 96, 0.36)';
      ctx.fillRect(x, 0, 2, 128);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.42)';
      ctx.fillRect(x + 2, 0, 2, 128);
    }
    // Fine lengthwise satin metal brush grain + outer fascia edge lines
    ctx.fillStyle = 'rgba(90, 100, 115, 0.22)';
    ctx.fillRect(0, 8, 512, 2);
    ctx.fillRect(0, 118, 512, 2);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3, 1);
    tex.anisotropy = 4;
    return tex;
  })();

  // Shared themed escalator truss & well-soffit materials hoisted outside loop so each zone batches into ~10 draw calls!
  const gunmetalTrussMat = new THREE.MeshStandardMaterial({
    color: '#dce2e8',
    map: satinCladSoffitTex,
    emissive: '#e8e4dc',
    emissiveIntensity: 0.16,
    roughness: 0.32,
    metalness: 0.56,
    envMapIntensity: 1.18
  });
  // Dedicated reflective brushed stainless-steel cladding for Promenade escalators (POV-21!)
  const promStainlessTrussMat = new THREE.MeshStandardMaterial({
    color: '#d4dce6',
    map: satinCladSoffitTex,
    emissive: '#b4c0ce',
    emissiveIntensity: 0.09,
    roughness: 0.20,
    metalness: 0.88,
    envMapIntensity: 1.55
  });
  const tgvTrussMat = new THREE.MeshStandardMaterial({
    color: '#4e1f26',
    emissive: '#2c1014',
    emissiveIntensity: 0.14,
    roughness: 0.34,
    metalness: 0.42
  });
  const ovalLedTrussMat = new THREE.MeshStandardMaterial({
    color: '#f2f4f7',
    map: ovalWhiteSlatSoffitTex,
    emissive: '#fff6e5',
    emissiveIntensity: 0.28,
    roughness: 0.32,
    metalness: 0.18,
    envMapIntensity: 0.90
  });
  const wellSoffitMat = new THREE.MeshStandardMaterial({ color: '#f0ece4', roughness: 0.42, metalness: 0.05 });

  // Per-(wing, wing-cluster) zone groups for open atria (collapses stacked multi-floor banks into 1 batch per atrium!)
  // and per-(wing, cluster, floor) for enclosed 1UE escalators!
  const escZoneMap = new Map();
  const escZoneGroups = [];
  function getEscZone(bank, cx) {
    const cluster = Math.round(cx / 28);
    const isOval = bank.wing === 'oval' || bank.wing === 'oval-rim';
    const isOpenAtrium = isOval || bank.wing === 'rainforest' || bank.wing === 'old' || bank.wing === 'promenade';
    const key = isOpenAtrium ? `${bank.wing}_${cluster}` : `${bank.wing}_${cluster}_${bank.lowerFloor}`;
    let zObj = escZoneMap.get(key);
    if (!zObj) {
      const grp = new THREE.Group();
      grp.name = `EscZone_${key}`;
      root.add(grp);
      zObj = {
        group: grp,
        wing: bank.wing,
        minFloor: bank.lowerFloor,
        maxFloor: bank.upperFloor,
        cx,
        isOval,
        isOpenAtrium
      };
      escZoneMap.set(key, zObj);
      escZoneGroups.push(zObj);
    } else {
      zObj.minFloor = Math.min(zObj.minFloor, bank.lowerFloor);
      zObj.maxFloor = Math.max(zObj.maxFloor, bank.upperFloor);
    }
    return zObj;
  }

  const escalatorData = [];
  const stepDummy = new THREE.Object3D();

  for (let bIdx = 0; bIdx < ESCALATOR_BANKS.length; bIdx++) {
    const bank = ESCALATOR_BANKS[bIdx];
    const y0 = FLOORS[bank.lowerFloor].y;
    const y1 = FLOORS[bank.upperFloor].y;
    const dx = bank.xEnd - bank.xStart;
    const dy = y1 - y0;
    const length = Math.hypot(dx, dy);
    const angle = Math.atan2(dy, dx);
    const cx = (bank.xStart + bank.xEnd) * 0.5;
    const cy = (y0 + y1) * 0.5;
    const escZone = getEscZone(bank, cx);
    const zoneRoot = escZone.group;

    const g = new THREE.Group();
    g.position.set(cx, cy, bank.z);

    // Inclined sub-group (truss, glass balustrades & black moving handrail — NO smooth ramp hiding our 3D steps!)
    const incline = new THREE.Group();
    incline.rotation.z = angle;
    g.add(incline);

    // Properly orient incline for BOTH positive-dx and negative-dx crisscrossing escalators!
    const flipX = dx < 0;
    const dirSign = dx >= 0 ? 1 : -1;
    const absAngle = Math.atan2(dy, Math.abs(dx));
    const sinA = Math.sin(absAngle);
    const cosA = Math.cos(absAngle);
    incline.rotation.z = flipX ? Math.atan2(-dy, -dx) : angle;

    // Helper: position an inclined element at vertical height H above the step-line so its ends meet
    // (xStart, y0 + H) and (xEnd, y1 + H) with ZERO horizontal skew or diagonal overhang!
    const setInclinedPos = (mesh, H, zPos, xShift = 0) => {
      mesh.position.set(dirSign * (H * sinA + xShift), H * cosA, zPos);
    };

    const isOvalBank = bank.theme === 'oval-led';
    const isRainforestBank = bank.theme === 'rainforest-green';
    const isTgvBank = bank.theme === 'tgv-imax';
    const isPromenadeBank = bank.wing === 'promenade';
    const activeTrussMat = isRainforestBank
      ? rfGreenEnamelMat
      : isTgvBank
      ? tgvTrussMat
      : isPromenadeBank
      ? promStainlessTrussMat
      : isOvalBank
      ? (bank.lowerFloor <= 1 ? ovalWhiteCladMat : ovalLedTrussMat)
      : gunmetalTrussMat;
    const activeBalMat = isTgvBank
      ? imaxBalMat
      : isRainforestBank
      ? rfGreenEnamelMat
      : isOvalBank
      ? ovalFramelessGlassMat
      : escGlassMat;
    const activeSkirtLedMat = isTgvBank
      ? tgvCrimsonLedMat
      : isPromenadeBank
      ? promAmberLedMat
      : escSkirtLedMat;

    // Recessed step-chain underbed & architectural satin-clad under-truss trimmed at lower end (xStart..xStart+1.85)
    // so ZERO part of an upper escalator's truss pokes below y0 - 0.01 AND zero pitch-black underside shows from below!
    const dLUnder = (0.34 + 0.07 * cosA - 0.01) / Math.max(0.25, sinA);
    const underBed = new THREE.Mesh(
      new THREE.BoxGeometry(length - dLUnder, 0.14, bank.width * 0.78),
      isPromenadeBank ? promStainlessTrussMat : isOvalBank || isRainforestBank || isTgvBank ? skirtDarkMat : gunmetalTrussMat
    );
    setInclinedPos(underBed, -0.34, 0, dLUnder * 0.5);
    incline.add(underBed);

    const dLTruss = (0.48 + 0.19 * cosA - 0.01) / Math.max(0.25, sinA);
    const truss = new THREE.Mesh(
      new THREE.BoxGeometry(length - dLTruss, 0.38, bank.width * 0.90),
      activeTrussMat
    );
    setInclinedPos(truss, -0.48, 0, dLTruss * 0.5);
    incline.add(truss);

    // Architectural underside soffit cladding plate on ALL escalators (Oval gets illuminated white slatted soffit; 1UE/Old Wing/Promenade get crisp brushed satin-silver soffit panel with subtle recessed warm trim -> ZERO pitch-black slabs!)
    if (isOvalBank) {
      const soffitGlow = new THREE.Mesh(
        new THREE.BoxGeometry(length - dLTruss - 0.18, 0.055, bank.width * 0.86),
        ovalSoffitGlowMat
      );
      setInclinedPos(soffitGlow, -0.69, 0, dLTruss * 0.5);
      incline.add(soffitGlow);
      if (bank.lowerFloor <= 2) {
        for (const zSign of [-1, 1]) {
          const whiteSideClad = new THREE.Mesh(
            new THREE.BoxGeometry(length - dLTruss - 0.08, 0.48, 0.048),
            ovalWhiteCladMat
          );
          setInclinedPos(whiteSideClad, -0.45, zSign * (bank.width * 0.465), dLTruss * 0.5);
          incline.add(whiteSideClad);
        }
      }
    } else {
      const stdSoffitPlate = new THREE.Mesh(
        new THREE.BoxGeometry(length - dLTruss - 0.06, 0.042, bank.width * 0.88),
        activeTrussMat
      );
      setInclinedPos(stdSoffitPlate, -0.68, 0, dLTruss * 0.5);
      incline.add(stdSoffitPlate);
    }

    // Horizontal floor-mounted lower truss foot resting cleanly on solid floor y0 (x = xStart..xStart+1.70, strictly >= y0)!
    const lowerTrussFoot = new THREE.Mesh(
      new THREE.BoxGeometry(1.52, 0.28, bank.width * 0.90),
      activeTrussMat
    );
    lowerTrussFoot.position.set(bank.xStart + dirSign * 0.88, y0 + 0.14, bank.z);
    zoneRoot.add(lowerTrussFoot);

    // Upper horizontal machine-head truss soffit return seated 100% flush inside ceiling slab (Promenade extended cleanly into 2F slab w/ flush satin-white collar trim — POV-21!)
    const headH = isRainforestBank ? 0.30 : isPromenadeBank ? 0.62 : 0.585;
    const headLen = isRainforestBank ? 1.02 : isPromenadeBank ? 2.08 : 1.36;
    const headY = isRainforestBank ? y1 - 0.17 : isPromenadeBank ? y1 - 0.31 : y1 - 0.3125;
    const headOff = isRainforestBank ? 0.28 : isPromenadeBank ? 0.80 : 0.48;
    const upperTrussHead = new THREE.Mesh(
      new THREE.BoxGeometry(headLen, headH, bank.width * 0.90),
      activeTrussMat
    );
    upperTrussHead.position.set(bank.xEnd + dirSign * headOff, headY, bank.z);
    zoneRoot.add(upperTrussHead);
    if (isPromenadeBank) {
      const slabCollar = new THREE.Mesh(
        new THREE.BoxGeometry(headLen + 0.10, 0.075, bank.width + 0.16),
        wellSoffitMat
      );
      slabCollar.position.set(bank.xEnd + dirSign * headOff, y1 - 0.59, bank.z);
      const chromeTrim = new THREE.Mesh(
        new THREE.BoxGeometry(headLen + 0.12, 0.028, bank.width + 0.18),
        promStainlessTrussMat
      );
      chromeTrim.position.set(bank.xEnd + dirSign * headOff, y1 - 0.635, bank.z);
      zoneRoot.add(slabCollar, chromeTrim);
    }

    // Seal the side well-collar soffit seam flush with the 1.36m (z = ±0.68) ceiling well opening, respecting hasUpperStack!
    {
      const hasUpperStack = ESCALATOR_BANKS.some(
        (u) =>
          u.lowerFloor === bank.upperFloor &&
          Math.abs(u.z - bank.z) < 0.5 &&
          Math.abs(Math.min(u.xStart, u.xEnd) - Math.min(bank.xStart, bank.xEnd)) < 2.0
      );
      const wellXMin = Math.min(bank.xStart, bank.xEnd) + (hasUpperStack ? 1.85 : 0.35);
      const wellXMax = Math.max(bank.xStart, bank.xEnd) - 0.04;
      const wellLen = wellXMax - wellXMin;
      const wellCenterX = (wellXMin + wellXMax) * 0.5;
      const collarMat = isTgvBank ? tgvTrussMat : wellSoffitMat;
      for (const zSign of [-1, 1]) {
        const sideClosure = new THREE.Mesh(
          new THREE.BoxGeometry(wellLen, isRainforestBank ? 0.32 : 0.585, 0.06),
          collarMat
        );
        sideClosure.position.set(wellCenterX, isRainforestBank ? y1 - 0.18 : y1 - 0.3125, bank.z + zSign * 0.66);
        zoneRoot.add(sideClosure);
        if (isTgvBank) {
          // Crisp crimson LED floor-well perimeter rim framing 2F->3F TGV descending escalator opening (POV-18!)
          const tgvWellLed = new THREE.Mesh(new THREE.BoxGeometry(wellLen, 0.04, 0.04), tgvCrimsonLedMat);
          tgvWellLed.position.set(wellCenterX, y1 + 0.04, bank.z + zSign * 0.68);
          zoneRoot.add(tgvWellLed);
        }
      }
    }

    // Glass/Themed side balustrades + slim brushed-stainless clamp + skirt LEDs + handrails (frameless ultra-slim on Oval!)
    const balSpan = length + 0.04;
    const dLSkirt = (0.06 + 0.15 * cosA) / Math.max(0.25, sinA);
    for (const zSide of [-bank.width * 0.44, bank.width * 0.44]) {
      const skirt = new THREE.Mesh(
        new THREE.BoxGeometry(balSpan - dLSkirt, isOvalBank ? 0.20 : isPromenadeBank ? 0.26 : 0.30, isOvalBank ? 0.055 : 0.08),
        isRainforestBank ? activeTrussMat : isPromenadeBank ? promStainlessTrussMat : isOvalBank ? ovalWhiteCladMat : skirtDarkMat
      );
      setInclinedPos(skirt, isOvalBank ? -0.10 : -0.06, zSide * 0.92, dLSkirt * 0.5);
      incline.add(skirt);

      const glass = new THREE.Mesh(new THREE.BoxGeometry(balSpan, 0.84 * cosA, isOvalBank ? 0.022 : 0.032), activeBalMat);
      setInclinedPos(glass, 0.45, zSide);
      incline.add(glass);

      // Slim brushed-stainless glass shoe (skip chunky top grey bar on frameless Oval escalators!)
      const glassClamp = new THREE.Mesh(new THREE.BoxGeometry(balSpan, isOvalBank ? 0.024 : 0.04, isOvalBank ? 0.036 : 0.052), isPromenadeBank ? promStainlessTrussMat : trussMat);
      setInclinedPos(glassClamp, 0.03, zSide);
      incline.add(glassClamp);
      if (!isOvalBank) {
        const glassEdge = new THREE.Mesh(new THREE.BoxGeometry(balSpan, isPromenadeBank ? 0.018 : 0.024, 0.038), isPromenadeBank ? promStainlessTrussMat : escGlassEdgeMat);
        setInclinedPos(glassEdge, 0.86, zSide);
        incline.add(glassEdge);
      }

      const skirtLed = new THREE.Mesh(new THREE.BoxGeometry(length - 0.08, 0.032, 0.028), activeSkirtLedMat);
      setInclinedPos(skirtLed, 0.08, zSide * 0.87);
      incline.add(skirtLed);

      const rail = new THREE.Mesh(
        new THREE.BoxGeometry(balSpan, isOvalBank ? 0.058 : 0.075, isOvalBank ? 0.078 : 0.095),
        isTgvBank ? handrailBurgundyMat : handrailBlackMat
      );
      setInclinedPos(rail, 0.89, zSide);
      incline.add(rail);
    }

    zoneRoot.add(g);

    // Horizontal Top & Bottom Grooved Stainless Comb Landing Plates + Yellow Comb Teeth + Flush "STAND HERE" Decals + Transparent Curved Clear-Glass Newels!
    for (const endInfo of [
      { x: bank.xStart - dirSign * 0.56, y: y0, isEntry: bank.direction === 1, sign: -dirSign },
      { x: bank.xEnd + dirSign * 0.56, y: y1, isEntry: bank.direction === -1, sign: dirSign }
    ]) {
      const plate = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.05, 1.36), combPlateMat);
      plate.position.set(endInfo.x, endInfo.y + 0.015, bank.z);
      const combYellow = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.058, bank.width * 0.84), stepYellowMat);
      combYellow.position.set(endInfo.x - endInfo.sign * 0.60, endInfo.y + 0.022, bank.z);
      const standDecal = new THREE.Mesh(new THREE.PlaneGeometry(0.48, 0.48), standHereMat);
      standDecal.rotation.x = -Math.PI / 2;
      standDecal.rotation.z = endInfo.sign < 0 ? -Math.PI / 2 : Math.PI / 2;
      standDecal.position.set(endInfo.x + endInfo.sign * 0.16, endInfo.y + 0.043, bank.z);
      standDecal.castShadow = false;
      zoneRoot.add(plate, combYellow, standDecal);

      // Transparent curved clear-glass newels with semicircular rubber handrail loops (or themed enamel newels on Rainforest/IMAX!)
      const useGlassNewel = activeBalMat === escGlassMat || activeBalMat === ovalFramelessGlassMat;
      const newelGlassMat = isOvalBank ? ovalFramelessGlassMat : escGlassMat;
      for (const zSide of [-bank.width * 0.44, bank.width * 0.44]) {
        if (useGlassNewel) {
          // Slim brushed-stainless base plinth + top clamp channel
          const newelBase = new THREE.Mesh(new THREE.BoxGeometry(1.12, isOvalBank ? 0.09 : 0.14, isOvalBank ? 0.068 : 0.088), isOvalBank ? trussMat : activeTrussMat);
          newelBase.position.set(endInfo.x - endInfo.sign * 0.03, endInfo.y + (isOvalBank ? 0.045 : 0.07), bank.z + zSide);
          const newelClamp = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.028, 0.046), trussMat);
          newelClamp.position.set(endInfo.x - endInfo.sign * 0.05, endInfo.y + (isOvalBank ? 0.105 : 0.155), bank.z + zSide);
          const newelInlet = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.22, 0.082), trussMat);
          newelInlet.position.set(endInfo.x + endInfo.sign * 0.46, endInfo.y + 0.22, bank.z + zSide);
          const newelGlass = new THREE.Mesh(new THREE.BoxGeometry(1.00, 0.74, 0.024), newelGlassMat);
          newelGlass.position.set(endInfo.x - endInfo.sign * 0.04, endInfo.y + 0.50, bank.z + zSide);
          const newelGlassNose = new THREE.Mesh(
            new THREE.CylinderGeometry(0.245, 0.245, 0.024, 12, 1, false, 0, Math.PI),
            newelGlassMat
          );
          newelGlassNose.rotation.x = Math.PI / 2;
          if (endInfo.sign < 0) newelGlassNose.rotation.y = Math.PI;
          newelGlassNose.position.set(endInfo.x + endInfo.sign * 0.46, endInfo.y + 0.61, bank.z + zSide);
          zoneRoot.add(newelBase, newelClamp, newelInlet, newelGlass, newelGlassNose);
        } else {
          const newelBody = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.86, 0.09), activeTrussMat);
          newelBody.position.set(endInfo.x - endInfo.sign * 0.06, endInfo.y + 0.43, bank.z + zSide);
          zoneRoot.add(newelBody);
        }
        const newelTop = new THREE.Mesh(
          new THREE.BoxGeometry(1.08, 0.075, 0.095),
          bank.theme === 'tgv-imax' ? handrailBurgundyMat : handrailBlackMat
        );
        newelTop.position.set(endInfo.x - endInfo.sign * 0.06, endInfo.y + 0.89, bank.z + zSide);
        const newelCurve = new THREE.Mesh(
          new THREE.TorusGeometry(0.28, 0.042, 6, 10, Math.PI),
          bank.theme === 'tgv-imax' ? handrailBurgundyMat : handrailBlackMat
        );
        newelCurve.rotation.z = endInfo.sign < 0 ? Math.PI / 2 : -Math.PI / 2;
        newelCurve.position.set(endInfo.x + endInfo.sign * 0.46, endInfo.y + 0.61, bank.z + zSide);
        zoneRoot.add(newelTop, newelCurve);
      }

      // Sleek architectural stainless end-cap with zero protruding glowing green dot on rubber handrail!
      const beacon = new THREE.Mesh(
        new THREE.BoxGeometry(0.06, 0.04, 0.04),
        endInfo.isEntry ? greenBeaconMat : amberBeaconMat
      );
      beacon.position.set(endInfo.x, endInfo.y + 0.16, bank.z - bank.width * 0.48);
      zoneRoot.add(beacon);
    }

    escalatorData.push({
      ...bank,
      bankIdx: bIdx,
      y0,
      y1,
      dx,
      dy,
      zone: escZone
    });
  }

  // ==========================================================================
  // 1B. THE OVAL ICONIC 5-TIER STACKED CRISSCROSSING X-ESCALATORS (POV-30 & POV-31!)
  //     Persistent 360°-walkable crisscrossing X-flights hugging North Oval void rim
  //     (x = 132.0..144.0, zFront = -11.05, zRear = -12.35), anchored solidly at BOTH
  //     ends on EVERY floor (G..5F) via full-depth continuous cantilevered floor-slab
  //     landing bridges extending back to z=-14.6 into the real Oval floor slabs (ZERO
  //     floating white tabs, ZERO corridor blockage, thick dark brushed-stainless side
  //     trusses + high-contrast #0a0d12 dark-gapped illuminated white slatted undersides!)
  // ==========================================================================
  {
    const ovalXEscGroup = new THREE.Group();
    ovalXEscGroup.name = 'EscZone_oval_xstack';
    root.add(ovalXEscGroup);

    // 1) High-Contrast Dark-Gapped (#0a0d12 trough / #ffffff glowing louver) Ribbed Transverse Slatted Underside (POV-30 & POV-31!)
    const ovalCrispSlatTex = (() => {
      const c = document.createElement('canvas');
      c.width = 512;
      c.height = 128;
      const ctx = c.getContext('2d', { willReadFrequently: true });
      ctx.fillStyle = '#0a0d12';
      ctx.fillRect(0, 0, 512, 128);
      // Razor-crisp alternating pure-white glowing transverse diffuser ribs (10px) & deep jet-charcoal shadow troughs (6px)!
      for (let x = 0; x < 512; x += 16) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(x + 3, 10, 10, 108);
        ctx.fillStyle = '#d4dce6';
        ctx.fillRect(x + 12, 10, 1, 108);
      }
      // Heavy dark-stainless longitudinal perimeter channels framing the glowing slatted underside
      ctx.fillStyle = '#1b212a';
      ctx.fillRect(0, 0, 512, 10);
      ctx.fillRect(0, 118, 512, 10);
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(6, 1);
      tex.anisotropy = 4;
      return tex;
    })();
    const ovalCrispSlatMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      map: ovalCrispSlatTex,
      emissive: '#fff6e6',
      emissiveMap: ovalCrispSlatTex,
      emissiveIntensity: 0.94,
      roughness: 0.24,
      metalness: 0.06
    });

    // 2) Branded Side-Wrap Textures: 1F->2F Green Directional Wrap & 2F->3F Black-and-Yellow "WINDLAB / FLY" Wrap!
    const makeOvalWrapMat = (drawFn, emInt = 0.16) => {
      const c = document.createElement('canvas');
      c.width = 1024;
      c.height = 224;
      const ctx = c.getContext('2d', { willReadFrequently: true });
      drawFn(ctx, 1024, 224);
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;
      return new THREE.MeshStandardMaterial({
        map: tex,
        emissive: '#ffffff',
        emissiveMap: tex,
        emissiveIntensity: emInt,
        roughness: 0.28,
        metalness: 0.14
      });
    };
    const greenDirWrapMat = makeOvalWrapMat((ctx, w, h) => {
      const bg = ctx.createLinearGradient(0, 0, w, 0);
      bg.addColorStop(0.0, '#0d5e3c');
      bg.addColorStop(0.5, '#15803d');
      bg.addColorStop(1.0, '#0f6a3f');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#bbf7d0';
      ctx.fillRect(0, 0, w, 9);
      ctx.fillRect(0, h - 9, w, 9);
      ctx.fillStyle = 'rgba(255,255,255,0.18)';
      for (let i = 0; i < 4; i++) {
        const ax = 780 + i * 44;
        ctx.beginPath();
        ctx.moveTo(ax, 28); ctx.lineTo(ax + 26, 28); ctx.lineTo(ax + 54, h * 0.5); ctx.lineTo(ax + 26, h - 28); ctx.lineTo(ax, h - 28); ctx.lineTo(ax + 28, h * 0.5);
        ctx.closePath();
        ctx.fill();
      }
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.font = '900 58px "Segoe UI", Arial, sans-serif';
      ctx.fillText('2F  •  RAINFOREST  •  HIGHSTREET', 52, h * 0.43);
      ctx.fillStyle = '#dcfce7';
      ctx.font = '700 30px "Segoe UI", Arial, sans-serif';
      ctx.fillText('1 UTAMA NEW WING  •  STARSHIP GALACTICA  •  FOOD DISTRICT', 54, h * 0.77);
    }, 0.16);

    const windlabWrapMat = makeOvalWrapMat((ctx, w, h) => {
      ctx.fillStyle = '#11151d';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.moveTo(0, 0); ctx.lineTo(240, 0); ctx.lineTo(182, h); ctx.lineTo(0, h);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(w - 195, 0); ctx.lineTo(w, 0); ctx.lineTo(w, h); ctx.lineTo(w - 252, h);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#11151d';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = 'italic 900 84px "Segoe UI", Arial, sans-serif';
      ctx.fillText('FLY', 102, h * 0.52);
      ctx.fillStyle = '#facc15';
      ctx.font = '900 78px "Segoe UI", Arial, sans-serif';
      ctx.fillText('WINDLAB', w * 0.50, h * 0.42);
      ctx.fillStyle = '#f8fafc';
      ctx.font = '800 28px "Segoe UI", Arial, sans-serif';
      ctx.fillText('INDOOR SKYDIVING  •  2F 1 UTAMA E  •  EXPERIENCE FLIGHT', w * 0.50, h * 0.78);
      ctx.fillStyle = '#11151d';
      ctx.font = 'italic 900 58px "Segoe UI", Arial, sans-serif';
      ctx.fillText('FLY!', w - 98, h * 0.52);
    }, 0.15);

    const ovalCurvedWhiteMat = new THREE.MeshStandardMaterial({
      color: '#f2efe8',
      roughness: 0.24,
      metalness: 0.08,
      envMapIntensity: 0.92
    });
    const ovalBalconyTaupeMat = new THREE.MeshStandardMaterial({
      color: '#c9c1b4',
      roughness: 0.36,
      metalness: 0.08,
      envMapIntensity: 0.72
    });
    const ovalMilkBacklitMat = new THREE.MeshStandardMaterial({
      color: '#f4f2ec',
      emissive: '#fff4df',
      emissiveIntensity: 0.76,
      roughness: 0.26,
      metalness: 0.04
    });
    // Heavy substantial dark brushed-stainless side truss cladding (#2d333d, metalness: 0.84) for upper crisscrossed flights (POV-31!)
    const ovalDarkStainlessMat = new THREE.MeshStandardMaterial({
      color: '#2d333d',
      map: satinCladSoffitTex,
      roughness: 0.26,
      metalness: 0.84,
      envMapIntensity: 1.48
    });
    const ovalChromeRailMat = new THREE.MeshStandardMaterial({
      color: '#d4dce6',
      roughness: 0.20,
      metalness: 0.90,
      envMapIntensity: 1.55
    });
    const ovalBronzeMullionMat = new THREE.MeshStandardMaterial({
      color: '#20242c',
      roughness: 0.36,
      metalness: 0.72
    });
    const ovalStepStaticMat = new THREE.MeshStandardMaterial({
      color: '#dde3eb',
      roughness: 0.36,
      metalness: 0.65
    });

    const xW = 132.0;
    const xE = 144.0;
    const zFront = -10.85;
    const zRear = -12.05;
    const escW = 1.24;

    const addCrisscrossFlight = (y0, y1, fromWestToEast, zPos, tierIdx, isFront) => {
      const xs = fromWestToEast ? xW : xE;
      const xe = fromWestToEast ? xE : xW;
      const dx = xe - xs;
      const dy = y1 - y0;
      const len = Math.hypot(dx, dy);
      const dirSign = dx >= 0 ? 1 : -1;
      const absAng = Math.atan2(dy, Math.abs(dx));
      const sinA = Math.sin(absAng);
      const cosA = Math.cos(absAng);

      const fg = new THREE.Group();
      fg.position.set((xs + xe) * 0.5, (y0 + y1) * 0.5, zPos);
      const inc = new THREE.Group();
      inc.rotation.z = dx >= 0 ? absAng : -absAng;
      fg.add(inc);

      const posInc = (mesh, H, zOff = 0, xShift = 0) => {
        mesh.position.set(dirSign * (H * sinA + xShift), H * cosA, zOff);
      };

      // Heavy substantial truss cladding (h=0.88m on G->1F curved white; h=1.04m dark brushed-stainless #2d333d on upper flights!)
      // Trimmed cleanly at lower nose so ZERO diagonal beam tips poke below landing bridge soffits!
      const isGto1F = tierIdx === 0;
      const trussH = isGto1F ? 0.86 : 1.04;
      const trussCenterH = isGto1F ? -0.46 : -0.54;
      const botTrim = Math.min(1.55, (Math.abs(trussCenterH) + trussH * 0.45 * cosA - 0.56) / Math.max(0.32, sinA));
      const trimmedLen = Math.max(4.0, len - Math.max(0, botTrim));
      const xOff = Math.max(0, botTrim) * 0.5;
      const sideMat = isGto1F ? ovalCurvedWhiteMat : ovalDarkStainlessMat;

      const trussCore = new THREE.Mesh(new THREE.BoxGeometry(trimmedLen, trussH, escW * 0.90), sideMat);
      posInc(trussCore, trussCenterH, 0, xOff);
      inc.add(trussCore);

      // Gleaming brushed-chrome architectural top & bottom truss trim rails flanking heavy dark stainless sides!
      if (!isGto1F) {
        for (const zS of [-1, 1]) {
          const topCh = new THREE.Mesh(new THREE.BoxGeometry(trimmedLen, 0.055, 0.045), ovalChromeRailMat);
          posInc(topCh, trussCenterH + trussH * 0.5 - 0.02, zS * (escW * 0.46), xOff);
          const botCh = new THREE.Mesh(new THREE.BoxGeometry(trimmedLen, 0.055, 0.045), ovalChromeRailMat);
          posInc(botCh, trussCenterH - trussH * 0.5 + 0.02, zS * (escW * 0.46), xOff);
          inc.add(topCh, botCh);
        }
      } else {
        // Sculpted curved white architectural cheek fairing on G->1F cleanly trimmed inside GF landing piers!
        for (const zS of [-1, 1]) {
          const curvedCheek = new THREE.Mesh(
            new THREE.CylinderGeometry(0.42, 0.42, trimmedLen, 8, 1, false, 0, Math.PI),
            ovalCurvedWhiteMat
          );
          curvedCheek.rotation.z = Math.PI / 2;
          curvedCheek.rotation.x = zS > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
          posInc(curvedCheek, -0.46, zS * (escW * 0.44), xOff);
          inc.add(curvedCheek);
        }
      }

      // Bold full-height branded South-facing (+Z) wraps inlaid cleanly onto Front 1F->2F (Green) & Front 2F->3F (WINDLAB / FLY)!
      if (isFront && (tierIdx === 1 || tierIdx === 2)) {
        const wrapMesh = new THREE.Mesh(
          new THREE.PlaneGeometry(trimmedLen - 0.45, 0.86),
          tierIdx === 1 ? greenDirWrapMat : windlabWrapMat
        );
        posInc(wrapMesh, trussCenterH, escW * 0.478, xOff);
        inc.add(wrapMesh);
      }

      // High-Contrast Dark-Gapped (#0a0d12) Illuminated White Transverse Ribbed Slatted Underside Soffit!
      const soffitH = trussCenterH - trussH * 0.5 - 0.032;
      const crispSoffit = new THREE.Mesh(new THREE.BoxGeometry(trimmedLen - 0.08, 0.064, escW * 0.86), ovalCrispSlatMat);
      posInc(crispSoffit, soffitH, 0, xOff);
      inc.add(crispSoffit);
      for (const zS of [-1, 1]) {
        const soffitRail = new THREE.Mesh(new THREE.BoxGeometry(trimmedLen - 0.06, 0.075, 0.065), ovalDarkStainlessMat);
        posInc(soffitRail, soffitH + 0.01, zS * (escW * 0.45), xOff);
        inc.add(soffitRail);
      }

      // Frameless low-iron glass balustrades + sleek black moving handrails + slim stainless clamps!
      for (const zS of [-escW * 0.44, escW * 0.44]) {
        const glassP = new THREE.Mesh(new THREE.BoxGeometry(len + 0.04, 0.82 * cosA, 0.022), ovalFramelessGlassMat);
        posInc(glassP, 0.43, zS);
        const clampP = new THREE.Mesh(new THREE.BoxGeometry(len + 0.04, 0.038, 0.052), ovalChromeRailMat);
        posInc(clampP, 0.01, zS);
        const railP = new THREE.Mesh(new THREE.BoxGeometry(len + 0.08, 0.064, 0.086), handrailBlackMat);
        posInc(railP, 0.86, zS);
        inc.add(glassP, clampP, railP);
      }

      // Crisp static stepped brushed-aluminum treads along flight
      const treadSteps = 12;
      for (let st = 1; st < treadSteps; st++) {
        const t = st / treadSteps;
        const tread = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.16, escW * 0.80), ovalStepStaticMat);
        tread.position.set((t - 0.5) * dx, (t - 0.5) * dy - 0.08, 0);
        fg.add(tread);
      }

      ovalXEscGroup.add(fg);
    };

    // 5 Stacked Crisscrossing X-Tiers rising cleanly from GF (6.0) -> 1F (12) -> 2F (18) -> 3F (24) -> 4F (30) -> 5F Clerestory Ring (36.85)!
    const tierHeights = [6.0, 12.0, 18.0, 24.0, 30.0, 36.85];
    for (let tier = 0; tier < 5; tier++) {
      const y0 = tierHeights[tier];
      const y1 = tierHeights[tier + 1];
      const frontWestToEast = tier % 2 === 0;
      addCrisscrossFlight(y0, y1, frontWestToEast, zFront, tier, true);
      addCrisscrossFlight(y0, y1, !frontWestToEast, zRear, tier, false);
    }

    // Solid Full-Depth Continuous Architectural Cantilevered Floor-Slab Landing Bridges at BOTH ends (x=131.3 & x=144.7)
    // Extending all the way from z=-10.30 back to z=-14.70 solidly INTO the real North Oval floor slabs (ZERO floating white tabs, ZERO air gaps, ZERO floor bumps!)
    for (let li = 0; li < tierHeights.length; li++) {
      const fy = tierHeights[li];
      const isGF = li === 0;
      const isTopRing = li === tierHeights.length - 1;
      const slabDepth = isGF ? 1.60 : isTopRing ? 0.78 : 0.74;
      const bridgeZMin = -14.70;
      const bridgeZMax = -10.12;
      const bridgeLenZ = bridgeZMax - bridgeZMin; // 4.58m deep structural cantilever solidly inside North Oval floor slab!
      const bridgeCz = (bridgeZMin + bridgeZMax) * 0.5;

      for (const xAnchor of [131.3, 144.7]) {
        const bridgeW = 3.25;
        // Core structural landing bridge deck flush at y = fy - 0.015 (extends downward only -> 0 walkable floor disruption!)
        const bridgeCore = new THREE.Mesh(
          new THREE.BoxGeometry(bridgeW, slabDepth, bridgeLenZ),
          isGF ? ovalMilkBacklitMat : ovalCurvedWhiteMat
        );
        bridgeCore.position.set(xAnchor, fy - 0.015 - slabDepth * 0.5, bridgeCz);
        ovalXEscGroup.add(bridgeCore);

        // Matching architectural void-facing fascia edge, brushed-chrome nosing & dark-bronze shadow reveal
        const fasciaBand = new THREE.Mesh(
          new THREE.BoxGeometry(bridgeW + 0.06, isGF ? 1.54 : 0.62, 0.12),
          isGF ? ovalMilkBacklitMat : ovalBalconyTaupeMat
        );
        fasciaBand.position.set(xAnchor, fy - 0.04 - (isGF ? 0.77 : 0.31), bridgeZMax + 0.02);
        const topRailTrim = new THREE.Mesh(new THREE.BoxGeometry(bridgeW + 0.08, 0.065, 0.14), isGF ? ovalBronzeMullionMat : ovalChromeRailMat);
        topRailTrim.position.set(xAnchor, fy - 0.03, bridgeZMax + 0.03);
        const botRailTrim = new THREE.Mesh(new THREE.BoxGeometry(bridgeW + 0.08, 0.075, 0.14), ovalBronzeMullionMat);
        botRailTrim.position.set(xAnchor, fy - 0.015 - slabDepth, bridgeZMax + 0.03);
        const bridgeSoffit = new THREE.Mesh(new THREE.BoxGeometry(bridgeW - 0.14, 0.05, bridgeLenZ - 0.25), ovalCrispSlatMat);
        bridgeSoffit.position.set(xAnchor, fy - 0.02 - slabDepth, bridgeCz);
        ovalXEscGroup.add(fasciaBand, topRailTrim, botRailTrim, bridgeSoffit);

        if (isGF) {
          // Thin dark-bronze vertical mullions tying GF landing piers seamlessly into the curved backlit milk-white LG->GF Oval rim!
          for (const mx of [-1.45, 0.0, 1.45]) {
            const mul = new THREE.Mesh(new THREE.BoxGeometry(0.055, 1.62, 0.16), ovalBronzeMullionMat);
            mul.position.set(xAnchor + mx, fy - 0.815, bridgeZMax + 0.04);
            ovalXEscGroup.add(mul);
          }
        } else if (!isTopRing) {
          // Frameless clear glass landing balustrade strictly along outer void edge (z = -10.32 -> 0 corridor obstruction!)
          const landGlass = new THREE.Mesh(new THREE.BoxGeometry(bridgeW, 0.96, 0.024), ovalFramelessGlassMat);
          landGlass.position.set(xAnchor, fy + 0.48, bridgeZMax - 0.02);
          const landCap = new THREE.Mesh(new THREE.BoxGeometry(bridgeW + 0.04, 0.038, 0.055), ovalChromeRailMat);
          landCap.position.set(xAnchor, fy + 0.97, bridgeZMax - 0.02);
          ovalXEscGroup.add(landGlass, landCap);
        }
      }

      // On the top 5F clerestory collar (y=36.85), tie BOTH top cantilevered landings seamlessly together along the North dome ring!
      if (isTopRing) {
        const topTieBeam = new THREE.Mesh(new THREE.BoxGeometry(16.65, 0.68, 3.60), ovalCurvedWhiteMat);
        topTieBeam.position.set(138.0, fy - 0.36, -13.10);
        const topTieTrim = new THREE.Mesh(new THREE.BoxGeometry(16.70, 0.09, 0.12), ovalBronzeMullionMat);
        topTieTrim.position.set(138.0, fy - 0.68, -11.30);
        ovalXEscGroup.add(topTieBeam, topTieTrim);
      }
    }

    escZoneGroups.push({
      group: ovalXEscGroup,
      wing: 'oval',
      minFloor: 0,
      maxFloor: 5,
      cx: 138.0,
      isOval: true,
      isOpenAtrium: true
    });
  }

  // Batch static geometry (INCLUDING transparent glass balustrades/newels!) locally inside each escalator zone
  for (const ez of escZoneGroups) {
    batchGroupLocal(ez.group);
  }

  let escPhase = 0;
  let stepsVisibilityDirty = true;
  function syncEscalatorSteps() {
    let idx = 0;
    for (const esc of escalatorData) {
      const zoneVis = !esc.zone || esc.zone.group.visible;
      if (!zoneVis) {
        stepDummy.position.set(0, -500, 0);
        stepDummy.rotation.set(0, 0, 0);
        stepDummy.scale.set(0, 0, 0);
        stepDummy.updateMatrix();
        for (let s = 0; s < STEPS_PER_BANK; s++) {
          instSteps.setMatrixAt(idx, stepDummy.matrix);
          instStepTrims.setMatrixAt(idx, stepDummy.matrix);
          idx++;
        }
        continue;
      }
      for (let s = 0; s < STEPS_PER_BANK; s++) {
        // Real moving staircase cycle: steps glide continuously UP or DOWN & level smoothly at comb landings!
        const rawT = (s / STEPS_PER_BANK + escPhase * esc.direction) % 1;
        const t = rawT < 0 ? rawT + 1 : rawT;
        const sx = esc.xStart + t * esc.dx;
        // Smooth 2-step horizontal comb landing transition at bottom (t < 0.08) and top (t > 0.92)!
        const yRamp = t < 0.08 ? 0 : t > 0.92 ? 1 : (t - 0.08) / 0.84;
        const sy = esc.y0 + yRamp * esc.dy - 0.105;

        stepDummy.position.set(sx, sy, esc.z);
        stepDummy.rotation.set(0, 0, 0);
        stepDummy.scale.set(1, 1, 1);
        stepDummy.updateMatrix();
        instSteps.setMatrixAt(idx, stepDummy.matrix);

        stepDummy.position.set(sx - (esc.dx >= 0 ? 0.185 : -0.185), sy + 0.114, esc.z);
        stepDummy.scale.set(1.0, 1.0, 1.0);
        stepDummy.updateMatrix();
        instStepTrims.setMatrixAt(idx, stepDummy.matrix);
        idx++;
      }
    }
    instSteps.instanceMatrix.needsUpdate = true;
    instStepTrims.instanceMatrix.needsUpdate = true;
    stepsVisibilityDirty = false;
  }
  syncEscalatorSteps();

  // ==========================================================================
  // 2. RIDEABLE ICONIC 1 UTAMA PANORAMIC CURVED GLASS BUBBLE ELEVATORS (OVAL & OLD WING)
  // ==========================================================================
  const liftSteelMat = new THREE.MeshStandardMaterial({
    color: '#dce3ec',
    roughness: 0.18,
    metalness: 0.88,
    envMapIntensity: 1.15
  });
  const liftFrameMat = new THREE.MeshStandardMaterial({
    color: '#9aa7b8',
    roughness: 0.24,
    metalness: 0.86,
    envMapIntensity: 1.12
  });
  // Crisp low-iron architectural Fresnel glass for cab bubble & curved hoistway (clear warm cab legibility + grazing Fresnel sheen!)
  const liftBubbleGlassMat = new THREE.MeshPhysicalMaterial({
    color: '#eef8fb',
    transparent: true,
    opacity: 0.22,
    ior: 1.52,
    reflectivity: 0.94,
    roughness: 0.03,
    metalness: 0.06,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    envMapIntensity: 1.95,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const shaftGlassMat = new THREE.MeshPhysicalMaterial({
    color: '#e6f4f8',
    transparent: true,
    opacity: 0.16,
    ior: 1.52,
    reflectivity: 0.94,
    roughness: 0.03,
    metalness: 0.05,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    envMapIntensity: 1.75,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  // Balanced warm champagne architectural accents (strictly below bloomPass threshold 1.24 -> ZERO blown-out white star-blobs!)
  const liftGlowRingMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.16, 0.96, 0.62) });
  const liftCyanAccentMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.20, 0.99, 0.62) });
  const cabWarmLightMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.18, 1.00, 0.72) });
  // Interior warm backlit frosted-acrylic rear-side valence & cove panels (emissiveIntensity 0.85 -> rich luxury glow, zero blowout!)
  const cabBacklitAcrylicMat = new THREE.MeshStandardMaterial({
    color: '#fff4dc',
    emissive: '#ffcf86',
    emissiveIntensity: 0.85,
    roughness: 0.28,
    metalness: 0.04,
    envMapIntensity: 0.55,
    side: THREE.DoubleSide
  });
  const cabMarbleFloorMat = new THREE.MeshStandardMaterial({
    color: '#d6ccbc',
    roughness: 0.34,
    metalness: 0.04,
    envMapIntensity: 0.72
  });
  const cabCeilingSoffitMat = new THREE.MeshStandardMaterial({
    color: '#e9e0d2',
    roughness: 0.42,
    metalness: 0.16,
    envMapIntensity: 0.72
  });
  const cabDownlightBezelMat = new THREE.MeshStandardMaterial({
    color: '#3a342c',
    roughness: 0.28,
    metalness: 0.78,
    envMapIntensity: 0.95
  });
  const cabGoldRailMat = new THREE.MeshStandardMaterial({ color: '#d4af45', roughness: 0.22, metalness: 0.88, envMapIntensity: 1.20 });
  const hoistCableMat = new THREE.MeshStandardMaterial({ color: '#8d99a8', roughness: 0.26, metalness: 0.90 });
  // Sleek dark-granite counterweight slabs + gunmetal structural frame riding opposite the cab!
  const cwGraniteMat = new THREE.MeshStandardMaterial({
    color: '#252a32',
    roughness: 0.32,
    metalness: 0.24,
    envMapIntensity: 0.92
  });
  const cwFrameSteelMat = new THREE.MeshStandardMaterial({
    color: '#4c5664',
    roughness: 0.26,
    metalness: 0.86,
    envMapIntensity: 1.15
  });
  // Old Wing Speckled Grey-and-Black Polished Granite Lift Portal Surround (#057) + Recessed Brushed-Stainless & 1UE Champagne-Bronze Lift Doors (#123)!
  const oldWingGraniteTex = (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#6c727a';
    ctx.fillRect(0, 0, 256, 256);
    const specks = ['#1e2229', '#383e47', '#9aa2ad', '#c4cbd4', '#14171c', '#828a94'];
    for (let i = 0; i < 2400; i++) {
      const sx = (i * 73 + (i % 19) * 17) % 256;
      const sy = (i * 41 + (i % 23) * 29) % 256;
      const sz = 1 + (i % 3);
      ctx.fillStyle = specks[i % specks.length];
      ctx.fillRect(sx, sy, sz, sz);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(2, 2);
    tex.anisotropy = 4;
    return tex;
  })();
  const oldWingGraniteMat = new THREE.MeshStandardMaterial({
    color: '#cfd4da',
    map: oldWingGraniteTex,
    roughness: 0.28,
    metalness: 0.16,
    envMapIntensity: 1.05
  });
  const brushedStainlessDoorMat = new THREE.MeshStandardMaterial({
    color: '#c8d2dc',
    roughness: 0.24,
    metalness: 0.86,
    envMapIntensity: 1.35
  });
  const champagneBronzeDoorMat = new THREE.MeshStandardMaterial({
    color: '#b89b72',
    roughness: 0.25,
    metalness: 0.80,
    envMapIntensity: 1.38
  });

  function computeCounterweightY(lift, cabY) {
    const span = Math.max(0.01, lift.maxY - lift.minY);
    const t = THREE.MathUtils.clamp((cabY - lift.minY) / span, 0, 1);
    const cwMinY = lift.minY + 1.5;
    const cwMaxY = lift.maxY - Math.min(4.1, span * 0.11);
    return cwMinY + (1 - t) * (cwMaxY - cwMinY);
  }

  const elevatorInstances = [];
  const liftZoneGroups = [];

  for (const cfg of ELEVATORS) {
    const liftZoneGroup = new THREE.Group();
    liftZoneGroup.name = `LiftZone_${cfg.id}`;
    root.add(liftZoneGroup);
    let liftCabLight = null;

    const minY = FLOORS[cfg.minFloor].y;
    const maxY = FLOORS[cfg.maxFloor].y;
    const totalH = maxY - minY + 4.4;
    const bubbleDir = -cfg.doorDir; // Panoramic curved glass bubble faces OPPOSITE the sliding lobby doors!
    const isOvalTwin = cfg.id === 'oval-lift-north' || cfg.id === 'oval-lift-south';
    const isOldWingLift = cfg.id === 'oldwing-lift';
    const is1UELift = cfg.id === '1ue-olive-lift';
    const portalSurroundMat = isOldWingLift ? oldWingGraniteMat : is1UELift ? champagneBronzeDoorMat : liftSteelMat;
    const liftDoorPaneMat = is1UELift
      ? champagneBronzeDoorMat
      : isOldWingLift
      ? brushedStainlessDoorMat
      : liftBubbleGlassMat;
    const liftDoorStileMat = is1UELift ? champagneBronzeDoorMat : liftSteelMat;
    const shaftRadius = cfg.cabDepth * 0.525; // 1.47m — fits cleanly inside ±1.50m slab cutouts on all 4 lifts!
    const shaftArcCenterX = cfg.x + bubbleDir * 0.02;
    const doorX = cfg.x + cfg.doorDir * (cfg.cabWidth * 0.5);
    const sideLen = Math.abs(doorX - shaftArcCenterX);
    const sideCenterX = (doorX + shaftArcCenterX) * 0.5;

    // Gleaming Brushed-Chrome Cylindrical Structural Glazing Spine Mullions (2 rear lobby posts + 2 curved-tangent posts!)
    for (const xPos of [doorX - cfg.doorDir * 0.04, shaftArcCenterX]) {
      for (const zOff of [-shaftRadius, shaftRadius]) {
        const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, totalH, 12), liftSteelMat);
        rail.position.set(xPos, minY + totalH * 0.5, cfg.z + zOff);
        liftZoneGroup.add(rail);
      }
    }

    // Twin vertical stainless cab guide rails & braided steel hoist cables cleanly tucked along NORTH/SOUTH side flanks (ZERO bars across doors OR panoramic view!)
    for (const zSign of [-1, 1]) {
      const guideRail = new THREE.Mesh(new THREE.BoxGeometry(0.08, totalH, 0.08), liftFrameMat);
      guideRail.position.set(cfg.x, minY + totalH * 0.5, cfg.z + zSign * (shaftRadius - 0.05));
      liftZoneGroup.add(guideRail);
      for (const xOff of [-0.16, 0.16]) {
        const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, totalH, 6), hoistCableMat);
        cable.position.set(cfg.x + xOff, minY + totalH * 0.5, cfg.z + zSign * (shaftRadius - 0.09));
        liftZoneGroup.add(cable);
      }
    }

    // Dedicated Rear-Side Counterweight Guide Track, Twin T-Rails, Hoist Cables & Overhead Deflection Sheave!
    // Oval twin lifts share the open central mechanical spine between Lift A & Lift B; single shafts tuck cleanly inside rear-North flank.
    const cwZ = cfg.id === 'oval-lift-north'
      ? cfg.z + 1.72
      : cfg.id === 'oval-lift-south'
        ? cfg.z - 1.72
        : cfg.z - 1.385;
    const cwX = cfg.x + cfg.doorDir * 0.42;
    const cwSpanX = isOvalTwin ? 1.12 : 1.00;
    const cwThicknessZ = isOvalTwin ? 0.20 : 0.14;
    const cwRailHalfSpan = cwSpanX * 0.5 + 0.045;

    for (const xSign of [-1, 1]) {
      const cwRail = new THREE.Mesh(new THREE.BoxGeometry(0.06, totalH, 0.065), liftFrameMat);
      cwRail.position.set(cwX + xSign * cwRailHalfSpan, minY + totalH * 0.5, cwZ);
      liftZoneGroup.add(cwRail);
    }
    for (const ropeOff of [-0.14, 0.14]) {
      const cwRope = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, totalH, 6), hoistCableMat);
      cwRope.position.set(cwX + ropeOff, minY + totalH * 0.5, cwZ);
      liftZoneGroup.add(cwRope);
    }
    // Overhead machined traction deflection sheave tucked beneath shaft crown
    const topSheave = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.09, 18), liftSteelMat);
    topSheave.rotation.x = Math.PI / 2;
    topSheave.position.set(cwX, minY + totalH - 0.36, cwZ);
    liftZoneGroup.add(topSheave);

    // Hollow Architectural Perimeter Floor Transoms, Spider Clamps & Champagne Glow Arcs (100% OPEN interior hoistway!)
    for (let f = cfg.minFloor; f <= cfg.maxFloor; f++) {
      const fy = FLOORS[f].y;
      // Flush stainless lobby threshold sill + fascia beam sealing lobby cutout gap 100%
      const sillPlate = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.025, cfg.cabDepth + 0.22), liftSteelMat);
      sillPlate.position.set(doorX, fy + 0.01, cfg.z);
      const doorFascia = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.22, cfg.cabDepth + 0.24), liftFrameMat);
      doorFascia.position.set(doorX, fy - 0.13, cfg.z);
      liftZoneGroup.add(sillPlate, doorFascia);

      // Straight North & South perimeter transom beams + warm champagne underside accent
      for (const zSign of [-1, 1]) {
        const sideBeam = new THREE.Mesh(new THREE.BoxGeometry(sideLen + 0.06, 0.15, 0.10), liftFrameMat);
        sideBeam.position.set(sideCenterX, fy - 0.14, cfg.z + zSign * shaftRadius);
        const sideGlow = new THREE.Mesh(new THREE.BoxGeometry(sideLen + 0.04, 0.032, 0.05), liftGlowRingMat);
        sideGlow.position.set(sideCenterX, fy - 0.225, cfg.z + zSign * (shaftRadius + 0.02));
        liftZoneGroup.add(sideBeam, sideGlow);
      }

      // Curved semi-cylindrical stainless glass transom ring & slim warm champagne halo hugging outer shaft glass!
      const curvedTransom = new THREE.Mesh(
        new THREE.TorusGeometry(shaftRadius + 0.015, 0.055, 8, 32, Math.PI),
        liftFrameMat
      );
      curvedTransom.rotation.x = Math.PI / 2;
      curvedTransom.rotation.z = bubbleDir > 0 ? -Math.PI / 2 : Math.PI / 2;
      curvedTransom.position.set(shaftArcCenterX, fy - 0.14, cfg.z);

      const curvedGlow = new THREE.Mesh(
        new THREE.TorusGeometry(shaftRadius + 0.03, 0.018, 6, 32, Math.PI),
        liftGlowRingMat
      );
      curvedGlow.rotation.x = Math.PI / 2;
      curvedGlow.rotation.z = bubbleDir > 0 ? -Math.PI / 2 : Math.PI / 2;
      curvedGlow.position.set(shaftArcCenterX, fy - 0.225, cfg.z);
      liftZoneGroup.add(curvedTransom, curvedGlow);

      // Brushed-chrome spider-glass structural clamp bosses along each floor's curved transom arc
      for (const ang of [-Math.PI * 0.34, -Math.PI * 0.12, Math.PI * 0.12, Math.PI * 0.34]) {
        const boss = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.09, 8), liftSteelMat);
        boss.rotation.z = Math.PI / 2;
        boss.position.set(
          shaftArcCenterX + bubbleDir * Math.cos(ang) * (shaftRadius + 0.03),
          fy - 0.14,
          cfg.z + Math.sin(ang) * (shaftRadius + 0.03)
        );
        boss.rotation.y = -bubbleDir * ang;
        liftZoneGroup.add(boss);
      }

      // Counterweight guide-rail steel tie brackets anchoring twin T-rails cleanly to shaft structure (ZERO overlap with moving counterweight!)
      const shaftEdgeZ = cfg.z + (cwZ > cfg.z ? shaftRadius : -shaftRadius);
      const cwBracketZ = (shaftEdgeZ + cwZ) * 0.5;
      const cwBracketLen = Math.max(0.08, Math.abs(cwZ - shaftEdgeZ));
      for (const xSign of [-1, 1]) {
        const cwBracket = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.09, cwBracketLen), liftFrameMat);
        cwBracket.position.set(cwX + xSign * cwRailHalfSpan, fy - 0.14, cwBracketZ);
        liftZoneGroup.add(cwBracket);
      }
    }

    // Recessed architectural shaft pit floor (at minFloor only) & cylindrical stainless hoistway crown cap
    const pitFloor = new THREE.Mesh(new THREE.CylinderGeometry(shaftRadius, shaftRadius, 0.12, 24), skirtDarkMat);
    pitFloor.position.set(cfg.x, minY - 0.42, cfg.z);
    const shaftCap = new THREE.Mesh(
      new THREE.CylinderGeometry(cfg.cabWidth * 0.58, cfg.cabWidth * 0.62, 0.42, 28),
      liftSteelMat
    );
    shaftCap.position.set(cfg.x, minY + totalH, cfg.z);
    liftZoneGroup.add(pitFloor, shaftCap);

    // Curved Panoramic Low-Iron Fresnel Glass Hoistway Shell facing bubbleDir (theta 0..PI -> faces +X when rotY=0, -X when rotY=PI!)
    const curvedShaftGlass = new THREE.Mesh(
      new THREE.CylinderGeometry(shaftRadius, shaftRadius, totalH, 32, 1, true, 0, Math.PI),
      shaftGlassMat
    );
    curvedShaftGlass.position.set(shaftArcCenterX, minY + totalH * 0.5, cfg.z);
    curvedShaftGlass.rotation.y = bubbleDir > 0 ? 0 : Math.PI;
    const sideGlassN = new THREE.Mesh(new THREE.PlaneGeometry(sideLen, totalH), shaftGlassMat);
    sideGlassN.position.set(sideCenterX, minY + totalH * 0.5, cfg.z - shaftRadius);
    const sideGlassS = sideGlassN.clone();
    sideGlassS.position.z = cfg.z + shaftRadius;
    liftZoneGroup.add(curvedShaftGlass, sideGlassN, sideGlassS);

    // Hoistway Portal Arch (Old Wing Speckled Granite + Warm Soffit Downlights, 1UE Champagne-Bronze, Oval Brushed Steel) & Call Button on every served floor!
    for (let f = cfg.minFloor; f <= cfg.maxFloor; f++) {
      const fy = FLOORS[f].y;
      const portalGroup = new THREE.Group();
      portalGroup.position.set(doorX, fy, cfg.z);

      const portalDepth = isOldWingLift ? 0.42 : 0.22;
      const portalXOff = isOldWingLift ? cfg.doorDir * 0.08 : 0;
      const header = new THREE.Mesh(
        new THREE.BoxGeometry(portalDepth, isOldWingLift ? 0.42 : 0.34, cfg.cabDepth + (isOldWingLift ? 0.32 : 0.18)),
        portalSurroundMat
      );
      header.position.set(portalXOff, isOldWingLift ? 3.04 : 3.00, 0);
      const headerGlow = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.04, cfg.cabDepth * 0.86), liftGlowRingMat);
      headerGlow.position.y = 2.83;
      // Illuminated Digital LED Floor Indicator Display centered on lift transom header!
      const ledHousing = new THREE.Mesh(new THREE.BoxGeometry(portalDepth + 0.04, 0.18, 0.56), skirtDarkMat);
      ledHousing.position.set(portalXOff, isOldWingLift ? 3.05 : 3.01, 0);
      const ledReadout = new THREE.Mesh(new THREE.BoxGeometry(portalDepth + 0.06, 0.08, 0.34), liftCyanAccentMat);
      ledReadout.position.set(portalXOff, isOldWingLift ? 3.05 : 3.01, 0);
      portalGroup.add(header, headerGlow, ledHousing, ledReadout);

      // Old Wing deep granite portal soffit warm recessed downlights (#057)
      if (isOldWingLift) {
        for (const dz of [-0.52, 0.52]) {
          const dBezel = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.016, 12), cabDownlightBezelMat);
          dBezel.position.set(portalXOff + cfg.doorDir * 0.10, 2.825, dz);
          const dLight = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.018, 12), cabWarmLightMat);
          dLight.position.set(portalXOff + cfg.doorDir * 0.10, 2.822, dz);
          portalGroup.add(dBezel, dLight);
        }
      }

      for (const zSide of [-cfg.cabDepth * (isOldWingLift ? 0.39 : 0.37), cfg.cabDepth * (isOldWingLift ? 0.39 : 0.37)]) {
        const jamb = new THREE.Mesh(
          new THREE.BoxGeometry(portalDepth, isOldWingLift ? 3.24 : 3.08, cfg.cabDepth * (isOldWingLift ? 0.26 : 0.22)),
          portalSurroundMat
        );
        jamb.position.set(portalXOff, isOldWingLift ? 1.62 : 1.54, zSide);
        portalGroup.add(jamb);
      }

      // Hoistway landing doors on non-docked floors: recessed brushed-stainless (Old Wing), brushed champagne-bronze (1UE), or framed glass (Oval/Rainforest)!
      if (f !== cfg.initialFloor) {
        const doorRecessX = isOldWingLift ? -cfg.doorDir * 0.07 : 0;
        const doorPaneL = new THREE.Mesh(new THREE.BoxGeometry(0.05, 2.74, cfg.cabDepth * 0.26), liftDoorPaneMat);
        doorPaneL.position.set(doorRecessX, 1.40, -cfg.cabDepth * 0.13);
        const doorPaneR = doorPaneL.clone();
        doorPaneR.position.z = cfg.cabDepth * 0.13;
        const doorSeam = new THREE.Mesh(new THREE.BoxGeometry(0.07, 2.76, 0.032), skirtDarkMat);
        doorSeam.position.set(doorRecessX, 1.40, 0);
        const doorStileL = new THREE.Mesh(new THREE.BoxGeometry(0.07, 2.76, 0.06), liftDoorStileMat);
        doorStileL.position.set(doorRecessX, 1.40, -cfg.cabDepth * 0.26);
        const doorStileR = doorStileL.clone();
        doorStileR.position.z = cfg.cabDepth * 0.26;
        portalGroup.add(doorPaneL, doorPaneR, doorSeam, doorStileL, doorStileR);
      }

      // Brushed-Steel Hall Call Button Pillar with Glowing Directional Call Halo
      const callHousing = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.42, 0.16), liftSteelMat);
      callHousing.position.set(portalXOff + cfg.doorDir * (portalDepth * 0.5 + 0.02), 1.18, cfg.cabDepth * 0.56);
      const callBtn = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.18, 0.08), liftCyanAccentMat);
      callBtn.position.set(portalXOff + cfg.doorDir * (portalDepth * 0.5 + 0.03), 1.18, cfg.cabDepth * 0.56);
      portalGroup.add(callHousing, callBtn);

      liftZoneGroup.add(portalGroup);

      interactables.push({
        id: `call-${cfg.id}-f${f}`,
        position: new THREE.Vector3(doorX + cfg.doorDir * 0.5, fy + 1.2, cfg.z),
        radius: 3.6,
        prompt: `[E] Call / Board ${cfg.name} (${FLOORS[f].code})`,
        actionType: 'call-elevator',
        elevatorId: cfg.id,
        floorIndex: f
      });
    }

    // Dynamic Sleek Dark-Granite Counterweight Frame Riding Smoothly Opposite the Cab!
    const startY = FLOORS[cfg.initialFloor].y;
    const cwH = 2.68;
    const counterweightGroup = new THREE.Group();
    counterweightGroup.position.set(cwX, computeCounterweightY({ minY, maxY }, startY), cwZ);

    // Structural gunmetal steel crosshead top/bottom beams & side vertical channel stiles
    const cwTopBeam = new THREE.Mesh(
      new THREE.BoxGeometry(cwSpanX + 0.08, 0.14, cwThicknessZ + 0.04),
      cwFrameSteelMat
    );
    cwTopBeam.position.y = cwH * 0.5 - 0.04;
    const cwBotBeam = cwTopBeam.clone();
    cwBotBeam.position.y = -cwH * 0.5 + 0.04;
    counterweightGroup.add(cwTopBeam, cwBotBeam);

    for (const xSign of [-1, 1]) {
      const cwStile = new THREE.Mesh(
        new THREE.BoxGeometry(0.075, cwH, cwThicknessZ + 0.03),
        cwFrameSteelMat
      );
      cwStile.position.x = xSign * (cwSpanX * 0.5);
      counterweightGroup.add(cwStile);

      // Precision top & bottom guide-shoe slippers riding directly on twin T-rails
      for (const ySign of [-1, 1]) {
        const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.16, 0.095), liftSteelMat);
        shoe.position.set(xSign * (cwSpanX * 0.5 + 0.04), ySign * (cwH * 0.5 - 0.08), 0);
        counterweightGroup.add(shoe);
      }
    }

    // 7 Stacked Machined Dark-Granite Counterweight Filler Slabs with crisp architectural shadow reveals + vertical clamping rods
    const slabCount = 7;
    const slabPitch = 0.34;
    const slabStartY = -((slabCount - 1) * slabPitch) * 0.5;
    for (let s = 0; s < slabCount; s++) {
      const graniteSlab = new THREE.Mesh(
        new THREE.BoxGeometry(cwSpanX - 0.09, 0.295, cwThicknessZ),
        cwGraniteMat
      );
      graniteSlab.position.y = slabStartY + s * slabPitch;
      counterweightGroup.add(graniteSlab);
    }
    for (const rodX of [-cwSpanX * 0.26, cwSpanX * 0.26]) {
      const clampRod = new THREE.Mesh(
        new THREE.CylinderGeometry(0.014, 0.014, cwH - 0.10, 6),
        liftSteelMat
      );
      clampRod.position.set(rodX, 0, cwThicknessZ * 0.5 + 0.01);
      const clampRodBack = clampRod.clone();
      clampRodBack.position.z = -(cwThicknessZ * 0.5 + 0.01);
      counterweightGroup.add(clampRod, clampRodBack);
    }
    // Overhead rope hitch pulley block on counterweight crosshead
    const cwPulley = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, cwThicknessZ * 0.72, 14),
      liftSteelMat
    );
    cwPulley.rotation.x = Math.PI / 2;
    cwPulley.position.y = cwH * 0.5 + 0.10;
    counterweightGroup.add(cwPulley);
    liftZoneGroup.add(counterweightGroup);

    // Moving Iconic 1 Utama Curved Panoramic Glass Bubble Cab (auto-oriented by cfg.doorDir!)
    const cabGroup = new THREE.Group();
    cabGroup.position.set(cfg.x, startY, cfg.z);
    cabGroup.rotation.y = cfg.doorDir > 0 ? Math.PI : 0;

    // Seamless D-Shaped Honed Marble Floor & Brushed-Steel Roof (ZERO square corners poking through curved glass bubble!)
    const cabBubbleR = isOvalTwin ? cfg.cabDepth * 0.49 : cfg.cabDepth * 0.44;
    const cabArcX = 0.02;
    const rearLen = cfg.cabWidth * 0.5 + cabArcX;
    const rearCenterX = -cfg.cabWidth * 0.5 + rearLen * 0.5;

    const cabFloorRear = new THREE.Mesh(
      new THREE.BoxGeometry(rearLen, 0.16, cabBubbleR * 2),
      cabMarbleFloorMat
    );
    cabFloorRear.position.set(rearCenterX, -0.02, 0);
    const cabFloorFront = new THREE.Mesh(
      new THREE.CylinderGeometry(cabBubbleR, cabBubbleR, 0.16, 32, 1, false, 0, Math.PI),
      cabMarbleFloorMat
    );
    cabFloorFront.position.set(cabArcX, -0.02, 0);

    const cabBaseDome = new THREE.Mesh(
      new THREE.CylinderGeometry(cabBubbleR * 0.98, cabBubbleR * 0.72, 0.28, 28),
      liftSteelMat
    );
    cabBaseDome.position.set(cabArcX, -0.22, 0);

    const cabRoofRear = new THREE.Mesh(
      new THREE.BoxGeometry(rearLen, 0.16, cabBubbleR * 2),
      liftSteelMat
    );
    cabRoofRear.position.set(rearCenterX, 2.98, 0);
    const cabRoofFront = new THREE.Mesh(
      new THREE.CylinderGeometry(cabBubbleR, cabBubbleR, 0.16, 32, 1, false, 0, Math.PI),
      liftSteelMat
    );
    cabRoofFront.position.set(cabArcX, 2.98, 0);

    const cabTopCrown = new THREE.Mesh(
      new THREE.CylinderGeometry(cabBubbleR * 0.78, cabBubbleR * 0.98, 0.24, 28),
      liftSteelMat
    );
    cabTopCrown.position.set(cabArcX, 3.16, 0);
    cabGroup.add(cabFloorRear, cabFloorFront, cabBaseDome, cabRoofRear, cabRoofFront, cabTopCrown);

    // Warm Champagne Architectural Rear Half-Halo Rings (strictly hugging curved panoramic bubble perimeter!)
    const bottomHalo = new THREE.Mesh(
      new THREE.TorusGeometry(cabBubbleR + 0.015, 0.032, 8, 32, Math.PI),
      liftGlowRingMat
    );
    bottomHalo.rotation.x = Math.PI / 2;
    bottomHalo.rotation.z = -Math.PI / 2;
    bottomHalo.position.set(cabArcX, -0.06, 0);
    const topHalo = bottomHalo.clone();
    topHalo.position.set(cabArcX, 3.00, 0);
    cabGroup.add(bottomHalo, topHalo);

    // Interior Warm Backlit Frosted-Acrylic Rear-Side Valence / Cove Panels (emissiveIntensity: 0.85)
    // 1) Upper curved cove valence ribbon tucked cleanly beneath ceiling (above eye-line, unmistakable luminous crown!)
    const upperCurvedValence = new THREE.Mesh(
      new THREE.CylinderGeometry(cabBubbleR - 0.04, cabBubbleR - 0.04, 0.22, 32, 1, true, 0, Math.PI),
      cabBacklitAcrylicMat
    );
    upperCurvedValence.position.set(cabArcX, 2.79, 0);
    // 2) Rear transom backlit frosted-acrylic valence header above sliding doorway
    const rearTransomValence = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.24, cabBubbleR * 1.92),
      cabBacklitAcrylicMat
    );
    rearTransomValence.position.set(-cfg.cabWidth * 0.45, 2.77, 0);
    const rearTransomTrim = new THREE.Mesh(
      new THREE.BoxGeometry(0.10, 0.028, cabBubbleR * 1.94),
      cabGoldRailMat
    );
    rearTransomTrim.position.set(-cfg.cabWidth * 0.45, 2.64, 0);
    cabGroup.add(upperCurvedValence, rearTransomValence, rearTransomTrim);

    // 3) Luminous warm backlit frosted-acrylic rear-side interior wall panels flanking the straight cab sides
    const sidePanelLen = 1.12;
    const sidePanelCenterX = -0.66;
    for (const zSign of [-1, 1]) {
      const zPanel = zSign * (cabBubbleR - 0.035);
      const sideAcrylic = new THREE.Mesh(
        new THREE.BoxGeometry(sidePanelLen, 2.34, 0.045),
        cabBacklitAcrylicMat
      );
      sideAcrylic.position.set(sidePanelCenterX, 1.48, zPanel);

      const kickPlate = new THREE.Mesh(
        new THREE.BoxGeometry(sidePanelLen + 0.04, 0.24, 0.065),
        liftSteelMat
      );
      kickPlate.position.set(sidePanelCenterX, 0.18, zPanel);

      // Subtle warm lower architectural floor-wash cove strip & champagne-gold horizontal reveal bars
      const baseCove = new THREE.Mesh(
        new THREE.BoxGeometry(sidePanelLen, 0.035, 0.055),
        liftGlowRingMat
      );
      baseCove.position.set(sidePanelCenterX, 0.31, zPanel - zSign * 0.01);

      for (const barY of [0.98, 2.02, 2.66]) {
        const revealBar = new THREE.Mesh(
          new THREE.BoxGeometry(sidePanelLen + 0.04, 0.026, 0.068),
          cabGoldRailMat
        );
        revealBar.position.set(sidePanelCenterX, barY, zPanel);
        cabGroup.add(revealBar);
      }

      // Slim vertical stainless edge stiles framing the backlit side panel (ZERO bars inside curved panoramic glass!)
      for (const stileX of [-1.22, cabArcX]) {
        const stile = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 2.88, 10), liftSteelMat);
        stile.position.set(stileX, 1.46, zSign * cabBubbleR);
        cabGroup.add(stile);
      }
      cabGroup.add(sideAcrylic, kickPlate, baseCove);
    }

    // Refined Architectural Coffered Ceiling Soffit + Crisp Warm Recessed Ceiling Downlight Rings!
    const soffitRear = new THREE.Mesh(
      new THREE.BoxGeometry(rearLen - 0.08, 0.016, cabBubbleR * 1.92),
      cabCeilingSoffitMat
    );
    soffitRear.position.set(rearCenterX, 2.895, 0);
    const soffitFront = new THREE.Mesh(
      new THREE.CylinderGeometry(cabBubbleR - 0.05, cabBubbleR - 0.05, 0.016, 32, 1, false, 0, Math.PI),
      cabCeilingSoffitMat
    );
    soffitFront.position.set(cabArcX, 2.895, 0);
    cabGroup.add(soffitRear, soffitFront);

    // Central concentric recessed ceiling halo ring + backlit frosted ceiling medallion
    const centerBezel = new THREE.Mesh(
      new THREE.TorusGeometry(0.47, 0.022, 8, 32),
      cabDownlightBezelMat
    );
    centerBezel.rotation.x = Math.PI / 2;
    centerBezel.position.set(0.04, 2.882, 0);
    const centerGlowRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.425, 0.020, 8, 32),
      cabWarmLightMat
    );
    centerGlowRing.rotation.x = Math.PI / 2;
    centerGlowRing.position.set(0.04, 2.882, 0);
    const centerMedallion = new THREE.Mesh(
      new THREE.CylinderGeometry(0.38, 0.38, 0.016, 24),
      cabBacklitAcrylicMat
    );
    centerMedallion.position.set(0.04, 2.886, 0);
    cabGroup.add(centerBezel, centerGlowRing, centerMedallion);

    // 6 Crisp Warm Recessed Perimeter Ceiling Downlight Rings (4 curved canopy arc + 2 rear entry!)
    const downlightCoords = [
      [-0.78, -cabBubbleR * 0.48],
      [-0.78, cabBubbleR * 0.48],
      ...[-Math.PI * 0.34, -Math.PI * 0.12, Math.PI * 0.12, Math.PI * 0.34].map((ang) => [
        cabArcX + Math.cos(ang) * (cabBubbleR * 0.72),
        Math.sin(ang) * (cabBubbleR * 0.72)
      ])
    ];
    for (const [dlx, dlz] of downlightCoords) {
      const bezel = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.018, 8, 18), cabDownlightBezelMat);
      bezel.rotation.x = Math.PI / 2;
      bezel.position.set(dlx, 2.882, dlz);
      const ledRing = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.015, 8, 18), cabWarmLightMat);
      ledRing.rotation.x = Math.PI / 2;
      ledRing.position.set(dlx, 2.881, dlz);
      const ledDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.012, 14), cabWarmLightMat);
      ledDisc.position.set(dlx, 2.884, dlz);
      cabGroup.add(bezel, ledRing, ledDisc);
    }

    // Balanced warm interior PointLight on BOTH staggered Oval panoramic lifts (GF & 1F) — crisp luxury legibility, zero floor star-blobs!
    if (isOvalTwin) {
      liftCabLight = new THREE.PointLight('#ffe0a8', 9.5, 13, 1.8);
      liftCabLight.position.set(0.12, 2.38, 0);
      cabGroup.add(liftCabLight);
    }

    // Curved Champagne-Gold Interior Handrail + Minimal Standoff Brackets
    const innerRail = new THREE.Mesh(
      new THREE.TorusGeometry(cabBubbleR - 0.11, 0.030, 8, 28, Math.PI),
      cabGoldRailMat
    );
    innerRail.rotation.x = Math.PI / 2;
    innerRail.rotation.z = -Math.PI / 2;
    innerRail.position.set(cabArcX, 0.98, 0);
    // Brushed-Steel COP Interior Floor-Selector Button Panel + Illuminated Warm Floor Button Dots!
    const copPanel = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.24, 0.24), liftSteelMat);
    copPanel.position.set(-cfg.cabWidth * 0.44, 1.32, -(cabBubbleR - 0.22));
    const copScreen = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.16, 0.16), liftCyanAccentMat);
    copScreen.position.set(-cfg.cabWidth * 0.44, 1.76, -(cabBubbleR - 0.22));
    for (let b = 0; b < 5; b++) {
      const btn = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.045, 0.045), liftGlowRingMat);
      btn.position.set(-cfg.cabWidth * 0.44, 1.04 + b * 0.12, -(cabBubbleR - 0.22));
      cabGroup.add(btn);
    }
    cabGroup.add(innerRail, copPanel, copScreen);

    // Unobstructed Crystal-Clear Semi-Cylindrical Curved Panoramic Glass Bubble Enclosure (theta 0..PI -> faces local +X = world bubbleDir!)
    const bubbleGeo = new THREE.CylinderGeometry(
      cabBubbleR,
      cabBubbleR,
      2.86,
      32,
      1,
      true,
      0,
      Math.PI
    );
    const bubbleMesh = new THREE.Mesh(bubbleGeo, liftBubbleGlassMat);
    bubbleMesh.position.set(cabArcX, 1.46, 0);
    bubbleMesh.renderOrder = 1;
    cabGroup.add(bubbleMesh);

    // Framed Wing-Matched Center-Parting Automatic Sliding Cab Doors (tuck cleanly inside shaftRadius when open — zero protrusion outside shaft!)
    const makeSlidingDoor = (zInit) => {
      const dg = new THREE.Group();
      dg.position.set(-cfg.cabWidth * 0.48, 1.38, zInit);
      const pane = new THREE.Mesh(new THREE.BoxGeometry(0.05, 2.66, cfg.cabDepth * 0.26), liftDoorPaneMat);
      if (liftDoorPaneMat === liftBubbleGlassMat) pane.renderOrder = 1;
      const topRail = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.09, cfg.cabDepth * 0.27), liftDoorStileMat);
      topRail.position.y = 1.30;
      const botRail = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.09, cfg.cabDepth * 0.27), liftDoorStileMat);
      botRail.position.y = -1.30;
      const innerStile = new THREE.Mesh(new THREE.BoxGeometry(0.07, 2.68, 0.05), liftDoorStileMat);
      innerStile.position.z = zInit < 0 ? cfg.cabDepth * 0.125 : -cfg.cabDepth * 0.125;
      dg.add(pane, topRail, botRail, innerStile);
      return dg;
    };
    const leftDoor = makeSlidingDoor(-cfg.cabDepth * 0.13);
    const rightDoor = makeSlidingDoor(cfg.cabDepth * 0.13);
    leftDoor.userData.noMerge = true;
    rightDoor.userData.noMerge = true;
    cabGroup.add(leftDoor, rightDoor);
    cabGroup.userData.noMerge = true;
    counterweightGroup.userData.noMerge = true;

    liftZoneGroup.add(cabGroup);

    // Locally batch static sub-meshes inside each moving counterweight, sliding door leaf, panoramic cab & shaft hoistway!
    // Excludes moving cabGroup & counterweightGroup so they glide smoothly while slashing ~280+ shaft & glass draw calls!
    batchGroupLocal(counterweightGroup);
    batchGroupLocal(leftDoor);
    batchGroupLocal(rightDoor);
    batchGroupLocal(cabGroup, [leftDoor, rightDoor]);
    batchGroupLocal(liftZoneGroup, [cabGroup, counterweightGroup]);

    const liftZone = {
      group: liftZoneGroup,
      id: cfg.id,
      cx: cfg.x,
      minFloor: cfg.minFloor,
      maxFloor: cfg.maxFloor,
      isOpenAtrium: isOvalTwin || isOldWingLift || cfg.id === 'rainforest-garden-lift',
      cabLight: liftCabLight
    };
    liftZoneGroups.push(liftZone);

    elevatorInstances.push({
      ...cfg,
      minY,
      maxY,
      cabGroup,
      counterweightGroup,
      leftDoor,
      rightDoor,
      zone: liftZone,
      currentY: startY,
      targetFloor: cfg.initialFloor,
      currentFloor: cfg.initialFloor,
      state: 'open', // 'open' | 'closing' | 'moving' | 'opening'
      doorOpenAmount: 1.0 // 0 = closed, 1 = open
    });
  }

  // Per-floor & wing visibility culling driven every frame & teleport by main.js
  let lastVisKey = '';
  function updateVisibility(floorIdx, px = 0, pz = 0, force = false) {
    const f = Number.isFinite(floorIdx) ? floorIdx : 1;
    const x = Number.isFinite(px) ? px : 0;
    const key = `${f}_${Math.round(x / 4)}`;
    if (!force && key === lastVisKey) return;
    lastVisKey = key;

    let anyEscChanged = false;
    for (const ez of escZoneGroups) {
      const dx = Math.abs(x - ez.cx);
      let vis = false;
      if (ez.isOval) {
        // 6-story open Oval atrium: keep criss-crossing Oval escalators visible within 86m horizontal range
        vis = dx <= 86 && f >= ez.minFloor && f <= ez.maxFloor + 1;
      } else if (ez.isOpenAtrium) {
        // Multi-floor open Rainforest / Old Wing / Promenade atria
        vis = dx <= 76 && f >= ez.minFloor && f <= ez.maxFloor + 1;
      } else {
        // Enclosed wing escalators (1UE): active connecting floors & local wing only
        vis = dx <= 68 && (f === ez.minFloor || f === ez.maxFloor);
      }
      if (ez.group.visible !== vis) {
        ez.group.visible = vis;
        anyEscChanged = true;
      }
    }

    for (const lz of liftZoneGroups) {
      const dx = Math.abs(x - lz.cx);
      const inFloorRange = f >= lz.minFloor && f <= lz.maxFloor;
      const vis = dx <= (lz.isOpenAtrium ? 86 : 72) && inFloorRange;
      lz.group.visible = vis;
      if (lz.cabLight) {
        lz.cabLight.visible = vis && dx <= 52;
      }
    }

    if (anyEscChanged || force) {
      stepsVisibilityDirty = true;
      syncEscalatorSteps();
    }
  }

  function setActiveFloor(floorIdx, camPos = null, force = false) {
    updateVisibility(floorIdx, camPos ? camPos.x : 0, camPos ? camPos.z : 0, force);
  }

  function commandElevator(elevatorId, destFloor, express = false) {
    const lift = elevatorInstances.find((e) => e.id === elevatorId);
    if (!lift) return false;
    const clamped = Math.max(lift.minFloor, Math.min(lift.maxFloor, destFloor));
    lift.expressMode = express;
    if (lift.currentFloor === clamped && Math.abs(lift.currentY - FLOORS[clamped].y) < 0.15) {
      lift.targetFloor = clamped;
      lift.state = 'open';
      lift.doorOpenAmount = 1.0;
      return true;
    }
    lift.targetFloor = clamped;
    if (lift.state === 'open' || lift.state === 'opening') {
      lift.state = 'closing';
    }
    return true;
  }

  function getEscalatorConveyor(px, py, pz) {
    let bestHit = null;
    let bestYDiff = Infinity;
    for (const esc of escalatorData) {
      if (Math.abs(pz - esc.z) > esc.width * 0.78) continue;
      const xLo = Math.min(esc.xStart, esc.xEnd) - 1.45;
      const xHi = Math.max(esc.xStart, esc.xEnd) + 1.45;
      if (px < xLo || px > xHi) continue;
      const t = THREE.MathUtils.clamp((px - esc.xStart) / esc.dx, 0, 1);
      const rampY = esc.y0 + t * esc.dy;
      const yDiff = Math.abs(py - rampY);
      if (yDiff < 1.85 && yDiff < bestYDiff) {
        bestYDiff = yDiff;
        bestHit = {
          esc,
          t,
          rampY,
          vx: esc.direction * Math.sign(esc.dx) * 2.65
        };
      }
    }
    return bestHit;
  }

  function getActiveElevatorUnderPlayer(px, py, pz) {
    for (const lift of elevatorInstances) {
      const hw = lift.cabWidth * 0.54;
      const hd = lift.cabDepth * 0.48;
      if (
        px >= lift.x - hw - 0.25 &&
        px <= lift.x + hw + 0.25 &&
        Math.abs(pz - lift.z) <= hd &&
        Math.abs(py - lift.currentY) <= 1.65
      ) {
        return lift;
      }
    }
    return null;
  }

  function boardElevator(elevatorId, floorIndex, player) {
    const lift = elevatorInstances.find((e) => e.id === elevatorId);
    if (!lift) return false;
    const clamped = Math.max(lift.minFloor, Math.min(lift.maxFloor, floorIndex));
    lift.currentFloor = clamped;
    lift.targetFloor = clamped;
    lift.currentY = FLOORS[clamped].y;
    lift.cabGroup.position.y = lift.currentY;
    lift.counterweightGroup.position.y = computeCounterweightY(lift, lift.currentY);
    lift.state = 'open';
    lift.doorOpenAmount = 1.0;
    const slide = lift.cabDepth * 0.245;
    lift.leftDoor.position.z = -lift.cabDepth * 0.13 - slide;
    lift.rightDoor.position.z = lift.cabDepth * 0.13 + slide;
    if (player) {
      player.floorIndex = clamped;
      player.footPos.set(lift.x + lift.doorDir * 0.45, lift.currentY, lift.z);
      player.yaw = lift.doorDir > 0 ? -Math.PI / 2 : Math.PI / 2; // Face cleanly out the open panoramic glass doors!
      player.pitch = -0.02;
      player.ridingElevator = lift;
      if (document.pointerLockElement) document.exitPointerLock();
    }
    return true;
  }

  let escStepAccum = 0;
  function update(dt) {
    // Animate all physical 3D staircase escalator steps at 30 Hz (imperceptible vs 60 Hz, halves matrix upload cost)
    escPhase = (escPhase + dt * 0.085) % 1;
    escStepAccum += dt;
    if (stepsVisibilityDirty || escStepAccum >= 1 / 30) {
      escStepAccum = 0;
      syncEscalatorSteps();
    }

    // Update Panoramic Glass Elevators
    for (const lift of elevatorInstances) {
      if (lift.zone && !lift.zone.group.visible && lift.state === 'open') continue;
      const targetY = FLOORS[lift.targetFloor].y;

      if (lift.state === 'closing') {
        const doorSpd = lift.expressMode ? 3.6 : 2.1;
        lift.doorOpenAmount = Math.max(0, lift.doorOpenAmount - dt * doorSpd);
        if (lift.doorOpenAmount <= 0.01) {
          lift.doorOpenAmount = 0;
          lift.state = 'moving';
        }
      } else if (lift.state === 'moving') {
        const diff = targetY - lift.currentY;
        const dist = Math.abs(diff);
        if (dist < 0.04) {
          lift.currentY = targetY;
          lift.currentFloor = lift.targetFloor;
          lift.state = 'opening';
          lift.expressMode = false;
          if (onLiftArrived) onLiftArrived(lift);
        } else {
          // Smooth cruise up to 5.8 m/s (or 14 m/s when empty express summoned)
          const maxSpd = lift.expressMode ? 14.0 : 5.8;
          const speed = Math.min(maxSpd, Math.max(1.4, dist * (lift.expressMode ? 3.5 : 2.0)));
          lift.currentY += Math.sign(diff) * Math.min(dist, speed * dt);
          // Update nearest floor display
          let nearest = lift.minFloor;
          let bestD = Infinity;
          for (let f = lift.minFloor; f <= lift.maxFloor; f++) {
            const d = Math.abs(FLOORS[f].y - lift.currentY);
            if (d < bestD) {
              bestD = d;
              nearest = f;
            }
          }
          lift.currentFloor = nearest;
        }
      } else if (lift.state === 'opening') {
        lift.doorOpenAmount = Math.min(1, lift.doorOpenAmount + dt * 2.4);
        if (lift.doorOpenAmount >= 0.99) {
          lift.doorOpenAmount = 1;
          lift.state = 'open';
        }
      }

      lift.cabGroup.position.y = lift.currentY;
      lift.counterweightGroup.position.y = computeCounterweightY(lift, lift.currentY);
      const slide = lift.doorOpenAmount * (lift.cabDepth * 0.245);
      lift.leftDoor.position.z = -lift.cabDepth * 0.13 - slide;
      lift.rightDoor.position.z = lift.cabDepth * 0.13 + slide;
    }
  }

  return {
    root,
    elevatorInstances,
    commandElevator,
    boardElevator,
    getEscalatorConveyor,
    getActiveElevatorUnderPlayer,
    updateVisibility,
    setActiveFloor,
    update
  };
}
