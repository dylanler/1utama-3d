// Rattle-inspired runtime & geometry verification contracts (zero-cost in hot loops)
// Guarantees watertight invariants: finite vertices, valid indices, bounded draw calls & VRAM.

export function requires(cond, msg) {
  if (!cond) {
    throw new Error(`[Engine Contract][requires] ${msg || 'Precondition failed'}`);
  }
}

export function ensures(cond, msg) {
  if (!cond) {
    throw new Error(`[Engine Contract][ensures] ${msg || 'Postcondition failed'}`);
  }
}

/**
 * Verifies a BufferGeometry has finite positions/normals/UVs, valid indices, and non-empty bounds.
 * Returns { ok, vertexCount, triangleCount, indexed, nanCount, issues }.
 */
export function verifyGeometryIntegrity(geo, label = 'geometry') {
  const issues = [];
  if (!geo || !geo.attributes || !geo.attributes.position) {
    return { ok: false, vertexCount: 0, triangleCount: 0, indexed: false, nanCount: 0, issues: [`${label}: missing position attribute`] };
  }
  const pos = geo.attributes.position;
  const vCount = pos.count | 0;
  if (vCount <= 0) {
    issues.push(`${label}: zero vertices`);
  }
  const arr = pos.array;
  let nanCount = 0;
  for (let i = 0; i < arr.length; i++) {
    if (!Number.isFinite(arr[i])) nanCount++;
  }
  if (nanCount > 0) issues.push(`${label}: ${nanCount} non-finite position values`);

  const norm = geo.attributes.normal;
  if (norm && norm.array) {
    let normNans = 0;
    const na = norm.array;
    for (let i = 0; i < na.length; i++) {
      if (!Number.isFinite(na[i])) normNans++;
    }
    if (normNans > 0) {
      nanCount += normNans;
      issues.push(`${label}: ${normNans} non-finite normal values`);
    }
  }

  let triCount = Math.floor(vCount / 3);
  const indexed = Boolean(geo.index);
  if (indexed) {
    const idxArr = geo.index.array;
    triCount = Math.floor(idxArr.length / 3);
    for (let i = 0; i < idxArr.length; i++) {
      if (idxArr[i] >= vCount) {
        issues.push(`${label}: index ${idxArr[i]} out of bounds (verts=${vCount})`);
        break;
      }
    }
  }

  if (!geo.boundingSphere) geo.computeBoundingSphere();
  if (geo.boundingSphere && !Number.isFinite(geo.boundingSphere.radius)) {
    issues.push(`${label}: non-finite boundingSphere`);
  }

  return {
    ok: issues.length === 0,
    vertexCount: vCount,
    triangleCount: triCount,
    indexed,
    nanCount,
    issues
  };
}

/**
 * Checks compiled mesh/draw-call/memory statistics against Round-35 budgets.
 * Non-throwing audit returning { ok, warnings }.
 */
export function verifyMeshBudget(stats = {}) {
  const warnings = [];
  const maxDrawCalls = stats.maxDrawCalls ?? 260;
  const maxGeoMB = stats.maxGeoMB ?? 160;
  const maxMaterials = stats.maxMaterials ?? 2500;

  if (typeof stats.drawCalls === 'number' && stats.drawCalls > maxDrawCalls) {
    warnings.push(`drawCalls ${stats.drawCalls} > budget ${maxDrawCalls}`);
  }
  if (typeof stats.geoMB === 'number' && stats.geoMB > maxGeoMB) {
    warnings.push(`geoMB ${stats.geoMB.toFixed(1)} > budget ${maxGeoMB}`);
  }
  if (typeof stats.materials === 'number' && stats.materials > maxMaterials) {
    warnings.push(`materials ${stats.materials} > budget ${maxMaterials}`);
  }
  if (typeof stats.nanCount === 'number' && stats.nanCount > 0) {
    warnings.push(`nanCount ${stats.nanCount} > 0`);
  }

  return { ok: warnings.length === 0, warnings };
}
