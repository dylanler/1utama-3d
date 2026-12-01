// Additive Data Fidelity Registry (Vite import.meta.glob)
// Downstream modules drop isolated *.js files into src/data/fidelity/ with zero merge conflicts.

const fidelityModules = import.meta.glob(['./*.js', '!./index.js'], { eager: true });

function getOrderedModules() {
  return Object.entries(fidelityModules)
    .filter(([path]) => path !== './index.js' && !path.endsWith('/index.js'))
    .sort(([a], [b]) => a.localeCompare(b));
}

function matchesRule(item, match) {
  if (!item || !match || typeof match !== 'object') return false;
  const keys = Object.keys(match).filter((k) => match[k] !== undefined && match[k] !== null);
  if (keys.length === 0) return false;
  for (const key of keys) {
    const expected = match[key];
    const actual = item[key];
    if (expected instanceof RegExp) {
      if (typeof actual !== 'string' || !expected.test(actual)) return false;
    } else if (actual !== expected) {
      return false;
    }
  }
  return true;
}

function applyPatches(targetList, patches) {
  if (!Array.isArray(targetList) || !Array.isArray(patches)) return;
  for (const entry of patches) {
    if (!entry || !entry.match || !entry.patch || typeof entry.patch !== 'object') continue;
    for (const item of targetList) {
      if (matchesRule(item, entry.match)) {
        Object.assign(item, entry.patch);
      }
    }
  }
}

function appendUniqueById(targetList, extras) {
  if (!Array.isArray(targetList) || !Array.isArray(extras) || extras.length === 0) return;
  const seenIds = new Set(targetList.map((it) => it && it.id).filter(Boolean));
  for (const item of extras) {
    if (!item || typeof item !== 'object') continue;
    if (item.id && seenIds.has(item.id)) continue;
    if (item.id) seenIds.add(item.id);
    targetList.push(item);
  }
}

export function applyDataFidelityPatches({ STORES, KIOSKS, MALL_FACILITIES, LANDMARKS }) {
  for (const [path, mod] of getOrderedModules()) {
    if (!mod || typeof mod !== 'object') continue;
    try {
      applyPatches(STORES, mod.storePatches);
      applyPatches(KIOSKS, mod.kioskPatches);
      appendUniqueById(STORES, mod.extraStores);
      appendUniqueById(KIOSKS, mod.extraKiosks);
      appendUniqueById(MALL_FACILITIES, mod.extraFacilities);
      appendUniqueById(LANDMARKS, mod.extraLandmarks);
    } catch (err) {
      console.warn(`[Fidelity:data] Failed applying patches from ${path}:`, err);
    }
  }
}
