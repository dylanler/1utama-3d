// ============================================================================
// TRIPLE-A HERO SCENE MODULE: POV-02 (Round-29 Phase 4 Final Polish)
// Exterior / Drop-off — Old Wing Main Drop-off & Golden-Ochre Anchor Tower
// Locked Camera: { floor: 1 (GF, y=6), x: -118.5, z: 48.0, yaw: -0.08, pitch: 0.2 }
//
// Phase 4 AAA Upgrades:
// - Sculpted volumetric-look bright Malaysian afternoon clouds & azure sky breaks
//   (+Z FrontSide vista mask at z=31.42 right / z=29.0 left cleanly eliminating
//    top-right roof beam & mid-right barrel-canopy tie-rod stick!)
// - Smooth beveled golden-ochre stucco corner tower + angled left cheek + bright
//   yellow crown band + 3D gold disc w/ extruded red '1' + freestanding red
//   cursive 'Utama' channel letters
// - Protruding 3D brushed light-grey steel ladder frame w/ deep offset cast shadows,
//   recessed inner metallic trim, dark vent soffit box below & all 4 exact lightboxes:
//     (1) Deep plum 'ÆON'  (2) Single-line serif 'Harvey Norman' w/ red swoosh
//     (3) 'UNIQLO' (LEFT vector ユニ/クロ, RIGHT UNI/QLO)  (4) 100% EXPOSED 'TOYS "Я" US'
// - Upper-left carpark corrugated steel roof, glowing strip tubes & cantilevered
//   steel catwalk w/ 3 silhouetted stadium floodlights; vertical cream/ochre pilasters
//   clearly exposed below dense organic alpha-cutout cascading ivy (ZERO egg blobs!)
// - Airy wispy backlit Casuarina / rain-tree silhouettes (55%+ open sky gaps)
// - Lowered draped tensioned white vinyl bazaar canopies (catenary sag, slender
//   aluminum truss posts, low rounded foreground pop-up peaks w/ royal-blue inner
//   panels, smooth matte dark-charcoal shaded interior behind totem — ZERO clipping!)
// - 100% unobstructed bottom-right maroon ONECARD PREFERRED PARKING totem w/ navy 'P'
// - Mechanically joined (Quaternion-aligned) foreground-left galvanized twin-arm
//   light pole extending unbroken to bottom viewport edge (sy 100%) in front of tent!
// ============================================================================

import { fitFillText, fitStrokeText } from '../../graphics/textFit.js';
import { internMaterial } from '../../engine/materialRegistry.js';
import { batchMovingSubtree } from '../../engine/chunkCompiler.js';
import { scaleDimsForTier } from '../../engine/textureEngine.js';

export function build(ctx) {
  const { THREE, group, FLOORS } = ctx;
  const gfY = Array.isArray(FLOORS) && FLOORS[1] ? FLOORS[1].y : 6.0;
  const dropY = gfY - 0.15; // 5.85m exterior drop-off grade

  // Keep POV-02 exterior hero strictly immune to F3/F4 indoor floor culling;
  // compile all static exterior geometry into compact indexed Vertex-PBR batches at end of build!
  const heroRoot = new THREE.Group();
  heroRoot.name = 'POV02_OldWingDropoffHero';
  heroRoot.userData.noMerge = true;
  group.add(heroRoot);

  // ==========================================================================
  // HELPERS (always { willReadFrequently: true }, explicit .position/.rotation!)
  // ==========================================================================
  function makeCanvasTex(w, h, drawFn, { repeatX = 1, repeatY = 1, alpha = false, isSignage = false } = {}) {
    const [rw, rh] = scaleDimsForTier(w, h, { isSignage });
    const canvas = document.createElement('canvas');
    canvas.width = rw;
    canvas.height = rh;
    const g = canvas.getContext('2d', { willReadFrequently: true });
    if (alpha) g.clearRect(0, 0, rw, rh);
    if (rw !== w || rh !== h) {
      g.save();
      g.scale(rw / w, rh / h);
      drawFn(g, w, h);
      g.restore();
    } else {
      drawFn(g, w, h);
    }
    const tex = new THREE.CanvasTexture(canvas);
    if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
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
      }
    }
    tex.needsUpdate = true;
    return tex;
  }

  function addMesh(geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1, parent = heroRoot) {
    const m = new THREE.Mesh(geo, Array.isArray(mat) ? mat.map(internMaterial) : internMaterial(mat));
    m.position.set(x, y, z);
    if (rx || ry || rz) m.rotation.set(rx, ry, rz);
    if (sx !== 1 || sy !== 1 || sz !== 1) m.scale.set(sx, sy, sz);
    m.castShadow = false;
    m.receiveShadow = false;
    parent.add(m);
    return m;
  }

  // Exact Quaternion-aligned structural tube connecting point pA to point pB (ZERO disconnected rods!)
  const _yUp = new THREE.Vector3(0, 1, 0);
  function addJoinedTube(pA, pB, rTop, rBot, mat, parent = heroRoot, radialSegs = 10) {
    const dir = pB.clone().sub(pA);
    const len = dir.length();
    if (len < 1e-4) return null;
    const mid = pA.clone().add(pB).multiplyScalar(0.5);
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, len, radialSegs), internMaterial(mat));
    mesh.position.copy(mid);
    mesh.quaternion.setFromUnitVectors(_yUp, dir.normalize());
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    parent.add(mesh);
    return mesh;
  }

  // Deterministic PRNG for natural botanical variation
  let _seed = 202602;
  function rand() {
    _seed = (_seed * 1664525 + 1013904223) >>> 0;
    return _seed / 4294967296;
  }

  // ==========================================================================
  // 1. SCULPTED BRIGHT MALAYSIAN AFTERNOON SKY & CUMULUS CLOUD VISTA MASK
  //    (+Z FrontSide ONLY — invisible from interior! Positioned at z=31.42 right
  //     and z=29.0 left to cleanly mask internal Old Wing slabs, top-right roof
  //     beam cornice, and mid-right barrel-vault canopy tie-rod!)
  // ==========================================================================
  const skyVistaMat = new THREE.ShaderMaterial({
    side: THREE.FrontSide,
    depthWrite: true,
    depthTest: true,
    toneMapped: true,
    uniforms: {
      uTime: { value: 0 },
      uZenithColor: { value: new THREE.Color('#6ca8e2') },
      uHorizonColor: { value: new THREE.Color('#bdd9f3') }
    },
    vertexShader: /* glsl */ `
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uZenithColor;
      uniform vec3 uHorizonColor;
      varying vec3 vWorldPos;

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      float noise2D(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash21(i);
        float b = hash21(i + vec2(1.0, 0.0));
        float c = hash21(i + vec2(0.0, 1.0));
        float d = hash21(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        mat2 rot = mat2(0.8, -0.6, 0.6, 0.8);
        for (int i = 0; i < 5; i++) {
          v += a * noise2D(p);
          p = rot * p * 2.03 + vec2(17.1, 31.7);
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 dir = normalize(vWorldPos - cameraPosition);
        float elev = clamp(dir.y, 0.0, 1.0);

        // Crisp pale-cerulean Malaysian afternoon sky breaks
        vec3 skyCol = mix(uHorizonColor, uZenithColor, pow(elev, 0.56));

        // Fuller sculpted billowing Malaysian afternoon cumulus cloudbank sweeping across upper-right sky
        vec2 cloudUV = dir.xz / (elev + 0.30) * 1.08 + vec2(uTime * 0.0035, -uTime * 0.0018);
        float baseFbm = fbm(cloudUV * 1.15 + vec2(2.1, -1.2));
        float puffs = fbm(cloudUV * 2.55 - vec2(3.6, 2.4));
        float wispy = fbm(cloudUV * 5.10 + vec2(5.4, -4.1));

        // Full dramatic right-side cumulus mass w/ clear pale-blue tropical sky pocket at top-center-right
        float bankShape = baseFbm * 0.54 + puffs * 0.31 + wispy * 0.15;
        float rightBank = smoothstep(-0.02, 0.48, dir.x) * smoothstep(0.01, 0.36, elev) * 0.30;
        float lowerBillow = smoothstep(0.24, 0.04, elev) * smoothstep(-0.08, 0.38, dir.x) * 0.16;
        float topBreak = smoothstep(0.32, 0.52, elev) * smoothstep(0.36, 0.02, dir.x) * 0.24;
        float density = bankShape + rightBank + lowerBillow - topBreak;

        float cloudMask = smoothstep(0.38, 0.62, density) * smoothstep(0.0, 0.08, elev);

        // Rich sculptural shading: sunlit bright cumulus crests vs soft cool silver-slate bellies
        float topSample = fbm((cloudUV + vec2(-0.16, 0.14)) * 1.40 + vec2(2.1, -1.2));
        float selfShadow = clamp(0.46 + (baseFbm - topSample) * 1.85 + (puffs - 0.46) * 0.78 + elev * 0.22, 0.0, 1.0);
        vec3 cloudBelly = vec3(0.52, 0.59, 0.68);
        vec3 cloudMid = vec3(0.74, 0.78, 0.83);
        vec3 cloudCrest = vec3(0.86, 0.875, 0.89);
        vec3 cloudCol = mix(cloudBelly, cloudMid, smoothstep(0.14, 0.56, selfShadow));
        cloudCol = mix(cloudCol, cloudCrest, smoothstep(0.48, 0.90, selfShadow));

        vec3 col = mix(skyCol, cloudCol, cloudMask * 0.96);
        // Strictly capped <= 0.86 linear (zero bloom haze under threshold 1.25)
        col = min(col, vec3(0.86));

        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  });

  // Combined 3-plane sky vista backdrop (1 ShaderMaterial draw call instead of 3!)
  {
    const skyPlanes = [
      { w: 48.0, h: 34.0, x: -92.0, y: 24.0, z: 31.42 },
      { w: 30.0, h: 12.0, x: -89.0, y: 13.0, z: 34.0 },
      { w: 36.0, h: 21.0, x: -138.0, y: 29.0, z: 29.0 }
    ];
    const pos = new Float32Array(skyPlanes.length * 4 * 3);
    const nrm = new Float32Array(skyPlanes.length * 4 * 3);
    const uv = new Float32Array(skyPlanes.length * 4 * 2);
    const idx = new Uint16Array(skyPlanes.length * 6);
    skyPlanes.forEach((p, i) => {
      const hw = p.w * 0.5;
      const hh = p.h * 0.5;
      const v0 = i * 4;
      const corners = [
        [p.x - hw, p.y + hh, p.z, 0, 1],
        [p.x + hw, p.y + hh, p.z, 1, 1],
        [p.x - hw, p.y - hh, p.z, 0, 0],
        [p.x + hw, p.y - hh, p.z, 1, 0]
      ];
      for (let k = 0; k < 4; k++) {
        const vi = v0 + k;
        pos[vi * 3] = corners[k][0]; pos[vi * 3 + 1] = corners[k][1]; pos[vi * 3 + 2] = corners[k][2];
        nrm[vi * 3] = 0; nrm[vi * 3 + 1] = 0; nrm[vi * 3 + 2] = 1;
        uv[vi * 2] = corners[k][3]; uv[vi * 2 + 1] = corners[k][4];
      }
      const ii = i * 6;
      idx[ii] = v0; idx[ii + 1] = v0 + 2; idx[ii + 2] = v0 + 1;
      idx[ii + 3] = v0 + 2; idx[ii + 4] = v0 + 3; idx[ii + 5] = v0 + 1;
    });
    const skyMergedGeo = new THREE.BufferGeometry();
    skyMergedGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    skyMergedGeo.setAttribute('normal', new THREE.BufferAttribute(nrm, 3));
    skyMergedGeo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    skyMergedGeo.setIndex(new THREE.BufferAttribute(idx, 1));
    skyMergedGeo.computeBoundingSphere();
    addMesh(skyMergedGeo, skyVistaMat, 0, 0, 0);
  }

  // ==========================================================================
  // 2. SHARED CALIBRATED EXTERIOR PBR MATERIALS & STUCCO TEXTURES
  // ==========================================================================
  const ochreStuccoTex = makeCanvasTex(512, 512, (g, w, h) => {
    // Seamless warm golden-ochre Malaysian painted stucco (zero directional tiling seams!)
    g.fillStyle = '#b48244';
    g.fillRect(0, 0, w, h);

    // Seamless periodic mottled plaster tone variation (wrapped in both X and Y)
    for (let i = 0; i < 90; i++) {
      const cx = ((i * 193 + 41) % w);
      const cy = ((i * 271 + 83) % h);
      const r = 34 + (i % 5) * 14;
      const tone = i % 2 === 0 ? 'rgba(222, 178, 108, 0.055)' : 'rgba(116, 74, 28, 0.055)';
      for (const ox of [-w, 0, w]) {
        for (const oy of [-h, 0, h]) {
          const px = cx + ox;
          const py = cy + oy;
          if (px + r < 0 || px - r > w || py + r < 0 || py - r > h) continue;
          const rg = g.createRadialGradient(px, py, 2, px, py, r);
          rg.addColorStop(0, tone);
          rg.addColorStop(1, 'rgba(180, 130, 68, 0)');
          g.fillStyle = rg;
          g.beginPath();
          g.arc(px, py, r, 0, Math.PI * 2);
          g.fill();
        }
      }
    }

    // Subtle organic plaster micro-speckle (zero harsh plank seams!)
    for (let i = 0; i < 4600; i++) {
      const px = (i * 173 + (i % 19) * 31) % w;
      const py = (i * 257 + (i % 23) * 17) % h;
      g.fillStyle = i % 2 === 0 ? 'rgba(255,244,216,0.038)' : 'rgba(58,34,12,0.040)';
      g.fillRect(px, py, 2 + (i % 3), 2 + ((i >> 2) % 3));
    }

    // Ultra-delicate hairline architectural stucco control joints
    g.strokeStyle = 'rgba(72, 46, 18, 0.07)';
    g.lineWidth = 1;
    for (let y = 128; y < h; y += 128) {
      g.beginPath();
      g.moveTo(0, y);
      g.lineTo(w, y);
      g.stroke();
    }
  }, { repeatX: 2, repeatY: 3 });

  const ochreFrontMat = new THREE.MeshStandardMaterial({
    map: ochreStuccoTex,
    roughness: 0.74,
    metalness: 0.03,
    emissive: '#3e2c14',
    emissiveIntensity: 0.30
  });

  const ochreCheekMat = new THREE.MeshStandardMaterial({
    map: ochreStuccoTex,
    color: '#d4c4ae',
    roughness: 0.78,
    metalness: 0.03,
    emissive: '#261a0b',
    emissiveIntensity: 0.22
  });

  const brightYellowBandMat = new THREE.MeshStandardMaterial({
    color: '#ecd046',
    roughness: 0.56,
    metalness: 0.05,
    emissive: '#58450d',
    emissiveIntensity: 0.34
  });

  const creamPilasterMat = new THREE.MeshStandardMaterial({
    color: '#efe0b4',
    roughness: 0.66,
    metalness: 0.03,
    emissive: '#483d25',
    emissiveIntensity: 0.28
  });

  const ochreTrimDarkMat = new THREE.MeshStandardMaterial({
    color: '#6b4921',
    roughness: 0.80,
    metalness: 0.05,
    emissive: '#1d1307',
    emissiveIntensity: 0.16
  });

  const brushedLightSteelMat = new THREE.MeshStandardMaterial({
    color: '#dfe5eb',
    roughness: 0.32,
    metalness: 0.68,
    emissive: '#424a54',
    emissiveIntensity: 0.28
  });

  const ladderSteelDarkMat = new THREE.MeshStandardMaterial({
    color: '#88929d',
    roughness: 0.42,
    metalness: 0.72,
    emissive: '#1b2026',
    emissiveIntensity: 0.18
  });

  const darkCharcoalSteelMat = new THREE.MeshStandardMaterial({
    color: '#232830',
    roughness: 0.52,
    metalness: 0.54,
    emissive: '#0c0f14',
    emissiveIntensity: 0.12
  });

  const carparkVoidMat = new THREE.MeshStandardMaterial({
    color: '#14171d',
    roughness: 0.92,
    metalness: 0.05
  });

  const carparkTubeMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#fff6e0',
    emissiveIntensity: 1.38,
    roughness: 0.18
  });

  // Soft dark architectural drop-shadow textures (grounded AO behind ladder frame, emblem & ivy)
  const softShadowTex = makeCanvasTex(256, 256, (g, w, h) => {
    const gr = g.createRadialGradient(w * 0.5, h * 0.5, 16, w * 0.5, h * 0.5, w * 0.5);
    gr.addColorStop(0, 'rgba(18, 12, 6, 0.62)');
    gr.addColorStop(0.65, 'rgba(18, 12, 6, 0.28)');
    gr.addColorStop(1, 'rgba(18, 12, 6, 0.0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
  }, { alpha: true });

  const ladderShadowTex = makeCanvasTex(256, 512, (g, w, h) => {
    g.fillStyle = 'rgba(18, 10, 3, 0.68)';
    g.fillRect(10, 10, w - 20, h - 20);
    // Crisp soft outer penumbra along left, right, top & bottom
    const leftF = g.createLinearGradient(0, 0, 18, 0);
    leftF.addColorStop(0, 'rgba(18,10,3,0)');
    leftF.addColorStop(1, 'rgba(18,10,3,0.68)');
    g.fillStyle = leftF;
    g.fillRect(0, 10, 18, h - 20);
    const botF = g.createLinearGradient(0, h - 18, 0, h);
    botF.addColorStop(0, 'rgba(18,10,3,0.68)');
    botF.addColorStop(1, 'rgba(18,10,3,0)');
    g.fillStyle = botF;
    g.fillRect(10, h - 18, w - 20, 18);
  }, { alpha: true });

  const ladderShadowMat = new THREE.MeshBasicMaterial({
    map: ladderShadowTex,
    transparent: true,
    depthWrite: false
  });

  const radialAoMat = new THREE.MeshBasicMaterial({
    map: softShadowTex,
    transparent: true,
    depthWrite: false
  });

  // ==========================================================================
  // 3. SMOOTH BEVELED GOLDEN-OCHRE OLD WING CORNER TOWER
  //    + BRIGHT-YELLOW CROWN BAND + 3D GOLD DISC '1' + CURSIVE RED 'Utama'
  //    Raised +0.55m baseline so 100% of Toys"R"Us + dark vent soffit sit clear!
  // ==========================================================================
  {
    const towerFrontZ = 31.5;
    const towerCenterX = -118.8;
    const towerW = 6.6; // x: -122.1 .. -115.5
    const towerH = 19.3; // y: 5.85 .. 25.15
    const towerMidY = dropY + towerH * 0.5;

    // Main smooth golden-ochre front tower mass (strictly z >= 28.10 outdoors!)
    addMesh(new THREE.BoxGeometry(towerW, towerH, 3.4), ochreFrontMat, towerCenterX, towerMidY, towerFrontZ - 1.7);

    // Subtle 45-degree beveled vertical architectural corner chamfers
    const chamferGeo = new THREE.BoxGeometry(0.26, towerH + 0.04, 0.26);
    addMesh(chamferGeo, ochreCheekMat, -122.08, towerMidY, towerFrontZ - 0.08, 0, Math.PI * 0.25, 0);
    addMesh(chamferGeo, ochreFrontMat, -115.52, towerMidY, towerFrontZ - 0.08, 0, Math.PI * 0.25, 0);

    // Crown coping cap at top of tower (strictly z >= 28.08 outdoors!)
    addMesh(new THREE.BoxGeometry(towerW + 0.24, 0.26, 3.54), ochreTrimDarkMat, towerCenterX, dropY + towerH + 0.08, towerFrontZ - 1.65);

    // Receding angled West/Left tower cheek (cleanly stops at x=-126.2 leaving carpark catwalk & floodlights exposed!)
    const cheekLen = 4.6;
    const cheekYaw = 0.42;
    const cheekG = new THREE.Group();
    cheekG.position.set(-122.1, 0, towerFrontZ);
    cheekG.rotation.y = cheekYaw;
    heroRoot.add(cheekG);

    addMesh(new THREE.BoxGeometry(cheekLen, towerH - 0.15, 2.5), ochreCheekMat, -cheekLen * 0.5, towerMidY - 0.08, -1.28, 0, 0, 0, 1, 1, 1, cheekG);
    // Crisp bright-yellow horizontal crown band wrapping continuously onto angled left cheek
    addMesh(new THREE.BoxGeometry(cheekLen + 0.08, 0.86, 0.14), brightYellowBandMat, -cheekLen * 0.5, 19.50, 0.02, 0, 0, 0, 1, 1, 1, cheekG);
    addMesh(new THREE.BoxGeometry(cheekLen + 0.08, 0.06, 0.16), ochreTrimDarkMat, -cheekLen * 0.5, 19.96, 0.03, 0, 0, 0, 1, 1, 1, cheekG);
    addMesh(new THREE.BoxGeometry(cheekLen + 0.08, 0.06, 0.16), ochreTrimDarkMat, -cheekLen * 0.5, 19.04, 0.03, 0, 0, 0, 1, 1, 1, cheekG);

    // Crisp bright-yellow horizontal crown band across the main front face (y = 19.07..19.93)
    addMesh(new THREE.BoxGeometry(towerW + 0.14, 0.86, 0.14), brightYellowBandMat, towerCenterX, 19.50, towerFrontZ + 0.03);
    addMesh(new THREE.BoxGeometry(towerW + 0.16, 0.06, 0.16), ochreTrimDarkMat, towerCenterX, 19.96, towerFrontZ + 0.04);
    addMesh(new THREE.BoxGeometry(towerW + 0.16, 0.06, 0.16), ochreTrimDarkMat, towerCenterX, 19.04, towerFrontZ + 0.04);

    // Stepped ochre lower shoulder connecting tower cheek smoothly to carpark facade (strictly z >= 28.10!)
    addMesh(new THREE.BoxGeometry(4.8, 10.6, 2.9), ochreCheekMat, -124.4, dropY + 5.3, 29.55);
    addMesh(new THREE.BoxGeometry(4.9, 0.66, 3.04), brightYellowBandMat, -124.4, 15.60, 29.60);
    addMesh(new THREE.BoxGeometry(4.9, 0.24, 3.08), ochreTrimDarkMat, -124.4, 16.08, 29.62);
    // Recessed dark mechanical vent slot tucked under shoulder eaves
    addMesh(new THREE.BoxGeometry(2.6, 0.92, 0.45), carparkVoidMat, -125.1, 14.15, 30.85);
    // Recessed architectural louvered intake vent directly beneath the bottom-left of the ladder
    addMesh(new THREE.BoxGeometry(0.92, 0.82, 0.14), carparkVoidMat, -121.15, 6.66, towerFrontZ + 0.03);
    addMesh(new THREE.BoxGeometry(1.04, 0.92, 0.08), darkCharcoalSteelMat, -121.15, 6.66, towerFrontZ + 0.01);
    const louverBladeGeo = new THREE.BoxGeometry(0.86, 0.035, 0.08);
    for (let li = 0; li < 5; li++) {
      addMesh(louverBladeGeo, ladderSteelDarkMat, -121.15, 6.38 + li * 0.14, towerFrontZ + 0.09, 0.42, 0, 0);
    }

    // ------------------------------------------------------------------------
    // TOP EMBLEM: 3D Gold-Yellow Circular Disc w/ Bold Red '1'
    //             + Freestanding Red Cursive 'Utama' Channel Letters Below
    // ------------------------------------------------------------------------
    const discY = 21.95;
    const discR = 0.96;
    const goldDiscRimMat = new THREE.MeshStandardMaterial({
      color: '#dfc040',
      roughness: 0.30,
      metalness: 0.42,
      emissive: '#54410d',
      emissiveIntensity: 0.30
    });

    const goldFaceTex = makeCanvasTex(512, 512, (g, w, h) => {
      const rg = g.createRadialGradient(w * 0.42, h * 0.36, 18, w * 0.5, h * 0.5, w * 0.5);
      rg.addColorStop(0, '#f8e06c');
      rg.addColorStop(0.68, '#e8c43c');
      rg.addColorStop(1, '#c9a126');
      g.fillStyle = rg;
      g.beginPath();
      g.arc(w * 0.5, h * 0.5, w * 0.49, 0, Math.PI * 2);
      g.fill();

      g.strokeStyle = 'rgba(130, 88, 12, 0.55)';
      g.lineWidth = 10;
      g.beginPath();
      g.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
      g.stroke();

      g.save();
      g.fillStyle = 'rgba(80, 12, 14, 0.34)';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '900 390px Georgia, "Times New Roman", serif';
      fitFillText(g, '1', w * 0.5 + 8, h * 0.54 + 10, w * 0.76);

      const redGrad = g.createLinearGradient(0, 80, 0, 440);
      redGrad.addColorStop(0, '#cf242b');
      redGrad.addColorStop(0.55, '#b11920');
      redGrad.addColorStop(1, '#8c1218');
      g.fillStyle = redGrad;
      fitFillText(g, '1', w * 0.5, h * 0.54, w * 0.76);
      g.restore();
    }, { alpha: true, isSignage: true });

    const goldFaceMat = new THREE.MeshStandardMaterial({
      map: goldFaceTex,
      transparent: true,
      alphaTest: 0.25,
      emissive: '#ffffff',
      emissiveMap: goldFaceTex,
      emissiveIntensity: 0.30,
      roughness: 0.30,
      metalness: 0.20
    });

    const redChannelMat = new THREE.MeshStandardMaterial({
      color: '#b81d24',
      roughness: 0.32,
      metalness: 0.14,
      emissive: '#4c0b0e',
      emissiveIntensity: 0.32
    });

    // Soft dark drop-shadow behind the gold disc on the ochre wall
    addMesh(new THREE.PlaneGeometry(discR * 2.55, discR * 2.55), radialAoMat, towerCenterX - 0.12, discY - 0.14, towerFrontZ + 0.02);
    // 3D cylindrical extruded gold-yellow disc
    addMesh(new THREE.CylinderGeometry(discR, discR * 1.03, 0.24, 32), goldDiscRimMat, towerCenterX, discY, towerFrontZ + 0.12, Math.PI * 0.5, 0, 0);
    // Crisp high-res gold face with red '1'
    addMesh(new THREE.PlaneGeometry(discR * 2.0, discR * 2.0), goldFaceMat, towerCenterX, discY, towerFrontZ + 0.255);
    // Subtle extruded 3D red '1' relief stem + top angled serif + base serif standing proud
    addMesh(new THREE.BoxGeometry(0.28, 1.24, 0.06), redChannelMat, towerCenterX + 0.02, discY - 0.02, towerFrontZ + 0.28);
    addMesh(new THREE.BoxGeometry(0.40, 0.15, 0.06), redChannelMat, towerCenterX - 0.14, discY + 0.46, towerFrontZ + 0.28, 0, 0, 0.40);
    addMesh(new THREE.BoxGeometry(0.68, 0.15, 0.06), redChannelMat, towerCenterX + 0.02, discY - 0.58, towerFrontZ + 0.28);

    // Freestanding Red Cursive 'Utama' Channel Letters mounted directly below gold disc
    const utamaTex = makeCanvasTex(512, 192, (g, w, h) => {
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = 'rgba(42, 18, 6, 0.58)';
      g.font = 'italic 700 124px "Brush Script MT", "Segoe Script", Georgia, serif';
      fitFillText(g, 'Utama', w * 0.5 + 8, h * 0.54 + 10, w * 0.84);

      g.lineWidth = 10;
      g.lineJoin = 'round';
      g.strokeStyle = '#6f0f15';
      fitStrokeText(g, 'Utama', w * 0.5 + 3, h * 0.54 + 4, w * 0.84);

      const rg = g.createLinearGradient(0, 36, 0, 152);
      rg.addColorStop(0, '#de2c33');
      rg.addColorStop(0.55, '#b81a22');
      rg.addColorStop(1, '#8c1218');
      g.fillStyle = rg;
      fitFillText(g, 'Utama', w * 0.5, h * 0.54, w * 0.84);

      g.lineWidth = 2.5;
      g.strokeStyle = 'rgba(255, 204, 196, 0.46)';
      fitStrokeText(g, 'Utama', w * 0.5 - 1, h * 0.54 - 2, w * 0.84);
    }, { alpha: true, isSignage: true });

    const utamaMat = new THREE.MeshStandardMaterial({
      map: utamaTex,
      transparent: true,
      alphaTest: 0.14,
      emissive: '#ffffff',
      emissiveMap: utamaTex,
      emissiveIntensity: 0.26,
      roughness: 0.34,
      metalness: 0.12
    });
    addMesh(new THREE.PlaneGeometry(2.80, 1.04), utamaMat, towerCenterX, 20.52, towerFrontZ + 0.24);
  }

  // ==========================================================================
  // 4. PROTRUDING 3D BRUSHED LIGHT-GREY STEEL LADDER FRAME + 4 EXACT LIGHTBOXES
  //    Deepened cast shadow onto ochre tower + recessed 3D cabinet depth!
  //    Raised bottom bar to y=7.15 so 100% of TOYS "Я" US is cleanly visible!
  // ==========================================================================
  {
    const ladderX = -118.7;
    const towerFrontZ = 31.5;
    const frameZ = 32.22; // Extruded proud 0.72m off golden-ochre stucco wall for crisp 3D relief!
    const frameW = 6.24;  // x: -121.82 .. -115.58
    const botY = 7.12;
    const topY = 18.56;
    const frameH = topY - botY; // 11.44m
    const midY = (botY + topY) * 0.5;
    const railW = 0.38;
    const railD = 0.58;

    // Crisp cast drop-shadow projected by protruding steel ladder frame onto the golden-ochre tower
    addMesh(new THREE.PlaneGeometry(frameW + 0.88, frameH + 0.76), ladderShadowMat, ladderX - 0.36, midY - 0.28, towerFrontZ + 0.03);
    // Crisp dark architectural side-return shadow bar right along left edge of ladder frame
    addMesh(new THREE.BoxGeometry(0.24, frameH + 0.18, 0.04), carparkVoidMat, ladderX - frameW * 0.5 - 0.18, midY - 0.10, towerFrontZ + 0.02);

    // Vertical left & right thick extruded brushed light-grey structural steel ladder side-rails
    for (const sx of [-1, 1]) {
      const rx = ladderX + sx * (frameW * 0.5 - railW * 0.5);
      addMesh(new THREE.BoxGeometry(railW, frameH + 0.20, railD), brushedLightSteelMat, rx, midY, frameZ);
      // Prouder outer steel channel flange + dark inner cabinet reveal wall for rich 3D depth!
      addMesh(new THREE.BoxGeometry(0.09, frameH + 0.24, railD + 0.08), ladderSteelDarkMat, rx + sx * (railW * 0.5 + 0.02), midY, frameZ - 0.02);
      addMesh(new THREE.BoxGeometry(0.07, frameH - 0.20, 0.32), darkCharcoalSteelMat, rx - sx * (railW * 0.5 + 0.02), midY, frameZ + 0.12);
      // Heavy horizontal masonry standoff mounting brackets anchoring the ladder solidly to tower
      for (const by of [7.8, 10.6, 13.4, 16.0, 18.25]) {
        addMesh(new THREE.BoxGeometry(0.26, 0.22, 0.84), ladderSteelDarkMat, rx, by, towerFrontZ + 0.36);
      }
    }

    // 5 Horizontal brushed light-grey steel crossbars separating the 4 anchor tiers
    const barYs = [18.42, 14.84, 12.50, 10.00, 7.26];
    const barGeo = new THREE.BoxGeometry(frameW - railW * 0.4, 0.26, 0.46);
    const barShadowGeo = new THREE.BoxGeometry(frameW - railW * 1.8, 0.10, 0.42);
    for (const by of barYs) {
      addMesh(barGeo, brushedLightSteelMat, ladderX, by, frameZ);
      addMesh(barShadowGeo, darkCharcoalSteelMat, ladderX, by - 0.16, frameZ + 0.06);
    }

    const boxInnerW = frameW - railW * 2.0 - 0.12; // 5.36m
    const lightboxFrontZ = frameZ + 0.08; // Recessed ~0.21m cleanly INSIDE the proud outer rail lip (z=32.51)!

    function addLightbox(yBot, yTop, tex, emissiveBoost = 0.26) {
      const bh = yTop - yBot;
      const cy = (yBot + yTop) * 0.5;
      addMesh(new THREE.BoxGeometry(boxInnerW + 0.08, bh + 0.06, 0.32), darkCharcoalSteelMat, ladderX, cy, frameZ - 0.09);
      const mat = new THREE.MeshStandardMaterial({
        map: tex,
        emissive: '#ffffff',
        emissiveMap: tex,
        emissiveIntensity: emissiveBoost,
        roughness: 0.30,
        metalness: 0.04
      });
      addMesh(new THREE.PlaneGeometry(boxInnerW, bh), mat, ladderX, cy, lightboxFrontZ);
    }

    // TIER 1: Deep Plum-Magenta 'ÆON' (Clean iconic geometric wordmark ONLY!)
    const aeonTex = makeCanvasTex(1024, 640, (g, w, h) => {
      const bg = g.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#96265c');
      bg.addColorStop(0.5, '#891f52');
      bg.addColorStop(1, '#771946');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);

      // Subtle recessed acrylic cabinet top/left shadow & backlit diffuser sheen
      const topSh = g.createLinearGradient(0, 0, 0, 44);
      topSh.addColorStop(0, 'rgba(18, 22, 28, 0.34)');
      topSh.addColorStop(1, 'rgba(18, 22, 28, 0.0)');
      g.fillStyle = topSh;
      g.fillRect(0, 0, w, 44);
      const sheen = g.createLinearGradient(0, 0, w * 0.85, h * 0.5);
      sheen.addColorStop(0, 'rgba(255, 255, 255, 0.09)');
      sheen.addColorStop(0.45, 'rgba(255, 255, 255, 0.0)');
      sheen.addColorStop(1, 'rgba(255, 255, 255, 0.04)');
      g.fillStyle = sheen;
      g.fillRect(0, 0, w, h);

      g.strokeStyle = 'rgba(42, 8, 26, 0.38)';
      g.lineWidth = 18;
      g.strokeRect(9, 9, w - 18, h - 18);
      g.strokeStyle = 'rgba(255, 220, 238, 0.10)';
      g.lineWidth = 3;
      g.beginPath();
      g.moveTo(20, h * 0.72);
      g.lineTo(w - 20, h * 0.72);
      g.stroke();

      g.save();
      g.translate(w * 0.5, h * 0.44);
      g.lineCap = 'butt';
      g.lineJoin = 'miter';
      const sw = 24;
      const top = -92;
      const bot = 92;

      for (const pass of [0, 1]) {
        g.save();
        if (pass === 0) {
          g.translate(5, 6);
          g.strokeStyle = 'rgba(46, 6, 28, 0.42)';
        } else {
          g.strokeStyle = '#ffffff';
        }
        g.lineWidth = sw;
        g.beginPath();
        g.moveTo(-290, bot);
        g.lineTo(-170, top);
        g.lineTo(-42, top);
        g.stroke();

        g.beginPath();
        g.moveTo(-188, 10);
        g.lineTo(-56, 10);
        g.stroke();

        g.beginPath();
        g.moveTo(-170, top + 6);
        g.bezierCurveTo(-195, -24, -195, 58, -140, bot - 6);
        g.lineTo(-42, bot - 6);
        g.stroke();

        g.beginPath();
        g.ellipse(86, 0, 86, 90, 0, 0, Math.PI * 2);
        g.stroke();

        g.beginPath();
        g.moveTo(208, bot);
        g.lineTo(208, top + 8);
        g.lineTo(318, bot - 8);
        g.lineTo(318, top);
        g.stroke();
        g.restore();
      }
      g.restore();
    }, { isSignage: true });
    addLightbox(14.98, 18.28, aeonTex, 0.36);

    // TIER 2: Single-Line Bold Serif 'Harvey Norman' w/ Crimson-Red Brush Swoosh
    const harveyTex = makeCanvasTex(1024, 400, (g, w, h) => {
      const bg = g.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#f5f7f9');
      bg.addColorStop(1, '#e6ebf0');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);

      // Subtle recessed cabinet inner top shadow & acrylic sheen
      const topSh = g.createLinearGradient(0, 0, 0, 36);
      topSh.addColorStop(0, 'rgba(18, 24, 32, 0.22)');
      topSh.addColorStop(1, 'rgba(18, 24, 32, 0.0)');
      g.fillStyle = topSh;
      g.fillRect(0, 0, w, 36);

      g.strokeStyle = 'rgba(30, 38, 48, 0.24)';
      g.lineWidth = 14;
      g.strokeRect(7, 7, w - 14, h - 14);

      g.save();
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '900 124px Georgia, "Times New Roman", serif';
      g.translate(w * 0.5, h * 0.45);
      g.scale(0.94, 1.06);
      g.fillStyle = 'rgba(15, 23, 42, 0.14)';
      fitFillText(g, 'Harvey Norman', 4, 5, w * 0.84);
      g.fillStyle = '#141920';
      fitFillText(g, 'Harvey Norman', 0, 0, w * 0.84);
      g.restore();

      g.save();
      const swooshGrad = g.createLinearGradient(68, 0, w - 68, 0);
      swooshGrad.addColorStop(0, '#b91c22');
      swooshGrad.addColorStop(0.5, '#d6242b');
      swooshGrad.addColorStop(1, '#a9181e');
      g.fillStyle = swooshGrad;
      g.beginPath();
      g.moveTo(64, 286);
      g.quadraticCurveTo(w * 0.48, 250, w - 64, 294);
      g.quadraticCurveTo(w * 0.48, 278, 64, 306);
      g.closePath();
      g.fill();
      g.restore();
    }, { isSignage: true });
    addLightbox(12.64, 14.70, harveyTex, 0.24);

    // TIER 3: UNIQLO — LEFT Square = 'ユニ/クロ' (vector), RIGHT Square = 'UNI/QLO'
    const uniqloTex = makeCanvasTex(1024, 450, (g, w, h) => {
      const bg = g.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#f7f8fa');
      bg.addColorStop(1, '#e9edf2');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);

      g.strokeStyle = 'rgba(30, 38, 48, 0.22)';
      g.lineWidth = 14;
      g.strokeRect(7, 7, w - 14, h - 14);

      const sq = 336;
      const gap = 46;
      const sqY = (h - sq) * 0.5;
      const leftX = w * 0.5 - gap * 0.5 - sq;
      const rightX = w * 0.5 + gap * 0.5;

      g.fillStyle = 'rgba(20, 24, 30, 0.16)';
      g.fillRect(leftX + 5, sqY + 6, sq, sq);
      g.fillRect(rightX + 5, sqY + 6, sq, sq);

      const redGrad = g.createLinearGradient(0, sqY, 0, sqY + sq);
      redGrad.addColorStop(0, '#d21f26');
      redGrad.addColorStop(1, '#b81920');
      g.fillStyle = redGrad;
      g.fillRect(leftX, sqY, sq, sq);
      g.fillRect(rightX, sqY, sq, sq);

      // LEFT SQUARE: Font-independent crisp geometric Katakana ユニ / クロ
      g.save();
      g.translate(leftX, sqY);
      g.strokeStyle = '#ffffff';
      g.lineCap = 'butt';
      g.lineJoin = 'miter';
      g.lineWidth = 19;

      // ユ
      g.beginPath();
      g.moveTo(42, 54);
      g.lineTo(132, 54);
      g.lineTo(132, 134);
      g.stroke();
      g.beginPath();
      g.moveTo(28, 134);
      g.lineTo(148, 134);
      g.stroke();
      // ニ
      g.beginPath();
      g.moveTo(196, 62);
      g.lineTo(294, 62);
      g.stroke();
      g.beginPath();
      g.moveTo(182, 134);
      g.lineTo(308, 134);
      g.stroke();
      // ク (authentic sweeping katakana curve!)
      g.beginPath();
      g.moveTo(78, 184);
      g.lineTo(38, 248);
      g.stroke();
      g.beginPath();
      g.moveTo(64, 204);
      g.lineTo(138, 204);
      g.quadraticCurveTo(126, 274, 46, 298);
      g.stroke();
      // ロ
      g.strokeRect(194, 198, 102, 92);
      g.restore();

      // RIGHT SQUARE: Crisp white UNI / QLO
      g.save();
      g.translate(rightX, sqY);
      g.fillStyle = '#ffffff';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '900 108px "Montserrat", "Inter", Arial, sans-serif';
      fitFillText(g, 'UNI', sq * 0.5, 102, sq * 0.82);
      fitFillText(g, 'QLO', sq * 0.5, 236, sq * 0.82);
      g.restore();
    }, { isSignage: true });
    addLightbox(10.14, 12.36, uniqloTex, 0.24);

    // TIER 4: Thickened Chunky Cartoon 'TOYS "Я" US' w/ Solid Blue Star Behind Я (100% UNOBSTRUCTED!)
    const toysTex = makeCanvasTex(1024, 480, (g, w, h) => {
      const bg = g.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#eef1f5');
      bg.addColorStop(1, '#dde3ea');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);

      const topSh = g.createLinearGradient(0, 0, 0, 38);
      topSh.addColorStop(0, 'rgba(18, 24, 32, 0.22)');
      topSh.addColorStop(1, 'rgba(18, 24, 32, 0.0)');
      g.fillStyle = topSh;
      g.fillRect(0, 0, w, 38);

      g.strokeStyle = 'rgba(30, 38, 48, 0.24)';
      g.lineWidth = 14;
      g.strokeRect(7, 7, w - 14, h - 14);

      function drawStar(cx, cy, outerR, innerR, points = 5, rot = -Math.PI * 0.5) {
        g.beginPath();
        for (let i = 0; i < points * 2; i++) {
          const r = i % 2 === 0 ? outerR : innerR;
          const a = rot + (i * Math.PI) / points;
          const x = cx + Math.cos(a) * r;
          const y = cy + Math.sin(a) * r;
          if (i === 0) g.moveTo(x, y);
          else g.lineTo(x, y);
        }
        g.closePath();
      }

      const cy = h * 0.52;
      const starX = 588;
      const starY = cy - 6;

      // Bold solid royal/sky-BLUE 5-point star badge behind chunky reversed Я
      g.save();
      g.fillStyle = 'rgba(12, 38, 80, 0.34)';
      drawStar(starX + 10, starY + 12, 174, 84, 5, -Math.PI * 0.5 + 0.14);
      g.fill();

      const starGrad = g.createRadialGradient(starX - 24, starY - 28, 12, starX, starY, 176);
      starGrad.addColorStop(0, '#3ca6ee');
      starGrad.addColorStop(0.55, '#1777c6');
      starGrad.addColorStop(1, '#0c5292');
      g.fillStyle = starGrad;
      drawStar(starX, starY, 172, 82, 5, -Math.PI * 0.5 + 0.14);
      g.fill();
      g.lineWidth = 12;
      g.strokeStyle = '#ffffff';
      g.stroke();
      g.restore();

      // Thickened, tightly kerned juicy cartoon lettering matching real Toys"R"Us logo weight!
      function drawChunkyLetter(ch, x, y, col, tilt = 0, flipX = false, size = 216, strokeCol = '#ffffff') {
        g.save();
        g.translate(x, y);
        g.rotate(tilt);
        if (flipX) g.scale(-1, 1);
        g.font = `900 ${size}px "Arial Black", "Arial Rounded MT Bold", "Trebuchet MS", sans-serif`;
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.lineJoin = 'round';
        g.lineCap = 'round';

        // Crisp 3D offset cyan-slate drop shadow
        g.lineWidth = 34;
        g.strokeStyle = 'rgba(18, 30, 44, 0.34)';
        fitStrokeText(g, ch, flipX ? -10 : 10, 12, size * 0.92);

        // Thick crisp white outer sticker outline
        g.lineWidth = 34;
        g.strokeStyle = strokeCol;
        fitStrokeText(g, ch, 0, 0, size * 0.92);

        // Bold fattened same-color stroke to give authentic plump cartoon letter weight!
        g.lineWidth = 16;
        g.strokeStyle = col;
        fitStrokeText(g, ch, 0, 0, size * 0.92);
        g.fillStyle = col;
        fitFillText(g, ch, 0, 0, size * 0.92);

        // Top glossy highlight edge
        g.lineWidth = 4;
        g.strokeStyle = 'rgba(255,255,255,0.34)';
        fitStrokeText(g, ch, 0, -5, size * 0.92);
        g.restore();
      }

      drawChunkyLetter('T', 152, cy - 8, '#db3326', -0.09, false, 214);
      drawChunkyLetter('O', 258, cy + 12, '#ec8518', 0.06, false, 202);
      drawChunkyLetter('Y', 360, cy - 10, '#369e3a', -0.07, false, 214);
      drawChunkyLetter('S', 458, cy + 10, '#db3326', 0.08, false, 204);
      drawChunkyLetter('R', starX + 2, starY + 6, '#126bc0', -0.05, true, 244, '#ffffff');

      // Crisp white 5-point star nestled cleanly inside the counter bowl of reversed Я
      g.save();
      g.fillStyle = '#ffffff';
      drawStar(starX + 14, starY - 28, 30, 13, 5, -Math.PI * 0.5);
      g.fill();
      g.restore();

      drawChunkyLetter('U', 734, cy + 10, '#369e3a', -0.06, false, 208);
      drawChunkyLetter('S', 852, cy - 6, '#db3326', 0.09, false, 210);
    }, { isSignage: true });
    addLightbox(7.40, 9.86, toysTex, 0.24);
  }

  // ==========================================================================
  // 5. MULTI-STOREY CARPARK FACADE (LEFT OF TOWER):
  //    Exposed Corrugated Steel Roof, Silhouetted Corner Catwalk w/ 3 Floodlights,
  //    Open Dark Carpark Slot, Stepped Ochre/Yellow Parapet, CLEARLY VISIBLE
  //    Vertical Cream/Ochre Pilasters & Organic Cascading Ivy (ZERO EGG BLOBS!)
  // ==========================================================================
  {
    const cpLeft = -146.0;
    const cpRight = -124.2;
    const cpW = cpRight - cpLeft; // 21.8m
    const cpMidX = (cpLeft + cpRight) * 0.5;
    const cpFrontZ = 30.65;

    // 5A. Upper Open Carpark Deck + Exposed Corrugated Galvanized Steel Roof (y = 16.0..19.0, strictly z >= 28.10!)
    addMesh(new THREE.BoxGeometry(cpW, 2.75, 2.3), carparkVoidMat, cpMidX, 17.35, cpFrontZ - 1.35);
    // Glowing recessed fluorescent ceiling strips peeking inside dark upper carpark bay
    for (const tx of [-140.5, -135.2, -130.0]) {
      addMesh(new THREE.BoxGeometry(1.85, 0.10, 0.18), carparkTubeMat, tx, 18.25, cpFrontZ - 0.55);
    }
    // Exposed corrugated galvanized steel roof canopy overhanging cleanly with crisp silver fascia
    addMesh(new THREE.BoxGeometry(cpW + 0.8, 0.30, 3.4), darkCharcoalSteelMat, cpMidX, 18.78, cpFrontZ - 0.45, 0.07, 0, 0);
    addMesh(new THREE.BoxGeometry(cpW + 0.9, 0.18, 0.24), brushedLightSteelMat, cpMidX, 18.92, cpFrontZ + 0.92);
    // Visible corrugated roof purlin ribs along under-eave
    for (let rx = -144.0; rx <= -126.0; rx += 2.2) {
      addMesh(new THREE.BoxGeometry(0.10, 0.14, 1.4), ladderSteelDarkMat, rx, 18.68, cpFrontZ + 0.35);
    }
    // Slender vertical dark steel roof posts along upper open carpark deck
    for (let cx = -143.5; cx <= -127.5; cx += 3.8) {
      addMesh(new THREE.BoxGeometry(0.18, 2.8, 0.18), darkCharcoalSteelMat, cx, 17.4, cpFrontZ + 0.05);
    }

    // Corner Steel Maintenance Catwalk & 3 Angled Stadium Floodlights (strictly OUTSIDE tower cheek at x=-129.6..-126.2!)
    const flX = -127.8;
    const flY = 17.85;
    const flZ = 31.35;
    addMesh(new THREE.BoxGeometry(3.5, 0.16, 1.5), darkCharcoalSteelMat, flX, flY, flZ);
    // Angled steel diagonal brackets under catwalk
    for (const sx of [-1.25, 0.0, 1.25]) {
      addJoinedTube(
        new THREE.Vector3(flX + sx, flY - 0.85, cpFrontZ + 0.05),
        new THREE.Vector3(flX + sx, flY - 0.05, flZ + 0.55),
        0.05,
        0.05,
        ladderSteelDarkMat
      );
    }
    // Catwalk steel safety guardrail + posts
    addMesh(new THREE.BoxGeometry(3.5, 0.055, 0.055), brushedLightSteelMat, flX, flY + 0.72, flZ + 0.68);
    addMesh(new THREE.BoxGeometry(3.5, 0.04, 0.04), ladderSteelDarkMat, flX, flY + 0.38, flZ + 0.68);
    for (const sx of [-1.65, -0.55, 0.55, 1.65]) {
      addMesh(new THREE.BoxGeometry(0.055, 0.76, 0.055), brushedLightSteelMat, flX + sx, flY + 0.38, flZ + 0.68);
    }
    // 3 Sculpted angled stadium floodlight housings silhouetted crisply against upper-left sky!
    for (const [fxOff, fyOff, tiltX] of [[-1.05, 0.96, 0.30], [-0.10, 1.04, 0.24], [0.85, 0.94, 0.32]]) {
      addMesh(new THREE.BoxGeometry(0.62, 0.40, 0.30), darkCharcoalSteelMat, flX + fxOff, flY + fyOff, flZ + 0.58, tiltX, 0.10, 0);
      addMesh(new THREE.PlaneGeometry(0.50, 0.28), brushedLightSteelMat, flX + fxOff, flY + fyOff - 0.02, flZ + 0.74, tiltX, 0.10, 0);
      addMesh(new THREE.BoxGeometry(0.06, 0.32, 0.06), ladderSteelDarkMat, flX + fxOff, flY + fyOff - 0.28, flZ + 0.58);
    }

    // 5B. Stepped Golden-Ochre Parapet Band w/ Bright-Yellow Horizontal Accent Stripe (y = 13.5..16.1)
    addMesh(new THREE.BoxGeometry(cpW, 2.65, 2.4), ochreFrontMat, cpMidX, 14.80, cpFrontZ - 1.15);
    addMesh(new THREE.BoxGeometry(cpW + 0.2, 0.52, 2.58), creamPilasterMat, cpMidX, 15.88, cpFrontZ - 1.12);
    addMesh(new THREE.BoxGeometry(cpW + 0.16, 0.56, 0.14), brightYellowBandMat, cpMidX, 13.92, cpFrontZ + 0.06);
    addMesh(new THREE.BoxGeometry(cpW + 0.2, 0.08, 0.18), ochreTrimDarkMat, cpMidX, 13.62, cpFrontZ + 0.07);

    // 5C. Open Dark Carpark Slot behind ivy planter lip (y = 11.8..13.6)
    addMesh(new THREE.BoxGeometry(cpW, 1.9, 2.2), carparkVoidMat, cpMidX, 12.70, cpFrontZ - 1.3);
    for (const tx of [-139.0, -133.2, -128.4]) {
      addMesh(new THREE.BoxGeometry(1.55, 0.08, 0.14), carparkTubeMat, tx, 13.36, cpFrontZ - 0.55);
    }
    for (const cx of [-140.5, -135.4, -130.4]) {
      addMesh(new THREE.BoxGeometry(0.62, 1.9, 0.62), darkCharcoalSteelMat, cx, 12.70, cpFrontZ - 0.75);
    }

    // 5D. Lower Carpark Wall with Alternating Vertical Cream & Golden-Ochre Pilasters (y = 5.85..12.1)
    //     Clearly exposed below the scalloped cascading ivy & above the lowered white bazaar roof!
    const lowerH = 6.25;
    addMesh(new THREE.BoxGeometry(cpW, lowerH, 2.4), ochreFrontMat, cpMidX, dropY + lowerH * 0.5, cpFrontZ - 1.15);
    // Horizontal cream + yellow band right under the ivy lip
    addMesh(new THREE.BoxGeometry(cpW + 0.16, 0.42, 0.18), creamPilasterMat, cpMidX, 11.96, cpFrontZ + 0.06);
    addMesh(new THREE.BoxGeometry(cpW + 0.16, 0.22, 0.16), brightYellowBandMat, cpMidX, 11.66, cpFrontZ + 0.05);

    const pilasterGeo = new THREE.BoxGeometry(0.94, lowerH - 0.42, 0.24);
    const pilasterRevealGeo = new THREE.BoxGeometry(0.08, lowerH - 0.42, 0.20);
    for (let px = -144.0; px <= -125.0; px += 2.95) {
      addMesh(pilasterGeo, creamPilasterMat, px, dropY + (lowerH - 0.42) * 0.5, cpFrontZ + 0.09);
      addMesh(pilasterRevealGeo, ochreTrimDarkMat, px + 0.49, dropY + (lowerH - 0.42) * 0.5, cpFrontZ + 0.06);
    }

    // Soft dark contact AO shadow cast onto the pilasters directly beneath the cascading ivy
    const ivyAoTex = makeCanvasTex(512, 128, (g, w, h) => {
      const gr = g.createLinearGradient(0, 0, 0, h);
      gr.addColorStop(0, 'rgba(10, 16, 6, 0.76)');
      gr.addColorStop(0.50, 'rgba(10, 16, 6, 0.36)');
      gr.addColorStop(1, 'rgba(10, 16, 6, 0.0)');
      g.fillStyle = gr;
      g.fillRect(0, 0, w, h);
    }, { alpha: true });
    const ivyAoMat = new THREE.MeshBasicMaterial({ map: ivyAoTex, transparent: true, depthWrite: false });
    addMesh(new THREE.PlaneGeometry(18.6, 2.6), ivyAoMat, -135.8, 10.35, cpFrontZ + 0.23);

    // 5E. DENSE ORGANIC OVERHANGING DARK-GREEN CASCADING IVY CLUSTERS
    //     100% PURGED all smooth dark-olive egg blobs! Uses strictly flat recessed
    //     dark-foliage planter backing + 144 layered curved alpha-cutout ivy foliage cards!
    const ivyClusterTex = makeCanvasTex(512, 512, (g, w, h) => {
      const vineCols = ['#102611', '#183619', '#224920', '#2d5c26', '#3e6e2c', '#568338'];

      // Delicate dark hanging woody vine stems
      g.strokeStyle = '#152712';
      g.lineWidth = 3.5;
      for (let s = 0; s < 10; s++) {
        const sx = 46 + s * 46 + Math.sin(s * 2.3) * 14;
        const len = 300 + ((s * 73) % 180);
        g.beginPath();
        g.moveTo(sx, 12);
        g.bezierCurveTo(sx - 22, len * 0.35, sx + 24, len * 0.70, sx + Math.sin(s) * 18, len);
        g.stroke();
      }

      // 320 layered heart/3-lobed tropical ivy leaves with natural trailing scalloped silhouette
      for (let i = 0; i < 320; i++) {
        const u = ((i * 197 + 31) % 1000) / 1000;
        const vRaw = ((i * 353 + 17) % 1000) / 1000;
        const maxDrop = 0.50 + 0.45 * Math.pow(Math.sin(u * Math.PI * 3.4 + 0.5) * 0.5 + 0.5, 0.75);
        const v = Math.pow(vRaw, 0.84) * maxDrop;
        const cx = 28 + u * (w - 56);
        const cy = 20 + v * (h - 44);
        const leafR = (12 + (i % 12)) * (1.06 - v * 0.34);
        const ang = (u - 0.5) * 0.95 + Math.sin(i * 1.7) * 0.78;

        const lightIdx = Math.min(
          vineCols.length - 1,
          Math.max(0, Math.floor((1.0 - v * 0.65) * 4.5 + ((i % 7) - 3) * 0.38))
        );

        g.save();
        g.translate(cx, cy);
        g.rotate(ang);

        g.fillStyle = 'rgba(5, 14, 5, 0.45)';
        g.beginPath();
        g.ellipse(2, 3, leafR * 0.94, leafR * 1.12, 0, 0, Math.PI * 2);
        g.fill();

        g.fillStyle = vineCols[lightIdx];
        g.beginPath();
        g.moveTo(0, -leafR * 0.88);
        g.bezierCurveTo(leafR * 0.95, -leafR * 0.72, leafR * 1.18, leafR * 0.12, leafR * 0.65, leafR * 0.52);
        g.lineTo(0, leafR * 1.24);
        g.lineTo(-leafR * 0.65, leafR * 0.52);
        g.bezierCurveTo(-leafR * 1.18, leafR * 0.12, -leafR * 0.95, -leafR * 0.72, 0, -leafR * 0.88);
        g.closePath();
        g.fill();

        if (lightIdx >= 3) {
          g.strokeStyle = 'rgba(156, 200, 98, 0.34)';
          g.lineWidth = 1.5;
          g.beginPath();
          g.moveTo(0, -leafR * 0.48);
          g.lineTo(0, leafR * 0.84);
          g.stroke();
        }
        g.restore();
      }
    }, { alpha: true });

    const ivyCardMat = new THREE.MeshStandardMaterial({
      map: ivyClusterTex,
      alphaTest: 0.36,
      side: THREE.DoubleSide,
      roughness: 0.84,
      metalness: 0.02,
      emissive: '#0e200d',
      emissiveIntensity: 0.24
    });

    // Recessed flat dark planter shadow strip strictly BEHIND all leaf cards + coping trough lip (zero egg blobs!)
    const ivyBackMat = new THREE.MeshStandardMaterial({
      color: '#132a13',
      roughness: 0.95,
      metalness: 0.02
    });
    addMesh(new THREE.BoxGeometry(18.0, 1.35, 0.22), ivyBackMat, -135.8, 11.75, cpFrontZ + 0.12);
    addMesh(new THREE.BoxGeometry(18.4, 0.14, 0.36), ochreTrimDarkMat, -135.8, 12.22, cpFrontZ + 0.18);

    // 144 Instanced curved/angled cascading ivy foliage spray cards (ONLY 1 draw call!)
    const ivyPlaneGeo = new THREE.PlaneGeometry(1.85, 2.15, 2, 2);
    const iPos = ivyPlaneGeo.attributes.position;
    for (let vi = 0; vi < iPos.count; vi++) {
      const vy = iPos.getY(vi);
      const vx = iPos.getX(vi);
      const zCurve = Math.cos((vx / 1.85) * Math.PI) * 0.20 + (vy < 0 ? -0.15 * Math.abs(vy) : 0.10);
      iPos.setZ(vi, zCurve);
    }
    ivyPlaneGeo.computeVertexNormals();

    const IVY_COUNT = 144;
    const ivyAnchor = new THREE.Vector3(-135.4, 11.2, cpFrontZ + 0.45);
    const ivyInst = new THREE.InstancedMesh(ivyPlaneGeo, ivyCardMat, IVY_COUNT);
    // Anchor InstancedMesh strictly outdoors (NEVER at world origin 0,0,0 inside LG Promenade!)
    ivyInst.position.copy(ivyAnchor);
    ivyInst.castShadow = false;
    ivyInst.receiveShadow = false;
    const dummy = new THREE.Object3D();
    const tmpCol = new THREE.Color();

    for (let i = 0; i < IVY_COUNT; i++) {
      const t = i / (IVY_COUNT - 1);
      const ix = -145.0 + t * 18.8 + (rand() - 0.5) * 0.55;
      // Organic scalloped drapes dipping naturally while keeping cream/ochre pilasters exposed below!
      const scallop =
        0.48 * Math.sin(t * Math.PI * 4.4 + 0.5) +
        0.34 * Math.cos(t * Math.PI * 9.0) +
        (rand() - 0.5) * 0.35;
      const tier = i % 3;
      const iy = tier === 0 ? 12.15 + rand() * 0.38 : tier === 1 ? 11.35 + scallop * 0.44 : 10.52 + scallop * 0.52;
      const iz = cpFrontZ + 0.26 + (tier === 0 ? 0.36 : tier === 1 ? 0.28 : 0.18) + (rand() - 0.5) * 0.24;

      dummy.position.set(ix - ivyAnchor.x, iy - ivyAnchor.y, iz - ivyAnchor.z);
      dummy.rotation.set(
        -0.12 + (rand() - 0.5) * 0.32,
        (rand() - 0.5) * 0.72,
        (rand() - 0.5) * 0.24
      );
      const scX = (0.78 + rand() * 0.44) * (tier === 2 ? 0.80 : 1.02);
      const scY = (0.76 + rand() * 0.46) * (tier === 2 ? 1.02 : 0.90);
      dummy.scale.set(scX, scY, 1.0);
      dummy.updateMatrix();
      ivyInst.setMatrixAt(i, dummy.matrix);

      const shade = tier === 0 ? 0.96 + rand() * 0.18 : tier === 1 ? 0.80 + rand() * 0.16 : 0.66 + rand() * 0.16;
      tmpCol.setRGB(shade * 0.92, shade * 1.02, shade * 0.84);
      ivyInst.setColorAt(i, tmpCol);
    }
    ivyInst.instanceMatrix.needsUpdate = true;
    if (ivyInst.instanceColor) ivyInst.instanceColor.needsUpdate = true;
    ivyInst.computeBoundingBox();
    ivyInst.computeBoundingSphere();
    heroRoot.add(ivyInst);
  }

  // ==========================================================================
  // 6. WISPY BACKLIT FINE-LEAF TROPICAL TREE SILHOUETTES AGAINST OPEN SKY
  //    (Airy Casuarina / Angsana branching twigs w/ 55%+ open sky gaps — ZERO solid blocks!)
  // ==========================================================================
  {
    const wispyTreeTex = makeCanvasTex(512, 512, (g, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.94;

      // Delicate dark upward-reaching wispy branches radiating cleanly into open sky
      const mainBranches = [-0.95, -0.68, -0.40, -0.14, 0.12, 0.38, 0.66, 0.94];
      for (let b = 0; b < mainBranches.length; b++) {
        const a = -Math.PI * 0.5 + mainBranches[b];
        const len = 240 + ((b * 53) % 165);
        const ex = cx + Math.cos(a) * len;
        const ey = cy + Math.sin(a) * len;

        // Slender backlit dark olive-charcoal main branch
        g.strokeStyle = '#2d392b';
        g.lineWidth = 3.2;
        g.beginPath();
        g.moveTo(cx, cy);
        g.quadraticCurveTo(cx + Math.cos(a) * len * 0.5 + Math.sin(b * 1.9) * 18, cy + Math.sin(a) * len * 0.55 - 14, ex, ey);
        g.stroke();

        // Airy secondary forked twigs & wispy needle/bipinnate leaflet tufts with generous sky gaps!
        for (let s = 3; s <= 10; s++) {
          const frac = s / 10;
          const bx = cx + Math.cos(a) * len * frac;
          const by = cy + Math.sin(a) * len * frac;

          for (const side of [-1, 1]) {
            if ((s + b + (side > 0 ? 1 : 0)) % 3 === 0) continue; // Deliberate lacy open sky gaps!
            const sa = a + side * (0.42 + ((s * 13 + b * 7) % 9) * 0.045);
            const slen = (34 + ((b * 19 + s * 23) % 52)) * (1.15 - frac * 0.38);
            const tx = bx + Math.cos(sa) * slen;
            const ty = by + Math.sin(sa) * slen;

            g.strokeStyle = '#334231';
            g.lineWidth = 1.5;
            g.beginPath();
            g.moveTo(bx, by);
            g.lineTo(tx, ty);
            g.stroke();

            // Ultra-fine wispy feathery leaflets (slender needles/pinnae letting bright sky shine through!)
            for (let lf = 1; lf <= 6; lf++) {
              const lfT = lf / 6;
              const lx = bx + (tx - bx) * lfT;
              const ly = by + (ty - by) * lfT;
              const lr = 2.8 + ((lf + s + b) % 3) * 1.1;
              const isSunTip = frac > 0.65 && lf >= 4;
              g.fillStyle = isSunTip ? '#5d7349' : (lf + b) % 3 === 0 ? '#273524' : (lf + s) % 2 === 0 ? '#3a4b36' : '#4d6146';
              g.beginPath();
              g.ellipse(lx + Math.cos(sa + 1.15) * 3.5, ly + Math.sin(sa + 1.15) * 3.5, lr * 1.85, lr * 0.42, sa + 0.85, 0, Math.PI * 2);
              g.fill();
              g.beginPath();
              g.ellipse(lx - Math.cos(sa + 1.15) * 3.5, ly - Math.sin(sa + 1.15) * 3.5, lr * 1.75, lr * 0.40, sa - 0.85, 0, Math.PI * 2);
              g.fill();
            }
          }
        }
      }
    }, { alpha: true });

    const treeLeafMat = new THREE.MeshStandardMaterial({
      map: wispyTreeTex,
      alphaTest: 0.30,
      side: THREE.DoubleSide,
      roughness: 0.88,
      metalness: 0.02,
      emissive: '#1e281c',
      emissiveIntensity: 0.28
    });

    const barkMat = new THREE.MeshStandardMaterial({
      color: '#3f3831',
      roughness: 0.92,
      metalness: 0.02,
      emissive: '#161412',
      emissiveIntensity: 0.16
    });

    // 3 Wispy overlapping tropical crowns rising strictly IN FRONT of skyVistaMat (z=31.42) at z=32.2..33.6
    const treeSpecs = [
      { x: -113.8, z: 32.3, topY: 10.65, spread: 1.9 },
      { x: -110.8, z: 32.9, topY: 11.45, spread: 2.3 },
      { x: -107.6, z: 33.4, topY: 10.95, spread: 2.0 }
    ];

    const limbGeo = new THREE.CylinderGeometry(0.045, 0.11, 1.0, 6);
    for (const ts of treeSpecs) {
      const trunkH = Math.max(1.8, ts.topY - dropY - 1.8);
      addMesh(limbGeo, barkMat, ts.x, dropY + trunkH * 0.5, ts.z, 0, 0, 0.04, 1.1, trunkH, 1.1);
      for (let f = 0; f < 3; f++) {
        const ang = (f - 1) * 0.48;
        addMesh(
          limbGeo,
          barkMat,
          ts.x + Math.sin(ang) * 0.65,
          dropY + trunkH + 0.8,
          ts.z + (f - 1) * 0.25,
          (f - 1) * 0.12,
          0,
          -ang * 0.80,
          0.55,
          2.2,
          0.55
        );
      }
    }

    // 38 Airy wispy backlit foliage spray planes (ONLY 1 draw call!)
    const treeCardGeo = new THREE.PlaneGeometry(2.9, 3.0);
    const TREE_CARDS = 38;
    const treeAnchor = new THREE.Vector3(-110.8, 10.2, 32.8);
    const treeInst = new THREE.InstancedMesh(treeCardGeo, treeLeafMat, TREE_CARDS);
    // Anchor InstancedMesh strictly outdoors (NEVER at world origin 0,0,0 inside LG Promenade!)
    treeInst.position.copy(treeAnchor);
    treeInst.castShadow = false;
    treeInst.receiveShadow = false;
    const dummy = new THREE.Object3D();
    const tmpCol = new THREE.Color();

    for (let i = 0; i < TREE_CARDS; i++) {
      const ts = treeSpecs[i % treeSpecs.length];
      const localIdx = Math.floor(i / treeSpecs.length);
      const ringA = (localIdx / (TREE_CARDS / treeSpecs.length)) * Math.PI * 2 + rand() * 0.5;
      const rad = (0.18 + rand() * 0.80) * ts.spread;
      const tx = ts.x + Math.cos(ringA) * rad;
      const tz = Math.max(31.85, ts.z + Math.sin(ringA) * rad * 0.55);
      const ty = ts.topY - 1.45 + (1.0 - rad / (ts.spread * 1.15)) * 1.20 + (rand() - 0.5) * 0.85;

      dummy.position.set(tx - treeAnchor.x, ty - treeAnchor.y, tz - treeAnchor.z);
      dummy.rotation.set(
        (rand() - 0.5) * 0.26,
        (rand() - 0.5) * 1.25,
        (rand() - 0.5) * 0.34
      );
      const sc = 0.72 + rand() * 0.50;
      dummy.scale.set(sc, sc * (0.94 + rand() * 0.22), 1.0);
      dummy.updateMatrix();
      treeInst.setMatrixAt(i, dummy.matrix);

      // Soft atmospheric backlit olive-grey-green tones matching overcast Malaysian sky!
      const lum = 0.84 + rand() * 0.32;
      tmpCol.setRGB(lum * 0.90, lum * 0.96, lum * 0.88);
      treeInst.setColorAt(i, tmpCol);
    }
    treeInst.instanceMatrix.needsUpdate = true;
    if (treeInst.instanceColor) treeInst.instanceColor.needsUpdate = true;
    treeInst.computeBoundingBox();
    treeInst.computeBoundingSphere();
    heroRoot.add(treeInst);
  }

  // ==========================================================================
  // 7. LOWERED DRAPED TENSIONED WHITE VINYL BAZAAR CANOPIES
  //    - Left/center white marquee dropped cleanly to y<=6.82 so 100% of TOYS"R"US
  //      + dark vent recess + vertical cream/ochre pilasters are EXPOSED!
  //    - Smooth catenary-draped tensioned PVC vinyl w/ slender aluminum truss posts
  //    - Low rounded foreground pop-up peaks w/ royal-blue inner stall canopies
  //      strictly LEFT of OneCard totem (zero clipping on "Subsequent Hour"!)
  //    - Clean tall right white vinyl marquee + smooth matte dark-charcoal draped
  //      interior strictly BEHIND the OneCard totem (ZERO corrugated box clip!)
  // ==========================================================================
  {
    // Calibrated matte overcast white vinyl texture (albedo <= 0.78 -> NEVER blows out under sunlight/bloom!)
    const pvcCanvasTex = makeCanvasTex(512, 512, (g, w, h) => {
      const grad = g.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#c6cbd2');
      grad.addColorStop(0.5, '#b8bfc7');
      grad.addColorStop(1, '#aab2bc');
      g.fillStyle = grad;
      g.fillRect(0, 0, w, h);

      // Crisp heat-welded PVC marquee panel seams & natural tension folds
      g.strokeStyle = 'rgba(72, 84, 98, 0.30)';
      g.lineWidth = 3;
      for (let x = 64; x < w; x += 128) {
        g.beginPath();
        g.moveTo(x, 0);
        g.lineTo(x, h);
        g.stroke();
      }
      g.strokeStyle = 'rgba(235, 240, 246, 0.42)';
      g.lineWidth = 2;
      for (let x = 67; x < w; x += 128) {
        g.beginPath();
        g.moveTo(x, 0);
        g.lineTo(x, h);
        g.stroke();
      }
      // Subtle soft matte vinyl tension ripple shadows
      for (let i = 0; i < 6; i++) {
        const y0 = i * 90;
        const cg = g.createLinearGradient(0, y0, 0, y0 + 44);
        cg.addColorStop(0, 'rgba(65, 78, 94, 0.0)');
        cg.addColorStop(0.5, 'rgba(65, 78, 94, 0.14)');
        cg.addColorStop(1, 'rgba(65, 78, 94, 0.0)');
        g.fillStyle = cg;
        g.fillRect(0, y0, w, 44);
      }
    }, { repeatX: 2, repeatY: 2 });

    // ZERO emissive on upward-facing sunlit white vinyl -> crisp matte-white fabric folds, ZERO bloom blowout!
    const whiteCanopyMat = new THREE.MeshStandardMaterial({
      map: pvcCanvasTex,
      roughness: 0.84,
      metalness: 0.0,
      emissive: '#000000',
      emissiveIntensity: 0.0,
      side: THREE.DoubleSide
    });

    // Vertical valance skirt facing +Z (shadowed from -Z sun) gets subtle cool sky-bounce only
    const whiteValanceMat = new THREE.MeshStandardMaterial({
      map: pvcCanvasTex,
      roughness: 0.80,
      metalness: 0.02,
      emissive: '#343b44',
      emissiveIntensity: 0.22,
      side: THREE.DoubleSide
    });

    const canopyShadeMat = new THREE.MeshStandardMaterial({
      color: '#9b9890',
      roughness: 0.88,
      metalness: 0.0,
      emissive: '#1e1d1a',
      emissiveIntensity: 0.16,
      side: THREE.DoubleSide
    });

    // Smooth soft-draped matte dark charcoal-grey bazaar canvas curtain (NO harsh metal corrugations!)
    const darkCanvasTex = makeCanvasTex(512, 512, (g, w, h) => {
      const grad = g.createLinearGradient(0, 0, w * 0.4, h);
      grad.addColorStop(0, '#4a4d52');
      grad.addColorStop(0.45, '#3e4146');
      grad.addColorStop(1, '#313438');
      g.fillStyle = grad;
      g.fillRect(0, 0, w, h);

      // Gentle diagonal tensioned tarp folds matching the real photo's right tent shade wall!
      for (let i = 0; i < 5; i++) {
        const y0 = 60 + i * 95;
        const fg = g.createLinearGradient(0, y0, 0, y0 + 54);
        fg.addColorStop(0, 'rgba(255,255,255,0.0)');
        fg.addColorStop(0.42, 'rgba(255,255,255,0.045)');
        fg.addColorStop(0.70, 'rgba(0,0,0,0.10)');
        fg.addColorStop(1, 'rgba(0,0,0,0.0)');
        g.fillStyle = fg;
        g.fillRect(0, y0, w, 54);
      }
      // Subtle swept fabric tension crease
      g.strokeStyle = 'rgba(255, 255, 255, 0.06)';
      g.lineWidth = 10;
      g.beginPath();
      g.moveTo(w * 0.08, h * 0.28);
      g.quadraticCurveTo(w * 0.52, h * 0.54, w * 0.94, h * 0.36);
      g.stroke();
    });

    const darkCurtainMat = new THREE.MeshStandardMaterial({
      map: darkCanvasTex,
      roughness: 0.86,
      metalness: 0.03,
      emissive: '#17191c',
      emissiveIntensity: 0.18,
      side: THREE.DoubleSide
    });

    const shadedDeckMat = new THREE.MeshStandardMaterial({
      color: '#2d3136',
      roughness: 0.90,
      metalness: 0.04,
      emissive: '#0c0d10',
      emissiveIntensity: 0.10
    });

    const navyPopUpMat = new THREE.MeshStandardMaterial({
      color: '#223d82',
      roughness: 0.68,
      metalness: 0.04,
      emissive: '#0c1836',
      emissiveIntensity: 0.24,
      side: THREE.DoubleSide
    });

    const trussAlumMat = new THREE.MeshStandardMaterial({
      color: '#cfd6de',
      roughness: 0.34,
      metalness: 0.72,
      emissive: '#2c323a',
      emissiveIntensity: 0.22
    });

    // Subtle shaded exterior ground cover right on dropY+0.028 under the foreground tents
    // (eliminates any jarring bright grey plaza brick peeking through tiny gaps at screen bottom!)
    addMesh(new THREE.PlaneGeometry(34.0, 12.0), shadedDeckMat, -118.0, dropY + 0.028, 42.5, -Math.PI * 0.5);

    // 7A. LEFT & CENTER DRAPED WHITE VINYL BAZAAR MARQUEE (X = 0..61%, Y = 72..86%)
    //     Strictly <= y = 6.82 so 100% of TOYS"R"US + dark vent recess + carpark pilasters stay EXPOSED!
    const leftRoofW = 13.6;
    const leftRoofD = 5.0;
    const drapedGeo = new THREE.PlaneGeometry(leftRoofW, leftRoofD, 14, 6);
    drapedGeo.rotateX(-Math.PI * 0.5);
    const dPos = drapedGeo.attributes.position;
    for (let vi = 0; vi < dPos.count; vi++) {
      const vx = dPos.getX(vi);
      const vz = dPos.getZ(vi);
      // Gentle downward pitch toward front-right + realistic natural vinyl catenary sag between 4 roof bays!
      const bayPhase = ((vx + leftRoofW * 0.5) / (leftRoofW / 4)) * Math.PI;
      const catenarySag = -Math.abs(Math.sin(bayPhase)) * 0.07;
      const pitchY = -(vz / leftRoofD) * 0.26 - (vx / leftRoofW) * 0.18;
      dPos.setY(vi, pitchY + catenarySag);
    }
    drapedGeo.computeVertexNormals();
    addMesh(drapedGeo, whiteCanopyMat, -122.4, 6.72, 39.85);

    // Clean hanging tensioned front PVC valance skirt (y = 6.38..6.62 at z = 42.32) + crisp silver eave rail
    addMesh(new THREE.BoxGeometry(leftRoofW, 0.22, 0.05), whiteValanceMat, -122.4, 6.50, 42.32, 0, 0, -0.015);
    addMesh(new THREE.BoxGeometry(leftRoofW, 0.045, 0.06), trussAlumMat, -122.4, 6.62, 42.34, 0, 0, -0.015);
    // Slender galvanized steel support posts spaced cleanly beneath the canopy eave
    for (const px of [-126.2, -122.8, -119.4, -116.4]) {
      addMesh(new THREE.CylinderGeometry(0.036, 0.036, 1.15, 8), trussAlumMat, px, 6.08, 42.26);
    }
    // Deep dark shaded bazaar interior wall tucked strictly BELOW the draped white vinyl roof (top = 6.285m < 6.43m eave!)
    addMesh(new THREE.BoxGeometry(leftRoofW + 1.0, 1.05, 3.8), darkCurtainMat, -122.6, 5.76, 39.9);

    // Subtle taut thin stainless guy wire from right marquee corner down to lower-center stall post
    addJoinedTube(
      new THREE.Vector3(-116.50, 7.20, 42.26),
      new THREE.Vector3(-119.85, 6.05, 43.95),
      0.006,
      0.006,
      trussAlumMat,
      heroRoot,
      6
    );

    // Far-Left Foreground Galvanized Aluminum Truss Eave Corner (X = 0..13%, Y = 75..100%)
    const leftEaveG = new THREE.Group();
    leftEaveG.position.set(-122.9, 6.55, 43.35);
    leftEaveG.rotation.y = 0.34;
    heroRoot.add(leftEaveG);
    addMesh(new THREE.PlaneGeometry(4.2, 2.2), whiteCanopyMat, -1.2, 0.30, -0.75, -Math.PI * 0.5 + 0.22, 0, 0.14, 1, 1, 1, leftEaveG);
    addMesh(new THREE.BoxGeometry(3.8, 0.06, 0.07), trussAlumMat, -1.1, 0.02, 0.22, 0, 0, 0.14, 1, 1, 1, leftEaveG);
    addMesh(new THREE.BoxGeometry(3.8, 0.05, 0.05), trussAlumMat, -1.1, -0.18, 0.20, 0, 0, 0.14, 1, 1, 1, leftEaveG);
    for (let ti = 0; ti < 5; ti++) {
      addJoinedTube(
        new THREE.Vector3(-2.6 + ti * 0.65, -0.18 + ti * 0.09, 0.20),
        new THREE.Vector3(-2.3 + ti * 0.65, 0.02 + ti * 0.09, 0.21),
        0.018,
        0.018,
        trussAlumMat,
        leftEaveG,
        6
      );
    }
    addMesh(new THREE.CylinderGeometry(0.036, 0.036, 1.5, 8), trussAlumMat, 0.32, -0.68, 0.18, 0, 0, 0, 1, 1, 1, leftEaveG);
    addMesh(new THREE.PlaneGeometry(4.2, 1.4), darkCurtainMat, -1.1, -0.65, -0.18, 0, 0, 0, 1, 1, 1, leftEaveG);

    // 3 Low Properly-Pitched A-Frame Pop-Up Bazaar Tent Peaks along bottom edge (Y = 88..100%)
    // Pre-rotates geometry to horizontal XZ BEFORE applying Z slope -> true crisp A-frame gables (/ \), ZERO V-wings!
    function addSoftPopUpCanopy(cx, cy, cz, w, h, d, hasBlueInner = false) {
      const g = new THREE.Group();
      g.position.set(cx, cy, cz);
      heroRoot.add(g);

      const slopeLen = Math.hypot(w * 0.5, h);
      const slopeAng = Math.atan2(h, w * 0.5);
      for (const side of [-1, 1]) {
        const sGeo = new THREE.PlaneGeometry(slopeLen, d, 4, 2);
        sGeo.rotateX(-Math.PI * 0.5); // Bake horizontal orientation first so rotation.z pitches cleanly!
        const sp = sGeo.attributes.position;
        for (let vi = 0; vi < sp.count; vi++) {
          const u = sp.getX(vi) / slopeLen;
          sp.setY(vi, -Math.cos(u * Math.PI) * 0.03); // Subtle inward vinyl drape sag
        }
        sGeo.computeVertexNormals();
        // side=-1 (left slope): +slopeAng raises right (+X) toward center ridge (/)!
        // side=+1 (right slope): -slopeAng raises left (-X) toward center ridge (\)!
        addMesh(sGeo, whiteCanopyMat, side * w * 0.25, h * 0.5, 0, 0, 0, -side * slopeAng, 1, 1, 1, g);
      }
      // Clean rounded ridge cap seam along the A-frame peak
      addMesh(new THREE.CylinderGeometry(0.032, 0.032, d + 0.04, 8), whiteValanceMat, 0, h - 0.01, 0, Math.PI * 0.5, 0, 0, 1, 1, 1, g);
      // Shaded triangular inner gable alcove
      const triShape = new THREE.Shape();
      triShape.moveTo(-w * 0.48, 0);
      triShape.lineTo(w * 0.48, 0);
      triShape.lineTo(0, h * 0.94);
      triShape.closePath();
      addMesh(new THREE.ShapeGeometry(triShape), canopyShadeMat, 0, 0, d * 0.44, 0, 0, 0, 1, 1, 1, g);
      if (hasBlueInner) {
        // Tidy royal-blue pop-up inner canopy peak & awning panel matching real photo bottom-left!
        const blueTri = new THREE.Shape();
        blueTri.moveTo(-w * 0.38, -0.05);
        blueTri.lineTo(w * 0.38, -0.05);
        blueTri.lineTo(0, h * 0.72);
        blueTri.closePath();
        addMesh(new THREE.ShapeGeometry(blueTri), navyPopUpMat, 0, 0, d * 0.455, 0, 0, 0, 1, 1, 1, g);
        addMesh(new THREE.PlaneGeometry(w * 0.76, 0.46), navyPopUpMat, 0, -0.26, d * 0.46, 0, 0, 0, 1, 1, 1, g);
      }
      addMesh(new THREE.BoxGeometry(w * 0.96, 1.1, d * 0.78), darkCurtainMat, 0, -0.54, -0.08, 0, 0, 0, 1, 1, 1, g);
    }

    // Left foreground pop-up stall w/ tidy royal-blue inner peak (X = 4..18%, Y = 89..100%)
    addSoftPopUpCanopy(-121.65, 5.96, 44.05, 1.52, 0.52, 1.25, true);
    // Mid-left pop-up stall w/ tidy royal-blue inner peak strictly BEHIND light pole shaft (z=42.65 vs pole z=43.35!)
    addSoftPopUpCanopy(-120.55, 5.94, 42.65, 1.20, 0.48, 1.15, true);
    // Center-right crisp white A-frame pop-up peak strictly LEFT of totem & RIGHT of pole (X = 42..57%, Y = 88..100%)
    addSoftPopUpCanopy(-118.42, 5.94, 43.75, 1.72, 0.56, 1.50, false);

    // 7B. RIGHT TALL WHITE VINYL BAZAAR MARQUEE PAVILION (X = 60..100%, Y = 47..100%)
    //     Single clean seamless matte-white vinyl roof sloping up-right (covering far-right barrel-vault fascia
    //     sliver at sx=96..100%, sy=49..52%!) + smooth matte dark-charcoal shaded interior strictly BEHIND totem!
    const rightPavG = new THREE.Group();
    rightPavG.position.set(-116.55, 7.20, 41.35);
    rightPavG.rotation.y = 0.05;
    heroRoot.add(rightPavG);

    const rightRoofW = 12.8;
    const rightRoofD = 7.8;
    const rightRoofGeo = new THREE.PlaneGeometry(rightRoofW, rightRoofD, 12, 6);
    rightRoofGeo.rotateX(-Math.PI * 0.5);
    const rp = rightRoofGeo.attributes.position;
    for (let vi = 0; vi < rp.count; vi++) {
      const vx = rp.getX(vi);
      const vz = rp.getZ(vi);
      const u = Math.max(0, Math.min(1, (vx + rightRoofW * 0.5) / rightRoofW));
      const v = Math.max(0, Math.min(1, (vz + rightRoofD * 0.5) / rightRoofD));
      // Rises gracefully up-right to y=+3.55 along back-right ridge, cleanly hiding any distant fascia sliver!
      const ridgeH = Math.pow(u, 0.90) * 3.55;
      const frontDrop = v * (0.18 + u * 2.30);
      const sag = -Math.sin(u * Math.PI) * Math.sin(v * Math.PI) * 0.09;
      rp.setY(vi, 0.14 + ridgeH - frontDrop + sag);
    }
    rightRoofGeo.computeVertexNormals();
    addMesh(rightRoofGeo, whiteCanopyMat, rightRoofW * 0.5, 0.0, -rightRoofD * 0.5 + 0.95, 0, 0, 0, 1, 1, 1, rightPavG);

    // Crisp overhanging smooth white vinyl valance edge + silver trim rail along front eave
    addMesh(new THREE.BoxGeometry(rightRoofW, 0.28, 0.08), whiteValanceMat, rightRoofW * 0.5, 0.24, 0.96, 0, 0, 0.072, 1, 1, 1, rightPavG);
    addMesh(new THREE.BoxGeometry(rightRoofW, 0.045, 0.09), trussAlumMat, rightRoofW * 0.5, 0.39, 0.97, 0, 0, 0.072, 1, 1, 1, rightPavG);
    // Slender aluminum left corner marquee upright post
    addMesh(new THREE.CylinderGeometry(0.042, 0.042, 2.8, 8), trussAlumMat, 0.05, -1.15, 0.92, 0, 0, 0, 1, 1, 1, rightPavG);
    // Smooth matte dark-charcoal draped shaded interior wall tucked strictly BELOW the white vinyl marquee roof & BEHIND totem!
    addMesh(new THREE.BoxGeometry(rightRoofW, 2.8, 0.14), darkCurtainMat, rightRoofW * 0.5, -1.32, 0.88, 0, 0, 0.072, 1, 1, 1, rightPavG);
    addMesh(new THREE.BoxGeometry(0.14, 2.6, 5.2), darkCurtainMat, 0.02, -1.42, -1.65, 0, 0, 0, 1, 1, 1, rightPavG);
  }

  // ==========================================================================
  // 8. 100% UNOBSTRUCTED BOTTOM-RIGHT MAROON 'ONECARD PREFERRED PARKING' TOTEM
  //    with NAVY BLUE 'P' Square (ZERO clipping on 'G', '.00', or 'Subsequent Hour'!)
  //    Target NDC: X = 62..79%, Y = 71..100%
  // ==========================================================================
  {
    const totemTex = makeCanvasTex(512, 512, (g, _pw, _ph) => {
      const w = 1024;
      const h = 1024;
      g.save();
      g.scale(0.5, 0.5);
      // Deep rich Malaysian burgundy-maroon enamel (zero pale-pink washout!)
      const bg = g.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#851320');
      bg.addColorStop(0.55, '#730f1b');
      bg.addColorStop(1, '#5e0b15');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);

      function roundRectPath(x, y, rw, rh, r) {
        g.beginPath();
        g.moveTo(x + r, y);
        g.lineTo(x + rw - r, y);
        g.quadraticCurveTo(x + rw, y, x + rw, y + r);
        g.lineTo(x + rw, y + rh - r);
        g.quadraticCurveTo(x + rw, y + rh, x + rw - r, y + rh);
        g.lineTo(x + r, y + rh);
        g.quadraticCurveTo(x, y + rh, x, y + rh - r);
        g.lineTo(x, y + r);
        g.quadraticCurveTo(x, y, x + r, y);
        g.closePath();
      }

      // TOP-LEFT: Authentic NAVY BLUE 'P' square w/ crisp white rounded border
      const px = 76;
      const py = 54;
      const pw = 304;
      const ph = 326;
      roundRectPath(px, py, pw, ph, 26);
      const navyGrad = g.createLinearGradient(px, py, px, py + ph);
      navyGrad.addColorStop(0, '#163569');
      navyGrad.addColorStop(1, '#0e254c');
      g.fillStyle = navyGrad;
      g.fill();
      g.lineWidth = 10;
      g.strokeStyle = '#f1f5f9';
      g.stroke();

      g.fillStyle = '#ffffff';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '800 248px "Inter", "Segoe UI", Arial, sans-serif';
      fitFillText(g, 'P', px + pw * 0.5, py + ph * 0.53, pw * 0.80);

      // TOP-RIGHT: White rounded-border maroon box containing ONECARD / PREFERRED / PARKING
      const rx = 434;
      const ry = 54;
      const rw = 514;
      const rh = 326;
      roundRectPath(rx, ry, rw, rh, 26);
      g.fillStyle = 'rgba(98, 12, 22, 0.52)';
      g.fill();
      g.lineWidth = 9;
      g.strokeStyle = '#f1f5f9';
      g.stroke();

      g.fillStyle = '#ffffff';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '700 78px "Inter", "Segoe UI", Arial, sans-serif';
      fitFillText(g, 'ONECARD', rx + rw * 0.5, ry + 78, rw * 0.84);
      g.font = '700 70px "Inter", "Segoe UI", Arial, sans-serif';
      fitFillText(g, 'PREFERRED', rx + rw * 0.5, ry + 166, rw * 0.84);
      g.font = '800 92px "Inter", "Segoe UI", Arial, sans-serif';
      fitFillText(g, 'PARKING', rx + rw * 0.5, ry + 258, rw * 0.84);

      // Horizontal white divider line
      g.fillStyle = 'rgba(255, 255, 255, 0.82)';
      g.fillRect(76, 434, w - 152, 5);

      // Crisp Rate Table cleanly framed at sy = 90% & 95% (well above sy = 100% bottom edge!)
      const rows = [
        ['First 4 Hours', 'RM 4.00', 555],
        ['Subsequent Hour', 'RM 2.00', 675]
      ];
      for (const [label, price, ryPos] of rows) {
        g.textAlign = 'left';
        g.font = '600 56px "Inter", "Segoe UI", Arial, sans-serif';
        g.fillStyle = '#ffffff';
        fitFillText(g, label, 76, ryPos, w * 0.52);

        g.textAlign = 'right';
        g.font = '700 60px "Inter", "Segoe UI", Arial, sans-serif';
        g.fillStyle = '#ffffff';
        fitFillText(g, price, w - 76, ryPos, w * 0.30);
      }

      // Subtle top metallic bevel sheen & diagonal outdoor enamel reflection
      g.fillStyle = 'rgba(255, 255, 255, 0.24)';
      g.fillRect(0, 0, w, 10);
      const enamelSheen = g.createLinearGradient(0, 0, w * 0.75, h * 0.65);
      enamelSheen.addColorStop(0, 'rgba(255, 255, 255, 0.08)');
      enamelSheen.addColorStop(0.42, 'rgba(255, 255, 255, 0.0)');
      enamelSheen.addColorStop(1, 'rgba(0, 0, 0, 0.08)');
      g.fillStyle = enamelSheen;
      g.fillRect(0, 10, w, h - 10);
      g.restore();
    }, { isSignage: true });

    const totemFaceMat = new THREE.MeshStandardMaterial({
      map: totemTex,
      emissive: '#ffffff',
      emissiveMap: totemTex,
      emissiveIntensity: 0.22,
      roughness: 0.36,
      metalness: 0.08
    });

    const totemBodyMat = new THREE.MeshStandardMaterial({
      color: '#6b0e19',
      roughness: 0.42,
      metalness: 0.20,
      emissive: '#220408',
      emissiveIntensity: 0.16
    });

    const totemTrimMat = new THREE.MeshStandardMaterial({
      color: '#d8dde3',
      roughness: 0.32,
      metalness: 0.66,
      emissive: '#30363e',
      emissiveIntensity: 0.18
    });

    // Placed cleanly at z=44.15 (in front of ground intersection z=43.66!), grounded solidly on y=5.82
    // so the maroon cabinet fills sy = 71% cleanly PAST sy = 100% (103.6..107.9%) with ZERO floor cutoff!
    const totemG = new THREE.Group();
    totemG.position.set(-116.38, 6.60, 44.15);
    totemG.rotation.y = -0.045;
    heroRoot.add(totemG);

    const tw = 1.52;
    const th = 1.56; // top = 7.38m (Y=71%); bottom = 5.82m (grounded on deck, projects to Y=104..108%!)
    const td = 0.18;
    addMesh(new THREE.BoxGeometry(tw, th, td), totemBodyMat, 0, 0, 0, 0, 0, 0, 1, 1, 1, totemG);
    addMesh(new THREE.BoxGeometry(0.038, th + 0.02, td + 0.02), totemTrimMat, -tw * 0.5 - 0.014, 0, 0, 0, 0, 0, 1, 1, 1, totemG);
    addMesh(new THREE.BoxGeometry(0.038, th + 0.02, td + 0.02), totemTrimMat, tw * 0.5 + 0.014, 0, 0, 0, 0, 0, 1, 1, 1, totemG);
    addMesh(new THREE.BoxGeometry(tw + 0.06, 0.036, td + 0.02), totemTrimMat, 0, th * 0.5 + 0.01, 0, 0, 0, 0, 1, 1, 1, totemG);
    addMesh(new THREE.PlaneGeometry(tw - 0.02, th - 0.02), totemFaceMat, 0, 0, td * 0.5 + 0.008, 0, 0, 0, 1, 1, 1, totemG);
  }

  // ==========================================================================
  // 9. MECHANICALLY JOINED FOREGROUND-LEFT GALVANIZED TWIN-ARM LIGHT POLE
  //    - Stands IN FRONT of main bazaar roof (z=43.35) so tapered steel shaft runs
  //      100% UNBROKEN all the way down to bottom viewport edge (sy = 100%)!
  //    - Quaternion-joined twin upward-sweeping arms & angled lower bracing struts
  //      connecting directly into the sculpted cobra-head LED luminaire spigots!
  // ==========================================================================
  {
    const galvTex = makeCanvasTex(256, 512, (g, w, h) => {
      const gr = g.createLinearGradient(0, 0, w, 0);
      gr.addColorStop(0, '#5a6066');
      gr.addColorStop(0.32, '#8b9299');
      gr.addColorStop(0.55, '#9ea5ac');
      gr.addColorStop(0.85, '#686f76');
      gr.addColorStop(1, '#52585e');
      g.fillStyle = gr;
      g.fillRect(0, 0, w, h);

      for (let i = 0; i < 650; i++) {
        const px = (i * 89) % w;
        const py = (i * 197) % h;
        g.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(20,25,30,0.06)';
        g.fillRect(px, py, 5, 14);
      }
    });

    const galvPoleMat = new THREE.MeshStandardMaterial({
      map: galvTex,
      roughness: 0.44,
      metalness: 0.64,
      emissive: '#282d33',
      emissiveIntensity: 0.24
    });

    const luminaireBodyMat = new THREE.MeshStandardMaterial({
      color: '#adb5bd',
      roughness: 0.36,
      metalness: 0.62,
      emissive: '#343a40',
      emissiveIntensity: 0.24
    });

    const luminaireLensMat = new THREE.MeshStandardMaterial({
      color: '#f1f5f9',
      emissive: '#e2eef8',
      emissiveIntensity: 0.46,
      roughness: 0.22
    });

    const poleG = new THREE.Group();
    // Placed cleanly IN FRONT of the white canopy front eave (z=42.32) at z=43.35!
    poleG.position.set(-120.15, 0, 43.35);
    heroRoot.add(poleG);

    // Thicker tapered galvanized steel shaft extending cleanly from y=4.60 (past sy=100%!) up to y=8.48!
    const shaftBot = 4.60;
    const shaftTop = 8.48;
    const shaftH = shaftTop - shaftBot;
    addMesh(new THREE.CylinderGeometry(0.056, 0.098, shaftH, 14), galvPoleMat, 0, shaftBot + shaftH * 0.5, 0, 0, 0, 0, 1, 1, 1, poleG);
    // Subtle recessed electrical inspection hatch plate on lower shaft
    addMesh(new THREE.BoxGeometry(0.08, 0.36, 0.02), ladderSteelDarkMat, 0, dropY + 0.92, 0.082, 0, 0, 0, 1, 1, 1, poleG);

    // Grounded contact AO shadow disc at deck grade
    addMesh(new THREE.PlaneGeometry(0.75, 0.75), radialAoMat, 0, dropY + 0.032, 0, -Math.PI * 0.5, 0, 0, 1, 1, 1, poleG);

    // Cast-aluminum top mounting collar sleeve & clamped cap rings
    addMesh(new THREE.CylinderGeometry(0.076, 0.080, 0.26, 12), luminaireBodyMat, 0, shaftTop - 0.08, 0, 0, 0, 0, 1, 1, 1, poleG);
    addMesh(new THREE.CylinderGeometry(0.094, 0.094, 0.042, 12), darkCharcoalSteelMat, 0, shaftTop + 0.04, 0, 0, 0, 0, 1, 1, 1, poleG);
    addMesh(new THREE.CylinderGeometry(0.072, 0.076, 0.06, 12), luminaireBodyMat, 0, shaftTop + 0.08, 0, 0, 0, 0, 1, 1, 1, poleG);

    // Quaternion-connected twin bracket arms + lower angled bracing struts + solidly joined LED cobra-head luminaires!
    const headG = new THREE.Group();
    headG.position.set(0, shaftTop - 0.04, 0);
    poleG.add(headG);

    const armSpecs = [
      {
        side: -1,
        root: new THREE.Vector3(-0.04, 0.0, 0.0),
        tip: new THREE.Vector3(-0.84, 0.28, 0.12),
        braceRoot: new THREE.Vector3(-0.04, -0.18, 0.0),
        braceMid: new THREE.Vector3(-0.46, 0.14, 0.065)
      },
      {
        side: 1,
        root: new THREE.Vector3(0.04, 0.0, 0.0),
        tip: new THREE.Vector3(0.80, 0.22, -0.10),
        braceRoot: new THREE.Vector3(0.04, -0.18, 0.0),
        braceMid: new THREE.Vector3(0.44, 0.11, -0.055)
      }
    ];

    for (const arm of armSpecs) {
      // Primary upward-sweeping galvanized arm tube (exact root -> tip join!)
      addJoinedTube(arm.root, arm.tip, 0.026, 0.034, galvPoleMat, headG, 10);
      // Lower diagonal bracing strut joining cleanly from collar into underside of primary arm!
      addJoinedTube(arm.braceRoot, arm.braceMid, 0.015, 0.018, galvPoleMat, headG, 8);

      // Sculpted aerodynamic cobra-head LED luminaire anchored directly onto arm.tip!
      const armDir = arm.tip.clone().sub(arm.root).normalize();
      const lumG = new THREE.Group();
      lumG.position.copy(arm.tip);
      // Orient local +X axis along armDir (pointing outward from pole collar along arm!)
      const yaw = Math.atan2(-armDir.z, armDir.x);
      const pitch = Math.asin(THREE.MathUtils.clamp(armDir.y, -0.9, 0.9));
      lumG.rotation.order = 'YXZ';
      lumG.rotation.y = yaw;
      lumG.rotation.z = pitch * 0.72;
      headG.add(lumG);

      // Mounting spigot collar clamping cleanly over the arm tip (centered at local x=0!)
      addMesh(new THREE.BoxGeometry(0.20, 0.068, 0.12), darkCharcoalSteelMat, 0.02, 0.0, 0.0, 0, 0, 0, 1, 1, 1, lumG);
      // Aerodynamic die-cast silver-grey cobra-head LED body extending outward from spigot
      addMesh(new THREE.BoxGeometry(0.46, 0.074, 0.22), luminaireBodyMat, 0.28, 0.012, 0.0, 0, 0, 0, 1, 1, 1, lumG);
      // Upper dark cooling fin shroud
      addMesh(new THREE.BoxGeometry(0.36, 0.028, 0.18), darkCharcoalSteelMat, 0.30, 0.052, 0.0, 0, 0, 0, 1, 1, 1, lumG);
      // Bright frosted underside LED optical diffuser lens
      addMesh(new THREE.BoxGeometry(0.38, 0.024, 0.17), luminaireLensMat, 0.30, -0.022, 0.0, 0, 0, 0, 1, 1, 1, lumG);
    }
  }

  // Batch all static exterior tower/ladder/canopy/carpark/pole meshes inside heroRoot
  // into compact indexed Vertex-PBR + interned-texture chunks (drops 212 DC -> ~18-24 DC while
  // keeping heroRoot immune to F3/F4 indoor floor culling & skyVistaMat ShaderMaterial untouched!)
  batchMovingSubtree(heroRoot);

  function update(_dt, elapsed) {
    if (skyVistaMat && skyVistaMat.uniforms && skyVistaMat.uniforms.uTime) {
      skyVistaMat.uniforms.uTime.value = elapsed || 0;
    }
  }

  return { group, update };
}
