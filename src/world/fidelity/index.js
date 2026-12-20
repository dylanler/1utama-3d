// Additive World 3D Fidelity Registry (Vite import.meta.glob)
// Round-35 Unified Engine: routes all 38 fidelity modules through global internMaterial(),
// indexed spatial-cell Vertex-PBR uber-batching (chunkCompiler.js), and unified O(chunks)
// visibility culling (visibilityCuller.js) with zero un-frozen static Group overhead!

import { internMaterial } from '../../engine/materialRegistry.js';
import { compileStaticBatch } from '../../engine/chunkCompiler.js';
import {
  WING_KEYS,
  WING_X_BOUNDS,
  classifyFloorByY,
  classifyWingByX,
  isCellVisible
} from '../../engine/visibilityCuller.js';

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

export function getExternalFullFacadeLots() {
  const lots = new Set();
  for (const [path, mod] of orderedModules) {
    if (!mod || !Array.isArray(mod.externalFullFacadeLots)) continue;
    try {
      for (const lot of mod.externalFullFacadeLots) {
        if (typeof lot === 'string' && lot.length > 0) {
          lots.add(lot);
        }
      }
    } catch (err) {
      console.warn(`[Fidelity:world] Failed reading externalFullFacadeLots from ${path}:`, err);
    }
  }
  return lots;
}

// Module-level spatial hints for culling animated updaters and prioritizing initial floor streaming
const MODULE_HINTS = {
  'zone-1ue': { xMin: -198, xMax: -122, floors: [0, 1, 2, 3, 4] },
  'zone-oldwing-lg-g': { xMin: -135, xMax: -22, floors: [0, 1] },
  'zone-oldwing-1f-3f': { xMin: -135, xMax: -22, floors: [2, 3, 4] },
  'zone-promenade': { xMin: -34, xMax: 18, floors: [0, 1, 2, 3, 4] },
  'zone-rainforest': { xMin: 8, xMax: 64, floors: [0, 1, 2, 3, 4] },
  'zone-newwing-lg-g': { xMin: 56, xMax: 186, floors: [0, 1] },
  'zone-newwing-oval-1f-2f': { xMin: 56, xMax: 186, floors: [2, 3] },
  'zone-upper-ez-ur': { xMin: 8, xMax: 186, floors: [4, 5, 6] },
  'sys-elevators': { xMin: -198, xMax: 192, floors: [0, 1, 2, 3, 4, 5, 6] },
  'sys-escalators': { xMin: -198, xMax: 192, floors: [0, 1, 2, 3, 4, 5, 6] },
  'sys-booths-kiosks': { xMin: -198, xMax: 192, floors: [0, 1, 2, 3, 4, 5] },
  'sys-signage-wayfinding': { xMin: -198, xMax: 192, floors: [0, 1, 2, 3, 4, 5] },
  'sys-outdoor-views': { xMin: -280, xMax: 280, floors: [0, 1, 2, 3, 4, 5, 6], isExterior: true },
  'sys-indoor-architecture': { xMin: -198, xMax: 192, floors: [0, 1, 2, 3, 4, 5, 6] },
  // Exact spatial bounds for POV hero modules so non-adjacent POV leftovers NEVER leak across wings/floors!
  'pov-01-hero': { xMin: -198, xMax: -145, floors: [0, 1] },
  'pov-02-hero': { xMin: -198, xMax: -120, floors: [0, 1], isExterior: true },
  'pov-03-hero': { xMin: -198, xMax: -130, floors: [1] },
  'pov-04-hero': { xMin: -198, xMax: -130, floors: [1] },
  'pov-05-hero': { xMin: -175, xMax: -125, floors: [1, 2] },
  'pov-09-hero': { xMin: -198, xMax: -125, floors: [3] },
  'pov-10-hero': { xMin: -198, xMax: -125, floors: [4] },
  'pov-13-hero': { xMin: -125, xMax: -45, floors: [1, 2] },
  'pov-14-hero': { xMin: -125, xMax: -35, floors: [1] },
  'pov-15-hero': { xMin: -125, xMax: -35, floors: [1] },
  'pov-16-hero': { xMin: -125, xMax: -25, floors: [2] },
  'pov-17-hero': { xMin: -115, xMax: -35, floors: [1, 2, 3, 4] },
  'pov-18-hero': { xMin: -130, xMax: -55, floors: [4] },
  'pov-19-hero': { xMin: -34, xMax: 16, floors: [0] },
  'pov-20-hero': { xMin: -34, xMax: 16, floors: [1] },
  'pov-21-hero': { xMin: -34, xMax: 16, floors: [2] },
  'pov-22-hero': { xMin: -34, xMax: 16, floors: [3] },
  'pov-23-hero': { xMin: 8, xMax: 64, floors: [0, 1, 2] },
  'pov-24-hero': { xMin: 8, xMax: 64, floors: [1, 2, 3, 4] },
  'pov-27-hero': { xMin: 65, xMax: 175, floors: [1] },
  'pov-28-hero': { xMin: 40, xMax: 120, floors: [1, 2, 3] },
  'pov-30-hero': { xMin: 100, xMax: 185, floors: [0, 1, 2, 3, 4, 5] },
  'pov-31-hero': { xMin: 100, xMax: 185, floors: [0, 1, 2, 3, 4, 5] },
  'pov-32-hero': { xMin: 10, xMax: 100, floors: [6] }
};

function isBatchableMat(mat) {
  return (
    mat &&
    !mat.isShaderMaterial &&
    (!mat.transparent || mat.depthWrite === false)
  );
}

function canonicalizeFidelityMat(mat) {
  if (!mat || mat.isShaderMaterial) return mat;
  // Pure untextured translucent glass/canopies should never depth-write (unlocks clean batching & prevents z-sort artifacts!)
  if (!mat.map && mat.transparent && (mat.opacity ?? 1.0) < 0.92 && mat.depthWrite !== false) {
    mat.depthWrite = false;
  }
  return internMaterial(mat);
}

export function buildWorldFidelityModules(ctx) {
  const { THREE, scene, FLOORS } = ctx;
  const rootGroup = new THREE.Group();
  rootGroup.name = 'WorldFidelityRoot';
  rootGroup.matrixAutoUpdate = false;
  scene.add(rootGroup);

  // Spatial cell groups: 7 floors x 4 wings + 1 exterior group
  const floorWingCells = FLOORS.map((_, fIdx) => {
    const obj = {};
    for (const wKey of WING_KEYS) {
      const g = new THREE.Group();
      g.name = `FidelityCell_F${fIdx}_${wKey}`;
      g.matrixAutoUpdate = false;
      rootGroup.add(g);
      obj[wKey] = g;
    }
    return obj;
  });
  const exteriorCell = new THREE.Group();
  exteriorCell.name = 'FidelityCell_Exterior';
  exteriorCell.matrixAutoUpdate = false;
  rootGroup.add(exteriorCell);

  const updaters = [];
  const floorHandlers = [];
  const animatedGroups = [];
  const tmpBox = new THREE.Box3();
  const tmpCenter = new THREE.Vector3();

  let activeFloor = -1;
  let lastCullCamX = 99999;
  let lastCullCamZ = 99999;

  function getCellForCenter(cx, cy, cz, isExteriorMod) {
    if (isExteriorMod || Math.abs(cx) > 195 || Math.abs(cz) > 36 || cy < -3.0 || cy > 46.0) {
      return exteriorCell;
    }
    const fIdx = classifyFloorByY(cy, FLOORS);
    if (fIdx < 0 || fIdx >= floorWingCells.length) return exteriorCell;
    const wKey = classifyWingByX(cx);
    return floorWingCells[fIdx][wKey];
  }

  function ingestModule(path, mod) {
    if (!mod || typeof mod.build !== 'function') return;
    const modName = path.replace(/^\.\//, '').replace(/\.js$/, '');
    const hint = MODULE_HINTS[modName] || { xMin: -198, xMax: 192, floors: [0, 1, 2, 3, 4, 5, 6] };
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

      const animatedSet = new Set(
        (Array.isArray(result?.animatedObjects) ? result.animatedObjects : []).filter(Boolean)
      );

      moduleGroup.updateMatrixWorld(true);

      // Partition static meshes directly into spatial (floor, wing) cells (zero intermediate toNonIndexed copies!)
      const staticMeshesToPartition = [];
      const leftovers = [];

      function walk(node) {
        if (animatedSet.has(node) || node.userData?.noMerge || node.userData?.animated) {
          return;
        }
        if (
          node.isMesh &&
          !node.isInstancedMesh &&
          !node.isSkinnedMesh &&
          node.visible &&
          node.geometry &&
          node.geometry.attributes &&
          node.geometry.attributes.position
        ) {
          node.castShadow = false;
          if (Array.isArray(node.material)) {
            for (let i = 0; i < node.material.length; i++) {
              node.material[i] = canonicalizeFidelityMat(node.material[i]);
            }
            if (node.geometry.groups && node.geometry.groups.length > 0 && node.material.every(isBatchableMat)) {
              staticMeshesToPartition.push(node);
            } else {
              leftovers.push(node);
            }
          } else if (node.material) {
            node.material = canonicalizeFidelityMat(node.material);
            if (isBatchableMat(node.material)) {
              staticMeshesToPartition.push(node);
            } else {
              leftovers.push(node);
            }
          }
          return;
        }
        const ch = node.children;
        for (let i = 0; i < ch.length; i++) {
          walk(ch[i]);
        }
      }

      walk(moduleGroup);

      // Attach static meshes into their spatial cell (preserving exact world transform via attach())
      const touchedCells = new Set();
      for (let i = 0; i < staticMeshesToPartition.length; i++) {
        const mesh = staticMeshesToPartition[i];
        if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
        if (!mesh.geometry.boundingBox || mesh.geometry.boundingBox.isEmpty()) continue;
        tmpBox.copy(mesh.geometry.boundingBox).applyMatrix4(mesh.matrixWorld);
        tmpBox.getCenter(tmpCenter);
        const cell = getCellForCenter(tmpCenter.x, tmpCenter.y, tmpCenter.z, Boolean(hint.isExterior));
        cell.attach(mesh);
        mesh.matrixAutoUpdate = false;
        touchedCells.add(cell);
      }

      // If running incrementally during streaming, batch newly attached meshes in touched cells with ignoreVisibility:true
      // (so cells temporarily hidden off-floor still compile cleanly & freeze matrices!)
      if (!ctx.eagerAll) {
        for (const cell of touchedCells) {
          if (cell.children.length >= 24) {
            compileStaticBatch(cell, {
              enableVertexPbr: true,
              freezeMatrices: true,
              pruneEmptyGroups: true,
              ignoreVisibility: true
            });
          }
        }
      }

      // Attach animated objects or non-batchable leftovers (lights, ShaderMaterials, InstancedMeshes, noMerge subtrees)
      const hasRemaining =
        animatedSet.size > 0 ||
        leftovers.length > 0 ||
        moduleGroup.children.some((ch) => {
          let keep = false;
          ch.traverse((o) => {
            if (o.isMesh || o.isLight || o.isSprite || o.isPoints) keep = true;
          });
          return keep;
        });

      if (hasRemaining) {
        // Locally batch any static non-animated subtrees (e.g. persistent noMerge atrium hero groups like POV13_CentreCourt_GF_1F_Escalator!)
        // so they stay pinned to their exact persistent group while collapsing 50+ draw calls -> ~3-5 draw calls!
        for (let i = 0; i < moduleGroup.children.length; i++) {
          const ch = moduleGroup.children[i];
          if (ch.isGroup && ch.userData?.noMerge && !ch.userData?.animated && !animatedSet.has(ch)) {
            let subMeshes = 0;
            ch.traverse((o) => { if (o.isMesh && !o.isInstancedMesh) subMeshes++; });
            if (subMeshes >= 6) {
              const prevNoMerge = ch.userData.noMerge;
              ch.userData.noMerge = false;
              compileStaticBatch(ch, {
                excludeObjects: Array.from(animatedSet),
                enableVertexPbr: true,
                freezeMatrices: true,
                pruneEmptyGroups: true,
                ignoreVisibility: true
              });
              ch.userData.noMerge = prevNoMerge;
            }
          }
        }

        moduleGroup.traverse((o) => {
          if (o.isMesh || o.isInstancedMesh) {
            o.castShadow = false;
            if (Array.isArray(o.material)) {
              for (let i = 0; i < o.material.length; i++) {
                o.material[i] = canonicalizeFidelityMat(o.material[i]);
              }
            } else if (o.material) {
              o.material = canonicalizeFidelityMat(o.material);
            }
          }
        });
        // Freeze ALL static sub-nodes inside moduleGroup (protect ONLY animatedSet objects & nodes explicitly tagged userData.animated!)
        // Kills the remaining ~670 matrixAutoUpdate=true leak in WorldFidelityRoot!
        moduleGroup.updateMatrixWorld(true);
        moduleGroup.traverse((o) => {
          if (!animatedSet.has(o) && !o.userData?.animated) {
            o.matrixAutoUpdate = false;
          }
        });
        rootGroup.add(moduleGroup);
        animatedGroups.push({ group: moduleGroup, hint });
      }

      if (result && typeof result.update === 'function') {
        updaters.push({ name: modName, fn: result.update, hint, failed: false });
      }
      if (result && typeof result.onFloorChange === 'function') {
        floorHandlers.push({ name: modName, fn: result.onFloorChange, failed: false });
      }
    } catch (err) {
      console.warn(`[Fidelity:world] Module "${modName}" failed during build:`, err);
      if (moduleGroup.parent) moduleGroup.parent.remove(moduleGroup);
    }
  }

  function applySpatialCulling(floorIdx, camPos = null, force = false) {
    const cx = camPos && typeof camPos.x === 'number' ? camPos.x : null;
    const cz = camPos && typeof camPos.z === 'number' ? camPos.z : null;

    if (
      !force &&
      floorIdx === activeFloor &&
      cx !== null &&
      Math.abs(cx - lastCullCamX) < 4.0 &&
      Math.abs(cz - lastCullCamZ) < 4.0
    ) {
      return;
    }

    const floorChanged = floorIdx !== activeFloor;
    activeFloor = floorIdx;
    if (cx !== null) {
      lastCullCamX = cx;
      lastCullCamZ = cz;
    }

    for (let fIdx = 0; fIdx < FLOORS.length; fIdx++) {
      const row = floorWingCells[fIdx];
      for (let w = 0; w < WING_KEYS.length; w++) {
        const wKey = WING_KEYS[w];
        row[wKey].visible = isCellVisible(fIdx, wKey, floorIdx, cx, 'fidelity');
      }
    }

    // Exterior skyline / entrances / highway views visible on UR rooftop, Promenade link windows, or near outer portals
    exteriorCell.visible =
      floorIdx === 6 ||
      cx === null ||
      cx < -138 ||
      cx > 128 ||
      (cx >= -30 && cx <= 14) ||
      Math.abs(cz || 0) > 16.5;

    // Cull animated/leftover module roots by floor & tighter wing range
    for (let i = 0; i < animatedGroups.length; i++) {
      const { group, hint } = animatedGroups[i];
      if (hint.isExterior) {
        group.visible = exteriorCell.visible;
        continue;
      }
      const floorOk = hint.floors.some((f) => Math.abs(f - floorIdx) <= 1);
      if (!floorOk) {
        group.visible = false;
        continue;
      }
      if (cx !== null) {
        const dx = cx < hint.xMin ? hint.xMin - cx : cx > hint.xMax ? cx - hint.xMax : 0;
        group.visible = dx <= 48;
      } else {
        group.visible = true;
      }
    }

    if (floorChanged || force) {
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
  }

  // Progressive non-blocking streaming:
  // Build active-floor core modules immediately; stream remaining modules within 14ms frame-safe slices!
  const initialFloor = typeof ctx.initialFloor === 'number' ? ctx.initialFloor : 3;
  const immediateModules = [];
  const deferredModules = [];

  for (const entry of orderedModules) {
    const modName = entry[0].replace(/^\.\//, '').replace(/\.js$/, '');
    const hint = MODULE_HINTS[modName];
    const isInitialZone =
      modName === 'zone-rainforest' ||
      modName === 'sys-signage-wayfinding' ||
      (hint && hint.floors.includes(initialFloor) && modName.startsWith('zone-') && hint.xMin <= 62 && hint.xMax >= 6);
    if (ctx.eagerAll || isInitialZone) {
      immediateModules.push(entry);
    } else {
      deferredModules.push(entry);
    }
  }

  // Cross-module spatial-cell indexed Vertex-PBR compilation across all 29 spatial cells!
  function coalesceAllCells() {
    const allCells = [exteriorCell];
    for (let fIdx = 0; fIdx < floorWingCells.length; fIdx++) {
      const row = floorWingCells[fIdx];
      for (let w = 0; w < WING_KEYS.length; w++) allCells.push(row[WING_KEYS[w]]);
    }
    for (let i = 0; i < allCells.length; i++) {
      const cell = allCells[i];
      if (cell.children.length === 0) continue;
      compileStaticBatch(cell, {
        enableVertexPbr: true,
        freezeMatrices: true,
        pruneEmptyGroups: true,
        ignoreVisibility: true
      });
    }
    rootGroup.updateMatrixWorld(true);
  }

  for (const [path, mod] of immediateModules) {
    ingestModule(path, mod);
  }
  coalesceAllCells();

  let streamDone = deferredModules.length === 0;
  let resolveReady = null;
  const whenReady = new Promise((resolve) => {
    resolveReady = resolve;
  });
  if (streamDone) resolveReady();

  function startStreaming() {
    if (streamDone) return;
    let idx = 0;
    const nowFn = typeof performance !== 'undefined' && performance.now ? () => performance.now() : () => Date.now();
    const step = () => {
      const sliceStart = nowFn();
      while (idx < deferredModules.length) {
        const [path, mod] = deferredModules[idx++];
        ingestModule(path, mod);
        if (nowFn() - sliceStart >= 14) break;
      }
      if (idx >= deferredModules.length) {
        coalesceAllCells();
        streamDone = true;
        if (activeFloor >= 0) {
          applySpatialCulling(activeFloor, lastCullCamX < 90000 ? { x: lastCullCamX, z: lastCullCamZ } : null, true);
        }
        resolveReady();
        return;
      }
      if (activeFloor >= 0) {
        applySpatialCulling(activeFloor, lastCullCamX < 90000 ? { x: lastCullCamX, z: lastCullCamZ } : null, true);
      }
      setTimeout(step, 4);
    };
    setTimeout(step, 0);
  }

  if (!streamDone) {
    setTimeout(startStreaming, 16);
  }

  function update(dt, elapsed, playerPos) {
    const px = playerPos ? playerPos.x : null;
    for (let i = 0; i < updaters.length; i++) {
      const u = updaters[i];
      if (u.failed) continue;
      if (activeFloor >= 0 && u.hint && !u.hint.isExterior) {
        if (!u.hint.floors.some((f) => Math.abs(f - activeFloor) <= 1)) continue;
        if (px !== null) {
          const dx = px < u.hint.xMin ? u.hint.xMin - px : px > u.hint.xMax ? px - u.hint.xMax : 0;
          if (dx > 88) continue;
        }
      }
      try {
        u.fn(dt, elapsed, playerPos);
      } catch (err) {
        u.failed = true;
        console.warn(`[Fidelity:world] Module "${u.name}" update error (disabled):`, err);
      }
    }
  }

  function setActiveFloor(floorIdx, camPos = null, force = false) {
    applySpatialCulling(floorIdx, camPos, force);
  }

  return {
    group: rootGroup,
    update,
    setActiveFloor,
    whenReady,
    isFullyLoaded: () => streamDone
  };
}
