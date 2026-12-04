// ============================================================================
// FIDELITY WORLD 3D MODULE — zone-upper-ez-ur
// Scope: 3F New Wing & Sportszone (y=24), 4F-5F Entertainment Zone (y=30),
//        UR Upper Roof (y=37) — Cleaned & VRAM-optimized
// ============================================================================
import { createFidelityCanvasTexture } from '../../graphics/fidelity/index.js';

let _uzTexIdx = 0;
function makeCanvasTexture(THREE, width, height, drawFn, key = null) {
  return createFidelityCanvasTexture(THREE, key || `uz_${width}x${height}_${++_uzTexIdx}`, width, height, drawFn);
}

function drawPillBoard(ctx, w, h, { bg = '#111827', border = '#facc15', title = '', subtitle = '', accent = '#facc15', lines = [] }) {
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = border;
  ctx.lineWidth = 6;
  ctx.strokeRect(8, 8, w - 16, h - 16);

  const maxW = w - 36;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = accent;
  ctx.font = `900 ${Math.round(h * 0.18)}px "Montserrat", "Arial Black", sans-serif`;
  ctx.fillText(title, w * 0.5, lines.length ? h * 0.22 : h * 0.40, maxW);

  if (subtitle) {
    ctx.fillStyle = '#e2e8f0';
    ctx.font = `600 ${Math.round(h * 0.10)}px "Montserrat", sans-serif`;
    ctx.fillText(subtitle, w * 0.5, lines.length ? h * 0.37 : h * 0.70, maxW);
  }

  if (lines.length) {
    ctx.font = `700 ${Math.round(h * 0.088)}px "Montserrat", sans-serif`;
    const startY = h * 0.53;
    const step = (h * 0.40) / Math.max(lines.length, 1);
    for (let i = 0; i < lines.length; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#ffffff' : '#cbd5e1';
      ctx.fillText(lines[i], w * 0.5, startY + i * step, maxW);
    }
  }
}

export function build(ctx) {
  const { THREE, group } = ctx;
  const animatedObjects = [];
  let activeFloor = 4;

  // ==========================================================================
  // SHARED PBR MATERIALS (enables optimal static mesh batching)
  // ==========================================================================
  const charcoalMat = new THREE.MeshStandardMaterial({ color: '#18181b', roughness: 0.42, metalness: 0.35 });
  const steelMat = new THREE.MeshStandardMaterial({ color: '#94a3b8', roughness: 0.28, metalness: 0.78 });
  const bronzeMat = new THREE.MeshStandardMaterial({ color: '#5c4632', roughness: 0.46, metalness: 0.48 });
  const goldMat = new THREE.MeshStandardMaterial({ color: '#d4af37', roughness: 0.26, metalness: 0.82 });
  const cedarMat = new THREE.MeshStandardMaterial({ color: '#9c683d', roughness: 0.64, metalness: 0.05 });
  const birchMat = new THREE.MeshStandardMaterial({ color: '#d8be98', roughness: 0.58, metalness: 0.04 });
  const travertineMat = new THREE.MeshStandardMaterial({ color: '#e7e1d6', roughness: 0.52, metalness: 0.04 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.38, metalness: 0.06 });
  const burgundyMat = new THREE.MeshStandardMaterial({ color: '#881337', roughness: 0.44, metalness: 0.14 });
  const terracottaMat = new THREE.MeshStandardMaterial({ color: '#c25934', roughness: 0.56, metalness: 0.05 });
  const crimsonVelvetMat = new THREE.MeshStandardMaterial({ color: '#991b1b', roughness: 0.78 });
  const foliageMat = new THREE.MeshStandardMaterial({ color: '#15803d', roughness: 0.76 });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: '#e0f2fe',
    transparent: true,
    opacity: 0.26,
    roughness: 0.12,
    depthWrite: false
  });

  const whiteLedMat = new THREE.MeshBasicMaterial({ color: '#ffffff' });
  const purpleLedMat = new THREE.MeshBasicMaterial({ color: '#c084fc' });
  const goldLedMat = new THREE.MeshBasicMaterial({ color: '#fde047' });
  const cyanLedMat = new THREE.MeshBasicMaterial({ color: '#22d3ee' });
  const pinkLedMat = new THREE.MeshBasicMaterial({ color: '#f472b6' });
  const orangeLedMat = new THREE.MeshBasicMaterial({ color: '#fb923c' });
  const warmFairyMat = new THREE.MeshBasicMaterial({ color: '#fef08a' });

  // ==========================================================================
  // 1. 3F SPORTSZONE & NEW WING (y = 24.0)
  // ==========================================================================
  const Y3F = 24.0;

  // 1A. Celebrity Fitness EZ216A — Subtle purple studio glass header pulse strip only
  // (Removed floating white ceiling X-bars & TRIBE LEADERS window stickers that blocked 3F-06!)
  {
    const celebGroup = new THREE.Group();
    celebGroup.position.set(-8.0, Y3F, 0);
    const celebPulseMat = new THREE.MeshBasicMaterial({ color: '#a855f7' });
    const pulseGeo = new THREE.BoxGeometry(34.0, 0.06, 0.06);
    for (const bz of [-9.75, 9.75]) {
      const strip = new THREE.Mesh(pulseGeo, celebPulseMat);
      strip.position.set(0, 3.72, bz);
      celebGroup.add(strip);
      animatedObjects.push(strip);
    }
    celebGroup.userData.pulseMat = celebPulseMat;
    group.add(celebGroup);
  }

  // 1B. 3F The Ledge Art Gallery (overhead track lighting + museum viewing benches + exhibition monolith)
  {
    const ledgeGroup = new THREE.Group();
    ledgeGroup.position.set(86.0, Y3F, -18.5);

    // Overhead matte-black track lighting rail + 8 angled spotlight cans
    const trackRail = new THREE.Mesh(new THREE.BoxGeometry(24.0, 0.08, 0.12), charcoalMat);
    trackRail.position.set(0, 4.45, 0.85);
    ledgeGroup.add(trackRail);

    const spotCanGeo = new THREE.CylinderGeometry(0.065, 0.08, 0.24, 8);
    const spotLensGeo = new THREE.CircleGeometry(0.062, 8);
    for (let i = 0; i < 8; i++) {
      const sx = -10.5 + i * 3.0;
      const can = new THREE.Mesh(spotCanGeo, charcoalMat);
      can.position.set(sx, 4.26, 0.85);
      can.rotation.x = 0.35;
      can.castShadow = false;
      const lens = new THREE.Mesh(spotLensGeo, warmFairyMat);
      lens.position.set(sx, 4.15, 0.78);
      lens.rotation.x = Math.PI / 2 + 0.35;
      ledgeGroup.add(can, lens);
    }

    // 2 Contemporary Travertine Museum Viewing Benches (clear of sculptures & highstreetVoid)
    const benchTopGeo = new THREE.BoxGeometry(2.6, 0.14, 0.78);
    const benchLegGeo = new THREE.BoxGeometry(0.14, 0.42, 0.68);
    for (const bx of [-6.0, 6.0]) {
      const top = new THREE.Mesh(benchTopGeo, travertineMat);
      top.position.set(bx, 0.49, 3.6);
      const legL = new THREE.Mesh(benchLegGeo, charcoalMat);
      legL.position.set(bx - 1.0, 0.21, 3.6);
      const legR = new THREE.Mesh(benchLegGeo, charcoalMat);
      legR.position.set(bx + 1.0, 0.21, 3.6);
      ledgeGroup.add(top, legL, legR);
    }

    // East Exhibition Monolith ("MALAYSIAN CONTEMPORARY EXHIBITION")
    const monoTex = makeCanvasTexture(THREE, 256, 512, (c, w, h) => {
      drawPillBoard(c, w, h, {
        bg: '#0f172a',
        border: '#d4af37',
        title: 'THE LEDGE',
        subtitle: 'ART GALLERY • 3F',
        accent: '#f8fafc',
        lines: ['CONTEMPORARY', 'MALAYSIAN ART', 'EXHIBITION 2025', '10AM – 10PM DAILY', 'FREE ADMISSION']
      });
    });
    const monoMat = new THREE.MeshBasicMaterial({ map: monoTex });
    const monoBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.92, 2.05, 0.26),
      [goldMat, goldMat, goldMat, goldMat, monoMat, monoMat]
    );
    monoBody.position.set(16.2, 1.025, -0.6);
    ledgeGroup.add(monoBody);

    group.add(ledgeGroup);
  }

  // 1C. 3F Highstreet Concierge & Secret Garden Trail Stand (fac-concierge-3f at x=66.8, z=23.2)
  {
    const csGroup = new THREE.Group();
    csGroup.position.set(66.8, Y3F, 20.6);

    const deskBody = new THREE.Mesh(new THREE.BoxGeometry(5.2, 1.06, 1.15), burgundyMat);
    deskBody.position.y = 0.53;
    const deskTop = new THREE.Mesh(new THREE.BoxGeometry(5.45, 0.09, 1.32), travertineMat);
    deskTop.position.y = 1.10;
    const deskTrim = new THREE.Mesh(new THREE.BoxGeometry(5.26, 0.06, 1.18), goldMat);
    deskTrim.position.y = 0.14;

    const csTex = makeCanvasTexture(THREE, 512, 128, (c, w, h) => {
      drawPillBoard(c, w, h, {
        bg: '#881337',
        border: '#fde68a',
        title: 'ONECARD CONCIERGE • 3F',
        subtitle: 'CLICK & CARRY  •  TOURIST PRIVILEGES  •  LOST & FOUND',
        accent: '#ffffff'
      });
    });
    const csSign = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 0.68), new THREE.MeshBasicMaterial({ map: csTex }));
    csSign.rotation.y = Math.PI;
    csSign.position.set(0, 0.62, -0.59);

    // Dual concierge monitors
    const monGeo = new THREE.BoxGeometry(0.52, 0.34, 0.06);
    for (const mx of [-1.2, 1.2]) {
      const mon = new THREE.Mesh(monGeo, charcoalMat);
      mon.position.set(mx, 1.32, 0.05);
      csGroup.add(mon);
    }

    // Freestanding "The SECRET GARDEN — Follow Our Location Trail" steel easel (verified 00:56:27!)
    const sgTrailTex = makeCanvasTexture(THREE, 256, 384, (c, w, h) => {
      drawPillBoard(c, w, h, {
        bg: '#064e3b',
        border: '#34d399',
        title: 'SECRET GARDEN',
        subtitle: 'UPPER ROOF • UR603A',
        accent: '#fde68a',
        lines: ['SE ASIA’S LARGEST', 'ROOFTOP GARDEN', '500+ EXOTIC FLORA', 'TAKE OVAL / RF LIFT', 'TO LEVEL UR']
      });
    });
    const easelStand = new THREE.Mesh(new THREE.BoxGeometry(0.82, 1.65, 0.12), steelMat);
    easelStand.position.set(3.8, 0.825, -0.2);
    const easelFace = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 1.08), new THREE.MeshBasicMaterial({ map: sgTrailTex }));
    easelFace.rotation.y = Math.PI;
    easelFace.position.set(3.8, 1.02, -0.27);

    csGroup.add(deskBody, deskTop, deskTrim, csSign, easelStand, easelFace);
    group.add(csGroup);
  }

  // 1D. The Oval 3F–5F Stacked Glass-Curtain Showrooms (3F XZQT, 4F CELLINI, 5F stanzo)
  //     & Iconic Suspended Circular White Overhead Dome Maintenance Hoist / Gondola Drum (POV-31!)
  //     Uses noMerge=true on the upper Oval atrium group so 5F stanzo + dome hoist cables (y=30..38)
  //     never get split into fIdx=6 and culled when viewing POV-31 from 3F (floorIdx=4)!
  const ovalHoistRef = { group: null };
  {
    const ov = ctx.BOUNDS?.ovalVoid || { cx: 138, cz: 0, rx: 19.5, rz: 12.8 };
    const upperOvalGrp = new THREE.Group();
    upperOvalGrp.name = 'OvalUpperShowroomsAndHoist';
    upperOvalGrp.userData.noMerge = true;

    const hoistWhiteMat = new THREE.MeshStandardMaterial({ color: '#f1f3f6', roughness: 0.34, metalness: 0.14 });
    const hoistRimMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.28, metalness: 0.62 });
    const hoistCableMat = new THREE.MeshStandardMaterial({ color: '#94a3b8', roughness: 0.26, metalness: 0.85 });
    const curtainMullionMat = new THREE.MeshStandardMaterial({ color: '#1e2026', roughness: 0.36, metalness: 0.55 });
    const curtainGlassMat = new THREE.MeshStandardMaterial({
      color: '#e0f2fe',
      transparent: true,
      opacity: 0.20,
      roughness: 0.08,
      metalness: 0.18,
      depthWrite: false
    });
    const warmShowroomBackMat = new THREE.MeshStandardMaterial({
      color: '#f5efe4',
      emissive: '#fde68a',
      emissiveIntensity: 0.26,
      roughness: 0.58
    });
    const warmShowroomCeilMat = new THREE.MeshBasicMaterial({ color: '#fff8e7' });
    const sofaCreamMat = new THREE.MeshStandardMaterial({ color: '#e5ddd0', roughness: 0.68 });
    const sofaCognacMat = new THREE.MeshStandardMaterial({ color: '#9a542c', roughness: 0.48 });
    const sofaSlateMat = new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.62 });
    const fasciaDarkMat = new THREE.MeshStandardMaterial({ color: '#111318', roughness: 0.35, metalness: 0.25 });

    // --- A. Suspended Circular White Overhead Dome Maintenance Hoist / Gondola Drum ---
    // Positioned at (153.4, 31.4, -6.2) cleanly inside the Oval skylight ellipse and framed
    // dead upper-center of POV-31 (cam: 145.2, 25.65, -16.5, yaw: -2.3496) beneath the glass dome!
    const hx = 153.4;
    const hy = 31.4;
    const hz = -6.2;
    const hoistGrp = new THREE.Group();
    hoistGrp.position.set(hx, hy, hz);
    hoistGrp.userData.noMerge = true;

    // Main circular white cylindrical hoist drum (open-top maintenance basket + ribbed collar)
    const drumOuter = new THREE.Mesh(new THREE.CylinderGeometry(1.92, 1.88, 1.56, 32, 1, true), hoistWhiteMat);
    drumOuter.material = hoistWhiteMat.clone();
    drumOuter.material.side = THREE.DoubleSide;
    const drumBottom = new THREE.Mesh(new THREE.CylinderGeometry(1.88, 1.82, 0.18, 32), hoistWhiteMat);
    drumBottom.position.y = -0.78;
    const drumTopRing = new THREE.Mesh(new THREE.TorusGeometry(1.92, 0.075, 10, 32), hoistRimMat);
    drumTopRing.rotation.x = Math.PI / 2;
    drumTopRing.position.y = 0.78;
    const drumMidBand = new THREE.Mesh(new THREE.TorusGeometry(1.94, 0.042, 8, 32), charcoalMat);
    drumMidBand.rotation.x = Math.PI / 2;
    drumMidBand.position.y = 0.12;
    const drumBotRing = new THREE.Mesh(new THREE.TorusGeometry(1.88, 0.065, 10, 32), hoistRimMat);
    drumBotRing.rotation.x = Math.PI / 2;
    drumBotRing.position.y = -0.84;

    // Upper safety guardrail ring & 8 stanchions above the white drum
    const guardRing = new THREE.Mesh(new THREE.TorusGeometry(1.88, 0.032, 8, 32), hoistRimMat);
    guardRing.rotation.x = Math.PI / 2;
    guardRing.position.y = 1.48;
    hoistGrp.add(drumOuter, drumBottom, drumTopRing, drumMidBand, drumBotRing, guardRing);

    const stGeo = new THREE.CylinderGeometry(0.025, 0.025, 0.76, 6);
    const workLightGeo = new THREE.CircleGeometry(0.11, 10);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const st = new THREE.Mesh(stGeo, hoistRimMat);
      st.position.set(Math.cos(a) * 1.86, 1.12, Math.sin(a) * 1.86);
      hoistGrp.add(st);

      // Subtle warm maintenance work-light lenses on underside of drum
      const wl = new THREE.Mesh(workLightGeo, warmFairyMat);
      wl.rotation.x = Math.PI / 2;
      wl.position.set(Math.cos(a) * 1.38, -0.88, Math.sin(a) * 1.38);
      hoistGrp.add(wl);
    }

    // Top circular steel suspension yoke + 4 angled spreader struts + 8 tension cables rising to dome trusses
    const yokeRing = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.055, 8, 24), hoistRimMat);
    yokeRing.rotation.x = Math.PI / 2;
    yokeRing.position.y = 2.45;
    hoistGrp.add(yokeRing);

    const cableGeo = new THREE.CylinderGeometry(0.022, 0.022, 5.4, 6);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const cable = new THREE.Mesh(cableGeo, hoistCableMat);
      cable.position.set(Math.cos(a) * 1.65, 3.65, Math.sin(a) * 1.65);
      cable.rotation.z = Math.cos(a) * 0.14;
      cable.rotation.x = -Math.sin(a) * 0.14;
      hoistGrp.add(cable);
    }
    // Overhead circular gantry trolley beam attached beneath skylight dome
    const trackRing = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.07, 8, 32), hoistRimMat);
    trackRing.rotation.x = Math.PI / 2;
    trackRing.position.y = 5.45;
    hoistGrp.add(trackRing);

    // Secondary central dome-apex suspension drum at Oval center (138, 34.4, 0) linked by horizontal tension rods
    const apexDrum = new THREE.Mesh(new THREE.CylinderGeometry(2.35, 2.25, 1.25, 32, 1, true), drumOuter.material);
    apexDrum.position.set(ov.cx - hx, 34.6 - hy, ov.cz - hz);
    const apexBot = new THREE.Mesh(new THREE.CylinderGeometry(2.25, 2.20, 0.14, 32), hoistWhiteMat);
    apexBot.position.set(ov.cx - hx, 33.95 - hy, ov.cz - hz);
    hoistGrp.add(apexDrum, apexBot);

    upperOvalGrp.add(hoistGrp);
    ovalHoistRef.group = hoistGrp;
    animatedObjects.push(hoistGrp);

    // --- B. Stacked Full-Height Glass-Curtain Showrooms: 3F XZQT, 4F CELLINI, 5F stanzo ---
    function makeShowroomFasciaMat(brand, sub, style) {
      const tex = makeCanvasTexture(THREE, 512, 128, (c, w, h) => {
        c.fillStyle = style.bg;
        c.fillRect(0, 0, w, h);
        c.fillStyle = style.line;
        c.fillRect(0, 0, w, 6);
        c.fillRect(0, h - 6, w, 6);
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillStyle = style.fg;
        c.font = style.font;
        c.fillText(brand, w * 0.5, sub ? h * 0.44 : h * 0.52, w - 36);
        if (sub) {
          c.fillStyle = style.subCol;
          c.font = '600 18px "Montserrat", Arial, sans-serif';
          c.fillText(sub, w * 0.5, h * 0.78, w - 40);
        }
      }, `ov_show_${brand.replace(/\s+/g, '')}`);
      return new THREE.MeshStandardMaterial({
        map: tex,
        emissive: '#ffffff',
        emissiveMap: tex,
        emissiveIntensity: 0.78,
        roughness: 0.25
      });
    }

    const xzqtFasciaMat = makeShowroomFasciaMat('X Z Q T', 'WHERE DESIGN MATTERS  •  3F ITALIAN LIVING', {
      bg: '#101216', line: '#d4af37', fg: '#ffffff', subCol: '#fde68a',
      font: '900 54px "Montserrat", "Arial Black", sans-serif'
    });
    const celliniFasciaMat = makeShowroomFasciaMat('C E L L I N I', 'CONTEMPORARY ITALIAN FURNITURE  •  4F', {
      bg: '#0f131a', line: '#e2e8f0', fg: '#ffffff', subCol: '#bae6fd',
      font: '800 50px Georgia, serif'
    });
    const stanzoFasciaMat = makeShowroomFasciaMat('s  t  a  n  z  o', 'AVANT-GARDE LUXURY INTERIORS  •  5F', {
      bg: '#121318', line: '#fbbf24', fg: '#ffffff', subCol: '#fde68a',
      font: '400 56px "Montserrat", "Helvetica Neue", sans-serif'
    });

    // Helper: curved-arc luxury glass-curtain showroom gallery bay around Oval East-South & East-North
    // Set at rx+3.2 / rz+3.2 so 4F/5F balconies stay 100% walkable AND 100% visible above 3F ceiling in POV-31!
    function buildShowroomArcTier(yBase, tierH, fasciaMat, sofaMat, { includeNorthEast = true, includeSouthEast = true } = {}) {
      const bayAngles = [];
      if (includeNorthEast) bayAngles.push(-0.62, -0.38);
      if (includeSouthEast) bayAngles.push(0.36, 0.64, 0.94, 1.24);
      const rX = ov.rx + 3.2;
      const rZ = ov.rz + 3.2;

      for (let bi = 0; bi < bayAngles.length; bi++) {
        const ang = bayAngles[bi];
        const bx = ov.cx + Math.cos(ang) * rX;
        const bz = ov.cz + Math.sin(ang) * rZ;
        const nx = -Math.cos(ang) / rX;
        const nz = -Math.sin(ang) / rZ;
        const yaw = Math.atan2(nx, nz);

        const bay = new THREE.Group();
        bay.position.set(bx, yBase, bz);
        bay.rotation.y = yaw;
        bay.userData.noMerge = true;

        const bayW = 5.8;
        const bayD = 2.6;
        // White architectural slab balcony fascia lip beneath showroom
        const slabLip = new THREE.Mesh(new THREE.BoxGeometry(bayW + 0.3, 0.34, 0.38), hoistWhiteMat);
        slabLip.position.set(0, 0.10, 0.32);
        // Illuminated interior backwall + warm ceiling wash + recessed showroom floor
        const backW = new THREE.Mesh(new THREE.PlaneGeometry(bayW, tierH - 0.85), warmShowroomBackMat);
        backW.position.set(0, (tierH - 0.85) * 0.5 + 0.15, -bayD);
        const ceilP = new THREE.Mesh(new THREE.PlaneGeometry(bayW, bayD), warmShowroomCeilMat);
        ceilP.rotation.x = Math.PI / 2;
        ceilP.position.set(0, tierH - 0.72, -bayD * 0.5);
        const floorP = new THREE.Mesh(new THREE.BoxGeometry(bayW, 0.08, bayD + 0.2), travertineMat);
        floorP.position.set(0, 0.04, -bayD * 0.5);

        // Full-height dark-mullioned glass curtain wall
        const glassPane = new THREE.Mesh(new THREE.PlaneGeometry(bayW - 0.16, tierH - 0.96), curtainGlassMat);
        glassPane.position.set(0, (tierH - 0.96) * 0.5 + 0.22, 0.06);
        bay.add(slabLip, backW, ceilP, floorP, glassPane);

        for (const mx of [-bayW * 0.5, -bayW * 0.17, bayW * 0.17, bayW * 0.5]) {
          const mul = new THREE.Mesh(new THREE.BoxGeometry(0.085, tierH - 0.82, 0.14), curtainMullionMat);
          mul.position.set(mx, (tierH - 0.82) * 0.5 + 0.15, 0.08);
          bay.add(mul);
        }

        // Bold glowing upper brand fascia header cleanly facing Oval atrium!
        const fasciaBox = new THREE.Mesh(
          new THREE.BoxGeometry(bayW + 0.14, 0.78, 0.24),
          [fasciaDarkMat, fasciaDarkMat, fasciaDarkMat, fasciaDarkMat, fasciaMat, fasciaDarkMat]
        );
        fasciaBox.position.set(0, tierH - 0.36, 0.14);
        bay.add(fasciaBox);

        // Designer furniture vignette inside every bay (modular sofa + marble coffee table + warm glowing floor lamp!)
        const sofaB = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.44, 0.92), sofaMat);
        sofaB.position.set(-0.35, 0.28, -1.55);
        const sofaBk = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.56, 0.22), sofaMat);
        sofaBk.position.set(-0.35, 0.64, -1.92);
        const table = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.32, 0.66), whiteMat);
        table.position.set(-0.35, 0.22, -0.68);
        const lampStem = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.035, 1.72, 6), goldMat);
        lampStem.position.set(1.45, 0.90, -1.45);
        const lampGlobe = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), warmFairyMat);
        lampGlobe.position.set(1.45, 1.82, -1.45);
        bay.add(sofaB, sofaBk, table, lampStem, lampGlobe);

        upperOvalGrp.add(bay);
      }
    }

    // 4F CELLINI (y = 30.0..34.0) & 5F stanzo (y = 34.1..38.0) stacked right along the upper Oval curtain!
    buildShowroomArcTier(30.0, 4.0, celliniFasciaMat, sofaCognacMat, { includeNorthEast: true, includeSouthEast: true });
    buildShowroomArcTier(34.1, 3.9, stanzoFasciaMat, sofaSlateMat, { includeNorthEast: true, includeSouthEast: true });

    // 3F XZQT enhanced glowing fascia + illuminated designer furniture bays facing -X along East wall (x=171.6)
    // and South-East 3F Oval rim fascia so 3F XZQT reads unmistakably beneath 4F CELLINI & 5F stanzo!
    for (const xzZ of [-12.5, 8.5, 15.8]) {
      const xzFascia = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, 0.86, 7.6),
        [fasciaDarkMat, xzqtFasciaMat, fasciaDarkMat, fasciaDarkMat, fasciaDarkMat, fasciaDarkMat]
      );
      xzFascia.position.set(171.25, Y3F + 4.35, xzZ);
      upperOvalGrp.add(xzFascia);
    }
    // 3F XZQT South-East curved balcony fascia facing directly toward POV-31!
    for (const ang of [0.58, 0.96]) {
      const bx = ov.cx + Math.cos(ang) * (ov.rx + 3.2);
      const bz = ov.cz + Math.sin(ang) * (ov.rz + 3.2);
      const nx = -Math.cos(ang) / (ov.rx + 3.2);
      const nz = -Math.sin(ang) / (ov.rz + 3.2);
      const xzBaySign = new THREE.Mesh(
        new THREE.BoxGeometry(5.6, 0.78, 0.22),
        [fasciaDarkMat, fasciaDarkMat, fasciaDarkMat, fasciaDarkMat, xzqtFasciaMat, fasciaDarkMat]
      );
      xzBaySign.position.set(bx, Y3F + 4.55, bz);
      xzBaySign.rotation.y = Math.atan2(nx, nz);
      upperOvalGrp.add(xzBaySign);
    }

    group.add(upperOvalGrp);
  }

  // ==========================================================================
  // 2. 4F–5F ENTERTAINMENT ZONE (y = 30.0)
  //    BUG-03 FIX: ZERO desks, counters, strips, or canopies protrude past z = 23.2!
  // ==========================================================================
  const Y4F = 30.0;

  // 2B. EZ401 Wangsa Bowl: Cosmic Lane LED strictly INDOORS behind z = 23.2 glass
  //     (BUG-03 FIX: Removed duplicate outside SHOE RENTAL • PRO SHOP desk & 5 bowling balls —
  //      EZ401 already has a full indoor pro shop!)
  {
    const bowlAdd = new THREE.Group();
    bowlAdd.position.set(0, Y4F, 0);

    // Animated cosmic LED strip strictly INDOORS along indoor bowling lane front edge (z = 24.4 > 23.2!)
    const cosmicMat = new THREE.MeshBasicMaterial({ color: '#38bdf8' });
    const cosmicStrip = new THREE.Mesh(new THREE.BoxGeometry(11.6, 0.05, 0.05), cosmicMat);
    cosmicStrip.position.set(36.0, 0.06, 24.4);
    bowlAdd.add(cosmicStrip);
    bowlAdd.userData.cosmicMat = cosmicMat;
    animatedObjects.push(cosmicStrip);

    group.add(bowlAdd);
  }

  // 2C. EZ402 Toy Catcher: Token Exchange & Prize Counter + Pastel Overhead Ribbon Canopy
  //     BUG-03 FIX: Moved strictly INDOORS behind z >= 23.8 (front edge z = 24.07, glass at z = 23.2)!
  {
    const tcGroup = new THREE.Group();
    tcGroup.position.set(0, Y4F, 0);

    // Token Exchange Counter strictly INDOORS at x=61.2, z=24.65 (front edge z=24.07 >= 23.8!)
    const tkDesk = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.04, 1.05), pinkLedMat);
    tkDesk.position.set(61.2, 0.52, 24.65);
    const tkTop = new THREE.Mesh(new THREE.BoxGeometry(3.34, 0.08, 1.16), whiteMat);
    tkTop.position.set(61.2, 1.06, 24.65);
    const tkTex = makeCanvasTexture(THREE, 512, 128, (c, w, h) => {
      drawPillBoard(c, w, h, {
        bg: '#831843',
        border: '#facc15',
        title: 'TOKEN EXCHANGE',
        subtitle: 'RM10 = 10 TOKENS  •  PRIZE REDEMPTION • EZ402',
        accent: '#fbcfe8'
      });
    });
    const tkSign = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 0.65), new THREE.MeshBasicMaterial({ map: tkTex }));
    tkSign.rotation.y = Math.PI;
    tkSign.position.set(61.2, 0.58, 24.11);

    // Glass plushie showcase box atop counter (strictly indoors at z=24.65)
    const vitrine = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.95, 0.72), glassMat);
    vitrine.position.set(61.2, 1.56, 24.65);
    tcGroup.add(tkDesk, tkTop, tkSign, vitrine);

    // Overhead Kawaii Pastel Neon Ribbon Canopy strictly INDOORS at z=24.2 (behind z=23.2 glass!)
    const canopyRail = new THREE.Mesh(new THREE.BoxGeometry(18.0, 0.10, 0.14), pinkLedMat);
    canopyRail.position.set(73.0, 3.85, 24.2);
    const starGeo = new THREE.OctahedronGeometry(0.18, 0);
    for (let s = 0; s < 6; s++) {
      const star = new THREE.Mesh(starGeo, s % 2 === 0 ? goldLedMat : cyanLedMat);
      star.position.set(65.5 + s * 3.0, 3.45, 24.2);
      star.castShadow = false;
      tcGroup.add(star);
    }
    tcGroup.add(canopyRail);
    group.add(tcGroup);
  }

  // 2D. EZ501 Camp5 Climbing: Eat Well Café Espresso Cart (removed clipped Camp5 totem!)
  {
    const campAdd = new THREE.Group();
    campAdd.position.set(0, Y4F, 0);

    // Eat Well Café Birch-Plywood Espresso Bar Cart at x=15.6, z=8.5 (South of lift, clear of walkway)
    const cafeBase = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.05, 3.2), birchMat);
    cafeBase.position.set(15.6, 0.525, 8.5);
    const cafeTop = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.08, 3.36), travertineMat);
    cafeTop.position.set(15.6, 1.08, 8.5);
    const cafeCanopy = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.10, 3.4), charcoalMat);
    cafeCanopy.position.set(15.6, 2.65, 8.5);
    const cafeTex = makeCanvasTexture(THREE, 512, 128, (c, w, h) => {
      drawPillBoard(c, w, h, {
        bg: '#14161a',
        border: '#bef264',
        title: 'EAT WELL CAFÉ',
        subtitle: 'SMOOTHIES • ESPRESSO • PROTEIN BOWLS • CAMP5',
        accent: '#bef264'
      });
    }, 'uz_eatwell');
    const cafeHeader = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 0.58), new THREE.MeshBasicMaterial({ map: cafeTex }));
    cafeHeader.rotation.y = Math.PI / 2;
    cafeHeader.position.set(16.26, 2.38, 8.5);
    for (const cz of [6.95, 10.05]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.56, 8), charcoalMat);
      post.position.set(15.6, 1.86, cz);
      campAdd.add(post);
    }
    campAdd.add(cafeBase, cafeTop, cafeCanopy, cafeHeader);
    group.add(campAdd);
  }

  // 2E. EZ502 Diva Karaoke: Crimson entrance carpet strictly inside threshold (z = 24.1 > 23.2!)
  {
    const divaAdd = new THREE.Group();
    divaAdd.position.set(0, Y4F, 0);
    const carpet = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.016, 1.6), crimsonVelvetMat);
    carpet.position.set(123.5, 0.008, 24.1);
    divaAdd.add(carpet);
    group.add(divaAdd);
  }

  // 2F. EZ503 Cross Fire Arcade: Rotating neon accent ring flush on storefront plane (z = 23.28 > 23.2!)
  {
    const cfAdd = new THREE.Group();
    cfAdd.position.set(0, Y4F, 0);
    const spinRing = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.035, 8, 28), orangeLedMat);
    spinRing.position.set(155.6, 3.35, 23.28);
    cfAdd.add(spinRing);
    animatedObjects.push(spinRing);
    cfAdd.userData.spinRing = spinRing;
    group.add(cfAdd);
  }

  // ==========================================================================
  // 3. UR UPPER ROOF (y = 37.0)
  // ==========================================================================
  const YUR = 37.0;

  // 3A. UR603A The Secret Garden: Botanical Species Lecterns + Cedar Fairy-Light Pergola Arches + Fluttering Butterflies
  const butterflies = [];
  {
    const sgAdd = new THREE.Group();
    sgAdd.position.set(0, YUR, 0);

    // 4 Angled Bronze Botanical Species Information Lecterns (100% on solid UR terrace outside Rainforest void!)
    const lecternSpecs = [
      { x: 24.5, z: -15.5, rotY: 0.4, title: 'NEPENTHES', sub: 'TROPICAL PITCHER PLANT • BORNEO' },
      { x: 38.0, z: -18.5, rotY: 0, title: 'RARE ORCHIDS', sub: '500+ EXOTIC ROOFTOP SPECIES' },
      { x: 52.5, z: -15.5, rotY: -0.5, title: 'BIO-CHAR SOIL', sub: 'SUSTAINABLE ROOFTOP ECOSYSTEM' },
      { x: 48.0, z: 16.5, rotY: Math.PI, title: 'RAINFOREST CANOPY', sub: 'UR603A • SE ASIA LARGEST ROOF GARDEN' }
    ];
    const postGeo = new THREE.CylinderGeometry(0.045, 0.055, 1.02, 8);
    const plaqueFrameGeo = new THREE.BoxGeometry(0.76, 0.06, 0.48);

    for (const ls of lecternSpecs) {
      const lg = new THREE.Group();
      lg.position.set(ls.x, 0, ls.z);
      lg.rotation.y = ls.rotY;
      const post = new THREE.Mesh(postGeo, bronzeMat);
      post.position.y = 0.51;
      const frame = new THREE.Mesh(plaqueFrameGeo, bronzeMat);
      frame.position.set(0, 1.04, 0);
      frame.rotation.x = 0.55;
      const tex = makeCanvasTexture(THREE, 256, 160, (c, w, h) => {
        drawPillBoard(c, w, h, {
          bg: '#064e3b',
          border: '#fde68a',
          title: ls.title,
          subtitle: ls.sub,
          accent: '#fde68a'
        });
      });
      const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.68, 0.40), new THREE.MeshBasicMaterial({ map: tex }));
      plate.position.set(0, 1.08, 0.02);
      plate.rotation.x = -Math.PI / 2 + 0.55;
      lg.add(post, frame, plate);
      sgAdd.add(lg);
    }

    // 2 Cedar Pergola Fairy-Light Trellis Archways along the Secret Garden promenade (x=32 & x=45, z=-16.8)
    const archPostGeo = new THREE.BoxGeometry(0.22, 3.3, 0.22);
    const archBeamGeo = new THREE.BoxGeometry(0.26, 0.22, 5.2);
    const bulbGeo = new THREE.SphereGeometry(0.065, 6, 6);
    const vineCardGeo = new THREE.PlaneGeometry(0.38, 0.56);
    const vineCardMat = new THREE.MeshStandardMaterial({ color: '#2c6e3b', roughness: 0.72, side: THREE.DoubleSide });

    for (const ax of [32.0, 45.0]) {
      for (const az of [-19.2, -14.4]) {
        const p = new THREE.Mesh(archPostGeo, cedarMat);
        p.position.set(ax, 1.65, az);
        sgAdd.add(p);
        for (let v = 0; v < 4; v++) {
          const ang = (v / 4) * Math.PI * 2;
          const leaf = new THREE.Mesh(vineCardGeo, vineCardMat);
          leaf.position.set(ax + Math.cos(ang) * 0.14, 2.75 + (v % 2) * 0.14, az + Math.sin(ang) * 0.14);
          leaf.rotation.set(0.28, ang, 0.15);
          leaf.castShadow = false;
          sgAdd.add(leaf);
        }
      }
      const beam = new THREE.Mesh(archBeamGeo, cedarMat);
      beam.position.set(ax, 3.35, -16.8);
      sgAdd.add(beam);

      for (let b = 0; b < 7; b++) {
        const bz = -18.9 + b * 0.7;
        const sag = Math.sin((b / 6) * Math.PI) * 0.26;
        const bulb = new THREE.Mesh(bulbGeo, warmFairyMat);
        bulb.position.set(ax, 3.16 - sag, bz);
        bulb.castShadow = false;
        sgAdd.add(bulb);
      }
    }

    // 8 Animated Golden & Morpho Butterflies fluttering over the Secret Garden beds
    const wingGeo = new THREE.PlaneGeometry(0.16, 0.11);
    const bfGoldMat = new THREE.MeshBasicMaterial({ color: '#facc15', side: THREE.DoubleSide });
    const bfCyanMat = new THREE.MeshBasicMaterial({ color: '#38bdf8', side: THREE.DoubleSide });
    const bfCenters = [
      [28, 1.6, -15.5], [35, 1.9, -13.0], [42, 1.7, -17.0], [50, 2.1, -14.5],
      [33, 1.8, 6.0], [44, 1.6, 9.0], [54, 2.0, -9.0], [24, 1.7, -10.5]
    ];
    for (let i = 0; i < bfCenters.length; i++) {
      const [bx, by, bz] = bfCenters[i];
      const bf = new THREE.Group();
      bf.position.set(bx, by, bz);
      const mat = i % 3 === 0 ? bfCyanMat : bfGoldMat;
      const wL = new THREE.Mesh(wingGeo, mat);
      wL.position.x = -0.08;
      const wR = new THREE.Mesh(wingGeo, mat);
      wR.position.x = 0.08;
      bf.add(wL, wR);
      bf.userData = { cx: bx, cy: by, cz: bz, phase: i * 0.85, wL, wR };
      sgAdd.add(bf);
      animatedObjects.push(bf);
      butterflies.push(bf);
    }

    group.add(sgAdd);
  }

  // 3B. UR602 Padang Futsal & UR603 Baseball Cage: Team Dugout Shelter + Hydration + Radar Speed Display
  {
    const sportsAdd = new THREE.Group();
    sportsAdd.position.set(0, YUR, 0);

    // Shaded Team Dugout Bench Shelter along the open corridor between Futsal (z=-4.75) & Baseball (z=10.5)
    const dugX = 89.0;
    const dugZ = 2.5;
    const roof = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.14, 2.4), charcoalMat);
    roof.position.set(dugX, 2.65, dugZ);
    const benchSeat = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.10, 0.62), cedarMat);
    benchSeat.position.set(dugX, 0.48, dugZ);
    const benchBack = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.42, 0.08), cedarMat);
    benchBack.position.set(dugX, 0.84, dugZ + 0.28);
    for (const dx of [-3.1, 3.1]) {
      for (const dz of [-0.95, 0.95]) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 2.6, 8), steelMat);
        post.position.set(dugX + dx, 1.3, dugZ + dz);
        sportsAdd.add(post);
      }
    }
    // Sports hydration cooler barrel
    const cooler = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.22, 0.56, 12), orangeLedMat);
    cooler.position.set(dugX + 2.95, 0.62, dugZ);
    const coolerStand = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.34, 0.56), charcoalMat);
    coolerStand.position.set(dugX + 2.95, 0.17, dugZ);

    // Dual-sided UR602 / UR603 Booking & Rules Pylon
    const rulesTex = makeCanvasTexture(THREE, 256, 384, (c, w, h) => {
      drawPillBoard(c, w, h, {
        bg: '#0f172a',
        border: '#22c55e',
        title: 'ROOFTOP SPORTS',
        subtitle: 'UR602 FUTSAL • UR603 BASEBALL',
        accent: '#22c55e',
        lines: ['PADANG @ 1U (NORTH)', 'FIFA SYNTHETIC TURF', 'BASEBALL @ 1U (SOUTH)', '3 AUTO PITCHING LANES', 'BOOK VIA 1U SUPERAPP']
      });
    });
    const pylon = new THREE.Mesh(new THREE.BoxGeometry(0.88, 1.95, 0.20), charcoalMat);
    pylon.position.set(dugX - 4.4, 0.975, dugZ);
    const pylonFace = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 1.32), new THREE.MeshBasicMaterial({ map: rulesTex }));
    pylonFace.position.set(dugX - 4.4, 1.12, dugZ + 0.11);
    const pylonBack = pylonFace.clone();
    pylonBack.rotation.y = Math.PI;
    pylonBack.position.z = dugZ - 0.11;

    sportsAdd.add(roof, benchSeat, benchBack, cooler, coolerStand, pylon, pylonFace, pylonBack);

    // Baseball Cage Radar Speed Display ("118 KM/H") & Helmet/Bat Rack at West entry (x=77.6, z=11.4)
    const radarTex = makeCanvasTexture(THREE, 256, 128, (c, w, h) => {
      drawPillBoard(c, w, h, {
        bg: '#09090b',
        border: '#f97316',
        title: '118 KM/H',
        subtitle: 'PITCH SPEED RADAR • UR603',
        accent: '#fb923c'
      });
    });
    const radarBox = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.72, 1.32),
      [new THREE.MeshBasicMaterial({ map: radarTex }), new THREE.MeshBasicMaterial({ map: radarTex }), charcoalMat, charcoalMat, charcoalMat, charcoalMat]
    );
    radarBox.position.set(77.6, 2.35, 11.4);
    const radarPole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 2.3, 8), steelMat);
    radarPole.position.set(77.6, 1.15, 11.4);
    sportsAdd.add(radarBox, radarPole);

    group.add(sportsAdd);
  }

  // 3C. UR601 ASCARO Padel Animated Rally Ball + Sunset String Lights + KL Skyline Viewfinder
  // (Removed clipped orange ASCARO PAD kiosk at UR-06 right edge!)
  let padelRallyBall = null;
  {
    const ascaroAdd = new THREE.Group();
    ascaroAdd.position.set(0, YUR, 0);

    // Animated Padel Rally Ball gently arcing across Court 1 (x=133, z=-21.5)
    padelRallyBall = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), goldLedMat);
    padelRallyBall.position.set(133.0, 1.8, -21.5);
    ascaroAdd.add(padelRallyBall);
    animatedObjects.push(padelRallyBall);

    // Warm Sunset Edison String-Light Festoons spanning ASCARO Sunset Lounge pergola (x=124..148, z=18.0)
    const festoonBulbGeo = new THREE.SphereGeometry(0.075, 6, 6);
    for (let i = 0; i < 12; i++) {
      const fx = 124.5 + i * 2.1;
      const sag = Math.sin(((i % 4) / 3) * Math.PI) * 0.22;
      const bulb = new THREE.Mesh(festoonBulbGeo, warmFairyMat);
      bulb.position.set(fx, 3.22 - sag, 18.0);
      bulb.castShadow = false;
      ascaroAdd.add(bulb);
    }

    // KL Skyline Panoramic Viewfinder Plinth at x=166.0, z=-12.0 (East of Oval dome, South of Padel Court 2)
    const vfGroup = new THREE.Group();
    vfGroup.position.set(166.0, 0, -12.0);
    const vfPed = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.22, 1.18, 12), bronzeMat);
    vfPed.position.y = 0.59;
    const vfScope = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.42, 10), goldMat);
    vfScope.rotation.z = Math.PI / 2;
    vfScope.position.set(0.06, 1.28, 0);
    const vfTex = makeCanvasTexture(THREE, 256, 128, (c, w, h) => {
      drawPillBoard(c, w, h, {
        bg: '#1c1917',
        border: '#d4af37',
        title: 'KL SKYLINE DECK',
        subtitle: 'KLCC 11.2 KM  •  MERDEKA 118 10.4 KM',
        accent: '#fde68a'
      });
    });
    const vfPlaque = new THREE.Mesh(new THREE.PlaneGeometry(0.86, 0.42), new THREE.MeshBasicMaterial({ map: vfTex }));
    vfPlaque.rotation.x = -Math.PI / 2 + 0.55;
    vfPlaque.rotation.z = -Math.PI / 2;
    vfPlaque.position.set(-0.55, 0.92, 0);
    const vfStand = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.88, 0.88), bronzeMat);
    vfStand.position.set(-0.55, 0.44, 0);
    vfGroup.add(vfPed, vfScope, vfStand, vfPlaque);
    ascaroAdd.add(vfGroup);

    group.add(ascaroAdd);
  }

  // Collect animated material/group references cleanly
  const celebPulseGroup = group.children.find((ch) => ch.userData && ch.userData.pulseMat);
  const bowlCosmicGroup = group.children.find((ch) => ch.userData && ch.userData.cosmicMat);
  const divaChandelierGroup = group.children.find((ch) => ch.userData && ch.userData.chandelier);
  const cfSpinGroup = group.children.find((ch) => ch.userData && ch.userData.spinRing);

  return {
    group,
    animatedObjects,
    onFloorChange(floorIdx) {
      activeFloor = floorIdx;
    },
    update(_dt, elapsed) {
      // Only animate elements on the active upper floors (3F=4, 4F-5F=5, UR=6)
      if (activeFloor === 4 && celebPulseGroup) {
        const pulse = 0.65 + 0.35 * Math.sin(elapsed * 2.8);
        celebPulseGroup.userData.pulseMat.color.setRGB(0.66 * pulse + 0.25, 0.33 * pulse, 0.97 * pulse);
      } else if (activeFloor === 5) {
        if (bowlCosmicGroup) {
          const t = 0.5 + 0.5 * Math.sin(elapsed * 2.2);
          bowlCosmicGroup.userData.cosmicMat.color.setRGB(0.15 + 0.8 * t, 0.55 + 0.25 * (1 - t), 0.95 * (1 - t) + 0.15 * t);
        }
        if (divaChandelierGroup) {
          divaChandelierGroup.userData.chandelier.rotation.y = elapsed * 0.25;
        }
        if (cfSpinGroup) {
          cfSpinGroup.userData.spinRing.rotation.z = elapsed * 1.4;
        }
      } else if (activeFloor === 6) {
        for (let i = 0; i < butterflies.length; i++) {
          const bf = butterflies[i];
          const u = bf.userData;
          const a = elapsed * 0.9 + u.phase;
          bf.position.set(
            u.cx + Math.cos(a) * 1.15,
            u.cy + Math.sin(a * 2.1) * 0.28,
            u.cz + Math.sin(a * 0.8) * 1.05
          );
          bf.rotation.y = -a;
          const flap = Math.sin(elapsed * 14.0 + u.phase) * 0.65;
          u.wL.rotation.z = flap;
          u.wR.rotation.z = -flap;
        }
        if (padelRallyBall) {
          const phase = (elapsed * 0.75) % 2.0;
          const ping = phase < 1.0 ? phase : 2.0 - phase;
          padelRallyBall.position.set(
            133.0 - 4.4 + ping * 8.8,
            1.15 + Math.sin(ping * Math.PI) * 1.65,
            -21.5 + Math.sin(elapsed * 1.2) * 1.8
          );
        }
      }
    }
  };
}
