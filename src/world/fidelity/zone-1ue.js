// Stage 3 Fidelity World 3D Module: 1 Utama E (LG – 3F) — Cleaned & deduplicated
import { createFidelityCanvasTexture } from '../../graphics/fidelity/index.js';

let _ueTexIdx = 0;
function makeCanvasTex(THREE, w, h, drawFn, repeatX = 1, repeatY = 1, key = null) {
  return createFidelityCanvasTexture(THREE, key || `z1ue_${w}x${h}_${++_ueTexIdx}`, w, h, drawFn, { repeatX, repeatY });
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

  // (Removed duplicate 1UE GF ceiling waves, halo rings piercing signs, Z-fighting diamond floor,
  //  and duplicate hanging signs — canonical 1UE ceiling/floor live in mallArchitecture/proceduralTextures
  //  and single-owner hanging signs live in sys-signage-wayfinding.js!)

  // =========================================================================
  // 3. POV-03 HERO: GF MRT PINTU B SKYWALK LINK PORTAL (cam: -158, 2.5, yaw 1.4464)
  //    Dark charcoal-granite skywalk floor + bold yellow tactile guide strip,
  //    angled steel-blue portal piers, stainless vertical picket railings,
  //    frosted backlit white glass side panels w/ dark charcoal mullions,
  //    overhead white "↑ Pintu B | 1 Utama" fascia, slatted metal ceiling,
  //    and vibrant orange-and-white "1 UTAMA SHOPPING CENTRE" welcome mural!
  // =========================================================================
  {
    const yGF = 6.0;
    const mrtLinkG = new THREE.Group();
    mrtLinkG.position.set(-158.0, yGF, 2.5);
    mrtLinkG.rotation.y = 1.4464; // Local -Z looks straight down POV-03 sightline!
    group.add(mrtLinkG);

    // Honed dark speckled charcoal-granite floor texture (sits cleanly at y+0.026 above mirror reflector!)
    const graniteTex = makeCrispTex(THREE, 512, 512, (g, w, h) => {
      g.fillStyle = '#333840';
      g.fillRect(0, 0, w, h);
      // Rectangular architectural granite slabs
      g.strokeStyle = 'rgba(18, 20, 24, 0.55)';
      g.lineWidth = 4;
      for (let y = 0; y < h; y += 128) {
        g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke();
      }
      for (let x = 0; x < w; x += 128) {
        g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke();
      }
      for (let i = 0; i < 1400; i++) {
        const sx = (i * 89) % w;
        const sy = (i * 157) % h;
        g.fillStyle = i % 3 === 0 ? 'rgba(203,213,225,0.12)' : 'rgba(15,23,42,0.18)';
        g.fillRect(sx, sy, 3, 3);
      }
    }, { repeatX: 2, repeatY: 6 });
    const graniteFloorMat = new THREE.MeshStandardMaterial({ map: graniteTex, roughness: 0.42, metalness: 0.12 });

    // Raised yellow tactile directional paving strip
    const tactileTex = makeCrispTex(THREE, 128, 256, (g, w, h) => {
      g.fillStyle = '#eab308';
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#fde047';
      for (let bx = 18; bx < w - 12; bx += 26) {
        g.fillRect(bx, 6, 12, h - 12);
      }
      g.strokeStyle = '#a16207';
      g.lineWidth = 4;
      g.strokeRect(2, 2, w - 4, h - 4);
    }, { repeatX: 1, repeatY: 18 });
    const tactileStripMat = new THREE.MeshStandardMaterial({ map: tactileTex, roughness: 0.48, metalness: 0.06 });

    const steelBluePierMat = new THREE.MeshStandardMaterial({ color: '#4d7396', roughness: 0.40, metalness: 0.36 });
    const frostedBacklitGlassMat = new THREE.MeshStandardMaterial({
      color: '#f1f5f9',
      emissive: '#e2e8f0',
      emissiveIntensity: 0.42,
      roughness: 0.34,
      metalness: 0.08
    });
    const slatSilverMat = new THREE.MeshStandardMaterial({ color: '#cbd2d9', roughness: 0.32, metalness: 0.62 });
    const coolLedBarMat = new THREE.MeshBasicMaterial({ color: '#f8fafc' });

    // Skywalk charcoal-granite deck & continuous central yellow tactile guide strip
    addMesh(mrtLinkG, new THREE.BoxGeometry(5.6, 0.016, 16.5), graniteFloorMat, 0, 0.028, -6.5);
    addMesh(mrtLinkG, new THREE.BoxGeometry(0.38, 0.012, 16.2), tactileStripMat, -0.35, 0.038, -6.5);

    // Side frosted backlit white glass wall panels w/ dark charcoal mullion bands (z_local = +1.0..-11.2)
    for (const side of [-1, 1]) {
      const wx = side * 2.82;
      addMesh(mrtLinkG, new THREE.BoxGeometry(0.14, 4.15, 12.6), frostedBacklitGlassMat, wx, 2.08, -5.2);
      // Dark charcoal base plinth, mid rail, top transom & vertical mullions
      addMesh(mrtLinkG, new THREE.BoxGeometry(0.22, 0.32, 12.8), darkCharcoalMat, wx, 0.16, -5.2);
      addMesh(mrtLinkG, new THREE.BoxGeometry(0.22, 0.14, 12.8), darkCharcoalMat, wx, 1.15, -5.2);
      addMesh(mrtLinkG, new THREE.BoxGeometry(0.22, 0.16, 12.8), darkCharcoalMat, wx, 2.95, -5.2);
      addMesh(mrtLinkG, new THREE.BoxGeometry(0.24, 0.24, 12.8), darkCharcoalMat, wx, 4.10, -5.2);
      for (let mz = 0.8; mz >= -11.2; mz -= 2.0) {
        addMesh(mrtLinkG, new THREE.BoxGeometry(0.22, 4.2, 0.14), darkCharcoalMat, wx, 2.10, mz);
      }
    }

    // Stainless vertical picket railings along the left skywalk threshold (z_local = -0.5..-7.8)
    addMesh(mrtLinkG, new THREE.CylinderGeometry(0.032, 0.032, 7.6, 8), steelMat, -2.42, 1.02, -4.2, Math.PI * 0.5);
    addMesh(mrtLinkG, new THREE.CylinderGeometry(0.022, 0.022, 7.6, 6), steelMat, -2.42, 0.14, -4.2, Math.PI * 0.5);
    for (let pz = -0.6; pz >= -7.8; pz -= 0.26) {
      addMesh(mrtLinkG, new THREE.CylinderGeometry(0.011, 0.011, 0.88, 6), steelMat, -2.42, 0.58, pz);
    }
    // Right low brushed-stainless handrail
    addMesh(mrtLinkG, new THREE.CylinderGeometry(0.030, 0.030, 7.6, 8), steelMat, 2.45, 0.96, -4.2, Math.PI * 0.5);

    // Angled steel-blue structural portal piers flanking the elevated skywalk threshold
    for (const pz of [-6.8, -11.4]) {
      for (const side of [-1, 1]) {
        addMesh(mrtLinkG, new THREE.BoxGeometry(0.56, 4.35, 0.68), steelBluePierMat, side * 2.52, 2.18, pz, 0, 0, side * 0.065);
        addMesh(mrtLinkG, new THREE.BoxGeometry(0.64, 0.18, 0.76), steelMat, side * 2.56, 0.09, pz);
      }
      // Overhead steel-blue structural portal lintel
      addMesh(mrtLinkG, new THREE.BoxGeometry(5.6, 0.42, 0.62), steelBluePierMat, 0, 4.22, pz);
    }

    // Recessed slatted silver metal ceiling + matte-white plenum backing (kills pitch-black gap!)
    addMesh(mrtLinkG, new THREE.BoxGeometry(6.0, 0.16, 15.2), whiteMat, 0, 4.46, -6.0);
    for (let cz = 1.0; cz >= -13.0; cz -= 0.44) {
      addMesh(mrtLinkG, new THREE.BoxGeometry(5.5, 0.10, 0.18), slatSilverMat, 0, 4.24, cz);
    }
    for (const lx of [-1.45, 1.45]) {
      addMesh(mrtLinkG, new THREE.BoxGeometry(0.14, 0.06, 13.4), coolLedBarMat, lx, 4.16, -5.8);
    }

    // Overhead white MRT wayfinding fascia reading "↑ Pintu B | 1 Utama"
    const pintuBFasciaTex = makeCrispTex(THREE, 1024, 192, (g, w, h) => {
      g.fillStyle = '#f8fafc';
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#1e293b';
      g.fillRect(0, 0, w, 12);
      g.fillRect(0, h - 12, w, 12);
      // Upward bold arrow box on left
      g.fillStyle = '#0f172a';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '900 108px "Inter", Arial, sans-serif';
      g.fillText('↑', 135, h * 0.52);
      // "Pintu B"
      g.textAlign = 'left';
      g.font = '800 76px "Inter", Arial, sans-serif';
      g.fillStyle = '#0f172a';
      g.fillText('Pintu B', 228, h * 0.52);
      // Vertical divider
      g.fillStyle = '#94a3b8';
      g.fillRect(548, 34, 6, h - 68);
      // "1 Utama"
      g.fillStyle = '#0369a1';
      g.font = '800 76px "Inter", Arial, sans-serif';
      g.fillText('1 Utama', 592, h * 0.52);
    });
    const pintuBFasciaMat = new THREE.MeshStandardMaterial({
      map: pintuBFasciaTex,
      emissive: '#ffffff',
      emissiveMap: pintuBFasciaTex,
      emissiveIntensity: 0.42,
      roughness: 0.24
    });
    addMesh(mrtLinkG, new THREE.BoxGeometry(4.85, 0.72, 0.14), [darkCharcoalMat, darkCharcoalMat, darkCharcoalMat, darkCharcoalMat, pintuBFasciaMat, pintuBFasciaMat], 0, 3.68, -5.8);

    // Vibrant Orange-and-White "1 UTAMA SHOPPING CENTRE" Welcome Mural Arch & Concourse Focal Mural!
    const welcomeHeroTex = makeCrispTex(THREE, 1024, 512, (g, w, h) => {
      const grad = g.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#f97316');
      grad.addColorStop(0.5, '#ea580c');
      grad.addColorStop(1, '#c2410c');
      g.fillStyle = grad;
      g.fillRect(0, 0, w, h);

      // Crisp white header banner "1 UTAMA SHOPPING CENTRE"
      g.fillStyle = '#ffffff';
      g.fillRect(0, 0, w, 128);
      g.fillStyle = '#ea580c';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '900 58px "Inter", Arial, sans-serif';
      g.fillText('1 UTAMA SHOPPING CENTRE', w * 0.5, 66);

      // 4 Vibrant Illustrated Lifestyle Vignette Tiles (FlowRider, Windlab, Dining, Shopping)
      const tiles = [
        { x: 36, col: '#0284c7', title: 'FLOWRIDER', sub: 'SURF THE WAVE' },
        { x: 278, col: '#0ea5e9', title: 'WINDLAB', sub: 'SKYDIVING' },
        { x: 520, col: '#dc2626', title: 'DINING', sub: 'ASIAN & CAFE' },
        { x: 762, col: '#9333ea', title: 'SHOPPING', sub: '700+ STORES' }
      ];
      for (const t of tiles) {
        g.fillStyle = '#ffffff';
        g.fillRect(t.x - 6, 152, 218, 258);
        g.fillStyle = t.col;
        g.fillRect(t.x, 158, 206, 180);
        // Playful stylized graphic motif inside each vignette
        g.fillStyle = 'rgba(255,255,255,0.28)';
        g.beginPath(); g.arc(t.x + 103, 248, 56, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#ffffff';
        g.font = '900 26px "Inter", Arial, sans-serif';
        g.fillText(t.title, t.x + 103, 248);
        g.fillStyle = '#1e293b';
        g.font = '800 20px "Inter", Arial, sans-serif';
        g.fillText(t.sub, t.x + 103, 376);
      }

      // Bottom directional welcome bar
      g.fillStyle = '#fff7ed';
      g.fillRect(0, h - 66, w, 66);
      g.fillStyle = '#9a3412';
      g.font = '800 28px "Inter", Arial, sans-serif';
      g.fillText('← 1 UTAMA E  •  WELCOME FROM MRT BANDAR UTAMA  •  OLD WING →', w * 0.5, h - 32);
    });
    const welcomeHeroMat = new THREE.MeshStandardMaterial({
      map: welcomeHeroTex,
      emissive: '#ffffff',
      emissiveMap: welcomeHeroTex,
      emissiveIntensity: 0.34,
      roughness: 0.30
    });
    const orangeMuralMat = new THREE.MeshStandardMaterial({ color: '#ea580c', emissive: '#c2410c', emissiveIntensity: 0.20, roughness: 0.36 });

    // Walk-through vibrant orange-and-white welcome portal frame at z_local = -12.8 (leaves 3.5m wide walk passage!)
    addMesh(mrtLinkG, new THREE.BoxGeometry(1.15, 4.15, 0.34), orangeMuralMat, -2.35, 2.08, -12.8);
    addMesh(mrtLinkG, new THREE.BoxGeometry(1.15, 4.15, 0.34), orangeMuralMat, 2.35, 2.08, -12.8);
    addMesh(mrtLinkG, new THREE.BoxGeometry(5.9, 1.35, 0.28), [orangeMuralMat, orangeMuralMat, orangeMuralMat, orangeMuralMat, welcomeHeroMat, welcomeHeroMat], 0, 3.48, -12.8);
    // Illuminated vibrant orange-and-white welcome mural feature wall ahead at z_local = -16.8 (offset slightly clear of left/right walk paths!)
    addMesh(mrtLinkG, new THREE.BoxGeometry(5.4, 3.35, 0.22), [orangeMuralMat, orangeMuralMat, orangeMuralMat, orangeMuralMat, welcomeHeroMat, welcomeHeroMat], 0.0, 2.02, -16.8);

    // Security / Concierge Podium Desk beside Pasar Eatai & MRT stairs
    const deskBase = new THREE.BoxGeometry(0.75, 1.02, 1.45);
    const deskTop = new THREE.BoxGeometry(0.84, 0.07, 1.54);
    addMesh(group, deskBase, darkCharcoalMat, -178.4, yGF + 0.51, -14.2);
    addMesh(group, deskTop, oakMat, -178.4, yGF + 1.05, -14.2);
    addMesh(group, new THREE.CylinderGeometry(0.11, 0.11, 0.58, 10), new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.3 }), -178.4, yGF + 0.29, -15.15);
  }

  // =========================================================================
  // 4. GF 1UE HERO STOREFRONT & KIOSK 3D DETAILS (y = 6.0)
  // =========================================================================
  {
    const yGF = 6.0;

    // 4A. POV-04 HERO: MIXUE SNOW KING ARCHED ALCOVE, GLOSSY RED FASCIA, NEON LOGO,
    //     ANGLED MENU TVS & WIDE "PASAR EATAI COMING SOON" STREET-FOOD MURAL WALL!
    //     Framed directly in POV-04 (cam: -166.5, 8.0, yaw: 2.2753 -> fwd (-0.762, +0.648))!
    {
      const pov4G = new THREE.Group();
      pov4G.position.set(-166.5, yGF, 8.0);
      pov4G.rotation.y = 2.2753; // Local -Z straight ahead, -X left, +X right!
      group.add(pov4G);

      const mixueRedMat = new THREE.MeshStandardMaterial({ color: '#cf151d', roughness: 0.18, metalness: 0.14 });
      const mixueGlossRedMat = new THREE.MeshStandardMaterial({
        color: '#dc1e26',
        emissive: '#7f1116',
        emissiveIntensity: 0.24,
        roughness: 0.16,
        metalness: 0.18
      });
      const snowMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.18, metalness: 0.04 });
      const goldCrownMat = new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.22, metalness: 0.58 });
      const brushedAlcoveMat = new THREE.MeshStandardMaterial({ color: '#d6dce2', roughness: 0.26, metalness: 0.78 });

      // 1) Square cream-white structural column on left-center foreground (exact REAL POV-04 composition!)
      addMesh(pov4G, new THREE.BoxGeometry(0.88, 4.45, 0.88), whiteMat, -2.15, 2.225, -6.6);
      addMesh(pov4G, new THREE.BoxGeometry(0.94, 0.16, 0.94), steelMat, -2.15, 0.08, -6.6);

      // 2) Brushed-Steel Arched Red Alcove housing the 3D Sculpted White Mixue Snow King Statue!
      const alcX = -0.68, alcZ = -7.35;
      // Arched red alcove shell + brushed-steel arch surround
      addMesh(pov4G, new THREE.BoxGeometry(1.78, 2.05, 0.62), mixueGlossRedMat, alcX, 1.025, alcZ - 0.12);
      addMesh(pov4G, new THREE.CylinderGeometry(0.89, 0.89, 0.62, 22, 1, false, 0, Math.PI), mixueGlossRedMat, alcX, 2.05, alcZ - 0.12, Math.PI * 0.5, 0, 0);
      // Brushed-steel arched trim halo framing the alcove front
      addMesh(pov4G, new THREE.BoxGeometry(0.14, 2.05, 0.72), brushedAlcoveMat, alcX - 0.88, 1.025, alcZ - 0.08);
      addMesh(pov4G, new THREE.BoxGeometry(0.14, 2.05, 0.72), brushedAlcoveMat, alcX + 0.88, 1.025, alcZ - 0.08);
      addMesh(pov4G, new THREE.TorusGeometry(0.89, 0.09, 10, 24, Math.PI), brushedAlcoveMat, alcX, 2.05, alcZ + 0.22);
      // Warm backlit halo strip inside alcove
      addMesh(pov4G, new THREE.TorusGeometry(0.76, 0.03, 6, 22, Math.PI), warmFairyMat, alcX, 2.02, alcZ + 0.16);

      // Cylindrical glossy-red Mixue pedestal drum
      addMesh(pov4G, new THREE.CylinderGeometry(0.56, 0.60, 0.52, 20), mixueRedMat, alcX, 0.26, alcZ + 0.22);
      addMesh(pov4G, new THREE.CylinderGeometry(0.58, 0.58, 0.06, 20), whiteMat, alcX, 0.52, alcZ + 0.22);

      // 3D Sculpted White Mixue Snow King Snowman Statue (plump body, round head, red cape, golden crown, scepter!)
      const skZ = alcZ + 0.26;
      addMesh(pov4G, new THREE.SphereGeometry(0.46, 20, 16), snowMat, alcX, 0.96, skZ);
      addMesh(pov4G, new THREE.SphereGeometry(0.36, 20, 16), snowMat, alcX, 1.58, skZ);
      // Cheerful face details (black eyes, carrot/red smile, rosy cheeks)
      const faceBlackMat = new THREE.MeshStandardMaterial({ color: '#111827', roughness: 0.2 });
      const cheekMat = new THREE.MeshStandardMaterial({ color: '#fb7185', roughness: 0.35 });
      addMesh(pov4G, new THREE.SphereGeometry(0.042, 8, 8), faceBlackMat, alcX - 0.12, 1.64, skZ + 0.32);
      addMesh(pov4G, new THREE.SphereGeometry(0.042, 8, 8), faceBlackMat, alcX + 0.12, 1.64, skZ + 0.32);
      addMesh(pov4G, new THREE.SphereGeometry(0.052, 8, 8), cheekMat, alcX - 0.20, 1.55, skZ + 0.28);
      addMesh(pov4G, new THREE.SphereGeometry(0.052, 8, 8), cheekMat, alcX + 0.20, 1.55, skZ + 0.28);
      addMesh(pov4G, new THREE.SphereGeometry(0.036, 8, 8), mixueRedMat, alcX, 1.58, skZ + 0.35);
      // Flared crimson royal cape wrapping shoulders & back
      addMesh(pov4G, new THREE.ConeGeometry(0.54, 0.92, 16, 1, false), mixueRedMat, alcX, 0.98, skZ - 0.14, -0.15, 0, 0);
      addMesh(pov4G, new THREE.TorusGeometry(0.32, 0.06, 8, 18), mixueRedMat, alcX, 1.30, skZ, Math.PI * 0.5);
      // Golden 5-point royal crown on top of head
      addMesh(pov4G, new THREE.CylinderGeometry(0.20, 0.16, 0.18, 10), goldCrownMat, alcX, 1.97, skZ);
      for (let c = 0; c < 5; c++) {
        const a = (c / 5) * Math.PI * 2;
        addMesh(pov4G, new THREE.ConeGeometry(0.055, 0.14, 6), goldCrownMat, alcX + Math.cos(a) * 0.14, 2.10, skZ + Math.sin(a) * 0.14);
      }
      // Snowman arms + golden ice-cream scepter!
      addMesh(pov4G, new THREE.SphereGeometry(0.13, 12, 10), snowMat, alcX - 0.44, 1.10, skZ + 0.12);
      addMesh(pov4G, new THREE.SphereGeometry(0.13, 12, 10), snowMat, alcX + 0.44, 1.12, skZ + 0.16);
      addMesh(pov4G, new THREE.CylinderGeometry(0.028, 0.028, 1.18, 8), goldCrownMat, alcX + 0.50, 1.18, skZ + 0.22);
      addMesh(pov4G, new THREE.ConeGeometry(0.10, 0.24, 10), goldCrownMat, alcX + 0.50, 1.72, skZ + 0.22, Math.PI, 0, 0);
      addMesh(pov4G, new THREE.SphereGeometry(0.13, 12, 10), snowMat, alcX + 0.50, 1.88, skZ + 0.22);

      // 3) Glossy Red MIXUE Storefront Fascia ("SINCE 1997 • ICE CREAM & TEA") + Neon Snow King Logo + Angled Menu TVs!
      const mixueFasciaTex = makeCrispTex(THREE, 1024, 256, (g, w, h) => {
        const rg = g.createLinearGradient(0, 0, 0, h);
        rg.addColorStop(0, '#e11d25');
        rg.addColorStop(1, '#b9121a');
        g.fillStyle = rg;
        g.fillRect(0, 0, w, h);
        g.fillStyle = '#ffffff';
        g.fillRect(0, h - 14, w, 14);
        // Glowing circular Snow King emblem badge on left
        g.strokeStyle = '#ffffff';
        g.lineWidth = 8;
        g.beginPath(); g.arc(128, h * 0.48, 82, 0, Math.PI * 2); g.stroke();
        g.fillStyle = '#ffffff';
        g.beginPath(); g.arc(128, h * 0.56, 36, 0, Math.PI * 2); g.fill();
        g.beginPath(); g.arc(128, h * 0.36, 24, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#facc15';
        g.fillRect(112, h * 0.20, 32, 16);
        // Crisp bold white MIXUE & SINCE 1997 • ICE CREAM & TEA
        g.fillStyle = '#ffffff';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.font = '900 108px "Inter", Arial, sans-serif';
        g.fillText('MIXUE', w * 0.54, 102);
        g.font = '800 32px "Inter", Arial, sans-serif';
        g.fillStyle = '#fef08a';
        g.fillText('SINCE 1997  •  ICE CREAM & TEA  •  蜜雪冰城', w * 0.54, 196);
      });
      const mixueFasciaMat = new THREE.MeshStandardMaterial({
        map: mixueFasciaTex,
        emissive: '#ffffff',
        emissiveMap: mixueFasciaTex,
        emissiveIntensity: 0.48,
        roughness: 0.18
      });
      const mixueBackZ = -10.8;
      // Wide glossy red MIXUE fascia lintel spanning left & behind alcove
      addMesh(pov4G, new THREE.BoxGeometry(8.4, 1.25, 0.36), [mixueRedMat, mixueRedMat, mixueRedMat, mixueRedMat, mixueFasciaMat, mixueFasciaMat], -2.6, 3.65, mixueBackZ);
      // Warm bright white tiled serving counter & illuminated Mixue backwall
      addMesh(pov4G, new THREE.BoxGeometry(8.4, 3.05, 0.24), mixueRedMat, -2.6, 1.52, mixueBackZ - 2.6);
      addMesh(pov4G, new THREE.BoxGeometry(5.8, 1.02, 0.92), whiteMat, -2.6, 0.51, mixueBackZ - 0.6);
      addMesh(pov4G, new THREE.BoxGeometry(5.85, 0.14, 0.96), mixueRedMat, -2.6, 0.10, mixueBackZ - 0.6);

      // Glowing circular neon Snow King emblem plaque on far left pier
      const neonLogoTex = makeCrispTex(THREE, 256, 256, (g, w, h) => {
        g.fillStyle = '#b9121a';
        g.fillRect(0, 0, w, h);
        g.strokeStyle = '#ffffff';
        g.lineWidth = 10;
        g.beginPath(); g.arc(128, 128, 106, 0, Math.PI * 2); g.stroke();
        g.fillStyle = '#ffffff';
        g.beginPath(); g.arc(128, 152, 46, 0, Math.PI * 2); g.fill();
        g.beginPath(); g.arc(128, 92, 32, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#facc15';
        g.fillRect(108, 48, 40, 18);
        g.fillStyle = '#fef08a';
        g.textAlign = 'center';
        g.font = '800 18px "Inter", Arial, sans-serif';
        g.fillText('ICE CREAM & TEA', 128, 224);
      });
      const neonLogoMat = new THREE.MeshBasicMaterial({ map: neonLogoTex });
      addMesh(pov4G, new THREE.CylinderGeometry(0.68, 0.68, 0.12, 24), [whiteMat, neonLogoMat, neonLogoMat], -5.4, 2.05, mixueBackZ + 0.16, Math.PI * 0.5, 0, 0);

      // 3 Angled Glowing Menu TVs under Mixue fascia
      const menuTvTex = makeCrispTex(THREE, 256, 160, (g, w, h) => {
        g.fillStyle = '#fff1f2';
        g.fillRect(0, 0, w, h);
        g.fillStyle = '#dc2626';
        g.fillRect(0, 0, w, 34);
        g.fillStyle = '#ffffff';
        g.textAlign = 'center';
        g.font = '900 18px "Inter", Arial, sans-serif';
        g.fillText('MIXUE MENU', w * 0.5, 22);
        const items = [['BOBA SUNDAE', 'RM 5'], ['FRESH LEMONADE', 'RM 3'], ['PEACH OOLONG', 'RM 4']];
        g.textAlign = 'left';
        items.forEach(([nm, pr], idx) => {
          g.fillStyle = '#1e293b';
          g.font = '800 16px "Inter", Arial, sans-serif';
          g.fillText(nm, 14, 62 + idx * 34);
          g.fillStyle = '#dc2626';
          g.textAlign = 'right';
          g.fillText(pr, w - 14, 62 + idx * 34);
          g.textAlign = 'left';
        });
      });
      const menuTvMat = new THREE.MeshBasicMaterial({ map: menuTvTex });
      for (let t = 0; t < 3; t++) {
        addMesh(pov4G, new THREE.BoxGeometry(1.18, 0.72, 0.08), [darkCharcoalMat, darkCharcoalMat, darkCharcoalMat, darkCharcoalMat, menuTvMat, menuTvMat], -3.7 + t * 1.32, 2.52, mixueBackZ - 0.12, 0.22, 0, 0);
      }

      // 4) Wide "PASAR EATAI — COMING SOON" Illustrated Asian Street-Food Mural Wall lining the RIGHT concourse edge!
      const pasarMuralTex = makeCrispTex(THREE, 1024, 512, (g, w, h) => {
        // Warm cream architectural hoarding backdrop
        const bg = g.createLinearGradient(0, 0, w, h);
        bg.addColorStop(0, '#f5efe6');
        bg.addColorStop(0.55, '#ede4d5');
        bg.addColorStop(1, '#e5d5bc');
        g.fillStyle = bg;
        g.fillRect(0, 0, w, h);

        // Decorative pastel terracotta & sage botanical wave accents
        g.fillStyle = '#d97706';
        g.globalAlpha = 0.16;
        g.beginPath(); g.arc(140, 420, 220, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#0f766e';
        g.beginPath(); g.arc(880, 110, 210, 0, Math.PI * 2); g.fill();
        g.globalAlpha = 1.0;

        // Illustrated Asian street-food bowls & skewers along bottom & sides
        const bowlColors = ['#9a3412', '#1e3a5f', '#b45309', '#14532d'];
        const bowlCenters = [145, 360, 675, 890];
        bowlCenters.forEach((bx, bi) => {
          // Ceramic bowl
          g.fillStyle = bowlColors[bi];
          g.beginPath();
          g.arc(bx, 395, 78, 0, Math.PI);
          g.closePath();
          g.fill();
          // Golden broth & noodle swirls
          g.fillStyle = bi % 2 === 0 ? '#f59e0b' : '#ef4444';
          g.beginPath();
          g.ellipse(bx, 395, 74, 22, 0, 0, Math.PI * 2);
          g.fill();
          // Garnish (egg half, scallions, chopsticks)
          g.fillStyle = '#ffffff';
          g.beginPath(); g.arc(bx - 22, 390, 14, 0, Math.PI * 2); g.fill();
          g.fillStyle = '#facc15';
          g.beginPath(); g.arc(bx - 22, 390, 7, 0, Math.PI * 2); g.fill();
          g.fillStyle = '#22c55e';
          g.fillRect(bx + 12, 386, 24, 10);
          g.strokeStyle = '#451a03';
          g.lineWidth = 6;
          g.beginPath(); g.moveTo(bx + 20, 384); g.lineTo(bx + 76, 332); g.stroke();
          g.beginPath(); g.moveTo(bx + 32, 388); g.lineTo(bx + 84, 344); g.stroke();
        });

        // Bold "PASAR EATAI" & "COMING SOON" hero typography centered cleanly
        g.fillStyle = '#1e293b';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.font = '900 84px "Inter", Arial, sans-serif';
        g.fillText('PASAR EATAI', w * 0.5, 168);
        g.fillStyle = '#ea580c';
        g.font = '800 42px "Inter", Arial, sans-serif';
        g.fillText('COMING SOON', w * 0.5, 242);
        g.fillStyle = '#64748b';
        g.font = '700 24px "Inter", Arial, sans-serif';
        g.fillText('CURATED ASIAN STREET FOOD  •  1 UTAMA E', w * 0.5, 294);
        // Bottom warm dark-oak skirting strip
        g.fillStyle = '#3f2e21';
        g.fillRect(0, h - 22, w, 22);
      });
      const pasarMuralMat = new THREE.MeshStandardMaterial({
        map: pasarMuralTex,
        emissive: '#ffffff',
        emissiveMap: pasarMuralTex,
        emissiveIntensity: 0.18,
        roughness: 0.42
      });
      // Angled gently along the right side of the POV-04 concourse (x_local = +3.3..+4.2, z_local = -3.8..-14.6)
      addMesh(pov4G, new THREE.BoxGeometry(0.24, 4.15, 11.2), [pasarMuralMat, pasarMuralMat, whiteMat, whiteMat, whiteMat, whiteMat], 3.55, 2.08, -9.2, 0, -0.06, 0);

      // 5) Bright warm-white slatted ceiling soffit & integrated LED strips over POV-04 (kills pitch-black void!)
      const mixueCeilMat = new THREE.MeshStandardMaterial({ color: '#f4f2ec', emissive: '#fef9c3', emissiveIntensity: 0.16, roughness: 0.48 });
      const slatColors = ['#dc2626', '#f97316', '#facc15', '#2563eb', '#f8fafc'];
      const slatMats = slatColors.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.36 }));
      addMesh(pov4G, new THREE.BoxGeometry(12.2, 0.14, 15.0), mixueCeilMat, -0.8, 4.48, -8.5);
      for (let i = 0; i < 16; i++) {
        addMesh(pov4G, new THREE.BoxGeometry(0.18, 0.16, 14.4), slatMats[i % slatMats.length], -5.2 + i * 0.62, 4.32, -8.5);
      }
      for (const lx of [-3.4, -0.4, 2.6]) {
        addMesh(pov4G, new THREE.BoxGeometry(0.12, 0.05, 13.8), warmFairyMat, lx, 4.22, -8.5);
      }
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

    // 4C. POP MART ROBO SHOP — Relocated cleanly to (-163.5, -13.6) so Pasar Eatai mural dominates POV-04 right edge!
    {
      const ribbonCols = ['#1e3a8a', '#0d9488', '#22c55e', '#facc15', '#f97316', '#ef4444', '#a855f7'];
      const ribbonMats = ribbonCols.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.34, metalness: 0.08 }));
      const slatGeo = new THREE.BoxGeometry(0.14, 3.3, 0.32);
      for (let i = 0; i < 12; i++) {
        const rx = -166.0 + i * 0.38;
        const rz = -14.0 + Math.sin(i * 0.65) * 0.28;
        addMesh(group, slatGeo, ribbonMats[i % ribbonMats.length], rx, yGF + 1.65, rz);
      }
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
      addMesh(group, new THREE.BoxGeometry(1.5, 0.72, 0.14), new THREE.MeshBasicMaterial({ map: helloTex }), -163.8, yGF + 3.68, -14.0);
    }

    // 4D. PHOTOISM — Ivy & Warm Gold Fairy-Light Garland + Curved Pink/Blue LED Column (shifted clear of POV-05!)
    {
      const garlandGeo = new THREE.BoxGeometry(3.4, 0.22, 0.24);
      addMesh(group, garlandGeo, leafGreenMat, -162.0, yGF + 2.86, -11.5);
      const bulbGeo = new THREE.SphereGeometry(0.045, 6, 6);
      for (let i = -4; i <= 4; i++) {
        addMesh(group, bulbGeo, warmFairyMat, -162.0 + i * 0.38, yGF + 2.74, -11.62);
      }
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
      addMesh(group, new THREE.CylinderGeometry(0.46, 0.46, 4.2, 16), new THREE.MeshBasicMaterial({ map: ledColTex }), -160.2, yGF + 2.1, -11.4);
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

      // Busking / Live Music Spot shifted cleanly beside SportsDirect (-140.5, 16.8, clear of POV-05 Giant Chess Courtyard!)
      const bpX = -140.5, bpZ = 16.8;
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

    // 4H. GF 1UE Paired Walnut Slatted Benches (removed duplicate directory totems — single owner is sys-signage-wayfinding.js!)
    {
      const benchSeatGeo = new THREE.BoxGeometry(2.2, 0.10, 0.62);
      const benchLegGeo = new THREE.BoxGeometry(0.10, 0.44, 0.58);
      for (const bx of [-161.5, -158.0]) {
        addMesh(group, benchSeatGeo, walnutMat, bx, yGF + 0.46, -8.2);
        addMesh(group, benchLegGeo, darkCharcoalMat, bx - 0.9, yGF + 0.22, -8.2);
        addMesh(group, benchLegGeo, darkCharcoalMat, bx + 0.9, yGF + 0.22, -8.2);
      }
    }

    // 4I. POV-05 HERO: OPEN-AIR GIANT CHESS COURTYARD ARCHITECTURAL SURROUND (cam: -144.5, 2.5, yaw: 2.433)
    //     Coordinates cleanly with @attractions-fixer's matte Giant Chessboard & 18 sculpted pieces at (-149.6, 6.012, 9.4)
    //     (which sits at x_local = -0.61, z_local = -8.56, half-extent ~3.8m inside chessPovG!):
    //     - Stainless 4-bar horizontal-rail & tempered-glass perimeter balustrades outside board edges
    //     - Multi-storey angled diagonal structural steel louvers & vertical glazing along right courtyard wall
    //     - Elevated illuminated black-and-yellow "太二 TAI ER SICHUAN CUISINE" storefront across courtyard gap
    //     - Natural diffuse tropical daylight skylight well overhead!
    {
      const chessPovG = new THREE.Group();
      chessPovG.position.set(-144.5, yGF, 2.5);
      chessPovG.rotation.y = 2.433; // Local -Z looks straight down POV-05 sightline!
      group.add(chessPovG);

      // 1) Stainless-Steel 4-Bar Horizontal-Rail & Tempered-Glass Perimeter Balustrades cleanly framing courtyard outside chessboard!
      const clearBalGlassMat = new THREE.MeshStandardMaterial({
        color: '#dbeafe',
        roughness: 0.08,
        metalness: 0.12,
        transparent: true,
        opacity: 0.28,
        depthWrite: false,
        side: THREE.DoubleSide
      });
      const addBalustradeRun = (x1, z1, x2, z2, yBase = 0.02) => {
        const len = Math.hypot(x2 - x1, z2 - z1);
        const mx = (x1 + x2) * 0.5;
        const mz = (z1 + z2) * 0.5;
        const ry = Math.atan2(x2 - x1, z2 - z1);
        const bg = new THREE.Group();
        bg.position.set(mx, yBase, mz);
        bg.rotation.y = ry;
        chessPovG.add(bg);
        addMesh(bg, new THREE.BoxGeometry(0.04, 1.02, len), clearBalGlassMat, 0, 0.56, 0);
        addMesh(bg, new THREE.CylinderGeometry(0.032, 0.032, len, 8), steelMat, 0, 1.12, 0, Math.PI * 0.5);
        for (const ryBar of [0.24, 0.46, 0.68, 0.90]) {
          addMesh(bg, new THREE.CylinderGeometry(0.012, 0.012, len, 6), steelMat, 0, ryBar, 0, Math.PI * 0.5);
        }
        const posts = Math.max(2, Math.round(len / 1.8));
        for (let p = 0; p <= posts; p++) {
          const pz = -len * 0.5 + (p / posts) * len;
          addMesh(bg, new THREE.BoxGeometry(0.055, 1.14, 0.055), steelMat, 0, 0.57, pz);
        }
      };
      // Left balcony edge & rear courtyard gap railing cleanly clear of (-149.6, 9.4) chessboard!
      addBalustradeRun(-4.8, -3.6, -4.8, -12.8);
      addBalustradeRun(-4.8, -12.8, 4.2, -12.8);

      // 2) Elevated Illuminated Black-and-Yellow "太二 TAI ER SICHUAN CUISINE" Storefront directly across open courtyard gap!
      const taiErTex = makeCrispTex(THREE, 1024, 384, (g, w, h) => {
        g.fillStyle = '#141518';
        g.fillRect(0, 0, w, h);
        g.strokeStyle = '#facc15';
        g.lineWidth = 10;
        g.strokeRect(8, 8, w - 16, h - 16);
        g.fillStyle = '#ffffff';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.font = '900 140px "Noto Sans SC", Arial, sans-serif';
        g.fillText('太二', w * 0.34, 154);
        g.fillStyle = '#facc15';
        g.font = '900 72px "Inter", Arial, sans-serif';
        g.fillText('TAI ER', w * 0.72, 130);
        g.fillStyle = '#fef08a';
        g.font = '800 32px "Inter", Arial, sans-serif';
        g.fillText('SICHUAN CUISINE  •  酸菜鱼', w * 0.54, 294);
      });
      const taiErMat = new THREE.MeshStandardMaterial({
        map: taiErTex,
        emissive: '#ffffff',
        emissiveMap: taiErTex,
        emissiveIntensity: 0.58,
        roughness: 0.24
      });
      const warmWindowMat = new THREE.MeshStandardMaterial({ color: '#fef3c7', emissive: '#fde68a', emissiveIntensity: 0.45, roughness: 0.3 });
      addMesh(chessPovG, new THREE.BoxGeometry(7.8, 5.2, 0.32), concreteGreyMat, -2.8, 2.6, -15.4);
      addMesh(chessPovG, new THREE.BoxGeometry(4.8, 1.82, 0.22), [darkCharcoalMat, darkCharcoalMat, darkCharcoalMat, darkCharcoalMat, taiErMat, taiErMat], -3.4, 3.88, -15.05);
      addMesh(chessPovG, new THREE.PlaneGeometry(4.6, 2.65), warmWindowMat, -3.4, 1.48, -15.15);
      for (let mx = -5.5; mx <= -1.3; mx += 1.05) {
        addMesh(chessPovG, new THREE.BoxGeometry(0.08, 2.75, 0.12), darkCharcoalMat, mx, 1.48, -15.10);
      }

      // 3) Right Multi-Storey Courtyard Wall: Angled Structural Diagonal Steel Louvers & Vertical Curtain Glazing!
      const louverWallGlassMat = new THREE.MeshStandardMaterial({
        color: '#b9d4e8',
        emissive: '#93c5fd',
        emissiveIntensity: 0.24,
        roughness: 0.16,
        metalness: 0.32
      });
      const diagLouverMat = new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.42, metalness: 0.58 });
      addMesh(chessPovG, new THREE.BoxGeometry(0.24, 5.2, 11.4), louverWallGlassMat, 4.45, 2.6, -9.2);
      for (const hy of [0.18, 2.45, 4.85]) {
        addMesh(chessPovG, new THREE.BoxGeometry(0.42, 0.22, 11.6), darkCharcoalMat, 4.38, hy, -9.2);
      }
      for (let lz = -3.8; lz >= -14.8; lz -= 2.2) {
        addMesh(chessPovG, new THREE.BoxGeometry(0.32, 5.2, 0.12), darkCharcoalMat, 4.36, 2.6, lz);
      }
      for (let lz = -4.2; lz >= -14.2; lz -= 0.72) {
        addMesh(chessPovG, new THREE.BoxGeometry(0.14, 5.4, 0.38), diagLouverMat, 4.06, 2.6, lz, 0.44, 0.22, 0);
      }

      // 4) Natural Diffuse Tropical Daylight Open-to-Sky Skylight Well Canopy overhead (backface-culled from 1F above!)
      const daylightSkyMat = new THREE.MeshBasicMaterial({ color: '#e6f4ff' });
      addMesh(chessPovG, new THREE.PlaneGeometry(12.2, 13.8), daylightSkyMat, -0.2, 4.92, -9.2, Math.PI * 0.5);
      for (let gx = -5.4; gx <= 5.0; gx += 2.6) {
        addMesh(chessPovG, new THREE.BoxGeometry(0.14, 0.16, 13.8), whiteMat, gx, 4.84, -9.2);
      }
      for (let gz = -2.8; gz >= -15.4; gz -= 3.15) {
        addMesh(chessPovG, new THREE.BoxGeometry(12.2, 0.16, 0.14), whiteMat, -0.2, 4.84, gz);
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

    // (Removed 5B duplicate Game On floating torus rings & 5D duplicate olive-gold lift core!)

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

    // 6D. POV-09 HERO: 2F 1UE PJPAC SUNLIT APPROACH CORRIDOR (cam: -151.0, 10.5, yaw: 0.8551)
    //     Glowing white "PJPAC" block letters inside bold mustard-yellow steel surround,
    //     full-height black-mullioned right glass curtain wall overlooking Saranghae/One World Hotel,
    //     stacked illuminated yellow/blue/pink circular neon ceiling rings beneath white-backed
    //     colorful linear slats, and playful black-framed NextGen "COOL!" / "LET'S PARTY" glass decals!
    {
      const pjpac2fG = new THREE.Group();
      pjpac2fG.position.set(-151.0, y2F, 10.5);
      pjpac2fG.rotation.y = 0.8551; // Local -Z looks straight down POV-09 corridor!
      group.add(pjpac2fG);

      const mustardSteelMat = new THREE.MeshStandardMaterial({ color: '#d4a017', roughness: 0.30, metalness: 0.32 });
      const brightWhiteCeilingMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', emissive: '#f1f5f9', emissiveIntensity: 0.24, roughness: 0.45 });
      const blackMullionMat = new THREE.MeshStandardMaterial({ color: '#14171d', roughness: 0.36, metalness: 0.58 });
      const clearCurtainGlassMat = new THREE.MeshStandardMaterial({
        color: '#dbeafe',
        roughness: 0.08,
        metalness: 0.18,
        transparent: true,
        opacity: 0.22,
        depthWrite: false,
        side: THREE.DoubleSide
      });

      // 1) RIGHT WALL (x_local = +2.75): Full-Height Black-Mullioned Glass Curtain Wall overlooking sunlit Saranghae & One World Hotel!
      const owhVistaTex = makeCrispTex(THREE, 1024, 512, (g, w, h) => {
        // Bright sunlit Malaysian afternoon sky
        const sky = g.createLinearGradient(0, 0, 0, h * 0.72);
        sky.addColorStop(0, '#93c5fd');
        sky.addColorStop(0.55, '#dbeafe');
        sky.addColorStop(1, '#f8fafc');
        g.fillStyle = sky;
        g.fillRect(0, 0, w, h);
        // One World Hotel creamy modernist tower silhouette with horizontal window ribbons
        g.fillStyle = '#e7e2d8';
        g.fillRect(140, 30, 360, 390);
        g.fillStyle = '#d6d0c4';
        g.fillRect(540, 90, 380, 330);
        for (let wy = 56; wy < 380; wy += 36) {
          g.fillStyle = '#4b657c';
          g.fillRect(156, wy, 328, 16);
          if (wy > 105) g.fillRect(556, wy, 348, 16);
        }
        // Outdoor Saranghae bridge terrace deck & greenery below
        g.fillStyle = '#64748b';
        g.fillRect(0, 395, w, 117);
        g.fillStyle = '#2d6a3e';
        for (let tx = 40; tx < w; tx += 110) {
          g.beginPath(); g.arc(tx, 392, 46, 0, Math.PI * 2); g.fill();
        }
        // Subtle pink Saranghae fence accent
        g.fillStyle = '#ec4899';
        g.fillRect(280, 412, 340, 14);
      });
      const owhVistaMat = new THREE.MeshStandardMaterial({
        map: owhVistaTex,
        emissive: '#ffffff',
        emissiveMap: owhVistaTex,
        emissiveIntensity: 0.42,
        roughness: 0.35
      });
      // Sunlit outdoor backdrop outside right curtain wall + clear glass + full-height matte-black grid mullions
      addMesh(pjpac2fG, new THREE.PlaneGeometry(18.5, 4.6), owhVistaMat, 4.15, 2.3, -7.8, 0, -Math.PI * 0.5);
      addMesh(pjpac2fG, new THREE.BoxGeometry(0.06, 4.35, 16.5), clearCurtainGlassMat, 2.75, 2.18, -7.2);
      // Black steel horizontal floor/mid/transom/head beams + regular vertical curtain mullions
      for (const hy of [0.12, 1.08, 3.08, 4.24]) {
        addMesh(pjpac2fG, new THREE.BoxGeometry(0.16, 0.14, 16.8), blackMullionMat, 2.75, hy, -7.2);
      }
      for (let mz = 1.0; mz >= -15.4; mz -= 1.65) {
        addMesh(pjpac2fG, new THREE.BoxGeometry(0.16, 4.35, 0.12), blackMullionMat, 2.75, 2.18, mz);
      }

      // 2) LEFT WALL (x_local = -2.75): NextGen Black-Framed Glass Partition w/ Playful "COOL!" / "LET'S PARTY!" Speech-Bubble Decals!
      const nextGenDecalTex = makeCrispTex(THREE, 1024, 512, (g, w, h) => {
        // Frosted modern mall interior tint
        g.fillStyle = '#252932';
        g.fillRect(0, 0, w, h);
        // Subtle glowing indoor arcade warmth inside glass
        const ig = g.createLinearGradient(0, 0, w, h);
        ig.addColorStop(0, 'rgba(99, 102, 241, 0.25)');
        ig.addColorStop(0.5, 'rgba(236, 72, 153, 0.22)');
        ig.addColorStop(1, 'rgba(250, 204, 21, 0.22)');
        g.fillStyle = ig;
        g.fillRect(0, 0, w, h);

        // 4 Playful Comic Speech-Bubble Decals ("COOL!", "LET'S PARTY!", "NEXTGEN", "FUN!")
        const drawBubble = (cx, cy, rx, ry, fillCol, strokeCol, lines) => {
          g.fillStyle = fillCol;
          g.strokeStyle = strokeCol;
          g.lineWidth = 10;
          g.beginPath();
          g.ellipse(cx, cy, rx, ry, -0.08, 0, Math.PI * 2);
          g.fill();
          g.stroke();
          // Speech tail
          g.beginPath();
          g.moveTo(cx - rx * 0.25, cy + ry * 0.85);
          g.lineTo(cx - rx * 0.55, cy + ry * 1.28);
          g.lineTo(cx + rx * 0.08, cy + ry * 0.92);
          g.closePath();
          g.fill();
          g.fillStyle = '#ffffff';
          g.textAlign = 'center';
          g.textBaseline = 'middle';
          g.font = lines.length > 1 ? 'italic 900 44px "Inter", Arial, sans-serif' : 'italic 900 58px "Inter", Arial, sans-serif';
          lines.forEach((ln, idx) => {
            const ly = lines.length === 1 ? cy : cy - 22 + idx * 48;
            g.fillText(ln, cx, ly);
          });
        };
        drawBubble(170, 215, 118, 86, '#7c3aed', '#facc15', ['COOL!']);
        drawBubble(435, 225, 128, 92, '#db2777', '#ffffff', ["LET'S", 'PARTY!']);
        drawBubble(700, 200, 112, 82, '#0284c7', '#fde047', ['PLAY!']);
        drawBubble(910, 240, 96, 76, '#16a34a', '#ffffff', ['NEXT', 'GEN']);
      });
      const nextGenDecalMat = new THREE.MeshStandardMaterial({
        map: nextGenDecalTex,
        emissive: '#ffffff',
        emissiveMap: nextGenDecalTex,
        emissiveIntensity: 0.34,
        roughness: 0.22
      });
      addMesh(pjpac2fG, new THREE.BoxGeometry(0.14, 4.25, 13.8), [nextGenDecalMat, nextGenDecalMat, blackMullionMat, blackMullionMat, blackMullionMat, blackMullionMat], -2.75, 2.12, -5.8);
      for (const hy of [0.12, 1.25, 2.95, 4.22]) {
        addMesh(pjpac2fG, new THREE.BoxGeometry(0.20, 0.14, 14.0), blackMullionMat, -2.72, hy, -5.8);
      }
      for (let mz = 1.0; mz >= -12.6; mz -= 1.72) {
        addMesh(pjpac2fG, new THREE.BoxGeometry(0.20, 4.30, 0.12), blackMullionMat, -2.72, 2.15, mz);
      }

      // 3) HERO PJPAC ENTRANCE PORTAL AHEAD (z_local = -14.2): Large Glowing White "PJPAC" Block Letters inside Bold Mustard-Yellow Architectural Surround!
      const pjpacHeroTex = makeCrispTex(THREE, 1024, 256, (g, w, h) => {
        // Bold mustard-yellow architectural steel fascia
        g.fillStyle = '#d4a017';
        g.fillRect(0, 0, w, h);
        // Dark theatrical recessed channel shadow
        g.fillStyle = '#18181b';
        g.fillRect(42, 34, w - 84, h - 68);
        // Crisp bold glowing pure-white "P J P A C" block letters
        g.fillStyle = '#ffffff';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.font = '900 132px "Inter", Arial, sans-serif';
        g.fillText('P J P A C', w * 0.5, h * 0.46);
        g.fillStyle = '#fef08a';
        g.font = '700 22px "Inter", Arial, sans-serif';
        g.fillText('PETALING JAYA PERFORMING ARTS CENTRE', w * 0.5, h * 0.80);
      });
      const pjpacHeroMat = new THREE.MeshStandardMaterial({
        map: pjpacHeroTex,
        emissive: '#ffffff',
        emissiveMap: pjpacHeroTex,
        emissiveIntensity: 0.85,
        roughness: 0.22
      });
      // Thick mustard-yellow surround framing open walk-through portal (width 4.1m)
      addMesh(pjpac2fG, new THREE.BoxGeometry(0.75, 4.35, 0.72), mustardSteelMat, -2.42, 2.18, -14.2);
      addMesh(pjpac2fG, new THREE.BoxGeometry(0.75, 4.35, 0.72), mustardSteelMat, 2.42, 2.18, -14.2);
      addMesh(pjpac2fG, new THREE.BoxGeometry(5.6, 1.32, 0.76), [mustardSteelMat, mustardSteelMat, mustardSteelMat, mustardSteelMat, pjpacHeroMat, pjpacHeroMat], 0, 3.68, -14.2);
      // Receding dramatic theatre foyer interior visible through the open PJPAC portal (z_local = -14.8..-21.5)
      const foyerDarkMat = new THREE.MeshStandardMaterial({ color: '#1b1f2a', roughness: 0.55 });
      const foyerPosterGlow = new THREE.MeshBasicMaterial({ color: '#fde047' });
      addMesh(pjpac2fG, new THREE.BoxGeometry(5.2, 4.3, 0.22), foyerDarkMat, 0, 2.15, -21.2);
      addMesh(pjpac2fG, new THREE.BoxGeometry(0.22, 4.3, 6.8), foyerDarkMat, -2.55, 2.15, -17.8);
      addMesh(pjpac2fG, new THREE.BoxGeometry(0.22, 4.3, 6.8), foyerDarkMat, 2.55, 2.15, -17.8);
      addMesh(pjpac2fG, new THREE.BoxGeometry(5.2, 0.16, 6.8), foyerDarkMat, 0, 4.25, -17.8);
      for (const pz of [-16.5, -19.0]) {
        addMesh(pjpac2fG, new THREE.BoxGeometry(0.08, 1.65, 1.15), foyerPosterGlow, -2.40, 1.85, pz);
        addMesh(pjpac2fG, new THREE.BoxGeometry(0.08, 1.65, 1.15), foyerPosterGlow, 2.40, 1.85, pz);
      }

      // 4) Bright White-Backed Colorful Linear Slat Ceiling + Stacked Yellow/Blue/Pink Circular Neon Rings!
      addMesh(pjpac2fG, new THREE.BoxGeometry(6.0, 0.14, 16.6), brightWhiteCeilingMat, 0, 4.46, -7.2);
      const ueSlats = ['#dc2626', '#f97316', '#facc15', '#2563eb', '#f8fafc'];
      const ueSlatMats = ueSlats.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.34 }));
      for (let i = 0; i < 10; i++) {
        addMesh(pjpac2fG, new THREE.BoxGeometry(0.22, 0.16, 16.0), ueSlatMats[i % ueSlatMats.length], -2.25 + i * 0.50, 4.32, -7.2);
      }
      // Stacked illuminated yellow, electric-blue, and hot-pink circular neon ceiling rings!
      const ringSpecs = [
        { z: -9.8, y: 3.92, r: 1.55, col: '#facc15' },
        { z: -10.4, y: 3.74, r: 1.25, col: '#38bdf8' },
        { z: -11.0, y: 3.58, r: 0.96, col: '#ec4899' }
      ];
      for (const rs of ringSpecs) {
        const rMat = new THREE.MeshBasicMaterial({ color: rs.col });
        addMesh(pjpac2fG, new THREE.TorusGeometry(rs.r, 0.055, 8, 32), rMat, 0, rs.y, rs.z, Math.PI * 0.5);
      }
    }
  }

  // =========================================================================
  // 7. LG E-STREET (y = 0.0) & POV-10 HERO: 3F 1UE PJPAC NEON-PURPLE ARCHED GALLERY TUNNEL (y = 24.0)
  // =========================================================================
  {
    // 7A. LG E-Street Alfresco Warm Festoon String Lights & FlowRider Surfboard Display + MODU Hanok Lanterns
    const yLG = 0.0;
    const bulbGeo = new THREE.SphereGeometry(0.07, 6, 6);
    for (let x = -168.0; x <= -136.0; x += 4.0) {
      addMesh(group, bulbGeo, warmFairyMat, x, yLG + 4.45, -11.5);
      addMesh(group, bulbGeo, warmFairyMat, x, yLG + 4.45, 11.5);
    }
    const boardCols = ['#38bdf8', '#facc15', '#ec4899'];
    const boardGeo = new THREE.BoxGeometry(0.46, 1.85, 0.07);
    for (let i = 0; i < 3; i++) {
      const bMat = new THREE.MeshStandardMaterial({ color: boardCols[i], roughness: 0.24 });
      addMesh(group, boardGeo, bMat, -168.2 + i * 0.58, yLG + 0.96, 5.6, -0.16, 0.12 * (i - 1));
    }
    const lanternMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.0, 1.45, 0.65), toneMapped: false });
    const lanternGeo = new THREE.SphereGeometry(0.24, 10, 8);
    addMesh(group, lanternGeo, lanternMat, -180.5, yLG + 3.15, -18.6);
    addMesh(group, lanternGeo, lanternMat, -174.9, yLG + 3.15, -18.6);

    // 7B. POV-10 HERO: 3F 1UE PJPAC NEON-PURPLE ARCHED GALLERY TUNNEL (cam: -152.5, 8.5, yaw: 1.027)
    //     - Continuous matte-grey curved vaulted steel-ribbed tunnel wall w/ warm recessed linear floor washes
    //     - Glowing translucent purple-violet gridded LED ceiling lightbox spanning right half
    //     - Full-height black-framed panoramic glass curtain wall exposing diagonal bronze exterior facade fins
    //     - Low minimalist yellow & orange upholstered bench modules beside the glass
    //     - Mounted theatre show posters ("THE WORLD BALLET TRIAL"), restroom plaque & glowing cyan-green "← KELUAR" sign!
    const y3F = 24.0;
    {
      const tunnelG = new THREE.Group();
      tunnelG.position.set(-152.5, y3F, 8.5);
      tunnelG.rotation.y = 1.027; // Local -Z looks straight down POV-10 gallery tunnel!
      group.add(tunnelG);

      const tLen = 25.0; // z_local from +2.0 (behind camera) to -23.0
      const tMidZ = -10.5;

      // 1) Matte purple-washed gallery floor (y_local = 0.030 cleanly above mirror reflector!)
      const tunnelFloorTex = makeCrispTex(THREE, 512, 256, (g, w, h) => {
        // Left warm-grey bounce -> center-right rich neon purple-violet wash from LED lightbox overhead!
        const fg = g.createLinearGradient(0, 0, w, 0);
        fg.addColorStop(0.0, '#6e6460');
        fg.addColorStop(0.28, '#5a4e6a');
        fg.addColorStop(0.58, '#623c94');
        fg.addColorStop(0.88, '#58338a');
        fg.addColorStop(1.0, '#3e2766');
        g.fillStyle = fg;
        g.fillRect(0, 0, w, h);
        // Subtle architectural concrete/epoxy expansion seams
        g.strokeStyle = 'rgba(20, 14, 34, 0.25)';
        g.lineWidth = 3;
        for (let y = 0; y < h; y += 64) {
          g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke();
        }
      }, { repeatX: 1, repeatY: 8 });
      const tunnelFloorMat = new THREE.MeshStandardMaterial({ map: tunnelFloorTex, roughness: 0.44, metalness: 0.08 });
      addMesh(tunnelG, new THREE.BoxGeometry(6.5, 0.018, tLen), tunnelFloorMat, 0.15, 0.030, tMidZ);

      // 2) Continuous Matte-Grey Curved Vaulted Steel-Ribbed Tunnel Wall (left side x_local = -2.85 .. -0.15)
      //    Uplighted with warm recessed linear golden-amber floor washes!
      const vaultWallTex = makeCrispTex(THREE, 256, 512, (g, w, h) => {
        // Vertical gradient: warm golden-amber linear uplight wash at bottom -> matte architectural grey upper vault!
        const vg = g.createLinearGradient(0, h, 0, 0);
        vg.addColorStop(0.0, '#d6b482');
        vg.addColorStop(0.24, '#b39d82');
        vg.addColorStop(0.52, '#8d8b92');
        vg.addColorStop(1.0, '#6f727c');
        g.fillStyle = vg;
        g.fillRect(0, 0, w, h);
        // Subtle brushed matte-panel joint lines
        g.strokeStyle = 'rgba(30, 32, 38, 0.25)';
        g.lineWidth = 3;
        for (let y = 64; y < h; y += 64) {
          g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke();
        }
      }, { repeatX: 10, repeatY: 1 });
      const vaultWallMat = new THREE.MeshStandardMaterial({
        map: vaultWallTex,
        emissive: '#a88c68',
        emissiveIntensity: 0.18,
        roughness: 0.56,
        metalness: 0.12,
        side: THREE.DoubleSide
      });
      const vaultRibMat = new THREE.MeshStandardMaterial({ color: '#1b1d22', roughness: 0.38, metalness: 0.55 });
      const warmUplightStripMat = new THREE.MeshBasicMaterial({ color: '#fde68a' });

      // Smooth 10-segment curved vaulted arch profile (x, y) from floor (-2.72, 0.04) vertically to (-2.72, 2.35),
      // then quarter-arc curving up into ceiling spine (-0.12, 4.18)!
      const archPts = [
        [-2.72, 0.04],
        [-2.72, 1.15],
        [-2.72, 2.25],
        [-2.62, 2.86],
        [-2.36, 3.38],
        [-1.92, 3.78],
        [-1.36, 4.04],
        [-0.74, 4.16],
        [-0.12, 4.18]
      ];
      // Continuous matte-grey curved tunnel panels spanning z_local = -4.0..-23.0 (leaving z = +2..-4 as flat gallery poster entry wall!)
      const vaultSpanLen = 19.2;
      const vaultMidZ = -13.6;
      for (let s = 0; s < archPts.length - 1; s++) {
        const [x0, y0] = archPts[s];
        const [x1, y1] = archPts[s + 1];
        const segLen = Math.hypot(x1 - x0, y1 - y0);
        const mx = (x0 + x1) * 0.5;
        const my = (y0 + y1) * 0.5;
        const ang = Math.atan2(y1 - y0, x1 - x0);
        // Vault wall cassette panel
        addMesh(tunnelG, new THREE.BoxGeometry(segLen + 0.04, 0.14, vaultSpanLen), vaultWallMat, mx, my, vaultMidZ, 0, 0, ang);
        // Horizontal longitudinal dark-steel purlin seam along the vault
        addMesh(tunnelG, new THREE.BoxGeometry(0.07, 0.07, vaultSpanLen), vaultRibMat, x1 + 0.03, y1 - 0.02, vaultMidZ);
      }
      // Repeating curved dark-steel structural arch ribs every 1.75m along the vault!
      for (let rz = -4.2; rz >= -22.5; rz -= 1.75) {
        for (let s = 0; s < archPts.length - 1; s++) {
          const [x0, y0] = archPts[s];
          const [x1, y1] = archPts[s + 1];
          const segLen = Math.hypot(x1 - x0, y1 - y0);
          const mx = (x0 + x1) * 0.5 + 0.05;
          const my = (y0 + y1) * 0.5 - 0.03;
          const ang = Math.atan2(y1 - y0, x1 - x0);
          addMesh(tunnelG, new THREE.BoxGeometry(segLen + 0.03, 0.08, 0.09), vaultRibMat, mx, my, rz, 0, 0, ang);
        }
      }
      // Warm recessed linear golden floor uplight strip washing the base of the curved tunnel wall
      addMesh(tunnelG, new THREE.BoxGeometry(0.12, 0.04, vaultSpanLen), warmUplightStripMat, -2.62, 0.06, vaultMidZ);
      // Left foreground flat vestibule wall framing the arch entrance (z_local = +2.0..-4.0)
      addMesh(tunnelG, new THREE.BoxGeometry(0.24, 4.35, 6.2), vaultWallMat, -2.76, 2.18, -1.0);
      addMesh(tunnelG, new THREE.BoxGeometry(2.85, 0.24, 6.2), whiteMat, -1.42, 4.22, -1.0);
      // Bold curved dark-steel arch entry portal frame at z_local = -4.05!
      for (let s = 0; s < archPts.length - 1; s++) {
        const [x0, y0] = archPts[s];
        const [x1, y1] = archPts[s + 1];
        const segLen = Math.hypot(x1 - x0, y1 - y0);
        const mx = (x0 + x1) * 0.5 + 0.08;
        const my = (y0 + y1) * 0.5 - 0.04;
        const ang = Math.atan2(y1 - y0, x1 - x0);
        addMesh(tunnelG, new THREE.BoxGeometry(segLen + 0.05, 0.16, 0.20), vaultRibMat, mx, my, -4.05, 0, 0, ang);
      }

      // 3) Mounted Theatre Show Posters ("THE WORLD BALLET TRIAL") & Brushed-Metal Restroom Plaque on Left Forewall!
      const balletPosterTex = makeCrispTex(THREE, 256, 384, (g, w, h) => {
        const bg = g.createLinearGradient(0, 0, 0, h);
        bg.addColorStop(0, '#1e1b4b');
        bg.addColorStop(0.55, '#4c1d95');
        bg.addColorStop(1, '#0f172a');
        g.fillStyle = bg;
        g.fillRect(0, 0, w, h);
        g.strokeStyle = '#d4af37';
        g.lineWidth = 8;
        g.strokeRect(10, 10, w - 20, h - 20);
        // Spotlight dancer silhouette
        g.fillStyle = 'rgba(250, 204, 21, 0.25)';
        g.beginPath(); g.arc(w * 0.5, 165, 68, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#fef08a';
        g.textAlign = 'center';
        g.font = '800 22px Georgia, serif';
        g.fillText('THE WORLD', w * 0.5, 62);
        g.fillStyle = '#ffffff';
        g.font = '900 32px Georgia, serif';
        g.fillText('BALLET', w * 0.5, 252);
        g.fillText('TRIAL', w * 0.5, 290);
        g.fillStyle = '#c4b5fd';
        g.font = '700 16px "Inter", Arial, sans-serif';
        g.fillText('STAGE 1  •  PJPAC', w * 0.5, 344);
      });
      const galaPosterTex = makeCrispTex(THREE, 256, 384, (g, w, h) => {
        g.fillStyle = '#7f1d1d';
        g.fillRect(0, 0, w, h);
        g.strokeStyle = '#fde047';
        g.lineWidth = 8;
        g.strokeRect(10, 10, w - 20, h - 20);
        g.fillStyle = '#fef08a';
        g.textAlign = 'center';
        g.font = '900 30px Georgia, serif';
        g.fillText('PJPAC', w * 0.5, 92);
        g.fillStyle = '#ffffff';
        g.font = '800 26px "Inter", Arial, sans-serif';
        g.fillText('SYMPHONY', w * 0.5, 178);
        g.fillText('GALA 2025', w * 0.5, 218);
        g.fillStyle = '#fca5a5';
        g.font = '700 16px "Inter", Arial, sans-serif';
        g.fillText('ONETIX.COM.MY', w * 0.5, 336);
      });
      const restroomPlaqueTex = makeCrispTex(THREE, 128, 256, (g, w, h) => {
        g.fillStyle = '#334155';
        g.fillRect(0, 0, w, h);
        g.strokeStyle = '#cbd5e1';
        g.lineWidth = 5;
        g.strokeRect(6, 6, w - 12, h - 12);
        g.fillStyle = '#f8fafc';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.font = '900 36px "Inter", Arial, sans-serif';
        g.fillText('♂  ♀', w * 0.5, 76);
        g.font = '800 24px "Inter", Arial, sans-serif';
        g.fillText('WC', w * 0.5, 142);
        g.fillStyle = '#94a3b8';
        g.font = '700 16px "Inter", Arial, sans-serif';
        g.fillText('RESTROOM', w * 0.5, 196);
      });
      const balletMat = new THREE.MeshStandardMaterial({ map: balletPosterTex, emissive: '#ffffff', emissiveMap: balletPosterTex, emissiveIntensity: 0.24, roughness: 0.28 });
      const galaMat = new THREE.MeshStandardMaterial({ map: galaPosterTex, emissive: '#ffffff', emissiveMap: galaPosterTex, emissiveIntensity: 0.24, roughness: 0.28 });
      const wcPlaqueMat = new THREE.MeshStandardMaterial({ map: restroomPlaqueTex, roughness: 0.34, metalness: 0.45 });
      addMesh(tunnelG, new THREE.BoxGeometry(0.06, 0.96, 0.66), [balletMat, darkCharcoalMat, darkCharcoalMat, darkCharcoalMat, darkCharcoalMat, darkCharcoalMat], -2.60, 1.38, -2.55);
      addMesh(tunnelG, new THREE.BoxGeometry(0.06, 0.96, 0.66), [galaMat, darkCharcoalMat, darkCharcoalMat, darkCharcoalMat, darkCharcoalMat, darkCharcoalMat], -2.60, 2.52, -2.55);
      addMesh(tunnelG, new THREE.BoxGeometry(0.05, 0.52, 0.28), [wcPlaqueMat, steelMat, steelMat, steelMat, steelMat, steelMat], -2.60, 1.72, -3.55);

      // 4) Glowing Translucent Purple-Violet Gridded LED Ceiling Lightbox spanning the RIGHT HALF (x_local = -0.10 .. +3.25)!
      const purpleGridTex = makeCrispTex(THREE, 512, 512, (g, w, h) => {
        const pg = g.createLinearGradient(0, 0, w, 0);
        pg.addColorStop(0, '#c084fc');
        pg.addColorStop(0.5, '#a855f7');
        pg.addColorStop(1, '#9333ea');
        g.fillStyle = pg;
        g.fillRect(0, 0, w, h);
        // Subtle luminous diffuser hotspots inside each rectangular cassette
        for (let r = 0; r < 4; r++) {
          for (let c = 0; c < 4; c++) {
            g.fillStyle = 'rgba(243, 232, 255, 0.22)';
            g.fillRect(c * 128 + 12, r * 128 + 12, 104, 104);
          }
        }
        // Crisp dark-grey aluminum grid mullions
        g.strokeStyle = '#334155';
        g.lineWidth = 10;
        for (let x = 0; x <= w; x += 128) {
          g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke();
        }
        for (let y = 0; y <= h; y += 128) {
          g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke();
        }
      }, { repeatX: 1, repeatY: 6 });
      const purpleLightboxMat = new THREE.MeshStandardMaterial({
        map: purpleGridTex,
        emissive: '#a855f7',
        emissiveMap: purpleGridTex,
        emissiveIntensity: 1.48,
        roughness: 0.20,
        side: THREE.DoubleSide
      });
      addMesh(tunnelG, new THREE.BoxGeometry(3.38, 0.14, tLen), purpleLightboxMat, 1.56, 4.18, tMidZ);
      // Central longitudinal steel spine separating grey arch vault from glowing purple gridded lightbox
      addMesh(tunnelG, new THREE.BoxGeometry(0.16, 0.22, tLen), vaultRibMat, -0.10, 4.14, tMidZ);

      // Glowing Cyan-Green "← KELUAR" Exit Sign suspended cleanly beneath right purple lightbox!
      const keluarCyanTex = makeCrispTex(THREE, 256, 80, (g, w, h) => {
        g.fillStyle = '#0d9488';
        g.fillRect(0, 0, w, h);
        g.strokeStyle = '#5eead4';
        g.lineWidth = 6;
        g.strokeRect(3, 3, w - 6, h - 6);
        g.fillStyle = '#ffffff';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.font = '900 42px "Inter", Arial, sans-serif';
        g.fillText('← KELUAR', w * 0.5, h * 0.52);
      });
      const keluarCyanMat = new THREE.MeshBasicMaterial({ map: keluarCyanTex });
      addMesh(tunnelG, new THREE.BoxGeometry(1.18, 0.36, 0.08), [vaultRibMat, vaultRibMat, vaultRibMat, vaultRibMat, keluarCyanMat, keluarCyanMat], 1.95, 3.68, -6.2);
      for (const rx of [1.55, 2.35]) {
        addMesh(tunnelG, new THREE.CylinderGeometry(0.016, 0.016, 0.42, 6), steelMat, rx, 3.98, -6.2);
      }

      // 5) RIGHT WALL (x_local = +3.25): Full-Height Black-Framed Panoramic Glass Curtain Wall exposing Diagonal Bronze Exterior Facade Fins & PJ Skyline!
      const pjSkyBackdropTex = makeCrispTex(THREE, 1024, 512, (g, w, h) => {
        const sky = g.createLinearGradient(0, 0, 0, h);
        sky.addColorStop(0, '#7dd3fc');
        sky.addColorStop(0.48, '#e0f2fe');
        sky.addColorStop(0.75, '#f1f5f9');
        sky.addColorStop(1, '#cbd5e1');
        g.fillStyle = sky;
        g.fillRect(0, 0, w, h);
        // Sunlit PJ skyline & One World Hotel horizon buildings
        const bldgs = [[40, 180, 120, 320, '#d6d3d1'], [185, 130, 150, 370, '#e5e7eb'], [360, 210, 130, 290, '#cbd5e1'], [520, 150, 170, 350, '#e2e8f0'], [730, 190, 160, 310, '#d4d4d8'], [900, 140, 110, 360, '#cbd5e1']];
        for (const [bx, by, bw, bh, bc] of bldgs) {
          g.fillStyle = bc;
          g.fillRect(bx, by, bw, bh);
          g.fillStyle = 'rgba(71, 85, 105, 0.32)';
          for (let wy = by + 18; wy < h - 20; wy += 24) g.fillRect(bx + 10, wy, bw - 20, 10);
        }
      });
      const pjSkyBackdropMat = new THREE.MeshStandardMaterial({
        map: pjSkyBackdropTex,
        emissive: '#ffffff',
        emissiveMap: pjSkyBackdropTex,
        emissiveIntensity: 0.45,
        roughness: 0.35
      });
      const bronzeFinMat = new THREE.MeshStandardMaterial({ color: '#9c6e4b', roughness: 0.44, metalness: 0.48 });
      const panoGlassMat = new THREE.MeshStandardMaterial({
        color: '#dbeafe',
        roughness: 0.08,
        metalness: 0.16,
        transparent: true,
        opacity: 0.18,
        depthWrite: false,
        side: THREE.DoubleSide
      });
      // Sunlit outdoor sky backdrop + angled diagonal bronze exterior facade fins OUTSIDE glass!
      addMesh(tunnelG, new THREE.PlaneGeometry(tLen + 2.0, 5.2), pjSkyBackdropMat, 5.15, 2.35, tMidZ, 0, -Math.PI * 0.5);
      for (let fz = 1.5; fz >= -22.5; fz -= 1.85) {
        addMesh(tunnelG, new THREE.BoxGeometry(0.62, 5.4, 0.22), bronzeFinMat, 3.88, 2.25, fz, 0.24, 0, 0);
      }
      // Full-height black-framed panoramic glass curtain wall
      addMesh(tunnelG, new THREE.BoxGeometry(0.05, 4.18, tLen), panoGlassMat, 3.22, 2.12, tMidZ);
      for (const hy of [0.12, 1.05, 4.12]) {
        addMesh(tunnelG, new THREE.BoxGeometry(0.16, 0.14, tLen), vaultRibMat, 3.22, hy, tMidZ);
      }
      for (let mz = 1.8; mz >= -22.8; mz -= 1.85) {
        addMesh(tunnelG, new THREE.BoxGeometry(0.16, 4.20, 0.12), vaultRibMat, 3.22, 2.12, mz);
      }

      // 6) Low Minimalist Yellow & Orange Upholstered Bench Modules tucked neatly alongside the right glass window bay!
      const benchYellowMat = new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.52, metalness: 0.04 });
      const benchOrangeMat = new THREE.MeshStandardMaterial({ color: '#f97316', roughness: 0.52, metalness: 0.04 });
      const benchSpecs = [
        { z: -6.8, mat: benchYellowMat },
        { z: -9.8, mat: benchOrangeMat },
        { z: -12.8, mat: benchYellowMat },
        { z: -15.8, mat: benchOrangeMat },
        { z: -18.8, mat: benchYellowMat }
      ];
      for (const bs of benchSpecs) {
        addMesh(tunnelG, new THREE.BoxGeometry(0.76, 0.22, 2.05), bs.mat, 2.48, 0.38, bs.z);
        addMesh(tunnelG, new THREE.BoxGeometry(0.64, 0.24, 1.82), vaultRibMat, 2.48, 0.15, bs.z);
      }

      // 7) Dramatic PJPAC Theatre Portal End-Cap closing the far end of the gallery tunnel (z_local = -23.0)
      const endPjpacTex = makeCrispTex(THREE, 512, 256, (g, w, h) => {
        g.fillStyle = '#141224';
        g.fillRect(0, 0, w, h);
        g.strokeStyle = '#a855f7';
        g.lineWidth = 8;
        g.strokeRect(12, 12, w - 24, h - 24);
        g.fillStyle = '#ffffff';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.font = '900 76px "Inter", Arial, sans-serif';
        g.fillText('P J P A C', w * 0.5, h * 0.44);
        g.fillStyle = '#d8b4fe';
        g.font = '700 22px "Inter", Arial, sans-serif';
        g.fillText('STAGE 1  •  NERO EVENT SPACE  •  LEVEL 3', w * 0.5, h * 0.78);
      });
      const endPjpacMat = new THREE.MeshStandardMaterial({
        map: endPjpacTex,
        emissive: '#a855f7',
        emissiveMap: endPjpacTex,
        emissiveIntensity: 0.45,
        roughness: 0.30
      });
      addMesh(tunnelG, new THREE.BoxGeometry(6.6, 4.35, 0.24), vaultRibMat, 0.15, 2.18, -23.0);
      addMesh(tunnelG, new THREE.PlaneGeometry(4.4, 2.2), endPjpacMat, 0.15, 2.35, -22.84);
    }

    // 7C. 3F 1UE Panoramic MRT Overlook Plaque & PJPAC Level 3 Gold Marquee Trim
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
