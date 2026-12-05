// Stage 3 Fidelity World 3D Module: 1 Utama E (LG – 3F) — Cleaned & deduplicated
import { createFidelityCanvasTexture } from '../../graphics/fidelity/index.js';
import { fitFillText } from '../../graphics/textFit.js';

let _ueTexIdx = 0;
function makeCanvasTex(THREE, w, h, drawFn, repeatX = 1, repeatY = 1, key = null, isSignage = false) {
  const tex = createFidelityCanvasTexture(THREE, key || `z1ue_${w}x${h}_${++_ueTexIdx}`, w, h, drawFn, { repeatX, repeatY });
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
      fitFillText(c, 'KELUAR  →', w * 0.5, h * 0.52, w * 0.84);
    }, 1, 1, null, true)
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
  // 3. GF 1UE CONCIERGE DESK
  //    (Purged Phase-2 crude mrtLinkG wireframe walls, foreground railings,
  //     slanted solid-orange wedges & 2x tiled mural so pov-03-hero.js owns
  //     photorealistic MRT Pintu B on a spotless canvas!)
  // =========================================================================
  {
    const yGF = 6.0;

    // Security / Concierge Podium Desk relocated East of NW MRT Pintu B Link Corridor (x>-169.8, beside YGF Malatang per #501!)
    const deskBase = new THREE.BoxGeometry(0.75, 1.02, 1.45);
    const deskTop = new THREE.BoxGeometry(0.84, 0.07, 1.54);
    addMesh(group, deskBase, darkCharcoalMat, -166.5, yGF + 0.51, -18.2);
    addMesh(group, deskTop, oakMat, -166.5, yGF + 1.05, -18.2);
    addMesh(group, new THREE.CylinderGeometry(0.11, 0.11, 0.58, 10), new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.3 }), -165.4, yGF + 0.29, -18.2);
  }

  // =========================================================================
  // 4. GF 1UE HERO STOREFRONT & KIOSK 3D DETAILS (y = 6.0)
  // =========================================================================
  {
    const yGF = 6.0;

    // (Purged Phase-2 crude pov4G Mixue alcove, sideways circular neon disc,
    //  primitive sphere snowman, longitudinal circus ceiling & freestanding
    //  Pasar Eatai slab so pov-04-hero.js builds photorealistic Mixue + Pasar Eatai cleanly!)

    // 4B. YGF MALATANG (G621-G622) — Bright Canary-Yellow Column Wrap (verified 01:58:15)
    {
      const ygfTex = makeCanvasTex(THREE, 256, 512, (c, w, h) => {
        c.fillStyle = '#facc15';
        c.fillRect(0, 0, w, h);
        c.fillStyle = '#18181b';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.font = '900 54px "Noto Sans SC", Arial, sans-serif';
        fitFillText(c, '楊', w * 0.5, 92, w * 0.84);
        fitFillText(c, '國', w * 0.5, 158, w * 0.84);
        fitFillText(c, '福', w * 0.5, 224, w * 0.84);
        c.font = '800 28px Arial, sans-serif';
        fitFillText(c, 'YANGGUOFU', w * 0.5, 290, w * 0.84);
        c.fillStyle = '#dc2626';
        c.beginPath();
        c.arc(w * 0.5, 400, 68, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = '#fef08a';
        c.font = '800 24px Arial, sans-serif';
        fitFillText(c, 'MALATANG', w * 0.5, 400, 118);
      }, 1, 1, null, true);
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
        fitFillText(c, 'hello!', w * 0.5, h * 0.52, w * 0.78);
      }, 1, 1, null, true);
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
        fitFillText(c, '1 UTAMA E', w * 0.5, 110, w * 0.84);
        c.font = '800 28px Arial, sans-serif';
        fitFillText(c, 'DISTRICT K', w * 0.5, 220, w * 0.84);
        fitFillText(c, 'ROLLERWA', w * 0.5, 320, w * 0.84);
        fitFillText(c, 'WINDLAB', w * 0.5, 410, w * 0.84);
      }, 1, 1, null, true);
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

    // 4F. WILFORD — Yellow/Black Striped Ramp & Mini Electric Supercars relocated cleanly to GF 1UE North bay
    //     (-154.0, -17.9) clear of POV-05 South stairwell/Tai Er perimeter recess per #509!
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
      addMesh(group, new THREE.BoxGeometry(4.6, 0.24, 1.8), new THREE.MeshStandardMaterial({ map: rampTex, roughness: 0.4 }), -154.0, yGF + 0.12, -17.9);
      const carBodyGeo = new THREE.BoxGeometry(1.25, 0.38, 0.68);
      const carCabGeo = new THREE.BoxGeometry(0.65, 0.24, 0.56);
      const carRedMat = new THREE.MeshStandardMaterial({ color: '#ef4444', roughness: 0.22, metalness: 0.55 });
      const carBlueMat = new THREE.MeshStandardMaterial({ color: '#2563eb', roughness: 0.22, metalness: 0.55 });
      addMesh(group, carBodyGeo, carRedMat, -155.2, yGF + 0.44, -17.9, 0, 0.22);
      addMesh(group, carCabGeo, darkCharcoalMat, -155.2, yGF + 0.72, -17.9, 0, 0.22);
      addMesh(group, carBodyGeo, carBlueMat, -152.7, yGF + 0.44, -17.9, 0, -0.25);
      addMesh(group, carCabGeo, darkCharcoalMat, -152.7, yGF + 0.72, -17.9, 0, -0.25);
    }

    // 4G. BUSKING POINT (shifted East to (-135.5, 16.6) strictly East of POV-05 Tai Er x=-138 & South of Giant Chess z=15.2 per #509!)
    {
      const bpX = -135.5, bpZ = 16.6;
      const purpleSignMat = new THREE.MeshBasicMaterial({
        map: makeCanvasTex(THREE, 256, 256, (c, w, h) => {
          c.fillStyle = '#6d28d9';
          c.fillRect(0, 0, w, h);
          c.fillStyle = '#ffffff';
          c.textAlign = 'center';
          c.textBaseline = 'middle';
          c.font = '900 38px Arial, sans-serif';
          fitFillText(c, 'Busking', w * 0.5, h * 0.40, w * 0.78);
          fitFillText(c, 'Point', w * 0.5, h * 0.62, w * 0.78);
        }, 1, 1, null, true)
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

    // (Purged Phase-2 crude 4I chessPovG boxy grey Tai Er center shack, thick opaque navy floor-clipping planks,
    //  and floating pergola grid so @attractions-fixer's chessboard & pov-05-hero.js own Giant Chess Courtyard cleanly!)
  }

  // =========================================================================
  // 5. 1F 1UE DISTRICT K UPGRADES (y = 12.0)
  // =========================================================================
  {
    const y1F = 12.0;

    // 5A. MISSION-Q (F625, x=-130.8, z=15.0) — Iconic Yellow Rounded Portal in Concrete Grey Frame (capped cleanly under eaveY = 16.00m!)
    {
      const mqYellowMat = new THREE.MeshStandardMaterial({ color: '#e5e022', roughness: 0.34 });
      addMesh(group, new THREE.BoxGeometry(0.42, 3.94, 4.8), concreteGreyMat, -131.35, y1F + 1.97, 15.0);
      addMesh(group, new THREE.BoxGeometry(0.48, 3.6, 0.34), mqYellowMat, -131.42, y1F + 1.8, 13.0);
      addMesh(group, new THREE.BoxGeometry(0.48, 3.6, 0.34), mqYellowMat, -131.42, y1F + 1.8, 17.0);
      addMesh(group, new THREE.BoxGeometry(0.48, 0.34, 4.34), mqYellowMat, -131.42, y1F + 3.62, 15.0);
    }

    // (Removed 5B duplicate Game On floating torus rings, 5C single dark RollerWa kiosk/stanchions colliding w/ POV-07,
    //  and 5D duplicate olive-gold lift core so pov-07-hero.js & pov-08-hero.js have a spotless 1F District K canvas!)

    // 5E. 1F 1UE Lime-Green & Dusty-Pink Slatted Benches + White Fiddle-Leaf Planters (shifted West strictly clear of 1F Giant Chess void xMin=-153.5!)
    {
      const seatGeo = new THREE.BoxGeometry(2.1, 0.10, 0.58);
      const legGeo = new THREE.BoxGeometry(0.08, 0.44, 0.54);
      const potGeo = new THREE.CylinderGeometry(0.38, 0.32, 0.68, 12);
      const bushGeo = new THREE.SphereGeometry(0.46, 10, 8);
      for (const bx of [-162.5, -157.8]) {
        addMesh(group, seatGeo, limeBenchMat, bx, y1F + 0.46, 13.8);
        addMesh(group, legGeo, darkCharcoalMat, bx - 0.85, y1F + 0.22, 13.8);
        addMesh(group, legGeo, darkCharcoalMat, bx + 0.85, y1F + 0.22, 13.8);
      }
      addMesh(group, potGeo, whiteMat, -160.15, y1F + 0.34, 13.8);
      addMesh(group, bushGeo, leafGreenMat, -160.15, y1F + 1.02, 13.8);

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

    // 6A. NEXTGEN — Glowing Pastel Mini-Carousel + "Happy Memories" Pillar relocated to South face of 4-sided NextGen volume (clear of POV-09 North PJPAC Promenade z∈[-19.5,-12.6] per #499!)
    {
      const carousel = new THREE.Group();
      carousel.position.set(-160.0, y2F, -4.2);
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

      // White full-height pillar with "HAPPY MEMORIES IN THE MAKING" colorful dot graphic,
      // relocated cleanly to (-155.4, -5.6) completely clear of NEXT GEN's South vitrine sightline & flush to ceiling soffit (5.25m)!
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
        c.textBaseline = 'middle';
        c.font = '800 24px Arial, sans-serif';
        fitFillText(c, 'HAPPY', w * 0.5, 396, w * 0.84);
        fitFillText(c, 'MEMORIES', w * 0.5, 428, w * 0.84);
        c.font = '600 15px Arial, sans-serif';
        c.fillStyle = '#52525b';
        fitFillText(c, 'IN THE MAKING', w * 0.5, 458, w * 0.84);
      }, 1, 1, null, true);
      addMesh(group, new THREE.BoxGeometry(0.72, 5.25, 0.72), new THREE.MeshStandardMaterial({ map: pillarTex, roughness: 0.4 }), -155.4, y2F + 2.625, -5.6);
      addMesh(group, new THREE.BoxGeometry(0.78, 0.14, 0.78), steelMat, -155.4, y2F + 0.07, -5.6);
      addMesh(group, new THREE.BoxGeometry(0.78, 0.10, 0.78), steelMat, -155.4, y2F + 5.20, -5.6);
    }

    // 6B. DECEMBER WAY KIDSPARK (2F 1UE, x=-135.4, z=-8.6) — Grounded Rainbow Arch on Brushed-Steel Plinths (y2F+0.0..+2.95) & 4 Mini Ride-On Cars!
    {
      const kx = -135.4, kz = -8.6;
      const az = kz - 1.18; // cleanly behind rear kiosk counter (zero silver header-pole clipping!)
      const archCols = ['#f472b6', '#facc15', '#38bdf8'];
      const archRadii = [1.78, 1.66, 1.54]; // center at y2F+1.12 -> top at y2F+2.955, all 3 ends seat inside ±1.66±0.21 plinth collars!
      for (const side of [-1, 1]) {
        const px = kx + side * 1.66;
        // Grounded brushed-steel plinth column + floor flange + socket collar
        addMesh(group, new THREE.BoxGeometry(0.50, 0.08, 0.30), darkCharcoalMat, px, y2F + 0.04, az);
        addMesh(group, new THREE.BoxGeometry(0.42, 1.12, 0.22), steelMat, px, y2F + 0.58, az);
        addMesh(group, new THREE.BoxGeometry(0.46, 0.07, 0.26), darkCharcoalMat, px, y2F + 1.135, az);
      }
      for (let i = 0; i < 3; i++) {
        addMesh(group, new THREE.TorusGeometry(archRadii[i], 0.055, 8, 28, Math.PI), new THREE.MeshStandardMaterial({ color: archCols[i], roughness: 0.3 }), kx, y2F + 1.12, az, 0, 0);
      }
      const miniColors = ['#f472b6', '#facc15', '#38bdf8', '#a855f7'];
      const miniGeo = new THREE.BoxGeometry(0.86, 0.42, 0.52);
      for (let i = 0; i < 4; i++) {
        const mMat = new THREE.MeshStandardMaterial({ color: miniColors[i], roughness: 0.28 });
        addMesh(group, miniGeo, mMat, kx - 1.35 + i * 0.9, y2F + 0.24, kz + 1.75, 0, 0.15 * (i - 1.5));
      }
    }

    // 6C. 2F 1UE Pastel-Pink Park Benches (shifted West strictly clear of 2F Giant Chess void xMin=-148.5 & alcoveG at (-151.6,13.8)!)
    {
      const seatGeo = new THREE.BoxGeometry(2.0, 0.10, 0.58);
      const legGeo = new THREE.BoxGeometry(0.08, 0.44, 0.54);
      for (const bx of [-156.5, -161.5]) {
        addMesh(group, seatGeo, pinkBenchMat, bx, y2F + 0.46, 13.6);
        addMesh(group, legGeo, whiteMat, bx - 0.82, y2F + 0.22, 13.6);
        addMesh(group, legGeo, whiteMat, bx + 0.82, y2F + 0.22, 13.6);
      }
    }

    // (Purged Phase-2 crude 6D pjpac2fG solid brown dead-end behind PJPAC, opaque flat purple NextGen wall,
    //  and flat 2D grey-striped OWH backdrop + green blobs so pov-09-hero.js owns 2F PJPAC cleanly!)
  }

  // =========================================================================
  // 7. LG E-STREET (y = 0.0) & 3F 1UE OVERVIEW DETAILS (y = 24.0)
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

    // (Purged Phase-2 crude 7B tunnelG low-poly segmented tunnel, pole-hung KELUAR & black dead-end PJPAC
    //  billboard mid-tunnel so pov-10-hero.js builds a smooth high-subdivision AAA purple arched gallery!)
    const y3F = 24.0;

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
      fitFillText(c, 'MRT KAJANG LINE OVERLOOK', w * 0.5, h * 0.45, w * 0.84);
      c.font = '600 18px Arial, sans-serif';
      c.fillStyle = '#94a3b8';
      fitFillText(c, 'BANDAR UTAMA (KG09)  •  SKYWALKER LEVEL 3', w * 0.5, h * 0.78, w * 0.84);
    }, 1, 1, null, true);
    addMesh(group, new THREE.BoxGeometry(0.12, 0.68, 2.7), [new THREE.MeshBasicMaterial({ map: overlookTex }), darkCharcoalMat, darkCharcoalMat, darkCharcoalMat, darkCharcoalMat, darkCharcoalMat], -132.4, y3F + 1.15, -11.5);
    addMesh(group, new THREE.CylinderGeometry(0.03, 0.03, 1.0, 8), steelMat, -132.4, y3F + 0.5, -12.4);
    addMesh(group, new THREE.CylinderGeometry(0.03, 0.03, 1.0, 8), steelMat, -132.4, y3F + 0.5, -10.6);

    const goldValanceMat = new THREE.MeshStandardMaterial({ color: '#eab308', roughness: 0.28, metalness: 0.55 });
    addMesh(group, new THREE.BoxGeometry(0.18, 0.20, 24.0), goldValanceMat, -182.6, y3F + 3.85, 0.0);
  }

  return {
    group,
    animatedObjects,
    update(dt) {
      if (animatedRefs.nextGenCarousel) {
        animatedRefs.nextGenCarousel.rotation.y += dt * 0.42;
      }
    }
  };
}
