// Thin backward-compatible wrapper delegating to the Round-35 Unified Indexed Chunk Compiler
// (zero toNonIndexed() inflation, global material interning, Vertex-PBR uber-batching!).

import { compileStaticBatch } from '../engine/chunkCompiler.js';

export function collapseStaticMeshes(root, excludeObjects = [], opts = {}) {
  return compileStaticBatch(root, {
    excludeObjects,
    enableVertexPbr: opts.enableVertexPbr !== false,
    freezeMatrices: opts.freezeMatrices !== false,
    pruneEmptyGroups: opts.pruneEmptyGroups !== false,
    ignoreVisibility: Boolean(opts.ignoreVisibility)
  });
}
