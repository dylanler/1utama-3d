// Additive World 3D Fidelity Registry (Vite import.meta.glob)
// Downstream modules drop isolated *.js files into src/world/fidelity/ with zero merge conflicts.

const fidelityModules = import.meta.glob(['./*.js', '!./index.js'], { eager: true });

const orderedModules = Object.entries(fidelityModules)
  .filter(([path]) => path !== './index.js' && !path.endsWith('/index.js'))
  .sort(([a], [b]) => a.localeCompare(b));

export function getFidelityExternalShowcaseLots() {
  const lots = new Set();
  for (const [path, mod] of orderedModules) {
    if (!mod || !Array.isArray(mod.externalShowcaseLots)) continue;
    try {
      for (const lot of mod.externalShowcaseLots) {
        if (typeof lot === 'string' && lot.length > 0) {
          lots.add(lot);
        }
      }
    } catch (err) {
      console.warn(`[Fidelity:world] Failed reading externalShowcaseLots from ${path}:`, err);
    }
  }
  return Array.from(lots);
}

export function buildWorldFidelityModules(ctx) {
  const { THREE, scene, batchStaticMeshesByMaterial } = ctx;
  const rootGroup = new THREE.Group();
  rootGroup.name = 'WorldFidelityRoot';
  scene.add(rootGroup);

  const updaters = [];
  const floorHandlers = [];
  let activeFloor = -1;

  for (const [path, mod] of orderedModules) {
    if (!mod || typeof mod.build !== 'function') continue;
    const modName = path.replace(/^\.\//, '').replace(/\.js$/, '');
    const moduleGroup = new THREE.Group();
    moduleGroup.name = `Fidelity_${modName}`;

    try {
      const moduleCtx = { ...ctx, group: moduleGroup };
      const result = mod.build(moduleCtx);

      if (result && result.isObject3D && result !== moduleGroup) {
        moduleGroup.add(result);
      } else if (result && result.group && result.group !== moduleGroup) {
        moduleGroup.add(result.group);
      }

      const animatedObjects = Array.isArray(result?.animatedObjects) ? result.animatedObjects : [];
      rootGroup.add(moduleGroup);

      if (typeof batchStaticMeshesByMaterial === 'function' && moduleGroup.children.length > 0) {
        batchStaticMeshesByMaterial(moduleGroup, animatedObjects);
      }

      if (result && typeof result.update === 'function') {
        updaters.push({ name: modName, fn: result.update, failed: false });
      }
      if (result && typeof result.onFloorChange === 'function') {
        floorHandlers.push({ name: modName, fn: result.onFloorChange, failed: false });
      }
    } catch (err) {
      console.warn(`[Fidelity:world] Module "${modName}" failed during build:`, err);
      if (moduleGroup.parent) moduleGroup.parent.remove(moduleGroup);
    }
  }

  function update(dt, elapsed, playerPos) {
    for (let i = 0; i < updaters.length; i++) {
      const u = updaters[i];
      if (u.failed) continue;
      try {
        u.fn(dt, elapsed, playerPos);
      } catch (err) {
        u.failed = true;
        console.warn(`[Fidelity:world] Module "${u.name}" update error (disabled):`, err);
      }
    }
  }

  function setActiveFloor(floorIdx, force = false) {
    if (!force && floorIdx === activeFloor) return;
    activeFloor = floorIdx;
    for (let i = 0; i < floorHandlers.length; i++) {
      const h = floorHandlers[i];
      if (h.failed) continue;
      try {
        h.fn(floorIdx);
      } catch (err) {
        h.failed = true;
        console.warn(`[Fidelity:world] Module "${h.name}" onFloorChange error (disabled):`, err);
      }
    }
  }

  return {
    group: rootGroup,
    update,
    setActiveFloor
  };
}
