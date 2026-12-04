// ============================================================================
// TRIPLE-A HERO SCENE MODULE: POV-02
// Exterior / Drop-off — Old Wing Main Drop-off & Golden-Ochre Anchor Tower
// Locked Camera: { floor: 1 (GF, y=6), x: -118.5, z: 48.0, yaw: -0.08, pitch: 0.2 }
//
// Craft Highlights:
// - Seamless world-ray cloudy Malaysian afternoon sky vista mask (+Z exterior only)
// - Smooth beveled golden-ochre stucco corner tower w/ angled left cheek, crisp
//   bright-yellow horizontal crown band, 3D gold-yellow disc w/ extruded red '1',
//   and freestanding red cursive 'Utama' channel letters below
// - Protruding 3D brushed light-grey steel ladder frame w/ standoff brackets & cast
//   drop shadow holding all 4 exact anchor tenant lightboxes:
//     (1) Deep plum-magenta 'ÆON' (clean iconic wordmark, zero subtitle)
//     (2) Single-line bold serif 'Harvey Norman' w/ crimson-red brush swoosh
//     (3) 'UNIQLO' twin red squares (LEFT 'ユニ/クロ' vector-drawn, RIGHT 'UNI/QLO')
//     (4) Chunky rounded multi-color 'TOYS "Я" US' w/ solid blue 5-point star behind Я
// - Multi-storey carpark facade: exposed corrugated steel roof, corner catwalk w/
//   3 angled floodlights, open dark carpark slot w/ ceiling tubes, stepped ochre/yellow
//   parapet, vertical cream/ochre pilasters & dense organic dark-green cascading ivy
// - Fine-leaf tropical tree silhouettes (backlit feathery alpha-cutout sprays) against sky
// - Full-width foreground white PVC bazaar canopies (left aluminum truss frame, taut
//   diagonal guy wires, front stall gables, tall right marquee w/ dark shaded interior)
// - Tight bottom-right maroon 'ONECARD PREFERRED PARKING' totem w/ NAVY BLUE 'P' square
// - Thicker tapered foreground-left galvanized twin-arm light pole w/ angled struts & LEDs
// ============================================================================

export function build(ctx) {
  const { THREE, group, FLOORS } = ctx;
  const gfY = Array.isArray(FLOORS) && FLOORS[1] ? FLOORS[1].y : 6.0;
  const dropY = gfY - 0.15; // 5.85m exterior drop-off deck grade

  // Keep exterior POV-02 hero strictly immune to F3/F4 indoor floor-culling
  // (index.js preserves noMerge subtrees in animatedGroups visible on GF!)
  const heroRoot = new THREE.Group();
  heroRoot.name = 'POV02_OldWingDropoffHero';
  heroRoot.userData.noMerge = true;
  group.add(heroRoot);

  // ==========================================================================
  // HELPER: High-Res Procedural Canvas2D Texture (always willReadFrequently!)
  // ==========================================================================
  function makeCanvasTex(w, h, drawFn, { repeatX = 1, repeatY = 1, alpha = false } = {}) {
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const g = canvas.getContext('2d', { willReadFrequently: true });
    if (alpha) g.clearRect(0, 0, w, h);
    drawFn(g, w, h);
    const tex = new THREE.CanvasTexture(canvas);
    if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 2;
    if (repeatX !== 1 || repeatY !== 1) {
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(repeatX, repeatY);
    }
    tex.needsUpdate = true;
    return tex;
  }

  function addMesh(geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1, parent = heroRoot) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (rx || ry || rz) m.rotation.set(rx, ry, rz);
    if (sx !== 1 || sy !== 1 || sz !== 1) m.scale.set(sx, sy, sz);
    m.castShadow = false;
    m.receiveShadow = false;
    parent.add(m);
    return m;
  }

  // Deterministic pseudo-random helper for organic botanical placement
  let _seed = 199502;
  function rand() {
    _seed = (_seed * 1664525 + 1013904223) >>> 0;
    return _seed / 4294967296;
  }

  // ==========================================================================
  // 1. SEAMLESS WORLD-RAY CLOUDY MALAYSIAN AFTERNOON SKY VISTA MASK (z = 27.15)
  //    Strictly FrontSide (+Z exterior facing ONLY — invisible from mall interior!)
  //    Samples view direction normalize(vWorldPos - cameraPosition) to blend
  //    seamlessly with skyDome & open ~45% upper-right + upper-left sky!
  // ==========================================================================
  const skyVistaMat = new THREE.ShaderMaterial({
    side: THREE.FrontSide,
    depthWrite: true,
    depthTest: true,
    toneMapped: true,
    uniforms: {
      uTime: { value: 0 },
      uZenithColor: { value: new THREE.Color('#8dbbe6') },
      uHorizonColor: { value: new THREE.Color('#ddebf8') }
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
        for (int i = 0; i < 4; i++) {
          v += a * noise2D(p);
          p = rot * p * 2.04 + vec2(17.1, 31.7);
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 dir = normalize(vWorldPos - cameraPosition);
        float elev = clamp(dir.y, 0.0, 1.0);

        // Bright pale-azure Malaysian afternoon sky gradient
        vec3 skyCol = mix(uHorizonColor, uZenithColor, pow(elev, 0.62));

        // Layered billowing sunlit cumulus clouds matching Petaling Jaya afternoon
        vec2 cloudUV = dir.xz / (elev + 0.24) * 1.12 + vec2(uTime * 0.004, -uTime * 0.002);
        float c1 = fbm(cloudUV * 1.18 + vec2(2.4, -1.3));
        float c2 = fbm(cloudUV * 2.55 - vec2(4.2, 2.8));
        float bank = fbm(cloudUV * 0.62 + vec2(0.9, 3.1));
        float density = c1 * 0.52 + c2 * 0.26 + bank * 0.22;

        // Emphasize dramatic white cloud mass drifting across upper-right sky
        float rightBillow = smoothstep(-0.12, 0.52, dir.x) * smoothstep(0.04, 0.36, elev) * 0.14;
        float cloudMask = smoothstep(0.36, 0.72, density + rightBillow) * smoothstep(0.005, 0.14, elev);

        vec3 cloudShadow = vec3(0.66, 0.71, 0.77);
        vec3 cloudLit = vec3(0.86, 0.88, 0.90);
        float litFactor = clamp(0.46 + (c1 - 0.44) * 0.72 + elev * 0.24, 0.0, 1.0);
        vec3 cloudCol = mix(cloudShadow, cloudLit, litFactor);

        vec3 col = mix(skyCol, cloudCol, cloudMask * 0.90);
        // Keep strictly below selective bloom threshold (0.92)
        col = min(col, vec3(0.88));

        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  });

  // Right sky vista behind corner tower & tropical trees (z = 28.30 clears ArchAtriumShell slabs at z<=28.0!)
  addMesh(new THREE.PlaneGeometry(42.0, 27.0), skyVistaMat, -95.0, 21.5, 28.30);
  // Upper-left sky vista above carpark steel roof (z = 28.30 clears all 1UE/Old Wing interior slabs!)
  addMesh(new THREE.PlaneGeometry(34.0, 16.5), skyVistaMat, -137.0, 26.45, 28.30);

  // ==========================================================================
  // 2. SHARED CALIBRATED EXTERIOR PBR MATERIALS & STUCCO TEXTURES
  //    (Tuned for South-facing +Z walls under ACES Filmic 0.96 & sun at -Z!)
  // ==========================================================================
  const ochreStuccoTex = makeCanvasTex(512, 512, (g, w, h) => {
    const grad = g.createLinearGradient(0, 0, w * 0.4, h);
    grad.addColorStop(0, '#c2904e');
    grad.addColorStop(0.55, '#b68344');
    grad.addColorStop(1, '#a47338');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);

    // Subtle smooth architectural stucco plaster grain
    for (let i = 0; i < 4200; i++) {
      const px = (i * 173 + (i % 19) * 31) % w;
      const py = (i * 257 + (i % 23) * 17) % h;
      g.fillStyle = i % 2 === 0 ? 'rgba(255,244,218,0.038)' : 'rgba(65,38,14,0.042)';
      g.fillRect(px, py, 2 + (i % 3), 2 + ((i >> 2) % 3));
    }

    // Ultra-fine smooth architectural precast score seams (NOT chunky wooden planks!)
    g.strokeStyle = 'rgba(72, 46, 18, 0.14)';
    g.lineWidth = 1.5;
    for (let y = 64; y < h; y += 64) {
      g.beginPath();
      g.moveTo(0, y);
      g.lineTo(w, y);
      g.stroke();
    }
    g.strokeStyle = 'rgba(255, 238, 198, 0.08)';
    g.lineWidth = 1;
    for (let y = 66; y < h; y += 64) {
      g.beginPath();
      g.moveTo(0, y);
      g.lineTo(w, y);
      g.stroke();
    }
  }, { repeatX: 2, repeatY: 4 });

  const ochreFrontMat = new THREE.MeshStandardMaterial({
    map: ochreStuccoTex,
    roughness: 0.74,
    metalness: 0.03,
    emissive: '#3e2c14',
    emissiveIntensity: 0.30
  });

  // Slightly deeper sunlit-shade ochre for the receding angled left tower cheek
  const ochreCheekMat = new THREE.MeshStandardMaterial({
    map: ochreStuccoTex,
    color: '#d9ccb8',
    roughness: 0.78,
    metalness: 0.03,
    emissive: '#281c0c',
    emissiveIntensity: 0.22
  });

  // Crisp bright-yellow horizontal crown & fascia accent band
  const brightYellowBandMat = new THREE.MeshStandardMaterial({
    color: '#ebd048',
    roughness: 0.56,
    metalness: 0.05,
    emissive: '#59460e',
    emissiveIntensity: 0.34
  });

  // Warm cream architectural trim / pilaster stone
  const creamPilasterMat = new THREE.MeshStandardMaterial({
    color: '#efe0b4',
    roughness: 0.66,
    metalness: 0.03,
    emissive: '#473c24',
    emissiveIntensity: 0.28
  });

  // Subtle architectural reveal / coping shadow trim
  const ochreTrimDarkMat = new THREE.MeshStandardMaterial({
    color: '#6e4c23',
    roughness: 0.80,
    metalness: 0.05,
    emissive: '#1e1408',
    emissiveIntensity: 0.16
  });

  // Brushed light-grey structural steel for the 3D ladder sign frame
  const brushedLightSteelMat = new THREE.MeshStandardMaterial({
    color: '#dde3e9',
    roughness: 0.34,
    metalness: 0.66,
    emissive: '#444c56',
    emissiveIntensity: 0.28
  });

  // Deeper steel shadow flange / bracket steel
  const ladderSteelDarkMat = new THREE.MeshStandardMaterial({
    color: '#8f98a2',
    roughness: 0.42,
    metalness: 0.72,
    emissive: '#1d2228',
    emissiveIntensity: 0.18
  });

  const darkCharcoalSteelMat = new THREE.MeshStandardMaterial({
    color: '#232830',
    roughness: 0.54,
    metalness: 0.52,
    emissive: '#0c0f14',
    emissiveIntensity: 0.10
  });

  const carparkVoidMat = new THREE.MeshStandardMaterial({
    color: '#15181e',
    roughness: 0.92,
    metalness: 0.05
  });

  // Selective-bloom-ready fluorescent strip inside recessed dark carpark slots
  const carparkTubeMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#fff6e0',
    emissiveIntensity: 1.35,
    roughness: 0.20
  });

  // Soft dark architectural drop-shadow material (grounded AO behind ladder frame, emblem & ivy)
  const softShadowTex = makeCanvasTex(256, 256, (g, w, h) => {
    const gr = g.createRadialGradient(w * 0.5, h * 0.5, 14, w * 0.5, h * 0.5, w * 0.5);
    gr.addColorStop(0, 'rgba(20, 14, 8, 0.58)');
    gr.addColorStop(0.65, 'rgba(20, 14, 8, 0.28)');
    gr.addColorStop(1, 'rgba(20, 14, 8, 0.0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
  }, { alpha: true });

  const rectShadowTex = makeCanvasTex(256, 256, (g, w, h) => {
    g.fillStyle = 'rgba(22, 14, 6, 0.44)';
    g.fillRect(18, 18, w - 36, h - 36);
    const fadeTop = g.createLinearGradient(0, 0, 0, 26);
    fadeTop.addColorStop(0, 'rgba(22,14,6,0)');
    fadeTop.addColorStop(1, 'rgba(22,14,6,0.44)');
    g.fillStyle = fadeTop;
    g.fillRect(18, 0, w - 36, 26);
  }, { alpha: true });

  const castShadowMat = new THREE.MeshBasicMaterial({
    map: rectShadowTex,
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
  //    Target NDC: Tower X=26..54%, Y=0..76%; Disc Y=1.5..8.5%; Utama Y=9..12%
  // ==========================================================================
  {
    const towerFrontZ = 31.5;
    const towerCenterX = -118.8;
    const towerW = 6.6; // x: -122.1 .. -115.5
    const towerH = 18.6; // y: 5.85 .. 24.45
    const towerMidY = dropY + towerH * 0.5;

    // Main front tower mass (smooth beveled stucco!)
    addMesh(new THREE.BoxGeometry(towerW, towerH, 4.2), ochreFrontMat, towerCenterX, towerMidY, towerFrontZ - 2.1);

    // Subtle 45-degree beveled vertical architectural corner chamfers (left & right front edges)
    const chamferGeo = new THREE.BoxGeometry(0.28, towerH + 0.04, 0.28);
    addMesh(chamferGeo, ochreCheekMat, -122.08, towerMidY, towerFrontZ - 0.08, 0, Math.PI * 0.25, 0);
    addMesh(chamferGeo, ochreFrontMat, -115.52, towerMidY, towerFrontZ - 0.08, 0, Math.PI * 0.25, 0);

    // Subtle crown coping cap lip at very top edge
    addMesh(new THREE.BoxGeometry(towerW + 0.24, 0.26, 4.42), ochreTrimDarkMat, towerCenterX, dropY + towerH + 0.08, towerFrontZ - 2.1);

    // Receding angled West/Left tower cheek (X: 26..38.5%, giving authentic 3D corner volume!)
    const cheekLen = 5.3;
    const cheekYaw = 0.42; // angles cleanly back-left from (-122.1, 31.5) to (-126.9, 29.3)
    const cheekG = new THREE.Group();
    cheekG.position.set(-122.1, 0, towerFrontZ);
    cheekG.rotation.y = cheekYaw;
    heroRoot.add(cheekG);

    addMesh(new THREE.BoxGeometry(cheekLen, towerH - 0.15, 2.8), ochreCheekMat, -cheekLen * 0.5, towerMidY - 0.08, -1.42, 0, 0, 0, 1, 1, 1, cheekG);
    // Crisp bright-yellow horizontal crown band wrapping cleanly onto the angled cheek!
    addMesh(new THREE.BoxGeometry(cheekLen + 0.08, 0.88, 0.14), brightYellowBandMat, -cheekLen * 0.5, 19.18, 0.02, 0, 0, 0, 1, 1, 1, cheekG);
    addMesh(new THREE.BoxGeometry(cheekLen + 0.08, 0.06, 0.16), ochreTrimDarkMat, -cheekLen * 0.5, 19.65, 0.03, 0, 0, 0, 1, 1, 1, cheekG);
    addMesh(new THREE.BoxGeometry(cheekLen + 0.08, 0.06, 0.16), ochreTrimDarkMat, -cheekLen * 0.5, 18.71, 0.03, 0, 0, 0, 1, 1, 1, cheekG);

    // Crisp bright-yellow horizontal crown band across the main front face (y = 18.74..19.62 -> Y = 12.8..16.2%)
    addMesh(new THREE.BoxGeometry(towerW + 0.14, 0.88, 0.14), brightYellowBandMat, towerCenterX, 19.18, towerFrontZ + 0.03);
    addMesh(new THREE.BoxGeometry(towerW + 0.16, 0.06, 0.16), ochreTrimDarkMat, towerCenterX, 19.65, towerFrontZ + 0.04);
    addMesh(new THREE.BoxGeometry(towerW + 0.16, 0.06, 0.16), ochreTrimDarkMat, towerCenterX, 18.71, towerFrontZ + 0.04);

    // Lower stepped ochre transition shoulder connecting the tower left cheek into the carpark
    addMesh(new THREE.BoxGeometry(4.8, 10.2, 3.3), ochreCheekMat, -124.2, dropY + 5.1, 29.35);
    addMesh(new THREE.BoxGeometry(4.9, 0.68, 3.44), brightYellowBandMat, -124.2, 15.15, 29.4);
    addMesh(new THREE.BoxGeometry(4.9, 0.24, 3.48), ochreTrimDarkMat, -124.2, 15.65, 29.42);
    // Small recessed dark architectural window/vent slot right under the shoulder eaves
    addMesh(new THREE.BoxGeometry(2.6, 0.95, 0.45), carparkVoidMat, -124.9, 13.7, 30.82);

    // ------------------------------------------------------------------------
    // TOP EMBLEM: 3D Gold-Yellow Circular Disc w/ Bold Red '1'
    //             + Freestanding Red Cursive 'Utama' Channel Letters Below
    // ------------------------------------------------------------------------
    const discY = 21.65;
    const discR = 1.00;
    const goldDiscRimMat = new THREE.MeshStandardMaterial({
      color: '#dfc040',
      roughness: 0.30,
      metalness: 0.42,
      emissive: '#54410d',
      emissiveIntensity: 0.30
    });

    const goldFaceTex = makeCanvasTex(512, 512, (g, w, h) => {
      // Rich luminous satin yellow-gold circular disc (NOT crimson!)
      const rg = g.createRadialGradient(w * 0.42, h * 0.36, 18, w * 0.5, h * 0.5, w * 0.5);
      rg.addColorStop(0, '#f8e06c');
      rg.addColorStop(0.68, '#e8c43c');
      rg.addColorStop(1, '#c9a126');
      g.fillStyle = rg;
      g.beginPath();
      g.arc(w * 0.5, h * 0.5, w * 0.49, 0, Math.PI * 2);
      g.fill();

      // Subtle beveled gold rim highlight
      g.strokeStyle = 'rgba(130, 88, 12, 0.55)';
      g.lineWidth = 10;
      g.beginPath();
      g.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
      g.stroke();

      // Bold iconic crimson-red '1' centered inside the gold disc
      g.save();
      g.fillStyle = 'rgba(80, 12, 14, 0.34)';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '900 390px Georgia, "Times New Roman", serif';
      g.fillText('1', w * 0.5 + 8, h * 0.54 + 10);

      const redGrad = g.createLinearGradient(0, 80, 0, 440);
      redGrad.addColorStop(0, '#cf242b');
      redGrad.addColorStop(0.55, '#b11920');
      redGrad.addColorStop(1, '#8c1218');
      g.fillStyle = redGrad;
      g.fillText('1', w * 0.5, h * 0.54);
      g.restore();
    }, { alpha: true });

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

    // Subtle cast drop shadow behind the gold disc on the ochre wall
    addMesh(new THREE.PlaneGeometry(discR * 2.55, discR * 2.55), radialAoMat, towerCenterX - 0.10, discY - 0.12, towerFrontZ + 0.02);
    // 3D cylindrical extruded gold-yellow disc
    addMesh(new THREE.CylinderGeometry(discR, discR * 1.03, 0.24, 32), goldDiscRimMat, towerCenterX, discY, towerFrontZ + 0.12, Math.PI * 0.5, 0, 0);
    // Crisp high-res gold disc face with red '1'
    addMesh(new THREE.PlaneGeometry(discR * 2.0, discR * 2.0), goldFaceMat, towerCenterX, discY, towerFrontZ + 0.255);
    // Subtle extruded 3D red '1' relief stem standing proud of the disc face
    addMesh(new THREE.BoxGeometry(0.32, 1.32, 0.07), redChannelMat, towerCenterX + 0.02, discY - 0.02, towerFrontZ + 0.285);
    addMesh(new THREE.BoxGeometry(0.74, 0.17, 0.07), redChannelMat, towerCenterX + 0.02, discY - 0.60, towerFrontZ + 0.285);

    // Freestanding Red Cursive 'Utama' Channel Letters mounted directly below the gold disc!
    const utamaTex = makeCanvasTex(512, 192, (g, w, h) => {
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      // Soft dark wall drop shadow
      g.fillStyle = 'rgba(46, 20, 8, 0.48)';
      g.font = 'italic 700 124px "Brush Script MT", "Segoe Script", Georgia, serif';
      g.fillText('Utama', w * 0.5 + 8, h * 0.54 + 10);

      // Deep 3D bevel extrusion stroke
      g.lineWidth = 10;
      g.lineJoin = 'round';
      g.strokeStyle = '#6f0f15';
      g.strokeText('Utama', w * 0.5 + 3, h * 0.54 + 4);

      // Vibrant crimson-red channel letter face
      const rg = g.createLinearGradient(0, 36, 0, 152);
      rg.addColorStop(0, '#d9272e');
      rg.addColorStop(0.6, '#b51a22');
      rg.addColorStop(1, '#8c1218');
      g.fillStyle = rg;
      g.fillText('Utama', w * 0.5, h * 0.54);

      // Subtle glossy upper edge highlight
      g.lineWidth = 2.5;
      g.strokeStyle = 'rgba(255, 195, 195, 0.42)';
      g.strokeText('Utama', w * 0.5 - 1, h * 0.54 - 2);
    }, { alpha: true });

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
    addMesh(new THREE.PlaneGeometry(2.85, 1.06), utamaMat, towerCenterX, 20.16, towerFrontZ + 0.24);
  }

  // ==========================================================================
  // 4. PROTRUDING 3D BRUSHED LIGHT-GREY STEEL LADDER FRAME + 4 EXACT LIGHTBOXES
  //    (1) Deep plum 'ÆON'  (2) Single-line serif 'Harvey Norman' w/ red swoosh
  //    (3) 'UNIQLO' (LEFT ユニ/クロ, RIGHT UNI/QLO)  (4) Chunky 'TOYS "Я" US'
  //    Target NDC: X = 38..54.5%, Y = 17.5..73.5%
  // ==========================================================================
  {
    const ladderX = -118.7;
    const towerFrontZ = 31.5;
    const frameZ = 32.06; // Protrudes cleanly ~0.56m proud of tower wall!
    const frameW = 6.16;  // x: -121.78 .. -115.62
    const botY = 6.26;
    const topY = 18.22;
    const frameH = topY - botY; // 11.96m
    const midY = (botY + topY) * 0.5;
    const railW = 0.34;
    const railD = 0.42;

    // Dark soft drop-shadow cast by the protruding ladder frame directly onto the ochre tower
    addMesh(new THREE.PlaneGeometry(frameW + 0.45, frameH + 0.45), castShadowMat, ladderX - 0.16, midY - 0.16, towerFrontZ + 0.03);

    // Vertical left & right brushed light-grey structural steel ladder rails
    for (const sx of [-1, 1]) {
      const rx = ladderX + sx * (frameW * 0.5 - railW * 0.5);
      addMesh(new THREE.BoxGeometry(railW, frameH + 0.16, railD), brushedLightSteelMat, rx, midY, frameZ);
      // Subtle stepped steel flange rib on outer vertical edges
      addMesh(new THREE.BoxGeometry(0.08, frameH + 0.20, railD + 0.06), ladderSteelDarkMat, rx + sx * (railW * 0.5 + 0.02), midY, frameZ - 0.02);
      // Standoff steel mounting brackets anchoring the ladder frame solidly into the ochre masonry
      for (const by of [7.2, 10.2, 13.2, 16.0, 17.85]) {
        addMesh(new THREE.BoxGeometry(0.24, 0.20, 0.62), ladderSteelDarkMat, rx, by, towerFrontZ + 0.28);
      }
    }

    // 5 Horizontal brushed light-grey steel crossbars separating the 4 tiers
    const barYs = [18.08, 14.42, 11.96, 9.26, 6.40];
    const barGeo = new THREE.BoxGeometry(frameW - railW * 0.4, 0.26, 0.36);
    const barShadowGeo = new THREE.BoxGeometry(frameW - railW * 1.8, 0.08, 0.32);
    for (const by of barYs) {
      addMesh(barGeo, brushedLightSteelMat, ladderX, by, frameZ);
      addMesh(barShadowGeo, darkCharcoalSteelMat, ladderX, by - 0.15, frameZ + 0.02);
    }

    // Recessed lightbox backing cabinets inside the ladder frame
    const boxInnerW = frameW - railW * 2.0 - 0.12; // 5.36m
    const lightboxFrontZ = frameZ + 0.15;

    function addLightbox(yBot, yTop, tex, emissiveBoost = 0.38) {
      const bh = yTop - yBot;
      const cy = (yBot + yTop) * 0.5;
      // Dark aluminum perimeter housing cabinet
      addMesh(new THREE.BoxGeometry(boxInnerW + 0.08, bh + 0.06, 0.30), darkCharcoalSteelMat, ladderX, cy, frameZ - 0.02);
      // Crisp satin backlit acrylic face
      const mat = new THREE.MeshStandardMaterial({
        map: tex,
        emissive: '#ffffff',
        emissiveMap: tex,
        emissiveIntensity: emissiveBoost,
        roughness: 0.26,
        metalness: 0.04
      });
      addMesh(new THREE.PlaneGeometry(boxInnerW, bh), mat, ladderX, cy, lightboxFrontZ);
    }

    // ------------------------------------------------------------------------
    // TIER 1: Deep Plum-Magenta 'ÆON' (Clean iconic wordmark ONLY!)
    // ------------------------------------------------------------------------
    const aeonTex = makeCanvasTex(1024, 640, (g, w, h) => {
      // Authentic deep plum-magenta gradient (matching real 1 Utama AEON sign!)
      const bg = g.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#96265c');
      bg.addColorStop(0.5, '#891f52');
      bg.addColorStop(1, '#771946');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);

      // Subtle realistic panel seam + inner shadow bezel
      g.strokeStyle = 'rgba(42, 8, 26, 0.36)';
      g.lineWidth = 18;
      g.strokeRect(9, 9, w - 18, h - 18);
      g.strokeStyle = 'rgba(255, 220, 238, 0.10)';
      g.lineWidth = 3;
      g.beginPath();
      g.moveTo(20, h * 0.72);
      g.lineTo(w - 20, h * 0.72);
      g.stroke();

      // Custom crisp geometric vector 'ÆON' wordmark (authentic AEON slanted A-E ligature!)
      g.save();
      g.translate(w * 0.5, h * 0.44);
      g.strokeStyle = '#ffffff';
      g.fillStyle = '#ffffff';
      g.lineCap = 'butt';
      g.lineJoin = 'miter';

      const sw = 24;
      const top = -92;
      const bot = 92;

      // Subtle soft depth shadow behind white channel lettering
      for (const pass of [0, 1]) {
        g.save();
        if (pass === 0) {
          g.translate(5, 6);
          g.strokeStyle = 'rgba(46, 6, 28, 0.42)';
          g.fillStyle = 'rgba(46, 6, 28, 0.42)';
        } else {
          g.strokeStyle = '#ffffff';
          g.fillStyle = '#ffffff';
        }
        g.lineWidth = sw;

        // Stylized AEON 'Æ': sleek diagonal '/' joining horizontal top bar into curved 'E'
        g.beginPath();
        g.moveTo(-290, bot);
        g.lineTo(-170, top);
        g.lineTo(-42, top);
        g.stroke();

        // Rounded lower-left bowl & mid bar of 'E'
        g.beginPath();
        g.moveTo(-188, 10);
        g.lineTo(-56, 10);
        g.stroke();

        g.beginPath();
        g.moveTo(-170, top + 6);
        g.bezierCurveTo(-195, -24, -195, 58, -140, bot - 6);
        g.lineTo(-42, bot - 6);
        g.stroke();

        // Crisp geometric circular 'O'
        g.beginPath();
        g.ellipse(86, 0, 86, 90, 0, 0, Math.PI * 2);
        g.stroke();

        // Crisp geometric wide 'N'
        g.beginPath();
        g.moveTo(208, bot);
        g.lineTo(208, top + 8);
        g.lineTo(318, bot - 8);
        g.lineTo(318, top);
        g.stroke();

        g.restore();
      }
      g.restore();
    });
    addLightbox(14.56, 17.94, aeonTex, 0.36);

    // ------------------------------------------------------------------------
    // TIER 2: Single-Line Bold Serif 'Harvey Norman' w/ Crimson-Red Swoosh
    // ------------------------------------------------------------------------
    const harveyTex = makeCanvasTex(1024, 400, (g, w, h) => {
      const bg = g.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#f5f7f9');
      bg.addColorStop(1, '#e6ebf0');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);

      // Subtle inner cabinet bezel shadow
      g.strokeStyle = 'rgba(30, 38, 48, 0.24)';
      g.lineWidth = 14;
      g.strokeRect(7, 7, w - 14, h - 14);

      // Single-line bold condensed classic serif 'Harvey Norman'
      g.save();
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '900 124px Georgia, "Times New Roman", serif';
      // Slight horizontal compression for authentic tall condensed Harvey Norman serif proportions
      g.translate(w * 0.5, h * 0.45);
      g.scale(0.94, 1.06);
      g.fillStyle = 'rgba(15, 23, 42, 0.14)';
      g.fillText('Harvey Norman', 4, 5);
      g.fillStyle = '#141920';
      g.fillText('Harvey Norman', 0, 0);
      g.restore();

      // Iconic tapering crimson-red brush swoosh sweeping beneath the full single line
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
    });
    addLightbox(12.10, 14.28, harveyTex, 0.34);

    // ------------------------------------------------------------------------
    // TIER 3: UNIQLO — LEFT Square = 'ユニ/クロ' (vector), RIGHT Square = 'UNI/QLO'
    // ------------------------------------------------------------------------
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

      // Subtle soft contact shadow under both red squares
      g.fillStyle = 'rgba(20, 24, 30, 0.16)';
      g.fillRect(leftX + 5, sqY + 6, sq, sq);
      g.fillRect(rightX + 5, sqY + 6, sq, sq);

      // Authentic UNIQLO crimson-red squares
      const redGrad = g.createLinearGradient(0, sqY, 0, sqY + sq);
      redGrad.addColorStop(0, '#d21f26');
      redGrad.addColorStop(1, '#b81920');
      g.fillStyle = redGrad;
      g.fillRect(leftX, sqY, sq, sq);
      g.fillRect(rightX, sqY, sq, sq);

      // LEFT SQUARE: Font-independent crisp geometric UNIQLO Katakana ユニ (top) / クロ (bottom)!
      g.save();
      g.translate(leftX, sqY);
      g.strokeStyle = '#ffffff';
      g.fillStyle = '#ffffff';
      g.lineCap = 'butt';
      g.lineJoin = 'miter';
      const kW = 19;
      g.lineWidth = kW;

      // Top-left: ユ (Yu)
      g.beginPath();
      g.moveTo(42, 54);
      g.lineTo(132, 54);
      g.lineTo(132, 134);
      g.stroke();
      g.beginPath();
      g.moveTo(28, 134);
      g.lineTo(148, 134);
      g.stroke();

      // Top-right: ニ (Ni)
      g.beginPath();
      g.moveTo(196, 62);
      g.lineTo(294, 62);
      g.stroke();
      g.beginPath();
      g.moveTo(182, 134);
      g.lineTo(308, 134);
      g.stroke();

      // Bottom-left: ク (Ku)
      g.beginPath();
      g.moveTo(74, 186);
      g.lineTo(38, 250);
      g.stroke();
      g.beginPath();
      g.moveTo(64, 206);
      g.lineTo(138, 206);
      g.lineTo(94, 294);
      g.lineTo(44, 294);
      g.stroke();

      // Bottom-right: ロ (Ro)
      g.strokeRect(194, 198, 102, 92);
      g.restore();

      // RIGHT SQUARE: Geometric crisp white UNI (top) / QLO (bottom)!
      g.save();
      g.translate(rightX, sqY);
      g.fillStyle = '#ffffff';
      g.strokeStyle = '#ffffff';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '900 108px "Montserrat", "Inter", Arial, sans-serif';
      g.fillText('UNI', sq * 0.5, 102);
      g.fillText('QLO', sq * 0.5, 236);
      g.restore();
    });
    addLightbox(9.40, 11.82, uniqloTex, 0.36);

    // ------------------------------------------------------------------------
    // TIER 4: Bold Chunky Rounded 'TOYS "Я" US' w/ Solid Blue Star Behind Я
    // ------------------------------------------------------------------------
    const toysTex = makeCanvasTex(1024, 480, (g, w, h) => {
      const bg = g.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#f5f7f9');
      bg.addColorStop(1, '#e6ebf0');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);

      g.strokeStyle = 'rgba(30, 38, 48, 0.22)';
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

      // Chunky solid royal/sky-BLUE 5-point STAR badge centered behind reversed Я!
      const starX = 594;
      const starY = cy - 6;
      g.save();
      // Drop shadow under star
      g.fillStyle = 'rgba(15, 45, 90, 0.28)';
      drawStar(starX + 8, starY + 10, 160, 74, 5, -Math.PI * 0.5 + 0.14);
      g.fill();

      // Solid vibrant blue 5-point star with subtle radial highlight
      const starGrad = g.createRadialGradient(starX - 24, starY - 28, 12, starX, starY, 162);
      starGrad.addColorStop(0, '#36a2eb');
      starGrad.addColorStop(0.55, '#1979c8');
      starGrad.addColorStop(1, '#0e589a');
      g.fillStyle = starGrad;
      drawStar(starX, starY, 158, 72, 5, -Math.PI * 0.5 + 0.14);
      g.fill();
      g.lineWidth = 10;
      g.strokeStyle = '#ffffff';
      g.stroke();
      g.restore();

      // Helper to paint chunky rounded playful 3D molded Toys"R"Us letters
      function drawChunkyLetter(ch, x, y, col, tilt = 0, flipX = false, size = 186, strokeCol = '#ffffff') {
        g.save();
        g.translate(x, y);
        g.rotate(tilt);
        if (flipX) g.scale(-1, 1);
        g.font = `900 ${size}px "Arial Rounded MT Bold", "Trebuchet MS", Arial, sans-serif`;
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.lineJoin = 'round';

        // Soft 3D offset drop shadow
        g.fillStyle = 'rgba(20, 32, 46, 0.28)';
        g.fillText(ch, flipX ? -8 : 8, 10);

        // Thick crisp outline
        g.lineWidth = 18;
        g.strokeStyle = strokeCol;
        g.strokeText(ch, 0, 0);

        // Rich saturated rounded letter body
        g.fillStyle = col;
        g.fillText(ch, 0, 0);

        // Top glossy highlight glint
        g.lineWidth = 4;
        g.strokeStyle = 'rgba(255,255,255,0.34)';
        g.strokeText(ch, 0, -4);
        g.restore();
      }

      // T O Y S
      drawChunkyLetter('T', 124, cy - 8, '#dc3528', -0.09, false, 184);
      drawChunkyLetter('O', 238, cy + 12, '#ec8a1c', 0.06, false, 174);
      drawChunkyLetter('Y', 348, cy - 10, '#3ca240', -0.07, false, 184);
      drawChunkyLetter('S', 454, cy + 10, '#dc3528', 0.08, false, 176);

      // Reversed 'Я' boldly centered over the solid blue star (drawn by flipping 'R'!)
      drawChunkyLetter('R', starX + 2, starY + 6, '#156ec0', -0.05, true, 212, '#ffffff');
      // Authentic mini white 5-point star nestled inside the counter bowl of the reversed Я!
      g.save();
      g.fillStyle = '#ffffff';
      drawStar(starX + 12, starY - 26, 26, 11, 5, -Math.PI * 0.5);
      g.fill();
      g.restore();

      // U S
      drawChunkyLetter('U', 758, cy + 10, '#3ca240', -0.06, false, 178);
      drawChunkyLetter('S', 878, cy - 6, '#dc3528', 0.09, false, 180);
    });
    addLightbox(6.54, 9.12, toysTex, 0.36);
  }

  // ==========================================================================
  // 5. MULTI-STOREY CARPARK FACADE (LEFT OF TOWER):
  //    Exposed Corrugated Steel Roof, Corner Floodlights, Open Dark Carpark Slot,
  //    Stepped Ochre/Yellow Parapet, Vertical Cream/Ochre Pilasters & Dense
  //    Organic Overhanging Dark-Green Cascading Ivy Clusters!
  //    Target NDC: X = 0..38%, Y = 17..76%
  // ==========================================================================
  {
    const cpLeft = -145.0;
    const cpRight = -124.2;
    const cpW = cpRight - cpLeft; // 20.8m
    const cpMidX = (cpLeft + cpRight) * 0.5;
    const cpFrontZ = 30.65;

    // 5A. Upper Open Carpark Deck + Exposed Corrugated Steel Roof (y = 15.6..18.6 -> Y = 17..31%)
    // Recessed dark interior upper carpark volume
    addMesh(new THREE.BoxGeometry(cpW, 2.75, 2.2), carparkVoidMat, cpMidX, 16.95, cpFrontZ - 1.6);
    // Glowing recessed fluorescent ceiling strips peeking inside the dark upper carpark deck!
    for (const tx of [-139.2, -133.4, -128.2]) {
      addMesh(new THREE.BoxGeometry(1.85, 0.09, 0.16), carparkTubeMat, tx, 17.85, cpFrontZ - 0.85);
    }
    // Exposed steel roof fascia + corrugated galvanized dark steel roof slab overhanging to z=30.9
    addMesh(new THREE.BoxGeometry(cpW + 0.6, 0.34, 3.6), darkCharcoalSteelMat, cpMidX, 18.42, cpFrontZ - 0.9, 0.06, 0, 0);
    addMesh(new THREE.BoxGeometry(cpW + 0.7, 0.16, 0.22), brushedLightSteelMat, cpMidX, 18.55, cpFrontZ + 0.65);
    // Slender vertical dark steel roof support columns along upper carpark lip
    for (let cx = -142.5; cx <= -126.5; cx += 4.0) {
      addMesh(new THREE.BoxGeometry(0.18, 2.8, 0.18), darkCharcoalSteelMat, cx, 17.0, cpFrontZ - 0.15);
    }

    // Corner Steel Maintenance Catwalk & 3 Angled Floodlights beside tower (X = 22..32%, Y = 20..28%)
    const flX = -125.6;
    const flY = 17.15;
    const flZ = 30.85;
    addMesh(new THREE.BoxGeometry(3.4, 0.14, 1.4), darkCharcoalSteelMat, flX, flY, flZ);
    // Diagonal steel under-struts supporting catwalk
    for (const sx of [-1.25, 1.25]) {
      addMesh(new THREE.BoxGeometry(0.10, 1.4, 0.10), ladderSteelDarkMat, flX + sx, flY - 0.55, flZ - 0.25, 0.65, 0, 0);
    }
    // Slim catwalk guardrail + vertical posts
    addMesh(new THREE.BoxGeometry(3.4, 0.05, 0.05), ladderSteelDarkMat, flX, flY + 0.72, flZ + 0.62);
    for (const sx of [-1.6, -0.5, 0.5, 1.6]) {
      addMesh(new THREE.BoxGeometry(0.05, 0.74, 0.05), ladderSteelDarkMat, flX + sx, flY + 0.37, flZ + 0.62);
    }
    // 3 Sculpted angled dark stadium floodlight fixtures mounted above catwalk
    for (const [fxOff, fyOff, tiltX] of [[-0.95, 0.88, 0.32], [-0.15, 0.96, 0.25], [0.68, 0.85, 0.35]]) {
      addMesh(new THREE.BoxGeometry(0.56, 0.36, 0.28), darkCharcoalSteelMat, flX + fxOff, flY + fyOff, flZ + 0.55, tiltX, 0.12, 0);
      addMesh(new THREE.PlaneGeometry(0.46, 0.26), brushedLightSteelMat, flX + fxOff, flY + fyOff - 0.02, flZ + 0.70, tiltX, 0.12, 0);
    }

    // 5B. Stepped Golden-Ochre Parapet Band w/ Bright-Yellow Horizontal Accent Stripe (y = 13.0..15.7)
    addMesh(new THREE.BoxGeometry(cpW, 2.72, 2.4), ochreFrontMat, cpMidX, 14.36, cpFrontZ - 1.15);
    // Crisp pale-cream top coping band
    addMesh(new THREE.BoxGeometry(cpW + 0.2, 0.52, 2.58), creamPilasterMat, cpMidX, 15.46, cpFrontZ - 1.12);
    // Crisp bright-yellow horizontal stripe running into tower cheek
    addMesh(new THREE.BoxGeometry(cpW + 0.16, 0.56, 0.14), brightYellowBandMat, cpMidX, 13.48, cpFrontZ + 0.06);
    addMesh(new THREE.BoxGeometry(cpW + 0.2, 0.08, 0.18), ochreTrimDarkMat, cpMidX, 13.18, cpFrontZ + 0.07);

    // 5C. Open Dark Carpark Slot behind planter lip (y = 11.2..13.15 -> Y = 43..51%)
    addMesh(new THREE.BoxGeometry(cpW, 2.0, 2.2), carparkVoidMat, cpMidX, 12.2, cpFrontZ - 1.3);
    // Subtle ceiling fluorescent light tubes glowing inside the open dark carpark bay
    for (const tx of [-138.0, -132.2, -127.6]) {
      addMesh(new THREE.BoxGeometry(1.55, 0.08, 0.14), carparkTubeMat, tx, 12.92, cpFrontZ - 0.65);
    }
    // Recessed dark structural columns inside carpark slot
    for (const cx of [-139.5, -134.8, -130.0]) {
      addMesh(new THREE.BoxGeometry(0.62, 2.0, 0.62), darkCharcoalSteelMat, cx, 12.2, cpFrontZ - 0.75);
    }

    // 5D. Lower Carpark Wall with Alternating Vertical Cream & Ochre Pilasters (y = 5.85..11.6 -> Y = 52..76%)
    const lowerH = 5.85;
    addMesh(new THREE.BoxGeometry(cpW, lowerH, 2.4), ochreFrontMat, cpMidX, dropY + lowerH * 0.5, cpFrontZ - 1.15);
    // Continuous crisp horizontal cream/yellow fascia header band right along pilaster tops
    addMesh(new THREE.BoxGeometry(cpW + 0.16, 0.42, 0.18), creamPilasterMat, cpMidX, 11.46, cpFrontZ + 0.06);
    addMesh(new THREE.BoxGeometry(cpW + 0.16, 0.22, 0.16), brightYellowBandMat, cpMidX, 11.16, cpFrontZ + 0.05);

    // Repeating vertical protruding pale-cream architectural pilasters alternating with golden-ochre bays
    const pilasterGeo = new THREE.BoxGeometry(0.92, lowerH - 0.42, 0.24);
    const pilasterRevealGeo = new THREE.BoxGeometry(0.08, lowerH - 0.42, 0.20);
    for (let px = -143.2; px <= -125.0; px += 3.0) {
      addMesh(pilasterGeo, creamPilasterMat, px, dropY + (lowerH - 0.42) * 0.5, cpFrontZ + 0.09);
      // Soft architectural vertical shadow reveal along right edge of each pilaster
      addMesh(pilasterRevealGeo, ochreTrimDarkMat, px + 0.48, dropY + (lowerH - 0.42) * 0.5, cpFrontZ + 0.06);
    }

    // Soft dark contact AO shadow cast onto the pilasters directly beneath the overhanging ivy!
    const ivyAoTex = makeCanvasTex(512, 128, (g, w, h) => {
      const gr = g.createLinearGradient(0, 0, 0, h);
      gr.addColorStop(0, 'rgba(12, 18, 8, 0.72)');
      gr.addColorStop(0.55, 'rgba(12, 18, 8, 0.34)');
      gr.addColorStop(1, 'rgba(12, 18, 8, 0.0)');
      g.fillStyle = gr;
      g.fillRect(0, 0, w, h);
    }, { alpha: true });
    const ivyAoMat = new THREE.MeshBasicMaterial({ map: ivyAoTex, transparent: true, depthWrite: false });
    addMesh(new THREE.PlaneGeometry(17.8, 2.8), ivyAoMat, -135.2, 10.1, cpFrontZ + 0.23);

    // 5E. DENSE ORGANIC OVERHANGING DARK-GREEN CASCADING IVY CLUSTERS!
    //     High-res 512x512 alpha-cutout trailing heart-leaf foliage texture +
    //     sculpted dark-foliage inner core + 96 instanced criss-crossing draped spray cards!
    const ivyClusterTex = makeCanvasTex(512, 512, (g, w, h) => {
      // Draw natural cascading dark-green vine tendrils & layered overlapping ivy leaves
      const vineCols = ['#112812', '#19371a', '#234a21', '#2e5c27', '#3f6e2d', '#548036'];

      // Hanging woody-green dark stems
      g.strokeStyle = '#182b14';
      g.lineWidth = 4;
      for (let s = 0; s < 9; s++) {
        const sx = 56 + s * 50 + Math.sin(s * 2.1) * 14;
        const len = 320 + ((s * 73) % 165);
        g.beginPath();
        g.moveTo(sx, 14);
        g.bezierCurveTo(sx - 24, len * 0.35, sx + 26, len * 0.72, sx + Math.sin(s) * 18, len);
        g.stroke();
      }

      // 290 layered lobed ivy leaves — dense canopy crown at top, organic tapered trailing drapes at bottom!
      for (let i = 0; i < 290; i++) {
        const u = ((i * 197 + 31) % 1000) / 1000;
        const vRaw = ((i * 353 + 17) % 1000) / 1000;
        // Scalloped hanging silhouette envelope (full across top, organically scalloped tendrils below)
        const maxDrop = 0.54 + 0.42 * Math.pow(Math.sin(u * Math.PI * 3.1 + 0.4) * 0.5 + 0.5, 0.75);
        const v = Math.pow(vRaw, 0.85) * maxDrop;
        const cx = 30 + u * (w - 60);
        const cy = 22 + v * (h - 46);
        const leafR = (13 + (i % 13)) * (1.08 - v * 0.32);
        const ang = (u - 0.5) * 0.9 + Math.sin(i * 1.7) * 0.75;

        // Shade deeper in lower/interior crevices, brighter olive-green near sunlit top/outer tips
        const lightIdx = Math.min(
          vineCols.length - 1,
          Math.max(0, Math.floor((1.0 - v * 0.65) * 4.4 + ((i % 7) - 3) * 0.38))
        );

        g.save();
        g.translate(cx, cy);
        g.rotate(ang);

        // Soft dark leaf shadow backing
        g.fillStyle = 'rgba(6, 16, 6, 0.45)';
        g.beginPath();
        g.ellipse(2, 3, leafR * 0.96, leafR * 1.15, 0, 0, Math.PI * 2);
        g.fill();

        // 3-lobed tropical ivy leaf shape
        g.fillStyle = vineCols[lightIdx];
        g.beginPath();
        g.moveTo(0, -leafR * 0.88);
        g.bezierCurveTo(leafR * 0.95, -leafR * 0.72, leafR * 1.18, leafR * 0.12, leafR * 0.65, leafR * 0.52);
        g.lineTo(0, leafR * 1.24);
        g.lineTo(-leafR * 0.65, leafR * 0.52);
        g.bezierCurveTo(-leafR * 1.18, leafR * 0.12, -leafR * 0.95, -leafR * 0.72, 0, -leafR * 0.88);
        g.closePath();
        g.fill();

        // Delicate leaf midrib highlight on sunlit upper leaves
        if (lightIdx >= 3) {
          g.strokeStyle = 'rgba(154, 198, 96, 0.32)';
          g.lineWidth = 1.6;
          g.beginPath();
          g.moveTo(0, -leafR * 0.5);
          g.lineTo(0, leafR * 0.85);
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

    // Dark sculpted volumetric inner hedge core tucked along the planter lip (prevents bald holes!)
    const ivyCoreMat = new THREE.MeshStandardMaterial({
      color: '#173618',
      roughness: 0.92,
      metalness: 0.02,
      emissive: '#081408',
      emissiveIntensity: 0.18
    });
    const coreGeo = new THREE.IcosahedronGeometry(1.0, 1);
    for (let k = 0; k < 15; k++) {
      const kx = -143.6 + k * 1.22;
      const wave = Math.sin(k * 0.92) * 0.35 + Math.cos(k * 1.7) * 0.22;
      addMesh(
        coreGeo,
        ivyCoreMat,
        kx,
        11.25 + wave * 0.45,
        cpFrontZ + 0.36,
        0.2,
        k * 0.7,
        0,
        1.15 + (k % 3) * 0.14,
        1.15 + Math.abs(wave) * 0.55,
        0.65
      );
    }

    // 96 Instanced overhanging curved/angled organic ivy foliage spray cards (ONLY 1 draw call!)
    const ivyPlaneGeo = new THREE.PlaneGeometry(1.95, 2.35, 2, 2);
    // Subtle outward-draping organic bend on the shared ivy card geometry
    const iPos = ivyPlaneGeo.attributes.position;
    for (let vi = 0; vi < iPos.count; vi++) {
      const vy = iPos.getY(vi);
      const vx = iPos.getX(vi);
      const zCurve = Math.cos((vx / 1.95) * Math.PI) * 0.22 + (vy < 0 ? -0.18 * Math.abs(vy) : 0.12);
      iPos.setZ(vi, zCurve);
    }
    ivyPlaneGeo.computeVertexNormals();

    const IVY_COUNT = 96;
    const ivyInst = new THREE.InstancedMesh(ivyPlaneGeo, ivyCardMat, IVY_COUNT);
    ivyInst.castShadow = false;
    ivyInst.receiveShadow = false;
    const dummy = new THREE.Object3D();
    const tmpCol = new THREE.Color();

    for (let i = 0; i < IVY_COUNT; i++) {
      const t = i / (IVY_COUNT - 1);
      const ix = -144.2 + t * 18.2 + (rand() - 0.5) * 0.55;
      // Organic scalloped cascading drapes matching real photo (deepest near left, mid-left, right edge)
      const scallop =
        0.55 * Math.sin(t * Math.PI * 4.2 + 0.5) +
        0.38 * Math.cos(t * Math.PI * 8.6) +
        (rand() - 0.5) * 0.45;
      const tier = i % 3; // 0 = upper overhanging lip, 1 = mid lush cascade, 2 = lower trailing tendril
      const iy = tier === 0 ? 11.75 + rand() * 0.48 : tier === 1 ? 10.85 + scallop * 0.52 : 9.95 + scallop * 0.62;
      const iz = cpFrontZ + 0.54 + (tier === 0 ? 0.34 : tier === 1 ? 0.28 : 0.18) + (rand() - 0.5) * 0.28;

      dummy.position.set(ix, iy, iz);
      dummy.rotation.set(
        -0.14 + (rand() - 0.5) * 0.34,
        (rand() - 0.5) * 0.72,
        (rand() - 0.5) * 0.24
      );
      const scX = (0.85 + rand() * 0.48) * (tier === 2 ? 0.82 : 1.05);
      const scY = (0.82 + rand() * 0.58) * (tier === 2 ? 1.12 : 0.96);
      dummy.scale.set(scX, scY, 1.0);
      dummy.updateMatrix();
      ivyInst.setMatrixAt(i, dummy.matrix);

      // Subtle per-cluster sunlit crown vs shaded drape color tint
      const shade = tier === 0 ? 0.96 + rand() * 0.18 : tier === 1 ? 0.80 + rand() * 0.16 : 0.66 + rand() * 0.16;
      tmpCol.setRGB(shade * 0.92, shade * 1.02, shade * 0.84);
      ivyInst.setColorAt(i, tmpCol);
    }
    ivyInst.instanceMatrix.needsUpdate = true;
    if (ivyInst.instanceColor) ivyInst.instanceColor.needsUpdate = true;
    heroRoot.add(ivyInst);
  }

  // ==========================================================================
  // 6. FINE-LEAF TROPICAL TREE SILHOUETTES AGAINST OPEN TOP-RIGHT SKY
  //    (Replaces Play-Doh mushroom spheres w/ feathery Malaysian rain-tree foliage!)
  //    Target NDC: X = 54..78%, Y = 50..76%
  // ==========================================================================
  {
    const fineLeafTex = makeCanvasTex(512, 512, (g, w, h) => {
      // Feathery bipinnate Malaysian Angsana / Casuarina branching silhouette w/ open sky gaps!
      const cx = w * 0.5;
      const cy = h * 0.88;

      // Delicate dark branching twig skeleton fanning upward
      const branchAngles = [-1.05, -0.78, -0.52, -0.26, -0.04, 0.20, 0.46, 0.74, 1.02];
      for (let b = 0; b < branchAngles.length; b++) {
        const a = -Math.PI * 0.5 + branchAngles[b];
        const len = 220 + ((b * 47) % 130);
        const ex = cx + Math.cos(a) * len;
        const ey = cy + Math.sin(a) * len;

        g.strokeStyle = '#1f2b1c';
        g.lineWidth = 4.5;
        g.beginPath();
        g.moveTo(cx, cy);
        g.quadraticCurveTo(cx + Math.cos(a) * len * 0.5, cy + Math.sin(a) * len * 0.55 - 16, ex, ey);
        g.stroke();

        // Secondary radiating fine twigs & feathery leaflet sprays
        for (let s = 2; s <= 11; s++) {
          const frac = s / 11;
          const bx = cx + Math.cos(a) * len * frac;
          const by = cy + Math.sin(a) * len * frac - Math.sin(frac * Math.PI) * 12;

          for (const side of [-1, 1]) {
            const sa = a + side * (0.48 + ((s * 17) % 10) * 0.04);
            const slen = (32 + ((b * 13 + s * 19) % 44)) * (1.15 - frac * 0.35);
            const tx = bx + Math.cos(sa) * slen;
            const ty = by + Math.sin(sa) * slen;

            g.strokeStyle = '#243420';
            g.lineWidth = 2.0;
            g.beginPath();
            g.moveTo(bx, by);
            g.lineTo(tx, ty);
            g.stroke();

            // Tiny feathery pinnate leaflets clustered delicately along each twig (sky peeks through!)
            const leafSteps = 7;
            for (let lf = 1; lf <= leafSteps; lf++) {
              const lfT = lf / leafSteps;
              const lx = bx + (tx - bx) * lfT;
              const ly = by + (ty - by) * lfT;
              const lr = 4.5 + ((lf + s + b) % 4) * 1.4;
              g.fillStyle = (lf + b) % 3 === 0 ? '#1d2f1a' : (lf + s) % 2 === 0 ? '#2b4225' : '#3a5530';
              g.beginPath();
              g.ellipse(lx + Math.cos(sa + 1.2) * 3, ly + Math.sin(sa + 1.2) * 3, lr * 1.4, lr * 0.62, sa + 0.9, 0, Math.PI * 2);
              g.fill();
              g.beginPath();
              g.ellipse(lx - Math.cos(sa + 1.2) * 3, ly - Math.sin(sa + 1.2) * 3, lr * 1.3, lr * 0.58, sa - 0.9, 0, Math.PI * 2);
              g.fill();
            }
          }
        }
      }
    }, { alpha: true });

    const treeLeafMat = new THREE.MeshStandardMaterial({
      map: fineLeafTex,
      alphaTest: 0.34,
      side: THREE.DoubleSide,
      roughness: 0.88,
      metalness: 0.02,
      emissive: '#121d10',
      emissiveIntensity: 0.22
    });

    const barkMat = new THREE.MeshStandardMaterial({
      color: '#3c342c',
      roughness: 0.92,
      metalness: 0.02,
      emissive: '#12100d',
      emissiveIntensity: 0.14
    });

    // 3 Organic multi-stemmed tropical trees silhouetted cleanly between ladder right edge & right marquee
    // Tuned so feathery crown tops kiss Y = 49..54% (matching real photo & leaving upper-right ~44% open sky!)
    const treeSpecs = [
      { x: -114.0, z: 32.2, topY: 9.85, spread: 2.0 },
      { x: -111.0, z: 32.8, topY: 10.65, spread: 2.4 },
      { x: -107.8, z: 33.4, topY: 10.20, spread: 2.2 }
    ];

    const limbGeo = new THREE.CylinderGeometry(0.06, 0.14, 1.0, 6);
    for (const ts of treeSpecs) {
      const trunkH = Math.max(1.8, ts.topY - dropY - 1.6);
      addMesh(limbGeo, barkMat, ts.x, dropY + trunkH * 0.5, ts.z, 0, 0, 0.04, 1.3, trunkH, 1.3);
      for (let f = 0; f < 3; f++) {
        const ang = (f - 1) * 0.52;
        addMesh(
          limbGeo,
          barkMat,
          ts.x + Math.sin(ang) * 0.72,
          dropY + trunkH + 0.75,
          ts.z + (f - 1) * 0.30,
          (f - 1) * 0.14,
          0,
          -ang * 0.85,
          0.62,
          2.1,
          0.62
        );
      }
    }

    // 54 Instanced feathery fine-leaf foliage spray planes (ONLY 1 draw call!)
    const treeCardGeo = new THREE.PlaneGeometry(2.75, 2.75);
    const TREE_CARDS = 54;
    const treeInst = new THREE.InstancedMesh(treeCardGeo, treeLeafMat, TREE_CARDS);
    treeInst.castShadow = false;
    treeInst.receiveShadow = false;
    const dummy = new THREE.Object3D();
    const tmpCol = new THREE.Color();

    for (let i = 0; i < TREE_CARDS; i++) {
      const ts = treeSpecs[i % treeSpecs.length];
      const localIdx = Math.floor(i / treeSpecs.length);
      const ringA = (localIdx / (TREE_CARDS / treeSpecs.length)) * Math.PI * 2 + rand() * 0.45;
      const rad = (0.22 + rand() * 0.78) * ts.spread;
      const tx = ts.x + Math.cos(ringA) * rad;
      const tz = ts.z + Math.sin(ringA) * rad * 0.62;
      const ty = ts.topY - 1.45 + (1.0 - rad / (ts.spread * 1.15)) * 1.05 + (rand() - 0.5) * 0.85;

      dummy.position.set(tx, ty, tz);
      dummy.rotation.set(
        (rand() - 0.5) * 0.36,
        (rand() - 0.5) * 1.45,
        (rand() - 0.5) * 0.42
      );
      const sc = 0.72 + rand() * 0.56;
      dummy.scale.set(sc, sc * (0.9 + rand() * 0.25), 1.0);
      dummy.updateMatrix();
      treeInst.setMatrixAt(i, dummy.matrix);

      // Backlit overcast Malaysian tropical silhouette tones (crisp dark olive-forest)
      const lum = 0.78 + rand() * 0.34;
      tmpCol.setRGB(lum * 0.88, lum * 0.96, lum * 0.84);
      treeInst.setColorAt(i, tmpCol);
    }
    treeInst.instanceMatrix.needsUpdate = true;
    if (treeInst.instanceColor) treeInst.instanceColor.needsUpdate = true;
    heroRoot.add(treeInst);
  }

  // ==========================================================================
  // 7. FULL-WIDTH FOREGROUND WHITE PVC BAZAAR CANOPIES
  //    Left/Center sweeping marquee w/ aluminum truss frame, taut diagonal guy
  //    wires & foreground stall gables + Tall Right white marquee w/ dark shaded
  //    curtain wall filling bottom 100% width (ZERO exposed tiling brick plaza!)
  // ==========================================================================
  {
    const pvcCanvasTex = makeCanvasTex(512, 512, (g, w, h) => {
      const grad = g.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#f3f6f9');
      grad.addColorStop(0.5, '#e6ecf1');
      grad.addColorStop(1, '#dce3ea');
      g.fillStyle = grad;
      g.fillRect(0, 0, w, h);

      // Subtle welded PVC tent fabric panel seams & gentle taut tension folds
      g.strokeStyle = 'rgba(130, 144, 160, 0.24)';
      g.lineWidth = 3;
      for (let x = 64; x < w; x += 128) {
        g.beginPath();
        g.moveTo(x, 0);
        g.lineTo(x, h);
        g.stroke();
      }
      g.strokeStyle = 'rgba(255, 255, 255, 0.45)';
      g.lineWidth = 2;
      for (let x = 67; x < w; x += 128) {
        g.beginPath();
        g.moveTo(x, 0);
        g.lineTo(x, h);
        g.stroke();
      }
      // Subtle diagonal wind-crease shading
      for (let i = 0; i < 6; i++) {
        const y0 = i * 92;
        const cg = g.createLinearGradient(0, y0, 0, y0 + 38);
        cg.addColorStop(0, 'rgba(110, 126, 145, 0.0)');
        cg.addColorStop(0.5, 'rgba(110, 126, 145, 0.09)');
        cg.addColorStop(1, 'rgba(110, 126, 145, 0.0)');
        g.fillStyle = cg;
        g.fillRect(0, y0, w, 38);
      }
    }, { repeatX: 2, repeatY: 2 });

    const whiteCanopyMat = new THREE.MeshStandardMaterial({
      map: pvcCanvasTex,
      roughness: 0.62,
      metalness: 0.03,
      emissive: '#4d5560',
      emissiveIntensity: 0.34,
      side: THREE.DoubleSide
    });

    // Shaded inner/underside PVC roof material (cool-warm diffused booth shade)
    const canopyUndersideMat = new THREE.MeshStandardMaterial({
      color: '#a8a69e',
      roughness: 0.84,
      metalness: 0.02,
      emissive: '#222220',
      emissiveIntensity: 0.18,
      side: THREE.DoubleSide
    });

    // Dark charcoal-grey tarpaulin side curtain w/ vertical fabric drape folds (right marquee!)
    const darkCurtainTex = makeCanvasTex(512, 512, (g, w, h) => {
      const grad = g.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#44484d');
      grad.addColorStop(0.35, '#3b3e43');
      grad.addColorStop(1, '#2b2e33');
      g.fillStyle = grad;
      g.fillRect(0, 0, w, h);

      // Soft vertical tarpaulin curtain folds & tension creases
      for (let x = 0; x < w; x += 28) {
        const fg = g.createLinearGradient(x, 0, x + 28, 0);
        fg.addColorStop(0, 'rgba(255,255,255,0.03)');
        fg.addColorStop(0.45, 'rgba(0,0,0,0.16)');
        fg.addColorStop(1, 'rgba(255,255,255,0.04)');
        g.fillStyle = fg;
        g.fillRect(x, 0, 28, h);
      }
      // Diagonal soft tie-back crease matching the real photo's right tent curtain!
      g.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      g.lineWidth = 6;
      g.beginPath();
      g.moveTo(w * 0.15, h * 0.18);
      g.quadraticCurveTo(w * 0.52, h * 0.48, w * 0.88, h * 0.34);
      g.stroke();
    });

    const darkCurtainMat = new THREE.MeshStandardMaterial({
      map: darkCurtainTex,
      roughness: 0.86,
      metalness: 0.04,
      emissive: '#141618',
      emissiveIntensity: 0.18,
      side: THREE.DoubleSide
    });

    const navyStallBannerMat = new THREE.MeshStandardMaterial({
      color: '#213a78',
      roughness: 0.72,
      metalness: 0.04,
      emissive: '#0c1630',
      emissiveIntensity: 0.22,
      side: THREE.DoubleSide
    });

    const trussAlumMat = new THREE.MeshStandardMaterial({
      color: '#cfd6de',
      roughness: 0.36,
      metalness: 0.74,
      emissive: '#2c323a',
      emissiveIntensity: 0.20
    });

    // 7A. LEFT & CENTER SWEEPING WHITE BAZAAR MARQUEE (X = 0..61%, Y = 71..96%)
    // Sweeps continuously from left edge (-128) right across to the right pavilion (-116.1)
    const leftRoofW = 12.6;
    const leftRoofD = 5.4;
    // Gently pitched white PVC marquee canopy roof (front eave at z=42.2, y=7.30 -> Y=71.2%)
    addMesh(new THREE.PlaneGeometry(leftRoofW, leftRoofD), whiteCanopyMat, -122.2, 7.62, 39.8, -Math.PI * 0.5 + 0.14, 0, -0.025);
    // Crisp hanging front PVC valance skirt along the eave edge
    addMesh(new THREE.BoxGeometry(leftRoofW, 0.24, 0.06), whiteCanopyMat, -122.2, 7.20, 42.45, 0, 0, -0.025);
    // Continuous dark shaded interior enclosure behind the foreground stalls (blocks any grey plaza tiles!)
    addMesh(new THREE.BoxGeometry(leftRoofW + 2.0, 2.2, 4.6), darkCurtainMat, -122.4, 6.20, 39.6);

    // Exposed galvanized aluminum eave truss beam & dark shaded interior at FAR-LEFT foreground (X = 0..14%, Y = 76..100%)
    const leftEaveG = new THREE.Group();
    leftEaveG.position.set(-122.9, 6.95, 43.3);
    leftEaveG.rotation.y = 0.34;
    heroRoot.add(leftEaveG);
    // Sloped foreground-left tent roof skirt corner angling toward camera-left
    addMesh(new THREE.PlaneGeometry(4.2, 2.4), whiteCanopyMat, -1.2, 0.42, -0.8, -Math.PI * 0.5 + 0.26, 0, 0.16, 1, 1, 1, leftEaveG);
    // Aluminum square eave fascia rail + truss chords
    addMesh(new THREE.BoxGeometry(3.8, 0.08, 0.09), trussAlumMat, -1.1, 0.02, 0.25, 0, 0, 0.16, 1, 1, 1, leftEaveG);
    addMesh(new THREE.BoxGeometry(3.8, 0.06, 0.06), trussAlumMat, -1.1, -0.22, 0.22, 0, 0, 0.16, 1, 1, 1, leftEaveG);
    // Diagonal aluminum truss web struts
    for (let ti = 0; ti < 5; ti++) {
      addMesh(new THREE.BoxGeometry(0.04, 0.30, 0.04), trussAlumMat, -2.5 + ti * 0.65, -0.10 + ti * 0.10, 0.23, 0, 0, (ti % 2 ? 0.55 : -0.55), 1, 1, 1, leftEaveG);
    }
    // Vertical steel corner tent post
    addMesh(new THREE.CylinderGeometry(0.04, 0.04, 2.0, 8), trussAlumMat, 0.35, -0.85, 0.20, 0, 0, 0, 1, 1, 1, leftEaveG);
    // Shaded inner tent back under left eave
    addMesh(new THREE.PlaneGeometry(4.2, 1.8), darkCurtainMat, -1.1, -0.75, -0.2, 0, 0, 0, 1, 1, 1, leftEaveG);

    // 3 Foreground Secondary Peaked Bazaar Stall Gables along bottom edge (Y = 85..100%)
    function addFrontStallGable(cx, cy, cz, w, h, d, hasBlueBanner = false) {
      const g = new THREE.Group();
      g.position.set(cx, cy, cz);
      heroRoot.add(g);
      const slopeLen = Math.hypot(w * 0.5, h);
      const slopeAng = Math.atan2(h, w * 0.5);
      // Left & right pitched white gable panels
      addMesh(new THREE.BoxGeometry(slopeLen, 0.05, d), whiteCanopyMat, -w * 0.25, h * 0.5, 0, 0, 0, slopeAng, 1, 1, 1, g);
      addMesh(new THREE.BoxGeometry(slopeLen, 0.05, d), whiteCanopyMat, w * 0.25, h * 0.5, 0, 0, 0, -slopeAng, 1, 1, 1, g);
      // Recessed warm-shaded inner triangular gable face
      const triShape = new THREE.Shape();
      triShape.moveTo(-w * 0.48, 0);
      triShape.lineTo(w * 0.48, 0);
      triShape.lineTo(0, h * 0.94);
      triShape.closePath();
      addMesh(new THREE.ShapeGeometry(triShape), canopyUndersideMat, 0, 0, d * 0.42, 0, 0, 0, 1, 1, 1, g);
      if (hasBlueBanner) {
        addMesh(new THREE.PlaneGeometry(w * 0.56, 0.52), navyStallBannerMat, 0, -0.14, d * 0.44, 0, 0, 0, 1, 1, 1, g);
      }
      // Dark interior stall backing below eave
      addMesh(new THREE.BoxGeometry(w * 0.98, 1.4, d * 0.8), darkCurtainMat, 0, -0.68, -0.1, 0, 0, 0, 1, 1, 1, g);
    }

    // Left foreground peaked stall gable w/ blue banner accent (X = 3..21%, Y = 87..100%)
    addFrontStallGable(-121.65, 6.26, 44.1, 1.55, 0.62, 1.45, true);
    // Mid-left smaller stall peak right beside the light pole shaft (X = 25..36%, Y = 89..100%)
    addFrontStallGable(-120.25, 6.18, 44.3, 1.10, 0.56, 1.30, true);
    // Center-right crisp white peaked bazaar gable between light pole & parking totem (X = 40..62%, Y = 86..100%)
    addFrontStallGable(-118.18, 6.22, 43.8, 2.68, 0.76, 1.95, false);

    // Taut Diagonal Steel Tension Guy Wire stretching across lower-center canopies (authentic photo detail!)
    const gwStart = new THREE.Vector3(-116.35, 7.20, 41.55);
    const gwEnd = new THREE.Vector3(-120.55, 6.08, 44.35);
    const gwMid = gwStart.clone().add(gwEnd).multiplyScalar(0.5);
    const gwLen = gwStart.distanceTo(gwEnd);
    const gwQuat = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      gwEnd.clone().sub(gwStart).normalize()
    );
    const guyWireMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.008, 0.008, gwLen, 6),
      darkCharcoalSteelMat
    );
    guyWireMesh.position.copy(gwMid);
    guyWireMesh.quaternion.copy(gwQuat);
    heroRoot.add(guyWireMesh);

    // 7B. RIGHT TALL WHITE BAZAAR MARQUEE PAVILION (X = 60..100%, Y = 50..100%)
    //     Crisp high-peaked white PVC roof sloping up-right + continuous gable wedge + deep dark shaded curtain!
    const rightPavG = new THREE.Group();
    rightPavG.position.set(-116.5, 7.24, 41.75);
    rightPavG.rotation.y = 0.08; // Gentle angle keeps curtain solid all the way to bottom-right screen edge!
    heroRoot.add(rightPavG);

    // Main tall sloping white PVC marquee roof rising sharply up-right from left eave (0, 0) to high ridge (+7.6, +2.65)
    const rightSlopeW = 11.4;
    const rightSlopeD = 7.4;
    const rightRoofSlope = Math.atan2(2.65, 7.2); // ~20.2 deg crisp marquee pitch!
    addMesh(
      new THREE.BoxGeometry(rightSlopeW, 0.08, rightSlopeD),
      whiteCanopyMat,
      5.1,
      1.86,
      -2.2,
      0.10,
      0,
      rightRoofSlope,
      1,
      1,
      1,
      rightPavG
    );
    // Solid white PVC front triangular pitched awning face closing the full marquee slope cleanly down to the valance!
    const rightFrontRoofShape = new THREE.Shape();
    rightFrontRoofShape.moveTo(0.0, 0.0);
    rightFrontRoofShape.lineTo(10.8, 0.52);
    rightFrontRoofShape.lineTo(10.8, 3.65);
    rightFrontRoofShape.lineTo(7.4, 2.75);
    rightFrontRoofShape.closePath();
    addMesh(new THREE.ShapeGeometry(rightFrontRoofShape), whiteCanopyMat, 0.0, 0.06, 0.92, 0.14, 0, 0, 1, 1, 1, rightPavG);

    // Crisp white overhanging PVC valance flap right above the dark charcoal curtain
    addMesh(new THREE.BoxGeometry(11.4, 0.34, 0.14), whiteCanopyMat, 5.4, 0.12, 1.04, 0, 0, 0.045, 1, 1, 1, rightPavG);
    // Left vertical corner structural tent pole
    addMesh(new THREE.CylinderGeometry(0.055, 0.055, 3.0, 8), trussAlumMat, 0.06, -1.25, 0.98, 0, 0, 0, 1, 1, 1, rightPavG);
    // Deep dark charcoal-grey shaded side curtain & interior wall filling 100% of lower-right behind totem (ZERO leaks!)
    addMesh(new THREE.BoxGeometry(11.6, 3.8, 0.22), darkCurtainMat, 5.4, -1.25, 0.96, 0, 0, 0.045, 1, 1, 1, rightPavG);
    addMesh(new THREE.BoxGeometry(0.24, 3.8, 5.0), darkCurtainMat, 0.04, -1.25, -1.35, 0, 0, 0, 1, 1, 1, rightPavG);
    // Dark shaded lower bazaar drape skirt strictly right of totem (x>-115.2) sealing bottom-right floor sliver cleanly
    addMesh(new THREE.BoxGeometry(10.0, 1.4, 2.2), darkCurtainMat, -110.2, 5.95, 43.55);
  }

  // ==========================================================================
  // 8. TIGHT BOTTOM-RIGHT MAROON 'ONECARD PREFERRED PARKING' TOTEM
  //    with NAVY BLUE 'P' Square (NO chunky grey shoebox plinth!)
  //    Target NDC: X = 61.5..79.0%, Y = 72.5..100%
  // ==========================================================================
  {
    const totemTex = makeCanvasTex(1024, 1024, (g, w, h) => {
      // Rich deep Malaysian burgundy-maroon aluminum enamel background
      const bg = g.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#961b29');
      bg.addColorStop(0.55, '#861623');
      bg.addColorStop(1, '#72121d');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);

      // Helper for crisp rounded rectangles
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

      // TOP-LEFT: Authentic NAVY BLUE 'P' square w/ crisp white rounded border!
      const px = 86;
      const py = 62;
      const pw = 304;
      const ph = 328;
      roundRectPath(px, py, pw, ph, 26);
      const navyGrad = g.createLinearGradient(px, py, px, py + ph);
      navyGrad.addColorStop(0, '#1a3b70');
      navyGrad.addColorStop(1, '#112a54');
      g.fillStyle = navyGrad;
      g.fill();
      g.lineWidth = 10;
      g.strokeStyle = '#f8fafc';
      g.stroke();

      // Bold clean white 'P' inside navy blue square
      g.fillStyle = '#ffffff';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '800 248px "Inter", "Segoe UI", Arial, sans-serif';
      g.fillText('P', px + pw * 0.5, py + ph * 0.53);

      // TOP-RIGHT: White rounded-border maroon box containing ONECARD / PREFERRED / PARKING
      const rx = 446;
      const ry = 62;
      const rw = 492;
      const rh = 328;
      roundRectPath(rx, ry, rw, rh, 26);
      g.fillStyle = 'rgba(116, 16, 28, 0.45)';
      g.fill();
      g.lineWidth = 9;
      g.strokeStyle = '#f8fafc';
      g.stroke();

      g.fillStyle = '#ffffff';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '700 80px "Inter", "Segoe UI", Arial, sans-serif';
      g.fillText('ONECARD', rx + rw * 0.5, ry + 78);
      g.font = '700 72px "Inter", "Segoe UI", Arial, sans-serif';
      g.fillText('PREFERRED', rx + rw * 0.5, ry + 166);
      g.font = '800 94px "Inter", "Segoe UI", Arial, sans-serif';
      g.fillText('PARKING', rx + rw * 0.5, ry + 260);

      // Subtle clean white horizontal divider rule
      g.fillStyle = 'rgba(255, 255, 255, 0.78)';
      g.fillRect(86, 444, w - 172, 5);

      // Crisp Rate Table matching real 1 Utama ONECARD Preferred Parking sign
      const rows = [
        ['First 4 Hours', 'RM 4.00', 548],
        ['Subsequent Hour', 'RM 2.00', 654],
        ['Maximum Per Entry', 'RM 10.00', 762]
      ];
      for (const [label, price, ryPos] of rows) {
        g.textAlign = 'left';
        g.font = '600 58px "Inter", "Segoe UI", Arial, sans-serif';
        g.fillStyle = '#ffffff';
        g.fillText(label, 86, ryPos);

        g.textAlign = 'right';
        g.font = '700 62px "Inter", "Segoe UI", Arial, sans-serif';
        g.fillStyle = '#ffffff';
        g.fillText(price, w - 86, ryPos);
      }

      // Subtle top edge specular bevel line
      g.fillStyle = 'rgba(255, 255, 255, 0.24)';
      g.fillRect(0, 0, w, 10);
    });

    const totemFaceMat = new THREE.MeshStandardMaterial({
      map: totemTex,
      emissive: '#ffffff',
      emissiveMap: totemTex,
      emissiveIntensity: 0.30,
      roughness: 0.34,
      metalness: 0.08
    });

    const totemBodyMat = new THREE.MeshStandardMaterial({
      color: '#781420',
      roughness: 0.40,
      metalness: 0.20,
      emissive: '#28060a',
      emissiveIntensity: 0.20
    });

    const totemTrimMat = new THREE.MeshStandardMaterial({
      color: '#e2e6eb',
      roughness: 0.30,
      metalness: 0.68,
      emissive: '#383e46',
      emissiveIntensity: 0.22
    });

    const totemG = new THREE.Group();
    // Tight bottom-right foreground: top at y=7.30 (Y=72.5%), extends cleanly below Y=100%!
    totemG.position.set(-115.80, 6.18, 43.0);
    totemG.rotation.y = -0.05; // Shows subtle bright silver-white left aluminum edge extrusion!
    heroRoot.add(totemG);

    const tw = 1.90;
    const th = 2.24; // top = 6.18 + 1.12 = 7.30m; bottom = 5.06m (strictly past bottom of frame!)
    const td = 0.20;
    // Sleek burgundy-maroon aluminum sign cabinet (zero bulky concrete plinth!)
    addMesh(new THREE.BoxGeometry(tw, th, td), totemBodyMat, 0, 0, 0, 0, 0, 0, 1, 1, 1, totemG);
    // Crisp brushed silver-white aluminum outer side & top trim framing (authentic photo detail!)
    addMesh(new THREE.BoxGeometry(0.045, th + 0.02, td + 0.02), totemTrimMat, -tw * 0.5 - 0.015, 0, 0, 0, 0, 0, 1, 1, 1, totemG);
    addMesh(new THREE.BoxGeometry(0.045, th + 0.02, td + 0.02), totemTrimMat, tw * 0.5 + 0.015, 0, 0, 0, 0, 0, 1, 1, 1, totemG);
    addMesh(new THREE.BoxGeometry(tw + 0.07, 0.04, td + 0.02), totemTrimMat, 0, th * 0.5 + 0.01, 0, 0, 0, 0, 1, 1, 1, totemG);
    // Ultra-crisp ONECARD PREFERRED PARKING front sign face
    addMesh(new THREE.PlaneGeometry(tw - 0.02, th - 0.02), totemFaceMat, 0, 0, td * 0.5 + 0.008, 0, 0, 0, 1, 1, 1, totemG);
  }

  // ==========================================================================
  // 9. THICKER TAPERED FOREGROUND-LEFT GALVANIZED TWIN-ARM LIGHT POLE
  //    w/ Cast Collar, Angled Lower Bracing Struts & Detailed LED Luminaires
  //    Target NDC: Shaft X = 32..34%, Head Y = 45..53%, Arms X = 24.5..43.5%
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

      // Subtle weathered galvanized steel spangle texture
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
      emissiveIntensity: 0.48,
      roughness: 0.22
    });

    const poleG = new THREE.Group();
    poleG.position.set(-120.25, 0, 41.6);
    heroRoot.add(poleG);

    // Thicker tapered foreground-left galvanized steel shaft (y = 5.30..8.95)
    const shaftBot = 5.30;
    const shaftTop = 8.95;
    const shaftH = shaftTop - shaftBot;
    addMesh(new THREE.CylinderGeometry(0.066, 0.118, shaftH, 14), galvPoleMat, 0, shaftBot + shaftH * 0.5, 0, 0, 0, 0, 1, 1, 1, poleG);

    // Subtle grounded AO shadow disc at deck level (for free-roaming walkers on drop-off deck)
    addMesh(new THREE.PlaneGeometry(0.85, 0.85), radialAoMat, 0, dropY + 0.027, 0, -Math.PI * 0.5, 0, 0, 1, 1, 1, poleG);

    // Cast-aluminum top mounting collar sleeve & bolted clamping rings
    addMesh(new THREE.CylinderGeometry(0.092, 0.096, 0.26, 12), luminaireBodyMat, 0, shaftTop - 0.05, 0, 0, 0, 0, 1, 1, 1, poleG);
    addMesh(new THREE.CylinderGeometry(0.112, 0.112, 0.045, 12), darkCharcoalSteelMat, 0, shaftTop + 0.06, 0, 0, 0, 0, 1, 1, 1, poleG);
    addMesh(new THREE.CylinderGeometry(0.088, 0.092, 0.08, 12), luminaireBodyMat, 0, shaftTop + 0.10, 0, 0, 0, 0, 1, 1, 1, poleG);

    // Twin upward-sweeping bracket arms + diagonal bracing struts + sculpted LED cobra-head luminaires
    const headG = new THREE.Group();
    headG.position.set(0, shaftTop - 0.04, 0);
    headG.rotation.y = -0.14; // Authentic slight 3D foreshortening matching real photo!
    poleG.add(headG);

    for (const side of [-1, 1]) {
      const armTilt = side === -1 ? 0.34 : 0.26; // Subtle natural perspective spread
      const armLen = 1.05;
      const armMidX = side * (Math.cos(armTilt) * armLen * 0.5 + 0.06);
      const armMidY = Math.sin(armTilt) * armLen * 0.5 + 0.02;

      // Primary tubular galvanized bracket arm
      addMesh(
        new THREE.CylinderGeometry(0.032, 0.040, armLen, 10),
        galvPoleMat,
        armMidX,
        armMidY,
        0,
        0,
        0,
        side * (Math.PI * 0.5 - armTilt),
        1,
        1,
        1,
        headG
      );

      // Diagonal tubular lower bracing strut (authentic twin-arm highway/carpark fixture detail!)
      addMesh(
        new THREE.CylinderGeometry(0.018, 0.022, 0.72, 8),
        galvPoleMat,
        side * 0.34,
        -0.02,
        0,
        0,
        0,
        side * 0.96,
        1,
        1,
        1,
        headG
      );

      // Sculpted aerodynamic die-cast aluminum LED street luminaire head at arm tip
      const lumG = new THREE.Group();
      lumG.position.set(side * (Math.cos(armTilt) * armLen + 0.22), Math.sin(armTilt) * armLen + 0.08, 0);
      lumG.rotation.z = side * (armTilt * 0.72);
      headG.add(lumG);

      // Main flat cobra-head aluminum body + tapered rear mounting neck
      addMesh(new THREE.BoxGeometry(0.58, 0.085, 0.25), luminaireBodyMat, 0, 0.02, 0, 0, 0, 0, 1, 1, 1, lumG);
      addMesh(new THREE.BoxGeometry(0.24, 0.075, 0.14), darkCharcoalSteelMat, -side * 0.32, -0.01, 0, 0, 0, 0, 1, 1, 1, lumG);
      // Recessed upper heatsink fin plate
      addMesh(new THREE.BoxGeometry(0.46, 0.035, 0.21), darkCharcoalSteelMat, side * 0.02, 0.065, 0, 0, 0, 0, 1, 1, 1, lumG);
      // Bright frosted LED optical diffuser lens underneath
      addMesh(new THREE.BoxGeometry(0.48, 0.028, 0.19), luminaireLensMat, side * 0.03, -0.025, 0, 0, 0, 0, 1, 1, 1, lumG);
    }
  }

  function update(_dt, elapsed) {
    if (skyVistaMat && skyVistaMat.uniforms && skyVistaMat.uniforms.uTime) {
      skyVistaMat.uniforms.uTime.value = elapsed || 0;
    }
  }

  return { group, update };
}
