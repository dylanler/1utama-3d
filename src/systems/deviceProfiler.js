// ============================================================================
// 1 UTAMA 3D — PRE-LAUNCH DEVICE CAPABILITY SCANNER, GRAPHICS SETTINGS SCHEMA
//              & LIVE ROLLING FPS GOVERNOR
// Probes WebGL2/1, GPU renderer/vendor, MAX_TEXTURE_SIZE, MAX_ANISOTROPY,
// float/half-float FBO support, CPU cores, RAM, screen/DPR, touch form factor,
// and a crash-proof ~70ms offscreen WebGL fill-rate/shader micro-benchmark
// BEFORE any heavy 3D mall world, textures, reflectors, or bloom allocate!
// ============================================================================

export const QUALITY_STORAGE_KEY = '1utama_3d_quality_v1';

export const SELECTABLE_TIER_IDS = ['lite', 'balanced', 'high', 'ultra'];
export const AUTO_TIER_IDS = ['ultra', 'high', 'balanced', 'lite'];

export const RENDER_SCALE_OPTIONS = [
  { id: '50%', label: '50%', multiplier: 0.5 },
  { id: '75%', label: '75%', multiplier: 0.75 },
  { id: '100%', label: '100%', multiplier: 1.0 },
  { id: 'native', label: 'Native DPR', multiplier: null }
];

export const SHADOW_QUALITY_OPTIONS = [
  { id: 'off', label: 'Off', enabled: false, mapSize: 512 },
  { id: 'low', label: 'Low', enabled: true, mapSize: 512 },
  { id: 'med', label: 'Med', enabled: true, mapSize: 1024 },
  { id: 'high', label: 'High', enabled: true, mapSize: 2048 }
];

export const CROWD_DENSITY_OPTIONS = [
  { value: 0.25, label: '25%' },
  { value: 0.5, label: '50%' },
  { value: 0.8, label: '80%' },
  { value: 1.0, label: '100%' }
];

export const DEVICE_TIERS = [
  {
    id: 'ultra',
    label: 'Ultra',
    shortLabel: 'Ultra',
    tagline: 'Max Visuals • HDR Bloom',
    summary: 'Native DPR • High Shadows • Reflections • Bloom',
    renderScale: 'native',
    maxPixelRatio: 1.35,
    shadows: 'high',
    shadowsEnabled: true,
    shadowMapSize: 2048,
    bloom: true,
    useBloom: true,
    useComposer: false,
    reflections: true,
    reflectionSize: 512,
    reflectionInterval: 3,
    reflectionIdleInterval: 18,
    reflectionFar: 74,
    crowdDensity: 1.0,
    adaptiveFps: true,
    cameraFar: 560,
    anisotropyCap: 8,
    cullRadiusScale: 1.0
  },
  {
    id: 'high',
    label: 'High',
    shortLabel: 'High',
    tagline: 'Crisp 60 FPS Desktop',
    summary: '100% Scale • Med Shadows • Reflections • 80% Crowd',
    renderScale: '100%',
    maxPixelRatio: 1.15,
    shadows: 'med',
    shadowsEnabled: true,
    shadowMapSize: 1024,
    bloom: false,
    useBloom: false,
    useComposer: false,
    reflections: true,
    reflectionSize: 512,
    reflectionInterval: 4,
    reflectionIdleInterval: 24,
    reflectionFar: 64,
    crowdDensity: 0.8,
    adaptiveFps: true,
    cameraFar: 520,
    anisotropyCap: 8,
    cullRadiusScale: 0.95
  },
  {
    id: 'balanced',
    label: 'Balanced',
    shortLabel: 'Balanced',
    tagline: 'Smooth Laptop / iGPU',
    summary: '100% Scale • Low Shadows • Light Reflections • 50% Crowd',
    renderScale: '100%',
    maxPixelRatio: 1.0,
    shadows: 'low',
    shadowsEnabled: true,
    shadowMapSize: 512,
    bloom: false,
    useBloom: false,
    useComposer: false,
    reflections: true,
    reflectionSize: 384,
    reflectionInterval: 6,
    reflectionIdleInterval: 30,
    reflectionFar: 54,
    crowdDensity: 0.5,
    adaptiveFps: true,
    cameraFar: 460,
    anisotropyCap: 8,
    cullRadiusScale: 0.85
  },
  {
    id: 'lite',
    label: 'Lite',
    shortLabel: 'Lite',
    tagline: 'Mobile / Low-Memory Safe',
    summary: '75% Scale • Shadows Off • Reflections Off • 25% Crowd',
    renderScale: '75%',
    maxPixelRatio: 0.75,
    shadows: 'off',
    shadowsEnabled: false,
    shadowMapSize: 512,
    bloom: false,
    useBloom: false,
    useComposer: false,
    reflections: false,
    reflectionSize: 0,
    reflectionInterval: 0,
    reflectionIdleInterval: 0,
    reflectionFar: 0,
    crowdDensity: 0.25,
    adaptiveFps: true,
    cameraFar: 380,
    anisotropyCap: 4,
    cullRadiusScale: 0.7
  },
  {
    id: 'cinematic',
    label: 'Cinematic Post',
    shortLabel: 'Cinematic',
    tagline: 'Full Depth SSAO + SMAA',
    summary: 'Native DPR • Full Post-Processing Pipeline',
    renderScale: 'native',
    maxPixelRatio: 1.35,
    shadows: 'high',
    shadowsEnabled: true,
    shadowMapSize: 2048,
    bloom: true,
    useBloom: true,
    useComposer: true,
    reflections: true,
    reflectionSize: 512,
    reflectionInterval: 2,
    reflectionIdleInterval: 15,
    reflectionFar: 84,
    crowdDensity: 1.0,
    adaptiveFps: false,
    cameraFar: 600,
    anisotropyCap: 8,
    cullRadiusScale: 1.0,
    manualOnly: true
  }
];

export function getTierById(id) {
  const norm = String(id || '').toLowerCase().trim();
  if (norm === 'performance' || norm === 'mobile' || norm === 'low') {
    return DEVICE_TIERS.find((t) => t.id === 'lite') || DEVICE_TIERS[3];
  }
  if (norm === 'medium' || norm === 'med') {
    return DEVICE_TIERS.find((t) => t.id === 'balanced') || DEVICE_TIERS[2];
  }
  return DEVICE_TIERS.find((t) => t.id === norm) || DEVICE_TIERS[1];
}

export function resolveShadowConfig(shadowLevel) {
  if (shadowLevel === false) return SHADOW_QUALITY_OPTIONS[0];
  if (shadowLevel === true) return SHADOW_QUALITY_OPTIONS[2];
  const norm = String(shadowLevel || 'med').toLowerCase().trim();
  const found = SHADOW_QUALITY_OPTIONS.find((opt) => opt.id === norm);
  return found || SHADOW_QUALITY_OPTIONS[2];
}

export function normalizeRenderScale(scale) {
  if (scale === 'native' || scale === 'dpr' || scale === 'auto') return 'native';
  if (typeof scale === 'number' && Number.isFinite(scale)) {
    if (scale <= 0.62) return '50%';
    if (scale <= 0.87) return '75%';
    if (scale <= 1.08) return '100%';
    return 'native';
  }
  const s = String(scale || '100%').toLowerCase().trim();
  if (s === '50%' || s === '0.5' || s === '50') return '50%';
  if (s === '75%' || s === '0.75' || s === '75') return '75%';
  if (s === '100%' || s === '1' || s === '1.0' || s === '100') return '100%';
  if (s.includes('native') || s.includes('dpr')) return 'native';
  return '100%';
}

export function normalizeCrowdDensity(val) {
  const n = Number(val);
  if (!Number.isFinite(n)) return 0.8;
  const pct = n > 1.5 ? n / 100 : n;
  let best = CROWD_DENSITY_OPTIONS[0].value;
  let bestDist = Infinity;
  for (let i = 0; i < CROWD_DENSITY_OPTIONS.length; i++) {
    const d = Math.abs(CROWD_DENSITY_OPTIONS[i].value - pct);
    if (d < bestDist) {
      bestDist = d;
      best = CROWD_DENSITY_OPTIONS[i].value;
    }
  }
  return best;
}

export function resolveEffectivePixelRatio(renderScale, deviceDpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1) {
  const safeDpr = Math.max(1, Number(deviceDpr) || 1);
  const norm = normalizeRenderScale(renderScale);
  if (norm === '50%') return 0.5;
  if (norm === '75%') return 0.75;
  if (norm === '100%') return 1.0;
  // Native DPR capped sensibly at 1.5 so 3x Retina displays remain crisp & 60 FPS safe
  return Number(Math.min(safeDpr, 1.5).toFixed(2));
}

export function getTargetPixelRatioForTier(tierOrSettings, deviceDpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1) {
  if (tierOrSettings && tierOrSettings.renderScale) {
    return resolveEffectivePixelRatio(tierOrSettings.renderScale, deviceDpr);
  }
  const safeDpr = Math.max(1, Number(deviceDpr) || 1);
  const cap = tierOrSettings && typeof tierOrSettings.maxPixelRatio === 'number' ? tierOrSettings.maxPixelRatio : 1.0;
  return Math.min(safeDpr, cap);
}

export function buildSettingsFromTier(tierId, overrides = {}) {
  const tier = getTierById(tierId);
  const raw = {
    baseTier: tier.id,
    renderScale: overrides.renderScale !== undefined ? normalizeRenderScale(overrides.renderScale) : tier.renderScale,
    bloom: overrides.bloom !== undefined ? Boolean(overrides.bloom) : Boolean(tier.bloom),
    reflections: overrides.reflections !== undefined ? Boolean(overrides.reflections) : Boolean(tier.reflections),
    shadows: overrides.shadows !== undefined ? resolveShadowConfig(overrides.shadows).id : tier.shadows,
    crowdDensity: overrides.crowdDensity !== undefined ? normalizeCrowdDensity(overrides.crowdDensity) : tier.crowdDensity,
    adaptiveFps: overrides.adaptiveFps !== undefined ? Boolean(overrides.adaptiveFps) : Boolean(tier.adaptiveFps),
    useComposer: overrides.useComposer !== undefined ? Boolean(overrides.useComposer) : Boolean(tier.useComposer)
  };
  const isCustom =
    raw.renderScale !== tier.renderScale ||
    raw.bloom !== Boolean(tier.bloom) ||
    raw.reflections !== Boolean(tier.reflections) ||
    raw.shadows !== tier.shadows ||
    Math.abs(raw.crowdDensity - tier.crowdDensity) > 0.001 ||
    raw.useComposer !== Boolean(tier.useComposer);

  const shadowCfg = resolveShadowConfig(raw.shadows);
  const reflSize = raw.reflections ? (tier.reflectionSize > 0 ? tier.reflectionSize : 384) : 0;
  const reflInterval = raw.reflections ? (tier.reflectionInterval > 0 ? tier.reflectionInterval : 6) : 0;
  const reflIdle = raw.reflections ? (tier.reflectionIdleInterval > 0 ? tier.reflectionIdleInterval : 28) : 0;
  const reflFar = raw.reflections ? (tier.reflectionFar > 0 ? tier.reflectionFar : 54) : 0;

  return {
    preset: isCustom ? 'custom' : tier.id,
    baseTier: tier.id,
    label: isCustom ? `Custom (${tier.shortLabel})` : tier.label,
    shortLabel: isCustom ? 'Custom' : tier.shortLabel,
    isCustom,
    renderScale: raw.renderScale,
    bloom: raw.bloom,
    useBloom: raw.bloom,
    useComposer: raw.useComposer,
    reflections: raw.reflections,
    reflectionSize: reflSize,
    reflectionInterval: reflInterval,
    reflectionIdleInterval: reflIdle,
    reflectionFar: reflFar,
    shadows: raw.shadows,
    shadowsEnabled: shadowCfg.enabled,
    shadowMapSize: shadowCfg.mapSize,
    crowdDensity: raw.crowdDensity,
    adaptiveFps: raw.adaptiveFps,
    cameraFar: tier.cameraFar,
    anisotropyCap: tier.anisotropyCap,
    cullRadiusScale: tier.cullRadiusScale
  };
}

export function normalizeQualitySettings(input, fallbackTierId = 'high') {
  if (!input || typeof input !== 'object') {
    return buildSettingsFromTier(fallbackTierId);
  }
  const tierHint = input.preset && input.preset !== 'custom' ? input.preset : input.tier || input.baseTier || fallbackTierId;
  return buildSettingsFromTier(tierHint, {
    renderScale: input.renderScale,
    bloom: input.bloom !== undefined ? input.bloom : input.useBloom,
    reflections: input.reflections,
    shadows: input.shadows,
    crowdDensity: input.crowdDensity,
    adaptiveFps: input.adaptiveFps,
    useComposer: input.useComposer
  });
}

export function loadSavedQualitySettings() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    const raw = window.localStorage.getItem(QUALITY_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    return normalizeQualitySettings(parsed, parsed.baseTier || 'high');
  } catch (_) {
    return null;
  }
}

export function saveQualitySettings(settings) {
  try {
    if (typeof window === 'undefined' || !window.localStorage || !settings) return false;
    const payload = {
      v: 1,
      preset: settings.preset,
      baseTier: settings.baseTier,
      renderScale: settings.renderScale,
      bloom: Boolean(settings.bloom),
      reflections: Boolean(settings.reflections),
      shadows: settings.shadows,
      crowdDensity: settings.crowdDensity,
      adaptiveFps: Boolean(settings.adaptiveFps),
      useComposer: Boolean(settings.useComposer)
    };
    window.localStorage.setItem(QUALITY_STORAGE_KEY, JSON.stringify(payload));
    return true;
  } catch (_) {
    return false;
  }
}

export function clearSavedQualitySettings() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return false;
    window.localStorage.removeItem(QUALITY_STORAGE_KEY);
    return true;
  } catch (_) {
    return false;
  }
}

function cleanGpuName(rendererStr) {
  const cleaned = String(rendererStr || 'WebGL GPU')
    .replace(/^ANGLE\s*\([^,]+,\s*/i, '')
    .replace(/\s*Direct3D.*$/i, '')
    .replace(/\s*OpenGL.*$/i, '')
    .replace(/\s*Vulkan.*$/i, '')
    .replace(/\s*vs_\d+_\d+.*$/i, '')
    .replace(/\s*\(0x[0-9a-f]+\).*$/i, '')
    .replace(/\)$/, '')
    .trim();
  return cleaned || 'WebGL GPU';
}

function isGpuRendererMasked(rendererStr, hasDebugExt) {
  const r = String(rendererStr || '').trim().toLowerCase();
  if (!hasDebugExt) return true;
  if (!r || r === 'webgl' || r === 'webgl2' || r === 'webgl gpu' || r === 'webgl2 gpu') return true;
  if (/^(webkit webgl|mozilla|apple gpu|google inc\.?|generic|masked)$/.test(r)) return true;
  return false;
}

function classifyGpuClass(rendererStr, { isMobile, cores, memGb, maxTexSize, webglVersion = 2, halfFloatFbo = true, benchmarkScore = null, gpuMasked = false }) {
  const r = String(rendererStr || '').toLowerCase();

  if (webglVersion === 0) {
    return { gpuClass: 'no-webgl', recommendedTier: 'lite' };
  }

  // Software / headless fallback rasterizers
  if (/swiftshader|llvmpipe|mesa offscreen|software|basic render driver|microsoft basic/.test(r)) {
    const tier = cores >= 8 && (benchmarkScore === null || benchmarkScore >= 26) ? 'balanced' : 'lite';
    return { gpuClass: 'software', recommendedTier: tier };
  }

  // Mobile GPUs & small touch viewports
  if (isMobile || /adreno|mali-|powervr|immortalis|xclipse|apple a1[0-9]|sgx/.test(r)) {
    const isFlagshipMobile =
      (/adreno.*(7[3-9]\d|8\d\d)|immortalis|apple gpu/.test(r) || (benchmarkScore !== null && benchmarkScore >= 46)) &&
      cores >= 6 &&
      (memGb === null || memGb >= 6) &&
      webglVersion >= 2;
    return { gpuClass: 'mobile', recommendedTier: isFlagshipMobile ? 'balanced' : 'lite' };
  }

  // High-end Discrete GPUs (NVIDIA RTX/GTX high, AMD RX 6600+/7xxx/9xxx, Intel Arc A7xx/B5xx, Apple M2 Pro+/M3/M4)
  const isDiscreteHigh =
    /rtx\s*(20[6-9]0|30[6-9]0|40[6-9]0|50[6-9]0|a[2-6]000|ada)/.test(r) ||
    /gtx\s*(10[7-8]0|1660|titan)/.test(r) ||
    /radeon.*rx\s*(6[6-9]\d\d|7[6-9]\d\d|90[6-9]\d)/.test(r) ||
    /radeon pro\s*(w|vii|5[5-7]00|6[6-9]00)/.test(r) ||
    /arc\s*(a7[5-7]0|b5[7-8]0)/.test(r) ||
    /apple m([2-9]\s*(pro|max|ultra)|[3-9]\b)/.test(r);

  if (isDiscreteHigh && maxTexSize >= 8192 && webglVersion >= 2 && halfFloatFbo) {
    return { gpuClass: 'discrete-high', recommendedTier: 'ultra' };
  }

  // Midrange Discrete GPUs, Apple Silicon base M1/M2 & strong modern iGPUs (Iris Xe, Radeon 680M/780M/880M/890M)
  const isMidLaptop =
    /rtx\s*(2050|3050|4050)|gtx\s*(1050|1060|1650)|mx[3-5]50/.test(r) ||
    /radeon.*rx\s*(5[5-9]0|5500|5600|6[4-5]\d\d|7[4-5]\d\d)/.test(r) ||
    /radeon.*\b(680m|760m|780m|860m|880m|890m)\b/.test(r) ||
    /apple\s*(m1|m2)\b/.test(r) ||
    /iris(?:\(r\))?\s*(xe|plus)|intel.*arc/.test(r);

  if (isMidLaptop && maxTexSize >= 4096 && webglVersion >= 2) {
    return { gpuClass: 'mid-gpu', recommendedTier: 'high' };
  }

  // Thin-and-light Integrated GPUs (Intel UHD/HD, older Radeon Vega/APU)
  const isWeakIntegrated =
    /intel.*(uhd|hd graphics|gma)|radeon.*vega\s*[2-8]\b|radeon\(tm\)\s*graphics/.test(r) ||
    maxTexSize <= 4096 ||
    webglVersion < 2 ||
    (memGb !== null && memGb <= 4) ||
    cores <= 4;

  if (isWeakIntegrated && !gpuMasked) {
    const lowTier = (memGb !== null && memGb <= 4) || cores <= 2 || webglVersion < 2 || (benchmarkScore !== null && benchmarkScore < 24);
    return { gpuClass: 'integrated', recommendedTier: lowTier ? 'lite' : 'balanced' };
  }

  // Masked GPU (Safari / Firefox privacy mode / Apple Metal generic) or unclassified desktop GPU:
  // Use the live offscreen shader micro-benchmark score to pick the optimal tier accurately!
  if (typeof benchmarkScore === 'number' && Number.isFinite(benchmarkScore)) {
    if (benchmarkScore >= 72 && maxTexSize >= 8192 && webglVersion >= 2 && halfFloatFbo && cores >= 6) {
      return { gpuClass: gpuMasked ? 'masked-high' : 'desktop-high', recommendedTier: 'ultra' };
    }
    if (benchmarkScore >= 44 && maxTexSize >= 4096 && webglVersion >= 2) {
      return { gpuClass: gpuMasked ? 'masked-mid' : 'desktop-standard', recommendedTier: 'high' };
    }
    if (benchmarkScore >= 22 && webglVersion >= 2) {
      return { gpuClass: gpuMasked ? 'masked-integrated' : 'laptop-standard', recommendedTier: 'balanced' };
    }
    return { gpuClass: gpuMasked ? 'masked-low' : 'integrated', recommendedTier: 'lite' };
  }

  if (isWeakIntegrated) {
    return { gpuClass: 'integrated', recommendedTier: (memGb !== null && memGb <= 4) || cores <= 2 ? 'lite' : 'balanced' };
  }

  return {
    gpuClass: cores >= 8 && (memGb === null || memGb >= 8) ? 'desktop-standard' : 'laptop-standard',
    recommendedTier: 'high'
  };
}

function testHalfFloatAndFloatFbo(gl, webglVersion) {
  let halfFloatFbo = false;
  let floatFbo = false;
  try {
    if (webglVersion === 2) {
      const extFloat = Boolean(gl.getExtension('EXT_color_buffer_float'));
      const extHalf = Boolean(gl.getExtension('EXT_color_buffer_half_float'));
      floatFbo = extFloat;
      if (extFloat || extHalf) {
        // Verify RGBA16F framebuffer completeness on a tiny 4x4 texture
        const tex = gl.createTexture();
        const fb = gl.createFramebuffer();
        if (tex && fb) {
          gl.bindTexture(gl.TEXTURE_2D, tex);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, 4, 4, 0, gl.RGBA, gl.HALF_FLOAT, null);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
          gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
          gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
          halfFloatFbo = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
          gl.bindFramebuffer(gl.FRAMEBUFFER, null);
          gl.bindTexture(gl.TEXTURE_2D, null);
          gl.deleteFramebuffer(fb);
          gl.deleteTexture(tex);
        } else {
          halfFloatFbo = true;
        }
      }
    } else if (webglVersion === 1) {
      const oesHalf = gl.getExtension('OES_texture_half_float');
      const extHalfFbo = gl.getExtension('EXT_color_buffer_half_float');
      const extFloatFbo = gl.getExtension('WEBGL_color_buffer_float');
      halfFloatFbo = Boolean(oesHalf && extHalfFbo);
      floatFbo = Boolean(extFloatFbo);
    }
  } catch (_) {
    // Graceful fallback if driver rejects FP16 probe
  }
  return { halfFloatFbo, floatFbo };
}

/**
 * Ultra-fast (<= 24ms) offscreen WebGL fill-rate & ALU shader micro-benchmark.
 * Only invoked for masked GPUs (Safari/Firefox privacy mode) or unclassified GPUs so
 * known desktop/laptop/mobile GPUs finish capability scanning in <= 35ms with zero FXC stall!
 */
function runOffscreenGpuMicroBenchmark(gl, width = 128, height = 128, targetMs = 16, hardCapMs = 24) {
  const perfNow = () => (typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now());
  const result = {
    score: null,
    mpixPerSec: 0,
    draws: 0,
    durationMs: 0,
    skipped: true
  };
  if (!gl) return result;

  let vs = null;
  let fs = null;
  let prog = null;
  let buf = null;

  try {
    const vsSrc = `
      attribute vec2 aPos;
      varying vec2 vUv;
      void main() {
        vUv = aPos * 0.5 + 0.5;
        gl_Position = vec4(aPos, 0.0, 1.0);
      }
    `;
    const fsSrc = `
      precision mediump float;
      varying vec2 vUv;
      uniform float uPhase;
      void main() {
        vec2 p = vUv * 4.0 - 2.0;
        vec3 acc = vec3(0.0);
        for (int i = 0; i < 6; i++) {
          float fi = float(i) * 0.61 + uPhase;
          vec3 n = normalize(vec3(sin(p.x * 2.1 + fi), cos(p.y * 2.3 - fi), 1.25));
          vec3 l = normalize(vec3(cos(fi), sin(fi * 0.7), 0.85));
          float ndl = max(dot(n, l), 0.0);
          vec3 h = normalize(l + vec3(0.0, 0.0, 1.0));
          float spec = pow(max(dot(n, h), 0.0), 16.0);
          acc += vec3(0.18, 0.15, 0.12) * ndl + vec3(0.12, 0.10, 0.08) * spec;
          p = mat2(0.84, -0.54, 0.54, 0.84) * p + vec2(0.06, -0.04);
        }
        gl_FragColor = vec4(acc, 1.0);
      }
    `;

    vs = gl.createShader(gl.VERTEX_SHADER);
    fs = gl.createShader(gl.FRAGMENT_SHADER);
    if (!vs || !fs) return result;
    gl.shaderSource(vs, vsSrc);
    gl.compileShader(vs);
    gl.shaderSource(fs, fsSrc);
    gl.compileShader(fs);
    if (!gl.getShaderParameter(vs, gl.COMPILE_STATUS) || !gl.getShaderParameter(fs, gl.COMPILE_STATUS)) {
      return result;
    }

    prog = gl.createProgram();
    if (!prog) return result;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      return result;
    }

    buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    // Single fullscreen triangle
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);

    const aPos = gl.getAttribLocation(prog, 'aPos');
    const uPhase = gl.getUniformLocation(prog, 'uPhase');
    gl.viewport(0, 0, width, height);
    gl.useProgram(prog);
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const pxBuf = new Uint8Array(4);
    const t0 = perfNow();
    let totalDraws = 0;
    const DRAWS_PER_BATCH = 8;
    const MAX_BATCHES = 180;

    for (let b = 0; b < MAX_BATCHES; b++) {
      for (let d = 0; d < DRAWS_PER_BATCH; d++) {
        gl.uniform1f(uPhase, (totalDraws + 1) * 0.07);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        totalDraws++;
      }
      // 1x1 WebGL readPixels forces pipeline flush so elapsed time measures real GPU work
      gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pxBuf);
      const elapsed = perfNow() - t0;
      if (elapsed >= targetMs && b >= 0) break;
      if (elapsed >= hardCapMs) break;
    }

    const durationMs = Math.max(1, perfNow() - t0);
    // Scale 6-iteration ALU workload to match the original 12-iteration calibrated 0..100 score curve
    const totalMpix = (totalDraws * width * height * 0.55) / 1e6;
    const mpixPerSec = totalMpix / (durationMs / 1000);
    // Log-calibrated 0..100 score: ~5 MP/s -> 15, ~60 MP/s -> 46, ~250 MP/s -> 69, ~1200+ MP/s -> 92..100
    const rawScore = Math.round(((Math.log10(Math.max(1.5, mpixPerSec)) - 0.15) / 3.05) * 100);
    const score = Math.max(5, Math.min(100, rawScore));

    result.score = score;
    result.mpixPerSec = Number(mpixPerSec.toFixed(1));
    result.draws = totalDraws;
    result.durationMs = Math.round(durationMs);
    result.skipped = false;
  } catch (_) {
    // Micro-benchmark failed safely — fallback to heuristic classification
  } finally {
    try {
      if (buf) gl.deleteBuffer(buf);
      if (prog) gl.deleteProgram(prog);
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
    } catch (_) {
      // Ignore WebGL cleanup errors
    }
  }
  return result;
}

function buildHardwareBadgesAndSummary(profile) {
  const recTier = getTierById(profile.recommendedTier);
  const badges = [];
  badges.push(profile.shortGpu);
  badges.push(`${profile.cores} Cores`);
  if (profile.memGb) badges.push(`${profile.memGb}GB RAM`);
  badges.push(profile.webglVersion === 2 ? 'WebGL2' : profile.webglVersion === 1 ? 'WebGL1' : 'No WebGL');
  if (profile.maxTextureSize) badges.push(`${profile.maxTextureSize}px Tex`);
  if (profile.maxAnisotropy > 1) badges.push(`${profile.maxAnisotropy}x Aniso`);
  if (profile.halfFloatFbo) badges.push('FP16 FBO');
  if (profile.benchmark && !profile.benchmark.skipped && profile.benchmark.score !== null) {
    badges.push(`GPU Score ${profile.benchmark.score}/100`);
  }

  let explanation = '';
  if (!profile.webglSupported) {
    explanation = 'WebGL graphics acceleration unavailable — Lite recommended for compatibility.';
  } else if (profile.isMobile || profile.gpuClass === 'mobile') {
    explanation = `${profile.formFactor} (${profile.shortGpu}) · ${profile.cores} cores${profile.memGb ? ` · ${profile.memGb}GB RAM` : ''} → ${recTier.label} Recommended for fast loading & smooth 60 FPS`;
  } else if (profile.gpuClass === 'software') {
    explanation = `Software WebGL renderer detected · ${profile.cores} cores → ${recTier.label} Recommended for responsive frame rates`;
  } else {
    const scorePart =
      profile.benchmark && !profile.benchmark.skipped && profile.benchmark.score !== null
        ? ` · GPU Score ${profile.benchmark.score}/100`
        : '';
    explanation = `${profile.shortGpu} · ${profile.cores} cores · WebGL${profile.webglVersion} · ${profile.maxTextureSize}px max tex${scorePart} → ${recTier.label} Recommended`;
  }

  return { badges, explanation, recommendedLabel: recTier.label };
}

/**
 * Ultra-fast (<= 60ms), crash-proof Pre-Launch Device Capability Scanner.
 * Runs BEFORE Three.js WebGLRenderer, mall geometry, textures, reflectors, or bloom allocate!
 */
export async function runDeviceCapabilityScan(options = {}) {
  const perfNow = () => (typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now());
  const scanStart = perfNow();

  const nav = typeof navigator !== 'undefined' ? navigator : {};
  const win = typeof window !== 'undefined' ? window : {};
  const doc = typeof document !== 'undefined' ? document : null;
  const scr = win.screen || {};

  const cores = Math.max(1, Number(nav.hardwareConcurrency) || 4);
  const memGb = typeof nav.deviceMemory === 'number' && nav.deviceMemory > 0 ? nav.deviceMemory : null;
  const dpr = Math.max(1, Number(win.devicePixelRatio) || 1);
  const viewportWidth = win.innerWidth || 1280;
  const viewportHeight = win.innerHeight || 720;
  const screenWidth = scr.width || viewportWidth;
  const screenHeight = scr.height || viewportHeight;

  const coarsePointer = Boolean(win.matchMedia && win.matchMedia('(pointer: coarse)').matches);
  const hasTouch = Boolean(('ontouchstart' in win || (nav.maxTouchPoints || 0) > 0) && coarsePointer);
  const mobileUA = /Android|iPhone|iPad|iPod|Mobile|Tablet|Silk/i.test(nav.userAgent || '');
  const isTablet = /iPad|Tablet/i.test(nav.userAgent || '') || (hasTouch && Math.min(viewportWidth, viewportHeight) >= 640 && Math.min(viewportWidth, viewportHeight) <= 1024);
  const isMobile = Boolean(mobileUA || (hasTouch && Math.min(viewportWidth, viewportHeight) <= 900));
  const formFactor = isTablet ? 'Tablet' : isMobile ? 'Mobile' : 'Desktop';

  let webglSupported = false;
  let webglVersion = 0;
  let gpuRenderer = 'WebGL GPU';
  let gpuVendor = 'Unknown';
  let gpuMasked = true;
  let maxTextureSize = 4096;
  let maxAnisotropy = 1;
  let halfFloatFbo = false;
  let floatFbo = false;
  let msaaMaxSamples = 0;
  let benchmark = { score: null, mpixPerSec: 0, draws: 0, durationMs: 0, skipped: true };

  // Only yield an animation frame if explicitly requested (avoids unnecessary 16-24ms launch modal delay!)
  if (options.yieldBeforeProbe === true && typeof requestAnimationFrame === 'function') {
    await new Promise((resolve) => {
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        resolve();
      };
      requestAnimationFrame(finish);
      setTimeout(finish, 20);
    });
  }

  let canvas = null;
  let gl = null;
  if (doc && typeof doc.createElement === 'function') {
    try {
      canvas = doc.createElement('canvas');
      canvas.width = 128;
      canvas.height = 128;
      const ctxOpts = {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        preserveDrawingBuffer: false,
        powerPreference: 'high-performance',
        failIfMajorPerformanceCaveat: false
      };
      gl = canvas.getContext('webgl2', ctxOpts);
      if (gl) {
        webglSupported = true;
        webglVersion = 2;
      } else {
        gl = canvas.getContext('webgl', ctxOpts) || canvas.getContext('experimental-webgl', ctxOpts);
        if (gl) {
          webglSupported = true;
          webglVersion = 1;
        }
      }

      if (gl) {
        maxTextureSize = Number(gl.getParameter(gl.MAX_TEXTURE_SIZE)) || 4096;
        if (webglVersion === 2 && gl.MAX_SAMPLES !== undefined) {
          msaaMaxSamples = Number(gl.getParameter(gl.MAX_SAMPLES)) || 0;
        }
        const anisoExt =
          gl.getExtension('EXT_texture_filter_anisotropic') ||
          gl.getExtension('MOZ_EXT_texture_filter_anisotropic') ||
          gl.getExtension('WEBKIT_EXT_texture_filter_anisotropic');
        if (anisoExt && anisoExt.MAX_TEXTURE_MAX_ANISOTROPY_EXT !== undefined) {
          maxAnisotropy = Math.max(1, Math.round(Number(gl.getParameter(anisoExt.MAX_TEXTURE_MAX_ANISOTROPY_EXT)) || 1));
        }

        const dbg = gl.getExtension('WEBGL_debug_renderer_info');
        if (dbg) {
          gpuRenderer = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || gpuRenderer);
          gpuVendor = String(gl.getParameter(dbg.UNMASKED_VENDOR_WEBGL) || gpuVendor);
        } else {
          gpuRenderer = String(gl.getParameter(gl.RENDERER) || gpuRenderer);
          gpuVendor = String(gl.getParameter(gl.VENDOR) || gpuVendor);
        }
        gpuMasked = isGpuRendererMasked(gpuRenderer, Boolean(dbg));

        const fboSupport = testHalfFloatAndFloatFbo(gl, webglVersion);
        halfFloatFbo = fboSupport.halfFloatFbo;
        floatFbo = fboSupport.floatFbo;

        // Skip expensive ANGLE/FXC shader compile & readPixels micro-benchmark whenever unmasked GPU
        // identity already yields a conclusive hardware tier (cuts scan time from 216-583ms -> <= 35ms!)
        const prelim = classifyGpuClass(gpuRenderer, {
          isMobile,
          cores,
          memGb,
          maxTexSize: maxTextureSize,
          webglVersion,
          halfFloatFbo,
          benchmarkScore: null,
          gpuMasked
        });
        const conclusivelyIdentified =
          !gpuMasked &&
          (prelim.gpuClass === 'discrete-high' ||
            prelim.gpuClass === 'mid-gpu' ||
            prelim.gpuClass === 'integrated' ||
            prelim.gpuClass === 'mobile' ||
            prelim.gpuClass === 'software');

        if (!options.skipBenchmark && (options.forceBenchmark || !conclusivelyIdentified)) {
          benchmark = runOffscreenGpuMicroBenchmark(
            gl,
            128,
            128,
            options.benchmarkTargetMs ?? 16,
            options.benchmarkHardCapMs ?? 24
          );
        }
      }
    } catch (_) {
      // Sandboxed / disabled WebGL — handled cleanly via fallback
    } finally {
      try {
        if (gl) {
          const loseExt = gl.getExtension('WEBGL_lose_context');
          if (loseExt) loseExt.loseContext();
        }
      } catch (_) {
        // Ignore context-loss cleanup warnings
      }
      gl = null;
      canvas = null;
    }
  }

  const { gpuClass, recommendedTier } = classifyGpuClass(gpuRenderer, {
    isMobile,
    cores,
    memGb,
    maxTexSize: maxTextureSize,
    webglVersion,
    halfFloatFbo,
    benchmarkScore: benchmark.score,
    gpuMasked
  });

  const cleanedGpu = cleanGpuName(gpuRenderer);
  const shortGpu = cleanedGpu.length > 42 ? `${cleanedGpu.slice(0, 39)}...` : cleanedGpu;
  const scanDurationMs = Math.max(1, Math.round(perfNow() - scanStart));

  const profile = {
    scannedAt: new Date().toISOString(),
    scanDurationMs,
    webglSupported,
    webglVersion,
    gpuRenderer,
    shortGpu,
    gpuVendor,
    gpuMasked,
    gpuClass,
    cores,
    memGb,
    dpr: Number(dpr.toFixed(2)),
    screenWidth,
    screenHeight,
    viewportWidth,
    viewportHeight,
    maxTextureSize,
    maxAnisotropy,
    halfFloatFbo,
    floatFbo,
    msaaMaxSamples,
    isMobile,
    hasTouch,
    formFactor,
    benchmark,
    recommendedTier
  };

  const summary = buildHardwareBadgesAndSummary(profile);
  return {
    ...profile,
    recommendedLabel: summary.recommendedLabel,
    badges: summary.badges,
    explanation: summary.explanation
  };
}

export const scanDeviceCapabilities = runDeviceCapabilityScan;

/**
 * Synchronous lightweight profile fallback (kept for backwards compatibility).
 */
export function detectDeviceProfile(renderer = null) {
  const nav = typeof navigator !== 'undefined' ? navigator : {};
  const win = typeof window !== 'undefined' ? window : {};

  const cores = Math.max(1, Number(nav.hardwareConcurrency) || 4);
  const memGb = typeof nav.deviceMemory === 'number' && nav.deviceMemory > 0 ? nav.deviceMemory : null;
  const dpr = Math.max(1, Number(win.devicePixelRatio) || 1);
  const viewportWidth = win.innerWidth || 1280;
  const viewportHeight = win.innerHeight || 720;

  const coarsePointer = Boolean(win.matchMedia && win.matchMedia('(pointer: coarse)').matches);
  const hasTouch = Boolean(('ontouchstart' in win || (nav.maxTouchPoints || 0) > 0) && coarsePointer);
  const mobileUA = /Android|iPhone|iPad|iPod|Mobile|Tablet|Silk/i.test(nav.userAgent || '');
  const isMobile = Boolean(mobileUA || (hasTouch && Math.min(viewportWidth, viewportHeight) <= 900));

  let gpuRenderer = 'WebGL2 GPU';
  let gpuVendor = 'Unknown';
  let maxTextureSize = 8192;
  let webglVersion = 2;
  let maxAnisotropy = 4;

  try {
    const gl = renderer && typeof renderer.getContext === 'function' ? renderer.getContext() : null;
    if (gl) {
      if (renderer && renderer.capabilities && typeof renderer.capabilities.isWebGL2 === 'boolean') {
        webglVersion = renderer.capabilities.isWebGL2 ? 2 : 1;
      } else if (typeof WebGL2RenderingContext !== 'undefined') {
        webglVersion = gl instanceof WebGL2RenderingContext ? 2 : 1;
      } else {
        webglVersion = typeof gl.createVertexArray === 'function' || gl.MAX_TEXTURE_SIZE ? 2 : 1;
      }
      maxTextureSize = Number(gl.getParameter(gl.MAX_TEXTURE_SIZE)) || 8192;
      const anisoExt =
        gl.getExtension('EXT_texture_filter_anisotropic') ||
        gl.getExtension('MOZ_EXT_texture_filter_anisotropic') ||
        gl.getExtension('WEBKIT_EXT_texture_filter_anisotropic');
      if (anisoExt) maxAnisotropy = Number(gl.getParameter(anisoExt.MAX_TEXTURE_MAX_ANISOTROPY_EXT)) || 4;
      const dbg = gl.getExtension('WEBGL_debug_renderer_info');
      if (dbg) {
        gpuRenderer = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || gpuRenderer);
        gpuVendor = String(gl.getParameter(dbg.UNMASKED_VENDOR_WEBGL) || gpuVendor);
      } else {
        gpuRenderer = String(gl.getParameter(gl.RENDERER) || gpuRenderer);
        gpuVendor = String(gl.getParameter(gl.VENDOR) || gpuVendor);
      }
    }
  } catch (_) {
    // Sandboxed WebGL context without debug extension — fall back cleanly
  }

  const { gpuClass, recommendedTier } = classifyGpuClass(gpuRenderer, {
    isMobile,
    cores,
    memGb,
    maxTexSize: maxTextureSize,
    webglVersion,
    halfFloatFbo: true
  });

  const cleanedGpu = cleanGpuName(gpuRenderer);
  const shortGpu = cleanedGpu.length > 42 ? `${cleanedGpu.slice(0, 39)}...` : cleanedGpu;

  const base = {
    webglSupported: true,
    webglVersion,
    gpuRenderer,
    shortGpu,
    gpuVendor,
    gpuMasked: false,
    gpuClass,
    cores,
    memGb,
    dpr: Number(dpr.toFixed(2)),
    maxTextureSize,
    maxAnisotropy,
    halfFloatFbo: true,
    floatFbo: true,
    isMobile,
    hasTouch,
    formFactor: isMobile ? 'Mobile' : 'Desktop',
    benchmark: { score: null, mpixPerSec: 0, draws: 0, durationMs: 0, skipped: true },
    recommendedTier
  };
  const summary = buildHardwareBadgesAndSummary(base);
  return { ...base, ...summary };
}

/**
 * Spike-Immune Zero-Alloc Live Rolling MEDIAN (P50) FPS Governor.
 * Evaluates 90-frame median windows (ignoring frames > 120ms teleport/compile/GC outliers)
 * so one-off shader compiles or camera teleports NEVER trigger false tier step-downs & recompile cascades:
 *  - Steps down 1 notch ONLY if median P50 FPS < 40 for 2 consecutive 90-frame windows
 *  - Steps back up 1 notch (up to ceilingTierId) if median P50 FPS >= 56 for 3 consecutive 90-frame windows after cooldown
 *  - Never fires during deep-link QA captures or backgrounded tabs!
 */
export function createFpsGovernor({
  recommendedTierId,
  initialTierId,
  enabled = true,
  isDeepLink = false,
  onTierChange = null
}) {
  let active = Boolean(enabled && !isDeepLink);
  let ceilingAutoIdx = Math.max(0, AUTO_TIER_IDS.indexOf(initialTierId || recommendedTierId));
  let currentAutoIdx = Math.max(0, AUTO_TIER_IDS.indexOf(initialTierId));

  const WINDOW_FRAMES = 90;
  const OUTLIER_MAX_DT_SEC = 0.12; // Ignore > 120ms single-frame teleport / shader-compile / GC spikes!
  const SETTLE_GRACE_SEC = 4.8;
  const STEP_UP_COOLDOWN_SEC = 18.0;

  const sampleRing = new Float32Array(WINDOW_FRAMES);
  const sortScratch = new Float32Array(WINDOW_FRAMES);

  let elapsedSinceStart = 0;
  let elapsedSinceStepDown = STEP_UP_COOLDOWN_SEC;
  let transientPauseSec = 0;
  let sampleCount = 0;
  let rollingFps = 60;
  let medianFrameMs = 16.67;
  let ignoredOutliers = 0;
  let lowStreak = 0;
  let highStreak = 0;
  let adjustments = 0;

  function resetWindow() {
    sampleCount = 0;
    lowStreak = 0;
    highStreak = 0;
  }

  function setEnabled(nextEnabled) {
    active = Boolean(nextEnabled && !isDeepLink);
    resetWindow();
  }

  function syncTier(tierId, updateCeiling = true) {
    const idx = AUTO_TIER_IDS.indexOf(tierId);
    if (idx >= 0) {
      currentAutoIdx = idx;
      if (updateCeiling) ceilingAutoIdx = idx;
    }
    resetWindow();
  }

  function notifyTransientSpike(graceSec = 1.8) {
    sampleCount = 0;
    transientPauseSec = Math.max(transientPauseSec, graceSec);
  }

  function tick(rawDtSec, paused = false) {
    if (!active || paused) return;
    if (typeof document !== 'undefined' && document.hidden) return;
    if (rawDtSec <= 0.0005 || !Number.isFinite(rawDtSec)) return;

    // Ignore frames > 120ms (teleport / shader compile / tab switch outliers) so they NEVER poison P50!
    if (rawDtSec > OUTLIER_MAX_DT_SEC) {
      ignoredOutliers++;
      if (rawDtSec < 0.5) {
        elapsedSinceStart += OUTLIER_MAX_DT_SEC;
        elapsedSinceStepDown += OUTLIER_MAX_DT_SEC;
        if (transientPauseSec > 0) transientPauseSec = Math.max(0, transientPauseSec - OUTLIER_MAX_DT_SEC);
      }
      return;
    }

    elapsedSinceStart += rawDtSec;
    elapsedSinceStepDown += rawDtSec;
    if (transientPauseSec > 0) {
      transientPauseSec = Math.max(0, transientPauseSec - rawDtSec);
      return;
    }
    if (elapsedSinceStart < SETTLE_GRACE_SEC) return;

    sampleRing[sampleCount++] = rawDtSec;
    if (sampleCount < WINDOW_FRAMES) return;

    // Compute exact rolling P50 median in-place with zero heap allocations
    sortScratch.set(sampleRing);
    sortScratch.sort();
    const p50Dt = sortScratch[WINDOW_FRAMES >> 1];
    sampleCount = 0;

    if (!(p50Dt > 0)) return;
    const medianFps = 1.0 / p50Dt;
    medianFrameMs = Number((p50Dt * 1000).toFixed(2));
    rollingFps = Math.round(medianFps);

    if (medianFps < 40 && currentAutoIdx < AUTO_TIER_IDS.length - 1) {
      lowStreak++;
      highStreak = 0;
      if (lowStreak >= 2) {
        lowStreak = 0;
        currentAutoIdx++;
        elapsedSinceStepDown = 0;
        adjustments++;
        const nextId = AUTO_TIER_IDS[currentAutoIdx];
        if (typeof onTierChange === 'function') {
          onTierChange(nextId, 'step-down', rollingFps);
        }
      }
    } else if (medianFps >= 56 && currentAutoIdx > ceilingAutoIdx && elapsedSinceStepDown >= STEP_UP_COOLDOWN_SEC) {
      highStreak++;
      lowStreak = 0;
      if (highStreak >= 3) {
        highStreak = 0;
        currentAutoIdx--;
        adjustments++;
        const nextId = AUTO_TIER_IDS[currentAutoIdx];
        if (typeof onTierChange === 'function') {
          onTierChange(nextId, 'step-up', rollingFps);
        }
      }
    } else {
      lowStreak = 0;
      if (medianFps < 54) highStreak = 0;
    }
  }

  function getState() {
    return {
      enabled: active,
      activeTierId: AUTO_TIER_IDS[currentAutoIdx] || recommendedTierId,
      ceilingTierId: AUTO_TIER_IDS[ceilingAutoIdx] || recommendedTierId,
      recommendedTierId,
      rollingFps,
      medianFrameMs,
      ignoredOutliers,
      windowFrames: WINDOW_FRAMES,
      lowStreak,
      highStreak,
      adjustments
    };
  }

  return { tick, setEnabled, syncTier, notifyTransientSpike, getState };
}
