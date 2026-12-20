// Round-31 Phase 3: 360°-Cohesive MRT Pintu B Skywalk Link Bridge (GF 1 Utama E NW Link Corridor)
// Anchored inside GF 1UE's real solid NW Link Corridor: x ∈ [-182.26, -169.80], z ∈ [-19.35, -13.60]
// (strictly North of GF FlowRider void zMin = -11.0 -> 2.60m wide open FlowRider North overlook walkway,
//  ZERO mid-concourse booth -> TR-01 & ROAM-02 100% clear, ZERO floating cells, ZERO 1-sided backfaces!).
// True 360° looping walkthrough:
//   - Wide-open East entry at x = -169.80 (5.4m wide) leading straight from open GF 1UE concourse
//   - Open South-West T-junction doorway at x = -182.05..-180.35, z = -13.60 (following hanging '←' sign!)
//     exiting cleanly onto the sunlit FlowRider North overlook promenade!
// Verified unobstructed POV-03 camera: { floor: 1, x: -170.90, z: -16.25, yaw: 1.5708, pitch: 0.01 }

import { fitFillText } from '../../graphics/textFit.js';
import { internMaterial } from '../../engine/materialRegistry.js';
import { scaleDimsForTier } from '../../engine/textureEngine.js';

function createHiResTex(THREE, w, h, drawFn, { repeatX = 1, repeatY = 1, srgb = true, isSignage = false } = {}) {
  if (typeof document === 'undefined') return null;
  const [rw, rh] = scaleDimsForTier(w, h, { isSignage });
  const canvas = document.createElement('canvas');
  canvas.width = rw;
  canvas.height = rh;
  const g = canvas.getContext('2d', { willReadFrequently: true });
  if (rw !== w || rh !== h) {
    g.save();
    g.scale(rw / w, rh / h);
    drawFn(g, w, h);
    g.restore();
  } else {
    drawFn(g, w, h);
  }
  const tex = new THREE.CanvasTexture(canvas);
  if (srgb && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
  if (isSignage) {
    tex.userData = { ...(tex.userData || {}), isSignage: true };
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.anisotropy = 8;
  } else {
    tex.anisotropy = 2;
    if (repeatX !== 1 || repeatY !== 1) {
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(repeatX, repeatY);
    } else {
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
    }
  }
  tex.needsUpdate = true;
  return tex;
}

function drawRoundedRect(g, x, y, w, h, r) {
  const rr = Math.min(r, w * 0.5, h * 0.5);
  g.beginPath();
  g.moveTo(x + rr, y);
  g.lineTo(x + w - rr, y);
  g.quadraticCurveTo(x + w, y, x + w, y + rr);
  g.lineTo(x + w, y + h - rr);
  g.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
  g.lineTo(x + rr, y + h);
  g.quadraticCurveTo(x, y + h, x, y + h - rr);
  g.lineTo(x, y + rr);
  g.quadraticCurveTo(x, y, x + rr, y);
  g.closePath();
}

// Lightweight static BufferGeometry merger for floor AO strips (keeps noMerge count <= 2!)
function mergeSimplePlaneGeos(THREE, entries) {
  let totalVerts = 0;
  let totalIdx = 0;
  const baked = [];
  const tmpMat = new THREE.Matrix4();
  const tmpQuat = new THREE.Quaternion();
  const tmpPos = new THREE.Vector3();
  const tmpScale = new THREE.Vector3(1, 1, 1);
  const tmpEuler = new THREE.Euler();

  for (const e of entries) {
    const g = new THREE.PlaneGeometry(e.w, e.l);
    tmpEuler.set(-Math.PI / 2, 0, e.rz || 0, 'XYZ');
    tmpQuat.setFromEuler(tmpEuler);
    tmpPos.set(e.x, e.y, e.z);
    tmpMat.compose(tmpPos, tmpQuat, tmpScale);
    g.applyMatrix4(tmpMat);
    baked.push(g);
    totalVerts += g.attributes.position.count;
    totalIdx += g.index ? g.index.count : g.attributes.position.count;
  }

  const posArr = new Float32Array(totalVerts * 3);
  const normArr = new Float32Array(totalVerts * 3);
  const uvArr = new Float32Array(totalVerts * 2);
  const idxArr = new Uint16Array(totalIdx);

  let vOff = 0;
  let iOff = 0;
  for (const g of baked) {
    const p = g.attributes.position;
    const n = g.attributes.normal;
    const u = g.attributes.uv;
    posArr.set(p.array, vOff * 3);
    normArr.set(n.array, vOff * 3);
    uvArr.set(u.array, vOff * 2);
    if (g.index) {
      const ia = g.index.array;
      for (let k = 0; k < ia.length; k++) idxArr[iOff + k] = ia[k] + vOff;
      iOff += ia.length;
    } else {
      for (let k = 0; k < p.count; k++) idxArr[iOff + k] = vOff + k;
      iOff += p.count;
    }
    vOff += p.count;
    g.dispose();
  }

  const merged = new THREE.BufferGeometry();
  merged.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
  merged.setAttribute('normal', new THREE.BufferAttribute(normArr, 3));
  merged.setAttribute('uv', new THREE.BufferAttribute(uvArr, 2));
  merged.setIndex(new THREE.BufferAttribute(idxArr, 1));
  merged.computeBoundingSphere();
  return merged;
}

// ============================================================================
// PROCEDURAL PBR & PHOTOREALISTIC CANVAS2D TEXTURE FACTORIES
// ============================================================================

function makeCharcoalGraniteTexture(THREE) {
  return createHiResTex(THREE, 512, 512, (g, _pw, _ph) => {
    const w = 1024;
    const h = 1024;
    g.save();
    g.scale(0.5, 0.5);
    const base = g.createLinearGradient(0, 0, w, 0);
    base.addColorStop(0.0, '#1f2226');
    base.addColorStop(0.18, '#2d3036');
    base.addColorStop(0.50, '#383b42');
    base.addColorStop(0.82, '#2d3036');
    base.addColorStop(1.0, '#1f2226');
    g.fillStyle = base;
    g.fillRect(0, 0, w, h);

    const bounce = g.createLinearGradient(0, 0, 0, h);
    bounce.addColorStop(0.0, 'rgba(232, 218, 196, 0.14)');
    bounce.addColorStop(0.45, 'rgba(182, 190, 200, 0.05)');
    bounce.addColorStop(1.0, 'rgba(12, 14, 18, 0.16)');
    g.fillStyle = bounce;
    g.fillRect(0, 0, w, h);

    const cols = 6;
    const rows = 7;
    const tw = w / cols;
    const th = h / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const hash = ((r * 37 + c * 73 + r * c * 19) % 17) - 8;
        const delta = hash * 1.1;
        g.fillStyle = delta >= 0 ? `rgba(255,255,255,${(delta * 0.004).toFixed(3)})` : `rgba(0,0,0,${(-delta * 0.005).toFixed(3)})`;
        g.fillRect(c * tw + 2, r * th + 2, tw - 4, th - 4);
      }
    }

    let seed = 1337;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < 6500; i++) {
      const px = rand() * w;
      const py = rand() * h;
      const sz = 1 + rand() * 2.1;
      const tone = rand();
      g.fillStyle =
        tone > 0.68
          ? `rgba(205, 214, 224, ${(0.045 + rand() * 0.075).toFixed(3)})`
          : tone < 0.35
            ? `rgba(10, 12, 16, ${(0.12 + rand() * 0.14).toFixed(3)})`
            : `rgba(115, 120, 128, ${(0.055 + rand() * 0.065).toFixed(3)})`;
      g.fillRect(px, py, sz, sz);
    }

    const leftGlow = g.createLinearGradient(0, 0, w * 0.22, 0);
    leftGlow.addColorStop(0.0, 'rgba(188, 224, 214, 0.16)');
    leftGlow.addColorStop(1.0, 'rgba(188, 224, 214, 0.0)');
    g.fillStyle = leftGlow;
    g.fillRect(0, 0, w * 0.22, h);

    const rightGlow = g.createLinearGradient(w, 0, w * 0.78, 0);
    rightGlow.addColorStop(0.0, 'rgba(188, 224, 214, 0.14)');
    rightGlow.addColorStop(1.0, 'rgba(188, 224, 214, 0.0)');
    g.fillStyle = rightGlow;
    g.fillRect(w * 0.78, 0, w * 0.22, h);

    g.strokeStyle = 'rgba(12, 14, 18, 0.72)';
    g.lineWidth = 3;
    for (let c = 0; c <= cols; c++) {
      const x = Math.round(c * tw);
      g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke();
    }
    for (let r = 0; r <= rows; r++) {
      const y = Math.round(r * th);
      g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke();
    }
    g.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    g.lineWidth = 1;
    for (let r = 0; r < rows; r++) {
      const y = Math.round(r * th) + 2;
      g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke();
    }
    g.restore();
  });
}

function makeWarmCreamBridgeTileTexture(THREE) {
  return createHiResTex(THREE, 512, 512, (g, _pw, _ph) => {
    const w = 1024;
    const h = 1024;
    g.save();
    g.scale(0.5, 0.5);
    const bg = g.createLinearGradient(0, 0, w, 0);
    bg.addColorStop(0.0, '#c8baa2');
    bg.addColorStop(0.20, '#d5c8b2');
    bg.addColorStop(0.58, '#dfd3be');
    bg.addColorStop(0.84, '#e4d9c6');
    bg.addColorStop(1.0, '#d3c6b0');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    const depthGrad = g.createLinearGradient(0, 0, 0, h);
    depthGrad.addColorStop(0.0, 'rgba(248, 234, 210, 0.16)');
    depthGrad.addColorStop(0.55, 'rgba(226, 212, 188, 0.04)');
    depthGrad.addColorStop(1.0, 'rgba(72, 60, 46, 0.16)');
    g.fillStyle = depthGrad;
    g.fillRect(0, 0, w, h);

    const cols = 8;
    const rows = 11;
    const tw = w / cols;
    const th = h / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const hash = ((r * 53 + c * 29 + r * c * 11) % 13) - 6;
        g.fillStyle = hash > 0 ? `rgba(255,250,238,${(hash * 0.008).toFixed(3)})` : `rgba(88,72,52,${(-hash * 0.007).toFixed(3)})`;
        g.fillRect(c * tw + 2, r * th + 2, tw - 4, th - 4);
      }
    }

    let seed = 4201;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < 3600; i++) {
      g.fillStyle = rand() > 0.5 ? 'rgba(255, 248, 232, 0.11)' : 'rgba(104, 88, 66, 0.11)';
      g.fillRect(rand() * w, rand() * h, 1.8, 1.8);
    }

    const winSpill = g.createRadialGradient(w * 0.96, h * 0.36, 15, w * 0.88, h * 0.38, w * 0.36);
    winSpill.addColorStop(0.0, 'rgba(246, 250, 255, 0.24)');
    winSpill.addColorStop(0.55, 'rgba(246, 248, 250, 0.08)');
    winSpill.addColorStop(1.0, 'rgba(246, 248, 250, 0.0)');
    g.fillStyle = winSpill;
    g.fillRect(0, 0, w, h);

    g.strokeStyle = 'rgba(108, 94, 76, 0.54)';
    g.lineWidth = 2.6;
    for (let c = 0; c <= cols; c++) {
      const x = Math.round(c * tw);
      g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke();
    }
    for (let r = 0; r <= rows; r++) {
      const y = Math.round(r * th);
      g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke();
    }

    // Authentic 1UE GF threshold cream ceramic tile scattered red / ochre / blue diamond inlays
    const diamondPalette = [
      { fill: '#9f2c2a', hi: '#c94f4b', edge: '#5f1816' }, // terracotta crimson red
      { fill: '#c4862c', hi: '#dfa84e', edge: '#7a4f12' }, // warm ochre gold
      { fill: '#2c5b82', hi: '#4c80ab', edge: '#183652' }  // slate cobalt blue
    ];
    for (let r = 1; r < rows; r++) {
      for (let c = 1; c < cols; c++) {
        const key = (r * 7 + c * 13 + r * c * 3) % 11;
        if (key !== 0 && key !== 4 && key !== 8) continue;
        const pal = diamondPalette[(r * 3 + c * 5) % diamondPalette.length];
        const cx = Math.round(c * tw);
        const cy = Math.round(r * th);
        const dRad = Math.min(tw, th) * 0.145;
        g.save();
        g.translate(cx, cy);
        g.beginPath();
        g.moveTo(0, -dRad);
        g.lineTo(dRad, 0);
        g.lineTo(0, dRad);
        g.lineTo(-dRad, 0);
        g.closePath();
        const dg = g.createLinearGradient(-dRad, -dRad, dRad, dRad);
        dg.addColorStop(0.0, pal.hi);
        dg.addColorStop(0.55, pal.fill);
        dg.addColorStop(1.0, pal.edge);
        g.fillStyle = dg;
        g.fill();
        g.strokeStyle = 'rgba(84, 72, 56, 0.72)';
        g.lineWidth = 2.0;
        g.stroke();
        g.restore();
      }
    }
    g.restore();
  });
}

function makeBeigeTanTactileTexture(THREE) {
  // Real-world 1 Utama MRT covered skywalk uses warm beige/tan tactile tiles (not bright yellow #facc15)
  return createHiResTex(THREE, 256, 512, (g, w, h) => {
    g.fillStyle = '#b9a585';
    g.fillRect(0, 0, w, h);

    g.fillStyle = '#807058';
    g.fillRect(0, 0, 9, h);
    g.fillRect(w - 9, 0, 9, h);

    for (let tile = 0; tile < 2; tile++) {
      const ty = tile * (h * 0.5);
      const th = h * 0.5;

      const pad = g.createLinearGradient(0, ty, w, ty);
      pad.addColorStop(0.0, '#b5a180');
      pad.addColorStop(0.5, '#cbb99a');
      pad.addColorStop(1.0, '#ae9a7a');
      g.fillStyle = pad;
      g.fillRect(9, ty + 6, w - 18, th - 12);

      const barCount = 4;
      const marginX = 22;
      const usableW = w - marginX * 2;
      const pitch = usableW / barCount;
      const barW = pitch * 0.54;

      for (let i = 0; i < barCount; i++) {
        const bx = marginX + i * pitch + (pitch - barW) * 0.5;
        const by = ty + 16;
        const bh = th - 32;

        g.fillStyle = 'rgba(72, 60, 44, 0.58)';
        drawRoundedRect(g, bx + 4, by + 3, barW, bh, 6);
        g.fill();

        const barGrad = g.createLinearGradient(bx, 0, bx + barW, 0);
        barGrad.addColorStop(0.0, '#d4c4a8');
        barGrad.addColorStop(0.32, '#e3d6be');
        barGrad.addColorStop(0.72, '#c3b090');
        barGrad.addColorStop(1.0, '#8d7b60');
        g.fillStyle = barGrad;
        drawRoundedRect(g, bx, by, barW, bh, 6);
        g.fill();

        g.fillStyle = 'rgba(255, 250, 238, 0.52)';
        g.fillRect(bx + 4, by + 5, 4, bh - 10);
      }

      g.fillStyle = 'rgba(70, 58, 42, 0.68)';
      g.fillRect(0, ty, w, 5);
      g.fillStyle = 'rgba(246, 238, 222, 0.36)';
      g.fillRect(0, ty + 5, w, 2);
    }

    let seed = 881;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < 650; i++) {
      g.fillStyle = rand() > 0.5 ? 'rgba(248,242,228,0.14)' : 'rgba(84,70,52,0.14)';
      g.fillRect(rand() * w, rand() * h, 2, 2);
    }
  }, { repeatX: 1, repeatY: 28 });
}

function makeFrostedMintGlassTexture(THREE) {
  return createHiResTex(THREE, 512, 512, (g, w, h) => {
    const bg = g.createRadialGradient(w * 0.52, h * 0.48, w * 0.06, w * 0.5, h * 0.5, w * 0.76);
    bg.addColorStop(0.0, '#d8ece6');
    bg.addColorStop(0.45, '#c6e0d8');
    bg.addColorStop(0.80, '#aecbc3');
    bg.addColorStop(1.0, '#93b2aa');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    const vGrad = g.createLinearGradient(0, 0, 0, h);
    vGrad.addColorStop(0.0, 'rgba(54, 74, 72, 0.30)');
    vGrad.addColorStop(0.12, 'rgba(255, 255, 255, 0.04)');
    vGrad.addColorStop(0.54, 'rgba(236, 252, 246, 0.16)');
    vGrad.addColorStop(0.88, 'rgba(70, 92, 88, 0.16)');
    vGrad.addColorStop(1.0, 'rgba(40, 52, 52, 0.36)');
    g.fillStyle = vGrad;
    g.fillRect(0, 0, w, h);

    const sheen1 = g.createLinearGradient(0, 0, w, h * 0.78);
    sheen1.addColorStop(0.0, 'rgba(255,255,255,0.0)');
    sheen1.addColorStop(0.32, 'rgba(255,255,255,0.0)');
    sheen1.addColorStop(0.44, 'rgba(248,255,252,0.22)');
    sheen1.addColorStop(0.52, 'rgba(255,255,255,0.05)');
    sheen1.addColorStop(0.70, 'rgba(240,252,248,0.14)');
    sheen1.addColorStop(0.82, 'rgba(255,255,255,0.0)');
    sheen1.addColorStop(1.0, 'rgba(255,255,255,0.0)');
    g.fillStyle = sheen1;
    g.fillRect(0, 0, w, h);

    const edgeSheen = g.createLinearGradient(0, 0, w, 0);
    edgeSheen.addColorStop(0.0, 'rgba(52, 72, 68, 0.22)');
    edgeSheen.addColorStop(0.04, 'rgba(240, 255, 250, 0.20)');
    edgeSheen.addColorStop(0.12, 'rgba(255, 255, 255, 0.0)');
    edgeSheen.addColorStop(0.88, 'rgba(255, 255, 255, 0.0)');
    edgeSheen.addColorStop(0.96, 'rgba(240, 255, 250, 0.18)');
    edgeSheen.addColorStop(1.0, 'rgba(52, 72, 68, 0.24)');
    g.fillStyle = edgeSheen;
    g.fillRect(0, 0, w, h);

    let seed = 2049;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < 1600; i++) {
      g.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.07)' : 'rgba(104,132,126,0.06)';
      g.fillRect(rand() * w, rand() * h, 2, 2);
    }

    g.strokeStyle = 'rgba(46, 62, 60, 0.38)';
    g.lineWidth = 6;
    g.strokeRect(3, 3, w - 6, h - 6);
  });
}

function makeReflectiveTintedGlassTexture(THREE) {
  return createHiResTex(THREE, 512, 512, (g, w, h) => {
    const base = g.createLinearGradient(0, 0, w, h);
    base.addColorStop(0.0, '#495a5e');
    base.addColorStop(0.35, '#5d7174');
    base.addColorStop(0.68, '#4d5e62');
    base.addColorStop(1.0, '#3a484c');
    g.fillStyle = base;
    g.fillRect(0, 0, w, h);

    const hallRefl = g.createLinearGradient(0, 0, w, 0);
    hallRefl.addColorStop(0.00, 'rgba(210, 236, 228, 0.28)');
    hallRefl.addColorStop(0.24, 'rgba(225, 245, 238, 0.18)');
    hallRefl.addColorStop(0.46, 'rgba(180, 206, 204, 0.06)');
    hallRefl.addColorStop(0.56, 'rgba(228, 246, 240, 0.24)');
    hallRefl.addColorStop(0.84, 'rgba(200, 226, 220, 0.14)');
    hallRefl.addColorStop(1.00, 'rgba(225, 244, 238, 0.26)');
    g.fillStyle = hallRefl;
    g.fillRect(0, 0, w, h);

    const spec = g.createLinearGradient(0, h * 0.1, w, h * 0.9);
    spec.addColorStop(0.0, 'rgba(255,255,255,0.0)');
    spec.addColorStop(0.38, 'rgba(255,255,255,0.0)');
    spec.addColorStop(0.48, 'rgba(244,254,252,0.22)');
    spec.addColorStop(0.58, 'rgba(255,255,255,0.0)');
    spec.addColorStop(1.0, 'rgba(255,255,255,0.0)');
    g.fillStyle = spec;
    g.fillRect(0, 0, w, h);

    const warmGhost = g.createRadialGradient(w * 0.32, h * 0.44, 14, w * 0.32, h * 0.46, w * 0.34);
    warmGhost.addColorStop(0.0, 'rgba(245, 236, 220, 0.16)');
    warmGhost.addColorStop(1.0, 'rgba(245, 236, 220, 0.0)');
    g.fillStyle = warmGhost;
    g.fillRect(0, 0, w, h);

    g.fillStyle = 'rgba(22, 28, 32, 0.62)';
    g.fillRect(w * 0.5 - 3, 0, 5, h);
    g.fillStyle = 'rgba(225, 236, 240, 0.32)';
    g.fillRect(w * 0.5 + 2, 0, 2, h);

    const ao = g.createLinearGradient(0, 0, 0, h);
    ao.addColorStop(0.0, 'rgba(18, 24, 28, 0.30)');
    ao.addColorStop(0.14, 'rgba(0, 0, 0, 0.0)');
    ao.addColorStop(0.86, 'rgba(0, 0, 0, 0.0)');
    ao.addColorStop(1.0, 'rgba(18, 24, 28, 0.36)');
    g.fillStyle = ao;
    g.fillRect(0, 0, w, h);
  });
}

function makeDarkCharcoalBandTexture(THREE) {
  return createHiResTex(THREE, 256, 512, (g, w, h) => {
    const grad = g.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0.0, '#1d1f23');
    grad.addColorStop(0.45, '#2b2e33');
    grad.addColorStop(0.80, '#23262a');
    grad.addColorStop(1.0, '#181a1d');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);

    const sheen = g.createLinearGradient(0, 0, w, 0);
    sheen.addColorStop(0.0, 'rgba(200, 228, 220, 0.14)');
    sheen.addColorStop(0.18, 'rgba(255, 255, 255, 0.04)');
    sheen.addColorStop(0.82, 'rgba(255, 255, 255, 0.03)');
    sheen.addColorStop(1.0, 'rgba(200, 228, 220, 0.14)');
    g.fillStyle = sheen;
    g.fillRect(0, 0, w, h);

    const ao = g.createLinearGradient(0, 0, 0, h);
    ao.addColorStop(0.0, 'rgba(0,0,0,0.34)');
    ao.addColorStop(0.15, 'rgba(0,0,0,0.0)');
    ao.addColorStop(0.85, 'rgba(0,0,0,0.0)');
    ao.addColorStop(1.0, 'rgba(0,0,0,0.38)');
    g.fillStyle = ao;
    g.fillRect(0, 0, w, h);
  });
}

function makeDarkStonePlinthTexture(THREE) {
  // Unique CanvasTexture guarantees dark charcoal-grey skirting NEVER collides
  // with untextured maroon materials in fidelity/index.js's RGB-quantized pool!
  return createHiResTex(THREE, 256, 128, (g, w, h) => {
    const grad = g.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0.0, '#45484e');
    grad.addColorStop(0.18, '#383b41');
    grad.addColorStop(0.75, '#2c2f34');
    grad.addColorStop(1.0, '#1e2024');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);

    g.fillStyle = 'rgba(220, 226, 234, 0.16)';
    g.fillRect(0, 0, w, 4);
    let seed = 7919;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < 480; i++) {
      g.fillStyle = rand() > 0.5 ? 'rgba(210,216,224,0.05)' : 'rgba(10,12,15,0.08)';
      g.fillRect(rand() * w, rand() * h, 2, 2);
    }
    g.fillStyle = 'rgba(12, 14, 18, 0.55)';
    g.fillRect(w * 0.5 - 1, 0, 2, h);
  }, { repeatX: 4, repeatY: 1 });
}

function makeBrushedAluminumPanelTexture(THREE) {
  return createHiResTex(THREE, 512, 512, (g, w, h) => {
    const base = g.createLinearGradient(0, 0, w, h);
    base.addColorStop(0.0, '#888d94');
    base.addColorStop(0.35, '#a2a7af');
    base.addColorStop(0.68, '#8c9199');
    base.addColorStop(1.0, '#787d85');
    g.fillStyle = base;
    g.fillRect(0, 0, w, h);

    let seed = 6151;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < 420; i++) {
      g.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.06)' : 'rgba(35,40,48,0.06)';
      g.fillRect(rand() * w, 0, 1.5, h);
    }

    for (const sf of [0.22, 0.54, 0.80]) {
      const sx = Math.round(w * sf);
      g.fillStyle = 'rgba(28, 32, 38, 0.70)';
      g.fillRect(sx - 2, 0, 4, h);
      g.fillStyle = 'rgba(235, 240, 246, 0.26)';
      g.fillRect(sx + 2, 0, 2, h);
    }

    const vAo = g.createLinearGradient(0, 0, 0, h);
    vAo.addColorStop(0.0, 'rgba(26, 30, 36, 0.28)');
    vAo.addColorStop(0.22, 'rgba(255, 255, 255, 0.05)');
    vAo.addColorStop(0.84, 'rgba(0, 0, 0, 0.05)');
    vAo.addColorStop(1.0, 'rgba(22, 26, 32, 0.34)');
    g.fillStyle = vAo;
    g.fillRect(0, 0, w, h);
  });
}

function makeRibbedAluminumBulkheadTexture(THREE) {
  return createHiResTex(THREE, 1024, 256, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, w, 0);
    bg.addColorStop(0.0, '#969ca4');
    bg.addColorStop(0.25, '#b7bcc4');
    bg.addColorStop(0.55, '#ccd2da');
    bg.addColorStop(0.80, '#b5bac3');
    bg.addColorStop(1.0, '#9298a0');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    const ribs = 64;
    const rw = w / ribs;
    for (let i = 0; i < ribs; i++) {
      const rx = i * rw;
      const ribGrad = g.createLinearGradient(rx, 0, rx + rw, 0);
      ribGrad.addColorStop(0.00, 'rgba(40, 46, 54, 0.42)');
      ribGrad.addColorStop(0.18, 'rgba(246, 249, 254, 0.34)');
      ribGrad.addColorStop(0.48, 'rgba(216, 222, 230, 0.14)');
      ribGrad.addColorStop(0.78, 'rgba(62, 70, 80, 0.24)');
      ribGrad.addColorStop(1.00, 'rgba(28, 33, 40, 0.46)');
      g.fillStyle = ribGrad;
      g.fillRect(rx, 0, rw, h);
    }

    const vShade = g.createLinearGradient(0, 0, 0, h);
    vShade.addColorStop(0.0, 'rgba(24, 28, 34, 0.22)');
    vShade.addColorStop(0.20, 'rgba(255, 255, 255, 0.06)');
    vShade.addColorStop(0.84, 'rgba(20, 24, 30, 0.08)');
    vShade.addColorStop(1.0, 'rgba(20, 24, 30, 0.36)');
    g.fillStyle = vShade;
    g.fillRect(0, 0, w, h);
  });
}

function makePintuBFasciaTexture(THREE, leftText = 'Pintu B', rightText = '1 Utama') {
  return createHiResTex(THREE, 1024, 192, (g, w, h) => {
    g.fillStyle = '#181a1f';
    g.fillRect(0, 0, w, h);

    const pad = 12;
    const faceGrad = g.createLinearGradient(0, pad, 0, h - pad);
    faceGrad.addColorStop(0.0, '#e8eae8');
    faceGrad.addColorStop(0.5, '#f0f2f0');
    faceGrad.addColorStop(1.0, '#dfe2e0');
    g.fillStyle = faceGrad;
    g.fillRect(pad, pad, w - pad * 2, h - pad * 2);

    g.fillStyle = 'rgba(0, 0, 0, 0.10)';
    g.fillRect(pad, pad, w - pad * 2, 6);

    const ink = '#0a0c0f';
    g.fillStyle = ink;
    g.strokeStyle = ink;

    const ax = w * 0.115;
    const ayTop = h * 0.26;
    const ayBot = h * 0.74;
    g.lineWidth = 10;
    g.lineCap = 'round';
    g.lineJoin = 'round';
    g.beginPath();
    g.moveTo(ax, ayBot);
    g.lineTo(ax, ayTop + 6);
    g.stroke();
    g.beginPath();
    g.moveTo(ax - 24, ayTop + 28);
    g.lineTo(ax, ayTop + 2);
    g.lineTo(ax + 24, ayTop + 28);
    g.stroke();

    g.textBaseline = 'middle';
    g.textAlign = 'left';
    g.font = '700 68px "Segoe UI", "Helvetica Neue", Arial, sans-serif';
    const divX = Math.round(w * 0.505);
    fitFillText(g, leftText, w * 0.185, h * 0.52, divX - w * 0.21);

    g.fillStyle = '#9aa1ab';
    g.fillRect(divX, h * 0.21, 4, h * 0.58);

    g.fillStyle = ink;
    g.font = '700 68px "Segoe UI", "Helvetica Neue", Arial, sans-serif';
    fitFillText(g, rightText, divX + 40, h * 0.52, w - pad - (divX + 74));
  }, { isSignage: true });
}

function makeSteelBluePierTexture(THREE) {
  return createHiResTex(THREE, 512, 512, (g, w, h) => {
    const base = g.createLinearGradient(0, 0, w, 0);
    base.addColorStop(0.0, '#3e5e78');
    base.addColorStop(0.28, '#537793');
    base.addColorStop(0.55, '#6085a3');
    base.addColorStop(0.82, '#4e718d');
    base.addColorStop(1.0, '#38566f');
    g.fillStyle = base;
    g.fillRect(0, 0, w, h);

    const vLight = g.createLinearGradient(0, 0, 0, h);
    vLight.addColorStop(0.0, 'rgba(18, 30, 44, 0.26)');
    vLight.addColorStop(0.18, 'rgba(220, 238, 255, 0.10)');
    vLight.addColorStop(0.58, 'rgba(255, 255, 255, 0.03)');
    vLight.addColorStop(0.86, 'rgba(18, 30, 42, 0.18)');
    vLight.addColorStop(1.0, 'rgba(12, 22, 32, 0.40)');
    g.fillStyle = vLight;
    g.fillRect(0, 0, w, h);

    let seed = 3191;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < 2400; i++) {
      g.fillStyle = rand() > 0.5 ? 'rgba(220,240,255,0.04)' : 'rgba(18,32,48,0.05)';
      g.fillRect(rand() * w, rand() * h, 2, 2);
    }

    const drawSeamH = (yPos) => {
      g.fillStyle = 'rgba(18, 30, 42, 0.62)';
      g.fillRect(0, yPos - 1, w, 3);
      g.fillStyle = 'rgba(204, 228, 246, 0.22)';
      g.fillRect(0, yPos + 2, w, 1.5);
    };
    const drawSeamV = (xPos) => {
      g.fillStyle = 'rgba(18, 30, 42, 0.58)';
      g.fillRect(xPos - 1, 0, 3, h);
      g.fillStyle = 'rgba(204, 228, 246, 0.20)';
      g.fillRect(xPos + 2, 0, 1.5, h);
    };
    drawSeamH(Math.round(h * 0.31));
    drawSeamH(Math.round(h * 0.65));
    drawSeamV(Math.round(w * 0.48));
    drawSeamV(Math.round(w * 0.94));
  });
}

function makeFineSlattedSoffitTexture(THREE) {
  // Real-world MRT-to-1UE threshold features a dark charcoal linear slatted acoustic ceiling
  return createHiResTex(THREE, 512, 1024, (g, w, h) => {
    g.fillStyle = '#111419';
    g.fillRect(0, 0, w, h);

    const slatCount = 48;
    const pitch = h / slatCount;
    const slatH = pitch * 0.74;
    for (let i = 0; i < slatCount; i++) {
      const sy = i * pitch;
      const frac = i / slatCount;
      const sheenBoost = Math.exp(-Math.pow((frac - 0.56) / 0.30, 2)) * 18;
      const cTop = Math.min(92, Math.round(44 + sheenBoost));
      const cMid = Math.min(108, Math.round(56 + sheenBoost));
      const cBot = Math.min(76, Math.round(34 + sheenBoost * 0.7));

      const sGrad = g.createLinearGradient(0, sy, 0, sy + slatH);
      sGrad.addColorStop(0.0, `rgb(${cTop},${cTop + 4},${cTop + 9})`);
      sGrad.addColorStop(0.45, `rgb(${cMid},${cMid + 4},${cMid + 10})`);
      sGrad.addColorStop(1.0, `rgb(${cBot},${cBot + 3},${cBot + 7})`);
      g.fillStyle = sGrad;
      g.fillRect(0, sy + 1, w, slatH);

      g.fillStyle = 'rgba(6, 8, 12, 0.92)';
      g.fillRect(0, sy + slatH + 1, w, pitch - slatH);
    }

    const lat = g.createLinearGradient(0, 0, w, 0);
    lat.addColorStop(0.0, 'rgba(8, 10, 14, 0.42)');
    lat.addColorStop(0.24, 'rgba(8, 10, 14, 0.08)');
    lat.addColorStop(0.68, 'rgba(180, 204, 224, 0.08)');
    lat.addColorStop(0.88, 'rgba(204, 226, 244, 0.12)');
    lat.addColorStop(1.0, 'rgba(8, 10, 14, 0.32)');
    g.fillStyle = lat;
    g.fillRect(0, 0, w, h);

    const ends = g.createLinearGradient(0, 0, 0, h);
    ends.addColorStop(0.0, 'rgba(6, 8, 12, 0.42)');
    ends.addColorStop(0.12, 'rgba(0, 0, 0, 0.0)');
    ends.addColorStop(0.92, 'rgba(0, 0, 0, 0.0)');
    ends.addColorStop(1.0, 'rgba(6, 8, 12, 0.28)');
    g.fillStyle = ends;
    g.fillRect(0, 0, w, h);
  });
}

function makeDaylightWindowBackdropTexture(THREE) {
  return createHiResTex(THREE, 512, 512, (g, w, h) => {
    const sky = g.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0.0, '#e8f4ff');
    sky.addColorStop(0.45, '#f5faff');
    sky.addColorStop(0.75, '#e2eaef');
    sky.addColorStop(1.0, '#c6d0d8');
    g.fillStyle = sky;
    g.fillRect(0, 0, w, h);

    g.fillStyle = 'rgba(210, 220, 228, 0.55)';
    g.fillRect(w * 0.08, 0, w * 0.22, h);
    g.fillStyle = 'rgba(255, 255, 255, 0.68)';
    g.fillRect(w * 0.30, 0, w * 0.44, h * 0.85);

    const leafCols = ['rgba(104, 158, 114, 0.40)', 'rgba(78, 134, 88, 0.34)', 'rgba(136, 182, 134, 0.38)'];
    for (let i = 0; i < 16; i++) {
      g.fillStyle = leafCols[i % leafCols.length];
      g.beginPath();
      g.ellipse(w * (0.14 + (i * 0.065) % 0.78), h * (0.68 + (i % 4) * 0.07), 38 + (i % 3) * 18, 24 + (i % 2) * 14, -0.3 + (i % 3) * 0.25, 0, Math.PI * 2);
      g.fill();
    }

    const sun = g.createRadialGradient(w * 0.55, h * 0.28, 18, w * 0.55, h * 0.35, w * 0.65);
    sun.addColorStop(0.0, 'rgba(255, 255, 255, 0.72)');
    sun.addColorStop(0.6, 'rgba(240, 248, 255, 0.25)');
    sun.addColorStop(1.0, 'rgba(240, 248, 255, 0.0)');
    g.fillStyle = sun;
    g.fillRect(0, 0, w, h);
  });
}

function makeFarLeftAdventureWallTexture(THREE) {
  return createHiResTex(THREE, 512, 512, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0.0, '#1c2421');
    bg.addColorStop(0.45, '#29312b');
    bg.addColorStop(1.0, '#141719');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    const rockPal = ['#3a413c', '#4e534b', '#232825', '#64675e', '#2f3532'];
    for (let i = 0; i < 22; i++) {
      g.fillStyle = rockPal[i % rockPal.length];
      g.beginPath();
      const rx = ((i * 89) % w);
      const ry = ((i * 67) % h);
      g.moveTo(rx - 55, ry + 35);
      g.lineTo(rx - 20, ry - 48);
      g.lineTo(rx + 46, ry - 26);
      g.lineTo(rx + 60, ry + 42);
      g.closePath();
      g.fill();
    }

    g.strokeStyle = 'rgba(218, 208, 188, 0.40)';
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(w * 0.15, 0); g.lineTo(w * 0.72, h);
    g.moveTo(w * 0.78, 0); g.lineTo(w * 0.26, h);
    g.stroke();

    const tyre = g.createRadialGradient(w * 0.62, h * 0.78, 12, w * 0.62, h * 0.78, 76);
    tyre.addColorStop(0.0, '#111315');
    tyre.addColorStop(0.55, '#282b30');
    tyre.addColorStop(0.85, '#17191d');
    tyre.addColorStop(1.0, 'rgba(0,0,0,0)');
    g.fillStyle = tyre;
    g.beginPath();
    g.arc(w * 0.62, h * 0.78, 76, 0, Math.PI * 2);
    g.fill();

    const vig = g.createLinearGradient(0, 0, w, 0);
    vig.addColorStop(0.0, 'rgba(0,0,0,0.45)');
    vig.addColorStop(0.5, 'rgba(0,0,0,0.0)');
    vig.addColorStop(1.0, 'rgba(0,0,0,0.22)');
    g.fillStyle = vig;
    g.fillRect(0, 0, w, h);
  });
}

function makeWelcomeCollageTexture(THREE) {
  return createHiResTex(THREE, 1024, 768, (g, w, h) => {
    g.fillStyle = '#ffffff';
    g.fillRect(0, 0, w, h);

    // 1. Far-left crimson promo strip
    const leftX = 84;
    const redGrad = g.createLinearGradient(0, 0, 0, h);
    redGrad.addColorStop(0.0, '#be123c');
    redGrad.addColorStop(0.55, '#b91c1c');
    redGrad.addColorStop(1.0, '#991b1b');
    g.fillStyle = redGrad;
    g.fillRect(0, 0, leftX, h);

    g.fillStyle = '#ffffff';
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.font = '800 22px "Segoe UI", Arial, sans-serif';
    fitFillText(g, 'with', 12, 64, leftX - 20);
    fitFillText(g, 'et!', 12, 94, leftX - 20);
    drawRoundedRect(g, 6, 220, 62, 230, 12);
    g.fillStyle = '#f8fafc';
    g.fill();
    g.fillStyle = '#dc2626';
    g.font = '900 20px Arial, sans-serif';
    fitFillText(g, '1PAY', 12, 340, 50);

    // 2. Top banner: white "1 Utama" badge + rich deep orange "1 UTAMA SHOPPING CENTRE" header
    const hdrH = 128;
    g.fillStyle = '#fbfaf8';
    g.fillRect(leftX, 0, 154, hdrH);
    const logoGrad = g.createRadialGradient(156, 36, 4, 156, 40, 28);
    logoGrad.addColorStop(0.0, '#facc15');
    logoGrad.addColorStop(0.55, '#ea580c');
    logoGrad.addColorStop(1.0, '#b91c1c');
    g.fillStyle = logoGrad;
    g.beginPath();
    g.arc(158, 42, 22, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#ffffff';
    g.textAlign = 'center';
    g.font = '900 28px Georgia, serif';
    fitFillText(g, '1', 158, 44, 34);
    g.fillStyle = '#c2410c';
    g.font = '900 28px "Segoe UI", Arial, sans-serif';
    fitFillText(g, 'Utama', 160, 84, 130);
    g.fillStyle = '#475569';
    g.font = 'italic 600 13px "Segoe UI", Arial, sans-serif';
    fitFillText(g, "It's all in one", 160, 108, 130);

    const hdrGrad = g.createLinearGradient(238, 0, w, hdrH);
    hdrGrad.addColorStop(0.0, '#df5610');
    hdrGrad.addColorStop(0.45, '#d44808');
    hdrGrad.addColorStop(1.0, '#b83704');
    g.fillStyle = hdrGrad;
    g.fillRect(238, 0, w - 238, hdrH);

    const hdrDepth = g.createLinearGradient(0, 0, 0, hdrH);
    hdrDepth.addColorStop(0.0, 'rgba(255, 220, 175, 0.16)');
    hdrDepth.addColorStop(0.45, 'rgba(255, 255, 255, 0.0)');
    hdrDepth.addColorStop(1.0, 'rgba(84, 22, 2, 0.28)');
    g.fillStyle = hdrDepth;
    g.fillRect(238, 0, w - 238, hdrH);

    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '800 48px "Segoe UI", "Helvetica Neue", Arial, sans-serif';
    g.fillStyle = 'rgba(72, 18, 2, 0.62)';
    fitFillText(g, '1 UTAMA SHOPPING CENTRE', 632, 67, (w - 238) * 0.84);
    g.fillStyle = '#ffffff';
    fitFillText(g, '1 UTAMA SHOPPING CENTRE', 630, 64, (w - 238) * 0.84);

    g.fillStyle = '#fb923c';
    g.fillRect(238, hdrH - 4, w - 238, 4);

    // 3. Middle photo collage row (y: 134..438)
    const row1Y = 134;
    const row1H = 304;

    // Tile A: Overhead Asian Dining Bowls
    g.save();
    g.beginPath(); g.rect(88, row1Y, 460, row1H); g.clip();
    const tableGrad = g.createLinearGradient(88, row1Y, 548, row1Y + row1H);
    tableGrad.addColorStop(0.0, '#1e130d');
    tableGrad.addColorStop(0.5, '#2e1d14');
    tableGrad.addColorStop(1.0, '#160d09');
    g.fillStyle = tableGrad;
    g.fillRect(88, row1Y, 460, row1H);
    const tblSpot = g.createRadialGradient(310, row1Y + 150, 24, 310, row1Y + 150, 260);
    tblSpot.addColorStop(0.0, 'rgba(255, 212, 154, 0.16)');
    tblSpot.addColorStop(1.0, 'rgba(0, 0, 0, 0.35)');
    g.fillStyle = tblSpot;
    g.fillRect(88, row1Y, 460, row1H);
    g.strokeStyle = 'rgba(12, 6, 3, 0.42)';
    g.lineWidth = 2;
    for (let py = row1Y + 28; py < row1Y + row1H; py += 38) {
      g.beginPath(); g.moveTo(88, py); g.lineTo(548, py); g.stroke();
    }

    const drawFoodBowl = (cx, cy, r, rimCol, brothCol, garnishFn) => {
      const sh = g.createRadialGradient(cx + 7, cy + 9, r * 0.45, cx + 7, cy + 9, r * 1.24);
      sh.addColorStop(0.0, 'rgba(0, 0, 0, 0.68)');
      sh.addColorStop(0.75, 'rgba(0, 0, 0, 0.32)');
      sh.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
      g.fillStyle = sh;
      g.beginPath(); g.arc(cx + 7, cy + 9, r * 1.24, 0, Math.PI * 2); g.fill();
      const rim = g.createRadialGradient(cx - r * 0.28, cy - r * 0.28, r * 0.55, cx, cy, r);
      rim.addColorStop(0.0, '#f3ece0'); rim.addColorStop(0.75, rimCol); rim.addColorStop(1.0, '#161311');
      g.fillStyle = rim;
      g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fill();
      const inner = g.createRadialGradient(cx - r * 0.18, cy - r * 0.18, r * 0.08, cx, cy, r * 0.86);
      inner.addColorStop(0.0, brothCol[0]); inner.addColorStop(0.68, brothCol[1]); inner.addColorStop(1.0, brothCol[2]);
      g.fillStyle = inner;
      g.beginPath(); g.arc(cx, cy, r * 0.86, 0, Math.PI * 2); g.fill();
      if (garnishFn) garnishFn(cx, cy, r);
      g.strokeStyle = 'rgba(255, 248, 234, 0.42)';
      g.lineWidth = 2.5;
      g.beginPath(); g.arc(cx, cy, r * 0.93, -Math.PI * 0.82, -Math.PI * 0.22); g.stroke();
    };

    drawFoodBowl(242, row1Y + 124, 62, '#342e2a', ['#d96d1a', '#a6380d', '#541405'], (cx, cy) => {
      g.strokeStyle = '#eec66a'; g.lineWidth = 3.5;
      for (let k = -20; k <= 20; k += 7) {
        g.beginPath(); g.arc(cx - 8, cy + k * 0.5, 24, 0.2, 2.5); g.stroke();
      }
      g.fillStyle = '#fbf4e6'; g.beginPath(); g.ellipse(cx + 18, cy - 14, 17, 13, 0.3, 0, Math.PI * 2); g.fill();
      const yolk = g.createRadialGradient(cx + 16, cy - 16, 2, cx + 18, cy - 14, 9);
      yolk.addColorStop(0, '#fcd34d'); yolk.addColorStop(1, '#d97706');
      g.fillStyle = yolk; g.beginPath(); g.arc(cx + 18, cy - 14, 8.5, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#6c2914'; g.beginPath(); g.ellipse(cx - 18, cy + 16, 18, 12, -0.4, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#a85132'; g.beginPath(); g.ellipse(cx - 18, cy + 16, 13, 8, -0.4, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#22c55e';
      for (let s = 0; s < 16; s++) {
        g.beginPath(); g.arc(cx + Math.cos(s * 1.7) * 21, cy + Math.sin(s * 2.1) * 19, 3.0, 0, Math.PI * 2); g.fill();
      }
    });
    drawFoodBowl(382, row1Y + 158, 66, '#cdc2b2', ['#e6b655', '#c07e20', '#73410b'], (cx, cy) => {
      for (let k = 0; k < 46; k++) {
        g.fillStyle = k % 3 === 0 ? '#fae8b4' : k % 3 === 1 ? '#e59a1a' : '#9a4c0b';
        g.beginPath(); g.ellipse(cx + Math.cos(k * 2.3) * (7 + (k % 34)), cy + Math.sin(k * 1.9) * (7 + (k % 32)), 5, 3, k, 0, Math.PI * 2); g.fill();
      }
      g.fillStyle = '#dc2626'; g.beginPath(); g.arc(cx + 12, cy - 12, 8, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#16a34a'; g.beginPath(); g.ellipse(cx - 12, cy - 8, 12, 6, 0.5, 0, Math.PI * 2); g.fill();
    });
    drawFoodBowl(146, row1Y + 76, 48, '#b88a4c', ['#d9b578', '#b0803c', '#694418'], (cx, cy) => {
      for (const [dx, dy] of [[-14, -10], [15, -8], [0, 15]]) {
        const dg = g.createRadialGradient(cx + dx - 3, cy + dy - 3, 2, cx + dx, cy + dy, 13);
        dg.addColorStop(0, '#fcf7ec'); dg.addColorStop(1, '#d8ccb8');
        g.fillStyle = dg; g.beginPath(); g.arc(cx + dx, cy + dy, 13, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#ea580c'; g.beginPath(); g.arc(cx + dx, cy + dy, 4, 0, Math.PI * 2); g.fill();
      }
    });
    drawFoodBowl(158, row1Y + 224, 52, '#272524', ['#406c34', '#264d20', '#122b0f'], (cx, cy) => {
      for (let k = 0; k < 20; k++) {
        g.fillStyle = k % 2 === 0 ? '#6ee7b7' : '#16a34a';
        g.beginPath(); g.ellipse(cx + Math.cos(k * 1.5) * 24, cy + Math.sin(k * 1.9) * 22, 9, 5, k * 0.6, 0, Math.PI * 2); g.fill();
      }
      g.fillStyle = '#ef4444'; g.beginPath(); g.arc(cx + 6, cy + 4, 7, 0, Math.PI * 2); g.fill();
    });
    drawFoodBowl(366, row1Y + 42, 46, '#dfd7ca', ['#c96808', '#8c2d0e', '#4f1505'], (cx, cy) => {
      g.fillStyle = '#fde68a'; g.beginPath(); g.arc(cx - 6, cy + 4, 12, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#22c55e'; g.beginPath(); g.arc(cx + 12, cy - 6, 7, 0, Math.PI * 2); g.fill();
    });
    drawFoodBowl(498, row1Y + 236, 56, '#232224', ['#3a2820', '#241711', '#110a07'], (cx, cy) => {
      for (let s = -1; s <= 1; s++) {
        g.strokeStyle = '#c9a66c'; g.lineWidth = 3;
        g.beginPath(); g.moveTo(cx - 34, cy + s * 16 - 10); g.lineTo(cx + 34, cy + s * 16 + 10); g.stroke();
        for (let m = -18; m <= 18; m += 14) {
          g.fillStyle = '#7c340b'; g.beginPath(); g.ellipse(cx + m, cy + s * 16 + m * 0.25, 8, 6, 0.3, 0, Math.PI * 2); g.fill();
        }
      }
    });
    drawFoodBowl(266, row1Y + 266, 26, '#d9d3c8', ['#b91c1c', '#7f1d1d', '#3f0808'], null);
    drawFoodBowl(484, row1Y + 84, 34, '#302d2a', ['#e8edf2', '#cbd5e1', '#7c8896'], (cx, cy) => {
      g.fillStyle = '#ea580c'; g.beginPath(); g.arc(cx, cy, 14, 0, Math.PI * 2); g.fill();
    });
    g.strokeStyle = '#c8a268'; g.lineWidth = 4;
    g.beginPath(); g.moveTo(298, row1Y + 296); g.lineTo(418, row1Y + 244); g.stroke();
    g.beginPath(); g.moveTo(306, row1Y + 302); g.lineTo(426, row1Y + 250); g.stroke();
    g.restore();

    // Tile B: Windlab Indoor Skydiving
    g.save();
    g.beginPath(); g.rect(554, row1Y, 220, row1H); g.clip();
    const wlBg = g.createLinearGradient(554, row1Y, 774, row1Y + row1H);
    wlBg.addColorStop(0.0, '#263544');
    wlBg.addColorStop(0.35, '#3b5064');
    wlBg.addColorStop(0.65, '#4c667c');
    wlBg.addColorStop(1.0, '#1e2a36');
    g.fillStyle = wlBg;
    g.fillRect(554, row1Y, 220, row1H);

    const wlGlow = g.createRadialGradient(664, row1Y + 150, 12, 664, row1Y + 155, 138);
    wlGlow.addColorStop(0.0, 'rgba(255, 224, 178, 0.45)');
    wlGlow.addColorStop(0.45, 'rgba(148, 198, 232, 0.22)');
    wlGlow.addColorStop(1.0, 'rgba(24, 34, 46, 0.35)');
    g.fillStyle = wlGlow;
    g.fillRect(554, row1Y, 220, row1H);

    g.fillStyle = '#1e293b';
    g.fillRect(554, row1Y + 252, 220, 52);
    g.strokeStyle = 'rgba(226, 232, 240, 0.35)';
    g.lineWidth = 3;
    g.beginPath(); g.ellipse(664, row1Y + 254, 108, 18, 0, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.ellipse(664, row1Y + 28, 108, 16, 0, 0, Math.PI * 2); g.stroke();

    const sx = 668, sy = row1Y + 148;
    const drawLimb = (x1, y1, x2, y2, w1, w2, cLight, cDark) => {
      const ang = Math.atan2(y2 - y1, x2 - x1);
      const nx = -Math.sin(ang);
      const ny = Math.cos(ang);
      const lg = g.createLinearGradient(x1 + nx * w1, y1 + ny * w1, x1 - nx * w1, y1 - ny * w1);
      lg.addColorStop(0.0, cLight); lg.addColorStop(0.55, cDark); lg.addColorStop(1.0, '#7c2408');
      g.fillStyle = lg;
      g.beginPath();
      g.moveTo(x1 + nx * w1, y1 + ny * w1);
      g.lineTo(x2 + nx * w2, y2 + ny * w2);
      g.lineTo(x2 - nx * w2, y2 - ny * w2);
      g.lineTo(x1 - nx * w1, y1 - ny * w1);
      g.closePath();
      g.fill();
    };
    drawLimb(sx - 12, sy - 8, sx - 28, sy - 68, 13, 9, '#fb923c', '#ea580c');
    drawLimb(sx + 12, sy - 8, sx + 30, sy - 66, 13, 9, '#fb923c', '#ea580c');
    g.fillStyle = '#1e293b';
    g.beginPath(); g.ellipse(sx - 21, sy - 38, 10, 7, -0.3, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(sx + 22, sy - 36, 10, 7, 0.3, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#0f172a';
    g.beginPath(); g.ellipse(sx - 30, sy - 74, 13, 7, -0.3, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(sx + 32, sy - 72, 13, 7, 0.3, 0, Math.PI * 2); g.fill();

    const torsoGrad = g.createLinearGradient(sx - 28, sy - 16, sx + 28, sy + 52);
    torsoGrad.addColorStop(0.0, '#fdba74'); torsoGrad.addColorStop(0.32, '#f97316'); torsoGrad.addColorStop(0.75, '#c2410c'); torsoGrad.addColorStop(1.0, '#7c2d12');
    g.fillStyle = torsoGrad;
    g.beginPath();
    g.moveTo(sx - 22, sy - 12);
    g.quadraticCurveTo(sx - 30, sy + 20, sx - 25, sy + 46);
    g.quadraticCurveTo(sx, sy + 58, sx + 25, sy + 46);
    g.quadraticCurveTo(sx + 30, sy + 20, sx + 22, sy - 12);
    g.closePath();
    g.fill();
    g.fillStyle = '#1e293b';
    g.fillRect(sx - 25, sy - 6, 5, 48);
    g.fillRect(sx + 20, sy - 6, 5, 48);

    drawLimb(sx - 22, sy + 32, sx - 58, sy + 52, 10, 7.5, '#fb923c', '#ea580c');
    drawLimb(sx + 22, sy + 32, sx + 56, sy + 48, 10, 7.5, '#fb923c', '#ea580c');
    g.fillStyle = '#1e293b';
    g.beginPath(); g.arc(sx - 62, sy + 54, 7, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(sx + 60, sy + 50, 7, 0, Math.PI * 2); g.fill();

    const helm = g.createRadialGradient(sx - 6, sy + 64, 4, sx, sy + 72, 23);
    helm.addColorStop(0.0, '#ffffff'); helm.addColorStop(0.65, '#cbd5e1'); helm.addColorStop(1.0, '#475569');
    g.fillStyle = helm;
    g.beginPath(); g.arc(sx, sy + 70, 21, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#0f172a';
    g.beginPath(); g.ellipse(sx, sy + 75, 15, 9, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = 'rgba(186, 230, 253, 0.65)';
    g.beginPath(); g.ellipse(sx - 5, sy + 72, 6, 2.8, -0.25, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#1e293b';
    g.fillRect(554, row1Y + 234, 220, 7);
    g.restore();

    // Tile C: FlowRider Surfing
    g.save();
    g.beginPath(); g.rect(780, row1Y, 240, row1H); g.clip();
    const frSky = g.createLinearGradient(780, row1Y, 780, row1Y + 110);
    frSky.addColorStop(0.0, '#132a46'); frSky.addColorStop(0.58, '#1d4ed8'); frSky.addColorStop(1.0, '#0284c7');
    g.fillStyle = frSky;
    g.fillRect(780, row1Y, 240, 115);
    g.fillStyle = 'rgba(255, 255, 255, 0.94)';
    g.textAlign = 'center';
    g.font = 'italic 900 28px "Segoe UI", Arial, sans-serif';
    fitFillText(g, 'FLOWRIDER', 900, row1Y + 54, 240 * 0.82);
    g.font = '700 13px Arial, sans-serif';
    g.fillStyle = '#bae6fd';
    fitFillText(g, '1 UTAMA E • LG', 900, row1Y + 78, 240 * 0.82);

    const waveGrad = g.createLinearGradient(780, row1Y + 95, 1020, row1Y + row1H);
    waveGrad.addColorStop(0.0, '#38bdf8'); waveGrad.addColorStop(0.35, '#0284c7'); waveGrad.addColorStop(0.75, '#0369a1'); waveGrad.addColorStop(1.0, '#0c4a6e');
    g.fillStyle = waveGrad;
    g.fillRect(780, row1Y + 95, 240, row1H - 95);

    for (let k = 0; k < 14; k++) {
      g.fillStyle = k % 2 === 0 ? 'rgba(240, 249, 255, 0.62)' : 'rgba(186, 230, 253, 0.42)';
      g.beginPath(); g.ellipse(796 + k * 18, row1Y + 114 + Math.sin(k * 0.9) * 14, 24, 9, -0.25, 0, Math.PI * 2); g.fill();
    }
    const bx = 908, by = row1Y + 218;
    const spray = g.createRadialGradient(bx - 16, by + 12, 6, bx - 16, by + 12, 54);
    spray.addColorStop(0.0, 'rgba(255,255,255,0.92)'); spray.addColorStop(0.55, 'rgba(224,242,254,0.45)'); spray.addColorStop(1.0, 'rgba(224,242,254,0.0)');
    g.fillStyle = spray;
    g.beginPath(); g.ellipse(bx - 16, by + 12, 54, 20, -0.32, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#eab308';
    g.beginPath(); g.ellipse(bx, by + 6, 36, 10, -0.28, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#0f172a';
    g.beginPath(); g.moveTo(bx - 16, by + 2); g.lineTo(bx - 10, by - 36); g.lineTo(bx + 14, by - 36); g.lineTo(bx + 20, by - 2); g.lineTo(bx + 8, by - 2); g.lineTo(bx + 2, by - 22); g.lineTo(bx - 6, by + 2); g.closePath(); g.fill();
    drawRoundedRect(g, bx - 18, by - 68, 32, 38, 11);
    g.fillStyle = '#1e293b'; g.fill();
    g.strokeStyle = '#c48a5c'; g.lineWidth = 9; g.lineCap = 'round';
    g.beginPath(); g.moveTo(bx - 14, by - 56); g.lineTo(bx - 46, by - 38); g.stroke();
    g.beginPath(); g.moveTo(bx + 14, by - 56); g.lineTo(bx + 44, by - 64); g.stroke();
    g.fillStyle = '#c48a5c'; g.beginPath(); g.arc(bx - 2, by - 80, 12, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#18181b'; g.beginPath(); g.arc(bx - 2, by - 84, 12, Math.PI, Math.PI * 2); g.fill();
    g.restore();

    // 4. Bottom photo collage row (y: 444..764)
    const row2Y = 444;
    const row2H = 320;

    // Tile D: Candid Varied-Pose Editorial Mall Shoppers
    g.save();
    g.beginPath(); g.rect(88, row2Y, 584, row2H); g.clip();
    const mallBg = g.createLinearGradient(88, row2Y, 672, row2Y + row2H);
    mallBg.addColorStop(0.0, '#c8b39b'); mallBg.addColorStop(0.35, '#decbb5'); mallBg.addColorStop(0.68, '#d4bfa6'); mallBg.addColorStop(1.0, '#9c8670');
    g.fillStyle = mallBg;
    g.fillRect(88, row2Y, 584, row2H);
    for (let i = 0; i < 4; i++) {
      const rx = 98 + i * 144;
      const bayG = g.createLinearGradient(rx, row2Y, rx, row2Y + 215);
      bayG.addColorStop(0.0, 'rgba(64, 48, 36, 0.55)'); bayG.addColorStop(0.35, 'rgba(255, 240, 214, 0.42)'); bayG.addColorStop(1.0, 'rgba(138, 112, 88, 0.35)');
      g.fillStyle = bayG;
      g.fillRect(rx, row2Y + 14, 108, 204);
      const colG = g.createLinearGradient(rx + 108, 0, rx + 144, 0);
      colG.addColorStop(0.0, '#8d7964'); colG.addColorStop(0.45, '#d6c4ae'); colG.addColorStop(1.0, '#72604e');
      g.fillStyle = colG;
      g.fillRect(rx + 108, row2Y, 36, 222);
    }
    const floorG = g.createLinearGradient(88, row2Y + 218, 88, row2Y + row2H);
    floorG.addColorStop(0.0, '#b5a28d'); floorG.addColorStop(0.4, '#d3c2ae'); floorG.addColorStop(1.0, '#9a8772');
    g.fillStyle = floorG;
    g.fillRect(88, row2Y + 218, 584, row2H - 218);

    const drawCandidShopper = (px, py, sc, opts) => {
      g.save();
      g.translate(px, py);
      g.scale(opts.flip ? -sc : sc, sc);
      const fsh = g.createRadialGradient(0, 126, 4, 0, 126, 40);
      fsh.addColorStop(0.0, 'rgba(38, 26, 18, 0.58)'); fsh.addColorStop(0.6, 'rgba(38, 26, 18, 0.24)'); fsh.addColorStop(1.0, 'rgba(38, 26, 18, 0.0)');
      g.fillStyle = fsh;
      g.beginPath(); g.ellipse(0, 126, 40, 10, 0, 0, Math.PI * 2); g.fill();
      const stride = opts.stride || 18;
      const drawLeg = (x0, y0, x1, y1, skin) => {
        const lg = g.createLinearGradient(x0 - 8, y0, x0 + 8, y0);
        lg.addColorStop(0.0, skin[0]); lg.addColorStop(0.55, skin[1]); lg.addColorStop(1.0, skin[2]);
        g.fillStyle = lg;
        g.beginPath();
        g.moveTo(x0 - 7, y0); g.lineTo(x0 + 7, y0);
        g.lineTo(x1 + 4.5, y1); g.lineTo(x1 - 4.5, y1);
        g.closePath(); g.fill();
        g.fillStyle = opts.shoeCol;
        g.beginPath(); g.ellipse(x1 + 4, y1 + 3, 10, 4.5, 0.12, 0, Math.PI * 2); g.fill();
      };
      drawLeg(-8, 52, -stride * 1.15, 118, opts.legCols);
      drawLeg(8, 54, stride * 0.95, 122, opts.legCols);

      const botG = g.createLinearGradient(-26, 6, 30, 94);
      botG.addColorStop(0.0, opts.botLight); botG.addColorStop(0.52, opts.botMid); botG.addColorStop(1.0, opts.botDark);
      g.fillStyle = botG;
      if (opts.style === 'pants') {
        g.beginPath();
        g.moveTo(-16, 4); g.lineTo(16, 4);
        g.lineTo(stride * 0.95 + 7, 112); g.lineTo(stride * 0.95 - 5, 112);
        g.lineTo(1, 44);
        g.lineTo(-stride * 1.15 + 6, 108); g.lineTo(-stride * 1.15 - 6, 108);
        g.closePath(); g.fill();
      } else {
        const hemY = opts.style === 'long' ? 104 : 78;
        const flare = opts.style === 'long' ? 28 : 34;
        g.beginPath();
        g.moveTo(-17, 6); g.lineTo(16, 6);
        g.quadraticCurveTo(26, hemY * 0.55, flare + stride * 0.25, hemY);
        g.quadraticCurveTo(0, hemY + 8, -flare + stride * 0.1, hemY - 2);
        g.quadraticCurveTo(-24, hemY * 0.52, -17, 6);
        g.closePath(); g.fill();
      }

      const lean = opts.lean || 3;
      const topG = g.createLinearGradient(-24, -48, 24, 14);
      topG.addColorStop(0.0, opts.topLight); topG.addColorStop(0.55, opts.topMid); topG.addColorStop(1.0, opts.topDark);
      g.fillStyle = topG;
      g.beginPath();
      g.moveTo(-12 + lean, -50); g.lineTo(10 + lean, -50);
      g.quadraticCurveTo(24 + lean, -45, 22, -22);
      g.lineTo(18, 12); g.lineTo(-19, 12); g.lineTo(-24, -22);
      g.quadraticCurveTo(-24 + lean, -44, -12 + lean, -50);
      g.closePath(); g.fill();

      g.strokeStyle = opts.topMid; g.lineWidth = 8.5; g.lineCap = 'round';
      g.beginPath(); g.moveTo(-20 + lean, -36); g.lineTo(-30, -8); g.stroke();
      g.beginPath(); g.moveTo(19 + lean, -36); g.lineTo(29, -10); g.stroke();
      g.strokeStyle = opts.armCol || '#d4a686'; g.lineWidth = 6.5;
      g.beginPath(); g.moveTo(-30, -8); g.lineTo(-22, 14); g.stroke();
      g.beginPath(); g.moveTo(29, -10); g.lineTo(35, 14); g.stroke();

      if (opts.bagLight) {
        g.strokeStyle = '#3f2e24'; g.lineWidth = 2;
        g.beginPath(); g.arc(35, 16, 8, Math.PI, Math.PI * 2); g.stroke();
        const bagG = g.createLinearGradient(21, 18, 51, 54);
        bagG.addColorStop(0.0, opts.bagLight); bagG.addColorStop(0.75, opts.bagDark); bagG.addColorStop(1.0, '#2e1c12');
        g.fillStyle = bagG;
        g.fillRect(21, 18, 28, 36);
        if (opts.bag2Light) {
          g.fillStyle = opts.bag2Light;
          g.fillRect(13, 26, 22, 30);
        }
      }

      const hx = lean * 1.1;
      if (opts.hijab) {
        const hg = g.createLinearGradient(hx - 18, -92, hx + 20, -40);
        hg.addColorStop(0.0, opts.hijab[0]); hg.addColorStop(1.0, opts.hijab[1]);
        g.fillStyle = hg;
        g.beginPath(); g.ellipse(hx, -66, 20, 27, 0.08, 0, Math.PI * 2); g.fill();
      } else {
        g.fillStyle = opts.hairCol;
        g.beginPath(); g.ellipse(hx - 3, -68, opts.shortHair ? 14 : 20, opts.shortHair ? 17 : 26, -0.1, 0, Math.PI * 2); g.fill();
      }
      if (!opts.backView) {
        const faceG = g.createRadialGradient(hx + 3, -76, 3, hx + 2, -72, 15);
        faceG.addColorStop(0.0, '#edd0b8'); faceG.addColorStop(0.7, '#d0a282'); faceG.addColorStop(1.0, '#96684b');
        g.fillStyle = faceG;
        g.beginPath(); g.ellipse(hx + 3, -73, 11.5, 14.5, 0.05, 0, Math.PI * 2); g.fill();
        if (!opts.hijab) {
          g.fillStyle = opts.hairCol;
          g.beginPath(); g.arc(hx + 1, -78, 13, Math.PI * 0.92, Math.PI * 2.02); g.fill();
        }
      }
      g.restore();
    };

    drawCandidShopper(268, row2Y + 158, 0.86, {
      style: 'pants', shortHair: true, backView: true, flip: true, stride: 14, lean: 2,
      topLight: '#334155', topMid: '#1e293b', topDark: '#0f172a', armCol: '#c69978',
      botLight: '#b4a28b', botMid: '#948069', botDark: '#635342',
      legCols: ['#948069', '#7a6854', '#544638'], shoeCol: '#f1f5f9',
      bagLight: '#475569', bagDark: '#1e293b', hairCol: '#18181b'
    });
    drawCandidShopper(188, row2Y + 184, 1.04, {
      style: 'midi', flip: false, stride: 22, lean: 4,
      topLight: '#f6efe4', topMid: '#dfd2c0', topDark: '#b4a38d', armCol: '#e0b796',
      botLight: '#c25934', botMid: '#9a3d1e', botDark: '#63220c',
      legCols: ['#e6bfa0', '#cb9c7b', '#986e50'], shoeCol: '#78350f',
      bagLight: '#fb923c', bagDark: '#c2410c', hairCol: '#241712'
    });
    drawCandidShopper(426, row2Y + 186, 1.08, {
      style: 'midi', flip: true, stride: 20, lean: 5,
      topLight: '#ffffff', topMid: '#e6dfd6', topDark: '#c2b6a8', armCol: '#e4bd9e',
      botLight: '#3b4a5e', botMid: '#243040', botDark: '#111824',
      legCols: ['#eac4a4', '#cf9f7e', '#9c7152'], shoeCol: '#1e293b',
      bagLight: '#f472b6', bagDark: '#be185d', bag2Light: '#fde68a', hairCol: '#2c1b12'
    });
    drawCandidShopper(548, row2Y + 174, 0.96, {
      style: 'long', flip: true, stride: 16, lean: 3,
      hijab: ['#9ab09e', '#657d6b'],
      topLight: '#e8e0d2', topMid: '#cfc4b2', topDark: '#9e917e', armCol: '#cfc4b2',
      botLight: '#6b7f70', botMid: '#4f6354', botDark: '#304035',
      legCols: ['#304035', '#222e26', '#141c17'], shoeCol: '#453428',
      bagLight: '#f59e0b', bagDark: '#b45309', hairCol: '#1c1917'
    });
    g.restore();

    // Tile E: Warm Golden Architectural Lanes Vista
    g.save();
    g.beginPath(); g.rect(678, row2Y, 342, row2H); g.clip();
    const goldBg = g.createLinearGradient(678, row2Y, 678, row2Y + row2H);
    goldBg.addColorStop(0.0, '#160d06'); goldBg.addColorStop(0.45, '#331b0a'); goldBg.addColorStop(0.78, '#662d0b'); goldBg.addColorStop(1.0, '#381503');
    g.fillStyle = goldBg;
    g.fillRect(678, row2Y, 342, row2H);
    const vx = 849, vy = row2Y + 182;
    const glow = g.createRadialGradient(vx, vy, 8, vx, vy, 175);
    glow.addColorStop(0.0, '#fde68a'); glow.addColorStop(0.32, '#d97706'); glow.addColorStop(0.72, 'rgba(146, 64, 14, 0.35)'); glow.addColorStop(1.0, 'rgba(22, 13, 6, 0.0)');
    g.fillStyle = glow;
    g.fillRect(678, row2Y, 342, row2H);
    for (let i = -5; i <= 5; i++) {
      g.strokeStyle = i % 2 === 0 ? 'rgba(253, 224, 118, 0.65)' : 'rgba(217, 119, 6, 0.42)';
      g.lineWidth = i % 2 === 0 ? 4 : 2.5;
      g.beginPath(); g.moveTo(vx + i * 10, vy + 12); g.lineTo(vx + i * 54, row2Y + row2H); g.stroke();
    }
    for (let r = 0; r < 5; r++) {
      g.strokeStyle = `rgba(245, 192, 68, ${(0.20 + r * 0.11).toFixed(2)})`;
      g.lineWidth = 4;
      g.beginPath(); g.arc(vx, vy + 18, 48 + r * 36, Math.PI * 1.12, Math.PI * 1.88); g.stroke();
    }
    g.restore();

    // Crisp white collage photo grid divider borders
    g.fillStyle = '#ffffff';
    g.fillRect(leftX - 2, 0, 6, h);
    g.fillRect(leftX, row1Y - 6, w - leftX, 6);
    g.fillRect(leftX, row2Y - 6, w - leftX, 6);
    g.fillRect(548, row1Y, 6, row1H);
    g.fillRect(774, row1Y, 6, row1H);
    g.fillRect(672, row2Y, 6, row2H);
  }, { isSignage: true });
}

function makeHangingDirectionalSignTexture(THREE) {
  return createHiResTex(THREE, 512, 192, (g, w, h) => {
    g.fillStyle = '#242930';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#eaedf0';
    g.fillRect(8, 8, w - 16, h - 16);

    g.fillStyle = 'rgba(0, 0, 0, 0.10)';
    g.fillRect(8, 8, w - 16, 5);
    g.fillRect(8, h - 13, w - 16, 5);

    // Bold high-contrast dark-charcoal LEFT ARROW (← pointing directly toward the open South-West T-junction into 1UE!)
    g.fillStyle = '#14171c';
    g.beginPath();
    g.moveTo(44, h * 0.50);
    g.lineTo(106, h * 0.23);
    g.lineTo(106, h * 0.38);
    g.lineTo(164, h * 0.38);
    g.lineTo(164, h * 0.62);
    g.lineTo(106, h * 0.62);
    g.lineTo(106, h * 0.77);
    g.closePath();
    g.fill();

    const badgeY = h * 0.37;
    g.fillStyle = '#d97706';
    g.beginPath(); g.arc(246, badgeY, 23, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#ffffff';
    g.font = '900 18px Arial, sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    fitFillText(g, '1U', 246, badgeY + 1, 36);

    g.fillStyle = '#dc2626';
    g.beginPath(); g.arc(362, badgeY, 23, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#ffffff';
    g.font = '900 20px Georgia, serif';
    fitFillText(g, '1', 362, badgeY + 1, 36);

    g.fillStyle = '#334155';
    g.fillRect(278, badgeY - 3, 52, 6);
    drawRoundedRect(g, 396, badgeY - 14, 82, 28, 5);
    g.fillStyle = '#1e293b';
    g.fill();
    g.fillStyle = '#ffffff';
    g.font = '800 14px Arial, sans-serif';
    fitFillText(g, '1UE • GF', 437, badgeY + 1, 70);

    const row2Y = h * 0.72;
    g.fillStyle = '#1e293b';
    g.font = '800 19px "Segoe UI", Arial, sans-serif';
    g.textAlign = 'left';
    fitFillText(g, 'Old Wing  •  New Wing', 198, row2Y, 192);

    for (let i = 0; i < 3; i++) {
      drawRoundedRect(g, 404 + i * 29, row2Y - 12, 24, 24, 4);
      g.fillStyle = i === 0 ? '#0369a1' : '#1e293b';
      g.fill();
      g.fillStyle = '#ffffff';
      g.font = '800 12px Arial, sans-serif';
      g.textAlign = 'center';
      fitFillText(g, i === 0 ? 'WC' : i === 1 ? '⇅' : 'P', 416 + i * 29, row2Y + 1, 20);
    }
  }, { isSignage: true });
}

function makeWetFloorSignTexture(THREE) {
  return createHiResTex(THREE, 256, 384, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.0, '#fde047');
    bg.addColorStop(0.55, '#facc15');
    bg.addColorStop(1.0, '#eab308');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    drawRoundedRect(g, w * 0.32, 18, w * 0.36, 22, 10);
    g.fillStyle = '#3f3f46';
    g.fill();

    g.fillStyle = '#111317';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '900 34px "Segoe UI", Arial, sans-serif';
    fitFillText(g, 'CAUTION', w * 0.5, 86, w * 0.82);

    g.strokeStyle = '#111317';
    g.lineWidth = 11;
    g.lineJoin = 'round';
    g.beginPath();
    g.moveTo(w * 0.5, 122);
    g.lineTo(w * 0.84, 266);
    g.lineTo(w * 0.16, 266);
    g.closePath();
    g.stroke();

    g.fillStyle = '#111317';
    g.beginPath(); g.arc(w * 0.53, 174, 11, 0, Math.PI * 2); g.fill();
    g.lineWidth = 9;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(w * 0.50, 188); g.lineTo(w * 0.44, 224);
    g.moveTo(w * 0.44, 224); g.lineTo(w * 0.64, 246);
    g.moveTo(w * 0.44, 224); g.lineTo(w * 0.34, 250);
    g.moveTo(w * 0.48, 198); g.lineTo(w * 0.66, 196);
    g.moveTo(w * 0.48, 198); g.lineTo(w * 0.32, 214);
    g.stroke();

    g.font = '900 28px "Segoe UI", Arial, sans-serif';
    fitFillText(g, 'WET FLOOR', w * 0.5, 310, w * 0.82);
    g.font = '800 21px "Segoe UI", Arial, sans-serif';
    fitFillText(g, 'LANTAI LICIN', w * 0.5, 344, w * 0.82);
  }, { isSignage: true });
}

function makeKeluarSignTexture(THREE) {
  return createHiResTex(THREE, 512, 160, (g, w, h) => {
    g.fillStyle = '#0f172a';
    g.fillRect(0, 0, w, h);

    const pad = 8;
    const bg = g.createLinearGradient(0, pad, 0, h - pad);
    bg.addColorStop(0.0, '#059669');
    bg.addColorStop(0.5, '#047857');
    bg.addColorStop(1.0, '#065f46');
    g.fillStyle = bg;
    g.fillRect(pad, pad, w - pad * 2, h - pad * 2);

    // Subtle backlit diffuser glow
    const glow = g.createRadialGradient(w * 0.5, h * 0.5, 16, w * 0.5, h * 0.5, w * 0.48);
    glow.addColorStop(0.0, 'rgba(167, 243, 208, 0.26)');
    glow.addColorStop(1.0, 'rgba(167, 243, 208, 0.0)');
    g.fillStyle = glow;
    g.fillRect(pad, pad, w - pad * 2, h - pad * 2);

    // White MS 983 emergency exit door + running-man pictogram on left
    g.fillStyle = '#ffffff';
    g.fillRect(28, 26, 62, 108);
    g.fillStyle = '#047857';
    g.beginPath(); g.arc(62, 46, 9, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#047857';
    g.lineWidth = 8;
    g.lineCap = 'round';
    g.lineJoin = 'round';
    g.beginPath();
    g.moveTo(58, 60); g.lineTo(54, 88);
    g.moveTo(56, 68); g.lineTo(38, 76);
    g.moveTo(56, 68); g.lineTo(74, 78);
    g.moveTo(54, 88); g.lineTo(40, 118);
    g.moveTo(54, 88); g.lineTo(72, 116);
    g.stroke();

    // Bold backlit white KELUAR lettering
    g.fillStyle = '#ffffff';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '900 84px "Segoe UI", "Helvetica Neue", Arial, sans-serif';
    fitFillText(g, 'KELUAR', w * 0.58, h * 0.53, w * 0.66);
  }, { isSignage: true });
}

function makeSkywalkStandSignTexture(THREE) {
  // Real-world MRT skywalk freestanding silver-framed '1 Utama / 1 FIRST AVENUE / IBM / KPMG ←' directional stand
  return createHiResTex(THREE, 512, 1024, (g, w, h) => {
    // Silver anodized frame outer border
    const frameGrad = g.createLinearGradient(0, 0, w, h);
    frameGrad.addColorStop(0.0, '#cfd5dc');
    frameGrad.addColorStop(0.5, '#9ea6b0');
    frameGrad.addColorStop(1.0, '#c6cdd6');
    g.fillStyle = frameGrad;
    g.fillRect(0, 0, w, h);

    // Crisp architectural white-silver face
    const pad = 18;
    const face = g.createLinearGradient(0, pad, 0, h - pad);
    face.addColorStop(0.0, '#f5f7f9');
    face.addColorStop(0.5, '#eef1f4');
    face.addColorStop(1.0, '#e2e6eb');
    g.fillStyle = face;
    g.fillRect(pad, pad, w - pad * 2, h - pad * 2);

    // Top MRT Bandar Utama navy header
    const hdrH = 114;
    const hdrGrad = g.createLinearGradient(pad, pad, w - pad, pad + hdrH);
    hdrGrad.addColorStop(0.0, '#0f233a');
    hdrGrad.addColorStop(1.0, '#1c3b5e');
    g.fillStyle = hdrGrad;
    g.fillRect(pad, pad, w - pad * 2, hdrH);

    g.fillStyle = '#38bdf8';
    g.fillRect(pad, pad + hdrH - 5, w - pad * 2, 5);

    g.fillStyle = '#ffffff';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '800 30px "Segoe UI", "Helvetica Neue", Arial, sans-serif';
    fitFillText(g, 'MRT BANDAR UTAMA', w * 0.5, pad + 42, w - pad * 2 - 36);
    g.fillStyle = '#bae6fd';
    g.font = '700 22px "Segoe UI", Arial, sans-serif';
    fitFillText(g, 'PINTU B  •  LINK BRIDGE', w * 0.5, pad + 82, w - pad * 2 - 36);

    const drawLeftArrow = (cx, cy, size, col = '#0f172a') => {
      g.fillStyle = col;
      g.beginPath();
      g.moveTo(cx - size, cy);
      g.lineTo(cx - size * 0.18, cy - size * 0.58);
      g.lineTo(cx - size * 0.18, cy - size * 0.24);
      g.lineTo(cx + size * 0.86, cy - size * 0.24);
      g.lineTo(cx + size * 0.86, cy + size * 0.24);
      g.lineTo(cx - size * 0.18, cy + size * 0.24);
      g.lineTo(cx - size * 0.18, cy + size * 0.58);
      g.closePath();
      g.fill();
    };

    const rows = [
      { title: '1 Utama', sub: 'Shopping Centre', badge: '1U', badgeCol: '#d9480f', titleCol: '#b91c1c', font: '900 54px "Segoe UI", Arial, sans-serif' },
      { title: '1 FIRST AVENUE', sub: 'Corporate Office Tower', badge: '1A', badgeCol: '#1e3a5f', titleCol: '#0f172a', font: '800 38px "Segoe UI", Arial, sans-serif' },
      { title: 'IBM', sub: 'Plaza IBM • Bandar Utama', badge: 'IBM', badgeCol: '#1d4ed8', titleCol: '#1d4ed8', font: '900 56px Georgia, serif' },
      { title: 'KPMG', sub: 'KPMG Tower', badge: 'KP', badgeCol: '#00338d', titleCol: '#00338d', font: '900 52px "Segoe UI", Arial, sans-serif' }
    ];

    const startY = pad + hdrH + 26;
    const rowH = 192;
    for (let i = 0; i < rows.length; i++) {
      const r = rows[i];
      const ry = startY + i * rowH;

      // Subtle card tint
      g.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.68)' : 'rgba(241,245,249,0.52)';
      drawRoundedRect(g, pad + 16, ry + 8, w - (pad + 16) * 2, rowH - 18, 12);
      g.fill();

      // Left arrow indicator (←)
      drawLeftArrow(pad + 64, ry + rowH * 0.5, 28, '#1e293b');

      // Brand title & subtitle
      g.textAlign = 'left';
      g.textBaseline = 'middle';
      g.fillStyle = r.titleCol;
      g.font = r.font;
      fitFillText(g, r.title, pad + 114, ry + rowH * 0.39, w - pad * 2 - 146);

      g.fillStyle = '#475569';
      g.font = '600 22px "Segoe UI", Arial, sans-serif';
      fitFillText(g, r.sub, pad + 114, ry + rowH * 0.70, w - pad * 2 - 146);

      // Divider rule
      if (i < rows.length - 1) {
        g.fillStyle = '#cbd5e1';
        g.fillRect(pad + 26, ry + rowH - 2, w - (pad + 26) * 2, 2);
      }
    }

    // Bottom footer bar
    const footY = h - pad - 68;
    g.fillStyle = '#1e293b';
    g.fillRect(pad, footY, w - pad * 2, 68);
    g.fillStyle = '#e2e8f0';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '700 20px "Segoe UI", Arial, sans-serif';
    fitFillText(g, 'ONE WORLD HOTEL  •  1 UTAMA E', w * 0.5, footY + 34, w - pad * 2 - 32);
  }, { isSignage: true });
}

function makeLinearAoTexture(THREE) {
  return createHiResTex(THREE, 64, 256, (g, w, h) => {
    const grad = g.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0.0, 'rgba(6, 8, 12, 0.84)');
    grad.addColorStop(0.24, 'rgba(6, 8, 12, 0.46)');
    grad.addColorStop(0.62, 'rgba(6, 8, 12, 0.14)');
    grad.addColorStop(1.0, 'rgba(6, 8, 12, 0.0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);
  }, { srgb: false });
}

function makeRadialAoTexture(THREE) {
  return createHiResTex(THREE, 128, 128, (g, w, h) => {
    const grad = g.createRadialGradient(w * 0.5, h * 0.5, 6, w * 0.5, h * 0.5, w * 0.5);
    grad.addColorStop(0.0, 'rgba(8, 10, 14, 0.72)');
    grad.addColorStop(0.48, 'rgba(8, 10, 14, 0.34)');
    grad.addColorStop(0.82, 'rgba(8, 10, 14, 0.09)');
    grad.addColorStop(1.0, 'rgba(8, 10, 14, 0.0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);
  }, { srgb: false });
}

// ============================================================================
// MAIN BUILD ENTRYPOINT
// ============================================================================

export function build(ctx) {
  const { THREE, group, FLOORS } = ctx;
  const yGF = FLOORS && FLOORS[1] ? FLOORS[1].y : 6.0;

  // Root group seated squarely inside GF 1UE's real solid NW Link Corridor:
  // Origin: (-170.90, yGF, -16.25), rotY = +Math.PI/2 (local -Z = DUE WEST -X, local +X = NORTH -Z, local -X = SOUTH +Z)
  // World footprint:
  //   X: [-182.25 .. -169.80] (West mural flush at x=-182.12, East entry wide-open into GF 1UE at x=-169.80!)
  //   Z: [-19.35 .. -13.60]  (North flush inside z=-19.4 wall; South exterior finished at z=-13.60 -> 2.60m clear FlowRider North walkway!)
  //   Y: [yGF+0.00 .. yGF+4.68] (cleanly below 1UE ceiling baffles y >= yGF+4.82!)
  const portal = new THREE.Group();
  portal.name = 'POV03_MRT_PintuB_NW_LinkBridge';
  portal.position.set(-170.90, yGF, -16.25);
  portal.rotation.set(0, Math.PI * 0.5, 0);
  group.add(portal);

  // Local corridor coordinates (exact proven Phase 5 composition!)
  const CX = 0.30;
  const X_FG_L = -2.43; // South inner wall (worldZ = -13.82); finished exterior at -2.65 (worldZ = -13.60)
  const X_FG_R = 3.03;  // North inner wall (worldZ = -19.28); outer flush at +3.10 (worldZ = -19.35)
  const X_BR_L = -2.06; // Bridge left (South) pier rear inner edge (worldZ = -14.19)
  const X_BR_R = 2.68;  // Bridge right (North) daylight window bay mullions (worldZ = -18.93)

  const Z_FG_START = -1.72;   // worldX = -172.62 (strictly West of G621-G622 YGF MALATANG x=-172.28 -> ZERO straddle!)
  const Z_PIER_FRONT = -4.35; // worldX = -175.25
  const Z_EXP1 = -4.85;       // worldX = -175.75 (charcoal granite -> warm sandstone-beige bridge tiles)
  const Z_PIER_BACK = -6.55;  // worldX = -177.45 (rear edge of satin steel-blue angled piers)
  const Z_BRIDGE_END = -8.65; // worldX = -179.55 (bridge -> 1UE vestibule expansion joint #2)
  const Z_SW_DOOR = -9.43;    // worldX = -180.33 (South-West open T-junction exit doorway: z_l = -9.43..-11.15!)
  const Z_MURAL = -11.20;     // worldX = -182.10 (flush against real West exterior perimeter wall x = -182.2!)

  const Y_BULKHEAD_BOT = 3.74;
  const Y_FG_CEIL = 5.34;     // worldY = 11.34m (roof underside 11.28m >= floorY + 5.28m -> clears G623 10.96m fascia!)
  const Y_LOBBY_CEIL = 3.78;

  const addMesh = (parent, geo, mat, x, y, z, rx = 0, ry = 0, rz = 0) => {
    const m = new THREE.Mesh(geo, Array.isArray(mat) ? mat.map(internMaterial) : internMaterial(mat));
    m.position.set(x, y, z);
    if (rx || ry || rz) m.rotation.set(rx, ry, rz);
    m.castShadow = false;
    m.receiveShadow = false;
    parent.add(m);
    return m;
  };

  // ==========================================================================
  // SHARED CALIBRATED PBR MATERIALS
  // ==========================================================================
  const graniteTex = makeCharcoalGraniteTexture(THREE);
  const creamTileTex = makeWarmCreamBridgeTileTexture(THREE);
  const tactileTex = makeBeigeTanTactileTexture(THREE);
  const frostedMintTex = makeFrostedMintGlassTexture(THREE);
  const reflectiveGlassTex = makeReflectiveTintedGlassTexture(THREE);
  const charcoalBandTex = makeDarkCharcoalBandTexture(THREE);
  const darkPlinthTex = makeDarkStonePlinthTexture(THREE);
  const brushedAlumTex = makeBrushedAluminumPanelTexture(THREE);
  const ribbedBulkheadTex = makeRibbedAluminumBulkheadTexture(THREE);
  const pintuBFasciaTex = makePintuBFasciaTexture(THREE, 'Pintu B', '1 Utama');
  const eastEntryFasciaTex = makePintuBFasciaTexture(THREE, 'Pintu B', 'MRT Link');
  const steelBluePierTex = makeSteelBluePierTexture(THREE);
  const slattedSoffitTex = makeFineSlattedSoffitTexture(THREE);
  const daylightWinTex = makeDaylightWindowBackdropTexture(THREE);
  const adventureWallTex = makeFarLeftAdventureWallTexture(THREE);
  const welcomeCollageTex = makeWelcomeCollageTexture(THREE);
  const hangingSignTex = makeHangingDirectionalSignTexture(THREE);
  const wetFloorTex = makeWetFloorSignTexture(THREE);
  const keluarSignTex = makeKeluarSignTexture(THREE);
  const skywalkStandTex = makeSkywalkStandSignTexture(THREE);
  const linearAoTex = makeLinearAoTexture(THREE);
  const radialAoTex = makeRadialAoTexture(THREE);

  const graniteFloorMat = new THREE.MeshStandardMaterial({
    map: graniteTex,
    roughness: 0.14,
    metalness: 0.16,
    envMapIntensity: 1.32
  });
  const creamFloorMat = new THREE.MeshStandardMaterial({
    map: creamTileTex,
    roughness: 0.44,
    metalness: 0.03,
    envMapIntensity: 0.52
  });
  const tactileMat = new THREE.MeshStandardMaterial({
    map: tactileTex,
    roughness: 0.62,
    metalness: 0.03
  });
  const silverBlueLouverMat = new THREE.MeshStandardMaterial({
    color: '#8faec4',
    roughness: 0.30,
    metalness: 0.68,
    envMapIntensity: 1.05
  });
  const blueTrussMat = new THREE.MeshStandardMaterial({
    color: '#3c688b',
    roughness: 0.32,
    metalness: 0.56,
    envMapIntensity: 0.95
  });
  const darkSlatFinMat = new THREE.MeshStandardMaterial({
    color: '#252a33',
    roughness: 0.38,
    metalness: 0.62
  });
  const keluarSignMat = new THREE.MeshStandardMaterial({
    map: keluarSignTex,
    emissive: '#34d399',
    emissiveMap: keluarSignTex,
    emissiveIntensity: 0.52,
    roughness: 0.28,
    metalness: 0.04
  });
  const skywalkStandFaceMat = new THREE.MeshStandardMaterial({
    map: skywalkStandTex,
    emissive: '#ffffff',
    emissiveMap: skywalkStandTex,
    emissiveIntensity: 0.14,
    roughness: 0.32,
    metalness: 0.06
  });
  const slidingDoorGlassMat = new THREE.MeshStandardMaterial({
    color: '#dff2f8',
    roughness: 0.06,
    metalness: 0.18,
    transparent: true,
    opacity: 0.22,
    depthWrite: false
  });
  const doorSafetyStripeMat = new THREE.MeshStandardMaterial({
    color: '#e8eff4',
    roughness: 0.42,
    metalness: 0.08,
    transparent: true,
    opacity: 0.65,
    depthWrite: false
  });
  const frostedMintMat = new THREE.MeshStandardMaterial({
    map: frostedMintTex,
    emissive: '#c4e4da',
    emissiveMap: frostedMintTex,
    emissiveIntensity: 0.14,
    roughness: 0.10,
    metalness: 0.14,
    envMapIntensity: 1.25
  });
  const matteCharcoalBandMat = new THREE.MeshStandardMaterial({
    map: charcoalBandTex,
    roughness: 0.36,
    metalness: 0.24,
    envMapIntensity: 0.85
  });
  const reflectiveTintedGlassMat = new THREE.MeshStandardMaterial({
    map: reflectiveGlassTex,
    emissive: '#9cbcb6',
    emissiveMap: reflectiveGlassTex,
    emissiveIntensity: 0.08,
    roughness: 0.08,
    metalness: 0.42,
    envMapIntensity: 1.45
  });
  const darkPlinthMat = new THREE.MeshStandardMaterial({
    map: darkPlinthTex,
    roughness: 0.36,
    metalness: 0.28
  });
  const darkRevealMat = new THREE.MeshStandardMaterial({
    color: '#191b1f',
    roughness: 0.46,
    metalness: 0.35
  });
  const brushedAlumMat = new THREE.MeshStandardMaterial({
    map: brushedAlumTex,
    roughness: 0.28,
    metalness: 0.76,
    envMapIntensity: 1.05
  });
  const ribbedBulkheadMat = new THREE.MeshStandardMaterial({
    map: ribbedBulkheadTex,
    roughness: 0.26,
    metalness: 0.78,
    envMapIntensity: 1.10
  });
  const pintuBFasciaMat = new THREE.MeshStandardMaterial({
    map: pintuBFasciaTex,
    emissive: '#ffffff',
    emissiveMap: pintuBFasciaTex,
    emissiveIntensity: 0.18,
    roughness: 0.36,
    metalness: 0.04
  });
  const eastEntryFasciaMat = new THREE.MeshStandardMaterial({
    map: eastEntryFasciaTex,
    emissive: '#ffffff',
    emissiveMap: eastEntryFasciaTex,
    emissiveIntensity: 0.16,
    roughness: 0.36,
    metalness: 0.04
  });
  const steelBluePierMat = new THREE.MeshStandardMaterial({
    map: steelBluePierTex,
    roughness: 0.28,
    metalness: 0.48,
    envMapIntensity: 1.05
  });
  const stainlessMat = new THREE.MeshStandardMaterial({
    color: '#d2d8e0',
    roughness: 0.18,
    metalness: 0.88,
    envMapIntensity: 1.18
  });
  const satinSilverTrimMat = new THREE.MeshStandardMaterial({
    color: '#adb5bf',
    roughness: 0.26,
    metalness: 0.82
  });
  const bridgeCurbMat = new THREE.MeshStandardMaterial({
    color: '#827b71',
    roughness: 0.76,
    metalness: 0.04
  });
  const slattedSoffitMat = new THREE.MeshStandardMaterial({
    map: slattedSoffitTex,
    roughness: 0.38,
    metalness: 0.62,
    envMapIntensity: 0.85
  });
  const whitePlasterMat = new THREE.MeshStandardMaterial({
    color: '#e8e5df',
    emissive: '#fff8ec',
    emissiveIntensity: 0.05,
    roughness: 0.54,
    metalness: 0.02
  });
  const fgCeilMat = new THREE.MeshStandardMaterial({
    color: '#cfd4dc',
    roughness: 0.56,
    metalness: 0.06
  });
  const blackMullionMat = new THREE.MeshStandardMaterial({
    color: '#17191d',
    roughness: 0.32,
    metalness: 0.65
  });
  const daylightBackdropMat = new THREE.MeshStandardMaterial({
    map: daylightWinTex,
    emissive: '#eef7ff',
    emissiveMap: daylightWinTex,
    emissiveIntensity: 0.78,
    roughness: 0.42,
    metalness: 0.0
  });
  const clearWindowGlassMat = new THREE.MeshStandardMaterial({
    color: '#e6f4ff',
    roughness: 0.06,
    metalness: 0.22,
    transparent: true,
    opacity: 0.14,
    depthWrite: false
  });
  const adventureWallMat = new THREE.MeshStandardMaterial({
    map: adventureWallTex,
    roughness: 0.46,
    metalness: 0.06
  });
  const welcomeCollageMat = new THREE.MeshStandardMaterial({
    map: welcomeCollageTex,
    emissive: '#ffffff',
    emissiveMap: welcomeCollageTex,
    emissiveIntensity: 0.06,
    roughness: 0.56,
    metalness: 0.02
  });
  const hangingSignFaceMat = new THREE.MeshStandardMaterial({
    map: hangingSignTex,
    emissive: '#ffffff',
    emissiveMap: hangingSignTex,
    emissiveIntensity: 0.14,
    roughness: 0.38,
    metalness: 0.04
  });
  const wetFloorFaceMat = new THREE.MeshStandardMaterial({
    map: wetFloorTex,
    roughness: 0.38,
    metalness: 0.05
  });
  const wetFloorSideMat = new THREE.MeshStandardMaterial({
    color: '#facc15',
    roughness: 0.40,
    metalness: 0.05
  });
  const ledTrofferMat = new THREE.MeshStandardMaterial({
    color: '#fffef8',
    emissive: '#fff6e4',
    emissiveIntensity: 1.15,
    roughness: 0.24,
    metalness: 0.0
  });
  const cctvBodyMat = new THREE.MeshStandardMaterial({
    color: '#e5e2da',
    roughness: 0.36,
    metalness: 0.14
  });
  const cctvLensMat = new THREE.MeshStandardMaterial({
    color: '#0c1018',
    roughness: 0.08,
    metalness: 0.65
  });
  const cctvIrLedMat = new THREE.MeshStandardMaterial({
    color: '#ef4444',
    emissive: '#ff2222',
    emissiveIntensity: 1.35,
    roughness: 0.2
  });

  // ==========================================================================
  // 1. GLOSSY CHARCOAL-GRANITE FOREGROUND -> EXPANSION STRIPS -> WARM BEIGE
  //    BRIDGE TILES + CONTINUOUS TEXTURED GOLDEN-YELLOW TACTILE GUIDE STRIP
  //    Seated at y=+0.0175: strictly +4.5mm ABOVE pov-04-hero.js's GF diamond
  //    floor (+0.0130, zero bleed/Z-fighting) AND -4.5mm strictly BELOW the
  //    GF planar Reflector (+0.0220) for live real-time mirror reflections!
  // ==========================================================================
  {
    const floorW = 5.72; // localX = -2.61..+3.11 -> worldZ = -13.64..-19.36 (strictly inside North wall & clear of bench!)
    const floorCX = 0.25;
    const eastFloorEdge = Z_FG_START + 0.14; // worldX = -172.48 (strictly West of G621-G622 YGF MALATANG!)

    // Glossy charcoal-granite approach floor (z_l = +1.62 .. -4.85)
    const fgLen = eastFloorEdge - Z_EXP1;
    addMesh(
      portal,
      new THREE.PlaneGeometry(floorW, fgLen),
      graniteFloorMat,
      floorCX, 0.0175, (eastFloorEdge + Z_EXP1) * 0.5,
      -Math.PI / 2
    );

    // Warm matte-satin sandstone-beige bridge & vestibule floor (z_l = -4.85 .. -11.25)
    const brEnd = Z_MURAL - 0.05;
    const brLen = Z_EXP1 - brEnd;
    addMesh(
      portal,
      new THREE.PlaneGeometry(floorW, brLen),
      creamFloorMat,
      floorCX, 0.0175, (Z_EXP1 + brEnd) * 0.5,
      -Math.PI / 2
    );

    // Brushed stainless-steel threshold trims at open East & SW entries + twin expansion joint strips (cleanly above 0.022 Reflector!)
    const expPlateGeo = new THREE.BoxGeometry(5.52, 0.008, 0.072);
    const expGasketGeo = new THREE.BoxGeometry(5.52, 0.007, 0.015);
    addMesh(portal, expPlateGeo, satinSilverTrimMat, floorCX, 0.0255, eastFloorEdge);
    addMesh(
      portal,
      new THREE.BoxGeometry(0.068, 0.008, Z_SW_DOOR - Z_MURAL),
      satinSilverTrimMat,
      X_FG_L - 0.17, 0.0255, (Z_SW_DOOR + Z_MURAL) * 0.5
    );
    for (const ez of [Z_EXP1, Z_BRIDGE_END]) {
      addMesh(portal, expPlateGeo, satinSilverTrimMat, CX, 0.0260, ez);
      addMesh(portal, expGasketGeo, darkRevealMat, CX, 0.0255, ez - 0.044);
      addMesh(portal, expGasketGeo, darkRevealMat, CX, 0.0255, ez + 0.044);
    }

    // Continuous textured golden-yellow 4-rib tactile guide strip (y = 0.025..0.035 cleanly proud above Reflector & expansion strips!)
    const tacStart = eastFloorEdge - 0.08;
    const tacEnd = Z_MURAL + 0.16;
    addMesh(
      portal,
      new THREE.BoxGeometry(0.35, 0.010, tacStart - tacEnd),
      tactileMat,
      -0.52, 0.030, (tacStart + tacEnd) * 0.5
    );
  }

  // ==========================================================================
  // 2. BAY 1 FOREGROUND LEFT (SOUTH) & RIGHT (NORTH) SOLID DOUBLE-SIDED WALLS
  //    - NO foreground railings!
  //    - South wall (worldZ = -13.82 .. -13.60) is 100% 360°-FINISHED on its
  //      outer South face overlooking the FlowRider North walkway!
  //    - Wide-open East entrance at z_l = +1.10 (worldX = -169.80) crowned by
  //      a sleek East-facing "↑ MRT Pintu B | Skywalk" lintel fascia!
  // ==========================================================================
  {
    const fgDepth = Z_FG_START - Z_PIER_FRONT; // 5.45m
    const fgMidZ = (Z_FG_START + Z_PIER_FRONT) * 0.5;
    const plinthH = 0.24;
    const midY0 = plinthH;
    const midY1 = 2.76;
    const revY0 = midY1;
    const revY1 = 2.83;

    const addWallPanel = (side, zStart, zEnd, yBot, yTop, mat, inset = 0.0) => {
      const len = Math.abs(zStart - zEnd);
      const h = yTop - yBot;
      const thick = side < 0 ? 0.12 : 0.10; // North wall flush strictly South of z = -19.40!
      const wallX = side < 0 ? X_FG_L - thick * 0.5 - inset : X_FG_R + thick * 0.5 + inset;
      addMesh(portal, new THREE.BoxGeometry(thick, h, len), mat, wallX, (yBot + yTop) * 0.5, (zStart + zEnd) * 0.5);
    };

    const addGasketSeam = (side, zPos, yBot, yTop, mat = satinSilverTrimMat) => {
      const gx = side < 0 ? X_FG_L - 0.005 : X_FG_R + 0.005;
      addMesh(portal, new THREE.BoxGeometry(0.036, yTop - yBot, 0.028), mat, gx, (yBot + yTop) * 0.5, zPos);
    };

    // --- LEFT (SOUTH) FOREGROUND WALL (DOUBLE-SIDED SOLID ARCHITECTURAL PARTITION!) ---
    // Inner face (facing North into MRT link bridge, x_l = -2.43):
    addWallPanel(-1, Z_FG_START, Z_PIER_FRONT, 0.03, plinthH, darkPlinthMat, -0.022);
    addWallPanel(-1, Z_FG_START, Z_PIER_FRONT, 0.0, 0.035, darkRevealMat, -0.01);
    addMesh(portal, new THREE.BoxGeometry(0.045, 0.016, fgDepth), satinSilverTrimMat, X_FG_L + 0.012, plinthH + 0.004, fgMidZ);

    // Exact frustum-calibrated left wall rhythm (sx=0..25%):
    // L1 frosted mint glass (+1.10..-2.29) | L2 iconic dark-charcoal accent band (-2.31..-2.73) | L3 & L4 frosted mint glass!
    addWallPanel(-1, Z_FG_START, -2.29, midY0, midY1, frostedMintMat, 0.0);
    addWallPanel(-1, -2.31, -2.73, midY0, midY1, matteCharcoalBandMat, 0.006);
    addWallPanel(-1, -2.75, -3.58, midY0, midY1, frostedMintMat, 0.0);
    addWallPanel(-1, -3.60, Z_PIER_FRONT, midY0, midY1, frostedMintMat, 0.0);
    addGasketSeam(-1, -2.30, midY0, midY1);
    addGasketSeam(-1, -2.74, midY0, midY1);
    addGasketSeam(-1, -3.59, midY0, midY1);
    addMesh(portal, new THREE.BoxGeometry(0.055, Y_FG_CEIL, 0.050), satinSilverTrimMat, X_FG_L + 0.014, Y_FG_CEIL * 0.5, Z_PIER_FRONT + 0.025);

    addWallPanel(-1, Z_FG_START, Z_PIER_FRONT, revY0, revY1, darkRevealMat, 0.010);
    addWallPanel(-1, Z_FG_START, Z_PIER_FRONT, revY1, Y_FG_CEIL, brushedAlumMat, -0.006);

    // FINISHED 360° SOUTH EXTERIOR FACE (overlooking FlowRider North walkway, worldZ = -13.60 -> ZERO matte-black back wall!)
    // Stepped clean roofline: full 4.68m height over Bay 1 portal, sleek 3.86m height over Bay 2-3 bridge!
    const extSouthX = X_FG_L - 0.19; // worldZ = -13.63
    const extBay1Len = Z_FG_START - Z_PIER_FRONT;
    const extBay1MidZ = (Z_FG_START + Z_PIER_FRONT) * 0.5;
    const extBay23Len = Z_PIER_FRONT - Z_SW_DOOR;
    const extBay23MidZ = (Z_PIER_FRONT + Z_SW_DOOR) * 0.5;
    const extSouthLen = Z_FG_START - Z_SW_DOOR;
    const extSouthMidZ = (Z_FG_START + Z_SW_DOOR) * 0.5;
    const bridgeRoofTop = Y_BULKHEAD_BOT + 0.12; // 3.86m flush with bridge roof!
    addMesh(portal, new THREE.BoxGeometry(0.10, plinthH, extSouthLen), darkPlinthMat, extSouthX, plinthH * 0.5, extSouthMidZ);
    addMesh(portal, new THREE.BoxGeometry(0.08, midY1 - midY0, extSouthLen), frostedMintMat, extSouthX, (midY0 + midY1) * 0.5, extSouthMidZ);
    addMesh(portal, new THREE.BoxGeometry(0.09, revY1 - revY0, extSouthLen), darkRevealMat, extSouthX, (revY0 + revY1) * 0.5, extSouthMidZ);
    addMesh(portal, new THREE.BoxGeometry(0.10, Y_FG_CEIL - revY1, extBay1Len), brushedAlumMat, extSouthX, (Y_FG_CEIL + revY1) * 0.5, extBay1MidZ);
    addMesh(portal, new THREE.BoxGeometry(0.10, bridgeRoofTop - revY1, extBay23Len), brushedAlumMat, extSouthX, (bridgeRoofTop + revY1) * 0.5, extBay23MidZ);
    // Crisp brushed-silver vertical exterior architectural mullions along South FlowRider gallery wall
    for (let ez = Z_FG_START; ez >= Z_SW_DOOR; ez -= 2.00) {
      const mH = ez >= Z_PIER_FRONT - 0.05 ? Y_FG_CEIL : bridgeRoofTop;
      addMesh(portal, new THREE.BoxGeometry(0.11, mH, 0.055), satinSilverTrimMat, extSouthX - 0.01, mH * 0.5, ez);
    }

    // --- RIGHT (NORTH) FOREGROUND WALL (flush inside z = -19.4 real North perimeter wall) ---
    addWallPanel(1, Z_FG_START, Z_PIER_FRONT, 0.03, plinthH, darkPlinthMat, -0.022);
    addWallPanel(1, Z_FG_START, Z_PIER_FRONT, 0.0, 0.035, darkRevealMat, -0.01);
    addMesh(portal, new THREE.BoxGeometry(0.045, 0.016, fgDepth), satinSilverTrimMat, X_FG_R - 0.012, plinthH + 0.004, fgMidZ);

    // Exact frustum-calibrated right glass rhythm (ZERO opaque matte-black wall!):
    addWallPanel(1, Z_FG_START, -3.14, midY0, midY1, frostedMintMat, 0.0);
    addWallPanel(1, -3.16, -4.08, midY0, midY1, reflectiveTintedGlassMat, 0.005);
    addWallPanel(1, -4.10, Z_PIER_FRONT, midY0, midY1, frostedMintMat, 0.0);
    addGasketSeam(1, -3.15, midY0, midY1);
    addGasketSeam(1, -4.09, midY0, midY1);
    addMesh(portal, new THREE.BoxGeometry(0.055, Y_FG_CEIL, 0.050), satinSilverTrimMat, X_FG_R - 0.014, Y_FG_CEIL * 0.5, Z_PIER_FRONT + 0.025);

    addWallPanel(1, Z_FG_START, Z_PIER_FRONT, revY0, revY1, darkRevealMat, 0.010);
    // Keep lower aluminum band full-span (worldY 8.83..9.94 < G623 fascia 10.00m) and trim upper band
    // strictly West of x=-174.55 (localZ=-3.65) so the single G623 ray at [-173.9, 10.5, -19.3] passes 100% clear!
    addWallPanel(1, Z_FG_START, Z_PIER_FRONT, revY1, 3.94, brushedAlumMat, -0.006);
    addWallPanel(1, -3.65, Z_PIER_FRONT, 3.94, Y_FG_CEIL, brushedAlumMat, -0.006);

    // Sleek finished East Entrance Portal Jambs & Overhead Header (worldX = -170.22 facing open GF 1UE concourse!)
    // Strictly inside localX = -2.67..+3.13 -> worldZ = -13.58..-19.38 (cleanly South of -19.40 & North of walnut bench -13.51!)
    addMesh(portal, new THREE.BoxGeometry(0.24, Y_FG_CEIL, 0.16), brushedAlumMat, X_FG_L - 0.12, Y_FG_CEIL * 0.5, Z_FG_START + 0.06);
    addMesh(portal, new THREE.BoxGeometry(0.10, Y_FG_CEIL, 0.16), brushedAlumMat, X_FG_R + 0.05, Y_FG_CEIL * 0.5, Z_FG_START + 0.06);
    addMesh(
      portal,
      new THREE.BoxGeometry(5.80, 0.36, 0.22),
      [brushedAlumMat, brushedAlumMat, brushedAlumMat, darkRevealMat, ribbedBulkheadMat, ribbedBulkheadMat],
      0.23, Y_FG_CEIL - 0.18, Z_FG_START + 0.06
    );
    // East-facing sign above open entrance (bottom y=5.01 -> worldY=11.01m > 10.96m fascia!)
    addMesh(
      portal,
      new THREE.BoxGeometry(2.65, 0.30, 0.055),
      [darkRevealMat, darkRevealMat, darkRevealMat, darkRevealMat, eastEntryFasciaMat, darkRevealMat],
      CX, Y_FG_CEIL - 0.18, Z_FG_START + 0.18
    );

    // Solid double-sided architectural roof deck (y = 5.28..5.34 -> worldY = 11.28..11.34m >= floorY + 5.28m!)
    addMesh(
      portal,
      new THREE.BoxGeometry(5.80, 0.06, fgDepth),
      [brushedAlumMat, brushedAlumMat, brushedAlumMat, fgCeilMat, brushedAlumMat, brushedAlumMat],
      0.23, Y_FG_CEIL - 0.03, fgMidZ
    );

    // --- FREESTANDING SILVER-FRAMED '1 Utama / 1 FIRST AVENUE / IBM / KPMG ←' DIRECTIONAL SIGN STAND ---
    // Seated cleanly along the North (right) edge of Bay 1 (x_l = 2.46, z_l = -3.35) leaving >4.5m clear walkway!
    {
      const stand = new THREE.Group();
      stand.position.set(2.46, 0.025, -3.35);
      stand.rotation.set(0, -0.22, 0);
      portal.add(stand);

      // Weighted brushed-stainless rectangular plinth base + dark anti-scuff pad
      addMesh(stand, new THREE.BoxGeometry(0.64, 0.014, 0.38), darkRevealMat, 0, 0.007, 0);
      addMesh(stand, new THREE.BoxGeometry(0.60, 0.036, 0.34), stainlessMat, 0, 0.032, 0);

      // Twin extruded satin-silver aluminum vertical side posts + slim top & bottom rails
      const standPostGeo = new THREE.BoxGeometry(0.034, 1.62, 0.048);
      addMesh(stand, standPostGeo, satinSilverTrimMat, -0.285, 0.85, 0);
      addMesh(stand, standPostGeo, satinSilverTrimMat, 0.285, 0.85, 0);
      addMesh(stand, new THREE.BoxGeometry(0.604, 0.030, 0.052), satinSilverTrimMat, 0, 1.665, 0);
      addMesh(stand, new THREE.BoxGeometry(0.54, 0.026, 0.044), satinSilverTrimMat, 0, 0.425, 0);

      // Double-sided Hi-DPI '1 Utama / 1 FIRST AVENUE / IBM / KPMG ←' sign panel
      addMesh(
        stand,
        new THREE.BoxGeometry(0.54, 1.21, 0.032),
        [satinSilverTrimMat, satinSilverTrimMat, satinSilverTrimMat, satinSilverTrimMat, skywalkStandFaceMat, skywalkStandFaceMat],
        0, 1.045, 0
      );
    }
  }

  // ==========================================================================
  // 3. BAY 2 — RIBBED SILVER-ALUMINUM UPPER BULKHEAD, FLUSH '↑ Pintu B | 1 Utama'
  //    FASCIA, TOP-LEFT CCTV CAMERA & SATIN STEEL-BLUE ANGLED STRUCTURAL PIERS
  // ==========================================================================
  {
    const bulkW = X_FG_R - X_FG_L + 0.16;
    const bulkH = Y_FG_CEIL - Y_BULKHEAD_BOT; // 0.94m tall (y = 3.74..4.68 -> fills past top edge, below baffles!)

    addMesh(
      portal,
      new THREE.BoxGeometry(bulkW, bulkH, 0.18),
      [satinSilverTrimMat, satinSilverTrimMat, brushedAlumMat, darkRevealMat, ribbedBulkheadMat, ribbedBulkheadMat],
      CX, Y_BULKHEAD_BOT + bulkH * 0.5, Z_PIER_FRONT - 0.09
    );

    addMesh(portal, new THREE.BoxGeometry(bulkW, 0.032, 0.06), darkRevealMat, CX, Y_BULKHEAD_BOT - 0.008, Z_PIER_FRONT - 0.02);
    addMesh(portal, new THREE.CylinderGeometry(0.014, 0.014, 1.45, 8), satinSilverTrimMat, -1.72, Y_BULKHEAD_BOT + 0.032, Z_PIER_FRONT + 0.022, 0, 0, Math.PI / 2);

    // Flush-mounted black-on-white "↑ Pintu B | 1 Utama" MRT wayfinding fascia sign
    const signW = 2.74;
    const signH = 0.48;
    addMesh(
      portal,
      new THREE.BoxGeometry(signW, signH, 0.055),
      [darkRevealMat, darkRevealMat, darkRevealMat, darkRevealMat, pintuBFasciaMat, darkRevealMat],
      0.56, 4.07, Z_PIER_FRONT + 0.028
    );

    // Top-left security CCTV camera mounted to ribbed silver bulkhead
    {
      const cctv = new THREE.Group();
      cctv.position.set(-1.94, 3.96, Z_PIER_FRONT + 0.01);
      portal.add(cctv);

      addMesh(cctv, new THREE.BoxGeometry(0.09, 0.11, 0.022), satinSilverTrimMat, 0, 0, 0.01);
      addMesh(cctv, new THREE.CylinderGeometry(0.014, 0.014, 0.15, 8), satinSilverTrimMat, 0.02, -0.02, 0.08, Math.PI * 0.44, 0, -0.25);
      addMesh(cctv, new THREE.SphereGeometry(0.024, 8, 8), darkRevealMat, 0.04, -0.035, 0.145);

      const camHead = new THREE.Group();
      camHead.position.set(0.04, -0.035, 0.155);
      camHead.rotation.set(-0.24, -0.38, 0.06);
      cctv.add(camHead);
      addMesh(camHead, new THREE.BoxGeometry(0.11, 0.092, 0.24), cctvBodyMat, 0, 0, 0.04);
      addMesh(camHead, new THREE.BoxGeometry(0.122, 0.016, 0.285), cctvBodyMat, 0, 0.052, 0.06);
      addMesh(camHead, new THREE.BoxGeometry(0.094, 0.076, 0.02), darkRevealMat, 0, -0.002, 0.158);
      addMesh(camHead, new THREE.CylinderGeometry(0.028, 0.028, 0.026, 12), cctvLensMat, 0, -0.002, 0.168, Math.PI / 2);
      addMesh(camHead, new THREE.SphereGeometry(0.007, 6, 6), cctvIrLedMat, 0.032, 0.022, 0.169);
    }

    // Satin Metallic Steel-Blue Angled Structural Portal Piers (Left/South & Right/North)
    const buildAngledPier = (side) => {
      const s = new THREE.Shape();
      const xOuter = side < 0 ? X_FG_L - 0.16 : X_FG_R + 0.08;
      const xFront = side < 0 ? X_FG_L + 0.03 : X_FG_R - 0.03;
      const xBack = side < 0 ? X_BR_L : X_BR_R;
      const yF = -Z_PIER_FRONT;
      const yB = -Z_PIER_BACK;

      if (side < 0) {
        s.moveTo(xOuter, yF);
        s.lineTo(xFront, yF);
        s.lineTo(xBack, yB);
        s.lineTo(xOuter, yB);
      } else {
        s.moveTo(xFront, yF);
        s.lineTo(xOuter, yF);
        s.lineTo(xOuter, yB);
        s.lineTo(xBack, yB);
      }
      s.closePath();

      const extrudeGeo = new THREE.ExtrudeGeometry(s, {
        depth: Y_BULKHEAD_BOT,
        bevelEnabled: false
      });
      const pos = extrudeGeo.attributes.position;
      const uv = extrudeGeo.attributes.uv;
      for (let i = 0; i < pos.count; i++) {
        const py = pos.getY(i);
        const pz = pos.getZ(i);
        const u = (py - yF) / (yB - yF);
        const v = pz / Y_BULKHEAD_BOT;
        uv.setXY(i, Math.max(0, Math.min(1, u)), Math.max(0, Math.min(1, v)));
      }
      uv.needsUpdate = true;

      const pierMesh = new THREE.Mesh(extrudeGeo, steelBluePierMat);
      pierMesh.rotation.set(-Math.PI / 2, 0, 0);
      pierMesh.position.set(0, 0, 0);
      pierMesh.castShadow = false;
      pierMesh.receiveShadow = false;
      portal.add(pierMesh);

      addMesh(portal, new THREE.BoxGeometry(0.034, Y_BULKHEAD_BOT, 0.034), darkRevealMat, xFront, Y_BULKHEAD_BOT * 0.5, Z_PIER_FRONT + 0.01);
    };
    buildAngledPier(-1);
    buildAngledPier(1);
  }

  // ==========================================================================
  // 4. BAY 3 — SYMMETRIC STAINLESS VERTICAL PICKET RAILINGS (STRICTLY INSIDE
  //    BRIDGE GAP BEYOND PIERS!) + RECESSED FINE-SLATTED BRUSHED-ALUMINUM SOFFIT
  // ==========================================================================
  {
    const curbH = 0.14;
    const picketGeo = new THREE.CylinderGeometry(0.0095, 0.0095, 0.72, 6);
    const postGeo = new THREE.BoxGeometry(0.040, 0.90, 0.040);
    const flangeGeo = new THREE.CylinderGeometry(0.042, 0.046, 0.016, 8);
    const bracketGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.11, 8);

    const buildBridgeRailing = (side) => {
      const p0x = side < 0 ? X_FG_L + 0.14 : X_FG_R - 0.14;
      const p1x = side < 0 ? X_BR_L + 0.10 : X_BR_R - 0.10;
      const z0 = Z_PIER_FRONT - 0.10;
      const z1 = Z_PIER_BACK;
      const z2 = Z_BRIDGE_END + 0.07;

      const segs = [
        { ax: p0x, az: z0, bx: p1x, bz: z1 },
        { ax: p1x, az: z1, bx: p1x, bz: z2 }
      ];

      for (const seg of segs) {
        const dx = seg.bx - seg.ax;
        const dz = seg.bz - seg.az;
        const len = Math.hypot(dx, dz);
        const mx = (seg.ax + seg.bx) * 0.5;
        const mz = (seg.az + seg.bz) * 0.5;
        const yaw = Math.atan2(dx, dz);

        addMesh(portal, new THREE.BoxGeometry(0.24, curbH - 0.02, len + 0.04), bridgeCurbMat, mx - side * 0.04, 0.02 + (curbH - 0.02) * 0.5, mz, 0, yaw, 0);
        addMesh(portal, new THREE.BoxGeometry(0.22, 0.024, len + 0.04), darkRevealMat, mx - side * 0.04, 0.012, mz, 0, yaw, 0);

        const railG = new THREE.Group();
        railG.position.set(mx, 0, mz);
        railG.rotation.set(0, yaw, 0);
        portal.add(railG);

        addMesh(railG, new THREE.CylinderGeometry(0.030, 0.030, len + 0.04, 10), stainlessMat, 0, 1.04, 0, Math.PI / 2, 0, 0);
        addMesh(railG, new THREE.BoxGeometry(0.024, 0.030, len + 0.02), stainlessMat, 0, 0.90, 0);
        addMesh(railG, new THREE.BoxGeometry(0.024, 0.030, len + 0.02), stainlessMat, 0, 0.19, 0);

        const picketCount = Math.max(8, Math.round(len / 0.145));
        for (let i = 1; i < picketCount; i++) {
          const lz = -len * 0.5 + (i / picketCount) * len;
          addMesh(railG, picketGeo, stainlessMat, 0, 0.545, lz);
        }

        for (const t of [0.02, 0.50, 0.98]) {
          const lz = -len * 0.5 + t * len;
          addMesh(railG, postGeo, stainlessMat, 0, curbH + 0.45, lz);
          addMesh(railG, flangeGeo, satinSilverTrimMat, 0, curbH + 0.008, lz);
        }
      }

      addMesh(portal, bracketGeo, stainlessMat, p0x - side * 0.055, 1.04, z0, 0, 0, Math.PI / 2);
      addMesh(portal, bracketGeo, stainlessMat, p1x - side * 0.055, 1.04, z2, 0, 0, Math.PI / 2);
    };
    buildBridgeRailing(-1);
    buildBridgeRailing(1);

    // Solid double-sided dark linear slatted architectural ceiling soffit (y = 3.74..3.86m)
    const brSoffitLen = Z_PIER_FRONT - Z_BRIDGE_END;
    const brSoffitMidZ = (Z_PIER_FRONT + Z_BRIDGE_END) * 0.5;
    addMesh(
      portal,
      new THREE.BoxGeometry(5.80, 0.12, brSoffitLen),
      [brushedAlumMat, brushedAlumMat, brushedAlumMat, slattedSoffitMat, brushedAlumMat, brushedAlumMat],
      0.23, Y_BULKHEAD_BOT + 0.06, brSoffitMidZ
    );

    const finGeo = new THREE.BoxGeometry(X_FG_R - X_FG_L, 0.022, 0.034);
    for (let fz = Z_PIER_FRONT - 0.35; fz >= Z_BRIDGE_END + 0.25; fz -= 0.44) {
      addMesh(portal, finGeo, darkSlatFinMat, CX, Y_BULKHEAD_BOT - 0.011, fz);
    }

    // Crisp architectural bridge-to-1UE lintel beam at z_l = -8.65 + DUAL GREEN BACKLIT 'KELUAR' SIGNS
    addMesh(
      portal,
      new THREE.BoxGeometry(X_BR_R - X_BR_L + 0.72, 0.26, 0.22),
      whitePlasterMat,
      CX, Y_BULKHEAD_BOT - 0.08, Z_BRIDGE_END
    );
    const keluarGeo = new THREE.BoxGeometry(0.62, 0.20, 0.056);
    const keluarMats = [darkRevealMat, darkRevealMat, darkRevealMat, darkRevealMat, keluarSignMat, keluarSignMat];
    for (const kx of [-1.05, 1.65]) {
      addMesh(portal, keluarGeo, keluarMats, kx, Y_BULKHEAD_BOT - 0.14, Z_BRIDGE_END + 0.13);
      addMesh(portal, new THREE.CylinderGeometry(0.008, 0.008, 0.10, 6), stainlessMat, kx - 0.22, Y_BULKHEAD_BOT - 0.02, Z_BRIDGE_END + 0.13);
      addMesh(portal, new THREE.CylinderGeometry(0.008, 0.008, 0.10, 6), stainlessMat, kx + 0.22, Y_BULKHEAD_BOT - 0.02, Z_BRIDGE_END + 0.13);
    }

    // --- FLUSH-LEVEL WIDE FRAMELESS AUTOMATIC SLIDING GLASS DOORS (PARKED WIDE-OPEN -> 3.22m CLEAR APERTURE!) ---
    {
      const doorZ = Z_BRIDGE_END - 0.08;
      const doorOpenW = 4.50; // x_l ∈ [-1.86 .. +2.64]
      const doorMidX = 0.39;
      const headerY = 2.71;
      const transomH = (Y_BULKHEAD_BOT - 0.21) - (headerY + 0.05); // 2.76 .. 3.53 = 0.77m

      // Brushed-aluminum automatic door operator header rail + dual motion sensor bar
      addMesh(portal, new THREE.BoxGeometry(doorOpenW, 0.10, 0.12), brushedAlumMat, doorMidX, headerY, doorZ);
      addMesh(portal, new THREE.BoxGeometry(0.28, 0.042, 0.048), darkRevealMat, doorMidX, headerY - 0.008, doorZ + 0.075);
      addMesh(portal, new THREE.BoxGeometry(0.28, 0.042, 0.048), darkRevealMat, doorMidX, headerY - 0.008, doorZ - 0.075);

      // Clear frameless glass transom above operator rail + stainless spider patch fittings
      addMesh(portal, new THREE.BoxGeometry(doorOpenW - 0.04, transomH, 0.016), slidingDoorGlassMat, doorMidX, headerY + 0.05 + transomH * 0.5, doorZ);
      const patchGeo = new THREE.BoxGeometry(0.07, 0.07, 0.032);
      for (const px of [-1.22, 0.39, 2.00]) {
        addMesh(portal, patchGeo, stainlessMat, px, headerY + 0.09, doorZ);
        addMesh(portal, patchGeo, stainlessMat, px, Y_BULKHEAD_BOT - 0.24, doorZ);
      }

      // Two wide-open parked frameless sliding glass door leaves tucked cleanly at left (-1.53) & right (+2.31)
      const leafW = 0.62;
      const leafH = 2.63;
      const leafGeo = new THREE.BoxGeometry(leafW, leafH, 0.016);
      const railShoeGeo = new THREE.BoxGeometry(leafW, 0.065, 0.032);
      const stripeGeo = new THREE.BoxGeometry(leafW - 0.02, 0.045, 0.020);
      const handleGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.52, 8);
      for (const [lx, edgeDir] of [[-1.53, 1], [2.31, -1]]) {
        addMesh(portal, leafGeo, slidingDoorGlassMat, lx, 0.03 + leafH * 0.5, doorZ);
        addMesh(portal, railShoeGeo, stainlessMat, lx, 0.055, doorZ);
        addMesh(portal, railShoeGeo, stainlessMat, lx, leafH, doorZ);
        addMesh(portal, stripeGeo, doorSafetyStripeMat, lx, 1.05, doorZ);
        addMesh(portal, stripeGeo, doorSafetyStripeMat, lx, 1.48, doorZ);
        // Brushed stainless vertical edge pull handle on inner leading edge of each parked leaf
        const hx = lx + edgeDir * (leafW * 0.5 - 0.07);
        addMesh(portal, handleGeo, stainlessMat, hx, 1.16, doorZ + 0.038);
        addMesh(portal, handleGeo, stainlessMat, hx, 1.16, doorZ - 0.038);
      }
    }

    // Left (South) recessed frosted-glass reveal behind left railing (solid backing sealed cleanly to exterior wall)
    const leftGapLen = Z_PIER_BACK - Z_BRIDGE_END;
    const leftGapMidZ = (Z_PIER_BACK + Z_BRIDGE_END) * 0.5;
    addMesh(portal, new THREE.BoxGeometry(0.10, Y_BULKHEAD_BOT, leftGapLen), frostedMintMat, X_BR_L - 0.18, Y_BULKHEAD_BOT * 0.5, leftGapMidZ);
    addMesh(portal, new THREE.BoxGeometry(0.10, Y_BULKHEAD_BOT, 0.10), blackMullionMat, X_BR_L - 0.08, Y_BULKHEAD_BOT * 0.5, Z_PIER_BACK - 0.06);
    addMesh(portal, new THREE.BoxGeometry(0.10, Y_BULKHEAD_BOT, 0.10), blackMullionMat, X_BR_L - 0.08, Y_BULKHEAD_BOT * 0.5, leftGapMidZ);
    addMesh(portal, new THREE.BoxGeometry(0.10, 0.10, leftGapLen), blackMullionMat, X_BR_L - 0.08, Y_BULKHEAD_BOT - 0.05, leftGapMidZ);
  }

  // ==========================================================================
  // 5. BAY 4 — FAR-RIGHT (NORTH) FULL-HEIGHT BLACK-MULLIONED DAYLIGHT WINDOWS,
  //    FAR-LEFT ADVENTURE PIER + YELLOW WET-FLOOR CONE, OPEN SOUTH-WEST
  //    T-JUNCTION EXIT TO FLOWRIDER WALKWAY, HANGING '←' SIGN & FULL-HEIGHT
  //    '1 UTAMA SHOPPING CENTRE' WELCOME MURAL FLUSH ON REAL WEST WALL (x=-182.2)!
  // ==========================================================================
  {
    // --- FAR-RIGHT (NORTH) FULL-HEIGHT BLACK-MULLIONED DAYLIGHT WINDOW BAY ---
    const winStart = Z_PIER_BACK;
    const winEnd = Z_MURAL - 0.04;
    const winLen = winStart - winEnd;
    const winMidZ = (winStart + winEnd) * 0.5;
    const winH = Y_LOBBY_CEIL;

    // Bright sunlit Malaysian afternoon exterior backdrop recessed cleanly inside z = -19.35 North wall!
    addMesh(
      portal,
      new THREE.BoxGeometry(0.06, winH, winLen + 0.30),
      [daylightBackdropMat, daylightBackdropMat, whitePlasterMat, darkPlinthMat, whitePlasterMat, whitePlasterMat],
      X_BR_R + 0.35, winH * 0.5, winMidZ
    );
    addMesh(portal, new THREE.BoxGeometry(0.42, winH, 0.12), whitePlasterMat, X_BR_R + 0.18, winH * 0.5, Z_MURAL - 0.04);

    // Full-height horizontal silver-blue metallic exterior sun-shading louvers behind glass (x_l = X_BR_R + 0.24)
    {
      const louverCount = 14;
      const louverGeo = new THREE.BoxGeometry(0.085, 0.022, winLen - 0.08);
      for (let i = 0; i < louverCount; i++) {
        const ly = 0.34 + (i / (louverCount - 1)) * (winH - 0.52);
        addMesh(portal, louverGeo, silverBlueLouverMat, X_BR_R + 0.24, ly, winMidZ, 0, 0, -0.30);
      }

      // Diagonal steel-blue structural truss bracing behind glass & mullions (x_l = X_BR_R + 0.15)
      const bayCount = 4;
      const bayLen = winLen / bayCount;
      const trussH = winH - 0.36;
      const diagLen = Math.hypot(bayLen, trussH);
      const diagPitch = Math.atan2(bayLen, trussH);
      const diagGeo = new THREE.BoxGeometry(0.048, diagLen, 0.056);
      const chordGeo = new THREE.BoxGeometry(0.056, 0.062, winLen);
      addMesh(portal, chordGeo, blueTrussMat, X_BR_R + 0.15, 0.26, winMidZ);
      addMesh(portal, chordGeo, blueTrussMat, X_BR_R + 0.15, winH - 0.12, winMidZ);
      for (let b = 0; b < bayCount; b++) {
        const bz = winStart - (b + 0.5) * bayLen;
        const dir = b % 2 === 0 ? 1 : -1;
        addMesh(portal, diagGeo, blueTrussMat, X_BR_R + 0.15, 0.22 + trussH * 0.5, bz, dir * diagPitch, 0, 0);
      }
    }

    // Subtle clear window glass pane inside black mullions
    addMesh(
      portal,
      new THREE.PlaneGeometry(winLen, winH - 0.26),
      clearWindowGlassMat,
      X_BR_R + 0.08, (winH + 0.18) * 0.5, winMidZ,
      0, -Math.PI / 2, 0
    );

    // Matte black-anodized perimeter window frame + sill curb + 5 vertical mullions
    addMesh(portal, new THREE.BoxGeometry(0.24, 0.18, winLen), darkPlinthMat, X_BR_R + 0.14, 0.09, winMidZ);
    addMesh(portal, new THREE.BoxGeometry(0.14, 0.09, winLen), blackMullionMat, X_BR_R + 0.08, 0.20, winMidZ);
    addMesh(portal, new THREE.BoxGeometry(0.14, 0.10, winLen), blackMullionMat, X_BR_R + 0.08, winH - 0.05, winMidZ);
    addMesh(portal, new THREE.BoxGeometry(0.10, 0.065, winLen), blackMullionMat, X_BR_R + 0.08, 2.74, winMidZ);
    const vMulGeo = new THREE.BoxGeometry(0.12, winH, 0.088);
    const mulCount = 4;
    for (let i = 0; i <= mulCount; i++) {
      const mz = winStart - (i / mulCount) * winLen;
      addMesh(portal, vMulGeo, blackMullionMat, X_BR_R + 0.08, winH * 0.5, mz);
    }

    // --- FAR-LEFT ADVENTURE GRAPHIC PIER (ends at z_l = -9.43 -> OPEN 1.77m SW T-JUNCTION DOORWAY!) ---
    addMesh(
      portal,
      new THREE.BoxGeometry(0.56, winH, 0.78),
      [adventureWallMat, brushedAlumMat, whitePlasterMat, darkPlinthMat, adventureWallMat, whitePlasterMat],
      X_BR_L - 0.08, winH * 0.5, Z_BRIDGE_END - 0.39
    );
    // Clean recessed architectural lintel over open SW T-junction doorway (flush w/ 3.90m vestibule roof) + South-facing MRT sign!
    addMesh(
      portal,
      new THREE.BoxGeometry(0.24, 0.48, Z_SW_DOOR - Z_MURAL + 0.12),
      [whitePlasterMat, brushedAlumMat, brushedAlumMat, whitePlasterMat, brushedAlumMat, brushedAlumMat],
      X_FG_L - 0.12, Y_LOBBY_CEIL + 0.12 - 0.24, (Z_SW_DOOR + Z_MURAL) * 0.5
    );
    addMesh(
      portal,
      new THREE.BoxGeometry(1.56, 0.34, 0.045),
      [darkRevealMat, darkRevealMat, darkRevealMat, darkRevealMat, eastEntryFasciaMat, darkRevealMat],
      X_FG_L - 0.26, Y_LOBBY_CEIL - 0.12, (Z_SW_DOOR + Z_MURAL) * 0.5,
      0, -Math.PI / 2, 0
    );
    addMesh(portal, new THREE.BoxGeometry(0.22, winH, 0.20), whitePlasterMat, X_BR_R - 0.02, winH * 0.5, Z_MURAL + 0.08);
    addMesh(portal, new THREE.BoxGeometry(X_BR_R - X_FG_L + 0.38, 0.16, 0.20), whitePlasterMat, CX, winH - 0.06, Z_MURAL + 0.08);

    // --- YELLOW A-FRAME WET-FLOOR CONE / WARNING SIGN (proudly in front of dark far-left adventure pier, clear of parked sliding door!) ---
    const wetConeX = -1.54;
    const wetConeZ = Z_BRIDGE_END + 0.34;
    {
      const cone = new THREE.Group();
      cone.position.set(wetConeX, 0.014, wetConeZ);
      cone.rotation.set(0, 0.18, 0);
      portal.add(cone);

      const boardH = 0.65;
      const boardGeo = new THREE.BoxGeometry(0.30, boardH, 0.020);
      const frontBoardMats = [wetFloorSideMat, wetFloorSideMat, wetFloorSideMat, wetFloorSideMat, wetFloorFaceMat, wetFloorSideMat];
      const backBoardMats = [wetFloorSideMat, wetFloorSideMat, wetFloorSideMat, wetFloorSideMat, wetFloorSideMat, wetFloorFaceMat];

      addMesh(cone, boardGeo, frontBoardMats, 0, boardH * 0.48, 0.095, -0.23, 0, 0);
      addMesh(cone, boardGeo, backBoardMats, 0, boardH * 0.48, -0.095, 0.23, 0, 0);
      addMesh(cone, new THREE.CylinderGeometry(0.022, 0.022, 0.30, 8), wetFloorSideMat, 0, boardH * 0.96, 0, 0, 0, Math.PI / 2);
      const footGeo = new THREE.BoxGeometry(0.04, 0.018, 0.03);
      for (const fx of [-0.12, 0.12]) {
        for (const fz of [-0.17, 0.17]) {
          addMesh(cone, footGeo, darkRevealMat, fx, 0.012, fz);
        }
      }
    }

    // --- 1UE VESTIBULE DARK LINEAR SLATTED CEILING + GLOWING RECESSED RECTANGULAR LED TROFFER ---
    const lobbyLen = Z_BRIDGE_END - (Z_MURAL - 0.12);
    const lobbyMidZ = (Z_BRIDGE_END + Z_MURAL - 0.12) * 0.5;
    addMesh(
      portal,
      new THREE.BoxGeometry(5.80, 0.12, lobbyLen),
      [brushedAlumMat, brushedAlumMat, brushedAlumMat, slattedSoffitMat, brushedAlumMat, brushedAlumMat],
      0.23, Y_LOBBY_CEIL + 0.06, lobbyMidZ
    );
    addMesh(portal, new THREE.BoxGeometry(1.26, 0.032, 0.38), satinSilverTrimMat, CX, Y_LOBBY_CEIL - 0.012, Z_BRIDGE_END - 1.05);
    addMesh(portal, new THREE.PlaneGeometry(1.16, 0.28), ledTrofferMat, CX, Y_LOBBY_CEIL - 0.030, Z_BRIDGE_END - 1.05, Math.PI / 2);

    // --- HANGING WHITE MALL DIRECTIONAL SIGN ('←' pointing straight into the open SW T-junction exit!) ---
    {
      const signX = 0.56;
      const signY = 2.48; // Cleanly below "1 UTAMA SHOPPING CENTRE" header text!
      const signZ = Z_BRIDGE_END - 0.62;
      const sw = 1.36;
      const sh = 0.43;
      const sd = 0.068;

      addMesh(
        portal,
        new THREE.BoxGeometry(sw, sh, sd),
        [darkRevealMat, darkRevealMat, darkRevealMat, darkRevealMat, hangingSignFaceMat, hangingSignFaceMat],
        signX, signY, signZ
      );

      const rodH = Y_LOBBY_CEIL - (signY + sh * 0.5);
      const rodGeo = new THREE.CylinderGeometry(0.011, 0.011, rodH, 8);
      const rosGeo = new THREE.CylinderGeometry(0.036, 0.036, 0.016, 10);
      for (const rxOff of [-0.40, 0.40]) {
        addMesh(portal, rodGeo, stainlessMat, signX + rxOff, signY + sh * 0.5 + rodH * 0.5, signZ);
        addMesh(portal, rosGeo, satinSilverTrimMat, signX + rxOff, Y_LOBBY_CEIL - 0.008, signZ);
      }
    }

    // --- FULL-HEIGHT VIBRANT '1 UTAMA SHOPPING CENTRE' WELCOME COLLAGE (FLUSH ON REAL WEST WALL x = -182.2!) ---
    const muralLeftX = X_FG_L - 0.16; // Extends cleanly behind SW adventure pillar so zero seam gap!
    const muralRightX = X_BR_R + 0.02;
    const muralW = muralRightX - muralLeftX; // 5.29m
    const muralH = Y_LOBBY_CEIL - 0.04;      // 3.74m
    addMesh(
      portal,
      new THREE.BoxGeometry(muralW, muralH, 0.14),
      [whitePlasterMat, brushedAlumMat, whitePlasterMat, darkPlinthMat, welcomeCollageMat, brushedAlumMat],
      (muralLeftX + muralRightX) * 0.5, muralH * 0.5, Z_MURAL - 0.07
    );
    addMesh(portal, new THREE.BoxGeometry(muralW, 0.07, 0.025), darkPlinthMat, (muralLeftX + muralRightX) * 0.5, 0.035, Z_MURAL + 0.012);
  }

  // ==========================================================================
  // 6. GROUNDED ARCHITECTURAL AO CONTACT SHADOWS (y = +0.027, renderOrder = 4)
  //    All linear edge AO strips merged into 1 draw call (+ 1 cone radial shadow
  //    = strictly 2 noMerge meshes total!) cleanly above GF planar Reflector.
  // ==========================================================================
  {
    const linearAoMat = new THREE.MeshBasicMaterial({
      map: linearAoTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.96
    });
    const radialAoMat = new THREE.MeshBasicMaterial({
      map: radialAoTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.96
    });

    const fgLen = Z_FG_START - Z_PIER_FRONT;
    const fgMidZ = (Z_FG_START + Z_PIER_FRONT) * 0.5;
    const pierDx = X_BR_L - X_FG_L;
    const pierDz = Z_PIER_BACK - Z_PIER_FRONT;
    const pierSlopeLen = Math.hypot(pierDx, pierDz);
    const pierAngle = Math.atan2(pierDx, -pierDz);
    const leftBridgeLen = Z_PIER_BACK - Z_SW_DOOR;
    const leftBridgeMidZ = (Z_PIER_BACK + Z_SW_DOOR) * 0.5;
    const rightBridgeLen = Z_PIER_BACK - Z_MURAL;
    const rightBridgeMidZ = (Z_PIER_BACK + Z_MURAL) * 0.5;
    const extSouthLen = Z_FG_START - Z_SW_DOOR;
    const extSouthMidZ = (Z_FG_START + Z_SW_DOOR) * 0.5;

    const mergedAoGeo = mergeSimplePlaneGeos(THREE, [
      // Foreground interior left & right plinth AO strips
      { w: 0.50, l: fgLen, x: X_FG_L + 0.25, y: 0.0275, z: fgMidZ, rz: 0 },
      { w: 0.50, l: fgLen, x: X_FG_R - 0.25, y: 0.0275, z: fgMidZ, rz: Math.PI },
      // Angled steel-blue pier base AO strips
      { w: 0.48, l: pierSlopeLen, x: (X_FG_L + X_BR_L) * 0.5 + 0.30, y: 0.0275, z: (Z_PIER_FRONT + Z_PIER_BACK) * 0.5, rz: -pierAngle },
      { w: 0.48, l: pierSlopeLen, x: (X_FG_R + X_BR_R) * 0.5 - 0.30, y: 0.0275, z: (Z_PIER_FRONT + Z_PIER_BACK) * 0.5, rz: Math.PI + pierAngle },
      // Straight bridge curb & right daylight window sill AO strips
      { w: 0.48, l: leftBridgeLen, x: X_BR_L + 0.30, y: 0.0275, z: leftBridgeMidZ, rz: 0 },
      { w: 0.48, l: rightBridgeLen, x: X_BR_R - 0.30, y: 0.0275, z: rightBridgeMidZ, rz: Math.PI },
      // Far welcome mural base AO strip
      { w: 0.46, l: X_BR_R - X_BR_L, x: CX, y: 0.0275, z: Z_MURAL + 0.23, rz: -Math.PI / 2 },
      // Freestanding directional sign stand base AO strip
      { w: 0.72, l: 0.48, x: 2.46, y: 0.0275, z: -3.35, rz: -0.22 },
      // Exterior South gallery wall base AO strip (grounds wall along FlowRider North walkway!)
      { w: 0.44, l: extSouthLen, x: X_FG_L - 0.44, y: 0.0275, z: extSouthMidZ, rz: Math.PI }
    ]);
    const aoBatchMesh = new THREE.Mesh(mergedAoGeo, linearAoMat);
    aoBatchMesh.renderOrder = 4;
    aoBatchMesh.userData.noMerge = true;
    portal.add(aoBatchMesh);

    const coneAo = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 0.72), radialAoMat);
    coneAo.rotation.set(-Math.PI / 2, 0, 0.18);
    coneAo.position.set(-1.54, 0.0275, Z_BRIDGE_END + 0.34);
    coneAo.renderOrder = 4;
    coneAo.userData.noMerge = true;
    portal.add(coneAo);
  }

  // ==========================================================================
  // 7. PHYSICALLY CALIBRATED INTERIOR ARCHITECTURAL POINT LIGHTS
  //    Balanced intensities & soffit clearance prevent specular ceiling glare.
  // ==========================================================================
  {
    const fgCoolKey = new THREE.PointLight('#e6eef8', 2.0, 13.0, 1.85);
    fgCoolKey.position.set(CX, 3.05, -2.6);
    portal.add(fgCoolKey);

    const winDaylightFill = new THREE.PointLight('#e6f2fc', 2.6, 14.0, 1.85);
    winDaylightFill.position.set(X_BR_R - 0.85, 2.25, -8.35);
    portal.add(winDaylightFill);

    const lobbyWarmKey = new THREE.PointLight('#ffe8c8', 1.8, 13.0, 1.85);
    lobbyWarmKey.position.set(CX, 2.55, Z_BRIDGE_END + 0.55);
    portal.add(lobbyWarmKey);
  }

  return { group };
}
