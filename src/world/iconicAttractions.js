import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { BOUNDS, FLOORS } from '../data/mallLayout.js';
import { internMaterial } from '../engine/materialRegistry.js';
import { compileStaticBatch, batchMovingSubtree } from '../engine/chunkCompiler.js';
import { fitFillText } from '../graphics/textFit.js';

function internSubtreeMaterials(rootObj) {
  if (!rootObj) return;
  rootObj.traverse((node) => {
    if (!node.isMesh || !node.material) return;
    if (Array.isArray(node.material)) {
      for (let i = 0; i < node.material.length; i++) {
        node.material[i] = internMaterial(node.material[i]);
      }
    } else {
      node.material = internMaterial(node.material);
    }
  });
}

function freezeStaticSubtree(rootObj, animatedSet) {
  if (!rootObj) return;
  rootObj.updateMatrixWorld(true);
  rootObj.traverse((node) => {
    if (node.isSkinnedMesh || node.isBone) return;
    if (animatedSet && animatedSet.has(node)) return;
    // Keep descendants of animated roots unfrozen if any SkinnedMesh or animated child lives under them
    node.matrixAutoUpdate = false;
  });
}
import { createSculptedHumanRig } from './humanRig.js';
import {
  createRoadAsphaltTexture,
  createUrbanGroundTexture,
  createSkyscraperCurtainTexture,
  createOneWorldHotelTexture,
  createPerforatedNetTexture,
  createTeakBoardwalkMaps,
  createPalmFrondTexture,
  createHangingVineTexture,
  createMossyRockMaps,
  createRiverPebbleTexture,
  createContactShadowTexture,
  createGalleryArtworkTexture,
  createSignBoardTexture,
  createSecretGardenArchTexture,
  createMaimaiScreenTexture,
  createBowlingScoreTexture,
  createStrikeZoneTexture,
  createWayfindingTexture,
  createSilverMosaicMaps,
  createRainforestBridgeStripeTexture,
  createBroadleafCanopyClusterTexture,
  createAerialRootCurtainTexture
} from '../graphics/proceduralTextures.js';

function fitStrokeText(ctx, text, x, y, maxW, minPx = 9) {
  const origFont = ctx.font;
  const m = origFont.match(/(\d+(?:\.\d+)?)px/);
  if (m && maxW > 0) {
    const origPx = parseFloat(m[1]);
    const measured = ctx.measureText(text).width;
    if (measured > maxW) {
      const scaledPx = Math.max(minPx, Math.floor(origPx * (maxW / measured)));
      ctx.font = origFont.replace(/(\d+(?:\.\d+)?)px/, `${scaledPx}px`);
    }
  }
  ctx.strokeText(text, x, y, maxW);
  ctx.font = origFont;
}

function tagSignageTexture(tex) {
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.anisotropy = 8;
  tex.userData = { ...(tex.userData || {}), isSignage: true };
  return tex;
}
import {
  createKoiPondWaterMaterial,
  createWaterfallMaterial,
  createFlowRiderWaveMaterial,
  createWindTunnelVortexMaterial,
  createVolumetricGodRayMaterial
} from '../graphics/shaders.js';

// Shared High-Craft Botanical & Natural Asset Generators (Batched cleanly by collapseStaticMeshes!)
let sharedBotanicalMats = null;
function getBotanicalMaterials() {
  if (sharedBotanicalMats) return sharedBotanicalMats;
  const frondTex = createPalmFrondTexture();
  const vineTex = createHangingVineTexture(false);
  const flowerVineTex = createHangingVineTexture(true);
  const rockMaps = createMossyRockMaps();
  const pebbleTex = createRiverPebbleTexture();

  // Soft radial foam froth sprite for waterfall impact (ZERO solid white cylinders!)
  const foamCanvas = document.createElement('canvas');
  foamCanvas.width = foamCanvas.height = 256;
  const fCtx = foamCanvas.getContext('2d');
  const fg = fCtx.createRadialGradient(128, 128, 12, 128, 128, 122);
  fg.addColorStop(0.0, 'rgba(235, 249, 255, 0.72)');
  fg.addColorStop(0.35, 'rgba(205, 240, 252, 0.42)');
  fg.addColorStop(0.72, 'rgba(170, 226, 245, 0.14)');
  fg.addColorStop(1.0, 'rgba(170, 226, 245, 0.0)');
  fCtx.fillStyle = fg;
  fCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 65; i++) {
    const ang = (i * 2.39996);
    const rad = Math.sqrt(i / 65) * 96;
    fCtx.fillStyle = `rgba(255,255,255,${0.12 + (i % 4) * 0.06})`;
    fCtx.beginPath();
    fCtx.arc(128 + Math.cos(ang) * rad, 128 + Math.sin(ang) * rad, 3 + (i % 6) * 2.2, 0, Math.PI * 2);
    fCtx.fill();
  }
  const foamTex = new THREE.CanvasTexture(foamCanvas);
  foamTex.colorSpace = THREE.SRGBColorSpace;

  // Lift karst limestone albedo cleanly to sunlit Malaysian karst (#7a7468 wet / #789660 mossy) — ZERO crushed black crevices!
  const buildLiftedKarstTex = (baseHex, mossHex) => {
    const c = document.createElement('canvas');
    c.width = c.height = 512;
    const ctx = c.getContext('2d');
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 512, 512);
    if (rockMaps.map && rockMaps.map.image) {
      ctx.globalAlpha = 0.42;
      ctx.drawImage(rockMaps.map.image, 0, 0, 512, 512);
      ctx.globalAlpha = 1.0;
    }
    // Soft warm mineral limestone mottling & pale calcareous strata streaks
    for (let i = 0; i < 220; i++) {
      const rx = ((i * 73) % 512);
      const ry = ((i * 139) % 512);
      const rw = 24 + (i % 5) * 16;
      const rh = 7 + (i % 4) * 5;
      ctx.fillStyle = i % 3 === 0 ? 'rgba(186, 178, 162, 0.22)' : i % 3 === 1 ? 'rgba(118, 112, 98, 0.18)' : mossHex;
      ctx.fillRect(rx - rw * 0.5, ry - rh * 0.5, rw, rh);
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(2, 2);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  };
  const liftedWetKarstTex = buildLiftedKarstTex('#847e72', 'rgba(120, 150, 96, 0.16)');
  const liftedMossKarstTex = buildLiftedKarstTex('#7c9a64', 'rgba(104, 138, 76, 0.28)');

  // Alpha-cutout dense botanical shrub sprig card (for 3D instanced green & burgundy-tipped rooftop hedges!)
  const shrubC = document.createElement('canvas');
  shrubC.width = shrubC.height = 256;
  const sCtx = shrubC.getContext('2d');
  sCtx.clearRect(0, 0, 256, 256);
  for (let i = 0; i < 58; i++) {
    const a = i * 2.39996;
    const rad = Math.sqrt(i / 58) * 102;
    const lx = 128 + Math.cos(a) * rad;
    const ly = 128 + Math.sin(a) * rad;
    const lw = 18 + (i % 5) * 5;
    const lh = 30 + (i % 4) * 7;
    sCtx.save();
    sCtx.translate(lx, ly);
    sCtx.rotate(a + ((i % 3) - 1) * 0.45);
    const lLum = 185 + (i % 5) * 15;
    sCtx.fillStyle = `rgb(${lLum}, ${lLum}, ${lLum})`;
    sCtx.beginPath();
    sCtx.ellipse(0, 0, lw * 0.5, lh * 0.5, 0, 0, Math.PI * 2);
    sCtx.fill();
    sCtx.strokeStyle = 'rgba(255,255,255,0.45)';
    sCtx.lineWidth = 1.4;
    sCtx.beginPath();
    sCtx.moveTo(0, -lh * 0.42);
    sCtx.lineTo(0, lh * 0.42);
    sCtx.stroke();
    sCtx.restore();
  }
  const shrubLeafTex = new THREE.CanvasTexture(shrubC);
  shrubLeafTex.colorSpace = THREE.SRGBColorSpace;

  // Alpha-cutout split-leaf Monstera Deliciosa & veined Elephant-Ear Alocasia leaf textures for Secret Garden understory!
  const monC = document.createElement('canvas');
  monC.width = monC.height = 256;
  const mCtx = monC.getContext('2d');
  mCtx.clearRect(0, 0, 256, 256);
  const monG = mCtx.createRadialGradient(128, 132, 14, 128, 128, 114);
  monG.addColorStop(0, '#2d7a3e');
  monG.addColorStop(0.65, '#1f6331');
  monG.addColorStop(1, '#144922');
  mCtx.fillStyle = monG;
  mCtx.beginPath();
  mCtx.moveTo(128, 22);
  mCtx.bezierCurveTo(222, 42, 236, 178, 168, 224);
  mCtx.quadraticCurveTo(142, 238, 128, 206);
  mCtx.quadraticCurveTo(114, 238, 88, 224);
  mCtx.bezierCurveTo(20, 178, 34, 42, 128, 22);
  mCtx.closePath();
  mCtx.fill();
  // Fenestration leaf splits (punch clean alpha cutouts!)
  mCtx.globalCompositeOperation = 'destination-out';
  for (const side of [-1, 1]) {
    for (let s = 0; s < 4; s++) {
      const sy = 64 + s * 38;
      mCtx.beginPath();
      mCtx.ellipse(128 + side * 78, sy, 46, 7.5, side * -0.26, 0, Math.PI * 2);
      mCtx.fill();
    }
  }
  mCtx.globalCompositeOperation = 'source-over';
  mCtx.strokeStyle = '#6db36b';
  mCtx.lineWidth = 4;
  mCtx.beginPath();
  mCtx.moveTo(128, 212);
  mCtx.lineTo(128, 32);
  mCtx.stroke();
  const monsteraTex = new THREE.CanvasTexture(monC);
  monsteraTex.colorSpace = THREE.SRGBColorSpace;

  const eleC = document.createElement('canvas');
  eleC.width = eleC.height = 256;
  const eCtx = eleC.getContext('2d');
  eCtx.clearRect(0, 0, 256, 256);
  const eleG = eCtx.createLinearGradient(128, 16, 128, 240);
  eleG.addColorStop(0, '#3a8c44');
  eleG.addColorStop(0.55, '#256c32');
  eleG.addColorStop(1, '#184c23');
  eCtx.fillStyle = eleG;
  eCtx.beginPath();
  eCtx.moveTo(128, 14);
  eCtx.bezierCurveTo(212, 92, 228, 198, 174, 236);
  eCtx.quadraticCurveTo(146, 244, 128, 196);
  eCtx.quadraticCurveTo(110, 244, 82, 236);
  eCtx.bezierCurveTo(28, 198, 44, 92, 128, 14);
  eCtx.closePath();
  eCtx.fill();
  eCtx.strokeStyle = '#9dd48a';
  eCtx.lineWidth = 4;
  eCtx.beginPath();
  eCtx.moveTo(128, 198);
  eCtx.lineTo(128, 24);
  for (let v = 0; v < 5; v++) {
    const vy = 62 + v * 30;
    eCtx.moveTo(128, vy);
    eCtx.lineTo(128 - 54 + v * 4, vy + 24);
    eCtx.moveTo(128, vy);
    eCtx.lineTo(128 + 54 - v * 4, vy + 24);
  }
  eCtx.stroke();
  const elephantEarTex = new THREE.CanvasTexture(eleC);
  elephantEarTex.colorSpace = THREE.SRGBColorSpace;

  sharedBotanicalMats = {
    trunkMat: new THREE.MeshStandardMaterial({ color: '#5c4230', roughness: 0.90, metalness: 0.0, envMapIntensity: 0.35 }),
    crownshaftMat: new THREE.MeshStandardMaterial({ color: '#2b542c', roughness: 0.72, metalness: 0.0, envMapIntensity: 0.38 }),
    frondDeep: new THREE.MeshStandardMaterial({
      map: frondTex,
      color: '#d4ecc4',
      alphaTest: 0.40,
      transparent: false,
      roughness: 0.56,
      metalness: 0.02,
      envMapIntensity: 0.45,
      side: THREE.DoubleSide
    }),
    frondWarm: new THREE.MeshStandardMaterial({
      map: frondTex,
      color: '#c4e0a8',
      alphaTest: 0.40,
      transparent: false,
      roughness: 0.60,
      metalness: 0.02,
      envMapIntensity: 0.42,
      side: THREE.DoubleSide
    }),
    shrubLeafCard: new THREE.MeshStandardMaterial({
      map: shrubLeafTex,
      color: '#ffffff',
      alphaTest: 0.38,
      transparent: false,
      roughness: 0.74,
      metalness: 0.0,
      envMapIntensity: 0.25,
      side: THREE.DoubleSide
    }),
    monsteraLeaf: new THREE.MeshStandardMaterial({
      map: monsteraTex,
      color: '#e6f5de',
      alphaTest: 0.40,
      transparent: false,
      roughness: 0.48,
      metalness: 0.02,
      envMapIntensity: 0.38,
      side: THREE.DoubleSide
    }),
    elephantEarLeaf: new THREE.MeshStandardMaterial({
      map: elephantEarTex,
      color: '#e8f7e0',
      alphaTest: 0.40,
      transparent: false,
      roughness: 0.52,
      metalness: 0.02,
      envMapIntensity: 0.36,
      side: THREE.DoubleSide
    }),
    heliconiaRed: new THREE.MeshStandardMaterial({
      color: '#dc2626',
      emissive: '#7f1d1d',
      emissiveIntensity: 0.16,
      roughness: 0.38,
      metalness: 0.04
    }),
    heliconiaTip: new THREE.MeshStandardMaterial({
      color: '#facc15',
      roughness: 0.40,
      metalness: 0.02
    }),
    hangingVine: new THREE.MeshStandardMaterial({
      map: vineTex,
      color: '#d8ecc8',
      alphaTest: 0.38,
      transparent: false,
      roughness: 0.64,
      metalness: 0.02,
      envMapIntensity: 0.40,
      side: THREE.DoubleSide
    }),
    floweringVine: new THREE.MeshStandardMaterial({
      map: flowerVineTex,
      color: '#f4ece8',
      alphaTest: 0.38,
      transparent: false,
      roughness: 0.62,
      metalness: 0.02,
      envMapIntensity: 0.42,
      side: THREE.DoubleSide
    }),
    wetKarst: new THREE.MeshStandardMaterial({
      map: liftedWetKarstTex,
      color: '#a8a294',
      normalMap: rockMaps.normalMap,
      normalScale: new THREE.Vector2(1.45, 1.45),
      roughnessMap: rockMaps.roughnessMap,
      emissive: '#2e2b24',
      emissiveIntensity: 0.16,
      roughness: 0.42,
      metalness: 0.04,
      envMapIntensity: 0.65
    }),
    wetLowerKarst: new THREE.MeshPhysicalMaterial({
      map: liftedWetKarstTex,
      color: '#6b665d',
      normalMap: rockMaps.normalMap,
      normalScale: new THREE.Vector2(1.55, 1.55),
      emissive: '#1e1c18',
      emissiveIntensity: 0.10,
      roughness: 0.10,
      metalness: 0.06,
      clearcoat: 0.88,
      clearcoatRoughness: 0.08,
      envMapIntensity: 0.92
    }),
    mossKarst: new THREE.MeshStandardMaterial({
      map: liftedMossKarstTex,
      color: '#94ae78',
      normalMap: rockMaps.normalMap,
      normalScale: new THREE.Vector2(1.38, 1.38),
      roughnessMap: rockMaps.roughnessMap,
      emissive: '#26361d',
      emissiveIntensity: 0.18,
      roughness: 0.58,
      metalness: 0.02,
      envMapIntensity: 0.44
    }),
    riverBed: new THREE.MeshStandardMaterial({
      map: pebbleTex,
      color: '#a8b8ae',
      roughness: 0.85,
      metalness: 0.04,
      envMapIntensity: 0.35
    }),
    foamDecal: new THREE.MeshBasicMaterial({
      map: foamTex,
      transparent: true,
      opacity: 0.48,
      depthWrite: false
    }),
    flowerCoral: new THREE.MeshStandardMaterial({ color: '#e11d48', roughness: 0.56, side: THREE.DoubleSide }),
    flowerMagenta: new THREE.MeshStandardMaterial({ color: '#c026d3', roughness: 0.56, side: THREE.DoubleSide }),
    flowerGold: new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.48 })
  };
  return sharedBotanicalMats;
}

// Parabolically arched & subtly V-cupped palm frond geometry (catches directional sunlight & casts feathered shadows!)
function createArchedFrondGeo(width, length, droop = 0.36) {
  const geo = new THREE.PlaneGeometry(width, length, 2, 6);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const t = (y + length * 0.5) / length;
    const archY = Math.sin(t * Math.PI * 0.86) * length * 0.25 - t * t * length * droop;
    const archZ = t * length;
    const vCup = -Math.abs(x) * 0.16 * (0.35 + 0.65 * t);
    pos.setXYZ(i, x, archY + vCup, archZ);
  }
  geo.computeVertexNormals();
  return geo;
}

// Draped undulating curtain geometry for Rainforest hanging vines & pergola climbers
function createDrapedVineGeo(width, length, seed = 0) {
  const geo = new THREE.PlaneGeometry(width, length, 2, 6);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const t = 1.0 - (y + length * 0.5) / length; // 0 at top, 1 at bottom tip
    const waveZ = Math.sin(t * Math.PI * 2.1 + seed) * 0.12 * t + Math.cos(x * 3.0 + seed) * 0.05;
    pos.setZ(i, waveZ);
  }
  geo.computeVertexNormals();
  return geo;
}

// Angular fractured craggy Malaysian karst limestone boulder (sharp geological strata ledges — ZERO smooth Play-Doh spheres!)
function createOrganicBoulderGeo(radius, seed = 1.0) {
  const geo = new THREE.IcosahedronGeometry(radius, 3);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const nx = x / Math.max(0.001, radius);
    const nyNorm = y / Math.max(0.001, radius);
    const nz = z / Math.max(0.001, radius);
    // Sharp karst fracture planes + terraced limestone strata + angular crevices
    const ridge1 = Math.abs(Math.sin(nx * 3.8 + seed) * Math.cos(nz * 3.4 - seed * 0.7));
    const ridge2 = 1.0 - Math.abs(Math.sin(nyNorm * 5.2 + nx * 2.7 + seed * 1.9));
    const crag = Math.sin(nx * 7.5 + nz * 6.3 + seed * 2.3) * 0.09;
    const strataShelf = Math.floor((nyNorm + 1.0) * 4.5) * 0.055;
    const disp = 0.78 + ridge1 * 0.34 + ridge2 * 0.22 + crag + strataShelf;
    let ny = y * (0.88 + ridge1 * 0.20 + ridge2 * 0.12);
    if (ny < -radius * 0.44) ny = -radius * 0.44 + (ny + radius * 0.44) * 0.22;
    pos.setXYZ(i, x * disp, ny, z * disp);
  }
  geo.computeVertexNormals();
  return geo;
}

let personSeedCounter = 11;
function createArticulatedPerson({
  shirt = null,
  pants = null,
  helmet = null,
  prop = null,
  sitting = false
} = {}) {
  personSeedCounter += 3;
  const rig = createSculptedHumanRig(personSeedCounter, {
    allowBag: false,
    sitting,
    shirtHex: shirt,
    pantsHex: pants,
    helmetHex: helmet,
    prop
  });
  return rig.group;
}

function createSlattedBench(length = 2.4, woodMat, metalMat) {
  const g = new THREE.Group();
  for (const lx of [-length * 0.38, length * 0.38]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.42, 0.64), metalMat);
    leg.position.set(lx, 0.21, 0);
    // Solid angled steel backrest stanchion connecting leg/seat firmly to BOTH backrest slats (ZERO floating backrest!)
    const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.56, 0.08), metalMat);
    bracket.position.set(lx, 0.66, -0.33);
    bracket.rotation.x = -0.18;
    const armConn = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.22), metalMat);
    armConn.position.set(lx, 0.41, -0.26);
    g.add(leg, bracket, armConn);
  }
  for (let s = 0; s < 4; s++) {
    const slat = new THREE.Mesh(new THREE.BoxGeometry(length, 0.055, 0.13), woodMat);
    slat.position.set(0, 0.45, -0.24 + s * 0.16);
    g.add(slat);
  }
  // Angled slatted backrest mounted directly onto both steel stanchions
  for (let b = 0; b < 2; b++) {
    const backSlat = new THREE.Mesh(new THREE.BoxGeometry(length, 0.12, 0.05), woodMat);
    backSlat.position.set(0, 0.66 + b * 0.16, -0.31 - b * 0.03);
    backSlat.rotation.x = -0.18;
    g.add(backSlat);
  }
  return g;
}

function createTropicalPlant(scale = 1.0, trunkHeight = 3.2, frondCount = 10, hueShift = 0, withFlowers = false) {
  const mats = getBotanicalMaterials();
  const g = new THREE.Group();

  let topX = 0;
  let topZ = 0;
  if (trunkHeight > 0.3) {
    const segs = Math.max(5, Math.min(10, Math.round(trunkHeight * 1.15)));
    const curveAmp = Math.min(0.42, trunkHeight * 0.055) * scale;
    const leanDir = (hueShift * 37.0) % (Math.PI * 2);
    for (let i = 0; i < segs; i++) {
      const t0 = i / segs;
      const t1 = (i + 1) / segs;
      const rBot = (0.21 * (1 - t0 * 0.42) + (i === 0 ? 0.05 : 0)) * scale;
      const rTop = 0.20 * (1 - t1 * 0.42) * scale;
      const seg = new THREE.Mesh(
        new THREE.CylinderGeometry(rTop, rBot, trunkHeight / segs + 0.08, 10),
        mats.trunkMat
      );
      const sx = Math.cos(leanDir) * Math.sin(t0 * Math.PI * 0.72) * curveAmp;
      const sz = Math.sin(leanDir) * Math.sin(t0 * Math.PI * 0.72) * curveAmp;
      seg.position.set(sx, ((i + 0.5) * trunkHeight) / segs, sz);
      seg.castShadow = true;
      seg.receiveShadow = true;
      g.add(seg);
      if (i === segs - 1) {
        topX = sx;
        topZ = sz;
      }
    }
    const crown = new THREE.Mesh(
      new THREE.CylinderGeometry(0.13 * scale, 0.16 * scale, 0.44 * scale, 10),
      mats.crownshaftMat
    );
    crown.position.set(topX, trunkHeight + 0.14 * scale, topZ);
    crown.castShadow = true;
    g.add(crown);
  }

  // Two natural tiers of curved alpha-cutout pinnate royal-palm fronds (upper soaring + lower arching!)
  const upperGeo = createArchedFrondGeo(1.06 * scale, 2.35 * scale, 0.26);
  const lowerGeo = createArchedFrondGeo(1.18 * scale, 2.55 * scale, 0.46);
  const effectiveFronds = Math.max(8, frondCount);
  for (let f = 0; f < effectiveFronds; f++) {
    const isUpper = f % 2 === 0;
    const a = (f / effectiveFronds) * Math.PI * 2 + (isUpper ? 0.0 : 0.22);
    const frond = new THREE.Mesh(
      isUpper ? upperGeo : lowerGeo,
      (f + Math.round(hueShift * 100)) % 2 === 0 ? mats.frondDeep : mats.frondWarm
    );
    frond.position.set(topX, trunkHeight + (trunkHeight > 0.3 ? 0.26 : 0.14) * scale, topZ);
    frond.rotation.y = a;
    frond.rotation.x = isUpper ? -0.24 : 0.10;
    frond.rotation.z = Math.sin(f * 2.3) * 0.14;
    frond.castShadow = trunkHeight > 2.5;
    g.add(frond);
  }

  // Lush feathery fern rosette around trunk base (alpha-cutout fronds — ZERO solid boxes!)
  const fernGeo = createArchedFrondGeo(0.56 * scale, 1.05 * scale, 0.34);
  for (let b = 0; b < 7; b++) {
    const ba = (b / 7) * Math.PI * 2 + hueShift * 4.0;
    const fern = new THREE.Mesh(fernGeo, b % 2 === 0 ? mats.frondWarm : mats.frondDeep);
    fern.position.set(Math.cos(ba) * 0.14 * scale, 0.12 * scale, Math.sin(ba) * 0.14 * scale);
    fern.rotation.y = ba;
    fern.rotation.x = -0.18 + (b % 2) * 0.16;
    g.add(fern);
  }

  if (withFlowers) {
    // Rich tropical hibiscus / bougainvillea blossom clusters nestled into the lower ferns!
    const fMat = hueShift > 0.03 ? mats.flowerCoral : mats.flowerMagenta;
    for (let fl = 0; fl < 5; fl++) {
      const a = (fl / 5) * Math.PI * 2 + 0.35;
      const rad = (0.48 + (fl % 2) * 0.24) * scale;
      const fx = Math.cos(a) * rad;
      const fz = Math.sin(a) * rad;
      const fy = (0.36 + (fl % 3) * 0.14) * scale;
      const center = new THREE.Mesh(new THREE.SphereGeometry(0.045 * scale, 6, 6), mats.flowerGold);
      center.position.set(fx, fy, fz);
      g.add(center);
      for (let pt = 0; pt < 5; pt++) {
        const pa = (pt / 5) * Math.PI * 2;
        const petal = new THREE.Mesh(new THREE.CircleGeometry(0.095 * scale, 6), fMat);
        petal.position.set(fx + Math.cos(pa) * 0.08 * scale, fy, fz + Math.sin(pa) * 0.08 * scale);
        petal.rotation.x = -Math.PI * 0.42;
        petal.rotation.z = pa;
        g.add(petal);
      }
    }
  }
  return g;
}

function createSportsFieldTexture(kind = 'futsal') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');

  if (kind === 'futsal') {
    // Mowed striped artificial futsal turf with crisp white markings
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#15803d' : '#166534';
      ctx.fillRect(i * 64, 0, 64, 512);
    }
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 8;
    ctx.strokeRect(20, 20, 472, 472);
    ctx.beginPath();
    ctx.moveTo(256, 20);
    ctx.lineTo(256, 492);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(256, 256, 68, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeRect(20, 146, 86, 220);
    ctx.strokeRect(406, 146, 86, 220);
  } else {
    // ASCARO Blue Padel Court with crisp white service & center lines
    ctx.fillStyle = '#0369a1';
    ctx.fillRect(0, 0, 512, 512);
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(28, 28, 456, 456);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 8;
    ctx.strokeRect(28, 28, 456, 456);
    ctx.beginPath();
    ctx.moveTo(148, 28);
    ctx.lineTo(148, 484);
    ctx.moveTo(364, 28);
    ctx.lineTo(364, 484);
    ctx.moveTo(148, 256);
    ctx.lineTo(364, 256);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

export function buildIconicAttractions(scene, interactables) {
  const root = new THREE.Group();
  root.name = 'IconicAttractions';
  scene.add(root);

  const shadowTex = createContactShadowTexture();
  const shadowMat = new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false });
  function addShadow(parent, x, y, z, sx = 3, sz = 3) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(sx, sz), shadowMat);
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, y + 0.018, z);
    parent.add(m);
  }

  const steelDarkMat = new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.32, metalness: 0.78 });
  const brassMat = new THREE.MeshStandardMaterial({ color: '#d4af37', roughness: 0.22, metalness: 0.85 });
  const perfNetTex = createPerforatedNetTexture('#ffffff');
  const perfNetMat = new THREE.MeshStandardMaterial({
    map: perfNetTex,
    transparent: false,
    alphaTest: 0.25,
    side: THREE.DoubleSide,
    roughness: 0.65
  });

  // ==========================================================================
  // 1. THE RAINFOREST (LG KOI POND, ANGLED WATERFALL, AQUARIUM & 2F RAINBOW BRIDGE)
  // ==========================================================================
  const botMats = getBotanicalMaterials();
  const rainforestGroup = new THREE.Group();
  root.add(rainforestGroup);

  const kp = BOUNDS.koiPond;
  const pondW = kp.xMax - kp.xMin;
  const pondD = kp.zMax - kp.zMin;
  const pondCX = (kp.xMin + kp.xMax) * 0.5;

  // ==========================================================================
  // GROUND FLOOR (y = 6.0) RAINFOREST KOI POND, LOW SLATTED TIMBER BOARDWALK,
  // SMOOTH RIVER-STONE PLANTING ISLAND, WHITE GEESE & 17m CLIFF WATERFALL (Photo 3!)
  // ==========================================================================
  const GF_Y = 6.0;
  const koiWaterY = GF_Y - 0.18; // y = 5.82 (shallow natural Ground Floor Koi Pond basin!)
  const koiBedY = GF_Y - 0.60;   // y = 5.40 (recessed basin cleanly above bright coffered LG ceiling!)

  // Elliptical solid structural basin slab sealing GF Koi Pond bottom + BRIGHT COFFERED PLASTER LG CEILING SOFFIT & WARM LED HALO BELOW!
  const basinGeo = new THREE.CylinderGeometry(17.7, 17.7, 0.18, 52);
  const pondBed = new THREE.Mesh(basinGeo, botMats.riverBed);
  pondBed.scale.set(1.0, 1.0, 12.9 / 17.7);
  pondBed.position.set(38.0, koiBedY, 0);
  pondBed.receiveShadow = true;
  rainforestGroup.add(pondBed);

  // Sleek bright cream-plaster architectural ceiling soffit + warm recessed LED cove ring & 12 downlights facing LG Rainforest!
  const lgSoffitMat = new THREE.MeshStandardMaterial({
    color: '#f1ebe0',
    emissive: '#fff4da',
    emissiveIntensity: 0.36,
    roughness: 0.62,
    metalness: 0.02
  });
  const lgSoffitDisk = new THREE.Mesh(new THREE.CircleGeometry(17.75, 52), lgSoffitMat);
  lgSoffitDisk.rotation.x = Math.PI / 2;
  lgSoffitDisk.scale.set(1.0, 12.95 / 17.75, 1.0);
  lgSoffitDisk.position.set(38.0, koiBedY - 0.105, 0);
  rainforestGroup.add(lgSoffitDisk);

  const lgCoveMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.42, 1.18, 0.78), toneMapped: false });
  const lgCovePts = [];
  for (let ci = 0; ci <= 52; ci++) {
    const a = (ci / 52) * Math.PI * 2;
    lgCovePts.push(new THREE.Vector3(38.0 + Math.cos(a) * 14.6, koiBedY - 0.125, Math.sin(a) * 10.4));
  }
  rainforestGroup.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(lgCovePts, true), 56, 0.085, 6, true), lgCoveMat));
  const lgDownGeo = new THREE.CircleGeometry(0.32, 12);
  for (let dl = 0; dl < 12; dl++) {
    const a = (dl / 12) * Math.PI * 2;
    const lamp = new THREE.Mesh(lgDownGeo, lgCoveMat);
    lamp.rotation.x = Math.PI / 2;
    lamp.position.set(38.0 + Math.cos(a) * 9.8, koiBedY - 0.118, Math.sin(a) * 6.8);
    rainforestGroup.add(lamp);
  }
  const lgRFBounce = new THREE.PointLight('#fff1d4', 18, 34, 1.45);
  lgRFBounce.position.set(38.0, 4.35, 0);
  rainforestGroup.add(lgRFBounce);

  const rockMat = botMats.wetKarst;
  const wetLowerRockMat = botMats.wetLowerKarst;
  const mossRockMat = botMats.mossKarst;
  const riverStoneMatGF = new THREE.MeshStandardMaterial({ color: '#787d76', roughness: 0.72, metalness: 0.05 });
  const lightKarstCliffMat = new THREE.MeshStandardMaterial({ color: '#9ca198', map: botMats.wetKarst.map, roughness: 0.86, metalness: 0.02 });
  const wetDarkStreakMat = new THREE.MeshStandardMaterial({ color: '#343b37', map: botMats.wetKarst.map, roughness: 0.36, metalness: 0.08 });

  // Pre-build 6 craggy karst limestone boulder templates
  const boulderTemplates = [
    createOrganicBoulderGeo(0.72, 1.3),
    createOrganicBoulderGeo(0.88, 2.9),
    createOrganicBoulderGeo(1.04, 4.7),
    createOrganicBoulderGeo(0.62, 6.4),
    createOrganicBoulderGeo(0.94, 8.1),
    createOrganicBoulderGeo(0.78, 10.5)
  ];

  // Stratified mossy karst boulders resting along Koi Pond bed & stepping-stone edges (ZERO smooth grey spheres!)
  const smoothStoneGeo = createOrganicBoulderGeo(0.58, 13.7);
  for (let c = 0; c < 18; c++) {
    const cb = new THREE.Mesh(boulderTemplates[c % boulderTemplates.length], c % 2 === 0 ? rockMat : mossRockMat);
    cb.scale.set(0.88 + (c % 3) * 0.16, 0.36, 0.72 + (c % 2) * 0.18);
    cb.position.set(
      38.0 + Math.sin(c * 2.4) * 11.2,
      koiBedY + 0.18,
      Math.cos(c * 1.9) * 7.8
    );
    cb.rotation.set((c % 3 - 1) * 0.08, c * 1.1, (c % 2) * 0.06);
    rainforestGroup.add(cb);
  }

  // Elliptical Ground Floor Koi Pond Water Surface (y = 5.82)
  const koiWaterMat = createKoiPondWaterMaterial();
  const waterDiskGeo = new THREE.CircleGeometry(17.4, 52);
  waterDiskGeo.scale(1.0, 12.6 / 17.4, 1.0);
  const waterMesh = new THREE.Mesh(waterDiskGeo, koiWaterMat);
  waterMesh.rotation.x = -Math.PI / 2;
  waterMesh.position.set(38.0, koiWaterY, 0);
  rainforestGroup.add(waterMesh);

  // LOW SLATTED DARK-MERBAU WOODEN BOARDWALK BRIDGES ACROSS GROUND FLOOR KOI POND (NO TALL GLASS FENCES — EXACT PHOTO 3!)
  const slatTimberMat = new THREE.MeshStandardMaterial({ color: '#563622', roughness: 0.72, metalness: 0.04 });
  const slatBearerMat = new THREE.MeshStandardMaterial({ color: '#2b1b11', roughness: 0.84 });
  function addSlattedBoardwalk(x1, z1, x2, z2, width = 2.55) {
    const len = Math.hypot(x2 - x1, z2 - z1);
    const ang = Math.atan2(x2 - x1, z2 - z1);
    const bg = new THREE.Group();
    bg.position.set((x1 + x2) * 0.5, GF_Y + 0.02, (z1 + z2) * 0.5);
    bg.rotation.y = ang;
    // Two longitudinal timber stringer bearers sitting slightly above water
    for (const sx of [-width * 0.36, width * 0.36]) {
      const bearer = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.18, len), slatBearerMat);
      bearer.position.set(sx, -0.10, 0);
      bg.add(bearer);
    }
    // Individual horizontal dark-merbau wood planks with subtle 2.5cm drainage gaps (exact Photo 3!)
    const plankCount = Math.max(8, Math.floor(len / 0.24));
    for (let p = 0; p < plankCount; p++) {
      const pz = -len * 0.5 + (p + 0.5) * (len / plankCount);
      const plank = new THREE.Mesh(new THREE.BoxGeometry(width, 0.055, 0.19), slatTimberMat);
      plank.position.set(0, 0.01, pz);
      plank.receiveShadow = true;
      bg.add(plank);
    }
    rainforestGroup.add(bg);
  }
  // Winding Ground Floor Koi Pond timber boardwalk decks (West entry -> Center -> Waterfall Cliff + North/South connector trimmed cleanly inside South curb so ZERO plank pokes left of POV-23 hero column!)
  addSlattedBoardwalk(20.0, -0.6, 36.8, -0.6, 2.7);
  addSlattedBoardwalk(36.2, -0.8, 45.2, 2.4, 2.5);
  addSlattedBoardwalk(37.2, -12.6, 37.2, 11.4, 2.4);

  // Stratified Mossy Karst River Boulders + Arching Fern Clusters hugging the wooden boardwalk edges (POV-23!)
  const fgBoulders = [
    [26.8, 1.35, 1.05, 0.56, 0.82], [28.4, 1.75, 0.92, 0.50, 0.76], [31.2, -2.25, 0.98, 0.54, 0.78],
    [34.2, 2.15, 0.88, 0.48, 0.72], [41.5, -1.8, 1.02, 0.52, 0.84], [42.6, 3.9, 0.96, 0.54, 0.78]
  ];
  const fgFernGeo = createArchedFrondGeo(0.46, 0.88, 0.26);
  for (let i = 0; i < fgBoulders.length; i++) {
    const [bx, bz, sx, sy, sz] = fgBoulders[i];
    const rb = new THREE.Mesh(boulderTemplates[i % boulderTemplates.length], i % 2 === 0 ? mossRockMat : rockMat);
    rb.scale.set(sx, sy, sz);
    rb.position.set(bx, koiBedY + 0.28, bz);
    rb.rotation.set(0.06 * (i % 3 - 1), i * 0.85, 0.05);
    rainforestGroup.add(rb);
    // Arching mossy fern tufts tucked cleanly beside foreground rocks
    for (let tf = 0; tf < 3; tf++) {
      const fa = i * 1.4 + tf * 2.1;
      const tuft = new THREE.Mesh(fgFernGeo, tf === 0 ? botMats.elephantEarLeaf : botMats.frondDeep);
      tuft.position.set(bx + Math.cos(fa) * 0.42, koiWaterY + 0.04, bz + Math.sin(fa) * 0.42);
      tuft.rotation.set(-0.22, fa, 0.08);
      tuft.scale.setScalar(0.76 + tf * 0.10);
      rainforestGroup.add(tuft);
    }
  }

  // Curved Stratified-Rock-Bordered Central Tropical Planting Island + 2 Carved Limestone Garden Geese (POV-23!)
  {
    const islG = new THREE.Group();
    islG.position.set(32.0, koiWaterY, 6.2);
    const islSoil = new THREE.Mesh(new THREE.CylinderGeometry(4.4, 4.8, 0.56, 28), new THREE.MeshStandardMaterial({ color: '#2b2016', roughness: 0.95 }));
    islSoil.scale.set(1.35, 1.0, 0.82);
    islSoil.position.y = -0.02;
    islG.add(islSoil);
    // Curved dark-stone pond planter curb supporting the mossy karst necklace (zero floating stones!)
    const islCurbBase = new THREE.Mesh(new THREE.CylinderGeometry(4.52, 4.75, 0.44, 32), new THREE.MeshStandardMaterial({ color: '#3b403c', roughness: 0.86 }));
    islCurbBase.scale.set(1.33, 1.0, 0.80);
    islCurbBase.position.y = -0.04;
    islG.add(islCurbBase);
    // Necklace of faceted mossy karst limestone rocks seated firmly on the curved island curb!
    for (let s = 0; s < 24; s++) {
      const a = (s / 24) * Math.PI * 2;
      const st = new THREE.Mesh(boulderTemplates[s % boulderTemplates.length], s % 2 === 0 ? mossRockMat : rockMat);
      st.scale.set(0.56 + (s % 3) * 0.08, 0.34 + (s % 2) * 0.06, 0.48);
      st.position.set(Math.cos(a) * 5.75, 0.20, Math.sin(a) * 3.50);
      st.rotation.set((s % 3 - 1) * 0.08, -a + (s % 2) * 0.4, 0.06);
      islG.add(st);
    }
    // Dense lush mossy groundcover + 36 layered elephant-ear, monstera & sword fern fronds
    const islMossCap = new THREE.Mesh(new THREE.CylinderGeometry(4.35, 4.65, 0.14, 24), mossRockMat);
    islMossCap.scale.set(1.33, 1.0, 0.80);
    islMossCap.position.y = 0.24;
    islG.add(islMossCap);
    const islFrond = createArchedFrondGeo(0.76, 1.42, 0.38);
    const islSmallFrond = createArchedFrondGeo(0.52, 0.96, 0.28);
    for (let f = 0; f < 36; f++) {
      const a = (f / 36) * Math.PI * 2 + (f % 3) * 0.18;
      const ring = f % 4;
      const r = 0.45 + ring * 1.12;
      const lf = new THREE.Mesh(
        ring < 2 ? islFrond : islSmallFrond,
        f % 3 === 0 ? botMats.elephantEarLeaf : f % 3 === 1 ? botMats.monsteraLeaf : botMats.frondDeep
      );
      lf.position.set(Math.cos(a) * r * 1.24, 0.32 + (3 - ring) * 0.08, Math.sin(a) * r * 0.72);
      lf.rotation.set(-0.18 - (f % 3) * 0.12, a, Math.sin(f * 1.7) * 0.18);
      lf.scale.setScalar(0.92 + (f % 4) * 0.16);
      islG.add(lf);
    }
    // Lush layered mossy karst shoreline boulders & tropical fern clusters along the island water's edge (ZERO cartoon white birds!)
    for (const [gx, gz, idx] of [[-4.75, -3.15, 1], [-2.95, -4.05, 4]]) {
      const rock = new THREE.Mesh(boulderTemplates[idx], idx === 1 ? mossRockMat : rockMat);
      rock.scale.set(0.76, 0.36, 0.66);
      rock.position.set(gx, 0.04, gz);
      rock.rotation.set(0.06, idx * 0.9, 0.04);
      islG.add(rock);
      for (let f = 0; f < 4; f++) {
        const fa = f * 1.55 + idx;
        const fern = new THREE.Mesh(islSmallFrond, f % 2 === 0 ? botMats.frondDeep : botMats.elephantEarLeaf);
        fern.position.set(gx + Math.cos(fa) * 0.32, 0.22, gz + Math.sin(fa) * 0.32);
        fern.rotation.set(-0.24, fa, 0.10);
        fern.scale.setScalar(0.86);
        islG.add(fern);
      }
    }
    rainforestGroup.add(islG);
  }

  // 56 Streamlined Sculpted Instanced Nishikigoi Koi (4 Draw Calls Total — down from 224! Smooth LatheGeometry profile + wagging tails!)
  const koiColors = ['#ff5a00', '#dc2626', '#f59e0b', '#f8fafc', '#fb7b22', '#ef4444'];
  const koiCount = 56;
  const koiList = [];
  const koiProfile = [
    new THREE.Vector2(0.002, -0.34),
    new THREE.Vector2(0.026, -0.26),
    new THREE.Vector2(0.056, -0.14),
    new THREE.Vector2(0.086, -0.02),
    new THREE.Vector2(0.095, 0.10),
    new THREE.Vector2(0.078, 0.22),
    new THREE.Vector2(0.042, 0.30),
    new THREE.Vector2(0.002, 0.34)
  ];
  const koiBodyGeo = new THREE.LatheGeometry(koiProfile, 12);
  koiBodyGeo.rotateX(Math.PI / 2);
  koiBodyGeo.scale(0.88, 0.74, 1.0);
  const koiPecGeo = new THREE.CircleGeometry(0.115, 8, 0, Math.PI * 0.72);
  koiPecGeo.rotateX(-Math.PI / 2);
  const koiPecLGeo = koiPecGeo.clone();
  koiPecLGeo.rotateY(0.65);
  koiPecLGeo.translate(-0.055, -0.015, 0.08);
  const koiPecRGeo = koiPecGeo.clone();
  koiPecRGeo.scale(-1, 1, 1);
  koiPecRGeo.rotateY(-0.65);
  koiPecRGeo.translate(0.055, -0.015, 0.08);
  const koiDualPecGeo = mergeGeometries([koiPecLGeo, koiPecRGeo], false);
  koiPecLGeo.dispose();
  koiPecRGeo.dispose();

  const koiTailGeo = new THREE.CircleGeometry(0.155, 8, -0.58, 1.16);
  koiTailGeo.rotateY(Math.PI / 2);
  const koiSpotGeo = new THREE.SphereGeometry(0.072, 8, 6);
  koiSpotGeo.scale(0.92, 0.56, 1.55);
  koiSpotGeo.translate(0, 0.038, 0.07);

  const koiFinMat = new THREE.MeshStandardMaterial({
    color: '#fff7ed',
    roughness: 0.28,
    transparent: true,
    opacity: 0.74,
    side: THREE.DoubleSide
  });
  const koiInstBodyMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#3a1a08',
    emissiveIntensity: 0.24,
    roughness: 0.16,
    metalness: 0.06
  });
  const koiInstSpotMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    roughness: 0.22,
    metalness: 0.04
  });

  const instKoiBody = new THREE.InstancedMesh(koiBodyGeo, koiInstBodyMat, koiCount);
  const instKoiSpot = new THREE.InstancedMesh(koiSpotGeo, koiInstSpotMat, koiCount);
  const instKoiPec = new THREE.InstancedMesh(koiDualPecGeo, koiFinMat, koiCount);
  const instKoiTail = new THREE.InstancedMesh(koiTailGeo, koiFinMat, koiCount);
  for (const im of [instKoiBody, instKoiSpot, instKoiPec, instKoiTail]) {
    im.frustumCulled = false;
    im.userData.noMerge = true;
    rainforestGroup.add(im);
  }
  const _koiDummy = new THREE.Object3D();
  const _koiTailDummy = new THREE.Object3D();
  const _koiCol = new THREE.Color();

  for (let i = 0; i < koiCount; i++) {
    const cHex = koiColors[i % koiColors.length];
    const spotHex = cHex === '#f8fafc' ? '#dc2626' : i % 2 === 0 ? '#ffffff' : '#991b1b';
    _koiCol.set(cHex);
    instKoiBody.setColorAt(i, _koiCol);
    _koiCol.set(spotHex);
    instKoiSpot.setColorAt(i, _koiCol);

    const sc = 0.94 + (i % 5) * 0.09;
    const fishY = koiWaterY - 0.055 - (i % 3) * 0.024;
    const inBoardwalkSchool = i < 34;
    const u = (i * 0.61803398875) % 1;
    const v = (i * 0.38196601125) % 1;
    const kx = inBoardwalkSchool ? 27.2 + u * 15.8 : 26.0 + u * 22.0;
    const kz = inBoardwalkSchool ? 0.35 + v * 3.85 : -7.2 + v * 14.4;
    const kAng = inBoardwalkSchool ? 0.32 + Math.sin(i * 1.7) * 0.45 : (i * 2.39996) % (Math.PI * 2);

    _koiDummy.position.set(kx, fishY, kz);
    _koiDummy.rotation.set(0, kAng, 0);
    _koiDummy.scale.setScalar(sc);
    _koiDummy.updateMatrix();
    instKoiBody.setMatrixAt(i, _koiDummy.matrix);
    instKoiSpot.setMatrixAt(i, _koiDummy.matrix);
    instKoiPec.setMatrixAt(i, _koiDummy.matrix);
    _koiTailDummy.position.set(kx - Math.sin(kAng) * 0.32 * sc, fishY, kz - Math.cos(kAng) * 0.32 * sc);
    _koiTailDummy.rotation.set(0, kAng, 0);
    _koiTailDummy.scale.setScalar(sc);
    _koiTailDummy.updateMatrix();
    instKoiTail.setMatrixAt(i, _koiTailDummy.matrix);

    koiList.push({
      idx: i,
      x: kx,
      y: fishY,
      z: kz,
      scale: sc,
      angle: kAng,
      speed: 0.95 + (i % 5) * 0.14,
      turnSeed: i * 3.17,
      baseY: fishY
    });
  }
  instKoiBody.instanceMatrix.needsUpdate = true;
  instKoiSpot.instanceMatrix.needsUpdate = true;
  instKoiPec.instanceMatrix.needsUpdate = true;
  instKoiTail.instanceMatrix.needsUpdate = true;
  if (instKoiBody.instanceColor) instKoiBody.instanceColor.needsUpdate = true;
  if (instKoiSpot.instanceColor) instKoiSpot.instanceColor.needsUpdate = true;

  // Sleek Discreet Gunmetal Koi Pellet Capsule Dispenser tucked neatly mid-boardwalk (clear of POV-23 bottom-left foreground!)
  const feederGroup = new THREE.Group();
  feederGroup.position.set(38.8, GF_Y + 0.05, -2.05);
  const brushedSteelMat = new THREE.MeshStandardMaterial({ color: '#47505c', roughness: 0.34, metalness: 0.72, envMapIntensity: 0.95 });
  const feederBase = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.17, 0.08, 14), brushedSteelMat);
  feederBase.position.y = 0.04;
  const feederPost = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.088, 0.72, 14), brushedSteelMat);
  feederPost.position.y = 0.40;
  const feederCap = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.05, 14), brushedSteelMat);
  feederCap.position.y = 0.78;
  const feederGlass = new THREE.Mesh(
    new THREE.CylinderGeometry(0.095, 0.095, 0.20, 14),
    new THREE.MeshPhysicalMaterial({ color: '#e0f2fe', roughness: 0.06, transparent: true, opacity: 0.36, clearcoat: 1.0 })
  );
  feederGlass.position.y = 0.91;
  const feederCrown = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.04, 14), brushedSteelMat);
  feederCrown.position.y = 1.03;
  feederGroup.add(feederBase, feederPost, feederCap, feederGlass, feederCrown);
  rainforestGroup.add(feederGroup);

  let splashCursor = 0;
  let activeFeedTarget = null;
  let feedTimer = 0;
  const pelletMeshes = [];
  const pelletGeo = new THREE.SphereGeometry(0.025, 6, 6);
  const pelletMat = new THREE.MeshStandardMaterial({ color: '#b45309', roughness: 0.7 });

  function triggerKoiFeeding(elapsed) {
    const tx = 35.5 + (Math.random() - 0.5) * 3.0;
    const tz = 1.2 + (Math.random() - 0.5) * 3.5;
    activeFeedTarget = new THREE.Vector2(tx, tz);
    feedTimer = 7.5;
    koiWaterMat.uniforms.uSplashes.value[splashCursor].set(tx, tz, elapsed + 0.15, 1.0);
    splashCursor = (splashCursor + 1) % 4;
    for (let p = 0; p < 6; p++) {
      const pm = new THREE.Mesh(pelletGeo, pelletMat);
      pm.position.set(28.2, GF_Y + 0.55, -1.0);
      rainforestGroup.add(pm);
      pelletMeshes.push({
        mesh: pm,
        vx: (tx - 28.2) * 1.4 + (Math.random() - 0.5) * 1.0,
        vy: 1.8 + Math.random() * 0.6,
        vz: (tz + 1.0) * 1.4 + (Math.random() - 0.5) * 1.0,
        life: 0.9
      });
    }
  }

  interactables.push({
    id: 'koi-feeder',
    position: new THREE.Vector3(27.8, GF_Y + 1.1, -1.0),
    radius: 9.5,
    priority: 4,
    prompt: '[E] Toss Koi Pellets into Ground Floor Rainforest Koi Pond (+150 UPoints)',
    actionType: 'feed-koi',
    stampId: 'spawn-koi-pond'
  });

  // MASSIVE 4-STORY (17.2m TALL!) VERTICAL LIGHT-GREY KARST LIMESTONE WATERFALL CLIFF WALL (Exact Photo 1 & Photo 3!)
  // Rises from Ground Floor Koi Pond (y = 5.4) ALL THE WAY UP past 1F & 2F (y = 22.6) right beside the 2F Suspension Bridge!
  const waterfallCliff = new THREE.Group();
  waterfallCliff.position.set(51.4, GF_Y, 3.2);
  waterfallCliff.rotation.y = 1.28;
  waterfallCliff.scale.set(0.72, 1.0, 0.65);

  // Tall layered rough-hewn light-grey karst rock cliff wall face (10.5m wide x 16.8m tall — Photo 3 left wall!)
  const cliffBackWall = new THREE.Mesh(new THREE.BoxGeometry(10.8, 16.8, 2.2), lightKarstCliffMat);
  cliffBackWall.position.set(0, 8.1, 1.45);
  // Dark glistening wet vertical waterfall channel carved down right-center of cliff (Photo 3!)
  const wetChute = new THREE.Mesh(new THREE.BoxGeometry(2.65, 16.7, 0.55), wetDarkStreakMat);
  wetChute.position.set(1.2, 8.1, 0.25);
  waterfallCliff.add(cliffBackWall, wetChute);

  const cliffFernGeo = createArchedFrondGeo(0.75, 1.45, 0.42);
  const cliffVineGeo = createDrapedVineGeo(1.15, 3.2, 1.4);
  for (let r = 0; r < 34; r++) {
    const t = r / 34;
    const h = 0.2 + t * 15.8;
    const col = (r % 5) - 2;
    const bx = col * 2.15 + Math.sin(r * 2.7) * 0.45;
    // Keep the entire waterfall chute (bx = -0.65..+3.75) 100% clear of protruding cliff boulders so ZERO dark rocks float on the whitewater stream!
    if (Math.abs(bx - 1.55) < 2.22) continue;
    const bz = 0.48 + (r % 3) * 0.14;
    const bMat = r % 3 === 0 ? mossRockMat : lightKarstCliffMat;
    const boulder = new THREE.Mesh(boulderTemplates[r % boulderTemplates.length], bMat);
    boulder.position.set(bx, h, bz);
    boulder.scale.set(1.45, 0.92, 0.65);
    boulder.rotation.set((r % 4) * 0.14, r * 0.85, 0.08);
    waterfallCliff.add(boulder);

    // Clinging lush green karst ferns & cascading ivy vines across the 4-story limestone cliff flanks (Photo 3!)
    if (r % 2 === 0) {
      const cf = new THREE.Mesh(cliffFernGeo, r % 4 === 0 ? botMats.frondWarm : botMats.frondDeep);
      cf.position.set(bx, h + 0.35, bz - 0.48);
      cf.rotation.y = Math.PI + Math.sin(r) * 0.6;
      cf.rotation.x = 0.24;
      waterfallCliff.add(cf);
    }
    if (r % 5 === 1) {
      const cv = new THREE.Mesh(cliffVineGeo, botMats.hangingVine);
      cv.position.set(bx, h - 0.9, bz - 0.54);
      waterfallCliff.add(cv);
    }
  }

  // 3 Overlapping Gently Arched Silky Cascading Water Ribbons + Layered Scrolling Whitewater Foam Cascades!
  const waterfallMat = createWaterfallMaterial();
  const wfFoamCanvas = document.createElement('canvas');
  wfFoamCanvas.width = 256;
  wfFoamCanvas.height = 512;
  const wfCtx = wfFoamCanvas.getContext('2d');
  wfCtx.clearRect(0, 0, 256, 512);
  for (let i = 0; i < 140; i++) {
    const fx = ((i * 53) % 236) + 10;
    const fy = (i * 89) % 512;
    const fw = 6 + (i % 4) * 5;
    const fh = 38 + (i % 5) * 28;
    const fg = wfCtx.createLinearGradient(fx, fy, fx, fy + fh);
    fg.addColorStop(0.0, 'rgba(235, 250, 255, 0.0)');
    fg.addColorStop(0.35, `rgba(242, 252, 255, ${0.26 + (i % 3) * 0.12})`);
    fg.addColorStop(0.75, 'rgba(210, 242, 255, 0.18)');
    fg.addColorStop(1.0, 'rgba(210, 242, 255, 0.0)');
    wfCtx.fillStyle = fg;
    wfCtx.fillRect(fx, fy, fw, fh);
    if (fy + fh > 512) {
      wfCtx.fillRect(fx, fy - 512, fw, fh);
    }
  }
  const wfFoamTex = new THREE.CanvasTexture(wfFoamCanvas);
  wfFoamTex.colorSpace = THREE.SRGBColorSpace;
  wfFoamTex.wrapS = wfFoamTex.wrapT = THREE.RepeatWrapping;
  wfFoamTex.repeat.set(1.5, 2.0);
  const wfFoamMat = new THREE.MeshBasicMaterial({
    map: wfFoamTex,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
    side: THREE.DoubleSide
  });

  const buildCurvedFallGeo = (w, h, archOut) => {
    const geo = new THREE.PlaneGeometry(w, h, 10, 20);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i);
      const u = 1.0 - (y + h * 0.5) / h; // 0 = top crest, 1 = plunge bottom
      const zCurve = -Math.sin(u * Math.PI * 0.55) * archOut - u * 0.45;
      pos.setZ(i, zCurve);
    }
    geo.computeVertexNormals();
    return geo;
  };
  // Tall 16.4m Shimmering Vertical Waterfall Streams cascading straight down the wet dark karst chute into the Ground Floor Koi Pond!
  const wfCenter = new THREE.Mesh(buildCurvedFallGeo(2.25, 16.4, 0.28), waterfallMat);
  wfCenter.position.set(1.2, 8.0, -0.16);
  const wfCenterFoam = new THREE.Mesh(buildCurvedFallGeo(2.12, 16.3, 0.32), wfFoamMat);
  wfCenterFoam.position.set(1.2, 8.0, -0.21);
  const wfRight = new THREE.Mesh(buildCurvedFallGeo(1.10, 14.8, 0.24), waterfallMat);
  wfRight.position.set(2.35, 7.2, -0.10);
  const wfRightFoam = new THREE.Mesh(buildCurvedFallGeo(1.02, 14.7, 0.27), wfFoamMat);
  wfRightFoam.position.set(2.35, 7.2, -0.15);
  waterfallCliff.add(wfCenter, wfCenterFoam, wfRight, wfRightFoam);
  const whitewaterMat = new THREE.MeshStandardMaterial({
    color: '#dff4ff',
    emissive: '#9fd8ec',
    emissiveIntensity: 0.14,
    roughness: 0.34,
    transparent: true,
    opacity: 0.55,
    depthWrite: false
  });

  // Soft feathered radial plunge-pool froth decal + animated expanding pond-impact ripple rings + animated rising splash mist puffs!
  const splashFroth = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 4.1), botMats.foamDecal);
  splashFroth.rotation.x = -Math.PI / 2;
  splashFroth.position.set(0, -0.202, -1.28);
  waterfallCliff.add(splashFroth);

  const waterfallRippleRings = [];
  const waterfallMistPuffs = [];
  const impactSpots = [
    { x: 0.0, z: -1.24, r1: 0.85, r2: 1.55, r3: 2.25 },
    { x: -1.22, z: -1.06, r1: 0.55, r2: 1.02, r3: 1.48 },
    { x: 1.22, z: -1.06, r1: 0.55, r2: 1.02, r3: 1.48 }
  ];
  for (let sIdx = 0; sIdx < impactSpots.length; sIdx++) {
    const sp = impactSpots[sIdx];
    const boil = new THREE.Mesh(new THREE.CylinderGeometry(sp.r1 * 0.82, sp.r1 * 1.15, 0.24, 16), whitewaterMat);
    boil.position.set(sp.x, -0.14, sp.z);
    waterfallCliff.add(boil);
    [sp.r1, sp.r2, sp.r3].forEach((rad, rIdx) => {
      const rMat = new THREE.MeshBasicMaterial({ color: '#cbeefa', transparent: true, opacity: 0.36 - rIdx * 0.09, depthWrite: false });
      const ringM = new THREE.Mesh(new THREE.TorusGeometry(rad, 0.075 - rIdx * 0.015, 6, 28), rMat);
      ringM.rotation.x = Math.PI / 2;
      ringM.scale.set(1.18, 0.82, 0.35);
      ringM.position.set(sp.x, -0.195, sp.z);
      waterfallCliff.add(ringM);
      waterfallRippleRings.push({ mesh: ringM, mat: rMat, phase: sIdx * 0.31 + rIdx * 0.33 });
    });
  }
  for (let m = 0; m < 8; m++) {
    const mistMat = new THREE.MeshBasicMaterial({ map: botMats.foamDecal.map, transparent: true, opacity: 0.42, depthWrite: false });
    const mistPuff = new THREE.Mesh(new THREE.PlaneGeometry(2.2 + (m % 3) * 0.45, 1.6 + (m % 2) * 0.4), mistMat);
    const baseX = -1.6 + (m / 7) * 3.2;
    const baseY = 0.24 + (m % 3) * 0.22;
    const baseZ = -1.16 - (m % 2) * 0.24;
    mistPuff.position.set(baseX, baseY, baseZ);
    waterfallCliff.add(mistPuff);
    waterfallMistPuffs.push({ mesh: mistPuff, mat: mistMat, baseX, baseY, baseZ, phase: m * 0.78 });
  }
  // 3 Dedicated Warm Grazing Waterfall Lights (clamped <= 4.2 -> ZERO nuclear pure-white bloom blowout!)
  const wfKeyLight1 = new THREE.PointLight('#ffe2b4', 4.2, 22, 1.45);
  wfKeyLight1.position.set(-1.8, 2.2, -2.6);
  const wfKeyLight2 = new THREE.PointLight('#fff0cf', 3.8, 22, 1.45);
  wfKeyLight2.position.set(1.8, 4.5, -2.4);
  const wfKeyLight3 = new THREE.PointLight('#dff7ee', 3.2, 18, 1.50);
  wfKeyLight3.position.set(0.1, 0.78, -2.9);
  waterfallCliff.add(wfKeyLight1, wfKeyLight2, wfKeyLight3);
  rainforestGroup.add(waterfallCliff);

  // Giant Panoramic Luminous Freshwater Aquarium on Solid LG Rainforest Concourse (x=46.5, y=0, z=-4.5 — ZERO obstructing tree trunks!)
  {
    const aqGroup = new THREE.Group();
    aqGroup.position.set(46.5, 0, -4.5);
    const tankR = 2.98;
    const aqRimMat = new THREE.MeshStandardMaterial({ color: '#3b3026', roughness: 0.38, metalness: 0.78, envMapIntensity: 0.58 });
    const base = new THREE.Mesh(new THREE.CylinderGeometry(3.08, 3.18, 0.62, 40), aqRimMat);
    base.position.y = 0.31;
    base.castShadow = true;
    base.receiveShadow = true;
    const baseBrass = new THREE.Mesh(new THREE.TorusGeometry(3.09, 0.032, 8, 48), aqRimMat);
    baseBrass.rotation.x = Math.PI / 2;
    baseBrass.position.y = 0.62;
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(3.10, 3.07, 0.26, 40), aqRimMat);
    cap.position.y = 4.38;
    const capBrass = new THREE.Mesh(new THREE.TorusGeometry(3.08, 0.030, 8, 48), aqRimMat);
    capBrass.rotation.x = Math.PI / 2;
    capBrass.position.y = 4.25;
    aqGroup.add(baseBrass, capBrass);

    const aqBed = new THREE.Mesh(new THREE.CylinderGeometry(2.90, 2.90, 0.12, 36), botMats.riverBed);
    aqBed.position.y = 0.64;

    // Subtle deep-water volumetric sunlight shaft descending through the crystal tank
    const aqBeamMat = createVolumetricGodRayMaterial('#8ce8dd', 0.09);
    const aqBeam = new THREE.Mesh(new THREE.CylinderGeometry(2.05, 2.55, 3.45, 24, 1, true), aqBeamMat);
    aqBeam.position.y = 2.42;

    // Low-glare Fresnel curved acrylic cylinder glass (depthWrite: false, smooth optical rim -> ZERO diagonal white slash artifacts!)
    const glassCyl = new THREE.Mesh(
      new THREE.CylinderGeometry(tankR, tankR, 3.66, 48, 1, true),
      new THREE.MeshPhysicalMaterial({
        color: '#dff6fc',
        transparent: true,
        opacity: 0.14,
        roughness: 0.04,
        metalness: 0.06,
        clearcoat: 0.85,
        clearcoatRoughness: 0.05,
        reflectivity: 0.72,
        envMapIntensity: 1.05,
        side: THREE.FrontSide,
        depthWrite: false
      })
    );
    glassCyl.position.y = 2.44;

    const glassFresnelRim = new THREE.Mesh(
      new THREE.CylinderGeometry(tankR - 0.015, tankR - 0.015, 3.64, 48, 1, true),
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: THREE.FrontSide,
        vertexShader: /* glsl */ `
          varying vec3 vNorm;
          varying vec3 vView;
          void main() {
            vNorm = normalize(normalMatrix * normal);
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            vView = normalize(-mv.xyz);
            gl_Position = projectionMatrix * mv;
          }
        `,
        fragmentShader: /* glsl */ `
          varying vec3 vNorm;
          varying vec3 vView;
          void main() {
            float f = pow(1.0 - abs(dot(normalize(vNorm), normalize(vView))), 3.4);
            vec3 rimCol = mix(vec3(0.55, 0.88, 0.96), vec3(0.84, 0.95, 0.98), f);
            gl_FragColor = vec4(rimCol, clamp(f * 0.32, 0.0, 0.30));
          }
        `
      })
    );
    glassFresnelRim.position.y = 2.44;
    aqGroup.add(glassFresnelRim);

    // Natural organic curved rear driftwood stump tucked cleanly toward rear-center
    const driftMat = new THREE.MeshStandardMaterial({ color: '#4c3525', roughness: 0.84, metalness: 0.04 });
    const trunkCurve = [
      new THREE.Vector3(0.36, 0.68, -0.30),
      new THREE.Vector3(0.14, 1.65, -0.08),
      new THREE.Vector3(0.04, 2.75, 0.14),
      new THREE.Vector3(0.24, 3.65, 0.20)
    ];
    const mainDrift = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(trunkCurve), 16, 0.20, 10, false),
      driftMat
    );
    const sideLimb = new THREE.Mesh(
      new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3([
          new THREE.Vector3(0.12, 1.75, -0.04),
          new THREE.Vector3(-0.30, 2.38, 0.10),
          new THREE.Vector3(-0.62, 2.88, 0.30)
        ]),
        12,
        0.095,
        8,
        false
      ),
      driftMat
    );
    aqGroup.add(mainDrift, sideLimb);

    for (let r = 0; r < 6; r++) {
      const ang = (r / 6) * Math.PI * 2;
      const aqRock = new THREE.Mesh(boulderTemplates[r % boulderTemplates.length], r % 2 === 0 ? mossRockMat : wetLowerRockMat);
      aqRock.scale.set(0.52, 0.34, 0.48);
      aqRock.position.set(Math.cos(ang) * 0.86, 0.78, Math.sin(ang) * 0.86);
      aqGroup.add(aqRock);
    }

    // Branching 3D Aquatic Plants (Vallisneria ribbon clusters & branching Anubias/Java Fern stems — ZERO flat curtain ribbons!)
    const aqStemMat = new THREE.MeshStandardMaterial({ color: '#2b5e2e', roughness: 0.62 });
    const aqLeafMat = new THREE.MeshStandardMaterial({ color: '#3b8c42', roughness: 0.46, side: THREE.DoubleSide });
    const aqDarkLeafMat = new THREE.MeshStandardMaterial({ color: '#236630', roughness: 0.50, side: THREE.DoubleSide });
    const aqBladeGeo = createArchedFrondGeo(0.22, 0.64, 0.22);
    for (let ap = 0; ap < 9; ap++) {
      const ang = (ap / 9) * Math.PI * 2 + 0.22;
      const rad = 0.65 + (ap % 3) * 0.34;
      const px = Math.cos(ang) * rad;
      const pz = Math.sin(ang) * rad;
      const plantH = 0.85 + (ap % 3) * 0.48;
      // Branching main stem + 2 secondary forks
      const mainCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(px, 0.68, pz),
        new THREE.Vector3(px + Math.sin(ap) * 0.14, 0.68 + plantH * 0.5, pz + Math.cos(ap) * 0.14),
        new THREE.Vector3(px + Math.sin(ap * 1.7) * 0.22, 0.68 + plantH, pz + Math.cos(ap * 1.7) * 0.22)
      ]);
      const stemMesh = new THREE.Mesh(new THREE.TubeGeometry(mainCurve, 10, 0.024, 6, false), aqStemMat);
      aqGroup.add(stemMesh);
      for (let lf = 0; lf < 6; lf++) {
        const lt = 0.25 + (lf / 5) * 0.72;
        const pt = mainCurve.getPoint(lt);
        const blade = new THREE.Mesh(aqBladeGeo, lf % 2 === 0 ? aqLeafMat : aqDarkLeafMat);
        blade.position.copy(pt);
        blade.rotation.set(-0.28 + (lf % 3) * 0.18, ang + lf * 1.15, Math.sin(lf) * 0.2);
        blade.scale.setScalar(0.55 + (1.0 - lt * 0.4) * 0.42);
        aqGroup.add(blade);
      }
    }

    // Recessed warm-aqua interior lighting strictly tucked UNDER sleek dark bronze bezel cap (ZERO UFO white dot ring!)
    const aquaGlow = new THREE.PointLight('#bdf3ec', 7.5, 7.5, 1.75);
    aquaGlow.position.y = 3.75;

    // Natural narrow vertical airstone bubble plumes rising from the driftwood rocks (ZERO horizontal circular dot ring!)
    const bubMat = new THREE.MeshBasicMaterial({ color: '#e0f2fe', transparent: true, opacity: 0.48, depthWrite: false });
    const airStones = [[-0.45, 0.35], [0.52, -0.28]];
    for (let s = 0; s < airStones.length; s++) {
      const [ax, az] = airStones[s];
      for (let b = 0; b < 11; b++) {
        const t = b / 10;
        const bub = new THREE.Mesh(new THREE.SphereGeometry(0.018 + (b % 3) * 0.010, 6, 6), bubMat);
        bub.position.set(
          ax + Math.sin(b * 1.9 + s) * 0.08 * t,
          0.78 + t * 3.15,
          az + Math.cos(b * 2.3 + s) * 0.08 * t
        );
        aqGroup.add(bub);
      }
    }

    // Sculpted Streamlined 3D Giant Arapaima Gigas + Schooling Silver-Gold Tetras inside tank!
    const arapaimaOrbit = new THREE.Group();
    arapaimaOrbit.position.y = 2.38;
    const tetraSchoolOrbit = new THREE.Group();
    tetraSchoolOrbit.position.y = 1.95;
    const araOliveMat = new THREE.MeshStandardMaterial({ color: '#9eb6c2', roughness: 0.16, metalness: 0.66, envMapIntensity: 1.32 });
    const araRedMat = new THREE.MeshStandardMaterial({ color: '#c82828', roughness: 0.28, metalness: 0.25 });
    const araFinMat = new THREE.MeshStandardMaterial({ color: '#d05858', transparent: true, opacity: 0.80, depthWrite: false, roughness: 0.34, side: THREE.DoubleSide });

    const araBodyPts = [
      new THREE.Vector2(0.006, -0.82),
      new THREE.Vector2(0.062, -0.60),
      new THREE.Vector2(0.112, -0.24),
      new THREE.Vector2(0.136, 0.20),
      new THREE.Vector2(0.122, 0.58),
      new THREE.Vector2(0.062, 0.84),
      new THREE.Vector2(0.010, 0.94)
    ];
    const araBodyGeo = new THREE.LatheGeometry(araBodyPts, 14);
    araBodyGeo.rotateX(Math.PI / 2);
    araBodyGeo.scale(0.66, 0.90, 1.0);
    const araTailFinGeo = new THREE.CircleGeometry(0.15, 8);
    araTailFinGeo.scale(0.65, 1.0, 1.0);
    araTailFinGeo.rotateY(Math.PI / 2);
    const araPecFinGeo = new THREE.CircleGeometry(0.125, 8, 0, Math.PI * 0.72);
    araPecFinGeo.rotateX(-Math.PI / 2);

    for (let f = 0; f < 5; f++) {
      const a = (f / 5) * Math.PI * 2;
      const orbitR = tankR * (0.48 + (f % 3) * 0.045);
      const af = new THREE.Group();
      const torso = new THREE.Mesh(araBodyGeo, araOliveMat);
      const redBand = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.092, 0.38, 10), araRedMat);
      redBand.rotation.x = Math.PI / 2;
      redBand.scale.set(0.68, 1.0, 0.92);
      redBand.position.z = -0.48;
      const caudal = new THREE.Mesh(araTailFinGeo, araFinMat);
      caudal.position.z = -0.86;
      const pecL = new THREE.Mesh(araPecFinGeo, araFinMat);
      pecL.position.set(-0.09, -0.045, 0.32);
      pecL.rotation.y = 0.65;
      const pecR = new THREE.Mesh(araPecFinGeo, araFinMat);
      pecR.position.set(0.09, -0.045, 0.32);
      pecR.rotation.y = -2.25;
      af.add(torso, redBand, caudal, pecL, pecR);
      af.position.set(Math.cos(a) * orbitR, (f - 2) * 0.42, Math.sin(a) * orbitR);
      af.rotation.y = -a;
      arapaimaOrbit.add(af);
    }

    // 14 Schooling Silver-Gold Tropical Barb / Tetra Fish swimming counter-clockwise in tight natural school
    const tetraSilverMat = new THREE.MeshStandardMaterial({ color: '#d9e7f0', roughness: 0.22, metalness: 0.72 });
    const tetraStripeMat = new THREE.MeshStandardMaterial({ color: '#f59e0b', roughness: 0.32, metalness: 0.35 });
    for (let tf = 0; tf < 14; tf++) {
      const ang = (tf / 14) * Math.PI * 1.45;
      const tr = 1.15 + (tf % 4) * 0.22;
      const ty = ((tf % 5) - 2) * 0.24;
      const tg = new THREE.Group();
      const tBody = new THREE.Mesh(araBodyGeo, tf % 3 === 0 ? tetraStripeMat : tetraSilverMat);
      tBody.scale.setScalar(0.24);
      const tTail = new THREE.Mesh(araTailFinGeo, araFinMat);
      tTail.scale.setScalar(0.28);
      tTail.position.z = -0.20;
      tg.add(tBody, tTail);
      tg.position.set(Math.cos(ang) * tr, ty, Math.sin(ang) * tr);
      tg.rotation.y = -ang + Math.PI;
      tetraSchoolOrbit.add(tg);
    }

    aqGroup.add(base, cap, aqBed, aqBeam, glassCyl, aquaGlow, arapaimaOrbit, tetraSchoolOrbit);
    rainforestGroup.add(aqGroup);
    rainforestGroup.userData.aquariumOrbit = arapaimaOrbit;
    rainforestGroup.userData.tetraSchoolOrbit = tetraSchoolOrbit;

    // Warm 2700K Japanese Ramen Lantern Bounce Light radiating from IPPUDO onto the Rainforest boardwalk & Koi Pond!
    const ippudoWarmGlow = new THREE.PointLight('#ffaa55', 22, 24, 1.55);
    ippudoWarmGlow.position.set(46.0, 3.2, 19.6);
    rainforestGroup.add(ippudoWarmGlow);

    interactables.push({
      id: 'rainforest-aquarium',
      position: new THREE.Vector3(50.5, 1.4, -6.5),
      radius: 8.5,
      priority: 4,
      prompt: '[E] Inspect Giant Arapaima Freshwater Aquarium (+150 UPoints)',
      actionType: 'inspect-aquarium',
      stampId: 'spawn-koi-pond'
    });
  }

  // Lush Lakeside Rainforest Palms rooted inside the Ground Floor Koi Pond basin (y = 5.66 — strictly clear of GF boardwalks & 2F bridge corridor!)
  const treeSpots = [
    { x: 25.8, y: 5.66, z: -7.4, s: 0.98, h: 3.4 },
    { x: 26.2, y: 5.66, z: 7.4, s: 0.98, h: 3.3 },
    { x: 49.6, y: 5.66, z: -6.8, s: 0.98, h: 3.5 },
    { x: 49.2, y: 5.66, z: 7.6, s: 0.94, h: 3.0 }
  ];
  for (let i = 0; i < treeSpots.length; i++) {
    const t = treeSpots[i];
    const palm = createTropicalPlant(t.s, t.h, 10, (i % 3) * 0.03, i % 2 === 0);
    palm.position.set(t.x, t.y, t.z);
    rainforestGroup.add(palm);
    // Cluster 4 organic mossy karst boulders naturally hugging each lakeside palm root base on the pond bed!
    for (let k = 0; k < 4; k++) {
      const ka = (k / 4) * Math.PI * 2 + i * 0.7;
      const b = new THREE.Mesh(boulderTemplates[(i + k) % 4], k % 2 === 0 ? mossRockMat : rockMat);
      b.scale.set(0.75, 0.48, 0.70);
      b.position.set(t.x + Math.cos(ka) * 0.62, koiBedY + 0.24, t.z + Math.sin(ka) * 0.62);
      b.rotation.y = ka;
      b.receiveShadow = true;
      rainforestGroup.add(b);
    }
  }

  // LG-P289 SEALANTIS HOLLOW-FRAMED 3D ILLUMINATED UNDERWATER SCUBA DIVE POOL (recessed cleanly flush behind z=10.2 storefront line!)
  {
    const scubaG = new THREE.Group();
    scubaG.position.set(-2.0, 0.08, 10.58);
    // Glowing turquoise tiled backwall inside dive pool
    const backTile = new THREE.Mesh(
      new THREE.PlaneGeometry(10.0, 3.25),
      new THREE.MeshBasicMaterial({ color: '#0ea5e9' })
    );
    backTile.rotation.y = Math.PI;
    backTile.position.set(0, 1.88, 0.16);
    // Hollow 4-piece steel perimeter window frame (top, bottom, left, right — OPEN center!)
    const fTop = new THREE.Mesh(new THREE.BoxGeometry(10.6, 0.24, 0.34), steelDarkMat);
    fTop.position.set(0, 3.55, -0.22);
    const fBot = new THREE.Mesh(new THREE.BoxGeometry(10.6, 0.34, 0.34), steelDarkMat);
    fBot.position.set(0, 0.17, -0.22);
    const fLeft = new THREE.Mesh(new THREE.BoxGeometry(0.26, 3.6, 0.34), steelDarkMat);
    fLeft.position.set(-5.15, 1.85, -0.22);
    const fRight = fLeft.clone();
    fRight.position.x = 5.15;
    // Translucent cyan water volume + stainless steel pool ladder + 2 scuba divers + rising bubbles!
    const tankWater = new THREE.Mesh(
      new THREE.BoxGeometry(10.0, 3.2, 0.42),
      new THREE.MeshPhysicalMaterial({ color: '#22d3ee', emissive: '#0284c7', emissiveIntensity: 0.42, transparent: true, opacity: 0.45, roughness: 0.06, depthWrite: false })
    );
    tankWater.position.set(0, 1.88, -0.05);
    // Stainless steel dive ladder
    const ladderMat = new THREE.MeshStandardMaterial({ color: '#e2e8f0', metalness: 0.85, roughness: 0.2 });
    for (const lx of [-3.6, -3.1]) {
      const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.8, 8), ladderMat);
      rail.position.set(lx, 1.9, 0.02);
      scubaG.add(rail);
    }
    for (let r = 0; r < 5; r++) {
      const rung = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.52, 6), ladderMat);
      rung.rotation.z = Math.PI / 2;
      rung.position.set(-3.35, 0.9 + r * 0.48, 0.02);
      scubaG.add(rung);
    }
    // Scuba diver + yellow oxygen cylinder + flippers
    const diverBody = new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 0.72, 4, 8), new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.4 }));
    diverBody.rotation.z = Math.PI / 2.2;
    diverBody.position.set(0.4, 2.05, 0.0);
    const scubaTank = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.56, 8), new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.25 }));
    scubaTank.rotation.z = Math.PI / 2.2;
    scubaTank.position.set(0.4, 2.27, 0.0);
    scubaG.add(backTile, fTop, fBot, fLeft, fRight, tankWater, diverBody, scubaTank);
    for (let b = 0; b < 16; b++) {
      const bub = new THREE.Mesh(new THREE.SphereGeometry(0.06 + (b % 3) * 0.025, 6, 6), new THREE.MeshBasicMaterial({ color: '#e0f2fe' }));
      bub.position.set(-2.0 + (b % 6) * 1.1, 0.8 + (b % 7) * 0.36, -0.10);
      scubaG.add(bub);
    }
    root.add(scubaG);
    interactables.push({
      id: 'sealantis-scuba-pool',
      position: new THREE.Vector3(-2.0, 1.35, 7.2),
      radius: 7.5,
      priority: 3,
      prompt: '[E] Watch Sealantis PADI 5★ Scuba Divers & Bubble Jets (+100 UPoints)',
      actionType: 'scuba-dive'
    });
  }

  // G Floor Timber-Planked Canopy Bridge & 2F Rainbow Bridge — Sunlit Warm Oiled Honey-Merbau Timber (rich visible sunlit wood planks!)
  const bridgeTeakMaps = createTeakBoardwalkMaps(2.0, 2.0);
  const plankMat = new THREE.MeshStandardMaterial({
    color: '#f2d0a4',
    map: bridgeTeakMaps.map,
    normalMap: bridgeTeakMaps.normalMap,
    normalScale: new THREE.Vector2(0.88, 0.88),
    roughnessMap: bridgeTeakMaps.roughnessMap,
    emissive: '#58381c',
    emissiveIntensity: 0.28,
    roughness: 0.56,
    metalness: 0.04,
    envMapIntensity: 0.68
  });

  // Soaring Multi-Story 1 Utama Rainforest Canopy Trees rooted inside Ground Floor Koi Pond West & East bays
  // (Strictly >= 8.2m clear of 2F Rainbow Suspension Bridge centerline x = 38.0 and inside elliptical courtyard boundary!)
  const canopyTreeSpots = [
    { x: 26.2, z: -7.2, h: 14.2, s: 1.32, rot: 0.42, fronds: 15 },
    { x: 49.8, z: -7.0, h: 13.4, s: 1.28, rot: 1.85, fronds: 14 },
    { x: 26.8, z: 7.2, h: 14.6, s: 1.32, rot: 2.74, fronds: 15 },
    { x: 49.2, z: 7.2, h: 12.4, s: 1.26, rot: 0.96, fronds: 14 },
    { x: 29.4, z: -8.4, h: 9.8, s: 1.12, rot: 3.55, fronds: 12 },
    { x: 46.6, z: -8.2, h: 10.2, s: 1.15, rot: 4.82, fronds: 13 },
    { x: 28.6, z: 7.6, h: 9.4, s: 1.10, rot: 2.15, fronds: 12 }
  ];
  for (let i = 0; i < canopyTreeSpots.length; i++) {
    const ct = canopyTreeSpots[i];
    const tallPalm = createTropicalPlant(ct.s, ct.h, ct.fronds, (i * 0.037) % 0.14, i % 3 === 0);
    tallPalm.position.set(ct.x, 5.68, ct.z);
    tallPalm.rotation.y = ct.rot;
    rainforestGroup.add(tallPalm);
  }

  // Curved Elliptical Balcony Foliage & Hanging Vine Drapes STRICTLY seated onto the GF/1F/2F terracotta parapets (ZERO straight corner floaters or 3F glass-wall collisions!)
  const balconyFernGeos = [
    createArchedFrondGeo(0.58, 1.04, 0.28),
    createArchedFrondGeo(0.72, 1.36, 0.38),
    createArchedFrondGeo(0.50, 0.88, 0.22)
  ];
  const vineCurtainGeos = [
    createDrapedVineGeo(1.25, 1.15, 0.5),
    createDrapedVineGeo(1.05, 2.55, 2.1),
    createDrapedVineGeo(1.40, 1.65, 3.8),
    createDrapedVineGeo(0.92, 3.05, 5.4)
  ];
  // Dense Lush Tropical Balcony Planter Troughs (Elephant-Ear Alocasia + Monstera + Cascading Ferns spilling over 1F & 2F curved salmon-terracotta balconies — Photo 1 & 2!)
  for (const fy of [12.0, 18.0]) {
    const numSpots = 40;
    for (let si = 0; si < numSpots; si++) {
      const ang = (si / numSpots) * Math.PI * 2 + (fy * 0.05);
      const bx = 38.0 + Math.cos(ang) * 17.28;
      const bz = Math.sin(ang) * 12.48;
      // Keep wide 7.7m clearance around 2F Rainbow Suspension Bridge North & South portals/railings (x = 38.0 ± 3.85m)!
      if (Math.abs(bx - 38.0) < 3.85) continue;
      const inwardYaw = Math.atan2(38.0 - bx, -bz);
      const vIdx = Math.round(fy * 5 + si * 7);
      if ((vIdx * 3) % 4 !== 0) {
        const gIdx = (vIdx * 3) % vineCurtainGeos.length;
        const dropH = gIdx === 0 ? 1.15 : gIdx === 1 ? 2.55 : gIdx === 2 ? 1.65 : 3.05;
        const vMat = vIdx % 4 === 0 ? botMats.floweringVine : botMats.hangingVine;
        const vine = new THREE.Mesh(vineCurtainGeos[gIdx], vMat);
        vine.position.set(bx - Math.cos(ang) * 0.34, fy - dropH * 0.42 + 0.12, bz - Math.sin(ang) * 0.28);
        vine.rotation.y = inwardYaw + Math.sin(si * 2.1) * 0.45;
        rainforestGroup.add(vine);
      }
      const clumpSize = 3 + (vIdx % 3);
      for (let f = 0; f < clumpSize; f++) {
        const geoPick = balconyFernGeos[(vIdx + f) % balconyFernGeos.length];
        const lMat = (f + vIdx) % 3 === 0 ? botMats.elephantEarLeaf : (f + vIdx) % 3 === 1 ? botMats.monsteraLeaf : botMats.frondDeep;
        const fern = new THREE.Mesh(geoPick, lMat);
        fern.position.set(bx - Math.cos(ang) * 0.22 + Math.sin(si + f) * 0.22, fy + 0.52 + ((vIdx + f) % 2) * 0.10, bz - Math.sin(ang) * 0.18 + Math.cos(si + f) * 0.18);
        fern.rotation.y = inwardYaw + Math.sin(vIdx * 1.7 + f * 2.4) * 1.05;
        fern.rotation.x = -0.18 + ((vIdx + f) % 3) * 0.16;
        fern.scale.setScalar(0.88 + ((vIdx * 5 + f) % 4) * 0.12);
        rainforestGroup.add(fern);
      }
    }
  }

  // ==========================================================================
  // 1B. REAL 1 UTAMA OPEN-AIR RAINFOREST: 2F SUSPENSION BRIDGE, A-FRAME PYLON,
  //     TWIN-FORKED CURVED TUBULAR ARCHES, BROADLEAF CANOPY, AERIAL ROOTS & TREETOP ADVENTURE!
  //     (100% Photo-Exact to media_1795337629668_975ac4eb.jpg + 2025 Video #008-#020, #348-#358!)
  // ==========================================================================

  // Photorealistic Multi-Leaf Broadleaf Tropical Rainforest Tree Generator (Rich Malaysian Dipterocarp hues + curved layered botanical cards — ZERO flat neon cel-shaded green!)
  const broadleafClusterTex = createBroadleafCanopyClusterTexture();
  const broadleafMats = [
    new THREE.MeshStandardMaterial({ map: broadleafClusterTex, color: '#6b8e53', alphaTest: 0.34, roughness: 0.80, metalness: 0.0, side: THREE.DoubleSide }),
    new THREE.MeshStandardMaterial({ map: broadleafClusterTex, color: '#84a362', alphaTest: 0.34, roughness: 0.76, metalness: 0.0, side: THREE.DoubleSide }),
    new THREE.MeshStandardMaterial({ map: broadleafClusterTex, color: '#4c703e', alphaTest: 0.34, roughness: 0.84, metalness: 0.0, side: THREE.DoubleSide }),
    new THREE.MeshStandardMaterial({ map: broadleafClusterTex, color: '#3b5c33', alphaTest: 0.34, roughness: 0.86, metalness: 0.0, side: THREE.DoubleSide })
  ];
  // Gently cupped 3D arched canopy cluster geometry (eliminates flat planar card look from every angle!)
  const broadleafCardGeo = (() => {
    const g = new THREE.PlaneGeometry(2.55, 2.55, 3, 3);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i);
      const y = p.getY(i);
      p.setZ(i, -(x * x + y * y) * 0.14);
    }
    g.computeVertexNormals();
    return g;
  })();
  function clampRainforestFoliagePoint(wx, wy, wz, radMargin = 1.65) {
    let cx = wx;
    let cy = wy;
    let cz = wz;
    // 1) Hard 3D exclusion envelope around the entire 2F Rainbow Suspension Bridge (center x = 38.0, deck/railings/arches/truss x = 35.6..40.4, y = 15.8..26.0)
    const bridgeHalfW = 2.65 + radMargin; // 4.30m half-width -> keeps leaf centers strictly <= 33.70 or >= 42.30 when y >= 15.6!
    if (cy + radMargin > 15.6 && cy - radMargin < 26.2 && Math.abs(cz) < 14.2 + radMargin) {
      if (Math.abs(cx - 38.0) < bridgeHalfW) {
        cx = cx < 38.0 ? 38.0 - bridgeHalfW : 38.0 + bridgeHalfW;
      }
    }
    // 2) Hard 3D exclusion against the surrounding 1F-5F elliptical terracotta balcony walls & glass funnel (cx = 38.0, cz = 0, rx = 17.2, rz = 12.4)
    const maxRx = Math.max(4.0, 16.5 - radMargin);
    const maxRz = Math.max(3.0, 11.7 - radMargin);
    const eNorm = Math.hypot((cx - 38.0) / maxRx, cz / maxRz);
    if (eNorm > 1.0) {
      cx = 38.0 + ((cx - 38.0) / eNorm) * 0.97;
      cz = (cz / eNorm) * 0.97;
    }
    return new THREE.Vector3(cx, cy, cz);
  }

  function addBroadleafRainforestTree(tx, tz, trunkH, crownR, seed) {
    const tg = new THREE.Group();
    // Root all broadleaf Rainforest trees on the Ground Floor Koi Pond islands (y = 5.72) so ZERO trunks pierce LG below!
    const baseY = 5.72;
    const effH = Math.max(6.2, trunkH - 5.8);
    tg.position.set(tx, baseY, tz);
    trunkH = effH;
    // Lean away from bridge centerline x = 38.0 so trunks & branches never lean into the bridge!
    const bridgeSide = tx < 38.0 ? -1 : 1;
    const leanX = bridgeSide * Math.abs(Math.sin(seed * 3.7)) * 0.65;
    const leanZ = Math.cos(seed * 2.9) * 0.55;
    const clampedTop = clampRainforestFoliagePoint(tx + leanX, baseY + trunkH, tz + leanZ, 1.45);
    const topLocalX = clampedTop.x - tx;
    const topLocalZ = clampedTop.z - tz;
    const trunkCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(topLocalX * 0.45, trunkH * 0.48, topLocalZ * 0.45),
      new THREE.Vector3(topLocalX, trunkH, topLocalZ)
    ]);
    const trunk = new THREE.Mesh(new THREE.TubeGeometry(trunkCurve, 12, 0.24, 8, false), botMats.trunkMat);
    trunk.castShadow = true;
    tg.add(trunk);
    // 3 spreading upper limbs supporting dense multi-layered leafy broadleaf foliage clusters (clamped clear of bridge & balconies!)
    const rawAnchors = [
      new THREE.Vector3(topLocalX, trunkH, topLocalZ),
      new THREE.Vector3(topLocalX + Math.cos(seed) * crownR * 0.44, trunkH - 1.3, topLocalZ + Math.sin(seed) * crownR * 0.44),
      new THREE.Vector3(topLocalX + Math.cos(seed + 2.1) * crownR * 0.48, trunkH - 2.1, topLocalZ + Math.sin(seed + 2.1) * crownR * 0.48),
      new THREE.Vector3(topLocalX + Math.cos(seed + 4.2) * crownR * 0.42, trunkH - 0.7, topLocalZ + Math.sin(seed + 4.2) * crownR * 0.42)
    ];
    const crownAnchors = rawAnchors.map((a) => {
      const wPt = clampRainforestFoliagePoint(tx + a.x, baseY + a.y, tz + a.z, 1.55);
      return new THREE.Vector3(wPt.x - tx, wPt.y - baseY, wPt.z - tz);
    });
    for (let bi = 1; bi < crownAnchors.length; bi++) {
      const limbCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(topLocalX * 0.72, trunkH - 3.2, topLocalZ * 0.72),
        crownAnchors[bi]
      ]);
      tg.add(new THREE.Mesh(new THREE.TubeGeometry(limbCurve, 6, 0.09, 6, false), botMats.trunkMat));
    }
    for (let ci = 0; ci < crownAnchors.length; ci++) {
      const anc = crownAnchors[ci];
      for (let lf = 0; lf < 7; lf++) {
        const ang = (lf / 7) * Math.PI * 2 + seed + ci;
        const rad = (lf === 0 ? 0.1 : 0.38 + (lf % 3) * 0.32) * crownR * 0.50;
        const cardScale = 0.84 + (lf % 3) * 0.20;
        const cardRadius = 1.35 * cardScale; // half-diagonal of 2.55m card
        const rawWX = tx + anc.x + Math.cos(ang) * rad;
        const rawWY = baseY + anc.y + ((lf % 3) - 1) * 0.62;
        const rawWZ = tz + anc.z + Math.sin(ang) * rad;
        const safeW = clampRainforestFoliagePoint(rawWX, rawWY, rawWZ, cardRadius + 0.35);
        // Double-check strict bridge clearance: skip any leaf card whose bounding sphere comes within 2.55m of bridge centerline x = 38.0 above y = 15.6!
        if (safeW.y + cardRadius > 15.6 && Math.abs(safeW.x - 38.0) < 2.55 + cardRadius) continue;
        const card = new THREE.Mesh(broadleafCardGeo, broadleafMats[(lf + ci + Math.round(seed * 7)) % broadleafMats.length]);
        card.position.set(safeW.x - tx, safeW.y - baseY, safeW.z - tz);
        card.rotation.set(((lf % 3) - 1) * 0.55, ang, Math.sin(lf + seed) * 0.45);
        card.scale.setScalar(cardScale);
        tg.add(card);
      }
    }
    rainforestGroup.add(tg);
  }

  // Balanced photorealistic rainforest tree canopy in West bay (x = 25.4..30.2) & East bay (x = 45.8..49.8) — 100% clear of 2F Suspension Bridge (x = 35.4..40.6), plus low under-bridge understory trees (h = 13.4..13.8, crown top <= 14.5m < bridge truss 16.74m)!
  const broadleafSpots = [
    { x: 29.6, z: -5.0, h: 18.4, r: 2.8, s: 1.1 },
    { x: 29.8, z: 6.8, h: 18.8, r: 2.9, s: 2.3 },
    { x: 29.2, z: -8.6, h: 17.8, r: 2.6, s: 3.7 },
    { x: 46.2, z: -4.6, h: 20.8, r: 3.1, s: 4.5 },
    { x: 46.4, z: 4.6, h: 19.8, r: 3.0, s: 5.9 },
    { x: 46.6, z: -8.2, h: 18.8, r: 2.8, s: 6.4 },
    { x: 25.8, z: -2.4, h: 19.4, r: 3.0, s: 7.2 },
    { x: 49.4, z: 1.8, h: 20.6, r: 3.1, s: 8.8 },
    { x: 30.2, z: 7.8, h: 17.6, r: 2.6, s: 9.4 },
    { x: 45.8, z: 7.8, h: 17.8, r: 2.6, s: 10.2 },
    // Low under-bridge broadleaf canopy clusters strictly below the 2F bridge Warren under-truss (crown top y <= 14.4m vs truss bottom y = 16.74m -> 2.3m vertical air gap below bridge!)
    { x: 33.4, z: -2.0, h: 13.4, r: 2.7, s: 11.3 },
    { x: 42.6, z: 0.6, h: 13.6, r: 2.8, s: 12.7 },
    { x: 33.6, z: 2.4, h: 13.2, r: 2.6, s: 13.9 }
  ];
  for (const bt of broadleafSpots) {
    addBroadleafRainforestTree(bt.x, bt.z, bt.h, bt.r, bt.s);
  }

  // Delicate Layered Cascading Reddish-Brown Cissus Aerial Root Curtains framing outer Rainforest alcoves (strictly |x - 38.0| >= 12.5m & clear of 3F-07 foreground sightline!)
  const aerialRootTex = createAerialRootCurtainTexture();
  const aerialCurtainMat = new THREE.MeshStandardMaterial({ map: aerialRootTex, transparent: true, opacity: 0.78, alphaTest: 0.16, depthWrite: false, roughness: 0.90, side: THREE.DoubleSide });
  const aerialCurtainMidMat = new THREE.MeshStandardMaterial({ map: aerialRootTex, color: '#cfa98c', transparent: true, opacity: 0.68, alphaTest: 0.16, depthWrite: false, roughness: 0.92, side: THREE.DoubleSide });
  const aerialRootMat = new THREE.MeshStandardMaterial({ color: '#6b4528', roughness: 0.92, metalness: 0.0 });
  // Outer East & West-South perimeter alcoves only (zero rigid picket bars across central Rainbow Bridge vista or 3F-07 camera!)
  const rootAngles = [-0.62, -0.18, 0.58, 2.48, 2.85];
  const rootTierScales = [
    { rMul: 0.98, yTop: 22.4, dropMul: 0.94, w: 3.8, mat: aerialCurtainMat },
    { rMul: 0.91, yTop: 23.0, dropMul: 0.76, w: 3.1, mat: aerialCurtainMidMat }
  ];
  for (let ri = 0; ri < rootAngles.length; ri++) {
    const a = rootAngles[ri];
    for (let ti = 0; ti < rootTierScales.length; ti++) {
      const tier = rootTierScales[ti];
      const angleOff = (ti - 0.5) * 0.08;
      const rx = 38.0 + Math.cos(a + angleOff) * 16.4 * tier.rMul;
      const rz = Math.sin(a + angleOff) * 11.8 * tier.rMul;
      // Strict central Rainbow Bridge vista clearance (|x - 38.0| >= 11.8m!)
      if (Math.abs(rx - 38.0) < 11.8) continue;
      const drop = (10.4 + ((ri + ti) % 3) * 1.3) * tier.dropMul;
      const sheet = new THREE.Mesh(new THREE.PlaneGeometry(tier.w, drop), tier.mat);
      sheet.position.set(rx, tier.yTop - drop * 0.5, rz);
      sheet.rotation.y = Math.atan2(38.0 - rx, -rz) + (ti === 1 ? 0.18 : -0.06);
      sheet.castShadow = false;
      rainforestGroup.add(sheet);
      if (ti === 0) {
        // 3 delicate organically swaying fine curved root tendrils (ZERO rigid vertical picket cylinders!)
        for (let r = 0; r < 3; r++) {
          const sx = rx + (r - 1) * 0.95;
          const sz = rz + Math.sin(r * 2.1 + ri) * 0.35;
          const tendrilH = drop * (0.72 + (r % 2) * 0.16);
          const pts = [];
          for (let k = 0; k <= 5; k++) {
            const u = k / 5;
            pts.push(new THREE.Vector3(
              sx + Math.sin(u * Math.PI * 1.6 + r + ri) * 0.18,
              tier.yTop - u * tendrilH,
              sz + Math.cos(u * Math.PI * 1.4 + r) * 0.14
            ));
          }
          const tendril = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 8, 0.006, 4, false), aerialRootMat);
          tendril.castShadow = false;
          rainforestGroup.add(tendril);
        }
      }
    }
  }

  // Round White Concrete/Plaster Tree-Well Planter Bench Rings along GF & 1F Rainforest Perimeter Walkways (#014-#015!)
  {
    const benchRingWhiteMat = new THREE.MeshStandardMaterial({ color: '#ece9e2', roughness: 0.46, metalness: 0.04 });
    const benchSoilMat = new THREE.MeshStandardMaterial({ color: '#3b2d22', roughness: 0.94 });
    // Round-34 #696 Locked Contract: 0 escalator comb blocks (5.5m clear West of rf-up-1/2), 0 column hits (6.0m clear West of luxeg-col-52.5-15.8), 0 pov-23 overlap!
    const ringBenchSpots = [
      { x: 25.5, y: GF_Y, z: -15.2 },
      { x: 42.5, y: GF_Y, z: -14.8 },
      { x: 46.5, y: GF_Y, z: 14.8 },
      { x: 29.0, y: 12.0, z: -15.2 },
      { x: 42.5, y: 12.0, z: -15.2 }
    ];
    for (let bi = 0; bi < ringBenchSpots.length; bi++) {
      const sp = ringBenchSpots[bi];
      const bg = new THREE.Group();
      bg.position.set(sp.x, sp.y, sp.z);
      // Outer circular white seating plinth + smooth inner raised tree-well curb
      const outerSeat = new THREE.Mesh(new THREE.CylinderGeometry(1.38, 1.32, 0.44, 24), benchRingWhiteMat);
      outerSeat.position.y = 0.22;
      outerSeat.receiveShadow = true;
      const innerCurb = new THREE.Mesh(new THREE.CylinderGeometry(0.84, 0.86, 0.62, 20), benchRingWhiteMat);
      innerCurb.position.y = 0.31;
      const soilCap = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.76, 0.04, 18), benchSoilMat);
      soilCap.position.y = 0.61;
      const centerPlant = createTropicalPlant(0.58, 1.55 + (bi % 2) * 0.28, 7, 0.04, bi % 2 === 0);
      centerPlant.position.y = 0.62;
      bg.add(outerSeat, innerCurb, soilCap, centerPlant);
      rainforestGroup.add(bg);
    }
  }

  // TREETOP ADVENTURE (by Camp5 Climbing Gym — Natural Olive-Bronze / Weathered Timber Poles, Wooden Platforms & Glowing Green Sign!)
  {
    const ttPoleMat = new THREE.MeshStandardMaterial({ color: '#5c5540', roughness: 0.62, metalness: 0.28 });
    const ttPlatMat = new THREE.MeshStandardMaterial({ color: '#a0784a', roughness: 0.68, metalness: 0.06 });
    const ttTimberPlatMat = new THREE.MeshStandardMaterial({ color: '#7d5b37', roughness: 0.72, metalness: 0.06 });
    const ttRopeMat = new THREE.MeshStandardMaterial({ color: '#b5a68c', roughness: 0.88 });
    const ttCableMat = new THREE.MeshStandardMaterial({ color: '#525b66', roughness: 0.42, metalness: 0.68 });
    const ttTireMat = new THREE.MeshStandardMaterial({ color: '#1b1d22', roughness: 0.78 });
    const ttHoldMat = new THREE.MeshStandardMaterial({ color: '#3f5f3c', roughness: 0.64 });
    // All 6 mustard-yellow poles strictly clear of 2F Rainbow Bridge corridor (|x - 38.0| >= 7.8m!) and clear of G-07/1F-07/2F-07/3F-07 sightlines!
    const ttPoles = [
      { x: 24.4, z: -9.4, h: 10.6 }, // 0: NW
      { x: 30.2, z: -10.4, h: 10.6 }, // 1: NW-mid
      { x: 46.2, z: -9.6, h: 10.8 }, // 2: NE
      { x: 50.8, z: -4.8, h: 10.6 }, // 3: E-mid
      { x: 25.4, z: 8.6, h: 10.2 },  // 4: SW
      { x: 29.8, z: 9.2, h: 10.2 }   // 5: SW-mid
    ];
    for (let pi = 0; pi < ttPoles.length; pi++) {
      const p = ttPoles[pi];
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.125, p.h, 12), ttPoleMat);
      pole.position.set(p.x, GF_Y + p.h * 0.5 - 0.3, p.z);
      rainforestGroup.add(pole);
      // Alternating climbing-hold rungs up the lower pole shaft
      for (let hr = 0; hr < 6; hr++) {
        const hold = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.06, 0.08), hr % 2 === 0 ? ttHoldMat : ttPlatMat);
        const hAng = hr * 1.05 + pi;
        hold.position.set(p.x + Math.cos(hAng) * 0.13, GF_Y + 1.4 + hr * 0.68, p.z + Math.sin(hAng) * 0.13);
        hold.castShadow = false;
        rainforestGroup.add(hold);
      }
      for (const py of [11.6, 14.8]) {
        const plat = new THREE.Mesh(
          new THREE.CylinderGeometry(0.56, 0.56, 0.08, 18),
          (pi + (py > 13 ? 1 : 0)) % 2 === 0 ? ttPlatMat : ttTimberPlatMat
        );
        plat.position.set(p.x, py, p.z);
        const rim = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.024, 6, 18), ttPoleMat);
        rim.rotation.x = Math.PI / 2;
        rim.position.set(p.x, py + 0.04, p.z);
        rainforestGroup.add(plat, rim);
      }
    }
    // 3 Perimeter High-Ropes Obstacles (NW hanging tires, NE wooden-slat rope bridge, SW plank rope bridge — 100% clear of 2F Bridge & G-07/1F-07 vistas!)
    const ropePairs = [
      [ttPoles[0], ttPoles[1], 11.8, 'tires'],
      [ttPoles[2], ttPoles[3], 13.4, 'slats'],
      [ttPoles[4], ttPoles[5], 12.6, 'slats']
    ];
    for (const [pa, pb, ry, mode] of ropePairs) {
      const dist = Math.hypot(pb.x - pa.x, pb.z - pa.z);
      const ang = Math.atan2(pb.x - pa.x, pb.z - pa.z);
      const rg = new THREE.Group();
      rg.position.set((pa.x + pb.x) * 0.5, ry, (pa.z + pb.z) * 0.5);
      rg.rotation.y = ang;
      const topCable = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, dist, 6), ttCableMat);
      topCable.rotation.x = Math.PI / 2;
      topCable.position.set(0, 1.55, 0);
      rg.add(topCable);
      if (mode === 'tires') {
        const tCount = Math.max(5, Math.floor(dist / 1.45));
        for (let t = 0; t < tCount; t++) {
          const tz = -dist * 0.42 + (t / (tCount - 1)) * dist * 0.84;
          for (const rs of [-0.14, 0.14]) {
            const dropRope = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.85, 5), ttRopeMat);
            dropRope.position.set(rs, 1.12, tz);
            rg.add(dropRope);
          }
          const tire = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.11, 8, 16), ttTireMat);
          tire.rotation.y = Math.PI / 2;
          tire.position.set(0, 0.48, tz);
          rg.add(tire);
        }
      } else {
        // Side handrail safety cables + twin bottom foot-cables + wooden rope-bridge slats (#353-#359)
        for (const sx of [-0.46, 0.46]) {
          const handCable = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, dist, 5), ttRopeMat);
          handCable.rotation.x = Math.PI / 2;
          handCable.position.set(sx, 0.96, 0);
          const footCable = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, dist, 5), ttCableMat);
          footCable.rotation.x = Math.PI / 2;
          footCable.position.set(sx * 0.72, 0.01, 0);
          rg.add(handCable, footCable);
        }
        const slats = Math.max(8, Math.floor(dist / 0.56));
        for (let s = 0; s < slats; s++) {
          const tz = -dist * 0.44 + (s / (slats - 1)) * dist * 0.88;
          const slat = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.04, 0.20), plankMat);
          slat.position.set(0, 0.04, tz);
          slat.castShadow = false;
          rg.add(slat);
          if (s % 2 === 0) {
            for (const sx of [-0.44, 0.44]) {
              const vRope = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.94, 4), ttRopeMat);
              vRope.position.set(sx, 0.50, tz);
              rg.add(vRope);
            }
          }
        }
      }
      rainforestGroup.add(rg);
    }
    // GF Treetop Adventure Natural Bamboo Check-In Pavilion on GF Rainforest West Terrace (#357, #362!)
    {
      const bamMat = new THREE.MeshStandardMaterial({ color: '#b49256', roughness: 0.62 });
      const concMat = new THREE.MeshStandardMaterial({ color: '#c4bfb6', roughness: 0.72 });
      const bG = new THREE.Group();
      bG.position.set(20.6, GF_Y, -10.8);
      bG.rotation.y = 0.65;
      const cntr = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.02, 0.92), concMat);
      cntr.position.set(0, 0.51, 0);
      for (const px of [-1.25, 1.25]) {
        for (const pz of [-0.42, 0.42]) {
          const bp = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 2.95, 8), bamMat);
          bp.position.set(px, 1.48, pz);
          bG.add(bp);
        }
      }
      const roof = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.14, 1.35), bamMat);
      roof.position.set(0, 2.96, 0);
      const bSign = new THREE.Mesh(
        new THREE.PlaneGeometry(2.5, 0.46),
        new THREE.MeshBasicMaterial({ map: createSignBoardTexture('TREETOP ADVENTURE', 'CHECK-IN  •  SERIES PASS 20-40% OFF', '#3f2e1d', '#fef08a', '#4ade80', 512, 128) })
      );
      bSign.position.set(0, 2.66, 0.56);
      bG.add(cntr, roof, bSign);
      rainforestGroup.add(bG);
    }
    // Glowing green TREETOP ADVENTURE sign mounted flush onto the curved 1F Rainforest terracotta balcony (#348!)
    const ttSignMat = new THREE.MeshBasicMaterial({
      map: createSignBoardTexture('TREETOP ADVENTURE', 'BY CAMP5 CLIMBING • HIGH ROPES IN THE RAINFOREST', '#14532d', '#fef08a', '#4ade80', 1024, 192)
    });
    const ttSign = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.92, 0.12), [ttPoleMat, ttPoleMat, ttPoleMat, ttPoleMat, ttSignMat, ttSignMat]);
    const ttAng = -2.22;
    const ttX = 38.0 + Math.cos(ttAng) * 17.32;
    const ttZ = Math.sin(ttAng) * 12.52;
    ttSign.position.set(ttX, 11.88, ttZ);
    ttSign.rotation.y = Math.atan2(38.0 - ttX, -ttZ);
    rainforestGroup.add(ttSign);
  }

  // ==========================================================================
  // 2F ICONIC OPEN-AIR RAINFOREST SUSPENSION BRIDGE ("RAINBOW BRIDGE")
  // (100% Photo-Exact to media_1795337629668_975ac4eb.jpg & Video #009, #019, #020!)
  // ==========================================================================
  const bridgeGroup = new THREE.Group();
  bridgeGroup.position.set(38.0, 18.0, 0);
  rainforestGroup.add(bridgeGroup);

  const bridgeSpan = 26.8;
  const bridgeStripeTex = createRainforestBridgeStripeTexture();
  const bridgeDeckMat = new THREE.MeshStandardMaterial({
    map: bridgeStripeTex,
    color: '#ffffff',
    roughness: 0.42,
    metalness: 0.06,
    envMapIntensity: 0.65
  });
  const bridgeCurbMat = new THREE.MeshStandardMaterial({ color: '#e4e1d9', roughness: 0.46, metalness: 0.08 });
  const bridgeGirderMat = new THREE.MeshStandardMaterial({ color: '#9ba3a8', roughness: 0.30, metalness: 0.78, envMapIntensity: 1.15 });
  const chromeRailMat = new THREE.MeshStandardMaterial({ color: '#eef2f6', roughness: 0.12, metalness: 0.94, envMapIntensity: 1.55 });
  const silverArchMat = new THREE.MeshStandardMaterial({ color: '#8d969c', roughness: 0.30, metalness: 0.82, envMapIntensity: 1.25 });
  const steelCableMat = new THREE.MeshStandardMaterial({ color: '#3b4248', roughness: 0.36, metalness: 0.78 });

  // 1. Clean Cream & Sage-Slate Striped Terrazzo Deck + Raised Curbs (NO ugly flat solid box underneath!)
  const deckSlab = new THREE.Mesh(new THREE.BoxGeometry(2.74, 0.18, bridgeSpan), bridgeDeckMat);
  deckSlab.position.set(0, -0.07, 0);
  deckSlab.receiveShadow = true;
  bridgeGroup.add(deckSlab);

  for (const s of [-1, 1]) {
    const curb = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.22, bridgeSpan), bridgeCurbMat);
    curb.position.set(s * 1.50, 0.05, 0);
    bridgeGroup.add(curb);
  }

  // 1B. TRUE OPEN 3D CAMBERED SILVER-GREY TUBULAR STEEL WARREN SPACE-TRUSS UNDERDECK GIRDER (Exact Photo 1 & Photo 2!)
  {
    const trussBays = 16;
    const zStart = -bridgeSpan * 0.5;
    const topL = [], topR = [], botC = [];
    for (let i = 0; i <= trussBays; i++) {
      const u = i / trussBays;
      const z = zStart + u * bridgeSpan;
      const sag = Math.sin(u * Math.PI);
      const yBot = -0.58 - sag * 0.68; // graceful triangular depth peaking 1.26m deep at midspan!
      topL.push(new THREE.Vector3(-1.68, -0.14, z));
      topR.push(new THREE.Vector3(1.68, -0.14, z));
      botC.push(new THREE.Vector3(0.0, yBot, z));
    }
    bridgeGroup.add(
      new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(topL), 40, 0.085, 8, false), bridgeGirderMat),
      new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(topR), 40, 0.085, 8, false), bridgeGirderMat),
      new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(botC), 40, 0.105, 10, false), bridgeGirderMat)
    );
    // Open triangular Warren zigzag diagonals & transverse deck crossbeams
    for (let i = 0; i < trussBays; i++) {
      bridgeGroup.add(
        new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(topL[i], topR[i]), 2, 0.055, 6, false), bridgeGirderMat),
        new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(topL[i], botC[i]), 2, 0.052, 6, false), bridgeGirderMat),
        new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(topR[i], botC[i]), 2, 0.052, 6, false), bridgeGirderMat),
        new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(topL[i], botC[i + 1]), 2, 0.048, 6, false), bridgeGirderMat),
        new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(topR[i], botC[i + 1]), 2, 0.048, 6, false), bridgeGirderMat)
      );
    }
  }

  // 2. Flared Polished Chrome Tubular Top Handrails + Diagonal Knee-Brace Brackets + 5 Stainless Wire Cables + Outriggers!
  const railFlare = (z) => {
    const u = Math.abs(z) / (bridgeSpan * 0.5);
    return 1.56 + Math.pow(Math.max(0, (u - 0.58) / 0.42), 2.0) * 0.36;
  };
  for (const s of [-1, 1]) {
    const topRailPts = [];
    const subRailPts = [];
    const wirePtsArr = [[], [], [], [], []];
    const wireYs = [0.28, 0.44, 0.60, 0.76, 0.92];
    for (let i = 0; i <= 36; i++) {
      const z = -bridgeSpan * 0.5 + (i / 36) * bridgeSpan;
      const rx = s * railFlare(z);
      topRailPts.push(new THREE.Vector3(rx, 1.12, z));
      subRailPts.push(new THREE.Vector3(rx * 0.985, 1.02, z));
      for (let w = 0; w < 5; w++) {
        wirePtsArr[w].push(new THREE.Vector3(s * (railFlare(z) - 0.04), wireYs[w], z));
      }
    }
    bridgeGroup.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(topRailPts), 44, 0.046, 12, false), chromeRailMat));
    bridgeGroup.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(subRailPts), 44, 0.018, 8, false), chromeRailMat));
    for (let w = 0; w < 5; w++) {
      bridgeGroup.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(wirePtsArr[w]), 36, 0.0085, 6, false), chromeRailMat));
    }
    for (let p = 0; p <= 12; p++) {
      const z = -bridgeSpan * 0.46 + (p / 12) * (bridgeSpan * 0.92);
      const rx = s * railFlare(z);
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.055, 1.04, 0.065), bridgeGirderMat);
      post.position.set(rx - s * 0.04, 0.56, z);
      // Angled diagonal knee-brace bracket supporting top chrome handrail (#019!)
      const knee = new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.LineCurve3(new THREE.Vector3(rx - s * 0.04, 0.86, z), new THREE.Vector3(rx + s * 0.02, 1.08, z)), 2, 0.018, 6, false),
        chromeRailMat
      );
      const outrigger = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.075, 0.085), bridgeGirderMat);
      outrigger.position.set(s * 1.88, -0.06, z);
      bridgeGroup.add(post, knee, outrigger);
    }
  }

  // 3. SLENDER ANGLED STEEL SUSPENSION TENSION RODS RISING TO UPPER SKYLIGHT RING (POV-24 — ZERO giant plastic grey overhead arch cage!)
  //    + Clean steel balcony abutment beams at North/South landings + Lush Tropical Rainforest Boughs arching into right/upper-right foreground!
  for (const zSign of [-1, 1]) {
    const zAbut = zSign * 12.74;
    const bearingBeam = new THREE.Mesh(new THREE.BoxGeometry(4.22, 0.48, 0.38), bridgeGirderMat);
    bearingBeam.position.set(0, -0.34, zAbut);
    bridgeGroup.add(bearingBeam);
  }
  const rodAnchorsZ = [-9.6, -6.4, -3.2, 0.0, 3.2, 6.4, 9.6];
  for (const rz of rodAnchorsZ) {
    for (const s of [-1, 1]) {
      // Slender angled steel suspension rod rising from outer bridge deck outrigger cleanly toward upper skylight steel ring (y=+11.6m)
      const pBot = new THREE.Vector3(s * 1.88, -0.06, rz);
      const pTop = new THREE.Vector3(s * (5.2 + Math.abs(rz) * 0.14), 11.4, rz * 0.88);
      const suspRod = new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.LineCurve3(pBot, pTop), 2, 0.022, 6, false),
        steelCableMat
      );
      const clevis = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.14, 8), bridgeGirderMat);
      clevis.position.set(s * 1.88, 0.04, rz);
      bridgeGroup.add(suspRod, clevis);
    }
  }
  // Dense Lush Organic Rainforest Tree Boughs arching right beside the right-hand (-X) bridge handrail into POV-24 upper-right foreground (strictly clear of x = -1.75..+1.75 walkable corridor!)
  {
    const fgBranchSpecs = [
      { bx: -5.4, bz: -6.8, tipX: -1.95, tipY: 3.8, tipZ: -5.4, seed: 1.4 },
      { bx: -5.8, bz: -2.2, tipX: -1.90, tipY: 4.8, tipZ: -1.4, seed: 3.1 },
      { bx: -5.2, bz: 2.6, tipX: -1.98, tipY: 4.1, tipZ: 3.2, seed: 5.7 },
      { bx: -4.8, bz: 6.4, tipX: -2.05, tipY: 3.4, tipZ: 6.8, seed: 7.9 },
      { bx: 5.6, bz: 1.8, tipX: 2.15, tipY: 4.6, tipZ: 2.4, seed: 9.2 }
    ];
    for (const fb of fgBranchSpecs) {
      const bCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(fb.bx, -2.6, fb.bz),
        new THREE.Vector3((fb.bx + fb.tipX) * 0.52, fb.tipY * 0.45, (fb.bz + fb.tipZ) * 0.5),
        new THREE.Vector3(fb.tipX, fb.tipY, fb.tipZ)
      ]);
      const branchMesh = new THREE.Mesh(new THREE.TubeGeometry(bCurve, 10, 0.11, 7, false), botMats.trunkMat);
      bridgeGroup.add(branchMesh);
      // 9 richly layered cupped tropical foliage clusters framing the bough cleanly outside the rail!
      for (let lf = 0; lf < 9; lf++) {
        const t = 0.42 + (lf / 8) * 0.58;
        const pt = bCurve.getPoint(t);
        const sideSign = Math.sign(fb.bx);
        const lx = pt.x + sideSign * Math.abs(Math.sin(lf * 1.9 + fb.seed)) * 0.95;
        const ly = pt.y + Math.cos(lf * 2.3 + fb.seed) * 0.85;
        const lz = pt.z + Math.sin(lf * 2.7 + fb.seed) * 1.05;
        // Strict guarantee: NEVER intrude inside x = -1.78..+1.78 bridge corridor!
        if (Math.abs(lx) < 1.85) continue;
        const leafCluster = new THREE.Mesh(
          broadleafCardGeo,
          broadleafMats[(lf + Math.round(fb.seed * 3)) % broadleafMats.length]
        );
        leafCluster.position.set(lx, ly, lz);
        leafCluster.rotation.set(((lf % 3) - 1) * 0.48, lf * 1.1 + fb.seed, Math.sin(lf + fb.seed) * 0.35);
        leafCluster.scale.setScalar(0.76 + (lf % 3) * 0.16);
        bridgeGroup.add(leafCluster);
      }
    }
  }

  // 4. Recessed Grey Ashlar Stone-Block & White-Louvered Far Bridge Portal (#009, #020) + Glowing FOOD DISTRICT Sign to Left on Curved 2F Rim!
  {
    const ashlarMat = new THREE.MeshStandardMaterial({ color: '#6e7275', roughness: 0.72, metalness: 0.12 });
    const louverMat = new THREE.MeshStandardMaterial({ color: '#dce1e6', roughness: 0.42, metalness: 0.35 });
    for (const px of [-2.25, 2.25]) {
      const jamb = new THREE.Mesh(new THREE.BoxGeometry(0.46, 4.35, 0.58), ashlarMat);
      jamb.position.set(px, 2.18, 13.08);
      bridgeGroup.add(jamb);
    }
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(5.1, 0.92, 0.62), ashlarMat);
    lintel.position.set(0, 3.96, 13.08);
    // Horizontal white/silver louvered ventilation band across portal lintel (#020!)
    for (let lv = 0; lv < 4; lv++) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.08, 0.08), louverMat);
      slat.position.set(0, 3.68 + lv * 0.16, 12.74);
      bridgeGroup.add(slat);
    }
    // Glowing FOOD DISTRICT sign on the left curved 2F mall wall overlooking the bridge (#009!)
    const fdSideSign = new THREE.Mesh(
      new THREE.PlaneGeometry(4.2, 0.78),
      new THREE.MeshBasicMaterial({ map: createSignBoardTexture('FOOD DISTRICT', 'PORK-FREE ARTISAN FOOD HALL • 2F', '#181a1f', '#ffffff', '#d95d2b', 768, 144) })
    );
    fdSideSign.rotation.y = Math.PI - 0.38;
    fdSideSign.position.set(5.4, 3.55, 11.4);
    bridgeGroup.add(lintel, fdSideSign);
  }

  // 5. Animated Fine White Cooling Mist Spray Plumes Drifting Across 2F Rainbow Bridge (#020!)
  const bridgeMistPuffs = [];
  {
    const mistC = document.createElement('canvas');
    mistC.width = mistC.height = 128;
    const mCtx = mistC.getContext('2d');
    const mg = mCtx.createRadialGradient(64, 64, 4, 64, 64, 60);
    mg.addColorStop(0.0, 'rgba(245, 252, 255, 0.72)');
    mg.addColorStop(0.45, 'rgba(232, 246, 255, 0.32)');
    mg.addColorStop(1.0, 'rgba(225, 244, 255, 0.0)');
    mCtx.fillStyle = mg;
    mCtx.fillRect(0, 0, 128, 128);
    const bridgeMistTex = new THREE.CanvasTexture(mistC);
    bridgeMistTex.colorSpace = THREE.SRGBColorSpace;

    // Slim stainless mist-nozzle pipe bars along both inner bridge handrails
    for (const s of [-1, 1]) {
      const nozzleBar = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 18.0, 6), chromeRailMat);
      nozzleBar.rotation.x = Math.PI / 2;
      nozzleBar.position.set(s * 1.48, 1.18, 0);
      nozzleBar.castShadow = false;
      bridgeGroup.add(nozzleBar);
    }

    const mistPlaneGeo = new THREE.PlaneGeometry(2.1, 1.65);
    const nozzleZs = [-8.4, -5.6, -2.8, 0.0, 2.8, 5.6, 8.4];
    for (let mi = 0; mi < 14; mi++) {
      const side = mi % 2 === 0 ? -1 : 1;
      const nz = nozzleZs[mi % nozzleZs.length];
      const mat = new THREE.MeshBasicMaterial({
        map: bridgeMistTex,
        color: '#f0f9ff',
        transparent: true,
        opacity: 0.18,
        depthWrite: false,
        side: THREE.DoubleSide
      });
      const puff = new THREE.Mesh(mistPlaneGeo, mat);
      const baseX = side * 1.38;
      const baseY = 1.45 + (mi % 3) * 0.25;
      puff.position.set(baseX, baseY, nz);
      puff.rotation.y = side * 0.35;
      puff.castShadow = false;
      puff.userData.noMerge = true;
      bridgeGroup.add(puff);
      bridgeMistPuffs.push({ mesh: puff, mat, side, baseX, baseY, baseZ: nz, phase: (mi * 0.29) % 1.0 });
    }
  }

  // Keep bridgePlanks array defined for update() compatibility (zero stray plank sway glitches on smooth terrazzo deck)
  const bridgePlanks = [];

  interactables.push(
    {
      id: 'rainbow-bridge-bell',
      position: new THREE.Vector3(38.0, 19.1, -4.5),
      radius: 9.5,
      priority: 4,
      prompt: '[E] Enjoy Open-Air Rainforest Suspension Bridge Vista (+150 UPoints)',
      actionType: 'ring-rainbow-bell',
      stampId: 'spawn-rainbow-bridge-2f'
    }
  );

  // ==========================================================================
  // 2B. 2F HIGHSTREET: STARSHIP GALACTICA ENCLOSED DARK MULTI-LEVEL SCI-FI SPACECRAFT ARENA (POV-29!)
  //     Centered cleanly in column-free Highstreet bay (x=92.4 -> x∈[86.8, 98.0], >1.2m clear of columns at x=85.0 & x=99.8!),
  //     raised flush to 2F ceiling soffit (y_world = 18.0..23.82m < 24.0m -> ZERO 3F piercing & ZERO beige ceiling gap!)
  // ==========================================================================
  const starshipGroup = new THREE.Group();
  starshipGroup.name = 'StarshipGalactica_2F';
  starshipGroup.position.set(92.4, 18.0, 1.4);
  starshipGroup.rotation.y = 0.08;
  {
    const sg = starshipGroup;
    const sgArenaDarkMat = new THREE.MeshStandardMaterial({ color: '#080d1a', roughness: 0.78, metalness: 0.16 });
    const sgArenaTrussMat = new THREE.MeshStandardMaterial({ color: '#141d30', roughness: 0.52, metalness: 0.56 });
    const sgHullBlueGreyMat = new THREE.MeshStandardMaterial({ color: '#3b6476', roughness: 0.30, metalness: 0.56, envMapIntensity: 1.32 });
    const sgHullSatinSteelMat = new THREE.MeshStandardMaterial({ color: '#475c74', roughness: 0.28, metalness: 0.68, envMapIntensity: 1.40 });
    const sgHullDarkSteelMat = new THREE.MeshStandardMaterial({ color: '#141e33', roughness: 0.36, metalness: 0.66, envMapIntensity: 1.18 });
    const sgBurntOrangeMat = new THREE.MeshStandardMaterial({ color: '#c4511a', roughness: 0.36, metalness: 0.34, envMapIntensity: 1.12 });
    const sgMustardSlatMat = new THREE.MeshStandardMaterial({ color: '#b88b2e', roughness: 0.34, metalness: 0.42, envMapIntensity: 1.12 });
    const sgVentSlotMat = new THREE.MeshStandardMaterial({ color: '#0d1422', roughness: 0.72, metalness: 0.24 });
    const sgTealTurretMat = new THREE.MeshStandardMaterial({ color: '#117a72', roughness: 0.30, metalness: 0.46, envMapIntensity: 1.20 });
    const sgCyanNeon = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.20, 1.40, 1.65), toneMapped: false });
    const sgWhiteNeon = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.42, 1.48, 1.56), toneMapped: false });
    const sgPinkNeon = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.78, 0.22, 1.08), toneMapped: false });
    const sgYellowNeon = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.68, 1.36, 0.22), toneMapped: false });
    const sgWarmInteriorLed = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.38, 1.12, 0.72), toneMapped: false });
    const sgNetCableMat = new THREE.MeshStandardMaterial({ color: '#0b0d12', roughness: 0.78 });
    const sgSlideMat = new THREE.MeshPhysicalMaterial({
      color: '#9333ea',
      roughness: 0.14,
      metalness: 0.12,
      transparent: true,
      opacity: 0.88,
      clearcoat: 1.0,
      envMapIntensity: 1.50
    });
    const sgSoffitWhiteMat = new THREE.MeshStandardMaterial({ color: '#ede7dc', emissive: '#fff4da', emissiveIntensity: 0.36, roughness: 0.55 });

    // Contoured 3D Die-Cut Yellow "STARSHIP" / Cobalt White-Bordered "GALACTICA" + DRAMATIC CURVED 6-STRAND SILVER-BLUE COMET SWOOSH FAN + Purple Cartoon Rocket + Open Glowing Yellow "SHIP OF FUN"!
    const sgHeroMarqueeTex = (() => {
      const c = document.createElement('canvas');
      c.width = 1024;
      c.height = 420;
      const ctx = c.getContext('2d');
      ctx.clearRect(0, 0, 1024, 420);
      // Curved multi-strand sweeping comet tail fan (6 luminous silver/cyan/white concave arcs curving directly UNDER GALACTICA up into purple rocket!)
      ctx.lineCap = 'round';
      const cometStrands = [
        { yStart: 256, c1x: 340, c1y: 344, c2x: 645, c2y: 332, xEnd: 855, yEnd: 175, lw: 16, col: 'rgba(56, 189, 248, 0.42)' },
        { yStart: 266, c1x: 360, c1y: 336, c2x: 650, c2y: 318, xEnd: 858, yEnd: 172, lw: 9, col: '#7dd3fc' },
        { yStart: 250, c1x: 375, c1y: 318, c2x: 652, c2y: 298, xEnd: 854, yEnd: 166, lw: 6, col: '#e0f2fe' },
        { yStart: 274, c1x: 385, c1y: 354, c2x: 668, c2y: 330, xEnd: 862, yEnd: 178, lw: 5, col: '#bae6fd' },
        { yStart: 242, c1x: 400, c1y: 300, c2x: 660, c2y: 278, xEnd: 848, yEnd: 160, lw: 4, col: '#ffffff' },
        { yStart: 282, c1x: 415, c1y: 368, c2x: 682, c2y: 340, xEnd: 866, yEnd: 184, lw: 3.5, col: '#38bdf8' }
      ];
      for (const st of cometStrands) {
        ctx.strokeStyle = st.col;
        ctx.lineWidth = st.lw;
        ctx.beginPath();
        ctx.moveTo(228, st.yStart);
        ctx.bezierCurveTo(st.c1x, st.c1y, st.c2x, st.c2y, st.xEnd, st.yEnd);
        ctx.stroke();
      }
      // Sleek miniature purple-and-white cartoon rocket ship blasting along top-right end of comet swoosh!
      ctx.save();
      ctx.translate(876, 152);
      ctx.rotate(-0.62);
      ctx.fillStyle = '#7e22ce';
      ctx.beginPath();
      ctx.moveTo(-26, -16); ctx.lineTo(-42, -32); ctx.lineTo(-8, -14); ctx.closePath();
      ctx.moveTo(-26, 16); ctx.lineTo(-42, 32); ctx.lineTo(-8, 14); ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#9333ea';
      ctx.beginPath();
      ctx.ellipse(0, 0, 44, 20, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#f0f9ff';
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.moveTo(-42, -10); ctx.lineTo(-76, 0); ctx.lineTo(-42, 10); ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(12, 0, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      // Contoured bold 3D-extruded yellow "STARSHIP" with deep navy outline
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = 'italic 900 128px "Segoe UI", Arial, sans-serif';
      ctx.shadowColor = '#0c1b44';
      ctx.shadowBlur = 18;
      ctx.strokeStyle = '#0f255c';
      ctx.lineWidth = 24;
      ctx.lineJoin = 'round';
      fitStrokeText(ctx, 'STARSHIP', 485, 114, 780);
      const yGrad = ctx.createLinearGradient(0, 56, 0, 172);
      yGrad.addColorStop(0, '#fef9c3');
      yGrad.addColorStop(0.5, '#facc15');
      yGrad.addColorStop(1, '#ea8c00');
      ctx.fillStyle = yGrad;
      fitFillText(ctx, 'STARSHIP', 485, 114, 780);
      // Contoured deep cobalt-blue thick white-bordered "GALACTICA"
      ctx.font = 'italic 900 96px "Segoe UI", Arial, sans-serif';
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = 14;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 18;
      fitStrokeText(ctx, 'GALACTICA', 495, 212, 780);
      const bGrad = ctx.createLinearGradient(0, 164, 0, 256);
      bGrad.addColorStop(0, '#3b82f6');
      bGrad.addColorStop(0.55, '#1d4ed8');
      bGrad.addColorStop(1, '#1e3a8a');
      ctx.fillStyle = bGrad;
      fitFillText(ctx, 'GALACTICA', 495, 212, 780);
      // Crisp open glowing yellow "SHIP OF FUN" caption cleanly below curved comet bowl!
      ctx.shadowColor = '#0c1b44';
      ctx.shadowBlur = 14;
      ctx.strokeStyle = '#0f255c';
      ctx.lineWidth = 10;
      ctx.lineJoin = 'round';
      ctx.font = 'italic 900 46px "Segoe UI", Arial, sans-serif';
      fitStrokeText(ctx, 'SHIP OF FUN', 495, 368, 780);
      ctx.shadowColor = '#facc15';
      ctx.shadowBlur = 12;
      ctx.fillStyle = '#fde047';
      fitFillText(ctx, 'SHIP OF FUN', 495, 368, 780);
      return tagSignageTexture(new THREE.CanvasTexture(c));
    })();
    const sgHeroMarqueeMat = new THREE.MeshBasicMaterial({ map: sgHeroMarqueeTex, transparent: true, alphaTest: 0.08 });

    // Burnt-Orange Metallic Honeycomb Tech Pattern Texture (RepeatWrapping enabled for ExtrudeGeometry world-meter UVs -> ZERO horizontal streak bug!)
    const sgHoneycombTex = (() => {
      const c = document.createElement('canvas');
      c.width = c.height = 256;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#9e390e';
      ctx.fillRect(0, 0, 256, 256);
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 3.5;
      const r = 18;
      const dx = r * 1.732;
      const dy = r * 1.5;
      for (let row = 0; row < 14; row++) {
        for (let col = 0; col < 12; col++) {
          const cx = col * dx + (row % 2) * (dx * 0.5);
          const cy = row * dy;
          ctx.beginPath();
          for (let k = 0; k < 6; k++) {
            const a = (k / 6) * Math.PI * 2 + Math.PI / 6;
            const px = cx + Math.cos(a) * (r - 2);
            const py = cy + Math.sin(a) * (r - 2);
            if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.stroke();
        }
      }
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(0.55, 0.55);
      tex.anisotropy = 4;
      return tex;
    })();
    const sgHoneycombMat = new THREE.MeshStandardMaterial({ map: sgHoneycombTex, roughness: 0.34, metalness: 0.42, envMapIntensity: 1.18 });

    // Richly Shaded Glossy 3D Chibi-Astronaut Mascot Graphic (matching real Starship digital-visor cute bot peering cheerfully behind teal-lattice dome!)
    const sgAstroCutoutTex = (() => {
      const c = document.createElement('canvas');
      c.width = c.height = 512;
      const ctx = c.getContext('2d');
      ctx.clearRect(0, 0, 512, 512);
      // Shaded raised welcoming spacesuit arms
      const armG = ctx.createLinearGradient(60, 260, 450, 440);
      armG.addColorStop(0, '#d8c4cf');
      armG.addColorStop(0.5, '#a896a4');
      armG.addColorStop(1, '#78687a');
      ctx.fillStyle = armG;
      ctx.strokeStyle = '#2e2236';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.ellipse(98, 336, 46, 26, -0.42, 0, Math.PI * 2);
      ctx.ellipse(414, 336, 46, 26, 0.42, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Shaded metallic spacesuit torso + glowing circular chest core
      const suitG = ctx.createLinearGradient(128, 315, 384, 496);
      suitG.addColorStop(0, '#d4c8d8');
      suitG.addColorStop(0.55, '#9d8fa6');
      suitG.addColorStop(1, '#5c4e66');
      ctx.fillStyle = suitG;
      ctx.beginPath();
      ctx.roundRect(128, 320, 256, 178, 52);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#c0396b';
      ctx.beginPath();
      ctx.arc(256, 404, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#f8fafc';
      ctx.lineWidth = 6;
      ctx.stroke();
      // Glossy 3D-shaded rounded rose-pearl spacesuit helmet with dramatic rim lighting
      const helmG = ctx.createRadialGradient(204, 134, 24, 256, 206, 154);
      helmG.addColorStop(0.0, '#f8edf2');
      helmG.addColorStop(0.58, '#c7b2be');
      helmG.addColorStop(1.0, '#6b5a6c');
      ctx.fillStyle = helmG;
      ctx.strokeStyle = '#2c2033';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(256, 206, 146, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Rose-crimson side comms pods
      ctx.fillStyle = '#9f2a52';
      ctx.beginPath();
      ctx.roundRect(88, 168, 28, 76, 12);
      ctx.roundRect(396, 168, 28, 76, 12);
      ctx.fill();
      // Deep glossy dark-slate digital helmet visor + glowing white happy "^ ^" cyber eyes & smile (matching turn_195_02710s.jpg!)
      const visG = ctx.createRadialGradient(225, 168, 12, 256, 212, 118);
      visG.addColorStop(0.0, '#463748');
      visG.addColorStop(0.65, '#251c29');
      visG.addColorStop(1.0, '#120d16');
      ctx.fillStyle = visG;
      ctx.beginPath();
      ctx.ellipse(256, 212, 114, 96, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#e2d6e0';
      ctx.lineWidth = 5;
      ctx.stroke();
      // Soft glowing white happy digital crescent eyes + tiny nose smile
      ctx.fillStyle = '#f8edf4';
      ctx.shadowColor = '#fbcfe8';
      ctx.shadowBlur = 10;
      for (const ex of [208, 304]) {
        ctx.beginPath();
        ctx.arc(ex, 224, 22, Math.PI * 1.05, Math.PI * 1.95);
        ctx.closePath();
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(256, 246, 14, 0.1 * Math.PI, 0.9 * Math.PI);
      ctx.fill();
      ctx.shadowBlur = 0;
      // Curved glossy visor glass specular streak
      ctx.strokeStyle = 'rgba(255,255,255,0.34)';
      ctx.lineWidth = 9;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(256, 212, 92, Math.PI * 1.15, Math.PI * 1.48);
      ctx.stroke();
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    })();
    const sgAstroCutoutMat = new THREE.MeshBasicMaterial({ map: sgAstroCutoutTex, transparent: true, alphaTest: 0.22, side: THREE.DoubleSide });

    // Finished 2F Highstreet Architectural Pavilion Shell (y_local = 0..5.82m -> y_world = 18.0..23.82m < 24.0m: flush to 2F structural soffit, ZERO 3F slab piercing!)
    const sgExtMarbleMat = new THREE.MeshStandardMaterial({ color: '#e6dfd1', roughness: 0.36, metalness: 0.05, envMapIntensity: 0.72 });
    const sgExtOakMat = new THREE.MeshStandardMaterial({ color: '#9c6b3e', roughness: 0.44, metalness: 0.06, envMapIntensity: 0.65 });
    const sgExtBronzeMat = new THREE.MeshStandardMaterial({ color: '#c4a66e', roughness: 0.28, metalness: 0.72, envMapIntensity: 1.15 });
    const sgExtPlinthMat = new THREE.MeshStandardMaterial({ color: '#2b3038', roughness: 0.52, metalness: 0.28 });

    // Compact elevated sci-fi playland deck seated on a full-depth 0.58m architectural mezzanine sub-deck + flush South walk-in bridge apron & 3 heavy brushed-steel North structural box-girders anchored solidly into BOTH South (z=+6.2) & North (z=-6.2) 2F Highstreet floor slabs (Round-34 #695/#696 — 100% structurally grounded across the Highstreet void while preserving POV-29 9.0/8.7!)
    const sgDeck = new THREE.Mesh(
      new THREE.BoxGeometry(11.1, 0.18, 5.4),
      [sgExtPlinthMat, sgExtPlinthMat, sgHullDarkSteelMat, sgSoffitWhiteMat, sgExtPlinthMat, sgExtPlinthMat]
    );
    sgDeck.position.set(0, 0.09, 0.2);
    const sgSubDeck = new THREE.Mesh(
      new THREE.BoxGeometry(11.20, 0.56, 5.48),
      [sgExtMarbleMat, sgExtMarbleMat, sgExtPlinthMat, sgSoffitWhiteMat, sgExtMarbleMat, sgExtMarbleMat]
    );
    sgSubDeck.position.set(0, -0.29, 0.2);
    const sgSubTrim = new THREE.Mesh(new THREE.BoxGeometry(11.26, 0.06, 5.54), sgExtBronzeMat);
    sgSubTrim.position.set(0, -0.56, 0.2);
    // Flush cantilevered South walk-in entry bridge apron bridging localZ=+2.85..+5.35 cleanly INTO solid 2F South Highstreet slab (z=+6.2, top y=-0.012 -> zero Z-fight!)
    const sgSouthBridge = new THREE.Mesh(
      new THREE.BoxGeometry(11.10, 0.56, 2.52),
      [sgExtMarbleMat, sgExtMarbleMat, sgExtMarbleMat, sgSoffitWhiteMat, sgExtMarbleMat, sgExtMarbleMat]
    );
    sgSouthBridge.position.set(0, -0.292, 4.10);
    for (const bx of [-4.2, 0.0, 4.2]) {
      // Heavy brushed-steel structural I-girder beams tying Starship mezzanine deck solidly North into solid 2F North slab (z=-6.2)!
      const northGirder = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.52, 5.70), sgHullSatinSteelMat);
      northGirder.position.set(bx, -0.31, -5.25);
      const girderFlangeBot = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.06, 5.72), sgExtBronzeMat);
      girderFlangeBot.position.set(bx, -0.56, -5.25);
      sg.add(northGirder, girderFlangeBot);
    }
    sg.add(sgDeck, sgSubDeck, sgSubTrim, sgSouthBridge);

    // Inner dark-indigo sci-fi arcade cavity walls & ceiling flush at y_local = 5.72 (world 23.72m < 24.0m!)
    const innerBackWall = new THREE.Mesh(new THREE.BoxGeometry(10.5, 5.64, 0.16), sgArenaDarkMat);
    innerBackWall.position.set(0, 2.88, -2.24);
    const innerSideL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 5.64, 5.0), sgArenaDarkMat);
    innerSideL.position.set(-5.24, 2.88, 0.22);
    const innerSideR = new THREE.Mesh(new THREE.BoxGeometry(0.16, 5.64, 5.0), sgArenaDarkMat);
    innerSideR.position.set(5.24, 2.88, 0.22);
    const innerCeiling = new THREE.Mesh(new THREE.BoxGeometry(10.6, 0.14, 5.1), sgArenaDarkMat);
    innerCeiling.position.set(0, 5.70, 0.22);
    sg.add(innerBackWall, innerSideL, innerSideR, innerCeiling);

    // Finished Highstreet architectural cream-marble, warm honey-oak & champagne-bronze EXTERIOR cladding on West, East, Rear & Top (360° cohesive luxury finish!)
    const extRearWall = new THREE.Mesh(new THREE.BoxGeometry(11.16, 5.76, 0.18), sgExtMarbleMat);
    extRearWall.position.set(0, 2.88, -2.42);
    const extTopCap = new THREE.Mesh(new THREE.BoxGeometry(11.16, 0.10, 5.46), sgExtMarbleMat);
    extTopCap.position.set(0, 5.77, 0.22);
    sg.add(extRearWall, extTopCap);
    const sgSideSignTex = createSignBoardTexture('STARSHIP GALACTICA', '2F HIGHSTREET • SCI-FI FAMILY PLAYLAND', '#0e1a36', '#fde047', '#38bdf8', 768, 384);
    const sgSideSignMat = new THREE.MeshStandardMaterial({ map: sgSideSignTex, emissive: '#1e3a5f', emissiveMap: sgSideSignTex, emissiveIntensity: 0.26, roughness: 0.34 });
    for (const side of [-1, 1]) {
      const extSide = new THREE.Mesh(new THREE.BoxGeometry(0.22, 5.76, 5.38), sgExtMarbleMat);
      extSide.position.set(side * 5.45, 2.88, 0.22);
      const extBase = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.20, 5.42), sgExtPlinthMat);
      extBase.position.set(side * 5.45, 0.10, 0.22);
      const extOakWain = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.92, 5.36), sgExtOakMat);
      extOakWain.position.set(side * 5.45, 0.66, 0.22);
      const extOakCornice = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.34, 5.44), sgExtOakMat);
      extOakCornice.position.set(side * 5.45, 5.60, 0.22);
      const extBronzeTrim = new THREE.Mesh(new THREE.BoxGeometry(0.27, 0.07, 5.44), sgExtBronzeMat);
      extBronzeTrim.position.set(side * 5.45, 1.15, 0.22);
      sg.add(extSide, extBase, extOakWain, extOakCornice, extBronzeTrim);
      for (const pz of [-2.25, 0.22, 2.68]) {
        const pil = new THREE.Mesh(new THREE.BoxGeometry(0.28, 5.76, 0.24), sgExtBronzeMat);
        pil.position.set(side * 5.45, 2.88, pz);
        sg.add(pil);
      }
      // Sleek dark anodized sci-fi front portal jamb lining inside front mouth!
      const frontJamb = new THREE.Mesh(new THREE.BoxGeometry(0.28, 5.72, 0.30), sgHullDarkSteelMat);
      frontJamb.position.set(side * 5.36, 2.86, 2.74);
      const frontJambNeon = new THREE.Mesh(new THREE.BoxGeometry(0.04, 5.48, 0.04), sgCyanNeon);
      frontJambNeon.position.set(side * 5.20, 2.86, 2.86);
      sg.add(frontJamb, frontJambNeon);
      // Illuminated architectural display vitrine mounted cleanly on East/West Highstreet flank walls
      const sideFrame = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.68, 2.86), sgExtBronzeMat);
      sideFrame.position.set(side * 5.58, 2.95, 0.22);
      const sideSign = new THREE.Mesh(new THREE.PlaneGeometry(2.72, 1.54), sgSideSignMat);
      sideSign.rotation.y = side * (Math.PI / 2);
      sideSign.position.set(side * 5.63, 2.95, 0.22);
      sg.add(sideFrame, sideSign);
    }
    // Warm timber + bronze rear architectural trim on North exterior face + sleek DARK ANODIZED SCI-FI STEEL front portal header w/ cyan LED bar!
    const rearOakBand = new THREE.Mesh(new THREE.BoxGeometry(11.12, 0.92, 0.08), sgExtOakMat);
    rearOakBand.position.set(0, 0.66, -2.52);
    const rearCornice = new THREE.Mesh(new THREE.BoxGeometry(11.18, 0.34, 0.12), sgExtOakMat);
    rearCornice.position.set(0, 5.60, -2.50);
    const frontPortalHeader = new THREE.Mesh(new THREE.BoxGeometry(11.18, 0.34, 0.30), sgHullDarkSteelMat);
    frontPortalHeader.position.set(0, 5.65, 2.76);
    const frontPortalNeon = new THREE.Mesh(new THREE.BoxGeometry(10.52, 0.045, 0.045), sgCyanNeon);
    frontPortalNeon.position.set(0, 5.48, 2.89);
    sg.add(rearOakBand, rearCornice, frontPortalHeader, frontPortalNeon);

    // Uniformly scaled 1:1 aspect-ratio interior sci-fi spacecraft hero core (scale 0.555 -> max local y = 5.68m -> y_world = 23.68m < 24.0m, ZERO squashing!)
    const sgHeroCore = new THREE.Group();
    sgHeroCore.position.set(0.10, 0.14, 0.35);
    sgHeroCore.scale.setScalar(0.555);
    sg.add(sgHeroCore);

    const arenaFloorMid = new THREE.Mesh(new THREE.BoxGeometry(18.6, 0.22, 4.4), sgHullDarkSteelMat);
    arenaFloorMid.position.set(0.0, 3.6, -1.2);
    const arenaFloorTop = new THREE.Mesh(new THREE.BoxGeometry(18.2, 0.22, 4.2), sgHullDarkSteelMat);
    arenaFloorTop.position.set(0.0, 6.4, -1.2);
    for (let tx = -7.6; tx <= 7.6; tx += 2.5) {
      const trussBeam = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.22, 7.6), sgArenaTrussMat);
      trussBeam.position.set(tx, 9.85, 0.6);
      sgHeroCore.add(trussBeam);
    }
    for (const ly of [3.46, 6.26]) {
      const deckLed = new THREE.Mesh(new THREE.BoxGeometry(16.0, 0.06, 0.08), sgWarmInteriorLed);
      deckLed.position.set(0.0, ly, 1.05);
      sgHeroCore.add(deckLed);
    }
    for (const [ix, iz, mat] of [[-4.8, -1.4, sgCyanNeon], [-1.6, -1.6, sgWarmInteriorLed], [1.6, -1.6, sgPinkNeon], [5.2, -1.4, sgYellowNeon]]) {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 9.6, 10), mat);
      col.position.set(ix, 4.8, iz);
      sgHeroCore.add(col);
    }
    sgHeroCore.add(arenaFloorMid, arenaFloorTop);

    // 1) UPPER-LEFT CANTED 2-WINDOW HEXAGONAL BURNT-ORANGE HONEYCOMB TURRET w/ DARK OPEN OCTAGONAL NETTED CUTOUTS (strictly in front of z=+1.10 beveled face!) & CYAN FASCIA NEON!
    const orangePodG = new THREE.Group();
    orangePodG.position.set(-4.85, 4.85, 1.85);
    orangePodG.rotation.y = 0.18;
    const hexPodShape = new THREE.Shape();
    hexPodShape.moveTo(-2.15, -1.05);
    hexPodShape.lineTo(2.15, -1.05);
    hexPodShape.lineTo(2.45, -0.45);
    hexPodShape.lineTo(2.45, 0.72);
    hexPodShape.lineTo(1.88, 1.32);
    hexPodShape.lineTo(-1.88, 1.32);
    hexPodShape.lineTo(-2.45, 0.72);
    hexPodShape.lineTo(-2.45, -0.45);
    hexPodShape.closePath();
    const hexPodGeo = new THREE.ExtrudeGeometry(hexPodShape, { depth: 2.0, bevelEnabled: true, bevelThickness: 0.10, bevelSize: 0.08, bevelSegments: 2 });
    hexPodGeo.translate(0, 0, -1.0);
    const orangeBody = new THREE.Mesh(hexPodGeo, sgHoneycombMat);
    orangePodG.add(orangeBody);
    // Glowing cyan top & bottom perimeter fascia trim lines wrapping the burnt-orange hexagonal turret!
    const podTopNeon = new THREE.Mesh(new THREE.BoxGeometry(3.85, 0.06, 0.06), sgCyanNeon);
    podTopNeon.position.set(0, 1.38, 1.06);
    const podBotNeon = new THREE.Mesh(new THREE.BoxGeometry(4.42, 0.065, 0.065), sgCyanNeon);
    podBotNeon.position.set(0, -1.10, 1.06);
    orangePodG.add(podTopNeon, podBotNeon);
    // TWO side-by-side DARK OPEN OCTAGONAL NETTED CUTOUTS seated cleanly IN FRONT of z=+1.10 beveled face (ZERO brick-backed hexes!)
    const sgPitchDarkMat = new THREE.MeshBasicMaterial({ color: '#04070e' });
    for (const wx of [-1.02, 1.02]) {
      const pDarkHole = new THREE.Mesh(new THREE.CircleGeometry(0.65, 8), sgPitchDarkMat);
      pDarkHole.rotation.z = Math.PI / 8;
      pDarkHole.position.set(wx, 0.12, 1.125);
      // Subtle interior mezzanine deck rail & warm recessed ceiling strip peeking inside dark cutout!
      const pIntLed = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.028, 0.02), sgWarmInteriorLed);
      pIntLed.position.set(wx, 0.42, 1.134);
      const pIntBar = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.14, 0.02), sgArenaTrussMat);
      pIntBar.position.set(wx - 0.18, 0.12, 1.132);
      const pRing = new THREE.Mesh(new THREE.TorusGeometry(0.67, 0.056, 8, 8), sgCyanNeon);
      pRing.rotation.z = Math.PI / 8;
      pRing.position.set(wx, 0.12, 1.158);
      orangePodG.add(pDarkHole, pIntLed, pIntBar, pRing);
      for (let n = -3; n <= 3; n++) {
        const off = n * 0.18;
        const len = Math.sqrt(Math.max(0.05, 0.62 * 0.62 - off * off)) * 2;
        const nH = new THREE.Mesh(new THREE.BoxGeometry(len, 0.018, 0.018), sgNetCableMat);
        nH.position.set(wx, 0.12 + off, 1.146);
        const nV = new THREE.Mesh(new THREE.BoxGeometry(0.018, len, 0.018), sgNetCableMat);
        nV.position.set(wx + off, 0.12, 1.146);
        orangePodG.add(nH, nV);
      }
    }
    // Glowing cyan structural support legs anchoring the orange turret solidly down onto the arena deck!
    for (const lx of [-1.65, 1.65]) {
      const legSteel = new THREE.Mesh(new THREE.BoxGeometry(0.24, 4.15, 0.24), sgHullDarkSteelMat);
      legSteel.position.set(lx, -2.95, 0.35);
      const legLed = new THREE.Mesh(new THREE.BoxGeometry(0.055, 4.10, 0.055), sgCyanNeon);
      legLed.position.set(lx, -2.95, 0.49);
      orangePodG.add(legSteel, legLed);
    }
    sgHeroCore.add(orangePodG);

    // 2) TWO-TONE BEVELED SATIN STEEL-BLUE & MUSTARD-OCHRE STEALTH TOWER w/ RECESSED PILL VENT LOUVERS, MITERED NEON CORNERS & DENSE MULTI-LEVEL DARK PLAY CAVITIES!
    const towerG = new THREE.Group();
    towerG.position.set(3.45, 3.85, 2.25);
    // Two-tone stealth hull flanks (upper satin steel-blue #3b6476 + lower ochre-mustard #b88b2e w/ dark flush-recessed pill vent slots & cleanly MITERED neon edges — ZERO protruding '+' cross tails!)
    for (const sx of [-2.45, 2.45]) {
      const pilUpper = new THREE.Mesh(new THREE.BoxGeometry(1.24, 4.25, 2.32), sgHullBlueGreyMat);
      pilUpper.position.set(sx, 1.58, 0);
      pilUpper.rotation.y = -Math.sign(sx) * 0.12;
      const pilLower = new THREE.Mesh(new THREE.BoxGeometry(1.24, 3.20, 2.32), sgMustardSlatMat);
      pilLower.position.set(sx, -2.14, 0);
      pilLower.rotation.y = -Math.sign(sx) * 0.12;
      // Clean vertical neon strip stopping flush inside horizontal frame beams (NO overshooting cross!)
      const edgeNeon = new THREE.Mesh(new THREE.BoxGeometry(0.058, 6.84, 0.058), sx < 0 ? sgCyanNeon : sgWhiteNeon);
      edgeNeon.position.set(sx - Math.sign(sx) * 0.62, 0.06, 1.18);
      towerG.add(pilUpper, pilLower, edgeNeon);
      // Recessed dark horizontal pill-shaped vent louvers arrayed neatly down each armor cheek!
      for (let lv = -6; lv <= 6; lv++) {
        if (lv === 0) continue;
        const vent = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.12, 0.05), sgVentSlotMat);
        vent.position.set(sx, lv * 0.48, 1.17);
        vent.rotation.y = -Math.sign(sx) * 0.12;
        towerG.add(vent);
      }
    }
    for (const [hy, isMid] of [[-3.35, false], [0.04, true], [3.45, false]]) {
      const hBeam = new THREE.Mesh(new THREE.BoxGeometry(5.95, 0.58, 2.25), isMid ? sgHullSatinSteelMat : sgHullDarkSteelMat);
      hBeam.position.set(0, hy, 0);
      // Mitered horizontal neon terminating cleanly at inner vertical neon corners (width 3.68 -> ZERO '+' overhang!)
      const hNeon = new THREE.Mesh(new THREE.BoxGeometry(3.68, 0.06, 0.06), isMid ? sgWhiteNeon : sgCyanNeon);
      hNeon.position.set(0, hy + (isMid ? 0.0 : hy > 0 ? 0.28 : -0.26), 1.18);
      towerG.add(hBeam, hNeon);
    }
    // Deep Pitch-Dark Recessed Cavity Shell + Dense Multi-Level Play Decks, Climbing Grid Trusses, Padded Tunnels & Warm LED Strips behind Dense Black Netting!
    const towerIntBack = new THREE.Mesh(new THREE.BoxGeometry(3.85, 6.8, 0.20), sgPitchDarkMat);
    towerIntBack.position.set(0, 0, -0.92);
    towerG.add(towerIntBack);
    for (const [py, neon] of [[-1.68, sgCyanNeon], [1.72, sgWhiteNeon]]) {
      // Multi-level dark metal mezzanine decks, vertical climbing cage columns, horizontal crawl bars & warm interior deck strips!
      const cavDeckBot = new THREE.Mesh(new THREE.BoxGeometry(3.55, 0.14, 1.90), sgHullDarkSteelMat);
      cavDeckBot.position.set(0, py - 0.92, 0.02);
      const cavDeckMid = new THREE.Mesh(new THREE.BoxGeometry(3.55, 0.10, 1.55), sgArenaTrussMat);
      cavDeckMid.position.set(0, py - 0.08, -0.18);
      const cavStripTop = new THREE.Mesh(new THREE.BoxGeometry(2.65, 0.045, 0.045), sgWarmInteriorLed);
      cavStripTop.position.set(0, py + 0.88, 0.18);
      const cavStripMid = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.036, 0.036), sgWarmInteriorLed);
      cavStripMid.position.set(0, py - 0.16, 0.35);
      towerG.add(cavDeckBot, cavDeckMid, cavStripTop, cavStripMid);
      // Dense internal dark vertical/diagonal play structure trusses & mesh ladders
      for (const tx of [-0.72, -0.18, 0.34, 0.82]) {
        const vCol = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 2.30, 8), sgArenaTrussMat);
        vCol.position.set(tx, py, -0.35 + (tx > 0 ? 0.25 : 0));
        towerG.add(vCol);
      }
      for (const rz of [-0.45, 0.45]) {
        const dBrace = new THREE.Mesh(new THREE.BoxGeometry(0.06, 2.15, 0.06), sgHullDarkSteelMat);
        dBrace.position.set(rz * 0.8, py, -0.10);
        dBrace.rotation.z = rz;
        towerG.add(dBrace);
      }
      // Subtle dark padded crawl chute inside lower/upper cage
      const chute = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 1.45, 10), sgHullBlueGreyMat);
      chute.rotation.z = py < 0 ? 1.18 : -1.18;
      chute.position.set(0.05, py + 0.22, -0.38);
      towerG.add(chute);

      const pRing = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.075, 8, 8), neon);
      pRing.rotation.z = Math.PI / 8;
      pRing.position.set(0, py, 1.16);
      towerG.add(pRing);
      // Fine dense black safety netting (0.16m pitch!) across the octagonal opening
      for (let n = -6; n <= 6; n++) {
        const off = n * 0.17;
        if (Math.abs(off) >= 1.12) continue;
        const len = Math.sqrt(Math.max(0.04, 1.14 * 1.14 - off * off)) * 2;
        const nH = new THREE.Mesh(new THREE.BoxGeometry(len, 0.018, 0.018), sgNetCableMat);
        nH.position.set(0, py + off, 1.14);
        const nV = new THREE.Mesh(new THREE.BoxGeometry(0.018, len, 0.018), sgNetCableMat);
        nV.position.set(off, py, 1.14);
        towerG.add(nH, nV);
      }
    }
    sgHeroCore.add(towerG);

    // 3) CONTINUOUS ENCLOSED BRUSHED-STEEL SCI-FI RAMP BRIDGE w/ MITERED WHITE NEON WINDOW OUTLINE + DUAL ">>>" CHEVRONS!
    {
      const bridgeShape = new THREE.Shape();
      bridgeShape.moveTo(-4.15, 0.18);
      bridgeShape.lineTo(1.75, 0.18);
      bridgeShape.lineTo(1.75, 4.15);
      bridgeShape.lineTo(-4.15, 1.92);
      bridgeShape.closePath();
      const winHole = new THREE.Path();
      winHole.moveTo(-2.75, 0.72);
      winHole.lineTo(0.85, 0.72);
      winHole.lineTo(0.85, 2.38);
      winHole.lineTo(-2.75, 1.02);
      winHole.closePath();
      bridgeShape.holes.push(winHole);

      const bridgeGeo = new THREE.ExtrudeGeometry(bridgeShape, { depth: 0.76, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.03, bevelSegments: 2 });
      bridgeGeo.translate(0, 0, -0.38);
      const bridgeMesh = new THREE.Mesh(bridgeGeo, sgHullSatinSteelMat);
      bridgeMesh.position.set(0, 0, 2.95);
      sgHeroCore.add(bridgeMesh);

      // Continuous mitered white neon perimeter tube tracing the hollow trapezoid window cleanly (matching turn_195_02710s.jpg!)
      const winPts = [
        new THREE.Vector3(-2.75, 0.72, 3.38),
        new THREE.Vector3(0.85, 0.72, 3.38),
        new THREE.Vector3(0.85, 2.38, 3.38),
        new THREE.Vector3(-2.75, 1.02, 3.38)
      ];
      for (let wi = 0; wi < 4; wi++) {
        const a = winPts[wi];
        const b = winPts[(wi + 1) % 4];
        const segL = a.distanceTo(b);
        const seg = new THREE.Mesh(new THREE.BoxGeometry(segL, 0.052, 0.045), sgWhiteNeon);
        seg.position.copy(a).add(b).multiplyScalar(0.5);
        seg.rotation.z = Math.atan2(b.y - a.y, b.x - a.x);
        sgHeroCore.add(seg);
      }

      const rampSlope = Math.atan2(4.15 - 1.92, 1.75 - -4.15);
      const rampLen = Math.hypot(5.90, 2.23);
      // Trim neon topTube & midTube by -1.10m shifted -0.55m left so ZERO glowing neon tails protrude past towerG's left armor cheek!
      const trimRampLen = rampLen - 1.10;
      const rampTopG = new THREE.Group();
      rampTopG.position.set(-1.20, 3.04, 3.38);
      rampTopG.rotation.z = rampSlope;
      const topTube = new THREE.Mesh(new THREE.BoxGeometry(trimRampLen, 0.055, 0.055), sgCyanNeon);
      topTube.position.set(-0.55, 0.02, 0);
      const midTube = new THREE.Mesh(new THREE.BoxGeometry(trimRampLen, 0.042, 0.042), sgWhiteNeon);
      midTube.position.set(-0.55, -0.74, 0);
      rampTopG.add(topTube, midTube);
      for (let grp = -1; grp <= 1; grp++) {
        for (let cIdx = 0; cIdx < 3; cIdx++) {
          const cx = grp * 1.48 - 0.32 + (cIdx - 1) * 0.26;
          const bU = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.052, 0.04), cIdx === 1 ? sgWhiteNeon : sgCyanNeon);
          bU.position.set(cx, -0.27, 0.02);
          bU.rotation.z = -0.68;
          const bL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.052, 0.04), cIdx === 1 ? sgWhiteNeon : sgCyanNeon);
          bL.position.set(cx, -0.43, 0.02);
          bL.rotation.z = 0.68;
          rampTopG.add(bU, bL);
        }
      }
      sgHeroCore.add(rampTopG);
    }

    // 4) CURVED BEVELED TEAL-LATTICE SPACECRAFT TURRET ROOF + LOWERED 100%-UNCLIPPED SHADED CHIBI-ASTRONAUT!
    const turret = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.85, 1.65, 12), sgTealTurretMat);
    turret.scale.set(1.05, 1.0, 0.65);
    turret.position.set(5.15, 7.25, 2.05);
    const turretRim = new THREE.Mesh(new THREE.TorusGeometry(1.78, 0.056, 8, 24), sgCyanNeon);
    turretRim.rotation.x = Math.PI / 2;
    turretRim.scale.set(1.05, 0.65, 1.0);
    turretRim.position.set(5.15, 8.08, 2.05);
    for (let tr = 0; tr < 7; tr++) {
      const ang = -Math.PI * 0.42 + (tr / 6) * Math.PI * 0.84;
      const rib = new THREE.Mesh(new THREE.BoxGeometry(0.055, 1.62, 0.065), sgHullDarkSteelMat);
      rib.position.set(5.15 + Math.sin(ang) * 1.86, 7.25, 2.05 + Math.cos(ang) * 1.16);
      rib.rotation.y = ang;
      sgHeroCore.add(rib);
    }
    // Lowered & proportioned cleanly inside 5.4m ceiling envelope!
    const astroMascotBoard = new THREE.Mesh(new THREE.PlaneGeometry(2.85, 2.85), sgAstroCutoutMat);
    astroMascotBoard.position.set(5.15, 8.76, 2.38);
    sgHeroCore.add(turret, turretRim, astroMascotBoard);

    // 5) CONTOURED 3D DIE-CUT "STARSHIP GALACTICA • SHIP OF FUN" HERO MARQUEE w/ Curved Comet Swoosh crowning Upper-Center!
    const heroMarqueeDepth = new THREE.Mesh(
      new THREE.PlaneGeometry(9.0, 3.68),
      new THREE.MeshBasicMaterial({ map: sgHeroMarqueeTex, color: '#0c1c42', transparent: true, alphaTest: 0.14 })
    );
    heroMarqueeDepth.position.set(0.15, 7.62, 3.68);
    const heroMarquee = new THREE.Mesh(new THREE.PlaneGeometry(9.0, 3.68), sgHeroMarqueeMat);
    heroMarquee.position.set(0.15, 7.66, 3.76);
    sgHeroCore.add(heroMarqueeDepth, heroMarquee);

    // 6) TILTED GLOWING CYAN/PINK "GO >>" NEON PORTAL + GROUNDED TRANSLUCENT PURPLE SPIRAL TUBE SLIDE CLEANLY INSIDE LEFT ARENA (ZERO pod clipping / ZERO floating!)
    const goTiltedG = new THREE.Group();
    goTiltedG.position.set(-5.35, 2.35, 3.38);
    goTiltedG.rotation.z = 0.24;
    const goTex = (() => {
      const c = document.createElement('canvas');
      c.width = 512;
      c.height = 224;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#09122e';
      ctx.fillRect(0, 0, 512, 224);
      ctx.strokeStyle = '#38f6ff';
      ctx.lineWidth = 14;
      ctx.strokeRect(10, 10, 492, 204);
      ctx.strokeStyle = '#f43f8e';
      ctx.lineWidth = 6;
      ctx.strokeRect(26, 26, 460, 172);
      ctx.textBaseline = 'middle';
      ctx.shadowColor = '#4ade80';
      ctx.shadowBlur = 22;
      ctx.fillStyle = '#4ade80';
      ctx.font = 'italic 900 132px "Segoe UI", Arial, sans-serif';
      fitFillText(ctx, 'GO', 52, 118, 215);
      ctx.shadowColor = '#f43f8e';
      ctx.shadowBlur = 22;
      ctx.fillStyle = '#ff4eb2';
      ctx.font = '900 138px "Segoe UI", Arial, sans-serif';
      fitFillText(ctx, '>>', 284, 114, 175);
      return tagSignageTexture(new THREE.CanvasTexture(c));
    })();
    const goFaceMat = new THREE.MeshBasicMaterial({ map: goTex, toneMapped: false });
    const goBoard = new THREE.Mesh(new THREE.BoxGeometry(3.25, 1.40, 0.20), [sgPinkNeon, sgPinkNeon, sgCyanNeon, sgCyanNeon, goFaceMat, goFaceMat]);
    goTiltedG.add(goBoard);

    // Spiral slide exiting cleanly beneath the left orange turret (y=3.95) and terminating solidly into a dark padded landing chute on the arena deck (y=0.62)!
    const slidePts = [
      new THREE.Vector3(-6.20, 3.92, 1.75),
      new THREE.Vector3(-7.45, 3.15, 2.35),
      new THREE.Vector3(-7.75, 2.18, 2.95),
      new THREE.Vector3(-6.95, 1.25, 3.05),
      new THREE.Vector3(-5.85, 0.68, 2.85)
    ];
    const tubeSlide = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(slidePts), 28, 0.50, 14, false), sgSlideMat);
    const slideLandingPad = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.28, 1.35), sgHullDarkSteelMat);
    slideLandingPad.position.set(-5.75, 0.34, 2.85);
    sgHeroCore.add(tubeSlide, slideLandingPad, goTiltedG);
    root.add(sg);
  }

  // ==========================================================================
  // 2C. 1 UTAMA E GF: OPEN-AIR GIANT CHESSBOARD COURTYARD & SCULPTED STAUNTON PIECES (POV-05!)
  // ==========================================================================
  const chessCourtyardGroup = new THREE.Group();
  chessCourtyardGroup.name = 'GiantChessCourtyard_GF';
  chessCourtyardGroup.position.set(-149.6, 6.012, 9.4);
  {
    const chessG = chessCourtyardGroup;
    const sqSize = 0.84; // Expanded 6.72m x 6.72m giant checkerboard nearly rail-to-rail!
    const courtyardConcreteMat = new THREE.MeshStandardMaterial({ color: '#b4b5b0', roughness: 0.86, metalness: 0.02 });
    const whiteTileMat = new THREE.MeshStandardMaterial({ color: '#e6e4de', roughness: 0.54, metalness: 0.02 });
    const blackTileMat = new THREE.MeshStandardMaterial({ color: '#24272d', roughness: 0.58, metalness: 0.05 });
    const boardTrimMat = new THREE.MeshStandardMaterial({ color: '#454a52', roughness: 0.48, metalness: 0.35 });
    // Satin off-white Staunton plastic (#E5E5E0, never blown-out pure white!) + matte charcoal-black!
    const whitePieceMat = new THREE.MeshStandardMaterial({ color: '#e5e5e0', roughness: 0.40, metalness: 0.04, envMapIntensity: 0.72 });
    const blackPieceMat = new THREE.MeshStandardMaterial({ color: '#1b1d22', roughness: 0.36, metalness: 0.10, envMapIntensity: 0.88 });
    const finPerfTex = (() => {
      const c = document.createElement('canvas');
      c.width = 128;
      c.height = 256;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#2b8a6b';
      ctx.fillRect(0, 0, 128, 256);
      ctx.fillStyle = '#1f6e54';
      for (let y = 4; y < 256; y += 8) {
        for (let x = 4; x < 128; x += 8) {
          ctx.beginPath();
          ctx.arc(x + ((y / 8) % 2) * 4, y, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(1, 6);
      return tex;
    })();
    const greenFinMat = new THREE.MeshStandardMaterial({ color: '#2b8a6b', map: finPerfTex, roughness: 0.36, metalness: 0.28 });
    const finRailMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.28, metalness: 0.78 });

    // Matte grey outdoor courtyard concrete surround pad (y=6.012 strictly below Reflector!)
    const courtConcrete = new THREE.Mesh(new THREE.BoxGeometry(sqSize * 8 + 1.85, 0.014, sqSize * 8 + 1.85), courtyardConcreteMat);
    courtConcrete.position.set(0, 0.007, 0);
    courtConcrete.receiveShadow = true;
    const boardFrame = new THREE.Mesh(new THREE.BoxGeometry(sqSize * 8 + 0.30, 0.022, sqSize * 8 + 0.30), boardTrimMat);
    boardFrame.position.set(0, 0.015, 0);
    chessG.add(courtConcrete, boardFrame);
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const sq = new THREE.Mesh(new THREE.BoxGeometry(sqSize - 0.01, 0.028, sqSize - 0.01), (r + c) % 2 === 0 ? whiteTileMat : blackTileMat);
        sq.position.set((c - 3.5) * sqSize, 0.019, (r - 3.5) * sqSize);
        sq.receiveShadow = true;
        chessG.add(sq);
      }
    }

    // Authentic Ringed-Base Staunton Sculpted Silhouettes: King, Queen, Crenellated Rook, Bishop, Sculpted Knight, Pawn!
    const kingGeo = new THREE.LatheGeometry([
      new THREE.Vector2(0.0, 0.0), new THREE.Vector2(0.26, 0.0), new THREE.Vector2(0.25, 0.08),
      new THREE.Vector2(0.21, 0.14), new THREE.Vector2(0.23, 0.19), new THREE.Vector2(0.15, 0.34),
      new THREE.Vector2(0.11, 0.74), new THREE.Vector2(0.19, 0.84), new THREE.Vector2(0.13, 0.92),
      new THREE.Vector2(0.18, 1.14), new THREE.Vector2(0.08, 1.24), new THREE.Vector2(0.0, 1.28)
    ], 18);
    const queenGeo = new THREE.LatheGeometry([
      new THREE.Vector2(0.0, 0.0), new THREE.Vector2(0.25, 0.0), new THREE.Vector2(0.24, 0.08),
      new THREE.Vector2(0.20, 0.14), new THREE.Vector2(0.22, 0.18), new THREE.Vector2(0.14, 0.32),
      new THREE.Vector2(0.10, 0.70), new THREE.Vector2(0.18, 0.79), new THREE.Vector2(0.11, 0.90),
      new THREE.Vector2(0.19, 1.08), new THREE.Vector2(0.11, 1.14), new THREE.Vector2(0.0, 1.19)
    ], 18);
    const rookGeo = new THREE.LatheGeometry([
      new THREE.Vector2(0.0, 0.0), new THREE.Vector2(0.24, 0.0), new THREE.Vector2(0.23, 0.08),
      new THREE.Vector2(0.19, 0.15), new THREE.Vector2(0.21, 0.20), new THREE.Vector2(0.15, 0.32),
      new THREE.Vector2(0.13, 0.72), new THREE.Vector2(0.20, 0.80), new THREE.Vector2(0.20, 0.96),
      new THREE.Vector2(0.0, 0.96)
    ], 18);
    const bishopGeo = new THREE.LatheGeometry([
      new THREE.Vector2(0.0, 0.0), new THREE.Vector2(0.23, 0.0), new THREE.Vector2(0.22, 0.08),
      new THREE.Vector2(0.18, 0.14), new THREE.Vector2(0.12, 0.32), new THREE.Vector2(0.095, 0.66),
      new THREE.Vector2(0.16, 0.75), new THREE.Vector2(0.17, 0.94), new THREE.Vector2(0.10, 1.08),
      new THREE.Vector2(0.04, 1.14), new THREE.Vector2(0.0, 1.16)
    ], 18);
    const knightBaseGeo = new THREE.LatheGeometry([
      new THREE.Vector2(0.0, 0.0), new THREE.Vector2(0.23, 0.0), new THREE.Vector2(0.22, 0.08),
      new THREE.Vector2(0.18, 0.15), new THREE.Vector2(0.20, 0.21), new THREE.Vector2(0.15, 0.38),
      new THREE.Vector2(0.0, 0.38)
    ], 16);
    const knightHeadShape = new THREE.Shape();
    knightHeadShape.moveTo(-0.14, 0.34);
    knightHeadShape.lineTo(0.14, 0.34);
    knightHeadShape.quadraticCurveTo(0.18, 0.62, 0.12, 0.82);
    knightHeadShape.lineTo(0.24, 0.88);
    knightHeadShape.lineTo(0.22, 0.98);
    knightHeadShape.lineTo(0.06, 1.06);
    knightHeadShape.lineTo(0.02, 1.14);
    knightHeadShape.lineTo(-0.08, 1.06);
    knightHeadShape.quadraticCurveTo(-0.20, 0.86, -0.18, 0.56);
    knightHeadShape.closePath();
    const knightHeadGeo = new THREE.ExtrudeGeometry(knightHeadShape, { depth: 0.16, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.02, bevelSegments: 2 });
    knightHeadGeo.translate(0, 0, -0.08);
    const pawnGeo = new THREE.LatheGeometry([
      new THREE.Vector2(0.0, 0.0), new THREE.Vector2(0.21, 0.0), new THREE.Vector2(0.20, 0.07),
      new THREE.Vector2(0.16, 0.13), new THREE.Vector2(0.11, 0.28), new THREE.Vector2(0.085, 0.54),
      new THREE.Vector2(0.14, 0.61), new THREE.Vector2(0.08, 0.66), new THREE.Vector2(0.14, 0.78),
      new THREE.Vector2(0.095, 0.88), new THREE.Vector2(0.0, 0.91)
    ], 16);

    const pieceGeos = { K: kingGeo, Q: queenGeo, R: rookGeo, B: bishopGeo, N: knightBaseGeo, P: pawnGeo };
    const crossV = new THREE.BoxGeometry(0.055, 0.19, 0.055);
    const crossH = new THREE.BoxGeometry(0.16, 0.055, 0.055);
    const merlonGeo = new THREE.BoxGeometry(0.07, 0.10, 0.07);

    // 20 Sculpted Staunton Pieces arrayed cleanly on tile centers with soft ground contact shadows!
    const tileXY = (col, row) => [(col - 3.5) * sqSize, (row - 3.5) * sqSize];
    const pieceSpots = [
      // Black pieces (West / South-West ranks)
      [0, 7, 0, 'R'], [1, 7, 0, 'N'], [2, 7, 0, 'B'], [3, 7, 0, 'Q'], [4, 7, 0, 'K'], [6, 7, 0, 'N'], [7, 7, 0, 'R'],
      [1, 5, 0, 'P'], [3, 4, 0, 'P'], [5, 5, 0, 'P'],
      // Off-white pieces (East / North-East ranks closest to POV-05!)
      [0, 0, 1, 'R'], [1, 0, 1, 'N'], [2, 0, 1, 'B'], [3, 0, 1, 'K'], [4, 0, 1, 'Q'], [6, 0, 1, 'N'], [7, 0, 1, 'R'],
      [2, 2, 1, 'P'], [4, 3, 1, 'P'], [6, 2, 1, 'P']
    ];
    for (const [col, row, isW, kind] of pieceSpots) {
      const [px, pz] = tileXY(col, row);
      const mat = isW ? whitePieceMat : blackPieceMat;
      const pc = new THREE.Mesh(pieceGeos[kind], mat);
      pc.position.set(px, 0.032, pz);
      pc.castShadow = false;
      chessG.add(pc);
      addShadow(chessG, px, 0.035, pz, 0.68, 0.68);
      if (kind === 'K') {
        const cv = new THREE.Mesh(crossV, mat);
        cv.position.set(px, 1.37, pz);
        const ch = new THREE.Mesh(crossH, mat);
        ch.position.set(px, 1.40, pz);
        chessG.add(cv, ch);
      } else if (kind === 'Q') {
        for (let q = 0; q < 6; q++) {
          const qa = (q / 6) * Math.PI * 2;
          const orb = new THREE.Mesh(new THREE.SphereGeometry(0.032, 6, 6), mat);
          orb.position.set(px + Math.cos(qa) * 0.16, 1.14, pz + Math.sin(qa) * 0.16);
          chessG.add(orb);
        }
      } else if (kind === 'R') {
        for (let m = 0; m < 6; m++) {
          const ma = (m / 6) * Math.PI * 2;
          const merlon = new THREE.Mesh(merlonGeo, mat);
          merlon.position.set(px + Math.cos(ma) * 0.16, 1.04, pz + Math.sin(ma) * 0.16);
          merlon.rotation.y = -ma;
          chessG.add(merlon);
        }
      } else if (kind === 'N') {
        const kh = new THREE.Mesh(knightHeadGeo, mat);
        kh.position.set(px, 0.032, pz);
        kh.rotation.y = isW ? -Math.PI * 0.35 : Math.PI * 0.65;
        chessG.add(kh);
      }
    }

    // (Round-31 Phase 5 #551: removed legacy 3-story emerald-jade louver fins & tie rails at z=14.85 that sliced vertically across POV-05's far-left glass lightwell rail!)
    root.add(chessG);
  }

  // ==========================================================================
  // 2. 1 UTAMA E ATTRACTIONS: LG601 FLOWRIDER, F603A ROLLERWA, F601 GAME ON, S601 WINDLAB
  // ==========================================================================
  // A. LG601 FlowRider® 1 Utama — Vibrant Electric-Blue Sheet-Wave Ramp, Illustrated Surfer Mural, Dynamic Crouching Surfer, Flanking Navy Umbrellas & Multi-Stemmed Fan Palms (POV-06!)
  const flowRiderGroup = new THREE.Group();
  flowRiderGroup.name = 'FlowRider_LG';
  flowRiderGroup.position.set(-176.2, 0.05, 0);
  flowRiderGroup.rotation.y = Math.PI / 2;
  root.add(flowRiderGroup);

  const deckPadFR = new THREE.Mesh(
    new THREE.BoxGeometry(15.8, 0.14, 9.6),
    new THREE.MeshStandardMaterial({ color: '#0c4a6e', roughness: 0.74 })
  );
  deckPadFR.position.y = 0.07;
  flowRiderGroup.add(deckPadFR);

  // Bespoke Vibrant Electric-Blue Sheet-Wave Shader (#004ab8 -> #0d7cf2 -> #1A8CFF smooth upward high-velocity flow streaks — ZERO washed-out pale dots!)
  const flowWaveMat = new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uBoost: { value: 0 }
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 p = position;
        float chop = sin(uv.x * 24.0 + uTime * 10.0) * 0.010 + cos(uv.y * 16.0 - uTime * 12.0) * 0.007;
        p.z += chop;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uBoost;
      varying vec2 vUv;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float vnoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }
      void main() {
        float spd = 3.8 + uBoost * 2.2;
        // Elongated longitudinal high-speed jet-sheet flow ribbons (NO grainy polka-dot noise!)
        float s1 = vnoise(vec2(vUv.x * 22.0, vUv.y * 3.2 - uTime * spd));
        float s2 = vnoise(vec2(vUv.x * 46.0, vUv.y * 5.8 - uTime * spd * 1.4));
        float s3 = vnoise(vec2(vUv.x * 12.0, vUv.y * 2.2 - uTime * spd * 0.75));
        // Saturated sunlit FlowRider electric cobalt-to-azure sheet-wave gradient
        vec3 deepCobalt = vec3(0.008, 0.24, 0.68);
        vec3 electricBlue = vec3(0.04, 0.45, 0.92);
        vec3 brightAzure = vec3(0.14, 0.68, 0.98);
        vec3 col = mix(deepCobalt, electricBlue, smoothstep(0.04, 0.88, vUv.y * 0.76 + s3 * 0.28));
        // Sleek glossy upward longitudinal water-jet streaks
        float streak = smoothstep(0.48, 0.86, s1 * 0.60 + s2 * 0.40);
        col = mix(col, brightAzure, streak * 0.48);
        // Subtle glossy sheen ribbon + localized aerated whitewater ONLY at top crest lip & base jet intake
        float topFoam = smoothstep(0.88, 0.99, vUv.y) * (0.55 + 0.45 * s2);
        float baseFoam = (1.0 - smoothstep(0.0, 0.09, vUv.y)) * (0.45 + 0.45 * s1);
        float crestWisps = smoothstep(0.74, 0.94, s1 * 0.65 + s2 * 0.35) * smoothstep(0.60, 0.95, vUv.y) * 0.26;
        float foam = clamp(topFoam * 0.82 + baseFoam * 0.58 + crestWisps, 0.0, 0.86);
        col = mix(col, vec3(0.94, 0.98, 1.0), foam);
        // Clean sunlit specular flow gleam along streaks
        float glint = pow(clamp(s1 * 0.55 + s2 * 0.45, 0.0, 1.0), 4.5) * 0.28;
        col += vec3(0.22, 0.36, 0.48) * glint;
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  });
  const waveRampGeo = new THREE.PlaneGeometry(14.2, 8.2, 32, 28);
  const posAttr = waveRampGeo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    const py = posAttr.getY(i);
    const u = (py + 4.1) / 8.2;
    posAttr.setZ(i, Math.pow(u, 1.85) * 2.32 + 0.16);
  }
  waveRampGeo.computeVertexNormals();
  const waveRamp = new THREE.Mesh(waveRampGeo, flowWaveMat);
  waveRamp.rotation.x = -Math.PI / 2;
  waveRamp.userData.noMerge = true;
  flowRiderGroup.add(waveRamp);

  // Crisp UNFLIPPED Bold White "FLOWRIDER" Floor Stencil Decal EXACTLY curve-matched +8cm ABOVE waveRamp mid-ramp (pops unmistakably on electric-blue sheet wave!)
  const frStencilTex = (() => {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 256;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, 1024, 256);
    ctx.shadowColor = 'rgba(0, 28, 72, 0.45)';
    ctx.shadowBlur = 10;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
    ctx.font = 'italic 900 138px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'FLOWRIDER', 512, 128, 860);
    return tagSignageTexture(new THREE.CanvasTexture(c));
  })();
  const frStencilGeo = new THREE.PlaneGeometry(9.4, 2.05, 20, 8);
  const frStPos = frStencilGeo.attributes.position;
  for (let i = 0; i < frStPos.count; i++) {
    // Shift vertices +0.75 along local plane +Y (which maps to Z_parent = -0.75 mid-ramp after rotation.x = -PI/2!) so u EXACTLY matches waveRamp!
    const py = frStPos.getY(i) + 0.75;
    frStPos.setY(i, py);
    const u = THREE.MathUtils.clamp((py + 4.1) / 8.2, 0, 1);
    frStPos.setZ(i, Math.pow(u, 1.85) * 2.32 + 0.245);
  }
  frStencilGeo.computeVertexNormals();
  const frStencilMesh = new THREE.Mesh(
    frStencilGeo,
    new THREE.MeshBasicMaterial({
      map: frStencilTex,
      transparent: true,
      opacity: 0.94,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -3,
      polygonOffsetUnits: -3
    })
  );
  frStencilMesh.rotation.x = -Math.PI / 2;
  frStencilMesh.position.set(0, 0, 0);
  frStencilMesh.renderOrder = 3;
  flowRiderGroup.add(frStencilMesh);

  // Clean Translucent Return-Pool Catch Basin Strip right along front entry cushion (between ramp base & frameless spectator glass)
  const returnPoolMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(14.4, 0.68),
    new THREE.MeshStandardMaterial({ color: '#0369a1', roughness: 0.14, metalness: 0.18, envMapIntensity: 1.35 })
  );
  returnPoolMesh.rotation.x = -Math.PI / 2;
  returnPoolMesh.position.set(0, 0.145, 4.30);
  flowRiderGroup.add(returnPoolMesh);

  // Crisp Multi-Layered Frothy Whitewater Spray Texture & Materials (focused billowing surf froth around carving surfer + gentle crest mist — ZERO opaque white wall!)
  const sprayTex = (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, 256, 256);
    const g = ctx.createRadialGradient(128, 138, 10, 128, 128, 120);
    g.addColorStop(0.0, 'rgba(255,255,255,0.92)');
    g.addColorStop(0.42, 'rgba(224,244,255,0.52)');
    g.addColorStop(0.75, 'rgba(186,230,253,0.16)');
    g.addColorStop(1.0, 'rgba(186,230,253,0.0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = 'rgba(255,255,255,0.82)';
    for (let d = 0; d < 58; d++) {
      const a = d * 2.39996;
      const r = 12 + d * 1.85;
      ctx.beginPath();
      ctx.arc(128 + Math.cos(a) * r, 128 + Math.sin(a) * r * 0.72, 2.2 + (d % 5), 0, Math.PI * 2);
      ctx.fill();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  })();
  const frothPlumeTex = (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, 256, 256);
    // Dense billowing whitewater foam core + crisp splashing droplet fan
    const core = ctx.createRadialGradient(128, 168, 8, 128, 146, 112);
    core.addColorStop(0.0, 'rgba(255,255,255,0.98)');
    core.addColorStop(0.38, 'rgba(240,250,255,0.82)');
    core.addColorStop(0.68, 'rgba(196,236,255,0.34)');
    core.addColorStop(1.0, 'rgba(186,230,253,0.0)');
    ctx.fillStyle = core;
    ctx.fillRect(0, 0, 256, 256);
    // Frothy foaming crest arcs & bright water-spray droplets exploding off board edge
    ctx.strokeStyle = 'rgba(255,255,255,0.86)';
    ctx.lineCap = 'round';
    for (let k = 0; k < 5; k++) {
      ctx.lineWidth = 10 - k * 1.4;
      ctx.beginPath();
      ctx.arc(128, 198 - k * 12, 34 + k * 16, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
    }
    for (let d = 0; d < 72; d++) {
      const a = -Math.PI * 0.92 + ((d * 37) % 100) / 100 * Math.PI * 0.84;
      const r = 24 + ((d * 53) % 94);
      ctx.fillStyle = d % 3 === 0 ? 'rgba(255,255,255,0.95)' : 'rgba(224,246,255,0.78)';
      ctx.beginPath();
      ctx.arc(128 + Math.cos(a) * r, 178 + Math.sin(a) * r * 1.08, 1.8 + (d % 4) * 1.15, 0, Math.PI * 2);
      ctx.fill();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  })();
  const foamSprayMat = new THREE.MeshBasicMaterial({
    map: sprayTex,
    transparent: true,
    opacity: 0.46,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const surferWakeMat = new THREE.MeshBasicMaterial({
    map: frothPlumeTex,
    transparent: true,
    opacity: 0.90,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const surferFrothRingMat = new THREE.MeshBasicMaterial({
    map: sprayTex,
    transparent: true,
    opacity: 0.84,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const flowFoamCrests = [];
  for (let fc = 0; fc < 8; fc++) {
    const fx = -5.4 + (fc / 7) * 10.8;
    const fMesh = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 0.95), foamSprayMat);
    fMesh.position.set(fx, 2.35, -3.95);
    fMesh.rotation.x = -0.30;
    fMesh.userData.noMerge = true;
    flowRiderGroup.add(fMesh);
    flowFoamCrests.push({ mesh: fMesh, baseX: fx, phase: fc * 0.85 });
  }

  // Smooth Contoured Royal-Blue Padded Side Rails & Front Entry Cushion
  const royalPadMat = new THREE.MeshStandardMaterial({ color: '#1d6ec2', roughness: 0.34, metalness: 0.08, envMapIntensity: 0.95 });
  const deepBluePadMat = new THREE.MeshStandardMaterial({ color: '#0f4c8a', roughness: 0.40, metalness: 0.10 });
  for (const xSide of [-7.42, 7.42]) {
    const railPts = [];
    for (let k = 0; k <= 14; k++) {
      const u = k / 14;
      const z = 4.10 - u * 8.35;
      const slopeY = Math.pow(u, 1.85) * 2.10;
      railPts.push(new THREE.Vector3(xSide, 0.56 + slopeY, z));
    }
    const sidePad = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(railPts), 24, 0.36, 14, false), royalPadMat);
    const sideApron = new THREE.Mesh(new THREE.BoxGeometry(0.68, 1.25, 8.4), deepBluePadMat);
    sideApron.position.set(xSide, 0.62, -0.05);
    flowRiderGroup.add(sidePad, sideApron);
  }
  const frontCushion = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 14.8, 14), royalPadMat);
  frontCushion.rotation.z = Math.PI / 2;
  frontCushion.position.set(0, 0.26, 4.16);
  flowRiderGroup.add(frontCushion);

  // Smooth Dark-Blue Top Header Pad w/ crisp "FLOWRIDER" crest pad + PAINTERLY OCEAN-WAVE & CARVING SURFER CURVED REAR MURAL + SOLID REAR HOOD SEALING LEGACY FASCIA!
  const backHeaderPad = new THREE.Mesh(new THREE.BoxGeometry(15.6, 2.55, 0.44), deepBluePadMat);
  backHeaderPad.position.set(0, 1.32, -4.34);
  const topHeaderStrip = new THREE.Mesh(
    new THREE.PlaneGeometry(5.6, 0.44),
    new THREE.MeshBasicMaterial({ map: frStencilTex, transparent: true, opacity: 0.94 })
  );
  topHeaderStrip.rotation.x = -Math.PI / 2;
  topHeaderStrip.position.set(0, 2.61, -4.34);

  // Compact dark-ocean backing panel directly behind curved mural (x=-7.5..+7.5, worldX=-180.82 — cleanly inside curved balcony corner arcs & in front of -180.90 rear wall!)
  const frRearSealMat = new THREE.MeshStandardMaterial({ color: '#072c4d', roughness: 0.72, metalness: 0.08 });
  const frRearSealWall = new THREE.Mesh(new THREE.BoxGeometry(15.0, 5.15, 0.14), frRearSealMat);
  frRearSealWall.position.set(0, 2.58, -4.64);
  flowRiderGroup.add(frRearSealWall);

  const frWaveMuralTex = (() => {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 384;
    const ctx = c.getContext('2d');
    // Sunlit deep-turquoise to tropical azure sunlit ocean backdrop
    const bg = ctx.createLinearGradient(0, 0, 0, 384);
    bg.addColorStop(0.0, '#042f54');
    bg.addColorStop(0.35, '#0369a1');
    bg.addColorStop(0.72, '#0ea5e9');
    bg.addColorStop(1.0, '#0284c7');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1024, 384);
    // Sunburst sunlit turquoise glow peeking through translucent wave crest
    const sunG = ctx.createRadialGradient(230, 160, 20, 230, 160, 260);
    sunG.addColorStop(0.0, 'rgba(103, 232, 249, 0.65)');
    sunG.addColorStop(0.55, 'rgba(14, 165, 233, 0.25)');
    sunG.addColorStop(1.0, 'rgba(4, 47, 84, 0.0)');
    ctx.fillStyle = sunG;
    ctx.fillRect(0, 0, 1024, 384);
    // Layered curling turquoise-and-cobalt ocean barrel wave on LEFT
    const waveLG = ctx.createLinearGradient(0, 60, 340, 384);
    waveLG.addColorStop(0.0, '#38bdf8');
    waveLG.addColorStop(0.45, '#0284c7');
    waveLG.addColorStop(1.0, '#0c4a6e');
    ctx.fillStyle = waveLG;
    ctx.beginPath();
    ctx.moveTo(0, 384);
    ctx.bezierCurveTo(22, 120, 165, 32, 310, 148);
    ctx.bezierCurveTo(225, 118, 178, 212, 255, 384);
    ctx.closePath();
    ctx.fill();
    // Translucent turquoise inner wave tube highlight
    ctx.fillStyle = 'rgba(125, 211, 252, 0.55)';
    ctx.beginPath();
    ctx.moveTo(42, 384);
    ctx.bezierCurveTo(64, 165, 178, 92, 286, 152);
    ctx.bezierCurveTo(205, 156, 172, 238, 218, 384);
    ctx.closePath();
    ctx.fill();
    // Layered curling turquoise ocean barrel wave on RIGHT
    const waveRG = ctx.createLinearGradient(1024, 60, 680, 384);
    waveRG.addColorStop(0.0, '#67e8f9');
    waveRG.addColorStop(0.45, '#0284c7');
    waveRG.addColorStop(1.0, '#075985');
    ctx.fillStyle = waveRG;
    ctx.beginPath();
    ctx.moveTo(1024, 384);
    ctx.bezierCurveTo(995, 115, 855, 34, 712, 150);
    ctx.bezierCurveTo(796, 122, 848, 214, 768, 384);
    ctx.closePath();
    ctx.fill();
    // Sweeping white seafoam crests & painterly water-spray curls (flanking left & right)
    ctx.strokeStyle = 'rgba(240, 249, 255, 0.88)';
    ctx.lineCap = 'round';
    for (const [x0, y0, cx1, cy1, x1, y1, lw] of [
      [110, 122, 200, 68, 312, 148, 16],
      [135, 138, 215, 96, 294, 162, 9],
      [914, 120, 822, 68, 712, 150, 16],
      [888, 138, 808, 96, 730, 164, 9]
    ]) {
      ctx.lineWidth = lw;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.quadraticCurveTo(cx1, cy1, x1, y1);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(255, 255, 255, 0.86)';
    for (const [sx, sy, sr] of [
      [282, 132, 16], [308, 154, 12], [250, 108, 11], [326, 174, 7],
      [742, 134, 16], [716, 156, 12], [774, 110, 11], [698, 176, 7],
      [172, 298, 12], [202, 312, 16], [234, 326, 10]
    ]) {
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }
    // Painterly shaded carving surfer slicing across left barrel wave (filled anatomical silhouette + yellow/orange surfboard + shaded rashguard — ZERO stick figure!)
    ctx.save();
    ctx.translate(152, 268);
    // Rooster-tail spray fan behind surfboard tail
    const spG = ctx.createRadialGradient(-44, 16, 4, -48, 14, 58);
    spG.addColorStop(0, 'rgba(255,255,255,0.92)');
    spG.addColorStop(0.55, 'rgba(186,230,253,0.48)');
    spG.addColorStop(1, 'rgba(186,230,253,0.0)');
    ctx.fillStyle = spG;
    ctx.beginPath();
    ctx.ellipse(-46, 14, 52, 24, -0.35, 0, Math.PI * 2);
    ctx.fill();
    // Contoured racing-yellow & coral-orange surfboard
    ctx.save();
    ctx.rotate(-0.28);
    const sbG = ctx.createLinearGradient(-56, 0, 56, 0);
    sbG.addColorStop(0, '#f97316');
    sbG.addColorStop(0.45, '#facc15');
    sbG.addColorStop(1, '#fef08a');
    ctx.fillStyle = sbG;
    ctx.beginPath();
    ctx.ellipse(0, 16, 56, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#0c4a6e';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();
    // Filled anatomical bent legs in bright coral boardshorts + tan calves
    ctx.fillStyle = '#c68d64';
    ctx.beginPath();
    ctx.moveTo(-24, 14); ctx.lineTo(-10, -14); ctx.lineTo(2, -10); ctx.lineTo(-10, 18); ctx.closePath();
    ctx.moveTo(16, 8); ctx.lineTo(26, -18); ctx.lineTo(36, -12); ctx.lineTo(28, 10); ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ea580c';
    ctx.beginPath();
    ctx.moveTo(-16, -12); ctx.lineTo(28, -16); ctx.lineTo(22, -38); ctx.lineTo(-10, -34); ctx.closePath();
    ctx.fill();
    // Filled athletic leaned-forward rashguard torso & outstretched carving arms
    const rashG = ctx.createLinearGradient(-16, -78, 30, -30);
    rashG.addColorStop(0, '#0f172a');
    rashG.addColorStop(0.65, '#1e3a5f');
    rashG.addColorStop(1, '#0c4a6e');
    ctx.fillStyle = rashG;
    ctx.beginPath();
    ctx.moveTo(-12, -34);
    ctx.quadraticCurveTo(-18, -62, 6, -76);
    ctx.lineTo(28, -70);
    ctx.quadraticCurveTo(32, -52, 22, -34);
    ctx.closePath();
    ctx.fill();
    // Leading & trailing painted arms
    ctx.fillStyle = '#1e3a5f';
    ctx.beginPath();
    ctx.moveTo(-8, -68); ctx.lineTo(-42, -56); ctx.lineTo(-38, -46); ctx.lineTo(-2, -56); ctx.closePath();
    ctx.moveTo(22, -68); ctx.lineTo(54, -84); ctx.lineTo(58, -74); ctx.lineTo(26, -56); ctx.closePath();
    ctx.fill();
    // Shaded head & tousled surfer hair
    ctx.fillStyle = '#c68d64';
    ctx.beginPath();
    ctx.arc(16, -90, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#171311';
    ctx.beginPath();
    ctx.arc(14, -93, 14, Math.PI * 0.9, Math.PI * 2.15);
    ctx.fill();
    ctx.restore();

    // Clean translucent navy-blue ocean trough band behind subtitle
    ctx.fillStyle = 'rgba(4, 34, 64, 0.62)';
    ctx.beginPath();
    ctx.roundRect(216, 250, 592, 54, 27);
    ctx.fill();
    // Crisp UNFLIPPED Left-to-Right brush-script "FLOWRIDER" typography
    ctx.shadowColor = '#031d36';
    ctx.shadowBlur = 14;
    ctx.fillStyle = '#ffffff';
    ctx.font = 'italic 900 112px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'FLOWRIDER', 512, 152, 860);
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#e0f2fe';
    ctx.font = '800 24px "Segoe UI", Arial, sans-serif';
    fitFillText(ctx, '1 UTAMA • MALAYSIA’S 1ST SHEET-WAVE SURF ARENA', 512, 277, 540);
    return tagSignageTexture(new THREE.CanvasTexture(c));
  })();
  // Curved front-facing PlaneGeometry bent gently concave around the backwall, tucked cleanly UNDER 1F curved white balcony soffit (y = 2.30..5.05)!
  const muralGeo = new THREE.PlaneGeometry(15.2, 2.76, 28, 1);
  const mPos = muralGeo.attributes.position;
  for (let i = 0; i < mPos.count; i++) {
    const mx = mPos.getX(i);
    mPos.setZ(i, (mx * mx) * 0.015);
  }
  muralGeo.computeVertexNormals();
  const frWaveMuralMesh = new THREE.Mesh(
    muralGeo,
    new THREE.MeshStandardMaterial({ map: frWaveMuralTex, roughness: 0.42, metalness: 0.04 })
  );
  frWaveMuralMesh.position.set(0, 3.68, -4.55);
  flowRiderGroup.add(backHeaderPad, topHeaderStrip, frWaveMuralMesh);

  // Frameless Clear Tempered Glass Base Spectator Barrier + Instructor cleanly on Rear-Right Coaching Catwalk!
  const splashGlass = new THREE.Mesh(
    new THREE.BoxGeometry(15.4, 1.02, 0.032),
    new THREE.MeshPhysicalMaterial({ color: '#e6f6fc', transparent: true, opacity: 0.22, roughness: 0.04, clearcoat: 1.0, depthWrite: false })
  );
  splashGlass.position.set(0, 0.56, 4.62);
  const splashShoe = new THREE.Mesh(new THREE.BoxGeometry(15.4, 0.09, 0.08), steelDarkMat);
  splashShoe.position.set(0, 0.045, 4.62);
  flowRiderGroup.add(splashGlass, splashShoe);

  // Contoured Surfboard ExtrudeGeometry helper (curved rounded nose & tapered pin tail — ZERO raw boxes!)
  const surfBoardShape = new THREE.Shape();
  surfBoardShape.moveTo(0, -0.74);
  surfBoardShape.bezierCurveTo(0.26, -0.58, 0.30, 0.30, 0.20, 0.62);
  surfBoardShape.quadraticCurveTo(0, 0.80, -0.20, 0.62);
  surfBoardShape.bezierCurveTo(-0.30, 0.30, -0.26, -0.58, 0, -0.74);
  const surfBoardGeo = new THREE.ExtrudeGeometry(surfBoardShape, { depth: 0.045, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.014, bevelSegments: 2 });
  surfBoardGeo.rotateX(Math.PI / 2);

  // Raised dark-blue rear-right coaching step + FlowRider Instructor cleanly clear of BOTH right bumper (7.78) AND right umbrellas (z >= -0.4)!
  const coachPlatform = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.48, 1.65), deepBluePadMat);
  coachPlatform.position.set(8.28, 0.74, -3.25);
  const frInstructor = createArticulatedPerson({ shirt: '#0284c7', pants: '#0f172a' });
  frInstructor.position.set(8.22, 1.48, -3.25);
  frInstructor.rotation.y = -0.85;
  const coachBoard = new THREE.Mesh(surfBoardGeo, new THREE.MeshStandardMaterial({ color: '#14b8a6', roughness: 0.22, metalness: 0.12 }));
  coachBoard.rotation.set(Math.PI * 0.48, 0.18, -0.42);
  coachBoard.position.set(7.98, 2.22, -3.02);
  flowRiderGroup.add(coachPlatform, frInstructor, coachBoard);

  // Matte Weathered Herringbone/Chevron Outdoor Pavers (spanning full deck + flanks!), 6 Ribbed Dark-Navy Octagonal Patio Umbrellas & Clustered Multi-Stemmed Tropical Fan Palms (100% collision-free!)
  {
    const paverC = document.createElement('canvas');
    paverC.width = paverC.height = 512;
    const pCtx = paverC.getContext('2d');
    pCtx.fillStyle = '#7e786e';
    pCtx.fillRect(0, 0, 512, 512);
    const pShades = ['#b4aba0', '#a69d92', '#999085', '#bfb6aa', '#8f877d'];
    const pw = 64;
    const ph = 24;
    for (let row = 0; row < 28; row++) {
      for (let col = -1; col < 10; col++) {
        pCtx.save();
        pCtx.translate(col * pw + (row % 2) * (pw * 0.5), row * ph);
        pCtx.rotate((col + row) % 2 === 0 ? 0.34 : -0.34);
        pCtx.fillStyle = pShades[(row * 7 + col * 11 + 20) % pShades.length];
        pCtx.fillRect(2, 2, pw - 4, ph - 4);
        pCtx.restore();
      }
    }
    const paverTex = new THREE.CanvasTexture(paverC);
    paverTex.colorSpace = THREE.SRGBColorSpace;
    paverTex.wrapS = paverTex.wrapT = THREE.RepeatWrapping;
    paverTex.repeat.set(6, 5);
    paverTex.anisotropy = 4;
    const patioDeck = new THREE.Mesh(
      new THREE.PlaneGeometry(25.6, 21.0),
      new THREE.MeshStandardMaterial({ map: paverTex, roughness: 0.84, metalness: 0.02 })
    );
    patioDeck.rotation.x = -Math.PI / 2;
    patioDeck.position.set(0, -0.040, 5.2); // covers flanking patio decks & spectator apron cleanly beneath Reflector!
    patioDeck.receiveShadow = true;
    flowRiderGroup.add(patioDeck);

    // 6 Ribbed Dark-Navy Octagonal Patio Umbrellas (r=1.34m) placed strictly clear of left white wall (-8.45), right white wall (+11.45), bumpers (±7.78), glass (4.62) & instructor!
    const cafeWoodMat = new THREE.MeshStandardMaterial({ color: '#8f5529', roughness: 0.58 });
    const navyUmbrellaMat = new THREE.MeshStandardMaterial({ color: '#172e4d', roughness: 0.72, metalness: 0.04, side: THREE.DoubleSide });
    const umbRibMat = new THREE.MeshStandardMaterial({ color: '#0f1f36', roughness: 0.52, metalness: 0.35 });
    const chairSeatMat = new THREE.MeshStandardMaterial({ color: '#3b424c', roughness: 0.62 });
    const chairLegMat = new THREE.MeshStandardMaterial({ color: '#262b33', roughness: 0.44, metalness: 0.62 });

    const umbSpots = [
      [9.65, 2.85], [9.65, -0.35],              // Open right courtyard deck (strictly lx=8.31..10.99 — ZERO bumper/wall/instructor overlap!)
      [-5.15, 6.25], [-1.45, 6.45],             // Foreground chevron terrace left-center (strictly clear of splashGlass 4.62 & left wall -8.45!)
      [2.25, 6.45], [5.95, 6.25]                // Foreground chevron terrace right-center!
    ];
    for (const [ux, uz] of umbSpots) {
      const umbG = new THREE.Group();
      umbG.position.set(ux, -0.04, uz);
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.36, 0.07, 14), chairLegMat);
      base.position.y = 0.035;
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.038, 2.62, 10), chairLegMat);
      pole.position.y = 1.31;
      const top = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.58, 0.05, 18), cafeWoodMat);
      top.position.y = 0.74;
      const canopy = new THREE.Mesh(new THREE.ConeGeometry(1.34, 0.44, 8, 1, true), navyUmbrellaMat);
      canopy.position.y = 2.44;
      const ventCap = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.14, 8), umbRibMat);
      ventCap.position.y = 2.68;
      umbG.add(base, pole, top, canopy, ventCap);
      for (let r = 0; r < 8; r++) {
        const ra = (r / 8) * Math.PI * 2;
        const rib = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 1.38, 5), umbRibMat);
        rib.position.set(Math.cos(ra) * 0.65, 2.42, Math.sin(ra) * 0.65);
        rib.rotation.z = Math.cos(ra) * 1.24;
        rib.rotation.x = -Math.sin(ra) * 1.24;
        umbG.add(rib);
      }
      for (const sx of [-0.70, 0.70]) {
        const chG = new THREE.Group();
        chG.position.set(sx, 0, 0);
        chG.rotation.y = sx < 0 ? Math.PI / 2 : -Math.PI / 2;
        const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.20, 0.045, 14), chairSeatMat);
        seat.position.y = 0.45;
        const backRest = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.32, 12, 1, true, -Math.PI * 0.42, Math.PI * 0.84), chairSeatMat);
        backRest.position.set(0, 0.64, -0.02);
        backRest.rotation.y = Math.PI;
        for (const [lx, lz] of [[-0.15, -0.15], [0.15, -0.15], [-0.15, 0.15], [0.15, 0.15]]) {
          const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.013, 0.45, 6), chairLegMat);
          leg.position.set(lx, 0.225, lz);
          chG.add(leg);
        }
        chG.add(seat, backRest);
        umbG.add(chG);
      }
      flowRiderGroup.add(umbG);
      // Soft grounded contact AO shadow disc directly beneath patio umbrella base & chairs on weathered pavers!
      addShadow(flowRiderGroup, ux, -0.032, uz, 2.55, 2.55);
    }

    // Lush Multi-Stemmed Clustered Tropical Fan Palms (5 gracefully arching stems, 10–12 layered fronds per crown + fern understory skirt + grounded contact AO!)
    const stonePlanterMat = new THREE.MeshStandardMaterial({ color: '#6b7280', roughness: 0.82 });
    const planterRimMat = new THREE.MeshStandardMaterial({ color: '#838b96', roughness: 0.76 });
    const planterSoilMat = new THREE.MeshStandardMaterial({ color: '#3b2c1e', roughness: 0.94 });
    const fanFrondGeo = createArchedFrondGeo(0.76, 1.56, 0.46);
    const skirtFrondGeo = createArchedFrondGeo(0.42, 0.92, 0.30);
    const palmSpots = [
      [9.95, -3.55, 1.15], [10.10, 1.25, 1.08], [9.85, 5.15, 1.14],  // Clean right courtyard deck clustered tropical fan palms!
      [-6.85, 5.90, 1.08]                                             // Open front-left terrace palm (1.6m clear of left wall!)
    ];
    for (const [px, pz, sc] of palmSpots) {
      addShadow(flowRiderGroup, px, -0.032, pz, 2.10, 2.10);
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.50, 0.68, 16), stonePlanterMat);
      pot.position.set(px, 0.30, pz);
      const potRim = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.045, 8, 18), planterRimMat);
      potRim.rotation.x = Math.PI / 2;
      potRim.position.set(px, 0.64, pz);
      const soil = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.06, 14), planterSoilMat);
      soil.position.set(px, 0.62, pz);
      flowRiderGroup.add(pot, potRim, soil);
      // Lush low tropical fern understory skirt spilling around planter rim!
      for (let sf = 0; sf < 5; sf++) {
        const sfa = (sf / 5) * Math.PI * 2 + 0.3;
        const skirt = new THREE.Mesh(skirtFrondGeo, sf % 2 === 0 ? botMats.frondDeep : botMats.elephantEarLeaf);
        skirt.position.set(px + Math.cos(sfa) * 0.24, 0.66, pz + Math.sin(sfa) * 0.24);
        skirt.rotation.set(-0.42, sfa, 0.06);
        skirt.scale.setScalar(0.86 * sc);
        flowRiderGroup.add(skirt);
      }
      // 5 gently arching multi-height clustered palm stems with dense 2-tier fan-palm crowns!
      const stemSpecs = [
        [0.0, 2.75, 0.08, 0.08],
        [1.26, 2.35, 0.19, 0.18],
        [2.52, 1.95, 0.22, 0.22],
        [3.78, 1.65, 0.24, 0.24],
        [5.04, 1.38, 0.26, 0.26]
      ];
      for (let st = 0; st < stemSpecs.length; st++) {
        const [sa, baseH, rOff, lean] = stemSpecs[st];
        const stH = baseH * sc;
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.078, stH, 6), botMats.trunkMat);
        stem.position.set(px + Math.cos(sa) * rOff, 0.62 + stH * 0.5, pz + Math.sin(sa) * rOff);
        stem.rotation.set(Math.sin(sa) * lean, 0, -Math.cos(sa) * lean);
        flowRiderGroup.add(stem);
        const topX = px + Math.cos(sa) * (rOff + stH * Math.sin(lean));
        const topY = 0.62 + stH * Math.cos(lean);
        const topZ = pz + Math.sin(sa) * (rOff + stH * Math.sin(lean));
        // Outer lush drooping fan tier + inner upright crown tuft
        const frondCount = st < 2 ? 7 : 5;
        for (let f = 0; f < frondCount; f++) {
          const isInner = f >= frondCount - 2;
          const fa = (f / (isInner ? 2 : frondCount - 2)) * Math.PI * 2 + sa + (isInner ? 0.65 : 0);
          const fr = new THREE.Mesh(fanFrondGeo, f % 2 === 0 ? botMats.frondDeep : botMats.elephantEarLeaf);
          fr.position.set(topX, topY, topZ);
          fr.rotation.set(isInner ? 0.14 : -0.26 - (f % 2) * 0.15, fa, 0.06);
          fr.scale.setScalar((isInner ? 0.68 : 0.94) * sc);
          flowRiderGroup.add(fr);
        }
      }
    }
  }

  // Dynamically Posed Crouching Carving Surfer (bent knees, leaning torso, balance arms!) on Contoured Beveled Yellow/Orange Flowboard + Focused 6-Layer Frothy Whitewater Spray Plume!
  const surferGroup = new THREE.Group();
  const boardMesh = new THREE.Mesh(surfBoardGeo, new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.20, metalness: 0.08 }));
  boardMesh.position.y = 0.04;
  const boardStripe = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.068, 1.34), new THREE.MeshStandardMaterial({ color: '#f97316', roughness: 0.22 }));
  boardStripe.position.y = 0.04;
  // 6-layer billowing whitewater V-wake spray fans, arching rooster-tail & crisp board-edge froth!
  const wakeSprayL = new THREE.Mesh(new THREE.PlaneGeometry(1.90, 1.24), surferWakeMat);
  wakeSprayL.rotation.set(-0.36, 0.48, 0.28);
  wakeSprayL.position.set(-0.62, 0.42, -0.78);
  const wakeSprayR = new THREE.Mesh(new THREE.PlaneGeometry(1.82, 1.16), surferWakeMat);
  wakeSprayR.rotation.set(-0.36, -0.48, -0.28);
  wakeSprayR.position.set(0.62, 0.40, -0.78);
  const wakeRooster = new THREE.Mesh(new THREE.PlaneGeometry(1.62, 1.48), surferWakeMat);
  wakeRooster.rotation.set(-0.18, 0, 0);
  wakeRooster.position.set(0, 0.58, -1.08);
  const wakeBoardFroth = new THREE.Mesh(new THREE.PlaneGeometry(2.15, 1.48), surferFrothRingMat);
  wakeBoardFroth.rotation.set(-Math.PI / 2 + 0.12, 0, 0);
  wakeBoardFroth.position.set(0, 0.10, -0.34);
  const wakeCurlL = new THREE.Mesh(new THREE.PlaneGeometry(1.36, 0.88), surferWakeMat);
  wakeCurlL.rotation.set(-0.28, 0.88, 0.18);
  wakeCurlL.position.set(-0.82, 0.26, -0.22);
  const wakeCurlR = new THREE.Mesh(new THREE.PlaneGeometry(1.36, 0.88), surferWakeMat);
  wakeCurlR.rotation.set(-0.28, -0.88, -0.18);
  wakeCurlR.position.set(0.82, 0.26, -0.22);

  // Articulated crouching surfing figure (bent knees, wide carving stance, outstretched balance arms!)
  const surfPoseG = new THREE.Group();
  const skinSurfMat = new THREE.MeshStandardMaterial({ color: '#c68d64', roughness: 0.58 });
  const rashMat = new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.44 });
  const shortMat = new THREE.MeshStandardMaterial({ color: '#f97316', roughness: 0.52 });
  const hairMat = new THREE.MeshStandardMaterial({ color: '#1b1614', roughness: 0.66 });
  // Bent calves & angled thighs in athletic surf stance
  for (const [side, fz, kneeZ] of [[-1, -0.28, -0.16], [1, 0.30, 0.16]]) {
    const calf = new THREE.Mesh(new THREE.CapsuleGeometry(0.062, 0.32, 6, 10), skinSurfMat);
    calf.position.set(side * 0.08, 0.24, fz * 0.85);
    calf.rotation.x = side * -0.48;
    const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.078, 0.34, 6, 10), shortMat);
    thigh.position.set(side * 0.10, 0.52, kneeZ);
    thigh.rotation.x = side * 0.65;
    surfPoseG.add(calf, thigh);
  }
  const hips = new THREE.Mesh(new THREE.CapsuleGeometry(0.125, 0.16, 6, 10), shortMat);
  hips.rotation.x = Math.PI / 2;
  hips.position.set(0, 0.64, 0.0);
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.145, 0.34, 8, 12), rashMat);
  torso.position.set(0.06, 0.92, -0.02);
  torso.rotation.set(0.18, 0, -0.28);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.125, 12, 10), skinSurfMat);
  head.position.set(0.14, 1.24, 0.02);
  const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.132, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.62), hairMat);
  hairCap.position.set(0.13, 1.26, 0.01);
  // Outstretched balance arms leaning into the wave carve!
  const armL = new THREE.Mesh(new THREE.CapsuleGeometry(0.048, 0.44, 6, 8), rashMat);
  armL.position.set(0.02, 1.02, -0.34);
  armL.rotation.set(1.12, 0, 0.35);
  const armR = new THREE.Mesh(new THREE.CapsuleGeometry(0.048, 0.44, 6, 8), rashMat);
  armR.position.set(0.18, 1.08, 0.34);
  armR.rotation.set(-1.05, 0, -0.45);
  surfPoseG.add(hips, torso, head, hairCap, armL, armR);
  surfPoseG.rotation.y = Math.PI * 0.46;
  surferGroup.add(boardMesh, boardStripe, wakeSprayL, wakeSprayR, wakeRooster, wakeBoardFroth, wakeCurlL, wakeCurlR, surfPoseG);
  flowRiderGroup.add(surferGroup);

  let surfTrickTimer = 0;
  function triggerSurfTrick() {
    surfTrickTimer = 2.6;
  }

  interactables.push({
    id: 'flowrider-deck',
    position: new THREE.Vector3(-170.0, 1.2, 0),
    radius: 10.0,
    priority: 4,
    prompt: '[E] Trigger LG601 FlowRider® 360 Aerial Surf Stunt (+200 UPoints)',
    actionType: 'flowrider-trick',
    stampId: 'spawn-flowrider'
  });

  // B. F603A District K Rollerwa Neon Roller-Skating Rink (1F, x=-174.5, y=12, z=0)
  //    Glossy dark-indigo reflective rink floor, vivid HDR magenta & cyan perimeter LEDs, crisp cyan ceiling halo,
  //    illuminated neon DJ booth island with twin turntables & glowing animated front EQ bars, and multi-part Skate Rental counter with 24 pairs of lined roller skates!
  const rollerwaGroup = new THREE.Group();
  rollerwaGroup.position.set(-174.5, 12.02, 0);
  root.add(rollerwaGroup);

  // Deep glossy dark-indigo rink floor texture with concentric neon-track lane accents
  const rinkCanvas = document.createElement('canvas');
  rinkCanvas.width = rinkCanvas.height = 512;
  const rCtx = rinkCanvas.getContext('2d');
  const rGrad = rCtx.createRadialGradient(256, 256, 36, 256, 256, 256);
  rGrad.addColorStop(0.0, '#10183c');
  rGrad.addColorStop(0.55, '#0c1230');
  rGrad.addColorStop(0.88, '#080c24');
  rGrad.addColorStop(1.0, '#0f1638');
  rCtx.fillStyle = rGrad;
  rCtx.fillRect(0, 0, 512, 512);
  rCtx.strokeStyle = 'rgba(0, 229, 255, 0.36)';
  rCtx.lineWidth = 4;
  rCtx.beginPath();
  rCtx.arc(256, 256, 178, 0, Math.PI * 2);
  rCtx.stroke();
  rCtx.strokeStyle = 'rgba(236, 72, 153, 0.40)';
  rCtx.lineWidth = 3;
  rCtx.beginPath();
  rCtx.arc(256, 256, 236, 0, Math.PI * 2);
  rCtx.stroke();
  const rinkFloorTex = new THREE.CanvasTexture(rinkCanvas);
  rinkFloorTex.colorSpace = THREE.SRGBColorSpace;

  const rinkFloor = new THREE.Mesh(
    new THREE.CylinderGeometry(6.8, 6.8, 0.08, 48),
    new THREE.MeshPhysicalMaterial({
      map: rinkFloorTex,
      color: '#0c1230',
      roughness: 0.08,
      metalness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      envMapIntensity: 1.45
    })
  );
  rinkFloor.scale.set(0.75, 1, 1.65);
  rinkFloor.position.y = 0.04;
  rinkFloor.receiveShadow = true;

  // Vivid HDR Magenta & Cyan Perimeter LED Strips (toneMapped: false) + Acrylic Rink Barrier + Brushed Chrome Stanchions!
  const rwMagentaNeon = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.55, 0.32, 1.55), toneMapped: false });
  const rwCyanNeon = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.26, 2.25, 2.95), toneMapped: false });
  const chromeRodMat = new THREE.MeshStandardMaterial({ color: '#d8e2ec', metalness: 0.88, roughness: 0.20, envMapIntensity: 1.35 });

  const rinkWall = new THREE.Mesh(
    new THREE.CylinderGeometry(6.85, 6.85, 1.05, 48, 1, true),
    new THREE.MeshPhysicalMaterial({ color: '#f472b6', transparent: true, opacity: 0.22, roughness: 0.06, clearcoat: 1.0, side: THREE.DoubleSide, depthWrite: false })
  );
  rinkWall.scale.set(0.75, 1, 1.65);
  rinkWall.position.y = 0.56;

  const rinkBaseLed = new THREE.Mesh(new THREE.TorusGeometry(6.86, 0.065, 8, 64), rwCyanNeon);
  rinkBaseLed.rotation.x = Math.PI / 2;
  rinkBaseLed.scale.set(0.75, 1.65, 1);
  rinkBaseLed.position.y = 0.11;

  const rinkMidLed = new THREE.Mesh(new THREE.TorusGeometry(6.86, 0.042, 8, 64), rwCyanNeon);
  rinkMidLed.rotation.x = Math.PI / 2;
  rinkMidLed.scale.set(0.75, 1.65, 1);
  rinkMidLed.position.y = 0.58;

  const rinkNeon = new THREE.Mesh(new THREE.TorusGeometry(6.85, 0.088, 10, 64), rwMagentaNeon);
  rinkNeon.rotation.x = Math.PI / 2;
  rinkNeon.scale.set(0.75, 1.65, 1);
  rinkNeon.position.y = 1.08;

  for (let p = 0; p < 16; p++) {
    const pa = (p / 16) * Math.PI * 2;
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.036, 1.08, 8), chromeRodMat);
    post.position.set(Math.cos(pa) * 6.85 * 0.75, 0.54, Math.sin(pa) * 6.85 * 1.65);
    rollerwaGroup.add(post);
  }

  // Crisp Glowing Cyan & Magenta Overhead Circular Halo Rings lowered by 0.55m (strictly <= 4.95 -> ZERO bleed into 2F PJPAC floor!)
  const rinkCeilingHalo = new THREE.Mesh(new THREE.TorusGeometry(6.85, 0.105, 12, 72), rwCyanNeon);
  rinkCeilingHalo.rotation.x = Math.PI / 2;
  rinkCeilingHalo.scale.set(0.75, 1.65, 1);
  rinkCeilingHalo.position.y = 4.10;

  const rinkInnerHalo = new THREE.Mesh(new THREE.TorusGeometry(5.65, 0.062, 10, 64), rwMagentaNeon);
  rinkInnerHalo.rotation.x = Math.PI / 2;
  rinkInnerHalo.scale.set(0.72, 1.56, 1);
  rinkInnerHalo.position.y = 3.99;

  for (let r = 0; r < 8; r++) {
    const ra = (r / 8) * Math.PI * 2;
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.78, 8), chromeRodMat);
    rod.position.set(Math.cos(ra) * 6.85 * 0.75, 4.49, Math.sin(ra) * 6.85 * 1.65);
    const flange = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.10, 0.05, 8), chromeRodMat);
    flange.position.set(Math.cos(ra) * 6.85 * 0.75, 4.88, Math.sin(ra) * 6.85 * 1.65);
    rollerwaGroup.add(rod, flange);
  }

  // Localized neon club glow pool kept strictly within 1F envelope (ZERO bleed up into 2F PJPAC!)
  const rwClubGlow = new THREE.PointLight('#d946ef', 10, 12, 1.65);
  rwClubGlow.position.set(0, 3.10, 0);
  const rwCyanFill = new THREE.PointLight('#38bdf8', 8, 12, 1.65);
  rwCyanFill.position.set(4.5, 2.75, -3.5);
  rollerwaGroup.add(rwClubGlow, rwCyanFill);

  // Detailed Multi-Part RollerWa Skate Rental Counter tucked cleanly inside rink (x=1.8 < 5.25 backwall so ZERO bleed into POV-07 vestibule!)
  const rentalGroup = new THREE.Group();
  rentalGroup.position.set(1.8, 0, -7.8);
  const rentalBodyMat = new THREE.MeshStandardMaterial({ color: '#11163a', roughness: 0.36, metalness: 0.25 });
  const cubbyRecessMat = new THREE.MeshStandardMaterial({ color: '#0c102b', roughness: 0.45, metalness: 0.18 });
  const rentalQuartzMat = new THREE.MeshStandardMaterial({ color: '#e2e8f0', roughness: 0.22, metalness: 0.12 });
  const rentalDesk = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.98, 3.45), rentalBodyMat);
  rentalDesk.position.set(0, 0.49, 0);
  const rentalTop = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.08, 3.58), rentalQuartzMat);
  rentalTop.position.set(0, 1.02, 0);
  const rentalToeLed = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.055, 3.48), rwMagentaNeon);
  rentalToeLed.position.set(0, 0.04, 0);
  const rentalLipLed = new THREE.Mesh(new THREE.BoxGeometry(1.14, 0.036, 3.52), rwCyanNeon);
  rentalLipLed.position.set(0, 0.96, 0);
  const rentalSign = new THREE.Mesh(
    new THREE.PlaneGeometry(2.85, 0.62),
    new THREE.MeshBasicMaterial({ map: createSignBoardTexture('ROLLERWA SKATE RENTAL', 'F603A • QUADS & SAFETY GEAR', '#0c1230', '#ffffff', '#f472b6') })
  );
  rentalSign.rotation.y = Math.PI / 2;
  rentalSign.position.set(0.54, 0.54, 0);
  // Countertop POS touchscreen + skate-size gauge mat
  const rwPos = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.34, 0.44), steelDarkMat);
  rwPos.position.set(0.10, 1.24, -0.85);
  rwPos.rotation.z = -0.22;
  const rwPosScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.38, 0.26), rwCyanNeon);
  rwPosScreen.rotation.y = Math.PI / 2;
  rwPosScreen.position.set(0.18, 1.25, -0.85);

  // Dark-Indigo Recessed 3D Lit Skate Cubbies Cabinet (ZERO solid pink backwall!)
  const cubbyBack = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.28, 3.40), cubbyRecessMat);
  cubbyBack.position.set(-1.45, 1.14, 0);
  const cubbyTopFrame = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.12, 3.46), rentalBodyMat);
  cubbyTopFrame.position.set(-1.28, 2.26, 0);
  const cubbyBotFrame = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.36, 3.46), rentalBodyMat);
  cubbyBotFrame.position.set(-1.28, 0.18, 0);
  // Slim outer neon trim strips ONLY around perimeter frame (not a solid pink rectangle!)
  const trimTop = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.042, 3.42), rwMagentaNeon);
  trimTop.position.set(-1.04, 2.27, 0);
  const trimBot = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.042, 3.42), rwCyanNeon);
  trimBot.position.set(-1.04, 0.34, 0);
  rentalGroup.add(rentalDesk, rentalTop, rentalToeLed, rentalLipLed, rentalSign, rwPos, rwPosScreen, cubbyBack, cubbyTopFrame, cubbyBotFrame, trimTop, trimBot);

  for (const sideZ of [-1.68, -1.06, -0.53, 0.0, 0.53, 1.06, 1.68]) {
    const isOuter = Math.abs(sideZ) > 1.6;
    const div = new THREE.Mesh(new THREE.BoxGeometry(0.44, 1.94, isOuter ? 0.10 : 0.045), rentalBodyMat);
    div.position.set(-1.26, 1.32, sideZ);
    rentalGroup.add(div);
    if (isOuter) {
      const edgeTrim = new THREE.Mesh(new THREE.BoxGeometry(0.036, 1.92, 0.036), rwMagentaNeon);
      edgeTrim.position.set(-1.04, 1.32, sideZ);
      rentalGroup.add(edgeTrim);
    }
  }

  const cubbyUnderGlowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.32, 1.35, 1.85) });
  for (let sh = 0; sh < 4; sh++) {
    const sy = 0.42 + sh * 0.46;
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.04, 3.28), rentalQuartzMat);
    shelf.position.set(-1.26, sy, 0);
    const shelfLed = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.022, 3.24), cubbyUnderGlowMat);
    shelfLed.position.set(-1.40, sy + 0.39, 0);
    rentalGroup.add(shelf, shelfLed);
  }
  const skateCols = ['#f472b6', '#38bdf8', '#facc15', '#c084fc', '#f8fafc', '#fb7185'];
  const skateBootMats = skateCols.map(
    (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.28, metalness: 0.12 })
  );
  const skateBootGeo = new THREE.BoxGeometry(0.22, 0.16, 0.10);
  const skateCuffGeo = new THREE.BoxGeometry(0.11, 0.14, 0.095);
  const skateWheelGeo = new THREE.CylinderGeometry(0.028, 0.028, 0.12, 8);
  skateWheelGeo.rotateX(Math.PI / 2);
  const wheelNeonMat = new THREE.MeshBasicMaterial({ color: '#38bdf8' });
  for (let sh = 0; sh < 4; sh++) {
    const sy = 0.48 + sh * 0.46;
    for (let col = 0; col < 6; col++) {
      const sz = -1.32 + col * 0.52;
      const bootMat = skateBootMats[(sh * 3 + col) % skateBootMats.length];
      for (const pairOff of [-0.075, 0.075]) {
        const boot = new THREE.Mesh(skateBootGeo, bootMat);
        boot.position.set(-1.22, sy + 0.08, sz + pairOff);
        const cuff = new THREE.Mesh(skateCuffGeo, bootMat);
        cuff.position.set(-1.28, sy + 0.19, sz + pairOff);
        const w1 = new THREE.Mesh(skateWheelGeo, wheelNeonMat);
        w1.position.set(-1.16, sy + 0.01, sz + pairOff);
        const w2 = new THREE.Mesh(skateWheelGeo, wheelNeonMat);
        w2.position.set(-1.28, sy + 0.01, sz + pairOff);
        rentalGroup.add(boot, cuff, w1, w2);
      }
    }
  }
  const rentalStaff = createArticulatedPerson({ shirt: '#ec4899', pants: '#0f172a' });
  rentalStaff.position.set(-0.62, 0, -0.35);
  rentalStaff.rotation.y = Math.PI / 2;
  rentalGroup.add(rentalStaff);

  rollerwaGroup.add(rentalGroup);

  // Illuminated Neon DJ Booth Island Centerpiece with Twin Turntables, Club Mixer, DJ & Glowing Animated Front EQ Bars!
  const djIsland = new THREE.Group();
  djIsland.position.set(0, 0.08, 0);
  const djDarkMat = new THREE.MeshStandardMaterial({ color: '#0d1021', roughness: 0.22, metalness: 0.65, envMapIntensity: 1.35 });
  const djPlinth = new THREE.Mesh(new THREE.CylinderGeometry(1.78, 1.92, 0.16, 16), djDarkMat);
  djPlinth.position.y = 0.08;
  const djPlinthLed = new THREE.Mesh(new THREE.TorusGeometry(1.86, 0.042, 8, 32), rwCyanNeon);
  djPlinthLed.rotation.x = Math.PI / 2;
  djPlinthLed.position.y = 0.16;

  // Sculpted angular DJ console desk facing East (+X toward 1F-01 camera!)
  const djDeskMain = new THREE.Mesh(new THREE.BoxGeometry(1.06, 1.06, 2.24), djDarkMat);
  djDeskMain.position.set(0.24, 0.69, 0);
  const djDeskTop = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.07, 2.34), new THREE.MeshStandardMaterial({ color: '#1e1b4b', roughness: 0.16, metalness: 0.52 }));
  djDeskTop.position.set(0.24, 1.24, 0);
  const djFrontTrimTop = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 2.28), rwMagentaNeon);
  djFrontTrimTop.position.set(0.79, 1.20, 0);
  const djFrontTrimBot = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 2.28), rwCyanNeon);
  djFrontTrimBot.position.set(0.79, 0.22, 0);

  // Overhead neon DJ marquee hoop arching cleanly above the turntables
  const djArch = new THREE.Mesh(new THREE.TorusGeometry(1.26, 0.048, 8, 32, Math.PI), rwMagentaNeon);
  djArch.rotation.y = Math.PI / 2;
  djArch.position.set(0.24, 1.22, 0);
  const djSign = new THREE.Mesh(
    new THREE.PlaneGeometry(1.65, 0.34),
    new THREE.MeshBasicMaterial({ map: createSignBoardTexture('DJ • ROLLERWA', 'K-POP NEON MIX', '#0f0a2c', '#ffffff', '#ec4899') })
  );
  djSign.rotation.y = Math.PI / 2;
  djSign.position.set(0.78, 1.05, 0);

  // Twin Detailed DJ Turntables + Central 4-Channel Club Mixer + Twin Studio Monitor Speakers on Console Top!
  const ttPlatterMat = new THREE.MeshStandardMaterial({ color: '#dbe4ee', roughness: 0.18, metalness: 0.90 });
  const ttVinylMat = new THREE.MeshStandardMaterial({ color: '#09090b', roughness: 0.26, metalness: 0.35 });
  for (const tz of [-0.62, 0.62]) {
    const ttBase = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.06, 0.50), steelDarkMat);
    ttBase.position.set(0.26, 1.30, tz);
    const ttVinyl = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.025, 20), ttVinylMat);
    ttVinyl.position.set(0.26, 1.345, tz);
    const ttRing = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.012, 6, 24), rwCyanNeon);
    ttRing.rotation.x = Math.PI / 2;
    ttRing.position.set(0.26, 1.35, tz);
    const ttLabel = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.03, 12), rwMagentaNeon);
    ttLabel.position.set(0.26, 1.35, tz);
    const toneArm = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.22, 6), ttPlatterMat);
    toneArm.rotation.x = Math.PI * 0.42;
    toneArm.position.set(0.12, 1.38, tz + 0.14);
    const speaker = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.46, 0.30), djDarkMat);
    speaker.position.set(0.20, 1.50, tz * 1.65);
    const woofer = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.015, 6, 16), tz < 0 ? rwCyanNeon : rwMagentaNeon);
    woofer.rotation.y = Math.PI / 2;
    woofer.position.set(0.37, 1.46, tz * 1.65);
    djIsland.add(ttBase, ttVinyl, ttRing, ttLabel, toneArm, speaker, woofer);
  }
  const mixer = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.07, 0.48), steelDarkMat);
  mixer.position.set(0.26, 1.305, 0);
  const mixerGlow = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.38), rwCyanNeon);
  mixerGlow.rotation.x = -Math.PI / 2;
  mixerGlow.position.set(0.26, 1.345, 0);

  // Glowing Front Animated Neon Equalizer Bars (12 spectrum bands facing +X toward 1F-01!)
  const djEqGroup = new THREE.Group();
  djEqGroup.position.set(0.80, 0.28, 0);
  const djEqBars = [];
  const eqPalette = [
    new THREE.Color(0.24, 2.25, 2.95),
    new THREE.Color(0.55, 1.65, 2.85),
    new THREE.Color(1.65, 0.48, 2.55),
    new THREE.Color(2.55, 0.32, 1.55),
    new THREE.Color(2.55, 1.45, 0.28)
  ];
  const eqMats = eqPalette.map((c) => new THREE.MeshBasicMaterial({ color: c, toneMapped: false }));
  for (let b = 0; b < 12; b++) {
    const bz = -0.94 + (b / 11) * 1.88;
    const baseH = 0.36 + (Math.sin(b * 0.9) * 0.5 + 0.5) * 0.30;
    const eqMat = eqMats[b % eqMats.length];
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.62, 0.105), eqMat);
    bar.position.set(0, 0.31, bz);
    djEqGroup.add(bar);
    djEqBars.push({ mesh: bar, phase: b * 0.72, baseH });
  }
  const djPerson = createArticulatedPerson({ shirt: '#a855f7', pants: '#0f172a' });
  djPerson.position.set(-0.46, 0.16, 0);
  djPerson.rotation.y = Math.PI / 2;

  djIsland.add(djPlinth, djPlinthLed, djDeskMain, djDeskTop, djFrontTrimTop, djFrontTrimBot, djArch, djSign, mixer, mixerGlow, djEqGroup, djPerson);
  rollerwaGroup.add(rinkFloor, rinkWall, rinkBaseLed, rinkMidLed, rinkNeon, rinkCeilingHalo, rinkInnerHalo, djIsland);

  // ICONIC F603A ROLLERWA RECESSED DARK SLATE-GREY VESTIBULE, FORWARD 3D WHITE SCRIPT NEON, RICH AMBER SKATE EMBLEM, SLIM LEFT KIOSKS & CRISP STANCHIONS (POV-07!)
  {
    const vestG = new THREE.Group();
    // Looking West (-X) from POV-07 (x=-160.8 -> x_local=+13.7): Screen-LEFT = +Z (South), Screen-RIGHT = -Z (North)!
    const slateWallMat = new THREE.MeshStandardMaterial({ color: '#454c56', roughness: 0.78, metalness: 0.08 });
    const slateCeilingMat = new THREE.MeshStandardMaterial({ color: '#1e2229', roughness: 0.84, metalness: 0.12 });
    const slateBaseMat = new THREE.MeshStandardMaterial({ color: '#171b22', roughness: 0.48, metalness: 0.34 });
    const navyWallMat = new THREE.MeshStandardMaterial({ color: '#0c367c', roughness: 0.52, metalness: 0.08 });
    const outerPortalMat = new THREE.MeshStandardMaterial({ color: '#e0e4ea', roughness: 0.42, metalness: 0.05 });
    const kioskWhiteMat = new THREE.MeshStandardMaterial({ color: '#e6e9ef', roughness: 0.24, metalness: 0.06, envMapIntensity: 0.95 });
    const redBeltMat = new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.42, metalness: 0.06 });
    const downlightMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.52, 1.42, 1.24), toneMapped: false });

    // Procedural Mottled Polished-Concrete Vestibule Floor Texture w/ subtle trowel variation & specular roughness map (replaces flat grey slab!)
    const { vestFloorMap, vestFloorRough } = (() => {
      const c = document.createElement('canvas');
      c.width = c.height = 512;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#3b414a';
      ctx.fillRect(0, 0, 512, 512);
      // Soft concrete trowel mottling & aggregate variation
      for (let i = 0; i < 320; i++) {
        const mx = (i * 113 + (i % 19) * 29) % 512;
        const my = (i * 179 + (i % 13) * 37) % 512;
        const mr = 14 + (i % 7) * 9;
        const g = ctx.createRadialGradient(mx, my, 2, mx, my, mr);
        const light = i % 2 === 0;
        g.addColorStop(0, light ? 'rgba(92, 102, 116, 0.14)' : 'rgba(26, 30, 38, 0.16)');
        g.addColorStop(1, 'rgba(59, 65, 74, 0.0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(mx, my, mr, 0, Math.PI * 2);
        ctx.fill();
      }
      // Subtle architectural concrete expansion joints
      ctx.strokeStyle = 'rgba(22, 26, 32, 0.34)';
      ctx.lineWidth = 2;
      for (let k = 128; k < 512; k += 128) {
        ctx.beginPath(); ctx.moveTo(k, 0); ctx.lineTo(k, 512); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, k); ctx.lineTo(512, k); ctx.stroke();
      }
      // Fine mineral aggregate specks
      for (let s = 0; s < 1400; s++) {
        const sx = (s * 73) % 512;
        const sy = (s * 149) % 512;
        ctx.fillStyle = s % 3 === 0 ? 'rgba(130,140,154,0.12)' : 'rgba(20,24,30,0.14)';
        ctx.fillRect(sx, sy, 2, 2);
      }
      const mapTex = new THREE.CanvasTexture(c);
      mapTex.colorSpace = THREE.SRGBColorSpace;
      mapTex.wrapS = mapTex.wrapT = THREE.RepeatWrapping;
      mapTex.repeat.set(2, 4);
      mapTex.anisotropy = 4;

      const rc = document.createElement('canvas');
      rc.width = rc.height = 256;
      const rCtx = rc.getContext('2d');
      rCtx.fillStyle = '#787878';
      rCtx.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 160; i++) {
        const rx = (i * 83) % 256;
        const ry = (i * 131) % 256;
        const rr = 10 + (i % 5) * 7;
        const rg = rCtx.createRadialGradient(rx, ry, 2, rx, ry, rr);
        rg.addColorStop(0, i % 2 === 0 ? 'rgba(65,65,65,0.28)' : 'rgba(155,155,155,0.24)');
        rg.addColorStop(1, 'rgba(120,120,120,0)');
        rCtx.fillStyle = rg;
        rCtx.beginPath();
        rCtx.arc(rx, ry, rr, 0, Math.PI * 2);
        rCtx.fill();
      }
      const roughTex = new THREE.CanvasTexture(rc);
      roughTex.wrapS = roughTex.wrapT = THREE.RepeatWrapping;
      roughTex.repeat.set(2, 4);
      return { vestFloorMap: mapTex, vestFloorRough: roughTex };
    })();
    const vestFloorMat = new THREE.MeshStandardMaterial({
      color: '#cfd6e0',
      map: vestFloorMap,
      roughnessMap: vestFloorRough,
      roughness: 0.44,
      metalness: 0.08,
      envMapIntensity: 0.72
    });

    // Soft radial contact-AO disc & wall-skirting shadow strip helper (grounds all stanchions, kiosks, tables, stands & walls cleanly on concrete!)
    const rwAoTex = (() => {
      const c = document.createElement('canvas');
      c.width = c.height = 128;
      const ctx = c.getContext('2d');
      const g = ctx.createRadialGradient(64, 64, 8, 64, 64, 62);
      g.addColorStop(0.0, 'rgba(6, 9, 14, 0.56)');
      g.addColorStop(0.55, 'rgba(6, 9, 14, 0.24)');
      g.addColorStop(1.0, 'rgba(6, 9, 14, 0.0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 128, 128);
      return new THREE.CanvasTexture(c);
    })();
    const rwAoMat = new THREE.MeshBasicMaterial({ map: rwAoTex, transparent: true, depthWrite: false, opacity: 0.92 });
    const addVestAo = (ax, az, rx, rz = rx) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(rx, rz), rwAoMat);
      m.rotation.x = -Math.PI / 2;
      m.position.set(ax, 0.011, az);
      m.renderOrder = 5;
      vestG.add(m);
    };

    // Mottled polished-concrete recessed vestibule floor pad (stepped cleanly at z=-5.05 so North z < -5.25 stays <= x_local 9.04 / worldX -165.46!)
    const vestFloor = new THREE.Mesh(new THREE.PlaneGeometry(4.68, 10.50), vestFloorMat);
    vestFloor.rotation.x = -Math.PI / 2;
    vestFloor.position.set(7.52, 0.008, 0.24);
    vestFloor.renderOrder = 4;
    vestFloor.receiveShadow = true;
    const vestFloorNorth = new THREE.Mesh(new THREE.PlaneGeometry(3.88, 0.52), vestFloorMat);
    vestFloorNorth.rotation.x = -Math.PI / 2;
    vestFloorNorth.position.set(7.10, 0.008, -5.22);
    vestFloorNorth.renderOrder = 4;
    vestG.add(vestFloor, vestFloorNorth);
    // Soft wall-to-floor perimeter AO strips along back slate wall & flanking cobalt-navy walls
    addVestAo(5.58, 0.0, 0.72, 11.0);
    addVestAo(7.52, 5.18, 4.6, 0.65);
    addVestAo(7.10, -5.18, 3.8, 0.65);

    // Recessed dark architectural ceiling plenum stepped cleanly inside recessed North corner (x_local <= 9.04 for z < -5.05!)
    const vestCeiling = new THREE.Mesh(new THREE.BoxGeometry(4.58, 0.16, 10.50), slateCeilingMat);
    vestCeiling.position.set(7.46, 4.64, 0.28);
    const vestCeilingNorth = new THREE.Mesh(new THREE.BoxGeometry(3.86, 0.16, 0.58), slateCeilingMat);
    vestCeilingNorth.position.set(7.10, 4.64, -5.22);
    vestG.add(vestCeiling, vestCeilingNorth);
    for (const tz of [-3.6, -1.2, 1.2, 3.6]) {
      const trussBar = new THREE.Mesh(new THREE.BoxGeometry(4.25, 0.12, 0.08), slateBaseMat);
      trussBar.position.set(7.36, 4.50, tz);
      vestG.add(trussBar);
    }
    for (const tx of [6.35, 8.85]) {
      const track = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, 10.6), slateBaseMat);
      track.position.set(tx, 4.46, 0);
      vestG.add(track);
      for (const tz of [-3.8, -1.3, 1.3, 3.8]) {
        const can = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 0.14, 12), slateBaseMat);
        can.position.set(tx, 4.44, tz);
        const bulb = new THREE.Mesh(new THREE.CircleGeometry(0.07, 10), downlightMat);
        bulb.rotation.x = Math.PI / 2;
        bulb.position.set(tx, 4.365, tz);
        vestG.add(can, bulb);
      }
    }

    // SOLID 100%-CLOSED Matte Dark Slate-Grey Back Wall spanning FULL width z=-5.55..+5.55 (meets left & right navy walls cleanly at 90° — ZERO MINI GOLF leak!)
    const slateMainBack = new THREE.Mesh(new THREE.BoxGeometry(0.28, 4.66, 11.2), slateWallMat);
    slateMainBack.position.set(5.25, 2.33, 0.0);
    const slateBaseboard = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.18, 11.2), slateBaseMat);
    slateBaseboard.position.set(5.27, 0.09, 0.0);
    vestG.add(slateMainBack, slateBaseboard);

    // Deep Cobalt-Navy Recessed LEFT (+Z) & RIGHT (-Z) Return Walls closing BOTH sides solidly!
    // North (-Z) outer corner cleanly recessed back to x_local=9.05 (worldX=-165.45, 1:1 w/ 1f-rollerwa-vest-n collider!) so TR-04 RollerWa->GameOn sightline stays wide open while POV-07 interior stays 100% untouched!
    const navyLeftWall = new THREE.Mesh(new THREE.BoxGeometry(4.68, 4.66, 0.24), navyWallMat);
    navyLeftWall.position.set(7.52, 2.33, 5.45);
    const navyLeftBase = new THREE.Mesh(new THREE.BoxGeometry(4.68, 0.16, 0.28), slateBaseMat);
    navyLeftBase.position.set(7.52, 0.08, 5.43);
    const navyRightWall = new THREE.Mesh(new THREE.BoxGeometry(3.88, 4.66, 0.24), navyWallMat);
    navyRightWall.position.set(7.12, 2.33, -5.45);
    const navyRightBase = new THREE.Mesh(new THREE.BoxGeometry(3.88, 0.16, 0.28), slateBaseMat);
    navyRightBase.position.set(7.12, 0.08, -5.43);
    // Sleek dark-navy satin aluminum exterior portal piers & recessed soffit header (ZERO protruding beige/oak corner in TR-04!)
    const rwExtAlumMat = new THREE.MeshStandardMaterial({ color: '#1e273b', roughness: 0.28, metalness: 0.56, envMapIntensity: 1.08 });
    const rwExtChromeMat = new THREE.MeshStandardMaterial({ color: '#cfd7e2', roughness: 0.22, metalness: 0.86, envMapIntensity: 1.35 });
    const outerPierL = new THREE.Mesh(new THREE.BoxGeometry(0.32, 4.70, 0.52), rwExtAlumMat);
    outerPierL.position.set(9.72, 2.35, 5.58);
    const outerPierR = new THREE.Mesh(new THREE.BoxGeometry(0.30, 4.70, 0.48), rwExtAlumMat);
    outerPierR.position.set(8.90, 2.35, -5.56);
    const outerSoffitTrim = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.34, 10.0), rwExtAlumMat);
    outerSoffitTrim.position.set(9.62, 4.54, 0.78);
    vestG.add(navyLeftWall, navyLeftBase, navyRightWall, navyRightBase, outerPierL, outerPierR, outerSoffitTrim);

    // 360° COHESIVE DISTRICT-K EXTERIOR ARCHITECTURAL CLADDING ON ROLLERWA (sleek dark-navy satin aluminum + recessed brushed-chrome vertical reveals + framed lightbox — ZERO chunky orange oak slats!)
    const rwExtPlasterMat = new THREE.MeshStandardMaterial({ color: '#eceae4', roughness: 0.42, metalness: 0.04, envMapIntensity: 0.65 });
    const rwExtWindowMat = new THREE.MeshStandardMaterial({ color: '#c8e4f6', transparent: true, opacity: 0.24, roughness: 0.08, metalness: 0.25, side: THREE.DoubleSide, depthWrite: false });
    const rwExtSignTex = createSignBoardTexture('ROLLERWA SKATING RINK', 'F603A • KOREA’S #1 NEON ROLLER RINK', '#141b2e', '#f8fafc', '#ec4899', 768, 240);
    const rwExtSignMat = new THREE.MeshStandardMaterial({ map: rwExtSignTex, emissive: '#3b1c5a', emissiveMap: rwExtSignTex, emissiveIntensity: 0.22, roughness: 0.34 });
    // Solid roof cap stepped strictly inside recessed North corner (x_local <= 9.04 for z < -5.05 -> worldX <= -165.46!)
    const rwExtRoofCap = new THREE.Mesh(new THREE.BoxGeometry(4.68, 0.08, 10.50), rwExtPlasterMat);
    rwExtRoofCap.position.set(7.48, 4.74, 0.34);
    const rwExtRoofCapNorth = new THREE.Mesh(new THREE.BoxGeometry(3.88, 0.08, 0.72), rwExtPlasterMat);
    rwExtRoofCapNorth.position.set(7.10, 4.74, -5.24);
    vestG.add(rwExtRoofCap, rwExtRoofCapNorth);
    for (const zSign of [-1, 1]) {
      const isNorth = zSign < 0;
      const sideW = isNorth ? 3.88 : 4.68; // North: x_local 5.16..9.04 (worldX -169.34..-165.46); South: 5.16..9.84 (worldX -169.34..-164.66)
      const sideCx = 5.16 + sideW * 0.5;
      // Finished outer dark-navy satin aluminum panel wall + charcoal base + brushed-chrome cornice + subtle chrome vertical reveals!
      const extSideWall = new THREE.Mesh(new THREE.BoxGeometry(sideW, 4.70, 0.16), rwExtAlumMat);
      extSideWall.position.set(sideCx, 2.35, zSign * 5.62);
      const extSideBase = new THREE.Mesh(new THREE.BoxGeometry(sideW + 0.04, 0.20, 0.20), slateBaseMat);
      extSideBase.position.set(sideCx, 0.10, zSign * 5.64);
      const extSideCornice = new THREE.Mesh(new THREE.BoxGeometry(sideW + 0.04, 0.18, 0.20), rwExtChromeMat);
      extSideCornice.position.set(sideCx, 4.61, zSign * 5.64);
      const extAccentLine = new THREE.Mesh(new THREE.BoxGeometry(sideW - 0.16, 0.036, 0.036), zSign < 0 ? rwCyanNeon : rwMagentaNeon);
      extAccentLine.position.set(sideCx, 4.44, zSign * 5.72);
      // Framed RollerWa exterior wayfinding lightbox centered cleanly on recessed dark-navy facade
      const extSignFrame = new THREE.Mesh(new THREE.BoxGeometry(2.44, 0.84, 0.07), rwExtChromeMat);
      extSignFrame.position.set(sideCx, 2.58, zSign * 5.72);
      const extSignFace = new THREE.Mesh(new THREE.PlaneGeometry(2.32, 0.74), rwExtSignMat);
      extSignFace.rotation.y = zSign > 0 ? 0 : Math.PI;
      extSignFace.position.set(sideCx, 2.58, zSign * 5.76);
      vestG.add(extSideWall, extSideBase, extSideCornice, extAccentLine, extSignFrame, extSignFace);
      const maxRevealX = isNorth ? 8.85 : 9.65;
      for (let ox = 5.55; ox <= maxRevealX; ox += 0.82) {
        const rev = new THREE.Mesh(new THREE.BoxGeometry(0.028, 4.30, 0.024), rwExtChromeMat);
        rev.position.set(ox, 2.35, zSign * 5.71);
        vestG.add(rev);
      }
      // Finished glazed rink-viewing gallery wall enclosing West rink flanks cleanly (x_local=-5.2..+5.18 at z=±11.45 -> players walking 1F peek into the glowing roller rink!)
      const rinkKneeWall = new THREE.Mesh(new THREE.BoxGeometry(10.6, 1.02, 0.22), rwExtPlasterMat);
      rinkKneeWall.position.set(0.0, 0.51, zSign * 11.45);
      const rinkHeadWall = new THREE.Mesh(new THREE.BoxGeometry(10.6, 1.08, 0.22), rwExtPlasterMat);
      rinkHeadWall.position.set(0.0, 4.16, zSign * 11.45);
      const rinkViewGlass = new THREE.Mesh(new THREE.PlaneGeometry(10.4, 2.62), rwExtWindowMat);
      rinkViewGlass.position.set(0.0, 2.32, zSign * 11.45);
      const rinkReturnWall = new THREE.Mesh(new THREE.BoxGeometry(0.22, 4.70, 5.95), rwExtPlasterMat);
      rinkReturnWall.position.set(5.22, 2.35, zSign * 8.54);
      vestG.add(rinkKneeWall, rinkHeadWall, rinkViewGlass, rinkReturnWall);
    }

    // Rich Filled Backlit Golden-Amber Roller-Skate Boot + Glowing Cyan/White Halo + Vivid Electric Violet/Magenta/Cyan Disco Gobo Spots + Soft Top-Lintel Graze Cones!
    const rwWallTex = (() => {
      const c = document.createElement('canvas');
      c.width = 1024;
      c.height = 512;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#424953';
      ctx.fillRect(0, 0, 1024, 512);
      // Warm architectural downward spotlight wall-wash grazing cones cascading cleanly across upper slate wall!
      for (const gx of [128, 332, 512, 692, 896]) {
        const cone = ctx.createRadialGradient(gx, 4, 14, gx, 155, 225);
        cone.addColorStop(0.0, 'rgba(255, 244, 224, 0.34)');
        cone.addColorStop(0.45, 'rgba(225, 234, 248, 0.14)');
        cone.addColorStop(1.0, 'rgba(66, 73, 83, 0.0)');
        ctx.fillStyle = cone;
        ctx.fillRect(0, 0, 1024, 512);
      }
      // Subtle lower-wall floor bounce AO gradient for depth
      const wallBotG = ctx.createLinearGradient(0, 410, 0, 512);
      wallBotG.addColorStop(0.0, 'rgba(18, 22, 28, 0.0)');
      wallBotG.addColorStop(1.0, 'rgba(18, 22, 28, 0.36)');
      ctx.fillStyle = wallBotG;
      ctx.fillRect(0, 410, 1024, 102);
      // Crisper faceted mirror-ball violet, magenta, cyan & cobalt projected disco spots across the slate wall!
      const dots = [
        [95, 92, 22, 'rgba(236,72,153,0.72)'], [165, 162, 16, 'rgba(56,189,248,0.68)'],
        [242, 342, 20, 'rgba(168,85,247,0.74)'], [312, 118, 18, 'rgba(34,211,238,0.68)'],
        [405, 412, 16, 'rgba(244,114,182,0.68)'], [622, 108, 20, 'rgba(139,92,246,0.72)'],
        [715, 375, 22, 'rgba(56,189,248,0.68)'], [798, 138, 17, 'rgba(236,72,153,0.70)'],
        [885, 268, 20, 'rgba(168,85,247,0.70)'], [942, 115, 16, 'rgba(34,211,238,0.68)'],
        [135, 392, 17, 'rgba(139,92,246,0.66)'], [658, 228, 14, 'rgba(250,204,21,0.58)'],
        [218, 226, 13, 'rgba(56,189,248,0.62)'], [762, 294, 15, 'rgba(236,72,153,0.64)']
      ];
      for (let di = 0; di < dots.length; di++) {
        const [dx, dy, dr, col] = dots[di];
        // Soft outer disco halo
        const g = ctx.createRadialGradient(dx, dy, 2, dx, dy, dr * 1.45);
        g.addColorStop(0, col);
        g.addColorStop(0.5, col.replace(/0\.\d+/, '0.24'));
        g.addColorStop(1, 'rgba(66,73,83,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(dx, dy, dr * 1.45, 0, Math.PI * 2);
        ctx.fill();
        // Crisp faceted mirrored-tile square core
        ctx.save();
        ctx.translate(dx, dy);
        ctx.rotate((di * 0.42) % 1.5);
        ctx.fillStyle = col.replace(/0\.\d+/, '0.88');
        ctx.fillRect(-dr * 0.34, -dr * 0.28, dr * 0.68, dr * 0.56);
        ctx.restore();
      }
      // Centered Rich Filled Backlit Golden-Amber Roller-Skate Boot Emblem + Cyan/White Halo + Trailing Shooting Star!
      ctx.save();
      ctx.translate(512, 212);
      // Soft cyan-white outer backlit halo glow behind skate emblem
      const halo = ctx.createRadialGradient(0, 0, 12, 0, 0, 150);
      halo.addColorStop(0.0, 'rgba(103, 232, 249, 0.34)');
      halo.addColorStop(0.55, 'rgba(251, 191, 36, 0.16)');
      halo.addColorStop(1.0, 'rgba(66, 73, 83, 0.0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(0, 0, 150, 0, Math.PI * 2);
      ctx.fill();
      // Filled golden-amber neon boot silhouette
      ctx.shadowColor = '#f59e0b';
      ctx.shadowBlur = 28;
      const bootG = ctx.createLinearGradient(-50, -60, 56, 36);
      bootG.addColorStop(0, '#fef08a');
      bootG.addColorStop(0.45, '#f59e0b');
      bootG.addColorStop(1, '#d97706');
      ctx.fillStyle = bootG;
      ctx.strokeStyle = '#fffbeb';
      ctx.lineWidth = 6;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(-52, -62);
      ctx.lineTo(-4, -62);
      ctx.lineTo(6, -8);
      ctx.lineTo(62, 6);
      ctx.lineTo(62, 34);
      ctx.lineTo(-58, 34);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Crisp boot stripe & laces accent
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-42, 16); ctx.lineTo(50, 16);
      ctx.moveTo(-2, -40); ctx.lineTo(14, -40);
      ctx.moveTo(0, -24); ctx.lineTo(18, -24);
      ctx.stroke();
      // Glowing cyan-rimmed golden skate wheels
      for (const wx of [-40, -10, 22, 48]) {
        ctx.fillStyle = '#fbbf24';
        ctx.strokeStyle = '#67e8f9';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(wx, 54, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      // Bright trailing cyan/white comet speed streaks + golden star on left
      ctx.shadowColor = '#67e8f9';
      ctx.shadowBlur = 16;
      ctx.strokeStyle = '#e0f2fe';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(-132, -22); ctx.quadraticCurveTo(-92, -28, -66, -14);
      ctx.moveTo(-148, 6); ctx.quadraticCurveTo(-98, 4, -70, 14);
      ctx.stroke();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const r = i % 2 === 0 ? 18 : 7;
        const a = (i * Math.PI) / 5 - Math.PI / 2;
        const sx = -156 + Math.cos(a) * r;
        const sy = -24 + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
      }
      ctx.closePath();
      ctx.fill();
      // Crisp glowing white "RollerWa" + "PETALING JAYA" subtitle
      ctx.shadowColor = '#ffffff';
      ctx.shadowBlur = 14;
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.font = 'italic 700 62px "Brush Script MT", "Segoe Script", Georgia, serif';
      fitFillText(ctx, 'RollerWa', 0, 126, 760);
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#e2e8f0';
      ctx.font = '800 24px "Segoe UI", Arial, sans-serif';
      fitFillText(ctx, 'P E T A L I N G   J A Y A', 0, 166, 760);
      ctx.restore();
      return tagSignageTexture(new THREE.CanvasTexture(c));
    })();
    const rwBackFeature = new THREE.Mesh(
      new THREE.PlaneGeometry(10.8, 4.35),
      new THREE.MeshStandardMaterial({ map: rwWallTex, roughness: 0.72, metalness: 0.06 })
    );
    rwBackFeature.rotation.y = Math.PI / 2;
    rwBackFeature.position.set(5.40, 2.28, 0.0);
    vestG.add(rwBackFeature);

    // LARGE CRISP 3D EXTRUDED WHITE BACKLIT SCRIPT "RollerWa" CHANNEL LETTERS MOVED FORWARD ONTO FRONT PORTAL LINTEL ON TWIN BLACK DROP RODS!
    const rwScriptTex = (() => {
      const c = document.createElement('canvas');
      c.width = 1024;
      c.height = 280;
      const ctx = c.getContext('2d');
      ctx.clearRect(0, 0, 1024, 280);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = '#ffffff';
      ctx.shadowBlur = 22;
      ctx.fillStyle = '#ffffff';
      ctx.font = 'italic 900 198px "Brush Script MT", "Segoe Script", Georgia, serif';
      fitFillText(ctx, 'RollerWa', 512, 148, 840);
      ctx.shadowBlur = 6;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 4;
      fitStrokeText(ctx, 'RollerWa', 512, 148, 840);
      return tagSignageTexture(new THREE.CanvasTexture(c));
    })();
    // Multi-slice 3D extruded channel-letter volume suspended right under the front portal lintel (x_local = +9.45)!
    for (let sl = 0; sl < 3; sl++) {
      const isFront = sl === 2;
      const slice = new THREE.Mesh(
        new THREE.PlaneGeometry(4.9, 1.32),
        new THREE.MeshBasicMaterial({
          map: rwScriptTex,
          color: isFront ? '#ffffff' : '#1b2029',
          transparent: true,
          alphaTest: isFront ? 0.08 : 0.14,
          toneMapped: !isFront
        })
      );
      slice.rotation.y = Math.PI / 2;
      slice.position.set(9.38 + sl * 0.032, 3.86, 0.0);
      vestG.add(slice);
    }
    for (const rdz of [-1.45, 1.45]) {
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.88, 8), slateBaseMat);
      rod.position.set(9.41, 4.24, rdz);
      vestG.add(rod);
    }

    // Dark-Framed Gold-Text "TICKET RATES" & "SAFETY RULES" Boards on Slate Back Wall + Slim Black Bistro Table + 2 Freestanding "Roller Skating Lessons" Poster Stands!
    const makeGoldRulesTex = (title, lines) => {
      const c = document.createElement('canvas');
      c.width = 256;
      c.height = 384;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#181c24';
      ctx.fillRect(0, 0, 256, 384);
      ctx.strokeStyle = '#d4af37';
      ctx.lineWidth = 6;
      ctx.strokeRect(12, 12, 232, 360);
      ctx.fillStyle = '#facc15';
      ctx.textAlign = 'center';
      ctx.font = '900 24px "Segoe UI", Arial, sans-serif';
      fitFillText(ctx, title, 128, 62, 200);
      ctx.fillStyle = '#d4af37';
      ctx.fillRect(42, 82, 172, 3);
      ctx.fillStyle = '#f1f5f9';
      ctx.font = '700 17px "Segoe UI", Arial, sans-serif';
      lines.forEach((ln, idx) => fitFillText(ctx, ln, 128, 126 + idx * 44, 200));
      return tagSignageTexture(new THREE.CanvasTexture(c));
    };
    for (const [pz, title, lines] of [
      [2.45, 'TICKET RATES', ['2 HRS ADULT • RM38', 'FULL DAY • RM50', 'KIDS PASS • RM32', 'SKATES INCLUDED', 'SOCKS • RM6']],
      [-2.35, 'SAFETY RULES', ['SOCKS REQUIRED', 'WRIST GUARDS ON', 'SKATE ONE WAY', 'NO FOOD ON RINK', 'HAVE FUN!']]
    ]) {
      const frame = new THREE.Mesh(new THREE.BoxGeometry(0.055, 1.24, 0.86), slateBaseMat);
      frame.position.set(5.42, 1.82, pz);
      const poster = new THREE.Mesh(new THREE.PlaneGeometry(0.78, 1.16), new THREE.MeshBasicMaterial({ map: makeGoldRulesTex(title, lines) }));
      poster.rotation.y = Math.PI / 2;
      poster.position.set(5.455, 1.82, pz);
      vestG.add(frame, poster);
    }
    // Slim matte-black bistro table + 2 stools along left-center back wall
    const rwTableTop = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.035, 16), slateBaseMat);
    rwTableTop.position.set(6.05, 0.76, 2.25);
    const rwTableLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.74, 8), slateBaseMat);
    rwTableLeg.position.set(6.05, 0.38, 2.25);
    const rwTableFoot = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.03, 14), slateBaseMat);
    rwTableFoot.position.set(6.05, 0.015, 2.25);
    addVestAo(6.05, 2.25, 0.84, 0.84);
    vestG.add(rwTableTop, rwTableLeg, rwTableFoot);
    for (const stz of [1.72, 2.78]) {
      const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.04, 12), slateBaseMat);
      seat.position.set(6.08, 0.46, stz);
      const sLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.44, 8), chromeRodMat);
      sLeg.position.set(6.08, 0.23, stz);
      addVestAo(6.08, stz, 0.56, 0.56);
      vestG.add(seat, sLeg);
    }
    // 2 Freestanding Slim Metal-Frame "Roller Skating Lessons" / "Membership" Poster Stands in front of Right Back Wall!
    for (const [spz, spTitle, spSub, spBg] of [
      [-3.55, 'ROLLER SKATING', 'LESSONS • ALL AGES', '#0b3578'],
      [-4.45, 'MEMBER PASS', 'UNLIMITED SKATE', '#1e293b']
    ]) {
      const sFoot = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.03, 0.56), slateBaseMat);
      sFoot.position.set(6.15, 0.015, spz);
      const sPost = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1.56, 8), slateBaseMat);
      sPost.position.set(6.15, 0.78, spz);
      const sPanel = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.92, 0.62), slateBaseMat);
      sPanel.position.set(6.15, 1.24, spz);
      const face = new THREE.Mesh(
        new THREE.PlaneGeometry(0.56, 0.86),
        new THREE.MeshBasicMaterial({ map: createSignBoardTexture(spTitle, spSub, spBg, '#fde047', '#38bdf8', 256, 384) })
      );
      face.rotation.y = Math.PI / 2;
      face.position.set(6.178, 1.24, spz);
      addVestAo(6.15, spz, 0.72, 0.90);
      vestG.add(sFoot, sPost, sPanel, face);
    }
    // Right Navy Return Wall: Satin Non-Blooming Framed White Rules Poster + Dark Round QR / Sanitizer Pedestal Table w/ Pump Sanitizer Bottle & Acrylic Tabletop QR Standee!
    const rPosterTex = createSignBoardTexture('RINK GUIDELINES', 'SCAN WAIVER QR BEFORE ENTRY', '#e6e9ef', '#0f172a', '#0c367c', 256, 360);
    const rPosterFrame = new THREE.Mesh(new THREE.BoxGeometry(0.90, 1.24, 0.04), slateBaseMat);
    rPosterFrame.position.set(8.25, 1.88, -5.33);
    const rPoster = new THREE.Mesh(
      new THREE.PlaneGeometry(0.84, 1.18),
      new THREE.MeshStandardMaterial({ map: rPosterTex, emissive: '#e6e9ef', emissiveMap: rPosterTex, emissiveIntensity: 0.12, roughness: 0.48 })
    );
    rPoster.position.set(8.25, 1.88, -5.305);
    const qrTop = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.035, 16), slateBaseMat);
    qrTop.position.set(8.35, 0.84, -4.92);
    const qrLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.82, 8), slateBaseMat);
    qrLeg.position.set(8.35, 0.41, -4.92);
    const qrBase = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.03, 14), slateBaseMat);
    qrBase.position.set(8.35, 0.015, -4.92);
    addVestAo(8.35, -4.92, 0.84, 0.84);
    // Small white pump hand-sanitizer bottle + crisp dark-framed acrylic QR waiver standee on right table!
    const sanBody = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.042, 0.145, 12), kioskWhiteMat);
    sanBody.position.set(8.26, 0.93, -5.00);
    const sanNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.018, 0.045, 8), chromeRodMat);
    sanNeck.position.set(8.26, 1.02, -5.00);
    const sanNozzle = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.014, 0.016), kioskWhiteMat);
    sanNozzle.position.set(8.285, 1.045, -5.00);
    const qrStandBase = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.024, 0.075), slateBaseMat);
    qrStandBase.position.set(8.42, 0.87, -4.84);
    qrStandBase.rotation.y = 0.52;
    const qrStandCardTex = createSignBoardTexture('WAIVER QR', 'SCAN TO REGISTER', '#e6e9ef', '#0f172a', '#0c367c', 160, 224);
    const qrStandCard = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.20, 0.012),
      [slateBaseMat, slateBaseMat, slateBaseMat, slateBaseMat, new THREE.MeshStandardMaterial({ map: qrStandCardTex, emissive: '#e6e9ef', emissiveMap: qrStandCardTex, emissiveIntensity: 0.10, roughness: 0.32 }), slateBaseMat]
    );
    qrStandCard.position.set(8.42, 0.975, -4.84);
    qrStandCard.rotation.set(-0.18, 0.52, 0);
    vestG.add(rPosterFrame, rPoster, qrTop, qrLeg, qrBase, sanBody, sanNeck, sanNozzle, qrStandBase, qrStandCard);

    // 3 SLEEK ULTRA-SLIM (0.12m THIN!) ROUNDED-TOP VERTICAL TOUCHSCREEN MONOLITH KIOSKS ON LEFT DEEP-NAVY WALL (ZERO paper-towel cylinder drum, ZERO blue SELF TICKETING banner!)
    const kioskUiTex = (() => {
      const c = document.createElement('canvas');
      c.width = 256;
      c.height = 448;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#0c1324';
      ctx.fillRect(0, 0, 256, 448);
      ctx.fillStyle = '#1d4ed8';
      ctx.fillRect(0, 0, 256, 78);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'italic 800 30px Georgia, serif';
      ctx.textAlign = 'center';
      fitFillText(ctx, 'RollerWa', 128, 48, 212);
      const cards = [['2 HRS SKATE', '#2563eb', 102], ['FULL DAY PASS', '#0284c7', 180], ['SOCKS & GEAR', '#7c3aed', 258]];
      for (const [lbl, bg, cy] of cards) {
        ctx.fillStyle = bg;
        ctx.fillRect(20, cy, 216, 60);
        ctx.fillStyle = '#ffffff';
        ctx.font = '800 18px "Segoe UI", Arial, sans-serif';
        fitFillText(ctx, lbl, 128, cy + 36, 192);
      }
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(38, 344, 180, 56);
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 22px "Segoe UI", Arial, sans-serif';
      fitFillText(ctx, 'BUY TICKET >>', 128, 378, 158);
      return tagSignageTexture(new THREE.CanvasTexture(c));
    })();
    const kioskScreenMat = new THREE.MeshBasicMaterial({ map: kioskUiTex });
    // Sleek slim 0.12m ExtrudeGeometry rounded-top vertical monolith silhouette!
    const kioskProfile = new THREE.Shape();
    kioskProfile.moveTo(-0.27, 0);
    kioskProfile.lineTo(0.27, 0);
    kioskProfile.lineTo(0.27, 1.50);
    kioskProfile.absarc(0, 1.50, 0.27, 0, Math.PI, false);
    kioskProfile.closePath();
    const kioskSlimGeo = new THREE.ExtrudeGeometry(kioskProfile, { depth: 0.12, bevelEnabled: true, bevelThickness: 0.014, bevelSize: 0.012, bevelSegments: 2, curveSegments: 16 });
    kioskSlimGeo.translate(0, 0, -0.06);

    for (let k = 0; k < 3; k++) {
      const kx = 6.55 + k * 1.25;
      const kg = new THREE.Group();
      kg.position.set(kx, 0.01, 5.02);
      kg.rotation.y = Math.PI - 0.16; // Faces North (-Z) cleanly angled slightly toward POV-07!
      const kBase = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.05, 0.42), slateBaseMat);
      kBase.position.y = 0.025;
      const kMonolith = new THREE.Mesh(kioskSlimGeo, kioskWhiteMat);
      kMonolith.position.y = 0.05;
      // Edge-to-edge sleek black glass vertical touchscreen inset
      const kBezel = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.88, 0.028), slateBaseMat);
      kBezel.position.set(0, 1.18, 0.072);
      const kScr = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.82), kioskScreenMat);
      kScr.position.set(0, 1.18, 0.088);
      // Small discreet black card-reader bracket below screen
      const kReader = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.11, 0.065), slateBaseMat);
      kReader.position.set(0, 0.62, 0.095);
      kg.add(kBase, kMonolith, kBezel, kScr, kReader);
      addVestAo(kx, 5.02, 0.96, 0.78);
      vestG.add(kg);
    }

    // Brushed-Chrome Stanchions w/ Taut Red Belts + Grounded Contact AO Discs + Satin Non-Blooming "EXIT" & "QUEUE STARTS HERE >>>" Placards!
    const stanCoords = [
      [7.45, 2.35], [7.45, 0.45], [7.45, -1.75],
      [9.45, 2.35], [9.45, 0.45], [9.45, -1.75], [9.45, -3.55]
    ];
    for (const [sx, sz] of stanCoords) {
      const sBase = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.17, 0.04, 14), chromeRodMat);
      sBase.position.set(sx, 0.02, sz);
      const sPost = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.032, 0.92, 10), chromeRodMat);
      sPost.position.set(sx, 0.48, sz);
      const sCap = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.055, 10), slateBaseMat);
      sCap.position.set(sx, 0.95, sz);
      addVestAo(sx, sz, 0.62, 0.62);
      vestG.add(sBase, sPost, sCap);
    }
    const beltPairs = [
      [stanCoords[0], stanCoords[1]],
      [stanCoords[1], stanCoords[2]],
      [stanCoords[3], stanCoords[4]],
      [stanCoords[4], stanCoords[5]],
      [stanCoords[5], stanCoords[6]],
      [stanCoords[1], stanCoords[4]]
    ];
    for (const [a, b] of beltPairs) {
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const belt = new THREE.Mesh(new THREE.BoxGeometry(len, 0.058, 0.014), redBeltMat);
      belt.position.set((a[0] + b[0]) * 0.5, 0.85, (a[1] + b[1]) * 0.5);
      belt.rotation.y = -Math.atan2(b[1] - a[1], b[0] - a[0]);
      vestG.add(belt);
    }
    const exitPlacardTex = createSignBoardTexture('EXIT', 'THANK YOU FOR SKATING', '#e6e9ef', '#dc2626', '#111827', 256, 160);
    const exitPlacardMat = new THREE.MeshStandardMaterial({
      map: exitPlacardTex,
      emissive: '#e6e9ef',
      emissiveMap: exitPlacardTex,
      emissiveIntensity: 0.12,
      roughness: 0.44,
      side: THREE.DoubleSide
    });
    for (const [ex, ez] of [[9.45, 2.35], [9.45, 0.45]]) {
      const exitFrame = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.34, 0.48), slateBaseMat);
      exitFrame.position.set(ex, 1.15, ez);
      const exitFace = new THREE.Mesh(new THREE.PlaneGeometry(0.44, 0.30), exitPlacardMat);
      exitFace.rotation.y = Math.PI / 2;
      exitFace.position.set(ex + 0.015, 1.15, ez);
      vestG.add(exitFrame, exitFace);
    }
    const qFrame = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.34, 0.56), slateBaseMat);
    qFrame.position.set(9.45, 1.15, -1.75);
    const qSignTex = createSignBoardTexture('QUEUE STARTS HERE >>>', 'ENTRY LANE', '#e6e9ef', '#111827', '#dc2626', 320, 160);
    const qSign = new THREE.Mesh(
      new THREE.PlaneGeometry(0.52, 0.30),
      new THREE.MeshStandardMaterial({
        map: qSignTex,
        emissive: '#e6e9ef',
        emissiveMap: qSignTex,
        emissiveIntensity: 0.12,
        roughness: 0.44,
        side: THREE.DoubleSide
      })
    );
    qSign.rotation.y = Math.PI / 2;
    qSign.position.set(9.465, 1.15, -1.75);
    vestG.add(qFrame, qSign);
    rollerwaGroup.add(vestG);
  }

  // Real Rigged .glb Human Skaters gliding around F603A District K Rollerwa Neon Rink!
  const rollerSkaters = [];
  for (let s = 0; s < 5; s++) {
    const skRig = createSculptedHumanRig(200 + s * 7, { allowBag: false });
    rollerwaGroup.add(skRig.group);
    rollerSkaters.push({ group: skRig.group, mixer: skRig.mixer, phase: (s / 5) * Math.PI * 2 });
  }
  interactables.push({
    id: 'rollerwa-rink',
    position: new THREE.Vector3(-171.0, 13.3, 0),
    radius: 11.5,
    priority: 4,
    prompt: '[E] Drop K-Pop Neon Beat at F603A Rollerwa Roller-Skating Rink (+150 UPoints)',
    actionType: 'rollerwa-party'
  });

  // B2. F601 GAME ON SPORTS HUB: SOLID RECESSED ARCHITECTURAL PORTAL, FREESTANDING ROUNDED GOLDEN-YELLOW RAINBOW ARCH DOME, OPEN BRUSHED-STEEL CEILING TRELLIS + V-CHEVRON LED, SCULPTED NINJA + WATER PLAY STANDEE & LIGHT-GREY KELUAR DOOR (POV-08!)
  const gameOnAttrGroup = new THREE.Group();
  gameOnAttrGroup.name = 'GameOnSportsHub_1F';
  gameOnAttrGroup.position.set(-170.6, 12.0, -18.2);
  {
    const goG = gameOnAttrGroup;
    const goDarkFrameMat = new THREE.MeshStandardMaterial({ color: '#151b24', roughness: 0.38, metalness: 0.42 });
    const goPortalWhiteMat = new THREE.MeshStandardMaterial({ color: '#e4e8ee', roughness: 0.46, metalness: 0.05 });
    const goPortalLightGreyMat = new THREE.MeshStandardMaterial({ color: '#c8d0da', roughness: 0.36, metalness: 0.34, envMapIntensity: 1.00 });
    const goSteelTrellisMat = new THREE.MeshStandardMaterial({ color: '#ced7e2', roughness: 0.24, metalness: 0.86, envMapIntensity: 1.28 });
    const goOrangeFloorMat = new THREE.MeshStandardMaterial({ color: '#d84a0a', roughness: 0.14, metalness: 0.14, envMapIntensity: 1.38 });
    const goWhiteDoorMat = new THREE.MeshStandardMaterial({ color: '#e6e9ef', roughness: 0.42, metalness: 0.06 });
    const goWhiteLedMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.42, 1.38, 1.30), toneMapped: false });

    // 1) HERMETICALLY SEALED RECESSED ARCHITECTURAL PORTAL ENCLOSURE (Round-33 #621: soffit & roof cap raised cleanly to >= 17.28m clearing F601 fasciaTop 16.96m with 0 ceiling clip; inner/back seals capped at eaveY=3.98m / world 15.98m so F601 overhead fascia 16.00..16.96m has 0/5 obstructed rays while legacy arches below eaveY remain 100% sealed!)
    const vestCeilingW = new THREE.Mesh(new THREE.BoxGeometry(11.4, 0.10, 4.2), goPortalWhiteMat);
    vestCeilingW.position.set(0, 5.33, 0.35);
    const vestLeftWall = new THREE.Mesh(new THREE.BoxGeometry(0.28, 5.32, 4.2), goPortalWhiteMat);
    vestLeftWall.position.set(-5.45, 2.66, 0.35);
    const vestRightWall = new THREE.Mesh(new THREE.BoxGeometry(0.28, 5.32, 4.2), goPortalLightGreyMat);
    vestRightWall.position.set(5.45, 2.66, 0.35);
    const vestBackSeal = new THREE.Mesh(new THREE.BoxGeometry(11.4, 3.98, 0.28), goDarkFrameMat);
    vestBackSeal.position.set(0, 1.99, -1.24);
    // Solid matte-white left interior bulkhead wall behind Water Play ninja capped cleanly at eaveY (3.98m -> world 15.98m, hides legacy props below eaveY w/ 0 fascia ray occlusion!)
    const leftInnerSeal = new THREE.Mesh(new THREE.BoxGeometry(3.62, 3.98, 0.24), goPortalWhiteMat);
    leftInnerSeal.position.set(-3.66, 1.99, 0.88);
    // Recessed light-grey right portal interior wall capped cleanly at eaveY (3.98m -> world 15.98m!)
    const rightInnerSeal = new THREE.Mesh(new THREE.BoxGeometry(3.60, 3.98, 0.24), goPortalLightGreyMat);
    rightInnerSeal.position.set(3.65, 1.99, 1.05);
    // 360° COHESIVE EXTERIOR ARCHITECTURAL RETURNS (solid flush-returned cream-white side facades + warm oak trim + brushed aluminum base extending seamlessly up to 17.36m soffit -> ZERO air gap!)
    const goExtPlasterMat = new THREE.MeshStandardMaterial({ color: '#eceae4', roughness: 0.42, metalness: 0.04 });
    const goExtOakMat = new THREE.MeshStandardMaterial({ color: '#a37242', roughness: 0.46, metalness: 0.05 });
    const goExtRoofCap = new THREE.Mesh(new THREE.BoxGeometry(11.44, 0.06, 4.32), goExtPlasterMat);
    goExtRoofCap.position.set(0, 5.38, 0.18);
    const goExtRearFinish = new THREE.Mesh(new THREE.BoxGeometry(11.44, 5.36, 0.14), goExtPlasterMat);
    goExtRearFinish.position.set(0, 2.68, -1.94);
    goG.add(goExtRoofCap, goExtRearFinish);
    for (const sx of [-1, 1]) {
      // Solid architectural side-return cladding returning cleanly North to z=-2.0 (world -20.2 flush with mall North wall!)
      const sideReturn = new THREE.Mesh(new THREE.BoxGeometry(0.18, 5.36, 4.30), goExtPlasterMat);
      sideReturn.position.set(sx * 5.62, 2.68, 0.18);
      const sideBase = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.20, 4.36), goDarkFrameMat);
      sideBase.position.set(sx * 5.64, 0.10, 0.18);
      const sideCornice = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.18, 4.36), goSteelTrellisMat);
      sideCornice.position.set(sx * 5.64, 5.28, 0.18);
      const sideOakAccent = new THREE.Mesh(new THREE.BoxGeometry(0.08, 4.90, 0.24), goExtOakMat);
      sideOakAccent.position.set(sx * 5.72, 2.66, 0.95);
      const steelSurround = new THREE.Mesh(new THREE.BoxGeometry(0.24, 5.32, 0.36), goSteelTrellisMat);
      steelSurround.position.set(sx * 5.38, 2.66, 2.18);
      const cornerReturnTrim = new THREE.Mesh(new THREE.BoxGeometry(0.10, 5.32, 0.12), goSteelTrellisMat);
      cornerReturnTrim.position.set(sx * 5.66, 2.66, 2.26);
      goG.add(sideReturn, sideBase, sideCornice, sideOakAccent, steelSurround, cornerReturnTrim);
    }
    goG.add(vestCeilingW, vestLeftWall, vestRightWall, vestBackSeal, leftInnerSeal, rightInnerSeal);

    // Seamless Glossy Terracotta-Orange Vestibule Floor (local y=0.025 -> world 12.025, renderOrder=4 strictly ABOVE 12.022 Reflector!)
    const goFloor = new THREE.Mesh(new THREE.PlaneGeometry(10.8, 4.20), goOrangeFloorMat);
    goFloor.rotation.x = -Math.PI / 2;
    goFloor.position.set(0, 0.025, 0.35);
    goFloor.renderOrder = 4;
    goFloor.receiveShadow = true;
    goG.add(goFloor);

    // 2) LARGE BOLD 3D GLOWING "GAME [red target O] N | SPORTS HUB" HERO FASCIA crowning portal at y=4.26m!
    const goFasciaTex = (() => {
      const c = document.createElement('canvas');
      c.width = 1024;
      c.height = 192;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#11161f';
      ctx.fillRect(0, 0, 1024, 192);
      ctx.fillStyle = '#334155';
      ctx.fillRect(0, 0, 1024, 7);
      ctx.fillRect(0, 185, 1024, 7);
      ctx.textBaseline = 'middle';
      ctx.shadowColor = '#ffffff';
      ctx.shadowBlur = 14;
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 92px "Segoe UI", Arial, sans-serif';
      ctx.textAlign = 'right';
      fitFillText(ctx, 'GAME', 332, 98, 248);
      ctx.shadowColor = '#ef4444';
      ctx.shadowBlur = 18;
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 15;
      ctx.beginPath();
      ctx.arc(390, 96, 36, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(390, 96, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowColor = '#ffffff';
      ctx.shadowBlur = 14;
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'left';
      fitFillText(ctx, 'N', 438, 98, 76);
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#facc15';
      ctx.fillRect(528, 38, 6, 116);
      ctx.shadowColor = '#ffffff';
      ctx.shadowBlur = 10;
      ctx.fillStyle = '#f8fafc';
      ctx.font = '800 60px "Segoe UI", Arial, sans-serif';
      fitFillText(ctx, 'SPORTS HUB', 556, 98, 384);
      return tagSignageTexture(new THREE.CanvasTexture(c));
    })();
    const goFasciaBox = new THREE.Mesh(new THREE.BoxGeometry(11.1, 0.94, 0.34), goDarkFrameMat);
    goFasciaBox.position.set(0, 4.28, 2.22);
    // Neutral satin-white architectural upper bulkhead sealing goFasciaBox (4.75m) flush up to raised vestCeilingW (5.28m -> world 17.28m)!
    const goPortalUpperBulkhead = new THREE.Mesh(new THREE.BoxGeometry(11.1, 0.56, 0.34), goPortalWhiteMat);
    goPortalUpperBulkhead.position.set(0, 5.02, 2.22);
    const goFasciaFace = new THREE.Mesh(new THREE.PlaneGeometry(10.8, 0.86), new THREE.MeshBasicMaterial({ map: goFasciaTex, toneMapped: false }));
    goFasciaFace.position.set(0, 4.28, 2.40);
    const targetRing3D = new THREE.Mesh(
      new THREE.TorusGeometry(0.21, 0.044, 10, 24),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(1.75, 0.16, 0.16), toneMapped: false })
    );
    targetRing3D.position.set(-1.28, 4.28, 2.43);
    goG.add(goFasciaBox, goPortalUpperBulkhead, goFasciaFace, targetRing3D);

    // 3) PROMINENTLY EXPOSED OPEN BRUSHED-STEEL SQUARE CEILING TRELLIS + GLOWING WHITE LINEAR LED BARS + CENTRAL V-CHEVRON FIXTURE + RECESSED DOWNLIGHTS (y=3.82..4.10m, ~0.6m ABOVE the rounded arch dome!)
    for (let tx = -5.0; tx <= 5.0; tx += 1.0) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.075, 4.3), goSteelTrellisMat);
      bar.position.set(tx, 3.84, 0.0);
      goG.add(bar);
    }
    for (let tz = -1.8; tz <= 2.0; tz += 0.95) {
      const cross = new THREE.Mesh(new THREE.BoxGeometry(10.4, 0.068, 0.055), goSteelTrellisMat);
      cross.position.set(0, 3.84, tz);
      goG.add(cross);
      if (tz > -1.2 && tz < 1.8) {
        const led = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.036, 0.045), goWhiteLedMat);
        led.position.set(0, 3.79, tz + 0.46);
        goG.add(led);
      }
    }
    // Central Glowing White V-Chevron LED Feature Fixture suspended clearly beneath ceiling trellis above the rounded arch dome!
    for (const s of [-1, 1]) {
      const vBar = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.055, 0.055), goWhiteLedMat);
      vBar.position.set(s * 0.68, 3.68, 1.62);
      vBar.rotation.y = s * 0.42;
      goG.add(vBar);
    }
    // Matte-white recessed ceiling plenum backing strictly at eaveY (localY=3.96m -> world 15.96m, strictly below 16.00m fascia & 16.05m Bug#1 probe!)
    // Hermetically seals out legacy F601 "ON" / green-bar peek above the golden rainbow arch from EVERY angle while keeping the exposed brushed-steel trellis (3.84m), LEDs & V-chevron crisp!
    const goTrellisSoffit = new THREE.Mesh(new THREE.BoxGeometry(10.84, 0.04, 3.44), goPortalWhiteMat);
    goTrellisSoffit.position.set(0, 3.96, 0.48);
    goG.add(goTrellisSoffit);
    for (const dx of [-3.6, -1.8, 1.8, 3.6]) {
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.10, 0.04, 12), goWhiteLedMat);
      pot.position.set(dx, 3.93, 1.15);
      goG.add(pot);
    }

    // 4) 5 SLIM PROPORTIONED FREESTANDING ROUNDED-TOP CONCENTRIC RAINBOW ARCHES (golden-mustard #d99b00 & deep crimson #a81820, taller straight legs, restrained white LED lips — ZERO bloom haze!)
    const archShellSpecs = [
      { z: 1.54, depth: 0.38, outerR: 2.26, innerR: 1.90, legH: 1.05, col: '#d99b00', glow: new THREE.Color(1.38, 1.32, 1.18) },
      { z: 1.06, depth: 0.38, outerR: 2.08, innerR: 1.76, legH: 1.02, col: '#a81820', glow: new THREE.Color(1.36, 1.30, 1.20) },
      { z: 0.58, depth: 0.38, outerR: 1.92, innerR: 1.62, legH: 0.99, col: '#0e6b64', glow: new THREE.Color(1.26, 1.38, 1.34) },
      { z: 0.10, depth: 0.38, outerR: 1.76, innerR: 1.48, legH: 0.96, col: '#3ab8a6', glow: new THREE.Color(1.34, 1.38, 1.32) },
      { z: -0.38, depth: 0.38, outerR: 1.62, innerR: 1.36, legH: 0.93, col: '#d85408', glow: new THREE.Color(1.38, 1.26, 1.12) }
    ];
    for (const al of archShellSpecs) {
      const sh = new THREE.Shape();
      // True freestanding semicircular dome outer contour + concentric semicircular inner portal opening!
      sh.moveTo(al.outerR, 0);
      sh.lineTo(al.outerR, al.legH);
      sh.absarc(0, al.legH, al.outerR, 0, Math.PI, false);
      sh.lineTo(-al.outerR, 0);
      sh.lineTo(-al.innerR, 0);
      sh.lineTo(-al.innerR, al.legH);
      sh.absarc(0, al.legH, al.innerR, Math.PI, 0, true);
      sh.lineTo(al.innerR, 0);
      sh.closePath();

      const shellGeo = new THREE.ExtrudeGeometry(sh, { depth: al.depth, bevelEnabled: true, bevelThickness: 0.018, bevelSize: 0.014, bevelSegments: 2, curveSegments: 32 });
      const shellMat = new THREE.MeshStandardMaterial({ color: al.col, roughness: 0.34, metalness: 0.08 });
      const shellMesh = new THREE.Mesh(shellGeo, shellMat);
      shellMesh.position.set(0, 0.02, al.z);
      goG.add(shellMesh);

      // Continuous restrained crisp warm-white LED edge tubes hugging the inner arch lip (ZERO milky haze!)
      const glowMat = new THREE.MeshBasicMaterial({ color: al.glow, toneMapped: false });
      const crownLed = new THREE.Mesh(new THREE.TorusGeometry(al.innerR - 0.022, 0.026, 6, 36, Math.PI), glowMat);
      crownLed.position.set(0, al.legH + 0.02, al.z + al.depth - 0.02);
      goG.add(crownLed);
      for (const sx of [-1, 1]) {
        const legLed = new THREE.Mesh(new THREE.BoxGeometry(0.032, al.legH, 0.032), glowMat);
        legLed.position.set(sx * (al.innerR - 0.022), al.legH * 0.5 + 0.02, al.z + al.depth - 0.02);
        goG.add(legLed);
      }
    }

    // 5) 100% UNCROPPED BRIGHT "ENDLESS FUN FOR EVERYONE" ON DARK RECEPTION CANOPY HEADER + CONTINUOUS SLEEK GOLDEN-YELLOW COUNTER (cleanly in front of vestBackSeal z=-1.24 -> ZERO striped boxes!) + SMALL WHITE "ONLINE" STANDEE!
    const endlessTex = (() => {
      const c = document.createElement('canvas');
      c.width = 1024;
      c.height = 192;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#141923';
      ctx.fillRect(0, 0, 1024, 192);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = '#facc15';
      ctx.shadowBlur = 12;
      ctx.fillStyle = '#fef08a';
      ctx.font = '900 54px "Segoe UI", Arial, sans-serif';
      fitFillText(ctx, 'ENDLESS FUN FOR EVERYONE', 512, 76, 860);
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#e2e8f0';
      ctx.font = '700 26px "Segoe UI", Arial, sans-serif';
      fitFillText(ctx, 'NINJA COURSE  •  MINI GOLF  •  PS5  •  KARAOKÉ', 512, 140, 860);
      return tagSignageTexture(new THREE.CanvasTexture(c));
    })();
    const endlessHeader = new THREE.Mesh(new THREE.PlaneGeometry(2.44, 0.46), new THREE.MeshBasicMaterial({ map: endlessTex }));
    endlessHeader.position.set(0, 1.94, -1.08);
    const goCounter = new THREE.Mesh(new THREE.BoxGeometry(2.38, 0.96, 0.56), new THREE.MeshStandardMaterial({ color: '#d99b00', roughness: 0.28, metalness: 0.08 }));
    goCounter.position.set(0, 0.50, -0.82);
    const goCounterTop = new THREE.Mesh(new THREE.BoxGeometry(2.48, 0.07, 0.64), new THREE.MeshStandardMaterial({ color: '#efe9d5', roughness: 0.24 }));
    goCounterTop.position.set(0, 1.01, -0.82);
    const goCounterLed = new THREE.Mesh(new THREE.BoxGeometry(2.38, 0.036, 0.036), goWhiteLedMat);
    goCounterLed.position.set(0, 0.94, -0.52);
    // Small satin-white "ONLINE TICKETS" standee just inside left arch leg
    const onlineStand = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.98, 0.06), goPortalWhiteMat);
    onlineStand.position.set(-1.12, 0.51, 0.35);
    onlineStand.rotation.y = 0.26;
    const onlineFaceTex = createSignBoardTexture('ONLINE', 'BOOK TICKETS', '#e6e9ef', '#0f172a', '#2563eb', 160, 320);
    const onlineFace = new THREE.Mesh(
      new THREE.PlaneGeometry(0.36, 0.90),
      new THREE.MeshStandardMaterial({ map: onlineFaceTex, emissive: '#e6e9ef', emissiveMap: onlineFaceTex, emissiveIntensity: 0.10, roughness: 0.44 })
    );
    onlineFace.position.set(-1.11, 0.51, 0.385);
    onlineFace.rotation.y = 0.26;
    goG.add(endlessHeader, goCounter, goCounterTop, goCounterLed, onlineStand, onlineFace);

    // 6) SCULPTED TILTED GLOSSY CRIMSON-RED 3D NINJA HEAD + TORSO/SHOULDERS w/ WHITE MASK "^ ^" EYES & RIGHT-STICKING BLACK HEADBAND TAIL behind SHARPER WATER PLAY BOARD!
    const ninjaG = new THREE.Group();
    ninjaG.position.set(-3.78, 0.02, 1.68);
    ninjaG.rotation.y = 0.20;
    const ninjaRedMat = new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.14, metalness: 0.12, envMapIntensity: 1.50 });
    const ninjaBlackMat = new THREE.MeshStandardMaterial({ color: '#111318', roughness: 0.24, metalness: 0.18 });

    const wpTex = (() => {
      const c = document.createElement('canvas');
      c.width = 512;
      c.height = 448;
      const ctx = c.getContext('2d');
      const bg = ctx.createLinearGradient(0, 0, 0, 448);
      bg.addColorStop(0, '#0284c7');
      bg.addColorStop(0.55, '#0ea5e9');
      bg.addColorStop(1, '#0369a1');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 512, 448);
      // Illustrated splashing water park pool waves
      ctx.fillStyle = 'rgba(255,255,255,0.24)';
      ctx.beginPath();
      ctx.moveTo(0, 310); ctx.quadraticCurveTo(130, 260, 256, 305); ctx.quadraticCurveTo(384, 348, 512, 285);
      ctx.lineTo(512, 448); ctx.lineTo(0, 448); ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(28, 28, 456, 78);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 48px "Segoe UI", Arial, sans-serif';
      fitFillText(ctx, 'GAME ON', 256, 68, 412);
      ctx.fillStyle = '#fef08a';
      ctx.font = '900 54px "Segoe UI", Arial, sans-serif';
      fitFillText(ctx, 'WATER PLAY', 256, 184, 428);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(54, 240, 404, 62);
      ctx.fillStyle = '#0f172a';
      ctx.font = '900 34px "Segoe UI", Arial, sans-serif';
      fitFillText(ctx, 'LEVEL 3 ROOFTOP', 256, 272, 372);
      ctx.fillStyle = '#fde047';
      ctx.font = '800 24px "Segoe UI", Arial, sans-serif';
      fitFillText(ctx, 'SPLASH SLIDES • INFLATABLES', 256, 368, 428);
      return tagSignageTexture(new THREE.CanvasTexture(c));
    })();
    const waterPlayBoard = new THREE.Mesh(
      new THREE.BoxGeometry(2.15, 1.88, 0.14),
      [goDarkFrameMat, goDarkFrameMat, goDarkFrameMat, goDarkFrameMat, new THREE.MeshBasicMaterial({ map: wpTex }), goDarkFrameMat]
    );
    waterPlayBoard.position.set(0, 0.94, 0);
    ninjaG.add(waterPlayBoard);

    // Tilted 3D Ninja Head + Slimmer Crimson Shoulders/Torso pushed CLEANLY BEHIND waterPlayBoard (z=-0.44 -> ZERO red torso clipping poster!) + gripping paws + black headband tails!
    const nBodyG = new THREE.Group();
    nBodyG.position.set(0.05, 1.88, -0.44);
    nBodyG.rotation.z = -0.10; // Playful tilted peek!
    const nTorso = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.64, 18), ninjaRedMat);
    nTorso.position.set(0, -0.18, 0);
    const nNeckBelt = new THREE.Mesh(new THREE.TorusGeometry(0.30, 0.05, 8, 22), ninjaBlackMat);
    nNeckBelt.rotation.x = Math.PI / 2;
    nNeckBelt.position.set(0, 0.16, 0);
    const nHead = new THREE.Mesh(new THREE.SphereGeometry(0.64, 24, 20), ninjaRedMat);
    nHead.scale.set(1.06, 0.96, 0.92);
    nHead.position.set(0, 0.68, 0.14);
    const ninjaFaceTex = (() => {
      const c = document.createElement('canvas');
      c.width = 512;
      c.height = 256;
      const ctx = c.getContext('2d');
      ctx.clearRect(0, 0, 512, 256);
      ctx.fillStyle = '#fffaf2';
      ctx.beginPath();
      ctx.ellipse(256, 128, 212, 82, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#991b1b';
      ctx.lineWidth = 8;
      ctx.stroke();
      ctx.fillStyle = 'rgba(248,113,113,0.45)';
      ctx.beginPath();
      ctx.ellipse(122, 162, 32, 16, 0, 0, Math.PI * 2);
      ctx.ellipse(390, 162, 32, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#111827';
      ctx.lineWidth = 18;
      ctx.lineCap = 'round';
      for (const ex of [174, 338]) {
        ctx.beginPath();
        ctx.arc(ex, 144, 40, Math.PI * 1.12, Math.PI * 1.88);
        ctx.stroke();
      }
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    })();
    const nFaceCutout = new THREE.Mesh(
      new THREE.CylinderGeometry(0.63, 0.63, 0.42, 22, 1, true, -0.82, 1.64),
      new THREE.MeshBasicMaterial({ map: ninjaFaceTex, transparent: true, alphaTest: 0.08 })
    );
    nFaceCutout.position.set(0, 0.66, 0.18);
    const nHeadband = new THREE.Mesh(new THREE.TorusGeometry(0.64, 0.086, 10, 28), ninjaBlackMat);
    nHeadband.rotation.x = Math.PI / 2;
    nHeadband.scale.set(1.06, 0.94, 1.0);
    nHeadband.position.set(0, 0.95, 0.14);
    const nKnot = new THREE.Mesh(new THREE.SphereGeometry(0.105, 10, 8), ninjaBlackMat);
    nKnot.position.set(0.66, 0.93, 0.16);
    // Prominent right-sticking black headband ribbon tails!
    for (const [ry, rz, yOff, len] of [[0.22, -0.18, 1.01, 0.78], [0.14, -0.52, 0.82, 0.68]]) {
      const tail = new THREE.Mesh(new THREE.BoxGeometry(len, 0.13, 0.045), ninjaBlackMat);
      tail.position.set(0.94, yOff, 0.12);
      tail.rotation.set(0, ry, rz);
      nBodyG.add(tail);
    }
    nBodyG.add(nTorso, nNeckBelt, nHead, nFaceCutout, nHeadband, nKnot);
    // Articulated crimson ninja paws gripping the top rail of the standee cleanly
    for (const hx of [-0.56, 0.56]) {
      const paw = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.16, 6, 10), ninjaRedMat);
      paw.rotation.z = Math.PI / 2;
      paw.position.set(hx, 1.91, 0.06);
      ninjaG.add(paw);
    }
    ninjaG.add(nBodyG);
    goG.add(ninjaG);

    // 7) LIGHT-GREY / BRUSHED-STEEL RIGHT PORTAL WALL w/ RECESSED SILVER-FRAMED WHITE FIRE DOOR + LEVER + GLOWING EMERALD "KELUAR" + ANGLED FRONT-FACING WALL TV & BRUSHED-STEEL HANDRAIL IN RIGHT RECESS!
    const rightPier = new THREE.Mesh(new THREE.BoxGeometry(2.55, 3.74, 0.36), goPortalLightGreyMat);
    rightPier.position.set(4.02, 1.87, 1.96);
    const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(1.30, 2.38, 0.08), goSteelTrellisMat);
    doorFrame.position.set(4.02, 1.19, 2.13);
    const fireDoor = new THREE.Mesh(new THREE.BoxGeometry(1.16, 2.26, 0.06), goWhiteDoorMat);
    fireDoor.position.set(4.02, 1.15, 2.16);
    const doorLever = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.036, 0.08), goSteelTrellisMat);
    doorLever.position.set(3.58, 1.06, 2.21);
    const keluarBox = new THREE.Mesh(
      new THREE.BoxGeometry(0.76, 0.28, 0.08),
      [
        goDarkFrameMat, goDarkFrameMat, goDarkFrameMat, goDarkFrameMat,
        new THREE.MeshBasicMaterial({ map: createSignBoardTexture('KELUAR', '', '#15803d', '#ffffff', '#86efac', 256, 96), toneMapped: false }),
        goDarkFrameMat
      ]
    );
    keluarBox.position.set(4.02, 2.62, 2.17);
    // Visible black-bezel wall TV monitor shifted cleanly right onto open vestibule cheek (x=2.82, left edge 2.40 > 2.26 golden arch outerR -> ZERO arch lip clipping!) + brushed-steel handrail!
    const innerTv = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.56, 0.06), goDarkFrameMat);
    innerTv.position.set(2.82, 2.22, 1.30);
    innerTv.rotation.y = -0.18;
    const innerTvFace = new THREE.Mesh(
      new THREE.PlaneGeometry(0.76, 0.48),
      new THREE.MeshBasicMaterial({ map: createSignBoardTexture('GAME ON RATES', 'ALL-DAY PASS • RM38', '#0f172a', '#fde047', '#38bdf8', 320, 180) })
    );
    innerTvFace.position.set(2.812, 2.22, 1.336);
    innerTvFace.rotation.y = -0.18;
    const innerRail = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 1.48, 8), goSteelTrellisMat);
    innerRail.rotation.z = Math.PI / 2;
    innerRail.position.set(2.68, 0.96, 1.24);
    for (const rbx of [2.15, 3.05]) {
      const rBrk = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 0.14), goSteelTrellisMat);
      rBrk.position.set(rbx, 0.96, 1.18);
      goG.add(rBrk);
    }
    goG.add(rightPier, doorFrame, fireDoor, doorLever, keluarBox, innerTv, innerTvFace, innerRail);

    root.add(goG);
  }

  // C. S601 WINDLAB Indoor Skydiving (relocated cleanly into wide-open 2F South-Central 1UE plaza at (-166.5, 18.0, 10.8) -> 100% clear of North PJPAC Promenade & NextGen bay!)
  const airRiderGroup = new THREE.Group();
  airRiderGroup.position.set(-166.5, 18.0, 10.8);
  root.add(airRiderGroup);
  addShadow(airRiderGroup, 0, 0, 0, 7.5, 7.5);

  const windPedestal = new THREE.Mesh(new THREE.CylinderGeometry(2.75, 3.05, 0.66, 32), steelDarkMat);
  windPedestal.position.y = 0.33;
  // Intake diffuser stainless mesh floor + radial turbine stator vanes inside pedestal well
  const windDeckCore = new THREE.Mesh(
    new THREE.CylinderGeometry(2.34, 2.34, 0.06, 28),
    new THREE.MeshStandardMaterial({ color: '#1b2638', roughness: 0.38, metalness: 0.85 })
  );
  windDeckCore.position.y = 0.67;
  for (let v = 0; v < 12; v++) {
    const va = (v / 12) * Math.PI * 2;
    const vane = new THREE.Mesh(new THREE.BoxGeometry(2.25, 0.04, 0.14), chromeRodMat);
    vane.position.set(Math.cos(va) * 1.12, 0.70, Math.sin(va) * 1.12);
    vane.rotation.y = -va;
    vane.rotation.x = 0.32;
    airRiderGroup.add(vane);
  }

  // Compact aerodynamic brushed-steel top shroud strictly <= 3.55 local (21.55 world < 21.75!) -> ZERO WINDLAB sign occlusion from 2F-01!
  const windShroudMat = new THREE.MeshStandardMaterial({ color: '#273244', roughness: 0.28, metalness: 0.84, envMapIntensity: 1.25 });
  const windTopCap = new THREE.Mesh(new THREE.CylinderGeometry(2.58, 2.86, 0.28, 32), windShroudMat);
  windTopCap.position.y = 3.41; // Top sits cleanly at local y = 3.55 (world 21.55)!
  const windTopTrim = new THREE.Mesh(new THREE.TorusGeometry(2.82, 0.048, 8, 40), chromeRodMat);
  windTopTrim.rotation.x = Math.PI / 2;
  windTopTrim.position.y = 3.28;

  const windCyanLed = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.0, 2.15, 2.55), toneMapped: false });
  const windOrangeLed = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.65, 0.72, 0.0), toneMapped: false });
  // Prominent vibrant glowing orange (#ff5a00) + cyan (#00e5ff) turbine collar rings on base pedestal & upper shroud (strictly <= 3.55 local!)
  const windBaseOuterOrange = new THREE.Mesh(new THREE.TorusGeometry(2.88, 0.088, 12, 48), windOrangeLed);
  windBaseOuterOrange.rotation.x = Math.PI / 2;
  windBaseOuterOrange.position.y = 0.56;
  const windFloorRing = new THREE.Mesh(new THREE.TorusGeometry(2.48, 0.075, 12, 48), windCyanLed);
  windFloorRing.rotation.x = Math.PI / 2;
  windFloorRing.position.y = 0.69;
  const windFloorInnerRing = new THREE.Mesh(new THREE.TorusGeometry(1.78, 0.052, 8, 36), windOrangeLed);
  windFloorInnerRing.rotation.x = Math.PI / 2;
  windFloorInnerRing.position.y = 0.71;
  const windTopRing = new THREE.Mesh(new THREE.TorusGeometry(2.68, 0.082, 12, 48), windOrangeLed);
  windTopRing.rotation.x = Math.PI / 2;
  windTopRing.position.y = 3.23;
  const windTopOuterLed = new THREE.Mesh(new THREE.TorusGeometry(2.84, 0.068, 12, 48), windCyanLed);
  windTopOuterLed.rotation.x = Math.PI / 2;
  windTopOuterLed.position.y = 3.44;
  airRiderGroup.add(windBaseOuterOrange);

  for (let wBar = 0; wBar < 4; wBar++) {
    const ba = (wBar / 4) * Math.PI * 2 + Math.PI * 0.25;
    const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 2.64, 8), steelDarkMat);
    strut.position.set(Math.cos(ba) * 2.58, 1.98, Math.sin(ba) * 2.58);
    const glowBar = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 2.56, 8), wBar % 2 === 0 ? windCyanLed : windOrangeLed);
    glowBar.position.set(Math.cos(ba) * 2.49, 1.98, Math.sin(ba) * 2.49);
    airRiderGroup.add(strut, glowBar);
  }

  const windGlassTube = new THREE.Mesh(
    new THREE.CylinderGeometry(2.42, 2.42, 2.64, 36, 1, true),
    new THREE.MeshPhysicalMaterial({ color: '#dff4ff', transparent: true, opacity: 0.18, roughness: 0.03, clearcoat: 1.0, side: THREE.FrontSide, depthWrite: false })
  );
  windGlassTube.position.y = 1.98;

  const windVortexMat = createWindTunnelVortexMaterial();
  const windVortexMesh = new THREE.Mesh(new THREE.CylinderGeometry(2.12, 2.12, 2.54, 28, 1, true), windVortexMat);
  windVortexMesh.position.y = 1.98;

  // Translucent swirling upward mist vortex ribbons + tiered vortex mist rings inside the glass flight cylinder!
  const windMistGroup = new THREE.Group();
  windMistGroup.position.y = 0.72;
  const mistRibbonMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(0.58, 0.94, 1.0),
    transparent: true,
    opacity: 0.26,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const mistOrangeMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(1.0, 0.56, 0.22),
    transparent: true,
    opacity: 0.20,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  for (let h = 0; h < 4; h++) {
    const hPts = [];
    const startAng = (h / 4) * Math.PI * 2;
    const rad = h % 2 === 0 ? 1.56 : 1.18;
    for (let k = 0; k <= 24; k++) {
      const t = k / 24;
      const ang = startAng + t * Math.PI * 3.2;
      hPts.push(new THREE.Vector3(Math.cos(ang) * (rad + Math.sin(t * Math.PI) * 0.22), t * 2.45, Math.sin(ang) * (rad + Math.sin(t * Math.PI) * 0.22)));
    }
    const swirl = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(hPts), 36, h % 2 === 0 ? 0.082 : 0.056, 6, false),
      h % 2 === 0 ? mistRibbonMat : mistOrangeMat
    );
    windMistGroup.add(swirl);
  }
  for (let vr = 0; vr < 5; vr++) {
    const t = vr / 4;
    const vortexRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.75 - Math.sin(t * Math.PI) * 0.28, 0.045, 8, 40),
      vr % 2 === 0 ? mistRibbonMat : mistOrangeMat
    );
    vortexRing.rotation.x = Math.PI / 2 + (vr % 2 === 0 ? 0.14 : -0.14);
    vortexRing.rotation.y = vr * 0.55;
    vortexRing.position.y = 0.26 + t * 2.02;
    windMistGroup.add(vortexRing);
  }
  const windTurbineGlow = new THREE.PointLight('#38bdf8', 14, 10, 1.6);
  windTurbineGlow.position.y = 1.85;

  // Real Rigged .glb Human Skydiver hovering horizontally inside the S601 WINDLAB glass wind tunnel!
  const flyerGroup = new THREE.Group();
  const flyerRig = createSculptedHumanRig(267, { allowBag: false, idlePose: true, shirtHex: '#ea580c', pantsHex: '#0f172a' });
  flyerRig.group.rotation.x = Math.PI * 0.46;
  flyerRig.group.position.set(0, -0.1, -0.78);
  flyerGroup.add(flyerRig.group);
  flyerGroup.position.y = 1.92;
  airRiderGroup.add(
    windPedestal, windDeckCore, windTopCap, windTopTrim,
    windFloorRing, windFloorInnerRing, windTopRing, windTopOuterLed,
    windGlassTube, windVortexMesh, windMistGroup, windTurbineGlow, flyerGroup
  );

  // WINDLAB Flight Schedule Screen + Viewing Bench (compactly tucked beside cylinder on solid 2F plaza, parented inside airRiderGroup!)
  const schedStand = new THREE.Mesh(new THREE.BoxGeometry(1.4, 2.0, 0.22), steelDarkMat);
  schedStand.position.set(3.65, 1.0, 0.0);
  const schedFace = new THREE.Mesh(
    new THREE.PlaneGeometry(1.22, 0.76),
    new THREE.MeshBasicMaterial({ map: createSignBoardTexture('WINDLAB SCHEDULE', 'NEXT FLIGHT: 14:30 • 250 KM/H', '#0f172a', '#ffffff', '#38bdf8') })
  );
  schedFace.rotation.y = Math.PI;
  schedFace.position.set(3.65, 1.45, -0.12);
  const viewBench = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.48, 0.88), new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.55 }));
  viewBench.position.set(0.0, 0.24, -4.1);
  airRiderGroup.add(schedStand, schedFace, viewBench);

  // 2F 1UE PJPAC Box Office (S611) tucked cleanly against West PJPAC foyer at (-179.4, 18.0, 2.2) — 100% clear of North PJPAC Promenade & NextGen bay!
  {
    const pjpacGroup = new THREE.Group();
    pjpacGroup.position.set(-179.4, 18.0, 2.2);
    const pjpacBlackMat = new THREE.MeshStandardMaterial({ color: '#14161c', roughness: 0.30, metalness: 0.36 });
    const pjpacCanaryMat = new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.26, metalness: 0.14, envMapIntensity: 0.95 });
    const pjpacLedMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.15, 1.58, 0.45), toneMapped: false });

    const kickBase = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.12, 2.66), pjpacBlackMat);
    kickBase.position.set(0, 0.06, 0);
    const underLed = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.042, 2.74), pjpacLedMat);
    underLed.position.set(0.02, 0.13, 0);
    const counterBody = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.88, 2.80), pjpacBlackMat);
    counterBody.position.set(0, 0.58, 0);
    counterBody.castShadow = true;
    // Canary-yellow architectural side wraps & sculpted front valence bar matching PJPAC S611 theatre marquee!
    for (const sz of [-1.42, 1.42]) {
      const sideWrap = new THREE.Mesh(new THREE.BoxGeometry(1.04, 1.04, 0.12), pjpacCanaryMat);
      sideWrap.position.set(0, 0.54, sz);
      pjpacGroup.add(sideWrap);
    }
    const yellowBandTop = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.09, 2.94), pjpacCanaryMat);
    yellowBandTop.position.set(0, 1.04, 0);
    const lipLed = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.032, 2.76), pjpacLedMat);
    lipLed.position.set(0.51, 0.98, 0);
    const counterTop = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.045, 2.88), pjpacBlackMat);
    counterTop.position.set(0, 1.105, 0);

    const pjpacSign = new THREE.Mesh(
      new THREE.PlaneGeometry(2.38, 0.66),
      new THREE.MeshBasicMaterial({ map: createSignBoardTexture('PJPAC BOX OFFICE', 'S611 • ONETIX LIVE SHOWS', '#101218', '#fde68a', '#facc15') })
    );
    pjpacSign.rotation.y = Math.PI / 2;
    pjpacSign.position.set(0.495, 0.58, 0);

    // Dual glowing ticketing monitor screens + card readers on countertop!
    const ticketUiTex = createSignBoardTexture('ONETIX SEAT MAP', 'STAGE 1 • TONIGHT 20:00', '#0f172a', '#67e8f9', '#facc15', 512, 256);
    const ticketUiMat = new THREE.MeshBasicMaterial({ map: ticketUiTex });
    for (const mz of [-0.66, 0.66]) {
      const mBase = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.03, 0.22), pjpacBlackMat);
      mBase.position.set(0.05, 1.14, mz);
      const mNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, 0.22, 8), chromeRodMat);
      mNeck.position.set(0.02, 1.25, mz);
      const mFrame = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.36, 0.54), pjpacBlackMat);
      mFrame.position.set(0.05, 1.42, mz);
      mFrame.rotation.z = -0.14;
      const mScrFront = new THREE.Mesh(new THREE.PlaneGeometry(0.48, 0.30), ticketUiMat);
      mScrFront.rotation.y = Math.PI / 2;
      mScrFront.rotation.x = 0;
      mScrFront.position.set(0.085, 1.42, mz);
      const mScrBack = new THREE.Mesh(new THREE.PlaneGeometry(0.48, 0.30), ticketUiMat);
      mScrBack.rotation.y = -Math.PI / 2;
      mScrBack.position.set(0.015, 1.42, mz);
      const cardPad = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.06, 0.10), pjpacCanaryMat);
      cardPad.position.set(0.32, 1.15, mz + 0.18);
      pjpacGroup.add(mBase, mNeck, mFrame, mScrFront, mScrBack, cardPad);
    }

    const pjpacStaff = createArticulatedPerson({ shirt: '#18181b', pants: '#0f172a' });
    pjpacStaff.position.set(-0.76, 0, 0.0);
    pjpacStaff.rotation.y = Math.PI / 2;

    const pjpacGlow = new THREE.PointLight('#ffd86b', 9.0, 7.5, 1.65);
    pjpacGlow.position.set(0.85, 0.65, 0);

    pjpacGroup.add(kickBase, underLed, counterBody, yellowBandTop, lipLed, counterTop, pjpacSign, pjpacStaff, pjpacGlow);
    root.add(pjpacGroup);
  }

  // ==========================================================================
  // 2D. 2F 1UE PJPAC WEST FOYER COFFER ACCENT (De-cluttered for Round-31 POV-09: removed pergola bars, 6 yellow ceiling boxes, 2 grey '+' columns, double-stacked sign & 4 boxy sofas!)
  // ==========================================================================
  // Animated cobalt -> cyan backlit ceiling coffer material (1 draw call, updated smoothly in update() when visible!)
  const pjpacCofferMat = new THREE.MeshStandardMaterial({
    color: '#38bdf8',
    emissive: new THREE.Color('#1d4ed8'),
    emissiveIntensity: 0.82,
    roughness: 0.24,
    metalness: 0.08
  });
  const pjpacSkybridgeGroup = new THREE.Group();
  pjpacSkybridgeGroup.position.set(-174.0, 18.0, 1.0);
  {
    const slateFloorMat = new THREE.MeshStandardMaterial({ color: '#262b33', roughness: 0.84, metalness: 0.04 });
    const lightOakRibMat = new THREE.MeshStandardMaterial({ color: '#cfa373', roughness: 0.44, metalness: 0.04 });

    // Clean sleek dark-slate West PJPAC foyer threshold pad & recessed backlit ceiling coffer strictly South of z=-6.5 (worldX -181.6..-174.8, worldZ -3.2..+5.6 -> ZERO POV-09 / NextGen clash!)
    const lobbyPad = new THREE.Mesh(new THREE.PlaneGeometry(6.8, 8.8), slateFloorMat);
    lobbyPad.rotation.x = -Math.PI / 2;
    lobbyPad.position.set(-4.2, 0.010, 0.2);
    lobbyPad.receiveShadow = true;
    pjpacSkybridgeGroup.add(lobbyPad);

    const cofferGlowPlane = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 8.2), pjpacCofferMat);
    cofferGlowPlane.rotation.x = Math.PI / 2;
    cofferGlowPlane.position.set(-5.0, 4.96, 0.2);
    cofferGlowPlane.userData.noMerge = true;
    pjpacSkybridgeGroup.add(cofferGlowPlane);

    // Subtle curved light-oak entry wall ribs strictly flanking the West PJPAC foyer piers (world z = -3.4..-2.0 & +4.2..+5.6)
    for (const rz of [-4.4, -3.9, -3.4, 3.4, 3.9, 4.4]) {
      const ribPts = [
        new THREE.Vector3(-7.15, 0.05, rz),
        new THREE.Vector3(-7.15, 3.25, rz),
        new THREE.Vector3(-6.96, 4.05, rz),
        new THREE.Vector3(-6.40, 4.65, rz),
        new THREE.Vector3(-5.55, 4.92, rz)
      ];
      const rib = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ribPts), 12, 0.052, 6, false), lightOakRibMat);
      pjpacSkybridgeGroup.add(rib);
    }
  }
  root.add(pjpacSkybridgeGroup);

  // 2F 1UE Courtyard Alcove: Curved Slate-Blue Upholstered Banquette on White Calacatta Marble Plinth Wrapping a Fiddle-Leaf Fig Tree (#130-#131!)
  // Seated cleanly on SOLID 2F floor at x = -151.6, z = 13.8 (1.32m clear west of getChessCourtyardVoid(3) xMin = -148.5 & 3.35m clear of 2F-01 at (-151.0, 10.5)!)
  {
    const alcoveG = new THREE.Group();
    alcoveG.position.set(-151.6, 18.0, 13.8);
    const calacattaMat = new THREE.MeshStandardMaterial({ color: '#f3f1ec', roughness: 0.22, metalness: 0.05, envMapIntensity: 1.05 });
    const slateBlueMat = new THREE.MeshStandardMaterial({ color: '#4a5d73', roughness: 0.78, metalness: 0.04 });
    const figPotMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.34, metalness: 0.06 });
    const figLeafMat = new THREE.MeshStandardMaterial({ color: '#245c36', roughness: 0.42, metalness: 0.04, side: THREE.DoubleSide });

    // Curved Calacatta marble raised plinth
    const marblePlinth = new THREE.Mesh(new THREE.CylinderGeometry(1.72, 1.78, 0.14, 24), calacattaMat);
    marblePlinth.position.y = 0.07;
    marblePlinth.receiveShadow = true;
    alcoveG.add(marblePlinth);

    // 10-segment wraparound curved slate-blue upholstered banquette spanning 250 deg opening toward the concourse
    for (let s = 0; s < 10; s++) {
      const ang = -Math.PI * 0.70 + (s / 9) * Math.PI * 1.40;
      const seatX = Math.cos(ang) * 1.38;
      const seatZ = Math.sin(ang) * 1.38;
      const seg = new THREE.Group();
      seg.position.set(seatX, 0.14, seatZ);
      seg.rotation.y = -ang + Math.PI * 0.5;
      const cushion = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.34, 0.58), slateBlueMat);
      cushion.position.y = 0.17;
      const backrest = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.46, 0.16), slateBlueMat);
      backrest.position.set(0, 0.52, -0.22);
      backrest.rotation.x = -0.10;
      seg.add(cushion, backrest);
      alcoveG.add(seg);
    }
    // Central white cylindrical planter drum + lush sculpted fiddle-leaf fig tree (Ficus lyrata)
    const figDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.78, 0.88, 20), figPotMat);
    figDrum.position.y = 0.58;
    const figSoil = new THREE.Mesh(new THREE.CylinderGeometry(0.70, 0.70, 0.04, 16), new THREE.MeshStandardMaterial({ color: '#3b2c20', roughness: 0.94 }));
    figSoil.position.y = 1.01;
    alcoveG.add(figDrum, figSoil);
    for (let b = 0; b < 3; b++) {
      const ba = (b / 3) * Math.PI * 2 + 0.4;
      const stemCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(Math.cos(ba) * 0.08, 1.02, Math.sin(ba) * 0.08),
        new THREE.Vector3(Math.cos(ba) * 0.24, 2.05 + b * 0.18, Math.sin(ba) * 0.24),
        new THREE.Vector3(Math.cos(ba) * 0.46, 2.95 + b * 0.22, Math.sin(ba) * 0.46)
      ]);
      const stem = new THREE.Mesh(new THREE.TubeGeometry(stemCurve, 8, 0.042, 6, false), botMats.trunkMat);
      alcoveG.add(stem);
      for (let lf = 0; lf < 10; lf++) {
        const la = (lf / 10) * Math.PI * 2 + b * 1.1;
        const leaf = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.52), figLeafMat);
        leaf.position.set(
          Math.cos(ba) * 0.42 + Math.cos(la) * (0.22 + (lf % 3) * 0.18),
          2.45 + b * 0.18 + (lf % 4) * 0.22,
          Math.sin(ba) * 0.42 + Math.sin(la) * (0.22 + (lf % 3) * 0.18)
        );
        leaf.rotation.set(0.45 + (lf % 3) * 0.18, la, 0.25);
        leaf.castShadow = false;
        alcoveG.add(leaf);
      }
    }
    root.add(alcoveG);
  }

  // 3F 1UE NORTH: OPEN-AIR SKYWALKER TERRACE (#094-#097 — Emerald-Teal Turf, 12x12 Instanced Silver-Sphere Feature Wall & Glowing SKYWALKER Sign!)
  // Positioned cleanly at (-167.5, 24.0, -30.2) (>8m west of Saranghae leftCurveBays wingWall & flush with 3F 1UE North doorway x=-171.5..-163.5, z=-24.4!)
  const skywalkerGroup = new THREE.Group();
  skywalkerGroup.position.set(-167.5, 24.0, -30.2);
  {
    const tealTurfMat = new THREE.MeshStandardMaterial({ color: '#0f766e', roughness: 0.90, metalness: 0.0 });
    const deckCopingMat = new THREE.MeshStandardMaterial({ color: '#e5dfd3', roughness: 0.68, metalness: 0.04 });
    const charcoalWallMat = new THREE.MeshStandardMaterial({ color: '#22262e', roughness: 0.76, metalness: 0.12 });
    const sphereSilverMat = new THREE.MeshStandardMaterial({
      color: '#f1f5f9',
      roughness: 0.14,
      metalness: 0.90,
      envMapIntensity: 1.65
    });
    const swGlassMat = new THREE.MeshPhysicalMaterial({
      color: '#d8f1ee',
      transparent: true,
      opacity: 0.30,
      roughness: 0.06,
      metalness: 0.12,
      clearcoat: 1.0,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    const swRailMat = new THREE.MeshStandardMaterial({ color: '#d8e0e8', roughness: 0.20, metalness: 0.88 });

    // Open-air emerald-teal turf deck extending flush to 3F 1UE North wall threshold (z_local = -5.6..+6.0 -> world z = -35.8..-24.2!)
    const swDeck = new THREE.Mesh(new THREE.BoxGeometry(10.6, 0.36, 11.6), tealTurfMat);
    swDeck.position.set(0, -0.17, 0.2);
    swDeck.receiveShadow = true;
    const swRimN = new THREE.Mesh(new THREE.BoxGeometry(10.8, 0.38, 0.32), deckCopingMat);
    swRimN.position.set(0, -0.16, -5.55);
    const swRimW = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.38, 11.8), deckCopingMat);
    swRimW.position.set(-5.35, -0.16, 0.2);
    const swRimE = swRimW.clone();
    swRimE.position.x = 5.35;
    skywalkerGroup.add(swDeck, swRimN, swRimW, swRimE);

    // Perimeter low-iron glass balustrade overlooking One World Hotel & Saranghae Bridge (flush up to 3F North doorway threshold!)
    const glassW = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.08, 11.4), swGlassMat);
    glassW.position.set(-5.22, 0.56, 0.2);
    const glassE = glassW.clone();
    glassE.position.x = 5.22;
    const railW = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 11.5, 8), swRailMat);
    railW.rotation.x = Math.PI / 2;
    railW.position.set(-5.22, 1.12, 0.2);
    const railE = railW.clone();
    railE.position.x = 5.22;
    skywalkerGroup.add(glassW, glassE, railW, railE);

    // Matte-charcoal concrete feature wall along North terrace edge facing South (+Z) toward 3F 1UE entrance
    const featWall = new THREE.Mesh(new THREE.BoxGeometry(6.0, 3.65, 0.30), charcoalWallMat);
    featWall.position.set(0, 1.84, -5.15);
    skywalkerGroup.add(featWall);

    // 144 (12x12) Gleaming Silver-White 3D Metallic Spheres via 1 InstancedMesh draw call (#097!)
    const sphereGeo = new THREE.SphereGeometry(0.115, 10, 8);
    const sphereInst = new THREE.InstancedMesh(sphereGeo, sphereSilverMat, 144);
    sphereInst.castShadow = false;
    sphereInst.frustumCulled = false;
    sphereInst.userData.noMerge = true;
    const swDummy = new THREE.Object3D();
    let sIdx = 0;
    for (let row = 0; row < 12; row++) {
      for (let col = 0; col < 12; col++) {
        swDummy.position.set(-2.53 + col * 0.46, 0.34 + row * 0.28, -4.94);
        swDummy.scale.setScalar(1.0);
        swDummy.updateMatrix();
        sphereInst.setMatrixAt(sIdx++, swDummy.matrix);
      }
    }
    sphereInst.instanceMatrix.needsUpdate = true;
    skywalkerGroup.add(sphereInst);

    // Glowing Yellow/Cyan "SKYWALKER" Lettering Sign mounted proud of the 12x12 silver sphere matrix (#097!)
    const swSignTex = (() => {
      const c = document.createElement('canvas');
      c.width = 1024;
      c.height = 256;
      const ctx = c.getContext('2d');
      ctx.clearRect(0, 0, 1024, 256);
      // Soft cyan outer halo + bright yellow-gold bold typographic letters
      ctx.shadowColor = '#22d3ee';
      ctx.shadowBlur = 22;
      ctx.fillStyle = '#fde047';
      ctx.font = '900 124px "Inter", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      fitFillText(ctx, 'SKYWALKER', 512, 118, 856);
      ctx.shadowBlur = 12;
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(150, 192, 724, 12);
      ctx.fillStyle = '#e0f2fe';
      ctx.font = '700 28px "Inter", Arial, sans-serif';
      fitFillText(ctx, '1 UTAMA E  •  LEVEL 3 OPEN-AIR TERRACE', 512, 228, 856);
      return tagSignageTexture(new THREE.CanvasTexture(c));
    })();
    const swSignMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(5.2, 1.32),
      new THREE.MeshBasicMaterial({ map: swSignTex, transparent: true, alphaTest: 0.08, side: THREE.DoubleSide })
    );
    swSignMesh.position.set(0, 2.28, -4.76);
    skywalkerGroup.add(swSignMesh);

    // Flanking matte-charcoal square planters with lush tropical broadleaf greenery (#097!)
    for (const px of [-3.75, 3.75]) {
      const swPot = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.36, 0.72, 4), charcoalWallMat);
      swPot.rotation.y = Math.PI / 4;
      swPot.position.set(px, 0.36, -4.65);
      const swPlant = createTropicalPlant(0.56, 1.45, 7, 0.04, px < 0);
      swPlant.position.set(px, 0.72, -4.65);
      skywalkerGroup.add(swPot, swPlant);
    }
    // Two sleek outdoor terrace benches facing the One World Hotel skyline
    for (const bx of [-2.4, 2.4]) {
      const bSeat = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.12, 0.56), deckCopingMat);
      bSeat.position.set(bx, 0.45, 0.4);
      const bLegL = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.42, 0.48), charcoalWallMat);
      bLegL.position.set(bx - 0.85, 0.21, 0.4);
      const bLegR = bLegL.clone();
      bLegR.position.x = bx + 0.85;
      skywalkerGroup.add(bSeat, bLegL, bLegR);
    }
  }
  root.add(skywalkerGroup);

  interactables.push({
    id: 'skywalker-terrace',
    position: new THREE.Vector3(-167.5, 25.2, -30.2),
    radius: 7.5,
    priority: 4,
    prompt: '[E] Enjoy 3F SKYWALKER Open-Air Terrace & One World Hotel View (+150 UPoints)',
    actionType: 'visit-skywalker'
  });

  // ==========================================================================
  // ROUND-21 3D SUB-ANCHOR & ATTRACTION STOREFRONT SHOWCASE INTERIORS
  // (NEXT GEN 1F/2F Rainbow Play Tubes & Ball Pits, WINDLAB Flight Briefing Pods,
  //  MISSION Q Cyber-Vault Escape Room, HARVEY NORMAN 8K OLED & Gaming PC Lab,
  //  TOYS"R"US Geoffrey Giraffe & Gachapon Wonderland, JD SPORTS / NIKE Sneaker Portals)
  // ==========================================================================
  {
    const r21RainbowCols = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#38bdf8', '#a855f7', '#ec4899'];
    const r21RainbowMats = r21RainbowCols.map(
      (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.24, metalness: 0.12 })
    );
    const r21NeonMats = r21RainbowCols.map(
      (c) => new THREE.MeshBasicMaterial({ color: c })
    );
    const r21DarkMat = new THREE.MeshStandardMaterial({ color: '#111827', roughness: 0.32, metalness: 0.55 });
    const r21WhiteMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.28, metalness: 0.08 });
    const r21GoldNeon = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.75, 0.35), toneMapped: false });
    const r21CyanNeon = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.2, 2.0, 2.55), toneMapped: false });
    const r21PinkNeon = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 0.35, 1.45), toneMapped: false });

    // 1. NEXT GEN [FAMILY EDUTAINMENT PARK] (2F South S606 Ninja Arena & 1F North F602-F603 — 2F North z=-21.65 removed per #550 so POV-09 Saranghae Bridge / One World Hotel vista stays 100% open!)
    const nextGenShowcases = [
      { x: -171.60, y: 18.08, z: 21.65, rotY: Math.PI, span: 18.0 },
      { x: -157.28, y: 12.08, z: -21.65, rotY: 0, span: 13.2 }
    ];
    for (const ngCfg of nextGenShowcases) {
      const ng = new THREE.Group();
      ng.position.set(ngCfg.x, ngCfg.y, ngCfg.z);
      ng.rotation.y = ngCfg.rotY;

      // Soft pastel padded play-zone floor mat & glowing rainbow portal arch
      const playMat = new THREE.Mesh(
        new THREE.BoxGeometry(ngCfg.span * 0.88, 0.06, 2.35),
        new THREE.MeshStandardMaterial({ color: '#1e1b4b', roughness: 0.45 })
      );
      playMat.position.y = 0.03;
      ng.add(playMat);

      // 2-tier multi-tower climbing gym frames with colorful padded platforms & safety netting
      for (let tIdx = 0; tIdx < 3; tIdx++) {
        const tx = (tIdx - 1) * (ngCfg.span * 0.27);
        const towerPod = new THREE.Mesh(new THREE.BoxGeometry(2.1, 2.95, 1.65), r21RainbowMats[(tIdx * 2) % 7]);
        towerPod.position.set(tx, 1.52, -0.25);
        const podWindow = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 1.72, 16), r21NeonMats[(tIdx * 2 + 3) % 7]);
        podWindow.rotation.x = Math.PI / 2;
        podWindow.position.set(tx, 2.05, -0.25);
        ng.add(towerPod, podWindow);
      }

      // Iconic elevated rainbow tube bridge & helical spiral tube slide pouring into a colorful ball-pit pool!
      for (let r = 0; r < 7; r++) {
        const ringTube = new THREE.Mesh(
          new THREE.CylinderGeometry(0.58, 0.58, 0.52, 18),
          r21RainbowMats[r]
        );
        ringTube.rotation.z = Math.PI / 2;
        ringTube.position.set(-1.65 + r * 0.55, 2.28, 0.15);
        ng.add(ringTube);
      }
      const spiralPts = [];
      for (let k = 0; k <= 16; k++) {
        const u = k / 16;
        spiralPts.push(
          new THREE.Vector3(
            2.2 + Math.cos(u * Math.PI * 1.85) * 0.85,
            2.55 - u * 2.15,
            0.10 + Math.sin(u * Math.PI * 1.85) * 0.65
          )
        );
      }
      const spiralSlide = new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(spiralPts), 28, 0.38, 12, false),
        r21RainbowMats[2]
      );
      // Ball-pit corral filled with colorful spheres + Ninja warrior stepping pods
      const pitRim = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.42, 1.35), r21RainbowMats[4]);
      pitRim.position.set(-2.2, 0.24, 0.35);
      ng.add(spiralSlide, pitRim);
      for (let b = 0; b < 18; b++) {
        const ball = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 8), r21RainbowMats[b % 7]);
        ball.position.set(-3.5 + (b % 6) * 0.52, 0.46 + (b % 2) * 0.08, 0.05 + Math.floor(b / 6) * 0.32);
        ng.add(ball);
      }
      const ngSign = new THREE.Mesh(
        new THREE.PlaneGeometry(4.6, 0.72),
        new THREE.MeshBasicMaterial({
          map: createSignBoardTexture('NEXT GEN • EDUTAINMENT PARK', 'NINJA ARENA • RAINBOW SLIDES • KIDS CAFE', '#1e1b4b', '#fef08a', '#ec4899', 768, 128)
        })
      );
      ngSign.position.set(0, 3.38, 0.62);
      ng.add(ngSign);
      root.add(ng);
    }

    // (Round-31 Phase 5 #550: removed legacy 2F North S601 WINDLAB flight-gear locker wall at z=-21.65 that blocked One World Hotel outside POV-09's North curtain wall — WINDLAB cylinder + schedule stand now live cleanly on 2F South plaza at (-166.5, 18.0, 10.8)!)

    // 3. F625 MISSION Q ESCAPE ROOM CYBER-VAULT PORTAL & PUZZLE PEDESTALS (1F 1UE East-South wall x=-130.8, z=15.0)
    {
      const mq = new THREE.Group();
      mq.position.set(-129.95, 12.08, 15.0);
      mq.rotation.y = -Math.PI / 2;

      // Giant Circular Bank/Cyber Vault Cog Door with Concentric Glowing Gold & Cyan Puzzle Rings
      const vaultPlate = new THREE.Mesh(new THREE.BoxGeometry(7.8, 3.45, 0.22), r21DarkMat);
      vaultPlate.position.set(0, 1.75, -0.42);
      const vaultDoor = new THREE.Mesh(
        new THREE.CylinderGeometry(1.38, 1.38, 0.28, 28),
        new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.25, metalness: 0.85 })
      );
      vaultDoor.rotation.x = Math.PI / 2;
      vaultDoor.position.set(0, 1.78, -0.26);
      const outerCog = new THREE.Mesh(new THREE.TorusGeometry(1.42, 0.075, 8, 24), r21GoldNeon);
      outerCog.position.set(0, 1.78, -0.12);
      const innerCog = new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.055, 8, 20), r21CyanNeon);
      innerCog.position.set(0, 1.78, -0.10);
      const mqHeader = new THREE.Mesh(
        new THREE.PlaneGeometry(3.8, 0.65),
        new THREE.MeshBasicMaterial({
          map: createSignBoardTexture('MISSION Q • ESCAPE ROOM', 'SOLVE THE VAULT • 60:00 COUNTDOWN', '#0f172a', '#fde047', '#38bdf8', 640, 128)
        })
      );
      mqHeader.position.set(0, 3.25, -0.10);
      mq.add(vaultPlate, vaultDoor, outerCog, innerCog, mqHeader);

      // 2 Illuminated Mystery Puzzle Pedestals Flanking the Vault Door
      for (const px of [-2.45, 2.45]) {
        const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.42, 1.02, 12), r21DarkMat);
        ped.position.set(px, 0.51, 0.12);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.032, 6, 18), px < 0 ? r21CyanNeon : r21PinkNeon);
        ring.rotation.x = Math.PI / 2;
        ring.position.set(px, 1.03, 0.12);
        const artifact = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), px < 0 ? r21GoldNeon : r21CyanNeon);
        artifact.position.set(px, 1.38, 0.12);
        mq.add(ped, ring, artifact);
      }
      root.add(mq);
    }

    // 4. S101 HARVEY NORMAN 8K OLED HOME THEATRE & RGB GAMING PC SHOWCASE (2F Old Wing West x=-125.8, z=-15.8)
    {
      const hn = new THREE.Group();
      hn.position.set(-126.65, 18.08, -15.8);
      hn.rotation.y = Math.PI / 2;

      // 98" 8K OLED Cinema Media Wall + Ambient Halo + Dolby Atmos Soundbar
      const tvFrame = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.95, 0.10), r21DarkMat);
      tvFrame.position.set(-2.4, 1.92, -0.35);
      const tvHalo = new THREE.Mesh(new THREE.BoxGeometry(3.56, 2.10, 0.04), r21CyanNeon);
      tvHalo.position.set(-2.4, 1.92, -0.41);
      const tvScreen = new THREE.Mesh(
        new THREE.PlaneGeometry(3.26, 1.82),
        new THREE.MeshBasicMaterial({
          map: createSignBoardTexture('HARVEY NORMAN • 8K OLED', 'DOLBY VISION • HOME CINEMA & GAMING PC LAB', '#090d16', '#38bdf8', '#ef4444', 1024, 512)
        })
      );
      tvScreen.position.set(-2.4, 1.92, -0.29);
      const consoleCredenza = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.56, 0.58), r21DarkMat);
      consoleCredenza.position.set(-2.4, 0.28, -0.15);
      // RGB Gaming PC Battle-Station on Right Bay
      const gamingDesk = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.78, 0.82), r21DarkMat);
      gamingDesk.position.set(2.4, 0.39, -0.05);
      const deskLed = new THREE.Mesh(new THREE.BoxGeometry(2.66, 0.05, 0.86), r21PinkNeon);
      deskLed.position.set(2.4, 0.78, -0.05);
      for (const mx of [1.75, 3.05]) {
        const pcCase = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.52, 0.48), r21DarkMat);
        pcCase.position.set(mx, 1.06, -0.12);
        const pcFan = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.025, 6, 16), mx < 2.4 ? r21CyanNeon : r21PinkNeon);
        pcFan.position.set(mx, 1.06, 0.13);
        hn.add(pcCase, pcFan);
      }
      hn.add(tvFrame, tvHalo, tvScreen, consoleCredenza, gamingDesk, deskLed);
      root.add(hn);
    }

    // 5. S140 TOYS"R"US GEOFFREY THE GIRAFFE MASCOT & GACHAPON WONDERLAND (2F Old Wing South x=-105.28, recessed strictly inside z>=22.2!)
    {
      const tru = new THREE.Group();
      tru.position.set(-105.28, 18.08, 24.05);
      tru.rotation.y = Math.PI;
      const giraffeMat = new THREE.MeshStandardMaterial({ color: '#f59e0b', roughness: 0.38 });
      const spotBrownMat = new THREE.MeshStandardMaterial({ color: '#78350f', roughness: 0.48 });

      // Sculpted 2.65m Geoffrey the Giraffe Mascot Statue on Star Podium
      const gPodium = new THREE.Mesh(new THREE.CylinderGeometry(0.88, 0.96, 0.24, 20), r21RainbowMats[4]);
      gPodium.position.set(-3.6, 0.12, 0.25);
      const gTorso = new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 0.65, 6, 12), giraffeMat);
      gTorso.rotation.x = Math.PI * 0.36;
      gTorso.position.set(-3.6, 1.12, 0.20);
      const gNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.20, 1.25, 10), giraffeMat);
      gNeck.rotation.x = -0.22;
      gNeck.position.set(-3.6, 1.88, 0.48);
      const gHead = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 10), giraffeMat);
      gHead.scale.set(0.85, 0.95, 1.35);
      gHead.position.set(-3.6, 2.48, 0.66);
      for (const lx of [-3.82, -3.38]) {
        for (const lz of [-0.05, 0.45]) {
          const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.055, 0.95, 8), giraffeMat);
          leg.position.set(lx, 0.62, lz);
          tru.add(leg);
        }
        const horn = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.02, 0.18, 6), spotBrownMat);
        horn.position.set(lx * 0.2 + -2.88, 2.70, 0.62);
        tru.add(horn);
      }
      for (const [sx, sy, sz] of [[-3.30, 1.15, 0.18], [-3.88, 1.18, 0.26], [-3.46, 1.76, 0.44], [-3.74, 2.02, 0.52]]) {
        const spot = new THREE.Mesh(new THREE.SphereGeometry(0.085, 6, 6), spotBrownMat);
        spot.position.set(sx, sy, sz);
        tru.add(spot);
      }
      tru.add(gPodium, gTorso, gNeck, gHead);

      // 2-Tier 16-Machine Gachapon Capsule Wall + Giant Colorful Toy Bricks Display Island
      for (let row = 0; row < 2; row++) {
        for (let col = 0; col < 8; col++) {
          const gx = -1.2 + col * 0.72;
          const gy = 0.56 + row * 0.92;
          const gBox = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.84, 0.52), r21RainbowMats[(col + row * 3) % 7]);
          gBox.position.set(gx, gy, -0.65);
          const gWin = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.42, 0.55), r21WhiteMat);
          gWin.position.set(gx, gy + 0.14, -0.65);
          tru.add(gBox, gWin);
        }
      }
      for (let b = 0; b < 5; b++) {
        const brick = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.46, 0.56), r21RainbowMats[b]);
        brick.position.set(1.2 + (b % 3) * 1.05, 0.24 + Math.floor(b / 3) * 0.46, 0.35);
        tru.add(brick);
      }
      root.add(tru);
    }

    // 6. S305A JD SPORTS ("KING OF TRAINERS") & S306 NIKE LED SNEAKER PORTALS (2F New Wing North z=-23.2 — sized strictly inside each single-brand bay!)
    for (const spCfg of [
      { x: 39.14, y: 18.08, z: -24.80, span: 8.4, neon: r21GoldNeon, title: 'JD • KING OF TRAINERS', sub: 'EXCLUSIVE AIR MAX • JORDAN • DUNK LAB' },
      { x: 60.18, y: 18.08, z: -24.80, span: 10.4, neon: r21PinkNeon, title: 'NIKE • JORDAN FLIGHT LAB', sub: 'AIR ZOOM • PEGASUS • RUNNING INNOVATION' }
    ]) {
      const spG = new THREE.Group();
      spG.position.set(spCfg.x, spCfg.y, spCfg.z);
      // 3 Glowing LED Portal Ribs + 3 Levitating Sneaker Showcase Pedestals
      for (const rx of [-spCfg.span * 0.34, 0, spCfg.span * 0.34]) {
        const portalRib = new THREE.Mesh(new THREE.BoxGeometry(2.1, 2.95, 0.14), spCfg.neon);
        portalRib.position.set(rx, 1.50, -0.55);
        const innerBlack = new THREE.Mesh(new THREE.BoxGeometry(1.86, 2.74, 0.18), r21DarkMat);
        innerBlack.position.set(rx, 1.48, -0.54);
        const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 0.92, 16), r21DarkMat);
        pod.position.set(rx, 0.46, 0.28);
        const podHalo = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.032, 6, 20), spCfg.neon);
        podHalo.rotation.x = Math.PI / 2;
        podHalo.position.set(rx, 0.93, 0.28);
        // Oversized Hero Sneaker Display on Pedestal
        const sole = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.09, 0.24), r21WhiteMat);
        sole.position.set(rx, 1.06, 0.28);
        const upper = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.22, 0.22), spCfg.neon === r21GoldNeon ? r21RainbowMats[2] : r21RainbowMats[0]);
        upper.position.set(rx - 0.04, 1.20, 0.28);
        spG.add(portalRib, innerBlack, pod, podHalo, sole, upper);
      }
      const spHeader = new THREE.Mesh(
        new THREE.PlaneGeometry(4.4, 0.68),
        new THREE.MeshBasicMaterial({
          map: createSignBoardTexture(spCfg.title, spCfg.sub, '#09090b', '#ffffff', '#facc15', 768, 128)
        })
      );
      spHeader.position.set(0, 3.28, -0.42);
      spG.add(spHeader);
      root.add(spG);
    }

    // ========================================================================
    // ROUND-22 3D STOREFRONT HERO SHOWCASES (#74 & #75):
    // 1) 2F HOME'S HARMONY (S319A, x=169.01, y=18.08, z=-24.45)
    // 2) G/1F LULULEMON • PURAS (G311-G312 Oval Atrium South view, x=126.86, y=6.08, z=24.45)
    // 3) 1F/2F TANYU GRILLED FISH 探鱼 (F337-F338 Oval Atrium South view, x=143.52, y=12.08, z=24.45)
    // 4) LG & 5F SEALANTIS SCUBA PRO SHOP & ENTERTAINMENT ZONE SHOWCASES
    // 5) 1F YAMAHA MUSIC SCHOOL CONCERT GRAND PIANO (F618) & 2F MACHINES (S309-S310)
    // ========================================================================

    // R22-1. 2F HOME'S HARMONY (S319A, x=169.01, y=18.08, z=-24.95, side='N', rotY=0 — strictly behind z=-23.2 storefront glass!)
    //        Luxury Dressed King Bed with Quilted Champagne Headboard, Pillows, Duvet Throw, Drapery Swatch Wall & Floral Island!
    {
      const hh = new THREE.Group();
      hh.position.set(169.01, 18.08, -24.95);
      const linenCreamMat = new THREE.MeshStandardMaterial({ color: '#f5efe6', roughness: 0.46 });
      const duvetGoldMat = new THREE.MeshStandardMaterial({ color: '#c8a97e', roughness: 0.42, metalness: 0.08 });
      const walnutBedMat = new THREE.MeshStandardMaterial({ color: '#5c4028', roughness: 0.38 });
      const velvetTaupeMat = new THREE.MeshStandardMaterial({ color: '#8c7a6b', roughness: 0.52 });

      // King Bed Frame + Tufted Headboard + Mattress + Layered Pillows & Folded Duvet Runner
      const bedFrame = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.34, 2.15), walnutBedMat);
      bedFrame.position.set(-0.85, 0.17, 0.05);
      const headboard = new THREE.Mesh(new THREE.BoxGeometry(2.42, 1.48, 0.18), velvetTaupeMat);
      headboard.position.set(-0.85, 0.78, -0.98);
      const mattress = new THREE.Mesh(new THREE.BoxGeometry(2.18, 0.28, 1.98), linenCreamMat);
      mattress.position.set(-0.85, 0.46, 0.08);
      const duvetRunner = new THREE.Mesh(new THREE.BoxGeometry(2.22, 0.31, 0.78), duvetGoldMat);
      duvetRunner.position.set(-0.85, 0.47, 0.62);
      hh.add(bedFrame, headboard, mattress, duvetRunner);
      for (const px of [-1.38, -0.32]) {
        const pillow = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.16, 0.44), linenCreamMat);
        pillow.rotation.x = 0.26;
        pillow.position.set(px, 0.68, -0.62);
        const cushion = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.22, 0.24), duvetGoldMat);
        cushion.position.set(px, 0.68, -0.32);
        hh.add(pillow, cushion);
      }
      // Vertical Silk & Linen Curtain/Drapery Swatch Cascade + Brushed-Brass Rod + Floral Vase Table on Right Bay
      const curtainRod = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 1.85, 8), brassMat);
      curtainRod.rotation.z = Math.PI / 2;
      curtainRod.position.set(1.65, 2.62, -0.78);
      hh.add(curtainRod);
      for (let d = 0; d < 6; d++) {
        const drape = new THREE.Mesh(
          new THREE.CylinderGeometry(0.11, 0.13, 2.45, 10),
          d % 2 === 0 ? duvetGoldMat : d % 3 === 1 ? linenCreamMat : velvetTaupeMat
        );
        drape.position.set(0.95 + d * 0.28, 1.38, -0.78);
        hh.add(drape);
      }
      const floralTable = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.74, 16), walnutBedMat);
      floralTable.position.set(1.55, 0.37, 0.35);
      const vase = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.10, 0.34, 12), r21WhiteMat);
      vase.position.set(1.55, 0.91, 0.35);
      const bouquet = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 8), r21RainbowMats[6]);
      bouquet.position.set(1.55, 1.18, 0.35);
      hh.add(floralTable, vase, bouquet);
      root.add(hh);
    }

    // R22-2. G LULULEMON (G311 Oval Atrium South view, x=123.91, y=6.08, z=25.10, side='S', rotY=Math.PI — strictly inside single-brand bay & behind z=23.2!)
    //        Rolled Colourful Yoga-Mat Wall Cubbies, Slatted Warm Oak Studio Backdrop, Circular Stretching Plinth & Glowing Omega Medallion!
    {
      const lulu = new THREE.Group();
      lulu.position.set(124.08, 6.08, 25.10);
      lulu.rotation.y = Math.PI;
      const luluRedMat = new THREE.MeshStandardMaterial({ color: '#b91c1c', roughness: 0.32 });
      const luluOakMat = new THREE.MeshStandardMaterial({ color: '#b88b5a', roughness: 0.46 });

      // Glowing White Circular Lululemon Omega Feature Disc on Crimson/Oak Backdrop (5.0m wide fits cleanly inside G311 West single-brand lot!)
      const oakBack = new THREE.Mesh(new THREE.BoxGeometry(5.0, 3.25, 0.18), luluOakMat);
      oakBack.position.set(0, 1.65, -0.78);
      const redCenterPanel = new THREE.Mesh(new THREE.BoxGeometry(1.75, 3.28, 0.22), luluRedMat);
      redCenterPanel.position.set(0, 1.65, -0.74);
      const omegaHalo = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.05, 8, 28), r21WhiteMat);
      omegaHalo.position.set(0, 2.22, -0.60);
      lulu.add(oakBack, redCenterPanel, omegaHalo);

      // 18 Rolled Colorful Yoga Mats Stacked in Left & Right Wall Cubbies
      for (const sideS of [-1, 1]) {
        const cubby = new THREE.Mesh(new THREE.BoxGeometry(1.38, 2.35, 0.44), luluOakMat);
        cubby.position.set(sideS * 1.68, 1.24, -0.52);
        lulu.add(cubby);
        for (let r = 0; r < 3; r++) {
          for (let c = 0; c < 3; c++) {
            const matRoll = new THREE.Mesh(
              new THREE.CylinderGeometry(0.08, 0.08, 0.56, 10),
              r21RainbowMats[(r * 3 + c + (sideS > 0 ? 2 : 0)) % 7]
            );
            matRoll.rotation.x = Math.PI / 2;
            matRoll.position.set(sideS * 1.68 - 0.38 + c * 0.38, 0.58 + r * 0.64, -0.35);
            lulu.add(matRoll);
          }
        }
      }
      // Circular Oak Yoga & Stretching Window Podium (front edge at world z = 25.10 - 1.33 = 23.77 > 23.2!)
      const yogaPlinth = new THREE.Mesh(new THREE.CylinderGeometry(1.00, 1.08, 0.18, 24), luluOakMat);
      yogaPlinth.position.set(0, 0.09, 0.25);
      const unrolledMat = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.03, 0.56), r21RainbowMats[6]);
      unrolledMat.position.set(0, 0.195, 0.25);
      lulu.add(yogaPlinth, unrolledMat);
      root.add(lulu);
    }

    // R22-3. 1F TANYU GRILLED FISH 探鱼 (F337-F338 Oval Atrium South view, x=143.52, y=12.08, z=24.85, side='S', rotY=Math.PI — strictly behind z=23.2!)
    //        Glowing Neon-Orange Grilled Fish Emblem Wall, Red Chinese Paper Lanterns, Industrial Brick-and-Wood Dining Booths & Sizzling Fish Pans!
    {
      const ty = new THREE.Group();
      ty.position.set(143.52, 12.08, 24.85);
      ty.rotation.y = Math.PI;
      const tyBrickMat = new THREE.MeshStandardMaterial({ color: '#3b1d1a', roughness: 0.72 });
      const tyWoodMat = new THREE.MeshStandardMaterial({ color: '#6b3e26', roughness: 0.48 });
      const tyRedLantern = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.45, 0.38, 0.16), toneMapped: false });
      const tyOrangeNeon = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.55, 0.88, 0.18), toneMapped: false });

      const tyBack = new THREE.Mesh(new THREE.BoxGeometry(10.6, 3.3, 0.20), tyBrickMat);
      tyBack.position.set(0, 1.65, -0.78);
      const tyNeonSign = new THREE.Mesh(
        new THREE.PlaneGeometry(5.2, 0.92),
        new THREE.MeshBasicMaterial({
          map: createSignBoardTexture('TANYU 探鱼 • CHONGQING GRILLED FISH', 'CHARCOAL GRILLED FISH • SPICY GREEN PEPPER', '#1a0c0a', '#fb923c', '#ef4444', 1024, 192)
        })
      );
      tyNeonSign.position.set(0, 2.58, -0.65);
      ty.add(tyBack, tyNeonSign);

      // 3 Front-Window Dining Booths with Sizzling Rectangular Stainless Grilled-Fish Pans & Glowing Red Hanging Lanterns!
      for (const bx of [-3.4, 0, 3.4]) {
        const table = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.74, 0.88), tyWoodMat);
        table.position.set(bx, 0.37, 0.15);
        const fishPan = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.12, 0.46), r21DarkMat);
        fishPan.position.set(bx, 0.79, 0.15);
        const burnerGlow = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.05, 0.36), tyOrangeNeon);
        burnerGlow.position.set(bx, 0.74, 0.15);
        for (const sz of [-0.62, 0.62]) {
          const bench = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.88, 0.32), tyBrickMat);
          bench.position.set(bx, 0.44, 0.15 + sz);
          ty.add(bench);
        }
        const lantern = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.42, 12), tyRedLantern);
        lantern.position.set(bx, 2.38, 0.15);
        ty.add(table, fishPan, burnerGlow, lantern);
      }
      root.add(ty);
    }

    // R22-4. SEALANTIS SCUBA PRO SHOP (LG Promenade P289 x=-0.58, y=0.08, z=12.15 — strictly recessed behind z=10.2 storefront & dive pool!)
    {
      const scPro = new THREE.Group();
      scPro.position.set(-0.58, 0.08, 12.15);
      scPro.rotation.y = Math.PI;
      const tankYellowMat = new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.24, metalness: 0.35 });
      const tankAlumMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.22, metalness: 0.85 });
      const wetsuitCyanMat = new THREE.MeshStandardMaterial({ color: '#0284c7', roughness: 0.45 });

      // 10 Twin Yellow & Aluminum NITROX Scuba Air Cylinders in Pro-Shop Rack + Central Dive Counter + 6 Hanging Neoprene Wetsuits
      const rackFrame = new THREE.Mesh(new THREE.BoxGeometry(5.6, 2.4, 0.38), r21DarkMat);
      rackFrame.position.set(-4.2, 1.2, -0.45);
      const diveCounter = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.88, 0.72), wetsuitCyanMat);
      diveCounter.position.set(-0.2, 0.44, 0.15);
      const diveCounterTop = new THREE.Mesh(new THREE.BoxGeometry(2.42, 0.06, 0.78), tankAlumMat);
      diveCounterTop.position.set(-0.2, 0.90, 0.15);
      scPro.add(rackFrame, diveCounter, diveCounterTop);
      for (let t = 0; t < 10; t++) {
        const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.82, 10), t % 2 === 0 ? tankYellowMat : tankAlumMat);
        cyl.position.set(-6.45 + t * 0.50, 0.62, -0.22);
        const valve = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.14, 8), tankAlumMat);
        valve.position.set(-6.45 + t * 0.50, 1.08, -0.22);
        scPro.add(cyl, valve);
      }
      for (let w = 0; w < 6; w++) {
        const suit = new THREE.Mesh(new THREE.CapsuleGeometry(0.18, 0.96, 4, 8), w % 2 === 0 ? wetsuitCyanMat : r21DarkMat);
        suit.position.set(2.2 + w * 0.82, 1.52, -0.35);
        const fin = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.58, 0.06), tankYellowMat);
        fin.position.set(2.2 + w * 0.82, 0.45, 0.15);
        scPro.add(suit, fin);
      }
      root.add(scPro);
    }

    // R22-5. 1F YAMAHA MUSIC SCHOOL CONCERT GRAND PIANO (F618, x=-163.48, y=12.08, z=22.30 — strictly behind z=20.2 storefront!) & 2F MACHINES APPLE SHOWCASE (S309-S310, x=81.80, y=18.08, z=-24.85)
    {
      const ym = new THREE.Group();
      ym.position.set(-163.48, 12.08, 22.30);
      ym.rotation.y = Math.PI;
      const pianoBlackMat = new THREE.MeshStandardMaterial({ color: '#09090b', roughness: 0.12, metalness: 0.28, envMapIntensity: 1.45 });
      const guitarSpruceMat = new THREE.MeshStandardMaterial({ color: '#d97706', roughness: 0.28, metalness: 0.08 });
      // Sculpted 3D Ebony Concert Grand Piano with Raised Lid, Brass Harp, Keyboard & Duet Bench cleanly inside F618 (front edge world z = 20.68 > 20.2!)
      const podium = new THREE.Mesh(new THREE.CylinderGeometry(1.48, 1.56, 0.16, 24), new THREE.MeshStandardMaterial({ color: '#4c1d95', roughness: 0.45 }));
      podium.position.set(-1.6, 0.08, 0.05);
      const pianoBody = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.36, 1.72), pianoBlackMat);
      pianoBody.position.set(-1.6, 0.88, 0.02);
      const pianoHarp = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.06, 1.56), brassMat);
      pianoHarp.position.set(-1.6, 1.07, 0.02);
      const pianoLid = new THREE.Mesh(new THREE.BoxGeometry(1.46, 0.04, 1.66), pianoBlackMat);
      pianoLid.rotation.z = 0.46;
      pianoLid.position.set(-1.25, 1.44, 0.02);
      const keys = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.06, 0.22), r21WhiteMat);
      keys.position.set(-1.6, 0.84, 0.94);
      const pianoBench = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.48, 0.36), pianoBlackMat);
      pianoBench.position.set(-1.6, 0.40, 1.28);
      for (const [lx, lz] of [[-2.20, 0.72], [-1.00, 0.72], [-1.6, -0.68]]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.04, 0.72, 8), pianoBlackMat);
        leg.position.set(lx, 0.48, lz);
        ym.add(leg);
      }
      // Acoustic Guitar Wall Rack on Right Bay of F618
      for (let gIdx = 0; gIdx < 3; gIdx++) {
        const gx = 1.4 + gIdx * 0.95;
        const gBody = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.10, 14), guitarSpruceMat);
        gBody.rotation.x = Math.PI / 2;
        gBody.position.set(gx, 1.28, -0.45);
        const gNeck = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.62, 0.04), pianoBlackMat);
        gNeck.position.set(gx, 1.72, -0.44);
        ym.add(gBody, gNeck);
      }
      ym.add(podium, pianoBody, pianoHarp, pianoLid, keys, pianoBench);
      root.add(ym);

      // 2F MACHINES Apple Premium Partner Blonde-Oak Tables & MacBook/iPad Array (x=81.80, y=18.08, z=-24.85 — strictly inside S309-S310!)
      const macG = new THREE.Group();
      macG.position.set(81.80, 18.08, -24.85);
      const blondOakMat = new THREE.MeshStandardMaterial({ color: '#d6b485', roughness: 0.38 });
      const alumSilverMat = new THREE.MeshStandardMaterial({ color: '#e2e8f0', roughness: 0.18, metalness: 0.88 });
      for (const tx of [-3.4, 3.4]) {
        const tbl = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.84, 1.15), blondOakMat);
        tbl.position.set(tx, 0.42, 0.20);
        macG.add(tbl);
        for (let d = 0; d < 5; d++) {
          const dx = tx - 1.5 + d * 0.75;
          const base = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.02, 0.26), alumSilverMat);
          base.position.set(dx, 0.85, 0.20);
          const scr = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.24, 0.018), r21CyanNeon);
          scr.rotation.x = -0.25;
          scr.position.set(dx, 0.97, 0.08);
          macG.add(base, scr);
        }
      }
      root.add(macG);
    }
  }

  // ==========================================================================
  // AUTHENTIC PHOTO-EXACT 1 UTAMA OUTDOOR 2F SARANGHAE FINGER-HEART ROOFTOP BRIDGE (Shot 12 / 2F-02)
  // Positioned 100% OUTSIDE 1UE's z=-24.4 wall at (-140.5, 18.0, -32.2) under OPEN SUNLIT BLUE SKY:
  // - Matte dark-charcoal gridded outdoor stone/ceramic tile deck (z_local = +7.8 -> -6.8) with crisp diagonal sun shadows!
  // - Gleaming faceted silver-mosaic Korean Finger-Heart Hand sculpture + black round plinth + glowing pink wire heart
  // - Twin hot-pink HEART-SHAPED filigree love-lock racks packed with 240 instanced 3D colorful miniature padlocks (body + shackle)!
  // - 2048x1024 dense photographic Seoul Neon Street collage mural (50+ authentic Korean Hangul neon signs) + aluminum vent louvers
  // - 700+ instanced alpha-tested 3D foliage rooftop hedge leaf cards (green left + burgundy-tipped right — ZERO dodecahedrons!)
  // - Subdivided organic terracotta FlowRider rockwork + curved blue slide chute + palms + upper-right terrace bar, glass canopy & crimson umbrella!
  // - Left curved cream One World Hotel / 1 Utama gridded facade with lower interior white curtains (strictly y >= 0, castShadow = false!)
  // - Lower-left angled structural low-iron glass skylight awning with steel struts & spider fittings
  // - Right open multi-story exterior lightwell drop-off with recessed lit office facade & curved white rooftop utility conduits!
  // ==========================================================================
  const sarangGroup = new THREE.Group();
  sarangGroup.position.set(-140.5, 18.0, -32.2);
  {
    // 1. Dark-Charcoal Mottled Outdoor Stone/Ceramic Tile Deck (#52565e..#464a52, thin #353840 grout) + Perimeter Metal Drainage Edge & Ribbed Gray Concrete Fascia!
    const tileC = document.createElement('canvas');
    tileC.width = tileC.height = 1024;
    const tCtx = tileC.getContext('2d');
    tCtx.fillStyle = '#23262d'; // Crisp dark charcoal mortar grout for sharp tile grid contrast
    tCtx.fillRect(0, 0, 1024, 1024);
    const rows = 8;
    const cols = 8;
    const cw = 1024 / cols;
    const ch = 1024 / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        // Rich dark-charcoal outdoor stone tile variation across #3b4048 .. #4d535d
        const hash = ((r * 37 + c * 53 + r * c * 11) % 13) / 12;
        const baseR = Math.round(59 + hash * 18);
        const baseG = Math.round(64 + hash * 19);
        const baseB = Math.round(72 + hash * 21);
        tCtx.fillStyle = `rgb(${baseR},${baseG},${baseB})`;
        tCtx.fillRect(c * cw + 3, r * ch + 3, cw - 6, ch - 6);
        // Subtle mottled outdoor ceramic stone grain & soft mineral variation
        for (let sp = 0; sp < 28; sp++) {
          const sx = c * cw + 4 + ((r * 31 + c * 17 + sp * 43) % (cw - 10));
          const sy = r * ch + 4 + ((r * 19 + c * 29 + sp * 61) % (ch - 10));
          const rad = 4 + (sp % 5) * 3;
          tCtx.fillStyle = sp % 3 === 0 ? 'rgba(210,218,228,0.036)' : sp % 3 === 1 ? 'rgba(18,20,26,0.068)' : 'rgba(92,98,110,0.044)';
          tCtx.beginPath();
          tCtx.arc(sx, sy, rad, 0, Math.PI * 2);
          tCtx.fill();
        }
      }
    }
    const tileTex = new THREE.CanvasTexture(tileC);
    tileTex.colorSpace = THREE.SRGBColorSpace;
    tileTex.wrapS = tileTex.wrapT = THREE.RepeatWrapping;
    tileTex.repeat.set(3.2, 5.4);
    tileTex.anisotropy = 8;
    const outdoorTileMat = new THREE.MeshStandardMaterial({
      color: '#828996',
      map: tileTex,
      roughness: 0.32,
      metalness: 0.08,
      envMapIntensity: 0.65
    });
    const deck = new THREE.Mesh(new THREE.BoxGeometry(9.0, 0.42, 14.6), outdoorTileMat);
    deck.position.set(0, -0.198, 0.5); // Spans z_local = -6.8 .. +7.8 cleanly meeting 1UE doorway at z=-24.4!
    deck.receiveShadow = true;
    sarangGroup.add(deck);

    // Perimeter brushed-metal drainage edge channels + slotted grate strips along both outer deck margins
    const drainMetalMat = new THREE.MeshStandardMaterial({ color: '#7a828c', roughness: 0.42, metalness: 0.68, envMapIntensity: 0.65 });
    const drainSlotMat = new THREE.MeshStandardMaterial({ color: '#2b2f36', roughness: 0.85 });
    for (const dx of [-4.45, 4.45]) {
      const drainEdge = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.024, 14.5), drainMetalMat);
      drainEdge.position.set(dx, 0.008, 0.5);
      drainEdge.receiveShadow = true;
      sarangGroup.add(drainEdge);
      for (let dz = -6.4; dz <= 7.4; dz += 0.36) {
        const slot = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.008, 0.14), drainSlotMat);
        slot.position.set(dx, 0.019, dz);
        sarangGroup.add(slot);
      }
    }

    // Local baked shadow-casting tropical afternoon sun spotlight projecting crisp diagonal shadows rightward-forward across the charcoal tiles (EXACT photo angle!)
    const bridgeSunSpot = new THREE.SpotLight('#fff8e8', 46, 36, 0.84, 0.26, 0.95);
    bridgeSunSpot.position.set(-9.4, 14.2, -4.8);
    bridgeSunSpot.castShadow = true;
    bridgeSunSpot.shadow.mapSize.set(1024, 1024);
    bridgeSunSpot.shadow.camera.near = 4.0;
    bridgeSunSpot.shadow.camera.far = 36.0;
    bridgeSunSpot.shadow.bias = -0.00035;
    bridgeSunSpot.shadow.normalBias = 0.025;
    bridgeSunSpot.target.position.set(0.6, 0.0, 0.8);
    sarangGroup.add(bridgeSunSpot, bridgeSunSpot.target);

    // Bright open-sky daylight fill & warm cream architectural facade bounce localized strictly to the outdoor rooftop bridge
    const bridgeSkyFill = new THREE.PointLight('#cfe8ff', 14, 28, 1.30);
    bridgeSkyFill.position.set(2.2, 9.6, -2.0);
    const bridgeFacadeFill = new THREE.PointLight('#fff0d6', 18, 30, 1.28);
    bridgeFacadeFill.position.set(-2.4, 5.8, -5.6);
    sarangGroup.add(bridgeSkyFill, bridgeFacadeFill);

    // 2. Outward-Curving Brushed Stainless-Steel Side Railing Ribs + 5 Horizontal Tension Cables + Top Handrails (POV-11 & POV-12!)
    const ssMat = new THREE.MeshStandardMaterial({ color: '#dce4ec', roughness: 0.18, metalness: 0.92, envMapIntensity: 1.55 });
    for (const sx of [-4.40, 4.40]) {
      const dir = Math.sign(sx);
      // Smooth outward-curving tubular stainless top handrail perched on curved ribs (x = sx + dir * 0.24, y = 1.12)
      const topRail = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 14.5, 10), ssMat);
      topRail.rotation.x = Math.PI / 2;
      topRail.position.set(sx + dir * 0.24, 1.12, 0.5);
      topRail.castShadow = true;
      sarangGroup.add(topRail);
      // 5 horizontal stainless tension wires following the outward bow contour of the curved ribs
      const wireLevels = [
        { y: 0.22, out: 0.11 },
        { y: 0.42, out: 0.21 },
        { y: 0.62, out: 0.27 },
        { y: 0.82, out: 0.28 },
        { y: 0.98, out: 0.26 }
      ];
      for (const wl of wireLevels) {
        const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 14.5, 6), ssMat);
        wire.rotation.x = Math.PI / 2;
        wire.position.set(sx + dir * wl.out, wl.y, 0.5);
        sarangGroup.add(wire);
      }
      // Outward-curving brushed stainless steel structural ribs spaced cleanly along both sides of the bridge
      const ribPts = [
        new THREE.Vector3(0, 0.02, 0),
        new THREE.Vector3(dir * 0.16, 0.32, 0),
        new THREE.Vector3(dir * 0.28, 0.68, 0),
        new THREE.Vector3(dir * 0.24, 1.12, 0)
      ];
      const curvedRibGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ribPts), 14, 0.024, 8, false);
      for (let p = -6.5; p <= 7.5; p += 1.75) {
        const rib = new THREE.Mesh(curvedRibGeo, ssMat);
        rib.position.set(sx, 0, p);
        rib.castShadow = true;
        sarangGroup.add(rib);
      }
    }

    // 3. Mirror-Reflective Perforated Metallic Silver Korean Finger-Heart Hand Sculpture (calibrated height so pink heart centers cleanly above "Saranghae Bridge"!) + Warm LED Uplight Ring!
    const handGroup = new THREE.Group();
    handGroup.position.set(0.0, 0.012, -0.35);
    handGroup.rotation.y = 0.24; // Natural 3/4 turn so thumb-over-index + 3 curled fingers read crisply!
    handGroup.scale.setScalar(1.18);
    addShadow(sarangGroup, 0.0, 0.015, -0.35, 2.1, 2.1);
    const plinth = new THREE.Mesh(
      new THREE.CylinderGeometry(0.76, 0.84, 0.14, 36),
      new THREE.MeshStandardMaterial({ color: '#14181e', roughness: 0.28, metalness: 0.36 })
    );
    plinth.position.y = 0.07;
    plinth.castShadow = true;
    plinth.receiveShadow = true;
    // Subtle non-blooming recessed warm-amber plinth rim ring (PointLight deleted so ZERO whiteout fireball reflects off mirror-silver hand or bleaches crimson bench!)
    const plinthUplight = new THREE.Mesh(
      new THREE.TorusGeometry(0.64, 0.026, 8, 40),
      new THREE.MeshStandardMaterial({ color: '#c48d36', emissive: '#a86512', emissiveIntensity: 0.38, roughness: 0.34 })
    );
    plinthUplight.rotation.x = Math.PI / 2;
    plinthUplight.position.y = 0.142;
    // Mirror-reflective perforated metallic silver texture (chrome sheet with crisp geometric circular perforations!)
    const perfSilverTex = (() => {
      const c = document.createElement('canvas');
      c.width = 512;
      c.height = 512;
      const ctx = c.getContext('2d');
      const g = ctx.createLinearGradient(0, 0, 512, 512);
      g.addColorStop(0, '#eef3f8');
      g.addColorStop(0.5, '#ffffff');
      g.addColorStop(1, '#d8e1ec');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 512, 512);
      // Staggered hexagonal perforated chrome dot array
      ctx.fillStyle = '#333b48';
      const step = 16;
      for (let row = 0; row < 512 / step; row++) {
        for (let col = 0; col < 512 / step; col++) {
          const cx = col * step + (row % 2 === 0 ? 4 : 12);
          const cy = row * step + 8;
          ctx.beginPath();
          ctx.arc(cx, cy, 3.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(3, 3);
      tex.anisotropy = 4;
      return tex;
    })();
    const silverMaps = createSilverMosaicMaps();
    const silverMosaicMat = new THREE.MeshStandardMaterial({
      color: '#f5f8fc',
      map: perfSilverTex,
      normalMap: silverMaps.normalMap,
      normalScale: new THREE.Vector2(0.85, 0.85),
      roughness: 0.14,
      metalness: 0.92,
      envMapIntensity: 2.15
    });
    // Smoothly tapered wrist -> flared sculpted palm using continuous LatheGeometry + flattened anatomical metacarpal palm!
    const wristPalmPts = [
      new THREE.Vector2(0.35, 0.14),
      new THREE.Vector2(0.32, 0.32),
      new THREE.Vector2(0.31, 0.52),
      new THREE.Vector2(0.38, 0.72),
      new THREE.Vector2(0.49, 0.94),
      new THREE.Vector2(0.51, 1.18),
      new THREE.Vector2(0.42, 1.38),
      new THREE.Vector2(0.24, 1.48),
      new THREE.Vector2(0.04, 1.52)
    ];
    const wristPalmGeo = new THREE.LatheGeometry(wristPalmPts, 28);
    wristPalmGeo.scale(1.0, 1.0, 0.62);
    const wristPalmMesh = new THREE.Mesh(wristPalmGeo, silverMosaicMat);
    wristPalmMesh.castShadow = true;
    wristPalmMesh.receiveShadow = true;

    // Smoothly blended thenar (thumb-base) muscle pad sculpted seamlessly into the lower-left palm
    const thenarMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.21, 0.34, 10, 18), silverMosaicMat);
    thenarMesh.position.set(-0.23, 1.08, 0.11);
    thenarMesh.rotation.set(0.18, 0.10, -0.32);
    thenarMesh.scale.set(0.95, 1.0, 0.82);
    thenarMesh.castShadow = true;

    // Crisply aligned anatomical Thumb & Index Finger crossing cleanly at the fingertip snap!
    const thumbProx = new THREE.Mesh(new THREE.CapsuleGeometry(0.132, 0.42, 10, 18), silverMosaicMat);
    thumbProx.position.set(-0.24, 1.48, 0.17);
    thumbProx.rotation.set(0.22, 0.08, -0.38);
    thumbProx.castShadow = true;
    const thumbDist = new THREE.Mesh(new THREE.CapsuleGeometry(0.115, 0.36, 10, 18), silverMosaicMat);
    thumbDist.position.set(-0.08, 1.84, 0.18);
    thumbDist.rotation.set(-0.06, 0.06, -0.46);
    thumbDist.castShadow = true;

    const indexProx = new THREE.Mesh(new THREE.CapsuleGeometry(0.125, 0.46, 10, 18), silverMosaicMat);
    indexProx.position.set(0.08, 1.62, -0.02);
    indexProx.rotation.set(0.06, 0, 0.14);
    indexProx.castShadow = true;
    const indexDist = new THREE.Mesh(new THREE.CapsuleGeometry(0.110, 0.42, 10, 18), silverMosaicMat);
    indexDist.position.set(0.00, 1.96, 0.06);
    indexDist.rotation.set(0.18, 0, 0.24);
    indexDist.castShadow = true;

    // 3 neatly tucked curled fingers (middle, ring, pinky — smoothly bridged capsule segments, ZERO lumpy spheres!)
    for (let cf = 0; cf < 3; cf++) {
      const fScale = 1.0 - cf * 0.10;
      const prox = new THREE.Mesh(new THREE.CapsuleGeometry(0.115 * fScale, 0.28 * fScale, 8, 14), silverMosaicMat);
      prox.position.set(0.22 + cf * 0.12, 1.40 - cf * 0.13, 0.10 - cf * 0.02);
      prox.rotation.set(1.12, 0.10, -0.26);
      prox.castShadow = true;
      const mid = new THREE.Mesh(new THREE.CapsuleGeometry(0.105 * fScale, 0.22 * fScale, 8, 14), silverMosaicMat);
      mid.position.set(0.20 + cf * 0.11, 1.24 - cf * 0.12, 0.26 - cf * 0.02);
      mid.rotation.set(2.08, 0.04, -0.20);
      mid.castShadow = true;
      const dist = new THREE.Mesh(new THREE.CapsuleGeometry(0.095 * fScale, 0.14 * fScale, 8, 12), silverMosaicMat);
      dist.position.set(0.13 + cf * 0.10, 1.12 - cf * 0.11, 0.20 - cf * 0.02);
      dist.rotation.set(2.72, 0, -0.14);
      dist.castShadow = true;
      handGroup.add(prox, mid, dist);
    }

    // Crisp Glowing Hot-Pink Neon Tube Heart Outline lowered -0.22m directly kissing thumb+index pinch & cleanly framed over "Saranghae Bridge"!
    const pinkNeonTubeMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.85, 0.22, 1.05), toneMapped: false });
    const pinkNeonHaloMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.0, 0.24, 0.72), transparent: true, opacity: 0.22, depthWrite: false });
    const hShape = new THREE.Shape();
    hShape.moveTo(0, -0.15);
    hShape.bezierCurveTo(0.24, 0.02, 0.26, 0.26, 0.09, 0.26);
    hShape.bezierCurveTo(0.02, 0.26, 0, 0.18, 0, 0.13);
    hShape.bezierCurveTo(0, 0.18, -0.02, 0.26, -0.09, 0.26);
    hShape.bezierCurveTo(-0.26, 0.26, -0.24, 0.02, 0, -0.15);
    const heartPts = hShape.getPoints(40).map((pt) => new THREE.Vector3(pt.x * 1.56, pt.y * 1.56, 0));
    const heartCurve = new THREE.CatmullRomCurve3(heartPts, true);
    const heartWire = new THREE.Mesh(new THREE.TubeGeometry(heartCurve, 52, 0.024, 10, true), pinkNeonTubeMat);
    heartWire.position.set(-0.02, 2.16, 0.12);
    const heartGlowHalo = new THREE.Mesh(new THREE.TubeGeometry(heartCurve, 44, 0.044, 8, true), pinkNeonHaloMat);
    heartGlowHalo.position.set(-0.02, 2.16, 0.12);
    const heartAnchorPin = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.12, 8), pinkNeonTubeMat);
    heartAnchorPin.position.set(-0.02, 1.98, 0.12);
    handGroup.add(plinth, plinthUplight, wristPalmMesh, thenarMesh, thumbProx, thumbDist, indexProx, indexDist, heartWire, heartGlowHalo, heartAnchorPin);
    sarangGroup.add(handGroup);

    // 3B. AUTHENTIC DEEP CRIMSON-RED (#a8141c) DOWNWARD-V HORIZONTAL-SLATTED STEEL PHOTO BENCH in front of Finger-Heart Hand!
    {
      const benchG = new THREE.Group();
      benchG.position.set(0.0, 0.012, 1.58);
      addShadow(sarangGroup, 0.0, 0.015, 1.58, 2.85, 1.15);
      const crimsonBenchMat = new THREE.MeshStandardMaterial({ color: '#a8141c', roughness: 0.28, metalness: 0.28, envMapIntensity: 0.92 });
      const rubberTipMat = new THREE.MeshStandardMaterial({ color: '#1b1f26', roughness: 0.65 });
      // Two symmetrical wings folding cleanly INWARD/DOWNWARD at center (true welcoming "V" notch at x=0, +side*0.16 yaw & subtle downward center dip!)
      for (const side of [-1, 1]) {
        const wing = new THREE.Group();
        wing.rotation.y = side * 0.16;
        wing.rotation.z = side * 0.045; // Gentle downward dip toward center apex forming authentic downward-V silhouette!
        // 4 Horizontal crimson seat slats per wing
        for (let s = 0; s < 4; s++) {
          const slat = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.036, 0.095), crimsonBenchMat);
          slat.position.set(side * 0.62, 0.42, -0.14 + s * 0.115);
          slat.castShadow = true;
          wing.add(slat);
        }
        // 4 Horizontal crimson backrest slats per wing
        for (let b = 0; b < 4; b++) {
          const bSlat = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.072, 0.028), crimsonBenchMat);
          bSlat.position.set(side * 0.62, 0.54 + b * 0.102, -0.22 - b * 0.020);
          bSlat.rotation.x = -0.18;
          bSlat.castShadow = true;
          wing.add(bSlat);
        }
        // Slim outer tubular crimson leg frame + curved armrest (NO ugly black floor ski bars!)
        const endX = side * 1.22;
        const legFront = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.47, 8), crimsonBenchMat);
        legFront.position.set(endX, 0.235, 0.20);
        const legRear = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.90, 8), crimsonBenchMat);
        legRear.position.set(endX, 0.45, -0.22);
        legRear.rotation.x = -0.14;
        const arm = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.040, 0.48), crimsonBenchMat);
        arm.position.set(endX, 0.61, 0.02);
        const midBrace = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.42, 0.038), crimsonBenchMat);
        midBrace.position.set(side * 0.22, 0.70, -0.25);
        midBrace.rotation.x = -0.18;
        for (const lz of [-0.20, 0.20]) {
          const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.030, 0.032, 0.02, 8), rubberTipMat);
          tip.position.set(endX, 0.01, lz);
          wing.add(tip);
        }
        wing.add(legFront, legRear, arm, midBrace);
        benchG.add(wing);
      }
      // Center V-apex slim crimson support legs
      for (const cz of [-0.18, 0.18]) {
        const cLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.42, 8), crimsonBenchMat);
        cLeg.position.set(0, 0.21, cz);
        benchG.add(cLeg);
      }
      sarangGroup.add(benchG);
    }

    // 3C. PURE-WHITE ZEBRA CROSSING BAND BEARING 7 WIDE BOLD SLANTED CANARY-YELLOW STRIPES across Charcoal Slate Deck (z_local=-3.15, POV-11 & POV-12!)
    {
      const zebraC = document.createElement('canvas');
      zebraC.width = 1024;
      zebraC.height = 256;
      const zCtx = zebraC.getContext('2d');
      // Clean satin-white base band (non-blooming under sunlight!)
      zCtx.fillStyle = '#eceff4';
      zCtx.fillRect(0, 0, 1024, 256);
      // Exactly 7 wide bold slanted canary-yellow stripes spaced evenly across full bridge width!
      zCtx.fillStyle = '#facc15';
      const numStripes = 7;
      const pitch = 1024 / numStripes;
      for (let i = 0; i < numStripes; i++) {
        const sx = i * pitch + 14;
        zCtx.beginPath();
        zCtx.moveTo(sx, 256);
        zCtx.lineTo(sx + 78, 256);
        zCtx.lineTo(sx + 132, 0);
        zCtx.lineTo(sx + 54, 0);
        zCtx.closePath();
        zCtx.fill();
      }
      const zebraTex = new THREE.CanvasTexture(zebraC);
      zebraTex.colorSpace = THREE.SRGBColorSpace;
      zebraTex.anisotropy = 4;
      const zebraMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(8.5, 1.38),
        new THREE.MeshStandardMaterial({
          map: zebraTex,
          roughness: 0.62,
          metalness: 0.02,
          polygonOffset: true,
          polygonOffsetFactor: -2,
          polygonOffsetUnits: -2
        })
      );
      zebraMesh.rotation.x = -Math.PI / 2;
      zebraMesh.position.set(0, 0.018, -3.15);
      sarangGroup.add(zebraMesh);
    }

    // 3D. OPEN BLACK-STEEL 3-BAY DIRECTORY PAVILION + FREESTANDING BACKLIT PINK-AND-WHITE 3D NEON "Saranghae Bridge" + 3 MINI SPOTLIGHTS + 5 ORANGE ROUND STOOLS ON LIGHT-GREY CONCRETE PLINTH + FIRE HYDRANT & SIGNPOST (z_local=-5.55, POV-11 & POV-12!)
    {
      const pavG = new THREE.Group();
      pavG.position.set(0, 0.012, -5.55);
      const pavFrameMat = new THREE.MeshStandardMaterial({ color: '#1b1f26', roughness: 0.38, metalness: 0.62 });
      const plinthConcreteMat = new THREE.MeshStandardMaterial({ color: '#cfd4db', roughness: 0.78, metalness: 0.02 });
      const stoolOrangeMat = new THREE.MeshStandardMaterial({ color: '#f97316', roughness: 0.26, metalness: 0.08, envMapIntensity: 1.08 });

      // Raised light-grey concrete architectural plinth anchoring the pavilion & 5 orange stools
      const pavPlinth = new THREE.Mesh(new THREE.BoxGeometry(6.1, 0.16, 2.20), plinthConcreteMat);
      pavPlinth.position.set(0, 0.08, 0.12);
      pavPlinth.receiveShadow = true;
      pavG.add(pavPlinth);

      // Open sleek matte-black steel 3-bay frame (4 slender vertical columns + slim top/bottom rails — NO black canopy box, NO bar counter!)
      const colXs = [-2.78, -0.92, 0.92, 2.78];
      for (const cx of colXs) {
        const col = new THREE.Mesh(new THREE.BoxGeometry(0.09, 2.74, 0.09), pavFrameMat);
        col.position.set(cx, 1.53, -0.32);
        col.castShadow = true;
        pavG.add(col);
      }
      const topBeam = new THREE.Mesh(new THREE.BoxGeometry(5.68, 0.10, 0.11), pavFrameMat);
      topBeam.position.set(0, 2.90, -0.32);
      const midBeam = new THREE.Mesh(new THREE.BoxGeometry(5.68, 0.06, 0.09), pavFrameMat);
      midBeam.position.set(0, 0.42, -0.32);
      pavG.add(topBeam, midBeam);

      // BAY 1 (LEFT): Color-Bar 1 Utama Mall Directory Map Panel
      const dirTex = (() => {
        const c = document.createElement('canvas');
        c.width = 384;
        c.height = 512;
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(0, 0, 384, 512);
        ctx.fillStyle = '#111827';
        ctx.fillRect(0, 0, 384, 72);
        ctx.fillStyle = '#ffffff';
        ctx.font = '900 28px "Segoe UI", Arial, sans-serif';
        ctx.textAlign = 'center';
        fitFillText(ctx, '1 UTAMA DIRECTORY', 192, 46, 320);
        const zones = [
          ['HIGHSTREET', '#f97316', 94],
          ['THE OVAL', '#2563eb', 162],
          ['CENTRE COURT', '#dc2626', 230],
          ['RAINFOREST', '#16a34a', 298],
          ['1 UTAMA E', '#9333ea', 366],
          ['DISTRICT K', '#ec4899', 434]
        ];
        for (const [label, col, cy] of zones) {
          ctx.fillStyle = col;
          ctx.fillRect(24, cy, 24, 48);
          ctx.fillStyle = '#e2e8f0';
          ctx.fillRect(54, cy, 306, 48);
          ctx.fillStyle = '#0f172a';
          ctx.font = '800 22px "Segoe UI", Arial, sans-serif';
          ctx.textAlign = 'left';
          fitFillText(ctx, label, 70, cy + 32, 272);
        }
        return tagSignageTexture(new THREE.CanvasTexture(c));
      })();
      const bayLeft = new THREE.Mesh(new THREE.BoxGeometry(1.70, 2.34, 0.06), new THREE.MeshBasicMaterial({ map: dirTex }));
      bayLeft.position.set(-1.85, 1.64, -0.32);

      // BAY 2 (CENTER): Crisp Pastel Korean Finger-Heart Feature Graphic Panel
      const fhBayTex = (() => {
        const c = document.createElement('canvas');
        c.width = 384;
        c.height = 512;
        const ctx = c.getContext('2d');
        const g = ctx.createLinearGradient(0, 0, 0, 512);
        g.addColorStop(0, '#fdf2f8');
        g.addColorStop(1, '#fce7f3');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 384, 512);
        ctx.strokeStyle = '#f472b6';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, 356, 484);
        // Clean stylized pink heart + finger-heart emblem
        ctx.fillStyle = '#ec4899';
        ctx.beginPath();
        ctx.moveTo(192, 226);
        ctx.bezierCurveTo(270, 165, 290, 96, 224, 96);
        ctx.bezierCurveTo(198, 96, 192, 124, 192, 134);
        ctx.bezierCurveTo(192, 124, 186, 96, 160, 96);
        ctx.bezierCurveTo(94, 96, 114, 165, 192, 226);
        ctx.fill();
        ctx.fillStyle = '#1e293b';
        ctx.textAlign = 'center';
        ctx.font = 'italic 800 38px Georgia, serif';
        fitFillText(ctx, 'Saranghae', 192, 304, 316);
        ctx.fillStyle = '#be185d';
        ctx.font = '900 28px "Segoe UI", Arial, sans-serif';
        fitFillText(ctx, '사랑해 브릿지', 192, 356, 316);
        ctx.fillStyle = '#475569';
        ctx.font = '700 18px "Segoe UI", Arial, sans-serif';
        fitFillText(ctx, 'MAKE A WISH & LOCK YOUR LOVE', 192, 412, 316);
        fitFillText(ctx, '2F • 1 UTAMA E ROOFTOP', 192, 444, 316);
        return tagSignageTexture(new THREE.CanvasTexture(c));
      })();
      const bayCenter = new THREE.Mesh(new THREE.BoxGeometry(1.70, 2.34, 0.06), new THREE.MeshBasicMaterial({ map: fhBayTex }));
      bayCenter.position.set(0, 1.64, -0.32);

      // BAY 3 (RIGHT): Stacked Love Lock Event Posters Panel
      const lockPosterTex = (() => {
        const c = document.createElement('canvas');
        c.width = 384;
        c.height = 512;
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(0, 0, 384, 512);
        // Upper pink Love Lock poster
        ctx.fillStyle = '#db2777';
        ctx.fillRect(22, 22, 340, 220);
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.font = '900 32px "Segoe UI", Arial, sans-serif';
        fitFillText(ctx, 'LOVE LOCKS', 192, 96, 304);
        ctx.fillStyle = '#fde047';
        ctx.font = '800 22px "Segoe UI", Arial, sans-serif';
        fitFillText(ctx, 'GET YOUR PADLOCK AT', 192, 146, 304);
        fitFillText(ctx, 'CONCIERGE COUNTER', 192, 182, 304);
        // Lower teal/navy District K poster
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(22, 266, 340, 224);
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 6;
        ctx.strokeRect(30, 274, 324, 208);
        ctx.fillStyle = '#facc15';
        ctx.font = '900 30px "Segoe UI", Arial, sans-serif';
        fitFillText(ctx, 'DISTRICT K', 192, 340, 296);
        ctx.fillStyle = '#e0f2fe';
        ctx.font = '700 20px "Segoe UI", Arial, sans-serif';
        fitFillText(ctx, 'ROLLERWA • FLOWRIDER', 192, 392, 296);
        fitFillText(ctx, 'WINDLAB • SKYWALKER', 192, 428, 296);
        return tagSignageTexture(new THREE.CanvasTexture(c));
      })();
      const bayRight = new THREE.Mesh(new THREE.BoxGeometry(1.70, 2.34, 0.06), new THREE.MeshBasicMaterial({ map: lockPosterTex }));
      bayRight.position.set(1.85, 1.64, -0.32);
      pavG.add(bayLeft, bayCenter, bayRight);

      // Freestanding Backlit Cursive Pink-and-White 3D Neon "Saranghae Bridge" Perched ABOVE the Black Steel Top Frame (NO black box behind it!) + 3 Mini Spotlights!
      const pavNeonTex = (() => {
        const c = document.createElement('canvas');
        c.width = 1024;
        c.height = 256;
        const ctx = c.getContext('2d');
        ctx.clearRect(0, 0, 1024, 256);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'italic 700 124px "Brush Script MT", "Segoe Script", Georgia, serif';
        // Outer luminous hot-pink neon glow + outline
        ctx.shadowColor = '#ff2a9d';
        ctx.shadowBlur = 26;
        ctx.strokeStyle = '#ff4eb8';
        ctx.lineWidth = 14;
        fitStrokeText(ctx, 'Saranghae Bridge', 512, 134, 840);
        // Crisp white illuminated neon inner core
        ctx.shadowColor = '#ffffff';
        ctx.shadowBlur = 10;
        ctx.fillStyle = '#fff5fb';
        fitFillText(ctx, 'Saranghae Bridge', 512, 134, 840);
        return tagSignageTexture(new THREE.CanvasTexture(c));
      })();
      const pavSignFront = new THREE.Mesh(
        new THREE.PlaneGeometry(4.85, 1.18),
        new THREE.MeshBasicMaterial({ map: pavNeonTex, transparent: true, alphaTest: 0.08, toneMapped: false })
      );
      pavSignFront.position.set(0, 3.44, -0.26);
      const pavSignDepth = new THREE.Mesh(
        new THREE.PlaneGeometry(4.85, 1.18),
        new THREE.MeshBasicMaterial({ map: pavNeonTex, color: '#831843', transparent: true, alphaTest: 0.14 })
      );
      pavSignDepth.position.set(0, 3.43, -0.32);
      // Slim dark steel mounting pins anchoring freestanding cursive sign onto top beam + 3 mini spotlights!
      for (const sx of [-1.75, 0, 1.75]) {
        const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.34, 8), pavFrameMat);
        pin.position.set(sx, 3.04, -0.32);
        const spotArm = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 0.42), pavFrameMat);
        spotArm.position.set(sx, 2.94, -0.08);
        const spotCan = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.06, 0.12, 10), pavFrameMat);
        spotCan.rotation.x = -0.65;
        spotCan.position.set(sx, 2.98, 0.14);
        const spotBulb = new THREE.Mesh(new THREE.CircleGeometry(0.04, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.48, 1.25) }));
        spotBulb.rotation.x = -0.65 + Math.PI;
        spotBulb.position.set(sx, 3.01, 0.10);
        pavG.add(pin, spotArm, spotCan, spotBulb);
      }
      pavG.add(pavSignDepth, pavSignFront);

      // 5 SLIM BLACK-PEDESTAL ROUND ORANGE-TOP STOOLS lined cleanly across the raised light-grey concrete plinth (NO chunky solid drums!)
      for (let si = 0; si < 5; si++) {
        const sx = -2.16 + si * 1.08;
        const stoolBase = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.20, 0.032, 16), pavFrameMat);
        stoolBase.position.set(sx, 0.176, 0.62);
        const stoolStem = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.032, 0.42, 10), pavFrameMat);
        stoolStem.position.set(sx, 0.39, 0.62);
        const stoolFootRing = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.012, 6, 14), pavFrameMat);
        stoolFootRing.rotation.x = Math.PI / 2;
        stoolFootRing.position.set(sx, 0.29, 0.62);
        const stoolSeat = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.195, 0.085, 18), stoolOrangeMat);
        stoolSeat.position.set(sx, 0.635, 0.62);
        stoolSeat.castShadow = true;
        pavG.add(stoolBase, stoolStem, stoolFootRing, stoolSeat);
      }

      // Authentic Yellow Malaysian Fire Hydrant on Right + Small Directional Signpost on Left!
      const hydrantMat = new THREE.MeshStandardMaterial({ color: '#eab308', roughness: 0.28, metalness: 0.25 });
      const hydBody = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.66, 14), hydrantMat);
      hydBody.position.set(3.42, 0.34, 0.25);
      const hydCap = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 10), hydrantMat);
      hydCap.position.set(3.42, 0.68, 0.25);
      const hydNoz = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.34, 10), hydrantMat);
      hydNoz.rotation.z = Math.PI / 2;
      hydNoz.position.set(3.42, 0.50, 0.25);
      pavG.add(hydBody, hydCap, hydNoz);

      const postPole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.56, 8), pavFrameMat);
      postPole.position.set(-3.42, 0.78, 0.25);
      const postBlade = new THREE.Mesh(
        new THREE.BoxGeometry(0.76, 0.28, 0.04),
        [pavFrameMat, pavFrameMat, pavFrameMat, pavFrameMat, new THREE.MeshBasicMaterial({ map: createSignBoardTexture('<- DISTRICT K', 'FLOWRIDER • 1UE', '#f8fafc', '#0f172a', '#facc15', 256, 96) }), pavFrameMat]
      );
      postBlade.position.set(-3.42, 1.38, 0.27);
      pavG.add(postPole, postBlade);

      sarangGroup.add(pavG);
    }

    // 4. Slim Metallic Clearcoat Hot-Pink HEART-SHAPED Filigree Love-Lock Racks + 360 Crisper Tightly Packed Miniature Padlocks!
    const hotPinkMat = new THREE.MeshPhysicalMaterial({
      color: '#e11d74',
      roughness: 0.20,
      metalness: 0.58,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
      envMapIntensity: 1.35
    });
    const bigHeartPts = hShape.getPoints(40).map((pt) => new THREE.Vector3(0, pt.y * 2.85, pt.x * 3.15));
    const innerHeartPts = hShape.getPoints(36).map((pt) => new THREE.Vector3(0, pt.y * 2.12, pt.x * 2.36));
    const outerHeartGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(bigHeartPts, true), 52, 0.022, 8, true);
    const innerHeartGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(innerHeartPts, true), 44, 0.015, 8, true);

    const lockPalette = [
      new THREE.Color('#e2e8f0'), new THREE.Color('#f472b6'), new THREE.Color('#fbbf24'),
      new THREE.Color('#38bdf8'), new THREE.Color('#ef4444'), new THREE.Color('#cbd5e1'),
      new THREE.Color('#f9a8d4'), new THREE.Color('#a78bfa'), new THREE.Color('#34d399'),
      new THREE.Color('#fb923c'), new THREE.Color('#fda4af')
    ];
    const locksPerRack = 180;
    const totalLocks = locksPerRack * 2;
    const lockBodyGeo = new THREE.BoxGeometry(0.026, 0.042, 0.032);
    const lockBodyMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.22, metalness: 0.82, envMapIntensity: 1.2 });
    const lockShackleGeo = new THREE.TorusGeometry(0.012, 0.0035, 6, 12, Math.PI);
    const lockBodiesInst = new THREE.InstancedMesh(lockBodyGeo, lockBodyMat, totalLocks);
    const lockShacklesInst = new THREE.InstancedMesh(lockShackleGeo, ssMat, totalLocks);
    lockBodiesInst.castShadow = true;
    lockBodiesInst.frustumCulled = false;
    lockShacklesInst.frustumCulled = false;

    const dummyLock = new THREE.Object3D();
    let lockIdx = 0;
    const rackZCenter = -0.35;

    for (const sx of [-3.96, 3.96]) {
      const rack = new THREE.Group();
      rack.position.set(sx, 0.012, rackZCenter);
      const rBase = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.055, 3.12), hotPinkMat);
      rBase.position.y = 0.028;
      rBase.castShadow = true;
      rBase.receiveShadow = true;
      const rTop = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.045, 3.08), hotPinkMat);
      rTop.position.y = 1.56;
      rTop.castShadow = true;
      const rBot = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.045, 3.08), hotPinkMat);
      rBot.position.y = 0.14;
      const rPostA = new THREE.Mesh(new THREE.BoxGeometry(0.045, 1.56, 0.045), hotPinkMat);
      rPostA.position.set(0, 0.78, -1.51);
      rPostA.castShadow = true;
      const rPostB = rPostA.clone();
      rPostB.position.z = 1.51;
      rPostB.castShadow = true;
      const outerH = new THREE.Mesh(outerHeartGeo, hotPinkMat);
      outerH.position.set(0, 0.72, 0);
      outerH.castShadow = true;
      const innerH = new THREE.Mesh(innerHeartGeo, hotPinkMat);
      innerH.position.set(0, 0.74, 0);
      innerH.castShadow = true;
      for (const sz of [-1, 1]) {
        const strutU = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.022, 0.94), hotPinkMat);
        strutU.position.set(0, 1.24, sz * 1.05);
        strutU.rotation.x = sz * 0.45;
        strutU.castShadow = true;
        const strutL = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.022, 0.94), hotPinkMat);
        strutL.position.set(0, 0.42, sz * 1.05);
        strutL.rotation.x = -sz * 0.42;
        strutL.castShadow = true;
        const scrollRing = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.011, 6, 18), hotPinkMat);
        scrollRing.rotation.y = Math.PI / 2;
        scrollRing.position.set(0, 0.84, sz * 1.15);
        rack.add(strutU, strutL, scrollRing);
      }
      // Fine stainless horizontal & vertical padlock wire mesh inside the heart cage
      for (let g = -3; g <= 3; g++) {
        const wH = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 2.94, 4), ssMat);
        wH.rotation.x = Math.PI / 2;
        wH.position.set(0, 0.84 + g * 0.18, 0);
        rack.add(wH);
      }
      for (let gv = -6; gv <= 6; gv++) {
        const wV = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 1.38, 4), ssMat);
        wV.position.set(0, 0.84, gv * 0.22);
        rack.add(wV);
      }
      rack.add(rBase, rTop, rBot, rPostA, rPostB, outerH, innerH);
      sarangGroup.add(rack);

      // Cluster 180 smaller, crisper metallic miniature padlocks densely along the heart filigree & mesh!
      for (let lk = 0; lk < locksPerRack; lk++) {
        const t = lk / locksPerRack;
        const u = ((lk * 19) % locksPerRack) / locksPerRack;
        let ly, lz;
        if (lk < 92) {
          const pt = bigHeartPts[(lk * 2) % bigHeartPts.length];
          const sc = lk % 2 === 0 ? 0.96 : 0.75;
          ly = 0.74 + pt.y * sc + Math.sin(lk * 3.1) * 0.026;
          lz = pt.z * sc + Math.cos(lk * 2.7) * 0.026;
        } else {
          const ang = t * Math.PI * 14.0;
          const rNorm = Math.sqrt(u) * 0.64;
          ly = 0.86 + Math.sin(ang) * rNorm * 0.78;
          lz = Math.cos(ang) * rNorm * 1.15;
        }
        const sideOff = (lk % 2 === 0 ? 1 : -1) * (0.020 + (lk % 3) * 0.008);
        const tilt = Math.sin(lk * 4.3) * 0.22;
        const sScale = 0.80 + (lk % 4) * 0.08;

        dummyLock.position.set(sx + sideOff, 0.012 + ly, rackZCenter + lz);
        dummyLock.rotation.set(tilt, (lk % 5 - 2) * 0.16, tilt * 0.5);
        dummyLock.scale.setScalar(sScale);
        dummyLock.updateMatrix();
        lockBodiesInst.setMatrixAt(lockIdx, dummyLock.matrix);
        lockBodiesInst.setColorAt(lockIdx, lockPalette[(lockIdx * 3) % lockPalette.length]);

        dummyLock.position.set(sx + sideOff, 0.012 + ly + 0.022 * sScale, rackZCenter + lz);
        dummyLock.rotation.set(tilt, Math.PI * 0.5 + (lk % 5 - 2) * 0.16, 0);
        dummyLock.scale.setScalar(sScale);
        dummyLock.updateMatrix();
        lockShacklesInst.setMatrixAt(lockIdx, dummyLock.matrix);
        lockIdx++;
      }
    }
    lockBodiesInst.instanceMatrix.needsUpdate = true;
    if (lockBodiesInst.instanceColor) lockBodiesInst.instanceColor.needsUpdate = true;
    lockShacklesInst.instanceMatrix.needsUpdate = true;
    sarangGroup.add(lockBodiesInst, lockShacklesInst);

    // Clean Cream Parapet Wall at z_local = -6.8 (fake Seoul karaoke mural removed so the open 3-bay directory pavilion & freestanding pink-and-white neon read cleanly!)
    const parapetMat = new THREE.MeshStandardMaterial({ color: '#e5ddc7', roughness: 0.76, metalness: 0.02 });
    const parapetCapMat = new THREE.MeshStandardMaterial({ color: '#d8ceb4', roughness: 0.70 });
    const endWall = new THREE.Mesh(new THREE.BoxGeometry(24.0, 3.62, 0.66), parapetMat);
    endWall.position.set(0.8, 1.81, -7.12); // Front face sits cleanly at z_local = -6.79 meeting deck end (-6.8)!
    endWall.castShadow = false;
    endWall.receiveShadow = true;
    const endCoping = new THREE.Mesh(new THREE.BoxGeometry(24.4, 0.18, 0.88), parapetCapMat);
    endCoping.position.set(0.8, 3.70, -7.12);
    endCoping.castShadow = false;
    sarangGroup.add(endWall, endCoping);

    // True 3D Recessed Brushed-Silver Aluminum Louver Bays — EXACT 2 Left + 1 Spaced Right matching real 1 Utama Saranghae Bridge photo!
    const louverRecessMat = new THREE.MeshStandardMaterial({ color: '#45484e', roughness: 0.88, metalness: 0.0 });
    const louverBladeMat = new THREE.MeshStandardMaterial({ color: '#c4cad2', roughness: 0.42, metalness: 0.52, envMapIntensity: 0.72 });
    for (const lx of [-5.28, -4.38, 5.25]) {
      const recessBack = new THREE.Mesh(new THREE.BoxGeometry(0.74, 3.18, 0.06), louverRecessMat);
      recessBack.position.set(lx, 1.76, -6.82);
      recessBack.receiveShadow = true;
      sarangGroup.add(recessBack);
      for (const sideOff of [-0.36, 0.36]) {
        const jamb = new THREE.Mesh(new THREE.BoxGeometry(0.06, 3.20, 0.14), parapetCapMat);
        jamb.position.set(lx + sideOff, 1.76, -6.76);
        jamb.receiveShadow = true;
        sarangGroup.add(jamb);
      }
      for (let lv = 0; lv < 18; lv++) {
        const louver = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.036, 0.14), louverBladeMat);
        louver.position.set(lx, 0.24 + lv * 0.175, -6.74);
        louver.rotation.x = 0.44;
        louver.receiveShadow = true;
        sarangGroup.add(louver);
      }
    }

    // 6. ORGANIC FLUFFY DARK PURPLE-PLUM PARAPET SHRUB HEDGE crowning the weathered cream parapet coping (ZERO boxy rectangular block! POV-11 & POV-12!)
    const plumCoreMat = new THREE.MeshStandardMaterial({ color: '#3b1827', roughness: 0.94 });
    const hedgeMoundGeo = new THREE.IcosahedronGeometry(0.62, 2);
    for (let m = 0; m < 24; m++) {
      const mx = -9.2 + m * 0.88 + Math.sin(m * 2.3) * 0.16;
      const mz = -7.85 + Math.cos(m * 1.9) * 0.18;
      const mound = new THREE.Mesh(hedgeMoundGeo, plumCoreMat);
      mound.scale.set(0.95 + (m % 3) * 0.14, 0.54 + (m % 3) * 0.09, 0.92);
      mound.position.set(mx, 3.96 + (m % 2) * 0.07, mz);
      sarangGroup.add(mound);
    }
    const shrubCardGeo = createArchedFrondGeo(0.48, 0.56, 0.24);
    const plumHedgeShades = [
      new THREE.Color('#5a263a'), new THREE.Color('#6e3048'), new THREE.Color('#471c2c'),
      new THREE.Color('#612a3f'), new THREE.Color('#7a3750'), new THREE.Color('#502333')
    ];
    const shrubInstCount = 740;
    const shrubInst = new THREE.InstancedMesh(shrubCardGeo, botMats.shrubLeafCard, shrubInstCount);
    shrubInst.frustumCulled = false;
    const hDummy = new THREE.Object3D();
    for (let i = 0; i < shrubInstCount; i++) {
      const t = i / shrubInstCount;
      const hx = -9.6 + t * 20.8 + Math.sin(i * 11.3) * 0.24;
      const hz = -7.12 - ((i * 23) % 100) / 100 * 1.48;
      const crownBillow = Math.sin(Math.min(1, Math.max(0, (hz + 8.62) / 1.50)) * Math.PI);
      const hy = 3.76 + crownBillow * 0.64 + Math.sin(hx * 1.4) * 0.10 + ((i * 17) % 100) / 100 * 0.18;
      hDummy.position.set(hx, hy, hz);
      hDummy.rotation.set(
        -0.48 + ((i * 19) % 100) / 100 * 1.15,
        ((i * 41) % 360) * (Math.PI / 180),
        Math.sin(i * 5.1) * 0.42
      );
      hDummy.scale.setScalar(0.76 + ((i * 13) % 9) * 0.055);
      hDummy.updateMatrix();
      shrubInst.setMatrixAt(i, hDummy.matrix);
      shrubInst.setColorAt(i, plumHedgeShades[i % plumHedgeShades.length]);
    }
    shrubInst.instanceMatrix.needsUpdate = true;
    if (shrubInst.instanceColor) shrubInst.instanceColor.needsUpdate = true;
    sarangGroup.add(shrubInst);

    // 7. SMOOTH SCULPTED DEEP TERRACOTTA-RED POOL ROCKWORK NESTLED IN LUSH TROPICAL FOLIAGE & PALMS (deleted blue slide sticks, bogus white oval canopy, boxy bar & red cone umbrella!)
    const roofTerraceDeck = new THREE.Mesh(
      new THREE.BoxGeometry(26.5, 0.28, 9.8),
      new THREE.MeshStandardMaterial({ color: '#d5ccb4', roughness: 0.86, metalness: 0.0 })
    );
    roofTerraceDeck.position.set(2.0, 3.58, -12.0);
    roofTerraceDeck.castShadow = false;
    roofTerraceDeck.receiveShadow = true;
    sarangGroup.add(roofTerraceDeck);

    const buildSmoothTerracottaGeo = (radius, seed) => {
      const geo = new THREE.SphereGeometry(radius, 24, 18);
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const z = pos.getZ(i);
        const wave = Math.sin(x * 1.6 + seed) * 0.09 + Math.cos(y * 2.0 - z * 1.5 + seed) * 0.08;
        const sc = 1.0 + wave;
        pos.setXYZ(i, x * sc, y * sc, z * sc);
      }
      geo.computeVertexNormals();
      return geo;
    };
    const deepTerraMat = new THREE.MeshStandardMaterial({
      color: '#9c4a32',
      normalMap: botMats.wetKarst.normalMap,
      normalScale: new THREE.Vector2(0.45, 0.45),
      roughness: 0.82,
      metalness: 0.02
    });
    const deepTerraShadeMat = new THREE.MeshStandardMaterial({
      color: '#843b26',
      normalMap: botMats.wetKarst.normalMap,
      normalScale: new THREE.Vector2(0.42, 0.42),
      roughness: 0.86,
      metalness: 0.02
    });
    const terraLobes = [
      { x: -6.25, y: 5.10, z: -11.45, r: 1.48, sx: 1.12, sy: 1.24, sz: 0.96, s: 1.2, lt: false },
      { x: -4.85, y: 4.90, z: -11.95, r: 1.38, sx: 1.26, sy: 1.12, sz: 1.00, s: 2.8, lt: true },
      { x: -3.55, y: 4.48, z: -11.35, r: 1.22, sx: 1.30, sy: 0.88, sz: 1.04, s: 4.1, lt: false },
      { x: -2.35, y: 4.18, z: -11.20, r: 1.08, sx: 1.24, sy: 0.72, sz: 0.98, s: 5.7, lt: true }
    ];
    for (const tl of terraLobes) {
      const m = new THREE.Mesh(buildSmoothTerracottaGeo(tl.r, tl.s), tl.lt ? deepTerraMat : deepTerraShadeMat);
      m.scale.set(tl.sx, tl.sy, tl.sz);
      m.position.set(tl.x, tl.y, tl.z);
      m.castShadow = false;
      sarangGroup.add(m);
    }
    // Dense tropical foliage & lush multi-frond palms framing the terracotta rockwork & far-right rooftop edge!
    for (const [px, pz, ph, ps] of [
      [-6.8, -9.8, 4.8, 0.98],
      [-3.8, -9.9, 5.4, 1.06],
      [-2.1, -10.4, 6.2, 1.12],
      [2.8, -10.8, 5.6, 1.05],
      [6.4, -10.2, 6.5, 1.16],
      [8.6, -10.5, 5.8, 1.10]
    ]) {
      const rPalm = createTropicalPlant(ps, ph, 13, 0.03, false);
      rPalm.position.set(px, 3.65, pz);
      sarangGroup.add(rPalm);
    }

    // 8. Authentic Surrounding Architecture (ALL wingWall & backdrop walls strictly y_local >= 0, castShadow = false!)
    const wingFacadeMat = new THREE.MeshStandardMaterial({ color: '#e6dec8', roughness: 0.72, metalness: 0.02 });
    // Procedural Speckled Brown-Gray Pebble-Wash Granite Texture for spandrel bands
    const pebbleC = document.createElement('canvas');
    pebbleC.width = 512;
    pebbleC.height = 256;
    const pCtx = pebbleC.getContext('2d');
    pCtx.fillStyle = '#7b7166';
    pCtx.fillRect(0, 0, 512, 256);
    const pebCols = ['#5c534a', '#968c7f', '#423b35', '#aba194', '#6b6054', '#857b6f'];
    for (let p = 0; p < 3400; p++) {
      const px = (p * 73 + (p % 17) * 19) % 512;
      const py = (p * 137 + (p % 13) * 23) % 256;
      pCtx.fillStyle = pebCols[p % pebCols.length];
      pCtx.fillRect(px, py, 2 + (p % 3), 2 + ((p + 1) % 2));
    }
    const pebbleTex = new THREE.CanvasTexture(pebbleC);
    pebbleTex.colorSpace = THREE.SRGBColorSpace;
    pebbleTex.wrapS = pebbleTex.wrapT = THREE.RepeatWrapping;
    pebbleTex.repeat.set(3, 1);
    const graniteBandMat = new THREE.MeshStandardMaterial({ map: pebbleTex, roughness: 0.86, metalness: 0.02 });
    const mullionDarkMat = new THREE.MeshStandardMaterial({ color: '#22262c', roughness: 0.34, metalness: 0.65 });
    const wingGlassMat = new THREE.MeshPhysicalMaterial({
      color: '#638092',
      roughness: 0.06,
      metalness: 0.18,
      ior: 1.52,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      envMapIntensity: 1.90
    });
    const curtainWhiteMat = new THREE.MeshStandardMaterial({ color: '#ece9e2', roughness: 0.90, metalness: 0.0 });
    const curtainShadowMat = new THREE.MeshStandardMaterial({ color: '#d4d0c7', roughness: 0.92, metalness: 0.0 });

    // A. Left Curved One World Hotel & 1 Utama Facade (speckled pebble-wash granite spandrel bands + 3D pleated white drapes + sky-reflecting Fresnel glass!)
    const leftCurveBays = [
      { x: -11.4, z: 3.8, rotY: 1.18, w: 4.8 },
      { x: -9.8, z: -0.2, rotY: 1.32, w: 4.8 },
      { x: -8.6, z: -4.4, rotY: 1.44, w: 4.8 },
      { x: -7.8, z: -8.8, rotY: 1.52, w: 5.0 }
    ];
    for (const bay of leftCurveBays) {
      const bayG = new THREE.Group();
      bayG.position.set(bay.x, 0, bay.z);
      bayG.rotation.y = bay.rotY;
      // Solid warm cream wall strictly y = 0 .. 15.6 (world y = 18.0 .. 33.6!)
      const wingWall = new THREE.Mesh(new THREE.BoxGeometry(bay.w, 15.6, 2.2), wingFacadeMat);
      wingWall.position.set(0, 7.8, -1.1);
      wingWall.castShadow = false;
      wingWall.receiveShadow = true;
      bayG.add(wingWall);

      for (let fl = 0; fl < 4; fl++) {
        const wy = 1.85 + fl * 3.85;
        // Lower bay (fl === 0): 3D pleated vertical white drapes behind sky-reflecting Fresnel tinted glass
        if (fl === 0) {
          const curtainBack = new THREE.Mesh(new THREE.BoxGeometry(bay.w - 0.55, 2.55, 0.06), curtainWhiteMat);
          curtainBack.position.set(0, wy, 0.01);
          bayG.add(curtainBack);
          const pleatCount = 22;
          const spanW = bay.w - 0.65;
          for (let pl = 0; pl < pleatCount; pl++) {
            const px = -spanW * 0.5 + (pl / (pleatCount - 1)) * spanW;
            const fold = new THREE.Mesh(
              new THREE.CylinderGeometry(0.055, 0.055, 2.52, 8),
              pl % 2 === 0 ? curtainWhiteMat : curtainShadowMat
            );
            fold.scale.set(1.0, 1.0, 0.55);
            fold.position.set(px, wy, 0.045 + (pl % 2) * 0.018);
            bayG.add(fold);
          }
          const lowerGlass = new THREE.Mesh(
            new THREE.BoxGeometry(bay.w - 0.50, 2.58, 0.05),
            new THREE.MeshPhysicalMaterial({
              color: '#9ec4d6',
              transparent: true,
              opacity: 0.32,
              roughness: 0.04,
              ior: 1.52,
              clearcoat: 1.0,
              clearcoatRoughness: 0.03,
              envMapIntensity: 1.90,
              depthWrite: false
            })
          );
          lowerGlass.position.set(0, wy, 0.09);
          bayG.add(lowerGlass);
        } else {
          const glassPane = new THREE.Mesh(new THREE.BoxGeometry(bay.w - 0.50, 2.65, 0.08), wingGlassMat);
          glassPane.position.set(0, wy, 0.05);
          bayG.add(glassPane);
        }
        // Speckled brown-gray pebble-wash granite spandrel band between floors + deep cream pier pilaster
        const stoneBand = new THREE.Mesh(new THREE.BoxGeometry(bay.w + 0.08, 0.94, 0.24), graniteBandMat);
        stoneBand.position.set(0, wy + 1.78, 0.06);
        bayG.add(stoneBand);
        // Deep dark bronze/charcoal window mullions (horizontal transom + vertical mullions per bay)
        const hTransom = new THREE.Mesh(new THREE.BoxGeometry(bay.w - 0.45, 0.085, 0.14), mullionDarkMat);
        hTransom.position.set(0, wy + 0.18, 0.09);
        bayG.add(hTransom);
        for (let m = -2; m <= 2; m++) {
          const vMull = new THREE.Mesh(new THREE.BoxGeometry(0.095, 2.70, 0.14), mullionDarkMat);
          vMull.position.set(m * ((bay.w - 0.58) / 4), wy, 0.09);
          bayG.add(vMull);
        }
      }
      sarangGroup.add(bayG);
    }

    // B. Cut-Back Left Rear One World Hotel Wing (strictly left x=-16..-2.5 so center-right opens cleanly to bright overcast Malaysian sky!) + Golden-Ochre Horizontal-Banded Far-Right Facade!
    const rearHotel = new THREE.Mesh(new THREE.BoxGeometry(13.5, 17.6, 3.6), wingFacadeMat);
    rearHotel.position.set(-9.2, 8.8, -17.2);
    rearHotel.castShadow = false;
    sarangGroup.add(rearHotel);
    for (let fl = 0; fl < 3; fl++) {
      const hy = 6.2 + fl * 4.15;
      const hWin = new THREE.Mesh(new THREE.BoxGeometry(12.2, 2.65, 0.14), wingGlassMat);
      hWin.position.set(-9.2, hy, -15.32);
      const hTransom = new THREE.Mesh(new THREE.BoxGeometry(12.4, 0.10, 0.20), mullionDarkMat);
      hTransom.position.set(-9.2, hy + 0.25, -15.26);
      const hBand = new THREE.Mesh(new THREE.BoxGeometry(13.0, 1.15, 0.28), graniteBandMat);
      hBand.position.set(-9.2, hy + 1.95, -15.24);
      sarangGroup.add(hWin, hTransom, hBand);
    }
    for (let m = -2; m <= 2; m++) {
      const rPil = new THREE.Mesh(new THREE.BoxGeometry(m % 2 === 0 ? 0.56 : 0.14, 15.8, 0.34), m % 2 === 0 ? wingFacadeMat : mullionDarkMat);
      rPil.position.set(-9.2 + m * 2.55, 9.6, -15.22);
      sarangGroup.add(rPil);
    }
    // Warm Golden-Ochre Horizontal-Grooved Architectural Wing framing Far-Right Horizon cleanly behind palms (ZERO matte blue-grey window rectangles!)
    const ochreFacadeMat = new THREE.MeshStandardMaterial({ color: '#d4a65a', roughness: 0.64, metalness: 0.04 });
    const ochreBandMat = new THREE.MeshStandardMaterial({ color: '#b5843c', roughness: 0.68, metalness: 0.04 });
    const ochreCreamBandMat = new THREE.MeshStandardMaterial({ color: '#e6dcc2', roughness: 0.68, metalness: 0.02 });
    const farRightWing = new THREE.Mesh(new THREE.BoxGeometry(8.5, 14.5, 4.2), ochreFacadeMat);
    farRightWing.position.set(14.8, 10.6, -15.5);
    sarangGroup.add(farRightWing);
    for (let ob = 0; ob < 6; ob++) {
      const band = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.56, 4.4), ochreBandMat);
      band.position.set(14.8, 4.6 + ob * 2.15, -15.5);
      const creamGroove = new THREE.Mesh(new THREE.BoxGeometry(8.66, 0.42, 4.32), ochreCreamBandMat);
      creamGroove.position.set(14.8, 5.68 + ob * 2.15, -15.5);
      sarangGroup.add(band, creamGroove);
    }

    // C & D. Glossy Multi-Level Frosted Sea-Green Curtain Glazing w/ Specular Sky Gradient & Veined Dark Granite Piers below BOTH Chasm Flanks!
    {
      const charcoalPierMat = new THREE.MeshStandardMaterial({ color: '#383d46', map: pebbleTex, roughness: 0.64, metalness: 0.14 });
      const seaGreenGlassTex = (() => {
        const c = document.createElement('canvas');
        c.width = 256;
        c.height = 256;
        const ctx = c.getContext('2d');
        const g = ctx.createLinearGradient(0, 0, 256, 256);
        g.addColorStop(0.0, '#8cc2bc');
        g.addColorStop(0.42, '#6ba49e');
        g.addColorStop(0.60, '#96ccc6');
        g.addColorStop(1.0, '#5a8e89');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 256, 256);
        const tex = new THREE.CanvasTexture(c);
        tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
      })();
      const seaGreenGlassMat = new THREE.MeshPhysicalMaterial({
        map: seaGreenGlassTex,
        roughness: 0.10,
        metalness: 0.18,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
        envMapIntensity: 1.65
      });
      const flutedGirderMat = new THREE.MeshStandardMaterial({ color: '#707780', roughness: 0.72, metalness: 0.08 });

      // Crisp dark bridge outer side girders framing both chasm drops (x = ±4.56)
      for (const side of [-1, 1]) {
        const bridgeSkirt = new THREE.Mesh(new THREE.BoxGeometry(0.32, 2.35, 14.4), flutedGirderMat);
        bridgeSkirt.position.set(side * 4.56, -1.20, 0.5);
        bridgeSkirt.castShadow = false;
        sarangGroup.add(bridgeSkirt);
      }

      // Lower-Left Multi-Level Frosted Sea-Green Curtain Glazing & Veined Dark Granite Piers (extended to z=-7.8 so ZERO stray striped tile patch peeks below far-left corner!)
      const leftChasmWall = new THREE.Mesh(new THREE.BoxGeometry(0.95, 7.6, 17.5), charcoalPierMat);
      leftChasmWall.position.set(-9.4, -2.5, -0.4);
      sarangGroup.add(leftChasmWall);
      for (const wy of [-4.4, -1.6]) {
        const lGlass = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.25, 16.0), seaGreenGlassMat);
        lGlass.position.set(-8.88, wy, -0.4);
        const lBand = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.54, 16.6), charcoalPierMat);
        lBand.position.set(-8.86, wy + 1.38, -0.4);
        sarangGroup.add(lGlass, lBand);
      }
      for (let pz = -7.4; pz <= 6.8; pz += 3.25) {
        const lPier = new THREE.Mesh(new THREE.BoxGeometry(0.42, 7.6, 0.62), charcoalPierMat);
        lPier.position.set(-8.82, -2.5, pz);
        sarangGroup.add(lPier);
      }
      // Clean shaded dark-concrete chasm floor aprons beneath left & right lightwells (raised left apron covers 100% of stray striped floor patch peeking below far-left corner in POV-12!)
      const leftChasmApronHigh = new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.28, 19.6), charcoalPierMat);
      leftChasmApronHigh.position.set(-8.6, -2.55, -0.8);
      sarangGroup.add(leftChasmApronHigh);
      for (const cx of [-7.4, 9.2]) {
        const chasmApron = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.26, 19.2), charcoalPierMat);
        chasmApron.position.set(cx, -5.85, -1.2);
        sarangGroup.add(chasmApron);
      }

      // Lower-Right Multi-Level Frosted Sea-Green Curtain Glazing & Veined Dark Granite Piers (x = +4.6..+13.8, y = -6.0..+2.8)
      const lowerRightWall = new THREE.Mesh(new THREE.BoxGeometry(9.8, 8.8, 0.65), charcoalPierMat);
      lowerRightWall.position.set(9.4, -1.8, -7.12);
      lowerRightWall.castShadow = false;
      sarangGroup.add(lowerRightWall);
      for (const wy of [-4.3, -1.5, 1.3]) {
        const rGlass = new THREE.Mesh(new THREE.BoxGeometry(8.2, 2.25, 0.14), seaGreenGlassMat);
        rGlass.position.set(9.4, wy, -6.76);
        const rBand = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.52, 0.26), charcoalPierMat);
        rBand.position.set(9.4, wy + 1.38, -6.74);
        sarangGroup.add(rGlass, rBand);
        for (let m = -2; m <= 2; m++) {
          const pier = new THREE.Mesh(new THREE.BoxGeometry(m % 2 === 0 ? 0.56 : 0.14, 2.32, 0.28), charcoalPierMat);
          pier.position.set(9.4 + m * 2.05, wy, -6.72);
          sarangGroup.add(pier);
        }
      }

      // Lower-right return facade ONLY up to y=+3.2 (keeps upper-right open to golden-ochre wing, palms & bright sky — ZERO dark charcoal right edge wall!)
      const rightWingReturn = new THREE.Mesh(new THREE.BoxGeometry(1.6, 9.4, 16.5), charcoalPierMat);
      rightWingReturn.position.set(14.0, -1.4, 0.2);
      rightWingReturn.castShadow = false;
      sarangGroup.add(rightWingReturn);
      for (const rwy of [-4.2, -1.2, 1.8]) {
        const rwWin = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.35, 14.5), seaGreenGlassMat);
        rwWin.position.set(13.15, rwy, 0.2);
        const rwBand = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.58, 15.2), charcoalPierMat);
        rwBand.position.set(13.12, rwy + 1.44, 0.2);
        sarangGroup.add(rwWin, rwBand);
      }
      for (let rz = -6.2; rz <= 6.8; rz += 3.25) {
        const rPier = new THREE.Mesh(new THREE.BoxGeometry(0.38, 9.4, 0.56), charcoalPierMat);
        rPier.position.set(13.08, -1.4, rz);
        sarangGroup.add(rPier);
      }
    }

    // 9. SLIMMER, TALLER GLOSSY MIRROR-SYMMETRY OUTDOOR PLANTERS (Foreground L&R = Canary Yellow, Far-End of Love-Lock Fence L&R = Cobalt Blue — ZERO heart overlap!, Pavilion L&R = Crisp White!)
    const cobaltPotMat = new THREE.MeshStandardMaterial({ color: '#1d4ed8', roughness: 0.20, metalness: 0.14, envMapIntensity: 1.25 });
    const yellowPotMat = new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.20, metalness: 0.10, envMapIntensity: 1.25 });
    const whitePotMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.22, metalness: 0.06, envMapIntensity: 1.12 });
    const agaveSoilMat = new THREE.MeshStandardMaterial({ color: '#2b241d', roughness: 0.95 });
    const agaveLeafMat = new THREE.MeshStandardMaterial({ color: '#2d6a3e', roughness: 0.62, metalness: 0.04, side: THREE.DoubleSide });
    const agaveLightMat = new THREE.MeshStandardMaterial({ color: '#458a52', roughness: 0.58, metalness: 0.04, side: THREE.DoubleSide });
    const agaveBladeGeo = new THREE.ConeGeometry(0.055, 0.30, 4);
    agaveBladeGeo.scale(1.0, 1.0, 0.26);

    const planterSpots = [
      // Foreground L & R = Canary Yellow
      { x: -3.82, z: 2.45, mat: yellowPotMat },
      { x: 3.82, z: 2.45, mat: yellowPotMat },
      // Far end of hot-pink love-lock fence (flush behind hearts toward zebra stripe — ZERO overlap over hearts!) = Cobalt Blue
      { x: -3.82, z: -2.28, mat: cobaltPotMat },
      { x: 3.82, z: -2.28, mat: cobaltPotMat },
      // Far L & R (flanking 3-bay directory pavilion!) = Crisp White
      { x: -3.82, z: -4.35, mat: whitePotMat },
      { x: 3.82, z: -4.35, mat: whitePotMat }
    ];
    for (let pi = 0; pi < planterSpots.length; pi++) {
      const ps = planterSpots[pi];
      const potG = new THREE.Group();
      potG.position.set(ps.x, 0.012, ps.z);
      addShadow(sarangGroup, ps.x, 0.015, ps.z, 0.78, 0.78);
      const pot = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.80, 0.48), ps.mat);
      pot.position.y = 0.40;
      const soil = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.04, 0.42), agaveSoilMat);
      soil.position.y = 0.79;
      potG.add(pot, soil);
      for (let b = 0; b < 12; b++) {
        const ang = (b / 12) * Math.PI * 2 + (pi % 2) * 0.25;
        const inner = b % 2 === 0;
        const blade = new THREE.Mesh(agaveBladeGeo, inner ? agaveLightMat : agaveLeafMat);
        const tilt = inner ? 0.36 : 0.74;
        const rOff = inner ? 0.05 : 0.11;
        blade.position.set(Math.cos(ang) * rOff, 0.90 - (inner ? 0 : 0.03), Math.sin(ang) * rOff);
        blade.rotation.set(Math.sin(ang) * tilt, -ang, -Math.cos(ang) * tilt);
        blade.scale.setScalar(inner ? 0.85 : 1.0);
        potG.add(blade);
      }
      sarangGroup.add(potG);
    }

    // Clean Cream Sandstone Entry Framing at 2F Doorway (z_local = +7.75, behind 2F-02 camera — ZERO black ceiling overhang!)
    for (const sx of [-4.65, 4.65]) {
      const jamb = new THREE.Mesh(new THREE.BoxGeometry(0.56, 4.8, 0.52), parapetMat);
      jamb.position.set(sx, 2.4, 7.75);
      jamb.castShadow = false;
      sarangGroup.add(jamb);
    }
    const portalSign = new THREE.Mesh(
      new THREE.PlaneGeometry(4.6, 0.58),
      new THREE.MeshBasicMaterial({ map: createSignBoardTexture('SARANGHAE BRIDGE • 사랑해', 'OUTDOOR 2F ROOFTOP TERRACE', '#1e1b4b', '#fbcfe8', '#ec4899') })
    );
    portalSign.position.set(0, 4.35, 7.46);
    sarangGroup.add(portalSign);

    // Indoor 2F 1UE Cherry-Blossom & Baby's-Breath Floral Entrance Arch + Glowing Cursive "Saranghae Bridge" Sign + Korean Hanbok Couple Standees (#078!)
    {
      const archWhiteMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.36, metalness: 0.25 });
      const blossomPinkMat = new THREE.MeshStandardMaterial({ color: '#fbcfe8', roughness: 0.64, metalness: 0.0 });
      const blossomRoseMat = new THREE.MeshStandardMaterial({ color: '#f472b6', roughness: 0.60, metalness: 0.0 });
      const babyBreathMat = new THREE.MeshStandardMaterial({ color: '#fff8fb', roughness: 0.70, metalness: 0.0 });
      const archPts = [];
      for (let k = 0; k <= 20; k++) {
        const u = k / 20;
        const ang = Math.PI * (1 - u);
        const ax = Math.cos(ang) * 2.35;
        const ay = u < 0.25 ? u * 4 * 1.9 : u > 0.75 ? (1 - u) * 4 * 1.9 : 1.9 + Math.sin(((u - 0.25) / 0.5) * Math.PI) * 1.75;
        archPts.push(new THREE.Vector3(ax, Math.max(0.08, ay), 7.92));
      }
      const archFrame = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(archPts), 28, 0.065, 8, false), archWhiteMat);
      archFrame.castShadow = false;
      sarangGroup.add(archFrame);
      // Clustered pastel cherry-blossom & baby's-breath floral sprays hugging the indoor entrance arch
      const bSphereGeo = new THREE.IcosahedronGeometry(0.16, 0);
      for (let bi = 1; bi < archPts.length - 1; bi++) {
        const pt = archPts[bi];
        for (let cl = 0; cl < 3; cl++) {
          const mat = cl === 0 ? blossomPinkMat : cl === 1 ? babyBreathMat : blossomRoseMat;
          const fl = new THREE.Mesh(bSphereGeo, mat);
          fl.position.set(
            pt.x + Math.cos(bi * 2.3 + cl * 2.1) * 0.16,
            pt.y + Math.sin(bi * 1.7 + cl * 1.9) * 0.14,
            pt.z + (cl - 1) * 0.08
          );
          fl.scale.setScalar(0.75 + ((bi + cl) % 3) * 0.22);
          fl.castShadow = false;
          sarangGroup.add(fl);
        }
      }
      // Glowing cursive "Saranghae Bridge" overhead neon sign facing South (+Z) into 2F 1UE concourse!
      const cursiveTex = (() => {
        const c = document.createElement('canvas');
        c.width = 768;
        c.height = 192;
        const ctx = c.getContext('2d');
        ctx.clearRect(0, 0, 768, 192);
        ctx.fillStyle = 'rgba(30, 18, 42, 0.78)';
        ctx.beginPath();
        ctx.roundRect(16, 18, 736, 156, 26);
        ctx.fill();
        ctx.strokeStyle = '#f472b6';
        ctx.lineWidth = 5;
        ctx.stroke();
        ctx.shadowColor = '#f472b6';
        ctx.shadowBlur = 16;
        ctx.fillStyle = '#fff1f2';
        ctx.font = 'italic 700 66px Georgia, "Times New Roman", serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        fitFillText(ctx, 'Saranghae Bridge', 384, 86, 640);
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#fbcfe8';
        ctx.font = '600 24px "Inter", Arial, sans-serif';
        fitFillText(ctx, '사랑해 브리지  •  K-CULTURE ROOFTOP PHOTO SPOT', 384, 142, 640);
        return tagSignageTexture(new THREE.CanvasTexture(c));
      })();
      const cursiveSign = new THREE.Mesh(
        new THREE.PlaneGeometry(3.35, 0.84),
        new THREE.MeshBasicMaterial({ map: cursiveTex, transparent: true, alphaTest: 0.08 })
      );
      cursiveSign.position.set(0, 3.82, 8.04);
      sarangGroup.add(cursiveSign);

      // Painted Korean Hanbok Couple Standees flanking Left & Right of the indoor entrance arch (#078!)
      const makeHanbokStandeeTex = (isFemale) => {
        const c = document.createElement('canvas');
        c.width = 256;
        c.height = 512;
        const ctx = c.getContext('2d');
        ctx.clearRect(0, 0, 256, 512);
        // Soft pastel outer silhouette board
        ctx.fillStyle = '#fffafc';
        ctx.beginPath();
        ctx.roundRect(38, 18, 180, 480, 86);
        ctx.fill();
        ctx.strokeStyle = isFemale ? '#f472b6' : '#60a5fa';
        ctx.lineWidth = 6;
        ctx.stroke();
        // Head & traditional hairpiece
        ctx.fillStyle = '#fde6cf';
        ctx.beginPath();
        ctx.arc(128, 92, 34, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1f232a';
        ctx.beginPath();
        ctx.arc(128, 82, 36, Math.PI, Math.PI * 2);
        ctx.fill();
        if (isFemale) {
          // Chima (flowing pastel-pink skirt) & Jeogori (ivory jacket + crimson ribbon)
          ctx.fillStyle = '#f9a8d4';
          ctx.beginPath();
          ctx.moveTo(86, 200);
          ctx.lineTo(170, 200);
          ctx.lineTo(204, 482);
          ctx.lineTo(52, 482);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = '#fef3c7';
          ctx.fillRect(80, 134, 96, 68);
          ctx.fillStyle = '#e11d48';
          ctx.fillRect(118, 168, 16, 62);
        } else {
          // Royal-blue Dopo robe + jade belt
          ctx.fillStyle = '#2563eb';
          ctx.beginPath();
          ctx.moveTo(76, 134);
          ctx.lineTo(180, 134);
          ctx.lineTo(192, 482);
          ctx.lineTo(64, 482);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = '#fbbf24';
          ctx.fillRect(76, 208, 104, 16);
          ctx.fillStyle = '#1e293b';
          ctx.fillRect(88, 36, 80, 24);
        }
        const tex = new THREE.CanvasTexture(c);
        tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
      };
      const standeeBaseMat = new THREE.MeshStandardMaterial({ color: '#1e242c', roughness: 0.45, metalness: 0.55 });
      for (const [sx, isF] of [[-2.95, true], [2.95, false]]) {
        const board = new THREE.Mesh(
          new THREE.PlaneGeometry(0.92, 1.82),
          new THREE.MeshStandardMaterial({ map: makeHanbokStandeeTex(isF), alphaTest: 0.15, roughness: 0.42, side: THREE.DoubleSide })
        );
        board.position.set(sx, 0.94, 8.06);
        board.rotation.y = sx < 0 ? 0.18 : -0.18;
        board.castShadow = false;
        const base = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.04, 0.36), standeeBaseMat);
        base.position.set(sx, 0.02, 8.06);
        sarangGroup.add(board, base);
      }
    }
  }
  root.add(sarangGroup);

  const windPresets = [
    { label: '140 km/h Beginner Hover', factor: 0.75, targetH: 1.45 },
    { label: '195 km/h Pro Freestyle', factor: 1.15, targetH: 1.98 },
    { label: '250 km/h MAX TURBINE BOOST', factor: 1.75, targetH: 2.52 }
  ];
  let windPresetIdx = 1;
  function cycleAirRiderSpeed() {
    windPresetIdx = (windPresetIdx + 1) % windPresets.length;
    windVortexMat.uniforms.uWindSpeed.value = windPresets[windPresetIdx].factor;
    return windPresets[windPresetIdx].label;
  }

  interactables.push(
    {
      id: 'windlab-console',
      position: new THREE.Vector3(-166.5, 19.2, 10.8),
      radius: 10.0,
      priority: 4,
      prompt: '[E] Crank S601 WINDLAB Skydiving Tunnel up to 250 km/h (+200 UPoints)',
      actionType: 'airrider-boost',
      stampId: 'spawn-windlab'
    },
    {
      id: 'saranghae-bridge-lock',
      position: new THREE.Vector3(-140.5, 19.2, -32.2),
      radius: 9.5,
      priority: 4,
      prompt: '[E] Lock a Wish on Outdoor 2F Saranghae Finger-Heart Bridge (+150 UPoints)',
      actionType: 'saranghae-lock'
    }
  );

  // ==========================================================================
  // 3. OLD WING CENTRE COURT OPEN-CONCOURSE FESTIVE MEDALLION PODIUM & SUSPENDED CHANDELIERS (POV-13!)
  //    Low-profile stepped travertine podium (h=0.52m matching gf-centre-court-pavilion collider) + HIGH suspended chandeliers (y=21.8m+)
  //    so Ground Floor Centre Court keeps a 100% open, sunlit, unobstructed vista matching real 1 Utama!
  // ==========================================================================
  const festiveThemes = [
    { name: 'Hari Raya Aidilfitri Heritage Medallion Showcase', primary: '#115e46', secondary: '#d4af37', glow: '#fde68a' },
    { name: 'Chinese New Year Crimson Lantern Showcase', primary: '#991b1b', secondary: '#eab308', glow: '#fca5a5' },
    { name: 'Deepavali Royal Kolam Peacock Showcase', primary: '#5b21b6', secondary: '#f59e0b', glow: '#f0abfc' }
  ];
  let festiveIndex = 0;

  const stageGroup = new THREE.Group();
  stageGroup.name = 'OldWingCentreCourt_GF';
  stageGroup.position.set(-74, 6.0, 0);
  root.add(stageGroup);
  addShadow(stageGroup, 0, 0, 0, 20.0, 20.0);

  const heritageTimberMat = new THREE.MeshStandardMaterial({
    color: '#8e5a34',
    map: bridgeTeakMaps.map,
    normalMap: bridgeTeakMaps.normalMap,
    normalScale: new THREE.Vector2(0.85, 0.85),
    emissive: '#331c0d',
    emissiveIntensity: 0.10,
    roughness: 0.80,
    metalness: 0.02,
    envMapIntensity: 0.24
  });
  const warmStoneDeckMat = new THREE.MeshStandardMaterial({ color: '#e8e0d2', roughness: 0.34, metalness: 0.05, envMapIntensity: 0.72 });
  const stagePrimaryMat = new THREE.MeshStandardMaterial({ color: festiveThemes[0].primary, roughness: 0.56, metalness: 0.14, envMapIntensity: 0.55 });
  const stageGoldMat = new THREE.MeshStandardMaterial({ color: festiveThemes[0].secondary, roughness: 0.26, metalness: 0.82, envMapIntensity: 1.05 });
  const stageLanternMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.24, 0.94, 0.48) });

  // Sleek Low-Profile Stepped Octagonal Travertine Exhibition Podium (radius 9.35m, h=0.52m — ZERO tall pagoda blocking POV-13!)
  const stageBaseStep = new THREE.Mesh(new THREE.CylinderGeometry(9.35, 9.55, 0.16, 8), heritageTimberMat);
  stageBaseStep.position.y = 0.08;
  stageBaseStep.receiveShadow = true;
  const stagePodium = new THREE.Mesh(new THREE.CylinderGeometry(8.55, 8.85, 0.34, 8), warmStoneDeckMat);
  stagePodium.position.y = 0.32;
  stagePodium.receiveShadow = true;
  const stageTrim = new THREE.Mesh(new THREE.CylinderGeometry(8.92, 8.92, 0.055, 8), stageGoldMat);
  stageTrim.position.y = 0.49;
  const stageToeLed = new THREE.Mesh(new THREE.TorusGeometry(9.02, 0.030, 6, 8), stageLanternMat);
  stageToeLed.rotation.x = Math.PI / 2;
  stageToeLed.position.y = 0.18;

  // Woven Songket Medallion Carpet + Low Ceremonial Steps + Low Decorative Floral Urns & Brass Pelita Perimeter Lamps (h <= 1.38m!)
  const rayaRug = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 5.6, 0.035, 8), stagePrimaryMat);
  rayaRug.position.y = 0.505;
  const rugBorder = new THREE.Mesh(new THREE.TorusGeometry(5.55, 0.08, 6, 8), stageGoldMat);
  rugBorder.rotation.x = Math.PI / 2;
  rugBorder.position.y = 0.525;
  const innerMedallion = new THREE.Mesh(new THREE.TorusGeometry(2.85, 0.055, 6, 8), stageGoldMat);
  innerMedallion.rotation.x = Math.PI / 2;
  innerMedallion.position.y = 0.525;
  for (let st = 0; st < 2; st++) {
    const stepM = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.18, 4.2), st === 0 ? heritageTimberMat : warmStoneDeckMat);
    stepM.position.set(-8.85 - st * 0.72, 0.30 - st * 0.16, 0);
    stepM.receiveShadow = true;
    stageGroup.add(stepM);
  }
  const photoBench = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.44, 0.78), heritageTimberMat);
  photoBench.position.set(0, 0.72, 0);
  const photoCushion = new THREE.Mesh(new THREE.BoxGeometry(2.42, 0.10, 0.68), stagePrimaryMat);
  photoCushion.position.set(0, 0.98, 0);
  stageGroup.add(stageBaseStep, stagePodium, stageTrim, stageToeLed, rayaRug, rugBorder, innerMedallion, photoBench, photoCushion);

  // 8 Low Perimeter Brass Pelita Lamps & Sculpted Planter Pedestals (keeping entire sightline above y=1.45m 100% open!)
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const pelita = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.14, 0.68, 10), stageGoldMat);
    pelita.position.set(Math.cos(a) * 7.55, 0.84, Math.sin(a) * 7.55);
    const pelitaGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.09, 0.24, 10), stageLanternMat);
    pelitaGlass.position.set(Math.cos(a) * 7.55, 1.28, Math.sin(a) * 7.55);
    stageGroup.add(pelita, pelitaGlass);
  }

  // Clean uncluttered Old Wing Centre Court vaulted skylight above (fabricated golden hoops & dangling paper lanterns removed so POV-17 Treetop Adventure & compass oculus shine 100% unobstructed!)
  const chandelierGroup = new THREE.Group();
  chandelierGroup.userData.noMerge = true;
  stageGroup.add(chandelierGroup);
  const floatingOrnaments = [];

  // Two Low Open-Air Malaysian Craft Display Tables flanking West Centre Court (h <= 1.25m -> ZERO vista blockage, parented inside stageGroup!)
  const batikBoltsCols = ['#115e46', '#991b1b', '#1e3a8a', '#b45309'];
  const batikBoltMats = batikBoltsCols.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.72 }));
  const ceramicJarMat = new THREE.MeshStandardMaterial({ color: '#0f766e', roughness: 0.24, metalness: 0.12 });
  for (let bi = 0; bi < 2; bi++) {
    const [lx, lz] = bi === 0 ? [-13.5, -7.8] : [-11.5, 8.2];
    const baz = new THREE.Group();
    baz.position.set(lx, 0, lz);
    baz.rotation.y = bi === 0 ? 0.18 : Math.PI - 0.18;
    const plinthBase = new THREE.Mesh(new THREE.BoxGeometry(3.25, 0.08, 1.35), warmStoneDeckMat);
    plinthBase.position.y = 0.04;
    const counter = new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.86, 0.92), heritageTimberMat);
    counter.position.y = 0.51;
    const counterTop = new THREE.Mesh(new THREE.BoxGeometry(2.96, 0.06, 1.00), warmStoneDeckMat);
    counterTop.position.y = 0.97;
    const jar1 = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.15, 0.30, 12), ceramicJarMat);
    jar1.position.set(0.68, 1.15, 0);
    for (let fb = 0; fb < 4; fb++) {
      const bolt = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.10, 0.28), batikBoltMats[fb]);
      bolt.position.set(-0.92 + fb * 0.44, 1.05, 0);
      baz.add(bolt);
    }
    baz.add(plinthBase, counter, counterTop, jar1);
    stageGroup.add(baz);
  }

  function cycleFestiveTheme() {
    festiveIndex = (festiveIndex + 1) % festiveThemes.length;
    const t = festiveThemes[festiveIndex];
    stagePrimaryMat.color.set(t.primary);
    stageGoldMat.color.set(t.secondary);
    stageLanternMat.color.set(t.glow);
    return t.name;
  }

  interactables.push({
    id: 'centre-court-stage',
    position: new THREE.Vector3(-74, 1.2, 0),
    radius: 15.5,
    priority: 4,
    prompt: '[E] Switch Centre Court Malaysian Festive Showcase (+150 UPoints)',
    actionType: 'cycle-festive',
    stampId: 'spawn-centre-court'
  });

  interactables.push({
    id: 'beutea-order',
    position: new THREE.Vector3(-108, 7.2, 5.2),
    radius: 7.5,
    priority: 3,
    prompt: '[E] Order Beutea 茶仙子 Jasmine Peach Oolong (GK102 Speed Boost)',
    actionType: 'order-kopi',
    stampId: 'spawn-centre-court'
  });

  interactables.push({
    id: 'promenade-vista',
    position: new THREE.Vector3(-14, 7.2, 0),
    radius: 9.0,
    priority: 3,
    prompt: '[E] Admire Lebuh Bandar Utama Skybridge & Lavender Bakery (G212) (+150 UPoints)',
    actionType: 'order-chagee',
    stampId: 'spawn-promenade'
  });

  // ==========================================================================
  // 4. THE OVAL BRIGHT CREAM/BEIGE "MAZDA MX-5 35TH ANNIVERSARY" AUTOMOTIVE EXHIBITION STAGE (POV-30!)
  //    Warm Cream Platform + Bold 3D Glowing White "MX-5" Letters + Matte-Black U-Shaped Booth (Photographic Blue City-Drive LED Wall, NA/NB/NC/ND Left, 35th Right) + 4 Sculpted PBR Cars + 14 Grounded Shoppers!
  // ==========================================================================
  const hypercarColors = [
    { name: 'Polymetal Grey Metallic', hex: '#586472' },
    { name: 'Artisan Red Metallic', hex: '#881828' },
    { name: 'Petronas Emerald Metallic', hex: '#00a19c' },
    { name: 'Snowflake Pearl White', hex: '#e2e8f0' }
  ];
  let carColorIdx = 0;
  let carDoorsOpen = false;
  let carDoorAngle = 0;

  const turntableGroup = new THREE.Group();
  turntableGroup.name = 'OvalCarShowcase_LG';
  turntableGroup.position.set(138, 0, 0);
  root.add(turntableGroup);
  addShadow(turntableGroup, 0, 0, 0, 21.0, 16.5);

  const stageCreamMat = new THREE.MeshStandardMaterial({ color: '#e2d4bc', roughness: 0.42, metalness: 0.03, envMapIntensity: 0.56 });
  const stageBeigeInlayMat = new THREE.MeshStandardMaterial({ color: '#d9c9ae', roughness: 0.36, metalness: 0.05, envMapIntensity: 0.62 });
  const stageOakTrimMat = new THREE.MeshStandardMaterial({ color: '#8b5e34', roughness: 0.46, metalness: 0.06, envMapIntensity: 0.55 });
  const stageBlackMat = new THREE.MeshStandardMaterial({ color: '#161a21', roughness: 0.44, metalness: 0.24, envMapIntensity: 0.65 });
  const stageTrimMat = new THREE.MeshStandardMaterial({ color: '#2b3038', roughness: 0.36, metalness: 0.48 });
  // Capped satin-white MX-5 3D sculpture letters (emissiveIntensity 0.18 <= 0.90 -> razor-sharp under 1.25/0.14 bloom!)
  const stageWhite3DMat = new THREE.MeshStandardMaterial({ color: '#edf0f5', emissive: '#e6ecf5', emissiveIntensity: 0.18, roughness: 0.24, metalness: 0.06, envMapIntensity: 0.92 });
  const stageWhiteLedMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.36, 1.32, 1.24), toneMapped: false });

  // Grand 19.2m x 14.2m Warm Cream-Beige Raised Exhibition Stage Platform + Beveled Warm-Oak Edge Trim & Warm Perimeter LED (POV-30!)
  const grandStageBase = new THREE.Mesh(new THREE.BoxGeometry(19.2, 0.16, 14.2), stageCreamMat);
  grandStageBase.position.set(0, 0.08, 0);
  grandStageBase.receiveShadow = true;
  const grandStageRimN = new THREE.Mesh(new THREE.BoxGeometry(19.32, 0.15, 0.07), stageTrimMat);
  grandStageRimN.position.set(0, 0.08, -7.12);
  const grandStageRimS = grandStageRimN.clone();
  grandStageRimS.position.z = 7.12;
  const grandStageRimW = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.15, 14.32), stageTrimMat);
  grandStageRimW.position.set(-9.62, 0.08, 0);
  const grandStageRimE = grandStageRimW.clone();
  grandStageRimE.position.x = 9.62;
  // Warm beveled oak stage coping rails framing the cream-beige platform!
  const oakRimN = new THREE.Mesh(new THREE.BoxGeometry(19.38, 0.055, 0.14), stageOakTrimMat);
  oakRimN.position.set(0, 0.155, -7.10);
  const oakRimS = oakRimN.clone();
  oakRimS.position.z = 7.10;
  const oakRimW = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.055, 14.38), stageOakTrimMat);
  oakRimW.position.set(-9.60, 0.155, 0);
  const oakRimE = oakRimW.clone();
  oakRimE.position.x = 9.60;
  turntableGroup.add(oakRimN, oakRimS, oakRimW, oakRimE);
  const grandStageGlowW = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.035, 14.24), stageWhiteLedMat);
  grandStageGlowW.position.set(-9.66, 0.03, 0);
  const grandStageGlowS = new THREE.Mesh(new THREE.BoxGeometry(19.24, 0.035, 0.035), stageWhiteLedMat);
  grandStageGlowS.position.set(0, 0.03, 7.16);

  // BOLD 3D WHITE "MX-5" SCULPTURE LETTERS (2-material channel-letter finish: crisp pure-white front face + graphite side returns + true sculpted rounded '5' so "MX-5" reads unmistakably left-to-right from POV-30!)
  {
    const mx5Group = new THREE.Group();
    mx5Group.position.set(-0.15, 0.16, 5.45);
    mx5Group.rotation.y = -0.96;
    mx5Group.scale.setScalar(0.84);
    const strokeD = 0.15;
    const strokeT = 0.15;
    const letH = 1.10;
    const stageLetterSideMat = new THREE.MeshStandardMaterial({
      color: '#46505e',
      roughness: 0.34,
      metalness: 0.42,
      envMapIntensity: 0.85
    });
    const letterBoxMats = [
      stageLetterSideMat,
      stageLetterSideMat,
      stageLetterSideMat,
      stageLetterSideMat,
      stageWhite3DMat,
      stageWhite3DMat
    ];
    const addBar = (x, y, w, h, rotZ = 0) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, strokeD), letterBoxMats);
      m.position.set(x, y, 0);
      m.rotation.z = rotZ;
      m.castShadow = true;
      mx5Group.add(m);
    };
    // 'M' (upright outer legs + V-shaped center valley dipping downward from top corners!)
    addBar(-2.22, letH * 0.5, strokeT, letH);
    addBar(-1.38, letH * 0.5, strokeT, letH);
    addBar(-2.00, letH * 0.68, strokeT, 0.68, 0.54);
    addBar(-1.60, letH * 0.68, strokeT, 0.68, -0.54);
    // 'X'
    addBar(-0.46, letH * 0.5, strokeT, 1.18, 0.52);
    addBar(-0.46, letH * 0.5, strokeT, 1.18, -0.52);
    // '-'
    addBar(0.52, letH * 0.50, 0.52, strokeT);
    // True Sculpted Rounded '5' (ExtrudeGeometry w/ crisp open upper-right mouth & rounded lower-right C-belly -> unmistakable "5" from POV-30!)
    const fiveShape = new THREE.Shape();
    fiveShape.moveTo(1.94, letH);
    fiveShape.lineTo(1.22, letH);
    fiveShape.lineTo(1.22, 0.52);
    fiveShape.lineTo(1.62, 0.52);
    fiveShape.quadraticCurveTo(1.81, 0.52, 1.81, 0.335);
    fiveShape.quadraticCurveTo(1.81, 0.15, 1.62, 0.15);
    fiveShape.lineTo(1.20, 0.15);
    fiveShape.lineTo(1.20, 0.0);
    fiveShape.lineTo(1.66, 0.0);
    fiveShape.quadraticCurveTo(1.98, 0.0, 1.98, 0.335);
    fiveShape.quadraticCurveTo(1.98, 0.67, 1.66, 0.67);
    fiveShape.lineTo(1.37, 0.67);
    fiveShape.lineTo(1.37, letH - strokeT);
    fiveShape.lineTo(1.94, letH - strokeT);
    fiveShape.closePath();
    const fiveGeo = new THREE.ExtrudeGeometry(fiveShape, {
      depth: strokeD,
      bevelEnabled: false,
      curveSegments: 14
    });
    fiveGeo.translate(0, 0, -strokeD * 0.5);
    const fiveMesh = new THREE.Mesh(fiveGeo, [stageWhite3DMat, stageLetterSideMat]);
    fiveMesh.castShadow = true;
    mx5Group.add(fiveMesh);
    const mx5Plinth = new THREE.Mesh(new THREE.BoxGeometry(4.85, 0.06, 0.52), stageTrimMat);
    mx5Plinth.position.set(-0.18, 0.03, 0);
    mx5Group.add(mx5Plinth);
    turntableGroup.add(mx5Group);
  }

  // Warm Cream-Beige Recessed Center Turntable Disc + Brushed Chrome Perimeter Ring
  const stageDisc = new THREE.Mesh(new THREE.CylinderGeometry(3.55, 3.72, 0.10, 48), stageBeigeInlayMat);
  stageDisc.position.set(-0.6, 0.20, -0.2);
  stageDisc.receiveShadow = true;
  const stageInnerTrim = new THREE.Mesh(new THREE.TorusGeometry(3.52, 0.032, 6, 56), chromeRodMat);
  stageInnerTrim.rotation.x = Math.PI / 2;
  stageInnerTrim.position.set(-0.6, 0.255, -0.2);
  const ferrariKeyLight = new THREE.PointLight('#fff6e5', 22, 24, 1.45);
  ferrariKeyLight.position.set(0, 7.6, 0);
  turntableGroup.add(
    grandStageBase, grandStageRimN, grandStageRimS, grandStageRimW, grandStageRimE,
    grandStageGlowW, grandStageGlowS, stageDisc, stageInnerTrim, ferrariKeyLight
  );
  addShadow(turntableGroup, -0.6, 0.255, -0.2, 6.0, 3.2);

  // MATTE-BLACK U-SHAPED EXHIBITION BOOTH: (Center) Photographic Blue City-Drive LED Video Wall, (Left) White NA/NB/NC/ND Evolution Board, (Right) Mazda Logo + 35th Anniversary Photo Grid!
  {
    const ledWallG = new THREE.Group();
    ledWallG.position.set(4.1, 0.16, -3.5);
    ledWallG.rotation.y = -0.82; // Directly faces POV-30!

    const ledHousing = new THREE.Mesh(new THREE.BoxGeometry(8.2, 4.48, 0.62), stageBlackMat);
    ledHousing.position.set(0, 2.24, 0);
    const ledTopBar = new THREE.Mesh(new THREE.BoxGeometry(8.28, 0.08, 0.68), stageWhiteLedMat);
    ledTopBar.position.set(0, 4.49, 0);
    // Rich Photographic Deep-Blue Twilight City-Drive Commercial Screen (ZERO wireframe car clipart!)
    const ledScreenTex = (() => {
      const c = document.createElement('canvas');
      c.width = 1024;
      c.height = 512;
      const ctx = c.getContext('2d');
      // Lush photographic deep cobalt-indigo to sapphire dusk-sky gradient
      const sky = ctx.createLinearGradient(0, 0, 1024, 340);
      sky.addColorStop(0.0, '#06152d');
      sky.addColorStop(0.35, '#0e2d5c');
      sky.addColorStop(0.70, '#1e5094');
      sky.addColorStop(1.0, '#3b79c2');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, 1024, 512);
      // Soft glowing horizon mist & coastal dusk ridge
      const hor = ctx.createRadialGradient(540, 285, 30, 540, 285, 480);
      hor.addColorStop(0.0, 'rgba(147, 197, 253, 0.55)');
      hor.addColorStop(0.5, 'rgba(56, 130, 210, 0.24)');
      hor.addColorStop(1.0, 'rgba(6, 21, 45, 0.0)');
      ctx.fillStyle = hor;
      ctx.fillRect(0, 80, 1024, 280);
      // Blurred photographic city bokeh skyline & highway sweep
      ctx.fillStyle = 'rgba(10, 22, 46, 0.68)';
      ctx.beginPath();
      ctx.moveTo(0, 300);
      ctx.quadraticCurveTo(220, 225, 460, 268);
      ctx.quadraticCurveTo(740, 210, 1024, 275);
      ctx.lineTo(1024, 340);
      ctx.lineTo(0, 340);
      ctx.closePath();
      ctx.fill();
      // Soft photographic city-light bokeh orbs across dusk skyline
      for (let i = 0; i < 36; i++) {
        const bx = (i * 97 + 34) % 980 + 20;
        const by = 220 + ((i * 53) % 92);
        const br = 8 + (i % 4) * 6;
        const bg = ctx.createRadialGradient(bx, by, 1, bx, by, br);
        bg.addColorStop(0, i % 3 === 0 ? 'rgba(254,240,138,0.82)' : i % 3 === 1 ? 'rgba(186,230,253,0.78)' : 'rgba(251,146,60,0.68)');
        bg.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = bg;
        ctx.beginPath();
        ctx.arc(bx, by, br, 0, Math.PI * 2);
        ctx.fill();
      }
      // Wet reflective curved expressway asphalt catching blue sky & warm light streaks
      const roadG = ctx.createLinearGradient(0, 305, 0, 512);
      roadG.addColorStop(0.0, '#132744');
      roadG.addColorStop(0.45, '#0b182e');
      roadG.addColorStop(1.0, '#050b16');
      ctx.fillStyle = roadG;
      ctx.fillRect(0, 305, 1024, 207);
      // Sweeping highway speed-blur ribbons
      for (const [ry, col, lw] of [[355, 'rgba(186,230,253,0.32)', 4], [412, 'rgba(253,224,71,0.36)', 6], [456, 'rgba(248,113,113,0.28)', 5]]) {
        ctx.strokeStyle = col;
        ctx.lineWidth = lw;
        ctx.beginPath();
        ctx.moveTo(0, ry + 32);
        ctx.quadraticCurveTo(512, ry - 18, 1024, ry + 12);
        ctx.stroke();
      }
      // Studio-lit shaded metallic Soul-Red MX-5 hero photography centerpiece on highway!
      const carG = ctx.createLinearGradient(250, 290, 770, 425);
      carG.addColorStop(0.0, '#ef4444');
      carG.addColorStop(0.35, '#991b1b');
      carG.addColorStop(0.65, '#dc2626');
      carG.addColorStop(1.0, '#450a0a');
      ctx.fillStyle = carG;
      ctx.beginPath();
      ctx.moveTo(255, 392);
      ctx.bezierCurveTo(320, 336, 445, 316, 595, 326);
      ctx.bezierCurveTo(705, 334, 770, 362, 785, 394);
      ctx.lineTo(768, 424);
      ctx.lineTo(268, 424);
      ctx.closePath();
      ctx.fill();
      // Crisp metallic specular Kodo body crease reflection along fender/door!
      const sheenG = ctx.createLinearGradient(290, 355, 740, 365);
      sheenG.addColorStop(0, 'rgba(255,255,255,0.0)');
      sheenG.addColorStop(0.45, 'rgba(255,235,235,0.72)');
      sheenG.addColorStop(1, 'rgba(255,255,255,0.0)');
      ctx.strokeStyle = sheenG;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(285, 376);
      ctx.bezierCurveTo(430, 344, 600, 348, 748, 372);
      ctx.stroke();
      // Shaded wraparound glass cockpit + bright xenon headlamp flare
      ctx.fillStyle = '#0c192c';
      ctx.beginPath();
      ctx.moveTo(432, 330); ctx.lineTo(548, 298); ctx.lineTo(646, 332); ctx.closePath();
      ctx.fill();
      const headFlare = ctx.createRadialGradient(272, 386, 4, 272, 386, 58);
      headFlare.addColorStop(0, 'rgba(255,255,255,0.96)');
      headFlare.addColorStop(0.35, 'rgba(186,230,253,0.58)');
      headFlare.addColorStop(1, 'rgba(56,189,248,0)');
      ctx.fillStyle = headFlare;
      ctx.beginPath(); ctx.arc(272, 386, 58, 0, Math.PI * 2); ctx.fill();
      // Detailed dark alloy wheels
      for (const wx of [370, 682]) {
        ctx.fillStyle = '#0a0f18';
        ctx.beginPath(); ctx.arc(wx, 418, 34, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 5;
        ctx.beginPath(); ctx.arc(wx, 418, 21, 0, Math.PI * 2); ctx.stroke();
      }
      // Crisp editorial Mazda typography
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.font = '800 56px "Segoe UI", Arial, sans-serif';
      fitFillText(ctx, 'MAZDA MX-5', 512, 78, 856);
      ctx.fillStyle = '#bae6fd';
      ctx.font = '600 25px "Segoe UI", Arial, sans-serif';
      fitFillText(ctx, '35TH ANNIVERSARY  •  DRIVE TOGETHER', 512, 128, 856);
      return tagSignageTexture(new THREE.CanvasTexture(c));
    })();
    const ledScreenMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(7.68, 3.66),
      new THREE.MeshBasicMaterial({ map: ledScreenTex })
    );
    ledScreenMesh.position.set(0, 2.38, 0.34);
    ledWallG.add(ledHousing, ledTopBar, ledScreenMesh);

    // LEFT U-BOOTH WING: Crisp White "MAZDA MX-5" NA / NB / NC / ND 4-Generation Evolution Board!
    const evoTex = (() => {
      const c = document.createElement('canvas');
      c.width = 512;
      c.height = 512;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, 512, 512);
      ctx.fillStyle = '#111827';
      ctx.fillRect(0, 0, 512, 86);
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.font = '900 34px "Segoe UI", Arial, sans-serif';
      fitFillText(ctx, 'MAZDA MX-5', 256, 42, 428);
      ctx.fillStyle = '#cbd5e1';
      ctx.font = '700 18px "Segoe UI", Arial, sans-serif';
      fitFillText(ctx, 'FOUR GENERATIONS OF ICONIC ROADSTERS', 256, 70, 428);
      const gens = [
        ['NA', '1989–1997', '#b91c1c', 112],
        ['NB', '1998–2005', '#1d4ed8', 210],
        ['NC', '2005–2015', '#475569', 308],
        ['ND', '2015–2024', '#6e1623', 406]
      ];
      for (const [code, yrs, col, gy] of gens) {
        ctx.fillStyle = '#e2e8f0';
        ctx.fillRect(28, gy, 456, 82);
        ctx.fillStyle = '#111827';
        ctx.textAlign = 'left';
        ctx.font = '900 32px "Segoe UI", Arial, sans-serif';
        fitFillText(ctx, code, 48, gy + 44, 148);
        ctx.fillStyle = '#475569';
        ctx.font = '700 18px "Segoe UI", Arial, sans-serif';
        fitFillText(ctx, yrs, 48, gy + 70, 148);
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.moveTo(210, gy + 58);
        ctx.quadraticCurveTo(285, gy + 26, 372, gy + 32);
        ctx.quadraticCurveTo(430, gy + 36, 452, gy + 56);
        ctx.lineTo(444, gy + 66);
        ctx.lineTo(214, gy + 66);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.arc(262, gy + 66, 13, 0, Math.PI * 2);
        ctx.arc(406, gy + 66, 13, 0, Math.PI * 2);
        ctx.fill();
      }
      return tagSignageTexture(new THREE.CanvasTexture(c));
    })();
    const leftWing = new THREE.Group();
    leftWing.position.set(-5.35, 2.15, 1.35);
    leftWing.rotation.y = 0.52;
    const lwBox = new THREE.Mesh(new THREE.BoxGeometry(3.85, 4.30, 0.44), stageBlackMat);
    const lwFace = new THREE.Mesh(new THREE.PlaneGeometry(3.48, 3.76), new THREE.MeshBasicMaterial({ map: evoTex }));
    lwFace.position.z = 0.24;
    leftWing.add(lwBox, lwFace);

    // RIGHT U-BOOTH WING: Matte-Black Mazda Wing Logo + "35TH ANNIVERSARY EDITION" 6-Photo Mosaic Grid!
    const annivTex = (() => {
      const c = document.createElement('canvas');
      c.width = 512;
      c.height = 512;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#12151c';
      ctx.fillRect(0, 0, 512, 512);
      ctx.strokeStyle = '#f8fafc';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.ellipse(256, 74, 58, 42, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(206, 56);
      ctx.quadraticCurveTo(256, 102, 306, 56);
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.font = '800 30px "Segoe UI", Arial, sans-serif';
      fitFillText(ctx, '35TH ANNIVERSARY', 256, 152, 428);
      ctx.fillStyle = '#d4af37';
      ctx.font = '700 20px "Segoe UI", Arial, sans-serif';
      fitFillText(ctx, 'SPECIAL EDITION  •  ARTISAN RED', 256, 184, 428);
      const gridCols = ['#6e1623', '#1e3a5f', '#334155', '#475569', '#881828', '#1f2937'];
      for (let r = 0; r < 2; r++) {
        for (let col = 0; col < 3; col++) {
          const gx = 32 + col * 154;
          const gy = 216 + r * 136;
          const cg = ctx.createLinearGradient(gx, gy, gx + 138, gy + 118);
          cg.addColorStop(0, gridCols[r * 3 + col]);
          cg.addColorStop(1, '#0c111b');
          ctx.fillStyle = cg;
          ctx.fillRect(gx, gy, 138, 118);
          ctx.strokeStyle = '#94a3b8';
          ctx.lineWidth = 3;
          ctx.strokeRect(gx, gy, 138, 118);
          ctx.fillStyle = 'rgba(255,255,255,0.18)';
          ctx.beginPath();
          ctx.ellipse(gx + 69, gy + 70, 48, 16, -0.12, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      return tagSignageTexture(new THREE.CanvasTexture(c));
    })();
    const rightWing = new THREE.Group();
    rightWing.position.set(5.35, 2.15, 1.35);
    rightWing.rotation.y = -0.52;
    const rwBox = new THREE.Mesh(new THREE.BoxGeometry(3.85, 4.30, 0.44), stageBlackMat);
    const rwFace = new THREE.Mesh(new THREE.PlaneGeometry(3.48, 3.76), new THREE.MeshBasicMaterial({ map: annivTex }));
    rwFace.position.z = 0.24;
    rightWing.add(rwBox, rwFace);

    ledWallG.add(leftWing, rightWing);
    turntableGroup.add(ledWallG);
  }

  // Sleek Matte-Black Showroom Reception Desk on East Stage Flank
  const recDesk = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.98, 0.84), stageBlackMat);
  recDesk.position.set(6.8, 0.65, 3.2);
  recDesk.rotation.y = -0.52;
  const recTop = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.06, 0.92), stageWhite3DMat);
  recTop.position.set(6.8, 1.17, 3.2);
  recTop.rotation.y = -0.52;
  turntableGroup.add(recDesk, recTop);

  // Keep makeSculptedMazda accessible to build a sleek zero-download fallback roadster on Lite tier or while ferrari.glb streams lazily!
  let buildProceduralCenterRoadster = null;
  // 3 HIGH-DETAIL SCULPTED GLOSSY CLEARCOAT PBR MAZDA CARS (Polymetal-Grey CX-60 SUV + 2 Glossy Clearcoat MX-5 Roadsters w/ Low Dark-Charcoal Cockpits — ZERO tall tan blobs poking out!)
  {
    const wheelTireMat = new THREE.MeshStandardMaterial({ color: '#15171c', roughness: 0.72 });
    const wheelDrumMat = new THREE.MeshStandardMaterial({ color: '#0e1116', roughness: 0.48, metalness: 0.55 });
    const alloyRimMat = new THREE.MeshStandardMaterial({ color: '#a8b2c0', roughness: 0.20, metalness: 0.90, envMapIntensity: 1.45 });
    const chromeTrimMat = new THREE.MeshStandardMaterial({ color: '#dce4ee', roughness: 0.14, metalness: 0.95, envMapIntensity: 1.55 });
    const caliperRedMat = new THREE.MeshStandardMaterial({ color: '#c81e1e', roughness: 0.30, metalness: 0.35 });
    const seatDarkMat = new THREE.MeshStandardMaterial({ color: '#181c24', roughness: 0.56, metalness: 0.08 });
    const drlWhiteMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.52, 1.58, 1.72), toneMapped: false });
    const tailRedMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.68, 0.14, 0.16), toneMapped: false });
    const cabinGlassMat = new THREE.MeshPhysicalMaterial({ color: '#122236', roughness: 0.04, metalness: 0.24, clearcoat: 1.0, clearcoatRoughness: 0.02, envMapIntensity: 2.25 });
    const tireTorusGeo = new THREE.TorusGeometry(0.25, 0.095, 10, 22);
    tireTorusGeo.rotateY(Math.PI / 2);
    const wheelDrumGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.16, 16);
    wheelDrumGeo.rotateZ(Math.PI / 2);
    const spokeGeo = new THREE.BoxGeometry(0.16, 0.36, 0.032);
    const fenderFlareGeo = new THREE.CylinderGeometry(0.41, 0.41, 0.20, 16, 1, false, 0, Math.PI);
    fenderFlareGeo.rotateZ(Math.PI / 2);
    // Soft dark contact tire AO oval texture grounding all 4 wheels of every showroom vehicle on the cream-beige stage!
    const tireAoTex = (() => {
      const c = document.createElement('canvas');
      c.width = c.height = 128;
      const ctx = c.getContext('2d');
      const g = ctx.createRadialGradient(64, 64, 8, 64, 64, 62);
      g.addColorStop(0.0, 'rgba(8, 10, 14, 0.78)');
      g.addColorStop(0.50, 'rgba(8, 10, 14, 0.42)');
      g.addColorStop(1.0, 'rgba(8, 10, 14, 0.0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 128, 128);
      return new THREE.CanvasTexture(c);
    })();
    const tireAoMat = new THREE.MeshBasicMaterial({ map: tireAoTex, transparent: true, depthWrite: false, opacity: 0.94 });
    const tireAoGeo = new THREE.PlaneGeometry(0.56, 0.92);
    tireAoGeo.rotateX(-Math.PI / 2);

    const makeSculptedMazda = (hex, isSUV, isRoadster, customPaintMat = null) => {
      const cg = new THREE.Group();
      const paintMat = customPaintMat || new THREE.MeshPhysicalMaterial({
        color: hex,
        roughness: 0.10,
        metalness: 0.68,
        clearcoat: 1.0,
        clearcoatRoughness: 0.03,
        envMapIntensity: 2.25
      });
      const bodyW = isSUV ? 1.88 : 1.76;
      const bodyLen = isSUV ? 4.52 : 3.96;

      // Sleek low-slung Kodo sports-car & athletic SUV side profile (sloping wedge hood + muscular rear haunch!)
      const prof = new THREE.Shape();
      if (isSUV) {
        prof.moveTo(-2.16, 0.30);
        prof.lineTo(-2.22, 0.88);
        prof.quadraticCurveTo(-2.12, 1.04, -1.72, 1.06);
        prof.lineTo(0.88, 1.04);
        prof.quadraticCurveTo(1.62, 0.98, 2.14, 0.78);
        prof.quadraticCurveTo(2.26, 0.56, 2.16, 0.30);
        prof.closePath();
      } else {
        prof.moveTo(-1.92, 0.22);
        prof.lineTo(-1.96, 0.64);
        prof.quadraticCurveTo(-1.82, 0.84, -1.18, 0.86);
        prof.quadraticCurveTo(-0.78, 0.86, -0.56, 0.76);
        prof.lineTo(0.32, 0.76);
        prof.quadraticCurveTo(1.04, 0.80, 1.84, 0.56);
        prof.quadraticCurveTo(2.00, 0.42, 1.90, 0.22);
        prof.closePath();
      }
      const extGeo = new THREE.ExtrudeGeometry(prof, {
        depth: bodyW - 0.36,
        bevelEnabled: true,
        bevelThickness: 0.16,
        bevelSize: 0.09,
        bevelSegments: 5,
        curveSegments: 24
      });
      extGeo.translate(0, 0, -(bodyW - 0.36) * 0.5);
      extGeo.rotateY(-Math.PI / 2);
      const bodyMesh = new THREE.Mesh(extGeo, paintMat);
      bodyMesh.castShadow = true;
      cg.add(bodyMesh);

      // Subtle glossy lower carbon/black aerodynamic front splitter & rocker skirts
      const splitter = new THREE.Mesh(new THREE.BoxGeometry(bodyW * 0.84, 0.06, bodyLen * 0.92), stageBlackMat);
      splitter.position.set(0, isSUV ? 0.28 : 0.20, 0);
      cg.add(splitter);

      if (isRoadster) {
        // Sleek raked curved dark tinted MX-5 windshield + painted A-pillars + LOW dark-charcoal sports cockpit (ZERO tall tan blobs!)
        const wsCurve = new THREE.Mesh(
          new THREE.CylinderGeometry(bodyW * 0.52, bodyW * 0.56, 0.46, 18, 1, true, -0.78, 1.56),
          cabinGlassMat
        );
        wsCurve.scale.set(1.0, 1.0, 0.34);
        wsCurve.position.set(0, 0.96, 0.22);
        wsCurve.rotation.x = -0.64;
        const wsHeader = new THREE.Mesh(new THREE.TorusGeometry(bodyW * 0.44, 0.024, 6, 18, Math.PI * 0.72), stageBlackMat);
        wsHeader.rotation.x = Math.PI / 2;
        wsHeader.rotation.z = Math.PI * 0.14;
        wsHeader.scale.set(1.0, 0.36, 1.0);
        wsHeader.position.set(0, 1.13, 0.10);
        for (const sx of [-1, 1]) {
          const aPil = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.028, 0.46, 8), stageBlackMat);
          aPil.position.set(sx * (bodyW * 0.37), 0.96, 0.34);
          aPil.rotation.set(-0.64, 0, sx * 0.14);
          cg.add(aPil);
        }
        const cockpitFloor = new THREE.Mesh(new THREE.BoxGeometry(bodyW * 0.68, 0.10, 0.98), stageBlackMat);
        cockpitFloor.position.set(0, 0.72, -0.32);
        const dash = new THREE.Mesh(new THREE.BoxGeometry(bodyW * 0.70, 0.14, 0.32), stageBlackMat);
        dash.position.set(0, 0.82, 0.18);
        const steer = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.016, 6, 16), stageBlackMat);
        steer.position.set(0.30, 0.89, 0.02);
        steer.rotation.x = -0.25;
        cg.add(wsCurve, wsHeader, cockpitFloor, dash, steer);
        // Sleek LOW dark-charcoal bolstered MX-5 seats tucked strictly below beltline + twin low dark/chrome roll hoops!
        for (const hx of [-0.32, 0.32]) {
          const seatBack = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.32, 0.10), seatDarkMat);
          seatBack.position.set(hx, 0.82, -0.58);
          seatBack.rotation.x = -0.26;
          const hoop = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.020, 6, 14, Math.PI), chromeTrimMat);
          hoop.position.set(hx, 0.88, -0.74);
          cg.add(seatBack, hoop);
        }
      } else {
        // Real tapered glazed CX-60 SUV cabin greenhouse w/ dark tinted glass, smooth sloped painted roof & chrome window trim!
        const cabProf = new THREE.Shape();
        cabProf.moveTo(-1.82, 1.04);
        cabProf.quadraticCurveTo(-1.70, 1.44, -1.28, 1.56);
        cabProf.lineTo(0.22, 1.56);
        cabProf.quadraticCurveTo(0.64, 1.50, 0.96, 1.04);
        cabProf.closePath();
        const cabGeo = new THREE.ExtrudeGeometry(cabProf, { depth: bodyW * 0.74, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.05, bevelSegments: 4 });
        cabGeo.translate(0, 0, -(bodyW * 0.74) * 0.5);
        cabGeo.rotateY(-Math.PI / 2);
        const cabGlassMesh = new THREE.Mesh(cabGeo, cabinGlassMat);
        const roofCap = new THREE.Mesh(new THREE.BoxGeometry(bodyW * 0.70, 0.065, 1.82), paintMat);
        roofCap.position.set(0, 1.58, -0.52);
        for (const sx of [-1, 1]) {
          const beltChrome = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.032, 2.68), chromeTrimMat);
          beltChrome.position.set(sx * (bodyW * 0.43), 1.06, -0.40);
          const roofRail = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.038, 1.72), chromeTrimMat);
          roofRail.position.set(sx * (bodyW * 0.33), 1.63, -0.52);
          cg.add(beltChrome, roofRail);
        }
        cg.add(cabGlassMesh, roofCap);
      }

      // Signature Mazda Kodo Pentagon Front Grille + Chrome Wing Surround + Angled Cat-Eye LED Headlamps + Dual Chrome Exhausts!
      const grilleZ = isSUV ? 2.24 : 1.98;
      const grille = new THREE.Mesh(new THREE.BoxGeometry(bodyW * 0.50, isSUV ? 0.34 : 0.22, 0.07), stageBlackMat);
      grille.position.set(0, isSUV ? 0.58 : 0.42, grilleZ);
      const grilleChrome = new THREE.Mesh(new THREE.BoxGeometry(bodyW * 0.54, 0.036, 0.08), chromeTrimMat);
      grilleChrome.position.set(0, isSUV ? 0.42 : 0.31, grilleZ + 0.01);
      const mazdaBadge = new THREE.Mesh(new THREE.TorusGeometry(0.060, 0.013, 6, 14), chromeTrimMat);
      mazdaBadge.position.set(0, isSUV ? 0.60 : 0.44, grilleZ + 0.04);
      cg.add(grille, grilleChrome, mazdaBadge);
      for (const sx of [-1, 1]) {
        const mir = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 8), paintMat);
        mir.scale.set(1.15, 0.65, 0.82);
        mir.position.set(sx * (bodyW * 0.50), isSUV ? 1.10 : 0.84, 0.36);
        const exhaust = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.14, 10), chromeTrimMat);
        exhaust.rotation.x = Math.PI / 2;
        exhaust.position.set(sx * 0.42, isSUV ? 0.32 : 0.24, -bodyLen * 0.49);
        cg.add(mir, exhaust);
      }

      // 4 Flush Flared Wheel-Arch Fenders + Dark Wells + Gleaming 5-Spoke Metallic Alloy Wheels + Red Calipers + Sharp Cat-Eye LED Headlights & Taillights!
      const wheelZOff = isSUV ? 1.38 : 1.18;
      for (const wx of [-bodyW * 0.46, bodyW * 0.46]) {
        for (const wz of [-wheelZOff, wheelZOff]) {
          const flare = new THREE.Mesh(fenderFlareGeo, paintMat);
          flare.position.set(wx * 0.94, 0.38, wz);
          const well = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.24, 16), stageBlackMat);
          well.rotation.z = Math.PI / 2;
          well.position.set(wx * 0.90, 0.34, wz);
          const tire = new THREE.Mesh(tireTorusGeo, wheelTireMat);
          tire.position.set(wx, 0.34, wz);
          const drum = new THREE.Mesh(wheelDrumGeo, wheelDrumMat);
          drum.position.set(wx, 0.34, wz);
          const cal = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.10, 0.07), caliperRedMat);
          cal.position.set(wx, 0.37, wz + 0.08);
          const tireAo = new THREE.Mesh(tireAoGeo, tireAoMat);
          tireAo.position.set(wx, 0.012, wz);
          tireAo.renderOrder = 3;
          cg.add(flare, well, tire, drum, cal, tireAo);
          for (let sp = 0; sp < 5; sp++) {
            const spoke = new THREE.Mesh(spokeGeo, alloyRimMat);
            spoke.position.set(wx + Math.sign(wx) * 0.025, 0.34, wz);
            spoke.rotation.x = (sp / 5) * Math.PI;
            cg.add(spoke);
          }
        }
        const headL = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.072, 0.06), drlWhiteMat);
        headL.position.set(wx * 0.72, isSUV ? 0.74 : 0.54, grilleZ - 0.03);
        headL.rotation.y = Math.sign(wx) * 0.24;
        const tailL = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.084, 0.06), tailRedMat);
        tailL.position.set(wx * 0.70, isSUV ? 0.88 : 0.64, -bodyLen * 0.49);
        cg.add(headL, tailL);
      }
      return cg;
    };

    // Hero 3/4 front-angled Mazda display poses facing POV-30 cleanly (showcasing gleaming Kodo hoods, grilles, LED headlights & sleek cabins!)
    const showCars = [
      { x: -5.4, z: -2.0, rot: -0.92, hex: '#4d5b6b', suv: true, roadster: false },  // Polymetal Grey Mazda CX-60 SUV angled 3/4 toward POV-30!
      { x: -3.9, z: 3.2, rot: -0.82, hex: '#343f4d', suv: false, roadster: true },   // Machine Grey Metallic MX-5 Roadster front-center!
      { x: 3.4, z: 3.6, rot: -1.12, hex: '#7c101e', suv: false, roadster: true }     // Soul Red Crystal MX-5 35th Edition right!
    ];
    for (const sc of showCars) {
      const car = makeSculptedMazda(sc.hex, sc.suv, sc.roadster);
      car.position.set(sc.x, 0.16, sc.z);
      car.rotation.y = sc.rot;
      turntableGroup.add(car);
      addShadow(turntableGroup, sc.x, 0.168, sc.z, 2.4, 4.8);
    }
    buildProceduralCenterRoadster = (paintMat) => makeSculptedMazda(hypercarColors[0].hex, false, true, paintMat);
  }

  // 14 Grounded LG Oval Automotive Exhibition Shoppers cleanly placed >= 3.9m CLEAR of ALL 4 cars & MX-5 letters (ZERO shopper inside roadster cockpit or camera bubble!)
  {
    const lgShopperSpots = [
      [-8.8, 0.16, 5.8, 0.7], [-8.6, 0.16, 1.0, 1.3], [-8.8, 0.16, -4.8, 0.5], [-2.8, 0.16, -5.8, 0.2],
      [0.6, 0.16, -6.0, -0.3], [4.4, 0.16, 6.5, -2.4], [7.8, 0.16, 5.8, -2.1], [8.4, 0.16, 0.8, -1.5],
      [-11.4, 0.0, 2.4, 1.1], [-11.2, 0.0, -4.6, 0.4], [11.0, 0.0, 3.8, -1.8], [11.4, 0.0, -3.4, -0.8],
      [-4.8, 0.0, 9.0, 3.0], [3.6, 0.0, 8.8, -2.8]
    ];
    for (let si = 0; si < lgShopperSpots.length; si++) {
      const [sx, sy, sz, rot] = lgShopperSpots[si];
      const sh = createArticulatedPerson({
        shirt: ['#1e3a8a', '#f8fafc', '#be185d', '#0f766e', '#334155', '#b45309', '#475569'][si % 7],
        pants: ['#0f172a', '#1e293b', '#334155', '#27272a'][si % 4]
      });
      sh.position.set(sx, sy, sz);
      sh.rotation.y = rot;
      turntableGroup.add(sh);
      addShadow(turntableGroup, sx, sy + 0.028, sz, 0.72, 0.72);
    }
  }

  // Sleek Low-Profile Brushed-Steel & Obsidian Spec Lectern on Front-West Apron
  const lecternStand = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.12, 0.92, 14),
    new THREE.MeshStandardMaterial({ color: '#64748b', roughness: 0.28, metalness: 0.85 })
  );
  lecternStand.position.set(-7.6, 0.62, 5.4);
  const lecternBackMat = new THREE.MeshStandardMaterial({ color: '#141820', roughness: 0.34, metalness: 0.68 });
  const lecternFrontMat = new THREE.MeshBasicMaterial({ map: createSignBoardTexture('MAZDA MX-5 & FERRARI', '1 UTAMA OVAL ROADSHOW', '#11151c', '#f8fafc', '#c8102e') });
  const lecternPanel = new THREE.Mesh(
    new THREE.BoxGeometry(0.88, 0.48, 0.045),
    [lecternBackMat, lecternBackMat, lecternBackMat, lecternBackMat, lecternFrontMat, lecternBackMat]
  );
  lecternPanel.position.set(-7.6, 1.12, 5.4);
  lecternPanel.rotation.y = 0.62;
  lecternPanel.rotation.x = -0.32;
  turntableGroup.add(lecternStand, lecternPanel);

  const carGroup = new THREE.Group();
  carGroup.position.set(-0.6, 0.29, -0.2);
  carGroup.scale.setScalar(1.22);
  carGroup.rotation.y = -0.68; // Hero 3/4 showcase on center turntable disc!
  turntableGroup.add(carGroup);

  // 4 Overhead Theatrical Volumetric Spotlight Cones illuminating the Oval Supercar stage!
  const spotConeMat = createVolumetricGodRayMaterial('#fff2d2', 0.22);
  for (let s = 0; s < 4; s++) {
    const sa = (s / 4) * Math.PI * 2 + Math.PI * 0.25;
    const cone = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 3.8, 14.5, 18, 1, true), spotConeMat);
    cone.position.set(Math.cos(sa) * 3.8, 7.2, Math.sin(sa) * 3.8);
    cone.rotation.z = Math.cos(sa) * 0.36;
    cone.rotation.x = -Math.sin(sa) * 0.36;
    turntableGroup.add(cone);
  }

  const carPaintMat = new THREE.MeshStandardMaterial({
    color: hypercarColors[0].hex,
    metalness: 0.88,
    roughness: 0.14,
    envMapIntensity: 1.75
  });
  carPaintMat.userData = { noIntern: true, noVertexPbr: true, animated: true };
  const carDetailsMat = internMaterial(
    new THREE.MeshStandardMaterial({
      color: '#dce4ee',
      metalness: 0.94,
      roughness: 0.22,
      envMapIntensity: 1.45
    })
  );
  const carGlassMat = internMaterial(
    new THREE.MeshStandardMaterial({
      color: '#111926',
      metalness: 0.22,
      roughness: 0.06,
      transparent: true,
      opacity: 0.68,
      envMapIntensity: 1.85
    })
  );

  // Safe dummy door pivots (kept for interactHypercar API compatibility)
  const leftDoorPivot = new THREE.Group();
  const rightDoorPivot = new THREE.Group();
  carGroup.add(leftDoorPivot, rightDoorPivot);

  // LAZY-STREAMING FERRARI 458 ITALIA (1.68 MB / 358k tris — NEVER blocks boot on 2F spawn or Lite tier!)
  // Frame 0 renders a crisp zero-download sculpted clearcoat roadster placeholder immediately; when the user visits
  // LG/GF or approaches the Oval (x > 95) on Balanced/High/Ultra, dynamically imports GLTFLoader + DRACOLoader and swaps in ferrari.glb!
  const ferrariWheels = [];
  const ferrariPlaceholder = buildProceduralCenterRoadster ? buildProceduralCenterRoadster(carPaintMat) : new THREE.Group();
  ferrariPlaceholder.position.set(0, -0.02, 0);
  ferrariPlaceholder.scale.setScalar(0.96);
  internSubtreeMaterials(ferrariPlaceholder);
  batchMovingSubtree(ferrariPlaceholder);
  ferrariPlaceholder.traverse((o) => {
    if (o !== ferrariPlaceholder) {
      o.updateMatrix();
      o.matrixAutoUpdate = false;
    }
  });
  carGroup.add(ferrariPlaceholder);

  // Crisp individual tire contact AO ovals grounding all 4 wheels onto center turntable (zero eager network fetch!)
  {
    const fAoC = document.createElement('canvas');
    fAoC.width = fAoC.height = 64;
    const fCtx = fAoC.getContext('2d');
    const fG = fCtx.createRadialGradient(32, 32, 4, 32, 32, 30);
    fG.addColorStop(0, 'rgba(6,8,12,0.72)');
    fG.addColorStop(0.55, 'rgba(6,8,12,0.34)');
    fG.addColorStop(1, 'rgba(6,8,12,0)');
    fCtx.fillStyle = fG;
    fCtx.fillRect(0, 0, 64, 64);
    const fTireAoMat = internMaterial(
      new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(fAoC), transparent: true, depthWrite: false })
    );
    const fTireAoGeo = new THREE.PlaneGeometry(0.52, 0.86);
    fTireAoGeo.rotateX(-Math.PI / 2);
    for (const wx of [-0.84, 0.84]) {
      for (const wz of [-1.26, 1.26]) {
        const tAo = new THREE.Mesh(fTireAoGeo, fTireAoMat);
        tAo.position.set(wx, 0.018, wz);
        tAo.renderOrder = 3;
        carGroup.add(tAo);
      }
    }
  }

  let ferrariLoadStarted = false;
  let ferrariLoadResolved = false;
  let resolveFerrariReady = null;
  const ferrariReady = new Promise((resolve) => {
    resolveFerrariReady = (val) => {
      if (!ferrariLoadResolved) {
        ferrariLoadResolved = true;
        resolve(val);
      }
    };
  });

  function isLiteQualityActive() {
    const q = typeof window !== 'undefined' && window.__1UTAMA__?.getQuality?.();
    const tier = typeof q === 'string' ? q : q?.tier || q?.preset || '';
    return String(tier).toLowerCase() === 'lite';
  }

  function ensureFerrariLoaded() {
    if (ferrariLoadStarted) return ferrariReady;
    if (isLiteQualityActive()) {
      resolveFerrariReady(false);
      return ferrariReady;
    }
    ferrariLoadStarted = true;

    const ferrariShadowTex = new THREE.TextureLoader().load('/models/ferrari_ao.png');
    const ferrariShadowMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(0.655 * 4, 1.3 * 4),
      new THREE.MeshBasicMaterial({
        map: ferrariShadowTex,
        blending: THREE.MultiplyBlending,
        toneMapped: false,
        transparent: true,
        premultipliedAlpha: true,
        depthWrite: false
      })
    );
    ferrariShadowMesh.rotation.x = -Math.PI / 2;
    ferrariShadowMesh.position.y = 0.015;
    ferrariShadowMesh.matrixAutoUpdate = false;
    ferrariShadowMesh.updateMatrix();
    carGroup.add(ferrariShadowMesh);

    Promise.all([
      import('three/addons/loaders/GLTFLoader.js'),
      import('three/addons/loaders/DRACOLoader.js')
    ])
      .then(([{ GLTFLoader }, { DRACOLoader }]) => {
        const dracoLoader = new DRACOLoader();
        dracoLoader.setDecoderPath('/draco/');
        const carGltfLoader = new GLTFLoader();
        carGltfLoader.setDRACOLoader(dracoLoader);
        carGltfLoader.load(
          '/models/ferrari.glb',
          (gltf) => {
            const carModel = gltf.scene.children[0] || gltf.scene;
            carModel.traverse((o) => {
              if (o.isMesh) {
                o.castShadow = true;
                o.receiveShadow = true;
                const nm = (o.name || '').toLowerCase();
                if (nm === 'body') {
                  o.material = carPaintMat;
                } else if (nm === 'rim_fl' || nm === 'rim_fr' || nm === 'rim_rr' || nm === 'rim_rl' || nm === 'trim') {
                  o.material = carDetailsMat;
                } else if (nm === 'glass') {
                  o.material = carGlassMat;
                } else if (o.material) {
                  o.material = internMaterial(o.material);
                }
              }
            });
            for (const wn of ['wheel_fl', 'wheel_fr', 'wheel_rl', 'wheel_rr']) {
              const wObj = carModel.getObjectByName(wn);
              if (wObj) ferrariWheels.push(wObj);
            }
            const wheelSet = new Set(ferrariWheels);
            carModel.traverse((o) => {
              if (!wheelSet.has(o) && !o.isSkinnedMesh && !o.isBone) {
                o.updateMatrix();
                o.matrixAutoUpdate = false;
              }
            });
            ferrariPlaceholder.visible = false;
            carGroup.add(carModel);
            carGroup.updateMatrixWorld(true);
            dracoLoader.dispose();
            resolveFerrariReady(true);
          },
          undefined,
          (err) => {
            console.warn('[Ferrari] Failed to load ferrari.glb:', err);
            dracoLoader.dispose();
            resolveFerrariReady(false);
          }
        );
      })
      .catch((err) => {
        console.warn('[Ferrari] Failed to load GLTF/Draco modules:', err);
        resolveFerrariReady(false);
      });

    return ferrariReady;
  }

  function interactHypercar() {
    carDoorsOpen = !carDoorsOpen;
    carColorIdx = (carColorIdx + 1) % hypercarColors.length;
    carPaintMat.color.set(hypercarColors[carColorIdx].hex);
    return { doorsOpen: carDoorsOpen, paintName: hypercarColors[carColorIdx].name };
  }

  interactables.push({
    id: 'oval-hypercar',
    position: new THREE.Vector3(138.0, 1.2, 0),
    radius: 13.5,
    priority: 4,
    prompt: '[E] Switch Oval Ferrari 458 Italia Metallic Clearcoat Paint (+150 UPoints)',
    actionType: 'toggle-hypercar',
    stampId: 'spawn-oval-showcase'
  });

  // ==========================================================================
  // 5. 3F THE LEDGE ART GALLERY & 4F–5F ENTERTAINMENT ZONE HERO SET-PIECES
  // ==========================================================================
  // 3F The Ledge Art Gallery (Partitions + Framed Art + Varied 3D Sculptures + Title Plinth — strictly recessed inside 3F-LEDGE behind z=-23.2!)
  {
    const galleryGroup = new THREE.Group();
    galleryGroup.position.set(86, 24.08, -25.4);
    const sculpGeos = [
      new THREE.TorusKnotGeometry(0.28, 0.08, 48, 8),
      new THREE.IcosahedronGeometry(0.34, 0),
      new THREE.OctahedronGeometry(0.36, 0),
      new THREE.TorusGeometry(0.30, 0.09, 12, 24)
    ];
    for (let i = 0; i < 4; i++) {
      const gx = (i - 1.5) * 6.4;
      const partition = new THREE.Mesh(
        new THREE.BoxGeometry(3.2, 3.6, 0.24),
        new THREE.MeshStandardMaterial({ color: '#e2e8f0', roughness: 0.58 })
      );
      partition.position.set(gx, 1.8, -0.35);
      const artTex = createGalleryArtworkTexture(i + 1);
      const canvasMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 2.3), new THREE.MeshBasicMaterial({ map: artTex }));
      canvasMesh.position.set(gx, 1.95, -0.21);

      const ped = new THREE.Mesh(new THREE.BoxGeometry(0.72, 1.05, 0.72), steelDarkMat);
      ped.position.set(gx + 3.2, 0.525, 0.95);
      const sculp = new THREE.Mesh(sculpGeos[i], brassMat);
      sculp.position.set(gx + 3.2, 1.48, 0.95);

      galleryGroup.add(partition, canvasMesh, ped, sculp);
      addShadow(galleryGroup, gx, 0, -0.35, 3.8, 1.6);
      addShadow(galleryGroup, gx + 3.2, 0, 0.95, 1.6, 1.6);
    }
    // Freestanding Title Plinth tucked inside West entry of The Ledge Art Gallery (world z = -24.05 < -23.2!)
    const titleStand = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.55, 0.35), steelDarkMat);
    titleStand.position.set(-12.6, 0.775, 1.35);
    const titlePlate = new THREE.Mesh(
      new THREE.PlaneGeometry(0.84, 0.42),
      new THREE.MeshBasicMaterial({ map: createSignBoardTexture('THE LEDGE ART GALLERY', '3F HIGHSTREET • FREE ENTRY', '#0f172a', '#ffffff', '#38bdf8') })
    );
    titlePlate.rotation.y = -Math.PI / 2;
    titlePlate.position.set(-13.09, 1.15, 1.35);
    galleryGroup.add(titleStand, titlePlate);
    root.add(galleryGroup);
  }

  // 4F–5F: EZ501 Camp5 Grounded Faceted Climbing Wall + Crash Mats + Harness Desk + Climbers (strictly recessed inside EZ501 behind x=13.5 storefront line!)
  {
    const campGroup = new THREE.Group();
    campGroup.position.set(10.2, 30.08, -15.5);
    // Thick blue padded bouldering crash mats grounded cleanly inside Camp5 (world x = 10.85..12.85 < 13.5!)
    const crashMat = new THREE.Mesh(
      new THREE.BoxGeometry(2.0, 0.38, 10.6),
      new THREE.MeshStandardMaterial({ color: '#1d4ed8', roughness: 0.78 })
    );
    crashMat.position.set(1.65, 0.19, 0);
    campGroup.add(crashMat);

    // Photo-matched 5F EZ501 Camp5: Mottled light-grey/concrete-beige architectural rock/plywood climbing walls + colorful holds & top-ropes!
    const wallCols = ['#9ea3a8', '#b5b0a6', '#8f969e', '#aca89f'];
    const wallMats = wallCols.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.86, metalness: 0.04 }));
    const holdCols = ['#ef4444', '#facc15', '#ec4899', '#0ea5e9', '#22c55e', '#f97316', '#ffffff'];
    const holdMats = holdCols.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.48 }));
    const climbVolMat = new THREE.MeshStandardMaterial({ color: '#272b33', roughness: 0.78 });
    const climbRopeYellowMat = new THREE.MeshBasicMaterial({ color: '#facc15' });
    const climbRopeRedMat = new THREE.MeshBasicMaterial({ color: '#ef4444' });
    for (let i = 0; i < 4; i++) {
      const zOff = (i - 1.5) * 2.55;
      const panel = new THREE.Mesh(
        new THREE.BoxGeometry(0.84, 4.28, 2.48),
        wallMats[i % wallMats.length]
      );
      panel.position.set(0.50, 2.16, zOff);
      panel.rotation.z = i % 2 === 0 ? -0.10 : 0.07;
      campGroup.add(panel);

      // Matte-charcoal geometric climbing volume + colorful climbing route holds
      const vol = new THREE.Mesh(
        new THREE.ConeGeometry(0.46, 0.64, 4),
        climbVolMat
      );
      vol.rotation.z = -Math.PI / 2;
      vol.position.set(0.95, 2.15 + (i % 2) * 0.95, zOff);
      campGroup.add(vol);

      const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 4.15, 6), i % 2 === 0 ? climbRopeYellowMat : climbRopeRedMat);
      rope.position.set(1.16, 2.14, zOff);
      campGroup.add(rope);

      for (let h = 0; h < 12; h++) {
        const hold = new THREE.Mesh(
          new THREE.DodecahedronGeometry(0.095 + (h % 2) * 0.025, 0),
          holdMats[(i * 3 + h) % holdMats.length]
        );
        hold.position.set(0.94, 0.58 + h * 0.30, zOff + ((h % 3) - 1) * 0.66 + Math.sin(h) * 0.14);
        campGroup.add(hold);
      }
    }
    // Photo-matched floor-to-ceiling clear glass proshop partition framed in galvanized steel mullions flush inside storefront line (world x = 13.30 < 13.5, height <= 4.30m!)
    const galvMat = new THREE.MeshStandardMaterial({ color: '#94a3b8', roughness: 0.32, metalness: 0.78 });
    const glassProMat = new THREE.MeshStandardMaterial({ color: '#e2f1f8', transparent: true, opacity: 0.24, roughness: 0.10, depthWrite: false });
    const proGlass = new THREE.Mesh(new THREE.BoxGeometry(0.08, 4.25, 5.6), glassProMat);
    proGlass.position.set(3.05, 2.125, 2.6);
    const proStencil = new THREE.Mesh(
      new THREE.PlaneGeometry(3.8, 1.1),
      new THREE.MeshBasicMaterial({ map: createSignBoardTexture('camp (5)', 'PROSHOP • CLIMBING GEAR', '#64748b', '#ffffff', '#bef264', 512, 160), transparent: true, opacity: 0.82 })
    );
    proStencil.rotation.y = Math.PI / 2;
    proStencil.position.set(3.12, 2.65, 2.6);
    for (const mz of [-0.1, 1.7, 3.5, 5.3]) {
      const mull = new THREE.Mesh(new THREE.BoxGeometry(0.09, 4.28, 0.09), galvMat);
      mull.position.set(3.05, 2.14, mz);
      campGroup.add(mull);
    }
    campGroup.add(proGlass, proStencil);

    // Photo-matched Matte-Black Check-In Desk with Bright Lime-Yellow "check in" Signage cleanly INSIDE EZ501 (world x = 12.60 < 13.5!)
    const cDesk = new THREE.Mesh(new THREE.BoxGeometry(1.05, 1.05, 2.6), new THREE.MeshStandardMaterial({ color: '#14161a', roughness: 0.42, metalness: 0.25 }));
    cDesk.position.set(2.40, 0.525, -4.4);
    const cTop = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.09, 2.74), new THREE.MeshStandardMaterial({ color: '#e2e8f0', roughness: 0.3 }));
    cTop.position.set(2.40, 1.08, -4.4);
    const cSign = new THREE.Mesh(
      new THREE.PlaneGeometry(2.3, 0.64),
      new THREE.MeshBasicMaterial({ map: createSignBoardTexture('check in', 'camp (5) • EZ501', '#14161a', '#bef264', '#ffffff') })
    );
    cSign.rotation.y = Math.PI / 2;
    cSign.position.set(2.94, 0.58, -4.4);
    const cMon = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.36, 0.55), steelDarkMat);
    cMon.position.set(2.45, 1.32, -5.05);
    // Coiled climbing rope & chalk bag props on reception counter
    const cRopeCoil = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.045, 6, 16), new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.65 }));
    cRopeCoil.rotation.x = Math.PI / 2;
    cRopeCoil.position.set(2.45, 1.16, -3.75);
    const chalkBag = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.18, 10), new THREE.MeshStandardMaterial({ color: '#0ea5e9', roughness: 0.7 }));
    chalkBag.position.set(2.45, 1.21, -4.35);
    const cStaff = createArticulatedPerson({ shirt: '#f97316', pants: '#1e293b' });
    cStaff.position.set(1.55, 0, -4.4);
    cStaff.rotation.y = Math.PI / 2;
    const cBench = createSlattedBench(2.0, new THREE.MeshStandardMaterial({ color: '#78350f', roughness: 0.55 }), steelDarkMat);
    cBench.rotation.y = Math.PI / 2;
    cBench.position.set(2.55, 0, 2.2);
    campGroup.add(cDesk, cTop, cSign, cMon, cRopeCoil, chalkBag, cStaff, cBench);

    for (const [cx, cy, cz, shirt] of [[1.15, 1.85, -1.6, '#e11d48'], [1.95, 0.38, 1.5, '#0284c7'], [2.45, 0, -0.4, '#10b981']]) {
      const cl = createArticulatedPerson({ shirt, pants: '#1e293b' });
      cl.position.set(cx, cy, cz);
      cl.rotation.y = -Math.PI / 2;
      campGroup.add(cl);
    }
    root.add(campGroup);
  }

  // 4F: EZ401 Wangsa Bowl Recessed Indoor Bowling Hall (100% INSIDE EZ401 shop interior z=23.5..29.6, strictly behind z=23.2 storefront glass!)
  const bowlingBalls = [];
  const bowlGroup = new THREE.Group();
  bowlGroup.name = 'WangsaBowl_4F';
  {
    bowlGroup.position.set(34.2, 30.08, 26.6);
    const mapleMat = new THREE.MeshStandardMaterial({ color: '#c27829', roughness: 0.24, metalness: 0.10 });
    const pinMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.25 });
    const whiteHoodMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.32 });
    const hoodSupportMat = new THREE.MeshStandardMaterial({ color: '#1e242e', roughness: 0.42, metalness: 0.38 });

    // Full recessed indoor bowling deck pad (world z = 23.7..29.5 — 100% inside EZ401!)
    const deckPad = new THREE.Mesh(new THREE.BoxGeometry(11.8, 0.06, 5.8), steelDarkMat);
    deckPad.position.y = 0.03;

    // Grounded Pinsetter Masking Hood (LANES 9-16) anchored onto solid floor-to-ceiling flanking side piers & rear pit wall (ZERO floating box!)
    const hoodTex = createSignBoardTexture('Wangsa BOWL  •  LANES 9 – 16', 'EZ401 • TOURNAMENT TEN-PIN BOWLING', '#f8fafc', '#dc2626', '#f97316', 1024, 192);
    const hood = new THREE.Mesh(
      new THREE.BoxGeometry(11.6, 1.35, 0.92),
      [whiteHoodMat, whiteHoodMat, whiteHoodMat, whiteHoodMat, whiteHoodMat, new THREE.MeshBasicMaterial({ map: hoodTex })]
    );
    hood.position.set(0, 1.65, 2.38);
    const hoodUpperFascia = new THREE.Mesh(new THREE.BoxGeometry(11.6, 1.55, 0.92), hoodSupportMat);
    hoodUpperFascia.position.set(0, 3.10, 2.38);
    const hoodGlow = new THREE.Mesh(new THREE.BoxGeometry(11.64, 0.06, 0.08), new THREE.MeshBasicMaterial({ color: '#f97316' }));
    hoodGlow.position.set(0, 0.97, 1.91);
    // Solid floor-to-ceiling side support piers & back pinsetter pit wall grounding the hood 100%!
    for (const sx of [-5.88, 5.88]) {
      const pier = new THREE.Mesh(new THREE.BoxGeometry(0.42, 3.88, 1.18), whiteHoodMat);
      pier.position.set(sx, 1.94, 2.38);
      bowlGroup.add(pier);
    }
    const pitBackWall = new THREE.Mesh(new THREE.BoxGeometry(12.2, 3.88, 0.22), hoodSupportMat);
    pitBackWall.position.set(0, 1.94, 2.90);

    // Retro 7-color bowling-pin mural panel mounted cleanly on the inside West flanking wall (world z = 25.0..28.4!)
    const muralC = document.createElement('canvas');
    muralC.width = 512;
    muralC.height = 512;
    const mCtx = muralC.getContext('2d');
    mCtx.fillStyle = '#fefce8';
    mCtx.fillRect(0, 0, 512, 512);
    const mCols = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#06b6d4', '#3b82f6', '#8b5cf6'];
    for (let i = 0; i < 7; i++) {
      const mx = 42 + i * 71;
      mCtx.fillStyle = mCols[i];
      mCtx.beginPath();
      mCtx.ellipse(mx, 340, 24, 118, 0, 0, Math.PI * 2);
      mCtx.fill();
      mCtx.beginPath();
      mCtx.arc(mx, 184, 18, 0, Math.PI * 2);
      mCtx.fill();
      mCtx.fillStyle = '#ffffff';
      mCtx.fillRect(mx - 12, 212, 24, 14);
      mCtx.fillRect(mx - 12, 234, 24, 10);
    }
    const muralTex = new THREE.CanvasTexture(muralC);
    muralTex.colorSpace = THREE.SRGBColorSpace;
    const pinMural = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.65, 3.4), new THREE.MeshStandardMaterial({ map: muralTex, roughness: 0.45 }));
    pinMural.position.set(-5.98, 1.84, 0.15);
    bowlGroup.add(deckPad, hood, hoodUpperFascia, hoodGlow, pitBackWall, pinMural);

    for (let l = 0; l < 4; l++) {
      const lx = (l - 1.5) * 2.55;
      const lane = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.09, 5.5), mapleMat);
      lane.position.set(lx, 0.05, 0.05);
      bowlGroup.add(lane);

      // Ceiling-Suspended Overhead Cosmic Bowling Scoreboard Monitor (twin hanger rods up to interior ceiling — ZERO floating TVs!)
      const scoreTex = createBowlingScoreTexture(l + 1);
      const tvMat = new THREE.MeshBasicMaterial({ map: scoreTex });
      const tv = new THREE.Mesh(
        new THREE.BoxGeometry(1.42, 0.72, 0.12),
        [steelDarkMat, steelDarkMat, steelDarkMat, steelDarkMat, tvMat, tvMat]
      );
      tv.position.set(lx, 2.85, -0.85);
      for (const rx of [-0.46, 0.46]) {
        const hanger = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1.35, 6), steelDarkMat);
        hanger.position.set(lx + rx, 3.88, -0.85);
        bowlGroup.add(hanger);
      }
      bowlGroup.add(tv);

      // Ball return console + racked bowling balls at indoor approach (world z = 24.45 > 23.2!)
      if (l % 2 === 0) {
        const ret = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.72, 1.1), steelDarkMat);
        ret.position.set(lx + 1.25, 0.36, -2.10);
        const rBall = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 10), new THREE.MeshStandardMaterial({ color: '#ec4899', roughness: 0.2 }));
        rBall.position.set(lx + 1.25, 0.82, -2.10);
        bowlGroup.add(ret, rBall);
      }

      for (let p = 0; p < 6; p++) {
        const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.075, 0.38, 8), pinMat);
        pin.position.set(lx + ((p % 3) - 1) * 0.22, 0.28, 1.85 + Math.floor(p / 3) * 0.22);
        bowlGroup.add(pin);
      }
      const ball = new THREE.Mesh(
        new THREE.SphereGeometry(0.13, 12, 12),
        new THREE.MeshStandardMaterial({ color: l % 2 === 0 ? '#ec4899' : '#38bdf8', roughness: 0.16, metalness: 0.4 })
      );
      ball.position.set(lx, 0.22, -2.15);
      bowlGroup.add(ball);
      bowlingBalls.push({ mesh: ball, offset: l * 0.8 });
    }
    // 2 Active Articulated Bowlers inside indoor approach (world z = 24.25 > 23.2!)
    const b1 = createArticulatedPerson({ shirt: '#0284c7', pants: '#0f172a' });
    b1.position.set(-2.5, 0.05, -2.35);
    const b2 = createArticulatedPerson({ shirt: '#f43f5e', pants: '#334155' });
    b2.position.set(2.5, 0.05, -2.35);

    // Indoor Shoe Rental & Pro Shop Counter cleanly inside East bay of EZ401 (world x = 42.8, z = 26.8!)
    const proShopDesk = new THREE.Mesh(new THREE.BoxGeometry(4.4, 1.04, 0.96), hoodSupportMat);
    proShopDesk.position.set(8.6, 0.52, 0.2);
    const proShopTop = new THREE.Mesh(new THREE.BoxGeometry(4.52, 0.08, 1.06), whiteHoodMat);
    proShopTop.position.set(8.6, 1.06, 0.2);
    const proShopSign = new THREE.Mesh(
      new THREE.PlaneGeometry(3.9, 0.62),
      new THREE.MeshBasicMaterial({ map: createSignBoardTexture('SHOE RENTAL • PRO SHOP', 'WANGSA BOWL • EZ401 CHECK-IN', '#1e293b', '#fef08a', '#f97316', 512, 128) })
    );
    proShopSign.rotation.y = Math.PI;
    proShopSign.position.set(8.6, 0.58, -0.30);
    const proShopShelf = new THREE.Mesh(new THREE.BoxGeometry(4.6, 2.6, 0.42), hoodSupportMat);
    proShopShelf.position.set(8.6, 1.30, 2.25);
    bowlGroup.add(b1, b2, proShopDesk, proShopTop, proShopSign, proShopShelf);
    root.add(bowlGroup);
  }

  // 4F: EZ402 Toy Catcher Detailed UFO Claw Machines + Grounded EZ502 Diva KTV + Detailed EZ503 maimai DX (100% INSIDE their recessed z>=23.2 venues!) + EVCS457 Bay!
  {
    const plushCols = ['#f43f5e', '#fbbf24', '#34d399', '#a855f7', '#38bdf8', '#fb923c'];
    const plushMats = plushCols.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.75 }));
    const clawBasePinkMat = new THREE.MeshStandardMaterial({ color: '#ec4899', roughness: 0.26, metalness: 0.14 });
    const clawBaseDarkMat = new THREE.MeshStandardMaterial({ color: '#18181b', roughness: 0.26, metalness: 0.14 });
    const clawRailPinkMat = new THREE.MeshBasicMaterial({ color: '#f472b6' });
    const clawRailCyanMat = new THREE.MeshBasicMaterial({ color: '#38bdf8' });
    const joyKnobMat = new THREE.MeshBasicMaterial({ color: '#ef4444' });
    const pushBtnMat = new THREE.MeshBasicMaterial({ color: '#fde047' });
    const chuteMat = new THREE.MeshStandardMaterial({ color: '#0f172a' });
    const clawGlassMat = new THREE.MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: 0.22, roughness: 0.10, depthWrite: false });
    const clawHeaderMat = new THREE.MeshBasicMaterial({ map: createSignBoardTexture('TOY CATCHERS', 'UFO CLAW • PLUSHIES', '#18181b', '#f472b6', '#facc15') });
    const bowPinkMat = new THREE.MeshStandardMaterial({ color: '#ec4899', emissive: '#db2777', emissiveIntensity: 0.25, roughness: 0.28 });
    const ez402ClawGroup = new THREE.Group();
    ez402ClawGroup.name = 'ToyCatchers_4F';
    root.add(ez402ClawGroup);
    for (let c = 0; c < 6; c++) {
      const claw = new THREE.Group();
      claw.position.set(67 + c * 2.35, 30.08, 26.4);
      const base = new THREE.Mesh(
        new THREE.BoxGeometry(1.45, 0.92, 1.18),
        c % 2 === 0 ? clawBasePinkMat : clawBaseDarkMat
      );
      // Iconic sculpted 3D pink gift-bow topper crowning every Toy Catchers cabinet!
      const bowLoopL = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.055, 8, 16), bowPinkMat);
      bowLoopL.position.set(-0.20, 2.66, -0.35);
      bowLoopL.rotation.z = 0.35;
      const bowLoopR = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.055, 8, 16), bowPinkMat);
      bowLoopR.position.set(0.20, 2.66, -0.35);
      bowLoopR.rotation.z = -0.35;
      const bowKnot = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), bowPinkMat);
      bowKnot.position.set(0, 2.62, -0.35);
      claw.add(bowLoopL, bowLoopR, bowKnot);
      base.position.y = 0.46;
      // Front arcade control deck with joystick, red push button & prize drop chute!
      const ctrlDeck = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.14, 0.28), steelDarkMat);
      ctrlDeck.position.set(0, 0.88, -0.66);
      const joyStick = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.14, 6), brassMat);
      joyStick.position.set(-0.32, 0.99, -0.70);
      const joyKnob = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), joyKnobMat);
      joyKnob.position.set(-0.32, 1.07, -0.70);
      const pushBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.05, 8), pushBtnMat);
      pushBtn.position.set(0.05, 0.97, -0.70);
      const chute = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.36, 0.08), chuteMat);
      chute.position.set(0.40, 0.34, -0.60);

      // LED corner rails framing glass showcase
      for (const rx of [-0.68, 0.68]) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.25, 0.05), c % 2 === 0 ? clawRailPinkMat : clawRailCyanMat);
        rail.position.set(rx, 1.54, -0.58);
        claw.add(rail);
      }
      const glass = new THREE.Mesh(
        new THREE.BoxGeometry(1.36, 1.24, 1.12),
        clawGlassMat
      );
      glass.position.y = 1.54;
      const top = new THREE.Mesh(
        new THREE.BoxGeometry(1.48, 0.34, 1.24),
        [steelDarkMat, steelDarkMat, steelDarkMat, steelDarkMat, clawHeaderMat, clawHeaderMat]
      );
      top.position.y = 2.32;
      // Pile of 8 varied plush toys inside every claw machine!
      for (let pl = 0; pl < 8; pl++) {
        const plush = new THREE.Mesh(
          new THREE.DodecahedronGeometry(0.14 + (pl % 2) * 0.04, 1),
          plushMats[(c + pl) % plushMats.length]
        );
        plush.position.set(((pl % 4) - 1.5) * 0.26, 1.06 + Math.floor(pl / 4) * 0.20, ((pl % 3) - 1) * 0.25);
        claw.add(plush);
      }
      const gantry = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.08, 0.45, 6), brassMat);
      gantry.position.set(0, 1.88, 0);
      claw.add(base, ctrlDeck, joyStick, joyKnob, pushBtn, chute, glass, top, gantry);
      if (c === 1 || c === 4) {
        const pl = createArticulatedPerson({ shirt: c === 1 ? '#f472b6' : '#38bdf8', pants: '#1e293b' });
        pl.position.set(0, 0, -1.25);
        claw.add(pl);
      }
      ez402ClawGroup.add(claw);
      addShadow(ez402ClawGroup, 67 + c * 2.35, 30.08, 26.4, 2.0, 1.8);
    }

    // Photo-matched 5F EZ502 Diva Karaoke: NEOCLASSICAL LUXURY HOTEL LOBBY PORTAL (100% INSIDE EZ502 behind z=23.2 storefront!)
    // Warm taupe-beige wainscot walls + off-white crown molding + gold crystal wall chandeliers + upper gold-framed LED karaoke screen +
    // tufted crimson & royal-blue velvet Chesterfield sofas + gold marble coffee tables + fluted blush-pink Diva Signature desk + Zebra Bearbrick + articulated receptionist!
    const divaArch = new THREE.Group();
    divaArch.position.set(123.5, 30.08, 26.4);
    const taupeWainMat = new THREE.MeshStandardMaterial({ color: '#b8a690', roughness: 0.58 });
    const moldingWhiteMat = new THREE.MeshStandardMaterial({ color: '#f5f5f4', roughness: 0.42 });
    const blushFluteMat = new THREE.MeshStandardMaterial({ color: '#f3c6cf', roughness: 0.44 });
    const crimsonVelvetMat = new THREE.MeshStandardMaterial({ color: '#991b1b', roughness: 0.78 });
    const royalVelvetMat = new THREE.MeshStandardMaterial({ color: '#1d4ed8', roughness: 0.78 });
    const crystalGlowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.45, 1.28, 0.88) });

    // Flanking Neoclassical Wainscot Wing Walls + Gold Crystal Wall Chandeliers (height <= 4.30m cleanly inside recessed room ceiling!)
    for (const side of [-1, 1]) {
      const wx = side * 3.65;
      const wall = new THREE.Mesh(new THREE.BoxGeometry(2.6, 4.24, 0.36), taupeWainMat);
      wall.position.set(wx, 2.12, 0.45);
      const frameOuter = new THREE.Mesh(new THREE.BoxGeometry(2.2, 3.64, 0.40), moldingWhiteMat);
      frameOuter.position.set(wx, 2.12, 0.44);
      const frameInner = new THREE.Mesh(new THREE.BoxGeometry(1.96, 3.40, 0.42), taupeWainMat);
      frameInner.position.set(wx, 2.12, 0.43);
      const crown = new THREE.Mesh(new THREE.BoxGeometry(2.75, 0.16, 0.52), brassMat);
      crown.position.set(wx, 4.24, 0.45);
      // Gold Crystal Wall Chandelier Sconce!
      const chBase = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.12, 12), brassMat);
      chBase.rotation.x = Math.PI / 2;
      chBase.position.set(wx, 2.85, 0.22);
      const chTier = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.14, 0.42, 12), crystalGlowMat);
      chTier.position.set(wx, 2.58, 0.08);
      const chRing = new THREE.Mesh(new THREE.TorusGeometry(0.30, 0.025, 6, 16), brassMat);
      chRing.rotation.x = Math.PI / 2;
      chRing.position.set(wx, 2.76, 0.08);
      divaArch.add(wall, frameOuter, frameInner, crown, chBase, chTier, chRing);
    }
    // Large Gold-Framed Upper LED Karaoke Promo Screen spanning across portal header (top y = 4.26m cleanly below ceiling!)
    const ledFrame = new THREE.Mesh(new THREE.BoxGeometry(5.1, 1.48, 0.22), brassMat);
    ledFrame.position.set(0, 3.52, 0.36);
    const divaScreenMat = new THREE.MeshBasicMaterial({ map: createSignBoardTexture('Diva  SIGNATURE', 'VIP CONCERT KARAOKE SUITES • EZ502', '#261722', '#fffbeb', '#f5c76e', 1024, 320) });
    const ledScreen = new THREE.Mesh(new THREE.PlaneGeometry(4.82, 1.28), divaScreenMat);
    ledScreen.rotation.y = Math.PI;
    ledScreen.position.set(0, 3.52, 0.24);

    // Fluted Blush-Pink & Champagne-Gold "Diva Signature" Reception Desk + Real Articulated Receptionist!
    const divaDesk = new THREE.Mesh(new THREE.BoxGeometry(2.75, 1.04, 0.94), blushFluteMat);
    divaDesk.position.set(0, 0.52, 0.18);
    const divaTop = new THREE.Mesh(new THREE.BoxGeometry(2.88, 0.08, 1.06), moldingWhiteMat);
    divaTop.position.set(0, 1.08, 0.18);
    const divaBrassTrim = new THREE.Mesh(new THREE.BoxGeometry(2.82, 0.05, 0.98), brassMat);
    divaBrassTrim.position.set(0, 0.08, 0.18);
    for (let fl = -10; fl <= 10; fl++) {
      const rib = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.94, 6), brassMat);
      rib.position.set(fl * 0.125, 0.54, -0.30);
      divaArch.add(rib);
    }
    const divaFrontSign = new THREE.Mesh(
      new THREE.PlaneGeometry(1.95, 0.42),
      new THREE.MeshBasicMaterial({ map: createSignBoardTexture('Diva Signature', '', '#f3c6cf', '#6b2c3e', '#d4af37', 512, 128) })
    );
    divaFrontSign.rotation.y = Math.PI;
    divaFrontSign.position.set(0, 0.62, -0.34);
    const divaStaff = createArticulatedPerson({ shirt: '#f472b6', pants: '#18181b' });
    divaStaff.position.set(0, 0, 0.72);
    divaStaff.rotation.y = Math.PI;

    // Tufted Crimson-Red (left) & Royal-Blue (right) Velvet Chesterfield Sofas + Gold Filigree Marble Coffee Tables!
    for (const [sx, sMat] of [[-3.5, crimsonVelvetMat], [3.5, royalVelvetMat]]) {
      const sSeat = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.42, 0.84), sMat);
      sSeat.position.set(sx, 0.25, -0.78);
      const sBack = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.56, 0.20), sMat);
      sBack.position.set(sx, 0.68, -0.44);
      for (const armX of [-0.90, 0.90]) {
        const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.84, 10), sMat);
        arm.rotation.x = Math.PI / 2;
        arm.position.set(sx + armX, 0.58, -0.78);
        divaArch.add(arm);
      }
      const tblTop = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.05, 18), moldingWhiteMat);
      tblTop.position.set(sx, 0.46, -1.62);
      const tblFrame = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.44, 12, 1, true), brassMat);
      tblFrame.position.set(sx, 0.22, -1.62);
      divaArch.add(sSeat, sBack, tblTop, tblFrame);
    }

    // Iconic Black-and-White Striped Zebra Bearbrick Art Sculpture flanking desk!
    const bearG = new THREE.Group();
    bearG.position.set(1.95, 0, -0.32);
    const bearW = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.22 });
    const bearB = new THREE.MeshStandardMaterial({ color: '#111827', roughness: 0.22 });
    const bTorso = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.52, 0.28), bearW);
    bTorso.position.y = 0.72;
    const bStripe = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.12, 0.30), bearB);
    bStripe.position.y = 0.76;
    const bHead = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.32, 0.30), bearW);
    bHead.position.y = 1.16;
    for (const ex of [-0.14, 0.14]) {
      const ear = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.08, 10), bearB);
      ear.rotation.x = Math.PI / 2;
      ear.position.set(ex, 1.35, 0);
      const bLeg = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.46, 0.22), ex < 0 ? bearB : bearW);
      bLeg.position.set(ex * 0.75, 0.23, 0);
      bearG.add(ear, bLeg);
    }
    bearG.add(bTorso, bStripe, bHead);

    // Warm-lit Neoclassical KTV VIP Suite Backwall sealing off any generic boutique shelves behind reception (height 4.26m <= ceiling)!
    const ktvBackWall = new THREE.Mesh(new THREE.BoxGeometry(10.8, 4.26, 0.16), taupeWainMat);
    ktvBackWall.position.set(0, 2.13, 1.95);
    const ktvSuiteSign = new THREE.Mesh(
      new THREE.PlaneGeometry(5.6, 1.15),
      new THREE.MeshBasicMaterial({ map: createSignBoardTexture('VIP 01  •  VIP 02  •  VIP 03', 'PRIVATE CONCERT KARAOKE SUITES', '#2b1b26', '#fde68a', '#f472b6', 768, 192) })
    );
    ktvSuiteSign.rotation.y = Math.PI;
    ktvSuiteSign.position.set(0, 2.65, 1.84);
    for (const dx of [-2.4, 0, 2.4]) {
      const vipDoor = new THREE.Mesh(new THREE.BoxGeometry(1.15, 2.35, 0.08), new THREE.MeshStandardMaterial({ color: '#3b242c', roughness: 0.42 }));
      vipDoor.position.set(dx, 1.18, 1.85);
      const vipTrim = new THREE.Mesh(new THREE.BoxGeometry(1.24, 2.42, 0.04), brassMat);
      vipTrim.position.set(dx, 1.21, 1.87);
      divaArch.add(vipDoor, vipTrim);
    }
    divaArch.add(ktvBackWall, ktvSuiteSign, ledFrame, ledScreen, divaDesk, divaTop, divaBrassTrim, divaFrontSign, divaStaff, bearG);
    addShadow(divaArch, 0, 0, 0, 9.2, 3.6);
    root.add(divaArch);

    // EZ503 Cross Fire Detailed maimai DX PRiSM Rhythm Cabinets (100% INSIDE EZ503 behind z=23.2 storefront!)
    const maimaiTex = createMaimaiScreenTexture();
    const maimaiScreenMat = new THREE.MeshBasicMaterial({ map: maimaiTex });
    const maimaiHeaderMat = new THREE.MeshBasicMaterial({ map: createSignBoardTexture('maimai DX PRiSM', 'CROSS FIRE ARCADE', '#0284c7', '#ffffff', '#fde047') });
    const btnWhiteMat = new THREE.MeshBasicMaterial({ color: '#fef08a' });
    const maimaiBodyMat = new THREE.MeshStandardMaterial({ color: '#e2e8f0', roughness: 0.28 });
    const maimaiStripeBlueMat = new THREE.MeshStandardMaterial({ color: '#0284c7', roughness: 0.3 });
    const maimaiStripePinkMat = new THREE.MeshStandardMaterial({ color: '#db2777', roughness: 0.3 });
    const maimaiRingCyanMat = new THREE.MeshBasicMaterial({ color: '#22d3ee' });
    const maimaiRingPinkMat = new THREE.MeshBasicMaterial({ color: '#e879f9' });
    const ez503CabGroup = new THREE.Group();
    ez503CabGroup.name = 'CrossFireMaimai_4F';
    root.add(ez503CabGroup);
    for (let m = 0; m < 5; m++) {
      const cab = new THREE.Group();
      cab.position.set(141.6 + m * 2.45, 30.08, 26.4);
      const body = new THREE.Mesh(new THREE.BoxGeometry(1.62, 2.28, 1.15), maimaiBodyMat);
      body.position.y = 1.14;
      const sideStripe = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.32, 1.05), m % 2 === 0 ? maimaiStripeBlueMat : maimaiStripePinkMat);
      sideStripe.position.y = 0.45;
      const screenDisc = new THREE.Mesh(new THREE.CircleGeometry(0.48, 24), maimaiScreenMat);
      screenDisc.position.set(0, 1.38, -0.59);
      screenDisc.rotation.y = Math.PI;
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.53, 0.06, 8, 24), m % 2 === 0 ? maimaiRingCyanMat : maimaiRingPinkMat);
      ring.position.set(0, 1.38, -0.60);
      // 8 Illuminated Physical Touch Buttons around the circular bezel!
      for (let bt = 0; bt < 8; bt++) {
        const ba = (bt / 8) * Math.PI * 2 + Math.PI / 8;
        const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.05, 8), btnWhiteMat);
        btn.rotation.x = Math.PI / 2;
        btn.position.set(Math.cos(ba) * 0.56, 1.38 + Math.sin(ba) * 0.56, -0.62);
        cab.add(btn);
      }
      const marquee = new THREE.Mesh(
        new THREE.BoxGeometry(1.56, 0.38, 0.24),
        [steelDarkMat, steelDarkMat, steelDarkMat, steelDarkMat, maimaiHeaderMat, maimaiHeaderMat]
      );
      marquee.position.set(0, 2.46, -0.45);
      cab.add(body, sideStripe, screenDisc, ring, marquee);

      // Grounded articulated arcade players actively playing cabinets 1 & 3!
      if (m === 1 || m === 3) {
        const pl = createArticulatedPerson({ shirt: m === 1 ? '#0ea5e9' : '#f43f5e', pants: '#1e293b' });
        pl.position.set(0, 0, -1.25);
        cab.add(pl);
      }
      ez503CabGroup.add(cab);
      addShadow(ez503CabGroup, 141.6 + m * 2.45, 30.08, 26.4, 2.2, 1.8);
    }
    // Photo-matched 5F EZ503 Cross Fire: Brushed-steel & Cobalt-blue entrance portal + Circular Neon Infinity-Mirror Medallion + 2 MotoGP Racing Bikes (100% INSIDE EZ503 behind z=23.2!)
    const cfPortal = new THREE.Group();
    cfPortal.position.set(149.2, 30.08, 26.6);
    const cfCobaltMat = new THREE.MeshStandardMaterial({ color: '#1d4ed8', roughness: 0.28, metalness: 0.45 });
    const cfSteelMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.26, metalness: 0.82 });
    const cfCyanNeon = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.22, 1.95, 2.55), toneMapped: false });
    const cfOrangeNeon = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.45, 0.88, 0.18), toneMapped: false });
    for (const px of [-9.4, 9.8]) {
      const pier = new THREE.Mesh(new THREE.BoxGeometry(0.65, 4.26, 0.55), cfSteelMat);
      pier.position.set(px, 2.13, 0);
      const colEdge = new THREE.Mesh(new THREE.BoxGeometry(0.14, 4.26, 0.62), cfCobaltMat);
      colEdge.position.set(px - Math.sign(px) * 0.34, 2.13, 0);
      const ledStrip = new THREE.Mesh(new THREE.BoxGeometry(0.06, 4.10, 0.06), cfCyanNeon);
      ledStrip.position.set(px - Math.sign(px) * 0.42, 2.13, -0.28);
      cfPortal.add(pier, colEdge, ledStrip);
    }
    // Circular Neon Infinity-Mirror Medallion mounted cleanly below fascia (y=3.35) on East arcade wing!
    for (let ir = 0; ir < 3; ir++) {
      const infRing = new THREE.Mesh(new THREE.TorusGeometry(0.72 - ir * 0.19, 0.042, 8, 32), ir === 1 ? cfOrangeNeon : cfCyanNeon);
      infRing.position.set(6.4, 3.35, -0.28 + ir * 0.05);
      cfPortal.add(infRing);
    }
    const infBack = new THREE.Mesh(new THREE.CircleGeometry(0.74, 28), new THREE.MeshStandardMaterial({ color: '#090b14', roughness: 0.08, metalness: 0.92 }));
    infBack.rotation.y = Math.PI;
    infBack.position.set(6.4, 3.35, -0.14);
    cfPortal.add(infBack);

    // 2 Sculpted MotoGP Arcade Racing Bikes cleanly EAST of maimai DX & strictly behind z=23.2 (world z=23.97..26.13!)
    for (const [bx, bodyHex] of [[5.4, '#dc2626'], [7.7, '#2563eb']]) {
      const bikeG = new THREE.Group();
      bikeG.position.set(bx, 0, -1.55);
      const bikeMat = new THREE.MeshStandardMaterial({ color: bodyHex, roughness: 0.22, metalness: 0.35 });
      const plat = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.14, 2.15), steelDarkMat);
      plat.position.y = 0.07;
      const fairing = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.68, 1.55), bikeMat);
      fairing.position.set(0, 0.72, 0.05);
      fairing.rotation.x = -0.18;
      const windScreen = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.42, 0.06), new THREE.MeshStandardMaterial({ color: '#bae6fd', transparent: true, opacity: 0.45, roughness: 0.12 }));
      windScreen.position.set(0, 1.16, 0.62);
      windScreen.rotation.x = -0.58;
      const raceScr = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.62, 0.10), new THREE.MeshBasicMaterial({ map: createSignBoardTexture('MotoGP', 'CROSS FIRE RACING', '#0c1636', '#38bdf8', '#facc15', 256, 160) }));
      raceScr.position.set(0, 1.48, 0.98);
      for (const wz of [-0.58, 0.56]) {
        const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.07, 8, 20), cfCyanNeon);
        wheel.rotation.y = Math.PI / 2;
        wheel.position.set(0, 0.42, wz);
        bikeG.add(wheel);
      }
      bikeG.add(plat, fairing, windScreen, raceScr);
      cfPortal.add(bikeG);
    }
    root.add(cfPortal);

    // EVCS457 Dedicated Glazed Oval Carpark EV Supercharger Bay + Painted White Stall Lines + Coiled Cables + Visitors!
    const evG = new THREE.Group();
    evG.position.set(166.5, 30.0, -16.8);
    const evBay = new THREE.Mesh(
      new THREE.PlaneGeometry(8.8, 4.4),
      new THREE.MeshStandardMaterial({ color: '#065f46', roughness: 0.78 })
    );
    evBay.rotation.x = -Math.PI / 2;
    evBay.position.y = 0.02;
    // Crisp white painted parking stall divider lines on green EV bay!
    const stallMat = new THREE.MeshBasicMaterial({ color: '#f8fafc' });
    for (const sx of [-4.2, -1.35, 1.35, 4.2]) {
      const sLine = new THREE.Mesh(new THREE.PlaneGeometry(0.10, 4.2), stallMat);
      sLine.rotation.x = -Math.PI / 2;
      sLine.position.set(sx, 0.03, 0);
      evG.add(sLine);
    }
    // Visitors browsing Stanzo & EVCS457 (eliminates ghost-town feel in 4F-09!)
    const evVis1 = createArticulatedPerson({ shirt: '#0284c7', pants: '#1e293b' });
    evVis1.position.set(-2.0, 0, 2.6);
    evVis1.rotation.y = Math.PI;
    const evVis2 = createArticulatedPerson({ shirt: '#e11d48', pants: '#334155' });
    evVis2.position.set(2.2, 0, 5.2);
    evVis2.rotation.y = Math.PI * 0.65;
    const evVis3 = createArticulatedPerson({ shirt: '#f8fafc', pants: '#0f172a' });
    evVis3.position.set(-4.8, 0, 4.4);
    evVis3.rotation.y = 0.8;
    evG.add(evVis1, evVis2, evVis3);
    // Illuminated EVCS457 Overhead Gantry Arch!
    const evGantryTex = createSignBoardTexture('EVCS457 • 180kW EV SUPERCHARGER BAY', 'OVAL PURPLE CARPARK ACCESS • 1PAY', '#064e3b', '#ffffff', '#34d399');
    const evGantryMat = new THREE.MeshBasicMaterial({ map: evGantryTex });
    const evHeader = new THREE.Mesh(new THREE.BoxGeometry(8.4, 0.86, 0.28), [steelDarkMat, steelDarkMat, steelDarkMat, steelDarkMat, evGantryMat, evGantryMat]);
    evHeader.position.set(0, 3.25, -1.6);
    for (const gx of [-4.0, 4.0]) {
      const gp = new THREE.Mesh(new THREE.BoxGeometry(0.22, 3.25, 0.22), new THREE.MeshStandardMaterial({ color: '#94a3b8', metalness: 0.7, roughness: 0.3 }));
      gp.position.set(gx, 1.625, -1.6);
      evG.add(gp);
    }
    evG.add(evBay, evHeader);

    // Metallic silver-graphite charger pedestals + glowing UI screens + coiled cables + bollards!
    const chargerMetalMat = new THREE.MeshStandardMaterial({ color: '#64748b', roughness: 0.28, metalness: 0.75 });
    const evUiMat = new THREE.MeshBasicMaterial({ map: createSignBoardTexture('180kW DC', 'READY • TAP 1PAY', '#0f172a', '#34d399', '#10b981') });
    for (let e = -1; e <= 1; e++) {
      const ex = e * 2.6;
      const ped = new THREE.Mesh(new THREE.BoxGeometry(0.68, 2.05, 0.44), chargerMetalMat);
      ped.position.set(ex, 1.025, -1.5);
      const ledStrip = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.14, 0.48), new THREE.MeshBasicMaterial({ color: '#10b981' }));
      ledStrip.position.set(ex, 1.98, -1.5);
      const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.56), evUiMat);
      screen.position.set(ex, 1.38, -1.27);
      // Coiled charging cable hanging on charger side
      const cable = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.03, 6, 16, Math.PI * 1.4), steelDarkMat);
      cable.position.set(ex + 0.38, 1.1, -1.5);
      const bollard = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.85, 10), new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.35 }));
      bollard.position.set(ex + 0.75, 0.425, -0.9);
      evG.add(ped, ledStrip, screen, cable, bollard);
    }
    root.add(evG);
  }

  // ==========================================================================
  // 6. UR UPPER ROOF (y=37.0): SECRET GARDEN, PADANG, BASEBALL CAGE & ASCARO PADEL + SUNSET LOUNGE
  // ==========================================================================
  const gardenGroup = new THREE.Group();
  gardenGroup.position.set(0, 37.0, 0);
  root.add(gardenGroup);

  // Rich Procedural Organic Dark Bark-Mulch & Scattered River-Pebble Soil PBR Texture (kills pale grey planter soil slabs!)
  const mulchCanvas = document.createElement('canvas');
  mulchCanvas.width = mulchCanvas.height = 256;
  const mCtx = mulchCanvas.getContext('2d');
  mCtx.fillStyle = '#1e1610';
  mCtx.fillRect(0, 0, 256, 256);
  const mulchShades = ['#2b2016', '#18110b', '#352619', '#252c18', '#150f09', '#3d2d1e'];
  for (let i = 0; i < 950; i++) {
    const mx = (i * 53) % 256;
    const my = (i * 97) % 256;
    mCtx.fillStyle = mulchShades[i % mulchShades.length];
    mCtx.fillRect(mx, my, 4 + (i % 7), 2 + (i % 4));
  }
  // Scattered smooth dark river pebbles & fallen leaf mulch flecks
  const pebbleShades = ['#4a4640', '#38342f', '#5c554d', '#2e2b27'];
  for (let p = 0; p < 85; p++) {
    const px = (p * 79 + 13) % 248;
    const py = (p * 113 + 29) % 248;
    mCtx.fillStyle = pebbleShades[p % pebbleShades.length];
    mCtx.beginPath();
    mCtx.ellipse(px, py, 3.5 + (p % 4), 2.2 + (p % 3), (p % 5) * 0.4, 0, Math.PI * 2);
    mCtx.fill();
  }
  const mulchTex = new THREE.CanvasTexture(mulchCanvas);
  mulchTex.wrapS = THREE.RepeatWrapping;
  mulchTex.wrapT = THREE.RepeatWrapping;
  mulchTex.repeat.set(4, 3);
  mulchTex.colorSpace = THREE.SRGBColorSpace;

  const soilMat = new THREE.MeshStandardMaterial({
    map: mulchTex,
    bumpMap: mulchTex,
    bumpScale: 0.08,
    color: '#6b5a4a',
    roughness: 0.96,
    metalness: 0.0,
    envMapIntensity: 0.14
  });
  const woodPergolaMat = new THREE.MeshStandardMaterial({ color: '#9c6842', roughness: 0.56 });
  const fairyBulbMat = new THREE.MeshBasicMaterial({ color: '#fef08a' });

  // Helper for branded UR Rooftop Entrance Archways (Brushed gunmetal steel PBR — ZERO pitch-black posts!)
  const archMetalMat = new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.34, metalness: 0.72 });
  function addRoofArchway(x, z, rotY, leftT, badge, rightT, accent) {
    const ag = new THREE.Group();
    ag.position.set(x, 0, z);
    ag.rotation.y = rotY;
    for (const px of [-3.6, 3.6]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.26, 3.85, 0.26), archMetalMat);
      post.position.set(px, 1.925, 0);
      const baseP = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.18, 0.42), brassMat);
      baseP.position.set(px, 0.09, 0);
      ag.add(post, baseP);
    }
    const tex = createWayfindingTexture(leftT, badge, rightT, accent);
    const sm = new THREE.MeshBasicMaterial({ map: tex });
    const header = new THREE.Mesh(new THREE.BoxGeometry(7.6, 1.05, 0.28), [archMetalMat, archMetalMat, archMetalMat, archMetalMat, sm, sm]);
    header.position.y = 3.58;
    ag.add(header);
    gardenGroup.add(ag);
  }

  // A. UR603A THE SECRET GARDEN (Warm Sunlit Cedar Entrance Arch + Warm Grazing Light + 2.5x Denser Botanical Beds + Grounded Entry Steps + Golden Volumetric Sunbeams!)
  {
    const sgArch = new THREE.Group();
    sgArch.position.set(21.35, 0, -16.8);
    sgArch.rotation.y = Math.PI / 2;
    const matteBronzeBase = new THREE.MeshStandardMaterial({ color: '#4b3f35', roughness: 0.58, metalness: 0.42 });
    const archTimberMat = new THREE.MeshStandardMaterial({
      color: '#b07b50',
      map: bridgeTeakMaps.map,
      normalMap: bridgeTeakMaps.normalMap,
      roughness: 0.52,
      metalness: 0.04,
      envMapIntensity: 0.80
    });
    for (const px of [-3.3, 3.3]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.28, 3.66, 0.28), archTimberMat);
      post.position.set(px, 1.83, 0);
      post.castShadow = true;
      post.receiveShadow = true;
      const baseP = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.24, 0.48), matteBronzeBase);
      baseP.position.set(px, 0.12, 0);
      baseP.castShadow = true;
      baseP.receiveShadow = true;
      const brassCollar = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.09, 0.36), brassMat);
      brassCollar.position.set(px, 0.28, 0);
      sgArch.add(post, baseP, brassCollar);
    }
    const sgTex = createSecretGardenArchTexture();
    const sgSignMat = new THREE.MeshStandardMaterial({
      map: sgTex,
      roughness: 0.42,
      metalness: 0.12,
      emissive: '#ffe2b8',
      emissiveMap: sgTex,
      emissiveIntensity: 0.34
    });
    const sgHeader = new THREE.Mesh(
      new THREE.BoxGeometry(7.2, 1.04, 0.26),
      [archTimberMat, archTimberMat, archTimberMat, archTimberMat, sgSignMat, sgSignMat]
    );
    sgHeader.position.y = 3.68;
    sgHeader.castShadow = true;
    sgArch.add(sgHeader);
    gardenGroup.add(sgArch);

    // Soft Golden-Hour Grazing Light high above Secret Garden cedar archway (warm wood glow — ZERO circular point-light ring on deck!)
    const sgWarmLight = new THREE.PointLight('#ffca88', 9.5, 24, 1.65);
    sgWarmLight.position.set(18.2, 4.6, -16.8);
    gardenGroup.add(sgWarmLight);
  }

  // Warm Textured Architectural Stacked-Limestone Planter Curbs + Chamfered Coping Rim + Recessed Dark Bark-Mulch Soil Bed!
  const limeC = document.createElement('canvas');
  limeC.width = 512;
  limeC.height = 256;
  const lCtx = limeC.getContext('2d');
  lCtx.fillStyle = '#9e8f7a';
  lCtx.fillRect(0, 0, 512, 256);
  const stoneBlocks = ['#a99a84', '#948570', '#b5a690', '#877864', '#9d8e79'];
  for (let row = 0; row < 6; row++) {
    const rh = 256 / 6;
    const off = (row % 2) * 44;
    for (let col = -1; col < 6; col++) {
      const bw = 88 + ((row * 3 + col) % 3) * 14;
      lCtx.fillStyle = stoneBlocks[(row * 5 + col + 8) % stoneBlocks.length];
      lCtx.fillRect(col * 92 + off, row * rh + 2, bw - 3, rh - 4);
      for (let sp = 0; sp < 14; sp++) {
        lCtx.fillStyle = sp % 2 === 0 ? 'rgba(255,248,236,0.08)' : 'rgba(38,30,22,0.10)';
        lCtx.fillRect(col * 92 + off + ((sp * 19) % 72), row * rh + 4 + ((sp * 11) % 30), 4, 3);
      }
    }
  }
  const limestoneTex = new THREE.CanvasTexture(limeC);
  limestoneTex.colorSpace = THREE.SRGBColorSpace;
  limestoneTex.wrapS = limestoneTex.wrapT = THREE.RepeatWrapping;
  limestoneTex.repeat.set(3, 1);
  const bedCurbMat = new THREE.MeshStandardMaterial({ map: limestoneTex, roughness: 0.88, metalness: 0.02 });
  const stoneCopingMat = new THREE.MeshStandardMaterial({ color: '#c4b69f', roughness: 0.82, metalness: 0.02 });

  function buildArchitecturalPlanter(parent, x, z, w, d, h = 0.46) {
    const outerWall = new THREE.Mesh(new THREE.BoxGeometry(w + 0.44, h, d + 0.44), bedCurbMat);
    outerWall.position.set(x, h * 0.5, z);
    outerWall.castShadow = true;
    outerWall.receiveShadow = true;
    parent.add(outerWall);
    // 4-sided chamfered limestone coping rim framing a recessed bark-mulch bed
    const rimH = 0.075;
    const rimT = 0.26;
    for (const sz of [-1, 1]) {
      const capZ = new THREE.Mesh(new THREE.BoxGeometry(w + 0.56, rimH, rimT), stoneCopingMat);
      capZ.position.set(x, h + rimH * 0.5, z + sz * (d * 0.5 + 0.11));
      capZ.castShadow = true;
      capZ.receiveShadow = true;
      parent.add(capZ);
    }
    for (const sx of [-1, 1]) {
      const capX = new THREE.Mesh(new THREE.BoxGeometry(rimT, rimH, d + 0.02), stoneCopingMat);
      capX.position.set(x + sx * (w * 0.5 + 0.11), h + rimH * 0.5, z);
      capX.castShadow = true;
      capX.receiveShadow = true;
      parent.add(capX);
    }
    // Recessed dark bark-mulch soil bed flush inside the stone coping (above outerWall top so organic dark mulch is cleanly visible!)
    const mulchBed = new THREE.Mesh(new THREE.BoxGeometry(w - 0.04, 0.06, d - 0.04), soilMat);
    mulchBed.position.set(x, h + 0.014, z);
    mulchBed.receiveShadow = true;
    parent.add(mulchBed);
  }

  // Rich 6-species tropical understory (Monstera Deliciosa + Elephant-Ear Alocasia + Cascading Ferns + Bromeliad Star Rosettes + Calathea + Dwarf Palms — ZERO cloned red-cone sticks!)
  const monBladeGeo = createArchedFrondGeo(0.58, 0.78, 0.26);
  const eleBladeGeo = createArchedFrondGeo(0.68, 0.94, 0.20);
  const fernBladeGeo = createArchedFrondGeo(0.48, 0.98, 0.40);
  const bromLeafGeo = createArchedFrondGeo(0.18, 0.44, 0.22);
  const stemMat = new THREE.MeshStandardMaterial({ color: '#2d5a27', roughness: 0.76 });
  const bromCoralMat = new THREE.MeshStandardMaterial({ color: '#c83e3b', roughness: 0.48, side: THREE.DoubleSide });
  const bromAmberMat = new THREE.MeshStandardMaterial({ color: '#d97724', roughness: 0.46, side: THREE.DoubleSide });
  const bromPlumMat = new THREE.MeshStandardMaterial({ color: '#6b2944', roughness: 0.52, side: THREE.DoubleSide });
  const riverStoneMat = new THREE.MeshStandardMaterial({ color: '#4c4943', roughness: 0.84, metalness: 0.04 });

  function populateTropicalUnderstory(parent, cx, cz, w, d, baseY, seed, { includePalms = true, stepX = 0.75 } = {}) {
    const cols = Math.max(4, Math.floor(w / stepX));
    const rows = d < 2.2 ? 2 : 3;
    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < rows; r++) {
        const idx = c * rows + r + seed;
        const px = cx - w * 0.42 + (c / Math.max(1, cols - 1)) * (w * 0.84) + Math.sin(idx * 2.1) * 0.16;
        const pz = cz - d * 0.34 + (r / Math.max(1, rows - 1)) * (d * 0.68) + Math.cos(idx * 1.7) * 0.14;
        const kind = idx % 6;
        if (kind === 0) {
          // Lush wide arching Monstera Deliciosa cluster
          for (let lf = 0; lf < 5; lf++) {
            const ang = (lf / 5) * Math.PI * 2 + idx * 0.7;
            const leaf = new THREE.Mesh(monBladeGeo, botMats.monsteraLeaf);
            leaf.position.set(px, baseY + 0.22 + (lf % 3) * 0.14, pz);
            leaf.rotation.set(-0.24 + (lf % 2) * 0.20, ang, Math.sin(idx + lf) * 0.18);
            leaf.scale.setScalar(0.82 + ((idx + lf) % 3) * 0.18);
            parent.add(leaf);
          }
        } else if (kind === 1) {
          // Broad glossy veined Elephant-Ear Alocasia cluster
          for (let lf = 0; lf < 4; lf++) {
            const ang = (lf / 4) * Math.PI * 2 + idx * 0.9;
            const stemH = 0.42 + (lf % 3) * 0.16;
            const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.024, stemH, 6), stemMat);
            stem.position.set(px + Math.cos(ang) * 0.09, baseY + stemH * 0.5, pz + Math.sin(ang) * 0.09);
            const ear = new THREE.Mesh(eleBladeGeo, botMats.elephantEarLeaf);
            ear.position.set(px + Math.cos(ang) * 0.12, baseY + stemH + 0.04, pz + Math.sin(ang) * 0.12);
            ear.rotation.set(-0.32 + (lf % 2) * 0.14, ang, 0);
            ear.scale.setScalar(0.82 + (lf % 2) * 0.22);
            parent.add(stem, ear);
          }
        } else if (kind === 2) {
          // Layered Tropical Bromeliad Star Rosette (natural arching colorful strappy bracts — ZERO stick-on-cone blobs!)
          const bMat = idx % 3 === 0 ? bromCoralMat : idx % 3 === 1 ? bromAmberMat : bromPlumMat;
          for (let fn = 0; fn < 6; fn++) {
            const ang = (fn / 6) * Math.PI * 2 + idx * 0.5;
            const frond = new THREE.Mesh(fernBladeGeo, fn % 2 === 0 ? botMats.frondDeep : botMats.frondWarm);
            frond.position.set(px, baseY + 0.12, pz);
            frond.rotation.set(-0.22 + (fn % 2) * 0.14, ang, 0);
            frond.scale.setScalar(0.76 + (fn % 3) * 0.14);
            parent.add(frond);
          }
          for (let br = 0; br < 7; br++) {
            const ba = (br / 7) * Math.PI * 2 + idx;
            const petal = new THREE.Mesh(bromLeafGeo, bMat);
            petal.position.set(px, baseY + 0.22 + (br % 2) * 0.06, pz);
            petal.rotation.set(-0.48 + (br % 2) * 0.16, ba, 0);
            petal.scale.setScalar(0.85 + (br % 2) * 0.22);
            parent.add(petal);
          }
        } else if (kind === 3) {
          // Cascading Boston & Bird's-Nest Fern Mound spilling softly over limestone coping rims!
          for (let fn = 0; fn < 7; fn++) {
            const ang = (fn / 7) * Math.PI * 2 + idx * 0.4;
            const frond = new THREE.Mesh(fernBladeGeo, fn % 2 === 0 ? botMats.frondWarm : botMats.frondDeep);
            frond.position.set(px, baseY + 0.16 + (fn % 2) * 0.08, pz);
            frond.rotation.set(-0.10 + (fn % 3) * 0.18, ang, 0);
            frond.scale.setScalar(0.92 + (fn % 3) * 0.16);
            parent.add(frond);
          }
        } else if (kind === 4) {
          // Multi-stem Tropical Dwarf Palm Fan Cluster + mossy river stone accent
          for (let st = 0; st < 3; st++) {
            const sa = (st / 3) * Math.PI * 2 + idx;
            const pH = 0.58 + (st % 2) * 0.24;
            const cane = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.028, pH, 6), botMats.crownshaftMat);
            cane.position.set(px + Math.cos(sa) * 0.10, baseY + pH * 0.5, pz + Math.sin(sa) * 0.10);
            cane.rotation.z = Math.cos(sa) * 0.12;
            parent.add(cane);
            for (let fl = 0; fl < 4; fl++) {
              const fa = (fl / 4) * Math.PI * 2 + sa;
              const frond = new THREE.Mesh(fernBladeGeo, fl % 2 === 0 ? botMats.frondDeep : botMats.frondWarm);
              frond.position.set(px + Math.cos(sa) * 0.12, baseY + pH, pz + Math.sin(sa) * 0.12);
              frond.rotation.set(-0.34, fa, 0);
              frond.scale.setScalar(0.86);
              parent.add(frond);
            }
          }
          const cob = new THREE.Mesh(new THREE.DodecahedronGeometry(0.14, 1), riverStoneMat);
          cob.scale.set(1.3, 0.55, 1.1);
          cob.position.set(px + 0.18, baseY + 0.04, pz - 0.12);
          parent.add(cob);
        } else {
          // Mixed Monstera & Ferns + occasional taller canopy palm strictly in deep beds!
          for (let fn = 0; fn < 5; fn++) {
            const ang = (fn / 5) * Math.PI * 2 + idx * 1.1;
            const leaf = new THREE.Mesh(fn % 2 === 0 ? monBladeGeo : fernBladeGeo, fn % 2 === 0 ? botMats.monsteraLeaf : botMats.frondWarm);
            leaf.position.set(px, baseY + 0.18 + (fn % 2) * 0.08, pz);
            leaf.rotation.set(-0.24, ang, 0);
            leaf.scale.setScalar(0.86 + (fn % 2) * 0.16);
            parent.add(leaf);
          }
          if (includePalms && c % 2 === 0 && r === 1) {
            const palm = createTropicalPlant(1.06 + (c % 2) * 0.22, 1.85 + (c % 3) * 0.75, 13, (seed + c) * 0.03, false);
            palm.position.set(px, baseY, pz);
            parent.add(palm);
          }
        }
      }
    }
  }

  // Keep circular open-air Rainforest sky well (cx=38, cz=0, rx=19.65, rz=14.30) 100% open (ZERO overhanging rooftop beds!)
  const gardenBeds = [
    { x: 24, z: -22.4, w: 15, d: 5.8 },
    { x: 46, z: -22.4, w: 16, d: 5.8 },
    { x: 24, z: 22.5, w: 14, d: 6.5 },
    { x: 46, z: 22.5, w: 16, d: 6.5 },
    { x: 16.0, z: -6.4, w: 4.0, d: 5.4 },
    { x: 16.0, z: 6.4, w: 4.0, d: 5.4 },
    { x: 52.0, z: 21.5, w: 10.0, d: 5.2 }
  ];
  for (let bIdx = 0; bIdx < gardenBeds.length; bIdx++) {
    const bed = gardenBeds[bIdx];
    buildArchitecturalPlanter(gardenGroup, bed.x, bed.z, bed.w, bed.d, 0.46);
    const isNarrowStrip = bed.d < 3.0;
    const isFrontRightBed = bIdx === 4;
    populateTropicalUnderstory(gardenGroup, bed.x, bed.z, bed.w, bed.d, 0.42, bIdx * 17 + 3, {
      includePalms: !isNarrowStrip && !isFrontRightBed,
      stepX: isNarrowStrip ? 0.95 : 1.15
    });
    const stoneCount = Math.max(2, Math.floor(bed.w / 3.2));
    for (let st = 0; st < stoneCount; st++) {
      const frac = stoneCount === 1 ? 0 : st / (stoneCount - 1) - 0.5;
      const sx = bed.x + frac * (bed.w * 0.64);
      const stone = new THREE.Mesh(createOrganicBoulderGeo(0.32 + (st % 2) * 0.12, (bIdx + 1) * 7 + st), botMats.mossKarst);
      stone.scale.set(1.25, 0.58, 1.05);
      stone.position.set(sx, 0.44, bed.z + (bed.z < -13 ? bed.d * 0.30 : -bed.d * 0.30));
      gardenGroup.add(stone);
    }
  }

  // Architectural Open Slatted Warm Sunlit Cedar-Teak Sunset Pergola (uncrushed warm wood PBR + grounded entry steps + dramatic golden volumetric sunbeams!)
  const darkTeakPergolaMat = new THREE.MeshStandardMaterial({
    color: '#be8555',
    map: bridgeTeakMaps.map,
    normalMap: bridgeTeakMaps.normalMap,
    normalScale: new THREE.Vector2(0.78, 0.78),
    emissive: '#3d2210',
    emissiveIntensity: 0.16,
    roughness: 0.48,
    metalness: 0.04,
    envMapIntensity: 0.85
  });
  const matteSteelBaseMat = new THREE.MeshStandardMaterial({ color: '#39414e', roughness: 0.50, metalness: 0.58 });
  const edisonAmberMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.58, 1.15, 0.52) });
  const entryRiserAmberMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.95, 0.62, 0.28) });
  const edisonCordMat = new THREE.MeshStandardMaterial({ color: '#1f232b', roughness: 0.8 });

  // Dry weathered matte Malaysian outdoor merbau hardwood deck PBR (ZERO roughnessMap reflection spike, matte 0.96 -> ZERO wet-plastic stripe!)
  const weatheredRoofTeakMat = new THREE.MeshStandardMaterial({
    color: '#b6895e',
    map: bridgeTeakMaps.map,
    normalMap: bridgeTeakMaps.normalMap,
    normalScale: new THREE.Vector2(1.05, 1.05),
    emissive: '#2e1a0b',
    emissiveIntensity: 0.01,
    roughness: 0.96,
    metalness: 0.0,
    envMapIntensity: 0.05
  });
  const pergolaDeck = new THREE.Mesh(new THREE.BoxGeometry(22.5, 0.14, 4.10), weatheredRoofTeakMat);
  pergolaDeck.position.set(31.5, 0.07, -16.8);
  pergolaDeck.receiveShadow = true;
  // Grounded Double-Bevel Limestone & Dark-Granite Entry Step seated flush into deck (ZERO hovering slab edges!)
  const entryCurbBase = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.07, 4.52), matteSteelBaseMat);
  entryCurbBase.position.set(19.86, 0.035, -16.8);
  entryCurbBase.receiveShadow = true;
  const entryStep1 = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.055, 4.38), stoneCopingMat);
  entryStep1.position.set(20.00, 0.088, -16.8);
  entryStep1.castShadow = true;
  entryStep1.receiveShadow = true;
  const entryLedRiser = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.035, 4.00), entryRiserAmberMat);
  entryLedRiser.position.set(20.23, 0.115, -16.8);
  gardenGroup.add(pergolaDeck, entryCurbBase, entryStep1, entryLedRiser);

  // Lush Foreground Architectural Limestone Planter Beds cleanly flanking z=-16.8 pergola & clear of cedar archway posts!
  for (let fpIdx = 0; fpIdx < 3; fpIdx++) {
    const [fpx, fpz, fpw, fpd] = [
      [16.8, -20.6, 4.4, 1.35],
      [16.6, -13.0, 4.0, 1.35],
      [22.8, -20.6, 4.8, 1.35]
    ][fpIdx];
    buildArchitecturalPlanter(gardenGroup, fpx, fpz, fpw, fpd, 0.44);
    populateTropicalUnderstory(gardenGroup, fpx, fpz, fpw, fpd, 0.40, 100 + fpIdx * 19, {
      includePalms: false,
      stepX: 0.68
    });
  }

  // Longitudinal carrying stringer beams & 10 open shadow-casting slats cleanly inset clear of circular Rainforest sky well!
  for (const zBeam of [-18.7, -14.9]) {
    const carrier = new THREE.Mesh(new THREE.BoxGeometry(18.6, 0.24, 0.18), darkTeakPergolaMat);
    carrier.position.set(31.3, 3.28, zBeam);
    carrier.castShadow = true;
    carrier.receiveShadow = true;
    gardenGroup.add(carrier);
  }
  for (let s = 0; s < 10; s++) {
    const sz = -18.6 + (s / 9) * 3.6;
    const slat = new THREE.Mesh(new THREE.BoxGeometry(18.4, 0.14, 0.11), darkTeakPergolaMat);
    slat.position.set(31.2, 3.52, sz);
    slat.castShadow = true;
    slat.receiveShadow = true;
    gardenGroup.add(slat);
  }

  // Dramatic Sun-Aligned Golden-Hour Crepuscular Shafts streaming cleanly from the LEFT through the cedar pergola slats!
  const sunsetRayMat = createVolumetricGodRayMaterial('#ffb65c', 0.36);
  for (let r = 0; r < 6; r++) {
    const rx = 22.2 + r * 3.3;
    const ray = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 2.75, 6.8, 16, 1, true), sunsetRayMat);
    ray.position.set(rx, 2.15, -17.4 + (r % 2) * 0.42);
    ray.rotation.z = 0.24;
    ray.rotation.x = 0.72;
    gardenGroup.add(ray);
  }
  // Warm Edison lantern ambient pool illuminating the timber pergola walkway planks!
  const pergolaWalkGlow = new THREE.PointLight('#ffb868', 11, 18, 1.6);
  pergolaWalkGlow.position.set(29.5, 2.6, -16.8);
  gardenGroup.add(pergolaWalkGlow);

  const pergolaVineGeo = createDrapedVineGeo(1.25, 1.85, 1.7);
  const topCreepGeo = createDrapedVineGeo(1.85, 2.65, 2.9);
  for (let px = 22.0; px <= 40.0; px += 3.0) {
    for (const pz of [-18.7, -14.9]) {
      const basePlate = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.08, 0.34), matteSteelBaseMat);
      basePlate.position.set(px, 0.14, pz);
      basePlate.castShadow = true;
      basePlate.receiveShadow = true;
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.20, 3.16, 0.20), darkTeakPergolaMat);
      post.position.set(px, 1.72, pz);
      post.castShadow = true;
      post.receiveShadow = true;
      const brace = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.62, 0.14), darkTeakPergolaMat);
      brace.position.set(px, 2.96, pz + (pz < -16.8 ? 0.26 : -0.26));
      brace.rotation.x = pz < -16.8 ? -Math.PI * 0.25 : Math.PI * 0.25;
      brace.castShadow = true;
      gardenGroup.add(basePlate, post, brace);
    }
    const crossBeam = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.22, 4.35), darkTeakPergolaMat);
    crossBeam.position.set(px, 3.36, -16.8);
    crossBeam.castShadow = true;
    gardenGroup.add(crossBeam);

    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.36, 6), edisonCordMat);
    cord.position.set(px, 3.14, -16.8);
    const socket = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.08, 8), matteSteelBaseMat);
    socket.position.set(px, 2.94, -16.8);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), edisonAmberMat);
    bulb.position.set(px, 2.84, -16.8);
    gardenGroup.add(cord, socket, bulb);

    if (Math.round(px) % 3 === 0 && px < 40.0) {
      const boll = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.62, 0.16), darkTeakPergolaMat);
      boll.position.set(px + 1.5, 0.36, px % 6 === 0 ? -15.05 : -18.55);
      boll.castShadow = true;
      const bGlass = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.14), edisonAmberMat);
      bGlass.position.set(px + 1.5, 0.64, px % 6 === 0 ? -15.05 : -18.55);
      const bCap = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.05, 0.20), matteSteelBaseMat);
      bCap.position.set(px + 1.5, 0.73, px % 6 === 0 ? -15.05 : -18.55);
      gardenGroup.add(boll, bGlass, bCap);
    }

    if (px < 40.0) {
      const vL = new THREE.Mesh(pergolaVineGeo, botMats.floweringVine);
      vL.position.set(px + 1.45, 2.66, -18.52);
      vL.rotation.y = 0.08;
      const vR = new THREE.Mesh(pergolaVineGeo, Math.round(px) % 2 === 0 ? botMats.hangingVine : botMats.floweringVine);
      vR.position.set(px + 1.55, 2.70, -15.05);
      vR.rotation.y = Math.PI - 0.08;
      const topCreep = new THREE.Mesh(topCreepGeo, botMats.floweringVine);
      topCreep.rotation.x = Math.PI / 2;
      topCreep.position.set(px + 1.5, 3.62, Math.round(px) % 6 === 0 ? -18.0 : -15.5);
      gardenGroup.add(vL, vR, topCreep);
    }
  }

  // Natural Limestone-Rimmed Secret Garden Lotus Mirror Pond (x=59.0, z=12.5, r=4.6 — 100% CLEAR of Rainforest skylight!)
  // Upgraded with recessed river-pebble basin, organic layered karst limestone boulder rim, notched emerald lily pads & 3D multi-layered cupped lotus blossoms!
  const lotusGroup = new THREE.Group();
  lotusGroup.position.set(59.0, 0, 12.5);
  const lotusBedMat = new THREE.MeshStandardMaterial({ color: '#1f2827', roughness: 0.92, metalness: 0.02 });
  const lotusSlateLipMat = new THREE.MeshStandardMaterial({ color: '#454f54', roughness: 0.78 });
  const limestoneLightMat = new THREE.MeshStandardMaterial({ color: '#9ea69c', map: botMats.wetKarst.map, roughness: 0.86, metalness: 0.04 });
  const limestoneWarmMat = new THREE.MeshStandardMaterial({ color: '#8a8e82', map: botMats.wetKarst.map, roughness: 0.88, metalness: 0.04 });
  const limestoneMossMat = botMats.mossKarst;

  // Recessed dark pebble pond bed + subtle low inner waterproof slate coping lip
  const lotusBed = new THREE.Mesh(new THREE.CircleGeometry(4.62, 32), lotusBedMat);
  lotusBed.rotation.x = -Math.PI / 2;
  lotusBed.position.y = 0.04;
  const innerLip = new THREE.Mesh(new THREE.TorusGeometry(4.56, 0.14, 8, 36), lotusSlateLipMat);
  innerLip.rotation.x = Math.PI / 2;
  innerLip.position.y = 0.14;

  // 36 Organic Layered Limestone & Mossy River Boulders + Arched Marginal Fern Rosettes (valid alpha-tested botMats.frondDeep/frondWarm — ZERO white rectangles!)
  const lotusFernBladeGeo = new THREE.PlaneGeometry(0.46, 0.68);
  for (let rk = 0; rk < 36; rk++) {
    const a = (rk / 36) * Math.PI * 2 + (rk % 3) * 0.02;
    const isOuter = rk % 2 === 0;
    const rad = isOuter ? 4.74 + (rk % 3) * 0.10 : 4.52 + (rk % 2) * 0.08;
    const mat = rk % 4 === 0 ? limestoneMossMat : rk % 2 === 0 ? limestoneLightMat : limestoneWarmMat;
    const rock = new THREE.Mesh(boulderTemplates[rk % boulderTemplates.length], mat);
    const sx = 0.56 + (rk % 4) * 0.14;
    const sy = 0.24 + (rk % 3) * 0.11;
    const sz = 0.48 + ((rk + 1) % 3) * 0.12;
    rock.scale.set(sx, sy, sz);
    rock.position.set(Math.cos(a) * rad, 0.12 + sy * 0.42, Math.sin(a) * rad);
    rock.rotation.set(((rk % 3) - 1) * 0.12, a + (rk % 5) * 0.35, ((rk % 2) - 0.5) * 0.10);
    rock.castShadow = false;
    rock.receiveShadow = true;
    lotusGroup.add(rock);
    // Natural 3-frond arching marginal fern rosette nestled organically between perimeter limestone boulders!
    if (rk % 3 === 0) {
      const fx = Math.cos(a + 0.06) * (rad + 0.16);
      const fz = Math.sin(a + 0.06) * (rad + 0.16);
      const fMat = rk % 6 === 0 ? botMats.frondWarm : botMats.frondDeep;
      for (let fb = 0; fb < 3; fb++) {
        const fAng = a + (fb - 1) * 0.95;
        const frond = new THREE.Mesh(lotusFernBladeGeo, fMat);
        frond.position.set(fx + Math.cos(fAng) * 0.16, 0.34, fz + Math.sin(fAng) * 0.16);
        frond.rotation.set(0.42, -fAng + Math.PI * 0.5, 0.12 * (fb - 1));
        frond.castShadow = false;
        lotusGroup.add(frond);
      }
    }
  }

  const lotusWater = new THREE.Mesh(new THREE.CircleGeometry(4.54, 36), koiWaterMat);
  lotusWater.rotation.x = -Math.PI / 2;
  lotusWater.position.y = 0.24;
  const fountBase = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.78, 1.15, 16), brassMat);
  fountBase.position.y = 0.58;
  const fountBowl = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 0.45, 0.28, 16), brassMat);
  fountBowl.position.y = 1.18;
  // Graceful curved parabolic translucent water-jet arcs & frothy center plume
  const sprayMat = new THREE.MeshPhysicalMaterial({ color: '#e0f2fe', transparent: true, opacity: 0.52, roughness: 0.12, depthWrite: false });
  const centerPlume = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.34, 0.65, 12), sprayMat);
  centerPlume.position.y = 1.52;
  lotusGroup.add(centerPlume);
  for (let sp = 0; sp < 8; sp++) {
    const sa = (sp / 8) * Math.PI * 2;
    const arcPts = [];
    for (let k = 0; k <= 10; k++) {
      const t = k / 10;
      const rad = 0.18 + t * 1.35;
      const yy = 1.32 + Math.sin(t * Math.PI) * 0.72 - t * 1.08;
      arcPts.push(new THREE.Vector3(Math.cos(sa) * rad, Math.max(0.24, yy), Math.sin(sa) * rad));
    }
    const jet = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(arcPts), 12, 0.026, 6, false), sprayMat);
    lotusGroup.add(jet);
  }
  lotusGroup.add(lotusBed, innerLip, lotusWater, fountBase, fountBowl);

  // 22 Notched Organic Floating Emerald Lily Pads + 10 Multi-Layered 3D Cupped Rose-Pink & Ivory Lotus Blossoms!
  const padDarkMat = new THREE.MeshStandardMaterial({ color: '#15803d', roughness: 0.44, metalness: 0.04 });
  const padBrightMat = new THREE.MeshStandardMaterial({ color: '#1ea34e', roughness: 0.40, metalness: 0.04 });
  const blossomPinkMat = new THREE.MeshStandardMaterial({ color: '#f472b6', roughness: 0.36, side: THREE.DoubleSide });
  const blossomIvoryMat = new THREE.MeshStandardMaterial({ color: '#fce7f3', roughness: 0.34, side: THREE.DoubleSide });
  const lotusCenterMat = new THREE.MeshStandardMaterial({ color: '#fde047', roughness: 0.36 });
  const outerPetalGeo = new THREE.ConeGeometry(0.068, 0.19, 5);
  outerPetalGeo.scale(1.0, 1.0, 0.34);
  const innerPetalGeo = new THREE.ConeGeometry(0.052, 0.15, 5);
  innerPetalGeo.scale(1.0, 1.0, 0.36);

  for (let lp = 0; lp < 22; lp++) {
    const a = (lp / 22) * Math.PI * 2 + (lp % 3) * 0.14;
    const r = 1.55 + (lp % 4) * 0.72;
    const px = Math.cos(a) * r;
    const pz = Math.sin(a) * r;
    const padR = 0.30 + (lp % 4) * 0.065;
    // Authentic V-notched lily pad silhouette (thetaLength = 1.88 * PI leaves clean organic notch!)
    const pad = new THREE.Mesh(
      new THREE.CylinderGeometry(padR, padR * 0.96, 0.024, 14, 1, false, 0.18, Math.PI * 1.88),
      lp % 2 === 0 ? padDarkMat : padBrightMat
    );
    pad.position.set(px, 0.256, pz);
    pad.rotation.y = lp * 1.37;
    pad.castShadow = false;
    lotusGroup.add(pad);
    if (lp % 2 === 0 && lp < 20) {
      // Multi-layered 3D cupped lotus blossom (6 outer spread petals + 6 inner upright cupped petals + golden stamen heart!)
      const pMat = lp % 4 === 0 ? blossomPinkMat : blossomIvoryMat;
      const flowerG = new THREE.Group();
      flowerG.position.set(px, 0.275, pz);
      const cen = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 6), lotusCenterMat);
      cen.position.y = 0.065;
      cen.castShadow = false;
      flowerG.add(cen);
      for (let pt = 0; pt < 6; pt++) {
        const pa = (pt / 6) * Math.PI * 2;
        const pOut = new THREE.Mesh(outerPetalGeo, pMat);
        pOut.position.set(Math.cos(pa) * 0.10, 0.055, Math.sin(pa) * 0.10);
        pOut.rotation.set(0, -pa + Math.PI * 0.5, 0);
        pOut.rotateX(0.95);
        pOut.castShadow = false;
        const pa2 = pa + Math.PI / 6;
        const pIn = new THREE.Mesh(innerPetalGeo, blossomIvoryMat);
        pIn.position.set(Math.cos(pa2) * 0.065, 0.082, Math.sin(pa2) * 0.065);
        pIn.rotation.set(0, -pa2 + Math.PI * 0.5, 0);
        pIn.rotateX(0.45);
        pIn.castShadow = false;
        flowerG.add(pOut, pIn);
      }
      lotusGroup.add(flowerG);
    }
  }
  // Slatted Hardwood Rooftop Benches cleanly inset clear of curved Rainforest rim railing (UR-02!)
  for (const [bx, bz, rot] of [[-4.8, 4.6, -0.45], [5.6, -3.5, -0.45], [5.6, 3.8, 0.45]]) {
    const bench = createSlattedBench(2.4, woodPergolaMat, archMetalMat);
    bench.position.set(bx, 0, bz);
    bench.rotation.y = rot;
    const planter = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.42, 1.3), new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.8 }));
    planter.position.set(bx * 0.92, 0.21, bz + (bz > 0 ? 2.6 : -2.6));
    const orchid = createTropicalPlant(0.42, 0.20, 6, 0.05, true);
    orchid.position.set(bx * 0.92, 0.42, bz + (bz > 0 ? 2.6 : -2.6));
    lotusGroup.add(bench, planter, orchid);
  }
  gardenGroup.add(lotusGroup);

  // Planted Geodesic Botanical Conservatory Dome (x=59, z=-12) — STRICTLY UPPER HEMISPHERE (ZERO dipping into 4F-02 GSC!) + OPEN GLASS PORTAL!
  {
    const consGroup = new THREE.Group();
    consGroup.position.set(59, 0, -12);
    const plinth = new THREE.Mesh(new THREE.CylinderGeometry(5.1, 5.3, 0.48, 28), new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.75 }));
    plinth.position.y = 0.24;
    const innerSoil = new THREE.Mesh(new THREE.CylinderGeometry(4.6, 4.6, 0.52, 28), soilMat);
    innerSoil.position.y = 0.26;
    // STRICTLY UPPER HEMISPHERE (phi 0..2PI, theta 0..PI/2) -> sits ONLY above y = 37.45, ZERO bleed below UR floor slab!
    const hemiGeo = new THREE.SphereGeometry(4.9, 12, 6, 0, Math.PI * 2, 0, Math.PI * 0.5);
    const geoDome = new THREE.Mesh(
      hemiGeo,
      new THREE.MeshPhysicalMaterial({ color: '#a7f3d0', transparent: true, opacity: 0.26, roughness: 0.14, flatShading: true, side: THREE.DoubleSide, depthWrite: false })
    );
    geoDome.position.y = 0.45;
    const wireDome = new THREE.Mesh(
      new THREE.SphereGeometry(4.94, 12, 6, 0, Math.PI * 2, 0, Math.PI * 0.5),
      new THREE.MeshStandardMaterial({ color: '#786248', roughness: 0.45, metalness: 0.55, wireframe: true })
    );
    wireDome.position.y = 0.45;

    // OPEN 3-Piece Brushed Silver-Steel Portal Arch + Clear Glass Doorway + Warm Interior Uplight!
    const brushedSilverMat = new THREE.MeshStandardMaterial({ color: '#94a3b8', roughness: 0.24, metalness: 0.82 });
    for (const pz of [-1.25, 1.25]) {
      const jamb = new THREE.Mesh(new THREE.BoxGeometry(0.24, 2.75, 0.22), brushedSilverMat);
      jamb.position.set(-4.95, 1.375, pz);
      consGroup.add(jamb);
    }
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.30, 2.8), brushedSilverMat);
    lintel.position.set(-4.95, 2.75, 0);
    const entryGlass = new THREE.Mesh(
      new THREE.PlaneGeometry(2.3, 2.55),
      new THREE.MeshPhysicalMaterial({ color: '#d1fae5', transparent: true, opacity: 0.20, roughness: 0.08, side: THREE.DoubleSide, depthWrite: false })
    );
    entryGlass.rotation.y = -Math.PI / 2;
    entryGlass.position.set(-4.95, 1.32, 0);
    const entrySign = new THREE.Mesh(
      new THREE.PlaneGeometry(2.6, 0.65),
      new THREE.MeshBasicMaterial({ map: createSignBoardTexture('UR603A CONSERVATORY', 'TROPICAL ORCHIDS & FERNS', '#064e3b', '#ffffff', '#34d399') })
    );
    entrySign.rotation.y = -Math.PI / 2;
    entrySign.position.set(-5.12, 3.05, 0);

    // Warm glowing interior uplight & orchid display rack visible through open glass portal!
    const innerGlow = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.85, 0.14, 16), new THREE.MeshBasicMaterial({ color: '#fef08a' }));
    innerGlow.position.set(0, 0.56, 0);

    // Slatted Garden Benches, Warm Path Bollards & 2 Articulated Visitors admiring the Conservatory — ALL strictly on 100% solid UR concrete (voidPct=0%) & clear of zone-upper-ez-ur (52.5, -15.5) (Round-34 #695/#696)!
    for (const [bx, bz, rot] of [[0.0, -6.9, 0.0], [7.2, -0.4, Math.PI / 2]]) {
      const gb = createSlattedBench(2.3, woodPergolaMat, archMetalMat);
      gb.position.set(bx, 0, bz);
      gb.rotation.y = rot;
      consGroup.add(gb);
    }
    for (const [blx, blz] of [[-5.4, -2.0], [-5.4, 1.2]]) {
      const bol = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.75, 8), archMetalMat);
      bol.position.set(blx, 0.375, blz);
      const bolLamp = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), fairyBulbMat);
      bolLamp.position.set(blx, 0.78, blz);
      consGroup.add(bol, bolLamp);
    }
    const cVis1 = createArticulatedPerson({ shirt: '#0ea5e9', pants: '#1e293b' });
    cVis1.position.set(-6.2, 0, -1.6);
    cVis1.rotation.y = Math.PI * 0.42;
    const cVis2 = createArticulatedPerson({ shirt: '#f43f5e', pants: '#334155' });
    cVis2.position.set(-5.6, 0, 0.6);
    cVis2.rotation.y = Math.PI * 0.56;
    consGroup.add(plinth, innerSoil, geoDome, wireDome, lintel, entryGlass, entrySign, innerGlow, cVis1, cVis2);

    for (let ip = 0; ip < 7; ip++) {
      const a = (ip / 7) * Math.PI * 2;
      const p = createTropicalPlant(0.75, ip === 0 ? 1.8 : 0.7, 7, ip * 0.03, true);
      p.position.set(ip === 0 ? 0 : Math.cos(a) * 2.2, 0.48, ip === 0 ? 0 : Math.sin(a) * 2.2);
      consGroup.add(p);
    }
    gardenGroup.add(consGroup);
  }

  // B. UR602 PADANG @ 1U ROOFTOP FUTSAL PITCH (3D Netted Goals, Futsal Ball, 4 Jersey Players & Unobstructed Gantry Sign!)
  // Place gantry cleanly at West pitch entry (x=76, z=-12) facing West/camera so net NEVER cuts text!
  addRoofArchway(76.2, -12.0, Math.PI / 2, 'ROOFTOP FUTSAL', 'UR602', 'PADANG @ 1U', '#22c55e');
  {
    const pitchGroup = new THREE.Group();
    pitchGroup.position.set(89, 0.03, -12);
    const futsalTex = createSportsFieldTexture('futsal');
    const turf = new THREE.Mesh(new THREE.BoxGeometry(24, 0.08, 14.5), new THREE.MeshStandardMaterial({ map: futsalTex, roughness: 0.78 }));
    pitchGroup.add(turf);

    for (const cx of [-12, 0, 12]) {
      for (const cz of [-7.25, 7.25]) {
        const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.10, 4.6, 8), archMetalMat);
        mast.position.set(cx, 2.3, cz);
        pitchGroup.add(mast);
        if (cx !== 0) {
          const flood = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.35, 0.25), new THREE.MeshBasicMaterial({ color: '#fffbeb' }));
          flood.position.set(cx, 4.65, cz);
          pitchGroup.add(flood);
        }
      }
    }
    const netN = new THREE.Mesh(new THREE.PlaneGeometry(24, 3.6), perfNetMat);
    netN.position.set(0, 1.8, -7.25);
    const netS = netN.clone();
    netS.position.z = 7.25;
    const netE = new THREE.Mesh(new THREE.PlaneGeometry(14.5, 3.6), perfNetMat);
    netE.rotation.y = Math.PI / 2;
    netE.position.set(12, 1.8, 0);
    pitchGroup.add(netN, netS, netE);

    // Complete 3D Goal Frames WITH Rear Stanchions & White Diamond Goal Nets!
    const goalMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.3 });
    for (const dir of [-1, 1]) {
      const gx = dir * 10.6;
      const depth = dir * 1.15;
      const topBar = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 3.2, 8), goalMat);
      topBar.rotation.x = Math.PI / 2;
      topBar.position.set(gx, 2.05, 0);
      const p1 = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.1, 8), goalMat);
      p1.position.set(gx, 1.05, -1.6);
      const p2 = p1.clone();
      p2.position.z = 1.6;
      // Rear stanchion bars & draped goal net panels!
      const rearTop = topBar.clone();
      rearTop.position.set(gx + depth, 2.0, 0);
      const rearBackNet = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.05), perfNetMat);
      rearBackNet.rotation.y = Math.PI / 2;
      rearBackNet.position.set(gx + depth, 1.02, 0);
      const netRoof = new THREE.Mesh(new THREE.PlaneGeometry(Math.abs(depth), 3.2), perfNetMat);
      netRoof.rotation.x = Math.PI / 2;
      netRoof.position.set(gx + depth * 0.5, 2.04, 0);
      const sideNetL = new THREE.Mesh(new THREE.PlaneGeometry(Math.abs(depth), 2.05), perfNetMat);
      sideNetL.position.set(gx + depth * 0.5, 1.02, -1.6);
      const sideNetR = sideNetL.clone();
      sideNetR.position.z = 1.6;
      pitchGroup.add(topBar, p1, p2, rearTop, rearBackNet, netRoof, sideNetL, sideNetR);
    }
    // Futsal ball + 4 opposing jersey players + digital scoreboard on far end!
    const fBall = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 12), new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.3 }));
    fBall.position.set(0.5, 0.22, -0.4);
    pitchGroup.add(fBall);
    const fPlayers = [[-3.5, -1.8, '#dc2626', 1.2], [2.8, 1.6, '#2563eb', -1.8], [-0.6, 2.4, '#dc2626', 0.5], [5.5, -2.2, '#2563eb', -2.4]];
    for (const [fx, fz, kit, rot] of fPlayers) {
      const fp = createArticulatedPerson({ shirt: kit, pants: '#0f172a' });
      fp.position.set(fx, 0.04, fz);
      fp.rotation.y = rot;
      pitchGroup.add(fp);
    }
    const scoreBoard = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 1.15, 3.8),
      new THREE.MeshBasicMaterial({ map: createSignBoardTexture('PADANG @ 1U • LIVE', 'RED 3  —  BLUE 2   •   12:40', '#0f172a', '#ffffff', '#22c55e') })
    );
    scoreBoard.position.set(11.9, 3.8, 0);
    pitchGroup.add(scoreBoard);
    gardenGroup.add(pitchGroup);
  }

  // C. UR603 BASEBALL CAGE @ 1 UTAMA (Raised Metallic Truss, Lane Divider Nets, Strike-Zone Targets, Pentagon Plates & Batters!)
  addRoofArchway(76.2, 16.5, Math.PI / 2, 'BATTING CAGES', 'UR603', 'BASEBALL @ 1U', '#f97316');
  {
    const cageGroup = new THREE.Group();
    cageGroup.position.set(89, 0.03, 16.5);
    const baseTurf = new THREE.Mesh(new THREE.BoxGeometry(22, 0.08, 12), new THREE.MeshStandardMaterial({ color: '#166534', roughness: 0.78 }));
    const clayBox = new THREE.Mesh(new THREE.BoxGeometry(4.5, 0.10, 10.5), new THREE.MeshStandardMaterial({ color: '#9a3412', roughness: 0.85 }));
    clayBox.position.x = -7.5;
    cageGroup.add(baseTurf, clayBox);

    const strikeTex = createStrikeZoneTexture();
    const strikeMat = new THREE.MeshBasicMaterial({ map: strikeTex });
    // Authentic Pentagon Home Plates + White Batter Box Lines + Wheeled Pitching Machines + Strike-Zone Targets + Batters!
    for (let b = -1; b <= 1; b++) {
      const bz = b * 3.6;
      // Pentagon home plate shape
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.06, 5), new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.5 }));
      plate.position.set(-7.5, 0.09, bz);
      // Chalk batter box outline
      const boxBorder = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.03, 2.3), new THREE.MeshBasicMaterial({ color: '#e2e8f0', wireframe: true }));
      boxBorder.position.set(-7.5, 0.10, bz);
      // Wheeled pitching machine + L-screen
      const machineBody = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.65, 0.52), new THREE.MeshStandardMaterial({ color: '#f59e0b', roughness: 0.35 }));
      machineBody.position.set(8.2, 0.92, bz);
      const machineStand = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.32, 0.65, 8), archMetalMat);
      machineStand.position.set(8.2, 0.34, bz);
      const target = new THREE.Mesh(
        new THREE.BoxGeometry(0.18, 2.3, 2.5),
        [strikeMat, strikeMat, archMetalMat, archMetalMat, archMetalMat, archMetalMat]
      );
      target.position.set(10.5, 1.35, bz);
      cageGroup.add(plate, boxBorder, machineBody, machineStand, target);

      // Grounded Articulated Batter wearing batting helmet & holding aluminum bat in lanes 0 and 1!
      if (b !== -1) {
        const bat = createArticulatedPerson({
          shirt: b === 0 ? '#1d4ed8' : '#dc2626',
          pants: '#cbd5e1',
          helmet: '#0f172a',
          prop: 'bat'
        });
        bat.position.set(-7.3, 0.10, bz - 0.55);
        bat.rotation.y = Math.PI * 0.35;
        cageGroup.add(bat);
      }
    }
    // Translucent lane divider nets separating lanes 1-3!
    for (const dz of [-1.8, 1.8]) {
      const divNet = new THREE.Mesh(new THREE.PlaneGeometry(20, 3.8), perfNetMat);
      divNet.position.set(0, 1.95, dz);
      cageGroup.add(divNet);
    }

    // Metallic high-clearance steel truss frames (y = 4.4m — ZERO black bar slicing camera view!)
    for (const px of [-11, 0, 11]) {
      for (const pz of [-6, 6]) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 4.4, 8), archMetalMat);
        post.position.set(px, 2.2, pz);
        cageGroup.add(post);
      }
      const beam = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 12.2), archMetalMat);
      beam.position.set(px, 4.4, 0);
      cageGroup.add(beam);
    }
    const meshSide = new THREE.Mesh(new THREE.PlaneGeometry(22, 4.2), perfNetMat);
    meshSide.position.set(0, 2.1, 6);
    const meshBack = new THREE.Mesh(new THREE.PlaneGeometry(12, 4.2), perfNetMat);
    meshBack.rotation.y = Math.PI / 2;
    meshBack.position.set(11, 2.1, 0);
    cageGroup.add(meshSide, meshBack);
    gardenGroup.add(cageGroup);
  }

  // D. UR601 ASCARO PADEL PANORAMIC COURTS (Archway offset to x=121.5 — 5.5m CLEAR of escalator ending at x=116!)
  addRoofArchway(121.5, -21.5, Math.PI / 2, 'PANORAMIC PADEL', 'UR601', 'ASCARO SOCIAL CLUB', '#38bdf8');
  {
    const padelTex = createSportsFieldTexture('padel');
    const padelCourtMat = new THREE.MeshStandardMaterial({ map: padelTex, roughness: 0.62 });
    const padelGlass = new THREE.MeshPhysicalMaterial({ color: '#bae6fd', transparent: true, opacity: 0.24, roughness: 0.14, depthWrite: false });

    for (const [cx, cz] of [[133, -21.5], [154, -21.5]]) {
      const pg = new THREE.Group();
      pg.position.set(cx, 0.03, cz);
      const court = new THREE.Mesh(new THREE.BoxGeometry(18.5, 0.08, 9.6), padelCourtMat);

      const net = new THREE.Mesh(new THREE.PlaneGeometry(9.4, 0.96), perfNetMat);
      net.rotation.y = Math.PI / 2;
      net.position.y = 0.52;
      const netPost1 = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.05, 8), archMetalMat);
      netPost1.position.set(0, 0.52, -4.75);
      const netPost2 = netPost1.clone();
      netPost2.position.z = 4.75;

      for (const fx of [-9.25, 0, 9.25]) {
        for (const fz of [-4.8, 4.8]) {
          const post = new THREE.Mesh(new THREE.BoxGeometry(0.12, 3.4, 0.12), archMetalMat);
          post.position.set(fx, 1.7, fz);
          pg.add(post);
        }
      }
      for (const lx of [-4.5, 4.5]) {
        const lamp = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.18, 0.35), new THREE.MeshBasicMaterial({ color: '#fffbeb' }));
        lamp.position.set(lx, 4.5, -4.8);
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 4.5, 8), archMetalMat);
        pole.position.set(lx, 2.25, -4.8);
        pg.add(lamp, pole);
      }

      const gBack1 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 3.2, 9.6), padelGlass);
      gBack1.position.set(-9.25, 1.6, 0);
      const gBack2 = gBack1.clone();
      gBack2.position.x = 9.25;
      pg.add(court, net, netPost1, netPost2, gBack1, gBack2);

      // Active Articulated Padel Players with Rackets + Yellow Padel Ball on Court 1!
      if (cx === 133) {
        const pBall = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), new THREE.MeshBasicMaterial({ color: '#fde047' }));
        pBall.position.set(0.8, 1.35, 0.4);
        pg.add(pBall);
        for (const [px, pz, shirt] of [[-4.2, -1.6, '#f8fafc'], [-4.2, 2.0, '#38bdf8'], [4.2, -1.2, '#f43f5e'], [4.2, 2.1, '#facc15']]) {
          const pp = createArticulatedPerson({ shirt, pants: '#1e293b', prop: 'racket' });
          pp.position.set(px, 0.04, pz);
          pp.rotation.y = px < 0 ? Math.PI / 2 : -Math.PI / 2;
          pg.add(pp);
        }
      }
      gardenGroup.add(pg);
    }

    // E. ASCARO SUNSET SOCIAL CLUB DECK (x=136, z=21.5 — Backlit Sunset Lounge Sign, Bar Stools, Drinks, Edison Lights & Patrons!)
    const loungeGroup = new THREE.Group();
    loungeGroup.position.set(136, 0.04, 21.5);
    const deckMat = new THREE.MeshStandardMaterial({ map: bridgeTeakMaps.map, roughness: 0.78, metalness: 0.02 });
    const deck = new THREE.Mesh(new THREE.BoxGeometry(28, 0.16, 8.6), deckMat);
    loungeGroup.add(deck);

    // Pergola Cocktail Bar Pavilion + Backlit UR601 ASCARO SUNSET LOUNGE Fascia Sign!
    const barCounter = new THREE.Mesh(new THREE.BoxGeometry(8.2, 1.12, 1.6), new THREE.MeshStandardMaterial({ color: '#9a3412', roughness: 0.52 }));
    barCounter.position.set(-7.5, 0.64, 1.6);
    const barTop = new THREE.Mesh(new THREE.BoxGeometry(8.5, 0.1, 1.85), new THREE.MeshStandardMaterial({ color: '#e7e5e4', roughness: 0.48 }));
    barTop.position.set(-7.5, 1.24, 1.6);
    const barRoof = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.16, 4.2), woodPergolaMat);
    barRoof.position.set(-7.5, 3.45, 1.6);
    const loungeSignMat = new THREE.MeshBasicMaterial({ map: createSignBoardTexture('UR601 • ASCARO SUNSET LOUNGE', 'COCKTAILS • TAPAS • KL SKYLINE VIEW', '#431407', '#fef3c7', '#fb923c', 1024, 144) });
    const loungeSign = new THREE.Mesh(new THREE.BoxGeometry(8.4, 0.84, 0.18), [woodPergolaMat, woodPergolaMat, woodPergolaMat, woodPergolaMat, loungeSignMat, loungeSignMat]);
    loungeSign.position.set(-7.5, 3.65, -0.55);
    for (const bx of [-11.8, -3.2]) {
      for (const bz of [-0.2, 3.4]) {
        const bp = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.10, 3.4, 8), archMetalMat);
        bp.position.set(bx, 1.72, bz);
        loungeGroup.add(bp);
      }
    }
    // Bar stools + Articulated Bartender + Hanging Edison String Bulbs + Bottles on Bar Top!
    for (let st = 0; st < 4; st++) {
      const stool = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.72, 10), archMetalMat);
      stool.position.set(-10.2 + st * 1.8, 0.44, 0.15);
      const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.08, 10), new THREE.MeshStandardMaterial({ color: '#c2410c' }));
      seat.position.set(-10.2 + st * 1.8, 0.82, 0.15);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), fairyBulbMat);
      bulb.position.set(-10.6 + st * 2.0, 3.12, 0.0);
      const bottle = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.26, 8), new THREE.MeshStandardMaterial({ color: st % 2 === 0 ? '#10b981' : '#f59e0b', roughness: 0.2 }));
      bottle.position.set(-9.6 + st * 1.3, 1.42, 1.45);
      loungeGroup.add(stool, seat, bulb, bottle);
    }
    const bartender = createArticulatedPerson({ shirt: '#18181b', pants: '#0f172a' });
    bartender.position.set(-7.5, 0.1, 2.3);
    bartender.rotation.y = Math.PI;
    loungeGroup.add(barCounter, barTop, barRoof, loungeSign, bartender);

    // 3 Cushioned Terracotta Resort Sofas with Backrests, Throw Pillows, Cocktail Glasses, Parasols & Articulated Seated Patrons!
    const sofaMat = new THREE.MeshStandardMaterial({ color: '#c2410c', roughness: 0.72 });
    const pillowMat = new THREE.MeshStandardMaterial({ color: '#fef3c7', roughness: 0.65 });
    const parasolMat = new THREE.MeshStandardMaterial({ color: '#fef3c7', roughness: 0.68, side: THREE.DoubleSide });
    for (let s = 0; s < 3; s++) {
      const sx = 0.8 + s * 5.2;
      const sofa = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.44, 1.05), sofaMat);
      sofa.position.set(sx, 0.30, 1.4);
      const sofaBack = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.52, 0.24), sofaMat);
      sofaBack.position.set(sx, 0.68, 1.82);
      const pil1 = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.34, 0.16), pillowMat);
      pil1.position.set(sx - 0.85, 0.62, 1.60);
      const pil2 = pil1.clone();
      pil2.position.x = sx + 0.85;
      const table = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 0.46, 16), woodPergolaMat);
      table.position.set(sx, 0.31, -0.35);
      const drink = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.05, 0.18, 8), new THREE.MeshBasicMaterial({ color: '#fb923c' }));
      drink.position.set(sx - 0.2, 0.63, -0.35);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.8, 8), woodPergolaMat);
      pole.position.set(sx, 1.45, -0.35);
      const umbrella = new THREE.Mesh(new THREE.ConeGeometry(2.05, 0.58, 12), parasolMat);
      umbrella.position.set(sx, 2.88, -0.35);
      const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), fairyBulbMat);
      lantern.position.set(sx, 2.55, -0.35);
      const patron = createArticulatedPerson({ shirt: s === 0 ? '#f8fafc' : s === 1 ? '#0284c7' : '#e11d48', sitting: true });
      patron.position.set(sx, 0.08, 1.32);
      patron.rotation.y = Math.PI;
      loungeGroup.add(sofa, sofaBack, pil1, pil2, table, drink, pole, umbrella, lantern, patron);
    }
    gardenGroup.add(loungeGroup);

    // F. EASTERN KL SKYLINE VIEWING DECK (UR-10: Teak Deck, Slatted Benches, Skyline Binoculars, Plaque & Articulated Visitors!)
    const vistaG = new THREE.Group();
    vistaG.position.set(169.5, 0.03, 0);
    const vDeck = new THREE.Mesh(new THREE.BoxGeometry(11.0, 0.10, 22.0), deckMat);
    vistaG.add(vDeck);
    for (const vz of [-8.2, 8.2]) {
      const bench = createSlattedBench(3.4, woodPergolaMat, archMetalMat);
      bench.rotation.y = Math.PI / 2;
      bench.position.set(-1.8, 0.05, vz);
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.65, 0.85, 18), archMetalMat);
      pot.position.set(1.6, 0.46, vz);
      const palm = createTropicalPlant(0.78, 1.4, 8, 0.02, true);
      palm.position.set(1.6, 0.82, vz);
      vistaG.add(bench, pot, palm);
    }
    const binoPole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.10, 1.35, 10), brassMat);
    binoPole.position.set(4.2, 0.72, -3.2);
    const binoHead = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.18, 0.34), brassMat);
    binoHead.position.set(4.2, 1.42, -3.2);
    const vistaStand = new THREE.Mesh(new THREE.BoxGeometry(0.28, 1.05, 2.2), archMetalMat);
    vistaStand.position.set(4.2, 0.56, 3.2);
    const vistaPlaque = new THREE.Mesh(
      new THREE.PlaneGeometry(2.0, 0.62),
      new THREE.MeshBasicMaterial({ map: createSignBoardTexture('KL SKYLINE VISTA', 'PETRONAS TWIN TOWERS • MENARA KL • MERDEKA 118', '#0f172a', '#fde68a', '#fb923c') })
    );
    vistaPlaque.rotation.y = -Math.PI / 2;
    vistaPlaque.position.set(4.04, 0.82, 3.2);
    vistaG.add(binoPole, binoHead, vistaStand, vistaPlaque);

    for (const [vx, vz, col, prop] of [[2.8, -1.6, '#f8fafc', 'phone'], [2.6, 0.2, '#e11d48', null], [1.5, 4.6, '#38bdf8', null]]) {
      const vg = createArticulatedPerson({ shirt: col, pants: '#1e293b', prop });
      vg.position.set(vx, 0.05, vz);
      vg.rotation.y = Math.PI * 0.52;
      vistaG.add(vg);
    }
    gardenGroup.add(vistaG);

    // G. NORTH-WEST PJ SKYLINE VIEWING TERRACE (Visitor moved cleanly down railing at midground scale — ZERO lens close-up!)
    const nwTerrace = new THREE.Group();
    nwTerrace.position.set(35.5, 0.03, -26.8);
    const nwBench = createSlattedBench(3.0, woodPergolaMat, archMetalMat);
    nwBench.position.set(-4.2, 0, 0.3);
    const nwVis = createArticulatedPerson({ shirt: '#0ea5e9', pants: '#1e293b' });
    nwVis.position.set(-10.5, 0, -1.2);
    nwVis.rotation.y = Math.PI * 0.85;
    nwTerrace.add(nwBench, nwVis);
    for (const bx of [-6.8, -2.5, 2.2]) {
      const bol = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.72, 8), archMetalMat);
      bol.position.set(bx, 0.36, -1.6);
      const bl = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), fairyBulbMat);
      bl.position.set(bx, 0.76, -1.6);
      nwTerrace.add(bol, bl);
    }
    gardenGroup.add(nwTerrace);
  }

  interactables.push(
    {
      id: 'ledge-art-gallery',
      position: new THREE.Vector3(86.0, 25.3, -17.0),
      radius: 12.0,
      priority: 3,
      prompt: '[E] Tour 3F The Ledge Contemporary Malaysian Art Gallery (+150 UPoints)',
      actionType: 'art-gallery'
    },
    {
      id: 'camp5-climbing',
      position: new THREE.Vector3(19.5, 31.3, -15.5),
      radius: 9.0,
      priority: 4,
      prompt: '[E] Belay & Climb EZ501 Camp5 24m Lead Bouldering Wall (+200 UPoints)',
      actionType: 'climb-camp5'
    },
    {
      id: 'wangsa-bowl',
      position: new THREE.Vector3(36.0, 31.3, 18.0),
      radius: 9.0,
      priority: 4,
      prompt: '[E] Bowl a Cosmic Strike on EZ401 Wangsa Bowl Lanes 01–04 (+150 UPoints)',
      actionType: 'play-bowling'
    },
    {
      id: 'toy-catcher-claw',
      position: new THREE.Vector3(73.0, 31.3, 18.5),
      radius: 8.5,
      priority: 3,
      prompt: '[E] Play EZ402 Toy Catcher UFO Plush Claw Machine (+100 UPoints)',
      actionType: 'play-claw'
    },
    {
      id: 'diva-karaoke',
      position: new THREE.Vector3(123.5, 31.3, 18.5),
      radius: 8.0,
      priority: 3,
      prompt: '[E] Sing a K-Pop / Mandopop Hit at EZ502 Diva VIP Karaoke (+150 UPoints)',
      actionType: 'play-karaoke'
    },
    {
      id: 'crossfire-maimai',
      position: new THREE.Vector3(148.5, 31.3, 18.5),
      radius: 8.5,
      priority: 3,
      prompt: '[E] Play EZ503 Cross Fire maimai DX PRiSM Rhythm Cabinet (+150 UPoints)',
      actionType: 'play-maimai'
    },
    {
      id: 'evcs457-charger',
      position: new THREE.Vector3(166.5, 31.3, -14.5),
      radius: 8.0,
      priority: 3,
      prompt: '[E] Activate EVCS457 180kW DC Fast EV Supercharger (+100 UPoints)',
      actionType: 'ev-charge'
    },
    {
      id: 'secret-garden-vista',
      position: new THREE.Vector3(31.0, 38.2, -13.5),
      radius: 10.5,
      priority: 4,
      prompt: '[E] Stamp UR603A Secret Garden 500+ Exotic Botanical Species (+250 UPoints)',
      actionType: 'secret-garden-stamp',
      stampId: 'spawn-secret-garden'
    },
    {
      id: 'ur-conservatory',
      position: new THREE.Vector3(54.5, 38.2, -12.0),
      radius: 8.5,
      priority: 4,
      prompt: '[E] Enter UR603A Tropical Orchid Geodesic Conservatory (+150 UPoints)',
      actionType: 'secret-garden-stamp',
      stampId: 'spawn-secret-garden'
    },
    {
      id: 'ur-lotus-pond',
      position: new THREE.Vector3(54.5, 38.2, 12.5),
      radius: 8.5,
      priority: 3,
      prompt: '[E] Admire Secret Garden Lotus Mirror Fountain & Water Lilies (+100 UPoints)',
      actionType: 'secret-garden-stamp',
      stampId: 'spawn-secret-garden'
    },
    {
      id: 'ur-padang-futsal',
      position: new THREE.Vector3(80.0, 38.2, -12.0),
      radius: 10.5,
      priority: 4,
      prompt: '[E] Kick a Top-Corner Goal at UR602 Padang @ 1U Rooftop Futsal (+150 UPoints)',
      actionType: 'play-futsal'
    },
    {
      id: 'ur-baseball-cage',
      position: new THREE.Vector3(80.0, 38.2, 16.5),
      radius: 10.5,
      priority: 4,
      prompt: '[E] Swing at 110 km/h Fastballs in UR603 Baseball Batting Cage (+150 UPoints)',
      actionType: 'play-baseball'
    },
    {
      id: 'ur-ascaro-padel',
      position: new THREE.Vector3(128.0, 38.2, -17.5),
      radius: 11.5,
      priority: 4,
      prompt: '[E] Rally on UR601 ASCARO Panoramic Padel Courts (+150 UPoints)',
      actionType: 'play-padel'
    },
    {
      id: 'ur-ascaro-sunset',
      position: new THREE.Vector3(133.0, 38.2, 18.5),
      radius: 10.5,
      priority: 4,
      prompt: '[E] Order Sunset Mocktail at UR601 ASCARO Social Club Bar (+28% Speed)',
      actionType: 'order-kopi'
    },
    {
      id: 'ur-kl-skyline',
      position: new THREE.Vector3(167.5, 38.2, 0.0),
      radius: 9.5,
      priority: 4,
      prompt: '[E] Look Through KL Skyline Binoculars (Petronas Twin Towers & Merdeka 118) (+200 UPoints)',
      actionType: 'skyline-vista'
    }
  );

  // ==========================================================================
  // 7. KLANG VALLEY URBAN LANDSCAPE, CURTAIN-WALL TOWERS & KL SKYLINE
  // ==========================================================================
  const exteriorGroup = new THREE.Group();
  root.add(exteriorGroup);

  // Textured Petaling Jaya / Damansara / Klang Valley Urban Landscape Ground Plane!
  const urbanGroundTex = createUrbanGroundTexture();
  const urbanGround = new THREE.Mesh(
    new THREE.PlaneGeometry(1600, 1600),
    new THREE.MeshStandardMaterial({ map: urbanGroundTex, roughness: 0.92 })
  );
  urbanGround.rotation.x = -Math.PI / 2;
  urbanGround.position.y = -6.7;
  exteriorGroup.add(urbanGround);

  // Lebuh Bandar Utama 6-Lane Boulevard
  const roadTex = createRoadAsphaltTexture();
  const roadMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(36, 480),
    new THREE.MeshStandardMaterial({ map: roadTex, roughness: 0.42, metalness: 0.12 })
  );
  roadMesh.rotation.x = -Math.PI / 2;
  roadMesh.position.set(-8.0, -6.5, 0);
  exteriorGroup.add(roadMesh);

  // Moving Cars & RapidKL T8xx Feeder Buses
  const carPalette = ['#e2e8f0', '#ef4444', '#3b82f6', '#1e293b', '#f59e0b', '#10b981'];
  const carChassisMats = carPalette.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.25, metalness: 0.5 }));
  const busChassisMat = new THREE.MeshStandardMaterial({ color: '#0284c7', roughness: 0.25, metalness: 0.5 });
  const vehicleCabinMat = new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.15, metalness: 0.4 });
  const trafficVehicles = [];
  const headMat = new THREE.MeshBasicMaterial({ color: '#fef9c3' });
  const tailMat = new THREE.MeshBasicMaterial({ color: '#ef4444' });
  const laneConfigs = [
    { x: -21.0, dir: 1, speed: 14.0 }, { x: -16.0, dir: 1, speed: 18.0 }, { x: -11.5, dir: 1, speed: 20.5 },
    { x: -4.5, dir: -1, speed: 20.0 }, { x: 0.0, dir: -1, speed: 16.5 }, { x: 5.0, dir: -1, speed: 13.0 }
  ];
  for (let i = 0; i < 24; i++) {
    const lane = laneConfigs[i % laneConfigs.length];
    const isBus = i % 6 === 0;
    const vGroup = new THREE.Group();
    vGroup.userData.noMerge = true;
    const w = isBus ? 2.5 : 1.85;
    const h = isBus ? 2.85 : 1.35;
    const l = isBus ? 9.5 : 4.3;
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(w, h * 0.58, l), isBus ? busChassisMat : carChassisMats[i % carChassisMats.length]);
    chassis.position.y = h * 0.34;
    const cabinMesh = new THREE.Mesh(new THREE.BoxGeometry(w * 0.88, h * 0.44, l * (isBus ? 0.94 : 0.54)), vehicleCabinMat);
    cabinMesh.position.y = h * 0.78;
    const hl = new THREE.Mesh(new THREE.BoxGeometry(w * 0.8, 0.16, 0.08), headMat);
    hl.position.set(0, 0.5, (l * 0.5 + 0.02) * lane.dir);
    const tl = new THREE.Mesh(new THREE.BoxGeometry(w * 0.8, 0.16, 0.08), tailMat);
    tl.position.set(0, 0.55, -(l * 0.5 + 0.02) * lane.dir);
    vGroup.add(chassis, cabinMesh, hl, tl);
    vGroup.position.set(lane.x, -6.5, -180 + ((i * 31) % 360));
    exteriorGroup.add(vGroup);
    trafficVehicles.push({ group: vGroup, dir: lane.dir, speed: lane.speed });
  }

  // MRT Bandar Utama (SBK09) Viaduct & Kajang Line Train
  const viaductBeam = new THREE.Mesh(new THREE.BoxGeometry(620, 1.35, 6.2), new THREE.MeshStandardMaterial({ color: '#64748b', roughness: 0.8 }));
  viaductBeam.position.set(-20, 8.2, 58);
  exteriorGroup.add(viaductBeam);

  const mrtTrain = new THREE.Group();
  mrtTrain.userData.noMerge = true;
  mrtTrain.position.set(-220, 10.0, 58);
  const mrtCoachMat = new THREE.MeshStandardMaterial({ color: '#e2e8f0', roughness: 0.25, metalness: 0.6 });
  const mrtWinMat = new THREE.MeshBasicMaterial({ color: '#bae6fd' });
  const mrtStripeMat = new THREE.MeshBasicMaterial({ color: '#2563eb' });
  for (let c = 0; c < 4; c++) {
    const coach = new THREE.Mesh(new THREE.BoxGeometry(15.5, 2.9, 2.85), mrtCoachMat);
    coach.position.x = c * 16.2;
    const winBand = new THREE.Mesh(new THREE.BoxGeometry(14.8, 0.85, 2.92), mrtWinMat);
    winBand.position.set(c * 16.2, 0.25, 0);
    const blueStripe = new THREE.Mesh(new THREE.BoxGeometry(15.55, 0.28, 2.9), mrtStripeMat);
    blueStripe.position.set(c * 16.2, -0.45, 0);
    mrtTrain.add(coach, winBand, blueStripe);
  }
  batchMovingSubtree(mrtTrain);
  exteriorGroup.add(mrtTrain);

  // Glazed Sky-Reflective Malaysian High-Rise Curtain-Wall Skyline (Sunlit Kuala Lumpur / Bandar Utama Glass Towers — ZERO muddy dark brick blocks!)
  function createGlazedHighRiseMaps(glassHex, spandrelHex, nightHex) {
    const makeMap = (isNight) => {
      const c = document.createElement('canvas');
      c.width = 256;
      c.height = 512;
      const ctx = c.getContext('2d');
      // Crisp sunlit sky-reflective glazing base gradient (or deep twilight glass at night)
      const bg = ctx.createLinearGradient(0, 0, 256, 512);
      if (isNight) {
        bg.addColorStop(0, '#1e293b');
        bg.addColorStop(1, '#0f172a');
      } else {
        bg.addColorStop(0, '#d8ecfb');
        bg.addColorStop(0.42, glassHex);
        bg.addColorStop(1, '#4a6b84');
      }
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 256, 512);
      // Diagonal sunlit sky/cloud specular streaks on glass curtain wall
      if (!isNight) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
        for (let s = -120; s < 520; s += 92) {
          ctx.beginPath();
          ctx.moveTo(0, s);
          ctx.lineTo(256, s + 95);
          ctx.lineTo(256, s + 132);
          ctx.lineTo(0, s + 37);
          ctx.closePath();
          ctx.fill();
        }
      }
      // Crisp horizontal aluminum floor spandrel bands + subtle glazed window bay mullions
      const floors = 16;
      const fh = 512 / floors;
      for (let f = 0; f < floors; f++) {
        const y = f * fh;
        // Floor spandrel strip
        ctx.fillStyle = isNight ? '#1e2530' : spandrelHex;
        ctx.fillRect(0, y, 256, 7);
        // Individual glazed office window bays
        for (let col = 0; col < 8; col++) {
          const x = col * 32;
          if (isNight && ((f * 7 + col * 13) % 5 === 0 || (f * 3 + col) % 7 === 1)) {
            ctx.fillStyle = nightHex;
            ctx.fillRect(x + 3, y + 9, 26, fh - 11);
          } else if (!isNight) {
            ctx.fillStyle = (f + col) % 3 === 0 ? 'rgba(255,255,255,0.14)' : 'rgba(20,40,62,0.16)';
            ctx.fillRect(x + 3, y + 9, 26, fh - 11);
          }
          // Slim vertical brushed aluminum mullion
          ctx.fillStyle = isNight ? '#334155' : 'rgba(232, 240, 248, 0.55)';
          ctx.fillRect(x, y, 2, fh);
        }
      }
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(1, 2);
      tex.anisotropy = 4;
      return tex;
    };
    const eC = document.createElement('canvas');
    eC.width = 128;
    eC.height = 256;
    const eCtx = eC.getContext('2d');
    eCtx.fillStyle = '#000000';
    eCtx.fillRect(0, 0, 128, 256);
    for (let f = 0; f < 16; f++) {
      for (let col = 0; col < 8; col++) {
        if ((f * 7 + col * 13) % 5 === 0 || (f * 3 + col) % 7 === 1) {
          eCtx.fillStyle = nightHex;
          eCtx.fillRect(col * 16 + 2, f * 16 + 5, 12, 9);
        }
      }
    }
    const emissiveMap = new THREE.CanvasTexture(eC);
    emissiveMap.colorSpace = THREE.SRGBColorSpace;
    emissiveMap.wrapS = emissiveMap.wrapT = THREE.RepeatWrapping;
    emissiveMap.repeat.set(1, 2);
    return { dayMap: makeMap(false), nightMap: makeMap(true), emissiveMap };
  }

  const tealCurtain = createGlazedHighRiseMaps('#6ea9b0', '#dce6ec', '#fde68a');
  const blueCurtain = createGlazedHighRiseMaps('#7cb2db', '#e2ebf2', '#fed7aa');
  const slateCurtain = createGlazedHighRiseMaps('#a6bccf', '#e8eef2', '#fef3c7');
  const dynamicTowerMats = [];
  const towerMatCache = new Map();
  const towerCrownMatCache = new Map();
  const towerMechCapMat = new THREE.MeshStandardMaterial({ color: '#cfd8e2', roughness: 0.30, metalness: 0.72, envMapIntensity: 1.25 });

  function addCurtainTower(x, z, w, h, d, maps, crownHex, stepped = false) {
    const bGroup = new THREE.Group();
    bGroup.position.set(x, -6.5, z);
    let mat = towerMatCache.get(maps);
    if (!mat) {
      mat = new THREE.MeshStandardMaterial({
        color: '#eef6fc',
        map: maps.dayMap,
        emissive: '#ffe0a8',
        emissiveMap: maps.emissiveMap,
        emissiveIntensity: 0.12,
        roughness: 0.16,
        metalness: 0.76,
        envMapIntensity: 1.60
      });
      towerMatCache.set(maps, mat);
      dynamicTowerMats.push({ mat, maps });
    }
    let crownMat = towerCrownMatCache.get(crownHex);
    if (!crownMat) {
      crownMat = new THREE.MeshStandardMaterial({
        color: '#dce4ec',
        emissive: crownHex,
        emissiveIntensity: 0.16,
        roughness: 0.24,
        metalness: 0.78,
        envMapIntensity: 1.35
      });
      towerCrownMatCache.set(crownHex, crownMat);
    }
    const mainT = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mainT.position.y = h * 0.5;
    bGroup.add(mainT);

    // Sleek vertical silver-aluminum architectural corner fins catching Malaysian daylight
    for (const fx of [-w * 0.48, w * 0.48]) {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.65, h + 1.8, d + 0.6), towerMechCapMat);
      fin.position.set(fx, h * 0.5 + 0.9, 0);
      bGroup.add(fin);
    }

    if (stepped) {
      const upperT = new THREE.Mesh(new THREE.BoxGeometry(w * 0.68, h * 0.22, d * 0.76), mat);
      upperT.position.y = h + h * 0.11;
      const crown = new THREE.Mesh(new THREE.BoxGeometry(w * 0.74, 1.4, d * 0.82), crownMat);
      crown.position.y = h * 1.22 + 0.65;
      const mechCap = new THREE.Mesh(new THREE.BoxGeometry(w * 0.42, 2.6, d * 0.42), towerMechCapMat);
      mechCap.position.y = h * 1.22 + 2.4;
      bGroup.add(upperT, crown, mechCap);
    } else {
      const mechPent = new THREE.Mesh(new THREE.BoxGeometry(w * 0.54, 3.2, d * 0.54), towerMechCapMat);
      mechPent.position.y = h + 1.6;
      const crown = new THREE.Mesh(new THREE.BoxGeometry(w + 0.7, 1.3, d + 0.7), crownMat);
      crown.position.y = h + 0.55;
      bGroup.add(mechPent, crown);
    }
    exteriorGroup.add(bGroup);
  }

  // Flagship ONE WORLD HOTEL BANDAR UTAMA (Authentic Stepped Sandstone / Champagne Resort Tower + Curved Podium + Illuminated Roof Sign!)
  const oneWorldTex = createOneWorldHotelTexture();
  const oneWorldMat = new THREE.MeshStandardMaterial({
    map: oneWorldTex.map,
    emissive: '#ffffff',
    emissiveMap: oneWorldTex.emissiveMap,
    emissiveIntensity: 0.12,
    roughness: 0.36,
    metalness: 0.24,
    envMapIntensity: 1.15
  });
  {
    const owh = new THREE.Group();
    owh.position.set(-12, -6.5, -88);
    // Grand stepped sandstone podium + central 5-star hotel slab + champagne crown cornice
    const podium = new THREE.Mesh(new THREE.BoxGeometry(64, 24, 34), oneWorldMat);
    podium.position.y = 12;
    const towerMain = new THREE.Mesh(new THREE.BoxGeometry(48, 62, 24), oneWorldMat);
    towerMain.position.y = 48;
    const towerUpper = new THREE.Mesh(new THREE.BoxGeometry(34, 16, 19), oneWorldMat);
    towerUpper.position.y = 85;
    const cornice = new THREE.Mesh(new THREE.BoxGeometry(37, 2.2, 21), new THREE.MeshStandardMaterial({ color: '#d4af37', roughness: 0.35, metalness: 0.65 }));
    cornice.position.y = 94;
    // Illuminated ONE WORLD HOTEL rooftop fascia sign facing 1 Utama Upper Roof!
    const owhSignMat = new THREE.MeshBasicMaterial({ map: createSignBoardTexture('ONE WORLD HOTEL', '★★★★★  BANDAR UTAMA • PETALING JAYA', '#1e293b', '#fde68a', '#fbbf24') });
    const owhSign = new THREE.Mesh(new THREE.BoxGeometry(32, 6.2, 0.8), [steelDarkMat, steelDarkMat, steelDarkMat, steelDarkMat, owhSignMat, owhSignMat]);
    owhSign.position.set(0, 98.2, 10.2);
    owh.add(podium, towerMain, towerUpper, cornice, owhSign);
    exteriorGroup.add(owh);
  }

  // Flagship Bandar Utama Neighbor Towers (1 First Ave, Plaza IBM/KPMG, 1 Powerhouse)
  addCurtainTower(48, 92, 34, 88, 24, blueCurtain, '#fcd34d', true);    // 1 First Avenue
  addCurtainTower(-62, 86, 28, 76, 24, slateCurtain, '#fde68a', false); // Plaza IBM / KPMG
  addCurtainTower(-188, 82, 38, 74, 24, blueCurtain, '#fbbf24', false); // 1 Powerhouse

  // Dense Petaling Jaya / Bandar Utama / Damansara Urban Mid-Rise Skirt — CLEAR east corridor to Petronas Twin Towers & Merdeka 118!
  const pjTowers = [
    [-225, -108, 36, 56, 26], [-172, -118, 34, 64, 26], [-120, -135, 32, 66, 26], [-55, -145, 28, 82, 24],
    [55, -130, 34, 74, 24], [125, -145, 30, 88, 26], [255, -108, 28, 72, 24], [285, -92, 30, 68, 26],
    [285, 86, 28, 74, 24], [265, 112, 34, 84, 26], [335, -98, 26, 86, 24], [345, 92, 28, 96, 24],
    [195, 125, 30, 70, 24], [-135, 135, 32, 68, 24],
    [-95, -92, 36, 48, 24], [32, -98, 32, 54, 24], [95, -96, 38, 52, 24], [168, -94, 34, 58, 24],
    // Low-rise urban skirt below Eastern KL skyline (height 34-40m so Petronas Skybridge at y=82m shines 100% UNOBSTRUCTED!)
    [225, -62, 32, 36, 22], [230, -16, 28, 32, 22], [235, 32, 34, 34, 22], [220, 82, 30, 46, 24],
    [135, 96, 36, 48, 24], [85, 108, 32, 56, 24], [-10, 106, 38, 50, 24], [-115, 98, 36, 52, 24]
  ];
  pjTowers.forEach(([x, z, w, h, d], idx) => {
    const m = idx % 3 === 0 ? tealCurtain : idx % 3 === 1 ? blueCurtain : slateCurtain;
    addCurtainTower(x, z, w, h, d, m, idx % 2 === 0 ? '#fde68a' : '#fdba74', idx % 2 === 0);
  });

  // Distant Selangor Green Horizon Hills STRICTLY at radius 470-560m (ZERO intrusion into mall wings x: -188..+178!)
  const canopyBandMat = new THREE.MeshStandardMaterial({ color: '#1b4332', roughness: 0.92 });
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2;
    const rad = 470 + (i % 3) * 45;
    const hill = new THREE.Mesh(new THREE.SphereGeometry(46 + (i % 3) * 10, 12, 8), canopyBandMat);
    hill.scale.set(1.15, 0.34, 1.0);
    hill.position.set(Math.cos(a) * rad, -6.5, Math.sin(a) * rad);
    exteriorGroup.add(hill);
  }

  function setSkylineTimeOfDay(weatherIdx) {
    const isDarkOrSunset = weatherIdx === 1 || weatherIdx === 2;
    for (const item of dynamicTowerMats) {
      item.mat.map = isDarkOrSunset ? item.maps.nightMap : item.maps.dayMap;
      item.mat.emissiveIntensity = weatherIdx === 2 ? 0.72 : weatherIdx === 1 ? 0.42 : 0.22;
      item.mat.needsUpdate = true;
    }
    oneWorldMat.emissiveIntensity = weatherIdx === 2 ? 0.68 : weatherIdx === 1 ? 0.32 : 0.12;
  }

  // Monumental Eastern KL Horizon (Detailed Glazed Petronas Twin Towers KLCC, Faceted Merdeka 118, Menara KL & Sunlit Reflective Curtain Walls!)
  {
    const klSteelMat = new THREE.MeshStandardMaterial({
      color: '#e4edf5',
      map: slateCurtain.dayMap,
      emissive: '#f6d1a4',
      emissiveMap: slateCurtain.emissiveMap,
      emissiveIntensity: 0.16,
      roughness: 0.18,
      metalness: 0.86,
      envMapIntensity: 1.65
    });
    const klGlassMat = new THREE.MeshStandardMaterial({
      color: '#88b6d8',
      map: blueCurtain.dayMap,
      emissive: '#f2ca9c',
      emissiveMap: blueCurtain.emissiveMap,
      emissiveIntensity: 0.18,
      roughness: 0.14,
      metalness: 0.84,
      envMapIntensity: 1.75
    });
    const klSpireMat = new THREE.MeshStandardMaterial({
      color: '#f1f5f9',
      emissive: '#ffdfb0',
      emissiveIntensity: 0.18,
      roughness: 0.20,
      metalness: 0.90,
      envMapIntensity: 1.60
    });
    dynamicTowerMats.push({ mat: klSteelMat, maps: slateCurtain }, { mat: klGlassMat, maps: blueCurtain });

    // Petronas Twin Towers (KLCC): Authentic 8-lobed tiered stainless-and-glass shafts + double-deck skybridge + arched legs + pinnacles!
    for (const tz of [315, 339]) {
      const tiers = [
        { rT: 8.6, rB: 9.2, h: 74, y: 31 },
        { rT: 7.4, rB: 8.2, h: 44, y: 90 },
        { rT: 6.1, rB: 7.0, h: 34, y: 129 },
        { rT: 4.5, rB: 5.7, h: 28, y: 160 },
        { rT: 2.6, rB: 4.0, h: 20, y: 184 }
      ];
      for (const tr of tiers) {
        const seg = new THREE.Mesh(new THREE.CylinderGeometry(tr.rT, tr.rB, tr.h, 16), klSteelMat);
        seg.position.set(440, tr.y, tz);
        const ringBand = new THREE.Mesh(new THREE.CylinderGeometry(tr.rT + 0.35, tr.rT + 0.35, 1.8, 16), klSpireMat);
        ringBand.position.set(440, tr.y + tr.h * 0.5, tz);
        exteriorGroup.add(seg, ringBand);
      }
      const pinnacle = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 1.35, 36, 12), klSpireMat);
      pinnacle.position.set(440, 212, tz);
      const crownOrb = new THREE.Mesh(new THREE.SphereGeometry(2.0, 12, 8), klSpireMat);
      crownOrb.position.set(440, 196, tz);
      exteriorGroup.add(pinnacle, crownOrb);
    }
    const klccBridge = new THREE.Mesh(new THREE.BoxGeometry(3.8, 3.6, 24), klSpireMat);
    klccBridge.position.set(440, 82, 327);
    const bridgeLegL = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.55, 28, 8), klSpireMat);
    bridgeLegL.position.set(440, 68, 322);
    bridgeLegL.rotation.x = 0.42;
    const bridgeLegR = bridgeLegL.clone();
    bridgeLegR.position.z = 332;
    bridgeLegR.rotation.x = -0.42;
    exteriorGroup.add(klccBridge, bridgeLegL, bridgeLegR);

    // Merdeka 118 — Authentic Multi-Faceted Crystalline Diamond Glass Facade & Asymmetric Tapered Spire at x = 465, z = +392!
    const m118Base = new THREE.Mesh(new THREE.CylinderGeometry(11.5, 15.2, 82, 6), klGlassMat);
    m118Base.position.set(465, 35, 392);
    m118Base.rotation.y = Math.PI / 6;
    const m118Mid = new THREE.Mesh(new THREE.CylinderGeometry(7.2, 11.4, 68, 6), klGlassMat);
    m118Mid.position.set(465, 110, 392);
    m118Mid.rotation.y = Math.PI / 6 + 0.15;
    const m118Crown = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 7.0, 56, 5), klGlassMat);
    m118Crown.position.set(465, 172, 391);
    const m118Spire = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 1.8, 72, 8), klSpireMat);
    m118Spire.position.set(465, 232, 390);
    exteriorGroup.add(m118Base, m118Mid, m118Crown, m118Spire);

    // Menara KL (KL Tower) with stepped fluted concrete shaft, multi-deck Islamic Muqarnas pod & antenna spire at x = 420, z = +365!
    const klShaft = new THREE.Mesh(new THREE.CylinderGeometry(2.8, 4.2, 118, 16), klSteelMat);
    klShaft.position.set(420, 53, 365);
    const klPodBot = new THREE.Mesh(new THREE.CylinderGeometry(8.6, 4.4, 7, 16), klSpireMat);
    klPodBot.position.set(420, 115, 365);
    const klPod = new THREE.Mesh(new THREE.CylinderGeometry(9.2, 8.6, 12, 16), klGlassMat);
    klPod.position.set(420, 124, 365);
    const klPodTop = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 8.8, 6, 16), klSpireMat);
    klPodTop.position.set(420, 133, 365);
    const klNeedle = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 1.1, 46, 10), klSpireMat);
    klNeedle.position.set(420, 158, 365);
    exteriorGroup.add(klShaft, klPodBot, klPod, klPodTop, klNeedle);
  }

  // Protect animated & dynamically themed materials from being merged/baked or interned across static chunks
  pjpacCofferMat.userData = { ...(pjpacCofferMat.userData || {}), animated: true, noIntern: true, noVertexPbr: true };
  stagePrimaryMat.userData = { ...(stagePrimaryMat.userData || {}), animated: true, noIntern: true, noVertexPbr: true };
  stageGoldMat.userData = { ...(stageGoldMat.userData || {}), animated: true, noIntern: true, noVertexPbr: true };
  stageLanternMat.userData = { ...(stageLanternMat.userData || {}), animated: true, noIntern: true, noVertexPbr: true };
  oneWorldMat.userData = { ...(oneWorldMat.userData || {}), animated: true, noIntern: true, noVertexPbr: true, noAtlasBake: true };
  for (let i = 0; i < dynamicTowerMats.length; i++) {
    dynamicTowerMats[i].mat.userData = { ...(dynamicTowerMats[i].mat.userData || {}), animated: true, noIntern: true, noVertexPbr: true, noAtlasBake: true };
  }
  for (let i = 0; i < waterfallRippleRings.length; i++) {
    waterfallRippleRings[i].mat.userData = { ...(waterfallRippleRings[i].mat.userData || {}), animated: true, noIntern: true };
  }
  for (let i = 0; i < waterfallMistPuffs.length; i++) {
    waterfallMistPuffs[i].mat.userData = { ...(waterfallMistPuffs[i].mat.userData || {}), animated: true, noIntern: true };
  }
  for (let i = 0; i < bridgeMistPuffs.length; i++) {
    bridgeMistPuffs[i].mat.userData = { ...(bridgeMistPuffs[i].mat.userData || {}), animated: true, noIntern: true };
  }

  // Batch static sub-meshes inside animated subtrees (chandelier, aquarium orbits, surfer, flyer, MRT, traffic!)
  batchMovingSubtree(chandelierGroup);
  if (rainforestGroup.userData.aquariumOrbit) {
    batchMovingSubtree(rainforestGroup.userData.aquariumOrbit);
    rainforestGroup.userData.aquariumOrbit.userData.noMerge = true;
  }
  if (rainforestGroup.userData.tetraSchoolOrbit) {
    batchMovingSubtree(rainforestGroup.userData.tetraSchoolOrbit);
    rainforestGroup.userData.tetraSchoolOrbit.userData.noMerge = true;
  }
  batchMovingSubtree(surferGroup);
  batchMovingSubtree(flyerGroup);
  batchMovingSubtree(mrtTrain);
  for (let vi = 0; vi < trafficVehicles.length; vi++) {
    batchMovingSubtree(trafficVehicles[vi].group);
  }
  carGroup.userData.noMerge = true;
  surferGroup.userData.noMerge = true;
  flyerGroup.userData.noMerge = true;
  mrtTrain.userData.noMerge = true;

  const animatedExclusionList = [
    chandelierGroup,
    carGroup,
    surferGroup,
    flyerGroup,
    mrtTrain,
    instKoiBody,
    instKoiSpot,
    instKoiPec,
    instKoiTail,
    waveRamp,
    rainforestGroup.userData.aquariumOrbit,
    rainforestGroup.userData.tetraSchoolOrbit,
    ...flowFoamCrests.map((f) => f.mesh),
    ...bridgePlanks.map((b) => b.mesh),
    ...bridgeMistPuffs.map((m) => m.mesh),
    ...rollerSkaters.map((s) => s.group),
    ...bowlingBalls.map((b) => b.mesh),
    ...trafficVehicles.map((v) => v.group),
    ...waterfallRippleRings.map((r) => r.mesh),
    ...waterfallMistPuffs.map((m) => m.mesh)
  ].filter(Boolean);
  for (const animNode of animatedExclusionList) {
    animNode.userData.noMerge = true;
  }

  // Compile EVERY direct child attraction zone via unified indexed + Vertex-PBR chunkCompiler & global materialRegistry!
  for (let i = 0; i < root.children.length; i++) {
    const zoneGrp = root.children[i];
    if (zoneGrp && zoneGrp.isGroup) {
      internSubtreeMaterials(zoneGrp);
      compileStaticBatch(zoneGrp, {
        excludeObjects: animatedExclusionList,
        ignoreVisibility: true,
        repackStandaloneCanvases: true
      });
    }
  }

  const animatedNodeSet = new Set(animatedExclusionList);

  // Freeze static matrices across ALL non-animated attraction subtrees (protects SkinnedMesh, Bones, and animated actors!)
  // Inside update(dt), visible animated actors explicitly call .updateMatrix() / .updateMatrixWorld(true) so scene.matrixWorldAutoUpdate=false works cleanly!
  freezeStaticSubtree(root, animatedNodeSet);
  for (let i = 0; i < rollerSkaters.length; i++) {
    rollerSkaters[i].group.traverse((n) => { n.matrixAutoUpdate = true; });
  }

  function getRainbowBridgeSwayY(px, pz, elapsed, floorIndex = 3) {
    if (floorIndex !== 3) return 0;
    const rb = BOUNDS.rainbowBridge2F;
    if (px >= rb.xMin && px <= rb.xMax && pz >= rb.zMin && pz <= rb.zMax) {
      const midFactor = Math.cos((pz / 13.6) * (Math.PI * 0.5));
      return Math.sin(elapsed * 3.8) * 0.065 * midFactor - 0.08 * midFactor;
    }
    return 0;
  }

  function update(dt, elapsed, playerPos) {
    if (rainforestGroup.visible) {
      koiWaterMat.uniforms.uTime.value = elapsed;
      waterfallMat.uniforms.uTime.value = elapsed;

      if (feedTimer > 0) feedTimer -= dt;
      for (let ki = 0; ki < koiList.length; ki++) {
        const k = koiList[ki];
        if (feedTimer > 0 && activeFeedTarget) {
          const dx = activeFeedTarget.x - k.x;
          const dz = activeFeedTarget.y - k.z;
          const targetAng = Math.atan2(dx, dz);
          let diff = targetAng - k.angle;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          k.angle += diff * Math.min(1, dt * 3.8);
        } else {
          k.angle += Math.sin(elapsed * 0.7 + k.turnSeed) * dt * 0.85;
        }
        const spd = feedTimer > 0 ? k.speed * 2.1 : k.speed;
        k.x += Math.sin(k.angle) * spd * dt;
        k.z += Math.cos(k.angle) * spd * dt;
        if (k.x < kp.xMin + 1.4) k.angle = Math.PI * 0.5;
        if (k.x > kp.xMax - 1.4) k.angle = -Math.PI * 0.5;
        if (k.z < kp.zMin + 1.4) k.angle = 0;
        if (k.z > kp.zMax - 1.4) k.angle = Math.PI;
        k.y = Math.min(koiWaterY - 0.10, k.baseY + (feedTimer > 0 ? Math.max(0, Math.sin(elapsed * 9 + k.turnSeed)) * 0.07 : 0));

        _koiDummy.position.set(k.x, k.y, k.z);
        _koiDummy.rotation.set(0, k.angle, 0);
        _koiDummy.scale.setScalar(k.scale);
        _koiDummy.updateMatrix();
        instKoiBody.setMatrixAt(ki, _koiDummy.matrix);
        instKoiSpot.setMatrixAt(ki, _koiDummy.matrix);
        instKoiPec.setMatrixAt(ki, _koiDummy.matrix);

        const tailWag = Math.sin(elapsed * (feedTimer > 0 ? 18 : 9) + k.turnSeed) * 0.38;
        _koiTailDummy.position.set(k.x - Math.sin(k.angle) * 0.32 * k.scale, k.y, k.z - Math.cos(k.angle) * 0.32 * k.scale);
        _koiTailDummy.rotation.set(0, k.angle + tailWag, 0);
        _koiTailDummy.scale.setScalar(k.scale);
        _koiTailDummy.updateMatrix();
        instKoiTail.setMatrixAt(ki, _koiTailDummy.matrix);
      }
      instKoiBody.instanceMatrix.needsUpdate = true;
      instKoiSpot.instanceMatrix.needsUpdate = true;
      instKoiPec.instanceMatrix.needsUpdate = true;
      instKoiTail.instanceMatrix.needsUpdate = true;

      for (let i = pelletMeshes.length - 1; i >= 0; i--) {
        const p = pelletMeshes[i];
        p.life -= dt;
        p.vy -= 9.8 * dt;
        p.mesh.position.x += p.vx * dt;
        p.mesh.position.y = Math.max(koiWaterY, p.mesh.position.y + p.vy * dt);
        p.mesh.position.z += p.vz * dt;
        p.mesh.updateMatrix();
        p.mesh.updateMatrixWorld(true);
        if (p.life <= 0) {
          rainforestGroup.remove(p.mesh);
          pelletMeshes.splice(i, 1);
        }
      }

      if (rainforestGroup.userData.aquariumOrbit) {
        rainforestGroup.userData.aquariumOrbit.rotation.y = elapsed * 0.35;
        rainforestGroup.userData.aquariumOrbit.updateMatrix();
        rainforestGroup.userData.aquariumOrbit.updateMatrixWorld(true);
      }
      if (rainforestGroup.userData.tetraSchoolOrbit) {
        rainforestGroup.userData.tetraSchoolOrbit.rotation.y = -elapsed * 0.62;
        rainforestGroup.userData.tetraSchoolOrbit.position.y = 1.95 + Math.sin(elapsed * 1.4) * 0.14;
        rainforestGroup.userData.tetraSchoolOrbit.updateMatrix();
        rainforestGroup.userData.tetraSchoolOrbit.updateMatrixWorld(true);
      }
      wfFoamTex.offset.y = -(elapsed * 1.35) % 1.0;
      for (let ri = 0; ri < waterfallRippleRings.length; ri++) {
        const r = waterfallRippleRings[ri];
        const cyc = (elapsed * 0.65 + r.phase) % 1.0;
        const sc = 0.65 + cyc * 0.85;
        r.mesh.scale.set(1.18 * sc, 0.82 * sc, 0.35);
        r.mesh.updateMatrix();
        r.mesh.updateMatrixWorld(true);
        r.mat.opacity = (1.0 - cyc) * 0.42;
      }
      for (let mi = 0; mi < waterfallMistPuffs.length; mi++) {
        const m = waterfallMistPuffs[mi];
        const cyc = (elapsed * 0.45 + m.phase) % 1.0;
        m.mesh.position.set(
          m.baseX + Math.sin(elapsed * 0.9 + m.phase) * 0.22,
          m.baseY + cyc * 0.55,
          m.baseZ - cyc * 0.28
        );
        m.mesh.scale.setScalar(0.85 + cyc * 0.45);
        m.mesh.updateMatrix();
        m.mesh.updateMatrixWorld(true);
        m.mat.opacity = Math.sin(cyc * Math.PI) * 0.38;
      }

      const playerOnBridge =
        playerPos &&
        Math.abs(playerPos.y - 18.0) < 2.2 &&
        playerPos.x >= 36.0 &&
        playerPos.x <= 40.0 &&
        Math.abs(playerPos.z) <= 14.0;
      for (let bi = 0; bi < bridgePlanks.length; bi++) {
        const bp = bridgePlanks[bi];
        const arch = Math.sin(bp.u * Math.PI);
        const sway = playerOnBridge ? Math.sin(elapsed * 4.2 + bp.u * 4.0) * 0.055 : Math.sin(elapsed * 1.5 + bp.u * 3.0) * 0.015;
        bp.mesh.position.y = -0.06 * arch + sway * arch;
        bp.mesh.updateMatrix();
        bp.mesh.updateMatrixWorld(true);
      }

      if (!playerPos || (Math.abs(playerPos.x - 38.0) < 48 && playerPos.y >= 10.0 && playerPos.y <= 30.0)) {
        for (let mi = 0; mi < bridgeMistPuffs.length; mi++) {
          const m = bridgeMistPuffs[mi];
          const cyc = (elapsed * 0.32 + m.phase) % 1.0;
          m.mesh.position.set(
            m.baseX - m.side * cyc * 1.35,
            m.baseY + cyc * 0.85,
            m.baseZ + Math.sin(elapsed * 0.75 + m.phase * 6.28) * 0.35
          );
          m.mesh.scale.setScalar(0.75 + cyc * 0.65);
          m.mesh.updateMatrix();
          m.mesh.updateMatrixWorld(true);
          m.mat.opacity = Math.sin(cyc * Math.PI) * 0.22;
        }
      }
    }

    // Smooth cobalt (#1d4ed8) -> electric cyan (#06b6d4) architectural color shift on 2F PJPAC Skybridge backlit ceiling coffers!
    if (pjpacSkybridgeGroup.visible) {
      const mix = 0.5 + 0.5 * Math.sin(elapsed * 0.65);
      pjpacCofferMat.emissive.setRGB(
        0.114 * (1 - mix) + 0.024 * mix,
        0.306 * (1 - mix) + 0.714 * mix,
        0.847 * (1 - mix) + 0.831 * mix
      );
      pjpacCofferMat.color.setRGB(
        0.25 * (1 - mix) + 0.22 * mix,
        0.52 * (1 - mix) + 0.84 * mix,
        0.96 * (1 - mix) + 0.94 * mix
      );
    }

    if (rollerwaGroup.visible) {
      for (let si = 0; si < rollerSkaters.length; si++) {
        const sk = rollerSkaters[si];
        const a = elapsed * 1.15 + sk.phase;
        sk.group.position.set(Math.cos(a) * 3.8, 0.08, Math.sin(a) * 8.6);
        sk.group.rotation.y = -a;
        if (sk.mixer) sk.mixer.update(dt * 1.1);
        sk.group.updateMatrixWorld(true);
      }
    }

    if (bowlGroup.visible) {
      for (let bi = 0; bi < bowlingBalls.length; bi++) {
        const bb = bowlingBalls[bi];
        const t = (elapsed * 0.85 + bb.offset) % 1.0;
        bb.mesh.position.z = -2.15 + t * 3.95;
        bb.mesh.updateMatrix();
        bb.mesh.updateMatrixWorld(true);
      }
    }

    if (stageGroup.visible) {
      chandelierGroup.rotation.y = Math.sin(elapsed * 0.25) * 0.08;
      chandelierGroup.position.y = Math.sin(elapsed * 0.9) * 0.08;
      chandelierGroup.updateMatrix();
      chandelierGroup.updateMatrixWorld(true);
    }

    if (turntableGroup.visible) {
      carGroup.rotation.y = -2.42 + elapsed * 0.12;
      const targetDoor = carDoorsOpen ? 1.08 : 0.0;
      carDoorAngle += (targetDoor - carDoorAngle) * Math.min(1, dt * 4.5);
      leftDoorPivot.rotation.z = -carDoorAngle;
      leftDoorPivot.rotation.y = -carDoorAngle * 0.24;
      rightDoorPivot.rotation.z = -carDoorAngle;
      rightDoorPivot.rotation.y = carDoorAngle * 0.24;
      carGroup.updateMatrix();
      carGroup.updateMatrixWorld(true);
    }

    if (flowRiderGroup.visible) {
      flowWaveMat.uniforms.uTime.value = elapsed;
      if (surfTrickTimer > 0) {
        surfTrickTimer = Math.max(0, surfTrickTimer - dt);
        flowWaveMat.uniforms.uBoost.value = surfTrickTimer > 0 ? 1.0 : 0.0;
      }
      const carveX = Math.sin(elapsed * 1.9 + 0.62) * 3.2;
      const jumpY = surfTrickTimer > 0 ? Math.sin((surfTrickTimer / 2.6) * Math.PI) * 0.95 : 0;
      const surfZ = 0.72 + Math.cos(elapsed * 1.3) * 0.36;
      const surfU = THREE.MathUtils.clamp((-surfZ + 4.1) / 8.2, 0, 1);
      const surfBaseY = Math.pow(surfU, 1.85) * 2.32 + 0.22;
      surferGroup.position.set(carveX, surfBaseY + jumpY, surfZ);
      surferGroup.rotation.x = 0.26;
      surferGroup.rotation.z = -Math.cos(elapsed * 1.9 + 0.62) * 0.24;
      surferGroup.rotation.y = surfTrickTimer > 0 ? (1 - surfTrickTimer / 2.6) * Math.PI * 4 : Math.cos(elapsed * 1.9 + 0.62) * 0.35;
      surferGroup.updateMatrix();
      surferGroup.updateMatrixWorld(true);
      for (let fi = 0; fi < flowFoamCrests.length; fi++) {
        const fc = flowFoamCrests[fi];
        fc.mesh.position.y = 2.35 + Math.sin(elapsed * 5.2 + fc.phase) * 0.12;
        fc.mesh.scale.set(1.0 + Math.sin(elapsed * 4.1 + fc.phase) * 0.12, 1.0, 1.0);
        fc.mesh.updateMatrix();
        fc.mesh.updateMatrixWorld(true);
      }
    }

    if (airRiderGroup.visible) {
      windVortexMat.uniforms.uTime.value = elapsed;
      const targetFlyY = windPresets[windPresetIdx].targetH + Math.sin(elapsed * 2.3) * 0.32;
      flyerGroup.position.y += (targetFlyY - flyerGroup.position.y) * Math.min(1, dt * 2.5);
      flyerGroup.rotation.y = elapsed * (0.9 * windPresets[windPresetIdx].factor);
      flyerGroup.position.x = Math.cos(elapsed * 1.7) * 0.45;
      flyerGroup.position.z = Math.sin(elapsed * 1.7) * 0.45;
      flyerGroup.updateMatrix();
      flyerGroup.updateMatrixWorld(true);
    }

    if (exteriorGroup.visible) {
      for (let vi = 0; vi < trafficVehicles.length; vi++) {
        const v = trafficVehicles[vi];
        v.group.position.z += v.dir * v.speed * dt;
        if (v.dir > 0 && v.group.position.z > 180) v.group.position.z = -180;
        if (v.dir < 0 && v.group.position.z < -180) v.group.position.z = 180;
        v.group.updateMatrix();
        v.group.updateMatrixWorld(true);
      }
      mrtTrain.position.x += 26.0 * dt;
      if (mrtTrain.position.x > 250) mrtTrain.position.x = -270;
      mrtTrain.updateMatrix();
      mrtTrain.updateMatrixWorld(true);
    }
  }

  // Explicit Per-Zone Spatial & Floor Visibility Registry (drives 60+ FPS culling across all 7 floors & 5 wings!)
  root.updateMatrixWorld(true);
  const openAtriumSet = new Set([
    rainforestGroup,
    turntableGroup,
    stageGroup,
    flowRiderGroup,
    chessCourtyardGroup,
    sarangGroup,
    skywalkerGroup,
    starshipGroup
  ]);
  const zoneCullRegistry = [];
  const _attrBox = new THREE.Box3();

  function yToFloorIndex(yVal) {
    let best = 0;
    let bestD = Infinity;
    for (let fi = 0; fi < FLOORS.length; fi++) {
      const d = Math.abs(FLOORS[fi].y - yVal);
      if (d < bestD) {
        bestD = d;
        best = fi;
      }
    }
    return best;
  }

  for (let i = 0; i < root.children.length; i++) {
    const ch = root.children[i];
    if (!ch || ch.isLight) continue;
    _attrBox.setFromObject(ch);
    if (_attrBox.isEmpty()) continue;

    const isGarden = ch === gardenGroup;
    const isExterior = ch === exteriorGroup;
    const isOpenAtrium = openAtriumSet.has(ch);
    const minX = _attrBox.min.x;
    const maxX = _attrBox.max.x;
    const cx = (minX + maxX) * 0.5;
    let minFloor = yToFloorIndex(_attrBox.min.y + 0.5);
    let maxFloor = yToFloorIndex(_attrBox.max.y - 0.5);
    if (ch === turntableGroup) {
      // 6-story open Oval atrium: LG car exhibition visible from LG through 4F balcony!
      minFloor = 0;
      maxFloor = 5;
    } else if (ch === rainforestGroup) {
      minFloor = 0;
      maxFloor = 5;
    } else if (ch === stageGroup) {
      minFloor = 0;
      maxFloor = 4;
    } else if (ch === rollerwaGroup) {
      // Enclosed 1F RollerWa vestibule & neon rink: strictly 1F (floor 2) ONLY — never leaks into LG/GF/2F FlowRider overlooks!
      minFloor = 2;
      maxFloor = 2;
    } else if (ch === flowRiderGroup) {
      // Open-air FlowRider courtyard visible from LG..3F curved balconies (including elevated 1F/2F POV-06!)
      minFloor = 0;
      maxFloor = 4;
    } else if (ch === chessCourtyardGroup) {
      minFloor = 1;
      maxFloor = 4;
    } else if (ch === sarangGroup || ch === skywalkerGroup) {
      // 2F Saranghae & 3F SKYWALKER glass deck mutually visible on 2F & 3F only (occluded by solid 2F slab on 1F!)
      minFloor = 3;
      maxFloor = 4;
    } else if (ch === starshipGroup) {
      // Capped cleanly under 3F slab (y_world <= 23.56m): strictly 2F (floor 3) ONLY — never pierces 3F!
      minFloor = 3;
      maxFloor = 3;
    } else if (ch === pjpacSkybridgeGroup) {
      // 2F PJPAC skybridge & lobby: strictly 2F (floor 3) ONLY!
      minFloor = 3;
      maxFloor = 3;
    }

    zoneCullRegistry.push({
      obj: ch,
      minX,
      maxX,
      cx,
      minFloor,
      maxFloor,
      isGarden,
      isExterior,
      isOpenAtrium
    });
  }

  let lastVisKey = '';
  function updateVisibility(floorIdx, px = 0, pz = 0, force = false) {
    const f = Number.isFinite(floorIdx) ? floorIdx : 1;
    const x = Number.isFinite(px) ? px : 0;
    const key = `${f}_${Math.round(x / 4)}`;
    if (!force && key === lastVisKey) return;
    lastVisKey = key;

    for (let i = 0; i < zoneCullRegistry.length; i++) {
      const e = zoneCullRegistry[i];
      if (e.isGarden) {
        // Upper Roof Secret Garden & Futsal/Padel (y=37): ONLY visible on 4F-5F EZ & Upper Roof!
        e.obj.visible = f >= 5;
        continue;
      }
      if (e.isExterior) {
        // Exterior skyline, MRT viaduct & Lebuh Bandar Utama road: visible on Upper Roof, 1UE exterior/Saranghae/PJPAC, Promenade glass bridge, or East Oval edge!
        e.obj.visible = f === 6 || x < -118 || (x > -34 && x < 20) || x > 128;
        continue;
      }
      const dx = x < e.minX ? e.minX - x : x > e.maxX ? x - e.maxX : 0;
      if (e.isOpenAtrium) {
        e.obj.visible = dx <= 95 && f >= e.minFloor && f <= e.maxFloor;
      } else {
        // Single-floor enclosed attractions & recessed indoor storefront showcases: active floor & local wing only!
        e.obj.visible = dx <= 82 && f >= e.minFloor && f <= e.maxFloor;
      }
    }
    // Lazy-stream heavy 1.68 MB / 358k-tri ferrari.glb ONLY when player visits LG/GF or approaches the Oval (x > 95) on Balanced/High/Ultra!
    if (!ferrariLoadStarted && (f <= 1 || x > 95)) {
      ensureFerrariLoaded();
    }
  }

  function setActiveFloor(floorIdx, camPos = null, force = false) {
    const px = camPos && typeof camPos.x === 'number' ? camPos.x : 0;
    const pz = camPos && typeof camPos.z === 'number' ? camPos.z : 0;
    updateVisibility(floorIdx, px, pz, force);
  }

  return {
    root,
    ferrariReady,
    ensureFerrariLoaded,
    koiWaterMat,
    triggerKoiFeeding,
    cycleFestiveTheme,
    interactHypercar,
    triggerSurfTrick,
    cycleAirRiderSpeed,
    getRainbowBridgeSwayY,
    setSkylineTimeOfDay,
    updateVisibility,
    setActiveFloor,
    update
  };
}
