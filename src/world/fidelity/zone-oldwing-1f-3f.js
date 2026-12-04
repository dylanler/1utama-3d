// ============================================================================
// FIDELITY WORLD 3D MODULE — OLD WING 1F, 2F & 3F (zone-oldwing-1f-3f)
// Photo-matched architectural details, storefronts & TGV Maybank IMAX (cleaned)
// ============================================================================
import { createFidelityCanvasTexture } from '../../graphics/fidelity/index.js';

let _owTexIdx = 0;
function makeCanvasTex(THREE, w, h, drawFn, { repeatX = 1, repeatY = 1, key = null } = {}) {
  const k = key || `ow13f_${w}x${h}_${++_owTexIdx}`;
  return createFidelityCanvasTexture(THREE, k, w, h, drawFn, { repeatX, repeatY });
}

function makeCrispTex(THREE, w, h, drawFn, { repeatX = 1, repeatY = 1 } = {}) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d');
  drawFn(g, w, h);
  const tex = new THREE.CanvasTexture(c);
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

function makeEggCrateTex(THREE) {
  return makeCanvasTex(
    THREE,
    128,
    128,
    (ctx, w, h) => {
      ctx.fillStyle = '#d4d4d8';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#f8fafc';
      const step = 16;
      for (let y = 0; y < h; y += step) ctx.fillRect(0, y, w, 4);
      for (let x = 0; x < w; x += step) ctx.fillRect(x, 0, 4, h);
    },
    { repeatX: 46, repeatY: 1, key: 'ow_eggcrate_128' }
  );
}

function makeTgvStripedFloorTex(THREE) {
  return makeCanvasTex(
    THREE,
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = '#3a3c40';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#52555b';
      ctx.fillRect(0, 0, w, 64);
      ctx.fillRect(0, 128, w, 48);
      ctx.fillStyle = '#2c2e32';
      ctx.fillRect(0, 64, w, 64);
      ctx.strokeStyle = 'rgba(255,255,255,0.08)';
      ctx.lineWidth = 2;
      for (let x = 0; x < w; x += 64) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
    },
    { repeatX: 14, repeatY: 3, key: 'tgv_striped_floor_256' }
  );
}

function makeBannerTex(THREE, w, h, bg, title, sub, fg = '#ffffff', accent = '#facc15') {
  const key = `ow13f_bn_${w}x${h}_${bg}_${title}_${sub}`;
  return makeCanvasTex(THREE, w, h, (ctx, cw, ch) => {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, cw, ch);
    ctx.fillStyle = accent;
    ctx.fillRect(0, ch - 8, cw, 8);
    ctx.fillStyle = fg;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `900 ${Math.round(ch * 0.34)}px "Inter", Arial, sans-serif`;
    ctx.fillText(title, cw * 0.5, ch * 0.40, cw - 24);
    if (sub) {
      ctx.font = `700 ${Math.round(ch * 0.18)}px "Inter", Arial, sans-serif`;
      ctx.fillStyle = accent;
      ctx.fillText(sub, cw * 0.5, ch * 0.74, cw - 24);
    }
  }, { key });
}

export function build(ctx) {
  const { THREE, group } = ctx;
  const animatedObjects = [];
  const tgvStarMeshes = [];
  const chocoFlowMeshes = [];
  let missionQLaserMesh = null;

  const addStatic = (mesh) => {
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    group.add(mesh);
    return mesh;
  };

  // ---- Shared Materials (minimizes draw calls via batchStaticMeshesByMaterial!) ----
  const satinWhiteMat = new THREE.MeshStandardMaterial({ color: '#f4f2ec', roughness: 0.38, metalness: 0.06 });
  const warmOakMat = new THREE.MeshStandardMaterial({ color: '#b48a5a', roughness: 0.52, metalness: 0.04 });
  const darkWalnutMat = new THREE.MeshStandardMaterial({ color: '#4a3525', roughness: 0.55, metalness: 0.06 });
  const charcoalMat = new THREE.MeshStandardMaterial({ color: '#222428', roughness: 0.42, metalness: 0.25 });
  const stainlessMat = new THREE.MeshStandardMaterial({ color: '#cfd4da', roughness: 0.22, metalness: 0.86 });
  const foliageMat = new THREE.MeshStandardMaterial({ color: '#2d6a36', roughness: 0.78, metalness: 0.02 });
  const mintLatticeMat = new THREE.MeshStandardMaterial({ color: '#a7d7c5', roughness: 0.46, metalness: 0.05 });
  const fireLineRedMat = new THREE.MeshBasicMaterial({ color: '#b91c1c' });
  const goldTrimMat = new THREE.MeshStandardMaterial({ color: '#d4af37', roughness: 0.28, metalness: 0.78 });
  const maroonBladeMat = new THREE.MeshStandardMaterial({ color: '#7c2228', roughness: 0.38, metalness: 0.12 });
  const magentaNeonMat = new THREE.MeshBasicMaterial({ color: '#e11d90' });
  const yellowLegoMat = new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.32, metalness: 0.08 });
  const clearGlassMat = new THREE.MeshStandardMaterial({
    color: '#e0f2fe',
    roughness: 0.12,
    metalness: 0.1,
    transparent: true,
    opacity: 0.35
  });
  const warmLedMat = new THREE.MeshBasicMaterial({ color: '#fff3c4' });
  const blueLedMat = new THREE.MeshBasicMaterial({ color: '#38bdf8' });
  const redGlowMat = new THREE.MeshBasicMaterial({ color: '#ff521b' });
  const purpleGlowMat = new THREE.MeshBasicMaterial({ color: '#a855f7' });

  // ---- Shared Geometries ----
  const benchBaseGeo = new THREE.BoxGeometry(3.8, 0.44, 0.82);
  const benchSeatGeo = new THREE.BoxGeometry(3.65, 0.08, 0.72);
  const benchBackGeo = new THREE.BoxGeometry(3.65, 0.36, 0.08);
  const planterBoxGeo = new THREE.BoxGeometry(0.95, 0.56, 0.84);
  const leafBladeGeo = new THREE.BoxGeometry(0.06, 0.44, 0.24);

  // ==========================================================================
  // 1. OLD WING 1F (y=12) & 2F (y=18) SHARED CORRIDOR ARCHITECTURE
  //    - Continuous white egg-crate ceiling louver strips above storefronts
  //    - Red fire-shutter floor demarcation lines (y + 0.010, below Reflector!)
  //    - Built-in white terrazzo planter-benches with walnut slats
  //    (Floating ONESHOP cylinders & duplicate hanging signs removed!)
  // ==========================================================================
  const eggCrateMat = new THREE.MeshStandardMaterial({
    map: makeEggCrateTex(THREE),
    roughness: 0.55,
    metalness: 0.05
  });

  const louverGeo = new THREE.PlaneGeometry(92.0, 1.35);
  const fireLineGeo = new THREE.PlaneGeometry(48.0, 0.045);

  for (const floorSpec of [
    { idx: 2, y: 12.0, lvl: 1 },
    { idx: 3, y: 18.0, lvl: 2 }
  ]) {
    const fy = floorSpec.y;

    // White open-cell egg-crate ceiling louver strips above N & S storefront lines
    for (const sz of [-21.15, 21.15]) {
      const strip = new THREE.Mesh(louverGeo, eggCrateMat);
      strip.rotation.x = Math.PI / 2;
      strip.position.set(-77.5, fy + 5.14, sz);
      addStatic(strip);
    }

    // Thin red fire-shutter floor demarcation lines along Centre Court atrium edge (strictly y + 0.010)
    for (const rz of [-10.92, 10.92]) {
      const line = new THREE.Mesh(fireLineGeo, fireLineRedMat);
      line.rotation.x = -Math.PI / 2;
      line.position.set(-74.0, fy + 0.010, rz);
      addStatic(line);
    }

    // Built-in white planter-benches with walnut slatted seating along Centre Court railing
    for (const bx of [-90.5, -57.0]) {
      for (const side of [-1, 1]) {
        const bz = side * 11.55;
        const base = new THREE.Mesh(benchBaseGeo, satinWhiteMat);
        base.position.set(bx, fy + 0.22, bz);
        addStatic(base);
        const seat = new THREE.Mesh(benchSeatGeo, darkWalnutMat);
        seat.position.set(bx, fy + 0.48, bz);
        addStatic(seat);
        const back = new THREE.Mesh(benchBackGeo, darkWalnutMat);
        back.position.set(bx, fy + 0.68, bz - side * 0.34);
        addStatic(back);

        // Potted broad-leaf ficus planter box on one end of each bench (crossed leaf blades, zero dodecahedrons)
        const pBox = new THREE.Mesh(planterBoxGeo, satinWhiteMat);
        pBox.position.set(bx + 2.38, fy + 0.28, bz);
        addStatic(pBox);
        for (let b = 0; b < 5; b++) {
          const ang = (b / 5) * Math.PI * 2;
          const blade = new THREE.Mesh(leafBladeGeo, foliageMat);
          blade.position.set(bx + 2.38 + Math.cos(ang) * 0.14, fy + 0.78, bz + Math.sin(ang) * 0.14);
          blade.rotation.set(0.28 * Math.sin(ang), ang, 0.28 * Math.cos(ang));
          addStatic(blade);
        }
      }
    }
  }

  // ==========================================================================
  // 2. OLD WING 1F (y = 12.0) — NITORI, AEON 1F, SALON DU CHOCOLAT,
  //    NYONYA COLORS, HONOR RAYA STAGE & MISSION Q
  // ==========================================================================
  {
    const fy = 12.0;

    // 2A. NITORI JAPAN (F101, x=-125.8, z=-15.8) — Vertical digital lifestyle screen + teal blade sign
    const nitoriScrMat = new THREE.MeshBasicMaterial({
      map: makeBannerTex(THREE, 256, 512, '#008375', 'NITORI', 'JAPAN HOME FURNISHINGS', '#ffffff', '#ccfbf1')
    });
    const nitoriFrame = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.85, 1.45), charcoalMat);
    nitoriFrame.position.set(-124.2, fy + 1.55, -10.8);
    addStatic(nitoriFrame);
    const nitoriScr = new THREE.Mesh(new THREE.PlaneGeometry(1.32, 2.68), nitoriScrMat);
    nitoriScr.position.set(-124.08, fy + 1.55, -10.8);
    nitoriScr.rotation.y = Math.PI / 2;
    addStatic(nitoriScr);

    const nitoriBladeMat = new THREE.MeshBasicMaterial({
      map: makeBannerTex(THREE, 256, 96, '#008375', 'NITORI ニトリ', 'LOT F101', '#ffffff', '#5eead4')
    });
    const nitoriBlade = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.42, 0.12), [
      satinWhiteMat,
      satinWhiteMat,
      satinWhiteMat,
      satinWhiteMat,
      nitoriBladeMat,
      nitoriBladeMat
    ]);
    nitoriBlade.position.set(-123.6, fy + 3.85, -15.8);
    addStatic(nitoriBlade);

    // 2B. POV-16 HERO: GRAND 1F AEON DEPARTMENT STORE PORTAL (Veined Grey-White Marble Piers,
    //     Glowing Magenta "ÆON" Lettering, Clear Anti-Theft EAS Security Gates & Lit Apparel/Luggage Racks!)
    {
      const veinedMarbleTex = makeCrispTex(THREE, 256, 512, (g, w, h) => {
        g.fillStyle = '#ecebe7';
        g.fillRect(0, 0, w, h);
        // Realistic diagonal Calacatta grey-taupe marble veining
        g.strokeStyle = 'rgba(115, 118, 126, 0.34)';
        g.lineWidth = 4;
        for (let v = 0; v < 9; v++) {
          g.beginPath();
          g.moveTo((v * 52) % w, 0);
          g.bezierCurveTo((v * 90) % w, h * 0.35, ((v * 64) + 80) % w, h * 0.70, (v * 44 + 60) % w, h);
          g.stroke();
        }
        g.strokeStyle = 'rgba(160, 155, 148, 0.25)';
        g.lineWidth = 2;
        for (let y = 128; y < h; y += 128) {
          g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke();
        }
      });
      const veinedMarbleMat = new THREE.MeshStandardMaterial({ map: veinedMarbleTex, roughness: 0.20, metalness: 0.06 });

      const aeonPortalTex = makeCrispTex(THREE, 512, 160, (g, w, h) => {
        g.fillStyle = '#f5f2ec';
        g.fillRect(0, 0, w, h);
        g.fillStyle = '#b41b72';
        g.fillRect(0, h - 10, w, 10);
        g.fillStyle = '#b41b72';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.font = '900 94px "Inter", Arial, sans-serif';
        g.fillText('ÆON', w * 0.5, h * 0.48);
      });
      const aeonPortalMat = new THREE.MeshStandardMaterial({
        map: aeonPortalTex,
        emissive: '#e11d90',
        emissiveMap: aeonPortalTex,
        emissiveIntensity: 0.58,
        roughness: 0.22
      });
      const aeonAcrylicMat = new THREE.MeshStandardMaterial({
        color: '#e0f2fe',
        roughness: 0.10,
        metalness: 0.14,
        transparent: true,
        opacity: 0.34,
        depthWrite: false
      });
      const luggageCols = ['#1e3a8a', '#be123c', '#334155', '#d97706', '#0f766e'];
      const luggageMats = luggageCols.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.28, metalness: 0.22 }));

      // Primary East F125 & F125B AEON Portals at x=-29.2, z=±15.8
      for (const az of [-15.8, 15.8]) {
        // Flanking veined grey-white marble piers + glowing magenta ÆON overhead fascia
        for (const dz of [-5.8, 5.8]) {
          const pier = new THREE.Mesh(new THREE.BoxGeometry(0.88, 4.45, 1.05), veinedMarbleMat);
          pier.position.set(-30.0, fy + 2.225, az + dz);
          addStatic(pier);
        }
        const header = new THREE.Mesh(
          new THREE.BoxGeometry(0.42, 1.05, 12.2),
          [aeonPortalMat, aeonPortalMat, veinedMarbleMat, warmLedMat, veinedMarbleMat, veinedMarbleMat]
        );
        header.position.set(-30.0, fy + 4.15, az);
        addStatic(header);

        // 4 Clear Acrylic & Brushed-Steel Anti-Theft EAS Security Gates across the portal threshold
        for (const gOff of [-3.0, -1.0, 1.0, 3.0]) {
          const easFrame = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.56, 0.44), stainlessMat);
          easFrame.position.set(-30.35, fy + 0.78, az + gOff);
          addStatic(easFrame);
          const easGlass = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.38, 0.34), aeonAcrylicMat);
          easGlass.position.set(-30.35, fy + 0.80, az + gOff);
          addStatic(easGlass);
          const easCap = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 0.46), magentaNeonMat);
          easCap.position.set(-30.35, fy + 1.58, az + gOff);
          addStatic(easCap);
        }
      }

      // Grand 1F AEON North-East Wing Showcase Portal along POV-16 forward sightline (x=-48.5..-35.5, z=-21.65)
      // Veined grey-white marble piers + glowing magenta ÆON fascia + EAS security gates + illuminated luggage & apparel racks!
      for (const px of [-48.2, -36.2]) {
        const marblePier = new THREE.Mesh(new THREE.BoxGeometry(1.35, 4.48, 0.92), veinedMarbleMat);
        marblePier.position.set(px, fy + 2.24, -21.55);
        addStatic(marblePier);
      }
      const aeonNorthHeader = new THREE.Mesh(
        new THREE.BoxGeometry(13.4, 1.12, 0.56),
        [veinedMarbleMat, veinedMarbleMat, veinedMarbleMat, warmLedMat, aeonPortalMat, aeonPortalMat]
      );
      aeonNorthHeader.position.set(-42.2, fy + 4.18, -21.55);
      addStatic(aeonNorthHeader);

      // Clear anti-theft EAS security gates standing right inside the AEON North-East portal threshold
      for (const ex of [-45.4, -43.2, -41.0, -38.8]) {
        const easPost = new THREE.Mesh(new THREE.BoxGeometry(0.10, 1.54, 0.46), stainlessMat);
        easPost.position.set(ex, fy + 0.77, -21.25);
        addStatic(easPost);
        const easPanel = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.34, 0.36), aeonAcrylicMat);
        easPanel.position.set(ex, fy + 0.79, -21.25);
        addStatic(easPanel);
        const easTop = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.07, 0.48), magentaNeonMat);
        easTop.position.set(ex, fy + 1.56, -21.25);
        addStatic(easTop);
      }
      // Lit apparel racks & colorful hard-shell luggage display plinths inside bright AEON sales floor
      const rackBarGeo = new THREE.BoxGeometry(2.2, 0.05, 0.05);
      const rackLegGeo = new THREE.BoxGeometry(0.05, 1.55, 0.05);
      const garmentGeo = new THREE.BoxGeometry(0.14, 0.78, 0.38);
      for (let ri = 0; ri < 3; ri++) {
        const rx = -45.6 + ri * 3.4;
        const rz = -23.0;
        addStatic(Object.assign(new THREE.Mesh(rackBarGeo, stainlessMat), { position: new THREE.Vector3(rx, fy + 1.55, rz) }));
        addStatic(Object.assign(new THREE.Mesh(rackLegGeo, stainlessMat), { position: new THREE.Vector3(rx - 1.05, fy + 0.78, rz) }));
        addStatic(Object.assign(new THREE.Mesh(rackLegGeo, stainlessMat), { position: new THREE.Vector3(rx + 1.05, fy + 0.78, rz) }));
        for (let gIdx = -3; gIdx <= 3; gIdx++) {
          const gm = new THREE.Mesh(garmentGeo, luggageMats[(ri + gIdx + 5) % luggageMats.length]);
          gm.position.set(rx + gIdx * 0.24, fy + 1.14, rz);
          addStatic(gm);
        }
        // Hard-shell rolling suitcase beside rack
        const caseM = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.72, 0.30), luggageMats[(ri + 2) % luggageMats.length]);
        caseM.position.set(rx + 1.45, fy + 0.36, rz + 0.35);
        addStatic(caseM);
      }
    }

    // 2C. POV-15 HERO: 1F HOOGA SCANDINAVIAN HYGGE ROOM VIGNETTE (F140B, x=-115.8, z=22.4..25.5)
    //     + FOREGROUND BRUSHED-CHROME COLUMN w/ CURVED WHITE LOWER SLEEVE & GLOWING CEILING HALO!
    {
      // 1) Prominent foreground brushed-chrome column at (-113.8, 12.0, 14.2) -> left-center foreground of POV-15 (clear of BUG-02!)
      const colX = -113.8, colZ = 14.2;
      const chromeColMat = new THREE.MeshStandardMaterial({
        color: '#e2e7ee',
        roughness: 0.20,
        metalness: 0.62,
        emissive: '#363c46',
        emissiveIntensity: 0.26
      });
      const glossWhiteSleeveMat = new THREE.MeshStandardMaterial({ color: '#f6f5f2', roughness: 0.18, metalness: 0.06 });
      const brightHaloMat = new THREE.MeshBasicMaterial({ color: '#ffffff' });

      const upperChrome = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.54, 5.35, 28), chromeColMat);
      upperChrome.position.set(colX, fy + 2.675, colZ);
      addStatic(upperChrome);
      const lowerWhiteSleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.565, 0.565, 3.02, 28), glossWhiteSleeveMat);
      lowerWhiteSleeve.position.set(colX, fy + 1.51, colZ);
      addStatic(lowerWhiteSleeve);
      const sleeveRing = new THREE.Mesh(new THREE.CylinderGeometry(0.578, 0.578, 0.06, 28), chromeColMat);
      sleeveRing.position.set(colX, fy + 3.04, colZ);
      addStatic(sleeveRing);
      const baseSkirt = new THREE.Mesh(new THREE.CylinderGeometry(0.585, 0.60, 0.14, 28), charcoalMat);
      baseSkirt.position.set(colX, fy + 0.07, colZ);
      addStatic(baseSkirt);
      // Glowing recessed circular ceiling halo collar crowning the foreground chrome column!
      const haloBezel = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.075, 8, 32), charcoalMat);
      haloBezel.rotation.x = Math.PI / 2;
      haloBezel.position.set(colX, fy + 5.32, colZ);
      addStatic(haloBezel);
      const haloGlow = new THREE.Mesh(new THREE.TorusGeometry(0.74, 0.065, 8, 32), brightHaloMat);
      haloGlow.rotation.x = Math.PI / 2;
      haloGlow.position.set(colX, fy + 5.29, colZ);
      addStatic(haloGlow);

      // 2) Inside F140B HOOGA (x=-115.8, z=22.8..25.4, strictly behind z=22.2 glass!):
      //    Sculpted Black Steel Four-Poster Bed in Soft Lavender-Grey Linens + Warm Backlit Hygge Shelving + Glowing Neon Script Quote!
      const hx = -115.8;
      const bedZ = 24.0;
      const bedFrameMat = new THREE.MeshStandardMaterial({ color: '#17181c', roughness: 0.36, metalness: 0.65 });
      const lavenderLinenMat = new THREE.MeshStandardMaterial({ color: '#b8b1c9', roughness: 0.78, metalness: 0.02 });
      const softGreyThrowMat = new THREE.MeshStandardMaterial({ color: '#dcd8e6', roughness: 0.80, metalness: 0.02 });
      const pillowWhiteMat = new THREE.MeshStandardMaterial({ color: '#f8f6f2', roughness: 0.75, metalness: 0.02 });
      const hyggeWarmGlowMat = new THREE.MeshBasicMaterial({ color: '#ffebb3' });

      // Four-poster black steel canopy frame (posts + top perimeter canopy rails + headboard)
      const bedW = 1.92, bedL = 2.08, postH = 2.05;
      for (const bx of [-bedW * 0.5, bedW * 0.5]) {
        for (const bz of [-bedL * 0.5, bedL * 0.5]) {
          const post = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, postH, 8), bedFrameMat);
          post.position.set(hx + bx, fy + postH * 0.5, bedZ + bz);
          addStatic(post);
        }
        const sideRail = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, bedL, 8), bedFrameMat);
        sideRail.rotation.x = Math.PI / 2;
        sideRail.position.set(hx + bx, fy + postH, bedZ);
        addStatic(sideRail);
      }
      for (const bz of [-bedL * 0.5, bedL * 0.5]) {
        const endRail = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, bedW, 8), bedFrameMat);
        endRail.rotation.z = Math.PI / 2;
        endRail.position.set(hx, fy + postH, bedZ + bz);
        addStatic(endRail);
      }
      // Bed base + plush lavender-grey duvet + folded throw blanket + 4 plump pillows
      addStatic(Object.assign(new THREE.Mesh(new THREE.BoxGeometry(bedW - 0.06, 0.34, bedL - 0.06), bedFrameMat), { position: new THREE.Vector3(hx, fy + 0.24, bedZ) }));
      addStatic(Object.assign(new THREE.Mesh(new THREE.BoxGeometry(bedW - 0.02, 0.28, bedL - 0.08), lavenderLinenMat), { position: new THREE.Vector3(hx, fy + 0.54, bedZ) }));
      addStatic(Object.assign(new THREE.Mesh(new THREE.BoxGeometry(bedW + 0.04, 0.14, 0.82), softGreyThrowMat), { position: new THREE.Vector3(hx, fy + 0.68, bedZ - 0.42) }));
      addStatic(Object.assign(new THREE.Mesh(new THREE.BoxGeometry(bedW - 0.08, 0.72, 0.08), darkWalnutMat), { position: new THREE.Vector3(hx, fy + 0.86, bedZ + bedL * 0.46) }));
      for (const px of [-0.46, 0.46]) {
        const pilBack = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.36, 0.24), pillowWhiteMat);
        pilBack.position.set(hx + px, fy + 0.84, bedZ + 0.76);
        pilBack.rotation.x = -0.22;
        addStatic(pilBack);
        const pilFront = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.28, 0.18), lavenderLinenMat);
        pilFront.position.set(hx + px, fy + 0.79, bedZ + 0.54);
        pilFront.rotation.x = -0.28;
        addStatic(pilFront);
      }

      // Flanking warm backlit hygge display shelving bays & glowing bedside lamps
      for (const sx of [-1.85, 1.85]) {
        const shelfBack = new THREE.Mesh(new THREE.BoxGeometry(1.18, 2.65, 0.08), darkWalnutMat);
        shelfBack.position.set(hx + sx, fy + 1.35, 25.15);
        addStatic(shelfBack);
        for (let sh = 0; sh < 4; sh++) {
          const sy = fy + 0.52 + sh * 0.58;
          addStatic(Object.assign(new THREE.Mesh(new THREE.BoxGeometry(1.14, 0.045, 0.38), warmOakMat), { position: new THREE.Vector3(hx + sx, sy, 24.98) }));
          addStatic(Object.assign(new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.025, 0.05), hyggeWarmGlowMat), { position: new THREE.Vector3(hx + sx, sy - 0.03, 25.06) }));
        }
      }

      // Glowing Warm-White Neon Script Quote on upper HOOGA backwall ("Finding Hygge Every Single Moment")
      const neonQuoteTex = makeCrispTex(THREE, 1024, 192, (g, w, h) => {
        g.fillStyle = '#2d2621';
        g.fillRect(0, 0, w, h);
        g.shadowColor = '#fde68a';
        g.shadowBlur = 18;
        g.fillStyle = '#fffbeb';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.font = 'italic 700 54px Georgia, serif';
        g.fillText('Finding Hygge Every Single Moment', w * 0.5, h * 0.52);
      });
      const neonQuoteMat = new THREE.MeshStandardMaterial({
        map: neonQuoteTex,
        emissive: '#fef3c7',
        emissiveMap: neonQuoteTex,
        emissiveIntensity: 1.05,
        roughness: 0.25
      });
      const neonQuoteMesh = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 0.88), neonQuoteMat);
      neonQuoteMesh.position.set(hx, fy + 2.68, 25.05);
      neonQuoteMesh.rotation.y = Math.PI;
      addStatic(neonQuoteMesh);
    }

    // 2D. NYONYA COLORS (F131, x=-53.8, z=18.8) — Mint-green Peranakan lattice half-walls & cafe tables
    for (const lx of [-56.2, -51.4]) {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.96, 2.4), mintLatticeMat);
      wall.position.set(lx, fy + 0.48, 19.2);
      addStatic(wall);
    }
    const frontWall = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.96, 0.10), mintLatticeMat);
    frontWall.position.set(-53.8, fy + 0.48, 18.0);
    addStatic(frontWall);
    for (const tx of [-55.0, -52.6]) {
      const tbl = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.06, 12), warmOakMat);
      tbl.position.set(tx, fy + 0.74, 19.2);
      addStatic(tbl);
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.16, 0.72, 8), charcoalMat);
      leg.position.set(tx, fy + 0.36, 19.2);
      addStatic(leg);
    }

    // 2F. MISSION Q (F625, x=-130.8, z=15.0) — Concrete portal frame, briefing desk & countdown monitor
    const mqDesk = new THREE.Mesh(new THREE.BoxGeometry(0.75, 1.02, 2.4), charcoalMat);
    mqDesk.position.set(-129.6, fy + 0.51, 12.6);
    addStatic(mqDesk);
    const mqScreenMat = new THREE.MeshBasicMaterial({
      map: makeBannerTex(THREE, 256, 160, '#1e1b4b', '60:00', 'MISSION Q • BRIEFING', '#f43f5e', '#c084fc')
    });
    const mqScreen = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.95, 1.55), [
      mqScreenMat,
      mqScreenMat,
      charcoalMat,
      charcoalMat,
      charcoalMat,
      charcoalMat
    ]);
    mqScreen.position.set(-129.9, fy + 1.85, 12.6);
    addStatic(mqScreen);
    const mqBladeMat = new THREE.MeshBasicMaterial({
      map: makeBannerTex(THREE, 256, 96, '#18181b', 'MISSION Q', 'ESCAPE ROOM • F625', '#ffffff', '#a855f7')
    });
    const mqBlade = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.44, 0.10), [
      charcoalMat,
      charcoalMat,
      charcoalMat,
      charcoalMat,
      mqBladeMat,
      mqBladeMat
    ]);
    mqBlade.position.set(-129.5, fy + 3.85, 15.0);
    addStatic(mqBlade);
    missionQLaserMesh = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 6.2), purpleGlowMat);
    missionQLaserMesh.position.set(-129.8, fy + 3.55, 15.0);
    group.add(missionQLaserMesh);
    animatedObjects.push(missionQLaserMesh);
  }

  // ==========================================================================
  // 3. OLD WING 2F (y = 18.0) — HARVEY NORMAN, POPULAR, TOYS"R"US, GINTELL,
  //    WONDERMAMA, LE CREUSET, AEON 2F, HWC COFFEE, CHAMPIGNONS & REST N GO
  // ==========================================================================
  {
    const fy = 18.0;

    // 3A. HARVEY NORMAN (S101, x=-125.8, z=-15.8) — Dark charcoal pier, oak HP counter & purple Electrolux pillar
    const hnPierMat = new THREE.MeshBasicMaterial({
      map: makeBannerTex(THREE, 192, 512, '#272625', 'ELECTRICAL', 'COMPUTERS • FURNITURE • BEDDING', '#ffffff', '#ef4444')
    });
    const hnPier = new THREE.Mesh(new THREE.BoxGeometry(0.95, 4.2, 1.35), [
      hnPierMat,
      charcoalMat,
      charcoalMat,
      charcoalMat,
      hnPierMat,
      charcoalMat
    ]);
    hnPier.position.set(-124.5, fy + 2.1, -10.2);
    addStatic(hnPier);

    // Fluted oak HP laptop counter + purple Electrolux appliance column inside front threshold
    const hpDesk = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.92, 2.4), warmOakMat);
    hpDesk.position.set(-124.6, fy + 0.46, -13.2);
    addStatic(hpDesk);
    const elecPillar = new THREE.Mesh(
      new THREE.BoxGeometry(0.85, 3.4, 0.85),
      new THREE.MeshStandardMaterial({ color: '#4c1d95', roughness: 0.35 })
    );
    elecPillar.position.set(-124.6, fy + 1.7, -18.4);
    addStatic(elecPillar);

    // 3B. POPULAR BOOKSTORE (S116, x=-67.6, z=-22.2) — Maroon blade sign & bestseller display tables
    const popBladeMat = new THREE.MeshBasicMaterial({
      map: makeBannerTex(THREE, 256, 96, '#b91c1c', 'POPULAR 大众书局', 'LOT S116', '#ffffff', '#fecaca')
    });
    const popBlade = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.46, 1.55), [
      popBladeMat,
      popBladeMat,
      maroonBladeMat,
      maroonBladeMat,
      maroonBladeMat,
      maroonBladeMat
    ]);
    popBlade.position.set(-67.6, fy + 3.85, -20.5);
    addStatic(popBlade);
    for (const bx of [-70.5, -64.7]) {
      const bTbl = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.78, 0.95), warmOakMat);
      bTbl.position.set(bx, fy + 0.39, -21.2);
      addStatic(bTbl);
    }

    // 3C. TOYS"R"US (S140, x=-105.28, z=22.2) — 3 Freestanding Gachapon Machines & Green 'R' Pillars (00:11:24)
    const gachaCols = ['#84cc16', '#dc2626', '#ec4899'];
    for (let i = 0; i < 3; i++) {
      const gx = -108.6 + i * 0.88;
      const gBase = new THREE.Mesh(
        new THREE.BoxGeometry(0.68, 1.72, 0.62),
        new THREE.MeshStandardMaterial({ color: gachaCols[i], roughness: 0.34 })
      );
      gBase.position.set(gx, fy + 0.86, 20.75);
      addStatic(gBase);
      const gGlass = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.72, 0.65), clearGlassMat);
      gGlass.position.set(gx, fy + 1.24, 20.75);
      addStatic(gGlass);
    }
    const greenPillarMat = new THREE.MeshStandardMaterial({ color: '#16a34a', roughness: 0.36 });
    for (const px of [-112.4, -98.2]) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.52, 3.8, 0.52), greenPillarMat);
      p.position.set(px, fy + 1.9, 21.45);
      addStatic(p);
    }

    // 3D. GINTELL (S142, x=-119.8, z=22.2) — Spider-Man massage chair window lightbox (c1_02.jpg)
    const spideyMat = new THREE.MeshBasicMaterial({
      map: makeBannerTex(THREE, 256, 256, '#991b1b', 'SPIDER-MAN', 'GINTELL MASSAGE CHAIR', '#facc15', '#ffffff')
    });
    const spideyBox = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.2, 0.14), [
      charcoalMat,
      charcoalMat,
      charcoalMat,
      charcoalMat,
      spideyMat,
      spideyMat
    ]);
    spideyBox.position.set(-117.6, fy + 1.65, 21.55);
    addStatic(spideyBox);

    // 3E. WONDERMAMA (S131, x=-71.7, z=22.2) — Faux-ivy botanical pilasters & warm oak valance (c2_75.jpg)
    for (const wx of [-76.8, -66.6]) {
      const ivyPier = new THREE.Mesh(new THREE.BoxGeometry(0.75, 3.4, 0.36), foliageMat);
      ivyPier.position.set(wx, fy + 1.7, 21.55);
      addStatic(ivyPier);
    }

    // 3F. LE CREUSET (S108, x=-81.95, z=-22.2) — Protruding white pill backlit 3D sign (c3_120.jpg)
    const lcSignMat = new THREE.MeshBasicMaterial({
      map: makeBannerTex(THREE, 256, 96, '#ffffff', 'LE CREUSET', 'FRENCH COOKWARE', '#1e293b', '#b83d2c')
    });
    const lcBox = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.58, 0.22), [
      satinWhiteMat,
      satinWhiteMat,
      satinWhiteMat,
      satinWhiteMat,
      lcSignMat,
      lcSignMat
    ]);
    lcBox.position.set(-83.8, fy + 3.55, -21.65);
    addStatic(lcBox);

    // 3G. AEON 2F (S125/S125B, x=-29.2, z=±15.8) — Open yellow WELCOME TO LEGO entrance arch (00:13:36)
    const legoArchMat = new THREE.MeshBasicMaterial({
      map: makeBannerTex(THREE, 512, 128, '#facc15', 'WELCOME TO LEGO', 'AEON KIDS WORLD • LEVEL 2', '#dc2626', '#1e3a8a')
    });
    const legoHeader = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.85, 5.2), [
      legoArchMat,
      legoArchMat,
      yellowLegoMat,
      yellowLegoMat,
      yellowLegoMat,
      yellowLegoMat
    ]);
    legoHeader.position.set(-30.1, fy + 3.45, -15.8);
    addStatic(legoHeader);

    // 3H. HWC COFFEE (k-mynews2f at x=-42.5, z=13.8) — Matte-black steel pergola + white LED rim + 3 blue menus (c2_130.jpg)
    const hwcFrameTop = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.12, 2.4), charcoalMat);
    hwcFrameTop.position.set(-42.5, fy + 2.95, 13.8);
    addStatic(hwcFrameTop);
    const hwcLedRim = new THREE.Mesh(new THREE.BoxGeometry(4.46, 0.05, 2.46), warmLedMat);
    hwcLedRim.position.set(-42.5, fy + 2.86, 13.8);
    addStatic(hwcLedRim);
    for (let m = 0; m < 3; m++) {
      const screen = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.84, 0.06), blueLedMat);
      screen.position.set(-43.2 + m * 0.72, fy + 2.30, 14.55);
      addStatic(screen);
    }

    // 3I. CHAMPIGNONS PÂTISSERIE (x=-86.5, z=15.2) — Warm oak curved canopy & glass pastry case (c2_25.jpg)
    const champCanopy = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.18, 2.5), warmOakMat);
    champCanopy.position.set(-86.5, fy + 2.92, 15.2);
    addStatic(champCanopy);
    const pastryGlass = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.72, 0.85), clearGlassMat);
    pastryGlass.position.set(-86.5, fy + 1.32, 14.55);
    addStatic(pastryGlass);

    // 3J. REST N GO RELAXATION ZONE (x=-37.5, z=-14.8) — 4 dark-leather massage chairs & privacy dividers
    for (let c = 0; c < 4; c++) {
      const mx = -39.0 + c * 1.0;
      const chair = new THREE.Mesh(new THREE.BoxGeometry(0.68, 1.05, 0.92), darkWalnutMat);
      chair.position.set(mx, fy + 0.52, -14.8);
      addStatic(chair);
    }

    // 3K. Freestanding Silver-Framed "The SECRET GARDEN" Directory Easels (c2_25.jpg)
    const sgEaselMat = new THREE.MeshBasicMaterial({
      map: makeBannerTex(THREE, 256, 384, '#f4f7f2', 'SECRET GARDEN', 'UPPER ROOF • 1 UTAMA', '#166534', '#86efac')
    });
    for (const [ex, ez] of [
      [-96.0, 18.8],
      [-62.0, -18.8]
    ]) {
      const stand = new THREE.Mesh(new THREE.BoxGeometry(0.88, 1.55, 0.16), [
        stainlessMat,
        stainlessMat,
        stainlessMat,
        stainlessMat,
        sgEaselMat,
        sgEaselMat
      ]);
      stand.position.set(ex, fy + 0.78, ez);
      stand.rotation.y = Math.PI / 2;
      addStatic(stand);
    }
  }

  // ==========================================================================
  // 4. POV-18 HERO: OLD WING 3F (y = 24.0) — TGV CINEMAS MAYBANK IMAX NEON FOYER
  //    (cam: -116.5, -12.5, yaw: -0.9109 -> looking straight at (-105, -21.5)!)
  //    - Fluted white foyer wall bathed in intense crimson-red backlit glow
  //    - Giant crimson-red backlit "TGV Cinemas" script logo & cascading shooting stars
  //    - Laser-cut geometric decorative perforated ceiling panels & red-washed soffit
  //    - Luminous yellow-and-black "Maybank IMAX" sign + level "3" marker on left
  //    - Glossy striped dark-grey & bronze foyer floor w/ vibrant crimson reflection wash!
  // ==========================================================================
  {
    const fy = 24.0;

    // Trailing green foliage planter trough along upper 3F escalator balustrade
    const trough = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.36, 0.48), charcoalMat);
    trough.position.set(-114.5, fy + 0.18, 3.15);
    addStatic(trough);
    const leaves = new THREE.Mesh(new THREE.BoxGeometry(7.0, 0.34, 0.54), foliageMat);
    leaves.position.set(-114.5, fy + 0.44, 3.15);
    addStatic(leaves);

    // 4A. Fluted White Foyer Wall Bathed in Intense Crimson-Red Backlit Glow (x = -114.5..-95.5, z = -21.55)
    const flutedWallTex = makeCrispTex(THREE, 1024, 512, (g, w, h) => {
      // Base satin-white fluted wall washed dramatically in crimson-red glow radiating from TGV center!
      g.fillStyle = '#d8d4d2';
      g.fillRect(0, 0, w, h);
      const redWash = g.createRadialGradient(w * 0.52, h * 0.50, 40, w * 0.52, h * 0.50, w * 0.55);
      redWash.addColorStop(0.0, 'rgba(239, 18, 42, 0.96)');
      redWash.addColorStop(0.38, 'rgba(220, 20, 48, 0.78)');
      redWash.addColorStop(0.72, 'rgba(185, 28, 48, 0.38)');
      redWash.addColorStop(1.0, 'rgba(120, 20, 36, 0.12)');
      g.fillStyle = redWash;
      g.fillRect(0, 0, w, h);
      // High-contrast vertical architectural flute shading grooves
      for (let x = 0; x < w; x += 16) {
        g.fillStyle = 'rgba(255, 255, 255, 0.24)';
        g.fillRect(x, 0, 5, h);
        g.fillStyle = 'rgba(30, 8, 12, 0.26)';
        g.fillRect(x + 9, 0, 5, h);
      }
    });
    const flutedWallMat = new THREE.MeshStandardMaterial({
      map: flutedWallTex,
      emissive: '#ef1d36',
      emissiveMap: flutedWallTex,
      emissiveIntensity: 0.78,
      roughness: 0.36
    });
    const tgvWallBack = new THREE.Mesh(new THREE.BoxGeometry(19.4, 4.95, 0.24), flutedWallMat);
    tgvWallBack.position.set(-105.0, fy + 2.475, -21.58);
    addStatic(tgvWallBack);

    // Real 3D Vertical Flutes along the wall catching crimson & white cinema glow!
    const fluteCenterMat = new THREE.MeshStandardMaterial({
      color: '#ffccd5',
      emissive: '#e11d38',
      emissiveIntensity: 0.62,
      roughness: 0.30
    });
    const fluteOuterMat = new THREE.MeshStandardMaterial({
      color: '#f4e8ea',
      emissive: '#991b2e',
      emissiveIntensity: 0.26,
      roughness: 0.34
    });
    const fluteGeo = new THREE.CylinderGeometry(0.11, 0.11, 4.88, 8);
    for (let fx = -113.8; fx <= -96.2; fx += 0.44) {
      const distCenter = Math.abs(fx - (-105.0));
      const fl = new THREE.Mesh(fluteGeo, distCenter < 4.6 ? fluteCenterMat : fluteOuterMat);
      fl.position.set(fx, fy + 2.46, -21.42);
      addStatic(fl);
    }

    // 4B. Dramatic Crimson-Red Backlit "TGV Cinemas" Script Logo & Cascading Shooting Stars!
    const tgvLogoTex = makeCrispTex(THREE, 1024, 384, (g, w, h) => {
      g.clearRect(0, 0, w, h);
      // Crimson outer neon halo glow behind letters
      g.shadowColor = '#ff0a2b';
      g.shadowBlur = 32;
      // Stylized italic red-rimmed white "TGV" script letters
      g.textAlign = 'left';
      g.textBaseline = 'middle';
      g.font = 'italic 900 186px Georgia, serif';
      g.strokeStyle = '#ff1738';
      g.lineWidth = 18;
      g.strokeText('TGV', 88, 178);
      g.fillStyle = '#ffffff';
      g.fillText('TGV', 88, 178);

      // Sweeping crimson/white shooting-star swoosh arc rising to top-right
      g.strokeStyle = '#ff1e3c';
      g.lineWidth = 14;
      g.beginPath();
      g.moveTo(410, 218);
      g.quadraticCurveTo(640, 148, 910, 74);
      g.stroke();
      g.strokeStyle = '#ffffff';
      g.lineWidth = 5;
      g.stroke();

      // 5 Cascading Glowing Shooting Stars arcing above "Cinemas"
      const drawStar = (cx, cy, r) => {
        g.fillStyle = '#ffffff';
        g.beginPath();
        for (let i = 0; i < 10; i++) {
          const rad = i % 2 === 0 ? r : r * 0.42;
          const a = (i * Math.PI) / 5 - Math.PI / 2;
          if (i === 0) g.moveTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
          else g.lineTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
        }
        g.closePath();
        g.fill();
      };
      drawStar(585, 146, 26);
      drawStar(675, 118, 32);
      drawStar(768, 96, 24);
      drawStar(845, 76, 36);
      drawStar(928, 62, 22);

      // Crisp bold white "Cinemas" lettering below TGV swoosh
      g.font = '800 84px "Inter", Arial, sans-serif';
      g.strokeStyle = '#dc2626';
      g.lineWidth = 12;
      g.strokeText('Cinemas', 392, 272);
      g.fillStyle = '#ffffff';
      g.fillText('Cinemas', 392, 272);
    });
    const tgvLogoMat = new THREE.MeshBasicMaterial({
      map: tgvLogoTex,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    const tgvLogoPlane = new THREE.Mesh(new THREE.PlaneGeometry(8.2, 3.05), tgvLogoMat);
    tgvLogoPlane.position.set(-104.2, fy + 2.38, -21.14);
    addStatic(tgvLogoPlane);

    // Sculpted 3D twinkling shooting-star crystals mounted along the TGV arc!
    const starGlowMat = new THREE.MeshBasicMaterial({ color: '#fff1f2' });
    const starGeo = new THREE.OctahedronGeometry(0.16, 0);
    const starSpots = [[-102.6, 2.68], [-101.7, 2.92], [-100.8, 3.12], [-99.9, 3.30], [-99.1, 3.44]];
    for (const [sx, sy] of starSpots) {
      const st = new THREE.Mesh(starGeo, starGlowMat);
      st.position.set(sx, fy + sy, -21.02);
      st.userData.noMerge = true;
      group.add(st);
      animatedObjects.push(st);
      tgvStarMeshes.push(st);
    }

    // 4C. Luminous Yellow-and-Black "Maybank IMAX" Sign & Level "3" Marker on Left Flank (POV-18!)
    const imaxSignTex = makeCrispTex(THREE, 512, 192, (g, w, h) => {
      // Maybank tiger-yellow left badge
      g.fillStyle = '#facc15';
      g.fillRect(0, 0, w * 0.52, h);
      g.fillStyle = '#111827';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '900 50px "Inter", Arial, sans-serif';
      g.fillText('Maybank', w * 0.26, h * 0.50);
      // Sleek matte-black IMAX right block w/ glowing ice-blue letters
      g.fillStyle = '#090d16';
      g.fillRect(w * 0.52, 0, w * 0.48, h);
      g.strokeStyle = '#38bdf8';
      g.lineWidth = 6;
      g.strokeRect(w * 0.52 + 6, 6, w * 0.48 - 12, h - 12);
      g.fillStyle = '#38bdf8';
      g.font = '900 66px "Inter", Arial, sans-serif';
      g.fillText('IMAX', w * 0.76, h * 0.50);
    });
    const imaxSignMat = new THREE.MeshStandardMaterial({
      map: imaxSignTex,
      emissive: '#ffffff',
      emissiveMap: imaxSignTex,
      emissiveIntensity: 0.78,
      roughness: 0.20
    });
    const imaxBox = new THREE.Mesh(
      new THREE.BoxGeometry(3.45, 1.15, 0.24),
      [charcoalMat, charcoalMat, charcoalMat, charcoalMat, imaxSignMat, imaxSignMat]
    );
    imaxBox.position.set(-112.4, fy + 2.48, -21.05);
    addStatic(imaxBox);

    // Sleek vertical dark-bronze level "3" foyer pillar right beside Maybank IMAX
    const lvl3Tex = makeCrispTex(THREE, 128, 256, (g, w, h) => {
      g.fillStyle = '#18181b';
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#dc2626';
      g.fillRect(0, 0, w, 18);
      g.fillStyle = '#fde68a';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '900 118px "Inter", Arial, sans-serif';
      g.fillText('3', w * 0.5, 128);
      g.fillStyle = '#e5e7eb';
      g.font = '700 20px "Inter", Arial, sans-serif';
      g.fillText('LEVEL', w * 0.5, 212);
    });
    const lvl3Mat = new THREE.MeshStandardMaterial({
      map: lvl3Tex,
      emissive: '#ffffff',
      emissiveMap: lvl3Tex,
      emissiveIntensity: 0.42,
      roughness: 0.30
    });
    const lvl3Pillar = new THREE.Mesh(
      new THREE.BoxGeometry(0.62, 2.85, 0.42),
      [charcoalMat, charcoalMat, charcoalMat, charcoalMat, lvl3Mat, lvl3Mat]
    );
    lvl3Pillar.position.set(-110.2, fy + 1.425, -20.55);
    addStatic(lvl3Pillar);

    // 4D. Laser-Cut Geometric Decorative Perforated Ceiling Panels & Red-Washed Foyer Soffit overhead!
    const laserCeilTex = makeCrispTex(THREE, 512, 512, (g, w, h) => {
      // Warm backlit amber-ivory backing shining through laser-cut dark bronze geometric lattice!
      g.fillStyle = '#f5e6cc';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#231d1a';
      g.lineWidth = 22;
      const step = 128;
      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          // Outer panel border + geometric diamond-star lattice cutouts
          g.strokeRect(x, y, step, step);
          g.beginPath();
          g.moveTo(x + step * 0.5, y);
          g.lineTo(x + step, y + step * 0.5);
          g.lineTo(x + step * 0.5, y + step);
          g.lineTo(x, y + step * 0.5);
          g.closePath();
          g.stroke();
          g.beginPath();
          g.arc(x + step * 0.5, y + step * 0.5, 22, 0, Math.PI * 2);
          g.stroke();
        }
      }
    }, { repeatX: 6, repeatY: 3 });
    const laserCeilMat = new THREE.MeshStandardMaterial({
      map: laserCeilTex,
      emissive: '#fde68a',
      emissiveMap: laserCeilTex,
      emissiveIntensity: 0.38,
      roughness: 0.42
    });
    const laserCeilMesh = new THREE.Mesh(new THREE.PlaneGeometry(24.0, 9.2), laserCeilMat);
    laserCeilMesh.rotation.x = Math.PI / 2;
    laserCeilMesh.position.set(-106.5, fy + 4.90, -14.8);
    addStatic(laserCeilMesh);

    // Smooth crimson-red washed foyer ceiling soffit directly over the fluted TGV logo wall!
    const redSoffitTex = makeCrispTex(THREE, 512, 256, (g, w, h) => {
      const sg = g.createLinearGradient(0, 0, 0, h);
      sg.addColorStop(0.0, '#dc1432');
      sg.addColorStop(0.55, '#a8182e');
      sg.addColorStop(1.0, '#2a2224');
      g.fillStyle = sg;
      g.fillRect(0, 0, w, h);
    });
    const redSoffitMat = new THREE.MeshStandardMaterial({
      map: redSoffitTex,
      emissive: '#ef1d36',
      emissiveMap: redSoffitTex,
      emissiveIntensity: 0.65,
      roughness: 0.36
    });
    const redSoffitMesh = new THREE.Mesh(new THREE.PlaneGeometry(24.0, 4.4), redSoffitMat);
    redSoffitMesh.rotation.x = Math.PI / 2;
    redSoffitMesh.position.set(-106.5, fy + 4.86, -19.8);
    addStatic(redSoffitMesh);

    // 4E. Glossy Striped Dark-Grey & Bronze Stone Foyer Floor Catching Vibrant Crimson Reflections (y + 0.028!)
    const tgvReflectFloorTex = makeCrispTex(THREE, 1024, 512, (g, w, h) => {
      // Alternating glossy dark-charcoal & warm-bronze foyer stone bands
      const bandColors = ['#2b2c30', '#4a433d', '#1f2024', '#5c5044', '#2e3035', '#3e3834'];
      const bandH = h / 12;
      for (let i = 0; i < 12; i++) {
        g.fillStyle = bandColors[i % bandColors.length];
        g.fillRect(0, i * bandH, w, bandH + 1);
      }
      g.strokeStyle = 'rgba(255,255,255,0.08)';
      g.lineWidth = 2;
      for (let x = 0; x < w; x += 64) {
        g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke();
      }
      // Vibrant crimson-red specular floor reflection wash right in front of the TGV logo wall!
      const cr = g.createRadialGradient(w * 0.28, h * 0.14, 24, w * 0.28, h * 0.30, w * 0.28);
      cr.addColorStop(0.0, 'rgba(255, 24, 56, 0.72)');
      cr.addColorStop(0.45, 'rgba(220, 20, 48, 0.38)');
      cr.addColorStop(1.0, 'rgba(180, 16, 36, 0.0)');
      g.fillStyle = cr;
      g.fillRect(0, 0, w, h);
    });
    const foyerFloorMat = new THREE.MeshStandardMaterial({
      map: tgvReflectFloorTex,
      emissive: '#b91c2e',
      emissiveMap: tgvReflectFloorTex,
      emissiveIntensity: 0.36,
      roughness: 0.18,
      metalness: 0.22
    });
    const foyerFloor = new THREE.Mesh(new THREE.PlaneGeometry(66.0, 9.8), foyerFloorMat);
    foyerFloor.rotation.x = -Math.PI / 2;
    foyerFloor.position.set(-88.0, fy + 0.028, -16.4);
    addStatic(foyerFloor);

    // 4F. Ceiling-Hung White Backlit "Now Seating" Hall Indicator (00:10:36)
    const nowSeatingMat = new THREE.MeshBasicMaterial({
      map: makeCanvasTex(THREE, 512, 96, (c, w, h) => {
        c.fillStyle = '#f8fafc';
        c.fillRect(0, 0, w, h);
        c.strokeStyle = '#cbd5e1';
        c.lineWidth = 4;
        c.strokeRect(2, 2, w - 4, h - 4);
        c.fillStyle = '#0f172a';
        c.font = '800 22px "Inter", Arial, sans-serif';
        c.textAlign = 'left';
        c.textBaseline = 'middle';
        c.fillText('Now Seating', 16, 30);
        c.fillStyle = '#0284c7';
        c.font = '800 18px "Inter", Arial, sans-serif';
        c.fillText('Maybank IMAX  •  JUNIOR  •  Beanie', 16, 66);
        for (let hNum = 1; hNum <= 7; hNum++) {
          const hx = 304 + (hNum - 1) * 28;
          c.fillStyle = hNum === 2 || hNum === 5 ? '#f97316' : '#e2e8f0';
          c.fillRect(hx, 26, 22, 44);
          c.fillStyle = hNum === 2 || hNum === 5 ? '#ffffff' : '#334155';
          c.textAlign = 'center';
          c.font = '800 18px "Inter", Arial, sans-serif';
          c.fillText(String(hNum), hx + 11, 49);
        }
      }, { key: 'tgv_now_seating_512x96' })
    });
    const nsBoard = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.78, 0.14), [
      satinWhiteMat,
      satinWhiteMat,
      satinWhiteMat,
      satinWhiteMat,
      nowSeatingMat,
      nowSeatingMat
    ]);
    nsBoard.position.set(-76.0, fy + 3.95, -15.5);
    addStatic(nsBoard);
  }

  return {
    group,
    animatedObjects,
    update(_dt, elapsed) {
      // Gently pulse TGV 5 stars
      for (let i = 0; i < tgvStarMeshes.length; i++) {
        const s = 0.88 + 0.22 * Math.sin(elapsed * 2.6 + i * 0.9);
        tgvStarMeshes[i].scale.setScalar(s);
        tgvStarMeshes[i].rotation.y = elapsed * 0.8 + i;
      }
      // Subtle cascading rotation on Salon du Chocolat's 3 chocolate fountains
      for (let i = 0; i < chocoFlowMeshes.length; i++) {
        chocoFlowMeshes[i].rotation.y = elapsed * (0.9 + i * 0.15);
      }
      // Subtle pulse on Mission Q laser bar
      if (missionQLaserMesh) {
        const p = 0.75 + 0.25 * Math.sin(elapsed * 3.5);
        missionQLaserMesh.scale.set(1, p, 1);
      }
    }
  };
}
