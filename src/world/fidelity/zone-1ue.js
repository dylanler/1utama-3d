// Stage 3 Fidelity World 3D Module: 1 Utama E (LG – 3F)
// Photo-matched against 2025 1 Utama walkthrough video (seg-03, seg-05, seg-08 & extracted 720p frames).
// Strictly additive, zero core file edits, shared geometries/materials for 60 FPS batching.

function makeCanvasTex(THREE, w, h, drawFn, repeatX = 1, repeatY = 1) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  drawFn(ctx, w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  return tex;
}

// 1UE 4-Panel Color-Coded Hanging Directional Sign (verified 00:31:51, 01:05:09, 01:56:27)
function create1UEHangingSignTex(THREE, floorCode, leftLines, midTop, rightLines) {
  return makeCanvasTex(THREE, 512, 128, (ctx, w, h) => {
    // 4 panels: Navy | Burgundy | Dark Charcoal (Floor Badge) | Burnt Orange
    const p1 = 152, p2 = 104, p3 = 104, p4 = w - p1 - p2 - p3;

    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, p1, h);
    ctx.fillStyle = '#7f1d1d';
    ctx.fillRect(p1, 0, p2, h);
    ctx.fillStyle = '#141518';
    ctx.fillRect(p1 + p2, 0, p3, h);
    ctx.fillStyle = '#c2410c';
    ctx.fillRect(p1 + p2 + p3, 0, p4, h);

    // Subtle vertical panel dividers
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.fillRect(p1 - 1, 0, 2, h);
    ctx.fillRect(p1 + p2 - 1, 0, 2, h);
    ctx.fillRect(p1 + p2 + p3 - 1, 0, 2, h);

    ctx.fillStyle = '#ffffff';
    ctx.textBaseline = 'middle';

    // Left Navy Panel
    ctx.textAlign = 'left';
    ctx.font = '700 18px "Inter", Arial, sans-serif';
    ctx.fillText(leftLines[0] || 'Promenade', 14, 34);
    ctx.fillText(leftLines[1] || 'Centre Court', 14, 62);
    ctx.font = '900 28px Arial, sans-serif';
    ctx.fillText('←', 14, 98);

    // Mid-Left Burgundy Panel
    ctx.textAlign = 'center';
    ctx.font = '700 17px "Inter", Arial, sans-serif';
    ctx.fillText(midTop || 'Lift • WC', p1 + p2 * 0.5, 42);
    ctx.font = '900 26px Arial, sans-serif';
    ctx.fillText('↑', p1 + p2 * 0.5, 88);

    // Center Charcoal Panel with gold 3-bar E emblem + Floor Code
    const cx = p1 + p2 + p3 * 0.5;
    ctx.fillStyle = '#eab308';
    ctx.fillRect(cx - 12, 16, 24, 4);
    ctx.fillRect(cx - 12, 24, 18, 4);
    ctx.fillRect(cx - 12, 32, 24, 4);
    ctx.fillStyle = '#d4d4d8';
    ctx.font = '700 11px Arial, sans-serif';
    ctx.fillText('1 UTAMA E', cx, 48);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 44px "Inter", Arial, sans-serif';
    ctx.fillText(floorCode, cx, 92);

    // Right Burnt-Orange Panel
    const rx = p1 + p2 + p3 + 14;
    ctx.textAlign = 'left';
    ctx.font = '700 18px "Inter", Arial, sans-serif';
    ctx.fillText(rightLines[0] || 'Escalator', rx, 34);
    ctx.fillText(rightLines[1] || 'WindLab', rx, 62);
    ctx.font = '900 28px Arial, sans-serif';
    ctx.fillText('↑', rx + 8, 98);
  });
}

// 1UE Diamond-Inlay Off-White Porcelain Floor Texture (verified 00:31:51, 01:05:21, 01:56:27)
function create1UEDiamondFloorTex(THREE) {
  return makeCanvasTex(
    THREE,
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = '#f4f1ea';
      ctx.fillRect(0, 0, w, h);

      // Subtle 2x2 porcelain tile grout lines
      ctx.strokeStyle = 'rgba(180, 172, 158, 0.35)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(w * 0.5, 0);
      ctx.lineTo(w * 0.5, h);
      ctx.moveTo(0, h * 0.5);
      ctx.lineTo(w, h * 0.5);
      ctx.strokeRect(1, 1, w - 2, h - 2);
      ctx.stroke();

      // Rotated small diamond colored accent tiles at tile corners
      const colors = ['#b94a3e', '#d4a843', '#5b7fa6', '#6b7280'];
      const pts = [
        [64, 64, colors[0]],
        [192, 64, colors[1]],
        [64, 192, colors[2]],
        [192, 192, colors[3]]
      ];
      for (const [px, py, col] of pts) {
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(Math.PI / 4);
        ctx.fillStyle = col;
        ctx.fillRect(-10, -10, 20, 20);
        ctx.restore();
      }
    },
    18,
    7
  );
}

export function build(ctx) {
  const { THREE, group } = ctx;
  const animatedObjects = [];
  const animatedRefs = {};

  // ---- Shared Reusable Materials ----
  const whiteMat = new THREE.MeshStandardMaterial({ color: '#f4f1ea', roughness: 0.38, metalness: 0.04 });
  const darkCharcoalMat = new THREE.MeshStandardMaterial({ color: '#1b1d22', roughness: 0.42, metalness: 0.25 });
  const steelMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.24, metalness: 0.85 });
  const walnutMat = new THREE.MeshStandardMaterial({ color: '#5c3d28', roughness: 0.52, metalness: 0.05 });
  const oakMat = new THREE.MeshStandardMaterial({ color: '#c4a47c', roughness: 0.48, metalness: 0.05 });
  const yellowTactileMat = new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.45, metalness: 0.08 });
  const oliveGoldMat = new THREE.MeshStandardMaterial({ color: '#9b9e4c', roughness: 0.24, metalness: 0.35 });
  const concreteGreyMat = new THREE.MeshStandardMaterial({ color: '#8c9094', roughness: 0.78, metalness: 0.04 });
  const limeBenchMat = new THREE.MeshStandardMaterial({ color: '#84cc16', roughness: 0.38, metalness: 0.12 });
  const pinkBenchMat = new THREE.MeshStandardMaterial({ color: '#d8a7b1', roughness: 0.44, metalness: 0.06 });
  const leafGreenMat = new THREE.MeshStandardMaterial({ color: '#2d6a4f', roughness: 0.65, metalness: 0.02 });
  const keluarMat = new THREE.MeshBasicMaterial({
    map: makeCanvasTex(THREE, 256, 64, (c, w, h) => {
      c.fillStyle = '#0f766e';
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#ffffff';
      c.font = '900 34px Arial, sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText('KELUAR  →', w * 0.5, h * 0.52);
    })
  });
  const warmFairyMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.8, 0.9), toneMapped: false });

  // Helper: add non-shadow-casting mesh cleanly
  const addMesh = (parent, geo, mat, x, y, z, rx = 0, ry = 0, rz = 0) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (rx) m.rotation.x = rx;
    if (ry) m.rotation.y = ry;
    if (rz) m.rotation.z = rz;
    m.castShadow = false;
    m.receiveShadow = false;
    parent.add(m);
    return m;
  };

  // =========================================================================
  // 1. GF 1UE SIGNATURE CEILING WAVE, DIAMOND FLOOR & GLOWING LED RINGS (y=6)
  // =========================================================================
  {
    const yGF = 6.0;
    const waveCols = ['#c83e2b', '#e06c28', '#f59e0b', '#2b4b8c', '#1e293b'];
    const waveMats = waveCols.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.42, metalness: 0.08 }));
    const whiteBaffleMat = new THREE.MeshStandardMaterial({ color: '#eae8e2', roughness: 0.46, metalness: 0.06 });
    const ledStripMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.9, 1.95, 2.1), toneMapped: false });

    const sideSlatGeo = new THREE.BoxGeometry(0.14, 0.34, 5.2);
    const waveSlatGeo = new THREE.BoxGeometry(0.16, 0.42, 4.4);
    const ledBarGeo = new THREE.BoxGeometry(0.08, 0.06, 2.2);

    let idx = 0;
    for (let bx = -179.5; bx <= -133.5; bx += 1.5) {
      const inEscWell = bx >= -148.8 && bx <= -134.0;
      if (inEscWell) {
        // Flanking white slats on North & South outside escalator well
        addMesh(group, sideSlatGeo, whiteBaffleMat, bx, yGF + 5.15, -6.4);
        addMesh(group, sideSlatGeo, whiteBaffleMat, bx, yGF + 5.15, 6.4);
      } else {
        // Sinuous undulating rainbow central spine wave (verified 01:56:27, 00:31:51)
        const waveZ = Math.sin(bx * 0.16) * 2.4;
        addMesh(group, waveSlatGeo, waveMats[idx % waveMats.length], bx, yGF + 5.04, waveZ);
        addMesh(group, sideSlatGeo, whiteBaffleMat, bx, yGF + 5.16, waveZ - 5.2);
        addMesh(group, sideSlatGeo, whiteBaffleMat, bx, yGF + 5.16, waveZ + 5.2);
        if (idx % 3 === 0) {
          addMesh(group, ledBarGeo, ledStripMat, bx, yGF + 4.82, waveZ);
        }
      }
      idx++;
    }

    // GF 1UE Suspended Glowing LED Ring Chandeliers (warm yellow, electric blue, magenta-purple)
    const gfRings = [
      { x: -172.5, z: -2.2, r: 2.3, col: new THREE.Color(2.3, 1.85, 0.55) },
      { x: -162.0, z: 1.8, r: 2.8, col: new THREE.Color(0.45, 1.55, 2.5) },
      { x: -152.5, z: -3.2, r: 2.2, col: new THREE.Color(2.2, 0.55, 1.85) }
    ];
    const cableGeo = new THREE.CylinderGeometry(0.015, 0.015, 1.15, 6);
    for (const h of gfRings) {
      const ringMat = new THREE.MeshBasicMaterial({ color: h.col, toneMapped: false });
      const ringGeo = new THREE.TorusGeometry(h.r, 0.09, 10, 48);
      addMesh(group, ringGeo, ringMat, h.x, yGF + 4.38, h.z, Math.PI / 2);
      for (let k = 0; k < 3; k++) {
        const a = (k / 3) * Math.PI * 2;
        addMesh(group, cableGeo, steelMat, h.x + Math.cos(a) * h.r, yGF + 4.96, h.z + Math.sin(a) * h.r);
      }
    }

    // GF 1UE Diamond-Inlay Off-White Porcelain Floor Runner (west concourse clear of escalator well & Giant Chess)
    const diamondFloorMat = new THREE.MeshStandardMaterial({
      map: create1UEDiamondFloorTex(THREE),
      roughness: 0.18,
      metalness: 0.05
    });
    const floorRunnerGeo = new THREE.PlaneGeometry(31.5, 25.0);
    addMesh(group, floorRunnerGeo, diamondFloorMat, -165.0, yGF + 0.014, -1.5, -Math.PI / 2);
  }

  // =========================================================================
  // 2. 1UE 4-PANEL COLOR-CODED HANGING DIRECTIONAL SIGNS (LG – 3F)
  // =========================================================================
  {
    const signConfigs = [
      { y: 0.0, code: 'LG', left: ['FlowRider', 'E-Street'], mid: 'Lift • WC', right: ['Escalator', 'MODU'] },
      { y: 6.0, code: 'GF', left: ['MRT Pintu B', 'Mixue'], mid: 'Lift • Surau', right: ['Escalator', 'SportsDirect'] },
      { y: 12.0, code: '1F', left: ['Promenade', 'Centre Court'], mid: 'Lift • WC', right: ['RollerWa', 'Game On'] },
      { y: 18.0, code: '2F', left: ['Promenade', 'Centre Court'], mid: 'Lift • WC', right: ['Escalator', 'WindLab'] },
      { y: 24.0, code: '3F', left: ['PJPAC L3', 'Terrace'], mid: 'Lift • WC', right: ['MRT View', 'TGV Link'] }
    ];
    const signBoxGeo = new THREE.BoxGeometry(0.14, 1.05, 4.2);
    const rodGeo = new THREE.CylinderGeometry(0.022, 0.022, 1.15, 6);

    for (const sc of signConfigs) {
      const tex = create1UEHangingSignTex(THREE, sc.code, sc.left, sc.mid, sc.right);
      const faceMat = new THREE.MeshBasicMaterial({ map: tex });
      const mats = [faceMat, faceMat, darkCharcoalMat, darkCharcoalMat, darkCharcoalMat, darkCharcoalMat];
      for (const sx of [-152.0, -168.5]) {
        addMesh(group, signBoxGeo, mats, sx, sc.y + 4.18, 0.0);
        addMesh(group, rodGeo, darkCharcoalMat, sx, sc.y + 5.22, -1.45);
        addMesh(group, rodGeo, darkCharcoalMat, sx, sc.y + 5.22, 1.45);
      }
    }
  }

  // =========================================================================
  // 3. GF 1UE MRT BANDAR UTAMA (PINTU B) 8-STEP STAIRCASE, WELCOME MURAL & CONCOURSE
  // =========================================================================
  {
    const yGF = 6.0;
    // 8-step cream-tiled staircase ascending gently toward West MRT Pintu B portal (x=-179.4..-182.2, z=-3.6..3.6)
    const stepGeo = new THREE.BoxGeometry(0.36, 0.14, 6.8);
    const tactileStripGeo = new THREE.BoxGeometry(0.28, 0.015, 6.8);
    for (let s = 0; s < 8; s++) {
      const sx = -179.4 - s * 0.34;
      const sy = yGF + 0.07 + s * 0.12;
      addMesh(group, stepGeo, whiteMat, sx, sy, 0.0);
    }
    // Yellow tactile warning strip at bottom landing
    addMesh(group, tactileStripGeo, yellowTactileMat, -178.95, yGF + 0.015, 0.0);

    // Twin stainless tubular handrails + center divider rail
    const railPostGeo = new THREE.CylinderGeometry(0.03, 0.03, 0.96, 8);
    const railBarGeo = new THREE.CylinderGeometry(0.032, 0.032, 3.15, 8);
    for (const rz of [-3.3, 0.0, 3.3]) {
      addMesh(group, railPostGeo, steelMat, -179.4, yGF + 0.55, rz);
      addMesh(group, railPostGeo, steelMat, -181.9, yGF + 1.42, rz);
      addMesh(group, railBarGeo, steelMat, -180.65, yGF + 1.48, rz, 0, 0, Math.PI / 2 - 0.33);
    }

    // Twin glowing green KELUAR exit signs above MRT stairs
    const keluarGeo = new THREE.BoxGeometry(0.12, 0.34, 1.35);
    addMesh(group, keluarGeo, [keluarMat, keluarMat, darkCharcoalMat, darkCharcoalMat, darkCharcoalMat, darkCharcoalMat], -181.8, yGF + 4.35, -2.2);
    addMesh(group, keluarGeo, [keluarMat, keluarMat, darkCharcoalMat, darkCharcoalMat, darkCharcoalMat, darkCharcoalMat], -181.8, yGF + 4.35, 2.2);

    // Full-wall Orange-Gold "1 UTAMA SHOPPING CENTRE" Welcome Mural flanking MRT portal (verified 02:01:39)
    const muralTex = makeCanvasTex(THREE, 512, 256, (c, w, h) => {
      const g = c.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, '#eab308');
      g.addColorStop(1, '#ea580c');
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#ffffff';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '900 42px "Inter", Arial, sans-serif';
      c.fillText('1 UTAMA', w * 0.5, h * 0.28);
      c.font = '800 24px Arial, sans-serif';
      c.fillText('SHOPPING CENTRE  •  IT’S ALL IN ONE', w * 0.5, h * 0.48);
      c.fillStyle = '#18181b';
      c.fillRect(36, h * 0.64, w - 72, 54);
      c.fillStyle = '#fef08a';
      c.font = '700 18px Arial, sans-serif';
      c.fillText('← ONE WORLD HOTEL  •  WINDLAB  •  FLOWRIDER  •  1PAY', w * 0.5, h * 0.64 + 27);
    });
    const muralGeo = new THREE.PlaneGeometry(5.6, 2.8);
    addMesh(group, muralGeo, new THREE.MeshStandardMaterial({ map: muralTex, roughness: 0.35 }), -182.35, yGF + 2.2, -7.8, 0, Math.PI / 2);

    // MRT Bandar Utama Station striped geometric wall art & fare-gate silhouette inside glass portal
    const mrtArtTex = makeCanvasTex(THREE, 512, 128, (c, w, h) => {
      c.fillStyle = '#1e293b';
      c.fillRect(0, 0, w, h);
      const stripes = ['#38bdf8', '#2563eb', '#facc15', '#ef4444'];
      for (let i = 0; i < 4; i++) {
        c.fillStyle = stripes[i];
        c.fillRect(0, i * 10, w, 6);
      }
      c.fillStyle = '#ffffff';
      c.font = '900 38px "Inter", Arial, sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText('BANDAR UTAMA STATION', w * 0.5, h * 0.58);
      c.font = '700 16px Arial, sans-serif';
      c.fillStyle = '#38bdf8';
      c.fillText('SBK09 KAJANG LINE  •  PLATFORM 1 & 2  •  PINTU B', w * 0.5, h * 0.86);
    });
    addMesh(group, new THREE.PlaneGeometry(7.2, 1.8), new THREE.MeshBasicMaterial({ map: mrtArtTex }), -182.65, yGF + 3.1, 0.0, 0, Math.PI / 2);

    // Security / Concierge Podium Desk beside Pasar Eatai & MRT stairs (verified 02:02:03)
    const deskBase = new THREE.BoxGeometry(0.75, 1.02, 1.45);
    const deskTop = new THREE.BoxGeometry(0.84, 0.07, 1.54);
    addMesh(group, deskBase, darkCharcoalMat, -178.4, yGF + 0.51, -14.2);
    addMesh(group, deskTop, oakMat, -178.4, yGF + 1.05, -14.2);
    // Red fire extinguisher beside desk
    addMesh(group, new THREE.CylinderGeometry(0.11, 0.11, 0.58, 10), new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.3 }), -178.4, yGF + 0.29, -15.15);
  }

  // =========================================================================
  // 4. GF 1UE HERO STOREFRONT & KIOSK 3D DETAILS (y = 6.0)
  // =========================================================================
  {
    const yGF = 6.0;

    // 4A. MIXUE (G627) — 3D Snow King Snowman Mascot Statue (verified 01:59:03)
    {
      const skX = -175.0, skZ = 17.6;
      const snowMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.22, metalness: 0.04 });
      const redCapeMat = new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.32 });
      const goldCrownMat = new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.25, metalness: 0.45 });
      addMesh(group, new THREE.CylinderGeometry(0.46, 0.52, 0.14, 16), redCapeMat, skX, yGF + 0.07, skZ);
      addMesh(group, new THREE.SphereGeometry(0.42, 16, 12), snowMat, skX, yGF + 0.52, skZ);
      addMesh(group, new THREE.SphereGeometry(0.32, 16, 12), snowMat, skX, yGF + 1.12, skZ);
      // Red cape cone behind body
      addMesh(group, new THREE.ConeGeometry(0.44, 0.72, 12), redCapeMat, skX, yGF + 0.56, skZ + 0.16);
      // Golden crown on head
      addMesh(group, new THREE.CylinderGeometry(0.16, 0.13, 0.16, 8), goldCrownMat, skX, yGF + 1.48, skZ);
      // Ice-cream scepter
      addMesh(group, new THREE.CylinderGeometry(0.025, 0.025, 1.05, 8), goldCrownMat, skX + 0.38, yGF + 0.72, skZ - 0.12);
      addMesh(group, new THREE.SphereGeometry(0.12, 12, 10), snowMat, skX + 0.38, yGF + 1.28, skZ - 0.12);
    }

    // 4B. YGF MALATANG (G621-G622) — Bright Canary-Yellow Column Wrap (verified 01:58:15)
    {
      const ygfTex = makeCanvasTex(THREE, 256, 512, (c, w, h) => {
        c.fillStyle = '#facc15';
        c.fillRect(0, 0, w, h);
        c.fillStyle = '#18181b';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.font = '900 54px "Noto Sans SC", Arial, sans-serif';
        c.fillText('楊', w * 0.5, 92);
        c.fillText('國', w * 0.5, 158);
        c.fillText('福', w * 0.5, 224);
        c.font = '800 28px Arial, sans-serif';
        c.fillText('YANGGUOFU', w * 0.5, 290);
        // Stylized hot mala bowl circle
        c.fillStyle = '#dc2626';
        c.beginPath();
        c.arc(w * 0.5, 400, 68, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = '#fef08a';
        c.font = '800 24px Arial, sans-serif';
        c.fillText('MALATANG', w * 0.5, 400);
      });
      const ygfMat = new THREE.MeshStandardMaterial({ map: ygfTex, roughness: 0.34 });
      addMesh(group, new THREE.BoxGeometry(0.88, 4.4, 0.88), ygfMat, -164.2, yGF + 2.2, -17.6);
    }

    // 4C. POP MART ROBO SHOP (GK602, x=-176.0, z=9.5) — Undulating Rainbow Vertical-Ribbon Slatted Wall (verified 02:02:27)
    {
      const ribbonCols = ['#1e3a8a', '#0d9488', '#22c55e', '#facc15', '#f97316', '#ef4444', '#a855f7'];
      const ribbonMats = ribbonCols.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.34, metalness: 0.08 }));
      const slatGeo = new THREE.BoxGeometry(0.14, 3.3, 0.32);
      for (let i = 0; i < 14; i++) {
        const rx = -178.6 + i * 0.38;
        const rz = 11.4 + Math.sin(i * 0.65) * 0.34;
        addMesh(group, slatGeo, ribbonMats[i % ribbonMats.length], rx, yGF + 1.65, rz);
      }
      // Neon "hello" speech-bubble topper
      const helloTex = makeCanvasTex(THREE, 256, 128, (c, w, h) => {
        c.fillStyle = '#3b0764';
        c.fillRect(0, 0, w, h);
        c.strokeStyle = '#facc15';
        c.lineWidth = 8;
        c.strokeRect(10, 10, w - 20, h - 20);
        c.fillStyle = '#fef08a';
        c.font = 'italic 900 58px Arial, sans-serif';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText('hello!', w * 0.5, h * 0.52);
      });
      addMesh(group, new THREE.BoxGeometry(1.5, 0.72, 0.14), new THREE.MeshBasicMaterial({ map: helloTex }), -176.0, yGF + 3.68, 11.4);
    }

    // 4D. PHOTOISM (GK601, x=-156.5, z=5.4) — Ivy & Warm Gold Fairy-Light Garland + Curved Pink/Blue LED Column (verified 02:03:39)
    {
      const garlandGeo = new THREE.BoxGeometry(3.4, 0.22, 0.24);
      addMesh(group, garlandGeo, leafGreenMat, -156.5, yGF + 2.86, 4.1);
      const bulbGeo = new THREE.SphereGeometry(0.045, 6, 6);
      for (let i = -4; i <= 4; i++) {
        addMesh(group, bulbGeo, warmFairyMat, -156.5 + i * 0.38, yGF + 2.74, 3.98);
      }
      // Tall curved pink/blue vertical LED screen column right beside Photoism
      const ledColTex = makeCanvasTex(THREE, 256, 512, (c, w, h) => {
        const g = c.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#ec4899');
        g.addColorStop(0.5, '#6366f1');
        g.addColorStop(1, '#38bdf8');
        c.fillStyle = g;
        c.fillRect(0, 0, w, h);
        c.fillStyle = '#ffffff';
        c.font = '900 34px Arial, sans-serif';
        c.textAlign = 'center';
        c.fillText('1 UTAMA E', w * 0.5, 110);
        c.font = '800 28px Arial, sans-serif';
        c.fillText('DISTRICT K', w * 0.5, 220);
        c.fillText('ROLLERWA', w * 0.5, 320);
        c.fillText('WINDLAB', w * 0.5, 410);
      });
      addMesh(group, new THREE.CylinderGeometry(0.46, 0.46, 4.2, 16), new THREE.MeshBasicMaterial({ map: ledColTex }), -153.2, yGF + 2.1, 5.4);
    }

    // 4E. MIL TOAST HOUSE (G613A-G613B, x=-139.1, z=-20.2) — Walnut Ribbed Bread Pillar, Pampas Planters & Stanchions (verified 02:04:15)
    {
      const px = -144.8, pz = -17.6;
      addMesh(group, new THREE.CylinderGeometry(0.48, 0.48, 4.2, 16), walnutMat, px, yGF + 2.1, pz);
      // Backlit golden circular bread-niche rings around pillar
      const goldGlowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.1, 1.65, 0.72), toneMapped: false });
      const nicheGeo = new THREE.TorusGeometry(0.50, 0.035, 8, 24);
      addMesh(group, nicheGeo, goldGlowMat, px, yGF + 1.5, pz, Math.PI / 2);
      addMesh(group, nicheGeo, goldGlowMat, px, yGF + 2.2, pz, Math.PI / 2);
      // Beige wooden menu podium + pampas planter boxes
      addMesh(group, new THREE.BoxGeometry(0.56, 1.08, 0.44), oakMat, -141.5, yGF + 0.54, -17.8);
      const pampasMat = new THREE.MeshStandardMaterial({ color: '#d8c5a3', roughness: 0.85 });
      for (const bx of [-143.2, -135.2]) {
        addMesh(group, new THREE.BoxGeometry(1.4, 0.55, 0.48), whiteMat, bx, yGF + 0.275, -18.0);
        addMesh(group, new THREE.ConeGeometry(0.28, 0.95, 8), pampasMat, bx - 0.3, yGF + 0.92, -18.0);
        addMesh(group, new THREE.ConeGeometry(0.24, 0.85, 8), pampasMat, bx + 0.3, yGF + 0.88, -18.0);
      }
    }

    // 4F. WILFORD (G610-G613, x=-153.8, z=20.2) — Yellow/Black Striped Ramp & Mini Electric Supercars (verified 02:04:15)
    {
      const rampTex = makeCanvasTex(THREE, 256, 128, (c, w, h) => {
        c.fillStyle = '#facc15';
        c.fillRect(0, 0, w, h);
        c.fillStyle = '#18181b';
        for (let x = -h; x < w + h; x += 48) {
          c.beginPath();
          c.moveTo(x, h);
          c.lineTo(x + 24, h);
          c.lineTo(x + 24 + h, 0);
          c.lineTo(x + h, 0);
          c.closePath();
          c.fill();
        }
      });
      addMesh(group, new THREE.BoxGeometry(4.6, 0.24, 1.8), new THREE.MeshStandardMaterial({ map: rampTex, roughness: 0.4 }), -153.8, yGF + 0.12, 17.9);
      const carBodyGeo = new THREE.BoxGeometry(1.25, 0.38, 0.68);
      const carCabGeo = new THREE.BoxGeometry(0.65, 0.24, 0.56);
      const carRedMat = new THREE.MeshStandardMaterial({ color: '#ef4444', roughness: 0.22, metalness: 0.55 });
      const carBlueMat = new THREE.MeshStandardMaterial({ color: '#2563eb', roughness: 0.22, metalness: 0.55 });
      addMesh(group, carBodyGeo, carRedMat, -155.0, yGF + 0.44, 17.9, 0, 0.22);
      addMesh(group, carCabGeo, darkCharcoalMat, -155.0, yGF + 0.72, 17.9, 0, 0.22);
      addMesh(group, carBodyGeo, carBlueMat, -152.5, yGF + 0.44, 17.9, 0, -0.25);
      addMesh(group, carCabGeo, darkCharcoalMat, -152.5, yGF + 0.72, 17.9, 0, -0.25);
    }

    // 4G. SPORTSDIRECT.COM (G602-G609) — Full-Height Pink/Magenta LED Video Wall & Busking Point (verified 01:56:51, 02:04:39)
    {
      const sdLedTex = makeCanvasTex(THREE, 256, 512, (c, w, h) => {
        const g = c.createLinearGradient(0, 0, w, h);
        g.addColorStop(0, '#ec4899');
        g.addColorStop(0.55, '#db2777');
        g.addColorStop(1, '#7c3aed');
        c.fillStyle = g;
        c.fillRect(0, 0, w, h);
        c.fillStyle = '#ffffff';
        c.textAlign = 'center';
        c.font = 'italic 900 32px Arial, sans-serif';
        c.fillText('SPORTS', w * 0.5, 130);
        c.fillText('DIRECT', w * 0.5, 172);
        c.font = '800 22px Arial, sans-serif';
        c.fillStyle = '#fef08a';
        c.fillText('NEW SEASON', w * 0.5, 290);
        c.fillText('RUNNING &', w * 0.5, 330);
        c.fillText('FOOTBALL', w * 0.5, 370);
      });
      const sdLedMat = new THREE.MeshBasicMaterial({ map: sdLedTex });
      const sdWall = new THREE.Mesh(new THREE.BoxGeometry(3.2, 4.4, 0.16), [darkCharcoalMat, darkCharcoalMat, darkCharcoalMat, darkCharcoalMat, sdLedMat, sdLedMat]);
      sdWall.position.set(-146.2, yGF + 2.25, 19.65);
      sdWall.castShadow = false;
      group.add(sdWall);
      animatedObjects.push(sdWall);
      animatedRefs.sdLedMat = sdLedMat;

      // Busking / Live Music Spot (verified 01:56:51–01:57:15 & 02:03:51)
      const bpX = -149.2, bpZ = 13.8;
      const purpleSignMat = new THREE.MeshBasicMaterial({
        map: makeCanvasTex(THREE, 256, 256, (c, w, h) => {
          c.fillStyle = '#6d28d9';
          c.fillRect(0, 0, w, h);
          c.fillStyle = '#ffffff';
          c.textAlign = 'center';
          c.textBaseline = 'middle';
          c.font = '900 38px Arial, sans-serif';
          c.fillText('Busking', w * 0.5, h * 0.40);
          c.fillText('Point', w * 0.5, h * 0.62);
        })
      });
      addMesh(group, new THREE.CylinderGeometry(0.03, 0.03, 1.55, 8), steelMat, bpX - 1.1, yGF + 0.78, bpZ);
      addMesh(group, new THREE.CylinderGeometry(0.36, 0.36, 0.06, 16), purpleSignMat, bpX - 1.1, yGF + 1.65, bpZ, Math.PI / 2);
      // Roland keyboard on X-stand + amp
      addMesh(group, new THREE.BoxGeometry(1.15, 0.10, 0.34), darkCharcoalMat, bpX, yGF + 0.86, bpZ);
      addMesh(group, new THREE.BoxGeometry(0.95, 0.03, 0.14), whiteMat, bpX, yGF + 0.92, bpZ - 0.06);
      addMesh(group, new THREE.BoxGeometry(0.06, 0.84, 0.06), darkCharcoalMat, bpX - 0.38, yGF + 0.42, bpZ);
      addMesh(group, new THREE.BoxGeometry(0.06, 0.84, 0.06), darkCharcoalMat, bpX + 0.38, yGF + 0.42, bpZ);
      addMesh(group, new THREE.BoxGeometry(0.46, 0.52, 0.36), darkCharcoalMat, bpX + 0.92, yGF + 0.26, bpZ + 0.12);
    }

    // 4H. GF 1UE Digital Directory Totems & Paired Walnut Slatted Benches (verified 01:56:27, 02:02:03)
    {
      const totemScrTex = makeCanvasTex(THREE, 256, 512, (c, w, h) => {
        c.fillStyle = '#0f172a';
        c.fillRect(0, 0, w, h);
        c.fillStyle = '#eab308';
        c.fillRect(0, 0, w, 64);
        c.fillStyle = '#18181b';
        c.font = '900 28px Arial, sans-serif';
        c.textAlign = 'center';
        c.fillText('1 UTAMA E', w * 0.5, 42);
        c.fillStyle = '#38bdf8';
        c.font = '700 22px Arial, sans-serif';
        c.fillText('DIRECTORY', w * 0.5, 118);
        c.fillStyle = '#e2e8f0';
        c.font = '600 18px Arial, sans-serif';
        ['LG • FlowRider', 'GF • MRT Pintu B', '1F • RollerWa', '2F • WindLab', '2F • PJPAC'].forEach((t, i) => {
          c.fillText(t, w * 0.5, 185 + i * 54);
        });
      });
      const totemBodyGeo = new THREE.BoxGeometry(0.72, 2.05, 0.22);
      const totemScrMat = new THREE.MeshBasicMaterial({ map: totemScrTex });
      const totemMats = [darkCharcoalMat, darkCharcoalMat, darkCharcoalMat, darkCharcoalMat, totemScrMat, totemScrMat];
      addMesh(group, totemBodyGeo, totemMats, -150.5, yGF + 1.025, -5.0, 0, Math.PI / 2);
      addMesh(group, totemBodyGeo, totemMats, -173.5, yGF + 1.025, -5.0, 0, Math.PI / 2);

      // Paired dark-walnut slatted wooden mall benches with armrests
      const benchSeatGeo = new THREE.BoxGeometry(2.2, 0.10, 0.62);
      const benchLegGeo = new THREE.BoxGeometry(0.10, 0.44, 0.58);
      for (const bx of [-161.5, -158.0]) {
        addMesh(group, benchSeatGeo, walnutMat, bx, yGF + 0.46, -8.2);
        addMesh(group, benchLegGeo, darkCharcoalMat, bx - 0.9, yGF + 0.22, -8.2);
        addMesh(group, benchLegGeo, darkCharcoalMat, bx + 0.9, yGF + 0.22, -8.2);
      }
    }

    // 4I. GIANT CHESS COURTYARD — Frosted-Glass Lightwell Parapet & Multi-Story Chevron Seafoam-Green Louver Fins (verified 02:05:10–02:05:39)
    {
      const frostGlassMat = new THREE.MeshPhysicalMaterial({
        color: '#e2e8f0',
        transparent: true,
        opacity: 0.42,
        roughness: 0.48,
        metalness: 0.08,
        side: THREE.DoubleSide
      });
      const seafoamFinMat = new THREE.MeshPhysicalMaterial({
        color: '#87b5a5',
        transparent: true,
        opacity: 0.68,
        roughness: 0.34,
        metalness: 0.18,
        side: THREE.DoubleSide
      });
      // Frosted glass parapet around Giant Chess courtyard edges
      addMesh(group, new THREE.BoxGeometry(6.4, 1.05, 0.08), frostGlassMat, -139.0, yGF + 0.525, 7.6);
      addMesh(group, new THREE.BoxGeometry(6.4, 0.06, 0.10), steelMat, -139.0, yGF + 1.06, 7.6);
      addMesh(group, new THREE.BoxGeometry(0.08, 1.05, 7.2), frostGlassMat, -142.3, yGF + 0.525, 11.2);
      addMesh(group, new THREE.BoxGeometry(0.10, 0.06, 7.2), steelMat, -142.3, yGF + 1.06, 11.2);

      // Multi-story chevron-kinked seafoam-green louvered glass fins cantilevering off white facade (GF -> 2F)
      const finHalfGeo = new THREE.BoxGeometry(0.09, 4.4, 0.78);
      for (let lvl = 0; lvl < 3; lvl++) {
        const ly = yGF + lvl * 6.0;
        for (let f = -3; f <= 3; f++) {
          const fx = -139.0 + f * 0.96;
          addMesh(group, finHalfGeo, seafoamFinMat, fx, ly + 1.8, 15.25, 0, 0, -0.22);
          addMesh(group, finHalfGeo, seafoamFinMat, fx + 0.35, ly + 4.8, 15.25, 0, 0, 0.22);
        }
      }
    }
  }

  // =========================================================================
  // 5. 1F 1UE DISTRICT K UPGRADES (y = 12.0)
  // =========================================================================
  {
    const y1F = 12.0;

    // 5A. MISSION-Q (F625, x=-130.8, z=15.0) — Iconic Yellow Rounded Portal in Concrete Grey Frame (verified 01:03:57)
    {
      const mqYellowMat = new THREE.MeshStandardMaterial({ color: '#e5e022', roughness: 0.34 });
      addMesh(group, new THREE.BoxGeometry(0.42, 4.4, 4.8), concreteGreyMat, -131.35, y1F + 2.2, 15.0);
      addMesh(group, new THREE.BoxGeometry(0.48, 3.6, 0.34), mqYellowMat, -131.42, y1F + 1.8, 13.0);
      addMesh(group, new THREE.BoxGeometry(0.48, 3.6, 0.34), mqYellowMat, -131.42, y1F + 1.8, 17.0);
      addMesh(group, new THREE.BoxGeometry(0.48, 0.36, 4.34), mqYellowMat, -131.42, y1F + 3.65, 15.0);
    }

    // 5B. GAME ON SPORTS HUB (F601, x=-174.0, z=-20.2) — Concentric Rainbow LED Arch Tunnel (verified 01:12:57)
    {
      const archCols = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#3b82f6', '#8b5cf6'];
      for (let i = 0; i < archCols.length; i++) {
        const mat = new THREE.MeshBasicMaterial({ color: archCols[i] });
        const archGeo = new THREE.TorusGeometry(2.15 - i * 0.14, 0.065, 8, 28, Math.PI);
        addMesh(group, archGeo, mat, -174.0, y1F + 1.65, -18.3 - i * 0.24);
      }
    }

    // 5C. ROLLERWA (F603A) — Self-Ticketing Kiosk & Red Retractable Stanchions (verified 01:05:57)
    {
      addMesh(group, new THREE.BoxGeometry(0.62, 1.55, 0.45), darkCharcoalMat, -166.5, y1F + 0.775, -5.2);
      const stanchPostGeo = new THREE.CylinderGeometry(0.03, 0.03, 0.92, 8);
      const beltMat = new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.5 });
      for (let i = 0; i < 3; i++) {
        addMesh(group, stanchPostGeo, steelMat, -166.5 + i * 1.4, y1F + 0.46, -3.6);
      }
      addMesh(group, new THREE.BoxGeometry(2.8, 0.06, 0.02), beltMat, -165.1, y1F + 0.84, -3.6);
    }

    // 5D. 1UE OLIVE-GOLD LIFT CORE (x=-178.4, z=14.5) — Glossy Olive-Gold Surround & Floor Numerals (1F, 2F, 3F)
    {
      const liftFloors = [
        { y: 12.0, num: '1' },
        { y: 18.0, num: '2' },
        { y: 24.0, num: '3' }
      ];
      const jambGeo = new THREE.BoxGeometry(0.32, 4.2, 0.58);
      const headerGeo = new THREE.BoxGeometry(0.32, 0.95, 3.8);
      const numPlateGeo = new THREE.PlaneGeometry(0.72, 0.72);
      for (const lf of liftFloors) {
        addMesh(group, jambGeo, oliveGoldMat, -176.7, lf.y + 2.1, 12.85);
        addMesh(group, jambGeo, oliveGoldMat, -176.7, lf.y + 2.1, 16.15);
        addMesh(group, headerGeo, oliveGoldMat, -176.7, lf.y + 3.72, 14.5);
        const numTex = makeCanvasTex(THREE, 128, 128, (c, w, h) => {
          c.fillStyle = '#9b9e4c';
          c.fillRect(0, 0, w, h);
          c.fillStyle = '#18181b';
          c.font = '900 84px "Inter", Arial, sans-serif';
          c.textAlign = 'center';
          c.textBaseline = 'middle';
          c.fillText(lf.num, w * 0.5, h * 0.54);
        });
        addMesh(group, numPlateGeo, new THREE.MeshStandardMaterial({ map: numTex, roughness: 0.25 }), -176.52, lf.y + 3.72, 14.5, 0, Math.PI / 2);
      }
    }

    // 5E. 1F 1UE Lime-Green & Dusty-Pink Slatted Benches + White Fiddle-Leaf Planters (verified 01:05:21, 01:07:57)
    {
      const seatGeo = new THREE.BoxGeometry(2.1, 0.10, 0.58);
      const legGeo = new THREE.BoxGeometry(0.08, 0.44, 0.54);
      const potGeo = new THREE.CylinderGeometry(0.38, 0.32, 0.68, 12);
      const bushGeo = new THREE.SphereGeometry(0.46, 10, 8);
      for (const bx of [-160.0, -153.5]) {
        addMesh(group, seatGeo, limeBenchMat, bx, y1F + 0.46, 13.8);
        addMesh(group, legGeo, darkCharcoalMat, bx - 0.85, y1F + 0.22, 13.8);
        addMesh(group, legGeo, darkCharcoalMat, bx + 0.85, y1F + 0.22, 13.8);
      }
      addMesh(group, potGeo, whiteMat, -156.8, y1F + 0.34, 13.8);
      addMesh(group, bushGeo, leafGreenMat, -156.8, y1F + 1.02, 13.8);

      // Dusty-pink slatted bench opposite olive-gold lift core
      addMesh(group, seatGeo, pinkBenchMat, -169.5, y1F + 0.46, 13.8);
      addMesh(group, legGeo, darkCharcoalMat, -170.35, y1F + 0.22, 13.8);
      addMesh(group, legGeo, darkCharcoalMat, -168.65, y1F + 0.22, 13.8);
    }
  }

  // =========================================================================
  // 6. 2F 1UE NEXTGEN CAROUSEL, DECEMBER WAY KIDSPARK & CORRIDOR DETAILS (y=18)
  // =========================================================================
  {
    const y2F = 18.0;

    // 6A. NEXTGEN (S603-S610, x=-152.7, z=-20.2) — Glowing Pastel Mini-Carousel + "Happy Memories" Pillar (verified 00:31:52–00:32:02)
    {
      const carousel = new THREE.Group();
      carousel.position.set(-152.5, y2F, -17.6);
      const baseMat = new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.3 });
      const poleMat = new THREE.MeshStandardMaterial({ color: '#ec4899', roughness: 0.28 });
      const roofRedMat = new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.32 });
      const horseMats = [
        new THREE.MeshStandardMaterial({ color: '#a855f7', roughness: 0.3 }),
        new THREE.MeshStandardMaterial({ color: '#f472b6', roughness: 0.3 }),
        new THREE.MeshStandardMaterial({ color: '#38bdf8', roughness: 0.3 }),
        new THREE.MeshStandardMaterial({ color: '#fde047', roughness: 0.3 })
      ];
      addMesh(carousel, new THREE.CylinderGeometry(1.18, 1.25, 0.22, 20), baseMat, 0, 0.11, 0);
      addMesh(carousel, new THREE.CylinderGeometry(0.18, 0.22, 2.25, 12), poleMat, 0, 1.25, 0);
      addMesh(carousel, new THREE.ConeGeometry(1.26, 0.68, 16), roofRedMat, 0, 2.68, 0);
      addMesh(carousel, new THREE.TorusGeometry(1.22, 0.05, 8, 28), warmFairyMat, 0, 2.34, 0, Math.PI / 2);

      const horseBodyGeo = new THREE.BoxGeometry(0.54, 0.28, 0.22);
      const horsePoleGeo = new THREE.CylinderGeometry(0.02, 0.02, 2.1, 6);
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2;
        const hx = Math.cos(a) * 0.78;
        const hz = Math.sin(a) * 0.78;
        addMesh(carousel, horsePoleGeo, steelMat, hx, 1.24, hz);
        addMesh(carousel, horseBodyGeo, horseMats[i], hx, 0.92 + (i % 2) * 0.18, hz, 0, -a + Math.PI / 2);
      }
      group.add(carousel);
      animatedObjects.push(carousel);
      animatedRefs.nextGenCarousel = carousel;

      // White pillar with "HAPPY MEMORIES IN THE MAKING" colorful dot graphic (from 2f_nextgen_inside.jpg)
      const pillarTex = makeCanvasTex(THREE, 256, 512, (c, w, h) => {
        c.fillStyle = '#f3f1ec';
        c.fillRect(0, 0, w, h);
        const dotCols = ['#22c55e', '#facc15', '#ec4899', '#3b82f6', '#f97316'];
        for (let i = 0; i < 10; i++) {
          c.fillStyle = dotCols[i % dotCols.length];
          c.beginPath();
          c.arc(64 + (i % 3) * 64, 52 + i * 32, 12, 0, Math.PI * 2);
          c.fill();
        }
        c.fillStyle = '#18181b';
        c.textAlign = 'center';
        c.font = '800 24px Arial, sans-serif';
        c.fillText('HAPPY', w * 0.5, 396);
        c.fillText('MEMORIES', w * 0.5, 428);
        c.font = '600 15px Arial, sans-serif';
        c.fillStyle = '#52525b';
        c.fillText('IN THE MAKING', w * 0.5, 458);
      });
      addMesh(group, new THREE.BoxGeometry(0.72, 4.4, 0.72), new THREE.MeshStandardMaterial({ map: pillarTex, roughness: 0.4 }), -156.8, y2F + 2.2, -17.6);
    }

    // 6B. DECEMBER WAY KIDSPARK (2F 1UE, x=-135.4, z=-8.6) — Rainbow Arch & 4 Mini Electric Ride-On Cars (verified 00:34:27)
    {
      const kx = -135.4, kz = -8.6;
      const archCols = ['#f472b6', '#facc15', '#38bdf8'];
      for (let i = 0; i < 3; i++) {
        addMesh(group, new THREE.TorusGeometry(1.55 - i * 0.14, 0.06, 8, 24, Math.PI), new THREE.MeshStandardMaterial({ color: archCols[i], roughness: 0.3 }), kx, y2F + 1.55, kz, 0, Math.PI / 2);
      }
      const miniColors = ['#f472b6', '#facc15', '#38bdf8', '#a855f7'];
      const miniGeo = new THREE.BoxGeometry(0.86, 0.42, 0.52);
      for (let i = 0; i < 4; i++) {
        const mMat = new THREE.MeshStandardMaterial({ color: miniColors[i], roughness: 0.28 });
        addMesh(group, miniGeo, mMat, kx - 1.35 + i * 0.9, y2F + 0.24, kz + 1.75, 0, 0.15 * (i - 1.5));
      }
    }

    // 6C. 2F 1UE Pastel-Pink Park Benches & Fiddle-Leaf Fig Planters (verified 00:34:51)
    {
      const seatGeo = new THREE.BoxGeometry(2.0, 0.10, 0.58);
      const legGeo = new THREE.BoxGeometry(0.08, 0.44, 0.54);
      for (const bx of [-148.5, -158.0]) {
        addMesh(group, seatGeo, pinkBenchMat, bx, y2F + 0.46, 13.6);
        addMesh(group, legGeo, whiteMat, bx - 0.82, y2F + 0.22, 13.6);
        addMesh(group, legGeo, whiteMat, bx + 0.82, y2F + 0.22, 13.6);
      }
    }
  }

  // =========================================================================
  // 7. LG E-STREET (y = 0.0) & 3F PJPAC TERRACE / MRT OVERLOOK (y = 24.0)
  // =========================================================================
  {
    // 7A. LG E-Street Alfresco Warm Festoon String Lights & FlowRider Surfboard Display + MODU Hanok Lanterns
    const yLG = 0.0;
    const bulbGeo = new THREE.SphereGeometry(0.07, 6, 6);
    for (let x = -168.0; x <= -136.0; x += 4.0) {
      addMesh(group, bulbGeo, warmFairyMat, x, yLG + 4.45, -11.5);
      addMesh(group, bulbGeo, warmFairyMat, x, yLG + 4.45, 11.5);
    }
    // Colorful Surfboard Photo Rack beside FlowRider
    const boardCols = ['#38bdf8', '#facc15', '#ec4899'];
    const boardGeo = new THREE.BoxGeometry(0.46, 1.85, 0.07);
    for (let i = 0; i < 3; i++) {
      const bMat = new THREE.MeshStandardMaterial({ color: boardCols[i], roughness: 0.24 });
      addMesh(group, boardGeo, bMat, -168.2 + i * 0.58, yLG + 0.96, 5.6, -0.16, 0.12 * (i - 1));
    }
    // MODU Samgyetang (LG602) Warm Korean Paper Lanterns flanking entry
    const lanternMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.0, 1.45, 0.65), toneMapped: false });
    const lanternGeo = new THREE.SphereGeometry(0.24, 10, 8);
    addMesh(group, lanternGeo, lanternMat, -180.5, yLG + 3.15, -18.6);
    addMesh(group, lanternGeo, lanternMat, -174.9, yLG + 3.15, -18.6);

    // 7B. 3F 1UE Panoramic MRT Overlook Plaque & PJPAC Level 3 Gold Marquee Trim (y = 24.0)
    const y3F = 24.0;
    const overlookTex = makeCanvasTex(THREE, 512, 128, (c, w, h) => {
      c.fillStyle = '#0f172a';
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#38bdf8';
      c.fillRect(0, 0, w, 12);
      c.fillStyle = '#ffffff';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '800 30px "Inter", Arial, sans-serif';
      c.fillText('MRT KAJANG LINE OVERLOOK', w * 0.5, h * 0.45);
      c.font = '600 18px Arial, sans-serif';
      c.fillStyle = '#94a3b8';
      c.fillText('BANDAR UTAMA (SBK09)  •  1 UTAMA E LEVEL 3', w * 0.5, h * 0.78);
    });
    addMesh(group, new THREE.BoxGeometry(0.12, 0.68, 2.7), [new THREE.MeshBasicMaterial({ map: overlookTex }), darkCharcoalMat, darkCharcoalMat, darkCharcoalMat, darkCharcoalMat, darkCharcoalMat], -132.4, y3F + 1.15, -11.5);
    addMesh(group, new THREE.CylinderGeometry(0.03, 0.03, 1.0, 8), steelMat, -132.4, y3F + 0.5, -12.4);
    addMesh(group, new THREE.CylinderGeometry(0.03, 0.03, 1.0, 8), steelMat, -132.4, y3F + 0.5, -10.6);

    // PJPAC Level 3 warm gold marquee valance along West mezzanine
    const goldValanceMat = new THREE.MeshStandardMaterial({ color: '#eab308', roughness: 0.28, metalness: 0.55 });
    addMesh(group, new THREE.BoxGeometry(0.18, 0.22, 24.0), goldValanceMat, -182.6, y3F + 4.35, 0.0);
  }

  return {
    group,
    animatedObjects,
    update(dt, elapsed) {
      if (animatedRefs.nextGenCarousel) {
        animatedRefs.nextGenCarousel.rotation.y += dt * 0.42;
      }
      if (animatedRefs.sdLedMat) {
        const pulse = 0.92 + 0.08 * Math.sin(elapsed * 2.2);
        animatedRefs.sdLedMat.color.setRGB(pulse, pulse, pulse);
      }
    }
  };
}
