// Round-30 Phase 2: 360°-Cohesive Open-Air Walk-Through MRT Pintu B Portal (GF 1 Utama E)
// Strictly anchored to the West MRT threshold (x <= -163.5, East of GF FlowRider void xMax = -169.8).
// ZERO freestanding black corridor stage box, ZERO dead-end wall, ZERO 1-sided vertical backfaces,
// ZERO floor-gate pop-in — 100% open walk-through East <-> West AND open walk-around North <-> South!

function createHiResTex(THREE, w, h, drawFn, { repeatX = 1, repeatY = 1, srgb = true } = {}) {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const g = canvas.getContext('2d', { willReadFrequently: true });
  drawFn(g, w, h);
  const tex = new THREE.CanvasTexture(canvas);
  if (srgb && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 2;
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  } else {
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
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

// Lightweight static BufferGeometry merger for floor AO strips (keeps noMerge count minimal!)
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
// PROCEDURAL PBR & ARCHITECTURAL CANVAS2D TEXTURE FACTORIES
// ============================================================================

function makeCharcoalGraniteTexture(THREE) {
  return createHiResTex(THREE, 1024, 1024, (g, w, h) => {
    // Honed dark charcoal-granite transit threshold slabs calibrated for live planar reflections
    const base = g.createLinearGradient(0, 0, w, 0);
    base.addColorStop(0.0, '#2c2f35');
    base.addColorStop(0.5, '#393d44');
    base.addColorStop(1.0, '#2d3036');
    g.fillStyle = base;
    g.fillRect(0, 0, w, h);

    // Subtle soft blend along edges so floor transition into open 1UE concourse feels architectural
    const cols = 8;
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
    for (let i = 0; i < 6000; i++) {
      const px = rand() * w;
      const py = rand() * h;
      const sz = 1 + rand() * 2.0;
      const tone = rand();
      g.fillStyle =
        tone > 0.68
          ? `rgba(205, 214, 224, ${(0.045 + rand() * 0.075).toFixed(3)})`
          : tone < 0.35
            ? `rgba(10, 12, 16, ${(0.12 + rand() * 0.14).toFixed(3)})`
            : `rgba(115, 120, 128, ${(0.055 + rand() * 0.065).toFixed(3)})`;
      g.fillRect(px, py, sz, sz);
    }

    // Crisp dark grout joints
    g.strokeStyle = 'rgba(12, 14, 18, 0.68)';
    g.lineWidth = 3;
    for (let c = 0; c <= cols; c++) {
      const x = Math.round(c * tw);
      g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke();
    }
    for (let r = 0; r <= rows; r++) {
      const y = Math.round(r * th);
      g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke();
    }
  });
}

function makeWarmCreamBridgeTileTexture(THREE) {
  return createHiResTex(THREE, 1024, 1024, (g, w, h) => {
    // Warm matte-satin sandstone-beige bridge tiles seamlessly echoing 1UE concourse porcelain
    const bg = g.createLinearGradient(0, 0, w, 0);
    bg.addColorStop(0.0, '#cfc0a8');
    bg.addColorStop(0.5, '#d9cbb4');
    bg.addColorStop(1.0, '#c8b89f');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    const cols = 7;
    const rows = 8;
    const tw = w / cols;
    const th = h / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const hash = ((r * 53 + c * 29 + r * c * 11) % 13) - 6;
        g.fillStyle = hash > 0 ? `rgba(255,248,234,${(hash * 0.008).toFixed(3)})` : `rgba(88,72,52,${(-hash * 0.007).toFixed(3)})`;
        g.fillRect(c * tw + 2, r * th + 2, tw - 4, th - 4);
      }
    }

    let seed = 4201;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < 3200; i++) {
      g.fillStyle = rand() > 0.5 ? 'rgba(255, 248, 232, 0.11)' : 'rgba(104, 88, 66, 0.10)';
      g.fillRect(rand() * w, rand() * h, 1.8, 1.8);
    }

    g.strokeStyle = 'rgba(100, 86, 68, 0.54)';
    g.lineWidth = 2.6;
    for (let c = 0; c <= cols; c++) {
      const x = Math.round(c * tw);
      g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke();
    }
    for (let r = 0; r <= rows; r++) {
      const y = Math.round(r * th);
      g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke();
    }
  });
}

function makeYellowTactileTexture(THREE) {
  // Horizontal East-West 4-rib golden-yellow tactile paving strip (u along X direction, v across Z width!)
  return createHiResTex(THREE, 512, 256, (g, w, h) => {
    g.fillStyle = '#d49812';
    g.fillRect(0, 0, w, h);

    // Beveled top/bottom side edging along strip width
    g.fillStyle = '#8c5d05';
    g.fillRect(0, 0, w, 9);
    g.fillRect(0, h - 9, w, 9);

    // Two 30cm tactile square tiles side-by-side along X
    for (let tile = 0; tile < 2; tile++) {
      const tx = tile * (w * 0.5);
      const tw = w * 0.5;

      const pad = g.createLinearGradient(tx, 0, tx, h);
      pad.addColorStop(0.0, '#cc900e');
      pad.addColorStop(0.5, '#e8b322');
      pad.addColorStop(1.0, '#c78c0d');
      g.fillStyle = pad;
      g.fillRect(tx + 6, 9, tw - 12, h - 18);

      // 4 crisp raised longitudinal tactile directional bars running East-West
      const barCount = 4;
      const marginY = 22;
      const usableH = h - marginY * 2;
      const pitch = usableH / barCount;
      const barH = pitch * 0.54;

      for (let i = 0; i < barCount; i++) {
        const by = marginY + i * pitch + (pitch - barH) * 0.5;
        const bx = tx + 16;
        const bw = tw - 32;

        g.fillStyle = 'rgba(78, 48, 2, 0.72)';
        drawRoundedRect(g, bx + 3, by + 4, bw, barH, 6);
        g.fill();

        const barGrad = g.createLinearGradient(0, by, 0, by + barH);
        barGrad.addColorStop(0.0, '#f0c034');
        barGrad.addColorStop(0.32, '#fde047');
        barGrad.addColorStop(0.72, '#e2a814');
        barGrad.addColorStop(1.0, '#9c6b06');
        g.fillStyle = barGrad;
        drawRoundedRect(g, bx, by, bw, barH, 6);
        g.fill();

        g.fillStyle = 'rgba(255, 250, 205, 0.65)';
        g.fillRect(bx + 5, by + 4, bw - 10, 4);
      }

      // Crisp transverse tile joint every 30cm
      g.fillStyle = 'rgba(72, 46, 4, 0.78)';
      g.fillRect(tx, 0, 5, h);
      g.fillStyle = 'rgba(255, 236, 158, 0.38)';
      g.fillRect(tx + 5, 0, 2, h);
    }
  }, { repeatX: 20, repeatY: 1 });
}

function makeFrostedMintGlassTexture(THREE) {
  return createHiResTex(THREE, 512, 512, (g, w, h) => {
    // Backlit frosted architectural sea-mint/white glass panel with dark charcoal vertical accent mullion
    const bg = g.createRadialGradient(w * 0.52, h * 0.48, w * 0.06, w * 0.5, h * 0.5, w * 0.76);
    bg.addColorStop(0.0, '#d8ece6');
    bg.addColorStop(0.45, '#c6e0d8');
    bg.addColorStop(0.80, '#aecbc3');
    bg.addColorStop(1.0, '#93b2aa');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    // Subtle backlit vertical luminance gradient
    const vGrad = g.createLinearGradient(0, 0, 0, h);
    vGrad.addColorStop(0.0, 'rgba(54, 74, 72, 0.28)');
    vGrad.addColorStop(0.14, 'rgba(255, 255, 255, 0.04)');
    vGrad.addColorStop(0.54, 'rgba(236, 252, 246, 0.16)');
    vGrad.addColorStop(0.88, 'rgba(70, 92, 88, 0.16)');
    vGrad.addColorStop(1.0, 'rgba(40, 52, 52, 0.34)');
    g.fillStyle = vGrad;
    g.fillRect(0, 0, w, h);

    // Signature MRT vertical dark-charcoal accent band framed by thin silver mullions
    g.fillStyle = '#25282d';
    g.fillRect(w * 0.24, 0, w * 0.14, h);
    g.fillStyle = '#b4bcc6';
    g.fillRect(w * 0.24 - 4, 0, 4, h);
    g.fillRect(w * 0.38, 0, 4, h);
    g.fillRect(w * 0.72, 0, 4, h);

    // Glossy diagonal glass specular sheen
    const sheen = g.createLinearGradient(0, 0, w, h * 0.78);
    sheen.addColorStop(0.0, 'rgba(255,255,255,0.0)');
    sheen.addColorStop(0.42, 'rgba(248,255,252,0.20)');
    sheen.addColorStop(0.56, 'rgba(255,255,255,0.0)');
    sheen.addColorStop(1.0, 'rgba(255,255,255,0.0)');
    g.fillStyle = sheen;
    g.fillRect(0, 0, w, h);

    g.strokeStyle = 'rgba(46, 62, 60, 0.42)';
    g.lineWidth = 8;
    g.strokeRect(4, 4, w - 8, h - 8);
  });
}

function makeDarkStonePlinthTexture(THREE) {
  // Unique CanvasTexture guarantees dark charcoal-grey stone/metal skirting NEVER collides
  // with untextured maroon materials in fidelity/index.js's RGB-quantized material pool!
  return createHiResTex(THREE, 256, 128, (g, w, h) => {
    const grad = g.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0.0, '#46494f');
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
    for (let i = 0; i < 420; i++) {
      g.fillStyle = rand() > 0.5 ? 'rgba(210,216,224,0.05)' : 'rgba(10,12,15,0.08)';
      g.fillRect(rand() * w, rand() * h, 2, 2);
    }
    g.fillStyle = 'rgba(12, 14, 18, 0.55)';
    g.fillRect(w * 0.5 - 1, 0, 2, h);
  }, { repeatX: 2, repeatY: 1 });
}

function makeBrushedAluminumPanelTexture(THREE) {
  return createHiResTex(THREE, 512, 256, (g, w, h) => {
    const base = g.createLinearGradient(0, 0, w, h);
    base.addColorStop(0.0, '#8a8f96');
    base.addColorStop(0.35, '#a4a9b1');
    base.addColorStop(0.68, '#8d929a');
    base.addColorStop(1.0, '#7a7f87');
    g.fillStyle = base;
    g.fillRect(0, 0, w, h);

    let seed = 6151;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < 360; i++) {
      g.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.06)' : 'rgba(35,40,48,0.06)';
      g.fillRect(rand() * w, 0, 1.5, h);
    }

    for (const sf of [0.33, 0.67]) {
      const sx = Math.round(w * sf);
      g.fillStyle = 'rgba(28, 32, 38, 0.68)';
      g.fillRect(sx - 2, 0, 4, h);
      g.fillStyle = 'rgba(235, 240, 246, 0.24)';
      g.fillRect(sx + 2, 0, 2, h);
    }

    const vAo = g.createLinearGradient(0, 0, 0, h);
    vAo.addColorStop(0.0, 'rgba(26, 30, 36, 0.26)');
    vAo.addColorStop(0.24, 'rgba(255, 255, 255, 0.05)');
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

function makeMrtWayfindingFasciaTexture(THREE, leftLabel, rightLabel) {
  return createHiResTex(THREE, 1024, 192, (g, w, h) => {
    // Matte black outer anodized aluminum bezel
    g.fillStyle = '#181a1f';
    g.fillRect(0, 0, w, h);

    // Crisp calibrated warm-white acrylic signboard face (<= 0.92 luminance -> zero bloom haze!)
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

    // Crisp geometric upward arrow (↑)
    const ax = w * 0.105;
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
    g.moveTo(ax - 22, ayTop + 26);
    g.lineTo(ax, ayTop + 2);
    g.lineTo(ax + 22, ayTop + 26);
    g.stroke();

    // Left text
    g.textBaseline = 'middle';
    g.textAlign = 'left';
    g.font = '700 66px "Segoe UI", "Helvetica Neue", Arial, sans-serif';
    g.fillText(leftLabel, w * 0.175, h * 0.52);

    // Slim vertical architectural divider bar (|)
    const divX = Math.round(w * 0.50);
    g.fillStyle = '#8d949e';
    g.fillRect(divX, h * 0.21, 4, h * 0.58);

    // Right text
    g.fillStyle = ink;
    g.font = '700 62px "Segoe UI", "Helvetica Neue", Arial, sans-serif';
    g.fillText(rightLabel, divX + 36, h * 0.52);
  });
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
    for (let i = 0; i < 2200; i++) {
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
    drawSeamV(Math.round(w * 0.50));
  });
}

function makeFineSlattedSoffitTexture(THREE) {
  // Fine brushed-aluminum slats running North-South (transverse to East-West transit passage)
  return createHiResTex(THREE, 1024, 512, (g, w, h) => {
    g.fillStyle = '#343940';
    g.fillRect(0, 0, w, h);

    const slatCount = 36;
    const pitch = w / slatCount;
    const slatW = pitch * 0.78;
    for (let i = 0; i < slatCount; i++) {
      const sx = i * pitch;
      const frac = i / slatCount;
      const sheenBoost = Math.exp(-Math.pow((frac - 0.5) / 0.32, 2)) * 34;
      const cTop = Math.min(236, Math.round(176 + sheenBoost));
      const cMid = Math.min(242, Math.round(196 + sheenBoost));
      const cBot = Math.min(214, Math.round(150 + sheenBoost * 0.75));

      const sGrad = g.createLinearGradient(sx, 0, sx + slatW, 0);
      sGrad.addColorStop(0.0, `rgb(${cTop},${cTop + 3},${cTop + 6})`);
      sGrad.addColorStop(0.45, `rgb(${cMid},${cMid + 2},${cMid + 5})`);
      sGrad.addColorStop(1.0, `rgb(${cBot},${cBot + 2},${cBot + 5})`);
      g.fillStyle = sGrad;
      g.fillRect(sx + 1, 0, slatW, h);

      g.fillStyle = 'rgba(20, 24, 30, 0.76)';
      g.fillRect(sx + slatW + 1, 0, pitch - slatW, h);
    }

    const lat = g.createLinearGradient(0, 0, 0, h);
    lat.addColorStop(0.0, 'rgba(22, 26, 32, 0.32)');
    lat.addColorStop(0.25, 'rgba(255, 255, 255, 0.06)');
    lat.addColorStop(0.75, 'rgba(255, 255, 255, 0.06)');
    lat.addColorStop(1.0, 'rgba(22, 26, 32, 0.32)');
    g.fillStyle = lat;
    g.fillRect(0, 0, w, h);
  });
}

function makeWelcomeFriezeTexture(THREE) {
  // Crisp unclipped 1024x256 wide-format elevated welcome transom banner ("1 UTAMA SHOPPING CENTRE" + lifestyle vignettes!)
  return createHiResTex(THREE, 1024, 256, (g, w, h) => {
    g.fillStyle = '#ffffff';
    g.fillRect(0, 0, w, h);

    // Left white "1 Utama" brand badge card (x: 0..176)
    g.fillStyle = '#fbfaf8';
    g.fillRect(0, 0, 176, h);
    const logoGrad = g.createRadialGradient(88, 76, 6, 88, 82, 42);
    logoGrad.addColorStop(0.0, '#facc15');
    logoGrad.addColorStop(0.55, '#ea580c');
    logoGrad.addColorStop(1.0, '#b91c1c');
    g.fillStyle = logoGrad;
    g.beginPath();
    g.arc(88, 82, 36, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#ffffff';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '900 44px Georgia, serif';
    g.fillText('1', 88, 86);
    g.fillStyle = '#c2410c';
    g.font = '900 34px "Segoe UI", Arial, sans-serif';
    g.fillText('Utama', 88, 152);
    g.fillStyle = '#475569';
    g.font = 'italic 600 16px "Segoe UI", Arial, sans-serif';
    g.fillText("It's all in one", 88, 192);

    // Top rich saturated orange header ribbon (x: 180..1024, y: 0..112)
    const hdrH = 112;
    const hdrGrad = g.createLinearGradient(180, 0, w, hdrH);
    hdrGrad.addColorStop(0.0, '#df5610');
    hdrGrad.addColorStop(0.45, '#d44808');
    hdrGrad.addColorStop(1.0, '#b83704');
    g.fillStyle = hdrGrad;
    g.fillRect(180, 0, w - 180, hdrH);

    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '800 46px "Segoe UI", "Helvetica Neue", Arial, sans-serif';
    g.fillStyle = 'rgba(72, 18, 2, 0.62)';
    g.fillText('1 UTAMA SHOPPING CENTRE', 604, 58);
    g.fillStyle = '#ffffff';
    g.fillText('1 UTAMA SHOPPING CENTRE', 602, 55);

    // Lower lifestyle photo strip (y: 118..252): Dining | Windlab | FlowRider | Shopping
    const stripY = 118;
    const stripH = 134;

    // Panel 1: Gourmet Dining Bowls (x: 180..452)
    g.save();
    g.beginPath(); g.rect(180, stripY, 272, stripH); g.clip();
    g.fillStyle = '#241610';
    g.fillRect(180, stripY, 272, stripH);
    const drawMiniBowl = (cx, cy, r, broth) => {
      g.fillStyle = 'rgba(0,0,0,0.5)';
      g.beginPath(); g.arc(cx + 4, cy + 5, r + 3, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#e8dfd1';
      g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fill();
      g.fillStyle = broth;
      g.beginPath(); g.arc(cx, cy, r * 0.82, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#fde68a';
      g.beginPath(); g.arc(cx + r * 0.25, cy - r * 0.2, r * 0.24, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#22c55e';
      g.beginPath(); g.arc(cx - r * 0.22, cy + r * 0.18, r * 0.16, 0, Math.PI * 2); g.fill();
    };
    drawMiniBowl(236, stripY + 68, 42, '#b94412');
    drawMiniBowl(324, stripY + 64, 44, '#c48320');
    drawMiniBowl(406, stripY + 72, 38, '#2d5c28');
    g.restore();

    // Panel 2: Windlab Skydiving (x: 458..642)
    g.save();
    g.beginPath(); g.rect(458, stripY, 184, stripH); g.clip();
    const wlG = g.createLinearGradient(458, stripY, 642, stripY + stripH);
    wlG.addColorStop(0, '#263544'); wlG.addColorStop(0.5, '#47627a'); wlG.addColorStop(1, '#1e2a36');
    g.fillStyle = wlG; g.fillRect(458, stripY, 184, stripH);
    g.fillStyle = '#ea580c';
    drawRoundedRect(g, 534, stripY + 34, 34, 48, 12); g.fill();
    g.strokeStyle = '#fb923c'; g.lineWidth = 10; g.lineCap = 'round';
    g.beginPath();
    g.moveTo(540, stripY + 54); g.lineTo(504, stripY + 74);
    g.moveTo(562, stripY + 54); g.lineTo(598, stripY + 72);
    g.moveTo(542, stripY + 38); g.lineTo(526, stripY + 12);
    g.moveTo(560, stripY + 38); g.lineTo(576, stripY + 12);
    g.stroke();
    g.fillStyle = '#f8fafc'; g.beginPath(); g.arc(551, stripY + 94, 14, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#0f172a'; g.beginPath(); g.ellipse(551, stripY + 97, 10, 6, 0, 0, Math.PI * 2); g.fill();
    g.restore();

    // Panel 3: FlowRider Surfing (x: 648..838)
    g.save();
    g.beginPath(); g.rect(648, stripY, 190, stripH); g.clip();
    const frG = g.createLinearGradient(648, stripY, 838, stripY + stripH);
    frG.addColorStop(0, '#1d4ed8'); frG.addColorStop(0.45, '#0284c7'); frG.addColorStop(1, '#0c4a6e');
    g.fillStyle = frG; g.fillRect(648, stripY, 190, stripH);
    g.fillStyle = 'rgba(255,255,255,0.92)';
    g.font = 'italic 900 22px "Segoe UI", Arial, sans-serif';
    g.fillText('FLOWRIDER', 743, stripY + 26);
    g.fillStyle = 'rgba(240,249,255,0.72)';
    g.beginPath(); g.ellipse(736, stripY + 104, 46, 12, -0.25, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#eab308';
    g.beginPath(); g.ellipse(746, stripY + 98, 28, 8, -0.25, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#0f172a';
    drawRoundedRect(g, 734, stripY + 52, 22, 34, 8); g.fill();
    g.restore();

    // Panel 4: Warm Golden Mall Lifestyle (x: 844..1020)
    g.save();
    g.beginPath(); g.rect(844, stripY, 176, stripH); g.clip();
    const gBg = g.createLinearGradient(844, stripY, 844, stripY + stripH);
    gBg.addColorStop(0, '#331b0a'); gBg.addColorStop(0.55, '#b45309'); gBg.addColorStop(1, '#451a03');
    g.fillStyle = gBg; g.fillRect(844, stripY, 176, stripH);
    const gl = g.createRadialGradient(932, stripY + 68, 6, 932, stripY + 68, 76);
    gl.addColorStop(0, '#fef08a'); gl.addColorStop(0.5, 'rgba(217,119,6,0.5)'); gl.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gl; g.fillRect(844, stripY, 176, stripH);
    g.fillStyle = '#ffffff';
    g.font = '800 18px "Segoe UI", Arial, sans-serif';
    g.fillText('WELCOME TO', 932, stripY + 56);
    g.fillText('1 UTAMA E', 932, stripY + 82);
    g.restore();

    // Crisp white grid dividers
    g.fillStyle = '#ffffff';
    g.fillRect(176, 0, 5, h);
    g.fillRect(176, hdrH, w - 176, 6);
    g.fillRect(452, stripY, 6, stripH);
    g.fillRect(642, stripY, 6, stripH);
    g.fillRect(838, stripY, 6, stripH);
  });
}

function makeHangingDirectionalSignTexture(THREE, arrowDir = 'left') {
  return createHiResTex(THREE, 512, 192, (g, w, h) => {
    g.fillStyle = '#242930';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#eaedf0';
    g.fillRect(8, 8, w - 16, h - 16);

    g.fillStyle = 'rgba(0, 0, 0, 0.10)';
    g.fillRect(8, 8, w - 16, 5);
    g.fillRect(8, h - 13, w - 16, 5);

    // Bold dark arrow
    g.fillStyle = '#14171c';
    g.beginPath();
    if (arrowDir === 'left') {
      g.moveTo(44, h * 0.50);
      g.lineTo(106, h * 0.23);
      g.lineTo(106, h * 0.38);
      g.lineTo(164, h * 0.38);
      g.lineTo(164, h * 0.62);
      g.lineTo(106, h * 0.62);
      g.lineTo(106, h * 0.77);
    } else {
      g.moveTo(164, h * 0.50);
      g.lineTo(102, h * 0.23);
      g.lineTo(102, h * 0.38);
      g.lineTo(44, h * 0.38);
      g.lineTo(44, h * 0.62);
      g.lineTo(102, h * 0.62);
      g.lineTo(102, h * 0.77);
    }
    g.closePath();
    g.fill();

    const badgeY = h * 0.37;
    g.fillStyle = '#d97706';
    g.beginPath(); g.arc(244, badgeY, 22, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#ffffff';
    g.font = '900 18px Arial, sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('1U', 244, badgeY + 1);

    g.fillStyle = '#dc2626';
    g.beginPath(); g.arc(356, badgeY, 22, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#ffffff';
    g.font = '900 20px Georgia, serif';
    g.fillText('1', 356, badgeY + 1);

    g.fillStyle = '#334155';
    g.fillRect(274, badgeY - 3, 52, 6);
    drawRoundedRect(g, 392, badgeY - 14, 86, 28, 5);
    g.fillStyle = '#1e293b';
    g.fill();
    g.fillStyle = '#ffffff';
    g.font = '800 14px Arial, sans-serif';
    g.fillText('1UE • GF', 435, badgeY + 1);

    const row2Y = h * 0.72;
    g.fillStyle = '#1e293b';
    g.font = '800 19px "Segoe UI", Arial, sans-serif';
    g.textAlign = 'left';
    g.fillText(arrowDir === 'left' ? 'FlowRider • Mixue' : 'Old Wing • New Wing', 196, row2Y);

    for (let i = 0; i < 3; i++) {
      drawRoundedRect(g, 404 + i * 29, row2Y - 12, 24, 24, 4);
      g.fillStyle = i === 0 ? '#0369a1' : '#1e293b';
      g.fill();
      g.fillStyle = '#ffffff';
      g.font = '800 12px Arial, sans-serif';
      g.textAlign = 'center';
      g.fillText(i === 0 ? 'WC' : i === 1 ? '⇅' : 'P', 416 + i * 29, row2Y + 1);
    }
  });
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
    g.fillText('CAUTION', w * 0.5, 86);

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
    g.fillText('WET FLOOR', w * 0.5, 310);
    g.font = '800 21px "Segoe UI", Arial, sans-serif';
    g.fillText('LANTAI LICIN', w * 0.5, 344);
  });
}

function makeLinearAoTexture(THREE) {
  return createHiResTex(THREE, 64, 256, (g, w, h) => {
    const grad = g.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0.0, 'rgba(6, 8, 12, 0.80)');
    grad.addColorStop(0.28, 'rgba(6, 8, 12, 0.42)');
    grad.addColorStop(0.68, 'rgba(6, 8, 12, 0.12)');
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

  // Orthogonal world-aligned root on GF (y = yGF) — ZERO diagonal corridor-cutting stage rotation!
  const portal = new THREE.Group();
  portal.name = 'POV03_MRT_PintuB_OpenPortal';
  portal.position.set(0, yGF, 0);
  group.add(portal);

  // Strict Round-30 architectural envelope:
  // - All vertical structures strictly anchored at West MRT threshold: x in [-167.2 .. -163.7] (x <= -163.5!)
  // - Strictly East of GF FlowRider void (xMax = -169.8): West floor edge ends cleanly at x = -169.3
  // - Completely OPEN walk-through East <-> West (4.60m clear width, z = -0.80 .. +3.80, headroom >= 2.70m!)
  // - Completely OPEN walk-around North (z < -1.62) & South (z > +4.62) around both portal piers!
  // - Canopy roof height y = 4.58m sits 0.24m cleanly BELOW 1UE colorful ceiling baffles (y >= 4.82m)!
  const PZ = 1.50;
  const X_PIER_E = -164.00;
  const X_PIER_W = -166.40;
  const X_RAIL_W = -167.30;
  const X_FLOOR_E = -156.80;
  const X_FLOOR_W = -169.30;
  const X_EXP1 = -164.20;
  const X_EXP2 = -167.45;

  const Z_OUT_N = PZ - 3.08; // -1.58 (North outer face of North pier)
  const Z_OUT_S = PZ + 3.08; // +4.58 (South outer face of South pier)
  const Z_IN_E_N = PZ - 2.46; // -0.96 (North inner angled pier face East)
  const Z_IN_W_N = PZ - 2.30; // -0.80 (North inner angled pier face West)
  const Z_IN_E_S = PZ + 2.46; // +3.96 (South inner angled pier face East)
  const Z_IN_W_S = PZ + 2.30; // +3.80 (South inner angled pier face West)

  const Y_SOFFIT = 3.68;
  const Y_CANOPY_TOP = 4.56;

  const addMesh = (parent, geo, mat, x, y, z, rx = 0, ry = 0, rz = 0) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (rx || ry || rz) m.rotation.set(rx, ry, rz);
    m.castShadow = false;
    m.receiveShadow = false;
    parent.add(m);
    return m;
  };

  // ==========================================================================
  // SHARED CALIBRATED PBR MATERIALS (0 maroon quantization risk, 0 bloom glare!)
  // ==========================================================================
  const graniteTex = makeCharcoalGraniteTexture(THREE);
  const creamTileTex = makeWarmCreamBridgeTileTexture(THREE);
  const tactileTex = makeYellowTactileTexture(THREE);
  const frostedMintTex = makeFrostedMintGlassTexture(THREE);
  const darkPlinthTex = makeDarkStonePlinthTexture(THREE);
  const brushedAlumTex = makeBrushedAluminumPanelTexture(THREE);
  const ribbedBulkheadTex = makeRibbedAluminumBulkheadTexture(THREE);
  const eastFasciaTex = makeMrtWayfindingFasciaTexture(THREE, 'Pintu B', '1 Utama');
  const westFasciaTex = makeMrtWayfindingFasciaTexture(THREE, '1 Utama E', 'Concourse');
  const steelBluePierTex = makeSteelBluePierTexture(THREE);
  const slattedSoffitTex = makeFineSlattedSoffitTexture(THREE);
  const welcomeFriezeTex = makeWelcomeFriezeTexture(THREE);
  const hangSignEastTex = makeHangingDirectionalSignTexture(THREE, 'left');
  const hangSignWestTex = makeHangingDirectionalSignTexture(THREE, 'right');
  const wetFloorTex = makeWetFloorSignTexture(THREE);
  const linearAoTex = makeLinearAoTexture(THREE);
  const radialAoTex = makeRadialAoTexture(THREE);

  const graniteFloorMat = new THREE.MeshStandardMaterial({
    map: graniteTex,
    roughness: 0.18,
    metalness: 0.14,
    envMapIntensity: 1.15
  });
  const creamFloorMat = new THREE.MeshStandardMaterial({
    map: creamTileTex,
    roughness: 0.42,
    metalness: 0.03,
    envMapIntensity: 0.55
  });
  const tactileMat = new THREE.MeshStandardMaterial({
    map: tactileTex,
    roughness: 0.58,
    metalness: 0.04
  });
  const frostedMintMat = new THREE.MeshStandardMaterial({
    map: frostedMintTex,
    emissive: '#c4e4da',
    emissiveMap: frostedMintTex,
    emissiveIntensity: 0.14,
    roughness: 0.12,
    metalness: 0.14,
    envMapIntensity: 1.20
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
  const eastFasciaMat = new THREE.MeshStandardMaterial({
    map: eastFasciaTex,
    emissive: '#ffffff',
    emissiveMap: eastFasciaTex,
    emissiveIntensity: 0.18,
    roughness: 0.36,
    metalness: 0.04
  });
  const westFasciaMat = new THREE.MeshStandardMaterial({
    map: westFasciaTex,
    emissive: '#ffffff',
    emissiveMap: westFasciaTex,
    emissiveIntensity: 0.18,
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
  const whiteTrimMat = new THREE.MeshStandardMaterial({
    color: '#ebe8e2',
    roughness: 0.48,
    metalness: 0.04
  });
  const welcomeFriezeMat = new THREE.MeshStandardMaterial({
    map: welcomeFriezeTex,
    emissive: '#ffffff',
    emissiveMap: welcomeFriezeTex,
    emissiveIntensity: 0.08,
    roughness: 0.50,
    metalness: 0.02
  });
  const hangSignEastMat = new THREE.MeshStandardMaterial({
    map: hangSignEastTex,
    emissive: '#ffffff',
    emissiveMap: hangSignEastTex,
    emissiveIntensity: 0.14,
    roughness: 0.38,
    metalness: 0.04
  });
  const hangSignWestMat = new THREE.MeshStandardMaterial({
    map: hangSignWestTex,
    emissive: '#ffffff',
    emissiveMap: hangSignWestTex,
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
    emissiveIntensity: 1.12,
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
  // 1. FLUSH ARCHITECTURAL FLOOR INLAY & CONTINUOUS YELLOW TACTILE GUIDE STRIP
  //    Sits cleanly at y = +0.012 (strictly below GF planar Reflector y = +0.022)
  //    so players walk seamlessly from GF 1UE onto honed charcoal-granite ->
  //    stainless expansion joint -> warm sandstone-beige portal tiles!
  // ==========================================================================
  {
    const floorW = Z_OUT_S - Z_OUT_N + 0.16; // 6.32m wide

    // Glossy charcoal-granite MRT approach floor (x = -164.05 .. -156.80)
    const eastLen = X_FLOOR_E - X_EXP1;
    addMesh(
      portal,
      new THREE.PlaneGeometry(eastLen, floorW),
      graniteFloorMat,
      (X_FLOOR_E + X_EXP1) * 0.5, 0.012, PZ,
      -Math.PI / 2
    );

    // Warm matte-satin sandstone-beige portal threshold floor (x = -169.30 .. -164.05)
    const westLen = X_EXP1 - X_FLOOR_W;
    addMesh(
      portal,
      new THREE.PlaneGeometry(westLen, floorW),
      creamFloorMat,
      (X_EXP1 + X_FLOOR_W) * 0.5, 0.012, PZ,
      -Math.PI / 2
    );

    // Sleek flush stainless perimeter border framing the MRT floor inlay cleanly into GF 1UE marble
    const totalFloorLen = X_FLOOR_E - X_FLOOR_W;
    const midFloorX = (X_FLOOR_E + X_FLOOR_W) * 0.5;
    addMesh(portal, new THREE.BoxGeometry(totalFloorLen, 0.006, 0.055), satinSilverTrimMat, midFloorX, 0.024, Z_OUT_N - 0.06);
    addMesh(portal, new THREE.BoxGeometry(totalFloorLen, 0.006, 0.055), satinSilverTrimMat, midFloorX, 0.024, Z_OUT_S + 0.06);
    addMesh(portal, new THREE.BoxGeometry(0.055, 0.006, floorW), satinSilverTrimMat, X_FLOOR_E, 0.024, PZ);

    // Brushed stainless-steel expansion joint strips (#1 granite -> beige, #2 portal -> FlowRider terrace)
    const expPlateGeo = new THREE.BoxGeometry(0.072, 0.008, floorW - 0.12);
    const expGasketGeo = new THREE.BoxGeometry(0.015, 0.007, floorW - 0.12);
    for (const ex of [X_EXP1, X_EXP2]) {
      addMesh(portal, expPlateGeo, satinSilverTrimMat, ex, 0.025, PZ);
      addMesh(portal, expGasketGeo, darkRevealMat, ex - 0.044, 0.0245, PZ);
      addMesh(portal, expGasketGeo, darkRevealMat, ex + 0.044, 0.0245, PZ);
    }

    // Continuous textured golden-yellow 4-rib tactile guide strip leading straight through portal into GF 1UE!
    const tactileLen = (X_FLOOR_E - 0.08) - (X_FLOOR_W + 0.18);
    addMesh(
      portal,
      new THREE.BoxGeometry(tactileLen, 0.009, 0.36),
      tactileMat,
      ((X_FLOOR_E - 0.08) + (X_FLOOR_W + 0.18)) * 0.5, 0.0265, PZ + 0.65
    );
  }

  // ==========================================================================
  // 2. TWIN 360°-FINISHED SATIN STEEL-BLUE ANGLED STRUCTURAL PORTAL PIERS
  //    Compact 2.5m-deep solid columns strictly at x in [-166.3..-163.8]:
  //    - Inner/End faces: Satin metallic steel-blue architectural cladding w/ seams
  //    - Outer N/S faces: Backlit frosted mint-white glass w/ dark charcoal accent
  //      band, brushed-aluminum upper panels & dark charcoal-stone plinth!
  //    - ZERO blank black backfaces, ZERO thin 1-sided walls!
  // ==========================================================================
  {
    const pierLen = X_PIER_E - X_PIER_W; // 2.50m
    const pierMidX = (X_PIER_E + X_PIER_W) * 0.5;
    const plinthH = 0.22;

    const buildArchitecturalPier = (isSouth) => {
      const zOut = isSouth ? Z_OUT_S : Z_OUT_N;
      const zInE = isSouth ? Z_IN_E_S : Z_IN_E_N;
      const zInW = isSouth ? Z_IN_W_S : Z_IN_W_N;

      // Extrude solid trapezoidal column footprint vertically (0..Y_SOFFIT)
      // Shape in (x, y_shape = -z) -> rotateX(-PI/2) maps (x, y_shape, z_ext) -> (x, z_ext, -y_shape) = (x, y, z)!
      const s = new THREE.Shape();
      if (!isSouth) {
        // North pier: zOut = -1.58 (y_shape=+1.58), zInE = -0.96 (+0.96), zInW = -0.80 (+0.80)
        s.moveTo(X_PIER_W, -zInW);
        s.lineTo(X_PIER_E, -zInE);
        s.lineTo(X_PIER_E, -zOut);
        s.lineTo(X_PIER_W, -zOut);
      } else {
        // South pier: zOut = +4.58 (y_shape=-4.58), zInE = +3.96 (-3.96), zInW = +3.80 (-3.80)
        s.moveTo(X_PIER_W, -zOut);
        s.lineTo(X_PIER_E, -zOut);
        s.lineTo(X_PIER_E, -zInE);
        s.lineTo(X_PIER_W, -zInW);
      }
      s.closePath();

      const extrudeGeo = new THREE.ExtrudeGeometry(s, {
        depth: Y_SOFFIT,
        bevelEnabled: false
      });
      // Normalize UVs cleanly onto [0..1] for crisp panel seams on all vertical steel-blue faces
      const pos = extrudeGeo.attributes.position;
      const uv = extrudeGeo.attributes.uv;
      for (let i = 0; i < pos.count; i++) {
        const px = pos.getX(i);
        const pz = pos.getZ(i);
        const u = (px - X_PIER_W) / pierLen;
        const v = pz / Y_SOFFIT;
        uv.setXY(i, Math.max(0, Math.min(1, u)), Math.max(0, Math.min(1, v)));
      }
      uv.needsUpdate = true;

      const pierMesh = new THREE.Mesh(extrudeGeo, steelBluePierMat);
      pierMesh.rotation.set(-Math.PI / 2, 0, 0);
      pierMesh.position.set(0, 0, 0);
      pierMesh.castShadow = false;
      pierMesh.receiveShadow = false;
      portal.add(pierMesh);

      // Sleek dark charcoal-stone wraparound plinth collar at base (all 4 sides finished!)
      const pierThickAvg = Math.abs(zOut - (zInE + zInW) * 0.5);
      const zMid = (zOut + (zInE + zInW) * 0.5) * 0.5;
      addMesh(portal, new THREE.BoxGeometry(pierLen + 0.05, plinthH, pierThickAvg + 0.05), darkPlinthMat, pierMidX, plinthH * 0.5, zMid);

      // Brushed-silver corner reveal trims on East & West pier edges
      for (const [cx, cz] of [[X_PIER_E, zInE], [X_PIER_E, zOut], [X_PIER_W, zInW], [X_PIER_W, zOut]]) {
        addMesh(portal, new THREE.BoxGeometry(0.042, Y_SOFFIT, 0.042), satinSilverTrimMat, cx, Y_SOFFIT * 0.5, cz);
      }

      // Finished 360° OUTER ARCHITECTURAL FEATURE CLADDING (North face of North pier & South face of South pier!)
      // Seen by free-roaming players in ROAM-02 & GF 1UE concourse: backlit frosted mint-white glass w/
      // dark charcoal accent band, dark reveal channel, brushed silver-aluminum upper panel & dark plinth!
      const outSign = isSouth ? 1 : -1;
      const zFace = zOut + outSign * 0.032;
      addMesh(portal, new THREE.BoxGeometry(pierLen - 0.10, 2.40, 0.045), frostedMintMat, pierMidX, plinthH + 1.20, zFace);
      addMesh(portal, new THREE.BoxGeometry(pierLen - 0.06, 0.065, 0.050), darkRevealMat, pierMidX, plinthH + 2.43, zFace);
      addMesh(portal, new THREE.BoxGeometry(pierLen - 0.08, Y_SOFFIT - (plinthH + 2.46), 0.048), brushedAlumMat, pierMidX, (Y_SOFFIT + plinthH + 2.46) * 0.5, zFace);
      addMesh(portal, new THREE.BoxGeometry(pierLen + 0.02, 0.022, 0.060), satinSilverTrimMat, pierMidX, plinthH + 0.008, zFace);
    };

    buildArchitecturalPier(false);
    buildArchitecturalPier(true);
  }

  // ==========================================================================
  // 3. SYMMETRIC STAINLESS VERTICAL PICKET FLANK RAILINGS (STRICTLY HUGGING
  //    INNER PIER THRESHOLD EDGES — 4.24m WIDE OPEN CENTRAL WALK-THROUGH!)
  // ==========================================================================
  {
    const curbH = 0.14;
    const picketGeo = new THREE.CylinderGeometry(0.0095, 0.0095, 0.72, 6);
    const postGeo = new THREE.BoxGeometry(0.040, 0.90, 0.040);
    const flangeGeo = new THREE.CylinderGeometry(0.042, 0.046, 0.016, 8);
    const bracketGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.11, 8);

    const buildFlankRailing = (isSouth) => {
      const side = isSouth ? 1 : -1;
      const z0 = (isSouth ? Z_IN_E_S : Z_IN_E_N) - side * 0.12;
      const z1 = (isSouth ? Z_IN_W_S : Z_IN_W_N) - side * 0.12;
      const x0 = X_PIER_E - 0.08;
      const x1 = X_PIER_W;
      const x2 = X_RAIL_W;

      const segs = [
        { ax: x0, az: z0, bx: x1, bz: z1 },
        { ax: x1, az: z1, bx: x2, bz: z1 }
      ];

      for (const seg of segs) {
        const dx = seg.bx - seg.ax;
        const dz = seg.bz - seg.az;
        const len = Math.hypot(dx, dz);
        const mx = (seg.ax + seg.bx) * 0.5;
        const mz = (seg.az + seg.bz) * 0.5;
        const yaw = Math.atan2(dx, dz);

        // Grounded low honed stone curb + recessed toe-kick
        addMesh(portal, new THREE.BoxGeometry(0.22, curbH - 0.02, len + 0.04), bridgeCurbMat, mx, 0.02 + (curbH - 0.02) * 0.5, mz + side * 0.03, 0, yaw, 0);
        addMesh(portal, new THREE.BoxGeometry(0.20, 0.024, len + 0.04), darkRevealMat, mx, 0.012, mz + side * 0.03, 0, yaw, 0);

        const railG = new THREE.Group();
        railG.position.set(mx, 0, mz);
        railG.rotation.set(0, yaw, 0);
        portal.add(railG);

        addMesh(railG, new THREE.CylinderGeometry(0.030, 0.030, len + 0.04, 10), stainlessMat, 0, 1.04, 0, Math.PI / 2, 0, 0);
        addMesh(railG, new THREE.BoxGeometry(0.024, 0.030, len + 0.02), stainlessMat, 0, 0.90, 0);
        addMesh(railG, new THREE.BoxGeometry(0.024, 0.030, len + 0.02), stainlessMat, 0, 0.19, 0);

        const picketCount = Math.max(6, Math.round(len / 0.145));
        for (let i = 1; i < picketCount; i++) {
          const lz = -len * 0.5 + (i / picketCount) * len;
          addMesh(railG, picketGeo, stainlessMat, 0, 0.545, lz);
        }

        for (const t of [0.04, 0.50, 0.96]) {
          const lz = -len * 0.5 + t * len;
          addMesh(railG, postGeo, stainlessMat, 0, curbH + 0.45, lz);
          addMesh(railG, flangeGeo, satinSilverTrimMat, 0, curbH + 0.008, lz);
        }
      }

      // Clean wall-return bracket into steel-blue pier East edge + rounded end cap at West post
      addMesh(portal, bracketGeo, stainlessMat, x0, 1.04, z0 + side * 0.055, Math.PI / 2, 0, 0);
      addMesh(portal, new THREE.SphereGeometry(0.031, 8, 8), stainlessMat, x2, 1.04, z1);
    };

    buildFlankRailing(false);
    buildFlankRailing(true);
  }

  // ==========================================================================
  // 4. OVERHEAD RIBBED SILVER-ALUMINUM PORTAL CANOPY, DOUBLE-SIDED WAYFINDING
  //    FASCIAS ('↑ Pintu B | 1 Utama' EAST / '↑ 1 Utama E | Concourse' WEST),
  //    RECESSED FINE-SLATTED SOFFIT, CCTV CAMERA, ELEVATED WALK-UNDER WELCOME
  //    FRIEZE & HANGING DIRECTIONAL SIGN — CLEANLY SUSPENDED BELOW 1UE BAFFLES!
  // ==========================================================================
  {
    const canopyXMin = X_PIER_W - 0.16; // -166.56
    const canopyXMax = X_PIER_E + 0.10; // -163.90 (CCTV tip stays strictly <= -163.55!)
    const canopyD = canopyXMax - canopyXMin; // 2.66m
    const canopyMidX = (canopyXMin + canopyXMax) * 0.5;
    const canopyW = Z_OUT_S - Z_OUT_N + 0.10; // 6.26m
    const canopyH = Y_CANOPY_TOP - Y_SOFFIT;  // 0.88m (y = 3.68..4.56, cleanly below 1UE baffles y >= 4.82!)

    // Solid 360°-clad ribbed brushed silver-aluminum overhead portal bulkhead box
    addMesh(
      portal,
      new THREE.BoxGeometry(canopyD, canopyH, canopyW),
      [ribbedBulkheadMat, ribbedBulkheadMat, brushedAlumMat, slattedSoffitMat, ribbedBulkheadMat, ribbedBulkheadMat],
      canopyMidX, Y_SOFFIT + canopyH * 0.5, PZ
    );

    // Slim recessed dark drip-edge collar around bottom perimeter of canopy
    addMesh(portal, new THREE.BoxGeometry(canopyD + 0.04, 0.032, 0.045), darkRevealMat, canopyMidX, Y_SOFFIT - 0.008, Z_OUT_N - 0.04);
    addMesh(portal, new THREE.BoxGeometry(canopyD + 0.04, 0.032, 0.045), darkRevealMat, canopyMidX, Y_SOFFIT - 0.008, Z_OUT_S + 0.04);
    addMesh(portal, new THREE.BoxGeometry(0.045, 0.032, canopyW + 0.04), darkRevealMat, canopyXMax + 0.01, Y_SOFFIT - 0.008, PZ);
    addMesh(portal, new THREE.BoxGeometry(0.045, 0.032, canopyW + 0.04), darkRevealMat, canopyXMin - 0.01, Y_SOFFIT - 0.008, PZ);

    // 6 slender brushed-stainless vertical hanger tie-rods suspending canopy cleanly up into 1UE plenum
    const rodGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.48, 8);
    for (const rx of [canopyXMin + 0.35, canopyXMax - 0.35]) {
      for (const rz of [Z_OUT_N + 0.35, PZ, Z_OUT_S - 0.35]) {
        addMesh(portal, rodGeo, satinSilverTrimMat, rx, Y_CANOPY_TOP + 0.24, rz);
      }
    }

    // Fine-slatted brushed-aluminum soffit fins + glowing recessed warm-white linear LED troffer underneath
    const finGeo = new THREE.BoxGeometry(0.032, 0.018, Z_IN_E_S - Z_IN_E_N - 0.08);
    for (let fx = canopyXMax - 0.30; fx >= canopyXMin + 0.30; fx -= 0.42) {
      addMesh(portal, finGeo, satinSilverTrimMat, fx, Y_SOFFIT - 0.009, PZ);
    }
    addMesh(portal, new THREE.BoxGeometry(0.38, 0.028, 1.48), satinSilverTrimMat, canopyMidX, Y_SOFFIT - 0.010, PZ);
    addMesh(portal, new THREE.PlaneGeometry(0.28, 1.38), ledTrofferMat, canopyMidX, Y_SOFFIT - 0.026, PZ, Math.PI / 2);

    // DOUBLE-SIDED Flush Black-on-White MRT Wayfinding Fascias!
    // BoxGeometry material slots: [+X (East), -X (West), +Y, -Y, +Z, -Z]
    const signW = 3.16;
    const signH = 0.50;
    const signY = Y_SOFFIT + 0.44;
    // East face (facing players walking West from 1UE / POV-03 / ROAM-02 / spawn-mrt-pintu-b): "↑ Pintu B | 1 Utama"
    addMesh(
      portal,
      new THREE.BoxGeometry(0.06, signH, signW),
      [eastFasciaMat, darkRevealMat, darkRevealMat, darkRevealMat, darkRevealMat, darkRevealMat],
      canopyXMax + 0.03, signY, PZ - 0.20
    );
    // West face (facing commuters walking East from MRT/FlowRider overlook into 1UE): "↑ 1 Utama E | Concourse"
    addMesh(
      portal,
      new THREE.BoxGeometry(0.06, signH, signW),
      [darkRevealMat, westFasciaMat, darkRevealMat, darkRevealMat, darkRevealMat, darkRevealMat],
      canopyXMin - 0.03, signY, PZ
    );

    // Top-left Security CCTV Camera mounted on South-East corner of ribbed bulkhead (visible from POV-03 & ROAM-02!)
    {
      const cctv = new THREE.Group();
      cctv.position.set(canopyXMax + 0.01, Y_SOFFIT + 0.24, Z_OUT_S - 0.42);
      portal.add(cctv);

      addMesh(cctv, new THREE.BoxGeometry(0.022, 0.11, 0.09), satinSilverTrimMat, 0.01, 0, 0);
      addMesh(cctv, new THREE.CylinderGeometry(0.014, 0.014, 0.15, 8), satinSilverTrimMat, 0.08, -0.02, -0.02, 0.25, 0, -Math.PI * 0.44);
      addMesh(cctv, new THREE.SphereGeometry(0.024, 8, 8), darkRevealMat, 0.145, -0.035, -0.04);

      const camHead = new THREE.Group();
      camHead.position.set(0.155, -0.035, -0.04);
      camHead.rotation.set(0.06, 0.38, -0.24);
      cctv.add(camHead);
      addMesh(camHead, new THREE.BoxGeometry(0.24, 0.092, 0.11), cctvBodyMat, 0.04, 0, 0);
      addMesh(camHead, new THREE.BoxGeometry(0.285, 0.016, 0.122), cctvBodyMat, 0.06, 0.052, 0);
      addMesh(camHead, new THREE.BoxGeometry(0.02, 0.076, 0.094), darkRevealMat, 0.158, -0.002, 0);
      addMesh(camHead, new THREE.CylinderGeometry(0.028, 0.028, 0.026, 12), cctvLensMat, 0.168, -0.002, 0, 0, 0, Math.PI / 2);
      addMesh(camHead, new THREE.SphereGeometry(0.007, 6, 6), cctvIrLedMat, 0.169, 0.022, -0.032);
    }

    // ELEVATED WALK-UNDER DOUBLE-SIDED '1 UTAMA SHOPPING CENTRE' WELCOME TRANSOM FRIEZE
    // Spans cleanly at y = 2.86..3.66m (2.86m open walk-under headroom -> ZERO floor/torso blocker!)
    {
      const friezeW = Z_IN_W_S - Z_IN_W_N; // 4.60m
      const friezeH = 0.78;
      const friezeY = Y_SOFFIT - friezeH * 0.5 - 0.02; // 3.27 (bottom at 2.88m!)
      addMesh(
        portal,
        new THREE.BoxGeometry(0.12, friezeH, friezeW),
        [welcomeFriezeMat, welcomeFriezeMat, whiteTrimMat, whiteTrimMat, whiteTrimMat, whiteTrimMat],
        X_PIER_W + 0.08, friezeY, PZ
      );
    }

    // HANGING DOUBLE-SIDED WHITE MALL DIRECTIONAL SIGN (2.74m clear headroom!)
    {
      const signX = canopyMidX + 0.25;
      const signY = 2.94; // Bottom at 2.74m -> 100% walk-under clearance for players & NPCs!
      const sw = 1.44;
      const sh = 0.40;
      const sd = 0.064;

      addMesh(
        portal,
        new THREE.BoxGeometry(sd, sh, sw),
        [hangSignEastMat, hangSignWestMat, darkRevealMat, darkRevealMat, darkRevealMat, darkRevealMat],
        signX, signY, PZ - 0.18
      );

      const dropH = Y_SOFFIT - (signY + sh * 0.5);
      const dropGeo = new THREE.CylinderGeometry(0.011, 0.011, dropH, 8);
      const rosGeo = new THREE.CylinderGeometry(0.036, 0.036, 0.016, 10);
      for (const rzOff of [-0.42, 0.42]) {
        addMesh(portal, dropGeo, stainlessMat, signX, signY + sh * 0.5 + dropH * 0.5, PZ - 0.18 + rzOff);
        addMesh(portal, rosGeo, satinSilverTrimMat, signX, Y_SOFFIT - 0.008, PZ - 0.18 + rzOff);
      }
    }
  }

  // ==========================================================================
  // 5. YELLOW A-FRAME WET-FLOOR WARNING SIGN (GROUNDED BESIDE SOUTH-WEST PIER)
  // ==========================================================================
  const wetConeX = -166.95;
  const wetConeZ = Z_IN_W_S - 0.42; // +3.38 (cleanly beside South railing curb, clear of z=1.8 walk path!)
  {
    const cone = new THREE.Group();
    cone.position.set(wetConeX, 0.014, wetConeZ);
    cone.rotation.set(0, Math.PI * 0.5 - 0.22, 0);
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

  // ==========================================================================
  // 6. GROUNDED ARCHITECTURAL AO CONTACT SHADOWS (y = +0.027, renderOrder = 4)
  //    All pier & curb edge AO strips merged into 1 single draw call (+ 1 cone
  //    radial shadow = only 2 noMerge meshes total!) cleanly above Reflector.
  // ==========================================================================
  {
    const linearAoMat = new THREE.MeshBasicMaterial({
      map: linearAoTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.94
    });
    const radialAoMat = new THREE.MeshBasicMaterial({
      map: radialAoTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.95
    });

    const railSpan = X_PIER_E - X_RAIL_W;
    const railMidX = (X_PIER_E + X_RAIL_W) * 0.5;
    const pierLen = X_PIER_E - X_PIER_W;
    const pierMidX = (X_PIER_E + X_PIER_W) * 0.5;

    const mergedAoGeo = mergeSimplePlaneGeos(THREE, [
      // Inner passage curb AO strips along North (-Z dark -> +Z fade) & South (+Z dark -> -Z fade) railings
      { w: 0.44, l: railSpan, x: railMidX, y: 0.027, z: Z_IN_W_N + 0.14, rz: -Math.PI / 2 },
      { w: 0.44, l: railSpan, x: railMidX, y: 0.027, z: Z_IN_W_S - 0.14, rz: Math.PI / 2 },
      // Outer North (+Z dark -> -Z fade) & South (-Z dark -> +Z fade) pier base AO strips
      { w: 0.42, l: pierLen, x: pierMidX, y: 0.027, z: Z_OUT_N - 0.21, rz: Math.PI / 2 },
      { w: 0.42, l: pierLen, x: pierMidX, y: 0.027, z: Z_OUT_S + 0.21, rz: -Math.PI / 2 }
    ]);
    const aoBatchMesh = new THREE.Mesh(mergedAoGeo, linearAoMat);
    aoBatchMesh.renderOrder = 4;
    aoBatchMesh.userData.noMerge = true;
    portal.add(aoBatchMesh);

    const coneAo = new THREE.Mesh(new THREE.PlaneGeometry(0.64, 0.70), radialAoMat);
    coneAo.rotation.set(-Math.PI / 2, 0, -0.22);
    coneAo.position.set(wetConeX, 0.027, wetConeZ);
    coneAo.renderOrder = 4;
    coneAo.userData.noMerge = true;
    portal.add(coneAo);
  }

  // ==========================================================================
  // 7. SUBTLE CALIBRATED PORTAL ACCENT LIGHTS (2 pooled PointLights)
  // ==========================================================================
  {
    const eastKey = new THREE.PointLight('#eef4ff', 2.0, 12.0, 1.85);
    eastKey.position.set(X_PIER_E + 1.4, 3.0, PZ);
    portal.add(eastKey);

    const westWarm = new THREE.PointLight('#ffe9cc', 1.8, 12.0, 1.85);
    westWarm.position.set(X_PIER_W - 0.8, 2.9, PZ);
    portal.add(westWarm);
  }

  return { group };
}
