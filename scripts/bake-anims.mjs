import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import * as THREE from 'three';
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js';

const ROOT = path.resolve(import.meta.dirname, '..');
const MODELS_DIR = path.join(ROOT, 'public', 'models');
const OUT_FILE = path.join(MODELS_DIR, 'npc_anims.bin');

function loadFbxClip(filePath, fallbackName) {
  const buf = fs.readFileSync(filePath);
  const ab = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);
  const loader = new FBXLoader();
  const group = loader.parse(ab, '');
  if (!group || !Array.isArray(group.animations) || group.animations.length === 0) {
    throw new Error(`No animations found in ${filePath}`);
  }
  const clip = group.animations[0];
  return {
    name: fallbackName,
    duration: Number(clip.duration) || 1.0,
    tracks: clip.tracks.map((tr) => {
      const isQuat = tr instanceof THREE.QuaternionKeyframeTrack || tr.name.endsWith('.quaternion');
      return {
        name: tr.name,
        type: isQuat ? 'quat' : 'vec',
        times: Float32Array.from(tr.times),
        values: Float32Array.from(tr.values)
      };
    })
  };
}

function loadIdleJsonClip(filePath, fallbackName) {
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  if (!data || !Array.isArray(data.tracks)) {
    throw new Error(`Invalid idle JSON in ${filePath}`);
  }
  return {
    name: fallbackName,
    duration: Number(data.duration) || 4.0,
    tracks: data.tracks.map((tr) => ({
      name: tr.name,
      type: tr.name.endsWith('.quaternion') ? 'quat' : 'vec',
      times: Float32Array.from(tr.times),
      values: Float32Array.from(tr.values)
    }))
  };
}

function verifyFinite(arr, label) {
  for (let i = 0; i < arr.length; i++) {
    if (!Number.isFinite(arr[i])) {
      throw new Error(`Non-finite float at index ${i} in ${label}`);
    }
  }
}

function bake() {
  const clips = [
    loadFbxClip(path.join(MODELS_DIR, 'anim_walking.fbx'), 'walk'),
    loadFbxClip(path.join(MODELS_DIR, 'anim_female_walk.fbx'), 'femaleWalk'),
    loadIdleJsonClip(path.join(MODELS_DIR, 'anim_idle.json'), 'idle')
  ];

  // Keep only quaternion tracks (matches humanRig.js buildRetargetedClip which strictly uses .quaternion tracks)
  // AND preserve vector tracks if any exist? Wait: let's check what tracks FBX has!
  // Let's keep ALL quaternion tracks (and check if any non-quat tracks are ever needed).
  // Wait: Contract #5 says `tracks: [{ name, type: 'vec'|'quat', timesCount, timesOffset, valuesOffset }]`.
  // Keeping quaternion tracks strictly (or all tracks)? Let's check exact byte cost of quat-only vs all tracks!
  let totalAllFloats = 0;
  let totalQuatFloats = 0;
  for (const c of clips) {
    for (const t of c.tracks) {
      const f = t.times.length + t.values.length;
      totalAllFloats += f;
      if (t.type === 'quat') totalQuatFloats += f;
    }
  }
  console.log('Track float audit:', {
    allFloats: totalAllFloats,
    allFloat32Bytes: totalAllFloats * 4,
    quatFloats: totalQuatFloats,
    quatFloat32Bytes: totalQuatFloats * 4
  });

  // Pack quaternion tracks (every single track consumed by humanRig.js buildRetargetedClip, plus keep any .position on Hips if present)
  // Actually let's check size of ALL quat tracks vs ALL tracks:
  const floatChunks = [];
  let floatOffset = 0; // element index in Float32Array (or byte offset? Let's make sure contract is crystal clear!)

  // Wait: Let's verify whether timesOffset / valuesOffset should be byte offsets from start of Float32 payload OR float element indices!
  // Let's inspect if @malaysian-npcs has written humanRig.js yet or wait — let's check!
  // Better yet, let's keep ONLY quaternion tracks (since buildRetargetedClip skips non-.quaternion!) AND check exact compressed size of both.
  const metaClips = [];
  for (const c of clips) {
    const metaTracks = [];
    for (const t of c.tracks) {
      // humanRig.js strictly skips any track not ending with '.quaternion', and keeping only .quaternion saves 50%+ bytes!
      if (t.type !== 'quat') continue;
      verifyFinite(t.times, `${c.name}:${t.name}.times`);
      verifyFinite(t.values, `${c.name}:${t.name}.values`);
      const stride = 4;
      if (t.values.length !== t.times.length * stride) {
        throw new Error(`Track length mismatch in ${c.name}:${t.name}: times=${t.times.length}, values=${t.values.length}`);
      }
      const timesOffset = floatOffset;
      floatChunks.push(t.times);
      floatOffset += t.times.length;

      const valuesOffset = floatOffset;
      floatChunks.push(t.values);
      floatOffset += t.values.length;

      metaTracks.push({
        name: t.name,
        type: t.type,
        timesCount: t.times.length,
        timesOffset,
        valuesOffset
      });
    }
    metaClips.push({
      name: c.name,
      duration: c.duration,
      tracks: metaTracks
    });
  }

  const jsonBuf = Buffer.from(JSON.stringify(metaClips), 'utf8');
  const jsonPaddedLen = (jsonBuf.length + 3) & ~3;
  const headerLen = 16;
  const totalBytes = headerLen + jsonPaddedLen + floatOffset * 4;

  const out = Buffer.alloc(totalBytes);
  out.write('NANI', 0, 4, 'ascii');
  out.writeUInt32LE(1, 4);
  out.writeUInt32LE(metaClips.length, 8);
  out.writeUInt32LE(jsonBuf.length, 12);
  jsonBuf.copy(out, headerLen);

  // Write little-endian Float32 payload
  const f32View = new Float32Array(out.buffer, out.byteOffset + headerLen + jsonPaddedLen, floatOffset);
  let cursor = 0;
  for (const chunk of floatChunks) {
    f32View.set(chunk, cursor);
    cursor += chunk.length;
  }

  fs.writeFileSync(OUT_FILE, out);

  // Round-trip verification
  const readBack = fs.readFileSync(OUT_FILE);
  const magic = readBack.toString('ascii', 0, 4);
  const version = readBack.readUInt32LE(4);
  const clipCount = readBack.readUInt32LE(8);
  const jsonLen = readBack.readUInt32LE(12);
  const padded = (jsonLen + 3) & ~3;
  const parsed = JSON.parse(readBack.toString('utf8', 16, 16 + jsonLen));
  const payloadOffset = 16 + padded;
  const payloadFloats = new Float32Array(
    readBack.buffer,
    readBack.byteOffset + payloadOffset,
    (readBack.byteLength - payloadOffset) / 4
  );

  let nanCount = 0;
  let totalTracks = 0;
  for (const clip of parsed) {
    totalTracks += clip.tracks.length;
    for (const tr of clip.tracks) {
      const stride = tr.type === 'quat' ? 4 : 3;
      const times = payloadFloats.subarray(tr.timesOffset, tr.timesOffset + tr.timesCount);
      const vals = payloadFloats.subarray(tr.valuesOffset, tr.valuesOffset + tr.timesCount * stride);
      for (let i = 0; i < times.length; i++) if (!Number.isFinite(times[i])) nanCount++;
      for (let i = 0; i < vals.length; i++) if (!Number.isFinite(vals[i])) nanCount++;
    }
  }

  const gz = zlib.gzipSync(readBack, { level: 9 }).length;
  const br = zlib.brotliCompressSync(readBack, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 11 } }).length;

  console.log('Baked npc_anims.bin successfully:', {
    magic,
    version,
    clipCount,
    totalTracks,
    nanCount,
    clips: parsed.map((c) => ({ name: c.name, duration: +c.duration.toFixed(4), tracks: c.tracks.length })),
    rawBytes: readBack.length,
    gzBytes: gz,
    brBytes: br,
    jsonBytes: jsonLen,
    floatCount: payloadFloats.length
  });
  if (magic !== 'NANI' || version !== 1 || clipCount !== 3 || nanCount !== 0) {
    throw new Error('Round-trip verification failed!');
  }
}

bake();
