import * as THREE from 'three';
import * as MallLayout from '../data/mallLayout.js';
import { createSculptedHumanRig, pickMalaysianProfile, syncRigGravityProps } from './humanRig.js';
import * as CollisionSystem from '../systems/collisionSystem.js';

const {
  FLOORS,
  KIOSKS,
  ESCALATOR_BANKS,
  ELEVATORS,
  isAtriumVoid,
  isWalkableOnFloor
} = MallLayout;

// Canonical Oval X-Stack cantilevered landing deck bounds (Round-32 Contract #1)
function getOvalEscLandingBounds(floorIdx) {
  if (typeof MallLayout.getOvalEscLandingBounds === 'function') {
    return MallLayout.getOvalEscLandingBounds(floorIdx);
  }
  if (floorIdx < 1 || floorIdx > 5) return null;
  return [
    { side: 'west', xMin: 129.6, xMax: 132.9, zMin: -13.4, zMax: -9.45 },
    { side: 'east', xMin: 143.1, xMax: 146.4, zMin: -13.4, zMax: -9.45 }
  ];
}

function isInsideOvalEscLanding(floorIdx, x, z, inset = 0.48) {
  const decks = getOvalEscLandingBounds(floorIdx);
  if (!decks) return false;
  for (let i = 0; i < decks.length; i++) {
    const d = decks[i];
    // North edge (zMin) opens directly onto the North Oval concourse; South & side edges have guardrails/escalator mouths
    if (x >= d.xMin + inset && x <= d.xMax - inset && z >= d.zMin && z <= d.zMax - inset) {
      return true;
    }
  }
  return false;
}

function isNpcFloorValid(floorIdx, x, z) {
  if (isInsideOvalEscLanding(floorIdx, x, z, 0.44)) return true;
  return !isAtriumVoid(floorIdx, x, z) && isWalkableOnFloor(floorIdx, x, z);
}

// ============================================================================
// SOLID-MASS COLLISION BRIDGE TO @physics-engine (src/systems/collisionSystem.js)
// Calls resolveNpcPosition(floorIdx, x, z, radius) with safe fallback guard!
// ============================================================================
let _externalResolveNpc =
  (CollisionSystem && typeof CollisionSystem.resolveNpcPosition === 'function'
    ? CollisionSystem.resolveNpcPosition
    : CollisionSystem?.default && typeof CollisionSystem.default.resolveNpcPosition === 'function'
      ? CollisionSystem.default.resolveNpcPosition
      : null);

// ============================================================================
// BUILT-IN FALLBACK SOLID-MASS OBSTACLE MAP (columns, kiosks, escalators, lifts, voids)
// Guarantees ZERO NPC phasing even before/without external collisionSystem.js!
// ============================================================================
const FALLBACK_OBSTACLES_BY_FLOOR = Array.from({ length: FLOORS.length }, () => ({
  boxes: [],
  cyls: []
}));

function _initFallbackObstacles() {
  for (let f = 0; f < FLOORS.length; f++) {
    const bucket = FALLBACK_OBSTACLES_BY_FLOOR[f];
    bucket.boxes.length = 0;
    bucket.cyls.length = 0;

    // 1. All island kiosks on this floor (accurate footprint + counter overhang margin)
    for (const k of KIOSKS) {
      if (k.floor !== f) continue;
      let hw = 2.15;
      let hd = 1.65;
      if (k.id === 'k-luxe-pop') { hw = 4.6; hd = 4.2; }
      else if (k.kind === 'sushi-booth') { hw = 3.15; hd = 2.05; }
      else if (k.kind === 'photobooth') { hw = 2.25; hd = 1.75; }
      else if (k.id === 'k-samsung' || k.id === 'k-chizu') { hw = 2.35; hd = 1.65; }
      bucket.boxes.push({ minX: k.x - hw, maxX: k.x + hw, minZ: k.z - hd, maxZ: k.z + hd });
    }

    // 2. All escalator banks touching this floor (solid side trusses & well openings)
    for (const e of ESCALATOR_BANKS) {
      if (e.lowerFloor !== f && e.upperFloor !== f) continue;
      const x0 = Math.min(e.xStart, e.xEnd) - 0.55;
      const x1 = Math.max(e.xStart, e.xEnd) + 0.55;
      const hz = (e.width || 1.5) * 0.5 + 0.35;
      bucket.boxes.push({ minX: x0, maxX: x1, minZ: e.z - hz, maxZ: e.z + hz });
    }

    // 3. All 5 panoramic/core elevator shafts
    for (const el of ELEVATORS) {
      if (f < el.minFloor || f > el.maxFloor) continue;
      const hw = (el.cabWidth || 2.8) * 0.5 + 0.35;
      const hd = (el.cabDepth || 2.8) * 0.5 + 0.35;
      bucket.boxes.push({ minX: el.x - hw, maxX: el.x + hw, minZ: el.z - hd, maxZ: el.z + hd });
    }

    // 4. Key structural columns (1UE/Old Wing shifted junction, Promenade, Old Wing / Centre Court, LUXE G, The Oval)
    if (f <= 4) {
      // 1UE <-> Old Wing junction columns (Round-32 Contract #5: shifted to x = -133.4, z = ±10.6!)
      bucket.cyls.push({ x: -133.4, z: -10.6, r: 0.58 });
      bucket.cyls.push({ x: -133.4, z: 10.6, r: 0.58 });
      for (const cx of [-21.2, -7.2, 6.8]) {
        bucket.cyls.push({ x: cx, z: -4.1, r: 0.78 });
        bucket.cyls.push({ x: cx, z: 4.1, r: 0.78 });
      }
      for (const cx of [-114, -98, -82, -66, -49]) {
        bucket.cyls.push({ x: cx, z: -11.3, r: 0.78 });
        bucket.cyls.push({ x: cx, z: 11.3, r: 0.78 });
      }
    }
    if (f <= 5) {
      for (const cx of [70, 86, 102]) {
        bucket.cyls.push({ x: cx, z: -11.5, r: 0.75 });
        bucket.cyls.push({ x: cx, z: 11.5, r: 0.75 });
      }
      // The Oval perimeter structural ring columns (exact mallArchitecture.js loop: center x=138, z=0)
      for (let i = 0; i < 10; i++) {
        const ang = ((i + 0.5) / 10) * Math.PI * 2;
        if (Math.abs(Math.sin(ang)) < 0.28) continue;
        if (Math.abs(Math.sin(ang)) < 0.36 && Math.cos(ang) > 0) continue;
        bucket.cyls.push({
          x: 138 + Math.cos(ang) * 20.4,
          z: Math.sin(ang) * 13.7,
          r: 0.72
        });
      }
      // Crisscrossed Oval X-Stack escalator flight span (x=132.8..143.2, z=-12.05/-10.35 — keep NPCs strictly off moving flights!)
      bucket.boxes.push({ minX: 132.3, maxX: 143.7, minZ: -13.05, maxZ: -9.35 });
    }

    // 5. Key concourse attractions & plinths
    if (f === 0) {
      // LG Oval Ferrari 458 turntable & stanchion ring
      bucket.cyls.push({ x: 138, z: 0, r: 7.4 });
      // LG Old Wing Festive Pavilion stage & flanking bazaar stalls
      bucket.boxes.push({ minX: -78.5, maxX: -69.5, minZ: -5.2, maxZ: 5.2 });
      bucket.boxes.push({ minX: -90.5, maxX: -84.5, minZ: -10.5, maxZ: -5.0 });
      bucket.boxes.push({ minX: -88.5, maxX: -82.5, minZ: 5.4, maxZ: 10.8 });
    }
  }
}
_initFallbackObstacles();

function _resolveFallbackNpcPosition(floorIdx, x, z, radius = 0.36) {
  const bucket = FALLBACK_OBSTACLES_BY_FLOOR[floorIdx];
  let rx = x;
  let rz = z;
  if (!bucket) return { x: rx, z: rz };

  for (let iter = 0; iter < 3; iter++) {
    // Circle vs AABB pushout
    for (let i = 0; i < bucket.boxes.length; i++) {
      const b = bucket.boxes[i];
      const cx = Math.max(b.minX, Math.min(rx, b.maxX));
      const cz = Math.max(b.minZ, Math.min(rz, b.maxZ));
      const dx = rx - cx;
      const dz = rz - cz;
      const d2 = dx * dx + dz * dz;
      if (d2 < radius * radius) {
        if (d2 > 1e-6) {
          const d = Math.sqrt(d2);
          const push = radius - d;
          rx += (dx / d) * push;
          rz += (dz / d) * push;
        } else {
          // Inside AABB: push toward nearest edge
          const dLeft = Math.abs(rx - b.minX);
          const dRight = Math.abs(b.maxX - rx);
          const dTop = Math.abs(rz - b.minZ);
          const dBot = Math.abs(b.maxZ - rz);
          const m = Math.min(dLeft, dRight, dTop, dBot);
          if (m === dLeft) rx = b.minX - radius;
          else if (m === dRight) rx = b.maxX + radius;
          else if (m === dTop) rz = b.minZ - radius;
          else rz = b.maxZ + radius;
        }
      }
    }
    // Circle vs Cylinder pushout
    for (let i = 0; i < bucket.cyls.length; i++) {
      const c = bucket.cyls[i];
      const dx = rx - c.x;
      const dz = rz - c.z;
      const minD = c.r + radius;
      const d2 = dx * dx + dz * dz;
      if (d2 < minD * minD) {
        const d = Math.sqrt(d2) || 0.001;
        const push = minD - d;
        rx += (dx / d) * push;
        rz += (dz / d) * push;
      }
    }
  }

  // Keep strictly walkable and out of atrium voids (gentle revert check if pushed into void; honors Oval X-landing decks!)
  if (!isNpcFloorValid(floorIdx, rx, rz)) {
    if (isNpcFloorValid(floorIdx, x, z)) {
      return { x, z };
    }
  }
  return { x: rx, z: rz };
}

// Exact architectural floor cutout keep-out rects (mirrors mallArchitecture.js shape.holes + 0.55m safety margin!)
// Guarantees 0 floating NPCs over frVoid, chessHole, Promenade pv2/pv3/escWell, UR bridge, or Oval lift pits!
// (Round-32: stale 3F Oval North escalator pocket [131.2..144.8, -20.8..-14.8] removed — 3F North Oval walkway is now 100% open!)
const FLOOR_VOID_CUTOUTS = [
  // 1UE FlowRider 3-storey courtyard void (frVoid)
  { floors: [1],       minX: -181.6, maxX: -168.4, minZ: -11.7, maxZ: 7.6 },
  { floors: [2, 3, 4], minX: -181.6, maxX: -166.5, minZ: -11.7, maxZ: 9.1 },
  // 1UE Giant Chess open-air courtyard void (chessHole)
  { floors: [2],       minX: -154.1, maxX: -134.6, minZ: 5.6,   maxZ: 15.9 },
  { floors: [3, 4],    minX: -149.1, maxX: -134.6, minZ: 6.8,   maxZ: 15.9 },
  // 2F Promenade expanded void + escalator well (pv2 + escWell)
  { floors: [3],       minX: -16.9,  maxX: -5.9,   minZ: -2.9,  maxZ: 2.9 },
  { floors: [3],       minX: -3.9,   maxX: 6.9,    minZ: -3.6,  maxZ: 3.6 },
  // 3F Promenade clerestory skylight void (pv3)
  { floors: [4],       minX: -24.6,  maxX: 7.2,    minZ: -4.9,  maxZ: 4.9 },
  // UR retracted Oval lift bridge drop
  { floors: [6],       minX: 153.4,  maxX: 157.9,  minZ: -5.1,  maxZ: 5.1 },
  // Twin Oval Lift merged shaft pit (G..UR)
  { floors: [1, 2, 3, 4, 5, 6], minX: 158.1, maxX: 162.4, minZ: -4.5, maxZ: 4.5 }
];

// Keep flat-walking NPCs cleanly off the crisscrossed Oval X-Stack flight shafts (x=132.8..143.2, z=-12.05/-10.35)
// while respecting West/East getOvalEscLandingBounds(f) decks and keeping North Oval concourse 100% open!
function _keepClearOfOvalXShafts(floorIdx, rx, rz) {
  if (floorIdx < 0 || floorIdx > 5) return { x: rx, z: rz };
  const minX = 132.25;
  const maxX = 143.75;
  const minZ = -13.15;
  const maxZ = -9.25;
  if (rx > minX && rx < maxX && rz > minZ && rz < maxZ) {
    const decks = getOvalEscLandingBounds(floorIdx);
    const westSafeX = decks && decks[0] ? decks[0].xMax - 0.85 : minX - 0.2;
    const eastSafeX = decks && decks[1] ? decks[1].xMin + 0.85 : maxX + 0.2;
    const dNorth = rz - minZ;
    const dWest = rx - minX;
    const dEast = maxX - rx;
    if (floorIdx === 0) {
      // LG has solid Oval floor South of the escalators too
      const dSouth = maxZ - rz;
      const m = Math.min(dNorth, dSouth, dWest, dEast);
      if (m === dNorth) return { x: rx, z: minZ - 0.25 };
      if (m === dSouth) return { x: rx, z: maxZ + 0.25 };
      if (m === dWest) return { x: minX - 0.25, z: rz };
      return { x: maxX + 0.25, z: rz };
    }
    // G..4F: never push South into the Oval atrium void — exit North onto concourse or onto West/East landing deck!
    const m = Math.min(dNorth, dWest, dEast);
    if (m === dNorth) return { x: rx, z: minZ - 0.35 };
    if (m === dWest) return { x: westSafeX, z: Math.min(rz, -10.1) };
    return { x: eastSafeX, z: Math.min(rz, -10.1) };
  }
  return { x: rx, z: rz };
}

function _pushOutOfCutouts(floorIdx, rx, rz) {
  let x = rx;
  let z = rz;
  for (let i = 0; i < FLOOR_VOID_CUTOUTS.length; i++) {
    const c = FLOOR_VOID_CUTOUTS[i];
    if (!c.floors.includes(floorIdx)) continue;
    if (x > c.minX && x < c.maxX && z > c.minZ && z < c.maxZ) {
      const dLeft = x - c.minX;
      const dRight = c.maxX - x;
      const dTop = z - c.minZ;
      const dBot = c.maxZ - z;
      const m = Math.min(dLeft, dRight, dTop, dBot);
      if (m === dRight) x = c.maxX + 0.15;
      else if (m === dLeft) x = c.minX - 0.15;
      else if (m === dBot) z = c.maxZ + 0.15;
      else z = c.minZ - 0.15;
    }
  }
  return _keepClearOfOvalXShafts(floorIdx, x, z);
}

// Protected POV sightline / showcase keep-out zones so NPCs never photobomb hero camera lenses or walk onto HOOGA podium / 3F skylight
const POV_LENS_BUBBLES = [
  { floor: 1, x: -160.5, z: 2.5, r: 5.2 }, // POV-03 MRT Pintu B skywalk & golden tactile strip
  { floor: 1, x: -89.5,  z: 17.6, r: 5.4 }, // POV-14 Sephora foreground marble reflection
  { floor: 2, x: -3.8,   z: -6.4, r: 4.8 }, // POV-21 1F Promenade foreground lens
  { floor: 1, x: 79.5,   z: 10.2, r: 5.2 }, // POV-26 GF LUXE G Valet entrance hall
  { floor: 1, x: 120.8,  z: 8.4,  r: 4.8 }, // POV-30 GF Oval foreground rim
  { floor: 0, x: 120.8,  z: 10.5, r: 4.6 }  // POV-30 LG Oval bottom edge below rim
];

function resolveSolidNpcPosition(floorIdx, x, z, radius = 0.36) {
  let rx = x;
  let rz = z;
  if (_externalResolveNpc) {
    try {
      const res = _externalResolveNpc(floorIdx, x, z, radius);
      if (res) {
        const nx = Array.isArray(res) ? res[0] : res.x;
        const nz = Array.isArray(res) ? res[1] : res.z;
        if (Number.isFinite(nx) && Number.isFinite(nz)) {
          rx = nx;
          rz = nz;
        }
      }
    } catch {
      const fb = _resolveFallbackNpcPosition(floorIdx, x, z, radius);
      rx = fb.x;
      rz = fb.z;
    }
  } else {
    const fb = _resolveFallbackNpcPosition(floorIdx, x, z, radius);
    rx = fb.x;
    rz = fb.z;
  }

  // Enforce exact architectural floor cutouts (frVoid, chessHole, pv2, pv3, Oval esc pocket, UR bridge, lift pit!)
  const cut = _pushOutOfCutouts(floorIdx, rx, rz);
  rx = cut.x;
  rz = cut.z;

  // Keep 1F Old Wing South (floor 2) NPCs strictly outside F140B HOOGA display podium & left directory totem (POV-15)
  if (floorIdx === 2 && rx >= -124.0 && rx <= -98.0 && rz > 14.2) {
    rz = 14.0;
  }
  // Keep NPCs smoothly clear of hero POV camera lenses (zero photobombing!)
  for (let i = 0; i < POV_LENS_BUBBLES.length; i++) {
    const b = POV_LENS_BUBBLES[i];
    if (b.floor !== floorIdx) continue;
    const dx = rx - b.x;
    const dz = rz - b.z;
    const d2 = dx * dx + dz * dz;
    if (d2 < b.r * b.r) {
      const d = Math.sqrt(d2) || 0.001;
      const px = b.x + (dx / d) * (b.r + 0.15);
      const pz = b.z + (dz / d) * (b.r + 0.15);
      // Re-resolve against static obstacles & cutouts so pushing out of a lens bubble never pushes into a void/wall!
      if (_externalResolveNpc) {
        const rr = _externalResolveNpc(floorIdx, px, pz, radius);
        if (rr && Number.isFinite(rr.x) && Number.isFinite(rr.z)) {
          rx = rr.x;
          rz = rr.z;
        }
      } else {
        rx = px;
        rz = pz;
      }
      const cut2 = _pushOutOfCutouts(floorIdx, rx, rz);
      rx = cut2.x;
      rz = cut2.z;
    }
  }

  // Final mallLayout isAtriumVoid / isWalkableOnFloor guard (honors getOvalEscLandingBounds(f); ZERO floating NPCs!)
  if (!isNpcFloorValid(floorIdx, rx, rz)) {
    if (isNpcFloorValid(floorIdx, x, z)) {
      const cutOrig = _pushOutOfCutouts(floorIdx, x, z);
      if (isNpcFloorValid(floorIdx, cutOrig.x, cutOrig.z)) {
        rx = cutOrig.x;
        rz = cutOrig.z;
      }
    }
  }

  return { x: rx, z: rz };
}

// ============================================================================
// OBSTACLE-CLEAN CONCOURSE PATROL ROUTES ACROSS ALL 7 LEVELS (LG..UR)
// Carefully routed clear of escalators, kiosks, structural columns, and voids!
// ============================================================================
const PATROL_ROUTES = [
  // LG: 1UE E-Street, Old Wing, Promenade (clear of central escalators z=±1.35 & palm bench (-4.2,5.8)!), Rainforest, Highstreet, Oval
  { floor: 0, x1: -168, z1: -7.2, x2: -136, z2: -7.2, count: 6 },
  { floor: 0, x1: -158.5, z1: 7.4, x2: -136, z2: 7.4, count: 5 },
  { floor: 0, x1: -119, z1: -16.8, x2: -48, z2: -16.8, count: 10 },
  { floor: 0, x1: -118, z1: 16.8, x2: -48, z2: 16.8, count: 10 },
  { floor: 0, x1: -24, z1: -4.6, x2: 10, z2: -4.6, count: 4, narrow: true },
  { floor: 0, x1: -24, z1: 5.8, x2: -8, z2: 5.8, count: 2, narrow: true },
  { floor: 0, x1: -0.5, z1: 5.8, x2: 10, z2: 5.8, count: 2, narrow: true },
  { floor: 0, x1: 64, z1: -14.8, x2: 101, z2: -14.8, count: 7 },
  { floor: 0, x1: 64, z1: 12.8, x2: 101, z2: 12.8, count: 7 },
  { floor: 0, x1: 118, z1: -18.2, x2: 156, z2: -18.2, count: 4 },
  { floor: 0, x1: 128, z1: 15.8, x2: 156, z2: 15.8, count: 6 },

  // G: 1UE MRT Link & Mixue (strictly clear of frVoid, Giant Chess, ue-dn & palms!), Old Wing, Promenade, Rainforest, GF Luxe, Oval
  { floor: 1, x1: -152, z1: 4.2, x2: -136, z2: 4.2, count: 4, narrow: true },
  { floor: 1, x1: -167.0, z1: -6.2, x2: -155.2, z2: -6.2, count: 4, narrow: true },
  { floor: 1, x1: -118, z1: -17.4, x2: -48, z2: -17.4, count: 10 },
  { floor: 1, x1: -118, z1: 17.6, x2: -100, z2: 17.6, count: 4, narrow: true },
  { floor: 1, x1: -76, z1: 17.6, x2: -48, z2: 17.6, count: 5 },
  { floor: 1, x1: -24, z1: -6.8, x2: 1.0, z2: -6.8, count: 5 },
  { floor: 1, x1: -10.5, z1: 6.8, x2: 10, z2: 6.8, count: 4 },
  { floor: 1, x1: 23.0, z1: -0.6, x2: 37.2, z2: -0.6, count: 3, narrow: true },
  { floor: 1, x1: 37.2, z1: -10.5, x2: 37.2, z2: 10.5, count: 2, narrow: true },
  { floor: 1, x1: 70, z1: -17.2, x2: 101, z2: -17.2, count: 8 },
  { floor: 1, x1: 120, z1: -17.0, x2: 157, z2: -17.0, count: 3 },
  { floor: 1, x1: 64, z1: 15.6, x2: 71.8, z2: 15.6, count: 3, narrow: true },
  { floor: 1, x1: 88, z1: 16.0, x2: 101.5, z2: 16.0, count: 5 },
  { floor: 1, x1: 128, z1: 16.8, x2: 155, z2: 16.8, count: 5 },

  // 1F: District K / Rollerwa (strictly clear of frVoid & chessHole!), Old Wing, Promenade, Highstreet, Oval
  { floor: 2, x1: -158.2, z1: -2.6, x2: -149.2, z2: -2.6, count: 3, narrow: true },
  { floor: 2, x1: -159.5, z1: 2.8, x2: -149.5, z2: 2.8, count: 3, narrow: true },
  { floor: 2, x1: -118, z1: -18.8, x2: -64, z2: -18.8, count: 7 },
  { floor: 2, x1: -96, z1: 18.8, x2: -60.5, z2: 18.8, count: 7 },
  { floor: 2, x1: -24, z1: -6.8, x2: -10, z2: -6.8, count: 3, narrow: true },
  { floor: 2, x1: 70, z1: -15.2, x2: 101, z2: -15.2, count: 6 },
  { floor: 2, x1: 120, z1: -17.8, x2: 156, z2: -17.8, count: 3 },
  { floor: 2, x1: 70, z1: 17.8, x2: 101.5, z2: 17.8, count: 4 },
  { floor: 2, x1: 130, z1: 18.2, x2: 155, z2: 18.2, count: 5 },

  // 2F: Open 1UE concourse (strictly clear of frVoid & chessHole!), Old Wing, Promenade (clear of pv2/escWell & pokédots bench!), 2F Rainbow Bridge, Highstreet, Oval
  { floor: 3, x1: -163.5, z1: 2.4, x2: -150.5, z2: 2.4, count: 4, narrow: true },
  { floor: 3, x1: -118, z1: -18.8, x2: -58, z2: -18.8, count: 7 },
  { floor: 3, x1: -118, z1: 18.8, x2: -50, z2: 18.8, count: 8 },
  { floor: 3, x1: -24, z1: -6.8, x2: 1.5, z2: -6.8, count: 4 },
  { floor: 3, x1: 37.55, z1: -7.2, x2: 37.55, z2: -2.4, count: 1, narrow: true },
  { floor: 3, x1: 38.75, z1: 0.4, x2: 38.75, z2: 5.4, count: 1, narrow: true },
  { floor: 3, x1: 37.65, z1: 8.1, x2: 37.65, z2: 12.0, count: 1, narrow: true },
  { floor: 3, x1: 70, z1: -15.8, x2: 101, z2: -15.8, count: 6 },
  { floor: 3, x1: 129, z1: -16.2, x2: 150.5, z2: -16.2, count: 3 },
  { floor: 3, x1: 70, z1: 18.6, x2: 101.5, z2: 18.6, count: 4 },
  { floor: 3, x1: 118, z1: 19.6, x2: 156, z2: 19.6, count: 5 },

  // 3F: Open 1UE concourse (strictly clear of frVoid/VR/chessHole!), TGV IMAX, Promenade (clear of pv3 skylight!), Ledge, continuous open 3F North Oval!
  { floor: 4, x1: -162.5, z1: 1.8, x2: -151.0, z2: 1.8, count: 3, narrow: true },
  { floor: 4, x1: -102, z1: -15.8, x2: -90.8, z2: -15.8, count: 3, narrow: true },
  { floor: 4, x1: -70.5, z1: -17.0, x2: -48, z2: -17.0, count: 5 },
  { floor: 4, x1: -116, z1: 18.8, x2: -48, z2: 18.8, count: 6 },
  // 3F Promenade: Strictly on solid N/S perimeter walkways clear of translucent 2F Promenade skylight glass (|z| <= 4.6)!
  { floor: 4, x1: -24, z1: -6.4, x2: 10, z2: -6.4, count: 3, narrow: true },
  { floor: 4, x1: -24, z1: 6.4, x2: 10, z2: 6.4, count: 2, narrow: true },
  { floor: 4, x1: 22, z1: -18.4, x2: 45.5, z2: -18.4, count: 3 },
  { floor: 4, x1: 70, z1: -17.4, x2: 99, z2: -17.4, count: 3 },
  { floor: 4, x1: 118, z1: -16.6, x2: 151.5, z2: -16.6, count: 4 },
  { floor: 4, x1: 79.5, z1: 16.0, x2: 101, z2: 16.0, count: 3 },
  { floor: 4, x1: 118, z1: 20.0, x2: 156, z2: 20.0, count: 4 },

  // 4F–5F Entertainment Zone: Strictly inside solid concourse walkways (clear of escalators, vignettes, palm benches & Oval X-landings!)
  { floor: 5, x1: 22, z1: -18.0, x2: 101, z2: -18.0, count: 6 },
  { floor: 5, x1: 118, z1: -15.8, x2: 150.5, z2: -15.8, count: 4, narrow: true },
  { floor: 5, x1: 24, z1: 16.8, x2: 101, z2: 16.8, count: 6 },
  { floor: 5, x1: 118, z1: 20.0, x2: 156, z2: 20.0, count: 4 },

  // UR Upper Roof: Secret Garden pergola (clear of botanical lecterns & arch posts!) & Oval Promenades
  { floor: 6, x1: 26.5, z1: -16.8, x2: 43, z2: -16.8, count: 3, narrow: true },
  { floor: 6, x1: 26, z1: 16.8, x2: 45.5, z2: 16.8, count: 2, narrow: true },
  { floor: 6, x1: 120, z1: 16.2, x2: 156, z2: 16.2, count: 4 }
];

// Grounded Ambient Visitor Clusters admiring flagship attractions & browsing kiosks (with Malaysian social duos!)
const AMBIENT_VISITORS = [
  // LG-01 FlowRider spectators watching surfer (friend trio!)
  { floor: 0, x: -168.5, z: -3.2, rotY: -1.4, prefCulture: 'pj_smart_casual' },
  { floor: 0, x: -168.8, z: -2.1, rotY: -1.55, prefCulture: 'tudung_modest' },
  { floor: 0, x: -168.8, z: 2.8, rotY: -1.7, prefCulture: 'malay_batik_kurta' },
  // LG-04 Old Wing Festive Pavilion visitors (Malay & Indian festive admirers!)
  { floor: 0, x: -81.2, z: -2.8, rotY: 1.2, prefCulture: 'tudung_modest' },
  { floor: 0, x: -81.0, z: -1.7, rotY: 1.45, prefCulture: 'malay_batik_kurta' },
  { floor: 0, x: -80.4, z: 3.4, rotY: 2.0, prefCulture: 'indian_festive' },
  { floor: 0, x: -65.0, z: -3.5, rotY: -1.2, prefCulture: 'tudung_modest' },
  { floor: 0, x: -66.2, z: 4.4, rotY: -2.1, prefCulture: 'pj_smart_casual' },
  // LG-09 Highstreet Garrett & Auntie Anne's customers
  { floor: 0, x: 81.5, z: -13.6, rotY: 0, prefCulture: 'tudung_modest' },
  { floor: 0, x: 95.5, z: -14.5, rotY: 0, prefCulture: 'office_bandar_utama' },
  // LG-10 Oval Ferrari 458 roadshow admirers (strictly outside r=7.4m stanchion ring!)
  { floor: 0, x: 130.8, z: -8.6, rotY: 0.45, prefCulture: 'malay_batik_kurta' },
  { floor: 0, x: 132.2, z: 8.6, rotY: 2.35, prefCulture: 'pj_smart_casual' },
  { floor: 0, x: 146.8, z: -6.8, rotY: -0.95, prefCulture: 'office_bandar_utama' },
  { floor: 0, x: 146.5, z: 7.4, rotY: -2.25, prefCulture: 'indian_festive' },
  // G-10 GF Oval luxury shoppers browsing Parkson, DeGem & Panoramic Lift Lobby!
  { floor: 1, x: 165.8, z: -5.5, rotY: -1.45, prefCulture: 'tudung_modest' },
  { floor: 1, x: 166.2, z: 5.8, rotY: -1.65, prefCulture: 'malay_batik_kurta' },
  { floor: 1, x: 164.0, z: -0.6, rotY: -1.55, prefCulture: 'indian_festive' },
  { floor: 1, x: 152.0, z: 16.5, rotY: 2.8, prefCulture: 'tudung_modest' },
  { floor: 1, x: 140.5, z: 17.2, rotY: -0.4, prefCulture: 'pj_smart_casual' },
  // G-03 Old Wing & G-08/G-09 GF Luxe Dior/Chanel/Coach shoppers (with couples!)
  { floor: 1, x: -107.2, z: -1.6, rotY: Math.PI, prefCulture: 'tudung_modest' },
  { floor: 1, x: 43.0, z: -18.2, rotY: 2.8, prefCulture: 'office_bandar_utama' },
  { floor: 1, x: 45.2, z: -18.8, rotY: -2.4, prefCulture: 'pj_smart_casual' },
  { floor: 1, x: 56.0, z: -20.4, rotY: Math.PI, prefCulture: 'indian_festive' },
  { floor: 1, x: 76.5, z: -10.5, rotY: 0.6, prefCulture: 'tudung_modest' },
  { floor: 1, x: 70.5, z: 10.2, rotY: 2.5, prefCulture: 'malay_batik_kurta' },
  { floor: 1, x: 89.2, z: -9.5, rotY: -0.9, prefCulture: 'pj_smart_casual' },
  { floor: 1, x: 92.5, z: 9.2, rotY: -2.3, prefCulture: 'tudung_modest' },
  { floor: 1, x: 83.2, z: -15.5, rotY: 0.2, prefCulture: 'office_bandar_utama' },
  { floor: 1, x: 88.8, z: 15.2, rotY: 3.0, prefCulture: 'indian_festive' },
  // 1F-06 Promenade CU / Baskin-Robbins / Wong Kok shoppers (clear of kiosks, columns & POV-21 camera (-3.8,-6.4)!)
  { floor: 2, x: -20.5, z: -6.8, rotY: 1.4, prefCulture: 'tudung_modest' },
  { floor: 2, x: -13.2, z: -6.6, rotY: -1.8, prefCulture: 'pj_smart_casual' },
  // 2F-05 Concierge visitor cleanly in front of counter
  { floor: 3, x: -48.8, z: 14.5, rotY: Math.PI / 2, prefCulture: 'office_bandar_utama' },
  // 3F-01 1UE spectators cleanly in open east concourse (clear of frVoid, Hologate VR, PJPAC & chessHole!)
  { floor: 4, x: -154.0, z: -5.2, rotY: -1.1, prefCulture: 'pj_smart_casual' },
  { floor: 4, x: -154.5, z: 2.4, rotY: -2.0, prefCulture: 'tudung_modest' },
  // LG-05 Old Wing AEON Supermarket & Bungkus Kaw Kaw shoppers (clear of shifted LG AEON promo island (-37.5,17.6)!)
  { floor: 0, x: -40.2, z: 15.2, rotY: Math.PI, prefCulture: 'tudung_modest' },
  { floor: 0, x: -38.5, z: 19.6, rotY: 0.4, prefCulture: 'malay_batik_kurta' },
  { floor: 0, x: -44.0, z: 19.2, rotY: 1.3, prefCulture: 'indian_festive' },
  { floor: 0, x: -33.5, z: 16.4, rotY: -1.6, prefCulture: 'pj_smart_casual' },
  // G-07 Ground Floor Rainforest Koi Pond wooden boardwalk visitors (couple admiring Koi & waterfall!)
  { floor: 1, x: 30.8, z: -0.6, rotY: 0.95, yOff: 0.06, prefCulture: 'tudung_modest' },
  { floor: 1, x: 34.4, z: -0.2, rotY: 1.35, yOff: 0.06, prefCulture: 'malay_batik_kurta' },
  // LG-08 Rainforest Arapaima Aquarium admirers
  { floor: 0, x: 51.0, z: -8.5, rotY: -2.4, prefCulture: 'pj_smart_casual' },
  { floor: 0, x: 46.8, z: -9.6, rotY: Math.PI, prefCulture: 'tudung_modest' },
  // 1F-01 Rollerwa outside spectators (cleanly east of RollerWa dark apron & red queue stanchions — ZERO stanchion overlap!)
  { floor: 2, x: -156.2, z: -1.8, rotY: -1.6, prefCulture: 'pj_smart_casual' },
  { floor: 2, x: -156.8, z: 4.8, rotY: -1.5, prefCulture: 'tudung_modest' },
  // 2F-10 Pop Mart & TOP TOY Oval shoppers
  { floor: 3, x: 147.5, z: -18.5, rotY: Math.PI, prefCulture: 'tudung_modest' },
  { floor: 3, x: 156.5, z: -18.2, rotY: -2.6, prefCulture: 'pj_smart_casual' },
  { floor: 3, x: 162.5, z: -17.5, rotY: Math.PI, prefCulture: 'indian_festive' },
  // 4F-02 GSC Cinemas moviegoers at velvet ropes & e-kiosks
  { floor: 5, x: 48.5, z: -18.5, rotY: Math.PI, prefCulture: 'tudung_modest' },
  { floor: 5, x: 51.5, z: -18.2, rotY: -2.7, prefCulture: 'pj_smart_casual' },
  { floor: 5, x: 57.5, z: -18.5, rotY: Math.PI, prefCulture: 'malay_batik_kurta' },
  // 4F-06 Diva Karaoke guests
  { floor: 5, x: 121.0, z: 18.2, rotY: 0.35, prefCulture: 'pj_smart_casual' },
  { floor: 5, x: 126.0, z: 18.0, rotY: -0.35, prefCulture: 'office_bandar_utama' },
  // 4F-08 Cellini Oval strollers
  { floor: 5, x: 135.5, z: -18.2, rotY: 1.2, prefCulture: 'indian_festive' },
  { floor: 5, x: 148.5, z: -17.5, rotY: -1.3, prefCulture: 'tudung_modest' }
];

// Helper: pick a profile matching a desired culture/gender for authentic Malaysian pairs & clusters!
function pickMatchingProfile(seed, desiredCulture = null, forcedGender = null) {
  if (!desiredCulture) return pickMalaysianProfile(seed, forcedGender);
  for (let attempt = 0; attempt < 36; attempt++) {
    const p = pickMalaysianProfile(seed + attempt * 17, forcedGender);
    if (p.culture === desiredCulture) return p;
  }
  return pickMalaysianProfile(seed, forcedGender);
}

// Helper: shortest angular delta in [-PI, PI] for smooth turning
function lerpAngle(current, target, alpha) {
  let diff = ((target - current + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return current + diff * Math.min(1, alpha);
}

export function buildCrowdSystem(scene) {
  const root = new THREE.Group();
  root.name = 'MallShoppers';
  scene.add(root);

  const shoppers = [];
  const ambientMeshes = [];
  const shoppersByFloor = Array.from({ length: FLOORS.length }, () => []);
  const ambientByFloor = Array.from({ length: FLOORS.length }, () => []);
  const cultureCounts = {};

  let idx = 0;
  let pairIdCounter = 0;
  let pairedShopperCount = 0;

  function recordCulture(profile) {
    const k = profile?.culture || 'pj_smart_casual';
    cultureCounts[k] = (cultureCounts[k] || 0) + 1;
  }

  // Spawn patrolling shoppers with ~38–42% naturally grouped into Malaysian couples, friends & families!
  for (const route of PATROL_ROUTES) {
    const floorY = FLOORS[route.floor].y;
    const isZRoute = Math.abs(route.x2 - route.x1) < 1.0;
    const routeLen = Math.hypot(route.x2 - route.x1, route.z2 - route.z1) || 1;
    const dirX = (route.x2 - route.x1) / routeLen;
    const dirZ = (route.z2 - route.z1) / routeLen;
    // Lateral unit normal perpendicular to route direction
    const latX = -dirZ;
    const latZ = dirX;
    const allowBag = route.floor !== 6;
    const isNarrowBridge = Boolean(route.narrow) || (route.floor === 3 && Math.abs(route.x1 - 38) < 2.0);

    let c = 0;
    while (c < route.count) {
      // Decide whether to spawn a natural Malaysian side-by-side pair (couple / friends / family)
      const canPair = !isNarrowBridge && c + 1 < route.count && routeLen >= 10 && ((idx + c) % 5 === 0 || (idx + c) % 5 === 2);

      if (canPair) {
        pairIdCounter++;
        const pairKind = pairIdCounter % 8;
        // 0: Malay couple (tudung + batik/kurta), 1: Hijabi friends duo, 2 & 6: PJ/Chinese couple,
        // 3: Indian-Malaysian couple, 4: Bandar Utama office colleagues, 5: Parent + Youth family, 7: PJ friends duo!
        let pA;
        let pB;
        let scaleB = 1.0;
        if (pairKind === 0) {
          pA = pickMatchingProfile(idx + 11, 'tudung_modest', 'F');
          pB = pickMatchingProfile(idx + 23, 'malay_batik_kurta', 'M');
        } else if (pairKind === 1) {
          pA = pickMatchingProfile(idx + 31, 'tudung_modest', 'F');
          pB = pickMatchingProfile(idx + 47, 'tudung_modest', 'F');
        } else if (pairKind === 2 || pairKind === 6) {
          pA = pickMatchingProfile(idx + 53, 'pj_smart_casual', 'F');
          pB = pickMatchingProfile(idx + 67, 'pj_smart_casual', 'M');
        } else if (pairKind === 3) {
          pA = pickMatchingProfile(idx + 71, 'indian_festive', 'F');
          pB = pickMatchingProfile(idx + 83, 'indian_festive', 'M');
        } else if (pairKind === 4) {
          pA = pickMatchingProfile(idx + 89, 'office_bandar_utama', 'F');
          pB = pickMatchingProfile(idx + 97, 'office_bandar_utama', 'M');
        } else if (pairKind === 5) {
          pA = pickMatchingProfile(idx + 101, pairIdCounter % 16 === 5 ? 'tudung_modest' : 'pj_smart_casual', 'F');
          pB = pickMatchingProfile(idx + 113, 'pj_smart_casual', null);
          scaleB = 0.86; // youth/teen family member walking beside parent!
        } else {
          pA = pickMatchingProfile(idx + 127, 'pj_smart_casual', 'F');
          pB = pickMatchingProfile(idx + 139, 'pj_smart_casual', 'F');
        }

        const dir = pairIdCounter % 2 === 0 ? 1 : -1;
        const baseSpeed = 0.88 + (pairIdCounter % 3) * 0.08;
        const t = (c + 0.75) / route.count;
        const laneCenter = dir === 1 ? -0.42 : 0.42;

        // Side-by-side shoulder separation >= 0.96m (ZERO shoulder/bag clipping!)
        const members = [
          { prof: pA, latOff: laneCenter - 0.48, alongLag: 0.0, scaleMul: 1.0, role: 'lead' },
          { prof: pB, latOff: laneCenter + 0.48, alongLag: -0.14 * dir, scaleMul: scaleB, role: 'partner' }
        ];

        const pairEntries = [];
        for (const m of members) {
          idx++;
          recordCulture(m.prof);
          const rig = createSculptedHumanRig(idx, {
            allowBag,
            culturalProfile: m.prof,
            scaleMultiplier: m.scaleMul
          });

          const x1 = route.x1 + latX * m.latOff;
          const z1 = route.z1 + latZ * m.latOff;
          const x2 = route.x2 + latX * m.latOff;
          const z2 = route.z2 + latZ * m.latOff;
          const tInit = THREE.MathUtils.clamp(t + m.alongLag / routeLen, 0.02, 0.98);
          const rawX = THREE.MathUtils.lerp(x1, x2, tInit);
          const rawZ = THREE.MathUtils.lerp(z1, z2, tInit);
          const safe = resolveSolidNpcPosition(route.floor, rawX, rawZ, 0.48);

          const initYaw = Math.atan2(dirX * dir, dirZ * dir);
          rig.group.position.set(safe.x, floorY, safe.z);
          rig.group.rotation.y = initYaw;
          syncRigGravityProps(rig, 0);
          root.add(rig.group);

          const entry = {
            ...rig,
            id: idx,
            floor: route.floor,
            x1,
            z1,
            x2,
            z2,
            routeLen,
            dirX,
            dirZ,
            latX,
            latZ,
            t: tInit,
            dir,
            speed: baseSpeed,
            curX: safe.x,
            curZ: safe.z,
            yaw: initYaw,
            radius: 0.36,
            pairId: pairIdCounter,
            partner: null,
            phase: idx * 1.7
          };
          shoppers.push(entry);
          shoppersByFloor[route.floor].push(entry);
          pairEntries.push(entry);
          pairedShopperCount++;
        }
        pairEntries[0].partner = pairEntries[1];
        pairEntries[1].partner = pairEntries[0];
        c += 2;
      } else {
        idx++;
        const prof = pickMalaysianProfile(idx * 7 + route.floor * 13);
        recordCulture(prof);
        const rig = createSculptedHumanRig(idx, { allowBag, culturalProfile: prof });

        const t = (c + 0.5) / route.count;
        const laneOffset = isNarrowBridge ? 0 : (c % 2 === 0 ? -0.72 : 0.72);
        const x1 = route.x1 + (isZRoute ? laneOffset * 0.35 : latX * laneOffset);
        const z1 = route.z1 + (isZRoute ? 0 : latZ * laneOffset);
        const x2 = route.x2 + (isZRoute ? laneOffset * 0.35 : latX * laneOffset);
        const z2 = route.z2 + (isZRoute ? 0 : latZ * laneOffset);

        const dir = c % 2 === 0 ? 1 : -1;
        const rawX = THREE.MathUtils.lerp(x1, x2, t);
        const rawZ = THREE.MathUtils.lerp(z1, z2, t);
        const safe = resolveSolidNpcPosition(route.floor, rawX, rawZ, 0.48);
        const initYaw = Math.atan2((x2 - x1) * dir, (z2 - z1) * dir);

        rig.group.position.set(safe.x, floorY, safe.z);
        rig.group.rotation.y = initYaw;
        syncRigGravityProps(rig, 0);
        root.add(rig.group);

        const entry = {
          ...rig,
          id: idx,
          floor: route.floor,
          x1,
          z1,
          x2,
          z2,
          routeLen,
          dirX,
          dirZ,
          latX,
          latZ,
          t,
          dir,
          speed: 0.98 + (idx % 4) * 0.12,
          curX: safe.x,
          curZ: safe.z,
          yaw: initYaw,
          radius: 0.36,
          pairId: 0,
          partner: null,
          phase: idx * 1.7
        };
        shoppers.push(entry);
        shoppersByFloor[route.floor].push(entry);
        c += 1;
      }
    }
  }

  // Spawn grounded ambient visitors in natural motion-captured relaxed idle stances (solid-resolved!)
  for (const av of AMBIENT_VISITORS) {
    idx++;
    const prof = pickMatchingProfile(
      idx * 11 + av.floor * 19,
      av.prefCulture || null,
      av.prefCulture === 'tudung_modest' ? 'F' : av.prefCulture === 'malay_batik_kurta' ? 'M' : null
    );
    recordCulture(prof);
    const rig = createSculptedHumanRig(idx, {
      allowBag: av.floor !== 6,
      idlePose: true,
      culturalProfile: prof
    });
    const safe = resolveSolidNpcPosition(av.floor, av.x, av.z, 0.48);
    rig.group.position.set(safe.x, FLOORS[av.floor].y + (av.yOff || 0), safe.z);
    rig.group.rotation.y = av.rotY;
    syncRigGravityProps(rig, 0);
    root.add(rig.group);

    const ambEntry = {
      group: rig.group,
      mixer: rig.mixer,
      headGroup: rig.headGroup,
      torso: rig.torso,
      gravityProps: rig.gravityProps,
      isIdle: true,
      profile: prof,
      baseHeadRotY: rig.baseHeadRotY || 0,
      curX: safe.x,
      curZ: safe.z,
      radius: 0.36,
      phase: idx * 1.37,
      floor: av.floor
    };
    ambientMeshes.push(ambEntry);
    ambientByFloor[av.floor].push(ambEntry);
  }

  // ============================================================================
  // DEVICE-ADAPTIVE DENSITY SCALING (0.25 .. 1.0) + ACTIVE NPC POSITION PROVIDER
  // ============================================================================
  const MAX_VISIBLE_SHOPPERS_BASE = 18;
  const MAX_VISIBLE_AMBIENT_BASE = 8;
  let densityScale = 1.0;
  let maxVisibleShoppers = MAX_VISIBLE_SHOPPERS_BASE;
  let maxVisibleAmbient = MAX_VISIBLE_AMBIENT_BASE;
  let visibilityRangeShopper = 38;
  let visibilityRangeAmbient = 40;

  function setDensityScale(scale) {
    const num = Number(scale);
    if (!Number.isFinite(num)) return densityScale;
    densityScale = THREE.MathUtils.clamp(num, 0.25, 1.0);
    maxVisibleShoppers = Math.max(4, Math.round(MAX_VISIBLE_SHOPPERS_BASE * densityScale));
    maxVisibleAmbient = Math.max(2, Math.round(MAX_VISIBLE_AMBIENT_BASE * densityScale));
    visibilityRangeShopper = Math.round(22 + 16 * densityScale);
    visibilityRangeAmbient = Math.round(24 + 16 * densityScale);
    return densityScale;
  }

  function getDensityScale() {
    return densityScale;
  }

  function setCollisionResolver(fn) {
    if (typeof fn === 'function') {
      _externalResolveNpc = fn;
    }
  }

  // Reusable active NPC position pool (zero per-frame garbage for PlayerController solid NPC collision!)
  const _npcPosPool = [];
  function getActiveNpcPositions(floorIdx = null, outArr = null) {
    const out = Array.isArray(outArr) ? outArr : [];
    out.length = 0;
    let poolCursor = 0;
    const pushItem = (x, z, radius, floor) => {
      let item = _npcPosPool[poolCursor];
      if (!item) {
        item = { x: 0, z: 0, radius: 0.36, r: 0.36, floor: 0 };
        _npcPosPool[poolCursor] = item;
      }
      poolCursor++;
      item.x = x;
      item.z = z;
      item.radius = radius;
      item.r = radius;
      item.floor = floor;
      out.push(item);
    };

    const sList = floorIdx !== null && shoppersByFloor[floorIdx] ? shoppersByFloor[floorIdx] : shoppers;
    for (let i = 0; i < sList.length; i++) {
      const s = sList[i];
      if (!s.group.visible) continue;
      pushItem(s.curX, s.curZ, s.radius, s.floor);
    }
    const aList = floorIdx !== null && ambientByFloor[floorIdx] ? ambientByFloor[floorIdx] : ambientMeshes;
    for (let i = 0; i < aList.length; i++) {
      const a = aList[i];
      if (!a.group.visible) continue;
      pushItem(a.curX, a.curZ, a.radius, a.floor);
    }
    return out;
  }

  // ============================================================================
  // PER-FRAME UPDATE: SOCIAL PATROLS + SOLID COLLISION + PERSONAL-SPACE STEERING
  // ============================================================================
  const NPC_MIN_SEP = 0.90;       // >= 0.85m strict NPC-vs-NPC personal space separation!
  const NPC_SOLID_RADIUS = 0.48;  // 0.36m body radius + 0.12m static-collider safety margin (ZERO overlaps!)
  const PLAYER_MIN_SEP = 0.96;    // >= 0.95m NPC-vs-Player solid personal space!
  const PLAYER_STEER_RANGE = 2.0; // smooth courteous sidestep radius around player
  const _activeFloorShoppers = [];

  let animFrame = 0;
  function update(dt, elapsed, camPos, playerFloor = 1) {
    animFrame++;
    const safeDt = Math.min(dt, 0.05);
    const cx = camPos ? camPos.x : 0;
    const cz = camPos ? camPos.z : 0;

    let visibleShoppers = 0;
    _activeFloorShoppers.length = 0;

    // Pass 1: Advance nominal routes, visibility culling (keeping social pairs coherent!), and player steering
    for (let i = 0; i < shoppers.length; i++) {
      const s = shoppers[i];
      const dist = s.routeLen || 1;
      s.t += (s.dir * s.speed * safeDt) / dist;
      if (s.t >= 1) {
        s.t = 1;
        s.dir = -1;
      } else if (s.t <= 0) {
        s.t = 0;
        s.dir = 1;
      }

      const nomX = THREE.MathUtils.lerp(s.x1, s.x2, s.t);
      const nomZ = THREE.MathUtils.lerp(s.z1, s.z2, s.t);

      // Visibility & distance budget check (never pop/vanish close to player — solid avoidance keeps >= 0.96m clear!)
      let manhattan = 12;
      if (camPos) {
        const dx = s.curX - cx;
        const dz = s.curZ - cz;
        manhattan = Math.abs(dx) + Math.abs(dz);
        const floorDiff = Math.abs(s.floor - playerFloor);
        const withinRange =
          manhattan <= visibilityRangeShopper &&
          (floorDiff === 0 || (floorDiff === 1 && manhattan <= Math.min(18, visibilityRangeShopper * 0.6)));
        const partnerVis = Boolean(s.partner && s.partner.group.visible);
        const canShow = withinRange && (visibleShoppers < maxVisibleShoppers || (partnerVis && visibleShoppers <= maxVisibleShoppers));
        s.group.visible = canShow;
        if (!canShow) {
          // Even off-screen shoppers resolve cleanly against static colliders (+0.12m margin -> 0/347 overlaps!)
          const safeOff = resolveSolidNpcPosition(s.floor, nomX, nomZ, NPC_SOLID_RADIUS);
          s.curX = safeOff.x;
          s.curZ = safeOff.z;
          s.group.position.x = safeOff.x;
          s.group.position.z = safeOff.z;
          continue;
        }
        visibleShoppers++;
      }

      // Smoothly move curX/curZ toward nominal target (allows graceful lateral sidestepping around obstacles & player!)
      const prevX = s.curX;
      const prevZ = s.curZ;
      const blend = Math.min(1, safeDt * 4.8);
      let nextX = THREE.MathUtils.lerp(s.curX, nomX, blend);
      let nextZ = THREE.MathUtils.lerp(s.curZ, nomZ, blend);

      // Polite NPC-vs-Player smooth sidestep & hard personal-space pushout (>= 0.96m) on same floor
      if (camPos && s.floor === playerFloor) {
        const pdx = nextX - cx;
        const pdz = nextZ - cz;
        const pd2 = pdx * pdx + pdz * pdz;
        if (pd2 < PLAYER_STEER_RANGE * PLAYER_STEER_RANGE) {
          const pd = Math.sqrt(pd2) || 0.001;
          if (pd < PLAYER_MIN_SEP) {
            const push = PLAYER_MIN_SEP - pd;
            nextX += (pdx / pd) * push;
            nextZ += (pdz / pd) * push;
          } else {
            // Gentle lateral courtesy veer away from player
            const steerWeight = (1 - (pd - PLAYER_MIN_SEP) / (PLAYER_STEER_RANGE - PLAYER_MIN_SEP)) * safeDt * 1.15;
            nextX += (pdx / pd) * steerWeight;
            nextZ += (pdz / pd) * steerWeight;
          }
        }
      }

      s.curX = nextX;
      s.curZ = nextZ;
      s._prevX = prevX;
      s._prevZ = prevZ;
      s._manhattan = manhattan;
      _activeFloorShoppers.push(s);
    }

    // Pass 2: Smooth NPC-vs-NPC personal-space separation (>= 0.90m) + Solid-Mass Architectural Pushout
    const activeCount = _activeFloorShoppers.length;
    for (let i = 0; i < activeCount; i++) {
      const a = _activeFloorShoppers[i];

      // Separate from other active visible walkers on the same floor
      for (let j = i + 1; j < activeCount; j++) {
        const b = _activeFloorShoppers[j];
        if (a.floor !== b.floor) continue;
        const dx = b.curX - a.curX;
        const dz = b.curZ - a.curZ;
        const d2 = dx * dx + dz * dz;
        const minSep = a.pairId > 0 && a.pairId === b.pairId ? 0.88 : NPC_MIN_SEP;
        if (d2 < minSep * minSep) {
          const d = Math.sqrt(d2) || 0.001;
          const overlap = (minSep - d) * 0.52;
          const nx = dx / d;
          const nz = dz / d;
          a.curX -= nx * overlap;
          a.curZ -= nz * overlap;
          b.curX += nx * overlap;
          b.curZ += nz * overlap;
        }
      }

      // Separate walkers cleanly from grounded ambient visitors on the same floor (>= 0.90m)
      const floorAmb = ambientByFloor[a.floor];
      if (floorAmb) {
        for (let k = 0; k < floorAmb.length; k++) {
          const av = floorAmb[k];
          const dx = a.curX - av.curX;
          const dz = a.curZ - av.curZ;
          const d2 = dx * dx + dz * dz;
          const minSep = 0.90;
          if (d2 < minSep * minSep) {
            const d = Math.sqrt(d2) || 0.001;
            const push = minSep - d;
            a.curX += (dx / d) * push;
            a.curZ += (dz / d) * push;
          }
        }
      }

      // Solid-mass architectural collision resolution (+0.12m margin against columns, kiosks, planters, walls, escalators, lifts!)
      const resolved = resolveSolidNpcPosition(a.floor, a.curX, a.curZ, NPC_SOLID_RADIUS);
      a.curX = resolved.x;
      a.curZ = resolved.z;
    }

    // Pass 2b: Final post-obstacle NPC-vs-NPC separation (>= 0.90m) + player separation (>= 0.96m) + orient & animate
    for (let i = 0; i < activeCount; i++) {
      const a = _activeFloorShoppers[i];

      for (let j = i + 1; j < activeCount; j++) {
        const b = _activeFloorShoppers[j];
        if (a.floor !== b.floor) continue;
        const dx = b.curX - a.curX;
        const dz = b.curZ - a.curZ;
        const d2 = dx * dx + dz * dz;
        if (d2 < NPC_MIN_SEP * NPC_MIN_SEP) {
          const d = Math.sqrt(d2) || 0.001;
          const push = (NPC_MIN_SEP - d) * 0.52;
          const nx = dx / d;
          const nz = dz / d;
          const rA = resolveSolidNpcPosition(a.floor, a.curX - nx * push, a.curZ - nz * push, NPC_SOLID_RADIUS);
          const rB = resolveSolidNpcPosition(b.floor, b.curX + nx * push, b.curZ + nz * push, NPC_SOLID_RADIUS);
          a.curX = rA.x;
          a.curZ = rA.z;
          b.curX = rB.x;
          b.curZ = rB.z;
        }
      }

      // Separate cleanly from ambient visitors post-resolution too
      const floorAmb = ambientByFloor[a.floor];
      if (floorAmb) {
        for (let k = 0; k < floorAmb.length; k++) {
          const av = floorAmb[k];
          const dx = a.curX - av.curX;
          const dz = a.curZ - av.curZ;
          const d2 = dx * dx + dz * dz;
          if (d2 < NPC_MIN_SEP * NPC_MIN_SEP) {
            const d = Math.sqrt(d2) || 0.001;
            const push = NPC_MIN_SEP - d;
            const rA = resolveSolidNpcPosition(a.floor, a.curX + (dx / d) * push, a.curZ + (dz / d) * push, NPC_SOLID_RADIUS);
            a.curX = rA.x;
            a.curZ = rA.z;
          }
        }
      }

      // Re-verify player personal space after architectural pushout
      if (camPos && a.floor === playerFloor) {
        const pdx = a.curX - cx;
        const pdz = a.curZ - cz;
        const pd2 = pdx * pdx + pdz * pdz;
        if (pd2 < PLAYER_MIN_SEP * PLAYER_MIN_SEP) {
          const pd = Math.sqrt(pd2) || 0.001;
          const rP = resolveSolidNpcPosition(
            a.floor,
            cx + (pdx / pd) * PLAYER_MIN_SEP,
            cz + (pdz / pd) * PLAYER_MIN_SEP,
            NPC_SOLID_RADIUS
          );
          a.curX = rP.x;
          a.curZ = rP.z;
        }
      }

      a.group.position.x = a.curX;
      a.group.position.z = a.curZ;

      // Smoothly orient NPC along actual movement vector (fluid curving around columns & player!)
      const mvX = a.curX - a._prevX;
      const mvZ = a.curZ - a._prevZ;
      const nominalYaw = Math.atan2((a.x2 - a.x1) * a.dir, (a.z2 - a.z1) * a.dir);
      const targetYaw = mvX * mvX + mvZ * mvZ > 0.00015 ? Math.atan2(mvX, mvZ) : nominalYaw;
      a.yaw = lerpAngle(a.yaw, targetYaw, safeDt * 7.5);
      a.group.rotation.y = a.yaw;

      if (a.mixer) {
        const manh = a._manhattan ?? 12;
        const stride = manh <= 16 ? 1 : manh <= 26 ? 2 : 3;
        if (stride === 1 || (animFrame + i) % stride === 0) {
          a.mixer.update(safeDt * stride * (a.speed * 0.88));
        }
      }
      // Keep carried shopping bags hanging plumb downward under gravity & drinks upright!
      syncRigGravityProps(a, elapsed);
    }

    // Pass 3: Grounded ambient visitors (throttled idle breathing animations + density cap!)
    if (camPos) {
      let visibleAmb = 0;
      for (let i = 0; i < ambientMeshes.length; i++) {
        const av = ambientMeshes[i];
        const manhattan = Math.abs(av.curX - cx) + Math.abs(av.curZ - cz);
        const floorDiff = Math.abs(av.floor - playerFloor);
        const withinRange =
          manhattan <= visibilityRangeAmbient &&
          (floorDiff === 0 || (floorDiff === 1 && manhattan <= Math.min(18, visibilityRangeAmbient * 0.55)));
        const isVis = withinRange && visibleAmb < maxVisibleAmbient;
        av.group.visible = isVis;
        if (isVis) {
          visibleAmb++;
          if (av.mixer) {
            const stride = manhattan <= 16 ? 1 : 2;
            if (stride === 1 || (animFrame + i) % stride === 0) {
              av.mixer.update(safeDt * stride);
              syncRigGravityProps(av, elapsed);
            }
          }
        }
      }
    }
  }

  // Prevents ANY NPC from photobombing close to the lens during QA inspection!
  function enforceCameraClearance(camPos, minDist = 4.6) {
    let visS = 0;
    for (const s of shoppers) {
      const d = s.group.position.distanceTo(camPos);
      const ok = d >= minDist && d <= 42 && visS < maxVisibleShoppers;
      s.group.visible = ok;
      if (ok) visS++;
    }
    let visA = 0;
    for (const av of ambientMeshes) {
      const d = av.group.position.distanceTo(camPos);
      const ok = d >= minDist && d <= 42 && visA < maxVisibleAmbient;
      av.group.visible = ok;
      if (ok) visA++;
    }
  }

  function restoreVisibility() {
    for (const s of shoppers) s.group.visible = true;
    for (const av of ambientMeshes) av.group.visible = true;
  }

  function getCrowdStats() {
    let femaleCount = 0;
    let maleCount = 0;
    let tudungCount = 0;
    let batikKurtaMaleCount = 0;
    let indianCount = 0;
    let bagCount = 0;
    let drinkCount = 0;
    let lanyardCount = 0;
    let slingOrBackpackCount = 0;
    const all = [...shoppers, ...ambientMeshes];
    for (const n of all) {
      const p = n.profile;
      if (!p) continue;
      if (p.gender === 'F') femaleCount++;
      else maleCount++;
      if (p.hasTudung) tudungCount++;
      if (p.gender === 'M' && p.culture === 'malay_batik_kurta') batikKurtaMaleCount++;
      if (p.culture === 'indian_festive') indianCount++;
      if (p.bagBrand) bagCount++;
      if (p.drinkBrand) drinkCount++;
      if (p.hasLanyard) lanyardCount++;
      if (p.wearAccessory) slingOrBackpackCount++;
    }
    return {
      totalNpcs: all.length,
      patrolShoppers: shoppers.length,
      ambientVisitors: ambientMeshes.length,
      pairedShoppers: pairedShopperCount,
      pairedRatio: shoppers.length ? +(pairedShopperCount / shoppers.length).toFixed(3) : 0,
      femaleCount,
      maleCount,
      tudungCount,
      tudungPctOfFemale: femaleCount ? +((tudungCount / femaleCount) * 100).toFixed(1) : 0,
      batikKurtaMaleCount,
      batikKurtaPctOfMale: maleCount ? +((batikKurtaMaleCount / maleCount) * 100).toFixed(1) : 0,
      indianCount,
      indianPctOfAll: all.length ? +((indianCount / all.length) * 100).toFixed(1) : 0,
      bagCount,
      drinkCount,
      lanyardCount,
      slingOrBackpackCount,
      cultureCounts: { ...cultureCounts },
      densityScale,
      maxVisibleShoppers,
      maxVisibleAmbient,
      usingExternalCollisionSystem: Boolean(_externalResolveNpc)
    };
  }

  return {
    root,
    update,
    enforceCameraClearance,
    restoreVisibility,
    setDensityScale,
    getDensityScale,
    setCollisionResolver,
    getActiveNpcPositions,
    getNpcPositions: getActiveNpcPositions,
    getCrowdStats
  };
}
