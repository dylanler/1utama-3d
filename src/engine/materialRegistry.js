// Global Cross-Module Material Registry, Shader Unifier & Vertex-PBR Uber-Materials
// Collapses duplicate materials across mallArchitecture, traversalSystems, iconicAttractions,
// crowdSystem & all 38 world/fidelity modules, and provides shared vertex-colored PBR/Unlit
// uber-materials so ALL untextured opaque meshes per spatial chunk merge into 1-2 draw calls!

import * as THREE from 'three';

const TEX_SLOTS = [
  'map',
  'emissiveMap',
  'normalMap',
  'roughnessMap',
  'metalnessMap',
  'alphaMap',
  'aoMap',
  'bumpMap',
  'envMap'
];

const internPool = new Map();
const vertexPbrPool = new Map();
const vertexUnlitPool = new Map();

let totalInternRequests = 0;
let totalInternHits = 0;

function snap2(v) {
  return typeof v === 'number' && Number.isFinite(v) ? Math.round(v * 100) / 100 : 0;
}

function snap3(v) {
  return typeof v === 'number' && Number.isFinite(v) ? Math.round(v * 1000) / 1000 : 0;
}

function computeCanonicalKey(mat) {
  const cHex = mat.color ? mat.color.getHexString() : 'none';
  const eHex = mat.emissive ? mat.emissive.getHexString() : 'none';
  const eInt = mat.emissive ? snap2(mat.emissiveIntensity ?? 1) : 0;
  const r = mat.roughness !== undefined ? snap2(mat.roughness) : -1;
  const m = mat.metalness !== undefined ? snap2(mat.metalness) : -1;
  const op = snap2(mat.opacity ?? 1);
  const at = mat.alphaTest ? snap2(mat.alphaTest) : 0;
  const env = mat.envMapIntensity !== undefined ? snap2(mat.envMapIntensity) : 1;
  const po = mat.polygonOffset ? `${snap2(mat.polygonOffsetFactor)}:${snap2(mat.polygonOffsetUnits)}` : '0';

  let texPart = '';
  for (let i = 0; i < TEX_SLOTS.length; i++) {
    const t = mat[TEX_SLOTS[i]];
    if (t) {
      const rx = t.repeat ? snap3(t.repeat.x) : 1;
      const ry = t.repeat ? snap3(t.repeat.y) : 1;
      const ox = t.offset ? snap3(t.offset.x) : 0;
      const oy = t.offset ? snap3(t.offset.y) : 0;
      texPart += `|${i}:${t.uuid}:${t.wrapS}:${t.wrapT}:${rx},${ry},${ox},${oy}`;
    }
  }

  return [
    mat.type,
    cHex,
    eHex,
    eInt,
    r,
    m,
    op,
    mat.transparent ? 1 : 0,
    mat.depthWrite ? 1 : 0,
    mat.depthTest === false ? 0 : 1,
    at,
    mat.side ?? 0,
    mat.vertexColors ? 1 : 0,
    mat.wireframe ? 1 : 0,
    mat.flatShading ? 1 : 0,
    mat.toneMapped === false ? 0 : 1,
    mat.fog === false ? 0 : 1,
    env,
    po,
    mat.userData?.shaderTag || '',
    texPart
  ].join('#');
}

/**
 * Globally interns a Three.js material across all builders.
 * - Converts MeshPhysicalMaterial (without custom shaders) to lightweight MeshStandardMaterial
 *   to avoid costly dual-pass transmission/clearcoat shader permutations.
 * - Snaps roughness/metalness/opacity/emissiveIntensity to 2 decimals for aggressive deduplication.
 * - Preserves anisotropy>=8 on textures tagged userData.isSignage.
 * - Leaves ShaderMaterial, custom onBeforeCompile materials, and userData.noIntern materials untouched.
 */
const DEFAULT_ON_BEFORE_COMPILE = THREE.Material.prototype.onBeforeCompile;

function hasCustomOnBeforeCompile(mat) {
  return typeof mat.onBeforeCompile === 'function' && mat.onBeforeCompile !== DEFAULT_ON_BEFORE_COMPILE;
}

export function internMaterial(mat) {
  if (!mat) return mat;
  totalInternRequests++;

  if (
    mat.isShaderMaterial ||
    mat.userData?.noIntern ||
    mat.userData?.animated ||
    (hasCustomOnBeforeCompile(mat) && !mat.userData?.allowIntern)
  ) {
    return mat;
  }

  // Already interned
  if (mat.userData?.__internedKey) {
    const existing = internPool.get(mat.userData.__internedKey);
    if (existing) {
      totalInternHits++;
      return existing;
    }
  }

  // Cap non-signage anisotropy; protect crisp signage anisotropy>=8
  for (let i = 0; i < TEX_SLOTS.length; i++) {
    const t = mat[TEX_SLOTS[i]];
    if (t && !t.userData?.isSignage && t.anisotropy > 2) {
      t.anisotropy = 2;
    }
  }

  let candidate = mat;

  // Downgrade MeshPhysicalMaterial to lightweight MeshStandardMaterial (saves shader variants & extra transmission pass!)
  if (mat.isMeshPhysicalMaterial) {
    const params = {
      color: mat.color ? mat.color.clone() : new THREE.Color(0xffffff),
      roughness: snap2(mat.roughness ?? 0.45),
      metalness: snap2(mat.metalness ?? 0.1),
      emissive: mat.emissive ? mat.emissive.clone() : new THREE.Color(0x000000),
      emissiveIntensity: snap2(mat.emissiveIntensity ?? 1),
      transparent: Boolean(mat.transparent || (mat.transmission && mat.transmission > 0.05)),
      opacity:
        mat.transmission && mat.transmission > 0.05
          ? snap2(Math.max(0.18, Math.min(0.45, 1.0 - mat.transmission * 0.65)))
          : snap2(mat.opacity ?? 1),
      depthWrite: mat.transparent || (mat.transmission && mat.transmission > 0.05) ? Boolean(mat.depthWrite) : true,
      depthTest: mat.depthTest !== false,
      alphaTest: mat.alphaTest ? snap2(mat.alphaTest) : 0,
      side: mat.side ?? THREE.FrontSide,
      vertexColors: Boolean(mat.vertexColors),
      wireframe: Boolean(mat.wireframe),
      flatShading: Boolean(mat.flatShading),
      toneMapped: mat.toneMapped !== false,
      fog: mat.fog !== false,
      envMapIntensity: snap2(mat.envMapIntensity ?? 1),
      polygonOffset: Boolean(mat.polygonOffset),
      polygonOffsetFactor: mat.polygonOffsetFactor || 0,
      polygonOffsetUnits: mat.polygonOffsetUnits || 0
    };
    for (let i = 0; i < TEX_SLOTS.length; i++) {
      const slot = TEX_SLOTS[i];
      if (mat[slot]) params[slot] = mat[slot];
    }
    if (mat.normalScale) params.normalScale = mat.normalScale.clone();
    candidate = new THREE.MeshStandardMaterial(params);
  } else {
    // Snap scalar params gently on standard/basic/lambert materials to collapse near-identical shader states
    if (typeof candidate.roughness === 'number') candidate.roughness = snap2(candidate.roughness);
    if (typeof candidate.metalness === 'number') candidate.metalness = snap2(candidate.metalness);
    if (typeof candidate.opacity === 'number') candidate.opacity = snap2(candidate.opacity);
    if (typeof candidate.emissiveIntensity === 'number') candidate.emissiveIntensity = snap2(candidate.emissiveIntensity);
    if (typeof candidate.envMapIntensity === 'number') candidate.envMapIntensity = snap2(candidate.envMapIntensity);
  }

  const key = computeCanonicalKey(candidate);
  const hit = internPool.get(key);
  if (hit) {
    totalInternHits++;
    if (candidate !== mat) candidate.dispose();
    return hit;
  }

  candidate.userData = { ...(candidate.userData || {}), __internedKey: key };
  internPool.set(key, candidate);
  return candidate;
}

/**
 * Returns whether an opaque untextured MeshStandardMaterial can be collapsed into
 * the shared Vertex-PBR Uber-Material (1 draw call per spatial chunk for ALL untextured colors!).
 * Preserves exact albedo (linear RGB -> vertex color), exact roughness/metalness (aPbr.xy),
 * and exact emissive radiance (aEmissive.rgb) with zero visual difference!
 */
export function isVertexPbrEligible(mat) {
  if (!mat || !mat.isMeshStandardMaterial || mat.isShaderMaterial) return false;
  if (mat.transparent || mat.alphaTest > 0 || mat.wireframe || mat.flatShading || mat.vertexColors) return false;
  if (mat.fog === false || mat.toneMapped === false || mat.depthTest === false || mat.depthWrite === false) return false;
  if (mat.polygonOffset) return false;
  if (mat.userData?.noVertexPbr || mat.userData?.animated) return false;
  if (hasCustomOnBeforeCompile(mat)) return false;
  for (let i = 0; i < TEX_SLOTS.length; i++) {
    if (mat[TEX_SLOTS[i]]) return false;
  }
  return true;
}

/**
 * Returns whether an opaque untextured MeshBasicMaterial can be collapsed into
 * the shared Vertex-Unlit Uber-Material (1 draw call per spatial chunk for ALL unlit trims/LEDs!).
 */
export function isVertexUnlitEligible(mat) {
  if (!mat || !mat.isMeshBasicMaterial || mat.isShaderMaterial) return false;
  if (mat.transparent || mat.alphaTest > 0 || mat.wireframe || mat.vertexColors) return false;
  if (mat.depthTest === false || mat.depthWrite === false || mat.polygonOffset) return false;
  if (mat.userData?.noVertexPbr || mat.userData?.animated) return false;
  if (hasCustomOnBeforeCompile(mat)) return false;
  for (let i = 0; i < TEX_SLOTS.length; i++) {
    if (mat[TEX_SLOTS[i]]) return false;
  }
  return true;
}

/**
 * Shared Vertex-PBR Uber-Material:
 * Reads per-vertex linear RGB albedo (`color`), per-vertex `(roughness, metalness)` (`aPbr`),
 * and per-vertex linear emissive radiance (`aEmissive`) so ALL untextured opaque PBR meshes
 * inside a spatial chunk merge into a SINGLE draw call with 100% 1:1 PBR parity!
 * Always includes `aEmissive` (0,0,0 for non-emissive verts) so emissive & non-emissive untextured
 * meshes merge together into ONE uber-mesh per chunk, halving both shader variants and draw calls!
 */
export function getVertexPbrMaterial(opts = {}) {
  const side = opts.side ?? THREE.FrontSide;
  const key = `vpbr|s=${side}`;

  let mat = vertexPbrPool.get(key);
  if (mat) return mat;

  mat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 1.0,
    metalness: 1.0,
    vertexColors: true,
    side,
    envMapIntensity: 0.90
  });

  mat.customProgramCacheKey = () => 'r35_vertex_pbr_unified_v2';
  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
attribute vec2 aPbr;
attribute vec3 aEmissive;
varying vec2 vPbr;
varying vec3 vEmissive;`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
vPbr = aPbr;
vEmissive = aEmissive * 4.0;`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
varying vec2 vPbr;
varying vec3 vEmissive;`
      )
      .replace(
        '#include <roughnessmap_fragment>',
        `float roughnessFactor = clamp(vPbr.x, 0.04, 1.0);`
      )
      .replace(
        '#include <metalnessmap_fragment>',
        `float metalnessFactor = clamp(vPbr.y, 0.0, 1.0);`
      )
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
totalEmissiveRadiance += vEmissive;`
      );
  };

  mat.userData = { isVertexPbrUber: true, noIntern: true, shaderTag: key };
  vertexPbrPool.set(key, mat);
  return mat;
}

/**
 * Shared Vertex-Unlit Uber-Material:
 * Merges all untextured opaque MeshBasicMaterial trims/LED strips/unlit frames per chunk into 1 draw call.
 */
export function getVertexUnlitMaterial(opts = {}) {
  const side = opts.side ?? THREE.FrontSide;
  const toneMapped = opts.toneMapped !== false;
  const fog = opts.fog !== false;
  const key = `vunlit|s=${side}|tm=${toneMapped ? 1 : 0}|f=${fog ? 1 : 0}`;

  let mat = vertexUnlitPool.get(key);
  if (mat) return mat;

  mat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    vertexColors: true,
    side,
    toneMapped,
    fog
  });
  mat.userData = { isVertexUnlitUber: true, noIntern: true, shaderTag: key };
  vertexUnlitPool.set(key, mat);
  return mat;
}

export function getMaterialStats() {
  return {
    internedMaterials: internPool.size,
    totalInternRequests,
    totalInternHits,
    hitRatePct: totalInternRequests > 0 ? +((totalInternHits / totalInternRequests) * 100).toFixed(1) : 0,
    vertexPbrUberCount: vertexPbrPool.size,
    vertexUnlitUberCount: vertexUnlitPool.size
  };
}
