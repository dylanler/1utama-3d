import * as THREE from 'three';
import { FLOORS } from '../data/mallLayout.js';
import { getDefaultCollisionSystem } from './collisionSystem.js';

const EYE_HEIGHT = 1.70;
const PLAYER_RADIUS = 0.42;

export class PlayerController {
  constructor(camera, domElement, traversalSystem, attractions, collisionSystem = null) {
    this.camera = camera;
    this.domElement = domElement;
    this.traversal = traversalSystem;
    this.attractions = attractions;
    this.collisionSystem = collisionSystem || getDefaultCollisionSystem();
    this.playerRadius = PLAYER_RADIUS;

    // Optional provider returning nearby NPC `{ x, z }` positions on the active floor
    // for smooth soft-solid personal-space collision (`setNpcPositionsProvider(fn)`).
    this.npcPositionsProvider = null;

    // Start on 2F Rainbow Suspension Bridge right outside S346 Food District!
    this.floorIndex = 3;
    this.footPos = new THREE.Vector3(38.0, FLOORS[3].y, -10.8);
    this.yaw = Math.PI;
    this.pitch = -0.08;

    this.keys = new Set();
    this.isPointerLocked = false;
    this.isDragging = false;
    this.lastMouse = { x: 0, y: 0 };
    this.modalOpen = false;

    this.touchMove = { x: 0, y: 0 };
    this.bobTimer = 0;
    this.speedBoostTimer = 0;
    this.ridingElevator = null;
    this.activeEscalator = null;
    this.escalatorTravelDir = 0;
    this.clickStartPos = { x: 0, y: 0 };
    this.onCanvasClickInteract = null;

    // Reusable scratch coordinates & NPC list for zero-GC collision resolution every frame
    this._prevPos = { x: 0, y: 0, z: 0 };
    this._candPos = { x: 0, y: 0, z: 0 };
    this._npcScratch = [];

    this.camera.rotation.order = 'YXZ';
    this._syncCamera(0, 0);
    this._bindEvents();
  }

  setCollisionSystem(collisionSystem) {
    if (collisionSystem && typeof collisionSystem.resolvePlayerMovement === 'function') {
      this.collisionSystem = collisionSystem;
    }
  }

  setNpcPositionsProvider(providerFn) {
    this.npcPositionsProvider = typeof providerFn === 'function' ? providerFn : null;
  }

  _bindEvents() {
    if (typeof window === 'undefined' || !this.domElement) return;

    window.addEventListener('keydown', (e) => {
      this.keys.add(e.code);
    });
    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
    });
    window.addEventListener('blur', () => {
      this.keys.clear();
      this.isDragging = false;
    });

    if (typeof document !== 'undefined') {
      document.addEventListener('pointerlockchange', () => {
        this.isPointerLocked = document.pointerLockElement === this.domElement;
      });
    }

    this.domElement.addEventListener('mousedown', (e) => {
      if (this.modalOpen) return;
      if (e.button === 0) {
        this.isDragging = true;
        this.lastMouse.x = e.clientX;
        this.lastMouse.y = e.clientY;
        this.clickStartPos.x = e.clientX;
        this.clickStartPos.y = e.clientY;
      }
    });

    window.addEventListener('mouseup', (e) => {
      if (
        this.isDragging &&
        !this.modalOpen &&
        e.button === 0 &&
        Math.hypot(e.clientX - this.clickStartPos.x, e.clientY - this.clickStartPos.y) < 6 &&
        this.onCanvasClickInteract
      ) {
        this.onCanvasClickInteract();
      }
      this.isDragging = false;
    });

    window.addEventListener('mousemove', (e) => {
      if (this.modalOpen) return;
      if (this.isPointerLocked) {
        this.yaw -= e.movementX * 0.0021;
        this.pitch = THREE.MathUtils.clamp(this.pitch - e.movementY * 0.0019, -1.38, 1.38);
      } else if (this.isDragging) {
        const dx = e.clientX - this.lastMouse.x;
        const dy = e.clientY - this.lastMouse.y;
        this.lastMouse.x = e.clientX;
        this.lastMouse.y = e.clientY;
        this.yaw -= dx * 0.0032;
        this.pitch = THREE.MathUtils.clamp(this.pitch - dy * 0.0028, -1.38, 1.38);
      }
    });
  }

  requestLock() {
    if (!this.modalOpen && this.domElement && this.domElement.requestPointerLock) {
      try {
        const p = this.domElement.requestPointerLock();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      } catch {
        // Drag-look fallback remains active!
      }
    }
  }

  grantCaffeineBoost(seconds = 45) {
    this.speedBoostTimer = Math.max(this.speedBoostTimer, seconds);
  }

  teleportTo(floorIndex, x, z, yaw = 0, pitch = -0.04) {
    this.floorIndex = THREE.MathUtils.clamp(floorIndex, 0, FLOORS.length - 1);
    this.ridingElevator = null;
    this.activeEscalator = null;
    this.escalatorTravelDir = 0;

    // Preserve exact framing for valid points (e.g. all LEVEL_VERIFICATION_SHOTS),
    // while safely nudging out if a target lands inside a solid column/kiosk/wall!
    let targetX = x;
    let targetZ = z;
    if (this.collisionSystem && typeof this.collisionSystem.findSafeWalkablePoint === 'function') {
      const safe = this.collisionSystem.findSafeWalkablePoint(
        this.floorIndex,
        x,
        z,
        this.playerRadius,
        this.traversal
      );
      targetX = safe.x;
      targetZ = safe.z;
    }

    this.footPos.set(targetX, FLOORS[this.floorIndex].y, targetZ);
    this.yaw = yaw;
    this.pitch = pitch;
    this._syncCamera(0, 0);
  }

  _canStandAt(tx, tz) {
    // Symmetric doorDir-aware elevator threshold check + unified solid-mass collision check
    if (this.traversal && this.traversal.elevatorInstances) {
      for (const lift of this.traversal.elevatorInstances) {
        const hd = lift.cabDepth * 0.46;
        const doorDir = lift.doorDir || 1;
        const minX = doorDir > 0 ? lift.x - lift.cabWidth * 0.45 : lift.x - lift.cabWidth * 0.95;
        const maxX = doorDir > 0 ? lift.x + lift.cabWidth * 0.95 : lift.x + lift.cabWidth * 0.45;
        if (tx >= minX && tx <= maxX && Math.abs(tz - lift.z) <= hd) {
          if (this.ridingElevator === lift) return true;
          if (lift.doorOpenAmount >= 0.55 && Math.abs(lift.currentY - this.footPos.y) < 0.85) return true;
        }
      }
    }

    const escHit = this.traversal
      ? this.traversal.getEscalatorConveyor(tx, this.footPos.y, tz)
      : null;
    if (escHit) return true;

    const res = this.collisionSystem.resolvePlayerMovement(
      this.floorIndex,
      { x: tx, y: this.footPos.y, z: tz },
      { x: tx, y: this.footPos.y, z: tz },
      this.playerRadius,
      this.traversal,
      this.activeEscalator,
      null
    );
    return !res.collided;
  }

  _collectNearbyNpcs() {
    if (!this.npcPositionsProvider) return null;
    try {
      // Reuse _npcScratch when paired with crowd.getActiveNpcPositions(floorIdx, outArr) for zero per-frame GC,
      // while remaining compatible with custom 3/4-arg providers `(floorIdx, x, z, maxRange)`.
      const list = this.npcPositionsProvider.length <= 2
        ? this.npcPositionsProvider(this.floorIndex, this._npcScratch)
        : this.npcPositionsProvider(this.floorIndex, this.footPos.x, this.footPos.z, 4.5);
      return Array.isArray(list) && list.length > 0 ? list : null;
    } catch {
      return null;
    }
  }

  update(dt, elapsed) {
    const safeDt = Math.min(Math.max(dt, 0), 0.05);

    if (this.speedBoostTimer > 0) {
      this.speedBoostTimer = Math.max(0, this.speedBoostTimer - safeDt);
    }

    if (this.modalOpen) {
      this._syncCamera(0, elapsed);
      return;
    }

    if (this.keys.has('ArrowLeft')) this.yaw += 1.75 * safeDt;
    if (this.keys.has('ArrowRight')) this.yaw -= 1.75 * safeDt;

    let fwd = 0;
    let strafe = 0;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) fwd += 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) fwd -= 1;
    if (this.keys.has('KeyD')) strafe += 1;
    if (this.keys.has('KeyA')) strafe -= 1;

    fwd += this.touchMove.y;
    strafe += this.touchMove.x;

    const inputLen = Math.hypot(fwd, strafe);
    if (inputLen > 1) {
      fwd /= inputLen;
      strafe /= inputLen;
    }

    const sprinting = this.keys.has('ShiftLeft') || this.keys.has('ShiftRight');
    const boostMult = this.speedBoostTimer > 0 ? 1.28 : 1.0;
    const moveSpeed = (sprinting ? 9.5 : 5.8) * boostMult;

    const sinY = Math.sin(this.yaw);
    const cosY = Math.cos(this.yaw);
    let vx = (-sinY * fwd + cosY * strafe) * moveSpeed;
    const vz = (-cosY * fwd - sinY * strafe) * moveSpeed;

    // Auto-summon any nearby elevator on this floor so its doors open cleanly as the player approaches
    if (this.traversal && this.traversal.elevatorInstances) {
      for (const lift of this.traversal.elevatorInstances) {
        if (this.floorIndex >= lift.minFloor && this.floorIndex <= lift.maxFloor) {
          const distToLift = Math.hypot(this.footPos.x - lift.x, this.footPos.z - lift.z);
          if (distToLift < 6.2 && lift.targetFloor !== this.floorIndex && lift.state === 'open') {
            this.traversal.commandElevator(lift.id, this.floorIndex, true);
          }
        }
      }
    }

    const prevLift = this.ridingElevator;
    const liftNow = this.traversal
      ? this.traversal.getActiveElevatorUnderPlayer(this.footPos.x, this.footPos.y, this.footPos.z)
      : null;
    this.ridingElevator = liftNow;
    if (liftNow && !prevLift && typeof document !== 'undefined' && document.pointerLockElement) {
      // Automatically unlock mouse cursor when stepping inside an elevator so floor buttons are clickable!
      document.exitPointerLock();
    }

    // Inside a moving or door-closed elevator cab: solid cab glass & steel doors strictly contain the player!
    if (liftNow && liftNow.doorOpenAmount < 0.55) {
      const rCab = Math.min(this.playerRadius, 0.34);
      const hw = liftNow.cabWidth * 0.44 - rCab;
      const hd = liftNow.cabDepth * 0.44 - rCab;
      this.footPos.x = THREE.MathUtils.clamp(this.footPos.x + vx * safeDt, liftNow.x - hw, liftNow.x + hw);
      this.footPos.z = THREE.MathUtils.clamp(this.footPos.z + vz * safeDt, liftNow.z - hd, liftNow.z + hd);
      this.footPos.y = liftNow.currentY;
      this.floorIndex = liftNow.currentFloor;
      this.activeEscalator = null;
      this._syncCamera(0, elapsed);
      return;
    }

    let escVx = 0;
    const escBefore = this.traversal
      ? this.traversal.getEscalatorConveyor(this.footPos.x, this.footPos.y, this.footPos.z)
      : null;
    if (escBefore) {
      // Strictly enforce each escalator's true one-way mechanical direction!
      // esc.direction === 1 ALWAYS moves UP (xStart -> xEnd); esc.direction === -1 ALWAYS moves DOWN (xEnd -> xStart).
      const esc = escBefore.esc;
      this.activeEscalator = esc;
      const dirSign = esc.dx >= 0 ? 1 : -1;
      this.escalatorTravelDir = esc.direction * dirSign;
      const destX = esc.direction === 1 ? esc.xEnd : esc.xStart;
      const signedPastDest = (this.footPos.x - destX) * this.escalatorTravelDir;
      if (signedPastDest < 1.15) {
        escVx = this.escalatorTravelDir * 3.15;
      }
      // Prevent walking backwards against the escalator's mechanical direction
      if (vx * escVx < 0) {
        vx = 0;
      }
    } else {
      this.activeEscalator = null;
      this.escalatorTravelDir = 0;
    }

    const dx = (vx + escVx) * safeDt;
    const dz = vz * safeDt;

    this._prevPos.x = this.footPos.x;
    this._prevPos.y = this.footPos.y;
    this._prevPos.z = this.footPos.z;
    this._candPos.x = this.footPos.x + dx;
    this._candPos.y = this.footPos.y;
    this._candPos.z = this.footPos.z + dz;

    // Unified Solid-Mass Physics Resolution: 3-iteration circle-vs-AABB/OBB/cylinder/ellipse
    // with anti-tunneling substepping, smooth tangential wall sliding, escalator truss clearance,
    // dynamic doorDir-aware elevator door barriers, and soft-solid NPC personal space!
    const nearbyNpcs = this.activeEscalator || liftNow ? null : this._collectNearbyNpcs();
    const resolved = this.collisionSystem.resolvePlayerMovement(
      this.floorIndex,
      this._prevPos,
      this._candPos,
      this.playerRadius,
      this.traversal,
      this.activeEscalator,
      nearbyNpcs
    );

    const actualDx = resolved.x - this.footPos.x;
    const actualDz = resolved.z - this.footPos.z;
    this.footPos.x = resolved.x;
    this.footPos.z = resolved.z;

    const escAfter = this.traversal
      ? this.traversal.getEscalatorConveyor(this.footPos.x, this.footPos.y, this.footPos.z)
      : null;
    if (escAfter) {
      this.activeEscalator = escAfter.esc;
      this.footPos.y = escAfter.rampY;
      const frac = (this.footPos.y - escAfter.esc.y0) / escAfter.esc.dy;
      this.floorIndex = frac >= 0.5 ? escAfter.esc.upperFloor : escAfter.esc.lowerFloor;
    } else {
      this.activeEscalator = null;
      const liftAfter = this.traversal
        ? this.traversal.getActiveElevatorUnderPlayer(this.footPos.x, this.footPos.y, this.footPos.z)
        : null;
      if (liftAfter && liftAfter.doorOpenAmount >= 0.55) {
        this.ridingElevator = liftAfter;
        this.footPos.y = liftAfter.currentY;
        this.floorIndex = liftAfter.currentFloor;
      } else {
        this.ridingElevator = null;
        const targetFloorY = FLOORS[this.floorIndex].y;
        this.footPos.y += (targetFloorY - this.footPos.y) * Math.min(1, safeDt * 14);
      }
    }

    // Base head-bob & sprint FOV on ACTUAL physical displacement (so pushing into a solid wall feels truly stopped!)
    const actualSpeed = safeDt > 1e-4 ? Math.hypot(actualDx, actualDz) / safeDt : 0;
    const movingMag = Math.min(1, actualSpeed / 5.8);
    if (movingMag > 0.08 && !escAfter) {
      this.bobTimer += safeDt * (sprinting ? 12.5 : 8.8);
    }
    const bobOffset = movingMag > 0.08 && !escAfter ? Math.sin(this.bobTimer) * 0.036 * movingMag : 0;

    const targetFov = sprinting && movingMag > 0.25 ? 73 : 68;
    if (Math.abs(this.camera.fov - targetFov) > 0.05) {
      this.camera.fov += (targetFov - this.camera.fov) * Math.min(1, safeDt * 8);
      this.camera.updateProjectionMatrix();
    }

    this._syncCamera(bobOffset, elapsed);
  }

  _syncCamera(bobOffset, elapsed) {
    let bridgeSway = 0;
    if (this.attractions) {
      bridgeSway = this.attractions.getRainbowBridgeSwayY(
        this.footPos.x,
        this.footPos.z,
        elapsed,
        this.floorIndex
      );
    }
    this.camera.position.set(
      this.footPos.x,
      this.footPos.y + EYE_HEIGHT + bobOffset + bridgeSway,
      this.footPos.z
    );
    this.camera.rotation.y = this.yaw;
    this.camera.rotation.x = this.pitch;
  }
}
