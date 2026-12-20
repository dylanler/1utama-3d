// Unified O(chunks) Floor + Wing-Portal Visibility & Occlusion Culler
// Keeps multi-floor open atria (Rainforest, Old Wing Centre Court, Highstreet, Oval, 1UE courtyards)
// cleanly visible across adjacent floors while aggressively culling enclosed off-floor wings & back-wings.

export const WING_KEYS = ['ue', 'old', 'rainforest', 'oval'];

export const WING_X_BOUNDS = {
  ue: { xMin: -198, xMax: -122 },
  old: { xMin: -122, xMax: 6 },
  rainforest: { xMin: 6, xMax: 62 },
  oval: { xMin: 62, xMax: 192 }
};

export function classifyWingByX(x) {
  if (x < -122) return 'ue';
  if (x < 6) return 'old';
  if (x < 62) return 'rainforest';
  return 'oval';
}

export function classifyFloorByY(y, floors) {
  if (y < -3.0 || y > 46.0) return -1;
  if (floors && floors.length > 0) {
    let best = 0;
    let bestDist = Infinity;
    for (let i = 0; i < floors.length; i++) {
      const mid = floors[i].y + 2.8;
      const d = Math.abs(y - mid);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    }
    return best;
  }
  if (y < 3.0) return 0;
  if (y < 9.0) return 1;
  if (y < 15.0) return 2;
  if (y < 21.0) return 3;
  if (y < 27.0) return 4;
  if (y < 33.5) return 5;
  return 6;
}

/**
 * Returns horizontal distance from `camX` to a wing's [xMin, xMax] span (0 when inside wing).
 */
export function wingDistanceX(camX, wKey) {
  if (camX === null || camX === undefined) return 0;
  const wb = WING_X_BOUNDS[wKey];
  if (!wb) return 0;
  if (camX < wb.xMin) return wb.xMin - camX;
  if (camX > wb.xMax) return camX - wb.xMax;
  return 0;
}

/**
 * Unified visibility evaluator for floor x wing spatial cells.
 * mode:
 *   'interior'  — store interiors (only visible on active floor within 48m!)
 *   'shell'     — architectural shells & storefronts (active floor <= 78m, adjacent floor <= 14m)
 *   'fidelity'  — fidelity cells (active floor <= 58m, adjacent floor <= 14m)
 */
export function isCellVisible(cellFloor, wKey, activeFloor, camX, mode = 'shell') {
  const floorDiff = Math.abs(cellFloor - activeFloor);

  if (mode === 'interior') {
    if (floorDiff > 0) return false;
    return camX === null || camX === undefined ? true : wingDistanceX(camX, wKey) <= 48;
  }

  if (floorDiff > 1) return false;
  if (camX === null || camX === undefined) return floorDiff === 0;

  const dx = wingDistanceX(camX, wKey);
  if (mode === 'fidelity') {
    return dx <= (floorDiff === 0 ? 58 : 14);
  }
  // 'shell'
  return dx <= (floorDiff === 0 ? 78 : 10);
}

/**
 * Creates a reusable zero-allocation visibility culler controller managing registered
 * spatial grids (wingGroups, shellCells, fidelityCells, animatedGroups, exteriorCells).
 */
export function createVisibilityCuller() {
  const grids = [];
  let lastFloor = -1;
  let lastCamX = Infinity;
  let lastCamZ = Infinity;

  function registerGrid(cellsByFloor, mode = 'shell') {
    grids.push({ cellsByFloor, mode });
  }

  function update(activeFloor, camPos = null, force = false) {
    const cx = camPos && typeof camPos.x === 'number' ? camPos.x : null;
    const cz = camPos && typeof camPos.z === 'number' ? camPos.z : null;

    const changed =
      force ||
      activeFloor !== lastFloor ||
      (cx !== null && Math.abs(cx - lastCamX) >= 4.0) ||
      (cz !== null && Math.abs(cz - lastCamZ) >= 6.0);

    if (!changed) return false;

    lastFloor = activeFloor;
    if (cx !== null) lastCamX = cx;
    if (cz !== null) lastCamZ = cz;

    for (let g = 0; g < grids.length; g++) {
      const { cellsByFloor, mode } = grids[g];
      for (let fIdx = 0; fIdx < cellsByFloor.length; fIdx++) {
        const row = cellsByFloor[fIdx];
        if (!row) continue;
        for (let w = 0; w < WING_KEYS.length; w++) {
          const wKey = WING_KEYS[w];
          const grp = row[wKey];
          if (!grp) continue;
          grp.visible = isCellVisible(fIdx, wKey, activeFloor, cx, mode);
        }
      }
    }
    return true;
  }

  return { registerGrid, update };
}
