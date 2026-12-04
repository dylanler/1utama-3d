import * as THREE from 'three';

import * as MallLayout from './data/mallLayout.js';
const {
  FLOORS,
  BOUNDS,
  STORES,
  MALL_FACILITIES,
  KIOSKS,
  LANDMARKS,
  ESCALATOR_BANKS,
  ELEVATORS,
  LEVEL_VERIFICATION_SHOTS,
  getZoneInfo,
  isWalkableOnFloor,
  isAtriumVoid
} = MallLayout;

// Canonical Single-Source Void Helpers (delegates 1:1 to MallLayout exports once loaded, with locked fallback!)
const getFlowRiderVoid = (f) =>
  typeof MallLayout.getFlowRiderVoid === 'function'
    ? MallLayout.getFlowRiderVoid(f)
    : f === 1
      ? { xMin: -181.0, xMax: -169.8, zMin: -11.0, zMax: 6.2 }
      : null;
const getChessCourtyardVoid = (f) =>
  typeof MallLayout.getChessCourtyardVoid === 'function'
    ? MallLayout.getChessCourtyardVoid(f)
    : f === 2
      ? { xMin: -153.5, xMax: -135.2, zMin: 6.2, zMax: 15.2 }
      : f === 3 || f === 4
        ? { xMin: -148.5, xMax: -135.2, zMin: 7.4, zMax: 15.2 }
        : null;
const getPromenadeVoids = (f) =>
  typeof MallLayout.getPromenadeVoids === 'function'
    ? MallLayout.getPromenadeVoids(f)
    : f === 2
      ? [{ xMin: 0.4, xMax: 5.8, zMin: -2.6, zMax: 2.6 }]
      : f === 3
        ? [
            { xMin: -16.2, xMax: -6.54, zMin: -2.25, zMax: 2.25 },
            { xMin: -3.2, xMax: 6.2, zMin: -2.9, zMax: 2.9 }
          ]
        : f === 4
          ? [{ xMin: -24.0, xMax: 6.5, zMin: -4.2, zMax: 4.2 }]
          : [];
const getHighstreetVoid = (f) =>
  typeof MallLayout.getHighstreetVoid === 'function'
    ? MallLayout.getHighstreetVoid(f)
    : f === 3 || f === 4
      ? { xMin: 70.0, xMax: 100.0, zMin: -6.2, zMax: 6.2 }
      : null;
const getOvalLiftBridgeBounds = (f) =>
  typeof MallLayout.getOvalLiftBridgeBounds === 'function'
    ? MallLayout.getOvalLiftBridgeBounds(f)
    : f === 6
      ? { xMin: 157.4, xMax: 158.7, zMin: -4.6, zMax: 4.6 }
      : f >= 1 && f <= 5
        ? { xMin: 154.0, xMax: 158.7, zMin: -4.6, zMax: 4.6 }
        : null;
import { setTextureAnisotropy } from './graphics/proceduralTextures.js';
import {
  createAtriumPMREM,
  createSkyDomeMaterial,
  AAAPostProcessShader
} from './graphics/shaders.js';
import { buildVFXSystem } from './graphics/vfxSystem.js';
import { buildMallArchitecture, batchStaticMeshesByMaterial } from './world/mallArchitecture.js';
import { buildTraversalSystems } from './world/traversalSystems.js';
import { buildIconicAttractions } from './world/iconicAttractions.js';
import { buildWorldFidelityModules } from './world/fidelity/index.js';
import { buildCrowdSystem } from './world/crowdSystem.js';
import { preloadRealisticHumans } from './world/humanRig.js';
import { PlayerController } from './systems/playerController.js';
import { MallAudioEngine } from './systems/audioEngine.js';
import {
  DEVICE_TIERS,
  getTierById,
  getTargetPixelRatioForTier,
  detectDeviceProfile,
  createFpsGovernor
} from './systems/deviceProfiler.js';

// ============================================================================
// 1. PROGRESSIVE NON-BLOCKING BOOT, RENDERER, HDR IBL & 3-TIER RENDER PIPELINE
// ============================================================================
(async function boot1Utama() {
  const bootStartMs = performance.now();
  let bootMs = 0;

  // Support both ?query and #hash deep-links (?store= / ?shot= / ?kiosk= / ?facility= / ?ultra=1 / ?perf=1)
  const bootSearchParams = new URLSearchParams(window.location.search);
  const bootHashRaw = (window.location.hash || '').replace(/^#/, '');
  const bootHashParams = bootHashRaw && bootHashRaw.includes('=') ? new URLSearchParams(bootHashRaw) : null;
  const getBootParam = (key) => (bootHashParams && bootHashParams.get(key)) ?? bootSearchParams.get(key);
  const isDeepLink = Boolean(
    getBootParam('store') || getBootParam('shot') || getBootParam('kiosk') || getBootParam('facility')
  );
  const qualityParamRaw = (getBootParam('quality') || '').toLowerCase();
  const explicitQualityId =
    getBootParam('cinematic') === '1' || getBootParam('post') === '1' || qualityParamRaw === 'cinematic'
      ? 'cinematic'
      : getBootParam('ultra') === '1' || qualityParamRaw === 'ultra'
        ? 'ultra'
        : getBootParam('perf') === '1' || qualityParamRaw === 'lite' || qualityParamRaw === 'performance' || qualityParamRaw === 'mobile'
          ? 'lite'
          : qualityParamRaw === 'balanced'
            ? 'balanced'
            : qualityParamRaw === 'high'
              ? 'high'
              : null;

  const introOverlayEl = document.getElementById('intro-overlay');
  const enterBtn = document.getElementById('btn-enter-mall');
  const mapIntroBtn = document.getElementById('btn-open-map-intro');
  const bootWrapEl = document.getElementById('boot-progress-wrap');
  const bootFillEl = document.getElementById('boot-progress-fill');
  const bootPctEl = document.getElementById('boot-progress-pct');
  const bootStatusEl = document.getElementById('boot-progress-status');
  const bootDevicePillEl = document.getElementById('boot-device-pill');

  if (enterBtn) {
    enterBtn.disabled = true;
    enterBtn.textContent = 'LOADING 1 UTAMA 3D...';
  }
  if (mapIntroBtn) {
    mapIntroBtn.disabled = true;
  }

  if (isDeepLink) {
    if (introOverlayEl) introOverlayEl.classList.add('hidden');
    document.body.classList.remove('modal-open');
  } else {
    document.body.classList.add('modal-open');
  }

  function setBootProgress(pct, statusText, isReady = false) {
    const clamped = Math.max(0, Math.min(100, Math.round(pct)));
    if (bootFillEl) bootFillEl.style.width = `${clamped}%`;
    if (bootPctEl) bootPctEl.textContent = `${clamped}%`;
    if (bootStatusEl) bootStatusEl.textContent = statusText;
    if (bootWrapEl) bootWrapEl.classList.toggle('is-ready', isReady);
  }

  const yieldFrame = () =>
    new Promise((resolve) => {
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        resolve();
      };
      if (typeof requestAnimationFrame === 'function') {
        requestAnimationFrame(finish);
      }
      setTimeout(finish, 32);
    });

  function resolveInitialFloorFromUrl() {
    const shotParam = getBootParam('shot');
    if (shotParam && /^\d+-\d+$/.test(shotParam)) {
      const lvl = Number(shotParam.split('-')[0]);
      if (lvl >= 0 && lvl < FLOORS.length) return lvl;
    }
    const storeParam = getBootParam('store');
    if (storeParam) {
      const q = storeParam.toLowerCase();
      const st =
        STORES.find((item) => item.id.toLowerCase() === q || item.lot.toLowerCase() === q) ||
        STORES.find((item) => item.lot.toLowerCase().split(/[-/]/).includes(q) || item.name.toLowerCase().includes(q));
      if (st && typeof st.floor === 'number') return st.floor;
    }
    const kioskParam = getBootParam('kiosk');
    if (kioskParam) {
      const q = kioskParam.toLowerCase();
      const k =
        KIOSKS.find((item) => item.id.toLowerCase() === q || item.lot.toLowerCase() === q) ||
        KIOSKS.find((item) => item.lot.toLowerCase().split(/[-/]/).includes(q) || item.name.toLowerCase().includes(q));
      if (k && typeof k.floor === 'number') return k.floor;
    }
    const facParam = getBootParam('facility');
    if (facParam) {
      const q = facParam.toLowerCase();
      const f =
        MALL_FACILITIES.find((item) => item.id.toLowerCase() === q || item.lot.toLowerCase() === q) ||
        MALL_FACILITIES.find((item) => item.name.toLowerCase().includes(q));
      if (f && typeof f.floor === 'number') return f.floor;
    }
    return 3; // Default 2F Rainbow Bridge
  }
  const initialFloorIdx = resolveInitialFloorFromUrl();
  const bootStages = {};

  setBootProgress(10, 'Initializing WebGL2 renderer & HDR skylight...');

  // Kick off rigged Mixamo human GLB/FBX preload in the background IMMEDIATELY — NEVER blocks Frame 1!
  const humansReadyPromise = preloadRealisticHumans().catch((err) => {
    console.warn('[1Utama] Background human preload warning:', err);
  });

  // Kick off authentic brand Google Fonts with a tight 160ms boot cap (overlapped with WebGL2 + PMREM init!)
  const fontPromise =
    document.fonts && typeof document.fonts.load === 'function'
      ? Promise.race([
          Promise.allSettled([
            document.fonts.load('500 48px "Jost"'),
            document.fonts.load('600 48px "Jost"'),
            document.fonts.load('700 48px "Jost"'),
            document.fonts.load('600 48px "Bodoni Moda"'),
            document.fonts.load('700 48px "Bodoni Moda"'),
            document.fonts.load('600 48px "Oswald"'),
            document.fonts.load('700 48px "Oswald"'),
            document.fonts.load('700 48px "Playfair Display"'),
            document.fonts.load('italic 700 48px "Cormorant Garamond"'),
            document.fonts.load('600 48px "Cormorant Garamond"'),
            document.fonts.load('700 48px "Cormorant Garamond"'),
            document.fonts.load('600 48px "Montserrat"'),
            document.fonts.load('700 48px "Montserrat"'),
            document.fonts.load('800 48px "Montserrat"'),
            document.fonts.load('700 48px "Noto Serif JP"'),
            document.fonts.load('800 48px "Noto Serif JP"'),
            document.fonts.load('700 48px "Plus Jakarta Sans"'),
            document.fonts.ready
          ]),
          new Promise((r) => setTimeout(r, 160))
        ])
      : Promise.resolve();

const container = document.getElementById('canvas-container');
const renderer = new THREE.WebGLRenderer({
  antialias: true,
  powerPreference: 'high-performance',
  stencil: false
});

// Device-Adaptive Auto-Profiler: classifies user GPU, cores, memory, texture limits & mobile touch
const deviceProfile = detectDeviceProfile(renderer);
const QUALITY_PRESETS = DEVICE_TIERS;
const QUALITY_CYCLE = ['auto', 'ultra', 'high', 'balanced', 'lite', 'cinematic'];

let autoQualityMode = !explicitQualityId;
let qualityPreset = getTierById(explicitQualityId || deviceProfile.recommendedTier);
let qualityIdx = Math.max(0, QUALITY_PRESETS.findIndex((p) => p.id === qualityPreset.id));
let qualityMode = qualityPreset.id;
const getTargetPixelRatio = (preset) => getTargetPixelRatioForTier(preset);

if (bootDevicePillEl) {
  bootDevicePillEl.textContent = `${autoQualityMode ? 'Auto: ' : ''}${qualityPreset.label}`;
  bootDevicePillEl.title = `${deviceProfile.shortGpu} • ${deviceProfile.cores} CPU threads${deviceProfile.memGb ? ` • ${deviceProfile.memGb}GB RAM` : ''}`;
}
const initialQualityLabelEl = document.getElementById('label-quality');
if (initialQualityLabelEl) {
  initialQualityLabelEl.textContent = `${autoQualityMode ? 'Auto' : 'Quality'}: ${qualityPreset.label}`;
}

renderer.setPixelRatio(getTargetPixelRatio(qualityPreset));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.96;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
// Static PCF shadow map baked on floor change / >=48m walk / every 120 frames (~0.0ms/frame amortized!)
renderer.shadowMap.autoUpdate = false;
renderer.shadowMap.needsUpdate = true;
container.appendChild(renderer.domElement);

setTextureAnisotropy(renderer);

const scene = new THREE.Scene();
scene.background = new THREE.Color('#dcebf7');
scene.fog = new THREE.FogExp2('#d8e7f4', 0.00018);

const camera = new THREE.PerspectiveCamera(64, window.innerWidth / window.innerHeight, 0.15, qualityPreset.cameraFar || 560);

// Custom HDR Architectural Skylight + Warm Boutique IBL Environment (Triple-A depth & specular gleam!)
const envTex = createAtriumPMREM(renderer);
scene.environment = envTex;
scene.environmentIntensity = 0.66;

const skyMat = createSkyDomeMaterial();
const skyDome = new THREE.Mesh(new THREE.SphereGeometry(240, 32, 20), skyMat);
skyDome.frustumCulled = false;
skyDome.renderOrder = -100;
scene.add(skyDome);

// Triple-A Warm/Cool Sculptural Contrast Hemisphere (#fff7ea sunlit ceiling bounce / #7a746c grounded stone bounce)
const hemiLight = new THREE.HemisphereLight('#fff7ea', '#7a746c', 0.48);
scene.add(hemiLight);

const sunLight = new THREE.DirectionalLight('#fff3dc', 2.38);
sunLight.position.set(108, 138, -68);
sunLight.castShadow = qualityPreset.shadows;
sunLight.shadow.mapSize.set(qualityPreset.shadowMapSize || 1024, qualityPreset.shadowMapSize || 1024);
sunLight.shadow.camera.near = 10;
sunLight.shadow.camera.far = 340;
sunLight.shadow.camera.left = -76;
sunLight.shadow.camera.right = 76;
sunLight.shadow.camera.top = 76;
sunLight.shadow.camera.bottom = -76;
sunLight.shadow.bias = -0.00028;
sunLight.shadow.normalBias = 0.024;
sunLight.shadow.radius = 2.8;
scene.add(sunLight);
scene.add(sunLight.target);

const sunDirOffset = new THREE.Vector3(108, 138, -68);
const lastShadowSyncPos = new THREE.Vector3(9999, 0, 9999);
let lastShadowFloor = -1;
function syncSunShadowToCamera(cx, cy, cz, force = false, floorIdx = null) {
  if (!sunLight.castShadow) return;
  const floorChanged = floorIdx !== null && floorIdx !== lastShadowFloor;
  const dx = cx - lastShadowSyncPos.x;
  const dz = cz - lastShadowSyncPos.z;
  if (!force && !floorChanged && dx * dx + dz * dz < 48 * 48) {
    return;
  }
  const ty = Math.max(0, cy - 2.0);
  sunLight.target.position.set(cx, ty, cz);
  sunLight.target.updateMatrixWorld();
  sunLight.position.set(cx + sunDirOffset.x, ty + sunDirOffset.y, cz + sunDirOffset.z);
  sunLight.updateMatrixWorld();
  lastShadowSyncPos.set(cx, cy, cz);
  if (floorIdx !== null) lastShadowFloor = floorIdx;
  renderer.shadowMap.needsUpdate = true;
}

// ============================================================================
// FIXED-BUDGET 4-LIGHT DYNAMIC POINT-LIGHT POOL
// Guarantees NUM_POINT_LIGHTS === 4 and NUM_SPOT_LIGHTS === 0 across ALL floors & wings!
// Eliminates 20s D3D11 FXC shader compilation stalls AND all floor-hop shader recompiles!
// ============================================================================
const LIGHT_POOL_SIZE = 4;
const pooledLights = [];
for (let i = 0; i < LIGHT_POOL_SIZE; i++) {
  const pl = new THREE.PointLight('#ffe8c4', 0, 64, 1.65);
  pl.visible = true;
  pl.userData._isPooledLight = true;
  scene.add(pl);
  pooledLights.push(pl);
}

// Calibrated Warm 3000K Interior Boutique & Atrium Accent Light Sources (fed into the fixed 4-light pool)
const pooledLightSources = [
  { x: -160, y: 16, z: 0, color: new THREE.Color('#ffd4a3'), intensity: 16, distance: 72, decay: 1.75, origLight: null },
  { x: -92, y: 10.6, z: 16.5, color: new THREE.Color('#ffe0b5'), intensity: 9, distance: 26, decay: 1.75, origLight: null },
  { x: -74, y: 10.6, z: 16.5, color: new THREE.Color('#ffe0b5'), intensity: 9, distance: 26, decay: 1.75, origLight: null },
  { x: -74, y: 20, z: 0, color: new THREE.Color('#ffcf8f'), intensity: 20, distance: 92, decay: 1.75, origLight: null },
  { x: 38, y: 29.5, z: 0, color: new THREE.Color('#ffe3b3'), intensity: 22, distance: 92, decay: 1.75, origLight: null },
  { x: 86, y: 18, z: 0, color: new THREE.Color('#ffd79e'), intensity: 17, distance: 74, decay: 1.75, origLight: null },
  { x: 138, y: 24, z: 0, color: new THREE.Color('#ffdc9e'), intensity: 24, distance: 96, decay: 1.75, origLight: null }
];

const _tmpLightPos = new THREE.Vector3();
const _topLightIdx = new Int32Array(LIGHT_POOL_SIZE);
const _topLightScore = new Float32Array(LIGHT_POOL_SIZE);
const _topLightX = new Float32Array(LIGHT_POOL_SIZE);
const _topLightY = new Float32Array(LIGHT_POOL_SIZE);
const _topLightZ = new Float32Array(LIGHT_POOL_SIZE);
let lastLightPoolX = 99999;
let lastLightPoolY = 99999;
let lastLightPoolZ = 99999;

function harvestSceneDynamicLights(rootObj = scene) {
  if (!rootObj) return;
  rootObj.updateMatrixWorld(true);
  rootObj.traverse((obj) => {
    if (!obj || obj.userData._isPooledLight || obj.userData._harvestedLight) return;
    if (obj.isPointLight || obj.isSpotLight) {
      obj.userData._harvestedLight = true;
      obj.getWorldPosition(_tmpLightPos);
      pooledLightSources.push({
        x: _tmpLightPos.x,
        y: _tmpLightPos.y,
        z: _tmpLightPos.z,
        color: obj.color ? obj.color.clone() : new THREE.Color('#ffe8c4'),
        intensity: obj.isSpotLight ? Math.min(obj.intensity * 0.45, 22) : obj.intensity,
        distance: obj.distance || 24,
        decay: obj.decay || 1.65,
        origLight: obj,
        isDynamicPos: Boolean(obj.parent && obj.parent.name !== 'MallArchitecture')
      });
      // Disable original scene light so Three.js NEVER unrolls >4 point lights or any spot lights into shaders
      obj.visible = false;
    }
  });
}

function isLightAncestorsVisible(obj) {
  let p = obj.parent;
  while (p) {
    if (!p.visible) return false;
    p = p.parent;
  }
  return true;
}

function syncCourtLights(camPosOrX, force = false) {
  const cx = typeof camPosOrX === 'number' ? camPosOrX : (camPosOrX ? camPosOrX.x : camera.position.x);
  const cy = typeof camPosOrX === 'number' ? camera.position.y : (camPosOrX ? camPosOrX.y : camera.position.y);
  const cz = typeof camPosOrX === 'number' ? camera.position.z : (camPosOrX ? camPosOrX.z : camera.position.z);

  if (
    !force &&
    Math.abs(cx - lastLightPoolX) < 1.8 &&
    Math.abs(cy - lastLightPoolY) < 1.5 &&
    Math.abs(cz - lastLightPoolZ) < 1.8
  ) {
    return;
  }
  lastLightPoolX = cx;
  lastLightPoolY = cy;
  lastLightPoolZ = cz;

  for (let k = 0; k < LIGHT_POOL_SIZE; k++) {
    _topLightIdx[k] = -1;
    _topLightScore[k] = 0;
  }

  for (let i = 0; i < pooledLightSources.length; i++) {
    const src = pooledLightSources[i];
    if (src.origLight && !isLightAncestorsVisible(src.origLight)) continue;
    let lx = src.x;
    let ly = src.y;
    let lz = src.z;
    if (src.origLight && src.isDynamicPos) {
      src.origLight.getWorldPosition(_tmpLightPos);
      lx = _tmpLightPos.x;
      ly = _tmpLightPos.y;
      lz = _tmpLightPos.z;
    }
    const dy = Math.abs(ly - cy);
    if (dy > 26) continue;
    const dx = lx - cx;
    const dz = lz - cz;
    const distSq = dx * dx + dy * dy + dz * dz;
    const maxR = src.distance + 28;
    if (distSq > maxR * maxR) continue;

    const inten = src.origLight ? (src.origLight.isSpotLight ? Math.min(src.origLight.intensity * 0.45, 22) : src.origLight.intensity) : src.intensity;
    if (inten <= 0.01) continue;
    const score = inten / (1.0 + distSq * 0.010);

    // Insert into fixed 4-slot top-K buffer (zero allocations!)
    let minSlot = 0;
    for (let k = 1; k < LIGHT_POOL_SIZE; k++) {
      if (_topLightScore[k] < _topLightScore[minSlot]) minSlot = k;
    }
    if (score > _topLightScore[minSlot]) {
      _topLightScore[minSlot] = score;
      _topLightIdx[minSlot] = i;
      _topLightX[minSlot] = lx;
      _topLightY[minSlot] = ly;
      _topLightZ[minSlot] = lz;
    }
  }

  for (let k = 0; k < LIGHT_POOL_SIZE; k++) {
    const pl = pooledLights[k];
    const idx = _topLightIdx[k];
    if (idx < 0) {
      pl.intensity = 0;
      continue;
    }
    const src = pooledLightSources[idx];
    pl.position.set(_topLightX[k], _topLightY[k], _topLightZ[k]);
    pl.color.copy(src.origLight && src.origLight.color ? src.origLight.color : src.color);
    pl.intensity = src.origLight
      ? (src.origLight.isSpotLight ? Math.min(src.origLight.intensity * 0.45, 22) : src.origLight.intensity)
      : src.intensity;
    pl.distance = src.distance;
    pl.decay = src.decay;
  }
}

// Lazy-loaded Post-Processing Pipelines:
//  - Ultra tier: ultra-fast 3-pass MSAA-4x HalfFloat Selective Emissive Bloom (<1ms on RTX 4090, 60+ FPS!)
//  - Cinematic Post tier: full 5-pass DepthTexture SSAO + Bloom + Motion Blur + SMAA composer
let weatherIdx = 0;
let weatherReady = false;
let isContextLost = false;
let bloomModulesPromise = null;
let bloomComposerInitPromise = null;
let bloomInitFailed = false;
let bloomComposer = null;
let ultraBloomPass = null;
let postModulesPromise = null;
let composerInitPromise = null;
let composerInitFailed = false;
let composer = null;
let renderPass = null;
let bloomPass = null;
let aaaPostPass = null;
let outputPass = null;
let smaaPass = null;
const lastSceneRenderStats = { calls: 0, triangles: 0 };

function loadBloomModules() {
  if (!bloomModulesPromise) {
    bloomModulesPromise = Promise.all([
      import('three/addons/postprocessing/EffectComposer.js'),
      import('three/addons/postprocessing/RenderPass.js'),
      import('three/addons/postprocessing/UnrealBloomPass.js'),
      import('three/addons/postprocessing/OutputPass.js')
    ]).then(([ec, rp, ub, op]) => ({
      EffectComposer: ec.EffectComposer,
      RenderPass: rp.RenderPass,
      UnrealBloomPass: ub.UnrealBloomPass,
      OutputPass: op.OutputPass
    }));
  }
  return bloomModulesPromise;
}

// Preload lightweight bloom chunk in parallel with architecture build on Ultra (0ms boot stall!)
if (qualityPreset.useBloom) {
  loadBloomModules().catch(() => null);
}

function loadPostprocessingModules() {
  if (!postModulesPromise) {
    postModulesPromise = Promise.all([
      loadBloomModules(),
      import('three/addons/postprocessing/SMAAPass.js'),
      import('three/addons/postprocessing/ShaderPass.js')
    ]).then(([base, sm, sp]) => ({
      ...base,
      SMAAPass: sm.SMAAPass,
      ShaderPass: sp.ShaderPass
    }));
  }
  return postModulesPromise;
}

function wrapRenderPassStats(rp) {
  const origRender = rp.render.bind(rp);
  rp.render = function (ren, writeBuffer, readBuffer, deltaTime, maskActive) {
    origRender(ren, writeBuffer, readBuffer, deltaTime, maskActive);
    lastSceneRenderStats.calls = ren.info.render.calls;
    lastSceneRenderStats.triangles = ren.info.render.triangles;
  };
  return rp;
}

function createBloomRT(w, h) {
  return new THREE.WebGLRenderTarget(w, h, {
    type: THREE.HalfFloatType,
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    samples: renderer.capabilities.isWebGL2 ? 4 : 0
  });
}

function ensureBloomComposerAsync() {
  if (bloomComposer) return Promise.resolve(bloomComposer);
  if (bloomInitFailed) return Promise.resolve(null);
  if (bloomComposerInitPromise) return bloomComposerInitPromise;
  bloomComposerInitPromise = loadBloomModules()
    .then(({ EffectComposer, RenderPass, UnrealBloomPass, OutputPass }) => {
      if (bloomComposer) return bloomComposer;
      const pr = renderer.getPixelRatio();
      const rtW = Math.max(1, Math.floor(window.innerWidth * pr));
      const rtH = Math.max(1, Math.floor(window.innerHeight * pr));

      bloomComposer = new EffectComposer(renderer, createBloomRT(rtW, rtH));
      bloomComposer.setPixelRatio(pr);
      bloomComposer.setSize(window.innerWidth, window.innerHeight);

      const rp = wrapRenderPassStats(new RenderPass(scene, camera));
      // Selective HDR Emissive Bloom: threshold 1.25 / strength 0.14 / radius 0.35 -> ONLY true HDR neon/emissive signs bloom; ZERO white-wall or floor haze!
      ultraBloomPass = new UnrealBloomPass(
        new THREE.Vector2(Math.max(320, Math.floor(window.innerWidth * 0.5)), Math.max(180, Math.floor(window.innerHeight * 0.5))),
        0.14,
        0.35,
        1.25
      );
      const op = new OutputPass();

      bloomComposer.addPass(rp);
      bloomComposer.addPass(ultraBloomPass);
      bloomComposer.addPass(op);
      return bloomComposer;
    })
    .catch((err) => {
      bloomInitFailed = true;
      console.warn('[1Utama] Lightweight bloom composer init failed (latched off):', err);
      return null;
    })
    .finally(() => {
      bloomComposerInitPromise = null;
    });
  return bloomComposerInitPromise;
}

function createDepthRT(w, h) {
  const rt = new THREE.WebGLRenderTarget(w, h, {
    type: THREE.HalfFloatType,
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter
  });
  rt.depthTexture = new THREE.DepthTexture(w, h);
  rt.depthTexture.type = THREE.UnsignedIntType;
  rt.depthTexture.format = THREE.DepthFormat;
  return rt;
}

function ensureUltraComposerAsync() {
  if (composer) return Promise.resolve(composer);
  if (composerInitFailed) return Promise.resolve(null);
  if (composerInitPromise) return composerInitPromise;
  composerInitPromise = loadPostprocessingModules()
    .then(({ EffectComposer, RenderPass, UnrealBloomPass, SMAAPass, ShaderPass, OutputPass }) => {
      if (composer) return composer;
      const pr = renderer.getPixelRatio();
      const rtW = Math.max(1, Math.floor(window.innerWidth * pr));
      const rtH = Math.max(1, Math.floor(window.innerHeight * pr));

      composer = new EffectComposer(renderer, createDepthRT(rtW, rtH));
      composer.renderTarget2 = createDepthRT(rtW, rtH);
      composer.readBuffer = composer.renderTarget2;

      renderPass = wrapRenderPassStats(new RenderPass(scene, camera));

      // Half-res Filmic HDR Selective Bloom (threshold 1.25 / strength 0.14 / radius 0.35 -> true HDR neon only, ZERO diffuse whiteout haze!)
      bloomPass = new UnrealBloomPass(
        new THREE.Vector2(Math.max(320, Math.floor(window.innerWidth * 0.5)), Math.max(180, Math.floor(window.innerHeight * 0.5))),
        0.14,
        0.35,
        1.25
      );

      // Unified Linear-HDR Triple-A Post-Processing Pass (Hardware-Depth SSAO + Subtle Calibrated Motion Blur + Anamorphic Lens Flare + Atmospheric Haze + Filmic Contrast & Grain)
      aaaPostPass = new ShaderPass(AAAPostProcessShader);
      aaaPostPass.uniforms.uResolution.value.set(rtW, rtH);
      aaaPostPass.uniforms.uCameraNear.value = camera.near;
      aaaPostPass.uniforms.uCameraFar.value = camera.far;
      aaaPostPass.uniforms.uMotionBlurEnabled.value = 0.35;
      const origPostRender = aaaPostPass.render.bind(aaaPostPass);
      aaaPostPass.render = function (ren, writeBuffer, readBuffer, deltaTime, maskActive) {
        this.uniforms.tDepth.value = readBuffer.depthTexture;
        origPostRender(ren, writeBuffer, readBuffer, deltaTime, maskActive);
      };

      outputPass = new OutputPass();
      smaaPass = new SMAAPass(rtW, rtH);

      composer.addPass(renderPass);
      composer.addPass(bloomPass);
      composer.addPass(aaaPostPass);
      composer.addPass(outputPass);
      composer.addPass(smaaPass);

      if (weatherReady && WEATHER_PRESETS[weatherIdx]) {
        const w = WEATHER_PRESETS[weatherIdx];
        aaaPostPass.uniforms.uFogColor.value.set(w.fogHex);
        aaaPostPass.uniforms.uFogDensity.value = w.aaaFogDensity ?? 0.0018;
        aaaPostPass.uniforms.uSunWarmth.value = w.sunWarmth;
      }
      resizeUltraComposer();
      return composer;
    })
    .catch((err) => {
      composerInitFailed = true;
      console.warn('[1Utama] Lazy post-processing chunk load failed (latched off):', err);
      return null;
    })
    .finally(() => {
      composerInitPromise = null;
    });
  return composerInitPromise;
}

function disposeUltraComposer() {
  if (bloomComposer) {
    try {
      if (bloomComposer.renderTarget1) bloomComposer.renderTarget1.dispose();
      if (bloomComposer.renderTarget2) bloomComposer.renderTarget2.dispose();
      if (ultraBloomPass && ultraBloomPass.dispose) ultraBloomPass.dispose();
    } catch (_) {
      // Ignore disposal warnings during context loss
    }
    bloomComposer = null;
    ultraBloomPass = null;
  }
  if (!composer) return;
  try {
    if (composer.renderTarget1) {
      if (composer.renderTarget1.depthTexture) composer.renderTarget1.depthTexture.dispose();
      composer.renderTarget1.dispose();
    }
    if (composer.renderTarget2) {
      if (composer.renderTarget2.depthTexture) composer.renderTarget2.depthTexture.dispose();
      composer.renderTarget2.dispose();
    }
    if (bloomPass && bloomPass.dispose) bloomPass.dispose();
    if (smaaPass && smaaPass.dispose) smaaPass.dispose();
    if (aaaPostPass && aaaPostPass.dispose) aaaPostPass.dispose();
    if (outputPass && outputPass.dispose) outputPass.dispose();
  } catch (_) {
    // Ignore disposal warnings during context loss
  }
  composer = null;
  renderPass = null;
  bloomPass = null;
  aaaPostPass = null;
  outputPass = null;
  smaaPass = null;
}

function resizeUltraComposer() {
  const pr = renderer.getPixelRatio();
  const nw = Math.max(1, Math.floor(window.innerWidth * pr));
  const nh = Math.max(1, Math.floor(window.innerHeight * pr));
  if (bloomComposer) {
    bloomComposer.setPixelRatio(pr);
    bloomComposer.setSize(window.innerWidth, window.innerHeight);
    if (ultraBloomPass) {
      ultraBloomPass.setSize(Math.max(320, Math.floor(window.innerWidth * 0.5)), Math.max(180, Math.floor(window.innerHeight * 0.5)));
    }
  }
  if (!composer) return;
  composer.setPixelRatio(pr);
  composer.setSize(window.innerWidth, window.innerHeight);
  if (aaaPostPass) aaaPostPass.uniforms.uResolution.value.set(nw, nh);
  if (smaaPass) smaaPass.setSize(nw, nh);
}

let renderedFrameCount = 0;
let reflectorsArmed = false;

function isReflectionsActive() {
  return Boolean(qualityPreset.reflections && reflectorsArmed);
}

function renderSceneFrame() {
  if (isContextLost) return;
  // Keep infinite sky dome centered on camera so exterior vistas & skylights NEVER clip to black!
  skyDome.position.copy(camera.position);

  // Periodic PCFSoft shadow map refresh every 120 frames (~2s) on top of floor-change/walk updates (~0.0ms/frame amortized!)
  if (sunLight.castShadow && renderedFrameCount > 0 && renderedFrameCount % 120 === 0) {
    renderer.shadowMap.needsUpdate = true;
  }

  // Arm live planar marble reflections on Frame 3 so cold-boot Frame 1 renders fast without a double reflection pass!
  if (!reflectorsArmed && renderedFrameCount >= 2 && qualityPreset.reflections && architecture && player) {
    reflectorsArmed = true;
    syncReflectorResolution(qualityPreset.reflectionSize || 512);
    architecture.setActiveFloor(player.floorIndex, true, true, camera.position);
    forceRefreshReflectors();
  }
  if (qualityPreset.useComposer && !composerInitFailed) {
    if (composer) {
      composer.render();
    } else {
      ensureUltraComposerAsync();
      renderer.render(scene, camera);
      lastSceneRenderStats.calls = renderer.info.render.calls;
      lastSceneRenderStats.triangles = renderer.info.render.triangles;
    }
  } else if (qualityPreset.useBloom && !bloomInitFailed) {
    if (bloomComposer) {
      bloomComposer.render();
    } else {
      ensureBloomComposerAsync();
      renderer.render(scene, camera);
      lastSceneRenderStats.calls = renderer.info.render.calls;
      lastSceneRenderStats.triangles = renderer.info.render.triangles;
    }
  } else {
    renderer.render(scene, camera);
    lastSceneRenderStats.calls = renderer.info.render.calls;
    lastSceneRenderStats.triangles = renderer.info.render.triangles;
  }
  renderedFrameCount++;
}

let architecture = null;
let traversal = null;
let attractions = null;
let fidelity = null;
let vfx = null;
let player = null;
let crowd = null;
let pendingCrowdClearance = null;
let lastTime = performance.now();
const floorReflectorMeshes = [];
const _reflHiddenObjs = [];
const fidelityModuleBounds = [];
let lastVisFloor = -1;
const lastVisCamPos = new THREE.Vector3(99999, 0, 99999);

function indexFidelityModuleBounds(fidGroup) {
  fidelityModuleBounds.length = 0;
  if (!fidGroup) return;
  const box = new THREE.Box3();
  for (let i = 0; i < fidGroup.children.length; i++) {
    const ch = fidGroup.children[i];
    if (!ch || !ch.name) continue;
    if (!ch.name.startsWith('Fidelity_pov-') && !ch.name.startsWith('Fidelity_zone-')) continue;
    const prevVis = ch.visible;
    ch.visible = true;
    ch.updateMatrixWorld(true);
    box.setFromObject(ch);
    ch.visible = prevVis;
    if (box.isEmpty()) continue;
    fidelityModuleBounds.push({
      group: ch,
      name: ch.name,
      minX: box.min.x,
      maxX: box.max.x,
      minY: box.min.y,
      maxY: box.max.y,
      minZ: box.min.z,
      maxZ: box.max.z,
      isTall: box.max.y - box.min.y > 9.5,
      isExterior: ch.name === 'Fidelity_pov-01-hero' || ch.name === 'Fidelity_pov-02-hero'
    });
  }
}

function freezeStaticMatrices(rootObj) {
  if (!rootObj) return;
  rootObj.updateMatrixWorld(true);
  rootObj.traverse((obj) => {
    if (!obj || !obj.isMesh || obj.isReflector || obj.isSkinnedMesh || obj.userData?.animated) return;
    obj.matrixAutoUpdate = false;
  });
}

function syncWorldVisibility(floorIdx, camPos = camera.position, force = false) {
  const cx = camPos ? camPos.x : 0;
  const cz = camPos ? camPos.z : 0;
  const floorChanged = floorIdx !== lastVisFloor;
  const dx = cx - lastVisCamPos.x;
  const dz = cz - lastVisCamPos.z;
  const distSq = dx * dx + dz * dz;
  if (!force && !floorChanged && distSq < 1.0) return;

  const isBigJump = floorChanged || distSq >= 9.0;
  lastVisFloor = floorIdx;
  if (camPos) lastVisCamPos.copy(camPos);

  if (architecture) {
    architecture.setActiveFloor(floorIdx, isReflectionsActive(), force || isBigJump, camPos);
  }
  if (attractions) {
    if (typeof attractions.setActiveFloor === 'function') {
      attractions.setActiveFloor(floorIdx, camPos, force || isBigJump);
    }
    if (typeof attractions.updateVisibility === 'function') {
      attractions.updateVisibility(floorIdx, cx, cz);
    }
  }
  if (traversal && typeof traversal.updateVisibility === 'function') {
    traversal.updateVisibility(floorIdx, cx, cz);
  }
  if (fidelity && typeof fidelity.setActiveFloor === 'function') {
    fidelity.setActiveFloor(floorIdx, camPos, force || isBigJump);
    if (fidelity.group) {
      // Guarantee exterior vista & open-air courtyard skyline remain visible on exterior/1UE/terrace/rooftop POVs!
      if (floorIdx === 6 || cx < -128 || Math.abs(cz) > 15.5) {
        const extCell = fidelity.group.getObjectByName('FidelityCell_Exterior');
        if (extCell) extCell.visible = true;
      }

      // Cull unhinted off-wing / off-floor Fidelity_pov-* & Fidelity_zone-* subtrees using precomputed world Box3
      const camY = (FLOORS[floorIdx] ? FLOORS[floorIdx].y : 6.0) + 2.0;
      const isStrictlyIndoors = Math.abs(cz) <= 28 && cx > -185 && floorIdx !== 6;
      for (let i = 0; i < fidelityModuleBounds.length; i++) {
        const b = fidelityModuleBounds[i];
        if (!b.group.visible) continue;
        if (b.isExterior && isStrictlyIndoors) {
          b.group.visible = false;
          continue;
        }
        const bdx = cx < b.minX ? b.minX - cx : cx > b.maxX ? cx - b.maxX : 0;
        const bdz = cz < b.minZ ? b.minZ - cz : cz > b.maxZ ? cz - b.maxZ : 0;
        const bdy = camY < b.minY ? b.minY - camY : camY > b.maxY ? camY - b.maxY : 0;
        const maxH = b.isExterior ? 105 : 58;
        const maxV = b.isTall || b.isExterior ? 24 : 6.5;
        if (bdx > maxH || bdz > maxH || bdy > maxV) {
          b.group.visible = false;
        }
      }

      // When camera is strictly outdoors (e.g., POV-01/02 exterior roads), hide non-active-floor indoor cells behind solid facades!
      if (Math.abs(cz) > 36 && floorIdx !== 6) {
        const keepPrefix = `FidelityCell_F${floorIdx}_`;
        const fCh = fidelity.group.children;
        for (let i = 0; i < fCh.length; i++) {
          const ch = fCh[i];
          if (ch.visible && ch.name && ch.name.startsWith('FidelityCell_F') && !ch.name.startsWith(keepPrefix)) {
            ch.visible = false;
          }
        }
      }
    }
  }
  if (isBigJump) {
    syncCourtLights(camPos, true);
    if (isReflectionsActive()) forceRefreshReflectors();
  }
}

function hideDetailGroupsForReflectionPass() {
  _reflHiddenObjs.length = 0;
  const activeF = player ? player.floorIndex : -1;
  const activeArchPrefix = `ArchShell_F${activeF}_`;
  const activeFidPrefix = `FidelityCell_F${activeF}_`;

  // Keep ArchAtriumShell + active-floor ArchShell visible; hide enclosed shop-interior wingGroups & other-floor shells
  if (architecture && architecture.root) {
    const children = architecture.root.children;
    for (let i = 0; i < children.length; i++) {
      const ch = children[i];
      if (!ch.visible || ch.isReflector) continue;
      if (ch.name === 'ArchAtriumShell') continue;
      if (ch.name && ch.name.startsWith('ArchShell_F')) {
        if (!ch.name.startsWith(activeArchPrefix)) {
          ch.visible = false;
          _reflHiddenObjs.push(ch);
        }
        continue;
      }
      if (ch.isGroup && !ch.name) {
        // Enclosed shop-interior merchandise wingGroup — hidden during planar floor reflection pass!
        ch.visible = false;
        _reflHiddenObjs.push(ch);
      }
    }
  }

  // Hide non-active-floor fidelity cells & exterior skyline diorama during indoor planar reflection pass
  if (fidelity && fidelity.group) {
    const fChildren = fidelity.group.children;
    for (let i = 0; i < fChildren.length; i++) {
      const ch = fChildren[i];
      if (!ch.visible) continue;
      if (ch.name === 'FidelityCell_Exterior' || (ch.name && ch.name.startsWith('FidelityCell_F') && !ch.name.startsWith(activeFidPrefix))) {
        ch.visible = false;
        _reflHiddenObjs.push(ch);
      }
    }
  }

  // Hide heavy skinned crowds, escalator steps, attraction sub-props & VFX during blurred floor reflection pass (~6x faster!)
  if (crowd && crowd.root && crowd.root.visible) {
    crowd.root.visible = false;
    _reflHiddenObjs.push(crowd.root);
  }
  if (traversal && traversal.root && traversal.root.visible) {
    traversal.root.visible = false;
    _reflHiddenObjs.push(traversal.root);
  }
  if (attractions && attractions.root && attractions.root.visible) {
    attractions.root.visible = false;
    _reflHiddenObjs.push(attractions.root);
  }
  if (vfx && vfx.root && vfx.root.visible) {
    vfx.root.visible = false;
    _reflHiddenObjs.push(vfx.root);
  }
}

function restoreDetailGroupsAfterReflectionPass() {
  for (let i = 0; i < _reflHiddenObjs.length; i++) {
    _reflHiddenObjs[i].visible = true;
  }
  _reflHiddenObjs.length = 0;
}

// Smooth out grazing specular fireflies & trim heavy clearcoat variants in High (60 FPS) / Performance!
function optimizeSceneMaterialsForSmoothFPS(rootObj = scene) {
  if (!rootObj) return;
  const disableClearcoat = !qualityPreset.useComposer;
  const seen = new Set();
  rootObj.traverse((obj) => {
    if (!obj || !obj.isMesh || !obj.material) return;
    const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
    for (let i = 0; i < mats.length; i++) {
      const m = mats[i];
      if (!m || seen.has(m)) continue;
      seen.add(m);
      if (m.isMeshPhysicalMaterial && !(m.transmission > 0) && !(m.iridescence > 0)) {
        if (m.userData._origClearcoat === undefined) {
          m.userData._origClearcoat = m.clearcoat || 0;
          m.userData._origClearcoatRoughness = m.clearcoatRoughness ?? 0.1;
        }
        const nextCoat = disableClearcoat ? 0 : m.userData._origClearcoat;
        if (m.clearcoat !== nextCoat) {
          m.clearcoat = nextCoat;
          m.needsUpdate = true;
        }
        if (m.clearcoat > 0 && m.clearcoatRoughness < 0.22) {
          m.clearcoatRoughness = 0.22;
        }
      }
      // Prevent sub-pixel normal-map specular firefly speckles along glossy floor grout lines
      if ((m.isMeshStandardMaterial || m.isMeshPhysicalMaterial) && m.normalMap && m.normalScale && m.roughness <= 0.24) {
        if (m.normalScale.x > 0.16) m.normalScale.x = 0.16;
        if (m.normalScale.y > 0.16) m.normalScale.y = 0.16;
      }
    }
  });
}

function syncReflectorResolution(targetSize = 512) {
  if (!targetSize || targetSize <= 0) return;
  for (let i = 0; i < floorReflectorMeshes.length; i++) {
    const refl = floorReflectorMeshes[i];
    if (typeof refl.getRenderTarget === 'function') {
      const rt = refl.getRenderTarget();
      if (rt && (rt.width !== targetSize || rt.height !== targetSize)) {
        rt.setSize(targetSize, targetSize);
        refl.userData.forceNextRender = true;
      }
    }
  }
}

function configurePlanarReflectors(archRoot) {
  floorReflectorMeshes.length = 0;
  if (!archRoot) return;
  const initSize = qualityPreset.reflectionSize || 512;
  archRoot.traverse((obj) => {
    if (!obj || !obj.isReflector) return;
    floorReflectorMeshes.push(obj);

    // Match planar reflection RT size to detected device tier (512px Ultra/High, 384px Balanced)
    if (initSize > 0 && typeof obj.getRenderTarget === 'function') {
      const rt = obj.getRenderTarget();
      if (rt && (rt.width !== initSize || rt.height !== initSize)) {
        rt.setSize(initSize, initSize);
      }
    }

    // Ensure reflections blend cleanly OVER transparent floor inlays (renderOrder 1..2) with full ACES/sRGB tone mapping
    obj.renderOrder = 3;
    if (obj.material) {
      obj.material.toneMapped = true;
      obj.material.depthWrite = false;
    }

    if (!obj.userData._perfReflectorWrapped && typeof obj.onBeforeRender === 'function') {
      obj.userData._perfReflectorWrapped = true;
      const innerBeforeRender = obj.onBeforeRender;
      let perfTick = 0;
      let lastRenderTick = -999;
      const lastCamPos = new THREE.Vector3(99999, 0, 99999);
      const lastCamQuat = new THREE.Quaternion();
      obj.onBeforeRender = function (ren, sc, cam, geo, mat, grp) {
        if (!isReflectionsActive()) return;
        perfTick++;
        const forced = Boolean(obj.userData.forceNextRender);
        const camMoved =
          lastCamPos.distanceToSquared(cam.position) > 0.0025 ||
          Math.abs(lastCamQuat.dot(cam.quaternion)) < 0.999985;
        const interval = camMoved
          ? (qualityPreset.reflectionInterval || 3)
          : (qualityPreset.reflectionIdleInterval || 18);
        if (!forced && perfTick - lastRenderTick < interval) return;

        lastRenderTick = perfTick;
        lastCamPos.copy(cam.position);
        lastCamQuat.copy(cam.quaternion);

        // Guarantee inner mallArchitecture handler executes on this scheduled frame
        obj.userData.forceNextRender = true;
        const prevFar = cam.far;
        const targetFar = qualityPreset.reflectionFar || 74;
        if (cam.far > targetFar) {
          cam.far = targetFar;
          cam.updateProjectionMatrix();
        }

        // Preserve main-pass shadow bake flags AND cull enclosed shop interiors / other-floor shells during reflection pass!
        const prevShadowAuto = ren.shadowMap.autoUpdate;
        const prevShadowNeeds = ren.shadowMap.needsUpdate;
        ren.shadowMap.autoUpdate = false;
        ren.shadowMap.needsUpdate = false;
        hideDetailGroupsForReflectionPass();
        try {
          innerBeforeRender.call(this, ren, sc, cam, geo, mat, grp);
        } finally {
          restoreDetailGroupsAfterReflectionPass();
          ren.shadowMap.autoUpdate = prevShadowAuto;
          ren.shadowMap.needsUpdate = prevShadowNeeds;
          if (cam.far !== prevFar) {
            cam.far = prevFar;
            cam.updateProjectionMatrix();
          }
        }
      };
    }
  });
}

function forceRefreshReflectors() {
  for (let i = 0; i < floorReflectorMeshes.length; i++) {
    floorReflectorMeshes[i].userData.forceNextRender = true;
  }
}

renderer.domElement.addEventListener(
  'webglcontextlost',
  (event) => {
    event.preventDefault();
    isContextLost = true;
    console.warn('[1Utama] WebGL context lost — pausing render loop until restored.');
    const toastEl = document.getElementById('toast-banner');
    if (toastEl) {
      toastEl.textContent = 'WebGL graphics context interrupted — recovering automatically...';
      toastEl.classList.remove('hidden');
    }
  },
  false
);

renderer.domElement.addEventListener(
  'webglcontextrestored',
  () => {
    isContextLost = false;
    console.info('[1Utama] WebGL context restored — rebuilding HDR skylight & shadows.');
    try {
      scene.environment = createAtriumPMREM(renderer);
      if (composer || bloomComposer) {
        disposeUltraComposer();
        if (qualityPreset.useComposer) ensureUltraComposerAsync();
        else if (qualityPreset.useBloom) ensureBloomComposerAsync();
      }
      if (weatherReady) applyWeatherPreset(weatherIdx);
      if (architecture && player) {
        syncWorldVisibility(player.floorIndex, camera.position, true);
      }
      forceRefreshReflectors();
      if (sunLight.castShadow && player) {
        syncSunShadowToCamera(camera.position.x, camera.position.y, camera.position.z, true, player.floorIndex);
      }
      lastTime = performance.now();
      showToast('WebGL graphics restored — welcome back to 1 Utama 3D!');
    } catch (err) {
      console.error('[1Utama] WebGL context restore error:', err);
    }
  },
  false
);

// Wait for capped 160ms font window (already overlapped with WebGL2 + PMREM init!)
await fontPromise;
bootStages.rendererMs = Math.round(performance.now() - bootStartMs);

// ============================================================================
// 2. PROGRESSIVE STAGED WORLD BUILD + GPU PARTICLE VFX ENGINE
// ============================================================================
const interactables = [];
const audio = new MallAudioEngine();

setBootProgress(24, 'Building 7-level mall architecture & 300+ storefronts...');
await yieldFrame();
let stageT0 = performance.now();
architecture = buildMallArchitecture(scene, interactables);
configurePlanarReflectors(architecture.root);
freezeStaticMatrices(architecture.root);
bootStages.archMs = Math.round(performance.now() - stageT0);

setBootProgress(52, 'Installing 58 escalators & panoramic glass lifts...');
await yieldFrame();
stageT0 = performance.now();
traversal = buildTraversalSystems(scene, interactables, (lift) => {
  audio.playChime('elevator');
  showToast(`Arrived at ${FLOORS[lift.currentFloor].code} — ${FLOORS[lift.currentFloor].name}`);
});
bootStages.traversalMs = Math.round(performance.now() - stageT0);

setBootProgress(66, 'Crafting The Rainforest, Rainbow Bridge & 1 Utama E...');
await yieldFrame();
stageT0 = performance.now();
attractions = buildIconicAttractions(scene, interactables);
bootStages.attractionsMs = Math.round(performance.now() - stageT0);

setBootProgress(80, 'Streaming real-life signage, skybridges & concourse details...');
await yieldFrame();
stageT0 = performance.now();
fidelity = buildWorldFidelityModules({
  THREE,
  scene,
  interactables,
  architecture,
  traversal,
  attractions,
  batchStaticMeshesByMaterial,
  FLOORS,
  BOUNDS,
  STORES,
  KIOSKS,
  MALL_FACILITIES,
  LANDMARKS,
  ESCALATOR_BANKS,
  ELEVATORS,
  initialFloor: initialFloorIdx,
  eagerAll: false
});
bootStages.fidelityMs = Math.round(performance.now() - stageT0);

if (fidelity && fidelity.whenReady && typeof fidelity.whenReady.then === 'function') {
  fidelity.whenReady.then(() => {
    harvestSceneDynamicLights(fidelity.group);
    optimizeSceneMaterialsForSmoothFPS(fidelity.group);
    if (fidelity.group) {
      indexFidelityModuleBounds(fidelity.group);
      for (let i = 0; i < fidelity.group.children.length; i++) {
        const cell = fidelity.group.children[i];
        if (cell && cell.name && cell.name.startsWith('FidelityCell_')) {
          freezeStaticMatrices(cell);
        }
      }
    }
    if (player) syncWorldVisibility(player.floorIndex, camera.position, true);
  });
}

// Stream the hero Ferrari 458 Italia Draco GLB asynchronously in the background (NEVER blocks Frame 1!)
if (attractions.ferrariReady && typeof attractions.ferrariReady.then === 'function') {
  attractions.ferrariReady.then(() => {
    if (sunLight.castShadow) renderer.shadowMap.needsUpdate = true;
    forceRefreshReflectors();
  });
}

setBootProgress(92, 'Starting atmospheric VFX & first-person controller...');
await yieldFrame();
stageT0 = performance.now();
vfx = buildVFXSystem(scene);

// Pool all ~45+ scattered PointLights/SpotLights into a fixed 4-light GPU budget & strip specular firefly clearcoat in High mode!
harvestSceneDynamicLights(scene);
optimizeSceneMaterialsForSmoothFPS(scene);

player = new PlayerController(camera, renderer.domElement, traversal, attractions);
const _origPlayerTeleport = player.teleportTo.bind(player);
player.teleportTo = (floorIndex, x, z, yaw = 0, pitch = -0.04) => {
  _origPlayerTeleport(floorIndex, x, z, yaw, pitch);
  syncWorldVisibility(player.floorIndex, camera.position, true);
  syncSunShadowToCamera(camera.position.x, camera.position.y, camera.position.z, true, player.floorIndex);
};
bootStages.vfxPlayerMs = Math.round(performance.now() - stageT0);

// ============================================================================
// 3. TIME OF DAY & MALAYSIAN TROPICAL MONSOON CONTROLLER
// ============================================================================
const WEATHER_PRESETS = [
  {
    name: 'PJ Sunny Day',
    zenith: '#9ac2e6',
    horizon: '#dcebf7',
    sunCol: '#fff3dc',
    sunPos: [108, 138, -68],
    sunIntensity: 2.38,
    hemiSky: '#fff7ea',
    hemiIntensity: 0.48,
    hemiGround: '#7a746c',
    godRay: 0.34,
    cloudCover: 0.56,
    rain: 0.0,
    stars: 0.0,
    fogHex: '#d8e7f4',
    fogDensity: 0.00014,
    aaaFogDensity: 0.00046,
    sunWarmth: 1.06,
    exposure: 0.96
  },
  {
    name: 'PJ Golden Sunset',
    zenith: '#2c2b68',
    horizon: '#f08642',
    sunCol: '#ffb868',
    sunPos: [105, 36, -62],
    sunIntensity: 2.15,
    hemiSky: '#ffe0b8',
    hemiIntensity: 0.42,
    hemiGround: '#825c42',
    godRay: 0.38,
    cloudCover: 0.48,
    rain: 0.0,
    stars: 0.0,
    fogHex: '#d98a52',
    fogDensity: 0.00062,
    aaaFogDensity: 0.0014,
    sunWarmth: 1.54,
    exposure: 0.90
  },
  {
    name: 'Night Luxe Glow',
    zenith: '#040714',
    horizon: '#16153d',
    sunCol: '#4ca6ff',
    sunPos: [-60, 80, 40],
    sunIntensity: 0.42,
    hemiSky: '#324a78',
    hemiIntensity: 0.18,
    hemiGround: '#1a2336',
    godRay: 0.042,
    cloudCover: 0.22,
    rain: 0.0,
    stars: 1.0,
    fogHex: '#0b1324',
    fogDensity: 0.00065,
    aaaFogDensity: 0.0024,
    sunWarmth: 0.35,
    exposure: 0.96
  },
  {
    name: 'Tropical Monsoon',
    zenith: '#425264',
    horizon: '#78899c',
    sunCol: '#c6d6e6',
    sunPos: [30, 110, 20],
    sunIntensity: 0.85,
    hemiSky: '#cad6e2',
    hemiIntensity: 0.32,
    hemiGround: '#545d68',
    godRay: 0.055,
    cloudCover: 0.94,
    rain: 1.0,
    stars: 0.0,
    fogHex: '#627385',
    fogDensity: 0.0013,
    aaaFogDensity: 0.0038,
    sunWarmth: 0.45,
    exposure: 0.92
  }
];

function applyWeatherPreset(idx) {
  weatherIdx = idx % WEATHER_PRESETS.length;
  const w = WEATHER_PRESETS[weatherIdx];

  skyMat.uniforms.uZenithColor.value.set(w.zenith);
  skyMat.uniforms.uHorizonColor.value.set(w.horizon);
  skyMat.uniforms.uSunColor.value.set(w.sunCol);
  skyMat.uniforms.uSunDir.value.set(...w.sunPos).normalize();
  skyMat.uniforms.uCloudCover.value = w.cloudCover;
  skyMat.uniforms.uNightStars.value = w.stars;

  if (scene.background && scene.background.isColor) {
    scene.background.set(w.horizon);
  }
  sunDirOffset.set(...w.sunPos);
  sunLight.color.set(w.sunCol);
  sunLight.intensity = w.sunIntensity;
  hemiLight.color.set(w.hemiSky || '#fff7ea');
  hemiLight.intensity = w.hemiIntensity;
  hemiLight.groundColor.set(w.hemiGround || '#7a746c');
  scene.fog.color.set(w.fogHex);
  scene.fog.density = w.fogDensity ?? 0.00036;
  renderer.toneMappingExposure = w.exposure;
  syncSunShadowToCamera(camera.position.x, camera.position.y, camera.position.z, true, player ? player.floorIndex : null);

  if (aaaPostPass) {
    aaaPostPass.uniforms.uFogColor.value.set(w.fogHex);
    aaaPostPass.uniforms.uFogDensity.value = w.aaaFogDensity ?? 0.0018;
    aaaPostPass.uniforms.uSunWarmth.value = w.sunWarmth;
  }
  vfx.setWeather(weatherIdx);

  architecture.skylightMat.uniforms.uSkyTint.value.set(weatherIdx === 1 ? '#b8947c' : w.horizon);
  architecture.skylightMat.uniforms.uRainAmount.value = w.rain;
  for (const gm of architecture.godRayMaterials) {
    gm.uniforms.uColor.value.set(w.sunCol);
    gm.uniforms.uIntensity.value = w.godRay;
  }
  attractions.setSkylineTimeOfDay(weatherIdx);
  forceRefreshReflectors();

  document.getElementById('label-weather').textContent = w.name;
}
weatherReady = true;
applyWeatherPreset(0);

// ============================================================================
// 4. ONECARD UPOINTS QUEST, INTERACTIONS & HUD LOGIC
// ============================================================================
const stampedIds = new Set();
let totalUPoints = 0;
let activeInteractable = null;
let toastTimeout = null;

function showToast(msg) {
  const el = document.getElementById('toast-banner');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => el.classList.add('hidden'), 4000);
}

function awardStamp(stampId, bonusPoints = 150) {
  if (!stampId || stampedIds.has(stampId)) return false;
  stampedIds.add(stampId);
  const lm = LANDMARKS.find((l) => l.id === stampId);
  const pts = lm && lm.upoints ? lm.upoints : bonusPoints;
  totalUPoints += pts;

  document.getElementById('upoints-val').textContent = `${totalUPoints} UPoints`;
  const totalStamps = LANDMARKS.filter((l) => l.isStamp).length;
  const pct = Math.round((stampedIds.size / totalStamps) * 100);
  document.getElementById('stamp-bar-fill').style.width = `${pct}%`;
  document.getElementById('stamp-status').textContent = `${stampedIds.size} / ${totalStamps} Iconic Landmarks Stamped`;

  audio.playChime('stamp');
  return true;
}

const visitedElementIds = new Set();
function addBonusUPoints(id, pts) {
  if (id && visitedElementIds.has(id)) return false;
  if (id) visitedElementIds.add(id);
  totalUPoints += pts;
  document.getElementById('upoints-val').textContent = `${totalUPoints} UPoints`;
  return true;
}

function executeInteraction(item, elapsed) {
  if (!item) return;
  audio.init();
  if (item.stampId) awardStamp(item.stampId);
  if (item.position && item.actionType !== 'open-directory' && item.actionType !== 'call-elevator') {
    const burstHex =
      item.actionType === 'feed-koi' || item.actionType === 'flowrider-trick' || item.actionType === 'scuba-dive'
        ? '#38bdf8'
        : item.actionType === 'rollerwa-party' || item.actionType === 'play-karaoke'
          ? '#f472b6'
          : '#fbbf24';
    vfx.spawnBurst(item.position, burstHex, 46);
  }

  switch (item.actionType) {
    case 'feed-koi': {
      attractions.triggerKoiFeeding(elapsed);
      addBonusUPoints(null, 25);
      audio.playChime('splash');
      showToast('Koi Feeding Frenzy! 34 Nishikigoi fish darting toward golden pellets in LG Rainforest.');
      break;
    }
    case 'inspect-aquarium': {
      addBonusUPoints(item.id, 100);
      audio.playChime('stamp');
      showToast('LG Rainforest Freshwater Aquarium: Giant Arapaima Gigas & Redtail Catfish!');
      break;
    }
    case 'scuba-dive': {
      addBonusUPoints(item.id, 100);
      audio.playChime('splash');
      showToast('LG-P289 Sealantis PADI 5★ Dive Centre: Watching divers train inside the 4m heated glass pool!');
      break;
    }
    case 'ring-rainbow-bell': {
      addBonusUPoints(item.id, 50);
      audio.playChime('bell');
      showToast('Canopy Eco-Bell rung on 2F Rainbow Suspension Bridge (18m above Koi Pond, beside Food District)!');
      break;
    }
    case 'cycle-festive': {
      const themeName = attractions.cycleFestiveTheme();
      addBonusUPoints(item.id, 75);
      audio.playChime('stamp');
      showToast(`Old Wing Centre Court Stage switched to: ${themeName}`);
      break;
    }
    case 'order-kopi': {
      player.grantCaffeineBoost(45);
      addBonusUPoints(item.id, 50);
      audio.playChime('stamp');
      showToast('Refreshment Boost Active! +28% Walking & Sprinting Speed for 45s!');
      break;
    }
    case 'order-chagee': {
      player.grantCaffeineBoost(45);
      addBonusUPoints(item.id, 50);
      audio.playChime('stamp');
      showToast('GF Promenade Skybridge: Watching Lebuh Bandar Utama traffic, RapidKL T8xx & One World Hotel!');
      break;
    }
    case 'toggle-hypercar': {
      const res = attractions.interactHypercar();
      addBonusUPoints(item.id, 75);
      audio.playChime('stamp');
      showToast(
        `LG Oval Ferrari 458 Italia: ${res.doorsOpen ? 'Showroom Doors Opened' : 'Showroom Doors Closed'} • Finish: ${res.paintName}`
      );
      break;
    }
    case 'flowrider-trick': {
      attractions.triggerSurfTrick();
      addBonusUPoints(item.id, 100);
      audio.playChime('splash');
      showToast('LG601 FlowRider® 1 Utama E: 360 Shuvit Aerial Stunt on the 32 km/h perpetual sheet wave!');
      break;
    }
    case 'rollerwa-party': {
      player.grantCaffeineBoost(45);
      addBonusUPoints(item.id, 150);
      audio.playChime('stamp');
      showToast('F603A District K Rollerwa: K-Pop Neon Rink Beat Dropped! (+150 UPoints & Speed Boost)');
      break;
    }
    case 'airrider-boost': {
      const mode = attractions.cycleAirRiderSpeed();
      addBonusUPoints(item.id, 100);
      audio.playChime('stamp');
      showToast(`S601 WINDLAB Indoor Skydiving set to: ${mode}`);
      break;
    }
    case 'saranghae-lock': {
      addBonusUPoints(item.id, 100);
      audio.playChime('bell');
      showToast('2F Saranghae ♥ Bridge: Locked a Golden Wish Padlock on the Korean Love-Lock Trellis! (+100 UPoints)');
      break;
    }
    case 'play-vr': {
      addBonusUPoints(item.id, 150);
      audio.playChime('stamp');
      showToast('3F NextGen T601 Hologate VR Arena: New High Score 9,850 pts in 4-Player Free-Roam VR! (+150 UPoints)');
      break;
    }
    case 'cinema-ticket': {
      player.grantCaffeineBoost(45);
      addBonusUPoints(item.id, 150);
      audio.playChime('stamp');
      showToast(`${item.cinemaTitle || 'Cinema'} Premiere VIP Ticket & Royal Caramel Popcorn Combo Claimed! (+150 UPoints)`);
      break;
    }
    case 'art-gallery': {
      addBonusUPoints(item.id, 150);
      audio.playChime('stamp');
      showToast('3F The Ledge Art Gallery: Explored Contemporary Malaysian Sculptures & Canvas Exhibition! (+150 UPoints)');
      break;
    }
    case 'climb-camp5': {
      player.grantCaffeineBoost(60);
      addBonusUPoints(item.id, 200);
      audio.playChime('stamp');
      showToast('4F EZ501 Camp5 Climbing Gym: Summited the 24m Lead Overhang Wall! (+200 UPoints & 60s Stamina Boost)');
      break;
    }
    case 'play-bowling': {
      addBonusUPoints(item.id, 150);
      audio.playChime('bell');
      showToast('4F EZ401 Wangsa Bowl: Cosmic Ten-Pin STRIKE on Tournament Lane 01! (+150 UPoints)');
      break;
    }
    case 'play-claw': {
      addBonusUPoints(item.id, 100);
      audio.playChime('bell');
      showToast('4F EZ402 Toy Catcher: Caught a Limited-Edition Plushie in the UFO Claw Machine! (+100 UPoints)');
      break;
    }
    case 'play-karaoke': {
      addBonusUPoints(item.id, 150);
      audio.playChime('stamp');
      showToast('4F EZ502 Diva VIP Karaoke: Full 100-Point Encore Score in the Concert KTV Suite! (+150 UPoints)');
      break;
    }
    case 'play-maimai': {
      addBonusUPoints(item.id, 150);
      audio.playChime('bell');
      showToast('4F EZ503 Cross Fire Arcade: ALL PERFECT (SSS+) on maimai DX PRiSM Rhythm Cabinet! (+150 UPoints)');
      break;
    }
    case 'ev-charge': {
      addBonusUPoints(item.id, 100);
      audio.playChime('stamp');
      showToast('4F EVCS457 Oval Supercharger Bay: 180kW DC Fast Charge Activated via 1PAY! (+100 UPoints)');
      break;
    }
    case 'secret-garden-stamp': {
      addBonusUPoints(item.id, 120);
      audio.playChime('stamp');
      showToast('Upper Roof UR603A Secret Garden: Stamped Southeast Asia’s Largest Rooftop Botanical Sanctuary!');
      break;
    }
    case 'play-futsal': {
      player.grantCaffeineBoost(45);
      addBonusUPoints(item.id, 150);
      audio.playChime('bell');
      showToast('UR602 Padang @ 1U Rooftop Futsal: Top-Corner Volley Goal Scored! (+150 UPoints & Speed Boost)');
      break;
    }
    case 'play-baseball': {
      addBonusUPoints(item.id, 150);
      audio.playChime('bell');
      showToast('UR603 Baseball Cage @ 1U: Crushed a 110 km/h Fastball Home Run off the Pitching Machine! (+150 UPoints)');
      break;
    }
    case 'play-padel': {
      player.grantCaffeineBoost(45);
      addBonusUPoints(item.id, 150);
      audio.playChime('bell');
      showToast('UR601 ASCARO Padel & Social Club: Winning Smash on Panoramic Rooftop Court 1! (+150 UPoints)');
      break;
    }
    case 'skyline-vista': {
      addBonusUPoints(item.id, 200);
      audio.playChime('stamp');
      showToast('KL Skyline Binoculars: Viewing Petronas Twin Towers (KLCC), Merdeka 118 & Menara KL! (+200 UPoints)');
      break;
    }
    case 'visit-kiosk': {
      const k = item.kiosk;
      const isAdded = addBonusUPoints(item.id, 50);
      if (k.kind !== 'perfume' && k.kind !== 'tech') {
        player.grantCaffeineBoost(45);
      }
      audio.playChime('stamp');
      showToast(
        `${k.name} (Lot ${k.lot}): ${k.sub}${k.kind !== 'perfume' && k.kind !== 'tech' ? ' • +28% Speed Boost!' : ''}${isAdded ? ' (+50 UPoints)' : ''}`
      );
      break;
    }
    case 'visit-store': {
      const s = item.store;
      const isAdded = addBonusUPoints(item.id, 35);
      const isFood =
        s.style === 'dining' ||
        s.style === 'kopitiam' ||
        s.style === 'japanese' ||
        s.style === 'korean' ||
        s.style === 'bakery' ||
        s.style === 'wok';
      if (isFood) player.grantCaffeineBoost(45);
      audio.playChime('stamp');
      showToast(
        `${s.name} (Lot ${s.lot} • ${FLOORS[s.floor].code}): ${s.subtitle}${isFood ? ' • Dining Refreshment Boost!' : ''}${isAdded ? ' (+35 UPoints)' : ''}`
      );
      break;
    }
    case 'call-elevator': {
      traversal.boardElevator(item.elevatorId, item.floorIndex, player);
      syncElevatorHUD();
      audio.playChime('elevator');
      showToast(
        `Boarded ${FLOORS[item.floorIndex].code} Panoramic Glass Lift — click any floor button (or press 1–7) to ride!`
      );
      break;
    }
    case 'open-directory': {
      openDirectoryModal();
      break;
    }
    default:
      break;
  }
}

// ============================================================================
// 5. PANORAMIC ELEVATOR HUD PANEL & DIRECTORY MODAL (160+ VERIFIED LOTS)
// ============================================================================
const elevPanel = document.getElementById('elevator-panel');
const elevBtnContainer = document.getElementById('elevator-buttons');
let lastShownLiftId = null;

function syncElevatorHUD() {
  const lift = player.ridingElevator;
  if (!lift) {
    elevPanel.classList.add('hidden');
    lastShownLiftId = null;
    return;
  }

  elevPanel.classList.remove('hidden');
  if (lastShownLiftId !== lift.id) {
    lastShownLiftId = lift.id;
    elevBtnContainer.innerHTML = '';
    for (let f = lift.maxFloor; f >= lift.minFloor; f--) {
      const btn = document.createElement('button');
      btn.className = 'elev-floor-btn';
      btn.dataset.floor = String(f);
      btn.textContent = `${FLOORS[f].code} • ${FLOORS[f].name.split('(')[0].trim()}`;
      btn.addEventListener('click', () => {
        audio.init();
        traversal.commandElevator(lift.id, f);
        showToast(`Glass Lift heading to ${FLOORS[f].code} (${FLOORS[f].name})...`);
      });
      elevBtnContainer.appendChild(btn);
    }
  }

  for (const child of elevBtnContainer.children) {
    child.classList.toggle('active', Number(child.dataset.floor) === lift.targetFloor);
  }
}

const dirModal = document.getElementById('directory-modal');
const dirTabs = document.getElementById('dir-floor-tabs');
const dirCatPills = document.getElementById('dir-cat-pills');
const dirSearchInput = document.getElementById('dir-search-input');
const dirLandmarksGrid = document.getElementById('dir-landmarks-grid');
const dirStoresGrid = document.getElementById('dir-stores-grid');
let selectedDirFloor = 'ALL';
let selectedDirCat = 'ALL';
let dirSearchQuery = '';

// Ensure Interactive 2D Floorplan Canvas exists inside #directory-modal (reuses index.html element if present, or injects cleanly!)
let dirFloorplanCanvas = document.getElementById('dir-floorplan-canvas');
let dirFloorplanTitleEl = document.getElementById('dir-floorplan-title');
let dirFloorplanTooltipEl = document.getElementById('dir-floorplan-tooltip');
if (!dirFloorplanCanvas && dirModal) {
  const dirBody = dirModal.querySelector('.directory-body');
  if (dirBody) {
    const fpSec = document.createElement('div');
    fpSec.id = 'dir-floorplan-section';
    fpSec.className = 'dir-section dir-floorplan-section';
    fpSec.innerHTML = `
      <div class="dir-floorplan-header">
        <h3 id="dir-floorplan-title">INTERACTIVE 2D FLOORPLAN</h3>
        <div class="dir-floorplan-legend">
          <span><i style="background:#ec4899"></i>1UE</span>
          <span><i style="background:#fbbf24"></i>Old Wing</span>
          <span><i style="background:#a78bfa"></i>Promenade</span>
          <span><i style="background:#10b981"></i>Rainforest</span>
          <span><i style="background:#38bdf8"></i>Highstreet / Oval</span>
          <span><i style="background:#020617;border:1px solid #64748b"></i>Atrium Void</span>
          <span><i style="background:#facc15"></i>Escalator</span>
          <span><i style="background:#22d3ee"></i>Lift</span>
          <span><i style="background:#f97316;border-radius:50%"></i>Store Pin</span>
          <span><i style="background:#a10022;border:1px solid #e9b03f;border-radius:50%"></i>Landmark</span>
        </div>
      </div>
      <div class="dir-floorplan-canvas-wrap">
        <canvas id="dir-floorplan-canvas" width="920" height="236"></canvas>
        <div id="dir-floorplan-tooltip" class="dir-floorplan-tooltip hidden"></div>
      </div>
      <div class="dir-floorplan-hint">
        <span>Click any pin on the floorplan to fast-travel safely outside the outlet • Select a floor tab above to inspect each level's exact cutouts &amp; skybridges</span>
        <span id="dir-floorplan-meta"></span>
      </div>
    `;
    dirBody.insertBefore(fpSec, dirBody.firstChild);
    dirFloorplanCanvas = document.getElementById('dir-floorplan-canvas');
    dirFloorplanTitleEl = document.getElementById('dir-floorplan-title');
    dirFloorplanTooltipEl = document.getElementById('dir-floorplan-tooltip');
  }
} else if (dirFloorplanCanvas && !dirFloorplanTooltipEl && dirFloorplanCanvas.parentElement) {
  dirFloorplanCanvas.parentElement.style.position = 'relative';
  dirFloorplanTooltipEl = document.createElement('div');
  dirFloorplanTooltipEl.id = 'dir-floorplan-tooltip';
  dirFloorplanTooltipEl.className = 'dir-floorplan-tooltip hidden';
  dirFloorplanCanvas.parentElement.appendChild(dirFloorplanTooltipEl);
}

const DIR_CATS = [
  { id: 'ALL', label: 'All Outlets' },
  { id: 'fashion', label: 'Fashion & Beauty', styles: ['fashion', 'luxury', 'beauty', 'sephora', 'anchor', 'perfume'] },
  { id: 'dining', label: 'Dining & Café', styles: ['dining', 'kopitiam', 'bakery', 'japanese', 'korean', 'wok', 'cafe', 'popcorn', 'sushi-booth'] },
  { id: 'sports', label: 'Sports & Lifestyle', styles: ['sports', 'gym', 'furniture', 'kitchenware', 'books', 'tech', 'padel', 'futsal', 'baseball'] },
  { id: 'fun', label: 'Entertainment & 1UE', styles: ['cinema', 'arcade', 'rollerwa', 'skydiving', 'toys', 'lovelock', 'scuba', 'photobooth', 'garden', 'rooftop', 'padel', 'futsal', 'baseball'] },
  { id: 'market', label: 'Supermarket & Services', styles: ['supermarket', 'herbal', 'transit', 'gallery', 'bank', 'pharmacy', 'optical'] },
  { id: 'facilities', label: 'Mall Facilities & Car Park', isFacilities: true }
];

// ============================================================================
// VOID-SAFE & COLLISION-SAFE TELEPORT RESOLVER (ZERO FLOATING / ESCALATOR SPAWNS!)
// ============================================================================
function isPointInCanonicalVoid(floorIdx, x, z, margin = 0.55) {
  const m = margin;
  if (typeof isAtriumVoid === 'function') {
    if (
      isAtriumVoid(floorIdx, x, z) ||
      isAtriumVoid(floorIdx, x + m, z) ||
      isAtriumVoid(floorIdx, x - m, z) ||
      isAtriumVoid(floorIdx, x, z + m) ||
      isAtriumVoid(floorIdx, x, z - m)
    ) {
      return true;
    }
  }
  const inRect = (r) => r && x >= r.xMin - m && x <= r.xMax + m && z >= r.zMin - m && z <= r.zMax + m;
  if (inRect(getFlowRiderVoid(floorIdx))) return true;
  if (inRect(getChessCourtyardVoid(floorIdx))) return true;
  for (const pv of getPromenadeVoids(floorIdx)) {
    if (inRect(pv)) return true;
  }
  if (inRect(getHighstreetVoid(floorIdx))) return true;
  if (floorIdx >= 2 && floorIdx <= 4 && inRect(BOUNDS.centreCourtVoid)) return true;
  if (floorIdx >= 1 && floorIdx <= 6) {
    const rxRF = floorIdx <= 3 ? 17.6 : floorIdx === 4 ? 18.0 : floorIdx === 5 ? 18.75 : 19.65;
    const rzRF = floorIdx <= 3 ? 12.8 : floorIdx === 4 ? 13.1 : floorIdx === 5 ? 13.65 : 14.3;
    const nxR = (x - 38.0) / (rxRF + m);
    const nzR = z / (rzRF + m);
    if (nxR * nxR + nzR * nzR < 1.0) {
      const onBoardwalk =
        floorIdx === 1 &&
        ((x >= 20.2 && x <= 46.4 && Math.abs(z) <= 2.9) || (x >= 34.2 && x <= 40.0 && Math.abs(z) <= 12.8));
      const rb = BOUNDS.rainbowBridge2F;
      const onRainbow = floorIdx === 3 && x >= rb.xMin + 0.3 && x <= rb.xMax - 0.3 && z >= rb.zMin && z <= rb.zMax;
      if (!onBoardwalk && !onRainbow) return true;
    }
    const ov = BOUNDS.ovalVoid;
    const lb = getOvalLiftBridgeBounds(floorIdx);
    const onOvalBridge = lb && x >= lb.xMin + 0.2 && x <= lb.xMax - 0.2 && z >= lb.zMin + 0.3 && z <= lb.zMax - 0.3;
    const nxO = (x - ov.cx) / (ov.rx + m);
    const nzO = (z - ov.cz) / (ov.rz + m);
    if (!onOvalBridge && nxO * nxO + nzO * nzO < 1.0) return true;
  }
  return false;
}

function isPointOnEscalatorRamp(floorIdx, x, z) {
  for (let i = 0; i < ESCALATOR_BANKS.length; i++) {
    const e = ESCALATOR_BANKS[i];
    if (e.lowerFloor !== floorIdx && e.upperFloor !== floorIdx) continue;
    const x0 = Math.min(e.xStart, e.xEnd) - 0.65;
    const x1 = Math.max(e.xStart, e.xEnd) + 0.65;
    if (x >= x0 && x <= x1 && Math.abs(z - e.z) <= (e.width || 1.5) * 0.78) {
      return true;
    }
  }
  return false;
}

function isPointSafeToStand(floorIdx, x, z, radius = 0.44) {
  if (!Number.isFinite(x) || !Number.isFinite(z)) return false;
  if (
    !isWalkableOnFloor(floorIdx, x, z) ||
    !isWalkableOnFloor(floorIdx, x + 0.35, z) ||
    !isWalkableOnFloor(floorIdx, x - 0.35, z) ||
    !isWalkableOnFloor(floorIdx, x, z + 0.35) ||
    !isWalkableOnFloor(floorIdx, x, z - 0.35)
  ) {
    return false;
  }
  if (isPointInCanonicalVoid(floorIdx, x, z, 0.55)) return false;
  if (isPointOnEscalatorRamp(floorIdx, x, z)) return false;
  if (player && player.collisionSystem && typeof player.collisionSystem.inspectPoint === 'function') {
    const hits = player.collisionSystem.inspectPoint(floorIdx, x, z, radius, traversal);
    if (hits && hits.length > 0) return false;
  }
  return true;
}

function resolveSafeTeleportTarget(unit, preferredPos = null) {
  const floorIdx = unit.floor;
  const lookYaw = (tx, tz) => Math.atan2(-(unit.x - tx), -(unit.z - tz));

  if (preferredPos && isPointSafeToStand(floorIdx, preferredPos.x, preferredPos.z)) {
    return {
      x: preferredPos.x,
      z: preferredPos.z,
      yaw: preferredPos.yaw ?? lookYaw(preferredPos.x, preferredPos.z)
    };
  }

  // Landmarks already specify curated stand coordinates; use directly if safe, else spiral cleanly nearby
  if (unit.isLandmark || unit.side === 'L') {
    if (isPointSafeToStand(floorIdx, unit.x, unit.z)) {
      return { x: unit.x, z: unit.z, yaw: unit.yaw ?? 0 };
    }
  }

  const side = unit.side;
  if (side === 'N' || side === 'S' || side === 'W' || side === 'E') {
    const nX = side === 'W' ? 1 : side === 'E' ? -1 : 0;
    const nZ = side === 'N' ? 1 : side === 'S' ? -1 : 0;
    const rX = -nZ;
    const rZ = nX;
    const dists = [3.6, 4.4, 2.8, 5.2, 6.2, 2.2];
    const lats = [0, 1.8, -1.8, 3.6, -3.6, 5.5, -5.5];
    for (const d of dists) {
      for (const lat of lats) {
        const cx = unit.x + nX * d + rX * lat;
        const cz = unit.z + nZ * d + rZ * lat;
        if (isPointSafeToStand(floorIdx, cx, cz)) {
          return { x: cx, z: cz, yaw: lookYaw(cx, cz) };
        }
      }
    }
    // Side-wing perpendicular fallback (e.g., 4F EZ501 Camp5 beside Rainforest void & lift shaft!)
    for (const d of [2.4, 1.6, 3.2, 4.5]) {
      for (const lat of [8.0, -8.0, 11.5, -11.5, 15.0, -15.0]) {
        const cx = unit.x + nX * d + rX * lat;
        const cz = unit.z + nZ * d + rZ * lat;
        if (isPointSafeToStand(floorIdx, cx, cz)) {
          return { x: cx, z: cz, yaw: lookYaw(cx, cz) };
        }
      }
    }
  }

  // Kiosk / open-concourse radial ring probe
  const ringDirs = [
    [0, 1], [0, -1], [1, 0], [-1, 0],
    [0.707, 0.707], [-0.707, 0.707], [0.707, -0.707], [-0.707, -0.707]
  ];
  for (const d of [3.2, 4.2, 2.6, 5.2, 6.4, 8.0, 10.5]) {
    for (const [dx, dz] of ringDirs) {
      const cx = unit.x + dx * d;
      const cz = unit.z + dz * d;
      if (isPointSafeToStand(floorIdx, cx, cz)) {
        return { x: cx, z: cz, yaw: unit.yaw ?? lookYaw(cx, cz) };
      }
    }
  }

  // Final guaranteed collision-system pushout fallback
  const seedX = preferredPos ? preferredPos.x : unit.x;
  const seedZ = preferredPos ? preferredPos.z : unit.z;
  if (player && player.collisionSystem && typeof player.collisionSystem.findSafeWalkablePoint === 'function') {
    const safe = player.collisionSystem.findSafeWalkablePoint(floorIdx, seedX, seedZ, 0.44, traversal);
    return { x: safe.x, z: safe.z, yaw: unit.yaw ?? lookYaw(safe.x, safe.z) };
  }
  return { x: seedX, z: seedZ, yaw: unit.yaw ?? 0 };
}

function teleportToDirectoryUnit(unit) {
  const target = resolveSafeTeleportTarget(unit);
  closeDirectoryModal();
  closeIntroOverlay();
  player.teleportTo(unit.floor, target.x, target.z, target.yaw, 0.02);
  if (unit.isLandmark && unit.isStamp) {
    awardStamp(unit.id, unit.upoints);
  }
  const fCode = FLOORS[unit.floor] ? FLOORS[unit.floor].code : '';
  const suffix = unit.lot ? ` (${fCode} • Lot ${unit.lot})` : ` (${fCode})`;
  showToast(`Arrived at ${unit.name}${suffix}`);
}

const totalDirectoryOutlets = () => STORES.length + KIOSKS.length + MALL_FACILITIES.length;
if (dirSearchInput) {
  dirSearchInput.placeholder = `Search ${totalDirectoryOutlets()} verified outlets, kiosks, landmarks & facilities (e.g. Sephora, Putien, Secret Garden, Surau, G320)...`;
  dirSearchInput.addEventListener('input', (e) => {
    dirSearchQuery = (e.target.value || '').trim().toLowerCase();
    renderDirectoryContent();
  });
}

let activeDirFloorplanPins = [];
let hoveredDirPin = null;
let dirFloorplanFloorIdx = 3;
let lastDirFilteredStores = [];
let lastDirFilteredLandmarks = [];

function renderDirectoryContent() {
  dirTabs.innerHTML = '';
  const tabOptions = ['ALL', ...FLOORS.map((f) => f.code)];
  for (const code of tabOptions) {
    const b = document.createElement('button');
    b.className = `floor-tab-btn ${selectedDirFloor === code ? 'active' : ''}`;
    b.textContent = code === 'ALL' ? 'All 7 Levels' : `${code} — ${FLOORS.find((x) => x.code === code).name}`;
    b.addEventListener('click', () => {
      selectedDirFloor = code;
      renderDirectoryContent();
    });
    dirTabs.appendChild(b);
  }

  if (dirCatPills) {
    dirCatPills.innerHTML = '';
    for (const cat of DIR_CATS) {
      const cb = document.createElement('button');
      cb.className = `cat-pill-btn ${selectedDirCat === cat.id ? 'active' : ''}`;
      cb.textContent = cat.label;
      cb.addEventListener('click', () => {
        selectedDirCat = cat.id;
        renderDirectoryContent();
      });
      dirCatPills.appendChild(cb);
    }
  }

  const floorFilterIdx =
    selectedDirFloor === 'ALL' ? null : FLOORS.find((f) => f.code === selectedDirFloor)?.index;

  dirLandmarksGrid.innerHTML = '';
  const filteredLandmarks = LANDMARKS.filter((lm) => {
    if (floorFilterIdx !== null && lm.floor !== floorFilterIdx) return false;
    if (dirSearchQuery) {
      const fInfo = FLOORS[lm.floor];
      const hay = `${lm.name} ${lm.category || ''} ${lm.desc || ''} ${fInfo ? `${fInfo.code} ${fInfo.name}` : ''}`.toLowerCase();
      if (!hay.includes(dirSearchQuery)) return false;
    }
    return true;
  });
  for (const lm of filteredLandmarks) {
    const chip = document.createElement('button');
    chip.className = 'landmark-chip';
    const isStamped = stampedIds.has(lm.id);
    const shortTitle = lm.name.split(',')[0].split('&')[0].trim();
    chip.innerHTML = `
      <span>${FLOORS[lm.floor].code} • ${lm.isStamp ? (isStamped ? '✓ STAMPED' : `+${lm.upoints} UPoints`) : lm.category}</span>
      <strong>${shortTitle} →</strong>
    `;
    chip.addEventListener('click', () => {
      teleportToDirectoryUnit({ ...lm, isLandmark: true });
    });
    dirLandmarksGrid.appendChild(chip);
  }
  const lmWrap = dirLandmarksGrid.closest('.dir-landmarks-compact');
  if (lmWrap) {
    lmWrap.style.display = filteredLandmarks.length > 0 ? '' : 'none';
  }

  dirStoresGrid.innerHTML = '';
  const activeCatObj = DIR_CATS.find((c) => c.id === selectedDirCat);
  const isFacTab = Boolean(activeCatObj && activeCatObj.isFacilities);
  const mappedKiosks = KIOSKS.map((k) => ({
    id: k.id,
    name: k.name,
    subtitle: `${k.sub || 'Specialty Kiosk'} (Concourse Kiosk)`,
    lot: k.lot,
    floor: k.floor,
    wing: k.wing || 'Kiosk',
    style: k.kind || 'cafe',
    x: k.x,
    z: k.z,
    side: 'K',
    isKiosk: true
  }));
  const mappedFacilities = MALL_FACILITIES.map((f) => ({ ...f, isFacility: true }));

  const allUnits = isFacTab
    ? mappedFacilities
    : selectedDirCat === 'ALL' && dirSearchQuery
      ? [...STORES, ...mappedKiosks, ...mappedFacilities]
      : [...STORES, ...mappedKiosks];

  const filteredStores = allUnits.filter((s) => {
    if (floorFilterIdx !== null && s.floor !== floorFilterIdx) return false;
    if (activeCatObj && activeCatObj.styles && !activeCatObj.styles.includes(s.style || 'fashion')) return false;
    if (dirSearchQuery) {
      const fInfo = FLOORS[s.floor];
      const hay = `${s.name} ${s.lot || ''} ${s.wing || ''} ${s.subtitle || ''} ${fInfo ? `${fInfo.code} ${fInfo.name}` : ''}`.toLowerCase();
      if (!hay.includes(dirSearchQuery)) return false;
    }
    return true;
  });

  const dirBannerSubEl = document.getElementById('dir-banner-sub');
  const dirSecTitleEl = document.getElementById('dir-section-title');
  if (dirBannerSubEl) {
    dirBannerSubEl.textContent = isFacTab
      ? 'IT’S ALL IN ONE • CLICK ANY FACILITY OR FLOORPLAN PIN TO TELEPORT'
      : 'IT’S ALL IN ONE • CLICK ANY OUTLET OR FLOORPLAN PIN TO TELEPORT';
  }
  if (dirSecTitleEl) {
    dirSecTitleEl.innerHTML = isFacTab
      ? `MALL FACILITIES, ACCESS &amp; CAR PARK (<span id="dir-store-count">${filteredStores.length}</span> FACILITIES)`
      : `OFFICIAL SINGLE-BRAND OUTLETS (<span id="dir-store-count">${filteredStores.length}</span> OUTLETS)`;
  } else {
    const cntEl = document.getElementById('dir-store-count');
    if (cntEl) cntEl.textContent = String(filteredStores.length);
  }
  if (dirSearchInput) {
    dirSearchInput.placeholder = isFacTab
      ? `Search ${MALL_FACILITIES.length} mall facilities: restrooms, suraus, car park lobbies, overlooks & MRT links...`
      : `Search ${totalDirectoryOutlets()} verified outlets, kiosks, landmarks & facilities (e.g. Sephora, Putien, Secret Garden, Surau, G320)...`;
  }

  for (const s of filteredStores) {
    const item = document.createElement('div');
    item.className = 'store-dir-item';
    const topTag = s.isFacility
      ? `${FLOORS[s.floor].code} • FACILITY`
      : s.isKiosk
        ? `${FLOORS[s.floor].code} • KIOSK ${s.lot}`
        : `${FLOORS[s.floor].code} • LOT ${s.lot}`;
    item.innerHTML = `
      <div class="store-dir-top">
        <span>${topTag}</span>
        <span>${s.wing}</span>
      </div>
      <div class="store-dir-name">${s.name}</div>
      <div class="store-dir-sub">${s.subtitle || ''}</div>
    `;
    item.addEventListener('click', () => teleportToDirectoryUnit(s));
    dirStoresGrid.appendChild(item);
  }

  // Render interactive 2D architectural floorplan for selected floor (or live player floor when 'ALL')
  lastDirFilteredStores = filteredStores;
  lastDirFilteredLandmarks = filteredLandmarks;
  dirFloorplanFloorIdx = floorFilterIdx !== null ? floorFilterIdx : (player ? player.floorIndex : 3);
  drawDirectoryFloorplan(dirFloorplanFloorIdx, filteredStores, filteredLandmarks);
}

function openDirectoryModal() {
  if (document.pointerLockElement) document.exitPointerLock();
  player.modalOpen = true;
  document.body.classList.add('modal-open');
  renderDirectoryContent();
  dirModal.classList.remove('hidden');
}

function closeDirectoryModal() {
  dirModal.classList.add('hidden');
  if (dirFloorplanTooltipEl) dirFloorplanTooltipEl.classList.add('hidden');
  const introHidden = document.getElementById('intro-overlay').classList.contains('hidden');
  player.modalOpen = !introHidden;
  document.body.classList.toggle('modal-open', !introHidden);
}

function closeIntroOverlay() {
  const intro = document.getElementById('intro-overlay');
  if (!intro.classList.contains('hidden')) {
    intro.classList.add('hidden');
    player.modalOpen = false;
    document.body.classList.remove('modal-open');
    audio.init();
  }
}

// ============================================================================
// 6. UNIFIED 1:1 3D-ACCURATE 2D FLOORPLAN ENGINE (HUD MINIMAP + MODAL MAP)
// Driven directly by locked Single-Source Void helpers (MallLayout) across all 7 levels!
// ============================================================================
const MAP_WORLD_XMIN = -194;
const MAP_WORLD_SPAN_X = 378; // -194 .. +184
const MAP_WORLD_ZMIN = -37;
const MAP_WORLD_SPAN_Z = 74;  // -37 .. +37 (includes 2F Saranghae Bridge z=-34.2 & 3F SKYWALKER z=-27.6!)

function mapWorldToCanvas(wx, wz, W, H) {
  return [((wx - MAP_WORLD_XMIN) / MAP_WORLD_SPAN_X) * W, ((wz - MAP_WORLD_ZMIN) / MAP_WORLD_SPAN_Z) * H];
}

function renderArchitecturalFloorplan(ctx, floorIndex, W, H, detailed = false) {
  const floor = FLOORS[floorIndex];
  if (!floor) return;
  const toXY = (wx, wz) => mapWorldToCanvas(wx, wz, W, H);
  const sx = W / MAP_WORLD_SPAN_X;
  const sy = H / MAP_WORLD_SPAN_Z;

  // Clean dark architectural blueprint ground
  ctx.fillStyle = detailed ? '#0f172a' : '#181c24';
  ctx.fillRect(0, 0, W, H);

  // Subtle architectural grid in detailed modal map
  if (detailed) {
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
    ctx.lineWidth = 1;
    for (let gx = -180; gx <= 180; gx += 20) {
      const [px] = toXY(gx, 0);
      ctx.beginPath();
      ctx.moveTo(px, 0);
      ctx.lineTo(px, H);
      ctx.stroke();
    }
    for (let gz = -30; gz <= 30; gz += 10) {
      const [, py] = toXY(0, gz);
      ctx.beginPath();
      ctx.moveTo(0, py);
      ctx.lineTo(W, py);
      ctx.stroke();
    }
  }

  // Lebuh Bandar Utama highway underpass corridor below Promenade
  const [rx1] = toXY(-27, 0);
  const [rx2] = toXY(11, 0);
  ctx.fillStyle = 'rgba(30, 41, 59, 0.78)';
  ctx.fillRect(rx1, 0, rx2 - rx1, H);
  if (detailed) {
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.28)';
    ctx.beginPath();
    ctx.moveTo((rx1 + rx2) * 0.5, 0);
    ctx.lineTo((rx1 + rx2) * 0.5, H);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  const drawVoidRect = (r, strokeHex = 'rgba(148, 163, 184, 0.55)', fillHex = 'rgba(2, 6, 23, 0.86)') => {
    if (!r) return;
    const [x1, y1] = toXY(r.xMin, r.zMin);
    const [x2, y2] = toXY(r.xMax, r.zMax);
    ctx.fillStyle = fillHex;
    ctx.fillRect(x1, y1, x2 - x1, y2 - y1);
    ctx.strokeStyle = strokeHex;
    ctx.lineWidth = detailed ? 1.2 : 0.8;
    ctx.strokeRect(x1, y1, x2 - x1, y2 - y1);
  };

  // 1. 1 UTAMA E (1UE) + 2F Saranghae Bridge + 3F SKYWALKER + FlowRider (GF) + Giant Chess (1F..3F)
  if (floor.has1UE) {
    const [x1, y1] = toXY(BOUNDS.ueWing.xMin, BOUNDS.ueWing.zMin);
    const [x2, y2] = toXY(BOUNDS.ueWing.xMax, BOUNDS.ueWing.zMax);
    ctx.fillStyle = 'rgba(236, 72, 153, 0.24)';
    ctx.strokeStyle = '#ec4899';
    ctx.lineWidth = detailed ? 1.5 : 1.1;
    ctx.fillRect(x1, y1, x2 - x1, y2 - y1);
    ctx.strokeRect(x1, y1, x2 - x1, y2 - y1);

    // 2F Outdoor Saranghae Bridge (z = -34.2..-19.2)
    if (floorIndex === 3) {
      const [bx1, by1] = toXY(-147.2, -34.2);
      const [bx2, by2] = toXY(-135.2, -19.2);
      ctx.fillStyle = 'rgba(244, 114, 182, 0.34)';
      ctx.strokeStyle = '#f472b6';
      ctx.lineWidth = detailed ? 1.4 : 1.0;
      ctx.fillRect(bx1, by1, bx2 - bx1, by2 - by1);
      ctx.strokeRect(bx1, by1, bx2 - bx1, by2 - by1);
    }
    // 3F Cantilevered SKYWALKER Glass Skywalk (z = -27.55..-23.4)
    if (floorIndex === 4) {
      const [sx1, sy1] = toXY(-146.2, -27.55);
      const [sx2, sy2] = toXY(-135.2, -23.4);
      ctx.fillStyle = 'rgba(103, 232, 249, 0.36)';
      ctx.strokeStyle = '#67e8f9';
      ctx.lineWidth = detailed ? 1.4 : 1.0;
      ctx.fillRect(sx1, sy1, sx2 - sx1, sy2 - sy1);
      ctx.strokeRect(sx1, sy1, sx2 - sx1, sy2 - sy1);
    }

    // FlowRider Courtyard Void (GF ONLY — LG/1F/2F/3F are solid walkable slabs!)
    const frVoid = getFlowRiderVoid(floorIndex);
    if (frVoid) {
      drawVoidRect(frVoid, '#38bdf8', 'rgba(8, 47, 73, 0.88)');
    }
    // Giant Chess Courtyard Void (1F..3F)
    const chessVoid = getChessCourtyardVoid(floorIndex);
    if (chessVoid) {
      drawVoidRect(chessVoid, '#f472b6', 'rgba(2, 6, 23, 0.86)');
    }
  }

  // 2. OLD WING + Centre Court Atrium Void (OPENS ON 1F+ ONLY — LG & GF ARE SOLID!)
  if (floor.hasOldWing) {
    const [x1, y1] = toXY(BOUNDS.oldWing.xMin, BOUNDS.oldWing.zMin);
    const [x2, y2] = toXY(BOUNDS.oldWing.xMax, BOUNDS.oldWing.zMax);
    ctx.fillStyle = 'rgba(251, 191, 36, 0.22)';
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = detailed ? 1.5 : 1.1;
    ctx.fillRect(x1, y1, x2 - x1, y2 - y1);
    ctx.strokeRect(x1, y1, x2 - x1, y2 - y1);

    if (floorIndex >= 2 && floorIndex <= 4) {
      drawVoidRect(BOUNDS.centreCourtVoid, 'rgba(251, 191, 36, 0.65)');
    } else if (floorIndex === 1 && detailed) {
      // Subtle solid Centre Court event plaza outline on GF
      const cc = BOUNDS.centreCourtVoid;
      const [cx1, cy1] = toXY(cc.xMin, cc.zMin);
      const [cx2, cy2] = toXY(cc.xMax, cc.zMax);
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.45)';
      ctx.strokeRect(cx1, cy1, cx2 - cx1, cy2 - cy1);
      ctx.setLineDash([]);
    }
  }

  // 3. PROMENADE LINKBRIDGE + 1F/2F/3F Atrium Voids
  if (floor.hasPromenade) {
    const [lx1, ly1] = toXY(BOUNDS.promenade.xMin, BOUNDS.promenade.zMin);
    const [lx2, ly2] = toXY(BOUNDS.promenade.xMax, BOUNDS.promenade.zMax);
    ctx.fillStyle = 'rgba(167, 139, 250, 0.34)';
    ctx.strokeStyle = '#a78bfa';
    ctx.lineWidth = detailed ? 1.4 : 1.0;
    ctx.fillRect(lx1, ly1, lx2 - lx1, ly2 - ly1);
    ctx.strokeRect(lx1, ly1, lx2 - lx1, ly2 - ly1);

    for (const pv of getPromenadeVoids(floorIndex)) {
      drawVoidRect(pv, 'rgba(196, 181, 253, 0.72)');
    }
  }

  // 4. NEW WING (Rainforest, LUXE G, Highstreet, The Oval, 4F EZ & UR Rooftop)
  if (floor.hasNewWing) {
    const b = floor.isRooftop ? BOUNDS.rooftop : BOUNDS.newWing;
    const [nx1, ny1] = toXY(b.xMin, b.zMin);
    const [nx2, ny2] = toXY(b.xMax, b.zMax);
    ctx.fillStyle = floor.isRooftop ? 'rgba(16, 185, 129, 0.28)' : 'rgba(56, 189, 248, 0.22)';
    ctx.strokeStyle = floor.isRooftop ? '#34d399' : '#38bdf8';
    ctx.lineWidth = detailed ? 1.5 : 1.1;
    ctx.fillRect(nx1, ny1, nx2 - nx1, ny2 - ny1);
    ctx.strokeRect(nx1, ny1, nx2 - nx1, ny2 - ny1);

    // True Elliptical Rainforest Atrium (SOLID LG; Koi Pond + Merbau Boardwalks on GF; Rainbow Bridge on 2F; Open Void on 1F/3F/4F/UR)
    const [rfcx, rfcy] = toXY(38.0, 0);
    const rxRF = floorIndex <= 3 ? 17.6 : floorIndex === 4 ? 18.0 : floorIndex === 5 ? 18.75 : 19.65;
    const rzRF = floorIndex <= 3 ? 12.8 : floorIndex === 4 ? 13.1 : floorIndex === 5 ? 13.65 : 14.3;
    ctx.beginPath();
    ctx.ellipse(rfcx, rfcy, rxRF * sx, rzRF * sy, 0, 0, Math.PI * 2);
    if (floorIndex === 0) {
      ctx.fillStyle = 'rgba(16, 185, 129, 0.34)';
      ctx.fill();
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = detailed ? 1.3 : 0.9;
      ctx.stroke();
    } else {
      ctx.fillStyle = floorIndex === 1 ? 'rgba(6, 78, 59, 0.88)' : 'rgba(2, 24, 22, 0.86)';
      ctx.fill();
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = detailed ? 1.5 : 1.0;
      ctx.stroke();

      // GF Koi Pond Walkable Merbau Wooden Boardwalks
      if (floorIndex === 1) {
        ctx.fillStyle = '#c28a4e';
        const [w1x1, w1y1] = toXY(19.8, -3.3);
        const [w1x2, w1y2] = toXY(46.8, 3.3);
        ctx.fillRect(w1x1, w1y1, w1x2 - w1x1, w1y2 - w1y1);
        const [w2x1, w2y1] = toXY(33.8, -13.2);
        const [w2x2, w2y2] = toXY(40.4, 13.2);
        ctx.fillRect(w2x1, w2y1, w2x2 - w2x1, w2y2 - w2y1);
      }
      // 2F Rainbow Suspension Bridge
      if (floorIndex === 3) {
        const rb = BOUNDS.rainbowBridge2F;
        const [bx1, by1] = toXY(rb.xMin, rb.zMin);
        const [bx2, by2] = toXY(rb.xMax, rb.zMax);
        ctx.fillStyle = '#e9b03f';
        ctx.fillRect(bx1, by1, bx2 - bx1, by2 - by1);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = detailed ? 1.2 : 0.8;
        ctx.strokeRect(bx1, by1, bx2 - bx1, by2 - by1);
      }
    }

    // Highstreet Void (OPEN ON 2F & 3F ONLY — 1F Highstreet is SOLID walkable floor!)
    const hsVoid = getHighstreetVoid(floorIndex);
    if (hsVoid) {
      drawVoidRect(hsVoid, 'rgba(56, 189, 248, 0.65)');
    }

    // The Oval Atrium (SOLID ON LG — OPEN ON GF..UR!) + Exact Proportional Ellipse + Oval Lift Bridge
    const ov = BOUNDS.ovalVoid;
    const [ocx, ocy] = toXY(ov.cx, ov.cz);
    ctx.beginPath();
    ctx.ellipse(ocx, ocy, ov.rx * sx, ov.rz * sy, 0, 0, Math.PI * 2);
    if (floorIndex === 0) {
      ctx.fillStyle = 'rgba(56, 189, 248, 0.14)';
      ctx.fill();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.65)';
      ctx.lineWidth = detailed ? 1.3 : 0.9;
      ctx.stroke();
      ctx.setLineDash([]);
    } else {
      ctx.fillStyle = 'rgba(2, 6, 23, 0.86)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.78)';
      ctx.lineWidth = detailed ? 1.5 : 1.0;
      ctx.stroke();

      const lb = getOvalLiftBridgeBounds(floorIndex);
      if (lb) {
        const [lbx1, lby1] = toXY(lb.xMin, lb.zMin);
        const [lbx2, lby2] = toXY(lb.xMax, lb.zMax);
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(lbx1, lby1, lbx2 - lbx1, lby2 - lby1);
      }
    }
  }

  // 5. ESCALATOR BANKS (Yellow bars)
  ctx.fillStyle = '#facc15';
  const escW = detailed ? 7 : 4;
  const escH = detailed ? 3.5 : 2.6;
  for (let i = 0; i < ESCALATOR_BANKS.length; i++) {
    const e = ESCALATOR_BANKS[i];
    if (e.lowerFloor === floorIndex || e.upperFloor === floorIndex) {
      const [ex, ey] = toXY((e.xStart + e.xEnd) * 0.5, e.z);
      ctx.fillRect(ex - escW * 0.5, ey - escH * 0.5, escW, escH);
    }
  }

  // 6. PANORAMIC GLASS ELEVATORS (Cyan-white squares)
  const liftSz = detailed ? 8 : 4.2;
  for (let i = 0; i < ELEVATORS.length; i++) {
    const lift = ELEVATORS[i];
    if (floorIndex >= lift.minFloor && floorIndex <= lift.maxFloor) {
      const [lx, ly] = toXY(lift.x, lift.z);
      ctx.fillStyle = '#22d3ee';
      ctx.fillRect(lx - liftSz * 0.5, ly - liftSz * 0.5, liftSz, liftSz);
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 0.9;
      ctx.strokeRect(lx - liftSz * 0.5, ly - liftSz * 0.5, liftSz, liftSz);
      if (detailed) {
        ctx.fillStyle = '#0f172a';
        ctx.font = '900 7px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('L', lx, ly + 0.5);
      }
    }
  }

  // 7. Wing & Landmark Labels on Detailed Directory Modal Floorplan
  if (detailed) {
    ctx.font = '800 10px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const drawWingLabel = (wx, wz, text, col) => {
      const [lx, ly] = toXY(wx, wz);
      ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
      const tw = ctx.measureText(text).width + 10;
      ctx.fillRect(lx - tw * 0.5, ly - 7, tw, 14);
      ctx.fillStyle = col;
      ctx.fillText(text, lx, ly);
    };
    if (floor.has1UE) {
      drawWingLabel(-159, 0, floorIndex === 1 ? '1UE • FLOWRIDER' : '1 UTAMA E', '#f9a8d4');
      if (floorIndex === 3) drawWingLabel(-141, -28.5, 'SARANGHAE', '#fbcfe8');
      if (floorIndex === 4) drawWingLabel(-141, -30.5, 'SKYWALKER', '#a5f3fc');
    }
    if (floor.hasOldWing) {
      drawWingLabel(-76, 0, floorIndex === 1 ? 'OLD WING • CENTRE COURT (SOLID)' : 'OLD WING • CENTRE COURT', '#fde68a');
    }
    if (floor.hasPromenade) {
      drawWingLabel(-8, -16, 'PROMENADE', '#ddd6fe');
    }
    if (floor.hasNewWing) {
      if (floor.isRooftop) {
        drawWingLabel(38, 0, 'RAINFOREST VOID', '#6ee7b7');
        drawWingLabel(95, 0, 'SECRET GARDEN & PADANG', '#a7f3d0');
        drawWingLabel(138, 0, 'OVAL DOME', '#bae6fd');
      } else {
        drawWingLabel(38, floorIndex === 3 ? -16.5 : 0, floorIndex === 1 ? 'KOI POND' : floorIndex === 3 ? '2F RAINBOW BRIDGE' : 'RAINFOREST', '#6ee7b7');
        drawWingLabel(86, 0, floorIndex === 1 ? 'LUXE G' : floorIndex === 5 ? 'ENTERTAINMENT ZONE' : 'HIGHSTREET', '#bae6fd');
        drawWingLabel(138, 0, floorIndex === 0 ? 'THE OVAL (SOLID LG)' : 'THE OVAL', '#7dd3fc');
      }
    }
  }
}

const minimapCanvas = document.getElementById('minimap-canvas');
const mCtx = minimapCanvas.getContext('2d');
const minimapFloorCache = new Map();

function getOrBakeMinimapFloor(floorIndex) {
  if (minimapFloorCache.has(floorIndex)) return minimapFloorCache.get(floorIndex);
  const W = minimapCanvas.width;
  const H = minimapCanvas.height;
  const off = document.createElement('canvas');
  off.width = W;
  off.height = H;
  const ctx = off.getContext('2d');
  renderArchitecturalFloorplan(ctx, floorIndex, W, H, false);
  minimapFloorCache.set(floorIndex, off);
  return off;
}

function drawMinimap() {
  const W = minimapCanvas.width;
  const H = minimapCanvas.height;
  mCtx.clearRect(0, 0, W, H);
  mCtx.drawImage(getOrBakeMinimapFloor(player.floorIndex), 0, 0);

  const [px, py] = mapWorldToCanvas(player.footPos.x, player.footPos.z, W, H);
  const lookAngle = Math.atan2(-Math.cos(player.yaw), -Math.sin(player.yaw));

  mCtx.save();
  mCtx.translate(px, py);
  mCtx.rotate(lookAngle);
  mCtx.beginPath();
  mCtx.moveTo(0, 0);
  mCtx.arc(0, 0, 13, -0.45, 0.45);
  mCtx.closePath();
  mCtx.fillStyle = 'rgba(56, 189, 248, 0.38)';
  mCtx.fill();
  mCtx.restore();

  mCtx.beginPath();
  mCtx.arc(px, py, 3.4, 0, Math.PI * 2);
  mCtx.fillStyle = '#ffffff';
  mCtx.fill();
  mCtx.strokeStyle = '#0284c7';
  mCtx.lineWidth = 1.4;
  mCtx.stroke();
}

function drawDirectoryFloorplan(floorIndex, filteredStores = [], filteredLandmarks = []) {
  if (!dirFloorplanCanvas) return;
  const ctx = dirFloorplanCanvas.getContext('2d');
  const W = dirFloorplanCanvas.width;
  const H = dirFloorplanCanvas.height;
  ctx.clearRect(0, 0, W, H);
  renderArchitecturalFloorplan(ctx, floorIndex, W, H, true);

  activeDirFloorplanPins = [];
  const floorStores = filteredStores.filter((u) => u.floor === floorIndex);
  const floorLandmarks = filteredLandmarks.filter((lm) => lm.floor === floorIndex);

  // Draw store / kiosk / facility pins on this level
  for (let i = 0; i < floorStores.length; i++) {
    const u = floorStores[i];
    const [px, py] = mapWorldToCanvas(u.x, u.z, W, H);
    const isHov = hoveredDirPin && hoveredDirPin.unit === u;
    const r = isHov ? 5.6 : u.isFacility ? 3.8 : u.isKiosk ? 3.6 : 3.3;
    ctx.beginPath();
    if (u.isFacility) {
      ctx.rect(px - r, py - r, r * 2, r * 2);
      ctx.fillStyle = isHov ? '#5eead4' : '#14b8a6';
    } else if (u.isKiosk) {
      ctx.moveTo(px, py - r - 0.8);
      ctx.lineTo(px + r + 0.8, py);
      ctx.lineTo(px, py + r + 0.8);
      ctx.lineTo(px - r - 0.8, py);
      ctx.closePath();
      ctx.fillStyle = isHov ? '#e9d5ff' : '#c084fc';
    } else {
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fillStyle = isHov ? '#fde047' : '#f97316';
    }
    ctx.fill();
    ctx.strokeStyle = isHov ? '#ffffff' : 'rgba(15, 23, 42, 0.85)';
    ctx.lineWidth = isHov ? 1.8 : 0.9;
    ctx.stroke();
    activeDirFloorplanPins.push({ px, py, r: Math.max(7, r + 4), unit: u, kind: u.isFacility ? 'Facility' : u.isKiosk ? 'Kiosk' : 'Outlet' });
  }

  // Draw prominent crimson/gold landmark pins on top
  for (let i = 0; i < floorLandmarks.length; i++) {
    const lm = floorLandmarks[i];
    const [px, py] = mapWorldToCanvas(lm.x, lm.z, W, H);
    const isHov = hoveredDirPin && hoveredDirPin.unit && hoveredDirPin.unit.id === lm.id;
    const r = isHov ? 7.2 : 5.4;
    ctx.beginPath();
    ctx.arc(px, py, r, 0, Math.PI * 2);
    ctx.fillStyle = '#a10022';
    ctx.fill();
    ctx.strokeStyle = isHov ? '#ffffff' : '#e9b03f';
    ctx.lineWidth = isHov ? 2.2 : 1.7;
    ctx.stroke();
    ctx.fillStyle = '#fef08a';
    ctx.font = '900 8px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('★', px, py + 0.5);
    activeDirFloorplanPins.push({ px, py, r: 10, unit: { ...lm, isLandmark: true }, kind: 'Landmark' });
  }

  // Draw live player position marker when viewing the player's current floor
  if (player && player.floorIndex === floorIndex) {
    const [px, py] = mapWorldToCanvas(player.footPos.x, player.footPos.z, W, H);
    const lookAngle = Math.atan2(-Math.cos(player.yaw), -Math.sin(player.yaw));
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(lookAngle);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, 22, -0.45, 0.45);
    ctx.closePath();
    ctx.fillStyle = 'rgba(56, 189, 248, 0.36)';
    ctx.fill();
    ctx.restore();

    ctx.beginPath();
    ctx.arc(px, py, 5.2, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 2.2;
    ctx.stroke();
  }

  const fObj = FLOORS[floorIndex];
  if (dirFloorplanTitleEl && fObj) {
    const isHere = player && player.floorIndex === floorIndex;
    dirFloorplanTitleEl.textContent = `INTERACTIVE 2D FLOORPLAN — LEVEL ${fObj.code} (${fObj.name})${isHere ? ' • YOU ARE HERE' : ''}`;
  }
  const metaEl = document.getElementById('dir-floorplan-meta');
  if (metaEl && fObj) {
    metaEl.textContent = `${floorStores.length} outlets • ${floorLandmarks.length} landmarks shown on ${fObj.code}`;
  }
}

if (dirFloorplanCanvas) {
  const findPinAtEvent = (e) => {
    const rect = dirFloorplanCanvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;
    const mx = ((e.clientX - rect.left) / rect.width) * dirFloorplanCanvas.width;
    const my = ((e.clientY - rect.top) / rect.height) * dirFloorplanCanvas.height;
    let best = null;
    let bestD2 = Infinity;
    // Prefer landmarks when overlapping (iterate from end since landmarks are pushed last!)
    for (let i = activeDirFloorplanPins.length - 1; i >= 0; i--) {
      const pin = activeDirFloorplanPins[i];
      const dx = mx - pin.px;
      const dy = my - pin.py;
      const d2 = dx * dx + dy * dy;
      if (d2 <= pin.r * pin.r && d2 < bestD2) {
        bestD2 = d2;
        best = pin;
      }
    }
    return best;
  };

  dirFloorplanCanvas.addEventListener('mousemove', (e) => {
    const pin = findPinAtEvent(e);
    const changed = pin !== hoveredDirPin;
    hoveredDirPin = pin;
    dirFloorplanCanvas.style.cursor = pin ? 'pointer' : 'crosshair';
    if (dirFloorplanTooltipEl) {
      if (pin) {
        const u = pin.unit;
        const lotTag = u.lot ? `${u.lot} • ` : '';
        dirFloorplanTooltipEl.textContent = `${lotTag}${u.name} (${u.wing || pin.kind}) — Click to Teleport`;
        const rect = dirFloorplanCanvas.getBoundingClientRect();
        dirFloorplanTooltipEl.style.left = `${(pin.px / dirFloorplanCanvas.width) * rect.width}px`;
        dirFloorplanTooltipEl.style.top = `${(pin.py / dirFloorplanCanvas.height) * rect.height}px`;
        dirFloorplanTooltipEl.classList.remove('hidden');
      } else {
        dirFloorplanTooltipEl.classList.add('hidden');
      }
    }
    if (changed) {
      drawDirectoryFloorplan(dirFloorplanFloorIdx, lastDirFilteredStores, lastDirFilteredLandmarks);
    }
  });

  dirFloorplanCanvas.addEventListener('mouseleave', () => {
    if (hoveredDirPin) {
      hoveredDirPin = null;
      if (dirFloorplanTooltipEl) dirFloorplanTooltipEl.classList.add('hidden');
      drawDirectoryFloorplan(dirFloorplanFloorIdx, lastDirFilteredStores, lastDirFilteredLandmarks);
    }
  });

  dirFloorplanCanvas.addEventListener('click', (e) => {
    const pin = findPinAtEvent(e);
    if (pin && pin.unit) {
      hoveredDirPin = null;
      teleportToDirectoryUnit(pin.unit);
    }
  });
}

// ============================================================================
// 7. UI EVENT LISTENERS, 3-TIER QUALITY PRESETS, PHOTO MODE & MOBILE JOYSTICK
// ============================================================================
player.modalOpen = !isDeepLink;

const promptBtn = document.getElementById('interaction-prompt');
const promptTxt = document.getElementById('interaction-text');
const floorBadgeEl = document.getElementById('hud-floor-badge');
const wingEl = document.getElementById('hud-wing');
const zoneEl = document.getElementById('hud-zone');
const minimapTitleEl = document.getElementById('minimap-title');
const buffPillEl = document.getElementById('buff-pill');
const fpsEl = document.getElementById('fps-counter');

let hudTick = 0;
let frames = 0;
let fpsAccum = 0;
let liveFps = 60;
let emaFps = 0;
let prevYaw = player.yaw;
let prevPitch = player.pitch;
const prevCamPos = camera.position.clone();
const smoothMotionVec = new THREE.Vector2(0, 0);
let smoothRadialBlur = 0;
let lastFloorCode = '';
let lastWingText = '';
let lastWingColor = '';
let lastZoneText = '';
let lastPromptText = '';
let lastPromptVisible = false;
let lastBuffText = '';
let lastBuffVisible = false;

function getLiveFps() {
  if (emaFps > 0) return Math.round(emaFps);
  return liveFps;
}

function updateQualityHudLabels() {
  const prefix = autoQualityMode ? 'Auto' : 'Quality';
  const labelQualityEl = document.getElementById('label-quality');
  if (labelQualityEl) {
    labelQualityEl.textContent = `${prefix}: ${qualityPreset.label}`;
  }
  if (bootDevicePillEl) {
    bootDevicePillEl.textContent = `${autoQualityMode ? 'Auto: ' : ''}${qualityPreset.label}`;
  }
}

let fpsGovernor = null;

function applyQualityPreset(idxOrId, notify = false, opts = {}) {
  const fromGovernor = Boolean(opts.fromGovernor);
  let requestedAuto = opts.keepAuto === true ? autoQualityMode : false;

  let nextPreset = qualityPreset;
  if (typeof idxOrId === 'string') {
    const low = idxOrId.toLowerCase();
    if (low === 'auto') {
      requestedAuto = true;
      nextPreset = getTierById(deviceProfile.recommendedTier);
    } else {
      nextPreset = getTierById(low);
    }
  } else if (typeof idxOrId === 'number' && !Number.isNaN(idxOrId)) {
    const safeIdx = ((idxOrId % QUALITY_PRESETS.length) + QUALITY_PRESETS.length) % QUALITY_PRESETS.length;
    nextPreset = QUALITY_PRESETS[safeIdx];
  }

  autoQualityMode = requestedAuto;
  qualityPreset = nextPreset;
  qualityIdx = Math.max(0, QUALITY_PRESETS.findIndex((p) => p.id === qualityPreset.id));
  qualityMode = qualityPreset.id;

  if (fpsGovernor && !fromGovernor) {
    fpsGovernor.setEnabled(autoQualityMode);
    fpsGovernor.syncTier(qualityMode);
  }

  const pr = getTargetPixelRatio(qualityPreset);
  if (Math.abs(renderer.getPixelRatio() - pr) > 0.001) {
    renderer.setPixelRatio(pr);
    renderer.setSize(window.innerWidth, window.innerHeight);
  }

  const targetFar = qualityPreset.cameraFar || 600;
  if (camera.far !== targetFar) {
    camera.far = targetFar;
    camera.updateProjectionMatrix();
  }

  if (qualityPreset.useComposer) {
    ensureUltraComposerAsync();
    resizeUltraComposer();
    prevYaw = player.yaw;
    prevPitch = player.pitch;
    prevCamPos.copy(camera.position);
    smoothMotionVec.set(0, 0);
    smoothRadialBlur = 0;
  } else if (qualityPreset.useBloom) {
    ensureBloomComposerAsync();
    resizeUltraComposer();
  }

  const targetShadowSz = qualityPreset.shadowMapSize || 1024;
  if (sunLight.shadow.mapSize.width !== targetShadowSz || sunLight.shadow.mapSize.height !== targetShadowSz) {
    sunLight.shadow.mapSize.set(targetShadowSz, targetShadowSz);
    if (sunLight.shadow.map) {
      sunLight.shadow.map.dispose();
      sunLight.shadow.map = null;
    }
  }
  sunLight.castShadow = qualityPreset.shadows;
  if (qualityPreset.shadows) {
    syncSunShadowToCamera(camera.position.x, camera.position.y, camera.position.z, true, player.floorIndex);
  }

  if (!opts.skipSceneOptimize) {
    optimizeSceneMaterialsForSmoothFPS(scene);
  }
  if (qualityPreset.reflections && qualityPreset.reflectionSize > 0) {
    syncReflectorResolution(qualityPreset.reflectionSize);
  }

  syncWorldVisibility(player.floorIndex, camera.position, true);
  if (isReflectionsActive()) {
    forceRefreshReflectors();
  }

  if (crowd && typeof crowd.setDensityScale === 'function') {
    crowd.setDensityScale(qualityPreset.crowdDensity);
  }

  updateQualityHudLabels();
  if (notify) {
    showToast(`Graphics: ${autoQualityMode ? 'Auto — ' : ''}${qualityPreset.label}`);
  }
}

fpsGovernor = createFpsGovernor({
  recommendedTierId: deviceProfile.recommendedTier,
  initialTierId: qualityPreset.id,
  enabled: autoQualityMode,
  isDeepLink,
  onTierChange(nextTierId, direction, rollingFps) {
    applyQualityPreset(nextTierId, false, { keepAuto: true, fromGovernor: true });
    const verb = direction === 'step-down' ? 'Adapted' : 'Restored';
    showToast(`Auto-FPS (${rollingFps} FPS): ${verb} to ${qualityPreset.label} for smooth play`);
  }
});

document.getElementById('btn-enter-mall').addEventListener('click', () => {
  closeIntroOverlay();
  player.requestLock();
});

document.getElementById('btn-open-map-intro').addEventListener('click', openDirectoryModal);
document.getElementById('btn-directory').addEventListener('click', openDirectoryModal);
document.getElementById('btn-close-directory').addEventListener('click', closeDirectoryModal);

document.getElementById('btn-weather').addEventListener('click', () => {
  applyWeatherPreset(weatherIdx + 1);
  showToast(`Atmosphere switched to: ${WEATHER_PRESETS[weatherIdx].name}`);
});

document.getElementById('btn-quality').addEventListener('click', () => {
  const curKey = autoQualityMode ? 'auto' : qualityMode;
  const curPos = QUALITY_CYCLE.indexOf(curKey);
  const nextKey = QUALITY_CYCLE[(curPos + 1) % QUALITY_CYCLE.length];
  applyQualityPreset(nextKey, true);
});

document.getElementById('btn-audio').addEventListener('click', () => {
  const on = audio.toggle();
  document.getElementById('label-audio').textContent = `Audio: ${on ? 'On' : 'Muted'}`;
});

let photoMode = false;
function setPhotoMode(active) {
  photoMode = active;
  document.getElementById('hud').classList.toggle('hidden', photoMode);
  document.getElementById('photo-overlay').classList.toggle('hidden', !photoMode);
}

document.getElementById('btn-photo').addEventListener('click', () => setPhotoMode(true));
document.getElementById('btn-exit-photo').addEventListener('click', () => setPhotoMode(false));
document.getElementById('btn-snap-photo').addEventListener('click', () => {
  renderSceneFrame();
  const url = renderer.domElement.toDataURL('image/png');
  const a = document.createElement('a');
  a.href = url;
  a.download = `1utama-petaling-jaya-${FLOORS[player.floorIndex].code.toLowerCase()}.png`;
  a.click();
});

let globalElapsed = 0;
document.getElementById('interaction-prompt').addEventListener('click', () => {
  if (activeInteractable) executeInteraction(activeInteractable, globalElapsed);
});

player.onCanvasClickInteract = () => {
  if (player.isPointerLocked && activeInteractable && !player.modalOpen) {
    executeInteraction(activeInteractable, globalElapsed);
  }
};

renderer.domElement.addEventListener('dblclick', () => {
  if (!player.modalOpen) player.requestLock();
});

document.addEventListener('pointerlockchange', () => {
  document.body.classList.toggle('pointer-locked', Boolean(document.pointerLockElement));
});

window.addEventListener('keydown', (e) => {
  if (e.code === 'KeyM') {
    if (dirModal.classList.contains('hidden')) openDirectoryModal();
    else closeDirectoryModal();
  } else if (e.code === 'Escape' && !dirModal.classList.contains('hidden')) {
    closeDirectoryModal();
  } else if (e.code === 'KeyT' && !player.modalOpen) {
    applyWeatherPreset(weatherIdx + 1);
    showToast(`Atmosphere: ${WEATHER_PRESETS[weatherIdx].name}`);
  } else if (e.code === 'KeyQ' && !player.modalOpen) {
    document.getElementById('btn-quality').click();
  } else if (e.code === 'KeyP' && !player.modalOpen) {
    setPhotoMode(!photoMode);
  } else if (e.code === 'KeyV') {
    const on = audio.toggle();
    document.getElementById('label-audio').textContent = `Audio: ${on ? 'On' : 'Muted'}`;
  } else if ((e.code === 'KeyE' || e.code === 'KeyF' || e.code === 'Enter') && !player.modalOpen && activeInteractable) {
    executeInteraction(activeInteractable, globalElapsed);
  } else if (player.ridingElevator && e.code.startsWith('Digit')) {
    const num = Number(e.code.replace('Digit', '')) - 1;
    const lift = player.ridingElevator;
    if (num >= lift.minFloor && num <= lift.maxFloor) {
      traversal.commandElevator(lift.id, num);
      showToast(`Glass Lift heading to ${FLOORS[num].code}...`);
    }
  }
});

// Mobile Joystick & Touch Look
{
  const jZone = document.getElementById('joystick-zone');
  const jKnob = document.getElementById('joystick-knob');
  let jActive = false;

  const updateStick = (touch) => {
    const rect = jZone.getBoundingClientRect();
    const cx = rect.left + rect.width * 0.5;
    const cy = rect.top + rect.height * 0.5;
    const maxR = rect.width * 0.42;
    let dx = touch.clientX - cx;
    let dy = touch.clientY - cy;
    const d = Math.hypot(dx, dy);
    if (d > maxR) {
      dx = (dx / d) * maxR;
      dy = (dy / d) * maxR;
    }
    jKnob.style.transform = `translate(${dx}px, ${dy}px)`;
    player.touchMove.x = dx / maxR;
    player.touchMove.y = -dy / maxR;
  };

  jZone.addEventListener('touchstart', (e) => {
    e.preventDefault();
    jActive = true;
    updateStick(e.touches[0]);
  });
  jZone.addEventListener('touchmove', (e) => {
    if (!jActive) return;
    e.preventDefault();
    updateStick(e.touches[0]);
  });
  const resetStick = () => {
    jActive = false;
    jKnob.style.transform = 'translate(0px, 0px)';
    player.touchMove.x = 0;
    player.touchMove.y = 0;
  };
  jZone.addEventListener('touchend', resetStick);
  jZone.addEventListener('touchcancel', resetStick);

  let lookTouchId = null;
  let lastTX = 0;
  let lastTY = 0;
  renderer.domElement.addEventListener('touchstart', (e) => {
    if (player.modalOpen) return;
    const t = e.changedTouches[0];
    lookTouchId = t.identifier;
    lastTX = t.clientX;
    lastTY = t.clientY;
  });
  renderer.domElement.addEventListener('touchmove', (e) => {
    if (player.modalOpen || lookTouchId === null) return;
    for (const t of e.changedTouches) {
      if (t.identifier === lookTouchId) {
        player.yaw -= (t.clientX - lastTX) * 0.0045;
        player.pitch = THREE.MathUtils.clamp(player.pitch - (t.clientY - lastTY) * 0.0038, -1.35, 1.35);
        lastTX = t.clientX;
        lastTY = t.clientY;
      }
    }
  });
  renderer.domElement.addEventListener('touchend', () => {
    lookTouchId = null;
  });

  document.getElementById('btn-mobile-interact').addEventListener('click', () => {
    if (activeInteractable) executeInteraction(activeInteractable, globalElapsed);
  });
  document.getElementById('btn-mobile-map').addEventListener('click', openDirectoryModal);
}

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  resizeUltraComposer();
});

window.__1UTAMA__ = {
  player,
  traversal,
  attractions,
  fidelity,
  fidelityReady: fidelity ? fidelity.whenReady : Promise.resolve(),
  crowd: null,
  crowdReady: null,
  ferrariReady: attractions.ferrariReady,
  applyWeatherPreset,
  setQualityMode(mode) {
    applyQualityPreset(mode, false);
    return qualityMode;
  },
  openDirectoryModal,
  closeIntroOverlay,
  setPhotoMode,
  resolveSafeTeleportTarget,
  FLOORS,
  STORES,
  KIOSKS,
  LANDMARKS,
  LEVEL_VERIFICATION_SHOTS,
  getRenderStats() {
    const calls = lastSceneRenderStats.calls || renderer.info.render.calls;
    const triangles = lastSceneRenderStats.triangles || renderer.info.render.triangles;
    return {
      calls,
      triangles,
      geometries: renderer.info.memory.geometries,
      textures: renderer.info.memory.textures
    };
  },
  getPerfReport() {
    const fpsNow = getLiveFps();
    const calls = lastSceneRenderStats.calls || renderer.info.render.calls;
    const triangles = lastSceneRenderStats.triangles || renderer.info.render.triangles;
    return {
      bootMs,
      fps: fpsNow,
      frameMs: Number((1000 / Math.max(1, fpsNow)).toFixed(2)),
      qualityMode,
      autoQuality: autoQualityMode,
      pixelRatio: Number(renderer.getPixelRatio().toFixed(2)),
      crowdDensity: qualityPreset.crowdDensity,
      reflectionsActive: isReflectionsActive(),
      bloomActive: Boolean((qualityPreset.useBloom && bloomComposer) || (qualityPreset.useComposer && composer)),
      calls,
      triangles,
      geometries: renderer.info.memory.geometries,
      textures: renderer.info.memory.textures,
      activeFloor: FLOORS[player.floorIndex] ? FLOORS[player.floorIndex].code : String(player.floorIndex),
      device: deviceProfile,
      governor: fpsGovernor ? fpsGovernor.getState() : null
    };
  },
  getBootBreakdown() {
    return { bootMs, ...bootStages };
  },
  getSceneBreakdown() {
    const groups = [
      ['architecture', architecture?.root],
      ['traversal', traversal?.root],
      ['attractions', attractions?.root],
      ['fidelity', fidelity?.group],
      ['crowd', crowd?.root]
    ];
    const out = {};
    for (const [label, grp] of groups) {
      if (!grp) continue;
      let totalMeshes = 0, visMeshes = 0, totalTris = 0, visTris = 0;
      const walk = (o, parentVis) => {
        const v = parentVis && o.visible;
        if (o.isMesh && o.geometry) {
          totalMeshes++;
          const g = o.geometry;
          const cnt = o.isInstancedMesh ? o.count : 1;
          const t = (g.index ? g.index.count / 3 : (g.attributes.position ? g.attributes.position.count / 3 : 0)) * cnt;
          totalTris += t;
          if (v) { visMeshes++; visTris += t; }
        }
        for (let i = 0; i < o.children.length; i++) walk(o.children[i], v);
      };
      walk(grp, true);
      out[label] = { totalMeshes, visMeshes, totalTris: Math.round(totalTris), visTris: Math.round(visTris) };
    }
    return out;
  },
  goToShot(levelIndex, shotIndex, opts = {}) {
    closeIntroOverlay();
    closeDirectoryModal();
    const list = LEVEL_VERIFICATION_SHOTS[levelIndex];
    if (!list || !list[shotIndex]) return null;
    const s = list[shotIndex];
    if (opts.weather !== undefined && opts.weather !== null) {
      applyWeatherPreset(Number(opts.weather));
    } else if (s.id === 'UR-01' || s.id === 'UR-07' || s.id === 'UR-09' || s.id === 'UR-10') {
      applyWeatherPreset(1);
    } else {
      applyWeatherPreset(0);
    }
    player.teleportTo(levelIndex, s.x, s.z, s.yaw, s.pitch ?? -0.02);
    if (s.yOff) {
      player.footPos.set(s.x, FLOORS[levelIndex].y + s.yOff, s.z);
      camera.position.set(s.x, FLOORS[levelIndex].y + 1.68 + s.yOff, s.z);
    }
    player.activeEscalator = null;
    prevYaw = player.yaw;
    prevPitch = player.pitch;
    prevCamPos.copy(camera.position);
    smoothMotionVec.set(0, 0);
    smoothRadialBlur = 0;
    const zNow = getZoneInfo(player.floorIndex, player.footPos.x, player.footPos.z);
    lastFloorCode = zNow.floorCode;
    lastWingText = zNow.wing;
    lastWingColor = zNow.accent;
    lastZoneText = zNow.zone;
    floorBadgeEl.textContent = zNow.floorCode;
    wingEl.textContent = zNow.wing;
    wingEl.style.color = zNow.accent;
    zoneEl.textContent = zNow.zone;
    minimapTitleEl.textContent = `LEVEL ${zNow.floorCode} • LIVE FLOORPLAN`;
    syncWorldVisibility(levelIndex, camera.position, true);
    syncCourtLights(camera.position, true);
    if (isReflectionsActive()) forceRefreshReflectors();
    const clearDist = opts.clearance ?? 5.8;
    pendingCrowdClearance = clearDist;
    if (crowd) crowd.enforceCameraClearance(camera.position, clearDist);
    syncSunShadowToCamera(camera.position.x, camera.position.y, camera.position.z, true, levelIndex);
    drawMinimap();
    if (opts.koi) attractions.triggerKoiFeeding(globalElapsed + 0.1);
    if (opts.photo) {
      setPhotoMode(true);
      document.getElementById('photo-overlay').classList.add('hidden');
    } else if (opts.photo === false) {
      setPhotoMode(false);
    }
    return s;
  },
  goToKiosk(query, angle = 0, opts = {}) {
    closeIntroOverlay();
    closeDirectoryModal();
    const q = String(query || '').toLowerCase();
    const k =
      KIOSKS.find((item) => item.id.toLowerCase() === q || item.lot.toLowerCase() === q) ||
      KIOSKS.find((item) => item.lot.toLowerCase().split(/[-/]/).includes(q) || item.name.toLowerCase().includes(q));
    if (!k) return null;
    if (opts.weather !== undefined && opts.weather !== null) applyWeatherPreset(Number(opts.weather));
    else applyWeatherPreset(0);
    const angIdx = Math.max(0, Math.min(2, Number(angle || 0)));
    const dist = k.id === 'k-sushizanmai' ? 7.2 : k.id === 'k-nadeje' || k.id === 'k-beutea' ? 6.4 : 5.8;
    const theta = angIdx === 0 ? 0.18 : angIdx === 1 ? -0.62 : 0.72;
    const rawX = k.x + Math.sin(theta) * dist;
    const rawZ = k.z + Math.cos(theta) * dist;
    const rawYaw = Math.atan2(-(k.x - rawX), -(k.z - rawZ));
    const safePt = resolveSafeTeleportTarget({ ...k, side: 'K' }, { x: rawX, z: rawZ, yaw: rawYaw });
    const camX = safePt.x;
    const camZ = safePt.z;
    const yaw = safePt.yaw;
    player.teleportTo(k.floor, camX, camZ, yaw, -0.08);
    player.footPos.set(camX, FLOORS[k.floor].y, camZ);
    camera.position.set(camX, FLOORS[k.floor].y + 1.85, camZ);
    player.activeEscalator = null;
    prevYaw = player.yaw;
    prevPitch = player.pitch;
    prevCamPos.copy(camera.position);
    smoothMotionVec.set(0, 0);
    smoothRadialBlur = 0;
    const zNow = getZoneInfo(player.floorIndex, player.footPos.x, player.footPos.z);
    lastFloorCode = zNow.floorCode;
    lastWingText = zNow.wing;
    lastWingColor = zNow.accent;
    lastZoneText = `${k.lot} • ${k.name}`;
    floorBadgeEl.textContent = zNow.floorCode;
    wingEl.textContent = zNow.wing;
    wingEl.style.color = zNow.accent;
    zoneEl.textContent = lastZoneText;
    minimapTitleEl.textContent = `LEVEL ${zNow.floorCode} • LIVE FLOORPLAN`;
    syncWorldVisibility(k.floor, camera.position, true);
    syncCourtLights(camera.position, true);
    if (isReflectionsActive()) forceRefreshReflectors();
    const clearDist = opts.clearance ?? 10.5;
    pendingCrowdClearance = clearDist;
    if (crowd) crowd.enforceCameraClearance(camera.position, clearDist);
    syncSunShadowToCamera(camera.position.x, camera.position.y, camera.position.z, true, k.floor);
    drawMinimap();
    if (opts.photo) {
      setPhotoMode(true);
      document.getElementById('photo-overlay').classList.add('hidden');
    } else if (opts.photo === false) {
      setPhotoMode(false);
    }
    return k;
  },
  goToStore(query, angle = 0, opts = {}) {
    closeIntroOverlay();
    closeDirectoryModal();
    const q = String(query || '').toLowerCase();
    const st =
      STORES.find((item) => item.id.toLowerCase() === q || item.lot.toLowerCase() === q) ||
      STORES.find((item) => item.lot.toLowerCase().split(/[-/]/).includes(q) || item.name.toLowerCase().includes(q));
    if (!st) {
      return window.__1UTAMA__.goToKiosk(query, angle, opts);
    }
    if (opts.weather !== undefined && opts.weather !== null) applyWeatherPreset(Number(opts.weather));
    else applyWeatherPreset(0);
    const angIdx = Math.max(0, Math.min(2, Number(angle || 0)));
    const nX = st.side === 'W' ? 1 : st.side === 'E' ? -1 : 0;
    const nZ = st.side === 'N' ? 1 : st.side === 'S' ? -1 : 0;
    const rX = -nZ;
    const rZ = nX;
    const lotU = st.lot.toUpperCase();
    const isRollerwaBay = lotU.includes('F603A');
    const isPjpacBay = lotU === 'S611';
    const isSportsTight = lotU.includes('S348') || lotU === 'S345';
    const isOutsideBay = lotU === 'S343';
    const isStarbucksBay = lotU.includes('G139B') || lotU.includes('G139A');
    const isNextGenBay = lotU.includes('F602') || lotU === 'S603-S610';
    const isGameOnBay = lotU === 'F601';
    const isMrDiyBay = lotU === 'S319';
    const isPopMartBay = lotU === 'S333' || lotU === 'S330';
    const isZusPastryBay = lotU === 'G601A';
    const isWindlabBay = lotU === 'S601';
    const baseDist = isRollerwaBay
      ? 8.8
      : isPjpacBay
        ? 9.0
        : isNextGenBay
          ? 8.4
          : isGameOnBay
            ? 7.8
            : isMrDiyBay
              ? 8.2
              : isPopMartBay
                ? 5.8
                : isZusPastryBay
                  ? 5.3
                  : isWindlabBay
                    ? 5.4
                    : isSportsTight
                      ? 5.9
                      : isOutsideBay
                        ? 6.6
                        : isStarbucksBay
                          ? 6.6
                          : Math.max(6.8, Math.min(8.8, st.width * 0.58));
    const dist = angIdx === 2 ? Math.max(5.2, baseDist * 0.92) : baseDist;
    const lat = isWindlabBay
      ? (angIdx === 0 ? 3.8 : angIdx === 1 ? 1.8 : 5.4)
      : angIdx === 0
        ? 0
        : angIdx === 1
          ? -Math.min(dist * (isZusPastryBay ? 0.16 : isOutsideBay ? 0.24 : isSportsTight ? 0.26 : 0.38), isZusPastryBay ? 0.95 : isOutsideBay ? 1.6 : isSportsTight ? 1.8 : 2.9)
          : Math.min(dist * (isStarbucksBay ? 0.24 : isSportsTight ? 0.26 : 0.38), isStarbucksBay ? 1.5 : isSportsTight ? 1.8 : 2.9);
    const rawX = st.x + nX * dist + rX * lat;
    const rawZ = st.z + nZ * dist + rZ * lat;
    const rawYaw = Math.atan2(-(st.x - rawX), -(st.z - rawZ));
    const safePt = resolveSafeTeleportTarget(st, { x: rawX, z: rawZ, yaw: rawYaw });
    const camX = safePt.x;
    const camZ = safePt.z;
    const yaw = safePt.yaw;
    player.teleportTo(st.floor, camX, camZ, yaw, 0.08);
    player.footPos.set(camX, FLOORS[st.floor].y, camZ);
    camera.position.set(camX, FLOORS[st.floor].y + 1.68, camZ);
    player.activeEscalator = null;
    prevYaw = player.yaw;
    prevPitch = player.pitch;
    prevCamPos.copy(camera.position);
    smoothMotionVec.set(0, 0);
    smoothRadialBlur = 0;
    const zNow = getZoneInfo(player.floorIndex, player.footPos.x, player.footPos.z);
    lastFloorCode = zNow.floorCode;
    lastWingText = zNow.wing;
    lastWingColor = zNow.accent;
    lastZoneText = `${st.lot} • ${st.name}`;
    floorBadgeEl.textContent = zNow.floorCode;
    wingEl.textContent = zNow.wing;
    wingEl.style.color = zNow.accent;
    zoneEl.textContent = lastZoneText;
    minimapTitleEl.textContent = `LEVEL ${zNow.floorCode} • LIVE FLOORPLAN`;
    syncWorldVisibility(st.floor, camera.position, true);
    syncCourtLights(camera.position, true);
    if (isReflectionsActive()) forceRefreshReflectors();
    const clearDist = opts.clearance ?? 13.5;
    pendingCrowdClearance = clearDist;
    if (crowd) crowd.enforceCameraClearance(camera.position, clearDist);
    syncSunShadowToCamera(camera.position.x, camera.position.y, camera.position.z, true, st.floor);
    drawMinimap();
    if (opts.photo) {
      setPhotoMode(true);
      document.getElementById('photo-overlay').classList.add('hidden');
    } else if (opts.photo === false) {
      setPhotoMode(false);
    }
    return st;
  },
  goToFacility(query, angle = 0, opts = {}) {
    closeIntroOverlay();
    closeDirectoryModal();
    const q = String(query || '').toLowerCase();
    const fac =
      MALL_FACILITIES.find((item) => item.id.toLowerCase() === q || item.lot.toLowerCase() === q) ||
      MALL_FACILITIES.find((item) => item.name.toLowerCase().includes(q));
    if (!fac) return null;
    if (opts.weather !== undefined && opts.weather !== null) applyWeatherPreset(Number(opts.weather));
    else applyWeatherPreset(0);
    const angIdx = Math.max(0, Math.min(2, Number(angle || 0)));
    const nX = fac.side === 'W' ? 1 : fac.side === 'E' ? -1 : 0;
    const nZ = fac.side === 'N' ? 1 : fac.side === 'S' ? -1 : 0;
    const rX = -nZ;
    const rZ = nX;
    const dist = angIdx === 2 ? 4.4 : 6.6;
    const lat = angIdx === 0 ? 0 : angIdx === 1 ? -2.2 : 1.4;
    const rawX = fac.x + nX * dist + rX * lat;
    const rawZ = fac.z + nZ * dist + rZ * lat;
    const rawYaw = Math.atan2(-(fac.x - rawX), -(fac.z - rawZ));
    const safePt = resolveSafeTeleportTarget(fac, { x: rawX, z: rawZ, yaw: rawYaw });
    const camX = safePt.x;
    const camZ = safePt.z;
    const yaw = safePt.yaw;
    player.teleportTo(fac.floor, camX, camZ, yaw, 0.04);
    player.footPos.set(camX, FLOORS[fac.floor].y, camZ);
    camera.position.set(camX, FLOORS[fac.floor].y + 1.68, camZ);
    player.activeEscalator = null;
    prevYaw = player.yaw;
    prevPitch = player.pitch;
    prevCamPos.copy(camera.position);
    smoothMotionVec.set(0, 0);
    smoothRadialBlur = 0;
    const zNow = getZoneInfo(player.floorIndex, player.footPos.x, player.footPos.z);
    lastFloorCode = zNow.floorCode;
    lastWingText = zNow.wing;
    lastWingColor = zNow.accent;
    lastZoneText = `${fac.lot} • ${fac.name}`;
    floorBadgeEl.textContent = zNow.floorCode;
    wingEl.textContent = zNow.wing;
    wingEl.style.color = zNow.accent;
    zoneEl.textContent = lastZoneText;
    minimapTitleEl.textContent = `LEVEL ${zNow.floorCode} • LIVE FLOORPLAN`;
    syncWorldVisibility(fac.floor, camera.position, true);
    syncCourtLights(camera.position, true);
    if (isReflectionsActive()) forceRefreshReflectors();
    const clearDist = opts.clearance ?? 12.0;
    pendingCrowdClearance = clearDist;
    if (crowd) crowd.enforceCameraClearance(camera.position, clearDist);
    syncSunShadowToCamera(camera.position.x, camera.position.y, camera.position.z, true, fac.floor);
    drawMinimap();
    if (opts.photo) {
      setPhotoMode(true);
      document.getElementById('photo-overlay').classList.add('hidden');
    } else if (opts.photo === false) {
      setPhotoMode(false);
    }
    return fac;
  },
  async captureAllQAShots(onlyLevels = null) {
    closeIntroOverlay();
    closeDirectoryModal();
    if (qualityPreset.reflections) reflectorsArmed = true;
    const saved = [];
    const compCanvas = document.createElement('canvas');
    compCanvas.width = renderer.domElement.width;
    compCanvas.height = renderer.domElement.height;
    const cCtx = compCanvas.getContext('2d', { willReadFrequently: true });

    for (let lvl = 0; lvl < FLOORS.length; lvl++) {
      if (Array.isArray(onlyLevels) && !onlyLevels.includes(lvl)) continue;
      const floorCode = FLOORS[lvl].code;
      const shots = LEVEL_VERIFICATION_SHOTS[lvl] || [];

      for (let i = 0; i < shots.length; i++) {
        const s = shots[i];
        // Golden Hour Sunset for Sunset Lounge & Skyline shots!
        if (s.id === 'UR-07' || s.id === 'UR-09' || s.id === 'UR-10') applyWeatherPreset(1);
        else applyWeatherPreset(0);

        player.teleportTo(lvl, s.x, s.z, s.yaw, s.pitch ?? -0.02);
        syncWorldVisibility(lvl, camera.position, true);
        syncCourtLights(camera.position, true);
        if (isReflectionsActive()) forceRefreshReflectors();

        if (s.id === 'LG-01') attractions.triggerSurfTrick();
        if (s.id === 'LG-07') attractions.triggerKoiFeeding(globalElapsed);
        if (s.id === 'LG-10') {
          const st = attractions.interactHypercar();
          if (!st.doorsOpen) attractions.interactHypercar();
        }

        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        attractions.update(0.08, globalElapsed + 0.35, player.footPos);
        fidelity.update(0.08, globalElapsed + 0.35, player.footPos);
        if (crowd) {
          crowd.update(0.08, globalElapsed + 0.35);
          crowd.enforceCameraClearance(camera.position, 4.6);
        }
        renderSceneFrame();

        cCtx.clearRect(0, 0, compCanvas.width, compCanvas.height);
        cCtx.drawImage(renderer.domElement, 0, 0);

        // Auto-sized verification header pill (NEVER overflows border!)
        const pillText = `${s.id} • ${floorCode} • ${s.label}`;
        cCtx.font = 'bold 17px "Plus Jakarta Sans", sans-serif';
        const pillW = Math.min(compCanvas.width - 36, Math.ceil(cCtx.measureText(pillText).width) + 34);
        cCtx.fillStyle = 'rgba(10, 15, 28, 0.86)';
        cCtx.fillRect(18, 18, pillW, 42);
        cCtx.strokeStyle = '#38bdf8';
        cCtx.lineWidth = 2;
        cCtx.strokeRect(18, 18, pillW, 42);
        cCtx.fillStyle = '#f8fafc';
        cCtx.fillText(pillText, 34, 45);

        const dataUrl = compCanvas.toDataURL('image/png');
        const resp = await fetch('/__save_qa_shot', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ floorCode, shotId: s.id, dataUrl })
        });
        const json = await resp.json();
        saved.push({ id: s.id, ok: json.ok });
      }
    }
    if (crowd) crowd.restoreVisibility();
    applyWeatherPreset(0);
    return saved;
  }
};

// ============================================================================
// 8. MAIN GAME & RENDER LOOP (ZERO PER-FRAME ALLOCATIONS, 15 HZ MINIMAP/HUD)
// ============================================================================
function animate(now) {
  requestAnimationFrame(animate);
  if (isContextLost) {
    lastTime = now;
    return;
  }

  const rawDt = (now - lastTime) / 1000;
  const dt = Math.min(0.05, Math.max(0.0001, rawDt));
  lastTime = now;
  globalElapsed += dt;

  if (rawDt > 0.001 && rawDt < 0.5) {
    const instFps = 1.0 / rawDt;
    emaFps = emaFps === 0 ? instFps : emaFps * 0.88 + instFps * 0.12;
  }
  if (fpsGovernor) {
    fpsGovernor.tick(rawDt, player.modalOpen);
  }

  frames++;
  hudTick++;
  fpsAccum += rawDt > 0 && rawDt < 1.0 ? rawDt : dt;
  if (fpsAccum >= 0.5) {
    liveFps = Math.round(frames / fpsAccum);
    fpsEl.textContent = `${liveFps} FPS`;
    fpsEl.dataset.calls = String(lastSceneRenderStats.calls || renderer.info.render.calls);
    fpsEl.dataset.triangles = String(lastSceneRenderStats.triangles || renderer.info.render.triangles);
    frames = 0;
    fpsAccum = 0;
  }

  skyMat.uniforms.uTime.value = globalElapsed;
  traversal.update(dt);
  player.update(dt, globalElapsed);
  syncSunShadowToCamera(camera.position.x, camera.position.y, camera.position.z, false, player.floorIndex);
  syncWorldVisibility(player.floorIndex, camera.position, false);
  if (hudTick % 4 === 0) syncCourtLights(camera.position, false);
  architecture.update(globalElapsed);
  attractions.update(dt, globalElapsed, player.footPos);
  fidelity.update(dt, globalElapsed, player.footPos);
  if (crowd) {
    crowd.update(dt, globalElapsed, camera.position, player.floorIndex);
    if (photoMode) crowd.enforceCameraClearance(camera.position, 6.2);
  }
  vfx.update(dt, globalElapsed);
  audio.updateSpatial(camera.position);

  // Camera-Velocity Motion Blur driver runs ONLY in Cinematic Ultra EffectComposer mode
  if (qualityPreset.useComposer && aaaPostPass) {
    const invDt = dt > 0.001 ? 1.0 / dt : 60.0;
    let dYaw = player.yaw - prevYaw;
    if (dYaw > Math.PI) dYaw -= Math.PI * 2;
    if (dYaw < -Math.PI) dYaw += Math.PI * 2;
    const dPitch = player.pitch - prevPitch;
    const moveSpd = camera.position.distanceTo(prevCamPos) * invDt;
    prevYaw = player.yaw;
    prevPitch = player.pitch;
    prevCamPos.copy(camera.position);

    const isCameraCut = moveSpd > 16.0 || Math.abs(dYaw) > 0.45 || Math.abs(dPitch) > 0.45;
    if (isCameraCut) {
      smoothMotionVec.set(0, 0);
      smoothRadialBlur = 0;
    } else {
      const targetMx = THREE.MathUtils.clamp(dYaw * 0.055, -0.0032, 0.0032);
      const targetMy = THREE.MathUtils.clamp(-dPitch * 0.042, -0.0024, 0.0024);
      const targetRad = moveSpd > 7.4 ? THREE.MathUtils.clamp((moveSpd - 7.2) * 0.0008, 0, 0.0032) : 0.0;
      const blend = Math.min(1, dt * 24);
      smoothMotionVec.x += (targetMx - smoothMotionVec.x) * blend;
      smoothMotionVec.y += (targetMy - smoothMotionVec.y) * blend;
      smoothRadialBlur += (targetRad - smoothRadialBlur) * blend;
    }

    aaaPostPass.uniforms.uTime.value = globalElapsed;
    aaaPostPass.uniforms.uMotionVec.value.copy(smoothMotionVec);
    aaaPostPass.uniforms.uRadialBlur.value = smoothRadialBlur;
  }

  // Throttle HUD, interactable cone-check & vector minimap to every 4th frame (15 Hz) with diff-cached DOM writes!
  if (hudTick === 1 || hudTick % 4 === 0) {
    let best = null;
    let bestScore = Infinity;
    const lookX = -Math.sin(player.yaw);
    const lookZ = -Math.cos(player.yaw);
    const camX = camera.position.x;
    const camZ = camera.position.z;
    const playerMidY = player.footPos.y + 1.25;
    for (let i = 0; i < interactables.length; i++) {
      const item = interactables[i];
      if (Math.abs(item.position.y - playerMidY) > 3.4) continue;
      const dx = item.position.x - camX;
      const dz = item.position.z - camZ;
      const distSq = dx * dx + dz * dz;
      const rad = item.radius;
      if (distSq <= rad * rad) {
        const d = Math.sqrt(distSq);
        // Strictly enforce tight forward sight-cone for storefront visit prompts so [E] ONLY prompts the exact store ahead!
        const dirDot = d > 0.2 ? (dx * lookX + dz * lookZ) / d : 1.0;
        if (item.actionType === 'visit-store' && dirDot < 0.45) continue;
        const prioBonus = (item.priority || 3) * 1.45;
        const score = d - dirDot * 7.2 - prioBonus;
        if (score < bestScore) {
          bestScore = score;
          best = item;
        }
      }
    }
    activeInteractable = best;
    const showPrompt = Boolean(best && !player.modalOpen);
    if (showPrompt) {
      if (best.prompt !== lastPromptText) {
        lastPromptText = best.prompt;
        promptTxt.textContent = best.prompt;
      }
      if (!lastPromptVisible) {
        lastPromptVisible = true;
        promptBtn.classList.remove('hidden');
      }
    } else if (lastPromptVisible) {
      lastPromptVisible = false;
      promptBtn.classList.add('hidden');
    }

    const zInfo = getZoneInfo(player.floorIndex, player.footPos.x, player.footPos.z);
    if (zInfo.floorCode !== lastFloorCode) {
      lastFloorCode = zInfo.floorCode;
      floorBadgeEl.textContent = zInfo.floorCode;
      minimapTitleEl.textContent = `LEVEL ${zInfo.floorCode} • LIVE FLOORPLAN`;
    }
    if (zInfo.wing !== lastWingText) {
      lastWingText = zInfo.wing;
      wingEl.textContent = zInfo.wing;
    }
    if (zInfo.accent !== lastWingColor) {
      lastWingColor = zInfo.accent;
      wingEl.style.color = zInfo.accent;
    }
    if (zInfo.zone !== lastZoneText) {
      lastZoneText = zInfo.zone;
      zoneEl.textContent = zInfo.zone;
    }

    const hasBoost = player.speedBoostTimer > 0;
    if (hasBoost) {
      const nextBuff = `Beutea / Kopitiam Boost (+28% Speed • ${Math.ceil(player.speedBoostTimer)}s)`;
      if (nextBuff !== lastBuffText) {
        lastBuffText = nextBuff;
        buffPillEl.textContent = nextBuff;
      }
      if (!lastBuffVisible) {
        lastBuffVisible = true;
        buffPillEl.classList.remove('hidden');
      }
    } else if (lastBuffVisible) {
      lastBuffVisible = false;
      buffPillEl.classList.add('hidden');
    }

    syncElevatorHUD();
    drawMinimap();
  }

  renderSceneFrame();
}

// Optional URL query OR zero-reload #hash deep-link support (?shot=L-S / #shot=L-S, #store=LOT, #kiosk=LOT, #facility=LOT, angle=0..2, weather=W, koi=1, photo=1, ultra=1)
function applyUrlCameraDeepLink() {
  const hashRaw = (window.location.hash || '').replace(/^#/, '');
  const params = hashRaw && hashRaw.includes('=') ? new URLSearchParams(hashRaw) : new URLSearchParams(window.location.search);
  const qParam = (params.get('quality') || '').toLowerCase();
  const ultraParam = params.get('ultra');
  if (params.get('cinematic') === '1' || params.get('post') === '1' || qParam === 'cinematic') {
    if (qualityMode !== 'cinematic') applyQualityPreset('cinematic', false);
  } else if (ultraParam === '1' || qParam === 'ultra') {
    if (qualityMode !== 'ultra') applyQualityPreset('ultra', false);
  } else if (params.get('perf') === '1' || qParam === 'lite' || qParam === 'performance' || qParam === 'mobile') {
    if (qualityMode !== 'lite') applyQualityPreset('lite', false);
  } else if (qParam === 'balanced' && qualityMode !== 'balanced') {
    applyQualityPreset('balanced', false);
  } else if (qParam === 'high' && qualityMode !== 'high') {
    applyQualityPreset('high', false);
  } else if (qParam === 'auto' && !autoQualityMode) {
    applyQualityPreset('auto', false);
  }
  const wParam = params.get('weather');
  const weatherOverride = wParam !== null && !Number.isNaN(Number(wParam)) ? Number(wParam) : null;
  if (weatherOverride !== null) {
    applyWeatherPreset(weatherOverride);
  }
  const photoOpt = params.get('photo') === '1';
  const facParam = params.get('facility');
  if (facParam) {
    const angIdx = Math.max(0, Math.min(2, Number(params.get('angle') || 0)));
    window.__1UTAMA__.goToFacility(facParam, angIdx, { photo: photoOpt, weather: weatherOverride });
    return;
  }
  const kioskParam = params.get('kiosk');
  if (kioskParam) {
    const angIdx = Math.max(0, Math.min(2, Number(params.get('angle') || 0)));
    window.__1UTAMA__.goToKiosk(kioskParam, angIdx, { photo: photoOpt, weather: weatherOverride });
    return;
  }
  const storeParam = params.get('store');
  if (storeParam) {
    const angIdx = Math.max(0, Math.min(2, Number(params.get('angle') || 0)));
    window.__1UTAMA__.goToStore(storeParam, angIdx, { photo: photoOpt, weather: weatherOverride });
    return;
  }
  const shotParam = params.get('shot');
  if (shotParam && /^\d+-\d+$/.test(shotParam)) {
    const [lvlStr, idxStr] = shotParam.split('-');
    window.__1UTAMA__.goToShot(Number(lvlStr), Number(idxStr), {
      photo: photoOpt,
      weather: weatherOverride,
      koi: params.get('koi') === '1'
    });
  }
}

// Finalize initial device-adapted preset, deep-link framing & render Frame 1 immediately (reflections arm Frame 3!)
applyQualityPreset(autoQualityMode ? 'auto' : qualityMode, false, { skipSceneOptimize: true });
applyUrlCameraDeepLink();
if (qualityPreset.useComposer) {
  await ensureUltraComposerAsync();
} else if (qualityPreset.useBloom) {
  await ensureBloomComposerAsync();
}
syncWorldVisibility(player.floorIndex, camera.position, true);
syncCourtLights(camera.position, true);
syncSunShadowToCamera(camera.position.x, camera.position.y, camera.position.z, true, player.floorIndex);
const initZone = getZoneInfo(player.floorIndex, player.footPos.x, player.footPos.z);
if (floorBadgeEl) floorBadgeEl.textContent = initZone.floorCode;
if (wingEl) {
  wingEl.textContent = initZone.wing;
  wingEl.style.color = initZone.accent;
}
if (zoneEl) zoneEl.textContent = initZone.zone;
if (minimapTitleEl) minimapTitleEl.textContent = `LEVEL ${initZone.floorCode} • LIVE FLOORPLAN`;
lastFloorCode = initZone.floorCode;
lastWingText = initZone.wing;
lastWingColor = initZone.accent;
lastZoneText = initZone.zone;
drawMinimap();

const frame1T0 = performance.now();
renderSceneFrame();
bootStages.firstFrameMs = Math.round(performance.now() - frame1T0);

bootMs = Math.round(performance.now() - bootStartMs);
setBootProgress(100, `1 Utama 3D Ready (${(bootMs / 1000).toFixed(2)}s • ${autoQualityMode ? 'Auto: ' : ''}${qualityPreset.label})`, true);
if (enterBtn) {
  enterBtn.disabled = false;
  enterBtn.textContent = 'ENTER 1 UTAMA (2F RAINBOW BRIDGE)';
}
if (mapIntroBtn) {
  mapIntroBtn.disabled = false;
}

window.addEventListener('hashchange', applyUrlCameraDeepLink);
lastTime = performance.now();
requestAnimationFrame(animate);

// Build animated Mixamo shoppers asynchronously right after Frame 1 starts rendering (never blocks boot!)
const crowdReady = Promise.race([
  humansReadyPromise,
  new Promise((r) => setTimeout(r, 6500))
])
  .then(async () => {
    await yieldFrame();
    crowd = buildCrowdSystem(scene);
    if (typeof crowd.setDensityScale === 'function') {
      crowd.setDensityScale(qualityPreset.crowdDensity);
    }
    if (player && typeof player.setNpcPositionsProvider === 'function') {
      const npcProv = crowd.getActiveNpcPositions || crowd.getNpcPositions;
      if (typeof npcProv === 'function') {
        const npcPosScratch = [];
        player.setNpcPositionsProvider((floorIdx) => npcProv(floorIdx, npcPosScratch));
      }
    }
    if (pendingCrowdClearance !== null) {
      crowd.enforceCameraClearance(camera.position, pendingCrowdClearance);
    } else if (photoMode) {
      crowd.enforceCameraClearance(camera.position, 6.2);
    }
    window.__1UTAMA__.crowd = crowd;
    return crowd;
  })
  .catch((err) => {
    console.warn('[1Utama] Async crowd build warning:', err);
    return null;
  });
window.__1UTAMA__.crowdReady = crowdReady;
})();
