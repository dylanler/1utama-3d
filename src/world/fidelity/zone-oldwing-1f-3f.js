// ============================================================================
// FIDELITY WORLD 3D MODULE — OLD WING 1F, 2F & 3F (zone-oldwing-1f-3f)
// Photo-matched architectural details, storefronts & TGV Maybank IMAX (cleaned)
// ============================================================================
import { createFidelityCanvasTexture } from '../../graphics/fidelity/index.js';
import { fitFillText } from '../../graphics/textFit.js';

let _owTexIdx = 0;
function makeCanvasTex(THREE, w, h, drawFn, { repeatX = 1, repeatY = 1, isSignage = false, key = null } = {}) {
  const k = key || `ow13f_${w}x${h}_${++_owTexIdx}`;
  const tex = createFidelityCanvasTexture(THREE, k, w, h, drawFn, { repeatX, repeatY });
  if (isSignage && tex) {
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.anisotropy = 8;
    tex.userData = { ...(tex.userData || {}), isSignage: true };
  }
  return tex;
}

function makeCrispTex(THREE, w, h, drawFn, { repeatX = 1, repeatY = 1, isSignage = false } = {}) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d');
  drawFn(g, w, h);
  const tex = new THREE.CanvasTexture(c);
  if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
    tex.anisotropy = 4;
  } else {
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.anisotropy = isSignage ? 8 : 4;
  }
  if (isSignage) {
    tex.userData = { ...(tex.userData || {}), isSignage: true };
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
    fitFillText(ctx, title, cw * 0.5, ch * 0.40, cw * 0.84);
    if (sub) {
      ctx.font = `700 ${Math.round(ch * 0.18)}px "Inter", Arial, sans-serif`;
      ctx.fillStyle = accent;
      fitFillText(ctx, sub, cw * 0.5, ch * 0.74, cw * 0.84);
    }
  }, { isSignage: true, key });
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
  const addStaticAt = (geo, mat, x, y, z) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    return addStatic(m);
  };

  // ---- Shared Materials (minimizes draw calls via batchStaticMeshesByMaterial!) ----
  const satinWhiteMat = new THREE.MeshStandardMaterial({ color: '#f4f2ec', roughness: 0.38, metalness: 0.06 });
  const warmOakMat = new THREE.MeshStandardMaterial({ color: '#b48a5a', roughness: 0.52, metalness: 0.04 });
  const darkWalnutMat = new THREE.MeshStandardMaterial({ color: '#4a3525', roughness: 0.55, metalness: 0.06 });
  const espressoMat = new THREE.MeshStandardMaterial({ color: '#2b1d14', roughness: 0.44, metalness: 0.08 });
  const taupeStoneMat = new THREE.MeshStandardMaterial({ color: '#d8d0c4', roughness: 0.42, metalness: 0.04 });
  const lightGreyStoolMat = new THREE.MeshStandardMaterial({ color: '#cfd3d8', roughness: 0.58, metalness: 0.04 });
  const charcoalMat = new THREE.MeshStandardMaterial({ color: '#222428', roughness: 0.42, metalness: 0.25 });
  const floorInlayMat = new THREE.MeshStandardMaterial({ color: '#2a2d33', roughness: 0.24, metalness: 0.12 });
  const stainlessMat = new THREE.MeshStandardMaterial({ color: '#cfd4da', roughness: 0.22, metalness: 0.86 });
  const foliageMat = new THREE.MeshStandardMaterial({ color: '#2d6a36', roughness: 0.78, metalness: 0.02 });
  const mintLatticeMat = new THREE.MeshStandardMaterial({ color: '#a7d7c5', roughness: 0.46, metalness: 0.05 });
  const fireLineRedMat = new THREE.MeshBasicMaterial({ color: '#b91c1c' });
  const goldTrimMat = new THREE.MeshStandardMaterial({ color: '#d4af37', roughness: 0.28, metalness: 0.78 });
  const maroonBladeMat = new THREE.MeshStandardMaterial({ color: '#7c2228', roughness: 0.38, metalness: 0.12 });
  const crimsonMat = new THREE.MeshStandardMaterial({ color: '#991b1b', roughness: 0.38, metalness: 0.10 });
  const magentaNeonMat = new THREE.MeshBasicMaterial({ color: '#e11d90' });
  const clearGlassMat = new THREE.MeshStandardMaterial({
    color: '#e0f2fe',
    roughness: 0.12,
    metalness: 0.1,
    transparent: true,
    opacity: 0.35
  });
  const warmLedMat = new THREE.MeshBasicMaterial({ color: '#fff3c4' });
  const blueLedMat = new THREE.MeshBasicMaterial({ color: '#38bdf8' });
  const goldenGlowMat = new THREE.MeshBasicMaterial({ color: '#fbbf24' });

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

    // White open-cell egg-crate ceiling louver strips above N & S storefront lines (>= floorY + 5.28m -> zero clipped Old Wing signs!)
    for (const sz of [-21.15, 21.15]) {
      const strip = new THREE.Mesh(louverGeo, eggCrateMat);
      strip.rotation.x = Math.PI / 2;
      strip.position.set(-77.5, fy + 5.28, sz);
      addStatic(strip);
    }

    // Thin red fire-shutter floor demarcation lines along Centre Court atrium edge (strictly y + 0.010)
    for (const rz of [-10.92, 10.92]) {
      const line = new THREE.Mesh(fireLineGeo, fireLineRedMat);
      line.rotation.x = -Math.PI / 2;
      line.position.set(-74.0, fy + 0.010, rz);
      addStatic(line);
    }

    // (Removed primitive 2-slab brown benches & 5-flat-green-slab white-box planters along 1F/2F Centre Court
    //  railings that degraded bottom-left foreground of POV-17!)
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
    nitoriBlade.position.set(-123.6, fy + 3.68, -15.8);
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
        fitFillText(g, 'ÆON', w * 0.5, h * 0.48, w * 0.84);
      }, { isSignage: true });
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
      // (Marble piers capped strictly under eaveY = 16.00m; redundant duplicate header box removed so canonical Hi-DPI ÆON fascia in mallArchitecture.js is 0% obstructed!)
      for (const az of [-15.8, 15.8]) {
        for (const dz of [-5.8, 5.8]) {
          const pier = new THREE.Mesh(new THREE.BoxGeometry(0.88, 3.96, 1.05), veinedMarbleMat);
          pier.position.set(-30.0, fy + 1.98, az + dz);
          addStatic(pier);
        }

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

      // (Purged legacy duplicate 1F AEON North-East showcase header, grey/hot-pink EAS posts & racks
      //  at x=-48.5..-35.5, z=-21.55..-23.0 — pov-16-hero.js exclusively owns the recessed 1F AEON
      //  portal, warm bronze lintel & clear acrylic EAS security gates per #490/#502!)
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
      addStaticAt(new THREE.BoxGeometry(bedW - 0.06, 0.34, bedL - 0.06), bedFrameMat, hx, fy + 0.24, bedZ);
      addStaticAt(new THREE.BoxGeometry(bedW - 0.02, 0.28, bedL - 0.08), lavenderLinenMat, hx, fy + 0.54, bedZ);
      addStaticAt(new THREE.BoxGeometry(bedW + 0.04, 0.14, 0.82), softGreyThrowMat, hx, fy + 0.68, bedZ - 0.42);
      addStaticAt(new THREE.BoxGeometry(bedW - 0.08, 0.72, 0.08), darkWalnutMat, hx, fy + 0.86, bedZ + bedL * 0.46);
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
          addStaticAt(new THREE.BoxGeometry(1.14, 0.045, 0.38), warmOakMat, hx + sx, sy, 24.98);
          addStaticAt(new THREE.BoxGeometry(1.06, 0.025, 0.05), hyggeWarmGlowMat, hx + sx, sy - 0.03, 25.06);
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
        fitFillText(g, 'Finding Hygge Every Single Moment', w * 0.5, h * 0.52, w * 0.84);
      }, { isSignage: true });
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

    // 2D. 1F OLD WING MELVITA (F141, x=-122.18, w=6.04 [-125.20..-119.16], z=22.2) — Dark Espresso Piers & Backlit Golden Honeycomb BEST SELLERS Column (vid-04 00:54:32)
    {
      const melPierGeo = new THREE.BoxGeometry(0.42, 3.60, 0.32);
      for (const mx of [-124.95, -119.42]) {
        addStaticAt(melPierGeo, espressoMat, mx, fy + 1.80, 22.02);
        addStaticAt(new THREE.BoxGeometry(0.05, 3.45, 0.04), goldenGlowMat, mx, fy + 1.75, 21.84);
      }
      const melBestTex = makeCanvasTex(THREE, 256, 512, (c, cw, ch) => {
        c.fillStyle = '#2b1d14';
        c.fillRect(0, 0, cw, ch);
        c.strokeStyle = '#fbbf24';
        c.lineWidth = 4;
        for (let r = 0; r < 5; r++) {
          const hy = 110 + r * 78;
          c.beginPath();
          for (let i = 0; i < 6; i++) {
            const a = (Math.PI / 3) * i - Math.PI / 6;
            const px = cw * 0.5 + Math.cos(a) * 38;
            const py = hy + Math.sin(a) * 38;
            if (i === 0) c.moveTo(px, py);
            else c.lineTo(px, py);
          }
          c.closePath();
          c.fillStyle = 'rgba(251, 191, 36, 0.16)';
          c.fill();
          c.stroke();
        }
        c.fillStyle = '#fef3c7';
        c.font = '800 28px "Inter", Arial, sans-serif';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        fitFillText(c, 'BEST SELLERS', cw * 0.5, 42, cw * 0.86);
      }, { isSignage: true, key: 'ow_melvita_bestsellers' });
      const melBestCol = new THREE.Mesh(
        new THREE.BoxGeometry(0.76, 2.55, 0.12),
        [espressoMat, espressoMat, espressoMat, espressoMat, new THREE.MeshBasicMaterial({ map: melBestTex }), new THREE.MeshBasicMaterial({ map: melBestTex })]
      );
      melBestCol.position.set(-124.05, fy + 1.32, 22.65);
      addStatic(melBestCol);
    }

    // 2E. 1F VOIR (F131B, x=-51.53, w=4.69 [-53.88..-49.19], z=22.2) — Warm Taupe Stone Flanking Piers (vid-04 00:58:25)
    //     + NYONYA COLORS Kiosk (FK106, x=-48.5, z=15.2) Mint-Green Peranakan Lattice Skirt
    {
      const voirPierGeo = new THREE.BoxGeometry(0.46, 3.60, 0.34);
      for (const vx of [-53.62, -49.44]) {
        addStaticAt(voirPierGeo, taupeStoneMat, vx, fy + 1.80, 21.92);
      }
      // Mint-green Peranakan lattice accents tucked flush around k-nyonya-colors-1f (x=-48.5, z=15.2)
      addStaticAt(new THREE.BoxGeometry(3.8, 0.86, 0.08), mintLatticeMat, -48.5, fy + 0.43, 14.05);
      addStaticAt(new THREE.BoxGeometry(3.8, 0.86, 0.08), mintLatticeMat, -48.5, fy + 0.43, 16.35);
    }

    // 2F. 1F OLD WING GLOSSY PORCELAIN FLOOR DARK-CHARCOAL ACCENT INLAY STRIPS (vid-04 00:54:32-01:00:22)
    //     Strictly at y = fy + 0.008 (below Reflector & fire lines, zero z-fighting, zero obstruction!)
    {
      const inlayGeo = new THREE.PlaneGeometry(6.4, 0.22);
      for (const iz of [-17.8, 17.8]) {
        for (const ix of [-114.0, -96.0, -78.0, -60.0, -42.0]) {
          const strip = new THREE.Mesh(inlayGeo, floorInlayMat);
          strip.rotation.x = -Math.PI / 2;
          strip.position.set(ix, fy + 0.008, iz);
          addStatic(strip);
        }
      }
    }

    // 2G. 1F OLD WING CENTRE COURT COLUMN CRIMSON WRAPS + LOW LIGHT-GREY MODULAR SEATING STOOLS (vid-04 00:56:29, 00:59:23)
    //     Wraps canonical mallArchitecture.js columns (r=0.52 at x=-99,-82,-65, z=±11.3) cleanly with r=0.545 open cylinders
    {
      const ccWrapTex = makeCanvasTex(THREE, 512, 256, (c, cw, ch) => {
        c.fillStyle = '#991b1b';
        c.fillRect(0, 0, cw, ch);
        // Red-white diamond harlequin bands top & bottom
        const drawBand = (by) => {
          c.fillStyle = '#f8fafc';
          c.fillRect(0, by, cw, 28);
          c.fillStyle = '#b91c1c';
          for (let dx = 0; dx < cw; dx += 28) {
            c.beginPath();
            c.moveTo(dx + 14, by);
            c.lineTo(dx + 28, by + 14);
            c.lineTo(dx + 14, by + 28);
            c.lineTo(dx, by + 14);
            c.closePath();
            c.fill();
          }
        };
        drawBand(0);
        drawBand(ch - 28);
        c.fillStyle = '#ffffff';
        c.font = '900 42px "Inter", Arial, sans-serif';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        fitFillText(c, 'CENTRE COURT  •  1F', cw * 0.5, ch * 0.44, cw * 0.84);
        c.font = '700 22px "Inter", Arial, sans-serif';
        c.fillStyle = '#fecaca';
        fitFillText(c, '1 UTAMA SHOPPING CENTRE', cw * 0.5, ch * 0.68, cw * 0.84);
      }, { isSignage: true, key: 'ow_1f_cc_col_wrap' });
      const ccWrapMat = new THREE.MeshStandardMaterial({ map: ccWrapTex, roughness: 0.34, metalness: 0.08 });
      const ccWrapGeo = new THREE.CylinderGeometry(0.545, 0.545, 1.68, 20, 1, true);
      for (const cx of [-99, -82, -65]) {
        for (const cz of [-11.3, 11.3]) {
          addStaticAt(ccWrapGeo, ccWrapMat, cx, fy + 2.45, cz);
        }
      }

      // Low light-grey modular seating stools tucked neatly against 1F Centre Court atrium railings (clear of walkways & kiosks!)
      const stoolGeo = new THREE.BoxGeometry(1.45, 0.42, 0.56);
      const stoolPlinthGeo = new THREE.BoxGeometry(1.36, 0.08, 0.48);
      for (const sz of [-11.25, 11.25]) {
        for (const sx of [-90.5, -73.5]) {
          addStaticAt(stoolGeo, lightGreyStoolMat, sx, fy + 0.25, sz);
          addStaticAt(stoolPlinthGeo, charcoalMat, sx, fy + 0.04, sz);
        }
      }
    }

    // 2H. 1F OLD WING BRUSHED-SILVER SLANTED-BASE 'The SECRET GARDEN' EASEL (opposite F132-F133 SANS & SANS, vid-04 00:56:29)
    //     + 'TAKE BACK THE TAP' AD STAND (near F130C1 Tokyo Secret, vid-04 00:55:30) — tucked cleanly flush beside South railing!
    {
      const sgEaselMat = new THREE.MeshBasicMaterial({
        map: makeBannerTex(THREE, 256, 384, '#f4f7f2', 'The SECRET GARDEN', 'UPPER ROOF • 1 UTAMA', '#166534', '#86efac')
      });
      const tapStandMat = new THREE.MeshBasicMaterial({
        map: makeBannerTex(THREE, 256, 384, '#0c4a6e', 'TAKE BACK THE TAP', '1 UTAMA SUSTAINABILITY', '#ffffff', '#38bdf8')
      });
      const easelGeo = new THREE.BoxGeometry(0.84, 1.48, 0.14);
      const baseGeo = new THREE.BoxGeometry(0.92, 0.10, 0.44);
      for (const [ex, ez, faceMat] of [
        [-77.5, 11.45, sgEaselMat],
        [-65.5, 11.45, tapStandMat]
      ]) {
        addStaticAt(baseGeo, stainlessMat, ex, fy + 0.05, ez);
        const stand = new THREE.Mesh(easelGeo, [
          stainlessMat,
          stainlessMat,
          stainlessMat,
          stainlessMat,
          faceMat,
          faceMat
        ]);
        stand.position.set(ex, fy + 0.80, ez);
        stand.rotation.x = -0.10;
        addStatic(stand);
      }
    }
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
    const hnPier = new THREE.Mesh(new THREE.BoxGeometry(0.95, 3.94, 1.35), [
      hnPierMat,
      charcoalMat,
      charcoalMat,
      charcoalMat,
      hnPierMat,
      charcoalMat
    ]);
    hnPier.position.set(-124.5, fy + 1.97, -10.2);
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

    // 3B. POPULAR BOOKSTORE (S116, x=-64.0, w=18.2 [-73.1..-54.9], z=-22.2) — Maroon blade sign & bestseller display tables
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
    popBlade.position.set(-64.0, fy + 3.68, -20.5);
    addStatic(popBlade);
    for (const bx of [-67.0, -61.0]) {
      const bTbl = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.78, 0.95), warmOakMat);
      bTbl.position.set(bx, fy + 0.39, -21.2);
      addStatic(bTbl);
    }

    // 3C. TOYS"R"US (S140, x=-105.28, w=18.0 [-114.28..-96.28], z=22.2) — 3 Freestanding Gachapon Machines & Green 'R' Pillars (capped under fascia eave!)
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
    for (const px of [-113.6, -96.95]) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.52, 3.40, 0.42), greenPillarMat);
      p.position.set(px, fy + 1.70, 21.82);
      addStatic(p);
    }

    // 3D. GINTELL (S142, x=-119.8, w=10.8 [-125.2..-114.4], z=22.2) — Spider-Man massage chair window lightbox flush inside storefront bay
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
    spideyBox.position.set(-118.4, fy + 1.55, 21.86);
    addStatic(spideyBox);

    // 3E. MONSTER CURRY & CAFE (S131, x=-72.85, w=5.74 [-75.72..-69.98], z=22.2) — Warm Dark-Walnut & Crimson Japanese Entrance Piers
    for (const wx of [-75.42, -70.28]) {
      addStaticAt(new THREE.BoxGeometry(0.48, 3.40, 0.34), darkWalnutMat, wx, fy + 1.70, 21.84);
      addStaticAt(new THREE.BoxGeometry(0.50, 0.24, 0.36), crimsonMat, wx, fy + 3.22, 21.84);
    }

    // (Purged stale 3F protruding white LE CREUSET lcBox at x=-83.8 that impaled the S113B/S108A demising pilaster per #579/#580 —
    //  canonical S108A LE CREUSET overhead fascia renders cleanly from mallArchitecture.js!)

    // 3G. AEON 2F (S125/S125B, x=-29.2, z=±15.8) — Authentic AEON Home & Living fascia arch (eliminates duplicate LEGO signage on 2F!)
    const aeon2fArchMat = new THREE.MeshBasicMaterial({
      map: makeBannerTex(THREE, 512, 128, '#fdf8fa', 'ÆON HOME & LIVING', 'LEVEL 2 • FIRST AVENUE LINK', '#b41b72', '#c0268d')
    });
    const aeon2fHeader = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.85, 5.2), [
      aeon2fArchMat,
      aeon2fArchMat,
      satinWhiteMat,
      satinWhiteMat,
      satinWhiteMat,
      satinWhiteMat
    ]);
    aeon2fHeader.position.set(-30.1, fy + 3.45, -15.8);
    addStatic(aeon2fHeader);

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

    // 3I. CHAMPIGNONS PÂTISSERIE (single canonical overlay atop k-champignon-2f at x=-86.5, z=15.2 — flush above counter/header, zero z-fighting!)
    const champCanopy = new THREE.Mesh(new THREE.BoxGeometry(4.3, 0.16, 2.35), warmOakMat);
    champCanopy.position.set(-86.5, fy + 3.09, 15.2);
    addStatic(champCanopy);
    const pastryGlass = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.68, 0.78), clearGlassMat);
    pastryGlass.position.set(-86.5, fy + 1.42, 14.62);
    addStatic(pastryGlass);

    // 3J. TGV CINEMAS 2F KIOSK (SK110, x=-102.5, z=-15.2) — Sleek matte-black & crimson cinema canopy overlay flush above kiosk header
    addStaticAt(new THREE.BoxGeometry(4.2, 0.14, 2.25), charcoalMat, -102.5, fy + 3.09, -15.2);
    addStaticAt(new THREE.BoxGeometry(4.26, 0.05, 2.30), crimsonMat, -102.5, fy + 3.00, -15.2);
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

    // (Purged legacy duplicate 4A–4E POV-18 fluted wall, tgvLogoPlane, 5 floating white OctahedronGeometry
    //  diamond stars, duplicate Maybank IMAX / level-3 pillar, laserCeilMesh, redSoffitMesh & foyerFloor
    //  that z-fought & hovered white diamonds across pov-18-hero.js per #487/#496!)

    // (Purged un-suspended floating duplicate 4F Now Seating nsBoard at (-76.0, 27.95, -15.5) per #579/#580 —
    //  canonical recessed dark-bezel showtime marquee renders cleanly inside EZ101-BITES in mallArchitecture.js!)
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
