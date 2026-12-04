// ============================================================================
// 1 UTAMA 3D — DEVICE AUTO-PROFILER & LIVE ROLLING FPS GOVERNOR
// Detects GPU class, CPU cores, RAM, texture limits, pointer type & DPR at boot
// to pick the optimal 60 FPS visual tier automatically on every user device.
// ============================================================================

export const DEVICE_TIERS = [
  {
    id: 'ultra',
    label: 'Ultra',
    shortLabel: 'Ultra',
    maxPixelRatio: 1.35,
    shadowMapSize: 2048,
    shadows: true,
    useBloom: true,
    useComposer: false,
    reflections: true,
    reflectionSize: 512,
    reflectionInterval: 3,
    reflectionIdleInterval: 18,
    reflectionFar: 74,
    crowdDensity: 1.0,
    cameraFar: 560,
    anisotropyCap: 4
  },
  {
    id: 'high',
    label: 'High (60 FPS)',
    shortLabel: 'High',
    maxPixelRatio: 1.15,
    shadowMapSize: 1024,
    shadows: true,
    useBloom: false,
    useComposer: false,
    reflections: true,
    reflectionSize: 512,
    reflectionInterval: 4,
    reflectionIdleInterval: 24,
    reflectionFar: 64,
    crowdDensity: 0.85,
    cameraFar: 520,
    anisotropyCap: 4
  },
  {
    id: 'balanced',
    label: 'Balanced',
    shortLabel: 'Balanced',
    maxPixelRatio: 1.0,
    shadowMapSize: 1024,
    shadows: true,
    useBloom: false,
    useComposer: false,
    reflections: true,
    reflectionSize: 384,
    reflectionInterval: 6,
    reflectionIdleInterval: 30,
    reflectionFar: 54,
    crowdDensity: 0.6,
    cameraFar: 460,
    anisotropyCap: 2
  },
  {
    id: 'lite',
    label: 'Lite / Mobile',
    shortLabel: 'Lite',
    maxPixelRatio: 0.85,
    shadowMapSize: 512,
    shadows: false,
    useBloom: false,
    useComposer: false,
    reflections: false,
    reflectionSize: 0,
    reflectionInterval: 0,
    reflectionIdleInterval: 0,
    reflectionFar: 0,
    crowdDensity: 0.38,
    cameraFar: 380,
    anisotropyCap: 2
  },
  {
    id: 'cinematic',
    label: 'Cinematic Post',
    shortLabel: 'Cinematic',
    maxPixelRatio: 1.35,
    shadowMapSize: 2048,
    shadows: true,
    useBloom: true,
    useComposer: true,
    reflections: true,
    reflectionSize: 512,
    reflectionInterval: 2,
    reflectionIdleInterval: 15,
    reflectionFar: 84,
    crowdDensity: 1.0,
    cameraFar: 600,
    anisotropyCap: 4,
    manualOnly: true
  }
];

export const AUTO_TIER_IDS = ['ultra', 'high', 'balanced', 'lite'];

export function getTierById(id) {
  const norm = String(id || '').toLowerCase();
  if (norm === 'performance' || norm === 'mobile') {
    return DEVICE_TIERS.find((t) => t.id === 'lite') || DEVICE_TIERS[3];
  }
  return DEVICE_TIERS.find((t) => t.id === norm) || DEVICE_TIERS[1];
}

export function getTargetPixelRatioForTier(tier, deviceDpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1) {
  const safeDpr = Math.max(1, Number(deviceDpr) || 1);
  if (tier.id === 'lite') {
    return Math.min(safeDpr, tier.maxPixelRatio);
  }
  return Math.min(safeDpr, tier.maxPixelRatio);
}

function classifyGpuClass(rendererStr, { isMobile, cores, memGb, maxTexSize }) {
  const r = String(rendererStr || '').toLowerCase();

  // Software / headless fallback rasterizers
  if (/swiftshader|llvmpipe|mesa offscreen|software|basic render driver|microsoft basic/.test(r)) {
    return { gpuClass: 'software', recommendedTier: cores >= 6 ? 'balanced' : 'lite' };
  }

  // Mobile GPUs & small touch viewports
  if (isMobile || /adreno|mali-|powervr|immortalis|xclipse|apple a1[0-9]|sgx/.test(r)) {
    // High-end modern mobile chips (Adreno 7xx/8xx, Apple A16+, Immortalis) can handle Balanced if ample RAM
    const isFlagshipMobile = /adreno.*(7[3-9]\d|8\d\d)|immortalis|apple gpu/.test(r) && cores >= 6 && (memGb === null || memGb >= 6);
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

  if (isDiscreteHigh && maxTexSize >= 8192) {
    return { gpuClass: 'discrete-high', recommendedTier: 'ultra' };
  }

  // Midrange Discrete GPUs, Apple Silicon base M1/M2 & strong modern iGPUs (Iris Xe, Radeon 680M/780M/880M/890M)
  const isMidLaptop =
    /rtx\s*(2050|3050|4050)|gtx\s*(1050|1060|1650)|mx[3-5]50/.test(r) ||
    /radeon.*rx\s*(5[5-9]0|5500|5600|6[4-5]\d\d|7[4-5]\d\d)/.test(r) ||
    /radeon.*\b(680m|760m|780m|860m|880m|890m)\b/.test(r) ||
    /apple\s*(m1|m2|gpu)/.test(r) ||
    /iris(?:\(r\))?\s*(xe|plus)|intel.*arc/.test(r);

  if (isMidLaptop && maxTexSize >= 4096) {
    return { gpuClass: 'mid-gpu', recommendedTier: 'high' };
  }

  // Thin-and-light Integrated GPUs (Intel UHD/HD, older Radeon Vega/APU)
  const isWeakIntegrated =
    /intel.*(uhd|hd graphics|gma)|radeon.*vega\s*[2-8]\b|radeon\(tm\)\s*graphics/.test(r) ||
    maxTexSize <= 4096 ||
    (memGb !== null && memGb <= 4) ||
    cores <= 4;

  if (isWeakIntegrated) {
    return { gpuClass: 'integrated', recommendedTier: (memGb !== null && memGb <= 4) || cores <= 2 ? 'lite' : 'balanced' };
  }

  // Default modern desktop/laptop browser with masked GPU string
  return {
    gpuClass: cores >= 8 && (memGb === null || memGb >= 8) ? 'desktop-standard' : 'laptop-standard',
    recommendedTier: 'high'
  };
}

/**
 * Inspect browser hardware & WebGL renderer capabilities once at boot.
 */
export function detectDeviceProfile(renderer = null) {
  const nav = typeof navigator !== 'undefined' ? navigator : {};
  const win = typeof window !== 'undefined' ? window : {};

  const cores = Math.max(1, Number(nav.hardwareConcurrency) || 4);
  const memGb = typeof nav.deviceMemory === 'number' && nav.deviceMemory > 0 ? nav.deviceMemory : null;
  const dpr = Math.max(1, Number(win.devicePixelRatio) || 1);
  const viewportW = win.innerWidth || 1280;
  const viewportH = win.innerHeight || 720;

  const coarsePointer = Boolean(win.matchMedia && win.matchMedia('(pointer: coarse)').matches);
  const hasTouch = Boolean(('ontouchstart' in win || (nav.maxTouchPoints || 0) > 0) && coarsePointer);
  const mobileUA = /Android|iPhone|iPad|iPod|Mobile|Tablet|Silk/i.test(nav.userAgent || '');
  const isMobile = Boolean(mobileUA || (hasTouch && Math.min(viewportW, viewportH) <= 900));

  let gpuRenderer = 'WebGL2 GPU';
  let gpuVendor = 'Unknown';
  let maxTextureSize = 8192;

  try {
    const gl = renderer && typeof renderer.getContext === 'function' ? renderer.getContext() : null;
    if (gl) {
      maxTextureSize = Number(gl.getParameter(gl.MAX_TEXTURE_SIZE)) || 8192;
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
    maxTexSize: maxTextureSize
  });

  // Compact human-friendly device summary for HUD/splash badge
  const shortGpu = gpuRenderer
    .replace(/^ANGLE\s*\([^,]+,\s*/i, '')
    .replace(/\s*Direct3D.*$/i, '')
    .replace(/\s*OpenGL.*$/i, '')
    .replace(/\s*\(0x[0-9a-f]+\).*$/i, '')
    .replace(/\)$/, '')
    .trim();

  return {
    gpuRenderer,
    shortGpu: shortGpu.length > 38 ? `${shortGpu.slice(0, 35)}...` : shortGpu,
    gpuVendor,
    gpuClass,
    cores,
    memGb,
    dpr: Number(dpr.toFixed(2)),
    maxTextureSize,
    isMobile,
    hasTouch,
    recommendedTier
  };
}

/**
 * Non-jarring Live Rolling FPS Governor (active ONLY in Auto mode during live play).
 * Evaluates 3-second rolling windows after boot settles:
 *  - Steps down 1 notch if FPS < 42 for 2 consecutive windows (6s sustained drop)
 *  - Steps back up 1 notch (up to recommendedTier) if FPS >= 57 for 3 consecutive windows after cooldown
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
  const minAutoIdx = Math.max(0, AUTO_TIER_IDS.indexOf(recommendedTierId));
  let currentAutoIdx = Math.max(0, AUTO_TIER_IDS.indexOf(initialTierId));

  const WINDOW_SEC = 3.0;
  const SETTLE_GRACE_SEC = 4.5;
  const STEP_UP_COOLDOWN_SEC = 18.0;

  let elapsedSinceStart = 0;
  let elapsedSinceStepDown = STEP_UP_COOLDOWN_SEC;
  let winFrames = 0;
  let winTime = 0;
  let rollingFps = 60;
  let lowStreak = 0;
  let highStreak = 0;
  let adjustments = 0;

  function setEnabled(nextEnabled) {
    active = Boolean(nextEnabled && !isDeepLink);
    winFrames = 0;
    winTime = 0;
    lowStreak = 0;
    highStreak = 0;
  }

  function syncTier(tierId) {
    const idx = AUTO_TIER_IDS.indexOf(tierId);
    if (idx >= 0) currentAutoIdx = idx;
    winFrames = 0;
    winTime = 0;
    lowStreak = 0;
    highStreak = 0;
  }

  function tick(rawDtSec, paused = false) {
    if (!active || paused) return;
    if (typeof document !== 'undefined' && document.hidden) return;
    if (rawDtSec <= 0 || rawDtSec > 0.35) return;

    elapsedSinceStart += rawDtSec;
    elapsedSinceStepDown += rawDtSec;
    if (elapsedSinceStart < SETTLE_GRACE_SEC) return;

    winFrames++;
    winTime += rawDtSec;
    if (winTime < WINDOW_SEC) return;

    const avgFps = winFrames / winTime;
    rollingFps = Math.round(avgFps);
    winFrames = 0;
    winTime = 0;

    if (avgFps < 42 && currentAutoIdx < AUTO_TIER_IDS.length - 1) {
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
    } else if (avgFps >= 57 && currentAutoIdx > minAutoIdx && elapsedSinceStepDown >= STEP_UP_COOLDOWN_SEC) {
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
      if (avgFps < 55) highStreak = 0;
    }
  }

  function getState() {
    return {
      enabled: active,
      activeTierId: AUTO_TIER_IDS[currentAutoIdx] || recommendedTierId,
      recommendedTierId,
      rollingFps,
      lowStreak,
      highStreak,
      adjustments
    };
  }

  return { tick, setEnabled, syncTier, getState };
}
