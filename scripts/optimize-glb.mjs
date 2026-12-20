import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const ROOT = path.resolve(import.meta.dirname, '..');
const CLAIRE_PATH = path.join(ROOT, 'public', 'models', 'npc_claire.glb');

function readGlb(filePath) {
  const buf = fs.readFileSync(filePath);
  if (buf.toString('ascii', 0, 4) !== 'glTF') throw new Error('Not a GLB file');
  const version = buf.readUInt32LE(4);
  const jsonLen = buf.readUInt32LE(12);
  const jsonType = buf.readUInt32LE(16);
  if (jsonType !== 0x4e4f534a) throw new Error('Missing JSON chunk');
  const gltf = JSON.parse(buf.toString('utf8', 20, 20 + jsonLen).trim());
  const binHeaderOff = 20 + jsonLen;
  const binLen = buf.readUInt32LE(binHeaderOff);
  const binType = buf.readUInt32LE(binHeaderOff + 4);
  if (binType !== 0x004e4942) throw new Error('Missing BIN chunk');
  const bin = buf.subarray(binHeaderOff + 8, binHeaderOff + 8 + binLen);
  return { version, gltf, bin, rawSize: buf.length };
}

function writeGlb(gltf, binBuf) {
  const jsonRaw = Buffer.from(JSON.stringify(gltf), 'utf8');
  const jsonPad = (4 - (jsonRaw.length % 4)) % 4;
  const jsonChunk = Buffer.concat([jsonRaw, Buffer.alloc(jsonPad, 0x20)]);

  const binPad = (4 - (binBuf.length % 4)) % 4;
  const binChunk = Buffer.concat([binBuf, Buffer.alloc(binPad, 0x00)]);

  const totalLen = 12 + 8 + jsonChunk.length + 8 + binChunk.length;
  const out = Buffer.alloc(totalLen);
  out.write('glTF', 0, 4, 'ascii');
  out.writeUInt32LE(2, 4);
  out.writeUInt32LE(totalLen, 8);

  out.writeUInt32LE(jsonChunk.length, 12);
  out.writeUInt32LE(0x4e4f534a, 16);
  jsonChunk.copy(out, 20);

  const binOff = 20 + jsonChunk.length;
  out.writeUInt32LE(binChunk.length, binOff);
  out.writeUInt32LE(0x004e4942, binOff + 4);
  binChunk.copy(out, binOff + 8);
  return out;
}

function optimizeClaireGlb(filePath) {
  const { gltf, bin, rawSize } = readGlb(filePath);
  const oldGz = zlib.gzipSync(fs.readFileSync(filePath), { level: 9 }).length;
  const oldBr = zlib.brotliCompressSync(fs.readFileSync(filePath), { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 11 } }).length;

  // 1. Prune unused facial morph targets (268 ARKit/viseme morph targets = 2.00 MB raw!)
  //    humanRig.js never accesses morphTargetInfluences; pruning preserves 100% bind pose, UVs, joints, weights, materials!
  let removedTargets = 0;
  for (const mesh of gltf.meshes || []) {
    if (mesh.weights) delete mesh.weights;
    if (mesh.extras && mesh.extras.targetNames) {
      delete mesh.extras.targetNames;
      if (Object.keys(mesh.extras).length === 0) delete mesh.extras;
    }
    for (const prim of mesh.primitives || []) {
      if (Array.isArray(prim.targets)) {
        removedTargets += prim.targets.length;
        delete prim.targets;
      }
    }
  }
  for (const node of gltf.nodes || []) {
    if (node.weights) delete node.weights;
  }

  // 2. Collect all reachable accessors & bufferViews
  const usedAccessors = new Set();
  for (const mesh of gltf.meshes || []) {
    for (const prim of mesh.primitives || []) {
      if (prim.indices !== undefined) usedAccessors.add(prim.indices);
      for (const accIdx of Object.values(prim.attributes || {})) usedAccessors.add(accIdx);
    }
  }
  for (const skin of gltf.skins || []) {
    if (skin.inverseBindMatrices !== undefined) usedAccessors.add(skin.inverseBindMatrices);
  }
  for (const anim of gltf.animations || []) {
    for (const samp of anim.samplers || []) {
      if (samp.input !== undefined) usedAccessors.add(samp.input);
      if (samp.output !== undefined) usedAccessors.add(samp.output);
    }
  }

  const usedBufferViews = new Set();
  for (const accIdx of usedAccessors) {
    const acc = gltf.accessors[accIdx];
    if (acc.bufferView !== undefined) usedBufferViews.add(acc.bufferView);
    if (acc.sparse?.indices?.bufferView !== undefined) usedBufferViews.add(acc.sparse.indices.bufferView);
    if (acc.sparse?.values?.bufferView !== undefined) usedBufferViews.add(acc.sparse.values.bufferView);
  }
  for (const img of gltf.images || []) {
    if (img.bufferView !== undefined) usedBufferViews.add(img.bufferView);
  }

  // 3. Rebuild compact bufferViews (deduplicating identical binary slices too) & remap accessors/images
  const newBufferViews = [];
  const bvRemap = new Map();
  const contentDedup = new Map(); // sha/key -> newBvIdx (for identical images/buffers!)
  const binChunks = [];
  let byteCursor = 0;

  const sortedUsedBvs = [...usedBufferViews].sort((a, b) => a - b);
  for (const oldBvIdx of sortedUsedBvs) {
    const oldBv = gltf.bufferViews[oldBvIdx];
    const start = oldBv.byteOffset || 0;
    const len = oldBv.byteLength;
    const slice = bin.subarray(start, start + len);

    // Only dedup when byteStride & target match
    const dedupKey = `${oldBv.target || 0}|${oldBv.byteStride || 0}|${len}|${slice.toString('base64')}`;
    if (contentDedup.has(dedupKey)) {
      bvRemap.set(oldBvIdx, contentDedup.get(dedupKey));
      continue;
    }

    // 4-byte align every bufferView
    const pad = (4 - (byteCursor % 4)) % 4;
    if (pad > 0) {
      binChunks.push(Buffer.alloc(pad, 0));
      byteCursor += pad;
    }

    const newBv = {
      buffer: 0,
      byteOffset: byteCursor,
      byteLength: len
    };
    if (oldBv.byteStride !== undefined) newBv.byteStride = oldBv.byteStride;
    if (oldBv.target !== undefined) newBv.target = oldBv.target;

    const newIdx = newBufferViews.length;
    newBufferViews.push(newBv);
    bvRemap.set(oldBvIdx, newIdx);
    contentDedup.set(dedupKey, newIdx);

    binChunks.push(Buffer.from(slice));
    byteCursor += len;
  }

  // 4. Rebuild compact accessors & remap all references
  const newAccessors = [];
  const accRemap = new Map();
  const sortedUsedAccs = [...usedAccessors].sort((a, b) => a - b);
  for (const oldAccIdx of sortedUsedAccs) {
    const acc = structuredClone(gltf.accessors[oldAccIdx]);
    if (acc.bufferView !== undefined) acc.bufferView = bvRemap.get(acc.bufferView);
    if (acc.sparse?.indices?.bufferView !== undefined) acc.sparse.indices.bufferView = bvRemap.get(acc.sparse.indices.bufferView);
    if (acc.sparse?.values?.bufferView !== undefined) acc.sparse.values.bufferView = bvRemap.get(acc.sparse.values.bufferView);
    accRemap.set(oldAccIdx, newAccessors.length);
    newAccessors.push(acc);
  }

  for (const mesh of gltf.meshes || []) {
    for (const prim of mesh.primitives || []) {
      if (prim.indices !== undefined) prim.indices = accRemap.get(prim.indices);
      for (const k of Object.keys(prim.attributes || {})) {
        prim.attributes[k] = accRemap.get(prim.attributes[k]);
      }
    }
  }
  for (const skin of gltf.skins || []) {
    if (skin.inverseBindMatrices !== undefined) skin.inverseBindMatrices = accRemap.get(skin.inverseBindMatrices);
  }
  for (const anim of gltf.animations || []) {
    for (const samp of anim.samplers || []) {
      if (samp.input !== undefined) samp.input = accRemap.get(samp.input);
      if (samp.output !== undefined) samp.output = accRemap.get(samp.output);
    }
  }
  for (const img of gltf.images || []) {
    if (img.bufferView !== undefined) img.bufferView = bvRemap.get(img.bufferView);
  }

  const newBin = Buffer.concat(binChunks);
  gltf.buffers = [{ byteLength: newBin.length }];
  gltf.bufferViews = newBufferViews;
  gltf.accessors = newAccessors;

  const outBuf = writeGlb(gltf, newBin);
  const newGz = zlib.gzipSync(outBuf, { level: 9 }).length;
  const newBr = zlib.brotliCompressSync(outBuf, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 11 } }).length;

  // Write optimized GLB
  fs.writeFileSync(filePath, outBuf);

  // Verify round-trip GLB integrity + mesh/skin/image counts
  const check = readGlb(filePath);
  let verts = 0, tris = 0;
  for (const m of check.gltf.meshes) {
    for (const p of m.primitives) {
      verts += check.gltf.accessors[p.attributes.POSITION].count;
      tris += Math.floor(check.gltf.accessors[p.indices].count / 3);
      for (const k of ['POSITION', 'NORMAL', 'TEXCOORD_0', 'JOINTS_0', 'WEIGHTS_0']) {
        if (p.attributes[k] === undefined) throw new Error(`Missing attribute ${k} on ${m.name}`);
      }
    }
  }

  console.log('Optimized npc_claire.glb:', {
    removedMorphTargets: removedTargets,
    accessors: `${sortedUsedAccs.length} (compact)`,
    bufferViews: `${newBufferViews.length} (deduped from ${sortedUsedBvs.length})`,
    meshes: check.gltf.meshes.length,
    skins: check.gltf.skins?.length || 0,
    materials: check.gltf.materials?.length || 0,
    images: check.gltf.images?.length || 0,
    verts,
    tris,
    beforeRaw: rawSize,
    afterRaw: outBuf.length,
    savedRawPct: +(((rawSize - outBuf.length) / rawSize) * 100).toFixed(1),
    beforeGz: oldGz,
    afterGz: newGz,
    beforeBr: oldBr,
    afterBr: newBr
  });
}

optimizeClaireGlb(CLAIRE_PATH);
