// Round-31 360-Degree Cohesive AAA Hero Module — POV-09: 2F 1UE North PJPAC Promenade
// Zero movie-set corridor blockers, zero dead-end pockets, zero exposed 1-sided backfaces, zero onFloorChange pop-in!
// Built on 2F 1UE's real North Perimeter Promenade (z in [-19.5, -12.6], x in [-182.2, -155.0], y2F = 18.0):
//   1. Real 4-sided architectural NextGen Theme Park volume (x in [-180.0, -155.0], z in [-12.6, -6.5],
//      synced 1:1 with collisionSystem.js collider — finished 360° facades on North, South, East & West!)
//      hosting the black-mullioned tinted glass NextGen partition, 5 crisp unclipped speech-bubble decals
//      & recessed white fire door + glowing green 'KELUAR' sign on its North promenade face (z = -12.6).
//   2. Real North exterior black-mullioned glass curtain wall (z = -19.48, strictly outside walkZ=-19.4)
//      framing 3D Saranghae Bridge slate deck, stainless cable railings, beveled fluted crimson/hot-pink
//      planters w/ lush alpha-textured foliage & recessed 3D glazed One World Hotel bay (z = -19.6..-24.15).
//   3. Overhead 2F 1UE transverse multi-color metal ceiling baffles + deep dark plenum + fiery HDR
//      orange-red linear LED tubes + central black cable tray + matte-white portal bulkhead +
//      double-sided mirrored-arrow '2F' wayfinding sign + 3 stacked HDR glowing circular LED rings.
//   4. Hero West PJPAC entrance (x = -181.8) w/ rounded tubular mustard-yellow surround, open-backed
//      HDR glowing 3D white extruded 'P J P A C' channel letters, left white column w/ HDR square lightbox
//      & glowing vertical theatre poster, opening into a deep recessed dark-vaulted PJPAC foyer vestibule
//      (x = -182.2..-186.85) w/ cobalt-purple ceiling wave, yellow ottoman bench & distant theatrical glow.
//   5. Warm glossy honey-cream diamond-inlaid marble promenade floor (y = 18.016, preserving live 18.022
//      planar Reflector!) w/ brushed-steel threshold transitions, baseboard/jamb AO & crisp PJPAC reflection.
// Verified Unobstructed POV-09 Camera: { floor: 3, x: -167.2, z: -15.95, yaw: 1.5708, pitch: 0.015 }

import { fitFillText } from '../../graphics/textFit.js';

export const externalShowcaseLots = ['S611'];

function makeCanvasTexture(THREE, w, h, drawFn, { repeatX = 1, repeatY = 1, alpha = false, isSignage = false } = {}) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d', { willReadFrequently: true });
  if (alpha) g.clearRect(0, 0, w, h);
  drawFn(g, w, h);
  const tex = new THREE.CanvasTexture(c);
  if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
  if (isSignage) {
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.anisotropy = 8;
    tex.userData = { ...(tex.userData || {}), isSignage: true };
  } else {
    tex.anisotropy = 2;
    if (repeatX !== 1 || repeatY !== 1) {
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(repeatX, repeatY);
    }
  }
  tex.needsUpdate = true;
  return tex;
}

// Clean geometric extruded 3D letterforms for open-backed glowing white "P J P A C" channel letters
function buildLetterShape(THREE, ch, h = 0.72) {
  const s = new THREE.Shape();
  const hole = new THREE.Path();
  const w = ch === 'J' ? h * 0.62 : ch === 'A' ? h * 0.80 : h * 0.72;
  const t = h * 0.21;
  const hw = w * 0.5;
  const hh = h * 0.5;

  if (ch === 'P') {
    const rOut = h * 0.27;
    const rIn = Math.max(0.03, rOut - t * 0.86);
    const cy = hh - rOut;
    const xStemR = -hw + t;
    const xArcC = hw - rOut;
    s.moveTo(-hw, -hh);
    s.lineTo(xStemR, -hh);
    s.lineTo(xStemR, cy - rOut);
    s.lineTo(xArcC, cy - rOut);
    s.absarc(xArcC, cy, rOut, -Math.PI * 0.5, Math.PI * 0.5, false);
    s.lineTo(-hw, hh);
    s.closePath();

    hole.moveTo(xStemR, cy - rIn);
    hole.lineTo(xArcC, cy - rIn);
    hole.absarc(xArcC, cy, rIn, -Math.PI * 0.5, Math.PI * 0.5, false);
    hole.lineTo(xStemR, cy + rIn);
    hole.closePath();
    s.holes.push(hole);
  } else if (ch === 'J') {
    const rOut = w * 0.48;
    const rIn = Math.max(0.03, rOut - t);
    const cx = hw - rOut;
    const cy = -hh + rOut;
    s.moveTo(hw, hh);
    s.lineTo(hw - t, hh);
    s.lineTo(hw - t, cy);
    s.absarc(cx, cy, rIn, 0, -Math.PI * 0.92, true);
    const angEnd = -Math.PI * 0.92;
    s.lineTo(cx + Math.cos(angEnd) * rOut, cy + Math.sin(angEnd) * rOut);
    s.absarc(cx, cy, rOut, angEnd, 0, false);
    s.lineTo(hw, hh);
    s.closePath();
  } else if (ch === 'A') {
    const topHalf = t * 0.58;
    const barY = -hh + h * 0.24;
    const barH = t * 0.84;
    s.moveTo(-hw, -hh);
    s.lineTo(-hw + t * 1.05, -hh);
    s.lineTo(-hw + t * 1.05 + (barY + hh) * 0.42, barY);
    s.lineTo(hw - t * 1.05 - (barY + hh) * 0.42, barY);
    s.lineTo(hw - t * 1.05, -hh);
    s.lineTo(hw, -hh);
    s.lineTo(topHalf, hh);
    s.lineTo(-topHalf, hh);
    s.closePath();

    const triBot = barY + barH;
    const triTop = hh - t * 1.25;
    const triHalf = Math.max(0.025, (hh - triBot) * 0.34 - t * 0.42);
    hole.moveTo(-triHalf, triBot);
    hole.lineTo(triHalf, triBot);
    hole.lineTo(0, triTop);
    hole.closePath();
    s.holes.push(hole);
  } else if (ch === 'C') {
    const rOut = hh;
    const rIn = Math.max(0.04, rOut - t * 0.96);
    const aStart = 0.52;
    const aEnd = Math.PI * 2 - 0.52;
    const xShift = 0.03;
    s.moveTo(xShift + Math.cos(aStart) * rOut, Math.sin(aStart) * rOut);
    s.absarc(xShift, 0, rOut, aStart, aEnd, false);
    s.lineTo(xShift + Math.cos(aEnd) * rIn, Math.sin(aEnd) * rIn);
    s.absarc(xShift, 0, rIn, aEnd, aStart, true);
    s.closePath();
  }
  return s;
}

// Build exact world-space trapezoidal floor reflection quad for West-facing camera (camX, y2F+1.68, camZ)
// reflecting a vertical East-facing rectangle at x=xPlane, z in [zRight..zLeft] (note left is +Z, right is -Z!)
function makeWestFloorReflectionQuad(THREE, camX, camZ, y2F, xPlane, zLeft, zRight, yBotLocal, yTopLocal, yFloorOff) {
  const eyeY = 1.68;
  const tTop = eyeY / (eyeY + yTopLocal); // nearer to camera (lower on screen = top of upside-down letters!)
  const tBot = eyeY / (eyeY + yBotLocal); // further from camera (higher on screen = bottom of letters!)

  const xNear = camX + tTop * (xPlane - camX);
  const xFar  = camX + tBot * (xPlane - camX);
  const zNearL = camZ + tTop * (zLeft - camZ);
  const zNearR = camZ + tTop * (zRight - camZ);
  const zFarL  = camZ + tBot * (zLeft - camZ);
  const zFarR  = camZ + tBot * (zRight - camZ);
  const yf = y2F + yFloorOff;

  const positions = new Float32Array([
    xNear, yf, zNearL, // 0: near-left  (u=0, v=1 -> top-left of canvas)
    xNear, yf, zNearR, // 1: near-right (u=1, v=1 -> top-right of canvas)
    xFar,  yf, zFarR,  // 2: far-right  (u=1, v=0 -> bottom-right of canvas)
    xFar,  yf, zFarL   // 3: far-left   (u=0, v=0 -> bottom-left of canvas)
  ]);
  const normals = new Float32Array([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0]);
  const uvs = new Float32Array([0, 1, 1, 1, 1, 0, 0, 0]);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex([0, 1, 2, 0, 2, 3]);
  return geo;
}

// Surgically prune colliding legacy mallArchitecture storefront shells strictly inside 2F North Promenade & West vestibule
// (S601 WINDLAB protruding counter/canopy/bars + S603-S610 duplicate North wall + legacy bright ceiling discs inside PJPAC vestibule)
function pruneArchitectureBoxes(THREE, root, boxes) {
  if (!root || typeof root.traverse !== 'function') return;
  root.updateMatrixWorld(true);
  const v0 = new THREE.Vector3();
  const v1 = new THREE.Vector3();
  const v2 = new THREE.Vector3();
  const meshBox = new THREE.Box3();
  const inBox = (v, b) =>
    v.x >= b.minX && v.x <= b.maxX &&
    v.y >= b.minY && v.y <= b.maxY &&
    v.z >= b.minZ && v.z <= b.maxZ;

  root.traverse((obj) => {
    if (!obj.isMesh || obj.isInstancedMesh || obj.isSkinnedMesh || obj.isReflector || !obj.geometry) return;
    const g = obj.geometry;
    const pos = g.attributes && g.attributes.position;
    if (!pos) return;
    if (!g.boundingBox) g.computeBoundingBox();
    meshBox.copy(g.boundingBox).applyMatrix4(obj.matrixWorld);
    const active = boxes.filter(
      (b) =>
        meshBox.max.x >= b.minX && meshBox.min.x <= b.maxX &&
        meshBox.max.y >= b.minY && meshBox.min.y <= b.maxY &&
        meshBox.max.z >= b.minZ && meshBox.min.z <= b.maxZ
    );
    if (active.length === 0) return;

    const idx = g.index;
    const triTotal = Math.floor((idx ? idx.count : pos.count) / 3);
    let modified = false;
    for (let t = 0; t < triTotal; t++) {
      const i0 = idx ? idx.getX(t * 3) : t * 3;
      const i1 = idx ? idx.getX(t * 3 + 1) : t * 3 + 1;
      const i2 = idx ? idx.getX(t * 3 + 2) : t * 3 + 2;
      v0.fromBufferAttribute(pos, i0).applyMatrix4(obj.matrixWorld);
      v1.fromBufferAttribute(pos, i1).applyMatrix4(obj.matrixWorld);
      v2.fromBufferAttribute(pos, i2).applyMatrix4(obj.matrixWorld);
      for (let bi = 0; bi < active.length; bi++) {
        const b = active[bi];
        if (inBox(v0, b) && inBox(v1, b) && inBox(v2, b)) {
          if (idx) {
            idx.setX(t * 3 + 1, i0);
            idx.setX(t * 3 + 2, i0);
          } else {
            const x0 = pos.getX(i0), y0 = pos.getY(i0), z0 = pos.getZ(i0);
            pos.setXYZ(i1, x0, y0, z0);
            pos.setXYZ(i2, x0, y0, z0);
          }
          modified = true;
          break;
        }
      }
    }
    if (modified) {
      if (idx) idx.needsUpdate = true;
      else pos.needsUpdate = true;
    }
  });
}

export function build(ctx) {
  const { THREE, group, FLOORS } = ctx;
  const y2F = FLOORS && FLOORS[3] ? FLOORS[3].y : 18.0;

  // Surgically prune legacy S601 WINDLAB (protruding z=-18.76 canopy/counter/orange bars),
  // duplicate North S603-S610 shell (NextGen now lives inside our real 4-sided volume z in [-12.6,-6.5]!),
  // and bright ceiling downlight discs inside our vaulted PJPAC vestibule (keeping outer wLeft z=-24.4 & Saranghae doorway x=-144.8..-136.2 intact!)
  const archRoot = (ctx.architecture && ctx.architecture.root) || null;
  if (archRoot) {
    pruneArchitectureBoxes(THREE, archRoot, [
      { minX: -183.00, maxX: -144.60, minY: y2F - 0.05, maxY: y2F + 5.35, minZ: -24.02, maxZ: -18.40 },
      { minX: -186.50, maxX: -182.00, minY: y2F + 3.40, maxY: y2F + 3.90, minZ: -19.80, maxZ: -12.10 }
    ]);
  }

  const root = new THREE.Group();
  root.name = 'POV09_2F_North_PJPAC_Promenade';
  group.add(root);

  const add = (parent, geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, renderOrder = 0, noMerge = false) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (rx || ry || rz) m.rotation.set(rx, ry, rz);
    if (renderOrder) m.renderOrder = renderOrder;
    if (noMerge) m.userData.noMerge = true;
    m.castShadow = false;
    m.receiveShadow = false;
    parent.add(m);
    return m;
  };

  // =========================================================================
  // SHARED CALIBRATED AAA PBR MATERIALS (Zero MeshPhysicalMaterial transmission!)
  // =========================================================================
  const plasterTex = makeCanvasTexture(THREE, 256, 256, (g, w, h) => {
    const vg = g.createLinearGradient(0, 0, 0, h);
    vg.addColorStop(0.0, '#ddd9d1');
    vg.addColorStop(0.08, '#edeae4');
    vg.addColorStop(0.88, '#ebe8e1');
    vg.addColorStop(1.0, '#cecac0');
    g.fillStyle = vg;
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 600; i++) {
      const px = (i * 73) % w;
      const py = (i * 139) % h;
      g.fillStyle = i % 2 === 0 ? 'rgba(130,124,116,0.05)' : 'rgba(255,255,255,0.06)';
      g.fillRect(px, py, 2, 2);
    }
  });
  const whiteWallMat = new THREE.MeshStandardMaterial({ map: plasterTex, roughness: 0.54, metalness: 0.02 });
  const warmWhiteSoffitMat = new THREE.MeshStandardMaterial({ color: '#e4e0d8', roughness: 0.50, metalness: 0.03 });
  const portalJambGreyMat = new THREE.MeshStandardMaterial({ color: '#4d5158', roughness: 0.44, metalness: 0.24 });
  const baseboardMat = new THREE.MeshStandardMaterial({ color: '#2a2d34', roughness: 0.38, metalness: 0.36 });
  const blackMullionMat = new THREE.MeshStandardMaterial({ color: '#11141a', roughness: 0.28, metalness: 0.72 });
  const plenumDarkMat = new THREE.MeshStandardMaterial({ color: '#0c0e13', roughness: 0.90, metalness: 0.08 });
  const cableTrayMat = new THREE.MeshStandardMaterial({ color: '#12141a', roughness: 0.34, metalness: 0.66 });
  const steelMat = new THREE.MeshStandardMaterial({ color: '#d4dce6', roughness: 0.18, metalness: 0.88 });
  const mustardTubularMat = new THREE.MeshStandardMaterial({
    color: '#dba61a',
    emissive: '#4d3504',
    emissiveIntensity: 0.18,
    roughness: 0.26,
    metalness: 0.30
  });
  const pjpacFaceGlowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.25, 2.18, 1.98), toneMapped: false });
  const pjpacSideMat = new THREE.MeshStandardMaterial({
    color: '#e6e0d2',
    emissive: '#fff4d4',
    emissiveIntensity: 0.32,
    roughness: 0.32,
    metalness: 0.40
  });

  // Curtain-wall glass with diagonal sky/interior specular sheen
  const curtainGlassTex = makeCanvasTexture(THREE, 512, 512, (g, w, h) => {
    const vg = g.createLinearGradient(0, 0, 0, h);
    vg.addColorStop(0.0, 'rgba(218, 236, 252, 0.34)');
    vg.addColorStop(0.28, 'rgba(204, 224, 242, 0.12)');
    vg.addColorStop(0.74, 'rgba(186, 210, 232, 0.10)');
    vg.addColorStop(1.0, 'rgba(195, 212, 224, 0.26)');
    g.fillStyle = vg;
    g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255, 255, 255, 0.17)';
    g.beginPath(); g.moveTo(w * 0.12, 0); g.lineTo(w * 0.26, 0); g.lineTo(w * 0.04, h); g.lineTo(0, h); g.closePath(); g.fill();
    g.fillStyle = 'rgba(255, 255, 255, 0.12)';
    g.beginPath(); g.moveTo(w * 0.56, 0); g.lineTo(w * 0.65, 0); g.lineTo(w * 0.38, h); g.lineTo(w * 0.30, h); g.closePath(); g.fill();
    g.fillStyle = 'rgba(255, 198, 152, 0.10)';
    g.fillRect(0, h * 0.06, w, h * 0.05);
  }, { alpha: true });
  const curtainGlassMat = new THREE.MeshStandardMaterial({
    map: curtainGlassTex,
    roughness: 0.05,
    metalness: 0.38,
    transparent: true,
    opacity: 0.70,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const clearGlassMat = new THREE.MeshStandardMaterial({
    color: '#d8ebf8',
    roughness: 0.06,
    metalness: 0.32,
    transparent: true,
    opacity: 0.18,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const nextGenGlassTex = makeCanvasTexture(THREE, 256, 256, (g, w, h) => {
    const vg = g.createLinearGradient(0, 0, 0, h);
    vg.addColorStop(0.0, 'rgba(32, 38, 52, 0.42)');
    vg.addColorStop(0.5, 'rgba(38, 44, 58, 0.24)');
    vg.addColorStop(1.0, 'rgba(28, 32, 42, 0.36)');
    g.fillStyle = vg;
    g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(232, 244, 255, 0.12)';
    g.beginPath(); g.moveTo(w * 0.22, 0); g.lineTo(w * 0.38, 0); g.lineTo(w * 0.14, h); g.lineTo(0, h); g.closePath(); g.fill();
  }, { alpha: true });
  const nextGenGlassMat = new THREE.MeshStandardMaterial({
    map: nextGenGlassTex,
    roughness: 0.07,
    metalness: 0.28,
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
    side: THREE.DoubleSide
  });

  // Grounded AO contact-shadow textures (radial disc + linear baseboard crease)
  const aoDiscTex = makeCanvasTexture(THREE, 128, 128, (g, w, h) => {
    const gr = g.createRadialGradient(w * 0.5, h * 0.5, 4, w * 0.5, h * 0.5, w * 0.5);
    gr.addColorStop(0.0, 'rgba(8,10,16,0.56)');
    gr.addColorStop(0.55, 'rgba(8,10,16,0.24)');
    gr.addColorStop(1.0, 'rgba(8,10,16,0.0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
  }, { alpha: true });
  const aoShadowMat = new THREE.MeshBasicMaterial({ map: aoDiscTex, transparent: true, depthWrite: false });
  const aoEdgeTex = makeCanvasTexture(THREE, 128, 64, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, w, 0);
    gr.addColorStop(0.0, 'rgba(10, 12, 18, 0.44)');
    gr.addColorStop(0.32, 'rgba(10, 12, 18, 0.18)');
    gr.addColorStop(1.0, 'rgba(10, 12, 18, 0.0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
  }, { alpha: true });
  const aoEdgeMat = new THREE.MeshBasicMaterial({ map: aoEdgeTex, transparent: true, depthWrite: false });

  // Reusable editorial performing-arts show poster textures (shared across West portal + NextGen West aisle!)
  const symphonyPosterTex = makeCanvasTexture(THREE, 512, 896, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.0, '#f4f6fa');
    bg.addColorStop(0.56, '#e2e8f2');
    bg.addColorStop(0.62, '#141a2e');
    bg.addColorStop(1.0, '#090d1a');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
    const beam = g.createLinearGradient(w * 0.2, 0, w * 0.55, h * 0.65);
    beam.addColorStop(0.0, 'rgba(99, 102, 241, 0.24)');
    beam.addColorStop(1.0, 'rgba(99, 102, 241, 0.0)');
    g.fillStyle = beam;
    g.beginPath(); g.moveTo(0, 0); g.lineTo(w * 0.45, 0); g.lineTo(w * 0.85, h * 0.65); g.lineTo(w * 0.2, h * 0.65); g.closePath(); g.fill();
    g.fillStyle = '#c81e3a';
    g.fillRect(36, 34, w - 72, 66);
    g.fillStyle = '#ffffff';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '900 32px Arial, sans-serif';
    fitFillText(g, 'PJPAC • STAGE 1', w * 0.5, 68, (w - 72) * 0.86, 12);
    const halo = g.createRadialGradient(w * 0.5, h * 0.36, 16, w * 0.5, h * 0.36, 175);
    halo.addColorStop(0.0, 'rgba(250, 204, 21, 0.46)');
    halo.addColorStop(0.6, 'rgba(236, 72, 153, 0.16)');
    halo.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
    g.fillStyle = halo;
    g.fillRect(36, 110, w - 72, 420);
    g.fillStyle = '#181f38';
    g.beginPath();
    g.moveTo(w * 0.50, h * 0.24);
    g.bezierCurveTo(w * 0.36, h * 0.34, w * 0.24, h * 0.52, w * 0.20, h * 0.60);
    g.lineTo(w * 0.80, h * 0.60);
    g.bezierCurveTo(w * 0.72, h * 0.48, w * 0.62, h * 0.34, w * 0.50, h * 0.24);
    g.closePath();
    g.fill();
    g.beginPath(); g.arc(w * 0.50, h * 0.20, 26, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#181f38';
    g.lineWidth = 14;
    g.lineCap = 'round';
    g.beginPath(); g.moveTo(w * 0.46, h * 0.26); g.quadraticCurveTo(w * 0.32, h * 0.20, w * 0.26, h * 0.14); g.stroke();
    g.beginPath(); g.moveTo(w * 0.54, h * 0.26); g.quadraticCurveTo(w * 0.68, h * 0.21, w * 0.74, h * 0.16); g.stroke();
    g.fillStyle = '#facc15';
    g.fillRect(58, h * 0.635, w - 116, 4);
    g.fillStyle = '#ffffff';
    g.font = '900 46px "Georgia", serif';
    fitFillText(g, 'SYMPHONY', w * 0.5, h * 0.705, w * 0.80, 14);
    g.font = '800 38px "Georgia", serif';
    g.fillStyle = '#fde68a';
    fitFillText(g, 'GALA LIVE', w * 0.5, h * 0.768, w * 0.80, 14);
    g.fillStyle = '#cbd5e1';
    g.font = '600 22px Arial, sans-serif';
    fitFillText(g, 'NERO EVENT SPACE • 1 UTAMA E', w * 0.5, h * 0.845, w * 0.80, 11);
    g.fillStyle = '#38bdf8';
    g.font = '700 20px Arial, sans-serif';
    fitFillText(g, 'TICKETS AT ONETIX.COM.MY', w * 0.5, h * 0.905, w * 0.80, 11);
  }, { isSignage: true });
  const symphonyPosterMat = new THREE.MeshStandardMaterial({
    map: symphonyPosterTex,
    emissive: '#ffffff',
    emissiveMap: symphonyPosterTex,
    emissiveIntensity: 1.38,
    roughness: 0.18
  });

  // =========================================================================
  // 1. WARM GLOSSY CREAM DIAMOND-INLAID MARBLE FLOOR + SPECULAR PJPAC REFLECTION
  //    Spans real North PJPAC Promenade (x in [-182.2, -154.8], z in [-19.5, -12.6])
  //    at y = 18.016 (strictly below 18.022 live planar Reflector -> 0 Z-fighting!)
  // =========================================================================
  {
    const floorTex = makeCanvasTexture(THREE, 1024, 1024, (g, w, h) => {
      g.fillStyle = '#b4a793';
      g.fillRect(0, 0, w, h);
      const cols = 4;
      const rows = 4;
      const tw = w / cols;
      const th = h / rows;
      const creams = ['#d3c6b2', '#ccc0ab', '#d8ccb9', '#cabca3', '#d5c8b5', '#cfc2ae'];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x0 = c * tw;
          const y0 = r * th;
          g.fillStyle = creams[(r * 5 + c * 3) % creams.length];
          g.fillRect(x0 + 2, y0 + 2, tw - 4, th - 4);
          const vg = g.createLinearGradient(x0, y0, x0 + tw, y0 + th);
          vg.addColorStop(0, 'rgba(255,252,244,0.14)');
          vg.addColorStop(0.5, 'rgba(176,158,134,0.08)');
          vg.addColorStop(1, 'rgba(244,236,222,0.12)');
          g.fillStyle = vg;
          g.fillRect(x0 + 2, y0 + 2, tw - 4, th - 4);
          g.strokeStyle = 'rgba(156,142,122,0.24)';
          g.lineWidth = 1.6;
          g.beginPath();
          g.moveTo(x0 + 18 + ((r * 37 + c * 53) % 40), y0 + 12);
          g.bezierCurveTo(x0 + tw * 0.4, y0 + th * 0.36, x0 + tw * 0.65, y0 + th * 0.62, x0 + tw - 16, y0 + th - 14 - ((r * 29 + c * 19) % 32));
          g.stroke();
        }
      }
      const diamondCols = [
        ['#9e2a27', '#c56a24', '#395574', '#9e2a27'],
        ['#395574', '#9e2a27', '#cc762a', '#395574'],
        ['#c56a24', '#395574', '#9e2a27', '#c56a24'],
        ['#9e2a27', '#cc762a', '#395574', '#9e2a27']
      ];
      const dRad = 18;
      for (let r = 0; r <= rows; r++) {
        for (let c = 0; c <= cols; c++) {
          const cx = c * tw;
          const cy = r * th;
          g.save();
          g.translate(cx, cy);
          g.rotate(Math.PI * 0.25);
          g.fillStyle = '#8f8474';
          g.fillRect(-dRad - 2, -dRad - 2, (dRad + 2) * 2, (dRad + 2) * 2);
          g.fillStyle = diamondCols[r % rows][c % cols];
          g.fillRect(-dRad, -dRad, dRad * 2, dRad * 2);
          g.fillStyle = 'rgba(255,255,255,0.16)';
          g.fillRect(-dRad, -dRad, dRad * 2, dRad * 0.7);
          g.restore();
        }
      }
    }, { repeatX: 5.5, repeatY: 1.8 });

    // Sunlit foreground promenade marble floor (x = -175.1 .. -154.8, z = -19.5 .. -12.6)
    const fgFloorMat = new THREE.MeshStandardMaterial({
      map: floorTex,
      color: '#eee5d7',
      roughness: 0.13,
      metalness: 0.07,
      envMapIntensity: 0.96
    });
    add(root, new THREE.PlaneGeometry(20.3, 6.9), fgFloorMat, -164.95, y2F + 0.016, -16.05, -Math.PI * 0.5);

    // Slightly warmer shaded inner PJPAC lobby floor (x = -182.2 .. -175.1, z = -19.5 .. -12.6)
    const midFloorTex = floorTex.clone();
    midFloorTex.repeat.set(1.9, 1.8);
    midFloorTex.needsUpdate = true;
    const midFloorMat = new THREE.MeshStandardMaterial({
      map: midFloorTex,
      color: '#ccc0ae',
      roughness: 0.15,
      metalness: 0.06,
      envMapIntensity: 0.84
    });
    add(root, new THREE.PlaneGeometry(7.1, 6.9), midFloorMat, -178.65, y2F + 0.016, -16.05, -Math.PI * 0.5);

    // Sleek brushed-stainless architectural floor threshold transition strips (East entry -154.8 & Portal -175.05)
    add(root, new THREE.BoxGeometry(0.11, 0.008, 6.92), steelMat, -154.82, y2F + 0.019, -16.05);
    add(root, new THREE.BoxGeometry(0.10, 0.008, 6.90), steelMat, -175.05, y2F + 0.019, -16.05);
    add(root, new THREE.BoxGeometry(0.10, 0.008, 6.40), baseboardMat, -182.18, y2F + 0.019, -16.10);

    // Grounded soft floor-wall baseboard contact AO strips along North curtain wall & South NextGen wall
    add(root, new THREE.PlaneGeometry(0.45, 25.2), aoEdgeMat, -167.4, y2F + 0.026, -12.82, -Math.PI * 0.5, 0, Math.PI * 0.5);
    add(root, new THREE.PlaneGeometry(0.45, 26.8), aoEdgeMat, -168.4, y2F + 0.026, -19.24, -Math.PI * 0.5, 0, -Math.PI * 0.5);
    // Portal jamb base contact AO pools
    add(root, new THREE.PlaneGeometry(0.90, 0.90), aoShadowMat, -175.05, y2F + 0.026, -12.85, -Math.PI * 0.5);
    add(root, new THREE.PlaneGeometry(0.90, 0.90), aoShadowMat, -175.05, y2F + 0.026, -19.25, -Math.PI * 0.5);

    // Deep dark midnight-slate theatre corridor floor inside recessed PJPAC vaulted foyer (x = -182.0 .. -186.45)
    const vestFloorTex = makeCanvasTexture(THREE, 512, 512, (g, w, h) => {
      const gr = g.createLinearGradient(0, 0, w, 0);
      gr.addColorStop(0.0, '#111622');
      gr.addColorStop(0.45, '#1b2436');
      gr.addColorStop(0.85, '#253047');
      gr.addColorStop(1.0, '#303b52');
      g.fillStyle = gr;
      g.fillRect(0, 0, w, h);
      // Subtle linear woven carpet ribs running along corridor depth
      g.strokeStyle = 'rgba(255, 255, 255, 0.035)';
      g.lineWidth = 2;
      for (let y = 8; y < h; y += 16) {
        g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke();
      }
      // Faint cool indigo vault bounce along tunnel center
      const sheen = g.createLinearGradient(0, 0, 0, h);
      sheen.addColorStop(0.0, 'rgba(8, 10, 18, 0.42)');
      sheen.addColorStop(0.5, 'rgba(56, 86, 148, 0.14)');
      sheen.addColorStop(1.0, 'rgba(8, 10, 18, 0.36)');
      g.fillStyle = sheen;
      g.fillRect(0, 0, w, h);
    });
    const vestFloorMat = new THREE.MeshStandardMaterial({ map: vestFloorTex, roughness: 0.42, metalness: 0.08 });
    add(root, new THREE.PlaneGeometry(4.5, 6.2), vestFloorMat, -184.25, y2F + 0.082, -16.10, -Math.PI * 0.5);
    // Sleek dark-anodized threshold ramp bridging cream marble (18.016) to dark theatre carpet (18.082) cleanly
    add(root, new THREE.BoxGeometry(0.32, 0.07, 6.2), baseboardMat, -182.00, y2F + 0.048, -16.10, 0, 0, -0.18);

    // Crisp perspective-matched specular reflection of glowing 'PJPAC' + left lightbox on foreground cream marble!
    const pjpacReflTex = makeCanvasTexture(THREE, 1024, 256, (g, w, h) => {
      const halo = g.createRadialGradient(w * 0.5, h * 0.5, 20, w * 0.5, h * 0.5, w * 0.46);
      halo.addColorStop(0.0, 'rgba(255, 253, 242, 0.26)');
      halo.addColorStop(0.7, 'rgba(255, 248, 228, 0.08)');
      halo.addColorStop(1.0, 'rgba(255, 248, 228, 0.0)');
      g.fillStyle = halo;
      g.fillRect(0, 0, w, h);
      g.save();
      g.shadowColor = 'rgba(255, 254, 246, 0.96)';
      g.shadowBlur = 7;
      g.fillStyle = 'rgba(255, 255, 252, 0.96)';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '900 176px "Arial Black", "Inter", Arial, sans-serif';
      const letters = ['P', 'J', 'P', 'A', 'C'];
      const xs = [0.10, 0.30, 0.50, 0.70, 0.90];
      for (let i = 0; i < letters.length; i++) g.fillText(letters[i], w * xs[i], h * 0.52);
      g.shadowBlur = 0;
      g.fillStyle = '#ffffff';
      for (let i = 0; i < letters.length; i++) g.fillText(letters[i], w * xs[i], h * 0.52);
      g.restore();
    }, { alpha: true });
    const pjpacReflMat = new THREE.MeshBasicMaterial({
      map: pjpacReflTex,
      color: new THREE.Color(1.32, 1.28, 1.20),
      transparent: true,
      opacity: 0.66,
      depthWrite: false,
      toneMapped: false
    });
    const pjpacReflGeo = makeWestFloorReflectionQuad(THREE, -167.2, -15.95, y2F, -181.82, -13.95, -18.25, 3.06, 3.78, 0.025);
    add(root, pjpacReflGeo, pjpacReflMat, 0, 0, 0, 0, 0, 0, 3, true);

    const sqReflTex = makeCanvasTexture(THREE, 256, 256, (g, w, h) => {
      g.fillStyle = 'rgba(255, 254, 248, 0.25)';
      g.fillRect(18, 18, w - 36, h - 36);
      g.shadowColor = 'rgba(255, 253, 242, 0.95)';
      g.shadowBlur = 12;
      g.fillStyle = 'rgba(255, 255, 250, 0.92)';
      g.fillRect(36, 36, w - 72, h - 72);
    }, { alpha: true });
    const sqReflMat = new THREE.MeshBasicMaterial({
      map: sqReflTex,
      color: new THREE.Color(1.26, 1.23, 1.16),
      transparent: true,
      opacity: 0.60,
      depthWrite: false,
      toneMapped: false
    });
    const sqReflGeo = makeWestFloorReflectionQuad(THREE, -167.2, -15.95, y2F, -179.08, -12.64, -13.40, 2.88, 3.60, 0.025);
    add(root, sqReflGeo, sqReflMat, 0, 0, 0, 0, 0, 0, 3, true);
  }

  // =========================================================================
  // 2. REAL 4-SIDED ENCLOSED ARCHITECTURAL NEXTGEN THEME PARK VOLUME
  //    Strictly aligned to collisionSystem.js collider: x in [-180.0, -155.0],
  //    z in [-12.6, -6.5] (100% 360°-finished facades on N, S, E & W — zero
  //    dead ends, zero blank backfaces, wide open walkways on all 4 sides!)
  // =========================================================================
  {
    const xMin = -180.0;
    const xMax = -155.0;
    const zN = -12.6;
    const zS = -6.5;
    const volW = xMax - xMin; // 25.0m
    const volD = zS - zN;     // 6.1m
    const volCx = (xMin + xMax) * 0.5; // -167.5
    const volCz = (zN + zS) * 0.5;     // -9.55
    const volH = 5.36; // Seals cleanly flush into 2F ceiling soffit (y = 23.36)!

    // ---- 2A. STRUCTURAL ENVELOPE + 3D NORTH SOFT-PLAY CAVITY & SOUTH RECESSED FLAGSHIP ATRIUM ----
    add(root, new THREE.BoxGeometry(volW, 0.16, volD), whiteWallMat, volCx, y2F + volH - 0.08, volCz);

    // Watertight enclosed side & core structural blocks carving TWO genuine 3D interior spaces inside [-180,-155]x[-12.6,-6.5]:
    //   1) North Soft-Play Cavity: x in [-173.65, -159.35], z in [-12.56, -9.90] (2.66m deep, visible through North glass!)
    //   2) South Flagship Reception Atrium: x in [-174.60, -162.40], z in [-9.55, -6.50] (3.05m deep, open to South concourse!)
    add(root, new THREE.BoxGeometry(5.40, volH, 4.90), whiteWallMat, -177.30, y2F + volH * 0.5, -8.95);  // West solid block
    add(root, new THREE.BoxGeometry(0.95, volH, 1.50), whiteWallMat, -174.125, y2F + volH * 0.5, -10.65); // West divider plug
    add(root, new THREE.BoxGeometry(7.40, volH, 3.05), whiteWallMat, -158.70, y2F + volH * 0.5, -8.025); // East South solid block
    add(root, new THREE.BoxGeometry(4.35, volH, 3.01), whiteWallMat, -157.175, y2F + volH * 0.5, -11.055); // East North block (behind 3D Lion Mural)
    add(root, new THREE.BoxGeometry(15.35, volH, 0.35), whiteWallMat, -166.975, y2F + volH * 0.5, -9.725); // Central core divider

    // Lit 3D interior soft-play cavity behind North glass partition (x = -173.65..-159.35, z = -12.56..-9.90)
    const ngInteriorTex = makeCanvasTexture(THREE, 512, 512, (g, w, h) => {
      const bg = g.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0.0, '#1a1e28');
      bg.addColorStop(0.42, '#272c3a');
      bg.addColorStop(0.76, '#343947');
      bg.addColorStop(1.0, '#4d525e');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);
      const glow1 = g.createRadialGradient(w * 0.28, h * 0.36, 12, w * 0.28, h * 0.36, 145);
      glow1.addColorStop(0.0, 'rgba(236, 72, 153, 0.28)');
      glow1.addColorStop(1.0, 'rgba(236, 72, 153, 0.0)');
      g.fillStyle = glow1;
      g.fillRect(0, 0, w, h);
      const glow2 = g.createRadialGradient(w * 0.72, h * 0.42, 12, w * 0.72, h * 0.42, 155);
      glow2.addColorStop(0.0, 'rgba(56, 189, 248, 0.24)');
      glow2.addColorStop(1.0, 'rgba(56, 189, 248, 0.0)');
      g.fillStyle = glow2;
      g.fillRect(0, 0, w, h);
    }, { repeatX: 2, repeatY: 1 });
    const ngInteriorMat = new THREE.MeshStandardMaterial({ map: ngInteriorTex, roughness: 0.62 });
    const ngIntFloorMat = new THREE.MeshStandardMaterial({ color: '#5c626e', roughness: 0.32, metalness: 0.08 });
    const cavW = 14.30;
    const cavCx = -166.50;
    add(root, new THREE.BoxGeometry(cavW, 3.92, 0.08), ngInteriorMat, cavCx, y2F + 2.02, -9.94);
    add(root, new THREE.BoxGeometry(cavW, 0.08, 2.62), ngIntFloorMat, cavCx, y2F + 0.04, -11.25);
    add(root, new THREE.BoxGeometry(cavW, 0.12, 2.62), plenumDarkMat, cavCx, y2F + 3.96, -11.25);
    const ngUpperRedLed = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 0.45, 0.18), toneMapped: false });
    add(root, new THREE.BoxGeometry(13.8, 0.05, 0.08), ngUpperRedLed, cavCx, y2F + 3.74, -11.90);

    // ---- 2A-1. INTERIOR MULTI-LEVEL YELLOW/BLACK SOFT-PLAY CLIMBING CAGE, RED UPPER FRAME, BLUE SPIRAL SLIDE & ANGULAR ROCK-CLIMBING WALL ----
    {
      const spYellowMat = new THREE.MeshStandardMaterial({ color: '#eab308', emissive: '#713f12', emissiveIntensity: 0.14, roughness: 0.34, metalness: 0.08 });
      const spBlackMat  = new THREE.MeshStandardMaterial({ color: '#181a20', roughness: 0.46, metalness: 0.24 });
      const spRedMat    = new THREE.MeshStandardMaterial({ color: '#dc2626', emissive: '#7f1d1d', emissiveIntensity: 0.18, roughness: 0.30, metalness: 0.22 });
      const spBlueMat   = new THREE.MeshStandardMaterial({ color: '#2563eb', emissive: '#1e3a8a', emissiveIntensity: 0.22, roughness: 0.22, metalness: 0.14 });
      const spGreyRockMat = new THREE.MeshStandardMaterial({ color: '#64748b', roughness: 0.72, metalness: 0.06 });
      const spLightRockMat = new THREE.MeshStandardMaterial({ color: '#94a3b8', roughness: 0.68, metalness: 0.06 });
      const spSafetyCableMat = new THREE.MeshStandardMaterial({ color: '#f1f5f9', emissive: '#e2e8f0', emissiveIntensity: 0.22, roughness: 0.28, metalness: 0.22 });

      // Multi-level Yellow & Black Soft-Play Climbing Cage (x = -165.4 .. -159.8, z = -11.75 .. -10.15)
      const cagePostGeo = new THREE.CylinderGeometry(0.055, 0.055, 3.60, 8);
      const cageBeamXGeo = new THREE.BoxGeometry(5.40, 0.12, 0.10);
      const cageDeckGeo = new THREE.BoxGeometry(5.20, 0.10, 1.38);
      for (const px of [-165.2, -163.4, -161.6, -159.8]) {
        add(root, cagePostGeo, spBlackMat, px, y2F + 1.88, -11.68);
        add(root, cagePostGeo, spBlackMat, px, y2F + 1.88, -10.28);
      }
      // Two play levels (yellow padded decks + black protective rails)
      for (const ly of [1.26, 2.42]) {
        add(root, cageDeckGeo, spYellowMat, -162.5, y2F + ly, -10.98);
        add(root, cageBeamXGeo, spBlackMat, -162.5, y2F + ly + 0.56, -11.68);
        add(root, cageBeamXGeo, spYellowMat, -162.5, y2F + ly + 0.06, -11.68);
      }
      // Subtle translucent safety netting across soft-play bays
      const netTex = makeCanvasTexture(THREE, 128, 128, (g, w, h) => {
        g.strokeStyle = 'rgba(20, 24, 32, 0.55)';
        g.lineWidth = 4;
        for (let i = -h; i < w + h; i += 24) {
          g.beginPath(); g.moveTo(i, 0); g.lineTo(i + h, h); g.stroke();
          g.beginPath(); g.moveTo(i + h, 0); g.lineTo(i, h); g.stroke();
        }
      }, { repeatX: 4, repeatY: 2, alpha: true });
      const netMat = new THREE.MeshStandardMaterial({ map: netTex, transparent: true, opacity: 0.72, depthWrite: false, side: THREE.DoubleSide });
      add(root, new THREE.PlaneGeometry(5.30, 2.30), netMat, -162.5, y2F + 1.82, -11.64, 0, Math.PI);

      // Vivid Red Upper Structural Frame above the climbing cage (y2F + 2.45 .. 3.62)
      add(root, new THREE.BoxGeometry(5.65, 0.16, 0.14), spRedMat, -162.5, y2F + 3.52, -11.68);
      add(root, new THREE.BoxGeometry(5.65, 0.16, 0.14), spRedMat, -162.5, y2F + 3.52, -10.28);
      const redCrossGeo = new THREE.BoxGeometry(0.12, 0.14, 1.52);
      const redUpperPostGeo = new THREE.BoxGeometry(0.12, 1.12, 0.12);
      for (const rx of [-165.2, -163.4, -161.6, -159.8]) {
        add(root, redCrossGeo, spRedMat, rx, y2F + 3.52, -10.98);
        add(root, redUpperPostGeo, spRedMat, rx, y2F + 3.00, -11.68);
      }

      // Glossy Blue Spiral Slide descending from upper deck (x = -165.85, z = -11.15, y = 2.45 -> 0.24)
      const spiralPts = [];
      const turns = 1.65;
      const steps = 20;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const ang = t * Math.PI * 2 * turns - 0.5;
        const rad = 0.54;
        spiralPts.push(new THREE.Vector3(
          -165.85 + Math.cos(ang) * rad,
          y2F + 2.44 - t * 2.16,
          -11.12 + Math.sin(ang) * rad
        ));
      }
      const spiralCurve = new THREE.CatmullRomCurve3(spiralPts);
      add(root, new THREE.TubeGeometry(spiralCurve, 24, 0.26, 8, false), spBlueMat, 0, 0, 0);
      add(root, new THREE.CylinderGeometry(0.11, 0.13, 2.65, 8), spBlackMat, -165.85, y2F + 1.40, -11.12);
      add(root, new THREE.BoxGeometry(1.45, 0.12, 1.35), spYellowMat, -165.85, y2F + 0.14, -11.12); // landing crash mat

      // Angular Yellow & Slate-Grey Geometric Rock-Climbing Wall (x = -173.3 .. -167.0, z = -10.55..-10.05)
      const rockPanels = [
        { x: -172.55, y: 1.98, z: -10.22, w: 1.45, h: 3.52, ry: 0.14, rx: 0.06, mat: spGreyRockMat },
        { x: -171.22, y: 1.98, z: -10.36, w: 1.40, h: 3.52, ry: -0.16, rx: -0.05, mat: spYellowMat },
        { x: -169.88, y: 1.98, z: -10.24, w: 1.42, h: 3.52, ry: 0.12, rx: 0.07, mat: spLightRockMat },
        { x: -168.54, y: 1.98, z: -10.38, w: 1.40, h: 3.52, ry: -0.14, rx: -0.06, mat: spYellowMat },
        { x: -167.42, y: 1.98, z: -10.22, w: 1.10, h: 3.52, ry: 0.10, rx: 0.05, mat: spGreyRockMat }
      ];
      for (const rp of rockPanels) {
        add(root, new THREE.BoxGeometry(rp.w, rp.h, 0.18), rp.mat, rp.x, y2F + rp.y, rp.z, rp.rx, rp.ry, 0);
      }
      // Colorful climbing holds & padded floor crash mats
      const holdGeo = new THREE.BoxGeometry(0.11, 0.08, 0.08);
      const holdMats = [spRedMat, spBlueMat, spYellowMat, spBlackMat];
      for (let hi = 0; hi < 24; hi++) {
        const hx = -173.0 + (hi * 0.255);
        const hy = y2F + 0.68 + ((hi * 37) % 28) * 0.10;
        const hz = -10.44 - (hi % 2) * 0.08;
        add(root, holdGeo, holdMats[hi % holdMats.length], hx, hy, hz);
      }
      add(root, new THREE.BoxGeometry(6.30, 0.18, 1.10), spBlackMat, -170.15, y2F + 0.17, -10.85);

      // Vertical White Tensioned Safety Cables right behind the glass partition (z = -12.18, floor-to-ceiling!)
      const safetyCableGeo = new THREE.CylinderGeometry(0.011, 0.011, 3.74, 5);
      for (let cx = -159.70; cx >= -173.35; cx -= 0.45) {
        add(root, safetyCableGeo, spSafetyCableMat, cx, y2F + 2.02, -12.18);
      }
    }

    // ---- 2B. NORTH PROMENADE FACE (z = -12.60, facing -Z into North PJPAC Promenade!) ----
    // Matte-white header above recessed NextGen glass & 3D Lion Mural bay (x = -173.9..-155.0, y = 22.00..23.36)
    add(root, new THREE.BoxGeometry(19.0, 1.38, 1.24), whiteWallMat, -164.5, y2F + 4.68, -12.00);
    // Dark anodized baseboard curb under glass & mural
    add(root, new THREE.BoxGeometry(18.9, 0.14, 0.20), baseboardMat, -164.5, y2F + 0.07, zN + 0.06);
    // East white corner return pier closing glass/mural recess cleanly at x = -155.14
    add(root, new THREE.BoxGeometry(0.28, volH, 1.24), whiteWallMat, -155.14, y2F + volH * 0.5, -12.00);

    // ---- 2B-1. PROMINENT 3D ROARING LION BREAKING THROUGH CONCRETE WALL MURAL (x = -159.30..-155.30, z = -12.56) ----
    // ("YOU ARE STRONGER THAN YOU THINK / EMPOWER YOURSELF" along 2F NextGen East corridor — zero overlap with POV-09 hero speech bubbles!)
    {
      const lionMuralTex = makeCanvasTexture(THREE, 1024, 1024, (g, w, h) => {
        // Raw architectural concrete wall base
        const cg = g.createLinearGradient(0, 0, w, h);
        cg.addColorStop(0.0, '#787b80');
        cg.addColorStop(0.5, '#64676d');
        cg.addColorStop(1.0, '#4f5258');
        g.fillStyle = cg;
        g.fillRect(0, 0, w, h);
        // Formwork tie-holes & subtle concrete panel seams
        g.strokeStyle = 'rgba(35, 38, 44, 0.28)';
        g.lineWidth = 3;
        g.strokeRect(18, 18, w - 36, h - 36);
        for (let y = 256; y < h; y += 256) {
          g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke();
        }
        for (let i = 0; i < 420; i++) {
          g.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.045)' : 'rgba(18,20,24,0.065)';
          g.fillRect((i * 89) % w, (i * 157) % h, 6, 4);
        }

        // Dramatic jagged shattered concrete breakthrough cavity in center
        const cx = w * 0.50;
        const cy = h * 0.50;
        g.fillStyle = '#15181e';
        g.beginPath();
        const crackPts = [
          [0.24, 0.28], [0.36, 0.18], [0.52, 0.16], [0.68, 0.21], [0.80, 0.34],
          [0.84, 0.52], [0.76, 0.70], [0.62, 0.78], [0.40, 0.77], [0.24, 0.68], [0.18, 0.48]
        ];
        crackPts.forEach(([px, py], idx) => {
          if (idx === 0) g.moveTo(w * px, h * py);
          else g.lineTo(w * px, h * py);
        });
        g.closePath();
        g.fill();
        g.strokeStyle = '#d1d5db';
        g.lineWidth = 10;
        g.stroke();

        // Radial concrete fracture cracks radiating outward
        g.strokeStyle = '#1f232b';
        g.lineWidth = 5;
        const cracks = [
          [0.24, 0.28, 0.10, 0.16], [0.68, 0.21, 0.84, 0.10], [0.84, 0.52, 0.95, 0.46],
          [0.76, 0.70, 0.90, 0.82], [0.24, 0.68, 0.10, 0.78], [0.18, 0.48, 0.06, 0.52]
        ];
        for (const [x1, y1, x2, y2] of cracks) {
          g.beginPath();
          g.moveTo(w * x1, h * y1);
          g.lineTo(w * ((x1 + x2) * 0.5 + 0.02), h * ((y1 + y2) * 0.5 - 0.02));
          g.lineTo(w * x2, h * y2);
          g.stroke();
        }

        // Sculptural 3D-shaded roaring lion mane & head emerging from shattered wall
        const maneGrad = g.createRadialGradient(cx, cy - 10, 48, cx, cy, 290);
        maneGrad.addColorStop(0.0, '#d97706');
        maneGrad.addColorStop(0.45, '#92400e');
        maneGrad.addColorStop(0.78, '#451a03');
        maneGrad.addColorStop(1.0, 'rgba(20, 12, 8, 0.0)');
        g.fillStyle = maneGrad;
        g.beginPath();
        for (let a = 0; a < 24; a++) {
          const ang = (a / 24) * Math.PI * 2;
          const r = a % 2 === 0 ? 278 : 214;
          const lx = cx + Math.cos(ang) * r;
          const ly = cy + Math.sin(ang) * r * 0.96;
          if (a === 0) g.moveTo(lx, ly);
          else g.lineTo(lx, ly);
        }
        g.closePath();
        g.fill();

        // Lion face silhouette & golden-ochre muzzle highlights
        const faceGrad = g.createRadialGradient(cx, cy - 26, 20, cx, cy, 175);
        faceGrad.addColorStop(0.0, '#f59e0b');
        faceGrad.addColorStop(0.55, '#b45309');
        faceGrad.addColorStop(1.0, '#5c2808');
        g.fillStyle = faceGrad;
        g.beginPath(); g.ellipse(cx, cy - 8, 152, 166, 0, 0, Math.PI * 2); g.fill();

        // Fierce furrowed brows & glowing amber eyes
        g.fillStyle = '#291204';
        g.beginPath(); g.moveTo(cx - 108, cy - 68); g.lineTo(cx - 26, cy - 42); g.lineTo(cx - 98, cy - 24); g.closePath(); g.fill();
        g.beginPath(); g.moveTo(cx + 108, cy - 68); g.lineTo(cx + 26, cy - 42); g.lineTo(cx + 98, cy - 24); g.closePath(); g.fill();
        g.fillStyle = '#fde047';
        g.beginPath(); g.ellipse(cx - 58, cy - 42, 20, 11, 0.18, 0, Math.PI * 2); g.fill();
        g.beginPath(); g.ellipse(cx + 58, cy - 42, 20, 11, -0.18, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#111827';
        g.beginPath(); g.arc(cx - 58, cy - 42, 7, 0, Math.PI * 2); g.fill();
        g.beginPath(); g.arc(cx + 58, cy - 42, 7, 0, Math.PI * 2); g.fill();

        // Nose bridge & wide roaring open jaw with sharp ivory fangs
        g.fillStyle = '#3b1c0a';
        g.beginPath(); g.moveTo(cx - 34, cy - 8); g.lineTo(cx + 34, cy - 8); g.lineTo(cx, cy + 28); g.closePath(); g.fill();
        g.fillStyle = '#18080a';
        g.beginPath(); g.ellipse(cx, cy + 88, 78, 56, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#991b1b';
        g.beginPath(); g.ellipse(cx, cy + 106, 54, 28, 0, 0, Math.PI * 2); g.fill();
        // Upper & lower fangs
        g.fillStyle = '#f8fafc';
        for (const [fx, fy, dir] of [[-46, 46, 1], [46, 46, 1], [-38, 128, -1], [38, 128, -1]]) {
          g.beginPath();
          g.moveTo(cx + fx - 12, cy + fy);
          g.lineTo(cx + fx + 12, cy + fy);
          g.lineTo(cx + fx, cy + fy + dir * 32);
          g.closePath();
          g.fill();
        }

        // Bold crisp stenciled motivational typography above & below the breakthrough
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillStyle = 'rgba(15, 18, 24, 0.72)';
        g.fillRect(54, 34, w - 108, 92);
        g.fillStyle = '#f8fafc';
        g.font = '900 44px "Arial Black", Arial, sans-serif';
        fitFillText(g, 'YOU ARE STRONGER THAN YOU THINK', w * 0.5, 80, w * 0.84, 16);

        g.fillStyle = '#facc15';
        g.fillRect(154, h - 134, w - 308, 86);
        g.fillStyle = '#111827';
        g.font = '900 50px "Arial Black", Arial, sans-serif';
        fitFillText(g, 'EMPOWER YOURSELF', w * 0.5, h - 91, (w - 308) * 0.86, 16);
      }, { isSignage: true });

      const lionMuralMat = new THREE.MeshStandardMaterial({
        map: lionMuralTex,
        emissive: '#ffffff',
        emissiveMap: lionMuralTex,
        emissiveIntensity: 0.14,
        roughness: 0.56,
        metalness: 0.06
      });
      const concreteShardMat = new THREE.MeshStandardMaterial({ color: '#6b6e75', roughness: 0.78, metalness: 0.04 });
      // Main concrete mural face on North Promenade (x = -159.30..-155.30, facing -Z)
      add(root, new THREE.PlaneGeometry(3.96, 3.82), lionMuralMat, -157.30, y2F + 2.02, zN - 0.01, 0, Math.PI);
      // 3D fractured concrete relief shards jutting subtly from the wall edge (strictly 4..7cm proud -> zero obstruction!)
      const shardSpecs = [
        [-158.65, 2.75, 0.24, 0.42, 0.07, 0.18],
        [-155.95, 2.68, 0.26, 0.46, 0.07, -0.22],
        [-158.55, 1.32, 0.28, 0.36, 0.07, -0.15],
        [-156.05, 1.28, 0.24, 0.38, 0.07, 0.20]
      ];
      for (const [sx, sy, sw, sh, sd, rz] of shardSpecs) {
        add(root, new THREE.BoxGeometry(sw, sh, sd), concreteShardMat, sx, y2F + sy, zN - 0.035, 0, 0, rz);
      }
      // Matte-black architectural frame border separating Lion Mural bay from glazed soft-play frontage
      add(root, new THREE.BoxGeometry(0.08, 3.86, 0.12), blackMullionMat, -155.30, y2F + 2.02, zN + 0.02);
      add(root, new THREE.BoxGeometry(0.08, 3.86, 0.12), blackMullionMat, -159.30, y2F + 2.02, zN + 0.02);
    }

    // Semi-transparent tinted glass sheet across the glazed NextGen North frontage (x = -173.70 .. -159.30)
    add(root, new THREE.PlaneGeometry(14.40, 3.84), nextGenGlassMat, -166.50, y2F + 2.02, zN + 0.08, 0, Math.PI);

    // Matte-black aluminum curtain-mullion grid across glazed North frontage (4 hero decal panes x = -170.3..-173.7 + soft-play viewing bays)
    const ngVertXs = [-160.3, -162.8, -165.3, -167.8, -169.45, -170.30, -171.15, -172.00, -172.85, -173.70];
    const ngVertGeo = new THREE.BoxGeometry(0.06, 3.86, 0.10);
    for (const mx of ngVertXs) {
      add(root, ngVertGeo, blackMullionMat, mx, y2F + 2.02, zN + 0.04);
    }
    const ngHorizGeo = new THREE.BoxGeometry(14.40, 0.06, 0.10);
    for (const hy of [0.16, 1.10, 1.78, 3.06, 3.92]) {
      add(root, ngHorizGeo, blackMullionMat, -166.50, y2F + hy, zN + 0.04);
    }

    // Translucent pastel olive/plum lower-mid tinted panes (y = 1.12..1.74)
    const heroPaneXs = [-169.88, -170.725, -171.575, -172.425, -173.275];
    const tintCols = ['#4d563c', '#5b6743', '#6e7648', '#684049', '#534a5d'];
    const tintGeo = new THREE.PlaneGeometry(0.79, 0.62);
    for (let i = 0; i < heroPaneXs.length; i++) {
      const tMat = new THREE.MeshStandardMaterial({
        color: tintCols[i],
        roughness: 0.16,
        metalness: 0.14,
        transparent: true,
        opacity: 0.54,
        depthWrite: false,
        side: THREE.DoubleSide
      });
      add(root, tintGeo, tMat, heroPaneXs[i], y2F + 1.44, zN + 0.06, 0, Math.PI);
    }

    // 5 Crisp Unclipped Alpha-Cutout Speech-Bubble Vinyl Decals strictly INSIDE their individual panes!
    const makeSpeechBubbleMat = (bgCol, accentCol, lines, { fontSizes, textCols, tailDir = 'right', sparks = false, badge = false }) => {
      const tex = makeCanvasTexture(THREE, 512, 512, (g, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.44;
        const rx = w * 0.42;
        const ry = h * 0.36;
        if (sparks) {
          g.strokeStyle = '#fde047';
          g.lineWidth = 10;
          g.lineCap = 'round';
          g.beginPath(); g.moveTo(92, 68); g.lineTo(126, 108); g.stroke();
          g.beginPath(); g.moveTo(138, 40); g.lineTo(156, 86); g.stroke();
        }
        g.save();
        g.fillStyle = bgCol;
        g.strokeStyle = '#ffffff';
        g.lineWidth = 14;
        g.lineJoin = 'round';
        g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); g.fill(); g.stroke();
        const txBase = tailDir === 'right' ? cx + rx * 0.12 : cx - rx * 0.12;
        const txTip  = tailDir === 'right' ? cx + rx * 0.42 : cx - rx * 0.40;
        g.beginPath(); g.moveTo(txBase - 34, cy + ry * 0.80); g.lineTo(txTip, cy + ry * 1.30); g.lineTo(txBase + 34, cy + ry * 0.78); g.closePath(); g.fill();
        g.beginPath(); g.moveTo(txBase - 34, cy + ry * 0.86); g.lineTo(txTip, cy + ry * 1.30); g.lineTo(txBase + 34, cy + ry * 0.84); g.stroke();
        g.beginPath(); g.ellipse(cx, cy, rx - 7, ry - 7, 0, 0, Math.PI * 2); g.fill();
        const sheen = g.createLinearGradient(cx, cy - ry, cx, cy + ry);
        sheen.addColorStop(0.0, 'rgba(255,255,255,0.14)');
        sheen.addColorStop(0.5, 'rgba(255,255,255,0.0)');
        sheen.addColorStop(1.0, 'rgba(0,0,0,0.14)');
        g.fillStyle = sheen;
        g.beginPath(); g.ellipse(cx, cy, rx - 8, ry - 8, 0, 0, Math.PI * 2); g.fill();
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        const n = lines.length;
        const totalSpan = n === 1 ? 0 : n === 2 ? 98 : 134;
        for (let i = 0; i < n; i++) {
          const ly = n === 1 ? cy : (cy - totalSpan * 0.5) + (i / (n - 1)) * totalSpan;
          const fs = fontSizes[i] || 56;
          g.font = `900 ${fs}px "Trebuchet MS", "Arial Black", Arial, sans-serif`;
          if (accentCol && i === 0 && n === 2 && sparks) {
            g.lineWidth = 9;
            g.strokeStyle = '#ffffff';
            g.strokeText(lines[i], cx, ly, rx * 1.65);
            g.fillStyle = accentCol;
            g.fillText(lines[i], cx, ly, rx * 1.65);
          } else {
            g.fillStyle = (textCols && textCols[i]) || '#ffffff';
            g.fillText(lines[i], cx, ly, rx * 1.66);
          }
        }
        if (badge) {
          g.fillStyle = '#ffffff';
          g.beginPath(); g.arc(w * 0.80, h * 0.82, 34, 0, Math.PI * 2); g.fill();
          g.fillStyle = '#1f2937';
          g.beginPath(); g.arc(w * 0.77, h * 0.80, 5, 0, Math.PI * 2); g.fill();
          g.beginPath(); g.arc(w * 0.83, h * 0.80, 5, 0, Math.PI * 2); g.fill();
          g.strokeStyle = '#1f2937';
          g.lineWidth = 4;
          g.beginPath(); g.arc(w * 0.80, h * 0.82, 14, 0.2, Math.PI - 0.2); g.stroke();
        }
        g.restore();
      }, { alpha: true, isSignage: true });

      return new THREE.MeshStandardMaterial({
        map: tex,
        emissive: '#ffffff',
        emissiveMap: tex,
        emissiveIntensity: 0.24,
        roughness: 0.26,
        transparent: false,
        alphaTest: 0.45,
        side: THREE.DoubleSide
      });
    };

    const midBubbleGeo = new THREE.PlaneGeometry(0.72, 1.06);
    const topBubbleGeo = new THREE.PlaneGeometry(0.68, 0.72);
    const dZ = zN + 0.04; // Facing -Z North (rotY = Math.PI -> canvas reads cleanly left-to-right from promenade!)
    add(root, midBubbleGeo, makeSpeechBubbleMat('#3b4232', null, ['COOL!'], { fontSizes: [112], tailDir: 'right' }), -170.725, y2F + 2.38, dZ, 0, Math.PI);
    add(root, midBubbleGeo, makeSpeechBubbleMat('#5b326c', '#4b2560', ["LET'S", 'PARTY'], { fontSizes: [88, 92], textCols: ['#ffffff', '#ec4899'], tailDir: 'right', sparks: true }), -171.575, y2F + 2.36, dZ, 0, Math.PI);
    add(root, topBubbleGeo, makeSpeechBubbleMat('#6ba442', null, ['We are', 'the Next Gen', 'Family!'], { fontSizes: [54, 52, 60], tailDir: 'right' }), -172.425, y2F + 3.48, dZ, 0, Math.PI);
    add(root, midBubbleGeo, makeSpeechBubbleMat('#612842', null, ['I am the', 'Next Gen', 'Mom!'], { fontSizes: [56, 62, 74], tailDir: 'right' }), -172.425, y2F + 2.34, dZ, 0, Math.PI);
    add(root, midBubbleGeo, makeSpeechBubbleMat('#b82d38', null, ['I am the', 'Next Gen', 'Dad!'], { fontSizes: [56, 62, 74], tailDir: 'right', badge: true }), -173.275, y2F + 2.34, dZ, 0, Math.PI);

    // ---- 2C. NORTH WHITE FIRE-DOOR BAY + GLOWING GREEN 'KELUAR' SIGN (x = -173.70..-180.0, z = -12.60) ----
    // Solid matte-white plaster wall closing West end of NextGen volume (x = -173.70..-180.00, z = -12.60..-11.40)
    add(root, new THREE.BoxGeometry(6.30, volH, 1.24), whiteWallMat, -176.85, y2F + volH * 0.5, -12.00);
    // Dark baseboard along inner-left lobby wall (x = -175.1..-180.0)
    add(root, new THREE.BoxGeometry(4.90, 0.12, 0.08), baseboardMat, -177.55, y2F + 0.06, zN - 0.02);
    // Recessed flush white steel fire door + stainless kickplate & lever handle (centered at x = -174.38)
    add(root, new THREE.BoxGeometry(0.92, 2.32, 0.06), baseboardMat, -174.38, y2F + 1.16, zN - 0.01);
    const fireDoorMat = new THREE.MeshStandardMaterial({ map: plasterTex, color: '#e8e5df', roughness: 0.42, metalness: 0.14 });
    add(root, new THREE.BoxGeometry(0.84, 2.24, 0.06), fireDoorMat, -174.38, y2F + 1.14, zN - 0.02);
    add(root, new THREE.BoxGeometry(0.82, 0.24, 0.065), steelMat, -174.38, y2F + 0.14, zN - 0.025);
    add(root, new THREE.BoxGeometry(0.06, 0.24, 0.04), steelMat, -174.08, y2F + 1.06, zN - 0.05);
    add(root, new THREE.BoxGeometry(0.15, 0.03, 0.06), steelMat, -174.12, y2F + 1.08, zN - 0.07);

    // Glowing Malaysian Green 'KELUAR' Exit Sign flush above fire door (y = 20.66)
    const keluarTex = makeCanvasTexture(THREE, 256, 96, (g, w, h) => {
      g.fillStyle = '#0c9a68';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#ffffff';
      g.lineWidth = 4;
      g.strokeRect(5, 5, w - 10, h - 10);
      g.fillStyle = '#ffffff';
      g.fillRect(14, 14, 48, 68);
      g.fillStyle = '#0c9a68';
      g.beginPath(); g.arc(38, 28, 7, 0, Math.PI * 2); g.fill();
      g.fillRect(33, 37, 11, 20);
      g.fillRect(25, 42, 24, 6);
      g.fillRect(27, 56, 8, 16);
      g.fillRect(41, 56, 8, 16);
      g.fillStyle = '#ffffff';
      g.font = '900 38px Arial, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      fitFillText(g, 'KELUAR', 158, h * 0.52, 166, 12);
    }, { isSignage: true });
    const keluarGlowMat = new THREE.MeshStandardMaterial({
      map: keluarTex,
      emissive: '#34d399',
      emissiveMap: keluarTex,
      emissiveIntensity: 2.15,
      roughness: 0.18
    });
    // BoxGeometry face 5 is -Z (facing North into promenade!)
    add(root, new THREE.BoxGeometry(0.48, 0.18, 0.08), [baseboardMat, baseboardMat, baseboardMat, baseboardMat, baseboardMat, keluarGlowMat], -174.38, y2F + 2.64, zN - 0.04);

    // ---- 2D. 2F NEXTGEN FLAGSHIP ENTRANCE & RECEPTION ATRIUM (z = -9.55..-6.50, facing +Z South!) ----
    // Recessed strictly inside [-180,-155]x[-12.6,-6.5] collider — zero concourse obstruction, 100% 4K-video matched!
    {
      const atrCx = -168.50;
      const atrW = 12.20; // x = -174.60 .. -162.40
      const atrD = 3.05;  // z = -9.55 .. -6.50

      // 2D-1. Overhead South Atrium Header Bulkhead (y = y2F + 3.92 .. 5.36) & Recessed Dark Plenum Ceiling
      add(root, new THREE.BoxGeometry(atrW, 1.44, atrD), whiteWallMat, atrCx, y2F + 4.64, -8.025);
      add(root, new THREE.BoxGeometry(atrW, 0.10, atrD), plenumDarkMat, atrCx, y2F + 3.94, -8.025);
      // Matte-dark rear backdrop wall behind reception desk (z = -9.53, facing +Z)
      const atrBackWallMat = new THREE.MeshStandardMaterial({ color: '#1a1d24', roughness: 0.72, metalness: 0.12 });
      add(root, new THREE.BoxGeometry(atrW, 3.92, 0.08), atrBackWallMat, atrCx, y2F + 1.98, -9.52);

      // 2D-2. Dark Grey Glossy Epoxy Floor with Red / Yellow / Green Floor Racing Lanes (y2F + 0.022)
      const epoxyFloorTex = makeCanvasTexture(THREE, 1024, 512, (g, w, h) => {
        const bg = g.createLinearGradient(0, 0, 0, h);
        bg.addColorStop(0.0, '#272b33');
        bg.addColorStop(0.5, '#323741');
        bg.addColorStop(1.0, '#2a2f38');
        g.fillStyle = bg;
        g.fillRect(0, 0, w, h);
        // Subtle epoxy specular sheen streaks
        g.fillStyle = 'rgba(255,255,255,0.04)';
        for (let x = 0; x < w; x += 96) g.fillRect(x, 0, 28, h);
        // 3 Parallel Racing Lanes (Red, Yellow, Green) running straight from South threshold to reception!
        const lanes = [
          { x: w * 0.34, col: '#dc2626', stripe: '#fca5a5' },
          { x: w * 0.50, col: '#eab308', stripe: '#fef08a' },
          { x: w * 0.66, col: '#16a34a', stripe: '#86efac' }
        ];
        const lw = 112;
        for (const ln of lanes) {
          g.fillStyle = ln.col;
          g.fillRect(ln.x - lw * 0.5, h * 0.12, lw, h * 0.86);
          g.strokeStyle = '#f8fafc';
          g.lineWidth = 6;
          g.strokeRect(ln.x - lw * 0.5, h * 0.12, lw, h * 0.86);
          // Dashed center racing markers
          g.fillStyle = ln.stripe;
          for (let ry = h * 0.22; ry < h * 0.90; ry += 56) {
            g.fillRect(ln.x - 6, ry, 12, 28);
          }
        }
        // Crisp start/checkered threshold bar near South entrance
        const sq = 22;
        for (let cx = Math.floor(w * 0.28); cx < w * 0.72; cx += sq) {
          g.fillStyle = ((cx / sq) | 0) % 2 === 0 ? '#f8fafc' : '#111827';
          g.fillRect(cx, h * 0.88, sq, sq);
        }
      });
      const epoxyFloorMat = new THREE.MeshStandardMaterial({ map: epoxyFloorTex, roughness: 0.16, metalness: 0.14 });
      add(root, new THREE.PlaneGeometry(atrW, atrD - 0.06), epoxyFloorMat, atrCx, y2F + 0.022, -8.02, -Math.PI * 0.5);

      // 2D-3. Warm Fairy-Light Icicle Curtains cascading behind Reception Desk (z = -9.42)
      const fairyCurtainTex = makeCanvasTexture(THREE, 1024, 512, (g, w, h) => {
        g.clearRect(0, 0, w, h);
        // Horizontal warm header wire
        g.strokeStyle = 'rgba(255, 232, 175, 0.55)';
        g.lineWidth = 4;
        g.beginPath(); g.moveTo(16, 18); g.lineTo(w - 16, 18); g.stroke();
        // Staggered vertical icicle strands with glowing warm-gold fairy bulbs
        const strandCount = 34;
        for (let s = 0; s < strandCount; s++) {
          const sx = 24 + (s / (strandCount - 1)) * (w - 48);
          const strandH = h * (0.42 + ((s * 7) % 5) * 0.12);
          g.strokeStyle = 'rgba(255, 224, 150, 0.32)';
          g.lineWidth = 2;
          g.beginPath(); g.moveTo(sx, 18); g.lineTo(sx, strandH); g.stroke();
          for (let by = 36; by < strandH; by += 34) {
            const halo = g.createRadialGradient(sx, by, 1, sx, by, 11);
            halo.addColorStop(0.0, 'rgba(255, 250, 224, 1.0)');
            halo.addColorStop(0.45, 'rgba(255, 210, 105, 0.72)');
            halo.addColorStop(1.0, 'rgba(255, 180, 60, 0.0)');
            g.fillStyle = halo;
            g.beginPath(); g.arc(sx, by, 11, 0, Math.PI * 2); g.fill();
            g.fillStyle = '#fffbeb';
            g.beginPath(); g.arc(sx, by, 3.2, 0, Math.PI * 2); g.fill();
          }
        }
      }, { alpha: true });
      const fairyCurtainMat = new THREE.MeshBasicMaterial({
        map: fairyCurtainTex,
        color: new THREE.Color(1.45, 1.24, 0.82),
        transparent: true,
        depthWrite: false,
        toneMapped: false
      });
      add(root, new THREE.PlaneGeometry(10.6, 3.65), fairyCurtainMat, atrCx, y2F + 2.04, -9.42);

      // 2D-4. Stacked Neon-Outline 'NE+GEN' Logo (Glowing Pink '+') — mounted over Reception Desk & on South Fascia!
      const makeNeGenNeonTex = (w, h, withSubtitle = false) => makeCanvasTexture(THREE, w, h, (g, cw, ch) => {
        g.clearRect(0, 0, cw, ch);
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        // Subtle dark backing plaque glow
        const backGlow = g.createRadialGradient(cw * 0.5, ch * 0.48, 20, cw * 0.5, ch * 0.48, cw * 0.44);
        backGlow.addColorStop(0.0, 'rgba(236, 72, 153, 0.24)');
        backGlow.addColorStop(0.55, 'rgba(56, 189, 248, 0.14)');
        backGlow.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
        g.fillStyle = backGlow;
        g.fillRect(0, 0, cw, ch);

        // Top row: neon-outline 'NE' (white/cyan tube) + glowing hot-pink '+'
        const yTop = withSubtitle ? ch * 0.29 : ch * 0.33;
        const yBot = withSubtitle ? ch * 0.62 : ch * 0.70;
        const fs = withSubtitle ? 118 : 148;
        g.lineJoin = 'round';

        // 'NE' neon outline
        g.font = `900 ${fs}px "Arial Black", "Trebuchet MS", Arial, sans-serif`;
        g.shadowColor = '#38bdf8';
        g.shadowBlur = 18;
        g.strokeStyle = '#e0f2fe';
        g.lineWidth = 8;
        g.strokeText('NE', cw * 0.39, yTop);
        g.shadowBlur = 6;
        g.strokeStyle = '#ffffff';
        g.lineWidth = 3.5;
        g.strokeText('NE', cw * 0.39, yTop);

        // Glowing hot-pink '+' symbol beside 'NE'
        const px = cw * 0.69;
        const py = yTop - 4;
        const pArm = fs * 0.34;
        g.shadowColor = '#ec4899';
        g.shadowBlur = 22;
        g.strokeStyle = '#f472b6';
        g.lineWidth = 18;
        g.lineCap = 'round';
        g.beginPath(); g.moveTo(px - pArm, py); g.lineTo(px + pArm, py); g.stroke();
        g.beginPath(); g.moveTo(px, py - pArm); g.lineTo(px, py + pArm); g.stroke();
        g.strokeStyle = '#fdf2f8';
        g.lineWidth = 7;
        g.beginPath(); g.moveTo(px - pArm, py); g.lineTo(px + pArm, py); g.stroke();
        g.beginPath(); g.moveTo(px, py - pArm); g.lineTo(px, py + pArm); g.stroke();

        // Bottom row: neon-outline 'GEN'
        g.shadowColor = '#38bdf8';
        g.shadowBlur = 18;
        g.strokeStyle = '#e0f2fe';
        g.lineWidth = 8;
        g.strokeText('GEN', cw * 0.50, yBot);
        g.shadowBlur = 6;
        g.strokeStyle = '#ffffff';
        g.lineWidth = 3.5;
        g.strokeText('GEN', cw * 0.50, yBot);

        if (withSubtitle) {
          g.shadowBlur = 0;
          g.fillStyle = '#fde047';
          g.font = '800 30px Arial, sans-serif';
          fitFillText(g, 'THEME PARK  •  S603–S610  •  LEVEL 2', cw * 0.50, ch * 0.88, cw * 0.84, 12);
        }
      }, { alpha: true, isSignage: true });

      const neGenDeskMat = new THREE.MeshBasicMaterial({
        map: makeNeGenNeonTex(768, 512, false),
        color: new THREE.Color(1.45, 1.40, 1.48),
        transparent: true,
        depthWrite: false,
        toneMapped: false
      });
      // Stacked NE+GEN neon sign mounted over the curved reception desk
      add(root, new THREE.PlaneGeometry(2.60, 1.72), neGenDeskMat, atrCx, y2F + 2.86, -9.24);

      // Matching South Fascia Dark Header Panel with Stacked NE+GEN Neon Logo (z = -6.46, facing +Z)
      const neGenFasciaMat = new THREE.MeshBasicMaterial({
        map: makeNeGenNeonTex(1024, 384, true),
        color: new THREE.Color(1.38, 1.35, 1.42),
        transparent: true,
        depthWrite: false,
        toneMapped: false
      });
      add(root, new THREE.BoxGeometry(10.8, 1.24, 0.10), cableTrayMat, atrCx, y2F + 4.58, zS + 0.04);
      add(root, new THREE.PlaneGeometry(4.40, 1.18), neGenFasciaMat, atrCx, y2F + 4.58, zS + 0.10);

      // 2D-5. Curved Ribbed-Concrete Reception Desk (x = -168.50, z = -8.55, arc curving smoothly toward +Z!)
      const ribbedConcreteTex = makeCanvasTexture(THREE, 512, 256, (g, w, h) => {
        g.fillStyle = '#8b8f96';
        g.fillRect(0, 0, w, h);
        for (let x = 0; x < w; x += 12) {
          g.fillStyle = '#a3a7ae'; g.fillRect(x, 0, 5, h);
          g.fillStyle = '#62666e'; g.fillRect(x + 6, 0, 4, h);
        }
        const vg = g.createLinearGradient(0, 0, 0, h);
        vg.addColorStop(0.0, 'rgba(255,255,255,0.16)');
        vg.addColorStop(0.85, 'rgba(0,0,0,0.0)');
        vg.addColorStop(1.0, 'rgba(0,0,0,0.34)');
        g.fillStyle = vg;
        g.fillRect(0, 0, w, h);
      }, { repeatX: 3, repeatY: 1 });
      const ribbedConcreteMat = new THREE.MeshStandardMaterial({ map: ribbedConcreteTex, roughness: 0.68, metalness: 0.06 });
      const counterTopMat = new THREE.MeshStandardMaterial({ color: '#e7e2d8', roughness: 0.24, metalness: 0.08 });
      const deskWarmLedMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.9, 1.45, 0.72), toneMapped: false });

      // Curved front arc (thetaStart = -0.35*PI, thetaLength = 0.70*PI -> bulges smoothly toward +Z South!)
      const deskR = 2.05;
      const deskCz = -9.65; // arc front reaches z = -7.60 (leaves 1.10m clear inside atrium for stanchions!)
      add(root, new THREE.CylinderGeometry(deskR, deskR, 1.04, 16, 1, false, -Math.PI * 0.36, Math.PI * 0.72), ribbedConcreteMat, atrCx, y2F + 0.54, deskCz);
      add(root, new THREE.CylinderGeometry(deskR + 0.06, deskR + 0.06, 0.07, 16, 1, false, -Math.PI * 0.37, Math.PI * 0.74), counterTopMat, atrCx, y2F + 1.08, deskCz);
      add(root, new THREE.CylinderGeometry(deskR - 0.05, deskR - 0.05, 0.06, 16, 1, true, -Math.PI * 0.35, Math.PI * 0.70), deskWarmLedMat, atrCx, y2F + 0.06, deskCz);

      // 2D-6. Stainless-Steel Retractable Belt Stanchions over Epoxy Racing Lanes (z = -6.96, strictly inside z <= -6.50!)
      const stBaseGeo = new THREE.CylinderGeometry(0.14, 0.16, 0.04, 10);
      const stPostGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.90, 8);
      const stBeltMat = new THREE.MeshStandardMaterial({ color: '#18181b', roughness: 0.65 });
      const stXs = [-171.10, -169.65, -167.35, -165.90];
      for (const sx of stXs) {
        add(root, stBaseGeo, steelMat, sx, y2F + 0.04, -6.96);
        add(root, stPostGeo, steelMat, sx, y2F + 0.48, -6.96);
      }
      // Retractable belts connecting left pair & right pair (leaving wide central lane open toward reception!)
      add(root, new THREE.BoxGeometry(1.45, 0.055, 0.012), stBeltMat, -170.375, y2F + 0.84, -6.96);
      add(root, new THREE.BoxGeometry(1.45, 0.055, 0.012), stBeltMat, -166.625, y2F + 0.84, -6.96);

      // 2D-7. Left 'MEMORY FACTORY' Backlit Lightbox on Matte-Black Wall (West South Wing x = -179.90..-174.65, z = -6.48)
      const matteBlackWallMat = new THREE.MeshStandardMaterial({ color: '#111318', roughness: 0.56, metalness: 0.18 });
      add(root, new THREE.BoxGeometry(5.28, 3.92, 0.08), matteBlackWallMat, -177.28, y2F + 1.98, zS + 0.03);
      const memFactoryTex = makeCanvasTexture(THREE, 768, 384, (g, w, h) => {
        g.fillStyle = '#0c0e14';
        g.fillRect(0, 0, w, h);
        // Backlit glowing white/warm acrylic border frame
        g.strokeStyle = '#ffffff';
        g.lineWidth = 14;
        g.strokeRect(20, 20, w - 40, h - 40);
        g.strokeStyle = 'rgba(250, 204, 21, 0.65)';
        g.lineWidth = 4;
        g.strokeRect(36, 36, w - 72, h - 72);
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.shadowColor = 'rgba(255, 255, 255, 0.85)';
        g.shadowBlur = 14;
        g.fillStyle = '#ffffff';
        g.font = '900 84px "Arial Black", Arial, sans-serif';
        fitFillText(g, 'MEMORY', w * 0.5, h * 0.36, w * 0.80, 16);
        fitFillText(g, 'FACTORY', w * 0.5, h * 0.66, w * 0.80, 16);
      }, { isSignage: true });
      const memFactoryMat = new THREE.MeshStandardMaterial({
        map: memFactoryTex,
        emissive: '#ffffff',
        emissiveMap: memFactoryTex,
        emissiveIntensity: 1.35,
        roughness: 0.18
      });
      add(root, new THREE.BoxGeometry(3.20, 1.56, 0.10), [matteBlackWallMat, matteBlackWallMat, matteBlackWallMat, matteBlackWallMat, memFactoryMat, matteBlackWallMat], -177.30, y2F + 2.28, zS + 0.07);

      // 2D-8. Left Concrete-Grey 'HAPPY MEMORIES IN THE MAKING' Column with Vertical Circuit-Pipe Graphic (x = -174.22, z = -6.86)
      const happyColTex = makeCanvasTexture(THREE, 256, 768, (g, w, h) => {
        // Raw concrete-grey architectural finish (NOT white polka dots!)
        const cg = g.createLinearGradient(0, 0, w, h);
        cg.addColorStop(0.0, '#8d9198');
        cg.addColorStop(0.5, '#7e828a');
        cg.addColorStop(1.0, '#6e727a');
        g.fillStyle = cg;
        g.fillRect(0, 0, w, h);
        for (let i = 0; i < 240; i++) {
          g.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.05)' : 'rgba(20,24,30,0.06)';
          g.fillRect((i * 43) % w, (i * 97) % h, 4, 4);
        }
        // Colorful Vertical Circuit-Pipe Graphic (interlocking pipes & right-angle junctions!)
        const pipeSpecs = [
          { x: 48, col: '#ec4899', y1: 48, y2: 430, jogX: 82, jogY: 220 },
          { x: 102, col: '#38bdf8', y1: 32, y2: 460, jogX: 138, jogY: 310 },
          { x: 158, col: '#facc15', y1: 68, y2: 420, jogX: 126, jogY: 165 },
          { x: 204, col: '#22c55e', y1: 42, y2: 445, jogX: 174, jogY: 270 }
        ];
        g.lineWidth = 10;
        g.lineCap = 'round';
        g.lineJoin = 'round';
        for (const p of pipeSpecs) {
          g.strokeStyle = p.col;
          g.beginPath();
          g.moveTo(p.x, p.y1);
          g.lineTo(p.x, p.jogY);
          g.lineTo(p.jogX, p.jogY);
          g.lineTo(p.jogX, p.y2);
          g.stroke();
          // Circuit junction nodes
          g.fillStyle = '#f8fafc';
          g.beginPath(); g.arc(p.x, p.y1, 9, 0, Math.PI * 2); g.fill();
          g.beginPath(); g.arc(p.jogX, p.y2, 9, 0, Math.PI * 2); g.fill();
          g.strokeStyle = p.col;
          g.lineWidth = 4;
          g.stroke();
          g.lineWidth = 10;
        }
        // Crisp dark-charcoal & white typography panel
        g.fillStyle = 'rgba(24, 27, 34, 0.72)';
        g.fillRect(16, 494, w - 32, 210);
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillStyle = '#ffffff';
        g.font = '900 42px "Trebuchet MS", Arial, sans-serif';
        fitFillText(g, 'HAPPY', w * 0.5, 542, w * 0.80, 14);
        fitFillText(g, 'MEMORIES', w * 0.5, 594, w * 0.80, 14);
        g.fillStyle = '#fde047';
        g.font = '700 24px Arial, sans-serif';
        fitFillText(g, 'IN THE MAKING', w * 0.5, 650, w * 0.80, 11);
      }, { isSignage: true });
      const happyColMat = new THREE.MeshStandardMaterial({ map: happyColTex, roughness: 0.62, metalness: 0.06 });
      add(root, new THREE.BoxGeometry(0.76, 3.92, 0.72), happyColMat, -174.22, y2F + 1.98, -6.86);
      add(root, new THREE.BoxGeometry(0.80, 0.14, 0.76), baseboardMat, -174.22, y2F + 0.07, -6.86);

      // 2D-9. Right Concrete-Grey 'Little Moments' Column + Hanging Malaysian Flag (Jalur Gemilang) (x = -162.78, z = -6.86)
      const littleMomentsTex = makeCanvasTexture(THREE, 256, 768, (g, w, h) => {
        const cg = g.createLinearGradient(0, 0, w, h);
        cg.addColorStop(0.0, '#8f939a');
        cg.addColorStop(0.5, '#80848c');
        cg.addColorStop(1.0, '#6f737b');
        g.fillStyle = cg;
        g.fillRect(0, 0, w, h);
        g.fillStyle = 'rgba(24, 27, 34, 0.68)';
        g.fillRect(18, 250, w - 36, 178);
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillStyle = '#fde68a';
        g.font = 'italic 800 44px "Georgia", serif';
        fitFillText(g, 'Little', w * 0.5, 308, w * 0.80, 14);
        g.fillStyle = '#ffffff';
        g.font = 'italic 800 42px "Georgia", serif';
        fitFillText(g, 'Moments', w * 0.5, 368, w * 0.80, 14);
      }, { isSignage: true });
      const littleMomentsMat = new THREE.MeshStandardMaterial({ map: littleMomentsTex, roughness: 0.62, metalness: 0.06 });
      add(root, new THREE.BoxGeometry(0.76, 3.92, 0.72), littleMomentsMat, -162.78, y2F + 1.98, -6.86);
      add(root, new THREE.BoxGeometry(0.80, 0.14, 0.76), baseboardMat, -162.78, y2F + 0.07, -6.86);

      // Hanging Malaysian Flag (Jalur Gemilang) mounted on right 'Little Moments' column (strictly inside z <= -6.50!)
      const flagTex = makeCanvasTexture(THREE, 512, 256, (g, w, h) => {
        // 14 alternating red & white horizontal stripes
        const stripeH = h / 14;
        for (let i = 0; i < 14; i++) {
          g.fillStyle = i % 2 === 0 ? '#cc0001' : '#ffffff';
          g.fillRect(0, i * stripeH, w, stripeH + 0.5);
        }
        // Navy blue canton spanning top 8 stripes
        const cw = w * 0.50;
        const ch = stripeH * 8;
        g.fillStyle = '#010066';
        g.fillRect(0, 0, cw, ch);
        // Golden crescent moon
        g.fillStyle = '#ffcc00';
        g.beginPath(); g.arc(cw * 0.38, ch * 0.50, ch * 0.34, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#010066';
        g.beginPath(); g.arc(cw * 0.45, ch * 0.50, ch * 0.28, 0, Math.PI * 2); g.fill();
        // 14-point Golden Federal Star (Bintang Persekutuan)
        g.fillStyle = '#ffcc00';
        const sx = cw * 0.66;
        const sy = ch * 0.50;
        g.beginPath();
        for (let p = 0; p < 28; p++) {
          const ang = (p / 28) * Math.PI * 2 - Math.PI * 0.5;
          const r = p % 2 === 0 ? ch * 0.24 : ch * 0.11;
          const px = sx + Math.cos(ang) * r;
          const py = sy + Math.sin(ang) * r;
          if (p === 0) g.moveTo(px, py);
          else g.lineTo(px, py);
        }
        g.closePath();
        g.fill();
      }, { isSignage: true });
      const flagMat = new THREE.MeshStandardMaterial({ map: flagTex, roughness: 0.55, side: THREE.DoubleSide });
      add(root, new THREE.CylinderGeometry(0.016, 0.016, 1.05, 6), steelMat, -163.16, y2F + 3.24, -6.68, 0, 0, 0.32);
      add(root, new THREE.PlaneGeometry(0.92, 0.46), flagMat, -163.56, y2F + 3.12, -6.68, 0, 0, 0.04);

      // 2D-10. East South Wing Rainbow Accent Stripes & Backlit Feature Vitrine (x = -162.40..-155.00, z = -6.50, clear of carousel/pillar!)
      add(root, new THREE.BoxGeometry(7.40, 0.14, 0.08), baseboardMat, -158.70, y2F + 0.07, zS + 0.03);
      add(root, new THREE.BoxGeometry(5.40, 0.14, 0.08), baseboardMat, -177.30, y2F + 0.07, zS + 0.03);
      const rbCols = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#38bdf8', '#a855f7'];
      const rbMats = rbCols.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.30, metalness: 0.10 }));
      const rbStripGeo = new THREE.BoxGeometry(0.14, 3.62, 0.06);
      for (let i = 0; i < 6; i++) {
        add(root, rbStripGeo, rbMats[i], -156.60 + i * 0.18, y2F + 1.92, zS + 0.03);
      }
      const ngVitrineTex = makeCanvasTexture(THREE, 1024, 616, (g, w, h) => {
        const gr = g.createLinearGradient(0, 0, w, h);
        gr.addColorStop(0, '#312e81');
        gr.addColorStop(0.5, '#6d28d9');
        gr.addColorStop(1, '#db2777');
        g.fillStyle = gr;
        g.fillRect(0, 0, w, h);
        g.strokeStyle = '#fde047';
        g.lineWidth = 14;
        g.strokeRect(36, 36, w - 72, h - 72);
        g.fillStyle = '#ffffff';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.font = '900 74px "Trebuchet MS", Arial, sans-serif';
        fitFillText(g, 'PLAY • CLIMB • PARTY', w * 0.5, h * 0.41, w * 0.78, 16);
        g.fillStyle = '#fde047';
        g.font = '700 34px Arial, sans-serif';
        fitFillText(g, 'NINJA CHALLENGE • KIDS CAFE • PARTY ROOMS', w * 0.5, h * 0.65, w * 0.78, 14);
      }, { isSignage: true });
      const ngVitrineMat = new THREE.MeshStandardMaterial({
        map: ngVitrineTex,
        emissive: '#ffffff',
        emissiveMap: ngVitrineTex,
        emissiveIntensity: 0.65,
        roughness: 0.20
      });
      add(root, new THREE.BoxGeometry(4.40, 2.85, 0.08), blackMullionMat, -159.55, y2F + 1.65, zS + 0.03);
      add(root, new THREE.BoxGeometry(4.16, 2.62, 0.06), [blackMullionMat, blackMullionMat, blackMullionMat, blackMullionMat, ngVitrineMat, blackMullionMat], -159.55, y2F + 1.65, zS + 0.06);
    }

    // ---- 2E. FINISHED EAST FACADE (x = -155.0, facing +X toward walkers from Old Wing / Saranghae!) ----
    const ngEastTex = makeCanvasTexture(THREE, 768, 1024, (g, w, h) => {
      const gr = g.createLinearGradient(0, 0, 0, h);
      gr.addColorStop(0, '#1e1b4b');
      gr.addColorStop(0.55, '#4c1d95');
      gr.addColorStop(1, '#831843');
      g.fillStyle = gr;
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#38bdf8';
      g.lineWidth = 14;
      g.strokeRect(28, 28, w - 56, h - 56);
      g.fillStyle = '#fde047';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '900 84px "Trebuchet MS", Arial, sans-serif';
      fitFillText(g, 'NEXT GEN', w * 0.5, h * 0.24, w * 0.78, 16);
      g.fillStyle = '#ffffff';
      g.font = '700 42px Arial, sans-serif';
      fitFillText(g, 'THEME PARK • 2F', w * 0.5, h * 0.36, w * 0.78, 14);
      g.fillStyle = '#ec4899';
      g.fillRect(84, h * 0.48, w - 168, 96);
      g.fillStyle = '#ffffff';
      g.font = '900 44px Arial, sans-serif';
      fitFillText(g, 'PJPAC PROMENADE →', w * 0.5, h * 0.48 + 48, (w - 168) * 0.84, 14);
      g.fillStyle = '#cbd5e1';
      g.font = '600 32px Arial, sans-serif';
      fitFillText(g, 'HAPPY MEMORIES IN THE MAKING', w * 0.5, h * 0.72, w * 0.78, 12);
    }, { isSignage: true });
    const ngEastMat = new THREE.MeshStandardMaterial({
      map: ngEastTex,
      emissive: '#ffffff',
      emissiveMap: ngEastTex,
      emissiveIntensity: 0.72,
      roughness: 0.22
    });
    add(root, new THREE.BoxGeometry(0.08, 0.14, volD), baseboardMat, xMax + 0.03, y2F + 0.07, volCz);
    add(root, new THREE.BoxGeometry(0.08, 2.85, 2.25), blackMullionMat, xMax + 0.03, y2F + 1.85, volCz);
    add(root, new THREE.BoxGeometry(0.06, 2.66, 2.06), [ngEastMat, blackMullionMat, blackMullionMat, blackMullionMat, blackMullionMat, blackMullionMat], xMax + 0.06, y2F + 1.85, volCz);

    // ---- 2F. FINISHED WEST FACADE (x = -180.0, facing -X into open 2.2m West cross-aisle!) ----
    add(root, new THREE.BoxGeometry(0.08, 0.14, volD), baseboardMat, xMin - 0.03, y2F + 0.07, volCz);
    const westPosterMats = [blackMullionMat, symphonyPosterMat, blackMullionMat, blackMullionMat, blackMullionMat, blackMullionMat];
    for (const wz of [-10.9, -8.1]) {
      add(root, new THREE.BoxGeometry(0.08, 1.56, 0.94), blackMullionMat, xMin - 0.03, y2F + 1.92, wz);
      add(root, new THREE.BoxGeometry(0.05, 1.46, 0.84), westPosterMats, xMin - 0.06, y2F + 1.92, wz);
    }
  }

  // =========================================================================
  // 3. OVERHEAD FOREGROUND & INNER LOBBY CEILING: DEEP DARK PLENUM + SLIM
  //    3D TRANSVERSE MULTI-COLOR METAL BAFFLES + FIERY HDR ORANGE-RED LINEAR
  //    LED TUBES + CENTRAL CABLE TRAY + WHITE PORTAL BULKHEAD + DOUBLE-SIDED
  //    '2F' SIGN + 3 STACKED HDR GLOWING CIRCULAR LED RINGS (STRICTLY y >= 21.46!)
  // =========================================================================
  {
    const promCz = -16.05;
    const promW = 7.05;

    // 3A. Sealed deep charcoal acoustic plenum over entire North Promenade (x = -182.2..-154.8, y = 22.74 < 22.95 baffles!)
    add(root, new THREE.BoxGeometry(27.5, 0.14, promW), plenumDarkMat, -168.5, y2F + 4.74, promCz);
    // Crisp matte-white flanking border soffits along South NextGen wall (-12.95) & North curtain wall (-19.15)
    add(root, new THREE.BoxGeometry(20.3, 0.56, 0.72), warmWhiteSoffitMat, -164.95, y2F + 4.46, -12.96);
    add(root, new THREE.BoxGeometry(20.3, 0.56, 0.72), warmWhiteSoffitMat, -164.95, y2F + 4.46, -19.14);

    // 3B. Slim 3D TRANSVERSE (North-South across Z!) multi-color metal baffles + fiery HDR orange-red linear LED tubes!
    const bafflePalette = [
      new THREE.MeshStandardMaterial({ color: '#c4c7cc', roughness: 0.34, metalness: 0.48 }), // 0: brushed silver-grey
      new THREE.MeshStandardMaterial({ color: '#e1e2e4', roughness: 0.36, metalness: 0.34 }), // 1: light grey-white
      new THREE.MeshStandardMaterial({ color: '#c83428', roughness: 0.32, metalness: 0.24 }), // 2: crimson-red
      new THREE.MeshStandardMaterial({ color: '#e46224', roughness: 0.32, metalness: 0.22 }), // 3: warm burnt orange
      new THREE.MeshStandardMaterial({ color: '#2b5d8c', roughness: 0.34, metalness: 0.28 }), // 4: steel denim blue
      new THREE.MeshStandardMaterial({ color: '#d89c22', roughness: 0.32, metalness: 0.26 })  // 5: mustard gold
    ];
    const leftSeq  = [0, 4, 2, 1, 3, 0, 5, 2, 1, 4, 3, 0, 2, 1, 5, 4, 0, 3, 2, 1];
    const rightSeq = [1, 0, 1, 0, 1, 0, 2, 0, 1, 0, 1, 3, 0, 1, 0, 1, 4, 0, 1, 0];

    const leftBaffleGeo  = new THREE.BoxGeometry(0.048, 0.115, 2.58);
    const rightBaffleGeo = new THREE.BoxGeometry(0.048, 0.115, 2.52);
    const ledTubeMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.35, 0.32, 0.03), toneMapped: false });
    const ledHaloMat = new THREE.MeshStandardMaterial({ color: '#e64918', emissive: '#e0360a', emissiveIntensity: 1.35, roughness: 0.4 });
    const ledLeftGeo  = new THREE.BoxGeometry(0.058, 0.048, 2.38);
    const ledLHaloGeo = new THREE.BoxGeometry(0.14,  0.025, 2.44);
    const ledRightGeo = new THREE.BoxGeometry(0.055, 0.045, 1.85);
    const ledRHaloGeo = new THREE.BoxGeometry(0.13,  0.025, 1.90);

    // Run across visible foreground & East promenade (x = -155.4 .. -174.8, crisp 0.40m architectural baffle pitch)
    let bIdx = 0;
    for (let bx = -155.4; bx >= -174.85; bx -= 0.40) {
      const lMat = bafflePalette[leftSeq[bIdx % leftSeq.length]];
      const rMat = bafflePalette[rightSeq[bIdx % rightSeq.length]];
      // Left = +Z (-14.55), Right = -Z (-17.50)
      add(root, leftBaffleGeo, lMat, bx, y2F + 4.46, -14.55);
      add(root, rightBaffleGeo, rMat, bx, y2F + 4.46, -17.50);

      // Fiery glowing orange-red linear LED tubes in open dark slat gaps (especially dense across POV-09 visible ceiling x=-171..-174.8!)
      if (bIdx % 4 === 1 || (bx <= -171.2 && bx >= -174.6 && bIdx % 2 === 0)) {
        const gx = bx - 0.20;
        add(root, ledLeftGeo, ledTubeMat, gx, y2F + 4.42, -14.55);
        add(root, ledLHaloGeo, ledHaloMat, gx, y2F + 4.54, -14.55);
        if (bIdx % 4 === 1) {
          add(root, ledRightGeo, ledTubeMat, gx, y2F + 4.42, -17.20);
          add(root, ledRHaloGeo, ledHaloMat, gx, y2F + 4.54, -17.20);
        }
      }
      bIdx++;
    }

    // Central matte-black steel cable tray / raceway running cleanly along promenade centerline (z = -15.95)
    add(root, new THREE.BoxGeometry(20.0, 0.18, 0.42), cableTrayMat, -165.0, y2F + 4.42, -15.95);
    add(root, new THREE.BoxGeometry(20.0, 0.05, 0.48), blackMullionMat, -165.0, y2F + 4.32, -15.95);
    const clampGeo = new THREE.BoxGeometry(0.10, 0.06, 0.52);
    for (let cx = -156.0; cx >= -174.5; cx -= 1.25) {
      add(root, clampGeo, blackMullionMat, cx, y2F + 4.31, -15.95);
    }
    // Crisp round matte-white ceiling fire-alarm/speaker disc right of spine (authentic photo detail!)
    add(root, new THREE.CylinderGeometry(0.12, 0.12, 0.04, 12), whiteWallMat, -172.0, y2F + 4.34, -16.65);

    // 3C. WHITE ARCHITECTURAL PORTAL BULKHEAD (x = -175.05 — strictly OVERHEAD y >= 22.14 + slim perimeter reveals!)
    add(root, new THREE.BoxGeometry(0.38, 0.62, 6.94), whiteWallMat, -175.05, y2F + 4.45, promCz);
    add(root, new THREE.BoxGeometry(0.40, 0.035, 6.42), portalJambGreyMat, -175.05, y2F + 4.14, promCz);
    // Slim dark-grey vertical reveal pilasters tucked strictly against the perimeter walls (z = -12.69 & z = -19.39 -> 6.5m wide open walkway!)
    add(root, new THREE.BoxGeometry(0.42, 4.14, 0.18), portalJambGreyMat, -175.05, y2F + 2.07, -12.69);
    add(root, new THREE.BoxGeometry(0.42, 4.14, 0.18), portalJambGreyMat, -175.05, y2F + 2.07, -19.39);

    // 3D. INNER LOBBY CEILING LINEAR LIGHT FINS (x = -175.25 .. -181.85, y = 22.52)
    const innerSlatWhite = new THREE.MeshStandardMaterial({ color: '#eef2f6', emissive: '#e2e8f0', emissiveIntensity: 0.54, roughness: 0.34 });
    const innerSlatOrange = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 0.65, 0.16), toneMapped: false });
    const innerSlatGeo = new THREE.BoxGeometry(6.5, 0.12, 0.09);
    for (let i = 0; i < 11; i++) {
      const sz = -13.10 - i * 0.58;
      add(root, innerSlatGeo, (i === 2 || i === 8) ? innerSlatOrange : innerSlatWhite, -178.55, y2F + 4.52, sz);
    }

    // 3E. DOUBLE-SIDED SUSPENDED DARK-RED & BLACK '2F' WAYFINDING SIGN (x = -175.85, y = 21.48..21.92 -> 3.48m+ OVERHEAD!)
    // Clean 3.5% gap below white portal bulkhead lintel (sy=72.9% vs 69.4%) + mirrored East/West directional arrows!
    const makeWayPanelTex = (bgHex, line1, line2, subCol) => makeCanvasTexture(THREE, 512, 192, (g, w, h) => {
      g.fillStyle = bgHex;
      g.fillRect(0, 0, w, h);
      g.fillStyle = 'rgba(255,255,255,0.14)';
      g.fillRect(0, 0, w, 8);
      g.fillStyle = '#ffffff';
      g.textAlign = 'left';
      g.textBaseline = 'middle';
      g.font = '800 36px Arial, sans-serif';
      fitFillText(g, line1, 42, h * 0.35, w * 0.82, 12);
      g.fillStyle = subCol;
      g.font = '600 28px Arial, sans-serif';
      fitFillText(g, line2, 42, h * 0.70, w * 0.82, 11);
    }, { isSignage: true });
    const sign2FTex = makeCanvasTexture(THREE, 256, 256, (g, w, h) => {
      g.fillStyle = '#15171c';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#383c48';
      g.lineWidth = 8;
      g.strokeRect(5, 5, w - 10, h - 10);
      g.fillStyle = '#ffffff';
      g.font = '800 116px "Inter", Arial, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      fitFillText(g, '2F', w * 0.5, h * 0.54, w * 0.76, 24);
    }, { isSignage: true });
    const mkSignMat = (tex, emI = 0.44) => new THREE.MeshStandardMaterial({
      map: tex,
      emissive: '#ffffff',
      emissiveMap: tex,
      emissiveIntensity: emI,
      roughness: 0.28
    });
    const eastLeftMat  = mkSignMat(makeWayPanelTex('#5e1620', '↑  Lift • Toilet', '←  NextGen Theme Park', '#fca5a5'), 0.36);
    const eastRightMat = mkSignMat(makeWayPanelTex('#8b2121', '↑  PJPAC Theatre', '→  Saranghae Bridge', '#fde68a'), 0.42);
    const westLeftMat  = mkSignMat(makeWayPanelTex('#8b2121', '←  Saranghae Bridge', '↑  Old Wing • Promenade', '#fde68a'), 0.42);
    const westRightMat = mkSignMat(makeWayPanelTex('#5e1620', '→  NextGen • WindLab', '↑  Escalators • Lift', '#fca5a5'), 0.36);
    const hub2FMat     = mkSignMat(sign2FTex, 0.52);

    const sx = -175.65;
    const sy = y2F + 3.84;
    const sz = -15.85;
    // South wing (+Z): Left when facing West (eastLeftMat on +X), Right when facing East (westRightMat on -X)
    add(root, new THREE.BoxGeometry(0.08, 0.34, 1.02), [eastLeftMat, westRightMat, blackMullionMat, blackMullionMat, blackMullionMat, blackMullionMat], sx, sy + 0.02, sz + 0.78);
    add(root, new THREE.BoxGeometry(0.11, 0.44, 0.50), [hub2FMat, hub2FMat, blackMullionMat, blackMullionMat, blackMullionMat, blackMullionMat], sx, sy, sz);
    add(root, new THREE.BoxGeometry(0.08, 0.34, 1.02), [eastRightMat, westLeftMat, blackMullionMat, blackMullionMat, blackMullionMat, blackMullionMat], sx, sy + 0.02, sz - 0.78);
    add(root, new THREE.BoxGeometry(0.06, 0.28, 0.68), cableTrayMat, sx - 0.36, sy - 0.08, sz - 1.56);
    const signRodGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.72, 6);
    for (const rz of [sz - 0.98, sz, sz + 0.98]) {
      add(root, signRodGeo, blackMullionMat, sx, sy + 0.54, rz);
    }

    // 3F. 3 THICKER HDR GLOWING STACKED CIRCULAR LED RINGS (Rich vivid ACES-calibrated amber, electric cobalt-blue & hot magenta-pink!)
    const ringSpecs = [
      { x: -178.15, y: y2F + 3.98, z: -15.85, r: 1.28, h: 0.15, hdr: new THREE.Color(1.95, 1.02, 0.04) }, // Rich glowing golden-amber
      { x: -178.85, y: y2F + 3.82, z: -16.02, r: 1.12, h: 0.14, hdr: new THREE.Color(0.08, 0.34, 2.35) }, // Deep electric royal-blue
      { x: -179.55, y: y2F + 3.68, z: -15.05, r: 0.88, h: 0.12, hdr: new THREE.Color(2.25, 0.14, 0.62) }  // Rich hot magenta-pink
    ];
    for (const rs of ringSpecs) {
      const bandGlowMat = new THREE.MeshBasicMaterial({ color: rs.hdr, toneMapped: false, side: THREE.DoubleSide });
      add(root, new THREE.CylinderGeometry(rs.r, rs.r, rs.h, 24, 1, true), bandGlowMat, rs.x, rs.y, rs.z);
      add(root, new THREE.TorusGeometry(rs.r, rs.h * 0.36, 6, 24), bandGlowMat, rs.x, rs.y - rs.h * 0.44, rs.z, Math.PI * 0.5);
      add(root, new THREE.TorusGeometry(rs.r, 0.026, 5, 22), blackMullionMat, rs.x, rs.y + rs.h * 0.52, rs.z, Math.PI * 0.5);
      const rTop = y2F + 4.70;
      const rBot = rs.y + rs.h * 0.52;
      const rLen = Math.max(0.12, rTop - rBot);
      const rRodGeo = new THREE.CylinderGeometry(0.013, 0.013, rLen, 5);
      for (let k = 0; k < 3; k++) {
        const ang = (k / 3) * Math.PI * 2 + 0.5;
        add(root, rRodGeo, blackMullionMat, rs.x + Math.cos(ang) * rs.r, rBot + rLen * 0.5, rs.z + Math.sin(ang) * rs.r);
      }
    }
  }

  // =========================================================================
  // 4. INNER-RIGHT LIT GLASS ARCADE / RETAIL WALL (z = -19.45, x = -175.3..-181.6)
  //    Strictly flush along North perimeter wall (outside walkZ = -19.4!)
  // =========================================================================
  {
    const arcadeTex = makeCanvasTexture(THREE, 1024, 512, (g, w, h) => {
      const bg = g.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0.0, '#0c0e16');
      bg.addColorStop(0.65, '#171a26');
      bg.addColorStop(1.0, '#272a34');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#e11d74'; g.fillRect(36, 78, 170, 220);
      g.fillStyle = '#fdf2f8'; g.font = '900 32px Arial, sans-serif'; g.textAlign = 'center'; fitFillText(g, 'ARCADE', 121, 148, 150, 12);
      g.fillStyle = '#facc15'; g.fillRect(58, 178, 126, 20);
      g.fillStyle = '#38bdf8'; g.fillRect(58, 212, 126, 20);
      g.fillStyle = '#fde68a'; g.fillRect(46, 326, 150, 126);
      g.fillStyle = '#06b6d4'; g.fillRect(256, 62, 198, 250);
      for (let r = 0; r < 6; r++) { g.fillStyle = r % 2 === 0 ? '#a7f3d0' : '#fef08a'; g.fillRect(276, 82 + r * 36, 158, 20); }
      g.fillStyle = '#ec4899'; g.fillRect(276, 336, 158, 96);
      g.fillStyle = '#1e293b'; g.fillRect(500, 56, 196, 420);
      const warmIn = g.createRadialGradient(598, 220, 15, 598, 220, 140);
      warmIn.addColorStop(0.0, 'rgba(253, 224, 71, 0.78)');
      warmIn.addColorStop(0.6, 'rgba(249, 115, 22, 0.36)');
      warmIn.addColorStop(1.0, 'rgba(30, 41, 59, 0.0)');
      g.fillStyle = warmIn; g.fillRect(500, 56, 196, 420);
      g.fillStyle = '#10b981'; g.fillRect(746, 68, 224, 185);
      for (let r = 0; r < 5; r++) { g.fillStyle = r % 2 === 0 ? '#ecfdf5' : '#6ee7b7'; g.fillRect(764, 84 + r * 32, 188, 16); }
      g.fillStyle = '#f97316'; g.fillRect(746, 272, 224, 158);
      g.fillStyle = '#fff7ed'; g.font = '900 30px Arial, sans-serif'; fitFillText(g, 'PLAY ZONE', 858, 355, 196, 12);
    }, { isSignage: true });
    const arcadeGlowMat = new THREE.MeshStandardMaterial({
      map: arcadeTex,
      emissive: '#ffffff',
      emissiveMap: arcadeTex,
      emissiveIntensity: 1.38,
      roughness: 0.22
    });
    // Solid recessed backing strictly North of z = -19.50 (facing +Z South into inner lobby!)
    add(root, new THREE.BoxGeometry(6.2, 3.82, 0.14), [cableTrayMat, cableTrayMat, cableTrayMat, cableTrayMat, arcadeGlowMat, cableTrayMat], -178.4, y2F + 1.98, -19.72);
    // HDR neon vertical accent bars inside arcade vitrine
    const arcPinkNeon  = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.7, 0.28, 1.25), toneMapped: false });
    const arcCyanNeon  = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.22, 2.25, 1.75), toneMapped: false });
    const arcAmberNeon = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.55, 1.35, 0.18), toneMapped: false });
    add(root, new THREE.BoxGeometry(0.09, 2.15, 0.05), arcPinkNeon,  -176.25, y2F + 2.35, -19.62);
    add(root, new THREE.BoxGeometry(0.09, 2.35, 0.05), arcCyanNeon,  -177.55, y2F + 2.25, -19.62);
    add(root, new THREE.BoxGeometry(0.09, 2.15, 0.05), arcAmberNeon, -180.45, y2F + 2.05, -19.62);

    add(root, new THREE.BoxGeometry(6.4, 0.72, 0.36), cableTrayMat, -178.4, y2F + 4.30, -19.56);
    add(root, new THREE.BoxGeometry(6.4, 0.14, 0.36), baseboardMat, -178.4, y2F + 0.07, -19.56);
    add(root, new THREE.PlaneGeometry(6.2, 3.82), clearGlassMat, -178.4, y2F + 1.98, -19.44);
    const arcMulGeo = new THREE.BoxGeometry(0.07, 3.88, 0.09);
    for (const ax of [-175.4, -176.6, -177.8, -179.0, -180.2, -181.4]) {
      add(root, arcMulGeo, blackMullionMat, ax, y2F + 1.98, -19.45);
    }
    add(root, new THREE.BoxGeometry(6.2, 0.07, 0.09), blackMullionMat, -178.4, y2F + 2.86, -19.45);
    add(root, new THREE.BoxGeometry(6.2, 0.07, 0.09), blackMullionMat, -178.4, y2F + 3.86, -19.45);
  }

  // =========================================================================
  // 5. HERO WEST PJPAC ENTRANCE (x = -181.75) + LEFT WHITE POSTER COLUMN +
  //    OPEN-BACKED HDR GLOWING 3D 'P J P A C' LETTERS + DEEP VAULTED FOYER
  //    VESTIBULE (x = -182.2..-186.85) — West cross-aisle x=-182..-180 stays OPEN!
  // =========================================================================
  {
    // 5A. Left White Square Architectural Column sealed flush against NextGen NW corner (x = -179.55, z = -13.02)
    // Strictly East of x = -180.0 so the West cross-aisle (x in [-182.2, -180.0]) stays 100% open South, leaving 6.0m wide North walkway!
    const colX = -179.55;
    const colZ = -13.02;
    add(root, new THREE.BoxGeometry(0.90, 4.08, 0.86), whiteWallMat, colX, y2F + 2.04, colZ);
    add(root, new THREE.BoxGeometry(0.92, 0.11, 0.88), baseboardMat, colX, y2F + 0.055, colZ);
    add(root, new THREE.PlaneGeometry(1.62, 1.62), aoShadowMat, colX, y2F + 0.026, colZ, -Math.PI * 0.5);

    // Upper HDR glowing square warm-white illuminated PJPAC lightbox plaque inside slim recessed architectural trim (faces +X East!)
    const colLightTex = makeCanvasTexture(THREE, 256, 256, (g, w, h) => {
      const gr = g.createRadialGradient(w * 0.5, h * 0.5, 8, w * 0.5, h * 0.5, w * 0.64);
      gr.addColorStop(0.0, '#ffffff');
      gr.addColorStop(0.72, '#fffcf0');
      gr.addColorStop(1.0, '#ebe0c6');
      g.fillStyle = gr;
      g.fillRect(0, 0, w, h);
      g.strokeStyle = 'rgba(148, 118, 56, 0.45)';
      g.lineWidth = 8;
      g.strokeRect(18, 18, w - 36, h - 36);
      g.fillStyle = 'rgba(138, 108, 46, 0.48)';
      g.font = '800 32px Arial, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      fitFillText(g, 'PJPAC', w * 0.5, h * 0.44, w * 0.72, 12);
      g.font = '700 18px Arial, sans-serif';
      fitFillText(g, 'STAGE 1 • 2F', w * 0.5, h * 0.62, w * 0.72, 10);
    }, { isSignage: true });
    const colLightMat = new THREE.MeshBasicMaterial({ map: colLightTex, color: new THREE.Color(1.52, 1.48, 1.38), toneMapped: false });
    add(root, new THREE.BoxGeometry(0.05, 0.78, 0.82), portalJambGreyMat, colX + 0.45, y2F + 3.24, colZ);
    add(root, new THREE.BoxGeometry(0.05, 0.70, 0.74), [colLightMat, whiteWallMat, whiteWallMat, whiteWallMat, whiteWallMat, whiteWallMat], colX + 0.47, y2F + 3.24, colZ);

    // Lower glowing vertical digital theatre poster screen inside sleek matte-black bezel (faces +X East!)
    const colPosterMats = [symphonyPosterMat, blackMullionMat, blackMullionMat, blackMullionMat, blackMullionMat, blackMullionMat];
    add(root, new THREE.BoxGeometry(0.06, 1.40, 0.78), blackMullionMat, colX + 0.46, y2F + 1.94, colZ);
    add(root, new THREE.BoxGeometry(0.04, 1.30, 0.70), colPosterMats, colX + 0.48, y2F + 1.94, colZ);

    // 5B. Rounded Tubular Mustard-Yellow Architectural Surround (x = -181.75, sweeping top y = 22.08 + North vertical leg z = -19.02!)
    // Overhead top bar spans z = -12.60 .. -19.02 (leaving South cross-aisle x in [-182.2,-180.0] wide open underneath!)
    const sX = -181.75;
    const topY = y2F + 4.08;
    const rightZ = -18.96;
    const elbowR = 0.50;
    const surPath = new THREE.CurvePath();
    surPath.add(new THREE.LineCurve3(new THREE.Vector3(sX, topY, -12.60), new THREE.Vector3(sX, topY, rightZ + elbowR)));
    surPath.add(new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(sX, topY, rightZ + elbowR),
      new THREE.Vector3(sX, topY, rightZ),
      new THREE.Vector3(sX, topY - elbowR, rightZ)
    ));
    surPath.add(new THREE.LineCurve3(new THREE.Vector3(sX, topY - elbowR, rightZ), new THREE.Vector3(sX, y2F + 0.04, rightZ)));
    add(root, new THREE.TubeGeometry(surPath, 30, 0.18, 10, false), mustardTubularMat, 0, 0, 0);
    add(root, new THREE.CylinderGeometry(0.22, 0.23, 0.09, 12), baseboardMat, sX, y2F + 0.045, rightZ);
    add(root, new THREE.PlaneGeometry(0.98, 0.98), aoShadowMat, sX, y2F + 0.026, rightZ, -Math.PI * 0.5);
    // Overhead dark plenum fascia + inner acoustic soffit beam cleanly masking legacy S611 trim at x=-181.85 / banner at x=-182.57
    add(root, new THREE.BoxGeometry(0.32, 0.84, 6.80), plenumDarkMat, sX - 0.18, y2F + 4.34, -16.05);
    add(root, new THREE.BoxGeometry(0.28, 0.36, 6.80), plenumDarkMat, -181.88, y2F + 3.74, -16.05);
    add(root, new THREE.BoxGeometry(0.10, 0.42, 6.10), plenumDarkMat, -182.45, y2F + 3.92, -16.15);

    // 5C. Open-Backed HDR Glowing 3D White 'P J P A C' Channel Letters (x = -181.68, y = 21.00..21.72, STRICTLY OVERHEAD!)
    const letterX = -181.68;
    const letterY = y2F + 3.36;
    const letterChars = ['P', 'J', 'P', 'A', 'C'];
    // Reading left-to-right facing West (-X): left is +Z (-14.25), right is -Z (-17.95)!
    const letterZs = [-14.25, -15.16, -16.08, -17.02, -17.96];
    add(root, new THREE.BoxGeometry(0.05, 0.05, 4.45), blackMullionMat, letterX - 0.08, letterY + 0.24, -16.10);
    for (const bz of [-14.25, -16.08, -17.96]) {
      add(root, new THREE.BoxGeometry(0.05, 0.44, 0.04), blackMullionMat, letterX - 0.08, letterY + 0.46, bz);
    }
    const extrudeOpts = { depth: 0.16, bevelEnabled: true, bevelThickness: 0.016, bevelSize: 0.012, bevelSegments: 1, curveSegments: 8 };
    const letterGeoCache = new Map();
    for (let i = 0; i < letterChars.length; i++) {
      const ch = letterChars[i];
      let geo = letterGeoCache.get(ch);
      if (!geo) {
        geo = new THREE.ExtrudeGeometry(buildLetterShape(THREE, ch, 0.72), extrudeOpts);
        geo.translate(0, 0, -0.08);
        letterGeoCache.set(ch, geo);
      }
      add(root, geo, [pjpacFaceGlowMat, pjpacSideMat], letterX, letterY, letterZs[i], 0, Math.PI * 0.5);
    }

    // 5D. GENUINE RECESSED 3D DARK-GREY/INDIGO CURVED VAULTED PJPAC CORRIDOR (x = -182.05..-186.42, z = -19.12..-13.75)
    // Strictly behind walkXMin (-182.2) & cleanly in front of legacy S611 backwall (-186.57) — authentic deep dark theatre perspective!
    const vestLen = 4.42;
    const vestMidX = -184.22;

    // Smooth 11-segment curved matte-grey vaulted South/left arch shaded realistically from warm floor-bounce to moody slate crown
    const vaultTex = makeCanvasTexture(THREE, 256, 512, (g, w, h) => {
      const vg = g.createLinearGradient(0, h, 0, 0);
      vg.addColorStop(0.0, '#968e84');
      vg.addColorStop(0.22, '#737680');
      vg.addColorStop(0.55, '#505564');
      vg.addColorStop(0.85, '#343a4b');
      vg.addColorStop(1.0, '#202636');
      g.fillStyle = vg;
      g.fillRect(0, 0, w, h);
      // Subtle plaster-panel seam tone variation along tunnel depth
      const dg = g.createLinearGradient(0, 0, w, 0);
      dg.addColorStop(0.0, 'rgba(8, 12, 22, 0.46)');
      dg.addColorStop(0.5, 'rgba(12, 16, 26, 0.16)');
      dg.addColorStop(1.0, 'rgba(255, 250, 240, 0.06)');
      g.fillStyle = dg;
      g.fillRect(0, 0, w, h);
    });
    const vaultMat = new THREE.MeshStandardMaterial({ map: vaultTex, roughness: 0.66, metalness: 0.08, side: THREE.DoubleSide });
    // Smooth 11-point arch profile in (z, yLocal) curving gracefully from South base (-13.75, 0.06) over crown (-16.25, 3.88)
    const archPts = [
      [-13.75, 0.06],
      [-13.75, 1.10],
      [-13.78, 1.95],
      [-13.88, 2.52],
      [-14.06, 2.96],
      [-14.34, 3.30],
      [-14.70, 3.56],
      [-15.14, 3.74],
      [-15.66, 3.84],
      [-16.25, 3.88]
    ];
    for (let s = 0; s < archPts.length - 1; s++) {
      const [z0, y0] = archPts[s];
      const [z1, y1] = archPts[s + 1];
      const segLen = Math.hypot(z1 - z0, y1 - y0);
      const angX = Math.atan2(y1 - y0, z1 - z0);
      add(root, new THREE.BoxGeometry(vestLen, 0.12, segLen + 0.04), vaultMat, vestMidX, y2F + (y0 + y1) * 0.5, (z0 + z1) * 0.5, -angX);
    }
    // 5 slender matte-black structural arch ribs receding rhythmically inside the curved vault
    for (const rx of [-182.45, -183.35, -184.25, -185.15, -186.05]) {
      for (let s = 1; s < archPts.length - 1; s++) {
        const [z0, y0] = archPts[s];
        const [z1, y1] = archPts[s + 1];
        const segLen = Math.hypot(z1 - z0, y1 - y0);
        const angX = Math.atan2(y1 - y0, z1 - z0);
        add(root, new THREE.BoxGeometry(0.06, 0.05, segLen + 0.02), blackMullionMat, rx, y2F + (y0 + y1) * 0.5 - 0.025, (z0 + z1) * 0.5 - 0.035, -angX);
      }
    }
    // Subtle dark springline shadow rail & soft warm-gold baseboard floor cove along curve foot
    add(root, new THREE.BoxGeometry(vestLen, 0.06, 0.06), blackMullionMat, vestMidX, y2F + 2.22, -13.84);
    const vaultCoveMat = new THREE.MeshStandardMaterial({ color: '#c89b44', emissive: '#b8832c', emissiveIntensity: 0.72, roughness: 0.40 });
    add(root, new THREE.BoxGeometry(vestLen - 0.2, 0.05, 0.08), vaultCoveMat, vestMidX, y2F + 0.095, -13.84);

    // North dark-mullioned theatre foyer wall inside vestibule (z = -19.12, extended East to -181.58 to seal corner!) + dark roof cap
    const tunRightWallMat = new THREE.MeshStandardMaterial({ color: '#141926', roughness: 0.34, metalness: 0.38 });
    add(root, new THREE.BoxGeometry(vestLen + 0.45, 4.10, 0.24), tunRightWallMat, vestMidX + 0.20, y2F + 2.05, -19.12);
    const tunRightMulGeo = new THREE.BoxGeometry(0.07, 3.70, 0.09);
    for (const mx of [-182.55, -183.45, -184.35, -185.25, -186.10]) {
      add(root, tunRightMulGeo, blackMullionMat, mx, y2F + 1.92, -18.96);
    }
    add(root, new THREE.BoxGeometry(vestLen + 0.3, 0.14, 5.80), plenumDarkMat, vestMidX, y2F + 5.10, -16.25);

    // Authentic moody 3D stepped dark cobalt-indigo vaulted ceiling wave soffit (subdued architectural lighting, zero neon grid!)
    const tunWaveMat = new THREE.MeshStandardMaterial({
      color: '#1c335e',
      emissive: '#1e3a73',
      emissiveIntensity: 0.48,
      roughness: 0.42,
      metalness: 0.24,
      side: THREE.DoubleSide
    });
    const tunWaveDarkMat = new THREE.MeshStandardMaterial({
      color: '#132242',
      emissive: '#152852',
      emissiveIntensity: 0.34,
      roughness: 0.48,
      metalness: 0.28,
      side: THREE.DoubleSide
    });
    // 3 sculpted architectural wave soffit tiers curving down along the upper-right tunnel ceiling
    add(root, new THREE.BoxGeometry(vestLen, 0.10, 1.05), tunWaveMat,     vestMidX, y2F + 3.68, -16.78, +0.18);
    add(root, new THREE.BoxGeometry(vestLen, 0.10, 1.05), tunWaveDarkMat, vestMidX, y2F + 3.44, -17.68, +0.26);
    add(root, new THREE.BoxGeometry(vestLen, 0.10, 0.95), tunWaveMat,     vestMidX, y2F + 3.16, -18.48, +0.34);
    // Subtle dark transverse acoustic ribs across the indigo wave ceiling
    const waveRibGeo = new THREE.BoxGeometry(0.06, 0.08, 2.85);
    for (const wx of [-182.65, -183.65, -184.65, -185.65]) {
      add(root, waveRibGeo, plenumDarkMat, wx, y2F + 3.38, -17.62, +0.25);
    }
    // Authentic tiny glowing green 'KELUAR' sign tucked high inside the dim right tunnel wall (visible below 'A'/'C' in real photo!)
    const miniKeluarMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.24, 1.55, 0.92), toneMapped: false });
    add(root, new THREE.BoxGeometry(0.06, 0.11, 0.30), [miniKeluarMat, baseboardMat, baseboardMat, baseboardMat, baseboardMat, baseboardMat], -184.95, y2F + 2.48, -18.25);

    // TWO receding plush rounded canary-yellow upholstered ottoman benches tucked along right side of dark tunnel
    const yellowBenchMat = new THREE.MeshStandardMaterial({ color: '#d8a212', emissive: '#6e4706', emissiveIntensity: 0.20, roughness: 0.58 });
    const yellowBenchFarMat = new THREE.MeshStandardMaterial({ color: '#9e7612', emissive: '#422c04', emissiveIntensity: 0.14, roughness: 0.62 });
    const bEdgeGeo = new THREE.CylinderGeometry(0.11, 0.11, 1.48, 8);
    const bLegGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.24, 6);
    for (const [bx, bz, sc, bMat] of [[-184.45, -17.42, 1.0, yellowBenchMat], [-185.72, -17.52, 0.78, yellowBenchFarMat]]) {
      const bw = 1.48 * sc, bd = 0.64 * sc;
      add(root, new THREE.BoxGeometry(bw, 0.22 * sc, bd), bMat, bx, y2F + 0.36 * sc + 0.06, bz);
      const e1 = add(root, bEdgeGeo, bMat, bx, y2F + 0.36 * sc + 0.06, bz - bd * 0.5, 0, 0, Math.PI * 0.5);
      e1.scale.set(sc, sc, sc);
      const e2 = add(root, bEdgeGeo, bMat, bx, y2F + 0.36 * sc + 0.06, bz + bd * 0.5, 0, 0, Math.PI * 0.5);
      e2.scale.set(sc, sc, sc);
      for (const lx of [-0.54 * sc, +0.54 * sc]) {
        for (const lz of [-0.22 * sc, +0.22 * sc]) add(root, bLegGeo, steelMat, bx + lx, y2F + 0.18, bz + lz);
      }
      add(root, new THREE.PlaneGeometry(1.85 * sc, 1.05 * sc), aoShadowMat, bx, y2F + 0.088, bz, -Math.PI * 0.5);
    }

    // Photorealistic Deep-Receding Curved Dark-Grey/Indigo PJPAC Vaulted Corridor Continuation (x = -186.42)
    // ZERO concentric squares, ZERO glowing sun orb, ZERO floating neon rectangles — authentic shadowed architectural tunnel depth!
    const farFoyerTex = makeCanvasTexture(THREE, 1024, 768, (g, w, h) => {
      // Base deep moody midnight-slate theatre hallway darkness
      const bg = g.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0.0, '#0d1324');
      bg.addColorStop(0.45, '#131b30');
      bg.addColorStop(0.75, '#172034');
      bg.addColorStop(1.0, '#141b2c');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);

      const vpX = w * 0.50;
      const vpY = h * 0.58;

      // 1. Receding dark-navy carpeted floor wedge converging cleanly to vanishing point
      const flGrad = g.createLinearGradient(0, h, 0, vpY);
      flGrad.addColorStop(0.0, '#1c2538');
      flGrad.addColorStop(0.55, '#141c2c');
      flGrad.addColorStop(1.0, '#0d1320');
      g.fillStyle = flGrad;
      g.beginPath();
      g.moveTo(0, h);
      g.lineTo(w, h);
      g.lineTo(vpX + 95, vpY + 34);
      g.lineTo(vpX - 88, vpY + 34);
      g.closePath();
      g.fill();

      // 2. Left receding curved matte-grey vaulted wall sweeping seamlessly from outer edge to vanishing arch!
      const archGrad = g.createLinearGradient(0, 0, vpX, 0);
      archGrad.addColorStop(0.0, '#5a5f6c');
      archGrad.addColorStop(0.45, '#3b4150');
      archGrad.addColorStop(0.82, '#222838');
      archGrad.addColorStop(1.0, '#131826');
      g.fillStyle = archGrad;
      g.beginPath();
      g.moveTo(0, h);
      g.lineTo(0, 0);
      g.lineTo(w * 0.54, 0);
      g.quadraticCurveTo(vpX + 26, vpY - 125, vpX + 12, vpY - 48);
      g.quadraticCurveTo(vpX - 42, vpY - 44, vpX - 78, vpY + 34);
      g.closePath();
      g.fill();

      // 3. Upper-right receding moody dark cobalt-indigo curved wave ceiling soffit
      const ceilGrad = g.createLinearGradient(w, 0, vpX, vpY);
      ceilGrad.addColorStop(0.0, '#1d3460');
      ceilGrad.addColorStop(0.48, '#17294d');
      ceilGrad.addColorStop(1.0, '#0f182e');
      g.fillStyle = ceilGrad;
      g.beginPath();
      g.moveTo(w * 0.44, 0);
      g.lineTo(w, 0);
      g.lineTo(w, h * 0.34);
      g.lineTo(vpX + 86, vpY - 26);
      g.lineTo(vpX - 18, vpY - 46);
      g.closePath();
      g.fill();

      // 4. Right receding dark mullioned theatre-gallery wall with subtle dim warm architectural door recesses
      const rWallGrad = g.createLinearGradient(w, h * 0.5, vpX + 86, vpY);
      rWallGrad.addColorStop(0.0, '#141926');
      rWallGrad.addColorStop(0.6, '#101522');
      rWallGrad.addColorStop(1.0, '#0c101b');
      g.fillStyle = rWallGrad;
      g.beginPath();
      g.moveTo(w, h * 0.30);
      g.lineTo(w, h);
      g.lineTo(vpX + 86, vpY + 34);
      g.lineTo(vpX + 86, vpY - 32);
      g.closePath();
      g.fill();

      // 5. Perspective-foreshortened curved matte-black structural arch ribs receding deep down the corridor!
      for (let i = 0; i < 6; i++) {
        const t = i / 5.5; // 0 = near edge, 1 = deep distance
        const xBase = w * (0.04 + t * 0.37);
        const yBot  = h * (0.96 - t * 0.35);
        const ySpring = h * (0.44 + t * 0.10);
        const xCrown = w * (0.50 + (1 - t) * 0.04);
        const yCrown = h * (0.04 + t * 0.45);
        g.strokeStyle = `rgba(10, 12, 18, ${0.72 - t * 0.35})`;
        g.lineWidth = Math.max(2, 9 - i * 1.2);
        g.beginPath();
        g.moveTo(xBase, yBot);
        g.lineTo(xBase, ySpring);
        g.quadraticCurveTo(xBase + (xCrown - xBase) * 0.14, yCrown + 8, xCrown, yCrown);
        g.stroke();

        // Matching dark right mullion bay post
        const rx = w * (0.94 - t * 0.34);
        const rTop = h * (0.28 + t * 0.25);
        const rBot = h * (0.95 - t * 0.34);
        g.strokeStyle = `rgba(8, 10, 16, ${0.65 - t * 0.25})`;
        g.lineWidth = Math.max(2, 7 - i);
        g.beginPath();
        g.moveTo(rx, rTop);
        g.lineTo(rx, rBot);
        g.stroke();
      }

      // 6. Subtle dim warm architectural sconce & recessed far-end foyer doorway depth (realistic dim theatre ambience!)
      const farDoor = g.createLinearGradient(vpX - 30, vpY - 32, vpX - 30, vpY + 34);
      farDoor.addColorStop(0.0, 'rgba(130, 148, 178, 0.26)');
      farDoor.addColorStop(0.55, 'rgba(198, 182, 148, 0.30)');
      farDoor.addColorStop(1.0, 'rgba(92, 82, 68, 0.18)');
      g.fillStyle = farDoor;
      g.fillRect(vpX - 42, vpY - 28, 72, 60);

      // Subtle vertical warm dim lobby pillar reflection on far right & tiny distant ceiling pin-spots
      const dimWarm = g.createRadialGradient(vpX + 96, vpY + 2, 4, vpX + 96, vpY + 2, 56);
      dimWarm.addColorStop(0.0, 'rgba(214, 174, 102, 0.26)');
      dimWarm.addColorStop(1.0, 'rgba(18, 22, 34, 0.0)');
      g.fillStyle = dimWarm;
      g.fillRect(vpX + 40, vpY - 54, 120, 112);

      // Subtle warm left floor baseboard cove line converging neatly toward vanishing point
      g.strokeStyle = 'rgba(212, 168, 86, 0.42)';
      g.lineWidth = 4;
      g.beginPath();
      g.moveTo(0, h * 0.96);
      g.lineTo(vpX - 78, vpY + 34);
      g.stroke();

      // Tiny realistic ceiling recessed downlight pinpricks receding down the tunnel centerline
      for (let d = 0; d < 4; d++) {
        const dt = d / 3.6;
        const dx = vpX + 18 - dt * 16;
        const dy = h * (0.14 + dt * 0.34);
        const dr = 5 - d * 0.9;
        g.fillStyle = `rgba(218, 232, 255, ${0.46 - dt * 0.24})`;
        g.beginPath(); g.ellipse(dx, dy, dr * 1.8, dr * 0.7, 0, 0, Math.PI * 2); g.fill();
      }
    });
    const farFoyerMat = new THREE.MeshStandardMaterial({
      map: farFoyerTex,
      emissive: '#ffffff',
      emissiveMap: farFoyerTex,
      emissiveIntensity: 0.32,
      roughness: 0.62,
      metalness: 0.06
    });
    add(root, new THREE.BoxGeometry(0.14, 4.02, 5.55), [farFoyerMat, plenumDarkMat, plenumDarkMat, plenumDarkMat, plenumDarkMat, plenumDarkMat], -186.42, y2F + 2.02, -16.30);
  }

  // =========================================================================
  // 6. RIGHT FULL-HEIGHT BLACK-MULLIONED NORTH CURTAIN WALL (z = -19.48) +
  //    3D OUTDOOR SARANGHAE DECK, STAINLESS RAILINGS, BEVELED FLUTED HOT-PINK
  //    PLANTERS W/ LUSH ALPHA FOLIAGE & RECESSED 3D GLAZED ONE WORLD HOTEL BAY
  //    Strictly inside z in [-24.15, -19.46], x in [-180.5, -155.0] (100% outside
  //    walkable concourse & leaving Saranghae doorway x=-144.8..-136.2 WIDE OPEN!)
  // =========================================================================
  {
    // ---- 6A. FULL-HEIGHT BLACK-MULLIONED CURTAIN WALL (z = -19.48, x = -175.05..-145.05 — seamlessly meeting Saranghae Bridge doorway!) ----
    const cwLen = 30.0;
    const cwCx = -160.05;
    add(root, new THREE.BoxGeometry(cwLen, 0.24, 0.20), whiteWallMat, cwCx, y2F + 4.24, -19.48);
    add(root, new THREE.BoxGeometry(cwLen, 0.14, 0.24), baseboardMat, cwCx, y2F + 0.07, -19.48);
    // Glossy tempered curtain-wall glazing w/ subtle sky & interior specular sheen
    add(root, new THREE.PlaneGeometry(cwLen, 4.02), curtainGlassMat, cwCx, y2F + 2.15, -19.50);
    // Crisp matte-black anodized aluminum horizontal transoms & vertical mullions
    const cwHorizGeo = new THREE.BoxGeometry(cwLen, 0.10, 0.14);
    for (const hy of [0.16, 1.14, 4.12]) {
      add(root, cwHorizGeo, blackMullionMat, cwCx, y2F + hy, -19.48);
    }
    const cwVertGeo = new THREE.BoxGeometry(0.10, 4.04, 0.14);
    for (let vx = -145.10; vx >= -175.0; vx -= 1.65) {
      add(root, cwVertGeo, blackMullionMat, vx, y2F + 2.14, -19.48);
    }
    // Clean East jamb return pier joining curtain wall seamlessly to Saranghae Bridge doorway (strictly West of x = -145.0!)
    add(root, new THREE.BoxGeometry(0.24, 4.82, 4.76), whiteWallMat, -145.14, y2F + 2.41, -21.86);
    // Subtle foreground-right exterior perforated metallic sunshade louver fin
    const finTex = makeCanvasTexture(THREE, 128, 256, (g, w, h) => {
      g.fillStyle = '#8b949e'; g.fillRect(0, 0, w, h);
      g.fillStyle = '#38414d';
      for (let y = 4; y < h; y += 8) for (let x = 4; x < w; x += 8) g.fillRect(x, y, 4, 4);
    });
    add(root, new THREE.BoxGeometry(0.06, 3.92, 0.36), new THREE.MeshStandardMaterial({ map: finTex, roughness: 0.42, metalness: 0.65 }), -170.35, y2F + 2.10, -19.78, -0.08, 0.28, 0);

    // ---- 6B. 3D OUTDOOR SARANGHAE SLATE DECK & STAINLESS CABLE RAILINGS (z = -19.58..-24.10, x = -180.35..-145.15) ----
    const deckTex = makeCanvasTexture(THREE, 512, 512, (g, w, h) => {
      g.fillStyle = '#8d949b'; g.fillRect(0, 0, w, h);
      for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
        const v = 138 + ((r * 7 + c * 11) % 5) * 6;
        g.fillStyle = `rgb(${v},${v + 2},${v + 5})`;
        g.fillRect(c * 64 + 2, r * 64 + 2, 60, 60);
      }
      g.strokeStyle = '#6c737c'; g.lineWidth = 2;
      for (let k = 0; k <= 512; k += 64) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k, 512); g.stroke(); g.beginPath(); g.moveTo(0, k); g.lineTo(512, k); g.stroke(); }
    }, { repeatX: 8, repeatY: 2 });
    const deckMat = new THREE.MeshStandardMaterial({ map: deckTex, emissive: '#dbeafe', emissiveIntensity: 0.14, roughness: 0.72, metalness: 0.05 });
    const extLen = 35.1;
    const extCx = -162.75;
    add(root, new THREE.BoxGeometry(extLen, 0.10, 4.55), deckMat, extCx, y2F + 0.06, -21.85);
    const extConcMat = new THREE.MeshStandardMaterial({ color: '#cfd5dc', emissive: '#e2e8f0', emissiveIntensity: 0.14, roughness: 0.56 });
    add(root, new THREE.BoxGeometry(extLen - 0.6, 0.24, 0.26), extConcMat, extCx, y2F + 0.18, -21.55);
    add(root, new THREE.PlaneGeometry(0.45, extLen - 1.0), aoEdgeMat, extCx, y2F + 0.114, -21.22, -Math.PI * 0.5, 0, -Math.PI * 0.5);

    // Brushed stainless-steel tubular top rail, stanchions & 4 taut horizontal cables along z = -21.55
    add(root, new THREE.CylinderGeometry(0.032, 0.032, extLen - 1.0, 8), steelMat, extCx, y2F + 1.24, -21.55, 0, 0, Math.PI * 0.5);
    const cableGeo = new THREE.CylinderGeometry(0.009, 0.009, extLen - 1.0, 6);
    for (const cy of [0.50, 0.70, 0.90, 1.08]) {
      add(root, cableGeo, steelMat, extCx, y2F + cy, -21.55, 0, 0, Math.PI * 0.5);
    }
    const postGeo = new THREE.BoxGeometry(0.045, 1.12, 0.045);
    for (let px = -146.2; px >= -179.4; px -= 1.85) {
      add(root, postGeo, steelMat, px, y2F + 0.70, -21.55, 0.06);
    }

    // ---- 6C. BEVELED FLUTED HOT-PINK & CRIMSON PLANTERS W/ LUSH ALPHA-TEXTURED TROPICAL FOLIAGE ----
    const makePlanterMat = (baseHex, hiHex, shadowHex) => {
      const tex = makeCanvasTexture(THREE, 256, 256, (g, w, h) => {
        const vg = g.createLinearGradient(0, 0, 0, h);
        vg.addColorStop(0.0, hiHex);
        vg.addColorStop(0.12, baseHex);
        vg.addColorStop(0.78, baseHex);
        vg.addColorStop(1.0, shadowHex);
        g.fillStyle = vg; g.fillRect(0, 0, w, h);
        for (let x = 0; x < w; x += 16) {
          g.fillStyle = 'rgba(255, 255, 255, 0.10)'; g.fillRect(x, 0, 4, h);
          g.fillStyle = 'rgba(30, 8, 22, 0.14)'; g.fillRect(x + 10, 0, 3, h);
        }
        g.fillStyle = 'rgba(35, 6, 20, 0.34)'; g.fillRect(0, 22, w, 10);
      });
      return new THREE.MeshStandardMaterial({ map: tex, roughness: 0.32, metalness: 0.14 });
    };
    const hotPinkPlanterMat = makePlanterMat('#e62075', '#ff5da2', '#8f0d48');
    const crimsonPlanterMat = makePlanterMat('#d62436', '#f25768', '#7f111c');
    const soilMat = new THREE.MeshStandardMaterial({ color: '#2b211a', roughness: 0.94 });

    const potPts = [
      new THREE.Vector2(0.24, 0.00), new THREE.Vector2(0.26, 0.05), new THREE.Vector2(0.28, 0.07),
      new THREE.Vector2(0.34, 0.65), new THREE.Vector2(0.375, 0.68), new THREE.Vector2(0.38, 0.74),
      new THREE.Vector2(0.35, 0.76), new THREE.Vector2(0.31, 0.73)
    ];
    const potLatheGeo = new THREE.LatheGeometry(potPts, 12);

    const lushFoliageTex = makeCanvasTexture(THREE, 512, 512, (g, w, h) => {
      const drawLeaf = (bx, by, len, wid, ang, cD, cM, cH) => {
        g.save(); g.translate(bx, by); g.rotate(ang);
        const lg = g.createLinearGradient(0, 0, 0, -len);
        lg.addColorStop(0.0, cD); lg.addColorStop(0.45, cM); lg.addColorStop(1.0, cH);
        g.fillStyle = lg;
        g.beginPath();
        g.moveTo(0, 0);
        g.bezierCurveTo(-wid * 0.25, -len * 0.15, -wid, -len * 0.45, -wid * 0.72, -len * 0.76);
        g.quadraticCurveTo(-wid * 0.35, -len * 0.96, 0, -len);
        g.quadraticCurveTo(wid * 0.35, -len * 0.96, wid * 0.72, -len * 0.76);
        g.bezierCurveTo(wid, -len * 0.45, wid * 0.25, -len * 0.15, 0, 0);
        g.closePath(); g.fill();
        g.strokeStyle = 'rgba(20, 48, 12, 0.26)'; g.lineWidth = 2.5; g.stroke();
        g.strokeStyle = 'rgba(218, 245, 168, 0.48)'; g.lineWidth = 3;
        g.beginPath(); g.moveTo(0, -8); g.lineTo(0, -len * 0.90); g.stroke();
        g.restore();
      };
      drawLeaf(245, 470, 290, 82, -0.78, '#173812', '#24521c', '#366e26');
      drawLeaf(270, 470, 305, 86, +0.76, '#173812', '#24521c', '#366e26');
      drawLeaf(256, 468, 345, 92, -0.34, '#1b4214', '#2d6220', '#44822e');
      drawLeaf(262, 468, 355, 90, +0.32, '#1b4214', '#2d6220', '#44822e');
      drawLeaf(256, 462, 378, 86, +0.02, '#1e4816', '#336c24', '#4d8f32');
      drawLeaf(248, 472, 265, 76, -1.02, '#1f4916', '#3a7c24', '#65a30d');
      drawLeaf(266, 472, 272, 78, +1.00, '#1f4916', '#3a7c24', '#65a30d');
      drawLeaf(254, 466, 310, 84, -0.52, '#24541a', '#438828', '#74b522');
      drawLeaf(258, 466, 316, 82, +0.50, '#24541a', '#438828', '#74b522');
      drawLeaf(256, 474, 248, 68, -0.18, '#2d661e', '#559e28', '#8cd428');
      drawLeaf(258, 474, 240, 66, +0.20, '#2d661e', '#559e28', '#8cd428');
      drawLeaf(256, 478, 185, 58, +0.01, '#367522', '#68b22c', '#a3e635');
    }, { alpha: true });
    const leafCardMat = new THREE.MeshStandardMaterial({
      map: lushFoliageTex,
      roughness: 0.48,
      metalness: 0.04,
      transparent: false,
      alphaTest: 0.42,
      side: THREE.DoubleSide
    });

    const planterSpecs = [
      { x: -162.5, z: -20.85, mat: hotPinkPlanterMat, s: 1.00 },
      { x: -167.0, z: -20.85, mat: hotPinkPlanterMat, s: 1.00 },
      { x: -172.3, z: -20.85, mat: crimsonPlanterMat, s: 1.02 },
      { x: -174.4, z: -21.05, mat: hotPinkPlanterMat, s: 1.04 },
      { x: -176.6, z: -21.12, mat: hotPinkPlanterMat, s: 1.04 },
      { x: -179.0, z: -21.15, mat: hotPinkPlanterMat, s: 0.98 }
    ];
    const leafGeoMain = new THREE.PlaneGeometry(0.96, 0.80);
    const leafGeoLow  = new THREE.PlaneGeometry(0.78, 0.58);
    const soilGeo = new THREE.CylinderGeometry(0.31, 0.31, 0.03, 10);
    for (const ps of planterSpecs) {
      const pot = add(root, potLatheGeo, ps.mat, ps.x, y2F + 0.11, ps.z);
      pot.scale.set(ps.s, ps.s, ps.s);
      add(root, soilGeo, soilMat, ps.x, y2F + 0.11 + 0.72 * ps.s, ps.z);
      const fy = y2F + 0.11 + 0.72 * ps.s + 0.32;
      add(root, leafGeoMain, leafCardMat, ps.x, fy, ps.z, 0.08, 0.25);
      add(root, leafGeoMain, leafCardMat, ps.x, fy, ps.z, -0.06, 1.30);
      add(root, leafGeoMain, leafCardMat, ps.x, fy, ps.z, 0.05, 2.35);
      add(root, leafGeoLow,  leafCardMat, ps.x, fy - 0.10, ps.z, 0.38, 0.78);
      add(root, new THREE.PlaneGeometry(1.10, 1.10), aoShadowMat, ps.x, y2F + 0.114, ps.z, -Math.PI * 0.5);
    }

    // ---- 6D. 3D RECESSED GLAZED ONE WORLD HOTEL FACADE (z = -23.15..-24.08) + SUNLIT SKY CAP ----
    const owhSpandrelTex = makeCanvasTexture(THREE, 512, 128, (g, w, h) => {
      const vg = g.createLinearGradient(0, 0, 0, h);
      vg.addColorStop(0.0, '#f0f2f5');
      vg.addColorStop(0.14, '#dfe4ea');
      vg.addColorStop(0.72, '#cfd6df');
      vg.addColorStop(0.88, '#9aa5b2');
      vg.addColorStop(1.0, '#6a7584');
      g.fillStyle = vg; g.fillRect(0, 0, w, h);
      g.strokeStyle = 'rgba(72, 82, 96, 0.36)'; g.lineWidth = 2;
      for (let x = 0; x <= w; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
      g.fillStyle = 'rgba(255,255,255,0.34)'; g.fillRect(0, 4, w, 5);
    }, { repeatX: 5, repeatY: 1 });
    const owhSpandrelMat = new THREE.MeshStandardMaterial({ map: owhSpandrelTex, emissive: '#dce8f5', emissiveIntensity: 0.22, roughness: 0.38, metalness: 0.18 });
    const owhSoffitAoMat = new THREE.MeshStandardMaterial({ color: '#4b5563', roughness: 0.65, metalness: 0.18 });
    const owhTrimSilverMat = new THREE.MeshStandardMaterial({ color: '#9aa4b0', roughness: 0.32, metalness: 0.56 });

    const owhGlazeTex = makeCanvasTexture(THREE, 1024, 512, (g, w, h) => {
      const gg = g.createLinearGradient(0, 0, 0, h);
      gg.addColorStop(0.0, '#6288a8');
      gg.addColorStop(0.28, '#42607a');
      gg.addColorStop(0.65, '#2b4154');
      gg.addColorStop(1.0, '#3b5368');
      g.fillStyle = gg; g.fillRect(0, 0, w, h);
      for (let col = 0; col < 8; col++) {
        const bx = col * 128;
        g.fillStyle = (col % 3 === 1) ? 'rgba(246, 236, 214, 0.24)' : 'rgba(18, 28, 38, 0.26)';
        g.fillRect(bx + 10, 44, 108, h - 88);
        g.fillStyle = 'rgba(205, 222, 236, 0.14)';
        for (let by = 52; by < 168; by += 14) g.fillRect(bx + 14, by, 100, 4);
      }
      g.fillStyle = 'rgba(225, 242, 255, 0.26)';
      g.beginPath(); g.moveTo(0, h * 0.14); g.lineTo(w, 0); g.lineTo(w, h * 0.24); g.lineTo(0, h * 0.42); g.closePath(); g.fill();
      g.fillStyle = 'rgba(12, 18, 26, 0.42)'; g.fillRect(0, 0, w, 36);
      g.strokeStyle = '#1b2430'; g.lineWidth = 5;
      for (let x = 0; x <= w; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
      g.lineWidth = 4;
      for (let y = 128; y < h; y += 128) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    }, { repeatX: 3.5, repeatY: 1 });
    const owhGlazeMat = new THREE.MeshStandardMaterial({
      map: owhGlazeTex,
      emissive: '#4d6c88',
      emissiveMap: owhGlazeTex,
      emissiveIntensity: 0.42,
      roughness: 0.12,
      metalness: 0.54
    });

    // Recessed glazed OWH wall core at z = -24.04 (strictly inside z = -24.4 exterior wall, facing +Z South!)
    add(root, new THREE.BoxGeometry(extLen, 4.65, 0.12), [owhSpandrelMat, owhSpandrelMat, owhSpandrelMat, owhSpandrelMat, owhGlazeMat, owhSpandrelMat], extCx, y2F + 2.38, -24.04);

    // Projecting 3D architectural clad horizontal spandrel floor slabs + dark underside soffit AO (4 crisp hotel storeys!)
    const spandrelGeo = new THREE.BoxGeometry(extLen, 0.38, 0.58);
    const soffitAoGeo = new THREE.BoxGeometry(extLen, 0.08, 0.54);
    for (const sy of [0.28, 1.48, 2.74, 4.02]) {
      add(root, spandrelGeo, owhSpandrelMat, extCx, y2F + sy, -23.72);
      add(root, soffitAoGeo, owhSoffitAoMat, extCx, y2F + sy - 0.22, -23.76);
    }
    const owhPierGeo = new THREE.BoxGeometry(0.56, 4.62, 0.64);
    for (const px of [-147.5, -153.5, -159.5, -165.5, -171.5, -177.5]) {
      add(root, owhPierGeo, owhSpandrelMat, px, y2F + 2.36, -23.70);
    }
    const owhMulGeo = new THREE.BoxGeometry(0.08, 4.48, 0.28);
    for (let mx = -146.0; mx >= -179.4; mx -= 1.55) {
      add(root, owhMulGeo, owhTrimSilverMat, mx, y2F + 2.32, -23.86);
    }

    // Projecting 3D curved glazed One World Hotel corner rotunda bay bulging toward +Z South (centered right in curtain wall panes at x = -173.4!)
    const bayCx = -173.4;
    const bayCz = -23.95;
    add(root, new THREE.CylinderGeometry(1.36, 1.36, 4.46, 16, 1, true, -Math.PI * 0.45, Math.PI * 0.90), owhGlazeMat, bayCx, y2F + 2.30, bayCz);
    const bayBandGeo   = new THREE.CylinderGeometry(1.50, 1.50, 0.34, 16, 1, true, -Math.PI * 0.46, Math.PI * 0.92);
    const bayShadowGeo = new THREE.CylinderGeometry(1.44, 1.44, 0.09, 16, 1, true, -Math.PI * 0.46, Math.PI * 0.92);
    for (const ry of [1.48, 2.74, 4.02]) {
      add(root, bayBandGeo, owhSpandrelMat, bayCx, y2F + ry, bayCz);
      add(root, bayShadowGeo, owhSoffitAoMat, bayCx, y2F + ry - 0.20, bayCz);
    }
    const bayMulGeo = new THREE.BoxGeometry(0.08, 4.42, 0.08);
    for (let k = 0; k <= 5; k++) {
      const th = -Math.PI * 0.40 + (k / 5) * Math.PI * 0.80;
      add(root, bayMulGeo, owhTrimSilverMat, bayCx + Math.sin(th) * 1.40, y2F + 2.30, bayCz + Math.cos(th) * 1.40);
    }

    // Projecting exterior laminated-glass & brushed-steel canopy awning visible in upper-right panes
    const canopyGlassMat = new THREE.MeshStandardMaterial({
      color: '#bae6fd',
      emissive: '#7dd3fc',
      emissiveIntensity: 0.22,
      roughness: 0.08,
      metalness: 0.38,
      transparent: true,
      opacity: 0.48,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    add(root, new THREE.BoxGeometry(8.4, 0.05, 1.25), canopyGlassMat, -175.6, y2F + 3.55, -22.75, -0.06);
    const canopyArmGeo = new THREE.BoxGeometry(0.06, 0.06, 1.28);
    for (const ax of [-172.0, -174.4, -176.8, -179.2]) {
      add(root, canopyArmGeo, steelMat, ax, y2F + 3.52, -22.75, -0.06);
    }

    // Sunlit Malaysian afternoon sky cap sealing outdoor vista cleanly below upper indoor baffles (y = 22.78)
    const skyTex = makeCanvasTexture(THREE, 512, 256, (g, w, h) => {
      const sg = g.createLinearGradient(0, 0, 0, h);
      sg.addColorStop(0.0, '#b5daf6');
      sg.addColorStop(0.55, '#daeefa');
      sg.addColorStop(1.0, '#f4f9fd');
      g.fillStyle = sg; g.fillRect(0, 0, w, h);
      g.fillStyle = 'rgba(255,255,255,0.72)';
      g.beginPath(); g.ellipse(w * 0.28, h * 0.42, 130, 42, 0, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.ellipse(w * 0.68, h * 0.56, 148, 48, 0, 0, Math.PI * 2); g.fill();
    });
    const skyCapMat = new THREE.MeshStandardMaterial({
      map: skyTex,
      emissive: '#e0f2fe',
      emissiveMap: skyTex,
      emissiveIntensity: 0.72,
      roughness: 0.85,
      side: THREE.DoubleSide
    });
    add(root, new THREE.PlaneGeometry(extLen, 4.70), skyCapMat, extCx, y2F + 4.78, -21.82, Math.PI * 0.5);
    add(root, new THREE.PlaneGeometry(4.70, 4.74), skyCapMat, -180.35, y2F + 2.40, -21.82, 0, Math.PI * 0.5);
  }

  return { group };
}
