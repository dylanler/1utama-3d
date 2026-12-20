// ============================================================================
// 1 UTAMA 3D — ROUND-35 ULTRA-THIN PRE-LAUNCH BOOT SHELL (< 25 kB br!)
// ZERO Three.js, ZERO world/architecture/texture imports parsed pre-launch!
// Runs < 50ms hardware capability scan, drives the Pre-Start Quality Picker
// (Lite/Balanced/High/Ultra + 6 granular controls + localStorage persistence),
// and dynamically imports './main.js' ONLY on launch or deep-link autostart!
// ============================================================================
import './style.css';
import {
  SELECTABLE_TIER_IDS,
  buildSettingsFromTier,
  normalizeQualitySettings,
  resolveEffectivePixelRatio,
  loadSavedQualitySettings,
  saveQualitySettings,
  clearSavedQualitySettings,
  runDeviceCapabilityScan
} from './systems/deviceProfiler.js';

(async function boot1UtamaThinShell() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  window.__1U_BOOT_SHELL__ = true;

  const bootSearchParams = new URLSearchParams(window.location.search);
  const bootHashRaw = (window.location.hash || '').replace(/^#/, '');
  const bootHashParams = bootHashRaw && bootHashRaw.includes('=') ? new URLSearchParams(bootHashRaw) : null;
  const getBootParam = (key) => (bootHashParams && bootHashParams.get(key)) ?? bootSearchParams.get(key);

  const isDeepLink = Boolean(
    getBootParam('store') || getBootParam('shot') || getBootParam('kiosk') || getBootParam('facility')
  );
  const autoStartRaw = (getBootParam('autostart') || '').toLowerCase();
  const autoStartParam = autoStartRaw === '1' || autoStartRaw === 'true';
  const qualityParamRaw = (getBootParam('quality') || '').toLowerCase();
  const explicitQualityId =
    getBootParam('cinematic') === '1' || getBootParam('post') === '1' || qualityParamRaw === 'cinematic'
      ? 'cinematic'
      : getBootParam('ultra') === '1' || qualityParamRaw === 'ultra'
        ? 'ultra'
        : getBootParam('perf') === '1' ||
            qualityParamRaw === 'lite' ||
            qualityParamRaw === 'performance' ||
            qualityParamRaw === 'mobile'
          ? 'lite'
          : qualityParamRaw === 'balanced'
            ? 'balanced'
            : qualityParamRaw === 'high'
              ? 'high'
              : null;

  // DOM References for Pre-Launch Splash, Device Scan Card & Quality Picker
  const introOverlayEl = document.getElementById('intro-overlay');
  const enterBtn = document.getElementById('btn-enter-mall');
  const mapIntroBtn = document.getElementById('btn-open-map-intro');
  const bootWrapEl = document.getElementById('boot-progress-wrap');
  const bootFillEl = document.getElementById('boot-progress-fill');
  const bootPctEl = document.getElementById('boot-progress-pct');
  const bootStatusEl = document.getElementById('boot-progress-status');
  const bootDevicePillEl = document.getElementById('boot-device-pill');

  const scanCardEl = document.getElementById('device-scan-card');
  const scanStatusBadgeEl = document.getElementById('device-scan-status-badge');
  const scanDurationEl = document.getElementById('device-scan-duration');
  const scanSummaryEl = document.getElementById('device-scan-summary');
  const scanBadgesEl = document.getElementById('device-scan-badges');
  const introRescanBtn = document.getElementById('btn-intro-rescan');
  const introQualityActivePillEl = document.getElementById('intro-quality-active-pill');
  const introResetAutoBtn = document.getElementById('btn-intro-reset-auto');
  const introCustomizeBtn = document.getElementById('btn-intro-customize');
  const introCustomizeDrawerEl = document.getElementById('intro-customize-drawer');
  const labelQualityEl = document.getElementById('label-quality');

  if (enterBtn) {
    enterBtn.disabled = true;
    enterBtn.textContent = 'SCANNING YOUR DEVICE...';
  }
  if (mapIntroBtn) {
    mapIntroBtn.disabled = true;
  }

  if (isDeepLink || autoStartParam) {
    if (introOverlayEl) introOverlayEl.classList.add('hidden');
    document.body.classList.remove('modal-open');
  } else {
    document.body.classList.add('modal-open');
  }

  // State shared cleanly with startMallSimulation() on handoff
  let deviceScanResult = null;
  let settingsSource = explicitQualityId ? 'url' : 'auto';
  let currentQualitySettings = buildSettingsFromTier(explicitQualityId || 'high');
  let handedOff = false;
  let mainModulePromise = null;
  let launchPromise = null;

  let resolveOuterReady = null;
  const outerReadyPromise = new Promise((resolve) => {
    resolveOuterReady = resolve;
  });

  // Clean listener teardown on handoff -> ZERO duplicate handlers once main.js mounts!
  const bootUiAbort = new AbortController();
  const listenerOpts = { signal: bootUiAbort.signal };

  function setBootProgress(pct, statusText, isReady = false) {
    const clamped = Math.max(0, Math.min(100, Math.round(pct)));
    if (bootWrapEl) {
      bootWrapEl.classList.remove('hidden');
      bootWrapEl.classList.toggle('is-ready', isReady);
    }
    if (bootFillEl) bootFillEl.style.width = `${clamped}%`;
    if (bootPctEl) bootPctEl.textContent = `${clamped}%`;
    if (bootStatusEl) bootStatusEl.textContent = statusText;
  }

  function renderDeviceScanCard(scan) {
    if (!scanCardEl || !scan) return;
    scanCardEl.classList.remove('is-scanning', 'is-complete', 'is-warning');
    scanCardEl.classList.add(scan.webglSupported ? 'is-complete' : 'is-warning');
    if (scanStatusBadgeEl) {
      scanStatusBadgeEl.textContent = scan.webglSupported ? 'Scan Complete' : 'Limited WebGL';
    }
    if (scanDurationEl) {
      scanDurationEl.textContent = `${scan.scanDurationMs}ms`;
    }
    if (scanSummaryEl) {
      scanSummaryEl.textContent = scan.explanation;
    }
    if (scanBadgesEl) {
      scanBadgesEl.innerHTML = '';
      const badges = scan.badges || [];
      for (let i = 0; i < badges.length; i++) {
        const span = document.createElement('span');
        span.className = badges[i].startsWith('GPU Score') ? 'hw-badge hw-badge-score' : 'hw-badge';
        span.textContent = badges[i];
        scanBadgesEl.appendChild(span);
      }
    }
  }

  function syncBootQualityUi() {
    const s = currentQualitySettings;
    const recTier = deviceScanResult ? deviceScanResult.recommendedTier : 'high';
    const hasSavedOverride = settingsSource === 'saved' || settingsSource === 'user';

    const presetCards = document.querySelectorAll('.quality-preset-card[data-preset]');
    for (let i = 0; i < presetCards.length; i++) {
      const card = presetCards[i];
      const pId = card.dataset.preset;
      const isSelected = !s.isCustom && s.baseTier === pId;
      card.classList.toggle('active', isSelected);
      card.setAttribute('aria-checked', String(isSelected));
      const recBadge = card.querySelector('.preset-rec-badge');
      if (recBadge) {
        recBadge.classList.toggle('hidden', pId !== recTier);
      }
    }

    const controlGroups = document.querySelectorAll('.seg-group[data-q-control]');
    for (let i = 0; i < controlGroups.length; i++) {
      const grp = controlGroups[i];
      const key = grp.dataset.qControl;
      const curVal = key === 'crowdDensity' ? String(Number(s.crowdDensity)) : String(s[key]);
      const btns = grp.querySelectorAll('.seg-btn[data-q-value]');
      for (let j = 0; j < btns.length; j++) {
        const btn = btns[j];
        const bVal = key === 'crowdDensity' ? String(Number(btn.dataset.qValue)) : btn.dataset.qValue;
        btn.classList.toggle('active', bVal === curVal);
      }
    }

    const pillText = s.isCustom
      ? `Custom (${s.baseTier.toUpperCase()})`
      : settingsSource === 'saved' || settingsSource === 'user'
        ? `Selected • ${s.label}`
        : settingsSource === 'url'
          ? `URL • ${s.label}`
          : `Auto-Detected • ${s.label}`;

    if (introQualityActivePillEl) {
      introQualityActivePillEl.textContent = pillText;
      introQualityActivePillEl.classList.toggle('is-custom', Boolean(s.isCustom));
    }
    if (introResetAutoBtn) {
      const differsFromAuto = hasSavedOverride || s.isCustom || (deviceScanResult && s.baseTier !== recTier);
      introResetAutoBtn.classList.toggle('hidden', !differsFromAuto);
    }
    if (bootDevicePillEl) {
      bootDevicePillEl.textContent = `${s.label}`;
      if (deviceScanResult) {
        bootDevicePillEl.title = `${deviceScanResult.shortGpu} • ${deviceScanResult.cores} CPU threads${
          deviceScanResult.memGb ? ` • ${deviceScanResult.memGb}GB RAM` : ''
        }`;
      }
    }
    if (labelQualityEl) {
      labelQualityEl.textContent = `Quality: ${s.shortLabel || s.label || 'High'} (60 FPS)`;
    }
  }

  function updateBootQualitySettings(opts = {}) {
    const recTier = deviceScanResult ? deviceScanResult.recommendedTier : 'high';
    const persist = opts.persist !== false;

    let nextSettings;
    if (opts.resetToAuto || opts.preset === 'auto' || opts.tier === 'auto') {
      if (opts.resetToAuto) clearSavedQualitySettings();
      nextSettings = buildSettingsFromTier(recTier, { adaptiveFps: true });
      settingsSource = 'auto';
    } else if (opts.preset && opts.preset !== 'custom') {
      nextSettings = buildSettingsFromTier(opts.preset, {
        renderScale: opts.renderScale,
        bloom: opts.bloom !== undefined ? opts.bloom : opts.useBloom,
        reflections: opts.reflections,
        shadows: opts.shadows,
        crowdDensity: opts.crowdDensity,
        adaptiveFps: opts.adaptiveFps,
        useComposer: opts.useComposer
      });
      if (persist) settingsSource = 'user';
    } else if (opts.tier) {
      nextSettings = buildSettingsFromTier(opts.tier, {
        renderScale: opts.renderScale,
        bloom: opts.bloom !== undefined ? opts.bloom : opts.useBloom,
        reflections: opts.reflections,
        shadows: opts.shadows,
        crowdDensity: opts.crowdDensity,
        adaptiveFps: opts.adaptiveFps,
        useComposer: opts.useComposer
      });
      if (persist) settingsSource = 'user';
    } else {
      const merged = {
        ...currentQualitySettings,
        preset: currentQualitySettings.baseTier,
        baseTier: currentQualitySettings.baseTier
      };
      if (opts.renderScale !== undefined) merged.renderScale = opts.renderScale;
      if (opts.bloom !== undefined) merged.bloom = Boolean(opts.bloom);
      if (opts.useBloom !== undefined) merged.bloom = Boolean(opts.useBloom);
      if (opts.reflections !== undefined) merged.reflections = Boolean(opts.reflections);
      if (opts.shadows !== undefined) merged.shadows = opts.shadows;
      if (opts.crowdDensity !== undefined) merged.crowdDensity = opts.crowdDensity;
      if (opts.adaptiveFps !== undefined) merged.adaptiveFps = Boolean(opts.adaptiveFps);
      if (opts.useComposer !== undefined) merged.useComposer = Boolean(opts.useComposer);
      else if (opts.bloom === false) merged.useComposer = false;
      nextSettings = normalizeQualitySettings(merged, currentQualitySettings.baseTier);
      if (persist) settingsSource = 'user';
    }

    currentQualitySettings = nextSettings;
    if (persist && !opts.resetToAuto && settingsSource !== 'url') {
      saveQualitySettings(currentQualitySettings);
    }
    syncBootQualityUi();
    return { ...currentQualitySettings };
  }

  async function runAndRenderBootScan({ applyRecommended = false, clearSaved = false } = {}) {
    if (scanCardEl) {
      scanCardEl.classList.remove('is-complete', 'is-warning');
      scanCardEl.classList.add('is-scanning');
    }
    if (scanStatusBadgeEl) scanStatusBadgeEl.textContent = 'Scanning your device...';
    if (scanDurationEl) scanDurationEl.textContent = '';

    const scan = await runDeviceCapabilityScan({ yieldBeforeProbe: false });
    deviceScanResult = scan;
    renderDeviceScanCard(scan);

    if (clearSaved) clearSavedQualitySettings();

    if (applyRecommended) {
      updateBootQualitySettings({ preset: scan.recommendedTier, adaptiveFps: true, persist: false });
      settingsSource = 'auto';
    } else if (explicitQualityId) {
      currentQualitySettings = buildSettingsFromTier(explicitQualityId);
      settingsSource = 'url';
    } else {
      const saved = loadSavedQualitySettings();
      if (saved) {
        currentQualitySettings = saved;
        settingsSource = 'saved';
      } else {
        currentQualitySettings = buildSettingsFromTier(scan.recommendedTier);
        settingsSource = 'auto';
      }
    }

    syncBootQualityUi();
    return scan;
  }

  // User-intent prefetch ONLY on hover/focus of Enter/Map (keeps pre-launch parse & network strictly < 25 kB br!)
  function prefetchMainModule() {
    if (!mainModulePromise) {
      mainModulePromise = import('./main.js');
    }
    return mainModulePromise;
  }

  async function bootSimulation(opts = {}) {
    if (launchPromise) {
      const api = await launchPromise;
      if (opts.openDirectory && api && typeof api.openDirectoryModal === 'function') {
        api.openDirectoryModal();
      } else if (opts.autoLaunch !== false && api && typeof api.launch === 'function' && !api.launched) {
        await api.launch({ autoEnter: opts.autoEnter !== false, lockPointer: Boolean(opts.lockPointer) });
      }
      return api;
    }

    launchPromise = (async () => {
      await deviceScanPromise;
      const shouldLaunch3D = opts.autoLaunch !== false;

      if (shouldLaunch3D) {
        if (enterBtn) {
          enterBtn.disabled = true;
          enterBtn.textContent = `LOADING 1 UTAMA (${(currentQualitySettings.shortLabel || 'HIGH').toUpperCase()})...`;
        }
        if (mapIntroBtn) mapIntroBtn.disabled = true;
        setBootProgress(5, `Loading 1 Utama 3D engine (${currentQualitySettings.label})...`);
      }

      const mod = await prefetchMainModule();
      if (!handedOff) {
        handedOff = true;
        bootUiAbort.abort();
      }

      const launchConfig = {
        deviceScan: deviceScanResult,
        qualitySettings: { ...currentQualitySettings },
        settingsSource,
        autoLaunch: shouldLaunch3D,
        autoEnter: opts.autoEnter !== false,
        lockPointer: Boolean(opts.lockPointer),
        openDirectory: Boolean(opts.openDirectory),
        resolveOuterReady
      };

      return mod.startMallSimulation(launchConfig);
    })();

    return launchPromise;
  }

  // Bind Pre-Start Quality Picker & Launch Controls (cleanly aborted on handoff!)
  const presetCards = document.querySelectorAll('#intro-preset-grid .quality-preset-card[data-preset]');
  for (let i = 0; i < presetCards.length; i++) {
    presetCards[i].addEventListener(
      'click',
      () => {
        const pId = presetCards[i].dataset.preset;
        if (SELECTABLE_TIER_IDS.includes(pId)) {
          updateBootQualitySettings({ preset: pId, persist: true });
        }
      },
      listenerOpts
    );
  }

  const controlGroups = document.querySelectorAll('#intro-customize-drawer .seg-group[data-q-control]');
  for (let i = 0; i < controlGroups.length; i++) {
    const grp = controlGroups[i];
    const key = grp.dataset.qControl;
    const btns = grp.querySelectorAll('.seg-btn[data-q-value]');
    for (let j = 0; j < btns.length; j++) {
      btns[j].addEventListener(
        'click',
        () => {
          const rawVal = btns[j].dataset.qValue;
          let parsed = rawVal;
          if (key === 'bloom' || key === 'reflections' || key === 'adaptiveFps') {
            parsed = rawVal === 'true';
          } else if (key === 'crowdDensity') {
            parsed = Number(rawVal);
          }
          updateBootQualitySettings({ [key]: parsed, persist: true });
        },
        listenerOpts
      );
    }
  }

  if (introCustomizeBtn && introCustomizeDrawerEl) {
    introCustomizeBtn.addEventListener(
      'click',
      () => {
        const willOpen = introCustomizeDrawerEl.classList.contains('hidden');
        introCustomizeDrawerEl.classList.toggle('hidden', !willOpen);
        introCustomizeBtn.setAttribute('aria-expanded', String(willOpen));
      },
      listenerOpts
    );
  }

  if (introResetAutoBtn) {
    introResetAutoBtn.addEventListener(
      'click',
      () => {
        updateBootQualitySettings({ resetToAuto: true, persist: false });
      },
      listenerOpts
    );
  }

  if (introRescanBtn) {
    introRescanBtn.addEventListener(
      'click',
      () => {
        runAndRenderBootScan({ applyRecommended: true, clearSaved: true });
      },
      listenerOpts
    );
  }

  if (enterBtn) {
    enterBtn.addEventListener('pointerenter', prefetchMainModule, { ...listenerOpts, once: true });
    enterBtn.addEventListener('focus', prefetchMainModule, { ...listenerOpts, once: true });
    enterBtn.addEventListener(
      'click',
      () => {
        bootSimulation({ autoLaunch: true, autoEnter: true, lockPointer: true });
      },
      listenerOpts
    );
  }

  if (mapIntroBtn) {
    mapIntroBtn.addEventListener('pointerenter', prefetchMainModule, { ...listenerOpts, once: true });
    mapIntroBtn.addEventListener(
      'click',
      () => {
        bootSimulation({ autoLaunch: false, autoEnter: false, openDirectory: true });
      },
      listenerOpts
    );
  }

  window.addEventListener(
    'keydown',
    (e) => {
      const tag = e.target && e.target.tagName ? e.target.tagName.toUpperCase() : '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.code === 'KeyQ' && introCustomizeBtn && introOverlayEl && !introOverlayEl.classList.contains('hidden')) {
        introCustomizeBtn.click();
      } else if (e.code === 'KeyM') {
        bootSimulation({ autoLaunch: false, autoEnter: false, openDirectory: true });
      }
    },
    listenerOpts
  );

  window.addEventListener(
    'hashchange',
    () => {
      const h = (window.location.hash || '').replace(/^#/, '');
      if (h.includes('shot=') || h.includes('store=') || h.includes('kiosk=') || h.includes('facility=') || h.includes('autostart=1')) {
        bootSimulation({ autoLaunch: true, autoEnter: true, lockPointer: false });
      }
    },
    listenerOpts
  );

  // Start fast (< 50ms) Pre-Launch Hardware Scan immediately
  const deviceScanPromise = runAndRenderBootScan({ applyRecommended: false });

  // Pre-Launch Backwards-Compatible window.__1UTAMA__ Bridge (upgraded seamlessly by main.js on launch!)
  window.__1UTAMA__ = {
    launched: false,
    ready: false,
    readyPromise: outerReadyPromise,
    deviceScanReady: deviceScanPromise,
    player: null,
    traversal: null,
    attractions: null,
    fidelity: null,
    fidelityReady: Promise.resolve(),
    crowd: null,
    crowdReady: null,
    ferrariReady: Promise.resolve(),
    getDeviceScan() {
      return deviceScanResult ? { ...deviceScanResult } : null;
    },
    async rescanDevice(opts = {}) {
      return runAndRenderBootScan({
        applyRecommended: opts.applyRecommended !== false,
        clearSaved: Boolean(opts.clearSaved)
      });
    },
    getQualitySettings() {
      return {
        ...currentQualitySettings,
        effectivePixelRatio: resolveEffectivePixelRatio(currentQualitySettings.renderScale),
        bloomActive: false,
        reflectionsActive: false,
        settingsSource
      };
    },
    setQualitySettings(opts = {}) {
      return updateBootQualitySettings({ persist: false, ...opts });
    },
    setQualityMode(mode) {
      updateBootQualitySettings({ preset: String(mode || 'high').toLowerCase(), persist: false });
      return currentQualitySettings.baseTier;
    },
    setQualityPreset(preset) {
      updateBootQualitySettings({ preset: String(preset || 'high').toLowerCase(), persist: false });
      return currentQualitySettings.baseTier;
    },
    launch(opts = {}) {
      return bootSimulation({ autoLaunch: true, autoEnter: true, lockPointer: false, ...opts });
    },
    openDirectoryModal() {
      return bootSimulation({ autoLaunch: false, autoEnter: false, openDirectory: true });
    },
    getRenderStats() {
      return { calls: 0, triangles: 0, geometries: 0, textures: 0 };
    },
    getPerfReport() {
      return {
        launched: false,
        ready: false,
        bootMs: 0,
        fps: 0,
        frameMs: 0,
        qualityMode: currentQualitySettings.baseTier,
        preset: currentQualitySettings.preset,
        isCustom: currentQualitySettings.isCustom,
        autoQuality: Boolean(currentQualitySettings.adaptiveFps),
        settings: { ...currentQualitySettings },
        pixelRatio: resolveEffectivePixelRatio(currentQualitySettings.renderScale),
        crowdDensity: currentQualitySettings.crowdDensity,
        reflectionsActive: false,
        bloomActive: false,
        shadows: currentQualitySettings.shadows,
        shadowMapSize: currentQualitySettings.shadowsEnabled ? currentQualitySettings.shadowMapSize : 0,
        calls: 0,
        triangles: 0,
        geometries: 0,
        textures: 0,
        activeFloor: 'PRE-LAUNCH',
        device: deviceScanResult,
        deviceScan: deviceScanResult,
        governor: null
      };
    },
    getBootBreakdown() {
      return { bootMs: 0 };
    }
  };

  Object.defineProperty(window, '__1U_PERF__', {
    configurable: true,
    enumerable: true,
    get() {
      return {
        bootTimings: { bootMs: 0 },
        dc: 0,
        tris: 0,
        programs: 0,
        textures: 0,
        geometries: 0,
        vramMB: 0,
        activePointLights: 0,
        activeSpotLights: 0,
        harvestedLights: 0,
        matrixAutoUpdateNodes: 0,
        totalSceneNodes: 0,
        sceneMatrixWorldAutoUpdate: false,
        fps: 0,
        qualityMode: currentQualitySettings.baseTier,
        governor: null
      };
    }
  });

  await deviceScanPromise;

  if (!handedOff) {
    if (enterBtn) {
      enterBtn.disabled = false;
      enterBtn.textContent = 'ENTER 1 UTAMA (2F RAINBOW BRIDGE)';
    }
    if (mapIntroBtn) {
      mapIntroBtn.disabled = false;
    }
  }

  // Automated harnesses (?autostart=1 / ?shot= / ?store= / ?kiosk= / ?facility=) launch immediately!
  if (isDeepLink || autoStartParam) {
    await bootSimulation({ autoLaunch: true, autoEnter: true, lockPointer: false });
  }
})();
