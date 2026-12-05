// Additive World 3D Fidelity Registry (Vite import.meta.glob)
// Downstream modules drop isolated *.js files into src/world/fidelity/ with zero merge conflicts.
// Optimized with cross-module material deduplication, spatial (floor x wing) cell batching,
// dynamic floor/distance culling, and progressive non-blocking streaming.

import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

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

const WING_KEYS = ['ue', 'old', 'rainforest', 'oval'];
const WING_X_BOUNDS = {
  ue: { xMin: -198, xMax: -122 },
  old: { xMin: -122, xMax: 6 },
  rainforest: { xMin: 6, xMax: 62 },
  oval: { xMin: 62, xMax: 192 }
};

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
  'sys-indoor-architecture': { xMin: -198, xMax: 192, floors: [0, 1, 2, 3, 4, 5, 6] }
};

function classifyFloor(cy) {
  if (cy < -3.0 || cy > 46.0) return 'ext';
  if (cy < 3.0) return 0;
  if (cy < 9.0) return 1;
  if (cy < 15.0) return 2;
  if (cy < 21.0) return 3;
  if (cy < 27.0) return 4;
  if (cy < 33.5) return 5;
  return 6;
}

function classifyWing(cx) {
  if (cx < -122) return 'ue';
  if (cx < 6) return 'old';
  if (cx < 62) return 'rainforest';
  return 'oval';
}

function isBatchableMat(mat) {
  return (
    mat &&
    !mat.isShaderMaterial &&
    (!mat.transparent || mat.depthWrite === false)
  );
}

function extractCleanGeo(THREE, srcGeo, matrixWorld, start = 0, count = -1) {
  let g = srcGeo.index ? srcGeo.toNonIndexed() : srcGeo.clone();

  const pos = g.attributes.position;
  if (!pos) {
    g.dispose();
    return null;
  }
  let norm = g.attributes.normal;
  if (!norm) {
    g.computeVertexNormals();
    norm = g.attributes.normal;
  }
  let uv = g.attributes.uv;
  if (!uv) {
    uv = new THREE.BufferAttribute(new Float32Array(pos.count * 2), 2);
  }

  const totalVerts = pos.count;
  const s = Math.max(0, start);
  const c = count < 0 ? totalVerts - s : Math.min(count, totalVerts - s);
  if (c <= 0) {
    g.dispose();
    return null;
  }

  const fullSlice = s === 0 && c === totalVerts;
  const posArr = fullSlice ? pos.array : pos.array.slice(s * 3, (s + c) * 3);
  const normArr = fullSlice ? norm.array : norm.array.slice(s * 3, (s + c) * 3);
  const uvArr = fullSlice ? uv.array : uv.array.slice(s * 2, (s + c) * 2);

  const cleanGeo = new THREE.BufferGeometry();
  cleanGeo.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
  cleanGeo.setAttribute('normal', new THREE.BufferAttribute(normArr, 3));
  cleanGeo.setAttribute('uv', new THREE.BufferAttribute(uvArr, 2));
  if (!fullSlice) g.dispose();
  cleanGeo.applyMatrix4(matrixWorld);
  return cleanGeo;
}

export function buildWorldFidelityModules(ctx) {
  const { THREE, scene, FLOORS } = ctx;
  const rootGroup = new THREE.Group();
  rootGroup.name = 'WorldFidelityRoot';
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

  // Shared material deduplication pool (both untextured & identically-textured) across all 14 fidelity modules
  const materialPool = new Map();
  const TEX_SLOTS = ['map', 'emissiveMap', 'normalMap', 'roughnessMap', 'metalnessMap', 'alphaMap', 'aoMap', 'bumpMap'];
  function canonicalizeMaterial(mat) {
    if (!mat || mat.isShaderMaterial) return mat;

    // Cap texture anisotropy across every map slot for lower bandwidth / faster sampling
    let hasUnsupportedMaps = false;
    for (let i = 0; i < TEX_SLOTS.length; i++) {
      const t = mat[TEX_SLOTS[i]];
      if (t) {
        if (!t.userData?.isSignage && t.anisotropy > 2) t.anisotropy = 2;
        if (i >= 2) hasUnsupportedMaps = true;
      }
    }
    if (hasUnsupportedMaps) return mat;

    // Convert MeshPhysicalMaterial (including any accidental transmission>0 that doubles draw calls!) to lightweight MeshStandardMaterial
    let targetMat = mat;
    if (mat.isMeshPhysicalMaterial && !(mat.iridescence > 0)) {
      targetMat = new THREE.MeshStandardMaterial({
        color: mat.color ? mat.color.clone() : 0xffffff,
        map: mat.map || null,
        emissiveMap: mat.emissiveMap || null,
        roughness: mat.roughness ?? 0.5,
        metalness: mat.metalness ?? 0.0,
        emissive: mat.emissive ? mat.emissive.clone() : 0x000000,
        emissiveIntensity: mat.emissiveIntensity ?? 1.0,
        transparent: Boolean(mat.transparent || mat.transmission > 0),
        opacity: mat.transmission > 0 ? Math.min(mat.opacity ?? 0.35, 0.35) : (mat.opacity ?? 1.0),
        side: mat.side ?? THREE.FrontSide,
        depthWrite: mat.transmission > 0 ? false : mat.depthWrite !== false,
        flatShading: Boolean(mat.flatShading)
      });
    }

    // Pure untextured translucent glass/canopies should never depth-write (prevents z-sort artifacts & unlocks cell batching!)
    if (!targetMat.map && targetMat.transparent && (targetMat.opacity ?? 1.0) < 0.92 && targetMat.depthWrite !== false) {
      targetMat.depthWrite = false;
    }

    const typeTag = targetMat.isMeshBasicMaterial
      ? 'B'
      : targetMat.isMeshLambertMaterial
        ? 'L'
        : targetMat.isMeshStandardMaterial
          ? 'S'
          : null;
    if (!typeTag) return targetMat;

    const mapId = targetMat.map ? targetMat.map.uuid : '';
    const emMapId = targetMat.emissiveMap ? targetMat.emissiveMap.uuid : '';
    // For untextured solid architectural trim, quantize RGB (16-step) & PBR roughness/metalness (5-step)
    // so near-identical chrome/charcoal/white/oak/brass across all 14 modules coalesce into single draw calls!
    const qCol = (c) => {
      if (!c) return 'ffffff';
      if (mapId) return c.getHexString();
      const qr = Math.round(c.r * 15);
      const qg = Math.round(c.g * 15);
      const qb = Math.round(c.b * 15);
      return `${qr}.${qg}.${qb}`;
    };
    const col = qCol(targetMat.color);
    const em = qCol(targetMat.emissive);
    const r = Math.round((targetMat.roughness ?? 0.5) * 4);
    const m = Math.round((targetMat.metalness ?? 0.0) * 4);
    const ei = Math.round((targetMat.emissiveIntensity ?? 1.0) * 5);
    const op = Math.round((targetMat.opacity ?? 1.0) * 10);
    const tm = targetMat.toneMapped === false ? 0 : 1;
    const key = `${typeTag}|${mapId}|${emMapId}|${col}|${em}|${r}|${m}|${ei}|${targetMat.transparent ? 1 : 0}|${op}|${targetMat.side}|${targetMat.depthWrite ? 1 : 0}|${targetMat.flatShading ? 1 : 0}|${tm}`;

    let pooled = materialPool.get(key);
    if (!pooled) {
      pooled = targetMat;
      materialPool.set(key, pooled);
    }
    return pooled;
  }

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
    const fIdx = classifyFloor(cy);
    if (fIdx === 'ext') return exteriorCell;
    const wKey = classifyWing(cx);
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

      // Bucket static meshes by (cell, canonicalMaterial)
      const cellBuckets = new Map();
      const meshesToRemove = [];
      const leftovers = [];

      function getBucket(cell, mat) {
        const key = `${cell.name}|${mat.uuid}`;
        let b = cellBuckets.get(key);
        if (!b) {
          b = { cell, material: mat, receiveShadow: false, geos: [] };
          cellBuckets.set(key, b);
        }
        return b;
      }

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
          node.geometry.attributes.position
        ) {
          // Interior fidelity details do not need to cast sun shadows
          node.castShadow = false;

          if (Array.isArray(node.material)) {
            node.material = node.material.map(canonicalizeMaterial);
            if (node.geometry.groups && node.geometry.groups.length > 0 && node.material.every(isBatchableMat)) {
              if (!node.geometry.boundingBox) node.geometry.computeBoundingBox();
              tmpBox.copy(node.geometry.boundingBox).applyMatrix4(node.matrixWorld);
              tmpBox.getCenter(tmpCenter);
              const cell = getCellForCenter(tmpCenter.x, tmpCenter.y, tmpCenter.z, Boolean(hint.isExterior));
              let addedAny = false;
              for (const grp of node.geometry.groups) {
                const mat = node.material[grp.materialIndex];
                if (!mat) continue;
                const clean = extractCleanGeo(THREE, node.geometry, node.matrixWorld, grp.start, grp.count);
                if (clean) {
                  getBucket(cell, mat).geos.push(clean);
                  addedAny = true;
                }
              }
              if (addedAny) meshesToRemove.push(node);
            } else {
              leftovers.push(node);
            }
          } else {
            node.material = canonicalizeMaterial(node.material);
            if (isBatchableMat(node.material)) {
              if (!node.geometry.boundingBox) node.geometry.computeBoundingBox();
              tmpBox.copy(node.geometry.boundingBox).applyMatrix4(node.matrixWorld);
              tmpBox.getCenter(tmpCenter);
              const cell = getCellForCenter(tmpCenter.x, tmpCenter.y, tmpCenter.z, Boolean(hint.isExterior));
              const clean = extractCleanGeo(THREE, node.geometry, node.matrixWorld);
              if (clean) {
                getBucket(cell, node.material).geos.push(clean);
                meshesToRemove.push(node);
              }
            } else {
              leftovers.push(node);
            }
          }
        }
        for (let i = 0; i < node.children.length; i++) {
          walk(node.children[i]);
        }
      }

      walk(moduleGroup);

      // Remove merged source meshes and dispose temporary geometries if unshared
      for (const m of meshesToRemove) {
        if (m.parent) m.parent.remove(m);
      }

      // Emit merged spatial-cell meshes
      for (const bucket of cellBuckets.values()) {
        if (bucket.geos.length === 0) continue;
        let mergedGeo = null;
        if (bucket.geos.length === 1) {
          mergedGeo = bucket.geos[0];
        } else {
          mergedGeo = mergeGeometries(bucket.geos, false);
          for (const g of bucket.geos) g.dispose();
        }
        if (!mergedGeo) continue;
        mergedGeo.computeBoundingSphere();
        const mergedMesh = new THREE.Mesh(mergedGeo, bucket.material);
        mergedMesh.receiveShadow = bucket.receiveShadow;
        mergedMesh.castShadow = false;
        if (bucket.material.transparent) {
          mergedMesh.renderOrder = bucket.material.map ? 1 : 2;
        }
        mergedMesh.matrixAutoUpdate = false;
        bucket.cell.add(mergedMesh);
      }

      // Attach animated objects or non-batchable leftovers (lights, ShaderMaterials, InstancedMeshes)
      const hasRemaining = animatedSet.size > 0 || leftovers.length > 0 ||
        moduleGroup.children.some((ch) => {
          let keep = false;
          ch.traverse((o) => {
            if (o.isMesh || o.isLight || o.isSprite || o.isPoints) keep = true;
          });
          return keep;
        });

      if (hasRemaining) {
        // Force castShadow = false on all remaining animated/leftover indoor props
        moduleGroup.traverse((o) => {
          if (o.isMesh || o.isInstancedMesh) {
            o.castShadow = false;
            if (Array.isArray(o.material)) {
              o.material = o.material.map(canonicalizeMaterial);
            } else if (o.material) {
              o.material = canonicalizeMaterial(o.material);
            }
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
      const floorDiff = Math.abs(fIdx - floorIdx);
      const row = floorWingCells[fIdx];
      for (const wKey of WING_KEYS) {
        const grp = row[wKey];
        if (floorDiff > 1) {
          grp.visible = false;
        } else if (cx !== null) {
          const wb = WING_X_BOUNDS[wKey];
          const dx = cx < wb.xMin ? wb.xMin - cx : cx > wb.xMax ? cx - wb.xMax : 0;
          grp.visible = dx <= (floorDiff === 0 ? 58 : 14);
        } else {
          grp.visible = floorDiff === 0;
        }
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
  // Build active-floor core modules immediately; stream remaining modules 1 per frame after boot!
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

  // Cross-module spatial-cell coalescing: merge meshes sharing (material, receiveShadow, renderOrder) inside each cell!
  function coalesceAllCells() {
    const allCells = [exteriorCell];
    for (let fIdx = 0; fIdx < floorWingCells.length; fIdx++) {
      const row = floorWingCells[fIdx];
      for (const wKey of WING_KEYS) allCells.push(row[wKey]);
    }
    for (const cell of allCells) {
      if (cell.children.length < 2) continue;
      const groups = new Map();
      for (const ch of cell.children) {
        if (!ch.isMesh || Array.isArray(ch.material) || !ch.material || !ch.geometry) continue;
        const key = `${ch.material.uuid}|${ch.receiveShadow ? 1 : 0}|${ch.renderOrder || 0}`;
        let list = groups.get(key);
        if (!list) {
          list = [];
          groups.set(key, list);
        }
        list.push(ch);
      }
      for (const list of groups.values()) {
        if (list.length < 2) continue;
        const geos = list.map((m) => m.geometry);
        const mergedGeo = mergeGeometries(geos, false);
        if (!mergedGeo) continue;
        mergedGeo.computeBoundingSphere();
        const first = list[0];
        const mergedMesh = new THREE.Mesh(mergedGeo, first.material);
        mergedMesh.receiveShadow = first.receiveShadow;
        mergedMesh.castShadow = false;
        mergedMesh.renderOrder = first.renderOrder;
        mergedMesh.matrixAutoUpdate = false;
        for (const m of list) {
          cell.remove(m);
          m.geometry.dispose();
        }
        cell.add(mergedMesh);
      }
    }
  }

  for (const [path, mod] of immediateModules) {
    ingestModule(path, mod);
  }
  if (deferredModules.length === 0) {
    coalesceAllCells();
  }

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
      // Process modules within a 14ms frame-safe budget via macrotask yield (immune to 1 Hz headless rAF throttling!)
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

  // Auto-kick background streaming right after current call stack yields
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
