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
