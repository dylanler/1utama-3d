// ============================================================================
// 1 UTAMA SHOPPING CENTRE 3D — UNIFIED SOLID-MASS 3D COLLISION & PHYSICS ENGINE
// Zero-phasing per-floor spatial hash grid + smooth sliding solid-body solver
// Covers all 7 floors (LG, G, 1F, 2F, 3F, 4F, UR):
//   • Structural columns (1UE, Old Wing, Promenade, Rainforest, LUXE G, Highstreet, Oval)
//   • All 43 KIOSKS (dynamically read from mallLayout + fidelity extraKiosks) + booths + concierges
//   • 46 palm planter-benches, all digital directory & chrome ad totems, lecterns, cinema foyers
//   • All iconic attractions (FlowRider, Aquarium, Ferrari, Pavilion, Chess, RollerWa, WindLab,
//     PJPAC, Rainbow Bridge, Saranghae, Hologate VR, Ledge Gallery, SKYWALKER, Camp5, Secret Garden)
//   • All 58 escalators (solid side balustrades, closed well ends, <2.1m truss headroom, open mouths)
//   • All 5 elevators (3 solid non-door shaft walls + dynamic doorDir-aware door barrier)
//   • Storefront glass frontage, perimeter walls, wing connector shoulders & all atrium voids
// ============================================================================
import * as MallLayout from '../data/mallLayout.js';

const {
  FLOORS,
  BOUNDS,
  ESCALATOR_BANKS,
  ELEVATORS,
  KIOSKS,
  getEscalatorWellsForFloor
} = MallLayout;

// Canonical single-source void accessors (delegates directly to mallLayout.js exports
// per Round-30 Phase 2 contract, with exact locked fallback during parallel landing)
function getFlowRiderVoid(f) {
  if (typeof MallLayout.getFlowRiderVoid === 'function') {
    return MallLayout.getFlowRiderVoid(f);
  }
  return f === 1 ? { xMin: -181.0, xMax: -169.8, zMin: -11.0, zMax: 6.2 } : null;
}

function getChessCourtyardVoid(f) {
  if (typeof MallLayout.getChessCourtyardVoid === 'function') {
    return MallLayout.getChessCourtyardVoid(f);
  }
  if (f === 2) return { xMin: -153.5, xMax: -135.2, zMin: 6.2, zMax: 15.2 };
  if (f === 3 || f === 4) return { xMin: -148.5, xMax: -135.2, zMin: 7.4, zMax: 15.2 };
  return null;
}

function getPromenadeVoids(f) {
  if (typeof MallLayout.getPromenadeVoids === 'function') {
    return MallLayout.getPromenadeVoids(f);
  }
  if (f === 2) return [{ xMin: 0.4, xMax: 5.8, zMin: -2.6, zMax: 2.6 }];
  if (f === 3) {
    return [
      { xMin: -16.2, xMax: -6.54, zMin: -2.25, zMax: 2.25 },
      { xMin: -3.2, xMax: 6.2, zMin: -2.9, zMax: 2.9 }
    ];
  }
  if (f === 4) return [{ xMin: -24.0, xMax: 6.5, zMin: -4.2, zMax: 4.2 }];
  return [];
}

function getHighstreetVoid(f) {
  if (typeof MallLayout.getHighstreetVoid === 'function') {
    return MallLayout.getHighstreetVoid(f);
  }
  return f === 3 || f === 4 ? { xMin: 70.0, xMax: 100.0, zMin: -6.2, zMax: 6.2 } : null;
}

function getOvalLiftBridgeBounds(f) {
  if (typeof MallLayout.getOvalLiftBridgeBounds === 'function') {
    return MallLayout.getOvalLiftBridgeBounds(f);
  }
  if (f === 6) return { xMin: 157.4, xMax: 158.7, zMin: -4.6, zMax: 4.6 };
  if (f >= 1 && f <= 5) return { xMin: 154.0, xMax: 158.7, zMin: -4.6, zMax: 4.6 };
  return null;
}

function getOvalEscLandingBounds(f) {
  if (typeof MallLayout.getOvalEscLandingBounds === 'function') {
    return MallLayout.getOvalEscLandingBounds(f);
  }
  if (f >= 1 && f <= 5) {
    return [
      { side: 'west', xMin: 129.6, xMax: 132.9, zMin: -13.4, zMax: -9.45 },
      { side: 'east', xMin: 143.1, xMax: 146.4, zMin: -13.4, zMax: -9.45 }
    ];
  }
  return null;
}

const CELL_SIZE = 4.0;
const INV_CELL = 1.0 / CELL_SIZE;
const KIOSK_OVERHANG = 0.15; // Mandatory 0.15m counter overhang margin per spec
const ESC_HEADROOM_MIN = 2.10; // Human clearance beneath ascending escalator trusses (m)
const ESC_TRUSS_DEPTH = 0.67; // Truss underside offset below tread ramp (traversalSystems.js)

// SoA Primitive Type Tags & Category Bits (Round-35 Data-Oriented TypedArray Kernel)
const PRIM_AABB = 0;
const PRIM_CYL = 1;
const PRIM_OBB = 2;
const PRIM_ELLIPSE = 3;

const CAT_NAMES = ['columns', 'kiosks', 'furniture', 'attractions', 'voids', 'walls', 'escalators', 'elevators', 'npcs'];
const CAT_ID = {
  columns: 0,
  kiosks: 1,
  furniture: 2,
  attractions: 3,
  voids: 4,
  walls: 5,
  escalators: 6,
  elevators: 7,
  npcs: 8
};
const FLAG_PROM_2F_ESC_WELL = 1;

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

// ----------------------------------------------------------------------------
// Primitive Circle-vs-Solid Penetration Pushout Kernels (Zero Heap Allocation)
// Mutates scratch state `st.x, st.z` in place; returns true if collision occurred.
// ----------------------------------------------------------------------------
function pushCircleAABB(st, minX, maxX, minZ, maxZ, r) {
  const px = st.x;
  const pz = st.z;
  const qx = clamp(px, minX, maxX);
  const qz = clamp(pz, minZ, maxZ);
  const dx = px - qx;
  const dz = pz - qz;
  const d2 = dx * dx + dz * dz;
  if (d2 >= r * r) return false;

  if (d2 > 1e-10) {
    const d = Math.sqrt(d2);
    const pen = r - d;
    st.x = px + (dx / d) * pen;
    st.z = pz + (dz / d) * pen;
    return true;
  }

  // Center is strictly inside AABB — push out along shallowest face
  const dLeft = px - minX;
  const dRight = maxX - px;
  const dTop = pz - minZ;
  const dBot = maxZ - pz;
  const m = Math.min(dLeft, dRight, dTop, dBot);
  if (m === dLeft) st.x = minX - r;
  else if (m === dRight) st.x = maxX + r;
  else if (m === dTop) st.z = minZ - r;
  else st.z = maxZ + r;
  return true;
}

function pushCircleCylinder(st, cx, cz, cr, r) {
  const dx = st.x - cx;
  const dz = st.z - cz;
  const sumR = cr + r;
  const d2 = dx * dx + dz * dz;
  if (d2 >= sumR * sumR) return false;

  if (d2 > 1e-10) {
    const d = Math.sqrt(d2);
    const pen = sumR - d;
    st.x += (dx / d) * pen;
    st.z += (dz / d) * pen;
  } else {
    st.x += sumR;
  }
  return true;
}

function pushCircleOBB(st, cx, cz, hx, hz, cos, sin, r) {
  const dx = st.x - cx;
  const dz = st.z - cz;
  const lx = dx * cos + dz * sin;
  const lz = -dx * sin + dz * cos;

  const qx = clamp(lx, -hx, hx);
  const qz = clamp(lz, -hz, hz);
  const ex = lx - qx;
  const ez = lz - qz;
  const d2 = ex * ex + ez * ez;
  if (d2 >= r * r) return false;

  let plx = 0;
  let plz = 0;
  if (d2 > 1e-10) {
    const d = Math.sqrt(d2);
    const pen = r - d;
    plx = (ex / d) * pen;
    plz = (ez / d) * pen;
  } else {
    const dL = lx + hx;
    const dR = hx - lx;
    const dT = lz + hz;
    const dB = hz - lz;
    const m = Math.min(dL, dR, dT, dB);
    if (m === dL) plx = -(dL + r);
    else if (m === dR) plx = dR + r;
    else if (m === dT) plz = -(dT + r);
    else plz = dB + r;
  }

  st.x += plx * cos - plz * sin;
  st.z += plx * sin + plz * cos;
  return true;
}

function pushCircleEllipse(st, cx, cz, rx, rz, r) {
  const ax = rx + r;
  const az = rz + r;
  const dx = st.x - cx;
  const dz = st.z - cz;
  const nx = dx / ax;
  const nz = dz / az;
  const q2 = nx * nx + nz * nz;
  if (q2 >= 1.0) return false;

  if (q2 > 1e-10) {
    const invQ = 1.0 / Math.sqrt(q2);
    st.x = cx + dx * invQ;
    st.z = cz + dz * invQ;
  } else {
    st.z = cz + az;
  }
  return true;
}

function resolvePrimitive(st, c, r) {
  if (c.type === 'aabb') {
    return pushCircleAABB(st, c.minX, c.maxX, c.minZ, c.maxZ, r);
  }
  if (c.type === 'cyl') {
    return pushCircleCylinder(st, c.x, c.z, c.r, r);
  }
  if (c.type === 'obb') {
    return pushCircleOBB(st, c.x, c.z, c.hx, c.hz, c.cos, c.sin, r);
  }
  if (c.type === 'ellipse') {
    return pushCircleEllipse(st, c.cx, c.cz, c.rx, c.rz, r);
  }
  return false;
}

// ----------------------------------------------------------------------------
// Union-of-Walkable-Regions Helpers (Zero-Seam Bridges, Boardwalks & Elliptical Voids)
// ----------------------------------------------------------------------------
// GF Koi Pond Merbau Wooden Boardwalks (exact iconicAttractions.js:839-841 planks)
// Boardwalk 1 (West -> Center): (19.2, -0.6) -> (37.6, -0.6), halfW = 1.35
// Boardwalk 2 (Center -> Waterfall): (36.2, -0.8) -> (45.2, 2.4), halfW = 1.25
// Boardwalk 3 (North <-> South): (37.2, -13.5) -> (37.2, 13.5), halfW = 1.25
const BW2_X1 = 36.2;
const BW2_Z1 = -0.8;
const BW2_X2 = 45.2;
const BW2_Z2 = 2.4;
const BW2_DX = BW2_X2 - BW2_X1;
const BW2_DZ = BW2_Z2 - BW2_Z1;
const BW2_LEN = Math.hypot(BW2_DX, BW2_DZ);
const BW2_UX = BW2_DX / BW2_LEN;
const BW2_UZ = BW2_DZ / BW2_LEN;
const BW2_NX = -BW2_UZ;
const BW2_NZ = BW2_UX;

// Pre-cached immutable bounds tables per floor (zero per-call object/array allocations in resolveEllipticalVoids!)
const OVAL_LIFT_BRIDGE_BY_FLOOR = FLOORS.map((_, f) => getOvalLiftBridgeBounds(f));
const OVAL_ESC_LANDINGS_BY_FLOOR = FLOORS.map((_, f) => getOvalEscLandingBounds(f));

function resolveEllipticalVoids(floorIdx, st, r, activeEscalator = null) {
  if (floorIdx < 1 || floorIdx > 6) return false;
  let hit = false;

  // 1. RAINFOREST ELLIPTICAL ATRIUM / GF KOI POND / 2F RAINBOW BRIDGE
  const rxRF = floorIdx <= 3 ? 17.6 : floorIdx === 4 ? 18.0 : floorIdx === 5 ? 18.75 : 19.65;
  const rzRF = floorIdx <= 3 ? 12.8 : floorIdx === 4 ? 13.1 : floorIdx === 5 ? 13.65 : 14.30;

  if (floorIdx === 1) {
    // GF: Solid concourse outside Koi Pond + 3 walkable dark-Merbau timber boardwalks!
    // Fast AABB reject + inline zero-call ellipse math (ZERO HeapNumber boxing in V8!)
    const rfx = rxRF + r;
    const rfz = rzRF + r;
    const px = st.x;
    const pz = st.z;
    if (px > 38.0 - rfx && px < 38.0 + rfx && pz > -rfz && pz < rfz) {
      const dx = px - 38.0;
      const nx = dx / rfx;
      const nz = pz / rfz;
      const q2 = nx * nx + nz * nz;
      if (q2 < 1.0) {
        let bestX, bestZ;
        if (q2 > 1e-10) {
          const invQ = 1.0 / Math.sqrt(q2);
          bestX = 38.0 + dx * invQ;
          bestZ = pz * invQ;
        } else {
          bestX = 38.0;
          bestZ = rfz;
        }
        const r0x = px - bestX;
        const r0z = pz - bestZ;
        let bestD = r0x * r0x + r0z * r0z;

        const m1 = Math.max(0.25, 1.35 - Math.min(r, 0.36));
        const b1x = clamp(px, 19.2, 37.6);
        const b1z = clamp(pz, -0.6 - m1, -0.6 + m1);
        const d1 = (px - b1x) * (px - b1x) + (pz - b1z) * (pz - b1z);
        if (d1 > 0) {
          const m2 = Math.max(0.25, 1.25 - Math.min(r, 0.36));
          const vx = px - BW2_X1;
          const vz = pz - BW2_Z1;
          const along = clamp(vx * BW2_UX + vz * BW2_UZ, 0, BW2_LEN - r * 0.5);
          const perp = clamp(vx * BW2_NX + vz * BW2_NZ, -m2, m2);
          const b2x = BW2_X1 + BW2_UX * along + BW2_NX * perp;
          const b2z = BW2_Z1 + BW2_UZ * along + BW2_NZ * perp;
          const d2 = (px - b2x) * (px - b2x) + (pz - b2z) * (pz - b2z);
          if (d2 > 0) {
            const m3 = Math.max(0.25, 1.25 - Math.min(r, 0.36));
            const b3x = clamp(px, 37.2 - m3, 37.2 + m3);
            const b3z = clamp(pz, -13.6, 13.6);
            const d3 = (px - b3x) * (px - b3x) + (pz - b3z) * (pz - b3z);
            if (d3 > 0) {
              if (d1 < bestD) { bestD = d1; bestX = b1x; bestZ = b1z; }
              if (d2 < bestD) { bestD = d2; bestX = b2x; bestZ = b2z; }
              if (d3 < bestD) { bestX = b3x; bestZ = b3z; }
              st.x = bestX;
              st.z = bestZ;
              hit = true;
            }
          }
        }
      }
    }
  } else if (floorIdx === 3) {
    // 2F: Open Rainforest atrium void + walkable Rainbow Suspension Bridge (x=38 ± flared handrail)!
    const rfx = rxRF + r;
    const rfz = rzRF + r;
    const px = st.x;
    const pz = st.z;
    if (px > 38.0 - rfx && px < 38.0 + rfx && pz > -rfz && pz < rfz) {
      const dx = px - 38.0;
      const nx = dx / rfx;
      const nz = pz / rfz;
      const q2 = nx * nx + nz * nz;
      if (q2 < 1.0) {
        let eX, eZ;
        if (q2 > 1e-10) {
          const invQ = 1.0 / Math.sqrt(q2);
          eX = 38.0 + dx * invQ;
          eZ = pz * invQ;
        } else {
          eX = 38.0;
          eZ = rfz;
        }
        const d0 = (px - eX) * (px - eX) + (pz - eZ) * (pz - eZ);
        const absZ = pz < 0 ? -pz : pz;
        const bt = Math.max(0, (absZ / 13.4 - 0.58) / 0.42);
        const halfW = Math.max(0.42, 1.56 + bt * bt * 0.36 - Math.min(r, 0.36));
        const bx = clamp(px, 38.0 - halfW, 38.0 + halfW);
        const bz = clamp(pz, -13.8, 13.8);
        const dBridge = (px - bx) * (px - bx) + (pz - bz) * (pz - bz);
        if (dBridge > 0) {
          if (dBridge < d0) {
            st.x = bx;
            st.z = bz;
          } else {
            st.x = eX;
            st.z = eZ;
          }
          hit = true;
        }
      }
    }
  } else {
    // 1F, 3F, 4F, UR: Solid elliptical glass balustrade around open Rainforest void
    const rfx = rxRF + r;
    const rfz = rzRF + r;
    if (st.x > 38.0 - rfx && st.x < 38.0 + rfx && st.z > -rfz && st.z < rfz) {
      if (pushCircleEllipse(st, 38.0, 0.0, rxRF, rzRF, r)) {
        hit = true;
      }
    }
  }

  // 2. THE OVAL ELLIPTICAL ATRIUM VOID + EAST OVAL LIFT BRIDGE (G..UR) + NORTH OVAL X-ESCALATOR LANDING DECKS (G..4F)
  const ridingOvalX =
    floorIdx >= 1 &&
    floorIdx <= 5 &&
    activeEscalator !== null &&
    activeEscalator.wing === 'oval-x' &&
    st.x >= 132.2 &&
    st.x <= 143.8 &&
    Math.abs(st.z - activeEscalator.z) <= 0.78;
  if (!ridingOvalX) {
    const ov = BOUNDS.ovalVoid;
    const ovx = ov.rx + r;
    const ovz = ov.rz + r;
    const px = st.x;
    const pz = st.z;
    if (px > ov.cx - ovx && px < ov.cx + ovx && pz > ov.cz - ovz && pz < ov.cz + ovz) {
      const dx = px - ov.cx;
      const dz = pz - ov.cz;
      const nx = dx / ovx;
      const nz = dz / ovz;
      const q2 = nx * nx + nz * nz;
      if (q2 < 1.0) {
        let bestX, bestZ;
        if (q2 > 1e-10) {
          const invQ = 1.0 / Math.sqrt(q2);
          bestX = ov.cx + dx * invQ;
          bestZ = ov.cz + dz * invQ;
        } else {
          bestX = ov.cx;
          bestZ = ov.cz + ovz;
        }
        let bestD = (px - bestX) * (px - bestX) + (pz - bestZ) * (pz - bestZ);
        let insideDeck = false;

        // 2a. East Panoramic Lift Bridge (G..4F: xMin=154.0; UR: retracted xMin=157.4 — pre-cached, 0 allocs!)
        const lb = OVAL_LIFT_BRIDGE_BY_FLOOR[floorIdx];
        if (lb) {
          const bx = clamp(px, lb.xMin + r, lb.xMax + 1.2);
          const bz = clamp(pz, lb.zMin + r, lb.zMax - r);
          const dBridge = (px - bx) * (px - bx) + (pz - bz) * (pz - bz);
          if (dBridge === 0) {
            insideDeck = true;
          } else if (dBridge < bestD) {
            bestD = dBridge;
            bestX = bx;
            bestZ = bz;
          }
        }

        // 2b. North Oval X-Escalator Cantilevered Landing Decks (G..4F: West [129.6..132.9] & East [143.1..146.4] — pre-cached, 0 allocs!)
        if (!insideDeck) {
          const escLandings = OVAL_ESC_LANDINGS_BY_FLOOR[floorIdx];
          if (escLandings && escLandings.length > 0) {
            for (let li = 0; li < escLandings.length; li++) {
              const land = escLandings[li];
              const lx = clamp(px, land.xMin + r, land.xMax - r);
              const lz = clamp(pz, land.zMin - 1.2, land.zMax - r);
              const dLand = (px - lx) * (px - lx) + (pz - lz) * (pz - lz);
              if (dLand === 0) {
                insideDeck = true;
                break;
              } else if (dLand < bestD) {
                bestD = dLand;
                bestX = lx;
                bestZ = lz;
              }
            }
          }
        }

        if (!insideDeck) {
          st.x = bestX;
          st.z = bestZ;
          hit = true;
        }
      }
    }
  }

  return hit;
}

// ----------------------------------------------------------------------------
// Per-Floor Escalator Physics (All 58 Escalators)
//   • Solid glass side balustrades z = esc.z ± 0.68
//   • Closed non-entry well ends & upper-well floor voids
//   • Vertical headroom check (< 2.10m clearance beneath lower ascending truss!)
//   • Open comb-plate boarding/exit mouths (xStart & xEnd smoothly passable!)
//   • Active rider balustrade containment while riding
// ----------------------------------------------------------------------------
function buildEscalatorFloorData() {
  const byFloor = Array.from({ length: FLOORS.length }, () => ({
    lower: [],
    upperWells: []
  }));

  for (const esc of ESCALATOR_BANKS) {
    const isOvalX = esc.wing === 'oval-x';
    // Oval X-Stack flights on G..3F (lowerFloor > 0) hang inside the open Oval atrium void above the floor below,
    // NOT over a walkable floor; only f=0 (LG) has walkable floor beneath oval-x-up/dn-0!
    if (isOvalX && esc.lowerFloor > 0) continue;

    const x0 = Math.min(esc.xStart, esc.xEnd);
    const x1 = Math.max(esc.xStart, esc.xEnd);
    const dy = FLOORS[esc.upperFloor].y - FLOORS[esc.lowerFloor].y;
    const dx = esc.xEnd - esc.xStart;
    // Headroom beneath inclined truss = t * dy - ESC_TRUSS_DEPTH < ESC_HEADROOM_MIN
    const tClear = clamp((ESC_HEADROOM_MIN + ESC_TRUSS_DEPTH) / dy, 0.28, 0.68);
    const xClear = esc.xStart + tClear * dx;
    const halfW = (esc.width || 1.5) * 0.5;
    const railOff = Math.max(0.64, halfW - 0.07); // Matches visual balustrades (0.68m std, 0.64m oval-x)

    // Direction-aware lower balustrade & low-headroom underside truss wedge (supports both dx >= 0 and dx < 0!)
    const railMinX = dx >= 0 ? x0 - 0.52 : Math.min(x1 - 1.5, xClear);
    const railMaxX = dx >= 0 ? Math.max(x0 + 1.5, xClear) : x1 + 0.52;
    const trussMinX = dx >= 0 ? x0 + 1.78 : Math.min(x1 - 2.4, xClear);
    const trussMaxX = dx >= 0 ? Math.max(x0 + 2.4, xClear) : x1 - 1.78;

    byFloor[esc.lowerFloor].lower.push({
      esc,
      x0,
      x1,
      xClear,
      railOff,
      railMinX,
      railMaxX,
      // Low-clearance underside solid zone (leaves open comb-plate mouth within 1.78m of xStart!)
      trussMinX,
      trussMaxX,
      zMin: esc.z - railOff,
      zMax: esc.z + railOff
    });
  }

  for (let f = 0; f < FLOORS.length; f++) {
    const wells = getEscalatorWellsForFloor(f);
    for (const w of wells) {
      const esc = w.esc;
      if (esc && esc.wing === 'oval-x') continue; // Lives inside open Oval void (zero floor-slab hole!)
      const dx = esc.xEnd - esc.xStart;
      const halfW = (esc.width || 1.5) * 0.5;
      const railOff = Math.max(0.68, halfW - 0.05);
      // Keep top comb-plate exit/boarding mouth (within 1.15m of xEnd) 100% OPEN for both dx >= 0 and dx < 0!
      const wellSolidMinX = dx >= 0 ? w.xMin : Math.min(w.xMax - 0.4, w.xMin + 1.15);
      const wellSolidMaxX = dx >= 0 ? Math.max(w.xMin + 0.4, w.xMax - 1.15) : w.xMax;
      byFloor[f].upperWells.push({
        esc,
        hasUpperStack: w.hasUpperStack,
        xMin: w.xMin,
        xMax: w.xMax,
        railMinX: w.xMin - (dx >= 0 ? 0.12 : 0.58),
        railMaxX: w.xMax + (dx >= 0 ? 0.58 : 0.12),
        wellSolidMinX,
        wellSolidMaxX,
        zMin: esc.z - railOff,
        zMax: esc.z + railOff,
        railOff
      });
    }
  }

  return byFloor;
}

function isSameEscalatorStack(escA, escB) {
  if (!escA || !escB) return false;
  if (escA.id === escB.id) return true;
  return (
    Math.abs(escA.z - escB.z) < 0.45 &&
    Math.abs(Math.min(escA.xStart, escA.xEnd) - Math.min(escB.xStart, escB.xEnd)) < 2.2
  );
}

function resolveEscalators(floorIdx, escFloorData, st, r, activeEscalator, isNpc, flags) {
  const data = escFloorData[floorIdx];
  if (!data) return false;
  let hit = false;

  // If player is actively riding an escalator, smoothly keep them inside its twin glass balustrades!
  if (activeEscalator && !isNpc) {
    const halfInner = Math.max(0.24, (activeEscalator.width || 1.5) * 0.5 - 0.08 - Math.min(r, 0.34));
    const minZ = activeEscalator.z - halfInner;
    const maxZ = activeEscalator.z + halfInner;
    const padX = activeEscalator.wing === 'oval-x' ? 0.65 : 0.35;
    const xLo = Math.min(activeEscalator.xStart, activeEscalator.xEnd) - padX;
    const xHi = Math.max(activeEscalator.xStart, activeEscalator.xEnd) + padX;
    if (st.x >= xLo && st.x <= xHi) {
      if (st.z < minZ) { st.z = minZ; hit = true; }
      else if (st.z > maxZ) { st.z = maxZ; hit = true; }
    }
  }

  // 1. Lower-floor ascending escalators: solid side balustrades + <2.1m underside truss clearance check
  const railHalfT = 0.07;
  for (let i = 0; i < data.lower.length; i++) {
    const item = data.lower[i];
    if (activeEscalator && isSameEscalatorStack(item.esc, activeEscalator)) continue;

    // Quick coarse AABB reject
    if (
      st.x + r < item.railMinX - 0.1 ||
      st.x - r > item.railMaxX + 0.1 ||
      st.z + r < item.zMin - railHalfT - 0.1 ||
      st.z - r > item.zMax + railHalfT + 0.1
    ) {
      continue;
    }

    if (isNpc) {
      // NPCs never walk into active escalator entry mouths or underneath low trusses
      if (pushCircleAABB(st, item.railMinX, item.railMaxX, item.zMin - railHalfT, item.zMax + railHalfT, r)) {
        hit = true;
      }
      continue;
    }

    // Solid North & South glass balustrade side walls (comb-plate mouth at xStart stays OPEN!)
    if (pushCircleAABB(st, item.railMinX, item.railMaxX, item.zMin - railHalfT, item.zMin + railHalfT, r)) {
      hit = true;
    }
    if (pushCircleAABB(st, item.railMinX, item.railMaxX, item.zMax - railHalfT, item.zMax + railHalfT, r)) {
      hit = true;
    }

    // Solid low-clearance underside truss wedge (height < 2.10m) — blocks phasing beneath truss!
    if (pushCircleAABB(st, item.trussMinX, item.trussMaxX, item.zMin, item.zMax, r)) {
      hit = true;
      if (flags) flags.blockedByEscalatorTruss = true;
    }
  }

  // 2. Upper-floor escalator wells: solid side well balustrades + closed non-entry well end + well void
  for (let i = 0; i < data.upperWells.length; i++) {
    const w = data.upperWells[i];
    if (activeEscalator && isSameEscalatorStack(w.esc, activeEscalator)) continue;

    if (
      st.x + r < w.railMinX - 0.1 ||
      st.x - r > w.railMaxX + 0.1 ||
      st.z + r < w.zMin - railHalfT - 0.1 ||
      st.z - r > w.zMax + railHalfT + 0.1
    ) {
      continue;
    }

    if (isNpc) {
      if (pushCircleAABB(st, w.railMinX, w.railMaxX, w.zMin - railHalfT, w.zMax + railHalfT, r)) {
        hit = true;
      }
      continue;
    }

    // North & South well glass balustrades (top comb-plate exit mouth at xEnd stays OPEN!)
    if (pushCircleAABB(st, w.railMinX, w.railMaxX, w.zMin - railHalfT, w.zMin + railHalfT, r)) {
      hit = true;
    }
    if (pushCircleAABB(st, w.railMinX, w.railMaxX, w.zMax - railHalfT, w.zMax + railHalfT, r)) {
      hit = true;
    }

    // Closed non-entry well end & well interior void (prevents stepping into open floor hole!)
    if (pushCircleAABB(st, w.wellSolidMinX, w.wellSolidMaxX, w.zMin, w.zMax, r)) {
      hit = true;
    }
  }

  return hit;
}

// ----------------------------------------------------------------------------
// Per-Floor Elevator Physics (All 5 Panoramic / Olive-Gold Elevators)
//   • 3 non-door glass shaft walls ALWAYS solid on every served floor
//   • Door plane (doorDir = +1 East or -1 West) SOLID unless cab is stopped at floorIdx
//     with doorOpenAmount >= 0.55!
//   • Smooth cab interior containment & doorway threshold entry/exit for BOTH doorDirs!
// ----------------------------------------------------------------------------
function resolveElevators(floorIdx, st, prevPosArr, r, traversal, isNpc, flags) {
  let hit = false;
  const floorY = FLOORS[floorIdx]?.y ?? 0;
  const instances = traversal?.elevatorInstances || null;
  const prevX = prevPosArr[0];
  const prevZ = prevPosArr[1];

  for (let i = 0; i < ELEVATORS.length; i++) {
    const lift = ELEVATORS[i];
    if (floorIdx < lift.minFloor || floorIdx > lift.maxFloor) continue;

    // Outer glass shaft bounds (1.45m keeps 1F-07 at (19.6, 1.4) cleanly clear of rainforest-garden-lift!)
    const outerHW = Math.min(1.45, lift.cabWidth * 0.52);
    const outerHD = Math.min(1.45, lift.cabDepth * 0.52);

    // Quick coarse reject
    if (
      st.x + r < lift.x - outerHW - 0.35 ||
      st.x - r > lift.x + outerHW + 0.35 ||
      st.z + r < lift.z - outerHD - 0.35 ||
      st.z - r > lift.z + outerHD + 0.35
    ) {
      continue;
    }

    if (isNpc) {
      if (pushCircleAABB(st, lift.x - outerHW, lift.x + outerHW, lift.z - outerHD, lift.z + outerHD, r)) {
        hit = true;
      }
      continue;
    }

    // Look up live elevator cab state
    let inst = null;
    if (instances) {
      for (let j = 0; j < instances.length; j++) {
        if (instances[j].id === lift.id) {
          inst = instances[j];
          break;
        }
      }
    }

    const cabAtFloor = Boolean(inst && Math.abs(inst.currentY - floorY) < 0.85);
    const doorOpen = Boolean(cabAtFloor && inst.doorOpenAmount >= 0.55);

    // Require cabAtFloor so no player or probe can ever stand floating inside an empty hoistway shaft!
    const wasInside =
      cabAtFloor &&
      Math.abs(prevX - lift.x) <= outerHW + 0.08 &&
      Math.abs(prevZ - lift.z) <= outerHD + 0.08;

    const rCab = Math.min(r, 0.34);
    const innerHW = lift.cabWidth * 0.46 - rCab;
    const innerHD = lift.cabDepth * 0.46 - rCab;
    const doorClearHalfZ = Math.max(0.42, 0.78 - rCab * 0.45);
    const wallT = 0.14;

    if (wasInside) {
      if (flags) flags.insideElevator = lift;
      // Keep player inside North & South cab glass walls
      if (st.z < lift.z - innerHD) { st.z = lift.z - innerHD; hit = true; }
      else if (st.z > lift.z + innerHD) { st.z = lift.z + innerHD; hit = true; }

      // Keep player inside Back panoramic glass wall (-doorDir side)
      if (lift.doorDir > 0) {
        const minBack = lift.x - innerHW;
        if (st.x < minBack) { st.x = minBack; hit = true; }
        // Door side (+X)
        if (!doorOpen || Math.abs(st.z - lift.z) > doorClearHalfZ) {
          const maxDoor = lift.x + innerHW;
          if (st.x > maxDoor) {
            st.x = maxDoor;
            hit = true;
            if (!doorOpen && flags) flags.blockedByElevatorDoor = true;
          }
        }
      } else {
        const maxBack = lift.x + innerHW;
        if (st.x > maxBack) { st.x = maxBack; hit = true; }
        // Door side (-X)
        if (!doorOpen || Math.abs(st.z - lift.z) > doorClearHalfZ) {
          const minDoor = lift.x - innerHW;
          if (st.x < minDoor) {
            st.x = minDoor;
            hit = true;
            if (!doorOpen && flags) flags.blockedByElevatorDoor = true;
          }
        }
      }
    } else if (!doorOpen) {
      // Outside & doors CLOSED (or cab on another floor): entire shaft + door plane is 100% SOLID!
      if (pushCircleAABB(st, lift.x - outerHW, lift.x + outerHW, lift.z - outerHD, lift.z + outerHD, r)) {
        hit = true;
        // Flag if pushing against the door face specifically
        const doorX = lift.x + lift.doorDir * outerHW;
        if (Math.abs(prevX - doorX) < 1.0 && Math.abs(prevZ - lift.z) <= outerHD) {
          if (flags) flags.blockedByElevatorDoor = true;
        }
      }
    } else {
      // Outside & doors OPEN at this floor: 3 solid glass shaft walls + 2 door jambs; center door OPEN!
      const xLo = lift.x - outerHW;
      const xHi = lift.x + outerHW;
      const zLo = lift.z - outerHD;
      const zHi = lift.z + outerHD;

      // North & South side glass walls
      if (pushCircleAABB(st, xLo, xHi, zLo, zLo + wallT, r)) hit = true;
      if (pushCircleAABB(st, xLo, xHi, zHi - wallT, zHi, r)) hit = true;

      // Back wall (-doorDir) + twin door jambs on door side (+doorDir)
      if (lift.doorDir > 0) {
        if (pushCircleAABB(st, xLo, xLo + wallT, zLo, zHi, r)) hit = true;
        if (pushCircleAABB(st, xHi - wallT, xHi, zLo, lift.z - 0.78, r)) hit = true;
        if (pushCircleAABB(st, xHi - wallT, xHi, lift.z + 0.78, zHi, r)) hit = true;
      } else {
        if (pushCircleAABB(st, xHi - wallT, xHi, zLo, zHi, r)) hit = true;
        if (pushCircleAABB(st, xLo, xLo + wallT, zLo, lift.z - 0.78, r)) hit = true;
        if (pushCircleAABB(st, xLo, xLo + wallT, lift.z + 0.78, zHi, r)) hit = true;
      }
    }
  }

  return hit;
}

// ----------------------------------------------------------------------------
// Per-Floor Spatial Registry Builder (All 7 Floors, 100% Ground-Truth Geometry)
// Compiles every floor's colliders into cache-local TypedArray SoA tables +
// dense uniform 4.0m 2D Spatial Hash Grid (`Int32Array` cellStarts/cellCounts/cellIndices)
// for O(1) constant-time lookups and ZERO per-query heap allocations!
// ----------------------------------------------------------------------------
function buildCollisionRegistry() {
  const floors = FLOORS.map((fl) => ({
    index: fl.index,
    code: fl.code,
    colliders: [],
    // Dense 4.0m uniform grid & SoA TypedArray tables (populated by compileFloorSoA)
    count: 0,
    typeArr: null,
    catArr: null,
    flagArr: null,
    stamps: null,
    p0: null, // AABB:minX | CYL:x | OBB:x  | ELLIPSE:cx
    p1: null, // AABB:maxX | CYL:z | OBB:z  | ELLIPSE:cz
    p2: null, // AABB:minZ | CYL:r | OBB:hx | ELLIPSE:rx
    p3: null, // AABB:maxZ | CYL:0 | OBB:hz | ELLIPSE:rz
    p4: null, // OBB:cos
    p5: null, // OBB:sin
    gridMinCX: 0,
    gridMinCZ: 0,
    gridW: 0,
    gridH: 0,
    gridCellsUsed: 0,
    cellStarts: null,
    cellCounts: null,
    cellIndices: null,
    counts: {
      columns: 0,
      kiosks: 0,
      furniture: 0,
      attractions: 0,
      voids: 0,
      walls: 0
    }
  }));

  function addCollider(f, c) {
    const fl = floors[f];
    if (!fl) return;
    fl.colliders.push(c);
    if (fl.counts[c.category] !== undefined) {
      fl.counts[c.category]++;
    }
  }

  function addAABB(f, minX, maxX, minZ, maxZ, category, tag) {
    addCollider(f, { type: 'aabb', minX, maxX, minZ, maxZ, category, tag });
  }

  function addBox(f, cx, cz, w, d, category, tag) {
    const hw = w * 0.5;
    const hd = d * 0.5;
    addAABB(f, cx - hw, cx + hw, cz - hd, cz + hd, category, tag);
  }

  function addCyl(f, x, z, r, category, tag) {
    addCollider(f, { type: 'cyl', x, z, r, category, tag });
  }

  function addOBB(f, x, z, w, d, rotY, category, tag) {
    if (!rotY || Math.abs(rotY % Math.PI) < 1e-4) {
      addBox(f, x, z, w, d, category, tag);
      return;
    }
    if (Math.abs((Math.abs(rotY) % Math.PI) - Math.PI * 0.5) < 1e-4) {
      addBox(f, x, z, d, w, category, tag);
      return;
    }
    // Note: Three.js rotation.y maps local (lx, lz) -> world (lx*cos + lz*sin, -lx*sin + lz*cos)
    // Inverse transform world (dx, dz) -> local uses cos(rotY), -sin(rotY):
    // lx = dx*cos - dz*sin, lz = dx*sin + dz*cos -> pass sin = -Math.sin(rotY) to our standard formula!
    addCollider(f, {
      type: 'obb',
      x,
      z,
      hx: w * 0.5,
      hz: d * 0.5,
      cos: Math.cos(rotY),
      sin: -Math.sin(rotY),
      category,
      tag
    });
  }

  function addEllipse(f, cx, cz, rx, rz, category, tag) {
    addCollider(f, { type: 'ellipse', cx, cz, rx, rz, category, tag });
  }

  // ==========================================================================
  // 1. STOREFRONT GLASS FRONTAGE, PERIMETER WALLS & WING CONNECTOR SHOULDERS
  // ==========================================================================
  for (let f = 0; f < FLOORS.length; f++) {
    const fl = FLOORS[f];
    if (fl.isRooftop) {
      // Upper Roof (UR) glass perimeter railings (aligned to mallArchitecture.js:1913-1916 at 12.6..177.4, ±29.4)
      addAABB(f, 10.0, 13.0, -31.0, 31.0, 'walls', 'ur-west-railing');
      addAABB(f, 176.5, 180.0, -31.0, 31.0, 'walls', 'ur-east-railing');
      addAABB(f, 13.0, 176.5, -31.0, -28.8, 'walls', 'ur-north-railing');
      addAABB(f, 13.0, 176.5, 28.8, 31.0, 'walls', 'ur-south-railing');
      continue;
    }

    if (fl.has1UE) {
      // 1UE West end wall (FlowRider / MRT Pintu B / RollerWa / PJPAC / NextGen)
      addAABB(f, -188.0, BOUNDS.ueWing.walkXMin, -25.0, 25.0, 'walls', '1ue-west-wall');
      // 1UE South storefront glass frontage
      addAABB(f, -184.0, -130.8, BOUNDS.ueWing.walkZ, 25.5, 'walls', '1ue-south-storefronts');

      // 1UE North storefront glass frontage — clean open doorways for 2F Saranghae & 3F SKYWALKER!
      if (f === 3) {
        // 2F Saranghae Bridge doorway open at x ∈ [-144.8, -136.2]
        addAABB(f, -184.0, -144.8, -25.5, -BOUNDS.ueWing.walkZ, 'walls', '1ue-north-west');
        addAABB(f, -136.2, -130.8, -25.5, -BOUNDS.ueWing.walkZ, 'walls', '1ue-north-east');
        // Saranghae Bridge exterior void/railing blocks enclosing terrace z ∈ [-34.2, -19.4]
        addAABB(f, -184.0, -144.8, -36.0, -BOUNDS.ueWing.walkZ, 'walls', 'saranghae-west-rail');
        addAABB(f, -136.2, -130.8, -36.0, -BOUNDS.ueWing.walkZ, 'walls', 'saranghae-east-rail');
        addAABB(f, -184.0, -130.8, -38.0, -34.2, 'walls', 'saranghae-north-rail');
      } else if (f === 4) {
        // 3F 1UE North wall has TWO sunlit open walk-out decks:
        //  (A) West emerald-turf SKYWALKER terrace: doorway x ∈ [-171.2, -163.8], deck x ∈ [-172.4, -162.6], z ∈ [-35.2, -24.2]
        //  (B) East cantilevered laminated-glass SKYWALKER skywalk over 2F Saranghae (mallArchitecture.js:1567-1604):
        //      open doorway & glass deck x ∈ [-146.5, -135.0], z ∈ [-27.28, -19.4] (keeps POV-12 (-140.8, -26.75) 100% clear!)
        addAABB(f, -184.0, -171.2, -25.5, -BOUNDS.ueWing.walkZ, 'walls', '1ue-north-west-3f');
        addAABB(f, -184.0, -172.4, -38.0, -24.2, 'walls', 'skywalker-west-rail');
        addAABB(f, -184.0, -162.6, -38.0, -35.2, 'walls', 'skywalker-north-rail');
        // Mid solid block between West terrace & East cantilevered glass skywalk (forms terrace East rail & skywalk West rail!)
        addAABB(f, -163.8, -146.5, -25.5, -BOUNDS.ueWing.walkZ, 'walls', '1ue-north-mid-3f');
        addAABB(f, -162.6, -146.5, -38.0, -24.2, 'walls', 'skywalk-glass-west-rail');
        // Cantilevered 3F glass skywalk North balustrade (z = -27.28) & East balustrade / storefront wall (x = -135.0)
        addAABB(f, -146.5, -135.0, -38.0, -27.28, 'walls', 'skywalk-glass-north-rail');
        addAABB(f, -135.0, -130.8, -38.0, -BOUNDS.ueWing.walkZ, 'walls', 'skywalk-glass-east-rail');
      } else {
        addAABB(f, -184.0, -130.8, -25.5, -BOUNDS.ueWing.walkZ, 'walls', '1ue-north-storefronts');
      }

      // 1UE <-> Old Wing connector shoulder walls (open 19m crossing at |z| <= 9.5!)
      addAABB(f, -131.2, -125.8, -28.0, -9.5, 'walls', '1ue-ow-shoulder-n');
      addAABB(f, -131.2, -125.8, 9.5, 28.0, 'walls', '1ue-ow-shoulder-s');
    }

    if (fl.hasOldWing) {
      // Old Wing North & South storefront glass walls
      addAABB(f, -125.8, -28.5, -28.5, -BOUNDS.oldWing.walkZ, 'walls', 'ow-north-storefronts');
      addAABB(f, -125.8, -28.5, BOUNDS.oldWing.walkZ, 28.5, 'walls', 'ow-south-storefronts');
    }

    if (fl.hasPromenade) {
      // Unified shoulder + Promenade storefront glass walls (x = -28.5..13.2, |z| >= 9.0)
      // Simultaneously seals Old Wing East (|z|>9), Promenade N/S (z=±9), and New Wing West (|z|>9)!
      addAABB(f, -28.5, 13.2, -30.5, -BOUNDS.promenade.walkZ, 'walls', 'promenade-north-storefronts');
      addAABB(f, -28.5, 13.2, BOUNDS.promenade.walkZ, 30.5, 'walls', 'promenade-south-storefronts');
    } else if (fl.hasNewWing) {
      // 4F Entertainment Zone (no Promenade): solid West end wall at x = 13.2
      addAABB(f, 10.0, 13.2, -30.5, 30.5, 'walls', 'nw-4f-west-wall');
    }

    if (fl.hasNewWing) {
      // New Wing North, South & East (Parkson Elite) storefront glass walls
      addAABB(f, 13.2, 178.0, -30.5, -BOUNDS.newWing.walkZ, 'walls', 'nw-north-storefronts');
      addAABB(f, 13.2, 178.0, BOUNDS.newWing.walkZ, 30.5, 'walls', 'nw-south-storefronts');
      addAABB(f, BOUNDS.newWing.walkXMax, 178.5, -30.5, 30.5, 'walls', 'nw-east-parkson');
    }
  }

  // ==========================================================================
  // 2. RECTANGULAR ATRIUM VOID BALUSTRADES (100% SINGLE-SOURCE FROM mallLayout.js!)
  // ==========================================================================
  for (let f = 0; f < FLOORS.length; f++) {
    // 2A. Old Wing Centre Court Void (1F, 2F, 3F — GF Centre Court is SOLID event floor!)
    if (f >= 2 && f <= 4) {
      const cc = BOUNDS.centreCourtVoid;
      addAABB(f, cc.xMin, cc.xMax, cc.zMin, cc.zMax, 'voids', 'centre-court-void');
    }

    // 2B. 1UE FlowRider Open-Air Courtyard Void (GF only: solid slabs under 1F RollerWa, 2F PJPAC & 3F 1UE!)
    const fr = getFlowRiderVoid(f);
    if (fr) {
      addAABB(f, fr.xMin, fr.xMax, fr.zMin, fr.zMax, 'voids', 'flowrider-courtyard-void');
    }

    // 2C. 1UE Giant Chess Courtyard Void (1F widened xMin=-153.5, zMin=6.2; 2F/3F xMin=-148.5, zMin=7.4!)
    const cv = getChessCourtyardVoid(f);
    if (cv) {
      addAABB(f, cv.xMin, cv.xMax, cv.zMin, cv.zMax, 'voids', 'chess-courtyard-void');
    }

    // 2D. Promenade Atrium & Clerestory Skylight Voids (1F pv1, 2F escWell+pv2, 3F pv3!)
    const pvs = getPromenadeVoids(f);
    for (let pi = 0; pi < pvs.length; pi++) {
      const pv = pvs[pi];
      // Tag 2F unified Promenade escalator well (`xMin < -10`) so active pr-up-2/pr-dn-2 riders
      // glide smoothly across the xEnd=-6.5 comb-plate while normal walkers/NPCs never float over the well!
      const is2FPromEscWell = f === 3 && pv.xMin < -10;
      addAABB(
        f,
        pv.xMin,
        pv.xMax,
        pv.zMin,
        pv.zMax,
        'voids',
        is2FPromEscWell ? 'promenade-2f-esc-well' : `promenade-void-${pi}`
      );
    }

    // 2E. Highstreet Void (2F & 3F ONLY — 1F Highstreet is SOLID walkable floor; ZERO 372 m² ghost wall!)
    const hs = getHighstreetVoid(f);
    if (hs) {
      addAABB(f, hs.xMin, hs.xMax, hs.zMin, hs.zMax, 'voids', 'highstreet-void');
    }

    // 2F. Twin Oval Lift Counterweight Pit Spine (G..UR: closes 1.5m gap at x=158.7..161.8, z=0 over 6-storey pit!)
    if (f >= 1) {
      addAABB(f, 158.7, 161.8, -0.82, 0.82, 'voids', 'oval-twin-lift-spine-void');
    }

    // 2G. North Oval X-Escalator Landing Mouth Dividers (G..4F) & 4F Unused-Mouth Glass Guardrail Caps (#576/#580)
    if (f >= 1 && f <= 5) {
      // 0.32m divider post cleanly separating Front (-10.35) & Rear (-12.05) comb-plate mouths on West & East decks
      addAABB(f, 132.50, 132.95, -11.36, -11.04, 'walls', 'oval-x-divider-w');
      addAABB(f, 143.05, 143.50, -11.36, -11.04, 'walls', 'oval-x-divider-e');
    }
    if (f === 5) {
      // 4F top-tier caps: West Front (-10.35, no 4F->UR UP) & East Rear (-12.05, no UR->4F DOWN) capped solid!
      addAABB(5, 132.65, 132.95, -11.08, -9.45, 'walls', 'oval-x-4f-cap-west-front');
      addAABB(5, 143.05, 143.35, -12.78, -11.32, 'walls', 'oval-x-4f-cap-east-rear');
    }
  }

  // ==========================================================================
  // 3. STRUCTURAL COLUMNS & PIERS (ALL 7 FLOORS — EXACT RENDERED COORDINATES!)
  // ==========================================================================
  // 3A. 1UE Transition Columns (f=0..4; shifted -131.6 -> -133.4 clear of S620B/S621A per Round-32 Contract #5!)
  for (let f = 0; f <= 4; f++) {
    addCyl(f, -133.4, -10.6, 0.54, 'columns', '1ue-transition-col-n');
    addCyl(f, -133.4, 10.6, 0.54, 'columns', '1ue-transition-col-s');
  }

  // 3B. Old Wing Centre Court Structural Columns (f=0..4)
  for (let f = 0; f <= 4; f++) {
    for (const cx of [-99, -82, -65, -49]) {
      addCyl(f, cx, -11.3, 0.64, 'columns', `ow-cc-col-${cx}-n`);
      addCyl(f, cx, 11.3, 0.64, 'columns', `ow-cc-col-${cx}-s`);
    }
  }

  // 3C. Promenade Skybridge Columns (EXACT mallArchitecture.js:2229 — GF West cols shifted to -26.2 clear of PUTIEN!)
  for (const f of [1, 2, 3]) {
    const prColXs = f === 1 ? [-26.2, -7.5, 5.5] : [-21.2, -7.5, 5.5];
    for (const cx of prColXs) {
      addCyl(f, cx, -4.1, 0.45, 'columns', `promenade-col-${cx}-n`);
      addCyl(f, cx, 4.1, 0.45, 'columns', `promenade-col-${cx}-s`);
    }
  }

  // 3D. Rainforest Radial Timber Columns (f=1 even indices, f=2 all 12, f=3 all 12)
  const rfAngles = [0.38, 0.88, 1.32, 1.82, 2.26, 2.76, 3.52, 4.02, 4.46, 4.96, 5.40, 5.90];
  for (let i = 0; i < rfAngles.length; i++) {
    const a = rfAngles[i];
    const cx = 38.0 + Math.cos(a) * 18.25;
    const cz = Math.sin(a) * 13.30;
    if (i % 2 === 0) {
      addCyl(1, cx, cz, 0.58, 'columns', `rf-gf-col-${i}`);
    }
    addCyl(2, cx, cz, 0.38, 'columns', `rf-1f-col-${i}`);
    addCyl(3, cx, cz, 0.42, 'columns', `rf-2f-col-${i}`);
  }

  // 3E. LUXE G Brushed-Titanium Columns (f=1; omitted [52.5, -15.8] per Round-34 Contract so rf-up-1/2 have 0 mid-flight impalement!)
  for (const [cx, cz, r] of [
    [20.5, -15.8, 0.58], [20.5, 15.8, 0.58],
    [52.5, 15.8, 0.58],
    [162.8, -11.6, 0.58], [162.8, 11.6, 0.58],
    [70.2, -6.8, 0.675], [70.2, 6.8, 0.675],
    [85.0, -6.8, 0.675], [85.0, 6.8, 0.675],
    [99.8, -6.8, 0.675], [99.8, 6.8, 0.675]
  ]) {
    addCyl(1, cx, cz, r, 'columns', `luxeg-col-${cx}-${cz}`);
  }

  // 3F. Highstreet Fluted Columns (f=0, 2, 3, 4)
  for (const f of [0, 2, 3, 4]) {
    for (const cx of [70.2, 85.0, 99.8]) {
      addCyl(f, cx, -6.8, 0.60, 'columns', `hs-col-${cx}-n`);
      addCyl(f, cx, 6.8, 0.60, 'columns', `hs-col-${cx}-s`);
    }
  }

  // 3G. The Oval Structural Ring Columns (f=0..5 — exact mallArchitecture.js loop!)
  for (let f = 0; f <= 5; f++) {
    for (let i = 0; i < 10; i++) {
      const a = ((i + 0.5) / 10) * Math.PI * 2;
      if (Math.abs(Math.sin(a)) < 0.28) continue;
      if (Math.abs(Math.sin(a)) < 0.36 && Math.cos(a) > 0) continue;
      const cx = 138.0 + Math.cos(a) * 20.4;
      const cz = Math.sin(a) * 13.7;
      addCyl(f, cx, cz, 0.69, 'columns', `oval-col-f${f}-${i}`);
    }
  }

  // 3H. Fidelity Zone Columns & Portal Piers (purged phantom gf-1ue-led-col per Round-34 Audit #695!)
  addCyl(0, 18.6, -15.4, 0.65, 'columns', 'lg-s25-col');
  addBox(1, -164.2, -17.6, 0.92, 0.92, 'columns', 'gf-1ue-pier');
  addCyl(1, -144.8, -17.6, 0.50, 'columns', 'gf-miltoast-pillar');
  // Relocated HAPPY MEMORIES pillar (zone-1ue.js:362 -> (-155.4, -5.6), #580 §7; stale 2f-pjpac-col-n/s & 2f-parkson-pier purged!)
  addBox(3, -155.4, -5.6, 0.76, 0.76, 'columns', '2f-1ue-pier');
  // 2F Rainbow Bridge portal jambs (x = 35.45 / 40.55, z = ±13.05)
  for (const jx of [35.45, 40.55]) {
    for (const jz of [-13.05, 13.05]) {
      addBox(3, jx, jz, 0.50, 0.30, 'columns', `2f-rainbow-jamb-${jx}-${jz}`);
    }
  }
  // 3F 1UE -> Old Wing illuminated portal pillars
  addBox(4, -132.8, -6.8, 0.48, 0.48, 'columns', '3f-link-pillar-n');
  addBox(4, -132.8, 6.8, 0.48, 0.48, 'columns', '3f-link-pillar-s');

  // ==========================================================================
  // 4. ALL 43 KIOSKS (DYNAMICALLY FROM KIOSKS) + STANDALONE BOOTHS + CONCIERGES
  // ==========================================================================
  const BESPOKE_KIOSK_DIMS = {
    'k-sushizanmai': { kind: 'box', w: 5.88, d: 3.68 },
    'k-photoism': { kind: 'box', w: 4.40, d: 2.60 },
    'k-memori': { kind: 'box', w: 3.20, d: 2.35 },
    'k-boost': { kind: 'box', w: 4.50, d: 2.40 },
    'k-llaollao': { kind: 'box', w: 4.32, d: 2.22 },
    'k-garrett': { kind: 'box', w: 4.52, d: 2.56 },
    'k-auntie': { kind: 'ellipse', rx: 2.22 * 1.15, rz: 2.22 * 0.64 },
    'k-nadeje': { kind: 'ellipse', rx: 2.30 * 1.18, rz: 2.30 * 0.66 },
    'k-beutea': { kind: 'box', w: 4.72, d: 2.54 },
    'k-tealive': { kind: 'box', w: 4.52, d: 2.52 },
    'k-baskin': { kind: 'box', w: 4.52, d: 2.52 },
    'k-owala': { kind: 'box', w: 5.00, d: 3.20 },
    'k-samsung': { kind: 'box', w: 4.80, d: 3.00 },
    'k-bungkus': { kind: 'box', w: 4.62, d: 2.54 },
    'k-kenangan': { kind: 'box', w: 4.52, d: 2.32 },
    'k-popmart-robo': { kind: 'box', w: 3.60, d: 1.80 },
    'k-ogawa': { kind: 'box', w: 5.20, d: 3.60 },
    'k-havaianas': { kind: 'box', w: 4.80, d: 3.00 },
    'k-pokedots': { kind: 'cyl', r: 2.06 },
    'k-tgv-pop': { kind: 'box', w: 4.35, d: 2.40 },
    'k-zus2f': { kind: 'cyl', r: 2.24, dz: -0.55 },
    'k-yomaro': { kind: 'box', w: 4.32, d: 2.32 },
    'k-haagen': { kind: 'box', w: 4.80, d: 3.20 },
    'k-chizu': { kind: 'box', w: 4.32, d: 2.32 },
    'k-cinnabon': { kind: 'box', w: 4.52, d: 2.42 },
    'k-nespresso': { kind: 'box', w: 4.52, d: 2.32 },
    'k-mynews2f': { kind: 'box', w: 4.30, d: 2.26 },
    'k-newsplus': { kind: 'box', w: 4.46, d: 2.26 }
  };

  const registeredKioskCenters = [];

  for (const k of KIOSKS) {
    registeredKioskCenters.push({ f: k.floor, x: k.x, z: k.z });
    const m2 = KIOSK_OVERHANG * 2.0;

    if (k.id === 'k-luxe-pop') {
      // Exact multi-pavilion split so shoppers can walk cleanly around Tom Ford, Bell & Ross, Tudor & pebbles!
      // (Round-34 #702: tudorG relocated from (+5.4,-2.6) -> (-2.4,-1.4) = world (106.1,-14.9), 8.76m clear of nw-up-0!)
      addBox(k.floor, k.x - 2.4, k.z + 3.1, 4.2 + m2, 3.0 + m2, 'kiosks', 'k-luxe-tomford');
      addCyl(k.floor, k.x + 2.4, k.z, 2.22 + KIOSK_OVERHANG, 'kiosks', 'k-luxe-bellross');
      addBox(k.floor, k.x - 2.4, k.z - 1.4, 1.28 + m2, 1.28 + m2, 'kiosks', 'k-luxe-tudor');
      addEllipse(k.floor, k.x - 0.4, k.z + 2.35, 1.0 + KIOSK_OVERHANG, 0.66 + KIOSK_OVERHANG, 'kiosks', 'k-luxe-pebble-s');
      addEllipse(k.floor, k.x - 0.4, k.z - 2.35, 1.0 + KIOSK_OVERHANG, 0.66 + KIOSK_OVERHANG, 'kiosks', 'k-luxe-pebble-n');
      continue;
    }

    if (k.id === 'k-boost') {
      // Synced 1:1 to pov-16-hero.js (#704: shifted East of ow-cc-col--49-n to x∈[-48.04,-44.81], z∈[-13.32,-10.61],
      // South edge sealed flush to centre-court-void z=-10.50; lovebox at -51.55 purged!)
      addAABB(k.floor, -48.10, -44.75, -13.45, -10.50, 'kiosks', 'k-boost');
      continue;
    }

    const spec = BESPOKE_KIOSK_DIMS[k.id];
    if (spec) {
      if (spec.kind === 'cyl') {
        addCyl(k.floor, k.x + (spec.dx || 0), k.z + (spec.dz || 0), spec.r + KIOSK_OVERHANG, 'kiosks', k.id);
      } else if (spec.kind === 'ellipse') {
        addEllipse(k.floor, k.x, k.z, spec.rx + KIOSK_OVERHANG, spec.rz + KIOSK_OVERHANG, 'kiosks', k.id);
      } else {
        addBox(k.floor, k.x, k.z, spec.w + m2, spec.d + m2, 'kiosks', k.id);
      }
    } else {
      // Generic branded mall kiosk (mallArchitecture.js:10665: base 3.8×2.0, counter top 3.92×2.12 + 0.15m overhang)
      addBox(k.floor, k.x, k.z, 3.92 + m2, 2.12 + m2, 'kiosks', k.id);
    }
  }

  // Standalone Fidelity Booths (sys-booths-kiosks.js) — synced 1:1 with rendered booths (deduplicated against KIOSKS)
  // (Purged stale ghost colliders whose meshes were removed in sys-booths-kiosks.js:233-265:
  //  1f-boxhunt, 1f-farmfresh, 1f-vanzo, 1f-although, 2f-mytukar, 2f-uob, 2f-restngo, 2f-champignon,
  //  2f-gachapon, 2f-kidspark, 2f-eggwaffle — canonical kiosks live dynamically in KIOSKS above!)
  const standaloneBooths = [
    { f: 2, x: -145.6, z: -7.5, w: 1.5, d: 0.72, tag: '1f-memori-vanity' },
    { f: 3, x: 126.0, z: 16.5, w: 1.65, d: 1.25, tag: '2f-ambank' },
    { f: 3, x: 148.0, z: 16.5, w: 5.2, d: 1.0, tag: '2f-hourglass-lounge' }
  ];
  for (const sb of standaloneBooths) {
    const dup = registeredKioskCenters.some(
      (rc) => rc.f === sb.f && Math.hypot(rc.x - sb.x, rc.z - sb.z) < 2.2
    );
    if (dup) continue;
    if (sb.r) {
      addCyl(sb.f, sb.x, sb.z, sb.r + KIOSK_OVERHANG, 'kiosks', sb.tag);
    } else {
      addBox(sb.f, sb.x, sb.z, sb.w + KIOSK_OVERHANG * 2, sb.d + KIOSK_OVERHANG * 2, 'kiosks', sb.tag);
    }
  }

  // Staffed Concierge Desks (mallArchitecture.js:10699-10703)
  addOBB(0, -155.5, -11.8, 4.4 + 0.25, 1.6 + 0.25, 0, 'kiosks', 'concierge-lg-1ue');
  addOBB(3, -46.0, 14.5, 4.4 + 0.25, 1.6 + 0.25, -Math.PI * 0.5, 'kiosks', 'concierge-2f-ow');
  addOBB(4, 75.5, 16.5, 4.4 + 0.25, 1.6 + 0.25, Math.PI, 'kiosks', 'concierge-3f-hs');

  // ==========================================================================
  // 5. CONCOURSE FURNITURE: 46 PALM PLANTER-BENCHES, TOTEMS, LECTERNS, VIGNETTES
  // ==========================================================================
  // 5A. All 44 Round Palm Planter-Benches (synced 1:1 to mallArchitecture.js:12620 & Round-34 Locked Contract, exact r = 1.68m!)
  const palmBenches = [
    // LG (9)
    [0, -162.5, 9.5], [0, -152.0, 3.5], [0, -114, -7.5], [0, -45, 15.8], [0, -4.2, 5.8],
    [0, 64, -3.0], [0, 112, -5.0], [0, 123.5, -14.2], [0, 120.5, 15.8],
    // G (9 — Round-34: (119.5,16.5)->(124.5,17.0) clear of nw-dn-0 & "TAKE BACK THE TAP"!)
    [1, -161.5, 11.8], [1, -157.5, -12.5], [1, -152.5, -5.8], [1, -64, 13.8],
    [1, -14.4, 5.6], [1, 74, -13.0], [1, 96, 12.5], [1, 114, -10.5], [1, 124.5, 17.0],
    // 1F (6 — Round-34: (114.0,10.5)->(116.5,9.8) clear of k-aveda-1f!)
    [2, -153.5, 5.5], [2, -74, -15.5], [2, -74, 15.5], [2, 86, 13.5], [2, 116.5, 9.8], [2, 125.5, 16.5],
    // 2F (7 — Round-34: (-153.5,-5.5)->(-150.5,-5.5) clear of 2f-1ue-pier!)
    [3, -150.5, -5.5], [3, -74, -15.5], [3, -74, 15.5], [3, 74, 14.5],
    [3, 85, -10.5], [3, 114, 10.5], [3, 142, 16.2],
    // 3F (8 — Round-34: (58.5,-14.5)->(65.5,-14.5) off rf-up-3 comb; (125.5,16.5)->(126.5,16.8)!)
    [4, -136.5, 12.2], [4, -152, -10.5], [4, -74, -15.5], [4, -74, 15.5], [4, 65.5, -14.5],
    [4, 84, 10.5], [4, 126.5, 16.8], [4, 142, 16.2],
    // 4F (5)
    [5, 64, -1.5], [5, 76, 10.5], [5, 102, 0], [5, 130, 16.8], [5, 129, -18.8]
  ];
  for (let i = 0; i < palmBenches.length; i++) {
    const [f, x, z] = palmBenches[i];
    addCyl(f, x, z, 1.68, 'furniture', `palm-planter-bench-${i}`);
  }

  // 5B. Core 7 Illuminated Digital Directory Totems (mallArchitecture.js:11194-11202)
  const coreTotems = [
    [0, -139, 2.5, 0],
    [1, -160, 5.5, 0.25],
    [0, -50, 0, Math.PI * 0.5],
    [1, -14, 5.5, Math.PI * 0.5],
    [3, 34, -15.2, 0],
    [0, 115, -6.5, -Math.PI * 0.5],
    [5, 58, -4.5, 0]
  ];
  for (let i = 0; i < coreTotems.length; i++) {
    const [f, x, z, rotY] = coreTotems[i];
    addOBB(f, x, z, 1.12, 0.42, rotY, 'furniture', `core-dir-totem-${i}`);
  }

  // 5C. Fidelity Digital Directory Totems, ONECARD Cube Totems, Ad Totems, Lecterns & Pylons (Round-34 synced 1:1!)
  const fidelityTotems = [
    // sys-booths-kiosks.js (Round-34: fid-totem-2f-ow moved (-33.5,19.2)->(-38.5,18.2) clear of Surau/Restroom!)
    [0, 22.5, 5.2, Math.PI * 0.35, 0.94, 0.52, 'fid-totem-lg-rf'],
    [3, -38.5, 18.2, Math.PI, 0.94, 0.52, 'fid-totem-2f-ow'],
    [4, 120.2, 15.5, Math.PI, 0.94, 0.52, 'fid-totem-3f-ov'],
    [5, 92.5, -12.0, 0, 0.94, 0.52, 'fid-totem-4f-hs'],
    // zone-newwing-lg-g.js LG Shop & Unbox totem + GF "TAKE BACK THE TAP" standee
    [0, 71.2, 15.2, 0, 0.94, 0.36, 'lg-shop-unbox-totem'],
    [1, 119.5, 15.0, 0, 0.80, 0.24, 'gf-takeback-tap-standee'],
    // sys-signage-wayfinding.js ONECARD cube totems (purged phantom onecard-totem-g-1ue; synced 2F LEGO, 1F ECESIS & GF 1UE #700!)
    [1, -160.2, -13.8, 0, 0.96, 0.60, 'fid-totem-g-1ue'],
    [3, -120.5, 11.8, -0.35, 1.12, 0.58, 'onecard-totem-2f-ow'],
    [2, 6.8, -6.2, 0, 1.02, 0.54, 'onecard-totem-1f-pr'],
    [2, -46.5, 14.8, Math.PI, 1.12, 0.58, 'onecard-totem-1f-ow'],
    [3, 125.0, -16.8, 0, 1.12, 0.58, 'onecard-totem-2f-ov'],
    // sys-signage-wayfinding.js LUXE G & Oval slim mirrored-chrome ad totems (Round-34: luxeg-ad-totem-w 73.5->79.5!)
    [1, 79.5, -13.2, 0.12, 1.02, 0.44, 'luxeg-ad-totem-w'],
    [1, 102.5, 13.2, Math.PI - 0.12, 1.02, 0.44, 'luxeg-ad-totem-e'],
    [2, 152.0, -15.5, -0.3, 1.02, 0.44, 'silver-totem-1f-ov'],
    [3, 138.0, 16.5, Math.PI, 1.02, 0.44, 'silver-totem-2f-ov'],
    [2, 85.0, 12.8, Math.PI, 1.02, 0.44, 'silver-totem-1f-hs'],
    [3, -46.0, -14.8, 0, 1.02, 0.44, 'silver-totem-2f-ow'],
    // zone-newwing-oval-1f-2f.js 4 Oval Digital Totems (previously uncollided!)
    [2, 115.5, -13.5, 0, 0.80, 0.48, 'oval-totem-1f-nw'],
    [2, 151.0, 14.2, 0, 0.80, 0.52, 'oval-totem-1f-se'],
    [3, 108.5, 15.6, 0, 0.80, 0.46, 'oval-totem-2f-sw'],
    [3, 153.5, -15.6, 0, 0.80, 0.46, 'oval-totem-2f-ne'],
    // zone-oldwing-lg-g.js relocated GF Old Wing floor pylons (Round-34: (-46.8,±5.4)->(-50.5,±9.2), (-108.6,0)->(-104.5,0)!)
    [1, -50.5, -9.2, 0, 0.42, 0.42, 'gf-ow-pylon-n'],
    [1, -50.5, 9.2, 0, 0.42, 0.42, 'gf-ow-pylon-s'],
    [1, -104.5, 0.0, 0, 0.42, 0.42, 'gf-ow-pylon-w'],
    // Poster stands
    [2, 153.6, -15.0, -0.3, 0.94, 0.48, 'poster-stand-1f-ov'],
    [2, -48.2, 14.8, Math.PI, 0.94, 0.48, 'poster-stand-1f-ow'],
    // 1F Highstreet 3 Sloped Matte-Black Touchscreen Lecterns (purged phantom hs-lectern-sw removed in sys-signage-wayfinding.js:783!)
    [2, 75.0, -8.6, 0, 0.78, 0.64, 'hs-lectern-nw'],
    [2, 92.5, -8.6, 0, 0.78, 0.64, 'hs-lectern-ne'],
    [2, 92.5, 8.6, Math.PI, 0.78, 0.64, 'hs-lectern-se']
  ];
  for (const [f, x, z, rotY, w, d, tag] of fidelityTotems) {
    addOBB(f, x, z, w, d, rotY, 'furniture', tag);
  }

  // 5D. Fidelity Bench-Planter Islands, Oval Rim Planter-Benches, Rainforest Tree-Well Palms & Concourse Seating/Bins (Round-34 100% Solid-Mass Parity!)
  // (Purged duplicate bench-planter-1f-ov-w (134.0, 14.4) deleted in sys-booths-kiosks.js per #706 R34-P2B!)
  addBox(2, 144.0, 14.4, 4.4, 1.02, 'furniture', 'bench-planter-1f-ov-e');
  addBox(3, -82.0, -14.8, 4.2, 1.02, 'furniture', 'bench-planter-2f-ow');
  // (Purged bench-planter-3f-ov (124.0, 15.5) deleted in sys-booths-kiosks.js:297!)
  addBox(5, 96.0, -12.0, 4.2, 1.02, 'furniture', 'bench-planter-4f-hs');

  // Relocated 1F & 2F Oval Rim Curved Bench-Planters (zone-newwing-oval-1f-2f.js:441-460, ang∈[0.60π,0.78π,1.22π], rOffset=+1.85m!)
  // Outward seating face (+Z local) matches rendered walnut bench to the millimeter; back side extends 0.68m radially inward
  // to seal the unusable behind-foliage gap against the Oval glass balustrade (0 trapped micro-pockets -> baseIslands = 1!).
  for (const f of [2, 3]) {
    const ovBenchAngles = [Math.PI * 0.60, Math.PI * 0.78, Math.PI * 1.22];
    for (let i = 0; i < ovBenchAngles.length; i++) {
      const ang = ovBenchAngles[i];
      const bx = BOUNDS.ovalVoid.cx + Math.cos(ang) * (BOUNDS.ovalVoid.rx + 1.51);
      const bz = BOUNDS.ovalVoid.cz + Math.sin(ang) * (BOUNDS.ovalVoid.rz + 1.51);
      addOBB(f, bx, bz, 3.24, 1.54, -ang + Math.PI * 0.5, 'furniture', `oval-rim-bench-f${f}-${i}`);
    }
  }

  // Relocated GF & 1F Rainforest Concrete Tree-Well Palm Planters (iconicAttractions.js:1911-1915, r=1.42m!)
  addCyl(1, 25.5, -15.2, 1.42, 'furniture', 'rf-gf-palm-nw');
  addCyl(1, 42.5, -14.8, 1.42, 'furniture', 'rf-gf-palm-ne');
  addCyl(1, 46.5, 14.8, 1.42, 'furniture', 'rf-gf-palm-se');
  addCyl(2, 29.0, -15.2, 1.42, 'furniture', 'rf-1f-palm-nw');
  addCyl(2, 42.5, -15.2, 1.42, 'furniture', 'rf-1f-palm-ne');

  // LG Promenade Dual Linear Planter-Benches (pov-19-hero.js:1052, East end trimmed to -19.70 -> 3.2m clear apron to pr-up/dn-0!)
  addAABB(0, -26.55, -19.70, -2.78, -1.94, 'furniture', 'lg-promenade-planter-n');
  addAABB(0, -26.10, -19.70, 2.54, 3.38, 'furniture', 'lg-promenade-planter-s');

  // LG..3F 1UE Olive-Marble Lift Lobby Cheek Housings (sys-elevators.js:1061 — keeps lift doorway z∈[13.11,15.84] 100% open!)
  for (let f = 0; f <= 4; f++) {
    addAABB(f, -179.90, -176.90, 11.53, 13.11, 'attractions', `1ue-lift-housing-n-f${f}`);
    addAABB(f, -179.90, -176.90, 15.84, 17.47, 'attractions', `1ue-lift-housing-s-f${f}`);
  }

  // GF Concourse Retained Props: Craft Tables, 1UE Concierge/PopMart/Benches, Rainforest Accent & Recycling Bins
  addOBB(1, -87.5, -7.8, 3.25, 1.35, 0.18, 'furniture', 'gf-craft-table-n');
  addOBB(1, -85.5, 8.2, 3.25, 1.35, Math.PI - 0.18, 'furniture', 'gf-craft-table-s');
  addBox(1, -163.1, -14.5, 1.85, 1.50, 'furniture', 'gf-1ue-concierge-desk');
  addBox(1, -156.1, -15.6, 3.85, 0.36, 'furniture', 'gf-1ue-popmart-slats');
  addBox(1, -161.5, -8.2, 2.20, 0.62, 'furniture', 'gf-1ue-bench-w');
  addBox(1, -158.0, -8.2, 2.20, 0.62, 'furniture', 'gf-1ue-bench-e');
  addBox(1, -169.0, -11.0, 2.15, 0.55, 'furniture', 'gf-sys-indoor-bench-w');
  addBox(1, 18.4, -6.2, 1.30, 0.83, 'furniture', 'gf-rf-west-planter');
  addBox(1, -172.07, 14.52, 0.55, 0.61, 'furniture', 'gf-mixue-standee');
  addBox(1, -168.45, 18.13, 0.52, 0.48, 'furniture', 'gf-mixue-bin');
  // GF POV-13 Centre Court Hero Escalator lower low-headroom truss (<=2.15m), toe landing & 3 stanchions (pov-13-hero.js #703!)
  addAABB(1, -78.30, -72.30, -14.68, -12.32, 'escalators', 'gf-pov13-hero-escalator');
  // sys-escalators.js Promenade West twin stainless waste/recycling bins on G & 1F (pulled clear to x=-18.91, z=±3.625 per #700!)
  for (const f of [1, 2]) {
    addBox(f, -18.91, -3.625, 0.86, 0.38, 'furniture', `pr-west-twin-bin-n-f${f}`);
    addBox(f, -18.91, 3.625, 0.86, 0.38, 'furniture', `pr-west-twin-bin-s-f${f}`);
  }
  for (const [bx, bz, tag] of [
    [-115.2, -13.2, 'gf-bin-ow-nw'], [-33.2, 11.4, 'gf-bin-ow-se'],
    [70.2, -11.4, 'gf-bin-hs-nw'], [99.8, 11.4, 'gf-bin-hs-se']
  ]) {
    addBox(1, bx, bz, 0.86, 0.38, 'furniture', tag);
  }

  // 1F Concourse Retained Props: 1UE Benches/Planter, Rainforest Palm Benches, Old Wing Seating/Kiosk & Bins
  addBox(2, -169.5, 13.8, 2.10, 0.58, 'furniture', '1f-1ue-bench-w');
  addBox(2, -162.5, 13.8, 2.10, 0.58, 'furniture', '1f-1ue-bench-m');
  addBox(2, -157.8, 13.8, 2.10, 0.58, 'furniture', '1f-1ue-bench-e');
  addBox(2, -160.15, 13.8, 0.92, 0.87, 'furniture', '1f-1ue-planter');
  addBox(2, 21.8, 15.6, 2.60, 0.96, 'furniture', '1f-rf-palm-bench-w');
  addBox(2, 28.4, 15.6, 2.60, 0.96, 'furniture', '1f-rf-palm-bench-e');
  addBox(2, -41.60, -12.44, 1.94, 2.12, 'kiosks', '1f-pov16-fragrance-kiosk');
  // 1F Atrium Café consolidated onto 1F North Balcony Rim (pov-17-hero.js #704: x∈[-63.46,-55.74], z∈[-12.83,-10.61]; flush to void -10.50!)
  addAABB(2, -63.48, -55.72, -12.85, -10.50, 'furniture', '1f-pov17-atrium-cafe');
  addBox(2, -53.8, 19.18, 4.90, 2.45, 'furniture', '1f-ow-seating-island');
  // Mission Q reception desk flush against 1ue-ow-shoulder-s (seals unreachable 0.6m dead-end behind k-farmfresh + column!)
  addAABB(2, -132.22, -131.20, 9.60, 13.80, 'furniture', '1f-ow-link-counter');
  addBox(2, -113.8, 14.2, 1.20, 1.20, 'furniture', '1f-ow-west-pillar');
  addBox(2, -112.1, 18.55, 1.48, 1.48, 'furniture', '1f-pov15-feature-stand');
  addBox(2, 99.8, -11.4, 0.86, 0.38, 'furniture', '1f-bin-hs-ne');
  addCyl(2, -3.8, -3.25, 0.24, 'furniture', '1f-pr-bin-n');
  addCyl(2, -3.8, 3.25, 0.24, 'furniture', '1f-pr-bin-s');

  // 2F Concourse Retained Props: sys-indoor Benches/Planters, 1UE Booth/Benches, Promenade Relocated Bench, Bins & Old Wing Seating
  for (const [bx, bz, tag] of [
    [-103.5, -12.63, '2f-indoor-bench-ow-nw'], [-103.5, 12.63, '2f-indoor-bench-ow-sw'],
    [-89.5, -12.63, '2f-indoor-bench-ow-n2'], [-57.5, 12.63, '2f-indoor-bench-ow-se'],
    [-159.6, 13.63, '2f-indoor-bench-1ue-s']
  ]) {
    addBox(3, bx, bz, 2.15, 0.55, 'furniture', tag);
  }
  for (const [px, pz, w, d, tag] of [
    [-101.95, -12.6, 0.76, 0.76, '2f-indoor-planter-nw'], [-101.95, 12.6, 0.76, 0.76, '2f-indoor-planter-sw'],
    [-87.95, -12.6, 0.76, 0.76, '2f-indoor-planter-n2'], [-55.95, 12.6, 0.76, 0.76, '2f-indoor-planter-se'],
    [-41.0, -14.78, 1.75, 0.65, '2f-indoor-planter-ow-ne1'], [-34.5, -14.78, 1.75, 0.65, '2f-indoor-planter-ow-ne2'],
    [-34.5, 14.82, 1.75, 0.65, '2f-indoor-planter-ow-se2'], [-172.0, 13.62, 1.75, 0.65, '2f-indoor-planter-1ue-sw']
  ]) {
    addBox(3, px, pz, w, d, 'furniture', tag);
  }
  addBox(3, -160.0, -4.2, 2.50, 2.50, 'kiosks', '2f-1ue-central-booth');
  addBox(3, -135.4, -6.85, 3.65, 0.70, 'furniture', '2f-1ue-kidspark-bench');
  addBox(3, -156.5, 13.6, 2.00, 0.58, 'furniture', '2f-1ue-south-bench');
  addBox(3, 4.35, -6.57, 2.80, 1.44, 'furniture', '2f-pr-pokedots-bench');
  addBox(3, 68.5, -11.7, 0.88, 0.40, 'furniture', '2f-hs-twin-bin-nw');
  addBox(3, 102.0, 11.7, 0.88, 0.40, 'furniture', '2f-hs-twin-bin-se');
  addBox(3, 70.2, -11.4, 0.86, 0.38, 'furniture', '2f-sign-bin-hs-nw');
  addCyl(3, -3.8, -3.85, 0.24, 'furniture', '2f-pr-bin-n');
  addCyl(3, -3.8, 3.85, 0.24, 'furniture', '2f-pr-bin-s');
  addBox(3, -124.6, -13.2, 1.20, 2.40, 'furniture', '2f-ow-link-counter');
  addBox(3, -37.5, -12.99, 3.66, 0.96, 'furniture', '2f-ow-seating-pods');

  // 3F Concourse Retained Props: Purple Gallery Benches, Old Wing Linear Bench-Planter, Highstreet Display/Benches & POV-17/18 Props
  for (const [bx, tag] of [
    [-155.3, '3f-gallery-bench-1'], [-158.7, '3f-gallery-bench-2'],
    [-173.8, '3f-gallery-bench-3'], [-177.1, '3f-gallery-bench-4']
  ]) {
    addBox(4, bx, -18.42, 1.32, 0.68, 'furniture', tag);
  }
  addBox(4, -114.5, 3.15, 7.20, 0.54, 'furniture', '3f-ow-linear-planter-bench');
  addBox(4, 67.54, 20.6, 6.93, 1.32, 'furniture', '3f-hs-south-display');
  addBox(4, 80.0, -14.9, 2.60, 0.78, 'furniture', '3f-hs-bench-w');
  addBox(4, 92.0, -14.9, 2.60, 0.78, 'furniture', '3f-hs-bench-e');
  addBox(4, -47.15, 5.4, 1.95, 3.86, 'furniture', '3f-pov17-counter');
  addBox(4, -107.64, -15.5, 1.94, 0.38, 'furniture', '3f-pov18-stand-w');
  addBox(4, -104.03, -15.49, 2.16, 0.41, 'furniture', '3f-pov18-stand-e');
  addBox(4, -103.23, -15.78, 0.84, 0.80, 'furniture', '3f-pov18-planter');
  addBox(4, -160.85, 19.07, 2.10, 0.56, 'furniture', '3f-1ue-south-counter');

  // 5E. AEON LG Promo Island, Jaya Grocer Produce Crates, Cinema Foyers, Celebrity Fitness & Furniture Vignettes (Round-34 synced 1:1!)
  addBox(0, -37.5, 17.6, 3.35, 1.50, 'furniture', 'lg-aeon-promo-island');
  addBox(0, -34.2, 18.0, 1.75, 0.92, 'furniture', 'lg-aeon-trolleys');
  for (const cz of [-11.5, -6.5, 6.5, 11.5]) {
    addBox(0, 171.55, cz, 1.25, 2.30, 'furniture', `lg-jayagrocer-crate-${cz}`);
  }
  addBox(4, -13.5, -7.8, 1.2, 0.36, 'furniture', '3f-celeb-fit-promo');
  addBox(4, -7.5, -8.2, 2.7, 0.85, 'furniture', '3f-celeb-fit-bench-n');
  addBox(4, -11.5, 8.2, 2.7, 0.85, 'furniture', '3f-celeb-fit-bench-s');
  // 3F TGV & 4F GSC Cinema Foyer E-Ticketing Kiosks & Velvet Stanchion Lines (synced 1:1 to mallArchitecture.js:12260, #504)
  addBox(4, -90.5, -20.2, 3.7, 0.56, 'furniture', '3f-tgv-ekiosks');
  addBox(4, -79.4, -19.6, 7.5, 0.32, 'furniture', '3f-tgv-stanchions');
  addBox(5, 49.5, -20.4, 3.7, 0.56, 'furniture', '4f-gsc-ekiosks');
  addBox(5, 60.6, -19.8, 7.5, 0.32, 'furniture', '4f-gsc-stanchions');
  // Luxury Furniture Showroom Vignettes (synced 1:1 to mallArchitecture.js:12595-12599: 3F OV302, 4F OV401 Cellini, 4F OV501 Stanzo!)
  addBox(4, 155.5, -17.6, 3.4, 2.1, 'furniture', '3f-xzqt-vignette');
  addBox(5, 154.5, -17.6, 3.4, 2.1, 'furniture', '4f-cellini-vignette');
  addBox(5, 167.2, -9.5, 2.1, 3.4, 'furniture', '4f-stanzo-vignette');

  // ==========================================================================
  // 6. ICONIC ATTRACTIONS (ALL 7 FLOORS)
  // ==========================================================================
  // 6A. LG (Floor 0): FlowRider Wave Pool, Arapaima Aquarium, Oval Ferrari Turntable (purged phantom lg-estreet-table-1/2!)
  addAABB(0, -182.4, -171.65, -7.85, 7.85, 'attractions', 'lg-flowrider-wavepool');
  addBox(0, -167.6, 5.6, 1.2, 0.9, 'attractions', 'lg-flowrider-surfboards');
  addCyl(0, 46.5, -4.5, 3.22, 'attractions', 'lg-arapaima-aquarium');
  addCyl(0, 138.0, 0.0, 7.35, 'attractions', 'lg-oval-ferrari-plinth');
  addCyl(0, 132.4, 5.4, 0.50, 'attractions', 'lg-oval-ferrari-lectern');
  addBox(0, 130.4, 5.4, 0.74, 0.67, 'attractions', 'lg-oval-ferrari-stand-w');

  // 6B. Ground Floor (Floor 1): Centre Court Pavilion Stage, Old Wing Sephora Island, LUXE G Valet Returns, Giant Chess, Rainforest Waterfall Cliff & Treetop Hut, 1UE Props
  addCyl(1, -74.0, 0.0, 9.55, 'attractions', 'gf-centre-court-pavilion');
  // Compact 4-sided Old Wing GF Sephora Architectural Retail Island (POV-14, #496/#498 — wide 7.6m South Sephora aisle, open Centre Court North & open E/W ends!)
  addAABB(1, -100.0, -90.0, 12.2, 13.8, 'attractions', 'gf-sephora-island');
  // Recessed GF LUXE G Valet side-return walls (COACH West & MICHAEL KORS East, #496 — eliminates G npc#54 brush & keeps wide 9.6m South concourse open!)
  addAABB(1, 72.9, 74.6, 15.6, 22.6, 'walls', 'gf-luxe-valet-coach-return');
  addAABB(1, 84.4, 86.1, 15.6, 22.6, 'walls', 'gf-luxe-valet-mk-return');
  // Synced 1:1 with BOTH GiantChessCourtyard_GF (iconicAttractions.js:2991 at (-149.6, 9.4)) & POV-05 hero chess rail ([-142.5..-135.5, 7.4..15.2])!
  addAABB(1, -152.78, -146.42, 6.20, 12.60, 'attractions', 'gf-giant-chess-enclosure');
  addAABB(1, -142.52, -135.48, 7.43, 15.22, 'attractions', 'gf-pov05-chess-enclosure');
  addOBB(1, 46.5, 8.2, 10.8, 2.6, 0.78, 'attractions', 'gf-rainforest-waterfall-cliff');
  addOBB(1, 20.6, -10.8, 2.8, 1.15, 0.65, 'attractions', 'gf-treetop-checkin');
  addCyl(1, 27.8, -1.68, 0.32, 'attractions', 'gf-koi-feeder');
  // (Purged gf-wilford-ramp-cars deleted in zone-1ue.js:213-239 clear of G616 REHAT~REHAT SPA!)
  addBox(1, -135.5, 16.6, 2.5, 0.85, 'attractions', 'gf-busking-point');
  // GF 1UE Mixue square column + flush Snow King alcove (POV-04, #513 — walkable 360° around!)
  addAABB(1, -169.22, -168.38, 15.42, 17.42, 'attractions', 'gf-mixue-snowking-col');
  // GF 1UE PASAR EATAI hoarding flush along FlowRider South edge (POV-04, #497 — keeps POV-06 (-169.4, 6.6) 0.60m clear!)
  addAABB(1, -180.5, -170.0, 6.20, 6.65, 'walls', 'gf-pasar-eatai-hoarding');
  // GF 1UE MRT Pintu B Link Bridge solid South glass partition (POV-03, #515/#516 — keeps East portal & 1.77m SW T-junction doorway 100% open!)
  addAABB(1, -180.33, -170.20, -13.84, -13.56, 'walls', 'gf-mrt-bridge-south-wall');
  addBox(1, -141.5, -17.8, 0.68, 0.54, 'attractions', 'gf-miltoast-podium');
  addBox(1, -143.2, -18.0, 1.48, 0.56, 'attractions', 'gf-miltoast-planter-w');
  addBox(1, -135.2, -18.0, 1.48, 0.56, 'attractions', 'gf-miltoast-planter-e');

  // 6C. 1F (Floor 2): RollerWa Rink & Vestibule Perimeter + Game On Sports Hub Portal Perimeter
  addEllipse(2, -174.5, 0.0, 5.14, 11.30, 'attractions', '1f-rollerwa-rink');
  addAABB(2, -169.3, -167.0, -8.0, -4.4, 'attractions', '1f-rollerwa-rental');
  addAABB(2, -167.45, -166.55, 3.8, 6.6, 'attractions', '1f-rollerwa-bench');
  // RollerWa vestibule solid return walls (iconicAttractions.js; East entrance facing POV-07 stays OPEN; North +X corner recessed 0.8m for TR-04 RollerWa->GameOn sightline!)
  addAABB(2, -169.35, -168.95, -5.55, 5.55, 'attractions', '1f-rollerwa-vest-back');
  addAABB(2, -169.30, -165.45, -5.70, -5.30, 'attractions', '1f-rollerwa-vest-n');
  addAABB(2, -169.30, -164.65, 5.00, 5.70, 'attractions', '1f-rollerwa-vest-s');
  // Game On Sports Hub portal solid enclosure walls (iconicAttractions.js:4718-4768; central golden rainbow arch stays OPEN!)
  // (Round-30: protruding flankWallL/R flaps removed by @attractions-fixer -> flush side-return walls only!)
  addAABB(2, -176.35, -175.85, -20.20, -15.73, 'attractions', '1f-gameon-vest-w');
  addAABB(2, -165.35, -164.85, -20.20, -15.73, 'attractions', '1f-gameon-vest-e');
  addAABB(2, -176.10, -172.35, -17.50, -17.15, 'attractions', '1f-gameon-seal-l');
  addAABB(2, -168.85, -165.10, -17.35, -17.00, 'attractions', '1f-gameon-seal-r');

  // 6D. 2F (Floor 3): 1UE NextGen 4-Sided Tenant Bay, Relocated WindLab Skydiving Cylinder, PJPAC Box Office & Foyer Perimeter, Starship Galactica Perimeter, Banquette, Saranghae Finger-Heart
  // 2F 1UE NextGen 4-sided tenant bay (#496/#497 — leaves 6.9m North PJPAC promenade z∈[-19.5,-12.6], 25.5m South concourse & open E/W aisles!)
  addAABB(3, -180.0, -155.0, -12.6, -6.5, 'attractions', '2f-nextgen-bay');
  // Relocated S601 WINDLAB cylinder, console & curved bench (#499/#518 — cleanly South of North Promenade & NextGen bay!)
  addCyl(3, -166.5, 10.8, 3.12, 'attractions', '2f-windlab-cylinder');
  addBox(3, -162.85, 10.8, 1.40, 0.50, 'attractions', '2f-windlab-stand');
  addBox(3, -166.5, 6.7, 3.40, 0.88, 'attractions', '2f-windlab-bench');
  // Tucked PJPAC Box Office & West foyer wall (#518 — stale 2f-pjpac-bench-1..4 purged!)
  addAABB(3, -180.0, -178.8, 0.72, 3.68, 'attractions', '2f-pjpac-boxoffice');
  addAABB(3, -182.2, -179.0, -9.20, -0.40, 'attractions', '2f-pjpac-foyer-wall');
  // Starship Galactica 2F shifted into column-free Highstreet bay (#518: sgCx=92.4, sgCz=1.4, rotY=0.08, 11.16m x 5.46m; South entrance open, POV-29 (93.0,7.7) clear!)
  {
    const sgCx = 92.4, sgCz = 1.4, sgRot = 0.08;
    const sgCos = Math.cos(sgRot), sgSin = Math.sin(sgRot);
    const addSgWall = (lx, lz, w, d, tag) => {
      const wx = sgCx + lx * sgCos + lz * sgSin;
      const wz = sgCz - lx * sgSin + lz * sgCos;
      addOBB(3, wx, wz, w, d, sgRot, 'attractions', tag);
    };
    addSgWall(0.0, -2.40, 11.20, 0.45, '2f-starship-back-wall');
    addSgWall(-5.45, 0.22, 0.45, 5.45, '2f-starship-side-w');
    addSgWall(5.45, 0.22, 0.45, 5.45, '2f-starship-side-e');
  }
  addCyl(3, -151.6, 13.8, 1.80, 'attractions', '2f-courtyard-banquette');
  addCyl(3, -140.5, -32.55, 0.85, 'attractions', '2f-saranghae-fingerheart');
  addBox(3, -140.5, -30.74, 2.52, 0.74, 'furniture', '2f-saranghae-bench');
  for (const sx of [-3.65, 3.65]) {
    for (const sz of [-2.65, 2.35]) {
      addCyl(3, -140.5 + sx, -32.2 + sz, 0.46, 'attractions', `2f-saranghae-planter-${sx}-${sz}`);
    }
  }

  // 6E. 3F (Floor 4): PJPAC Stage 1 Theatre 4-Sided Volume, Hologate VR Arena Pod, SKYWALKER Feature Wall
  // (Per #165, 3F-LEDGE Art Gallery partitions/pedestals sit strictly inside behind 3F North storefront z = -22.4!)
  // 3F 1UE PJPAC Stage 1 Theatre 4-sided volume (#496/#497 — leaves 6.45m North purple gallery z∈[-19.45,-13.0], 22m South concourse & open E/W links; 3F-02 at (-159,-2.5) stays clear!)
  addAABB(4, -180.0, -155.0, -13.0, -3.0, 'attractions', '3f-pjpac-theatre');
  // 3F 1UE T601 Hologate VR Arena Pod + Relocated Check-in Desk + TV Pedestal + 2 South Lounge Benches (synced 1:1 to mallArchitecture.js:12430-12460 #702!)
  addAABB(4, -142.60, -135.40, -14.60, -7.40, 'attractions', '3f-hologate-vr-arena');
  addAABB(4, -135.42, -133.85, -12.50, -9.50, 'attractions', '3f-hologate-checkin');
  addBox(4, -134.4, -8.6, 0.44, 1.72, 'attractions', '3f-hologate-tv');
  addBox(4, -136.8, -6.0, 2.60, 0.82, 'attractions', '3f-hologate-bench-e');
  addBox(4, -141.2, -6.0, 2.60, 0.82, 'attractions', '3f-hologate-bench-w');
  // 3F SKYWALKER Terrace North Feature Wall & Planters
  addBox(4, -167.5, -35.15, 6.2, 0.52, 'attractions', '3f-skywalker-sphere-wall');
  addCyl(4, -167.5 - 3.75, -34.75, 0.46, 'attractions', '3f-skywalker-planter-w');
  addCyl(4, -167.5 + 3.75, -34.75, 0.46, 'attractions', '3f-skywalker-planter-e');

  // 6F. 4F (Floor 5): Eat Well Café, EVCS457 EV Chargers
  // (Per #161/#165, EZ501 Camp5 sits strictly behind 4F West wall x = 13.2, and EZ401 Wangsa Bowl,
  //  EZ402 Toy Catchers, EZ502 Diva Karaoke & EZ503 Cross Fire sit behind 4F South glass z = +22.4!)
  addBox(5, 15.6, 8.5, 1.30, 3.4, 'attractions', '4f-eatwell-cafe');
  for (const ex of [163.9, 166.5, 169.1]) {
    addBox(5, ex, -18.3, 0.80, 0.70, 'attractions', `4f-evcs457-${ex}`);
  }

  // 6G. Upper Roof (Floor 6): Secret Garden Beds, Lotus Pond, Glasshouse, Padang Futsal, Baseball Cage, ASCARO Padel, Sunset Lounge
  // Beds 4, 5 & 8 keep a continuous >=2.2m walkable Secret Garden exit corridor along x=13.0..15.4
  // so riders exiting `rainforest-garden-lift` (x=17.5, doorDir=-1) walk straight into the Secret Garden (0 trapped islands)!
  const urGardenBeds = [
    [24.0, -22.4, 15.0, 5.8],
    [46.0, -22.4, 16.0, 5.8],
    [24.0, 22.5, 14.0, 6.5],
    [46.0, 22.5, 16.0, 6.5],
    [16.85, -6.5, 2.8, 4.6],
    [16.85, 6.5, 2.8, 4.6],
    [52.0, 21.5, 10.0, 5.2],
    // 3 foreground limestone planter beds flanking z=-16.8 pergola (kept clear of spawn-secret-garden & West lift corridor!)
    [17.2, -20.6, 3.6, 1.35],
    [16.9, -13.0, 3.3, 1.32],
    [22.8, -20.6, 4.8, 1.35]
  ];
  for (let i = 0; i < urGardenBeds.length; i++) {
    const [bx, bz, bw, bd] = urGardenBeds[i];
    addBox(6, bx, bz, bw, bd, 'attractions', `ur-garden-bed-${i}`);
  }
  // Pergola cedar posts flanking z = -18.7 and z = -14.9 (keeping central walkway z = -16.8 wide open!)
  for (let px = 22.0; px <= 40.0; px += 3.0) {
    addBox(6, px, -18.7, 0.34, 0.34, 'attractions', `ur-pergola-post-n-${px}`);
    addBox(6, px, -14.9, 0.34, 0.34, 'attractions', `ur-pergola-post-s-${px}`);
  }
  addCyl(6, 59.0, 12.5, 4.95, 'attractions', 'ur-lotus-pond');
  // Match 5.30m stone conservatory plinth + 0.15m overhang margin -> cleanly seals the <0.83m wedge against Rainforest void (UR -> 1 single connected island!)
  addCyl(6, 59.0, -12.0, 5.45, 'attractions', 'ur-geodesic-glasshouse');
  // Padang Futsal perimeter net walls (West entry open so visitors can step onto the pitch!)
  addAABB(6, 75.0, 101.2, -19.55, -19.05, 'attractions', 'ur-futsal-net-n');
  addAABB(6, 75.0, 101.2, -4.95, -4.45, 'attractions', 'ur-futsal-net-s');
  addAABB(6, 100.75, 101.25, -19.55, -4.45, 'attractions', 'ur-futsal-net-e');
  // Baseball Cage perimeter net walls + dugout & radar
  addAABB(6, 76.0, 100.3, 22.25, 22.75, 'attractions', 'ur-baseball-net-s');
  addAABB(6, 99.75, 100.25, 4.0, 22.75, 'attractions', 'ur-baseball-net-e');
  addBox(6, 89.0, 2.5, 4.6, 1.4, 'attractions', 'ur-baseball-dugout');
  addBox(6, 77.6, 11.4, 0.9, 0.9, 'attractions', 'ur-baseball-radar');
  // ASCARO Padel Club courts (North/East/West glass walls + South glass walls with 3.2m centered open entrance gates!)
  for (const [cx, tag] of [[133.0, 'ur-padel-court-w'], [154.0, 'ur-padel-court-e']]) {
    addAABB(6, cx - 9.25, cx + 9.25, -26.4, -26.0, 'attractions', `${tag}-n`);
    addAABB(6, cx - 9.25, cx - 1.60, -17.0, -16.6, 'attractions', `${tag}-s-w`);
    addAABB(6, cx + 1.60, cx + 9.25, -17.0, -16.6, 'attractions', `${tag}-s-e`);
    addAABB(6, cx - 9.35, cx - 8.95, -26.4, -16.6, 'attractions', `${tag}-w`);
    addAABB(6, cx + 8.95, cx + 9.35, -26.4, -16.6, 'attractions', `${tag}-e`);
  }
  addBox(6, 128.5, 23.1, 6.4, 1.6, 'attractions', 'ur-sunset-lounge-bar');
  addCyl(6, 166.0, -12.0, 0.45, 'attractions', 'ur-kl-viewfinder');
  // UR Rooftop Solid-Mass Pavilions, Cabanas, Barstools, Goalposts, Benches & Planters (Round-34 Physics Parity!)
  addBox(6, 171.19, -8.26, 3.84, 3.84, 'attractions', 'ur-east-pavilion-n');
  addBox(6, 171.19, 8.14, 3.84, 3.84, 'attractions', 'ur-east-pavilion-s');
  addBox(6, 167.65, -8.2, 0.74, 3.40, 'furniture', 'ur-east-bench-n');
  addBox(6, 167.65, 8.2, 0.74, 3.40, 'furniture', 'ur-east-bench-s');
  addBox(6, 173.69, 3.2, 0.40, 2.20, 'furniture', 'ur-east-bar-s');
  for (const bz of [12.9, 16.5, 20.1]) {
    addBox(6, 97.2, bz, 0.75, 0.64, 'attractions', `ur-baseball-machine-${bz}`);
  }
  addBox(6, 64.18, 6.36, 2.07, 2.09, 'furniture', 'ur-lotus-bench-n');
  addBox(6, 64.18, 18.86, 2.07, 2.09, 'furniture', 'ur-lotus-bench-s');
  addBox(6, 31.3, -26.55, 3.00, 0.74, 'furniture', 'ur-garden-north-bench');
  // Relocated UR Conservatory solid-concrete benches (iconicAttractions.js #699: (59.0,-18.9) & (66.2,-12.4)!)
  addBox(6, 59.0, -18.9, 2.30, 0.85, 'furniture', 'ur-cons-bench-n');
  addBox(6, 66.2, -12.4, 0.85, 2.30, 'furniture', 'ur-cons-bench-e');
  addBox(6, 77.83, -12.0, 1.21, 3.32, 'attractions', 'ur-futsal-goal-w');
  addBox(6, 100.17, -12.0, 1.21, 3.32, 'attractions', 'ur-futsal-goal-e');
  for (const cx of [136.8, 142.0, 147.2]) {
    addBox(6, cx, 22.91, 2.60, 1.06, 'furniture', `ur-sunset-cabana-${cx}`);
    addCyl(6, cx, 21.15, 0.46, 'furniture', `ur-sunset-umbrella-${cx}`);
  }
  for (const sx of [125.8, 127.6, 129.4, 131.2]) {
    addCyl(6, sx, 21.65, 0.24, 'furniture', `ur-barstool-${sx}`);
  }
  for (const [px, pz, w, d, tag] of [
    [24.5, -15.5, 0.87, 0.70, 'ur-fid-planter-nw'],
    [38.0, -18.5, 0.76, 0.44, 'ur-fid-planter-n'],
    [52.5, -15.5, 0.88, 0.75, 'ur-fid-planter-ne'],
    [48.0, 16.5, 0.76, 0.44, 'ur-fid-planter-s']
  ]) {
    addBox(6, px, pz, w, d, 'furniture', tag);
  }

  // Compile every floor's colliders into flat SoA TypedArrays + dense O(1) 4.0m Uniform Grid!
  // Uses Float64Array for exact IEEE-754 bit-for-bit parity with JS numbers + compact Float32Array
  // SoA mirror [type, x0, z0, x1, z1, r] for telemetry/contract inspection.
  for (let f = 0; f < floors.length; f++) {
    const fl = floors[f];
    const list = fl.colliders;
    const n = list.length;
    fl.count = n;

    const typeArr = new Uint8Array(n);
    const catArr = new Uint8Array(n);
    const flagArr = new Uint8Array(n);
    const stamps = new Int32Array(n);
    const p0 = new Float64Array(n);
    const p1 = new Float64Array(n);
    const p2 = new Float64Array(n);
    const p3 = new Float64Array(n);
    const p4 = new Float64Array(n);
    const p5 = new Float64Array(n);
    const soa32 = new Float32Array(n * 6); // [type, x0, z0, x1, z1, r]

    const cMinX = new Int32Array(n);
    const cMaxX = new Int32Array(n);
    const cMinZ = new Int32Array(n);
    const cMaxZ = new Int32Array(n);

    let gMinCX = 0x3fffffff;
    let gMaxCX = -0x3fffffff;
    let gMinCZ = 0x3fffffff;
    let gMaxCZ = -0x3fffffff;

    for (let i = 0; i < n; i++) {
      const c = list[i];
      catArr[i] = CAT_ID[c.category] !== undefined ? CAT_ID[c.category] : 5;
      flagArr[i] = c.tag === 'promenade-2f-esc-well' ? FLAG_PROM_2F_ESC_WELL : 0;

      let minX, maxX, minZ, maxZ;
      const base6 = i * 6;
      if (c.type === 'aabb') {
        typeArr[i] = PRIM_AABB;
        p0[i] = c.minX;
        p1[i] = c.maxX;
        p2[i] = c.minZ;
        p3[i] = c.maxZ;
        minX = c.minX;
        maxX = c.maxX;
        minZ = c.minZ;
        maxZ = c.maxZ;
        soa32[base6] = PRIM_AABB;
        soa32[base6 + 1] = c.minX;
        soa32[base6 + 2] = c.minZ;
        soa32[base6 + 3] = c.maxX;
        soa32[base6 + 4] = c.maxZ;
        soa32[base6 + 5] = 0;
      } else if (c.type === 'cyl') {
        typeArr[i] = PRIM_CYL;
        p0[i] = c.x;
        p1[i] = c.z;
        p2[i] = c.r;
        minX = c.x - c.r;
        maxX = c.x + c.r;
        minZ = c.z - c.r;
        maxZ = c.z + c.r;
        soa32[base6] = PRIM_CYL;
        soa32[base6 + 1] = c.x;
        soa32[base6 + 2] = c.z;
        soa32[base6 + 3] = c.x;
        soa32[base6 + 4] = c.z;
        soa32[base6 + 5] = c.r;
      } else if (c.type === 'ellipse') {
        typeArr[i] = PRIM_ELLIPSE;
        p0[i] = c.cx;
        p1[i] = c.cz;
        p2[i] = c.rx;
        p3[i] = c.rz;
        minX = c.cx - c.rx;
        maxX = c.cx + c.rx;
        minZ = c.cz - c.rz;
        maxZ = c.cz + c.rz;
        soa32[base6] = PRIM_ELLIPSE;
        soa32[base6 + 1] = c.cx;
        soa32[base6 + 2] = c.cz;
        soa32[base6 + 3] = c.rx;
        soa32[base6 + 4] = c.rz;
        soa32[base6 + 5] = Math.max(c.rx, c.rz);
      } else {
        typeArr[i] = PRIM_OBB;
        p0[i] = c.x;
        p1[i] = c.z;
        p2[i] = c.hx;
        p3[i] = c.hz;
        p4[i] = c.cos;
        p5[i] = c.sin;
        const ax = Math.abs(c.cos) * c.hx + Math.abs(c.sin) * c.hz;
        const az = Math.abs(c.sin) * c.hx + Math.abs(c.cos) * c.hz;
        minX = c.x - ax;
        maxX = c.x + ax;
        minZ = c.z - az;
        maxZ = c.z + az;
        soa32[base6] = PRIM_OBB;
        soa32[base6 + 1] = c.x;
        soa32[base6 + 2] = c.z;
        soa32[base6 + 3] = c.hx;
        soa32[base6 + 4] = c.hz;
        soa32[base6 + 5] = Math.hypot(c.hx, c.hz);
      }

      const cx0 = Math.floor(minX * INV_CELL);
      const cx1 = Math.floor(maxX * INV_CELL);
      const cz0 = Math.floor(minZ * INV_CELL);
      const cz1 = Math.floor(maxZ * INV_CELL);
      cMinX[i] = cx0;
      cMaxX[i] = cx1;
      cMinZ[i] = cz0;
      cMaxZ[i] = cz1;
      if (cx0 < gMinCX) gMinCX = cx0;
      if (cx1 > gMaxCX) gMaxCX = cx1;
      if (cz0 < gMinCZ) gMinCZ = cz0;
      if (cz1 > gMaxCZ) gMaxCZ = cz1;
    }

    fl.typeArr = typeArr;
    fl.catArr = catArr;
    fl.flagArr = flagArr;
    fl.stamps = stamps;
    fl.p0 = p0;
    fl.p1 = p1;
    fl.p2 = p2;
    fl.p3 = p3;
    fl.p4 = p4;
    fl.p5 = p5;
    fl.soa32 = soa32;

    if (n === 0) {
      fl.gridMinCX = 0;
      fl.gridMinCZ = 0;
      fl.gridW = 0;
      fl.gridH = 0;
      fl.gridCellsUsed = 0;
      fl.cellStarts = new Int32Array(0);
      fl.cellCounts = new Int32Array(0);
      fl.cellIndices = new Int32Array(0);
      continue;
    }

    const gridW = gMaxCX - gMinCX + 1;
    const gridH = gMaxCZ - gMinCZ + 1;
    const numCells = gridW * gridH;
    const cellCounts = new Int32Array(numCells);

    // Pass 1: count entries per dense 4.0m cell
    for (let i = 0; i < n; i++) {
      const x0 = cMinX[i] - gMinCX;
      const x1 = cMaxX[i] - gMinCX;
      const z0 = cMinZ[i] - gMinCZ;
      const z1 = cMaxZ[i] - gMinCZ;
      for (let gx = x0; gx <= x1; gx++) {
        const rowOff = gx * gridH;
        for (let gz = z0; gz <= z1; gz++) {
          cellCounts[rowOff + gz]++;
        }
      }
    }

    // Pass 2: prefix sum -> O(1) cellStarts + total index buffer size
    const cellStarts = new Int32Array(numCells);
    let totalRefs = 0;
    let usedCells = 0;
    for (let cell = 0; cell < numCells; cell++) {
      const cnt = cellCounts[cell];
      cellStarts[cell] = totalRefs;
      if (cnt > 0) {
        usedCells++;
        totalRefs += cnt;
      }
    }

    // Pass 3: scatter collider indices in exact registration order (100% deterministic parity!)
    const cellIndices = new Int32Array(totalRefs);
    const writeCursor = new Int32Array(cellStarts);
    for (let i = 0; i < n; i++) {
      const x0 = cMinX[i] - gMinCX;
      const x1 = cMaxX[i] - gMinCX;
      const z0 = cMinZ[i] - gMinCZ;
      const z1 = cMaxZ[i] - gMinCZ;
      for (let gx = x0; gx <= x1; gx++) {
        const rowOff = gx * gridH;
        for (let gz = z0; gz <= z1; gz++) {
          const cell = rowOff + gz;
          cellIndices[writeCursor[cell]++] = i;
        }
      }
    }

    fl.gridMinCX = gMinCX;
    fl.gridMinCZ = gMinCZ;
    fl.gridW = gridW;
    fl.gridH = gridH;
    fl.gridCellsUsed = usedCells;
    fl.cellStarts = cellStarts;
    fl.cellCounts = cellCounts;
    fl.cellIndices = cellIndices;
  }

  return floors;
}

// ============================================================================
// COLLISION SYSTEM INSTANCE FACTORY
// ============================================================================
export function createCollisionSystem() {
  const floors = buildCollisionRegistry();
  const escFloorData = buildEscalatorFloorData();

  let queryStamp = 0;

  // Reusable scratch state & zero-GC result containers (zero per-call heap allocations in hot loop!)
  // Initialize float fields to non-Smi doubles (0.5 -> 0.0) so V8 stores unboxed doubles in-object (0 HeapNumbers!)
  const _st = { x: 0.5, z: 0.5 };
  _st.x = 0.0;
  _st.z = 0.0;
  const _flags = {
    blockedByEscalatorTruss: false,
    blockedByElevatorDoor: false,
    insideElevator: null
  };
  const _hitCatsScratch = [];
  const _playerOut = {
    x: 0.5,
    z: 0.5,
    collided: false,
    hitCategories: _hitCatsScratch,
    blockedByEscalatorTruss: false,
    blockedByElevatorDoor: false,
    insideElevator: null
  };
  _playerOut.x = 0.0;
  _playerOut.z = 0.0;
  const _npcOut = { x: 0.5, z: 0.5, collided: false };
  _npcOut.x = 0.0;
  _npcOut.z = 0.0;
  const _safeOut = { x: 0.5, z: 0.5, nudged: false };
  _safeOut.x = 0.0;
  _safeOut.z = 0.0;
  const _safePrev = { x: 0.5, z: 0.5 };
  const _safeNext = { x: 0.5, z: 0.5 };
  const _inspectProbe = { x: 0.5, z: 0.5 };
  const _prevStep = new Float64Array(2);

  // Zero-alloc O(1) dense uniform 4.0m 2D Spatial Hash Grid + SoA primitive resolver
  // Returns hit category bitmask (0 = no hit, bit (1<<catId) set for each hit category)
  function resolveStaticGridMask(floorIdx, st, r, trackMask, activeEscalator = null) {
    const fl = floors[floorIdx];
    if (!fl || fl.count === 0) return 0;

    const pad = r + 0.12;
    let gx0 = Math.floor((st.x - pad) * INV_CELL) - fl.gridMinCX;
    let gx1 = Math.floor((st.x + pad) * INV_CELL) - fl.gridMinCX;
    let gz0 = Math.floor((st.z - pad) * INV_CELL) - fl.gridMinCZ;
    let gz1 = Math.floor((st.z + pad) * INV_CELL) - fl.gridMinCZ;

    const gridW = fl.gridW;
    const gridH = fl.gridH;
    if (gx1 < 0 || gx0 >= gridW || gz1 < 0 || gz0 >= gridH) return 0;
    if (gx0 < 0) gx0 = 0;
    if (gx1 >= gridW) gx1 = gridW - 1;
    if (gz0 < 0) gz0 = 0;
    if (gz1 >= gridH) gz1 = gridH - 1;

    const skip2FPromWell =
      floorIdx === 3 &&
      activeEscalator !== null &&
      (activeEscalator.id === 'pr-up-2' || activeEscalator.id === 'pr-dn-2');

    queryStamp = (queryStamp + 1) & 0x3fffffff;
    if (queryStamp === 0) {
      for (let fi = 0; fi < floors.length; fi++) {
        if (floors[fi].stamps) floors[fi].stamps.fill(0);
      }
      queryStamp = 1;
    }
    const stamp = queryStamp;

    const cellStarts = fl.cellStarts;
    const cellCounts = fl.cellCounts;
    const cellIndices = fl.cellIndices;
    const stamps = fl.stamps;
    const typeArr = fl.typeArr;
    const catArr = fl.catArr;
    const flagArr = fl.flagArr;
    const p0 = fl.p0;
    const p1 = fl.p1;
    const p2 = fl.p2;
    const p3 = fl.p3;
    const p4 = fl.p4;
    const p5 = fl.p5;

    let hitMask = 0;

    for (let gx = gx0; gx <= gx1; gx++) {
      const rowOff = gx * gridH;
      for (let gz = gz0; gz <= gz1; gz++) {
        const cell = rowOff + gz;
        const cnt = cellCounts[cell];
        if (cnt === 0) continue;
        const start = cellStarts[cell];
        const end = start + cnt;
        for (let k = start; k < end; k++) {
          const idx = cellIndices[k];
          if (stamps[idx] === stamp) continue;
          stamps[idx] = stamp;
          if (skip2FPromWell && (flagArr[idx] & FLAG_PROM_2F_ESC_WELL) !== 0) continue;

          const t = typeArr[idx];
          let didHit = false;
          if (t === PRIM_AABB) {
            didHit = pushCircleAABB(st, p0[idx], p1[idx], p2[idx], p3[idx], r);
          } else if (t === PRIM_CYL) {
            didHit = pushCircleCylinder(st, p0[idx], p1[idx], p2[idx], r);
          } else if (t === PRIM_OBB) {
            didHit = pushCircleOBB(st, p0[idx], p1[idx], p2[idx], p3[idx], p4[idx], p5[idx], r);
          } else {
            didHit = pushCircleEllipse(st, p0[idx], p1[idx], p2[idx], p3[idx], r);
          }

          if (didHit) {
            hitMask |= trackMask ? (1 << catArr[idx]) : 1;
          }
        }
      }
    }

    return hitMask;
  }

  function resolveNpcSoftSolid(
    floorIdx,
    st,
    playerRadius,
    npcPositions,
    moveDirX = 0,
    moveDirZ = 0,
    stepLen = 0
  ) {
    if (!npcPositions || npcPositions.length === 0) return false;
    const minDist = playerRadius + 0.30; // Soft-solid personal space (0.72m)
    const minDist2 = minDist * minDist;
    const hasMove = moveDirX !== 0 || moveDirZ !== 0;
    let collided = false;
    for (let i = 0; i < npcPositions.length; i++) {
      const npc = npcPositions[i];
      if (!npc || (npc.floor !== undefined && npc.floor !== floorIdx)) continue;
      const dx = st.x - npc.x;
      const dz = st.z - npc.z;
      const d2 = dx * dx + dz * dz;
      if (d2 >= minDist2) continue;

      if (d2 > 1e-8) {
        const d = Math.sqrt(d2);
        const nx = dx / d;
        const nz = dz / d;
        // Smooth soft-solid radial pushout keeps player outside 0.72m personal space
        const pen = (minDist - d) * 0.85;
        let pushX = nx * pen;
        let pushZ = nz * pen;

        // Subtle deterministic tangential tie-breaker (±0.12 perpendicular deflection)
        // when walking dead-center head-on into an NPC (|cross| < 1e-4, blended cleanly
        // across near-head-on angles) so player smoothly slides around the shopper
        // instead of halting flat at 0.72m!
        if (hasMove) {
          const approachDot = moveDirX * nx + moveDirZ * nz;
          if (approachDot < -0.5) {
            const cross = moveDirX * nz - moveDirZ * nx;
            const absCross = Math.abs(cross);
            if (absCross < 0.35) {
              let side;
              if (absCross >= 1e-4) {
                // -Math.sign(cross) rotates (-nz, nx) outward away from dead-center in all 4 quadrants!
                side = cross > 0 ? -1 : 1;
              } else {
                const seed = typeof npc.id === 'number'
                  ? npc.id
                  : typeof npc.id === 'string' && npc.id.length > 0
                    ? npc.id.charCodeAt(npc.id.length - 1)
                    : i;
                side = (seed & 1) === 0 ? 1 : -1;
              }
              const tx = -nz * side;
              const tz = nx * side;
              // ±0.12 perpendicular deflection factor (smoothly guides around shoulder without penetration)
              const deflect = 0.12 * Math.max(pen * 2.5, Math.min(stepLen, 0.24));
              pushX += tx * deflect;
              pushZ += tz * deflect;
            }
          }
        }

        st.x += pushX;
        st.z += pushZ;
      } else {
        const side = (i & 1) === 0 ? 1 : -1;
        if (hasMove) {
          st.x += -moveDirZ * side * minDist * 0.5;
          st.z += moveDirX * side * minDist * 0.5;
        } else {
          st.x += minDist * 0.5 * side;
        }
      }
      collided = true;
    }
    return collided;
  }

  /**
   * Resolves player movement from `prevPos` to `nextPos` on `floorIdx` with:
   *  - Anti-tunneling substepping (zero wall/balustrade phasing even while sprinting boosted!)
   *  - 3-iteration circle-vs-AABB/OBB/cylinder/ellipse penetration pushout
   *  - Smooth tangential wall sliding (zero jitter, zero corner snagging)
   *  - Vertical escalator truss clearance (< 2.10m) & dynamic elevator door barriers
   *  - Optional player-vs-NPC personal-space soft-solid deflection
   */
  function resolvePlayerMovement(
    floorIdx,
    prevPos,
    nextPos,
    playerRadius = 0.42,
    traversal = null,
    activeEscalator = null,
    npcPositions = null
  ) {
    // Use Float64Array _st2 so V8 never allocates HeapNumbers when passing stepPrevX/Z across calls!
    const fIdx = clamp(floorIdx | 0, 0, FLOORS.length - 1);
    const pX = prevPos ? prevPos.x : nextPos.x;
    const pZ = prevPos ? prevPos.z : nextPos.z;
    const nX = nextPos.x;
    const nZ = nextPos.z;

    const totalDx = nX - pX;
    const totalDz = nZ - pZ;
    // Use Math.sqrt(dx*dx + dz*dz) instead of Math.hypot (zero variadic arg boxing in V8!)
    const moveDist = Math.sqrt(totalDx * totalDx + totalDz * totalDz);
    const moveDirX = moveDist > 1e-6 ? totalDx / moveDist : 0;
    const moveDirZ = moveDist > 1e-6 ? totalDz / moveDist : 0;

    // Substep if displacement exceeds 55% of player radius so thin walls/balustrades can never be tunneled!
    const maxStep = Math.max(0.18, playerRadius * 0.55);
    const steps = moveDist > maxStep ? Math.min(24, Math.ceil(moveDist / maxStep)) : 1;
    const stepLen = moveDist / steps;

    _st.x = pX;
    _st.z = pZ;
    _flags.blockedByEscalatorTruss = false;
    _flags.blockedByElevatorDoor = false;
    _flags.insideElevator = null;

    let collided = false;
    let catMask = 0;
    const stepDx = totalDx / steps;
    const stepDz = totalDz / steps;
    const hasNpcs = npcPositions !== null && npcPositions !== undefined && npcPositions.length > 0;

    for (let s = 1; s <= steps; s++) {
      _prevStep[0] = _st.x;
      _prevStep[1] = _st.z;
      _st.x += stepDx;
      _st.z += stepDz;

      // 3-iteration solid-mass solver for clean multi-wall & corner sliding
      for (let iter = 0; iter < 3; iter++) {
        let iterHit = false;

        const staticMask = resolveStaticGridMask(fIdx, _st, playerRadius, true, activeEscalator);
        if (staticMask !== 0) {
          iterHit = true;
          catMask |= staticMask;
        }
        if (resolveEllipticalVoids(fIdx, _st, playerRadius, activeEscalator)) {
          iterHit = true;
          catMask |= (1 << 4); // voids
        }
        if (resolveEscalators(fIdx, escFloorData, _st, playerRadius, activeEscalator, false, _flags)) {
          iterHit = true;
          catMask |= (1 << 6); // escalators
        }
        if (resolveElevators(fIdx, _st, _prevStep, playerRadius, traversal, false, _flags)) {
          iterHit = true;
          catMask |= (1 << 7); // elevators
        }
        if (hasNpcs) {
          if (resolveNpcSoftSolid(fIdx, _st, playerRadius, npcPositions, moveDirX, moveDirZ, stepLen)) {
            iterHit = true;
            catMask |= (1 << 8); // npcs
          }
        }

        if (iterHit) collided = true;
        else break; // Converged early — zero extra work!
      }
    }

    _hitCatsScratch.length = 0;
    if (catMask !== 0) {
      for (let ci = 0; ci < CAT_NAMES.length; ci++) {
        if ((catMask & (1 << ci)) !== 0) _hitCatsScratch.push(CAT_NAMES[ci]);
      }
    }

    _playerOut.x = _st.x;
    _playerOut.z = _st.z;
    _playerOut.collided = collided;
    _playerOut.blockedByEscalatorTruss = _flags.blockedByEscalatorTruss;
    _playerOut.blockedByElevatorDoor = _flags.blockedByElevatorDoor;
    _playerOut.insideElevator = _flags.insideElevator;
    return _playerOut;
  }

  /**
   * Fast per-floor solid-mass pushout exported for `@malaysian-npcs` (`crowdSystem.js`)
   * Ensures NPCs NEVER walk through columns, kiosks, planters, walls, voids, escalators, or lift shafts!
   * Zero per-call heap allocations (returns reusable `_npcOut` struct — caller reads `.x, .z, .collided` immediately).
   */
  function resolveNpcPosition(floorIdx, x, z, radius = 0.34) {
    const fIdx = clamp(floorIdx | 0, 0, FLOORS.length - 1);
    _st.x = x;
    _st.z = z;
    _prevStep[0] = x;
    _prevStep[1] = z;
    let collided = false;

    for (let iter = 0; iter < 2; iter++) {
      let iterHit = false;
      if (resolveStaticGridMask(fIdx, _st, radius, false, null) !== 0) iterHit = true;
      if (resolveEllipticalVoids(fIdx, _st, radius, null)) iterHit = true;
      if (resolveEscalators(fIdx, escFloorData, _st, radius, null, true, null)) iterHit = true;
      if (resolveElevators(fIdx, _st, _prevStep, radius, null, true, null)) iterHit = true;
      if (iterHit) collided = true;
      else break;
    }

    _npcOut.x = _st.x;
    _npcOut.z = _st.z;
    _npcOut.collided = collided;
    return _npcOut;
  }

  /**
   * Diagnostic inspector: lists every collider intersecting (x, z) with given radius.
   * Uses the dense 4.0m spatial grid for O(1) lookup (falls back cleanly across all analytical constraints).
   */
  function inspectPoint(floorIdx, x, z, radius = 0.42, traversal = null) {
    const fIdx = clamp(floorIdx | 0, 0, FLOORS.length - 1);
    const fl = floors[fIdx];
    const hits = [];
    const probe = _inspectProbe;

    if (fl && fl.count > 0) {
      const pad = radius + 0.12;
      let gx0 = Math.floor((x - pad) * INV_CELL) - fl.gridMinCX;
      let gx1 = Math.floor((x + pad) * INV_CELL) - fl.gridMinCX;
      let gz0 = Math.floor((z - pad) * INV_CELL) - fl.gridMinCZ;
      let gz1 = Math.floor((z + pad) * INV_CELL) - fl.gridMinCZ;

      if (gx1 >= 0 && gx0 < fl.gridW && gz1 >= 0 && gz0 < fl.gridH) {
        if (gx0 < 0) gx0 = 0;
        if (gx1 >= fl.gridW) gx1 = fl.gridW - 1;
        if (gz0 < 0) gz0 = 0;
        if (gz1 >= fl.gridH) gz1 = fl.gridH - 1;

        queryStamp = (queryStamp + 1) & 0x3fffffff;
        if (queryStamp === 0) {
          for (let fi = 0; fi < floors.length; fi++) {
            if (floors[fi].stamps) floors[fi].stamps.fill(0);
          }
          queryStamp = 1;
        }
        const stamp = queryStamp;
        const cellStarts = fl.cellStarts;
        const cellCounts = fl.cellCounts;
        const cellIndices = fl.cellIndices;
        const stamps = fl.stamps;
        const list = fl.colliders;

        for (let gx = gx0; gx <= gx1; gx++) {
          const rowOff = gx * fl.gridH;
          for (let gz = gz0; gz <= gz1; gz++) {
            const cell = rowOff + gz;
            const cnt = cellCounts[cell];
            if (cnt === 0) continue;
            const start = cellStarts[cell];
            const end = start + cnt;
            for (let k = start; k < end; k++) {
              const idx = cellIndices[k];
              if (stamps[idx] === stamp) continue;
              stamps[idx] = stamp;
              const c = list[idx];
              probe.x = x;
              probe.z = z;
              if (resolvePrimitive(probe, c, radius)) {
                hits.push({
                  category: c.category,
                  tag: c.tag,
                  type: c.type,
                  pushDist: Math.hypot(probe.x - x, probe.z - z)
                });
              }
            }
          }
        }
      }
    }

    probe.x = x;
    probe.z = z;
    if (resolveEllipticalVoids(fIdx, probe, radius)) {
      hits.push({
        category: 'voids',
        tag: 'elliptical-void',
        type: 'analytical',
        pushDist: Math.hypot(probe.x - x, probe.z - z)
      });
    }

    probe.x = x;
    probe.z = z;
    if (resolveEscalators(fIdx, escFloorData, probe, radius, null, false, null)) {
      hits.push({
        category: 'escalators',
        tag: 'escalator-solid',
        type: 'analytical',
        pushDist: Math.hypot(probe.x - x, probe.z - z)
      });
    }

    probe.x = x;
    probe.z = z;
    _prevStep[0] = x;
    _prevStep[1] = z;
    if (resolveElevators(fIdx, probe, _prevStep, radius, traversal, false, null)) {
      hits.push({
        category: 'elevators',
        tag: 'elevator-shaft',
        type: 'analytical',
        pushDist: Math.hypot(probe.x - x, probe.z - z)
      });
    }

    return hits;
  }

  /**
   * Safe teleport helper: returns (x, z) UNCHANGED if already valid/clear (preserving
   * exact camera framing for all LEVEL_VERIFICATION_SHOTS!); otherwise gently nudges
   * to the nearest walkable point outside solid colliders.
   */
  function findSafeWalkablePoint(floorIdx, x, z, radius = 0.42, traversal = null) {
    const fIdx = clamp(floorIdx | 0, 0, FLOORS.length - 1);
    _safePrev.x = x;
    _safePrev.z = z;
    _safeNext.x = x;
    _safeNext.z = z;
    const initial = resolvePlayerMovement(fIdx, _safePrev, _safeNext, radius, traversal, null, null);
    if (!initial.collided) {
      _safeOut.x = x;
      _safeOut.z = z;
      _safeOut.nudged = false;
      return { x: _safeOut.x, z: _safeOut.z, nudged: false };
    }

    // Save initial pushout coords BEFORE re-invoking resolvePlayerMovement (which reuses _playerOut!)
    const initX = initial.x;
    const initZ = initial.z;

    // Check if the direct pushout point is now completely clear
    _safePrev.x = initX;
    _safePrev.z = initZ;
    _safeNext.x = initX;
    _safeNext.z = initZ;
    const verify = resolvePlayerMovement(fIdx, _safePrev, _safeNext, radius, traversal, null, null);
    if (!verify.collided) {
      return { x: initX, z: initZ, nudged: true };
    }

    // Small radial spiral fallback (up to 3.2m) for deeply-embedded teleport targets
    for (let dist = 0.4; dist <= 3.2; dist += 0.4) {
      for (let a = 0; a < 12; a++) {
        const ang = (a / 12) * Math.PI * 2;
        const tx = x + Math.cos(ang) * dist;
        const tz = z + Math.sin(ang) * dist;
        _safePrev.x = tx;
        _safePrev.z = tz;
        _safeNext.x = tx;
        _safeNext.z = tz;
        const check = resolvePlayerMovement(fIdx, _safePrev, _safeNext, radius, traversal, null, null);
        if (!check.collided) {
          return { x: tx, z: tz, nudged: true };
        }
      }
    }

    return { x: initX, z: initZ, nudged: true };
  }

  /**
   * Returns complete collider counts per floor & per category for telemetry and QA verification.
   */
  function getColliderStats() {
    const perFloor = {};
    const byCategory = {
      columns: 0,
      kiosks: 0,
      furniture: 0,
      attractions: 0,
      voids: 0,
      walls: 0
    };
    let totalStatic = 0;

    for (let f = 0; f < floors.length; f++) {
      const fl = floors[f];
      const count = fl.count;
      totalStatic += count;
      perFloor[f] = {
        code: fl.code,
        total: count,
        gridCells: fl.gridCellsUsed,
        gridDims: `${fl.gridW}x${fl.gridH}`,
        escalatorsLower: escFloorData[f].lower.length,
        escalatorsUpper: escFloorData[f].upperWells.length,
        ...fl.counts
      };
      for (const k of Object.keys(byCategory)) {
        byCategory[k] += fl.counts[k];
      }
    }

    return {
      totalStatic,
      totalKiosksRegistered: KIOSKS.length,
      totalEscalators: ESCALATOR_BANKS.length,
      totalElevators: ELEVATORS.length,
      spatialBackend: 'soa-uniform-4m-grid',
      byCategory,
      perFloor
    };
  }

  return {
    resolvePlayerMovement,
    resolveNpcPosition,
    resolveNpcSoftSolid,
    findSafeWalkablePoint,
    inspectPoint,
    getColliderStats
  };
}

// ============================================================================
// DEFAULT SINGLETON & DIRECT NAMED EXPORTS
// ============================================================================
let _defaultCollisionSystem = null;

export function getDefaultCollisionSystem() {
  if (!_defaultCollisionSystem) {
    _defaultCollisionSystem = createCollisionSystem();
  }
  return _defaultCollisionSystem;
}

export function resolvePlayerMovement(
  floorIdx,
  prevPos,
  nextPos,
  playerRadius = 0.42,
  traversal = null,
  activeEscalator = null,
  npcPositions = null
) {
  return getDefaultCollisionSystem().resolvePlayerMovement(
    floorIdx,
    prevPos,
    nextPos,
    playerRadius,
    traversal,
    activeEscalator,
    npcPositions
  );
}

export function resolveNpcPosition(floorIdx, x, z, radius = 0.34) {
  return getDefaultCollisionSystem().resolveNpcPosition(floorIdx, x, z, radius);
}

export function findSafeWalkablePoint(floorIdx, x, z, radius = 0.42, traversal = null) {
  return getDefaultCollisionSystem().findSafeWalkablePoint(floorIdx, x, z, radius, traversal);
}

export function inspectPoint(floorIdx, x, z, radius = 0.42, traversal = null) {
  return getDefaultCollisionSystem().inspectPoint(floorIdx, x, z, radius, traversal);
}

export function getColliderStats() {
  return getDefaultCollisionSystem().getColliderStats();
}
