// Additive Graphics Fidelity Registry (Vite import.meta.glob)
// Downstream modules drop isolated *.js files into src/graphics/fidelity/ with zero merge conflicts.

const fidelityModules = import.meta.glob(['./*.js', '!./index.js'], { eager: true });

const orderedModules = Object.entries(fidelityModules)
  .filter(([path]) => path !== './index.js' && !path.endsWith('/index.js'))
  .sort(([a], [b]) => a.localeCompare(b));

export const brandStyleOverrides = [];
export const fasciaPainters = Object.create(null);
export const backwallPainters = Object.create(null);
export const kioskSignPainters = Object.create(null);

for (const [path, mod] of orderedModules) {
  if (!mod || typeof mod !== 'object') continue;
  try {
    if (Array.isArray(mod.brandStyleOverrides)) {
      brandStyleOverrides.push(...mod.brandStyleOverrides);
    }
    if (mod.fasciaPainters && typeof mod.fasciaPainters === 'object') {
      Object.assign(fasciaPainters, mod.fasciaPainters);
    }
    if (mod.backwallPainters && typeof mod.backwallPainters === 'object') {
      Object.assign(backwallPainters, mod.backwallPainters);
    }
    if (mod.kioskSignPainters && typeof mod.kioskSignPainters === 'object') {
      Object.assign(kioskSignPainters, mod.kioskSignPainters);
    }
  } catch (err) {
    console.warn(`[Fidelity:graphics] Failed registering module ${path}:`, err);
  }
}

function lookupStorePainter(registry, store, prof) {
  const candidates = [store && store.id, store && store.lot, prof && prof.brandKey];
  for (const key of candidates) {
    if (key && typeof registry[key] === 'function') {
      return { key, painter: registry[key] };
    }
  }
  return null;
}

export function getFidelityFasciaPainter(store, prof) {
  return lookupStorePainter(fasciaPainters, store, prof);
}

export function getFidelityBackwallPainter(store, prof) {
  return lookupStorePainter(backwallPainters, store, prof);
}

export function getFidelityKioskSignPainter(kiosk) {
  if (!kiosk) return null;
  if (kiosk.id && typeof kioskSignPainters[kiosk.id] === 'function') {
    return { key: kiosk.id, painter: kioskSignPainters[kiosk.id] };
  }
  const lowerId = (kiosk.id || '').toLowerCase();
  if (lowerId && typeof kioskSignPainters[lowerId] === 'function') {
    return { key: lowerId, painter: kioskSignPainters[lowerId] };
  }
  return null;
}

// ============================================================================
// SHARED FIDELITY CANVAS TEXTURE CACHE (VRAM-capped <= 512x256 / 256x256)
// Prevents duplicate textures across all fidelity modules and keeps boot fast.
// ============================================================================
const _fidelityTexCache = new Map();

export function clampFidelityTexDims(w, h) {
  let cw = Math.max(32, Math.round(w));
  let ch = Math.max(32, Math.round(h));
  if (cw === ch) {
    if (cw > 256) {
      cw = 256;
      ch = 256;
    }
  } else if (cw > ch) {
    if (cw > 512) {
      ch = Math.max(32, Math.round((ch * 512) / cw));
      cw = 512;
    }
    if (ch > 256) {
      cw = Math.max(32, Math.round((cw * 256) / ch));
      ch = 256;
    }
  } else {
    // Portrait textures capped at 256x256 (or 128x256) to prevent tall 512px bloat
    if (ch > 256) {
      cw = Math.max(32, Math.round((cw * 256) / ch));
      ch = 256;
    }
    if (cw > 256) {
      ch = Math.max(32, Math.round((ch * 256) / cw));
      cw = 256;
    }
  }
  return [cw, ch];
}

export function createFidelityCanvasTexture(
  THREE,
  key,
  w,
  h,
  drawFn,
  { repeatX = 1, repeatY = 1, srgb = true, wrapS = null, wrapT = null, isSignage = false } = {}
) {
  if (key && _fidelityTexCache.has(key)) {
    return _fidelityTexCache.get(key);
  }
  const [cw, ch] = isSignage
    ? [Math.min(1024, Math.max(64, Math.round(w))), Math.min(256, Math.max(64, Math.round(h)))]
    : clampFidelityTexDims(w, h);
  const canvas = document.createElement('canvas');
  canvas.width = cw;
  canvas.height = ch;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  // Scale drawing coordinate space seamlessly so existing drawFn(ctx, w, h) logic works unchanged!
  if (cw !== w || ch !== h) {
    ctx.save();
    ctx.scale(cw / w, ch / h);
    drawFn(ctx, w, h);
    ctx.restore();
  } else {
    drawFn(ctx, w, h);
  }
  const tex = new THREE.CanvasTexture(canvas);
  if (srgb && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = isSignage ? 8 : 4;
  if (isSignage) {
    tex.wrapS = wrapS || THREE.ClampToEdgeWrapping;
    tex.wrapT = wrapT || THREE.ClampToEdgeWrapping;
    tex.userData = { ...(tex.userData || {}), isSignage: true };
  }
  if (wrapS) tex.wrapS = wrapS;
  if (wrapT) tex.wrapT = wrapT;
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = wrapS || THREE.RepeatWrapping;
    tex.wrapT = wrapT || THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.needsUpdate = true;
  if (key) _fidelityTexCache.set(key, tex);
  return tex;
}

export function getFidelityTextureCacheSize() {
  return _fidelityTexCache.size;
}
