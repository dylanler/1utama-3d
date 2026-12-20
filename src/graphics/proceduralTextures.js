import * as THREE from 'three';
import { fitFillText, fitStrokeText } from './textFit.js';
import {
  getTierTexScale,
  getTierAnisotropy,
  setTextureQualityTier,
  trackTextureSource,
  createUnifiedSignageAtlas
} from '../engine/textureEngine.js';
import {
  brandStyleOverrides,
  getFidelityFasciaPainter,
  getFidelityBackwallPainter,
  getFidelityKioskSignPainter
} from './fidelity/index.js';

export { fitFillText, fitStrokeText };

let maxAniso = 4;
export function setTextureAnisotropy(renderer) {
  maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy() || 4);
  setTextureQualityTier(undefined, renderer);
}

function finalizeTexture(canvas, { srgb = true, repeatX = 1, repeatY = 1, tag = 'procedural-pbr' } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = Math.min(maxAniso, getTierAnisotropy(undefined, false));
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  trackTextureSource(tex, { tag });
  return tex;
}

function finalizeSignageTexture(canvas, { srgb = true, clamp = true, tag = 'procedural-signage' } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = clamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
  tex.wrapT = clamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
  tex.anisotropy = getTierAnisotropy(undefined, true);
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  tex.userData = { ...(tex.userData || {}), isSignage: true };
  tex.needsUpdate = true;
  trackTextureSource(tex, { tag });
  return tex;
}

function createTexSource(image) {
  const SourceCtor = THREE.TextureSource || THREE.Source;
  return new SourceCtor(image);
}

/**
 * Lightweight repeating THREE.Texture view backed by a shared THREE.TextureSource (0 extra GPU textures / 0 extra uploads
 * across callers using different repeatX/repeatY scales!).
 */
function createSourceTextureView(source, { srgb = true, repeatX = 1, repeatY = 1, clamp = false, aniso = null } = {}) {
  const tex = new THREE.Texture();
  tex.source = source;
  tex.wrapS = clamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
  tex.wrapT = clamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = aniso ?? maxAniso;
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * High-Density Shelf-Packed 2048x2048 Canvas Texture Atlas (Round-28b):
 * Packs standalone non-repeating sign/kiosk/poster/plaque/menu/artwork canvases into shared THREE.Source pages
 * with 4px extruded edge padding (zero mipmap cross-bleed, 1 GPU texture per 2048x2048 page!).
 */
class DynamicShelfAtlas {
  constructor({ atlasW = 2048, atlasH = 2048, pad = 4, srgb = true, aniso = null } = {}) {
    this.atlasW = atlasW;
    this.atlasH = atlasH;
    this.pad = pad;
    this.srgb = srgb;
    this.aniso = aniso;
    this.pages = [];
  }

  _newPage() {
    const canvas = document.createElement('canvas');
    canvas.width = this.atlasW;
    canvas.height = this.atlasH;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.clearRect(0, 0, this.atlasW, this.atlasH);
    const page = {
      canvas,
      ctx,
      source: createTexSource(canvas),
      shelves: [],
      nextY: 0
    };
    this.pages.push(page);
    return page;
  }

  packCanvas(srcCanvas) {
    const sw = srcCanvas.width;
    const sh = srcCanvas.height;
    const p = this.pad;
    const needW = sw + p * 2;
    const needH = sh + p * 2;
    if (needW > this.atlasW || needH > this.atlasH) {
      return finalizeTexture(srcCanvas, { srgb: this.srgb });
    }

    let chosenPage = null;
    let chosenShelf = null;
    for (let pi = 0; pi < this.pages.length; pi++) {
      const page = this.pages[pi];
      for (let si = 0; si < page.shelves.length; si++) {
        const shf = page.shelves[si];
        if (needH <= shf.h && needH >= shf.h * 0.62 && shf.x + needW <= this.atlasW) {
          chosenPage = page;
          chosenShelf = shf;
          break;
        }
      }
      if (chosenShelf) break;
      if (page.nextY + needH <= this.atlasH) {
        chosenPage = page;
        chosenShelf = { y: page.nextY, h: needH, x: 0 };
        page.shelves.push(chosenShelf);
        page.nextY += needH;
        break;
      }
    }
    if (!chosenPage) {
      chosenPage = this._newPage();
      chosenShelf = { y: 0, h: needH, x: 0 };
      chosenPage.shelves.push(chosenShelf);
      chosenPage.nextY = needH;
    }

    const cellX = chosenShelf.x;
    const cellY = chosenShelf.y;
    chosenShelf.x += needW;

    const ctx = chosenPage.ctx;
    ctx.drawImage(srcCanvas, 0, 0, sw, sh, cellX + p, cellY + p, sw, sh);
    if (p > 0) {
      // Extrude 1px borders into gutter padding on all 4 edges & 4 corners to kill mipmap bleed
      ctx.drawImage(srcCanvas, 0, 0, sw, 1, cellX + p, cellY, sw, p);
      ctx.drawImage(srcCanvas, 0, sh - 1, sw, 1, cellX + p, cellY + p + sh, sw, p);
      ctx.drawImage(srcCanvas, 0, 0, 1, sh, cellX, cellY + p, p, sh);
      ctx.drawImage(srcCanvas, sw - 1, 0, 1, sh, cellX + p + sw, cellY + p, p, sh);
      ctx.drawImage(srcCanvas, 0, 0, 1, 1, cellX, cellY, p, p);
      ctx.drawImage(srcCanvas, sw - 1, 0, 1, 1, cellX + p + sw, cellY, p, p);
      ctx.drawImage(srcCanvas, 0, sh - 1, 1, 1, cellX, cellY + p + sh, p, p);
      ctx.drawImage(srcCanvas, sw - 1, sh - 1, 1, 1, cellX + p + sw, cellY + p + sh, p, p);
    }

    const tex = new THREE.Texture();
    tex.source = chosenPage.source;
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.anisotropy = this.aniso ?? maxAniso;
    if (this.srgb) tex.colorSpace = THREE.SRGBColorSpace;
    tex.offset.set(
      (cellX + p) / this.atlasW,
      1 - (cellY + p + sh) / this.atlasH
    );
    tex.repeat.set(sw / this.atlasW, sh / this.atlasH);
    tex.userData = { atlasPacked: true, isSignage: true };
    tex.needsUpdate = true;
    return tex;
  }
}

let sharedSignShelfAtlas = null;
function packIntoSignAtlas(canvas) {
  if (!sharedSignShelfAtlas) {
    const tScale = getTierTexScale();
    const aDim = tScale <= 0.55 ? 1024 : 2048;
    sharedSignShelfAtlas = new DynamicShelfAtlas({
      atlasW: aDim,
      atlasH: aDim,
      pad: 4,
      srgb: true,
      aniso: getTierAnisotropy(undefined, true)
    });
  }
  const tex = sharedSignShelfAtlas.packCanvas(canvas);
  trackTextureSource(tex, { tag: 'sign-shelf-atlas', atlas: true });
  return tex;
}

function hash2(x, y) {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

// Helper to draw text auto-scaled with bespoke brand font family, italic, and custom tracking (letter-spacing)!
function measureTrackedText(ctx, text, tracking = 0) {
  if (!tracking || text.length <= 1) return ctx.measureText(text).width;
  let total = 0;
  for (let i = 0; i < text.length; i++) {
    total += ctx.measureText(text[i]).width + (i < text.length - 1 ? tracking : 0);
  }
  return total;
}

function drawTrackedText(ctx, text, x, y, tracking = 0) {
  if (!tracking || text.length <= 1) {
    ctx.fillText(text, x, y);
    return;
  }
  const totalW = measureTrackedText(ctx, text, tracking);
  const align = ctx.textAlign;
  let curX = x;
  if (align === 'center') curX = x - totalW * 0.5;
  else if (align === 'right') curX = x - totalW;
  ctx.save();
  ctx.textAlign = 'left';
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    ctx.fillText(ch, curX, y);
    curX += ctx.measureText(ch).width + tracking;
  }
  ctx.restore();
}

function isHexLight(hex) {
  if (!hex || typeof hex !== 'string') return false;
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  return 0.299 * r + 0.587 * g + 0.114 * b > 0.52;
}

function fitTextMetrics(
  ctx,
  text,
  maxW,
  maxFontPx,
  weight = '800',
  fontFamily = '"Plus Jakarta Sans", "Segoe UI", Arial, sans-serif',
  tracking = 0,
  italic = false
) {
  let size = maxFontPx;
  const stylePrefix = italic ? 'italic ' : '';
  ctx.font = `${stylePrefix}${weight} ${size}px ${fontFamily}`;
  while (size > 11 && measureTrackedText(ctx, text, tracking * (size / maxFontPx)) > maxW) {
    size -= 1;
    ctx.font = `${stylePrefix}${weight} ${size}px ${fontFamily}`;
  }
  const scaledTracking = tracking * (size / maxFontPx);
  const width = measureTrackedText(ctx, text, scaledTracking);
  return { size, width, tracking: scaledTracking };
}

function fillAutoFitText(
  ctx,
  text,
  x,
  y,
  maxW,
  maxFontPx,
  weight = '800',
  fontFamily = '"Plus Jakarta Sans", "Segoe UI", Arial, sans-serif',
  tracking = 0,
  italic = false
) {
  const { size, tracking: scaledTracking } = fitTextMetrics(ctx, text, maxW, maxFontPx, weight, fontFamily, tracking, italic);
  drawTrackedText(ctx, text, x, y, scaledTracking);
  return size;
}

function drawMarbleVeins(ctx, size, veinColor, alpha = 0.08, count = 18) {
  // Soft organic feathered Crema Marfil mineral wisps (smooth curved clouds — ZERO harsh straight diagonal vector scratches!)
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (let i = 0; i < count; i++) {
    let x = hash2(i, 1.3) * size;
    let y = hash2(i, 7.9) * size;
    const angleBase = hash2(i, 3.7) * Math.PI * 2;
    const pts = [{ x, y }];
    for (let s = 0; s < 8; s++) {
      const a = angleBase + Math.sin(i * 2.1 + s * 0.85) * 0.75 + (hash2(i * 13 + s, 5.1) - 0.5) * 0.65;
      x += Math.cos(a) * (size / 14);
      y += Math.sin(a) * (size / 14);
      pts.push({ x, y });
    }
    // Wide feathered translucent mineral cloud underlay
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let s = 1; s < pts.length - 1; s++) {
      const mx = (pts[s].x + pts[s + 1].x) * 0.5;
      const my = (pts[s].y + pts[s + 1].y) * 0.5;
      ctx.quadraticCurveTo(pts[s].x, pts[s].y, mx, my);
    }
    ctx.strokeStyle = veinColor;
    ctx.globalAlpha = alpha * 0.24 * (0.5 + hash2(i, 9.2) * 0.6);
    ctx.lineWidth = 10 + hash2(i, 2.4) * 18;
    ctx.stroke();

    // Delicate soft hairline mineral filament core
    ctx.globalAlpha = alpha * 0.38 * (0.45 + hash2(i, 4.8) * 0.55);
    ctx.lineWidth = 1.2 + hash2(i, 6.1) * 2.0;
    ctx.stroke();
  }
  ctx.restore();
}

const marbleFloorCache = new Map();
const marbleNormalSourceCache = new Map();
const marbleRoughnessSourceCache = new Map();

export function createMarbleFloorMaps({
  baseHex = '#dcd3c3',
  altHex = '#d0c4b0',
  veinColor = '#8c7252',
  groutColor = '#8d806e',
  tiles = 4,
  baseRoughness = 34, // High-polish UE5 luxury mall marble (0.12-0.26 mottled roughness!)
  repeatX = 0.13,
  repeatY = 0.13
} = {}) {
  const cacheKey = `${baseHex}|${altHex}|${veinColor}|${groutColor}|${tiles}|${baseRoughness}|${repeatX}|${repeatY}`;
  if (marbleFloorCache.has(cacheKey)) return marbleFloorCache.get(cacheKey);

  // Tier-scaled PBR marble maps (512 on Ultra/High, 384 Balanced, 256 Lite) + shared normal & roughness THREE.Sources!
  const tScale = getTierTexScale();
  const size = tScale <= 0.55 ? 256 : 512;
  const step = size / tiles;

  const cAlbedo = document.createElement('canvas');
  cAlbedo.width = cAlbedo.height = size;
  const ctxA = cAlbedo.getContext('2d', { willReadFrequently: true });
  ctxA.fillStyle = baseHex;
  ctxA.fillRect(0, 0, size, size);

  const isWarmMarble = isHexLight(baseHex);
  for (let gx = 0; gx < tiles; gx++) {
    for (let gy = 0; gy < tiles; gy++) {
      const v = hash2(gx + 3, gy + 11);
      const x0 = gx * step;
      const y0 = gy * step;
      const grad = ctxA.createLinearGradient(x0, y0, x0 + step, y0 + step);
      grad.addColorStop(0, v > 0.5 ? baseHex : altHex);
      grad.addColorStop(1, v > 0.5 ? altHex : baseHex);
      ctxA.fillStyle = grad;
      ctxA.fillRect(x0 + 1.5, y0 + 1.5, step - 3, step - 3);
      // Warm creamy travertine mineral undertone & subtle horizontal stone clouding (POV-13..16, POV-27, POV-32)
      if (isWarmMarble) {
        ctxA.fillStyle = v > 0.5 ? 'rgba(236, 212, 174, 0.24)' : 'rgba(226, 198, 158, 0.19)';
        ctxA.fillRect(x0 + 1.5, y0 + 1.5, step - 3, step - 3);
        for (let b = 0; b < 3; b++) {
          const by = y0 + 10 + hash2(gx * 5 + b, gy * 11 + b) * (step - 20);
          ctxA.fillStyle = b % 2 === 0 ? 'rgba(255, 246, 228, 0.22)' : 'rgba(182, 150, 108, 0.14)';
          ctxA.fillRect(x0 + 2, by, step - 4, 4 + b * 2);
        }
      }
      const cx = x0 + step * (0.3 + 0.4 * hash2(gx * 7, gy * 3));
      const cy = y0 + step * (0.3 + 0.4 * hash2(gx * 3, gy * 9));
      const radG = ctxA.createRadialGradient(cx, cy, 6, cx, cy, step * 0.65);
      radG.addColorStop(0, isWarmMarble ? 'rgba(255,248,232,0.22)' : 'rgba(255,250,242,0.16)');
      radG.addColorStop(1, 'rgba(255,250,242,0.0)');
      ctxA.fillStyle = radG;
      ctxA.fillRect(x0 + 1.5, y0 + 1.5, step - 3, step - 3);
      ctxA.strokeStyle = isWarmMarble ? 'rgba(156, 128, 92, 0.14)' : 'rgba(15, 23, 42, 0.08)';
      ctxA.lineWidth = 1.5;
      ctxA.strokeRect(x0 + 2, y0 + 2, step - 4, step - 4);
    }
  }
  drawMarbleVeins(ctxA, size, veinColor, isWarmMarble ? 0.28 : 0.24, 34);
  drawMarbleVeins(ctxA, size, isWarmMarble ? 'rgba(255,248,234,0.56)' : 'rgba(255,255,255,0.72)', 0.14, 18);
  drawMarbleVeins(ctxA, size, isWarmMarble ? 'rgba(142,108,68,0.14)' : 'rgba(40,32,24,0.12)', 0.15, 14);

  ctxA.strokeStyle = groutColor;
  ctxA.lineWidth = 2.5;
  for (let i = 0; i <= tiles; i++) {
    const p = i * step;
    ctxA.beginPath();
    ctxA.moveTo(p, 0);
    ctxA.lineTo(p, size);
    ctxA.moveTo(0, p);
    ctxA.lineTo(size, p);
    ctxA.stroke();
  }

  const safeBase = Math.max(isWarmMarble ? 50 : 36, Math.min(145, baseRoughness));
  const roughKey = `${tiles}|${Math.round(safeBase / 8) * 8}|${size}`;
  let roughSource = marbleRoughnessSourceCache.get(roughKey);
  if (!roughSource) {
    const cRough = document.createElement('canvas');
    cRough.width = cRough.height = size;
    const ctxR = cRough.getContext('2d', { willReadFrequently: true });
    ctxR.fillStyle = `rgb(${safeBase},${safeBase},${safeBase})`;
    ctxR.fillRect(0, 0, size, size);
    for (let gx = 0; gx < tiles; gx++) {
      for (let gy = 0; gy < tiles; gy++) {
        const r = Math.min(158, Math.max(34, safeBase + Math.floor((hash2(gx, gy) - 0.5) * 24)));
        ctxR.fillStyle = `rgb(${r},${r},${r})`;
        ctxR.fillRect(gx * step + 1.5, gy * step + 1.5, step - 3, step - 3);
        const sc = Math.min(180, r + 24);
        const cx = gx * step + step * hash2(gx + 9, gy + 2);
        const cy = gy * step + step * hash2(gx + 5, gy + 8);
        const mg = ctxR.createRadialGradient(cx, cy, 5, cx, cy, step * 0.55);
        mg.addColorStop(0, `rgba(${sc},${sc},${sc},0.40)`);
        mg.addColorStop(1, `rgba(${r},${r},${r},0.0)`);
        ctxR.fillStyle = mg;
        ctxR.fillRect(gx * step + 1.5, gy * step + 1.5, step - 3, step - 3);
      }
    }
    drawMarbleVeins(ctxR, size, 'rgb(118,118,118)', 0.30, 24);
    ctxR.strokeStyle = 'rgb(225,225,225)';
    ctxR.lineWidth = 3;
    for (let i = 0; i <= tiles; i++) {
      const p = i * step;
      ctxR.beginPath();
      ctxR.moveTo(p, 0);
      ctxR.lineTo(p, size);
      ctxR.moveTo(0, p);
      ctxR.lineTo(size, p);
      ctxR.stroke();
    }
    roughSource = createTexSource(cRough);
    marbleRoughnessSourceCache.set(roughKey, roughSource);
  }

  // Share ONE soft anti-aliased normalMap THREE.Source per tile grid count (eliminates duplicate normal uploads & grazing specular speckles!)
  let normSource = marbleNormalSourceCache.get(`${tiles}|${size}`);
  if (!normSource) {
    const cNorm = document.createElement('canvas');
    cNorm.width = cNorm.height = size;
    const ctxN = cNorm.getContext('2d', { willReadFrequently: true });
    ctxN.fillStyle = 'rgb(128,128,255)';
    ctxN.fillRect(0, 0, size, size);
    for (let i = 0; i < tiles; i++) {
      const p = i * step;
      ctxN.fillStyle = 'rgb(112,128,250)';
      ctxN.fillRect(p, 0, 2, size);
      ctxN.fillStyle = 'rgb(144,128,250)';
      ctxN.fillRect(p + step - 2, 0, 2, size);
      ctxN.fillStyle = 'rgb(128,112,250)';
      ctxN.fillRect(0, p, size, 2);
      ctxN.fillStyle = 'rgb(128,144,250)';
      ctxN.fillRect(0, p + step - 2, size, 2);
    }
    drawMarbleVeins(ctxN, size, 'rgb(133,123,252)', 0.10, 18);
    normSource = createTexSource(cNorm);
    marbleNormalSourceCache.set(`${tiles}|${size}`, normSource);
  }

  const roughView = createSourceTextureView(roughSource, { srgb: false, repeatX, repeatY });
  const normView = createSourceTextureView(normSource, { srgb: false, repeatX, repeatY });
  trackTextureSource(roughView, { tag: 'marble-rough-shared' });
  trackTextureSource(normView, { tag: 'marble-norm-shared' });
  const out = {
    map: finalizeTexture(cAlbedo, { srgb: true, repeatX, repeatY, tag: 'marble-albedo' }),
    roughnessMap: roughView,
    normalMap: normView
  };
  marbleFloorCache.set(cacheKey, out);
  return out;
}

/**
 * Authentic 1 Utama District K (1UE) Glossy Off-White/Ivory 600mm Porcelain Floor
 * Dotted ONLY at Alternating Tile Corners with Crisp 14%-Width 45°-Rotated Diamond Cabochons!
 */
const cachedDistrictKMaps = new Map();
export function createDistrictKFloorMaps(repeatX = 0.14, repeatY = 0.14) {
  const cacheKey = `${repeatX}|${repeatY}`;
  if (cachedDistrictKMaps.has(cacheKey)) return cachedDistrictKMaps.get(cacheKey);

  const size = 512;
  const tiles = 8;
  const step = size / tiles; // 64px per 600mm porcelain tile

  const cA = document.createElement('canvas');
  cA.width = cA.height = size;
  const ctxA = cA.getContext('2d', { willReadFrequently: true });

  const cR = document.createElement('canvas');
  cR.width = cR.height = size;
  const ctxR = cR.getContext('2d', { willReadFrequently: true });

  const cN = document.createElement('canvas');
  cN.width = cN.height = size;
  const ctxN = cN.getContext('2d', { willReadFrequently: true });

  // Pale warm-taupe recessed porcelain grout underlay
  ctxA.fillStyle = '#ccc5b8';
  ctxA.fillRect(0, 0, size, size);
  ctxR.fillStyle = 'rgb(212,212,212)';
  ctxR.fillRect(0, 0, size, size);
  ctxN.fillStyle = 'rgb(128,128,255)';
  ctxN.fillRect(0, 0, size, size);

  const ivories = ['#f3f0e8', '#efeae0', '#f5f2ea', '#ebe6dc'];
  for (let gx = 0; gx < tiles; gx++) {
    for (let gy = 0; gy < tiles; gy++) {
      const x0 = gx * step;
      const y0 = gy * step;
      const h = hash2(gx + 5.3, gy + 17.7);
      ctxA.fillStyle = ivories[Math.floor(h * ivories.length) % ivories.length];
      ctxA.fillRect(x0 + 1, y0 + 1, step - 2, step - 2);

      // Subtle glossy porcelain micro-sheen & fine stone mineral variation
      const grad = ctxA.createLinearGradient(x0, y0, x0 + step, y0 + step);
      grad.addColorStop(0, 'rgba(255,255,255,0.10)');
      grad.addColorStop(1, 'rgba(130,120,104,0.06)');
      ctxA.fillStyle = grad;
      ctxA.fillRect(x0 + 1, y0 + 1, step - 2, step - 2);

      for (let s = 0; s < 5; s++) {
        const sx = x0 + 4 + hash2(gx * 11 + s, gy * 7 + 1) * (step - 8);
        const sy = y0 + 4 + hash2(gx * 7 + 3, gy * 13 + s) * (step - 8);
        ctxA.fillStyle = s % 2 === 0 ? 'rgba(255,255,255,0.14)' : 'rgba(148,138,122,0.09)';
        ctxA.fillRect(sx, sy, 2, 2);
      }

      // Glossy low-roughness porcelain tile body with subtle per-tile gloss variation
      const rVal = Math.floor(30 + h * 12);
      ctxR.fillStyle = `rgb(${rVal},${rVal},${rVal})`;
      ctxR.fillRect(x0 + 1.5, y0 + 1.5, step - 3, step - 3);

      // Delicate micro-bevel around each 600mm porcelain tile
      ctxN.fillStyle = 'rgb(110,128,248)';
      ctxN.fillRect(x0 + 1, y0 + 1, 2, step - 2);
      ctxN.fillStyle = 'rgb(146,128,248)';
      ctxN.fillRect(x0 + step - 3, y0 + 1, 2, step - 2);
      ctxN.fillStyle = 'rgb(128,110,248)';
      ctxN.fillRect(x0 + 1, y0 + 1, step - 2, 2);
      ctxN.fillStyle = 'rgb(128,146,248)';
      ctxN.fillRect(x0 + 1, y0 + step - 3, step - 2, 2);
    }
  }

  // Authentic 1UE alternating-corner 14%-width 45°-rotated diamond cabochons (seamlessly wrapped across edges!)
  const cabochons = ['#1e3a5f', '#d4a024', '#c95434', '#2b7a8c'];
  const side = step * 0.145; // ~9.3px square rotated 45° (14.5% of tile width)
  const half = side * 0.5;
  for (let vx = 0; vx <= tiles; vx++) {
    for (let vy = 0; vy <= tiles; vy++) {
      const wx = vx % tiles;
      const wy = vy % tiles;
      if ((wx + wy) % 2 !== 0) continue;
      const cx = vx * step;
      const cy = vy * step;
      const col = cabochons[(wx * 3 + wy * 5) % cabochons.length];

      ctxA.save();
      ctxA.translate(cx, cy);
      ctxA.rotate(Math.PI / 4);
      ctxA.fillStyle = '#b9b1a3';
      ctxA.fillRect(-half - 1.1, -half - 1.1, side + 2.2, side + 2.2);
      ctxA.fillStyle = col;
      ctxA.fillRect(-half, -half, side, side);
      ctxA.fillStyle = 'rgba(255,255,255,0.16)';
      ctxA.fillRect(-half, -half, side * 0.48, side * 0.48);
      ctxA.restore();

      ctxR.save();
      ctxR.translate(cx, cy);
      ctxR.rotate(Math.PI / 4);
      ctxR.fillStyle = 'rgb(205,205,205)';
      ctxR.fillRect(-half - 1.1, -half - 1.1, side + 2.2, side + 2.2);
      ctxR.fillStyle = 'rgb(52,52,52)';
      ctxR.fillRect(-half, -half, side, side);
      ctxR.restore();

      ctxN.save();
      ctxN.translate(cx, cy);
      ctxN.rotate(Math.PI / 4);
      ctxN.strokeStyle = 'rgb(104,104,242)';
      ctxN.lineWidth = 1.6;
      ctxN.strokeRect(-half, -half, side, side);
      ctxN.restore();
    }
  }

  const maps = {
    map: finalizeTexture(cA, { srgb: true, repeatX, repeatY }),
    roughnessMap: finalizeTexture(cR, { srgb: false, repeatX, repeatY }),
    normalMap: finalizeTexture(cN, { srgb: false, repeatX, repeatY })
  };
  cachedDistrictKMaps.set(cacheKey, maps);
  return maps;
}

const cachedCeilingSoffitMaps = new Map();
const ceilingAuxSourceCache = new Map();
export function createCeilingSoffitMaps({
  baseHex = '#d5dce4',
  lightHex = '#ffebc0',
  baffleWood = false,
  repeatX = 0.06,
  repeatY = 0.06
} = {}) {
  const cacheKey = `${baseHex}|${lightHex}|${baffleWood ? 1 : 0}|${repeatX}|${repeatY}`;
  if (cachedCeilingSoffitMaps.has(cacheKey)) return cachedCeilingSoffitMaps.get(cacheKey);

  const size = 512;
  const outSize = getTierTexScale() <= 0.55 ? 256 : 512;
  const sc = outSize / size;
  const cA = document.createElement('canvas');
  cA.width = cA.height = outSize;
  const ctx = cA.getContext('2d', { willReadFrequently: true });
  if (sc !== 1) ctx.scale(sc, sc);

  const cE = document.createElement('canvas');
  cE.width = cE.height = outSize;
  const ctxE = cE.getContext('2d', { willReadFrequently: true });
  if (sc !== 1) ctxE.scale(sc, sc);
  ctxE.fillStyle = '#000000';
  ctxE.fillRect(0, 0, size, size);

  const auxKey = `${baffleWood ? 'wood' : 'coffer'}|${outSize}`;
  let aux = ceilingAuxSourceCache.get(auxKey);
  const needAux = !aux;
  let cN = null, ctxN = null, cR = null, ctxR = null;
  if (needAux) {
    cN = document.createElement('canvas');
    cN.width = cN.height = outSize;
    ctxN = cN.getContext('2d', { willReadFrequently: true });
    if (sc !== 1) ctxN.scale(sc, sc);
    ctxN.fillStyle = 'rgb(128,128,255)';
    ctxN.fillRect(0, 0, size, size);

    cR = document.createElement('canvas');
    cR.width = cR.height = outSize;
    ctxR = cR.getContext('2d', { willReadFrequently: true });
    if (sc !== 1) ctxR.scale(sc, sc);
    ctxR.fillStyle = 'rgb(184,184,184)';
    ctxR.fillRect(0, 0, size, size);
  } else {
    // Lightweight no-op sink so existing baffle/coffer drawing code never allocates duplicate normal/roughness maps!
    const noop = () => {};
    ctxN = ctxR = { fillStyle: '', fillRect: noop, beginPath: noop, arc: noop, fill: noop };
  }

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);

  if (baffleWood) {
    // Authentic 1 Utama New Wing linear warm oak acoustic timber baffles with clean recessed linear light troughs!
    for (let y = 0; y < size; y += 16) {
      const shade = 0.90 + hash2(y, 3.1) * 0.20;
      ctx.fillStyle = `rgb(${Math.floor(156 * shade)},${Math.floor(108 * shade)},${Math.floor(66 * shade)})`;
      ctx.fillRect(0, y, size, 9);
      ctx.fillStyle = `rgb(${Math.floor(188 * shade)},${Math.floor(136 * shade)},${Math.floor(88 * shade)})`;
      ctx.fillRect(0, y + 1, size, 1.5);
      ctx.fillStyle = '#1d150f';
      ctx.fillRect(0, y + 9, size, 7);

      ctxN.fillStyle = 'rgb(128,86,238)';
      ctxN.fillRect(0, y, size, 2);
      ctxN.fillStyle = 'rgb(128,170,238)';
      ctxN.fillRect(0, y + 7, size, 2);

      ctxR.fillStyle = 'rgb(122,122,122)';
      ctxR.fillRect(0, y, size, 9);
      ctxR.fillStyle = 'rgb(238,238,238)';
      ctxR.fillRect(0, y + 9, size, 7);
    }
    for (const ly of [128, 384]) {
      ctx.fillStyle = '#fff8e6';
      ctx.fillRect(0, ly - 3, size, 6);
      const lg = ctxE.createLinearGradient(0, ly - 18, 0, ly + 18);
      lg.addColorStop(0, 'rgba(0,0,0,0)');
      lg.addColorStop(0.5, lightHex);
      lg.addColorStop(1, 'rgba(0,0,0,0)');
      ctxE.fillStyle = lg;
      ctxE.fillRect(0, ly - 18, size, 36);
    }
    // Subtle dark linear HVAC return slot between baffle runs
    ctx.fillStyle = '#15181e';
    ctx.fillRect(0, 253, size, 6);
  } else {
    // Authentic Real 1 Utama Multi-Tier Smooth Drywall Coffers + Parallel Linear Charcoal HVAC Slot Diffusers
    // + Paired Twin-Gimbal Black-Baffle Round Downlight Cans + Tiny Recessed Sprinkler Heads (ZERO blocky 2x2 glowing squares!)

    // 1. Subtle architectural drywall gypsum plaster grain (smooth & matte)
    for (let i = 0; i < 180; i++) {
      const gx = hash2(i, 1.7) * size;
      const gy = hash2(i, 9.3) * size;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(60,55,48,0.035)';
      ctx.fillRect(gx, gy, 18, 12);
    }

    // 2. Smooth stepped longitudinal multi-tier architectural drywall coffer tray with soft recessed cove shadow gradients
    // Outer dropped soffit bands (y: 0..66, 446..512) -> Mid recessed shelf (66..118, 394..446) -> Upper vaulted drywall center (118..394)
    ctx.fillStyle = 'rgba(255, 252, 246, 0.22)';
    ctx.fillRect(0, 66, size, 380);
    ctx.fillStyle = 'rgba(255, 254, 250, 0.16)';
    ctx.fillRect(0, 118, size, 276);

    // Soft indirect shadow gradients along the stepped drywall tiers (gives true 3D depth without boxy square outlines!)
    const drawSoftTierShadow = (yEdge, dir) => {
      const g = ctx.createLinearGradient(0, yEdge, 0, yEdge + dir * 28);
      g.addColorStop(0, 'rgba(32, 38, 48, 0.18)');
      g.addColorStop(0.35, 'rgba(32, 38, 48, 0.06)');
      g.addColorStop(1, 'rgba(32, 38, 48, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, dir > 0 ? yEdge : yEdge - 28, size, 28);

      // Subtle architectural gypsum corner bead normal step
      ctxN.fillStyle = dir > 0 ? 'rgb(128,158,242)' : 'rgb(128,98,242)';
      ctxN.fillRect(0, yEdge - 2, size, 4);
    };
    drawSoftTierShadow(66, 1);
    drawSoftTierShadow(446, -1);
    drawSoftTierShadow(118, 1);
    drawSoftTierShadow(394, -1);

    // Gentle continuous recessed warm indirect cove LED wash tucked inside the upper coffer lip
    for (const [cy, dir] of [[68, 1], [444, -1]]) {
      const cg = ctxE.createLinearGradient(0, cy, 0, cy + dir * 32);
      cg.addColorStop(0, lightHex);
      cg.addColorStop(0.32, 'rgba(255, 236, 198, 0.36)');
      cg.addColorStop(1, 'rgba(0,0,0,0)');
      ctxE.fillStyle = cg;
      ctxE.fillRect(0, dir > 0 ? cy : cy - 32, size, 32);
    }

    // 3. Parallel dark-charcoal linear architectural HVAC slot diffusers (twin-slot continuous air-conditioning runners)
    const drawLinearHvacDiffuser = (yCenter, dual = true) => {
      const totalH = dual ? 10 : 5;
      const yTop = yCenter - totalH * 0.5;
      ctx.fillStyle = '#d2cec6';
      ctx.fillRect(0, yTop - 2, size, totalH + 4);
      ctx.fillStyle = '#181c24';
      ctx.fillRect(0, yTop, size, totalH);
      if (dual) {
        // Slim brushed aluminum center airflow divider vane
        ctx.fillStyle = '#6c7482';
        ctx.fillRect(0, yCenter - 1, size, 2);
      }
      ctxR.fillStyle = 'rgb(236,236,236)';
      ctxR.fillRect(0, yTop, size, totalH);
      ctxN.fillStyle = 'rgb(128,82,238)';
      ctxN.fillRect(0, yTop - 1, size, 2);
      ctxN.fillStyle = 'rgb(128,174,238)';
      ctxN.fillRect(0, yTop + totalH - 1, size, 2);
    };
    drawLinearHvacDiffuser(30, true);
    drawLinearHvacDiffuser(482, true);
    drawLinearHvacDiffuser(256, false);

    // 4. Paired twin-gimbal black-baffle round recessed architectural downlight cans (realistic pairs, ZERO white polka blobs!)
    const twinPairs = [
      [116, 180], [372, 180],
      [116, 332], [372, 332]
    ];
    for (const [px, py] of twinPairs) {
      // Flush matte-white twin architectural mounting plate
      ctx.fillStyle = 'rgba(24, 30, 40, 0.16)';
      ctx.fillRect(px - 15, py - 12, 54, 24);
      ctx.fillStyle = '#ece8e0';
      ctx.fillRect(px - 14, py - 11, 52, 22);
      ctxR.fillStyle = 'rgb(148,148,148)';
      ctxR.fillRect(px - 14, py - 11, 52, 22);

      for (const cx of [px, px + 24]) {
        // Recessed deep black anti-glare conical baffle
        ctx.fillStyle = '#161a22';
        ctx.beginPath();
        ctx.arc(cx, py, 8.2, 0, Math.PI * 2);
        ctx.fill();
        // Inner dark metallic reflector step
        ctx.strokeStyle = '#333b48';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(cx, py, 6.0, 0, Math.PI * 2);
        ctx.stroke();
        // Crisp warm-white focused gimbal LED optic core
        ctx.fillStyle = '#fff9eb';
        ctx.beginPath();
        ctx.arc(cx, py, 3.6, 0, Math.PI * 2);
        ctx.fill();

        ctxR.fillStyle = 'rgb(225,225,225)';
        ctxR.beginPath();
        ctxR.arc(cx, py, 8.2, 0, Math.PI * 2);
        ctxR.fill();

        // Controlled warm emissive lens glow (tight optical beam, zero oversized white disc!)
        const dg = ctxE.createRadialGradient(cx, py, 1, cx, py, 19);
        dg.addColorStop(0, '#ffffff');
        dg.addColorStop(0.24, '#fff2cf');
        dg.addColorStop(0.55, 'rgba(255, 226, 168, 0.34)');
        dg.addColorStop(1, 'rgba(0,0,0,0)');
        ctxE.fillStyle = dg;
        ctxE.beginPath();
        ctxE.arc(cx, py, 19, 0, Math.PI * 2);
        ctxE.fill();
      }
    }

    // 5. Tiny recessed brushed-chrome fire-sprinkler heads spaced across the drywall field
    const sprinklers = [
      [256, 146], [256, 366],
      [44, 212], [468, 212],
      [44, 300], [468, 300]
    ];
    for (const [sx, sy] of sprinklers) {
      ctx.fillStyle = '#b4bcc6';
      ctx.beginPath();
      ctx.arc(sx, sy, 3.0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#262c36';
      ctx.beginPath();
      ctx.arc(sx, sy, 1.3, 0, Math.PI * 2);
      ctx.fill();
      ctxR.fillStyle = 'rgb(76,76,76)';
      ctxR.beginPath();
      ctxR.arc(sx, sy, 3.0, 0, Math.PI * 2);
      ctxR.fill();
    }
  }

  if (needAux) {
    aux = { normSource: createTexSource(cN), roughSource: createTexSource(cR) };
    ceilingAuxSourceCache.set(auxKey, aux);
  }
  const normView = createSourceTextureView(aux.normSource, { srgb: false, repeatX, repeatY });
  const roughView = createSourceTextureView(aux.roughSource, { srgb: false, repeatX, repeatY });
  trackTextureSource(normView, { tag: 'ceiling-norm-shared' });
  trackTextureSource(roughView, { tag: 'ceiling-rough-shared' });
  const maps = {
    map: finalizeTexture(cA, { srgb: true, repeatX, repeatY, tag: 'ceiling-albedo' }),
    emissiveMap: finalizeTexture(cE, { srgb: true, repeatX, repeatY, tag: 'ceiling-emissive' }),
    normalMap: normView,
    roughnessMap: roughView
  };
  cachedCeilingSoffitMaps.set(cacheKey, maps);
  return maps;
}

/**
 * Architectural Fluted Travertine & Champagne-Granite Column Maps (Kills flat smooth white cylinder tubes!)
 */
let cachedFlutedColMaps = null;
export function createFlutedColumnMaps() {
  if (cachedFlutedColMaps) return cachedFlutedColMaps;
  const size = 512;
  const cA = document.createElement('canvas');
  cA.width = cA.height = size;
  const ctxA = cA.getContext('2d', { willReadFrequently: true });

  const cN = document.createElement('canvas');
  cN.width = cN.height = size;
  const ctxN = cN.getContext('2d', { willReadFrequently: true });

  const cR = document.createElement('canvas');
  cR.width = cR.height = size;
  const ctxR = cR.getContext('2d', { willReadFrequently: true });

  const flutes = 24;
  const fw = size / flutes;
  for (let i = 0; i < flutes; i++) {
    const x0 = i * fw;
    // Subtle travertine champagne-ivory fluted shading
    const gA = ctxA.createLinearGradient(x0, 0, x0 + fw, 0);
    gA.addColorStop(0.0, '#b8afa2');
    gA.addColorStop(0.22, '#e2dad0');
    gA.addColorStop(0.50, '#ece5dc');
    gA.addColorStop(0.78, '#dcd3c7');
    gA.addColorStop(1.0, '#ada395');
    ctxA.fillStyle = gA;
    ctxA.fillRect(x0, 0, fw + 0.5, size);

    // Fluted cylindrical groove normal map
    const gN = ctxN.createLinearGradient(x0, 0, x0 + fw, 0);
    gN.addColorStop(0.0, 'rgb(64,128,232)');
    gN.addColorStop(0.5, 'rgb(128,128,255)');
    gN.addColorStop(1.0, 'rgb(192,128,232)');
    ctxN.fillStyle = gN;
    ctxN.fillRect(x0, 0, fw + 0.5, size);

    // Satin ridges, slightly rougher recessed flutes
    const gR = ctxR.createLinearGradient(x0, 0, x0 + fw, 0);
    gR.addColorStop(0.0, 'rgb(155,155,155)');
    gR.addColorStop(0.5, 'rgb(76,76,76)');
    gR.addColorStop(1.0, 'rgb(155,155,155)');
    ctxR.fillStyle = gR;
    ctxR.fillRect(x0, 0, fw + 0.5, size);
  }

  // Horizontal architectural stone cladding reveal seams (clean travertine flutes — ZERO conflicting diagonal scratches!)
  for (let y = 0; y < size; y += 128) {
    ctxA.fillStyle = 'rgba(28, 24, 20, 0.32)';
    ctxA.fillRect(0, y, size, 3);
    ctxN.fillStyle = 'rgb(128,72,235)';
    ctxN.fillRect(0, y, size, 3);
    ctxN.fillStyle = 'rgb(128,184,235)';
    ctxN.fillRect(0, y + 3, size, 3);
    ctxR.fillStyle = 'rgb(210,210,210)';
    ctxR.fillRect(0, y, size, 4);
  }

  cachedFlutedColMaps = {
    map: finalizeTexture(cA, { srgb: true, repeatX: 1, repeatY: 6 }),
    normalMap: finalizeTexture(cN, { srgb: false, repeatX: 1, repeatY: 6 }),
    roughnessMap: finalizeTexture(cR, { srgb: false, repeatX: 1, repeatY: 6 })
  };
  return cachedFlutedColMaps;
}

let cachedShadowTex = null;
export function createContactShadowTexture() {
  if (cachedShadowTex) return cachedShadowTex;
  const size = 128;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
  g.addColorStop(0, 'rgba(4, 7, 14, 0.90)');
  g.addColorStop(0.45, 'rgba(5, 8, 15, 0.50)');
  g.addColorStop(1, 'rgba(6, 9, 16, 0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  cachedShadowTex = new THREE.CanvasTexture(c);
  cachedShadowTex.needsUpdate = true;
  return cachedShadowTex;
}

let cachedTeakSources = null;
const cachedTeakMaps = new Map();
export function createTeakBoardwalkMaps(repeatX = 0.28, repeatY = 0.28) {
  const key = `${repeatX}|${repeatY}`;
  if (cachedTeakMaps.has(key)) return cachedTeakMaps.get(key);

  if (!cachedTeakSources) {
    const size = 512;
    const planks = 8;
    const step = size / planks;

    const cA = document.createElement('canvas');
    cA.width = cA.height = size;
    const ctx = cA.getContext('2d', { willReadFrequently: true });

    const cN = document.createElement('canvas');
    cN.width = cN.height = size;
    const ctxN = cN.getContext('2d', { willReadFrequently: true });
    ctxN.fillStyle = 'rgb(128,128,255)';
    ctxN.fillRect(0, 0, size, size);

    const cR = document.createElement('canvas');
    cR.width = cR.height = size;
    const ctxR = cR.getContext('2d', { willReadFrequently: true });
    ctxR.fillStyle = 'rgb(112,112,112)';
    ctxR.fillRect(0, 0, size, size);

    for (let i = 0; i < planks; i++) {
      const shade = 0.84 + hash2(i, 4.1) * 0.28;
      const y0 = i * step;
      const g = ctx.createLinearGradient(0, y0, size, y0 + step);
      g.addColorStop(0, `rgb(${Math.floor(162 * shade)},${Math.floor(110 * shade)},${Math.floor(66 * shade)})`);
      g.addColorStop(0.5, `rgb(${Math.floor(182 * shade)},${Math.floor(126 * shade)},${Math.floor(76 * shade)})`);
      g.addColorStop(1, `rgb(${Math.floor(148 * shade)},${Math.floor(98 * shade)},${Math.floor(58 * shade)})`);
      ctx.fillStyle = g;
      ctx.fillRect(0, y0, size, step - 4);

      // Rich organic merbau hardwood grain fibers & specular oil variation
      for (let s = 0; s < 26; s++) {
        const gy = y0 + (s / 26) * (step - 5);
        ctx.fillStyle = s % 2 === 0 ? 'rgba(42,20,8,0.18)' : 'rgba(205,148,88,0.11)';
        ctx.fillRect(0, gy, size, 2);
        ctxN.fillStyle = s % 2 === 0 ? 'rgb(128,118,250)' : 'rgb(128,138,250)';
        ctxN.fillRect(0, gy, size, 2);
        const rv = Math.floor(82 + hash2(i * 19 + s, 7.2) * 58);
        ctxR.fillStyle = `rgb(${rv},${rv},${rv})`;
        ctxR.fillRect(0, gy, size, 2.5);
      }
      // Deep recessed plank bevel joint + vertical butt joint
      ctx.fillStyle = '#180d06';
      ctx.fillRect(0, (i + 1) * step - 4, size, 4);
      ctxN.fillStyle = 'rgb(128,72,235)';
      ctxN.fillRect(0, y0, size, 3);
      ctxN.fillStyle = 'rgb(128,184,235)';
      ctxN.fillRect(0, (i + 1) * step - 6, size, 3);
      ctxR.fillStyle = 'rgb(230,230,230)';
      ctxR.fillRect(0, (i + 1) * step - 4, size, 4);

      const buttX = Math.floor(hash2(i, 9.7) * size);
      ctx.fillStyle = '#1c1008';
      ctx.fillRect(buttX, y0, 3, step - 4);
    }
    cachedTeakSources = {
      map: createTexSource(cA),
      normalMap: createTexSource(cN),
      roughnessMap: createTexSource(cR)
    };
  }
  const out = {
    map: createSourceTextureView(cachedTeakSources.map, { srgb: true, repeatX, repeatY }),
    normalMap: createSourceTextureView(cachedTeakSources.normalMap, { srgb: false, repeatX, repeatY }),
    roughnessMap: createSourceTextureView(cachedTeakSources.roughnessMap, { srgb: false, repeatX, repeatY })
  };
  cachedTeakMaps.set(key, out);
  return out;
}

let cachedRoadAsphaltTex = null;
export function createRoadAsphaltTexture() {
  if (cachedRoadAsphaltTex) return cachedRoadAsphaltTex;
  const w = 512;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });

  ctx.fillStyle = '#1e2229';
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 2000; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.08)';
    ctx.fillRect(hash2(i, 1.1) * w, hash2(i, 2.7) * h, 2, 2);
  }
  ctx.fillStyle = '#334155';
  ctx.fillRect(w * 0.47, 0, w * 0.06, h);
  ctx.fillStyle = '#facc15';
  ctx.fillRect(w * 0.465, 0, 4, h);
  ctx.fillRect(w * 0.53, 0, 4, h);
  ctx.fillStyle = '#eab308';
  ctx.fillRect(22, 0, 5, h);
  ctx.fillRect(w - 27, 0, 5, h);

  ctx.fillStyle = '#e2e8f0';
  for (const lx of [w * 0.17, w * 0.32, w * 0.68, w * 0.83]) {
    for (let y = 16; y < h; y += 64) ctx.fillRect(lx - 2, y, 4, 34);
  }
  cachedRoadAsphaltTex = finalizeTexture(canvas, { srgb: true, repeatX: 1, repeatY: 14 });
  return cachedRoadAsphaltTex;
}

/**
 * Procedural Petaling Jaya / Damansara / KL Urban Landscape Ground Texture
 */
let cachedUrbanGroundTex = null;
export function createUrbanGroundTexture() {
  if (cachedUrbanGroundTex) return cachedUrbanGroundTex;
  const size = 512;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d', { willReadFrequently: true });

  // Lush Klang Valley greenery base
  ctx.fillStyle = '#162d20';
  ctx.fillRect(0, 0, size, size);

  // Urban blocks, terrace rooftops & tree canopies
  for (let gx = 0; gx < 8; gx++) {
    for (let gy = 0; gy < 8; gy++) {
      const bx = gx * 64 + 8;
      const by = gy * 64 + 8;
      ctx.fillStyle = (gx + gy) % 2 === 0 ? '#1e3528' : '#24303c';
      ctx.fillRect(bx, by, 48, 48);
      // Terrace roof rows & warm street lights
      for (let r = 0; r < 3; r++) {
        ctx.fillStyle = (gx + r) % 2 === 0 ? '#475569' : '#6b4226';
        ctx.fillRect(bx + 6, by + 6 + r * 14, 36, 9);
      }
    }
  }

  // Arterial PJ highways (LDP / Sprint) with warm amber light streaks
  ctx.fillStyle = '#0f172a';
  for (let p = 0; p < size; p += 64) {
    ctx.fillRect(p, 0, 7, size);
    ctx.fillRect(0, p, size, 7);
    ctx.fillStyle = 'rgba(251, 191, 36, 0.55)';
    ctx.fillRect(p + 2, 0, 2, size);
    ctx.fillRect(0, p + 2, size, 2);
    ctx.fillStyle = '#0f172a';
  }

  cachedUrbanGroundTex = finalizeTexture(c, { srgb: true, repeatX: 28, repeatY: 28 });
  return cachedUrbanGroundTex;
}

/**
 * Procedural Glass Skyscraper Curtain-Wall Mullion & Day/Night Window Textures
 */
const skyscraperCurtainCache = new Map();
export function createSkyscraperCurtainTexture(tintHex = '#4b7fa1', warmHex = '#fde68a') {
  const key = `${tintHex}|${warmHex}`;
  if (skyscraperCurtainCache.has(key)) return skyscraperCurtainCache.get(key);
  const w = 512;
  const h = 1024;

  // Daytime sleek architectural glass curtain wall
  const cDay = document.createElement('canvas');
  cDay.width = w;
  cDay.height = h;
  const ctxD = cDay.getContext('2d', { willReadFrequently: true });

  const dGrad = ctxD.createLinearGradient(0, 0, 0, h);
  dGrad.addColorStop(0, '#7ea5c4');
  dGrad.addColorStop(0.5, tintHex);
  dGrad.addColorStop(1, '#334155');
  ctxD.fillStyle = dGrad;
  ctxD.fillRect(0, 0, w, h);

  // Sunset / Night refined high-rise facade (fine realistic office bays — ZERO chunky SimCity pixel blocks!)
  const cNight = document.createElement('canvas');
  cNight.width = w;
  cNight.height = h;
  const ctxN = cNight.getContext('2d', { willReadFrequently: true });
  const nGrad = ctxN.createLinearGradient(0, 0, 0, h);
  nGrad.addColorStop(0, '#364154');
  nGrad.addColorStop(0.55, '#252f40');
  nGrad.addColorStop(1, '#1a2230');
  ctxN.fillStyle = nGrad;
  ctxN.fillRect(0, 0, w, h);

  const cE = document.createElement('canvas');
  cE.width = w;
  cE.height = h;
  const ctxE = cE.getContext('2d', { willReadFrequently: true });
  ctxE.fillStyle = '#000000';
  ctxE.fillRect(0, 0, w, h);

  for (let row = 0; row < 64; row++) {
    const floorLitBias = hash2(row, 11.3) > 0.35 ? 0.62 : 0.85;
    for (let col = 0; col < 16; col++) {
      const hVal = hash2(col + 3, row + 7);
      const lit = hVal > floorLitBias;
      const wx = col * 32 + 3;
      const wy = row * 16 + 4;
      const skyRef = hash2(col * 5 + 1, row * 3 + 2);
      ctxD.fillStyle = skyRef > 0.55 ? 'rgba(205, 225, 245, 0.55)' : 'rgba(110, 152, 185, 0.52)';
      ctxD.fillRect(wx, wy, 26, 8);

      ctxN.fillStyle = lit
        ? (hVal > 0.86 ? '#fff2cc' : warmHex)
        : 'rgba(148, 174, 204, 0.16)';
      ctxN.fillRect(wx, wy, 26, 7);
      if (lit) {
        ctxE.fillStyle = hVal > 0.86 ? 'rgba(255, 232, 175, 0.42)' : 'rgba(250, 210, 130, 0.28)';
        ctxE.fillRect(wx, wy, 26, 7);
      }
    }
    ctxD.fillStyle = '#475569';
    ctxD.fillRect(0, row * 16, w, 4);
    ctxN.fillStyle = '#18202c';
    ctxN.fillRect(0, row * 16, w, 5);
  }
  for (let col = 0; col <= 16; col++) {
    ctxD.fillStyle = '#64748b';
    ctxD.fillRect(col * 32, 0, 3, h);
    ctxN.fillStyle = '#141a24';
    ctxN.fillRect(col * 32, 0, 3, h);
  }

  const dayTex = finalizeTexture(cDay, { srgb: true, repeatX: 1, repeatY: 1 });
  const out = {
    dayMap: dayTex,
    nightMap: finalizeTexture(cNight, { srgb: true, repeatX: 1, repeatY: 1 }),
    map: dayTex,
    emissiveMap: finalizeTexture(cE, { srgb: true, repeatX: 1, repeatY: 1 })
  };
  skyscraperCurtainCache.set(key, out);
  return out;
}

/**
 * One World Hotel Bandar Utama Authentic Sandstone / Champagne Stepped Resort Facade
 */
let cachedOneWorldHotelMaps = null;
export function createOneWorldHotelTexture() {
  if (cachedOneWorldHotelMaps) return cachedOneWorldHotelMaps;
  const w = 512;
  const h = 512;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d', { willReadFrequently: true });

  const cE = document.createElement('canvas');
  cE.width = w;
  cE.height = h;
  const ctxE = cE.getContext('2d', { willReadFrequently: true });
  ctxE.fillStyle = '#000000';
  ctxE.fillRect(0, 0, w, h);

  // Warm limestone/champagne resort concrete body
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#e5d5bc');
  bg.addColorStop(1, '#c8b290');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Architectural horizontal floor bands + warm hotel room windows
  for (let row = 0; row < 20; row++) {
    const wy = 24 + row * 24;
    ctx.fillStyle = '#a8906c';
    ctx.fillRect(0, wy - 4, w, 4);
    for (let col = 0; col < 12; col++) {
      const wx = 12 + col * 41;
      const lit = hash2(col + 1, row + 5) > 0.45;
      ctx.fillStyle = lit ? '#fef08a' : '#334155';
      ctx.fillRect(wx, wy, 30, 14);
      if (lit) {
        ctxE.fillStyle = 'rgba(254, 240, 138, 0.58)';
        ctxE.fillRect(wx, wy, 30, 14);
      }
    }
  }

  cachedOneWorldHotelMaps = {
    map: finalizeTexture(c, { srgb: true, repeatX: 1, repeatY: 1 }),
    emissiveMap: finalizeTexture(cE, { srgb: true, repeatX: 1, repeatY: 1 })
  };
  return cachedOneWorldHotelMaps;
}

/**
 * Bright Warm Off-White Kiosk Canopy Soffit with 4 Recessed LED Downlights (Fixes pitch-black undersides!)
 */
let cachedKioskSoffit = null;
export function createKioskSoffitTexture() {
  if (cachedKioskSoffit) return cachedKioskSoffit;
  const s = 256;
  const c = document.createElement('canvas');
  c.width = c.height = s;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.fillStyle = '#ebe6dc';
  ctx.fillRect(0, 0, s, s);
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, s - 8, s - 8);
  for (const [lx, ly] of [[68, 68], [188, 68], [68, 188], [188, 188]]) {
    ctx.fillStyle = '#94a3b8';
    ctx.beginPath();
    ctx.arc(lx, ly, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fffbeb';
    ctx.beginPath();
    ctx.arc(lx, ly, 15, 0, Math.PI * 2);
    ctx.fill();
  }
  cachedKioskSoffit = finalizeTexture(c, { srgb: true });
  return cachedKioskSoffit;
}

/**
 * Crisp Branded Signboard Texture (Supports custom aspect width so wide portal banners NEVER stretch!)
 * Cached by exact key & shelf-atlas packed (keeps BELL & ROSS wrapping cylinder standalone!).
 */
const signBoardCache = new Map();
export function createSignBoardTexture(title, sub = '', bgHex = '#0f172a', fgHex = '#ffffff', accentHex = '#fbbf24', w = 512, h = 144) {
  const key = `${title}|${sub}|${bgHex}|${fgHex}|${accentHex}|${w}|${h}`;
  if (signBoardCache.has(key)) return signBoardCache.get(key);
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, w - 8, h - 8);
  ctx.fillStyle = fgHex;
  ctx.textAlign = 'center';
  const safeMaxW = Math.min(w - 44, Math.floor(w * 0.84));
  fillAutoFitText(ctx, title, w * 0.5, sub ? h * 0.46 : h * 0.60, safeMaxW, 42, '800');
  if (sub) {
    ctx.fillStyle = accentHex;
    fillAutoFitText(ctx, sub, w * 0.5, h * 0.78, safeMaxW, 24, '700');
  }
  const isRepeatingCyl = title === 'BELL & ROSS';
  const tex = isRepeatingCyl ? finalizeSignageTexture(c, { srgb: true, clamp: false }) : packIntoSignAtlas(c);
  signBoardCache.set(key, tex);
  return tex;
}

/**
 * maimai DX PRiSM Vibrant Circular Rhythm Beatmap Screen Texture
 */
let cachedMaimaiTex = null;
export function createMaimaiScreenTexture() {
  if (cachedMaimaiTex) return cachedMaimaiTex;
  const s = 256;
  const c = document.createElement('canvas');
  c.width = c.height = s;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  const bg = ctx.createRadialGradient(128, 128, 14, 128, 128, 126);
  bg.addColorStop(0, '#312e81');
  bg.addColorStop(0.6, '#0c4a6e');
  bg.addColorStop(1, '#09090b');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, s, s);
  // Outer judgment ring + 8 touch sectors
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(128, 128, 108, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    ctx.fillStyle = i % 2 === 0 ? '#f472b6' : '#fde047';
    ctx.beginPath();
    ctx.arc(128 + Math.cos(a) * 92, 128 + Math.sin(a) * 92, 12, 0, Math.PI * 2);
    ctx.fill();
  }
  // Curved slide track + score center
  ctx.strokeStyle = '#22d3ee';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(128, 128, 66, -0.6, 1.9);
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  fillAutoFitText(ctx, '100.84%', 128, 124, 120, 26, '800');
  ctx.fillStyle = '#fde047';
  fillAutoFitText(ctx, 'ALL PERFECT', 128, 152, 120, 16, '800');
  cachedMaimaiTex = finalizeTexture(c, { srgb: true });
  return cachedMaimaiTex;
}

/**
 * Cosmic Bowling Overhead Digital Scoreboard Texture (Wangsa Bowl EZ401)
 */
const bowlingScoreCache = new Map();
export function createBowlingScoreTexture(laneNum = 1) {
  if (bowlingScoreCache.has(laneNum)) return bowlingScoreCache.get(laneNum);
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, 256, 128);
  ctx.fillStyle = '#1d4ed8';
  ctx.fillRect(0, 0, 256, 34);
  ctx.fillStyle = '#fde047';
  ctx.textAlign = 'left';
  fillAutoFitText(ctx, `LANE 0${laneNum} • WANGSA BOWL`, 12, 24, 230, 16, '800');
  // Frame grid with X strikes
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2;
  for (let f = 0; f < 5; f++) {
    ctx.strokeRect(10 + f * 48, 44, 44, 38);
    ctx.fillStyle = f % 2 === 0 ? '#f472b6' : '#34d399';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, f % 2 === 0 ? 'X' : '9 /', 32 + f * 48, 69, 36, 18, '800');
  }
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'right';
  fillAutoFitText(ctx, `TOTAL: ${184 + laneNum * 17}`, 244, 114, 220, 20, '800');
  const tex = packIntoSignAtlas(c);
  bowlingScoreCache.set(laneNum, tex);
  return tex;
}

/**
 * Baseball Batting Cage Strike-Zone Target Texture (UR603 Baseball Cage)
 */
let cachedStrikeTex = null;
export function createStrikeZoneTexture() {
  if (cachedStrikeTex) return cachedStrikeTex;
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = '#f8fafc';
  ctx.lineWidth = 8;
  ctx.strokeRect(24, 24, 208, 208);
  ctx.strokeStyle = '#ef4444';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(128, 128, 72, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#facc15';
  ctx.beginPath();
  ctx.arc(128, 128, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  fillAutoFitText(ctx, '110 KM/H • STRIKE ZONE', 128, 220, 200, 16, '800');
  cachedStrikeTex = finalizeTexture(c, { srgb: true });
  return cachedStrikeTex;
}

/**
 * Perforated Sports / Padel / Futsal Net Texture (Zero Pitch-Black Blocks!)
 */
const perforatedNetCache = new Map();
export function createPerforatedNetTexture(tapeColor = '#ffffff') {
  if (perforatedNetCache.has(tapeColor)) return perforatedNetCache.get(tapeColor);
  const s = 128;
  const c = document.createElement('canvas');
  c.width = c.height = s;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.clearRect(0, 0, s, s);

  // Top white net tape
  ctx.fillStyle = tapeColor;
  ctx.fillRect(0, 0, s, 14);

  ctx.strokeStyle = 'rgba(226, 232, 240, 0.65)';
  ctx.lineWidth = 2;
  for (let i = 0; i <= s; i += 12) {
    ctx.beginPath();
    ctx.moveTo(i, 14);
    ctx.lineTo(i, s);
    ctx.moveTo(0, i + 14);
    ctx.lineTo(s, i + 14);
    ctx.stroke();
  }
  const tex = finalizeTexture(c, { srgb: true, repeatX: 8, repeatY: 1 });
  perforatedNetCache.set(tapeColor, tex);
  return tex;
}

let cachedEscalatorStepTex = null;
export function createEscalatorStepTexture() {
  if (cachedEscalatorStepTex) return cachedEscalatorStepTex;
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });

  // Dark-ribbed anodized aluminum Hitachi/Schindler escalator cleats running along travel axis X (canvas horizontal)
  ctx.fillStyle = '#252b34';
  ctx.fillRect(0, 0, size, size);
  for (let y = 0; y < size; y += 8) {
    // Deep recessed charcoal cleat channel
    ctx.fillStyle = '#12161d';
    ctx.fillRect(0, y, size, 3);
    // Dark anodized aluminum cleat flank
    ctx.fillStyle = '#333b48';
    ctx.fillRect(0, y + 3, size, 1.5);
    // Machined brushed aluminum cleat crest
    ctx.fillStyle = '#8b96a8';
    ctx.fillRect(0, y + 4.5, size, 2.2);
    // Crisp specular ridge highlight
    ctx.fillStyle = '#bcc6d6';
    ctx.fillRect(0, y + 6.7, size, 1.3);
  }

  // Subtle foot-traffic wear gleam across center standing corridor (y: 112..400)
  const sheen = ctx.createLinearGradient(0, 0, 0, size);
  sheen.addColorStop(0, 'rgba(0,0,0,0.20)');
  sheen.addColorStop(0.24, 'rgba(255,255,255,0.06)');
  sheen.addColorStop(0.5, 'rgba(255,255,255,0.16)');
  sheen.addColorStop(0.76, 'rgba(255,255,255,0.06)');
  sheen.addColorStop(1, 'rgba(0,0,0,0.20)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, size, size);

  // Crisp 3-sided canary-yellow safety demarcation borders (left skirt y=0..32, right skirt y=480..512, AND front nosing lip x=0..34!)
  const borderSide = 32;
  const borderFront = 34;

  // Inner recessed trim shadow separating yellow molded inserts from aluminum cleats
  ctx.fillStyle = '#14181f';
  ctx.fillRect(0, borderSide, size, 3);
  ctx.fillRect(0, size - borderSide - 3, size, 3);
  ctx.fillRect(borderFront, borderSide, 3, size - borderSide * 2);

  // Vivid canary-yellow demarcation borders
  ctx.fillStyle = '#ffe01b';
  ctx.fillRect(0, 0, size, borderSide);                      // Left skirt edge
  ctx.fillRect(0, size - borderSide, size, borderSide);      // Right skirt edge
  ctx.fillRect(0, 0, borderFront, size);                     // Front nosing lip (-X)

  // Molded anti-slip rib grooves continuing across all 3 yellow safety borders for photorealistic detail
  ctx.fillStyle = 'rgba(98, 70, 0, 0.36)';
  for (let y = 0; y < size; y += 8) {
    if (y < borderSide || y >= size - borderSide) {
      ctx.fillRect(0, y, size, 2.5);
    } else {
      ctx.fillRect(0, y, borderFront, 2.5);
    }
  }
  // Subtle bright lip highlight along extreme front nosing edge
  ctx.fillStyle = '#fff176';
  ctx.fillRect(0, 0, 5, size);

  cachedEscalatorStepTex = finalizeTexture(canvas, { srgb: true, repeatX: 1, repeatY: 1 });
  return cachedEscalatorStepTex;
}

let cachedEscalatorStepNormTex = null;
export function createEscalatorStepNormalMap() {
  if (cachedEscalatorStepNormTex) return cachedEscalatorStepNormTex;
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.fillStyle = 'rgb(128,128,255)';
  ctx.fillRect(0, 0, 256, 256);
  // Horizontal travel-axis groove normals matching createEscalatorStepTexture()
  for (let y = 0; y < 256; y += 4) {
    ctx.fillStyle = 'rgb(128,52,235)';
    ctx.fillRect(0, y, 256, 1);
    ctx.fillStyle = 'rgb(128,128,255)';
    ctx.fillRect(0, y + 1, 256, 1);
    ctx.fillStyle = 'rgb(128,204,235)';
    ctx.fillRect(0, y + 2, 256, 1);
    ctx.fillStyle = 'rgb(128,128,210)';
    ctx.fillRect(0, y + 3, 256, 1);
  }
  cachedEscalatorStepNormTex = finalizeTexture(canvas, { srgb: false, repeatX: 1, repeatY: 1 });
  return cachedEscalatorStepNormTex;
}

let cachedEscalatorStandHereTex = null;
export function createEscalatorStandHereTexture() {
  if (cachedEscalatorStandHereTex) return cachedEscalatorStandHereTex;
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.clearRect(0, 0, size, size);

  const cx = size * 0.5;
  const cy = size * 0.5;

  // Outer canary-yellow safety ring + high-contrast matte-black circular disc
  ctx.fillStyle = '#facc15';
  ctx.beginPath();
  ctx.arc(cx, cy, 120, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#15181e';
  ctx.beginPath();
  ctx.arc(cx, cy, 108, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#fde047';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, 98, 0, Math.PI * 2);
  ctx.stroke();

  // Iconic paired yellow shoe/footprint silhouettes centered side-by-side
  const drawShoe = (sx, flip = 1) => {
    ctx.save();
    ctx.translate(sx, cy + 4);
    ctx.fillStyle = '#facc15';
    // Forefoot sole
    ctx.beginPath();
    ctx.ellipse(0, -14, 15, 26, flip * 0.06, 0, Math.PI * 2);
    ctx.fill();
    // Heel pad
    ctx.beginPath();
    ctx.ellipse(flip * 2, 26, 12, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    // Subtle dark tread arch cut
    ctx.fillStyle = '#15181e';
    ctx.fillRect(-16, 8, 32, 6);
    ctx.restore();
  };
  drawShoe(cx - 26, -1);
  drawShoe(cx + 26, 1);

  // Crisp bold safety typography
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#fde047';
  ctx.font = '900 22px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.fillText('STAND HERE', cx, 52);

  ctx.fillStyle = '#f8fafc';
  ctx.font = '800 14px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.fillText('HOLD HANDRAIL', cx, 206);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  tex.needsUpdate = true;
  cachedEscalatorStandHereTex = tex;
  return tex;
}

const cachedEscDiagSoffitTex = new Map();
export function createEscalatorDiagonalSoffitTexture(repeatX = 4, repeatY = 1) {
  const cacheKey = `${repeatX}|${repeatY}`;
  if (cachedEscDiagSoffitTex.has(cacheKey)) return cachedEscDiagSoffitTex.get(cacheKey);

  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });

  // Crisp bold diagonal black-and-white architectural stripe cladding (100% seamless period=128 on 512x512!)
  ctx.fillStyle = '#f2f4f8';
  ctx.fillRect(0, 0, size, size);

  const stripeW = 64; // 64px black + 64px white = 128px diagonal period
  ctx.fillStyle = '#181c23';
  for (let offset = -size; offset < size * 2; offset += stripeW * 2) {
    ctx.beginPath();
    ctx.moveTo(offset, 0);
    ctx.lineTo(offset + stripeW, 0);
    ctx.lineTo(offset + stripeW - size, size);
    ctx.lineTo(offset - size, size);
    ctx.closePath();
    ctx.fill();
  }

  // Subtle architectural brushed aluminum panel sheen & crisp hairline seam
  const sheen = ctx.createLinearGradient(0, 0, 0, size);
  sheen.addColorStop(0, 'rgba(255,255,255,0.08)');
  sheen.addColorStop(0.5, 'rgba(0,0,0,0.03)');
  sheen.addColorStop(1, 'rgba(255,255,255,0.06)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = 'rgba(100, 110, 125, 0.28)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, size * 0.5);
  ctx.lineTo(size, size * 0.5);
  ctx.stroke();

  const tex = finalizeTexture(canvas, { srgb: true, repeatX, repeatY });
  cachedEscDiagSoffitTex.set(cacheKey, tex);
  return tex;
}

/**
 * High-Resolution Readable 1 Utama Standing Digital Touch Directory Screen Texture
 */
let cachedDigitalDirTex = null;
export function createDigitalDirectoryTexture() {
  if (cachedDigitalDirTex) return cachedDigitalDirTex;
  const w = 512;
  const h = 1024;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d', { willReadFrequently: true });

  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#0b1426');
  bg.addColorStop(1, '#152238');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Header bar
  ctx.fillStyle = '#0ea5e9';
  ctx.fillRect(0, 0, w, 124);
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  fillAutoFitText(ctx, '1 UTAMA DIRECTORY', w * 0.5, 62, w - 48, 38, '700', '"Jost", sans-serif', 6);
  ctx.fillStyle = '#e0f2fe';
  fillAutoFitText(ctx, 'PETALING JAYA  •  7 LEVELS', w * 0.5, 102, w - 48, 20, '600', '"Montserrat", sans-serif', 4);

  // Stylized Interactive 4-Wing Floorplan Diagram
  ctx.fillStyle = '#0f1c33';
  ctx.fillRect(28, 152, w - 56, 286);
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 3;
  ctx.strokeRect(28, 152, w - 56, 286);
  // 1UE, Old Wing, Rainforest, Oval color-coded blocks
  ctx.fillStyle = '#ec4899';
  ctx.fillRect(46, 224, 62, 146);
  ctx.fillStyle = '#f59e0b';
  ctx.fillRect(118, 206, 118, 182);
  ctx.fillStyle = '#10b981';
  ctx.fillRect(262, 212, 74, 170);
  ctx.fillStyle = '#0284c7';
  ctx.fillRect(344, 206, 122, 182);
  ctx.fillStyle = '#0b1426';
  ctx.beginPath();
  ctx.ellipse(408, 297, 36, 52, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#7dd3fc';
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  fillAutoFitText(ctx, 'YOU ARE HERE  •  THE OVAL', w * 0.5, 420, w - 80, 18, '700', '"Montserrat", sans-serif', 3);

  // Readable floor level guide rows
  const rows = [
    ['UR', 'Secret Garden • ASCARO Padel', '#34d399'],
    ['4F', 'GSC 15-Hall • Camp5 • Wangsa Bowl', '#f472b6'],
    ['3F', 'TGV IMAX • The Ledge Gallery', '#c084fc'],
    ['2F', 'Rainbow Bridge • Food District • Nike', '#38bdf8'],
    ['1F', 'Rollerwa • Decathlon • Dyson', '#60a5fa'],
    ['G', 'Sephora • Zara • Come True • Parkson', '#fbbf24'],
    ['LG', 'Rainforest Koi • Ippudo • Jaya Grocer', '#2dd4bf']
  ];
  rows.forEach(([code, label, col], idx) => {
    const ry = 468 + idx * 72;
    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    ctx.fillRect(28, ry, w - 56, 58);
    ctx.fillStyle = col;
    ctx.fillRect(28, ry, 72, 58);
    ctx.fillStyle = '#090d16';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, code, 64, ry + 39, 60, 26, '800', '"Jost", sans-serif', 2);
    ctx.fillStyle = '#f8fafc';
    ctx.textAlign = 'left';
    fillAutoFitText(ctx, label, 114, ry + 37, w - 156, 20, '600', '"Montserrat", sans-serif', 1);
  });

  cachedDigitalDirTex = finalizeTexture(c, { srgb: true });
  return cachedDigitalDirTex;
}

/**
 * Category-Specific Interior Bay Illustration Helper (20+ Authentic Real2Sim Archetypes!)
 */
function drawCategoryVignette(ctx, ctxE, store, bay, backX, backY, backW, backH, bayIdx = 0) {
  const st = store.style || 'fashion';
  const cx = bay.x + bay.w * 0.5;
  const lotKey = (store.lot || '').toUpperCase();
  const nameKey = (store.name || '').toUpperCase();

  if (st === 'surau') {
    // Rich Emerald & Cedar Islamic Geometric Mashrabiya Lattice + Hanging Brass Star Lanterns!
    ctx.fillStyle = '#064e3b';
    ctx.fillRect(backX, backY, backW, backH);
    // Patterned marble wainscoting
    ctx.fillStyle = '#d6d3d1';
    ctx.fillRect(backX, backY + backH - 42, backW, 42);
    ctx.fillStyle = '#b45309';
    ctx.fillRect(backX, backY + backH - 46, backW, 4);
    // Pointed Moorish Mashrabiya Arch
    ctx.fillStyle = '#b45309';
    ctx.beginPath();
    ctx.arc(cx, backY + 72, 52, Math.PI, 0);
    ctx.lineTo(cx + 52, backY + backH);
    ctx.lineTo(cx - 52, backY + backH);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ecfdf5';
    ctx.beginPath();
    ctx.arc(cx, backY + 75, 42, Math.PI, 0);
    ctx.lineTo(cx + 42, backY + backH);
    ctx.lineTo(cx - 42, backY + backH);
    ctx.closePath();
    ctx.fill();
    // Geometric diamond mashrabiya lattice
    ctx.strokeStyle = '#92400e';
    ctx.lineWidth = 2.2;
    for (let lx = -36; lx <= 36; lx += 18) {
      ctx.beginPath();
      ctx.moveTo(cx + lx, backY + 42);
      ctx.lineTo(cx + lx, backY + backH - 22);
      ctx.stroke();
    }
    for (let ly = backY + 52; ly < backY + backH - 22; ly += 18) {
      ctx.beginPath();
      ctx.moveTo(cx - 42, ly);
      ctx.lineTo(cx + 42, ly);
      ctx.stroke();
    }
    // Glowing hanging brass lantern inside arch
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.arc(cx, backY + 62, 11, 0, Math.PI * 2);
    ctx.fill();
    ctxE.fillStyle = '#fde047';
    ctxE.beginPath();
    ctxE.arc(cx, backY + 62, 11, 0, Math.PI * 2);
    ctxE.fill();
    // Cedar shoe bench
    ctx.fillStyle = '#78350f';
    ctx.fillRect(bay.x + 28, 336, bay.w - 56, 26);
    return;
  }

  if (st === 'herbal') {
    // Traditional Chinese Wellness Apothecary (Lo Hong Ka / Eu Yan Sang): Mahogany TCM Drawers & Golden Bird's Nest Vitrines!
    ctx.fillStyle = '#451a03';
    ctx.fillRect(backX, backY, backW, backH);
    // Mahogany TCM medicine cabinet grid
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 6; c++) {
        ctx.fillStyle = '#78350f';
        ctx.fillRect(backX + 12 + c * 36, backY + 14 + r * 24, 30, 18);
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(backX + 24 + c * 36, backY + 21 + r * 24, 6, 4);
      }
    }
    // Illuminated Glass Bird's Nest Vitrine + Red & Gold Festive Hampers!
    ctx.fillStyle = '#fef3c7';
    ctx.fillRect(cx - 84, 286, 168, 64);
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 4;
    ctx.strokeRect(cx - 84, 286, 168, 64);
    for (let h = -1; h <= 1; h++) {
      ctx.fillStyle = h === 0 ? '#b91c1c' : '#d97706';
      ctx.fillRect(cx + h * 50 - 16, 302, 32, 36);
      ctx.fillStyle = '#fde047';
      ctx.fillRect(cx + h * 50 - 18, 298, 36, 6);
    }
    return;
  }

  if (st === 'korean') {
    // Korean Hanok Wood Slats, Paper Lanterns & Ttukbaegi Stone-Pot Dining Tables (MODU, Bongchu, BHC)!
    ctx.fillStyle = '#292524';
    ctx.fillRect(backX, backY, backW, backH);
    // Vertical Korean oak slat partition + glowing hanji paper screen
    ctx.fillStyle = '#fef3c7';
    ctx.fillRect(backX + 18, backY + 16, backW - 36, 98);
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 4;
    for (let sx = backX + 18; sx <= backX + backW - 18; sx += 24) {
      ctx.beginPath();
      ctx.moveTo(sx, backY + 16);
      ctx.lineTo(sx, backY + 114);
      ctx.stroke();
    }
    for (let sy = backY + 16; sy <= backY + 114; sy += 24) {
      ctx.beginPath();
      ctx.moveTo(backX + 18, sy);
      ctx.lineTo(backX + backW - 18, sy);
      ctx.stroke();
    }
    // Warm timber tables with black stone samgyetang soup bowls
    for (const tx of [cx - 60, cx + 60]) {
      ctx.fillStyle = '#b45309';
      ctx.fillRect(tx - 34, 314, 68, 12);
      ctx.fillRect(tx - 6, 326, 12, 34);
      ctx.fillStyle = '#09090b';
      ctx.beginPath();
      ctx.arc(tx, 308, 14, 0, Math.PI, false);
      ctx.fill();
    }
    return;
  }

  if (st === 'japanese') {
    // Authentic Japanese Cypress Counter, Indigo/Red Noren Curtains & Glowing Chochin Lanterns!
    ctx.fillStyle = '#1c1917';
    ctx.fillRect(backX, backY, backW, backH);
    // Hanging Japanese Noren fabric panels
    const norenCol = nameKey.includes('SUSHI') || nameKey.includes('ZANMAI') ? '#1e3a8a' : '#991b1b';
    for (let n = 0; n < 4; n++) {
      ctx.fillStyle = norenCol;
      ctx.fillRect(backX + 12 + n * 56, backY + 8, 48, 56);
      ctx.strokeStyle = '#fef3c7';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(backX + 36 + n * 56, backY + 36, 13, 0, Math.PI * 2);
      ctx.stroke();
    }
    // Hanging glowing Chochin lanterns
    for (const lx of [cx - 72, cx + 72]) {
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.ellipse(lx, backY + 78, 14, 22, 0, 0, Math.PI * 2);
      ctx.fill();
      ctxE.fillStyle = '#fbbf24';
      ctxE.beginPath();
      ctxE.ellipse(lx, backY + 78, 12, 18, 0, 0, Math.PI * 2);
      ctxE.fill();
    }
    // Hinoki cypress ramen/sushi bar counter
    ctx.fillStyle = '#d97706';
    ctx.fillRect(cx - 98, 298, 196, 16);
    ctx.fillStyle = '#78350f';
    ctx.fillRect(cx - 92, 314, 184, 48);
    return;
  }

  if (st === 'wok') {
    // Modern Open-Kitchen Takeaway Wok Counter (Wok Hey): Black Subway Tile, Stainless Hood & Digital Menu!
    ctx.fillStyle = '#18181b';
    ctx.fillRect(backX, backY, backW, backH);
    // Stainless steel kitchen hood
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(backX + 18, backY + 12, backW - 36, 46);
    // Glowing digital menu screens
    for (let m = 0; m < 3; m++) {
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(backX + 18 + m * 72, backY + 66, 62, 38);
      ctx.fillStyle = '#fb923c';
      ctx.fillRect(backX + 22 + m * 72, backY + 72, 54, 8);
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(backX + 22 + m * 72, backY + 86, 42, 6);
    }
    // Orange & charcoal takeaway pickup counter
    ctx.fillStyle = '#c2410c';
    ctx.fillRect(cx - 96, 294, 192, 66);
    ctx.fillStyle = '#fde68a';
    ctx.fillRect(cx - 100, 286, 200, 10);
    return;
  }

  if (st === 'skydiving') {
    // WINDLAB Indoor Skydiving Lobby: Aerospace Blue Flight-Suit Lockers, Tunnel Gallery & Telemetry Screen!
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(backX, backY, backW, backH);
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(backX + 16, backY + 14, backW - 32, 66);
    ctxE.fillStyle = '#38bdf8';
    ctxE.globalAlpha = 0.45;
    ctxE.fillRect(backX + 20, backY + 18, backW - 40, 58);
    ctxE.globalAlpha = 1.0;
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, bayIdx === 1 ? 'FLIGHT BRIEFING • 250 KM/H' : 'WINDLAB FLIGHT DECK', cx, backY + 54, backW - 44, 16, '800');
    // Red & cyan skydiving flight suits on gear rack
    for (let f = -2; f <= 2; f++) {
      ctx.fillStyle = f % 2 === 0 ? '#ef4444' : '#38bdf8';
      ctx.fillRect(cx + f * 34 - 11, 252, 22, 64);
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.arc(cx + f * 34, 240, 9, 0, Math.PI * 2);
      ctx.fill();
    }
    return;
  }

  if (st === 'lovelock') {
    // Saranghae Bridge Korean Love-Lock Wall & Neon Heart Photo-Booth!
    ctx.fillStyle = '#4c0519';
    ctx.fillRect(backX, backY, backW, backH);
    // Mesh trellis grid with colorful heart padlocks
    ctx.strokeStyle = '#f9a8d4';
    ctx.lineWidth = 2;
    for (let x = backX + 16; x < backX + backW - 16; x += 22) {
      ctx.beginPath();
      ctx.moveTo(x, backY + 18);
      ctx.lineTo(x, backY + backH - 18);
      ctx.stroke();
    }
    const pCols = ['#f472b6', '#fde047', '#38bdf8', '#fb7185', '#c084fc'];
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 7; c++) {
        ctx.fillStyle = pCols[(r + c) % pCols.length];
        ctx.fillRect(backX + 20 + c * 28, backY + 26 + r * 30, 14, 18);
      }
    }
    ctx.strokeStyle = '#f472b6';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(cx, backY + 78, 36, 0, Math.PI * 2);
    ctx.stroke();
    ctxE.strokeStyle = '#f472b6';
    ctxE.lineWidth = 5;
    ctxE.beginPath();
    ctxE.arc(cx, backY + 78, 36, 0, Math.PI * 2);
    ctxE.stroke();
    return;
  }

  if (st === 'arcade') {
    // Game On / Cross Fire / Wangsa Bowl / Diva Karaoke / NextGen VR: Vibrant Neon Entertainment Interior!
    ctx.fillStyle = '#09090b';
    ctx.fillRect(backX, backY, backW, backH);
    // Glowing neon horizon grid & ceiling strips
    const nCol1 = store.accent || '#22d3ee';
    const nCol2 = nameKey.includes('DIVA') ? '#e879f9' : nameKey.includes('BOWL') ? '#38bdf8' : '#f472b6';
    ctx.strokeStyle = nCol1;
    ctx.lineWidth = 3;
    ctx.strokeRect(backX + 10, backY + 10, backW - 20, backH - 20);
    ctxE.strokeStyle = nCol1;
    ctxE.lineWidth = 3;
    ctxE.strokeRect(backX + 10, backY + 10, backW - 20, backH - 20);

    if (nameKey.includes('BOWL')) {
      // Bowling lanes + glowing pins inside glazing
      for (let l = -1; l <= 1; l++) {
        ctx.fillStyle = '#b45309';
        ctx.fillRect(cx + l * 64 - 22, backY + 70, 44, backH - 72);
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(cx + l * 64 - 24, backY + 34, 48, 26);
      }
    } else if (nameKey.includes('DIVA')) {
      // Velvet VIP Karaoke corridor with glowing neon arches & golden spotlights
      for (let a = 0; a < 3; a++) {
        ctx.strokeStyle = a % 2 === 0 ? '#e879f9' : '#fbbf24';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(cx, backY + 104, 72 - a * 18, Math.PI, 0);
        ctx.stroke();
      }
      ctx.fillStyle = '#7c3aed';
      ctx.fillRect(cx - 72, 306, 144, 46);
    } else {
      // Arcade cabinets / Esports pods / Mini-golf glow!
      for (let a = -1; a <= 1; a++) {
        const ax = cx + a * 68;
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(ax - 24, backY + 34, 48, 120);
        ctx.fillStyle = a === 0 ? nCol1 : nCol2;
        ctx.fillRect(ax - 18, backY + 46, 36, 44);
        ctxE.fillStyle = a === 0 ? nCol1 : nCol2;
        ctxE.globalAlpha = 0.55;
        ctxE.fillRect(ax - 18, backY + 46, 36, 44);
        ctxE.globalAlpha = 1.0;
        ctx.fillStyle = '#fde047';
        ctx.fillRect(ax - 16, backY + 100, 32, 10);
      }
    }
    return;
  }

  if (st === 'furniture') {
    // Distinct Designer Furniture Showrooms per Brand & Bay!
    const isCellini = nameKey.includes('CELLINI');
    const isStanzo = nameKey.includes('STANZO');
    const isLight = nameKey.includes('MUJI') || nameKey.includes('NITORI') || nameKey.includes('HOOGA');
    ctx.fillStyle = isLight ? '#d6d3d1' : isStanzo ? '#1e293b' : '#3f3f46';
    ctx.fillRect(backX, backY, backW, backH);
    for (let x = backX + 8; x < backX + backW; x += 18) {
      ctx.fillStyle = isLight ? '#b08968' : isCellini ? '#451a03' : '#78350f';
      ctx.fillRect(x, backY + 10, 9, backH - 20);
    }
    if (bayIdx === 2 || isStanzo) {
      // Sculptural Italian marble dining table + 4 designer chairs + chandelier
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(cx - 72, 294, 144, 14);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(cx - 18, 308, 36, 46);
      for (const chX of [cx - 86, cx + 64]) {
        ctx.fillStyle = isStanzo ? '#f59e0b' : '#b45309';
        ctx.fillRect(chX, 276, 22, 68);
      }
      ctx.fillStyle = '#fde047';
      ctx.fillRect(cx - 46, backY + 34, 92, 10);
    } else {
      // Modern L-sofa (distinct upholstery per showroom!)
      ctx.fillStyle = isCellini ? '#9a3412' : isLight ? '#f5f5f4' : '#e7e5e4';
      ctx.fillRect(cx - 82, 278, 164, 42);
      ctx.fillRect(cx - 88, 256, 176, 26);
      ctx.fillStyle = store.accent || '#f59e0b';
      ctx.fillRect(cx - 65, 260, 24, 20);
      ctx.fillRect(cx + 40, 260, 24, 20);
      ctx.fillStyle = '#1c1917';
      ctx.fillRect(cx - 44, 334, 88, 16);
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(cx + 50, 250, 52, Math.PI, Math.PI * 1.55);
      ctx.stroke();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(cx + 8, 206, 12, 0, Math.PI * 2);
      ctx.fill();
    }
    return;
  }

  if (st === 'gym') {
    // Deep Multi-Layer Fitness Studio (Celebrity Fitness): Illuminated Mirrors, Red Star Logo, Spin Bikes & Treadmills!
    ctx.fillStyle = '#09090b';
    ctx.fillRect(backX, backY, backW, backH);
    // Frosted studio glass mirror backwall with horizontal light strips
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(backX + 12, backY + 14, backW - 24, backH - 30);
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(backX + 12, backY + 14, backW - 24, 8);
    ctxE.fillStyle = '#ef4444';
    ctxE.fillRect(backX + 12, backY + 14, backW - 24, 6);
    // Dumbbell rack + spin bikes / treadmills varied per bay
    for (let t = -1; t <= 1; t++) {
      const tx = cx + t * 66;
      ctx.fillStyle = '#475569';
      ctx.fillRect(tx - 24, 326, 48, 18);
      ctx.fillRect(tx + 10, 266, 8, 62);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(tx + 2, 254, 24, 16);
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(tx - 10, 314, 14, 0, Math.PI * 2);
      ctx.fill();
    }
    return;
  }

  if (st === 'scuba') {
    // Sealantis 4m Illuminated Turquoise Scuba Dive Pool Window!
    const poolGrad = ctx.createLinearGradient(bay.x, 125, bay.x, 372);
    poolGrad.addColorStop(0, '#22d3ee');
    poolGrad.addColorStop(0.55, '#0284c7');
    poolGrad.addColorStop(1, '#0c4a6e');
    ctx.fillStyle = poolGrad;
    ctx.fillRect(bay.x + 8, 125, bay.w - 16, 248);
    ctxE.fillStyle = 'rgba(34, 211, 238, 0.35)';
    ctxE.fillRect(bay.x + 12, 130, bay.w - 24, 238);
    // Underwater caustic ribbons + stainless steel pool ladder + rising air bubbles
    ctx.strokeStyle = 'rgba(224, 242, 254, 0.45)';
    ctx.lineWidth = 3;
    for (let w = 0; w < 5; w++) {
      ctx.beginPath();
      ctx.moveTo(bay.x + 18, 155 + w * 40);
      ctx.quadraticCurveTo(cx, 138 + w * 40, bay.x + bay.w - 18, 155 + w * 40);
      ctx.stroke();
    }
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(bay.x + 28, 140, 6, 200);
    ctx.fillRect(bay.x + 58, 140, 6, 200);
    for (let r = 0; r < 6; r++) ctx.fillRect(bay.x + 28, 165 + r * 30, 36, 4);
    return;
  }

  if (st === 'transit') {
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(backX, backY, backW, backH);
    for (const ox of [-52, 52]) {
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(cx + ox - 32, backY + 26, 64, backH - 26);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(cx + ox - 26, backY + 34, 52, backH - 34);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(cx + ox - 2, backY + 34, 4, backH - 34);
    }
    ctx.fillStyle = store.accent || '#facc15';
    ctx.fillRect(cx - 65, backY + 8, 130, 12);
    return;
  }

  if (st === 'concierge') {
    ctx.fillStyle = '#500724';
    ctx.fillRect(backX, backY, backW, backH);
    ctx.fillStyle = '#fde68a';
    fillAutoFitText(ctx, 'ONECARD • 1PAY CONCIERGE', cx, backY + 48, backW - 24, 20, '800');
    ctx.fillStyle = '#831843';
    ctx.fillRect(cx - 88, 292, 176, 58);
    ctx.fillStyle = '#fef3c7';
    ctx.fillRect(cx - 94, 284, 188, 10);
    return;
  }

  if (st === 'gallery') {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(backX, backY, backW, backH);
    const colors = [['#0284c7', '#fbbf24'], ['#e11d48', '#10b981'], ['#7c3aed', '#f472b6']];
    for (let a = 0; a < 2; a++) {
      const pal = colors[(a + bayIdx) % colors.length];
      const ax = backX + 24 + a * (backW * 0.48);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(ax, backY + 28, 76, 98);
      ctx.fillStyle = pal[0];
      ctx.fillRect(ax + 6, backY + 34, 64, 86);
      ctx.fillStyle = pal[1];
      ctx.beginPath();
      ctx.arc(ax + 38, backY + 76, 22, 0, Math.PI * 2);
      ctx.fill();
    }
    return;
  }

  if (st === 'dining' || st === 'kopitiam' || st === 'bakery') {
    // Brand-Differentiated Café / Kopitiam / Bakery / Restaurant Interior!
    const wallCol = st === 'bakery' ? '#713f12' : st === 'kopitiam' ? '#3b2414' : '#451a03';
    ctx.fillStyle = wallCol;
    ctx.fillRect(backX, backY, backW, backH);
    for (let p = -1; p <= 1; p++) {
      const px = cx + p * 66;
      ctx.strokeStyle = '#1c1917';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(px, backY);
      ctx.lineTo(px, backY + 38);
      ctx.stroke();
      ctx.fillStyle = store.accent || '#fde047';
      ctx.beginPath();
      ctx.arc(px, backY + 44, 13, Math.PI, 0);
      ctx.fill();
      ctxE.fillStyle = '#fde68a';
      ctxE.beginPath();
      ctxE.arc(px, backY + 44, 10, 0, Math.PI * 2);
      ctxE.fill();
    }
    if (st === 'bakery') {
      // Tiered glass pastry display cases filled with golden croissants & cakes!
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(cx - 94, 276, 188, 74);
      ctx.strokeStyle = '#b45309';
      ctx.lineWidth = 4;
      ctx.strokeRect(cx - 94, 276, 188, 74);
      for (let b = 0; b < 5; b++) {
        ctx.fillStyle = b % 2 === 0 ? '#d97706' : '#f472b6';
        ctx.beginPath();
        ctx.arc(cx - 68 + b * 34, 304, 11, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(backX + 22, backY + 66, backW - 44, 38);
      for (const tx of [cx - 64, cx + 64]) {
        ctx.fillStyle = st === 'kopitiam' ? '#f8fafc' : '#d97706';
        ctx.fillRect(tx - 28, 314, 56, 8);
        ctx.fillRect(tx - 4, 322, 8, 36);
        ctx.fillStyle = '#78350f';
        ctx.fillRect(tx - 44, 304, 14, 52);
        ctx.fillRect(tx + 30, 304, 14, 52);
      }
    }
    return;
  }

  if (st === 'tech') {
    const isDyson = nameKey.includes('DYSON');
    ctx.fillStyle = isDyson ? '#18181b' : '#f1f5f9';
    ctx.fillRect(backX, backY, backW, backH);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(backX + 22, backY + 20, backW - 44, 72);
    ctxE.fillStyle = isDyson ? '#ec4899' : '#38bdf8';
    ctxE.globalAlpha = 0.45;
    ctxE.fillRect(backX + 26, backY + 24, backW - 52, 64);
    ctxE.globalAlpha = 1.0;
    ctx.fillStyle = isDyson ? '#52525b' : '#d97706';
    ctx.fillRect(cx - 86, 306, 172, 12);
    ctx.fillRect(cx - 76, 318, 10, 42);
    ctx.fillRect(cx + 66, 318, 10, 42);
    for (let d = -2; d <= 2; d++) {
      ctx.fillStyle = isDyson ? '#ec4899' : '#cbd5e1';
      ctx.fillRect(cx + d * 32 - 10, 286, 20, 20);
    }
    return;
  }

  if (st === 'toys') {
    // Bay-Varied Collectible Blind-Box / Pop Mart / Toys"R"Us Display (NO 3x identical repetition!)
    const isPopMart = nameKey.includes('POP MART');
    const isTopToy = nameKey.includes('TOP TOY');
    ctx.fillStyle = isPopMart ? '#fee2e2' : isTopToy ? '#fce7f3' : '#fef9c3';
    ctx.fillRect(backX, backY, backW, backH);
    const toyCols = isPopMart
      ? ['#dc2626', '#facc15', '#18181b', '#f472b6', '#38bdf8']
      : ['#ef4444', '#3b82f6', '#ec4899', '#10b981', '#a855f7'];
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 6; c++) {
        ctx.fillStyle = toyCols[(r + c + bayIdx * 2) % toyCols.length];
        ctx.fillRect(backX + 16 + c * 36, backY + 22 + r * 42, 28, 32);
      }
    }
    if (bayIdx === 0) {
      // Hero art-toy / Labubu / Molly display plinth
      ctx.fillStyle = isPopMart ? '#dc2626' : '#f43f5e';
      ctx.beginPath();
      ctx.arc(cx, 256, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(cx - 22, 280, 44, 54);
    } else if (bayIdx === 1) {
      // Glowing glass blind-box vitrine tower
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(cx - 48, 224, 96, 128);
      ctx.fillStyle = '#fde047';
      ctx.fillRect(cx - 40, 236, 80, 28);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(cx - 40, 274, 80, 28);
    } else {
      // Tiered LEGO / Gunpla / Plush showcase counter
      ctx.fillStyle = '#1d4ed8';
      ctx.fillRect(cx - 72, 286, 144, 64);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(cx - 60, 260, 44, 26);
      ctx.fillStyle = '#10b981';
      ctx.fillRect(cx + 12, 260, 48, 26);
    }
    return;
  }

  if (st === 'rollerwa') {
    // District K Seoul Street & Rollerwa Neon Roller-Skating Interior (Skate Racks, Neon Hangul & K-Pop Photo Booths!)
    ctx.fillStyle = '#1e1b4b';
    ctx.fillRect(backX, backY, backW, backH);
    // Neon magenta & cyan archway bands
    ctx.strokeStyle = '#ec4899';
    ctx.lineWidth = 5;
    ctx.strokeRect(backX + 10, backY + 10, backW - 20, backH - 20);
    ctxE.strokeStyle = '#ec4899';
    ctxE.lineWidth = 4;
    ctxE.strokeRect(backX + 10, backY + 10, backW - 20, backH - 20);
    // Illuminated Seoul Street / Rollerwa neon header inside window
    ctx.fillStyle = '#09090b';
    ctx.fillRect(backX + 20, backY + 20, backW - 40, 38);
    ctx.fillStyle = '#38bdf8';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, bayIdx === 1 ? 'ROLLERWA SKATE RENTAL' : 'SEOUL STREET • K-WAVE', cx, backY + 45, backW - 52, 15, '800');
    // Colorful backlit roller-skate cubby shelves!
    const skCols = ['#f472b6', '#38bdf8', '#fde047', '#a855f7'];
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 5; c++) {
        ctx.fillStyle = '#312e81';
        ctx.fillRect(backX + 18 + c * 42, backY + 68 + r * 30, 34, 24);
        ctx.fillStyle = skCols[(r + c + bayIdx) % skCols.length];
        ctx.fillRect(backX + 23 + c * 42, backY + 75 + r * 30, 24, 12);
      }
    }
    return;
  }

  if (st === 'kitchenware') {
    // Le Creuset France: White Marble Culinary Shelves with Iconic Volcanic-Orange, Cerise & Marseille Cast-Iron Dutch Ovens!
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(backX, backY, backW, backH);
    const potCols = ['#ea580c', '#dc2626', '#0284c7', '#eab308', '#10b981'];
    for (let r = 0; r < 3; r++) {
      const sy = backY + 44 + r * 44;
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(backX + 14, sy, backW - 28, 6);
      for (let c = 0; c < 5; c++) {
        const px = backX + 28 + c * 42;
        ctx.fillStyle = potCols[(c + r + bayIdx) % potCols.length];
        ctx.fillRect(px, sy - 22, 28, 22);
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(px + 10, sy - 26, 8, 4);
      }
    }
    // Marble culinary island table in front
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(cx - 82, 314, 164, 46);
    ctx.fillStyle = '#ea580c';
    ctx.fillRect(cx - 26, 294, 52, 20);
    return;
  }

  if (st === 'sephora') {
    // Sephora Monochrome Cosmetics Gondolas, Backlit Skincare Wall & Fragrance Tester Island (ZERO fashion mannequins!)
    ctx.fillStyle = '#18181b';
    ctx.fillRect(backX, backY, backW, backH);
    // White vertical backlit beauty pillars
    for (let s = 0; s < 4; s++) {
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(backX + 16 + s * 58, backY + 14, 42, 128);
      for (let r = 0; r < 4; r++) {
        ctx.fillStyle = r % 2 === 0 ? '#f43f5e' : '#eab308';
        ctx.fillRect(backX + 20 + s * 58, backY + 24 + r * 28, 34, 14);
      }
    }
    // Sleek black & mirror beauty tester island
    ctx.fillStyle = '#09090b';
    ctx.fillRect(cx - 86, 304, 172, 54);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(cx - 90, 296, 180, 8);
    for (let b = -2; b <= 2; b++) {
      ctx.fillStyle = b % 2 === 0 ? '#fda4af' : '#fde68a';
      ctx.fillRect(cx + b * 30 - 6, 276, 12, 20);
    }
    return;
  }

  if (st === 'cinema') {
    // Rich Illustrated Blockbuster Movie Poster Lightboxes (Authentic TGV vs GSC Format Badges!)
    ctx.fillStyle = '#09090b';
    ctx.fillRect(backX, backY, backW, backH);
    const isGSC = nameKey.includes('GSC');
    const posters = [
      { bg1: '#0c4a6e', bg2: '#0284c7', orb: '#fde047', title: isGSC ? 'GSC BIG 4K' : 'IMAX LASER' },
      { bg1: '#4c0519', bg2: '#be123c', orb: '#fb923c', title: isGSC ? 'SCREENX 4DX' : 'TGV INDULGE' },
      { bg1: '#1e1b4b', bg2: '#7c3aed', orb: '#38bdf8', title: isGSC ? 'DOLBY ATMOS' : 'TGV BEANIE' }
    ];
    for (let p = 0; p < 3; p++) {
      const cfg = posters[(p + bayIdx) % posters.length];
      const px = backX + 14 + p * 75;
      const py = backY + 16;
      const pg = ctx.createLinearGradient(px, py, px, py + 114);
      pg.addColorStop(0, cfg.bg1);
      pg.addColorStop(1, cfg.bg2);
      ctx.fillStyle = pg;
      ctx.fillRect(px, py, 64, 114);
      // Illustrated multi-layered sci-fi/action movie poster horizon + spotlight + city skyline!
      ctx.fillStyle = cfg.orb;
      ctx.beginPath();
      ctx.arc(px + 32, py + 38, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
      ctx.fillRect(px + 8, py + 58, 12, 24);
      ctx.fillRect(px + 24, py + 48, 16, 34);
      ctx.fillRect(px + 44, py + 54, 12, 28);
      ctx.fillStyle = '#09090b';
      ctx.fillRect(px + 4, py + 82, 56, 28);
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      fillAutoFitText(ctx, cfg.title, px + 32, py + 101, 52, 10, '800');
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 3;
      ctx.strokeRect(px, py, 64, 114);
      ctxE.fillStyle = cfg.bg2;
      ctxE.globalAlpha = 0.36;
      ctxE.fillRect(px + 4, py + 4, 56, 106);
      ctxE.globalAlpha = 1.0;
    }
    return;
  }

  if (st === 'supermarket' || st === 'beauty' || st === 'books') {
    // Gourmet Supermarket / Produce Crates / Beauty / Bookstore Lit Gondola Aisles!
    if (st === 'supermarket') {
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(backX, backY, backW, backH);
      // Illuminated refrigerated produce/chiller bays + colorful fruit/grocery tiers
      const aisleCols = ['#22c55e', '#f97316', '#ef4444', '#facc15', '#38bdf8'];
      for (let sy = 186; sy <= 310; sy += 38) {
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(backX + 10, sy, backW - 20, 7);
        for (let ix = backX + 14; ix < backX + backW - 20; ix += 22) {
          ctx.fillStyle = aisleCols[(ix + sy) % aisleCols.length];
          ctx.fillRect(ix, sy - 20, 16, 20);
        }
      }
      return;
    }
    for (let sy = 190; sy <= 312; sy += 40) {
      ctx.fillStyle = '#27272a';
      ctx.fillRect(backX + 10, sy, backW - 20, 7);
      for (let ix = backX + 16; ix < backX + backW - 22; ix += 24) {
        ctx.fillStyle = (ix + sy) % 48 === 0 ? store.accent : store.brandBg;
        ctx.fillRect(ix, sy - 20, 16, 20);
      }
    }
    return;
  }

  // Fashion / Luxury / Sports / Sephora / Anchor: Tailored Garment Rails & Boutique Display!
  ctx.strokeStyle = '#52525b';
  ctx.lineWidth = 4;
  ctx.strokeRect(backX + 18, backY + 42, 74, 96);
  ctx.strokeRect(backX + backW - 92, backY + 42, 74, 96);
  for (let g = 0; g < 4; g++) {
    ctx.fillStyle = (g + bayIdx) % 2 === 0 ? store.brandBg : store.accent;
    ctx.fillRect(backX + 26 + g * 15, backY + 50, 11, 56);
    ctx.fillRect(backX + backW - 84 + g * 15, backY + 50, 11, 56);
  }
  ctx.fillStyle = '#27272a';
  ctx.fillRect(cx - 28, 332, 56, 28);
  ctx.fillStyle = store.brandBg === '#09090b' ? '#d4d4d8' : store.brandBg;
  ctx.beginPath();
  ctx.arc(cx, 214, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(cx - 17, 230, 34, 64);
  ctx.fillRect(cx - 10, 294, 8, 38);
  ctx.fillRect(cx + 2, 294, 8, 38);
}

const storefrontCache = new Map();

export function createStorefrontTextures(store) {
  if (storefrontCache.has(store.id)) return storefrontCache.get(store.id);

  const W = 1024;
  const H = 384;
  const cAlbedo = document.createElement('canvas');
  cAlbedo.width = W;
  cAlbedo.height = H;
  const ctx = cAlbedo.getContext('2d', { willReadFrequently: true });

  const cEmissive = document.createElement('canvas');
  cEmissive.width = W;
  cEmissive.height = H;
  const ctxE = cEmissive.getContext('2d', { willReadFrequently: true });
  ctxE.fillStyle = '#000000';
  ctxE.fillRect(0, 0, W, H);

  ctx.fillStyle = '#14161c';
  ctx.fillRect(0, 0, W, H);

  // Top fascia signboard header (y: 6..106)
  if (store.style === 'sephora') {
    for (let sx = 0; sx < W; sx += 44) {
      const white = (sx / 44) % 2 === 0;
      ctx.fillStyle = white ? '#f8fafc' : '#09090b';
      ctx.fillRect(sx, 0, 44, 106);
    }
    ctx.fillStyle = '#09090b';
    ctx.fillRect(W * 0.24, 10, W * 0.52, 86);
  } else {
    const grad = ctx.createLinearGradient(0, 0, W, 106);
    grad.addColorStop(0, store.brandBg);
    grad.addColorStop(0.6, store.brandBg);
    grad.addColorStop(1, '#090d16');
    ctx.fillStyle = grad;
    ctx.fillRect(6, 6, W - 12, 100);
  }

  // LED trim strip under fascia (y: 105..109) — well above window transom y=118!
  ctx.fillStyle = store.accent || '#fbbf24';
  ctx.fillRect(6, 105, W - 12, 4);
  ctxE.fillStyle = store.accent || '#fbbf24';
  ctxE.fillRect(6, 105, W - 12, 4);

  // Official 1 Utama Lot Plaque (left side x: 20..156, y: 18..54)
  ctx.fillStyle = 'rgba(9, 13, 22, 0.85)';
  ctx.fillRect(18, 16, 136, 36);
  ctx.strokeStyle = store.accent || '#ffffff';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(18, 16, 136, 36);
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  fillAutoFitText(ctx, store.lot || 'G100', 86, 40, 124, 18, '800');

  // Backlit 3D Brand Typography (auto-fitted to 810px width so ZERO cropping!)
  ctx.textAlign = 'center';
  ctx.fillStyle = store.brandFg || '#ffffff';
  const fitPx = fillAutoFitText(ctx, store.name, 568, 54, 815, 42, '800');

  ctxE.textAlign = 'center';
  ctxE.fillStyle = store.brandFg || '#ffffff';
  ctxE.font = `800 ${fitPx}px "Inter", "Segoe UI", Arial, sans-serif`;
  ctxE.fillText(store.name, 568, 54);

  // Subtitle raised cleanly to y = 84 (21px above fascia bottom, NEVER sliced by transom!)
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  fillAutoFitText(ctx, store.subtitle || '', 568, 84, 815, 16, '600');

  // 3 Interior Perspective Window Bays + Central Portal
  const bayConfigs = [
    { x: 16, w: 314, isDoor: false },
    { x: 344, w: 336, isDoor: true },
    { x: 694, w: 314, isDoor: false }
  ];

  for (let bayIdx = 0; bayIdx < bayConfigs.length; bayIdx++) {
    const bay = bayConfigs[bayIdx];
    const backX = bay.x + 34;
    const backW = bay.w - 68;
    const backY = 148;
    const backH = 166;

    // Perspective ceiling, floor & side walls
    ctx.fillStyle = store.style === 'cinema' || store.style === 'gym' || store.style === 'arcade' ? '#1e293b' : '#e2e8f0';
    ctx.beginPath();
    ctx.moveTo(bay.x, 120);
    ctx.lineTo(bay.x + bay.w, 120);
    ctx.lineTo(backX + backW, backY);
    ctx.lineTo(backX, backY);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = store.style === 'cinema' || store.style === 'gym' || store.style === 'arcade' ? '#0f172a' : '#a8a29e';
    ctx.beginPath();
    ctx.moveTo(bay.x, 376);
    ctx.lineTo(bay.x + bay.w, 376);
    ctx.lineTo(backX + backW, backY + backH);
    ctx.lineTo(backX, backY + backH);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = store.style === 'cinema' || store.style === 'arcade' ? '#334155' : '#cbd5e1';
    ctx.beginPath();
    ctx.moveTo(bay.x, 120);
    ctx.lineTo(backX, backY);
    ctx.lineTo(backX, backY + backH);
    ctx.lineTo(bay.x, 376);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(bay.x + bay.w, 120);
    ctx.lineTo(backX + backW, backY);
    ctx.lineTo(backX + backW, backY + backH);
    ctx.lineTo(bay.x + bay.w, 376);
    ctx.closePath();
    ctx.fill();

    const bgWall = ctx.createLinearGradient(backX, backY, backX, backY + backH);
    bgWall.addColorStop(0, '#f5f5f4');
    bgWall.addColorStop(1, '#a8a29e');
    ctx.fillStyle = bgWall;
    ctx.fillRect(backX, backY, backW, backH);

    // Controlled warm interior glow (clamped alpha 0.19 so windows NEVER blow out white!)
    ctxE.save();
    ctxE.globalAlpha = 0.19;
    ctxE.fillStyle = store.style === 'cinema' || store.style === 'arcade' ? store.accent : '#fde68a';
    ctxE.fillRect(bay.x + 6, 122, bay.w - 12, 250);
    ctxE.restore();

    for (let lx = bay.x + 56; lx < bay.x + bay.w - 40; lx += 76) {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(lx, 134, 6, 0, Math.PI * 2);
      ctx.fill();
    }

    if (!bay.isDoor) {
      drawCategoryVignette(ctx, ctxE, store, bay, backX, backY, backW, backH, bayIdx);
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      ctx.beginPath();
      ctx.moveTo(bay.x + 18, 376);
      ctx.lineTo(bay.x + 108, 120);
      ctx.lineTo(bay.x + 144, 120);
      ctx.lineTo(bay.x + 54, 376);
      ctx.closePath();
      ctx.fill();
    } else {
      // Open Central Entrance Portal — clean framed glass doors showing rich interior without floating duplicate signboxes!
      drawCategoryVignette(ctx, ctxE, store, bay, backX, backY, backW, backH, bayIdx);
      ctx.strokeStyle = 'rgba(255,255,255,0.52)';
      ctx.lineWidth = 3;
      ctx.strokeRect(bay.x + 6, 122, 46, 252);
      ctx.strokeRect(bay.x + bay.w - 52, 122, 46, 252);
    }

    ctx.strokeStyle = '#27272a';
    ctx.lineWidth = 6;
    ctx.strokeRect(bay.x, 120, bay.w, 256);
  }

  const out = {
    map: finalizeTexture(cAlbedo, { srgb: true, repeatX: 1, repeatY: 1 }),
    emissiveMap: finalizeTexture(cEmissive, { srgb: true, repeatX: 1, repeatY: 1 })
  };
  storefrontCache.set(store.id, out);
  return out;
}

/**
/**
 * Branded Projecting 3D Blade-Sign Painter (Direct-into-atlas — 0 transient canvases!)
 */
export function paintBladeSign(ctx, store, targetW = 256, targetH = 128) {
  const prof = getStoreBrandProfile(store);
  const logW = 512;
  const logH = 256;
  ctx.save();
  if (targetW !== logW || targetH !== logH) {
    ctx.scale(targetW / logW, targetH / logH);
  }

  const safeDarkBg =
    prof.brandKey === 'heytea'
      ? '#2d333d'
      : prof.brandKey === 'zus-coffee'
        ? '#0A2240'
        : prof.facadeType === 'japanese-machiya'
          ? '#2c1e14'
          : store.brandBg && !isHexLight(store.brandBg)
            ? store.brandBg
            : '#181c24';

  const bg = prof.isLight ? '#d4cec2' : safeDarkBg;
  const border = prof.isLight
    ? '#1c1917'
    : prof.facadeType === 'sports-industrial'
      ? '#94a3b8'
      : store.accent || '#c9a66b';
  const fg = prof.isLight ? '#0a0c10' : '#f8fafc';
  const sub = prof.isLight ? '#1c1917' : border;

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, logW, logH);

  // Subtle brushed-stone / brushed-metal horizontal sheen for light blades
  if (prof.isLight) {
    for (let y = 0; y < logH; y += 6) {
      ctx.fillStyle = y % 12 === 0 ? 'rgba(255,255,255,0.10)' : 'rgba(20,16,12,0.04)';
      ctx.fillRect(0, y, logW, 3);
    }
  }

  ctx.strokeStyle = border;
  ctx.lineWidth = prof.isLight ? 10 : 8;
  ctx.strokeRect(10, 10, 492, 236);

  ctx.fillStyle = sub;
  ctx.textAlign = 'center';
  fillAutoFitText(ctx, store.lot || '1U', 256, 86, 404, 34, '800', '"Montserrat", sans-serif', 3);

  ctx.fillStyle = fg;
  const rawShort = (prof.displayTitle || store.name).split('•')[0].split('&')[0].trim();
  const shortBrand = prof.brandKey === 'come-true' ? 'COME TRUE CAFE' : rawShort;
  const bladeTracking = shortBrand.length > 10 ? 1 : Math.min(prof.tracking, 3);
  const bladeWeight = prof.isLight ? '800' : prof.weight;
  fillAutoFitText(ctx, shortBrand, 256, 174, 404, 46, bladeWeight, prof.fontFamily, bladeTracking, prof.italic);
  ctx.restore();
}

const bladeCache = new Map();
export function createBladeSignTexture(store, { cache = false } = {}) {
  if (cache && bladeCache.has(store.id)) return bladeCache.get(store.id);
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  paintBladeSign(ctx, store, 256, 128);
  const tex = finalizeSignageTexture(c, { srgb: true, tag: 'blade-sign' });
  if (cache) bladeCache.set(store.id, tex);
  return tex;
}

/**
 * Printed 1 Utama Hanging Atrium Banner Texture (cached; single-tile canvas for mallArchitecture atriumBannerAtlas!)
 */
const atriumBannerCache = new Map();
export function createAtriumBannerTexture(title, sub, bgHex = '#0f172a', accentHex = '#fbbf24') {
  const key = `${title}|${sub}|${bgHex}|${accentHex}`;
  if (atriumBannerCache.has(key)) return atriumBannerCache.get(key);
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 768;
  const ctx = c.getContext('2d', { willReadFrequently: true });

  const g = ctx.createLinearGradient(0, 0, 0, 768);
  g.addColorStop(0, bgHex);
  g.addColorStop(0.5, '#1e293b');
  g.addColorStop(1, bgHex);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 768);

  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 10;
  ctx.strokeRect(10, 10, 236, 748);

  ctx.fillStyle = accentHex;
  ctx.beginPath();
  ctx.arc(128, 150, 56, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#09090b';
  ctx.textAlign = 'center';
  fillAutoFitText(ctx, '1U', 128, 166, 90, 44, '800');

  ctx.fillStyle = '#ffffff';
  fillAutoFitText(ctx, title, 128, 340, 210, 34, '800');
  ctx.fillStyle = accentHex;
  fillAutoFitText(ctx, sub, 128, 410, 210, 22, '700');
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  fillAutoFitText(ctx, 'IT’S ALL IN ONE', 128, 660, 210, 20, '800');

  const tex = finalizeTexture(c, { srgb: true });
  atriumBannerCache.set(key, tex);
  return tex;
}

function drawRoundRectPath(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.lineTo(x + w - rr, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
  ctx.lineTo(x + w, y + h - rr);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
  ctx.lineTo(x + rr, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
  ctx.lineTo(x, y + rr);
  ctx.quadraticCurveTo(x, y, x + rr, y);
  ctx.closePath();
}

const kioskFidelityCache = new Map();
const kioskSignCache = new Map();
export function createKioskSignTexture(kiosk) {
  const cacheKey = kiosk.id || `${kiosk.name}|${kiosk.lot}`;
  if (kioskSignCache.has(cacheKey)) return kioskSignCache.get(cacheKey);
  const raw = _createKioskSignTextureRaw(kiosk);
  const kid = (kiosk.id || '').toLowerCase();
  const kName = (kiosk.name || '').toUpperCase();
  // Auntie Anne's oval ring in mallArchitecture.js clones signTex with repeat.set(3, 1), so keep ONLY Auntie Anne's standalone!
  const isAuntie = kid === 'k-auntie' || kName.includes('AUNTIE ANNE');
  let tex = raw;
  if (!isAuntie && raw?.image && !raw.userData?.atlasPacked) {
    tex = packIntoSignAtlas(raw.image);
    if (typeof raw.dispose === 'function') raw.dispose();
  } else if (tex) {
    tex.anisotropy = 8;
    tex.userData = { ...(tex.userData || {}), isSignage: true };
  }
  kioskSignCache.set(cacheKey, tex);
  return tex;
}

function _createKioskSignTextureRaw(kiosk) {
  const kid = (kiosk.id || '').toLowerCase();
  const kName = (kiosk.name || '').toUpperCase();
  const fidelityKiosk = (kid === 'k-boost' || kid === 'k-samsung') ? null : getFidelityKioskSignPainter(kiosk);
  if (fidelityKiosk) {
    if (kioskFidelityCache.has(fidelityKiosk.key)) {
      return kioskFidelityCache.get(fidelityKiosk.key);
    }
    const fCanvas = document.createElement('canvas');
    fCanvas.width = 512;
    fCanvas.height = 128;
    const fCtx = fCanvas.getContext('2d', { willReadFrequently: true });
    try {
      if (fidelityKiosk.painter(fCtx, fCanvas.width, fCanvas.height, kiosk) === true) {
        const tex = packIntoSignAtlas(fCanvas);
        kioskFidelityCache.set(fidelityKiosk.key, tex);
        return tex;
      }
    } catch (err) {
      console.warn(`[Fidelity:graphics] Kiosk sign painter "${fidelityKiosk.key}" failed:`, err);
    }
  }

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });

  if (kid === 'k-garrett' || kName.includes('GARRETT')) {
    // Garrett Popcorn Shops: Navy & royal-blue striped backdrop + navy/gold oval Garrett popcorn shops SINCE 1949
    const stripeW = 32;
    for (let x = 0; x < 512; x += stripeW) {
      ctx.fillStyle = Math.round(x / stripeW) % 2 === 0 ? '#0f1e47' : '#1d4ed8';
      ctx.fillRect(x, 0, stripeW, 128);
    }
    ctx.fillStyle = '#0f1e47';
    ctx.beginPath();
    ctx.ellipse(256, 64, 178, 54, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#eab308';
    ctx.lineWidth = 4.5;
    ctx.stroke();
    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(256, 64, 171, 47, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#fde047';
    fillAutoFitText(ctx, 'SINCE 1949', 256, 30, 160, 11, '700', '"Jost", sans-serif', 2);
    ctx.fillStyle = '#ffffff';
    fillAutoFitText(ctx, 'Garrett', 256, 74, 240, 44, '700', '"Cormorant Garamond", "Georgia", serif', 1, true);
    ctx.fillStyle = '#fde68a';
    fillAutoFitText(ctx, 'popcorn shops', 256, 98, 220, 17, '600', '"Cormorant Garamond", "Georgia", serif', 1, true);
    return finalizeTexture(canvas, { srgb: true });
  }

  if (kid === 'k-auntie' || kName.includes('AUNTIE ANNE')) {
    // Auntie Anne's: Crisp white/light-silver header + glowing cyan Auntie Anne's + pretzel with golden halo
    const bg = ctx.createLinearGradient(0, 0, 0, 128);
    bg.addColorStop(0, '#f8fafc');
    bg.addColorStop(1, '#e6edf5');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 128);
    ctx.fillStyle = '#0ea5e9';
    ctx.fillRect(0, 120, 512, 8);

    // Pretzel + golden halo icon on left
    ctx.save();
    ctx.translate(64, 70);
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.ellipse(0, -30, 18, 5, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(-9, -4, 12, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(9, -4, 12, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 6, 20, 0.15, Math.PI - 0.15);
    ctx.stroke();
    ctx.restore();

    ctx.textAlign = 'center';
    ctx.save();
    ctx.shadowColor = 'rgba(14, 165, 233, 0.45)';
    ctx.shadowBlur = 10;
    ctx.fillStyle = '#0ea5e9';
    fillAutoFitText(ctx, "Auntie Anne's", 294, 80, 365, 50, '700', '"Playfair Display", "Georgia", serif', 1, false);
    ctx.restore();
    ctx.fillStyle = '#334155';
    ctx.font = '700 11px "Jost", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('KEDAI ROTI • LOT LGK3', 18, 22);
    return finalizeTexture(canvas, { srgb: true });
  }

  if (kid === 'k-kenangan' || kName.includes('KENANGAN')) {
    // Kenangan Coffee: Blonde oak fascia + crisp white Kenangan COFFEE
    const bg = ctx.createLinearGradient(0, 0, 512, 0);
    bg.addColorStop(0, '#ceb084');
    bg.addColorStop(0.5, '#dfc49c');
    bg.addColorStop(1, '#c9a97c');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 128);
    for (let y = 0; y < 128; y += 5) {
      ctx.fillStyle = y % 10 === 0 ? 'rgba(120, 78, 36, 0.08)' : 'rgba(255, 248, 235, 0.08)';
      ctx.fillRect(0, y, 512, 2);
    }
    ctx.fillStyle = 'rgba(64, 42, 20, 0.72)';
    ctx.font = '700 12px "Jost", sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('LGK 101B', 494, 24);

    ctx.save();
    ctx.shadowColor = 'rgba(28, 18, 10, 0.55)';
    ctx.shadowBlur = 6;
    ctx.shadowOffsetY = 2;
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'right';
    fillAutoFitText(ctx, 'Kenangan', 268, 82, 240, 46, '700', '"Playfair Display", "Georgia", serif', 0, true);
    ctx.textAlign = 'left';
    fillAutoFitText(ctx, 'COFFEE', 280, 82, 200, 38, '800', '"Jost", sans-serif', 2, false);
    ctx.restore();
    return finalizeTexture(canvas, { srgb: true });
  }

  if (kid === 'k-bungkus' || kName.includes('BUNGKUS')) {
    // Bungkus Kaw Kaw: Deep forest-green kopitiam louvers + bold white BUNGKUS KAW KAW
    ctx.fillStyle = '#144a32';
    ctx.fillRect(0, 0, 512, 128);
    for (let y = 0; y < 128; y += 16) {
      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.fillRect(0, y, 512, 3);
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fillRect(0, y + 3, 512, 2);
    }
    ctx.strokeStyle = '#0c3322';
    ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, 506, 122);

    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.font = '700 13px "Jost", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('KAFE', 18, 28);
    ctx.textAlign = 'right';
    ctx.fillText('LGK105', 494, 28);

    ctx.save();
    ctx.shadowColor = 'rgba(255,255,255,0.45)';
    ctx.shadowBlur = 8;
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'BUNGKUS', 256, 66, 360, 50, '800', '"Oswald", sans-serif', 3);
    fillAutoFitText(ctx, 'KAW KAW', 256, 108, 280, 34, '800', '"Playfair Display", serif', 2, true);
    ctx.fillRect(92, 92, 54, 5);
    ctx.fillRect(366, 92, 54, 5);
    ctx.restore();
    return finalizeTexture(canvas, { srgb: true });
  }

  if (kid === 'k-nadeje' || kName.includes('NADEJE')) {
    // Nadeje: Deep navy pill + gold rim + starburst heart + white script Nadeje
    ctx.fillStyle = '#091228';
    ctx.fillRect(0, 0, 512, 128);
    drawRoundRectPath(ctx, 14, 10, 484, 108, 54);
    ctx.fillStyle = '#0f1c3f';
    ctx.fill();
    ctx.strokeStyle = '#d4af5e';
    ctx.lineWidth = 5;
    ctx.stroke();

    // Starburst square emblem with red heart on left
    ctx.save();
    ctx.translate(106, 64);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(-30, -30, 60, 60);
    ctx.strokeStyle = '#1d4ed8';
    ctx.lineWidth = 3;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 10, Math.sin(a) * 10);
      ctx.lineTo(Math.cos(a) * 28, Math.sin(a) * 28);
      ctx.stroke();
    }
    // Red heart center
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.moveTo(0, 10);
    ctx.bezierCurveTo(-14, 0, -14, -12, -5, -12);
    ctx.bezierCurveTo(-1, -12, 0, -7, 0, -7);
    ctx.bezierCurveTo(0, -7, 1, -12, 5, -12);
    ctx.bezierCurveTo(14, -12, 14, 0, 0, 10);
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'Nadeje', 302, 84, 290, 62, '700', '"Cormorant Garamond", "Georgia", serif', 1, true);
    return finalizeTexture(canvas, { srgb: true });
  }

  if (kid === 'k-beutea' || kName.includes('BEUTEA')) {
    // Beutea: Dark-wood pill + gold rim + red octagonal lady emblem + 茶仙子 BEUTEA
    ctx.fillStyle = '#26180f';
    ctx.fillRect(0, 0, 512, 128);
    drawRoundRectPath(ctx, 14, 10, 484, 108, 54);
    const wg = ctx.createLinearGradient(0, 10, 0, 118);
    wg.addColorStop(0, '#5a3d28');
    wg.addColorStop(0.5, '#48301e');
    wg.addColorStop(1, '#362214');
    ctx.fillStyle = wg;
    ctx.fill();
    ctx.strokeStyle = '#d4af5e';
    ctx.lineWidth = 4.5;
    ctx.stroke();

    // Red octagonal lady emblem
    ctx.save();
    ctx.translate(92, 64);
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      const px = Math.cos(a) * 38;
      const py = Math.sin(a) * 38;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = '#b91c1c';
    ctx.fill();
    ctx.strokeStyle = '#fde68a';
    ctx.lineWidth = 3;
    ctx.stroke();
    // Stylized lady hair & face silhouette
    ctx.fillStyle = '#18181b';
    ctx.beginPath();
    ctx.arc(-4, -14, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(2, -2, 17, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fef3c7';
    ctx.beginPath();
    ctx.ellipse(4, 0, 12, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.arc(-8, -14, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, '茶仙子', 298, 62, 260, 44, '800', '"Noto Serif JP", serif', 8);
    fillAutoFitText(ctx, 'BEUTEA', 298, 102, 260, 28, '700', '"Jost", sans-serif', 8);
    return finalizeTexture(canvas, { srgb: true });
  }

  if (kid === 'k-boost' || kName.includes('BOOST')) {
    // Photo-matched POV-16 Boost Juice Bars: Vibrant lime-green kiosk wrap + bold colorful BOOST + generous safe margins (ZERO text clipping!)
    const bg = ctx.createLinearGradient(0, 0, 512, 128);
    bg.addColorStop(0, '#78cc18');
    bg.addColorStop(0.55, '#65b312');
    bg.addColorStop(1, '#4f960b');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 128);
    ctx.fillStyle = '#bef264';
    ctx.fillRect(0, 0, 512, 6);
    ctx.fillStyle = '#14532d';
    ctx.fillRect(0, 120, 512, 8);

    // Left illuminated smoothie menu preview (safely inset 22px from left edge)
    ctx.fillStyle = '#111827';
    ctx.fillRect(22, 16, 102, 94);
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(27, 21, 92, 18);
    ctx.fillStyle = '#14532d';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'SMOOTHIES', 73, 34, 84, 11, '800', '"Jost", sans-serif', 1);
    const drinkCols = ['#f97316', '#ec4899', '#facc15', '#84cc16'];
    for (let d = 0; d < 4; d++) {
      ctx.fillStyle = drinkCols[d];
      ctx.fillRect(30 + d * 22, 50, 16, 44);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(32 + d * 22, 46, 12, 5);
    }

    // Center-right BOOST JUICE BARS with wide safe margins (x=140..484 -> width 344px)
    const letters = [
      ['B', '#ef4444', -80, -0.06],
      ['O', '#f97316', -40, 0.05],
      ['O', '#eab308', 0, -0.05],
      ['S', '#06b6d4', 40, 0.06],
      ['T', '#8b5cf6', 80, -0.06]
    ];
    ctx.textAlign = 'center';
    ctx.font = '900 54px "Jost", "Arial Black", sans-serif';
    ctx.lineJoin = 'round';
    for (const [ch, col, dx, rot] of letters) {
      ctx.save();
      ctx.translate(312 + dx, 68);
      ctx.rotate(rot);
      ctx.strokeStyle = col;
      ctx.lineWidth = 9;
      ctx.strokeText(ch, 0, 0);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(ch, 0, 0);
      ctx.restore();
    }
    ctx.fillStyle = '#fefce8';
    fillAutoFitText(ctx, 'BOOST JUICE BARS  •  the way you feel', 312, 104, 336, 15, '800', '"Jost", sans-serif', 1);
    return finalizeTexture(canvas, { srgb: true });
  }

  if (kid === 'k-baskin' || kName.includes('BASKIN')) {
    // Baskin Robbins: White + magenta/navy BASKIN BR ROBBINS
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, 512, 128);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(0, 120, 512, 8);

    ctx.fillStyle = '#1e293b';
    ctx.font = '700 11px "Jost", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('KEDAI AISKRIM', 18, 22);
    ctx.textAlign = 'right';
    ctx.fillText('LOT NO : FK-8', 494, 22);

    ctx.textAlign = 'center';
    ctx.lineJoin = 'round';
    ctx.font = '800 32px "Jost", sans-serif';
    ctx.strokeStyle = '#1e1b4b';
    ctx.lineWidth = 5;
    ctx.strokeText('BASKIN', 100, 84);
    ctx.fillStyle = '#ffffff';
    ctx.fillText('BASKIN', 100, 84);

    // Iconic B-R (with pink 31 accents)
    ctx.font = '900 70px "Georgia", serif';
    ctx.strokeStyle = '#1e1b4b';
    ctx.lineWidth = 5;
    ctx.strokeText('B', 228, 92);
    ctx.fillStyle = '#ffffff';
    ctx.fillText('B', 228, 92);
    ctx.fillStyle = '#db2777';
    ctx.fillRect(228, 44, 18, 46);
    ctx.strokeText('R', 274, 92);
    ctx.fillStyle = '#db2777';
    ctx.fillText('R', 274, 92);

    ctx.font = '800 32px "Jost", sans-serif';
    ctx.strokeStyle = '#1e1b4b';
    ctx.lineWidth = 5;
    ctx.strokeText('ROBBINS', 404, 84);
    ctx.fillStyle = '#ffffff';
    ctx.fillText('ROBBINS', 404, 84);
    return finalizeTexture(canvas, { srgb: true });
  }

  if (kid === 'k-owala' || kName.includes('OWALA')) {
    // Owala: Deep navy + glowing white lowercase owala®
    ctx.fillStyle = '#162a5c';
    ctx.fillRect(0, 0, 512, 128);
    ctx.fillStyle = '#2563eb';
    ctx.fillRect(0, 122, 512, 6);
    ctx.fillStyle = 'rgba(226, 232, 240, 0.78)';
    ctx.font = '600 10px "Jost", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('KEDAI BOTOL MINUMAN', 16, 22);
    ctx.textAlign = 'right';
    ctx.fillText('LOT: FK2', 496, 22);

    ctx.save();
    ctx.shadowColor = 'rgba(255,255,255,0.65)';
    ctx.shadowBlur = 10;
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'owala®', 256, 86, 250, 56, '800', '"Jost", sans-serif', 2);
    ctx.restore();
    return finalizeTexture(canvas, { srgb: true });
  }

  if (kid === 'k-tealive' || kName.includes('TEALIVE')) {
    // Tealive Plus: Deep royal-blue pill + glowing white tealive plus
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, 512, 128);
    drawRoundRectPath(ctx, 14, 10, 484, 108, 22);
    ctx.fillStyle = '#14358c';
    ctx.fill();
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.save();
    ctx.shadowColor = 'rgba(255,255,255,0.55)';
    ctx.shadowBlur = 8;
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'tealive plus', 256, 84, 420, 62, '700', '"Jost", sans-serif', 2);
    // Golden tea-leaf accent on the p cross-bar
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.ellipse(304, 68, 12, 5, -0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    return finalizeTexture(canvas, { srgb: true });
  }

  if (kid === 'k-llaollao' || kName.includes('LLAOLLAO')) {
    // llaollao: Crisp white + lime-green llaollao.
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, 512, 128);
    ctx.fillStyle = '#84cc16';
    ctx.fillRect(0, 120, 512, 8);
    ctx.fillStyle = '#475569';
    ctx.font = '700 10px "Jost", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('KEDAI AIS KRIM', 18, 22);

    ctx.fillStyle = '#76b82a';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'llaollao.', 256, 86, 400, 74, '800', '"Jost", sans-serif', 1);
    return finalizeTexture(canvas, { srgb: true });
  }

  if (kid === 'k-samsung' || kName.includes('SAMSUNG')) {
    // Photo-matched POV-22 2F Promenade: Crisp white-framed gantry header 'SK 2A KEDAI ALAT TELEKOMUNIKASI | SAMSUNG' w/ bright backlit white channel-letter SAMSUNG!
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, 512, 128);
    ctx.fillStyle = '#181c24';
    ctx.fillRect(10, 32, 492, 86);
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 3;
    ctx.strokeRect(10, 32, 492, 86);
    ctx.fillStyle = '#1e293b';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'SK 2A  KEDAI ALAT TELEKOMUNIKASI  |  SAMSUNG', 256, 22, 476, 13, '800', '"Jost", sans-serif', 2);

    ctx.save();
    ctx.shadowColor = 'rgba(255, 255, 255, 0.85)';
    ctx.shadowBlur = 10;
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'SAMSUNG', 256, 94, 340, 56, '800', '"Jost", sans-serif', 12);
    ctx.restore();
    return finalizeTexture(canvas, { srgb: true });
  }

  if (kid === 'k-photoism' || kName.includes('PHOTOISM')) {
    // Photoism: Matte black + white serif Photoism
    ctx.fillStyle = '#111215';
    ctx.fillRect(0, 0, 512, 128);
    ctx.strokeStyle = '#27272a';
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, 508, 124);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'Photoism', 256, 88, 420, 68, '700', '"Playfair Display", "Georgia", serif', 2);
    return finalizeTexture(canvas, { srgb: true });
  }

  if (kid === 'k-memori' || kName.includes('MEMORI')) {
    // Memori: Circular white/magenta MEMORI 추억 camera icon
    ctx.fillStyle = '#22182b';
    ctx.fillRect(0, 0, 512, 128);
    ctx.save();
    ctx.translate(256, 64);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(0, 0, 54, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#d946ef';
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.fillStyle = '#c026d3';
    ctx.textAlign = 'center';
    ctx.font = '800 16px "Jost", sans-serif';
    ctx.fillText('MEMORI', 0, -24);
    // Magenta camera icon
    drawRoundRectPath(ctx, -20, -14, 40, 26, 5);
    ctx.fill();
    ctx.fillRect(-9, -19, 18, 6);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(0, -1, 7.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#c026d3';
    ctx.font = '700 15px "Jost", sans-serif';
    ctx.fillText('추억', 0, 34);
    ctx.restore();
    return finalizeTexture(canvas, { srgb: true });
  }

  if (kid === 'k-zus2f' || kName.includes('ZUS')) {
    // ZUS Coffee kiosk: Deep navy #0A2240 + white Zeus cup medallion + ZUS COFFEE
    ctx.fillStyle = '#0A2240';
    ctx.fillRect(0, 0, 512, 128);
    ctx.strokeStyle = '#60a5fa';
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, 508, 124);
    ctx.save();
    ctx.translate(92, 64);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, 28, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(-10, -5);
    ctx.lineTo(10, -5);
    ctx.lineTo(7, 14);
    ctx.lineTo(-7, 14);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(-12, -9, 24, 3);
    ctx.restore();
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'ZUS COFFEE', 298, 80, 310, 44, '800', '"Jost", sans-serif', 5);
    return finalizeTexture(canvas, { srgb: true });
  }

  ctx.fillStyle = kiosk.color || '#18181b';
  ctx.fillRect(0, 0, 512, 128);
  ctx.strokeStyle = kiosk.accent || '#fbbf24';
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, 504, 120);

  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  fillAutoFitText(ctx, kiosk.name, 256, 56, 470, 30, '800');

  ctx.fillStyle = kiosk.accent || '#fde68a';
  fillAutoFitText(ctx, `${kiosk.lot} • ${kiosk.sub}`, 256, 96, 470, 19, '700');

  return finalizeTexture(canvas, { srgb: true });
}

const galleryArtworkCache = new Map();
export function createGalleryArtworkTexture(seed = 1) {
  const key = seed % 4;
  if (galleryArtworkCache.has(key)) return galleryArtworkCache.get(key);
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 320;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });

  const palettes = [
    ['#0f172a', '#0284c7', '#38bdf8', '#fbbf24'],
    ['#4c0519', '#e11d48', '#fb7185', '#fef08a'],
    ['#064e3b', '#10b981', '#6ee7b7', '#f59e0b'],
    ['#2e1065', '#7c3aed', '#f472b6', '#fde68a']
  ];
  const pal = palettes[key];
  ctx.fillStyle = pal[0];
  ctx.fillRect(0, 0, 256, 320);

  for (let i = 0; i < 9; i++) {
    ctx.fillStyle = pal[(i % 3) + 1];
    ctx.globalAlpha = 0.78;
    const rx = hash2(key * 11 + i, 2.3) * 200 + 28;
    const ry = hash2(key * 17 + i, 5.7) * 240 + 40;
    const rr = 22 + hash2(key + i, 8.1) * 58;
    ctx.beginPath();
    ctx.arc(rx, ry, rr, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1.0;
  ctx.strokeStyle = '#f8fafc';
  ctx.lineWidth = 14;
  ctx.strokeRect(7, 7, 242, 306);

  const tex = packIntoSignAtlas(canvas);
  galleryArtworkCache.set(key, tex);
  return tex;
}

const wayfindingTexCache = new Map();
export function createWayfindingTexture(leftText, centerBadge, rightText, accent = '#38bdf8') {
  const key = `${leftText}|${centerBadge}|${rightText}|${accent}`;
  if (wayfindingTexCache.has(key)) return wayfindingTexCache.get(key);
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 160;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });

  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, 1024, 160);
  ctx.fillStyle = accent;
  ctx.fillRect(0, 0, 1024, 8);
  ctx.fillRect(0, 152, 1024, 8);

  ctx.fillStyle = '#f8fafc';
  ctx.textAlign = 'left';
  fillAutoFitText(ctx, leftText, 28, 90, 350, 24, '700');

  ctx.textAlign = 'right';
  fillAutoFitText(ctx, rightText, 996, 90, 350, 24, '700');

  ctx.fillStyle = accent;
  ctx.fillRect(392, 32, 240, 96);
  ctx.fillStyle = '#09090b';
  ctx.textAlign = 'center';
  fillAutoFitText(ctx, centerBadge, 512, 90, 224, 24, '800');

  const tex = packIntoSignAtlas(canvas);
  wayfindingTexCache.set(key, tex);
  return tex;
}

/**
 * 100% Real 1 Utama Shopping Centre Brand Style Registry (Round-21 Full Coverage)
 * Guarantees every tenant across LG..5F gets an authentic fascia palette, typography, vector emblem, and interior panorama!
 */
const BRAND_FONTS = {
  didone: '"Bodoni Moda", "Playfair Display", "Georgia", serif',
  classicSerif: '"Cormorant Garamond", "Playfair Display", "Georgia", serif',
  geometric: '"Jost", "Montserrat", "Century Gothic", sans-serif',
  condensed: '"Oswald", "Arial Narrow", sans-serif',
  cleanSans: '"Montserrat", "Plus Jakarta Sans", sans-serif',
  cjkSerif: '"Noto Serif JP", "Yu Mincho", "Georgia", serif'
};

// Round-29: Block legacy dual-brand split fidelity overrides/painters so EVERY storefront renders 100% single-brand!
const BLOCKED_DUAL_BRAND_FIDELITY_KEYS = new Set([
  '1ue-rollerwa', 'F603A-F613',
  '1ue-babyshop', 'S620',
  'nw1f-padini-sometime', 'F330-F331',
  'nw1f-starbucks-shakeshack',
  'nw1f-buttonscarves-dyson', 'F311',
  'nw2f-nike-bata', 'S306-S308',
  'ow-fipper', 'S139',
  'ow-soxworld', 'S126A',
  'ow-gamers-hideout', 'S103',
  'ow-the-face-shop', 'F136',
  'S108',
  'ow-g117-skechers-footlocker', 'G117-G119',
  'ow-g106-watatime-patchi', 'G106',
  'ow-g139a-mac-guardian', 'G139A',
  'ow-g128-cong-gigi', 'G128',
  'pr-putien', 'G213A',
  'pr-johnnys', 'G215-G216',
  'pr-sun-moulin', 'G201',
  'pr-trapo-scoop', 'S202D',
  'pr-restoerun', 'S212',
  'pr-itsu', 'S213A',
  'pr-celeb-fit', 'S216A',
  'rf-converse-nb', 'S303A-S303B',
  // Round-29 Phase 3A: Supersede legacy fidelity fascias with photo-matched AAA single-brand fascias (POV-13..28)!
  'pr-wok-hey', 'LG210',
  'pr-bee-cheng-hiang', 'LG211A',
  'ow-g108-cotton-on', 'G108-G109',
  'ow-g102a-urban-revivo', 'G102A',
  'ow-g139c-sephora', 'G139C',
  'nw-ms-gf', 'G332-G339',
  'G330', 'G309',
  'rf-nandos', 'F351',
  'rf-starbucks-1f', 'F352'
]);

// Round-29 Phase 2/3A: Supersede sparse/2D fidelity backwalls with deep-perspective AAA interiors!
const SUPERSEDED_FIDELITY_BACKWALL_KEYS = new Set([
  'S140',
  'G320',
  'G139C',
  'LG211A',
  'OV301',
  'OV301-N',
  'S333'
]);

export const STORE_BRAND_STYLES = [
  // --- HERO SINGLE-BRAND TENANTS (1F Old Wing, G/1F Oval, 2F 1UE) ---
  { match: /NITORI/, brandKey: 'nitori', facadeType: 'minimalist-tech', fasciaH: 1.38, materialStyle: 'nitori-teal', bg: '#0d9488', bg2: '#0f766e', fg: '#ffffff', accent: '#5eead4', isLight: false, font: 'geometric', weight: '800', tracking: 8, title: 'NITORI', subTag: 'ニトリ • JAPAN HOME FURNISHINGS', emblem: 'nitori-sq', interiorKey: 'int-nitori' },
  { match: /^IORA\b|\bIORA\b/, brandKey: 'iora', facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'iora-alabaster', bg: '#f5efe6', bg2: '#eae1d3', fg: '#181512', accent: '#9c7c52', isLight: true, font: 'didone', weight: '600', tracking: 20, title: 'iORA', subTag: 'CONTEMPORARY WOMEN', emblem: 'geo-bar', interiorKey: 'int-apparel-light' },
  { match: /\bMELVITA\b/, brandKey: 'melvita', facadeType: 'luxury-fashion', fasciaH: 1.28, materialStyle: 'melvita-provence', bg: '#f6eed8', bg2: '#ede1c4', fg: '#14532d', accent: '#eab308', isLight: true, font: 'classicSerif', weight: '700', tracking: 8, title: 'Melvita', subTag: 'ORGANIC BEAUTY • FRANCE', emblem: 'leaf', interiorKey: 'int-melvita' },
  { match: /\bHOOGA\b/, brandKey: 'hooga', facadeType: 'minimalist-tech', fasciaH: 1.30, materialStyle: 'hooga-nordic', bg: '#3b291d', bg2: '#261a12', fg: '#ffffff', accent: '#d6cfc2', isLight: false, font: 'geometric', weight: '600', tracking: 24, title: 'HOOGA', subTag: '', emblem: 'geo-bar', interiorKey: 'int-hooga' },
  { match: /NEAL['’]?S YARD/, brandKey: 'neals-yard', facadeType: 'luxury-fashion', fasciaH: 1.28, materialStyle: 'neals-cobalt', bg: '#163a70', bg2: '#0f2952', fg: '#ffffff', accent: '#93c5fd', isLight: false, font: 'classicSerif', weight: '700', tracking: 8, title: "NEAL'S YARD REMEDIES", subTag: 'COVENT GARDEN • ORGANIC APOTHECARY', emblem: 'cobalt-tree', interiorKey: 'int-neals-yard' },
  { match: /GIORDANO/, brandKey: 'giordano', facadeType: 'luxury-fashion', fasciaH: 1.24, materialStyle: 'giordano-slate', bg: '#1a2232', bg2: '#111722', fg: '#ffffff', accent: '#ef4444', isLight: false, font: 'geometric', weight: '800', tracking: 14, title: 'GIORDANO', subTag: 'WORLD WITHOUT STRANGERS', emblem: 'red-box', interiorKey: 'int-apparel-dark' },
  { match: /\bALDO\b/, brandKey: 'aldo', facadeType: 'luxury-fashion', fasciaH: 1.24, materialStyle: 'aldo-black', bg: '#111216', bg2: '#08090c', fg: '#ffffff', accent: '#e4e4e7', isLight: false, font: 'geometric', weight: '800', tracking: 16, title: 'ALDO', subTag: '', emblem: 'shoe', interiorKey: 'int-footwear' },
  { match: /NAELOFAR/, brandKey: 'naelofar', facadeType: 'luxury-fashion', fasciaH: 1.24, materialStyle: 'naelofar-blush', bg: '#f5e6e8', bg2: '#ebd5d9', fg: '#5c232c', accent: '#c99383', isLight: true, font: 'classicSerif', weight: '700', tracking: 12, title: 'NAELOFAR', subTag: 'MODEST HIJAB COUTURE', emblem: 'heart', interiorKey: 'int-apparel-light' },
  { match: /SAMSONITE/, brandKey: 'samsonite', facadeType: 'luxury-fashion', fasciaH: 1.28, materialStyle: 'samsonite-navy', bg: '#102a4e', bg2: '#091830', fg: '#ffffff', accent: '#38bdf8', isLight: false, font: 'geometric', weight: '700', tracking: 10, title: 'Samsonite', subTag: 'LUXURY TRAVEL LUGGAGE', emblem: 'suitcase', interiorKey: 'int-luggage' },
  { match: /\bTOMAZ\b/, brandKey: 'tomaz', facadeType: 'luxury-fashion', fasciaH: 1.26, materialStyle: 'tomaz-espresso', bg: '#211c17', bg2: '#13100d', fg: '#ffffff', accent: '#d4af37', isLight: false, font: 'classicSerif', weight: '700', tracking: 14, title: 'TOMAZ', subTag: 'HERITAGE SHOES & SUITS', emblem: 'crown', interiorKey: 'int-footwear' },
  { match: /MISSION Q/, brandKey: 'mission-q', facadeType: 'entertainment-marquee', fasciaH: 1.44, materialStyle: 'mission-q-neon', bg: '#100e26', bg2: '#080614', fg: '#fef08a', accent: '#f43f5e', isLight: false, font: 'condensed', weight: '800', tracking: 10, title: 'MISSION-Q', subTag: 'ESCAPE ROOM • MYSTERY VAULT', emblem: 'neon-key', interiorKey: 'int-mission-q' },

  // --- FOOTWEAR & LEATHER BOUTIQUES (100% SINGLE-BRAND) ---
  { match: /CHARLES & KEITH/, brandKey: 'charles-keith', facadeType: 'luxury-fashion', fasciaH: 1.20, materialStyle: 'custom-brand', bg: '#f0ebe2', bg2: '#e2dacb', fg: '#141210', accent: '#9c7c52', isLight: true, font: 'geometric', weight: '600', tracking: 14, title: 'CHARLES & KEITH', subTag: 'SINGAPORE', emblem: 'geo-bar', interiorKey: 'int-footwear' },
  { match: /\bCLARKS\b/, brandKey: 'clarks', facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#282320', bg2: '#1a1715', fg: '#f8f5f0', accent: '#d4a359', isLight: false, font: 'classicSerif', weight: '700', tracking: 8, title: 'Clarks', subTag: 'SINCE 1825 • SOMERSET', emblem: 'shoe', interiorKey: 'int-footwear' },
  { match: /\bECCO\b/, brandKey: 'ecco', facadeType: 'luxury-fashion', fasciaH: 1.20, materialStyle: 'custom-brand', bg: '#ede6da', bg2: '#dfd6c6', fg: '#1c1814', accent: '#8b6a44', isLight: true, font: 'geometric', weight: '700', tracking: 16, title: 'ecco', subTag: 'DANISH LEATHER FOOTWEAR', emblem: 'shoe', interiorKey: 'int-footwear' },
  { match: /VINCCI/, brandKey: 'vincci', facadeType: 'luxury-fashion', fasciaH: 1.20, materialStyle: 'custom-brand', bg: '#f6f1ea', bg2: '#e9e0d3', fg: '#1c1814', accent: '#b4944e', isLight: true, font: 'didone', weight: '700', tracking: 16, title: 'VINCCI', subTag: 'FOOTWEAR & ACCESSORIES', emblem: 'diamond', interiorKey: 'int-footwear' },
  { match: /CHRISTY NG/, brandKey: 'christy-ng', facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#f7f2eb', bg2: '#eae1d4', fg: '#231b15', accent: '#b4944e', isLight: true, font: 'didone', weight: '700', tracking: 12, title: 'CHRISTY NG', subTag: 'BESPOKE TOTES & SHOES', emblem: 'monogram-circ', interiorKey: 'int-footwear' },
  { match: /FELANCY/, brandKey: 'felancy', facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#5e1738', bg2: '#3f0e25', fg: '#fce7f3', accent: '#f472b6', isLight: false, font: 'classicSerif', weight: '700', tracking: 12, title: 'FELANCY', subTag: 'INTIMATE APPAREL & LINGERIE', emblem: 'heart', interiorKey: 'int-apparel-dark' },
  { match: /BIRKENSTOCK/, brandKey: 'birkenstock', facadeType: 'luxury-fashion', fasciaH: 1.24, materialStyle: 'custom-brand', bg: '#16356b', bg2: '#0e244c', fg: '#ffffff', accent: '#93c5fd', isLight: false, font: 'geometric', weight: '800', tracking: 10, title: 'BIRKENSTOCK', subTag: 'GERMAN CORK FOOTBEDS • EST. 1774', emblem: 'shoe', interiorKey: 'int-footwear' },
  { match: /\bBATA\b/, brandKey: 'bata', facadeType: 'luxury-fashion', fasciaH: 1.26, materialStyle: 'custom-brand', bg: '#f8fafc', bg2: '#e2e8f0', fg: '#dc2626', accent: '#dc2626', isLight: true, font: 'classicSerif', weight: '800', italic: true, tracking: 6, title: 'Bata', subTag: 'COMFORT FOOTWEAR • SINCE 1894', emblem: 'shoe', interiorKey: 'int-footwear' },
  { match: /\bGEOX\b/, brandKey: 'geox', facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#1c1d22', bg2: '#111216', fg: '#ffffff', accent: '#dc2626', isLight: false, font: 'geometric', weight: '800', tracking: 14, title: 'GEOX', subTag: 'ITALIAN BREATHABLE FOOTWEAR', emblem: 'shoe', interiorKey: 'int-footwear' },
  { match: /SKECHERS/, brandKey: 'skechers', facadeType: 'sports-industrial', fasciaH: 1.32, materialStyle: 'custom-brand', bg: '#0c234b', bg2: '#071632', fg: '#ffffff', accent: '#38bdf8', isLight: false, font: 'condensed', weight: '800', tracking: 10, title: 'SKECHERS', subTag: 'SLIP-INS • PERFORMANCE FOOTWEAR', emblem: 'bolt', interiorKey: 'int-footwear' },
  { match: /FOOT LOCKER/, brandKey: 'foot-locker', facadeType: 'sports-industrial', fasciaH: 1.32, materialStyle: 'custom-brand', bg: '#111216', bg2: '#08090c', fg: '#ffffff', accent: '#ef4444', isLight: false, font: 'condensed', weight: '900', tracking: 8, title: 'Foot Locker', subTag: 'SNEAKER CULTURE • GLOBAL DROPS', emblem: 'stripe-bar', interiorKey: 'int-footwear' },
  { match: /RES\|TOE\|RUN/, brandKey: 'res-toe-run', facadeType: 'sports-industrial', fasciaH: 1.28, materialStyle: 'res-toe-run-burgundy', bg: '#881337', bg2: '#5c0c24', fg: '#ffffff', accent: '#ffffff', isLight: false, font: 'geometric', weight: '800', tracking: 6, title: 'Res|Toe|Run', subTag: 'KEDAI KASUT', emblem: 'shoe', interiorKey: 'int-res-toe-run' },
  { match: /\bSHINS\b/, brandKey: 'shins', facadeType: 'luxury-fashion', fasciaH: 1.26, materialStyle: 'custom-brand', bg: '#9f1239', bg2: '#700c27', fg: '#ffffff', accent: '#fbcfe8', isLight: false, font: 'geometric', weight: '800', tracking: 12, title: 'SHINS', subTag: 'WORLD OF BEAUTY & HAIRCARE', emblem: 'heart', interiorKey: 'int-beauty-cosmetics' },
  { match: /FIPPER/, brandKey: 'fipper', facadeType: 'sports-industrial', fasciaH: 1.28, materialStyle: 'custom-brand', bg: '#166534', bg2: '#14532d', fg: '#fef08a', accent: '#facc15', isLight: false, font: 'geometric', weight: '800', tracking: 10, title: 'fipper', subTag: 'NATURAL RUBBER FOOTWEAR', emblem: 'leaf', interiorKey: 'int-footwear' },
  { match: /LI-NING/, brandKey: 'li-ning', facadeType: 'sports-industrial', fasciaH: 1.30, materialStyle: 'custom-brand', bg: '#b91c1c', bg2: '#7f1d1d', fg: '#ffffff', accent: '#fef08a', isLight: false, font: 'condensed', weight: '900', tracking: 10, title: 'LI-NING', subTag: 'ANYTHING IS POSSIBLE • BADMINTON', emblem: 'bolt', interiorKey: 'int-sports' },
  { match: /CONVERSE/, brandKey: 'converse', facadeType: 'sports-industrial', fasciaH: 1.30, materialStyle: 'custom-brand', bg: '#141416', bg2: '#09090b', fg: '#ffffff', accent: '#f8fafc', isLight: false, font: 'geometric', weight: '900', tracking: 12, title: 'CONVERSE ★', subTag: 'CHUCK TAYLOR ALL STAR • EST. 1908', emblem: 'star', interiorKey: 'int-footwear' },

  // --- LUGGAGE, TRAVEL & CARRY ---
  { match: /WINTER TIME/, brandKey: 'winter-time', facadeType: 'luxury-fashion', fasciaH: 1.24, materialStyle: 'custom-brand', bg: '#1e3a8a', bg2: '#172554', fg: '#ffffff', accent: '#93c5fd', isLight: false, font: 'geometric', weight: '700', tracking: 10, title: 'WINTER TIME', subTag: 'CARLTON LUGGAGE & WINTER WEAR', emblem: 'suitcase', interiorKey: 'int-luggage' },
  { match: /HYPERGEAR/, brandKey: 'hypergear', facadeType: 'sports-industrial', fasciaH: 1.28, materialStyle: 'custom-brand', bg: '#1d4ed8', bg2: '#0f2a7a', fg: '#ffffff', accent: '#38bdf8', isLight: false, font: 'condensed', weight: '800', tracking: 10, title: 'HYPERGEAR', subTag: 'WATERPROOF DRY BAGS & OUTDOOR PACKS', emblem: 'suitcase', interiorKey: 'int-luggage' },
  { match: /\bITSU\b/, brandKey: 'itsu', facadeType: 'minimalist-tech', fasciaH: 1.26, materialStyle: 'custom-brand', bg: '#1c1917', bg2: '#0f0d0c', fg: '#fde68a', accent: '#d4af37', isLight: false, font: 'geometric', weight: '800', tracking: 14, title: 'ITSU 御手', subTag: 'JAPANESE WELLNESS MASSAGE CHAIRS', emblem: 'star', interiorKey: 'int-massage-wellness' },
  { match: /TOMTOC/, brandKey: 'tomtoc', facadeType: 'sports-industrial', fasciaH: 1.28, materialStyle: 'custom-brand', bg: '#172e63', bg2: '#0f1f44', fg: '#ffffff', accent: '#60a5fa', isLight: false, font: 'geometric', weight: '700', tracking: 12, title: 'tomtoc', subTag: 'TECH SLEEVES & URBAN CARRY', emblem: 'suitcase', interiorKey: 'int-luggage' },
  { match: /MVP SPORTS/, brandKey: 'mvp-sports', facadeType: 'sports-industrial', fasciaH: 1.30, materialStyle: 'custom-brand', bg: '#1e1b2e', bg2: '#100e1a', fg: '#ffffff', accent: '#f59e0b', isLight: false, font: 'condensed', weight: '900', tracking: 10, title: 'MVP SPORTS', subTag: 'BASKETBALL • ATHLETIC PERFORMANCE', emblem: 'bolt', interiorKey: 'int-sports' },
  { match: /KIPLING/, brandKey: 'kipling', facadeType: 'luxury-fashion', fasciaH: 1.24, materialStyle: 'custom-brand', bg: '#27272a', bg2: '#18181b', fg: '#ffffff', accent: '#ec4899', isLight: false, font: 'geometric', weight: '800', tracking: 12, title: 'kipling', subTag: 'LIVE.LIGHT • BELGIAN BAGS & BACKPACKS', emblem: 'suitcase', interiorKey: 'int-luggage' },
  { match: /SOMETIME/, brandKey: 'sometime', facadeType: 'luxury-fashion', fasciaH: 1.24, materialStyle: 'custom-brand', bg: '#f4efe6', bg2: '#e7dfd1', fg: '#1c1917', accent: '#b4944e', isLight: true, font: 'didone', weight: '600', tracking: 14, title: 'sometime', subTag: 'BY ASIAN DESIGNERS • HANDBAGS', emblem: 'monogram-circ', interiorKey: 'int-footwear' },

  // --- APOTHECARY, SKINCARE, COSMETICS & PHARMACY ---
  { match: /BATH & BODY WORKS/, brandKey: 'bbw', facadeType: 'luxury-fashion', fasciaH: 1.26, materialStyle: 'custom-brand', bg: '#1d4ed8', bg2: '#1e3a8a', fg: '#ffffff', accent: '#93c5fd', isLight: false, font: 'classicSerif', weight: '700', tracking: 6, title: 'Bath & Body Works', subTag: '3-WICK CANDLES • FINE FRAGRANCE', emblem: 'leaf', interiorKey: 'int-apothecary' },
  { match: /KENS APOTHECARY/, brandKey: 'kens-apothecary', facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#1c1917', bg2: '#110f0e', fg: '#f5efe6', accent: '#c9a66b', isLight: false, font: 'classicSerif', weight: '700', tracking: 12, title: 'KENS APOTHECARY', subTag: 'DIPTYQUE • BYREDO • JO MALONE', emblem: 'cobalt-tree', interiorKey: 'int-apothecary' },
  { match: /BRITISHINDIA/, brandKey: 'britishindia', facadeType: 'luxury-fashion', fasciaH: 1.24, materialStyle: 'custom-brand', bg: '#ede6da', bg2: '#dfd5c5', fg: '#1f1b16', accent: '#8c6a4a', isLight: true, font: 'classicSerif', weight: '700', tracking: 14, title: 'BRITISHINDIA', subTag: 'TROPICAL RESORT TAILORING', emblem: 'leaf', interiorKey: 'int-apparel-light' },
  { match: /AESOP|AĒSOP/, brandKey: 'aesop', facadeType: 'luxury-fashion', fasciaH: 1.24, materialStyle: 'custom-brand', bg: '#292524', bg2: '#1c1917', fg: '#f5efe6', accent: '#b4944e', isLight: false, font: 'classicSerif', weight: '600', tracking: 14, title: 'Aēsop', subTag: 'MELBOURNE • BOTANICAL SKINCARE', emblem: 'leaf', interiorKey: 'int-apothecary' },
  { match: /\bPURAS\b/, brandKey: 'puras', facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#eff3eb', bg2: '#dfe7d7', fg: '#1f3a29', accent: '#4d7c5f', isLight: true, font: 'classicSerif', weight: '700', tracking: 14, title: 'PURAS', subTag: 'ESSENTIAL OILS & AROMATHERAPY', emblem: 'leaf', interiorKey: 'int-apothecary' },
  { match: /\bBELIF\b/, brandKey: 'belif', facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#f4f6f9', bg2: '#e6ebf2', fg: '#0f172a', accent: '#2563eb', isLight: true, font: 'classicSerif', weight: '700', tracking: 10, title: 'belif', subTag: 'HERBAL APOTHECARY SKINCARE', emblem: 'leaf', interiorKey: 'int-apothecary' },
  { match: /CLARINS/, brandKey: 'clarins', facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#b91c1c', bg2: '#881313', fg: '#ffffff', accent: '#fecaca', isLight: false, font: 'didone', weight: '700', tracking: 16, title: 'CLARINS', subTag: 'PARIS • PLANT-BASED SKINCARE', emblem: 'leaf', interiorKey: 'int-apothecary' },
  { match: /VICTORIA['’]?S SECRET/, brandKey: 'victorias-secret', facadeType: 'luxury-fashion', fasciaH: 1.24, materialStyle: 'custom-brand', bg: '#831843', bg2: '#500724', fg: '#fce7f3', accent: '#f472b6', isLight: false, font: 'didone', weight: '700', tracking: 12, title: "VICTORIA'S SECRET", subTag: 'FINE FRAGRANCES & LINGERIE', emblem: 'heart', interiorKey: 'int-beauty-cosmetics' },
  { match: /VICTORIA FACELIFT/, brandKey: 'victoria-facelift', facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#fdf2f8', bg2: '#f5dde9', fg: '#701a45', accent: '#db2777', isLight: true, font: 'classicSerif', weight: '700', tracking: 10, title: 'VICTORIA FACELIFT', subTag: 'NON-INVASIVE FACIAL LIFTING SPA', emblem: 'heart', interiorKey: 'int-salon-spa' },
  { match: /SA SA/, brandKey: 'sasa', facadeType: 'luxury-fashion', fasciaH: 1.24, materialStyle: 'custom-brand', bg: '#db2777', bg2: '#9d174d', fg: '#ffffff', accent: '#fbcfe8', isLight: false, font: 'geometric', weight: '800', tracking: 10, title: 'Sa Sa', subTag: 'MAKING LIFE BEAUTIFUL', emblem: 'heart', interiorKey: 'int-beauty-cosmetics' },
  { match: /M·A·C|\bMAC\b/, brandKey: 'mac-beauty', facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#0c0c0f', bg2: '#050507', fg: '#ffffff', accent: '#f43f5e', isLight: false, font: 'geometric', weight: '700', tracking: 18, title: 'M·A·C', subTag: 'PROFESSIONAL MAKEUP ARTISTRY', emblem: 'diamond', interiorKey: 'int-beauty-cosmetics' },
  { match: /SHU UEMURA/, brandKey: 'shu-uemura', facadeType: 'luxury-fashion', fasciaH: 1.20, materialStyle: 'custom-brand', bg: '#14171f', bg2: '#0b0d12', fg: '#ffffff', accent: '#f472b6', isLight: false, font: 'geometric', weight: '600', tracking: 12, title: 'shu uemura', subTag: 'TOKYO MAKEUP ATELIER', emblem: 'monogram-circ', interiorKey: 'int-beauty-cosmetics' },
  { match: /LANEIGE/, brandKey: 'laneige', facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#1e40af', bg2: '#1e3a8a', fg: '#ffffff', accent: '#93c5fd', isLight: false, font: 'geometric', weight: '600', tracking: 16, title: 'LANEIGE', subTag: 'SEOUL WATER SCIENCE SKINCARE', emblem: 'wave', interiorKey: 'int-beauty-cosmetics' },
  { match: /THE FACE SHOP/, brandKey: 'the-face-shop', facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#1e3a8a', bg2: '#172554', fg: '#ffffff', accent: '#93c5fd', isLight: false, font: 'geometric', weight: '700', tracking: 10, title: 'THE FACE SHOP', subTag: 'K-BEAUTY • NATURAL BOTANICALS', emblem: 'leaf', interiorKey: 'int-beauty-cosmetics' },
  { match: /\bBREO\b/, brandKey: 'breo', facadeType: 'minimalist-tech', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#1e293b', bg2: '#0f172a', fg: '#f8fafc', accent: '#38bdf8', isLight: false, font: 'geometric', weight: '700', tracking: 14, title: 'breo', subTag: 'PORTABLE SMART MASSAGERS', emblem: 'wave', interiorKey: 'int-wellness-appliance' },
  { match: /SELECTIV/, brandKey: 'selectiv', facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#181622', bg2: '#0d0b14', fg: '#f8fafc', accent: '#d4af37', isLight: false, font: 'didone', weight: '700', tracking: 14, title: "SELECTIV'", subTag: 'FINE PERFUMERY & FRAGRANCES', emblem: 'diamond', interiorKey: 'int-beauty-cosmetics' },
  { match: /\bVANZO\b/, brandKey: 'vanzo', facadeType: 'luxury-fashion', fasciaH: 1.24, materialStyle: 'custom-brand', bg: '#141418', bg2: '#0a0a0d', fg: '#fde68a', accent: '#d4af37', isLight: false, font: 'didone', weight: '700', tracking: 16, title: 'VANZO', subTag: 'GENTLEMEN & LUXURY SCENTS', emblem: 'diamond', interiorKey: 'int-beauty-cosmetics' },
  { match: /BEAUMEDICA/, brandKey: 'beaumedica', facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#f0e9df', bg2: '#e2d8c8', fg: '#231b15', accent: '#c9a66b', isLight: true, font: 'classicSerif', weight: '700', tracking: 12, title: 'BEAUMEDICA', subTag: 'AESTHETIC & SKIN WELLNESS', emblem: 'leaf', interiorKey: 'int-salon-spa' },
  { match: /HONEYPOT/, brandKey: 'honeypot', facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#78350f', bg2: '#4a1d06', fg: '#fef3c7', accent: '#facc15', isLight: false, font: 'classicSerif', weight: '700', tracking: 12, title: 'HONEYPOT', subTag: 'WAX BOUTIQUE & BEAUTY BAR', emblem: 'heart', interiorKey: 'int-salon-spa' },
  { match: /REHAT~REHAT/, brandKey: 'rehat-rehat', facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#1e3a4c', bg2: '#132633', fg: '#f0f9ff', accent: '#38bdf8', isLight: false, font: 'classicSerif', weight: '700', tracking: 8, title: 'REHAT~REHAT SPA', subTag: 'MUSLIM-FRIENDLY WELLNESS SPA', emblem: 'leaf', interiorKey: 'int-salon-spa' },
  { match: /DR\. KYO/, brandKey: 'dr-kyo', facadeType: 'minimalist-tech', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#f4f4f6', bg2: '#e5e7eb', fg: '#1e293b', accent: '#0ea5e9', isLight: true, font: 'geometric', weight: '700', tracking: 10, title: 'DR. KYO CLINIC', subTag: 'MEDICAL AESTHETICS & DERMATOLOGY', emblem: 'cross', interiorKey: 'int-salon-spa' },
  { match: /SOTHYS/, brandKey: 'sothys-paris', facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#f5efe6', bg2: '#e6dccb', fg: '#292524', accent: '#b4944e', isLight: true, font: 'didone', weight: '700', tracking: 14, title: 'SOTHYS PARIS', subTag: 'FRENCH INSTITUT SKINCARE SPA', emblem: 'leaf', interiorKey: 'int-salon-spa' },
  { match: /SIAM OASIS/, brandKey: 'siam-oasis', facadeType: 'luxury-fashion', fasciaH: 1.24, materialStyle: 'custom-brand', bg: '#1e3a2f', bg2: '#12241d', fg: '#fde68a', accent: '#eab308', isLight: false, font: 'classicSerif', weight: '700', tracking: 12, title: 'SIAM OASIS', subTag: 'TRADITIONAL THAI MASSAGE & SPA', emblem: 'leaf', interiorKey: 'int-salon-spa' },
  { match: /GUARDIAN/, brandKey: 'guardian', facadeType: 'open-market', fasciaH: 1.32, materialStyle: 'guardian-orange', bg: '#ea580c', bg2: '#c2410c', fg: '#ffffff', accent: '#fde047', isLight: false, font: 'geometric', weight: '800', tracking: 8, title: 'guardian', subTag: 'HEALTH • BEAUTY • PHARMACY', emblem: 'cross', interiorKey: 'int-pharmacy' },
  { match: /WATSONS/, brandKey: 'watsons', facadeType: 'open-market', fasciaH: 1.32, materialStyle: 'watsons-teal', bg: '#009999', bg2: '#007777', fg: '#ffffff', accent: '#bef264', isLight: false, font: 'geometric', weight: '800', tracking: 8, title: 'Watsons', subTag: 'LOOK GOOD • DO GOOD • FEEL GREAT', emblem: 'cross', interiorKey: 'int-pharmacy' },
  { match: /OWNDAYS/, brandKey: 'owndays', facadeType: 'minimalist-tech', fasciaH: 1.24, materialStyle: 'owndays-monochrome', bg: '#111318', bg2: '#08090c', fg: '#ffffff', accent: '#38bdf8', isLight: false, font: 'geometric', weight: '800', tracking: 14, title: 'OWNDAYS', subTag: 'TOKYO • 20-MINUTE EYEWEAR', emblem: 'ring', interiorKey: 'int-optical' },
  { match: /PARIS MIKI|FOCUS POINT|PUYI|A-LOOK|\bMOG\b/, brandKey: 'optical-atelier', facadeType: 'minimalist-tech', fasciaH: 1.24, materialStyle: 'custom-brand', bg: '#111318', bg2: '#08090c', fg: '#ffffff', accent: '#38bdf8', isLight: false, font: 'geometric', weight: '800', tracking: 14, title: '', subTag: 'DESIGNER EYEWEAR & OPTOMETRY', emblem: 'ring', interiorKey: 'int-optical' },
  { match: /ROLEX/, brandKey: 'rolex', facadeType: 'luxury-fashion', fasciaH: 1.24, materialStyle: 'rolex-emerald-gold', bg: '#0b3b24', bg2: '#062415', fg: '#fde68a', accent: '#d4af37', isLight: false, font: 'classicSerif', weight: '700', tracking: 16, title: 'ROLEX', subTag: 'GENEVA SWISS HOROLOGY', emblem: 'crown', interiorKey: 'int-jewellery' },
  { match: /CORTINA WATCH|SWISS WATCH/, brandKey: 'swiss-horology', facadeType: 'luxury-fashion', fasciaH: 1.24, materialStyle: 'custom-brand', bg: '#0f2419', bg2: '#08150e', fg: '#fde68a', accent: '#d4af37', isLight: false, font: 'classicSerif', weight: '700', tracking: 14, title: '', subTag: 'SWISS FINE HOROLOGY', emblem: 'watch', interiorKey: 'int-jewellery' },
  { match: /ORIENTAL KOPI/, brandKey: 'oriental-kopi', facadeType: 'cafe-patisserie', fasciaH: 1.34, materialStyle: 'emerald-gold-heritage', bg: '#0f3d2e', bg2: '#0b2d22', fg: '#f8e6ba', accent: '#d4af5e', isLight: false, font: 'classicSerif', weight: '700', tracking: 8, title: 'ORIENTAL KOPI  华阳', subTag: 'NANYANG KOPI • POLO BUN • EGG TARTS', emblem: 'cup', interiorKey: 'int-teh-tarik' },
  { match: /CARING PHARMACY/, brandKey: 'caring', facadeType: 'open-market', fasciaH: 1.32, materialStyle: 'custom-brand', bg: '#15803d', bg2: '#14532d', fg: '#ffffff', accent: '#86efac', isLight: false, font: 'geometric', weight: '800', tracking: 8, title: 'CARiNG PHARMACY', subTag: 'PHARMACIST CARE & WELLNESS', emblem: 'cross', interiorKey: 'int-pharmacy' },
  { match: /IJN FIRST PHARMACY/, brandKey: 'ijn-pharmacy', facadeType: 'open-market', fasciaH: 1.30, materialStyle: 'custom-brand', bg: '#1e40af', bg2: '#1e3a8a', fg: '#ffffff', accent: '#38bdf8', isLight: false, font: 'geometric', weight: '800', tracking: 6, title: 'IJN FIRST PHARMACY', subTag: 'CLINICAL HEART & HEALTH CARE', emblem: 'cross', interiorKey: 'int-pharmacy' },
  { match: /BMS ORGANICS/, brandKey: 'bms-organics', facadeType: 'open-market', fasciaH: 1.32, materialStyle: 'custom-brand', bg: '#15803d', bg2: '#14532d', fg: '#dcfce7', accent: '#4ade80', isLight: false, font: 'geometric', weight: '700', tracking: 8, title: 'BMS ORGANICS', subTag: 'ORGANIC WHOLEFOODS & CAFÉ', emblem: 'leaf', interiorKey: 'int-pharmacy' },

  // --- CONTEMPORARY FASHION & APPAREL (100% SINGLE-BRAND) ---
  { match: /NICHII/, brandKey: 'nichii', facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#f2ece2', bg2: '#e4dacb', fg: '#18181b', accent: '#b4944e', isLight: true, font: 'didone', weight: '700', tracking: 18, title: 'NICHII', subTag: 'CONTEMPORARY FASHION', emblem: 'geo-bar', interiorKey: 'int-apparel-light' },
  { match: /PADINI/, brandKey: 'padini', facadeType: 'luxury-fashion', fasciaH: 1.24, materialStyle: 'custom-brand', bg: '#111216', bg2: '#08090c', fg: '#ffffff', accent: '#e4e4e7', isLight: false, font: 'geometric', weight: '700', tracking: 14, title: 'PADINI CONCEPT STORE', subTag: 'SEED • PADINI AUTHENTICS • PDI', emblem: 'monogram-sq', interiorKey: 'int-apparel-dark' },
  { match: /BUTTONSCARVES/, brandKey: 'buttonscarves', facadeType: 'luxury-fashion', fasciaH: 1.24, materialStyle: 'custom-brand', bg: '#f5f0ea', bg2: '#e8dfd4', fg: '#1c1814', accent: '#b4944e', isLight: true, font: 'didone', weight: '700', tracking: 14, title: 'BUTTONSCARVES', subTag: 'LUXURY MODEST SCARVES & LIFESTYLE', emblem: 'monogram-circ', interiorKey: 'int-apparel-light' },
  { match: /\bMANGO\b/, brandKey: 'mango', facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#141418', bg2: '#09090b', fg: '#ffffff', accent: '#d4d4d8', isLight: false, font: 'geometric', weight: '600', tracking: 24, title: 'MANGO', subTag: 'BARCELONA', emblem: 'geo-bar', interiorKey: 'int-apparel-dark' },
  { match: /PULL&BEAR/, brandKey: 'pull-bear', facadeType: 'luxury-fashion', fasciaH: 1.24, materialStyle: 'custom-brand', bg: '#1e293b', bg2: '#0f172a', fg: '#ffffff', accent: '#38bdf8', isLight: false, font: 'condensed', weight: '800', tracking: 12, title: 'PULL&BEAR', subTag: 'URBAN STREETWEAR', emblem: 'geo-bar', interiorKey: 'int-apparel-dark' },
  { match: /COTTON ON/, brandKey: 'cotton-on', facadeType: 'luxury-fashion', fasciaH: 1.28, materialStyle: 'custom-brand', bg: '#dc2626', bg2: '#b91c1c', fg: '#ffffff', accent: '#ffffff', isLight: false, font: 'geometric', weight: '900', tracking: 12, title: 'COTTON:ON', subTag: '', emblem: 'monogram-circ', interiorKey: 'int-cotton-on' },
  { match: /LEVI['’]?S/, brandKey: 'levis', facadeType: 'luxury-fashion', fasciaH: 1.26, materialStyle: 'custom-brand', bg: '#b91c1c', bg2: '#991b1b', fg: '#ffffff', accent: '#fecaca', isLight: false, font: 'condensed', weight: '900', tracking: 8, title: "Levi's", subTag: '501 ORIGINAL DENIM • TAILOR SHOP', emblem: 'red-box', interiorKey: 'int-apparel-dark' },
  { match: /URBAN REVIVO/, brandKey: 'urban-revivo', facadeType: 'luxury-fashion', fasciaH: 1.24, materialStyle: 'custom-brand', bg: '#0e0f12', bg2: '#07080a', fg: '#ffffff', accent: '#d4d4d8', isLight: false, font: 'geometric', weight: '700', tracking: 18, title: 'URBAN REVIVO', subTag: '', emblem: 'monogram-sq', interiorKey: 'int-urban-revivo' },
  { match: /\bHLA\b/, brandKey: 'hla', facadeType: 'luxury-fashion', fasciaH: 1.24, materialStyle: 'custom-brand', bg: '#111827', bg2: '#090d16', fg: '#ffffff', accent: '#94a3b8', isLight: false, font: 'geometric', weight: '800', tracking: 16, title: 'HLA CONCEPT STORE', subTag: 'MODERN MENSWEAR', emblem: 'monogram-sq', interiorKey: 'int-apparel-dark' },
  { match: /BENJAMIN BARKER/, brandKey: 'benjamin-barker', facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#201c19', bg2: '#120f0d', fg: '#fde68a', accent: '#d4af37', isLight: false, font: 'didone', weight: '700', tracking: 12, title: 'BENJAMIN BARKER', subTag: 'BESPOKE HERITAGE MENSWEAR', emblem: 'crown', interiorKey: 'int-apparel-dark' },
  { match: /\bG2000\b/, brandKey: 'g2000', facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#1f242c', bg2: '#111419', fg: '#ffffff', accent: '#94a3b8', isLight: false, font: 'geometric', weight: '800', tracking: 16, title: 'G2000', subTag: 'MODERN WORKWEAR & TAILORING', emblem: 'geo-bar', interiorKey: 'int-apparel-dark' },
  { match: /CHEETAH/, brandKey: 'cheetah', facadeType: 'luxury-fashion', fasciaH: 1.24, materialStyle: 'custom-brand', bg: '#14171f', bg2: '#090b10', fg: '#f8fafc', accent: '#f59e0b', isLight: false, font: 'condensed', weight: '800', tracking: 12, title: 'CHEETAH', subTag: 'CASUAL & ACTIVE LIFESTYLE', emblem: 'paw', interiorKey: 'int-apparel-dark' },
  { match: /\bELLE\b/, brandKey: 'elle', facadeType: 'luxury-fashion', fasciaH: 1.20, materialStyle: 'custom-brand', bg: '#18181b', bg2: '#0c0c0f', fg: '#ffffff', accent: '#f4f4f5', isLight: false, font: 'didone', weight: '700', tracking: 20, title: 'ELLE', subTag: 'PARIS', emblem: 'geo-bar', interiorKey: 'int-apparel-dark' },
  { match: /SANS & SANS/, brandKey: 'sans-and-sans', facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#f3efe9', bg2: '#e4ddd2', fg: '#1c1917', accent: '#78716c', isLight: true, font: 'didone', weight: '700', tracking: 14, title: 'SANS & SANS', subTag: 'MINIMALIST CONTEMPORARY WOMENSWEAR', emblem: 'geo-bar', interiorKey: 'int-apparel-light' },
  { match: /MELANGÉ|MELANGE/, brandKey: 'melange', facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#f5ede6', bg2: '#e6d8cc', fg: '#3b2420', accent: '#b4944e', isLight: true, font: 'didone', weight: '700', tracking: 14, title: 'MELANGÉ', subTag: 'CONTEMPORARY WOMEN’S BOUTIQUE', emblem: 'diamond', interiorKey: 'int-apparel-light' },
  { match: /\bDRUM\b/, brandKey: 'drum', facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#141519', bg2: '#090a0d', fg: '#ffffff', accent: '#facc15', isLight: false, font: 'condensed', weight: '800', tracking: 14, title: 'DRUM', subTag: 'URBAN YOUTH STREETWEAR', emblem: 'monogram-sq', interiorKey: 'int-apparel-dark' },
  { match: /GOOD2U/, brandKey: 'good2u', facadeType: 'luxury-fashion', fasciaH: 1.24, materialStyle: 'custom-brand', bg: '#18181b', bg2: '#0e0e11', fg: '#ffffff', accent: '#facc15', isLight: false, font: 'geometric', weight: '800', tracking: 10, title: 'GOOD2U', subTag: 'CONCEPT STORE', emblem: 'star', interiorKey: 'int-apparel-dark' },
  { match: /F\.O\.S/, brandKey: 'fos', facadeType: 'luxury-fashion', fasciaH: 1.26, materialStyle: 'custom-brand', bg: '#991b1b', bg2: '#7f1d1d', fg: '#ffffff', accent: '#fca5a5', isLight: false, font: 'geometric', weight: '900', tracking: 14, title: 'F.O.S', subTag: 'FACTORY OUTLET STORE', emblem: 'red-box', interiorKey: 'int-apparel-dark' },
  { match: /BABYSHOP/, brandKey: 'babyshop', facadeType: 'entertainment-marquee', fasciaH: 1.32, materialStyle: 'custom-brand', bg: '#fefce8', bg2: '#fef3c7', fg: '#a16207', accent: '#eab308', isLight: true, font: 'geometric', weight: '800', tracking: 8, title: 'babyshop', subTag: 'BABY APPAREL • STROLLERS & NURSERY', emblem: 'star', interiorKey: 'int-toys-bright' },
  { match: /SACOOR/, brandKey: 'sacoor', facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#163168', bg2: '#0d2047', fg: '#ffffff', accent: '#93c5fd', isLight: false, font: 'classicSerif', weight: '700', tracking: 14, title: 'SACOOR BLUE', subTag: 'LISBON • TAILORED MENSWEAR', emblem: 'crown', interiorKey: 'int-apparel-dark' },
  { match: /POLO RALPH LAUREN/, brandKey: 'polo-rl', facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#0c2340', bg2: '#061426', fg: '#fde68a', accent: '#d4af37', isLight: false, font: 'classicSerif', weight: '700', tracking: 14, title: 'POLO RALPH LAUREN', subTag: 'NEW YORK', emblem: 'crown', interiorKey: 'int-apparel-dark' },
  { match: /MICHAEL KORS/, brandKey: 'michael-kors', facadeType: 'luxury-fashion', fasciaH: 1.24, materialStyle: 'ivory-limestone', bg: '#f2ece1', bg2: '#e4dac9', fg: '#ffffff', accent: '#d4af5e', isLight: true, font: 'geometric', weight: '700', tracking: 20, title: 'MICHAEL KORS', subTag: '', emblem: 'monogram-circ', interiorKey: 'int-michael-kors' },
  { match: /OUTPOZT/, brandKey: 'outpozt', facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#1b1d26', bg2: '#10121a', fg: '#ffffff', accent: '#f59e0b', isLight: false, font: 'condensed', weight: '800', tracking: 12, title: 'OUTPOZT', subTag: 'MULTI-BRAND CONCEPT STORE', emblem: 'star', interiorKey: 'int-apparel-dark' },
  { match: /SEMIR/, brandKey: 'semir', facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#1e293b', bg2: '#0f172a', fg: '#ffffff', accent: '#38bdf8', isLight: false, font: 'geometric', weight: '800', tracking: 14, title: 'SEMIR', subTag: 'YOUTH EVERYDAY FASHION', emblem: 'monogram-sq', interiorKey: 'int-apparel-dark' },
  { match: /QUIKSILVER/, brandKey: 'quiksilver', facadeType: 'sports-industrial', fasciaH: 1.28, materialStyle: 'custom-brand', bg: '#0c4a6e', bg2: '#072f48', fg: '#ffffff', accent: '#38bdf8', isLight: false, font: 'condensed', weight: '900', tracking: 10, title: 'QUIKSILVER', subTag: 'SURF • BOARDWEAR • ACTIVE', emblem: 'wave', interiorKey: 'int-sports' },
  { match: /XIXILI/, brandKey: 'xixili', facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#1b1c20', bg2: '#101114', fg: '#f8f5ef', accent: '#d4af5e', isLight: false, font: 'didone', weight: '700', tracking: 18, title: 'XIXILI', subTag: '', emblem: 'geo-bar', interiorKey: 'int-xixili' },
  { match: /LA SENZA/, brandKey: 'la-senza', facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#831843', bg2: '#4c0519', fg: '#ffffff', accent: '#fb7185', isLight: false, font: 'classicSerif', weight: '700', italic: true, tracking: 8, title: 'La Senza', subTag: 'LINGERIE & LOUNGEWEAR', emblem: 'heart', interiorKey: 'int-apparel-dark' },
  { match: /WACOAL/, brandKey: 'wacoal', facadeType: 'luxury-fashion', fasciaH: 1.20, materialStyle: 'custom-brand', bg: '#701a45', bg2: '#4c0f2e', fg: '#fce7f3', accent: '#f472b6', isLight: false, font: 'classicSerif', weight: '700', tracking: 12, title: 'Wacoal', subTag: 'JAPANESE INTIMATE APPAREL', emblem: 'heart', interiorKey: 'int-apparel-dark' },
  { match: /STYLE BY BEGA/, brandKey: 'style-by-bega', facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#efe8dc', bg2: '#e2d8c7', fg: '#1c1814', accent: '#b4944e', isLight: true, font: 'didone', weight: '700', tracking: 12, title: 'STYLE BY BEGA', subTag: 'CONTEMPORARY WOMEN’S FASHION', emblem: 'diamond', interiorKey: 'int-apparel-light' },
  { match: /SALON DU CHOCOLAT/, brandKey: 'salon-du-chocolat', facadeType: 'cafe-patisserie', fasciaH: 1.26, materialStyle: 'custom-brand', bg: '#3b2012', bg2: '#241209', fg: '#fde68a', accent: '#d4af37', isLight: false, font: 'classicSerif', weight: '700', italic: true, tracking: 8, title: 'SALON DU CHOCOLAT', subTag: 'ARTISANAL BELGIAN CHOCOLATE CAFÉ', emblem: 'cup', interiorKey: 'int-bakery' },
  { match: /SALON|NUMBER 76|A-SALOON|PEEK-A-BOO|APT SALON|MONSOON-ID|COCODRY|STRIP|BROWHAUS|ASTERSPRING/, brandKey: 'hair-salon', facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#efe8dc', bg2: '#e2d8c7', fg: '#1c1814', accent: '#b4944e', isLight: true, font: 'didone', weight: '600', tracking: 12, title: '', subTag: 'HAIR & BEAUTY ATELIER', emblem: 'diamond', interiorKey: 'int-salon-spa' },
  { match: /U-TWO/, brandKey: 'utwo', facadeType: 'luxury-fashion', fasciaH: 1.20, materialStyle: 'custom-brand', bg: '#18181b', bg2: '#0b0b0e', fg: '#ffffff', accent: '#d4af37', isLight: false, font: 'geometric', weight: '700', tracking: 14, title: 'U-TWO', subTag: 'CONTEMPORARY STREETWEAR', emblem: 'monogram-sq', interiorKey: 'int-apparel-dark' },
  { match: /SOXWORLD/, brandKey: 'soxworld', facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#881337', bg2: '#5c0c24', fg: '#ffffff', accent: '#fb7185', isLight: false, font: 'geometric', weight: '800', tracking: 10, title: 'SOXWORLD', subTag: 'SPECIALTY HOSIERY & SOCKS', emblem: 'heart', interiorKey: 'int-apparel-dark' },
  { match: /THE NAIL (SHOP|PARLOUR)/, brandKey: 'the-nail-shop', facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#fdf2f8', bg2: '#f6dfec', fg: '#831843', accent: '#ec4899', isLight: true, font: 'classicSerif', weight: '700', tracking: 10, title: '', subTag: 'MANICURE • GEL NAIL ATELIER', emblem: 'heart', interiorKey: 'int-salon-spa' },
  { match: /KEDAI BLESS/, brandKey: 'kedai-bless', facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#065f46', bg2: '#064e3b', fg: '#ecfdf5', accent: '#34d399', isLight: false, font: 'geometric', weight: '700', tracking: 8, title: 'KEDAI BLESS', subTag: 'COMMUNITY THRIFT & PRELOVED', emblem: 'leaf', interiorKey: 'int-apparel-light' },
  { match: /MONTIGO/, brandKey: 'montigo', facadeType: 'minimalist-tech', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#0f172a', bg2: '#090e1a', fg: '#fde68a', accent: '#38bdf8', isLight: false, font: 'geometric', weight: '800', tracking: 14, title: 'MONTIGO', subTag: 'INSULATED THERMAL DRINKWARE', emblem: 'cup', interiorKey: 'int-tech' },
  { match: /\bKIDDO\b/, brandKey: 'kiddo-toys', facadeType: 'entertainment-marquee', fasciaH: 1.28, materialStyle: 'custom-brand', bg: '#0284c7', bg2: '#0369a1', fg: '#ffffff', accent: '#facc15', isLight: false, font: 'geometric', weight: '800', tracking: 10, title: 'KIDDO', subTag: 'EDUCATIONAL STEM TOYS & RIDE-ONS', emblem: 'star', interiorKey: 'int-toys-bright' },
  { match: /GUESS KIDS|GAAGOOKIDS|JUNIOR LOOKBOOK/, brandKey: 'kids-apparel', facadeType: 'entertainment-marquee', fasciaH: 1.28, materialStyle: 'custom-brand', bg: '#f8f4ec', bg2: '#ebe3d5', fg: '#1e293b', accent: '#f59e0b', isLight: true, font: 'geometric', weight: '800', tracking: 10, title: '', subTag: 'KIDS & JUNIOR FASHION', emblem: 'star', interiorKey: 'int-apparel-light' },

  // --- JEWELLERY, WATCHES & PEWTER ---
  { match: /SWAROVSKI/, brandKey: 'swarovski', facadeType: 'luxury-fashion', fasciaH: 1.24, materialStyle: 'swarovski-midnight-crystal', bg: '#131633', bg2: '#0a0c1f', fg: '#fdf2f8', accent: '#f9a8d4', isLight: false, font: 'didone', weight: '600', tracking: 18, title: 'SWAROVSKI', subTag: 'AUSTRIAN PRECISION CRYSTAL', emblem: 'diamond', interiorKey: 'int-jewellery' },
  { match: /PANDORA/, brandKey: 'pandora', facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'pandora-blush-white', bg: '#fbf6f8', bg2: '#f2e4ea', fg: '#1c1814', accent: '#e198b0', isLight: true, font: 'classicSerif', weight: '700', tracking: 18, title: 'PANDORA', subTag: 'HAND-FINISHED JEWELLERY • COPENHAGEN', emblem: 'crown', interiorKey: 'int-jewellery' },
  { match: /TAG HEUER/, brandKey: 'tag-heuer', facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#111318', bg2: '#08090c', fg: '#ffffff', accent: '#ef4444', isLight: false, font: 'geometric', weight: '800', tracking: 14, title: 'TAG Heuer', subTag: 'SWISS AVANT-GARDE SINCE 1860', emblem: 'shield', interiorKey: 'int-jewellery' },
  { match: /WATATIME/, brandKey: 'watatime', facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#27201c', bg2: '#181411', fg: '#fde68a', accent: '#d4af37', isLight: false, font: 'classicSerif', weight: '700', tracking: 14, title: 'WATATIME', subTag: 'SWISS LUXURY TIMEPIECES', emblem: 'watch', interiorKey: 'int-jewellery' },
  { match: /TOMEI/, brandKey: 'tomei', facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#713f12', bg2: '#451a03', fg: '#fef08a', accent: '#eab308', isLight: false, font: 'classicSerif', weight: '700', tracking: 16, title: 'TOMEI', subTag: '916 FINE GOLD & DIAMONDS', emblem: 'diamond', interiorKey: 'int-jewellery' },
  { match: /OPULENCE/, brandKey: 'opulence', facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#1e1b4b', bg2: '#110f30', fg: '#fde68a', accent: '#d4af37', isLight: false, font: 'didone', weight: '700', tracking: 16, title: 'OPULENCE', subTag: 'CONTEMPORARY FINE JEWELLERY', emblem: 'diamond', interiorKey: 'int-jewellery' },
  { match: /DIAMOND & PLATINUM/, brandKey: 'diamond-platinum', facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#171a2b', bg2: '#0c0e19', fg: '#f8fafc', accent: '#cbd5e1', isLight: false, font: 'didone', weight: '700', tracking: 12, title: 'DIAMOND & PLATINUM', subTag: 'FINE DIAMONDS & BRIDAL RINGS', emblem: 'diamond', interiorKey: 'int-jewellery' },
  { match: /INFINITE WATCH/, brandKey: 'infinite-watch', facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#141519', bg2: '#090a0d', fg: '#fde68a', accent: '#d4af37', isLight: false, font: 'classicSerif', weight: '700', tracking: 12, title: 'INFINITE WATCH', subTag: 'LUXURY HOROLOGY BOUTIQUE', emblem: 'watch', interiorKey: 'int-jewellery' },
  { match: /WAH CHAN/, brandKey: 'wah-chan', facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#4a1d06', bg2: '#2d1103', fg: '#fde047', accent: '#eab308', isLight: false, font: 'classicSerif', weight: '700', tracking: 10, title: 'WAH CHAN GOLDSMITH', subTag: '916 GOLD & DIAMONDS SINCE 1955', emblem: 'diamond', interiorKey: 'int-jewellery' },
  { match: /SK JEWELLERY/, brandKey: 'sk-jewellery', facadeType: 'luxury-fashion', fasciaH: 1.20, materialStyle: 'custom-brand', bg: '#241b54', bg2: '#151036', fg: '#fde68a', accent: '#d4af37', isLight: false, font: 'didone', weight: '700', tracking: 14, title: 'SK JEWELLERY', subTag: '999 PURE GOLD & LAB DIAMONDS', emblem: 'diamond', interiorKey: 'int-jewellery' },
  { match: /\bTSL\b/, brandKey: 'tsl', facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#27201c', bg2: '#171310', fg: '#fde68a', accent: '#d4af37', isLight: false, font: 'cjkSerif', weight: '700', tracking: 12, title: 'TSL 谢瑞麟', subTag: 'ARTISANAL DIAMONDS & GOLD', emblem: 'diamond', interiorKey: 'int-jewellery' },
  { match: /ROYAL SELANGOR/, brandKey: 'royal-selangor', facadeType: 'luxury-fashion', fasciaH: 1.24, materialStyle: 'custom-brand', bg: '#1e293b', bg2: '#0f172a', fg: '#f8fafc', accent: '#cbd5e1', isLight: false, font: 'classicSerif', weight: '700', tracking: 14, title: 'ROYAL SELANGOR', subTag: 'MALAYSIAN PEWTER CRAFT • EST. 1885', emblem: 'crown', interiorKey: 'int-jewellery' },
  { match: /ECESIS/, brandKey: 'ecesis', facadeType: 'luxury-fashion', fasciaH: 1.20, materialStyle: 'custom-brand', bg: '#1e293b', bg2: '#0f172a', fg: '#f8fafc', accent: '#94a3b8', isLight: false, font: 'geometric', weight: '700', tracking: 14, title: 'ECESIS', subTag: 'GARMIN & SMART TIMEPIECES', emblem: 'watch', interiorKey: 'int-jewellery' },
  { match: /TIMEKEEPER/, brandKey: 'timekeeper', facadeType: 'luxury-fashion', fasciaH: 1.20, materialStyle: 'custom-brand', bg: '#18181b', bg2: '#09090b', fg: '#fde68a', accent: '#d4af37', isLight: false, font: 'classicSerif', weight: '700', tracking: 12, title: 'TIMEKEEPER', subTag: 'CONTEMPORARY WATCH GALLERY', emblem: 'watch', interiorKey: 'int-jewellery' },
  { match: /CRYSTAL CORNER/, brandKey: 'crystal-corner', facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#3b0764', bg2: '#1e0436', fg: '#f5d0fe', accent: '#e879f9', isLight: false, font: 'classicSerif', weight: '700', tracking: 10, title: 'CRYSTAL CORNER', subTag: 'NATURAL HEALING CRYSTALS & GEMS', emblem: 'diamond', interiorKey: 'int-jewellery' },
  { match: /DZI KINGDOM/, brandKey: 'dzi-kingdom', facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'custom-brand', bg: '#451a03', bg2: '#290f02', fg: '#fde047', accent: '#eab308', isLight: false, font: 'classicSerif', weight: '700', tracking: 10, title: 'DZI KINGDOM', subTag: 'TIBETAN DZI BEADS & JEWELLERY', emblem: 'ring', interiorKey: 'int-jewellery' },

  // --- SPORTS, SWIM & OUTDOOR ---
  { match: /FLOWRIDER/, brandKey: 'flowrider', facadeType: 'sports-industrial', fasciaH: 1.44, materialStyle: 'custom-brand', bg: '#0369a1', bg2: '#075985', fg: '#ffffff', accent: '#38bdf8', isLight: false, font: 'condensed', weight: '900', tracking: 10, title: 'FLOWRIDER® 1 UTAMA', subTag: 'SURF ARENA • SHEET-WAVE SIMULATOR', emblem: 'wave', interiorKey: 'int-flowrider' },
  { match: /SPORTSDIRECT/, brandKey: 'sportsdirect', facadeType: 'sports-industrial', fasciaH: 1.38, materialStyle: 'custom-brand', bg: '#1e1b4b', bg2: '#131136', fg: '#ffffff', accent: '#ef4444', isLight: false, font: 'condensed', weight: '900', tracking: 8, title: 'SPORTSDIRECT.COM', subTag: 'FOOTBALL • RUNNING • CYCLING', emblem: 'bolt', interiorKey: 'int-sports' },
  { match: /JD SPORTS/, brandKey: 'jd-sports', facadeType: 'sports-industrial', fasciaH: 1.34, materialStyle: 'jdsports-black-yellow', bg: '#09090b', bg2: '#141418', fg: '#fef08a', accent: '#facc15', isLight: false, font: 'condensed', weight: '900', tracking: 10, title: 'JD SPORTS', subTag: 'KING OF TRAINERS', emblem: 'monogram-circ', interiorKey: 'int-sports' },
  { match: /\bASICS\b/, brandKey: 'asics', facadeType: 'sports-industrial', fasciaH: 1.30, materialStyle: 'custom-brand', bg: '#1e3a8a', bg2: '#172554', fg: '#ffffff', accent: '#60a5fa', isLight: false, font: 'geometric', weight: '800', tracking: 14, title: 'asics', subTag: 'SOUND MIND, SOUND BODY', emblem: 'swirl', interiorKey: 'int-sports' },
  { match: /NEW BALANCE/, brandKey: 'new-balance', facadeType: 'sports-industrial', fasciaH: 1.30, materialStyle: 'custom-brand', bg: '#27272a', bg2: '#18181b', fg: '#ffffff', accent: '#ef4444', isLight: false, font: 'condensed', weight: '800', italic: true, tracking: 8, title: 'new balance', subTag: 'MADE IN USA 990 • RUNNING', emblem: 'stripe-bar', interiorKey: 'int-sports' },
  { match: /SALOMON/, brandKey: 'salomon', facadeType: 'sports-industrial', fasciaH: 1.30, materialStyle: 'custom-brand', bg: '#18181b', bg2: '#09090b', fg: '#ffffff', accent: '#38bdf8', isLight: false, font: 'condensed', weight: '800', tracking: 12, title: 'SALOMON', subTag: 'ALPINE & TRAIL RUNNING', emblem: 'bolt', interiorKey: 'int-sports' },
  { match: /ANTA/, brandKey: 'anta', facadeType: 'sports-industrial', fasciaH: 1.32, materialStyle: 'custom-brand', bg: '#111827', bg2: '#090d16', fg: '#ffffff', accent: '#ef4444', isLight: false, font: 'condensed', weight: '900', tracking: 12, title: 'ANTA SUPERSTORE', subTag: 'KEEP MOVING • BASKETBALL', emblem: 'bolt', interiorKey: 'int-sports' },
  { match: /SPEEDO/, brandKey: 'speedo', facadeType: 'sports-industrial', fasciaH: 1.30, materialStyle: 'custom-brand', bg: '#0f172a', bg2: '#090e1a', fg: '#ffffff', accent: '#ef4444', isLight: false, font: 'condensed', weight: '800', italic: true, tracking: 10, title: 'speedo', subTag: 'PERFORMANCE SWIMWEAR', emblem: 'wave', interiorKey: 'int-sports' },
  { match: /RIP CURL|SUN PARADISE/, brandKey: 'rip-curl', facadeType: 'sports-industrial', fasciaH: 1.30, materialStyle: 'custom-brand', bg: '#0e7490', bg2: '#084c61', fg: '#ffffff', accent: '#38bdf8', isLight: false, font: 'condensed', weight: '800', tracking: 10, title: '', subTag: 'SURF • SWIM • AQUATICS', emblem: 'wave', interiorKey: 'int-sports' },
  { match: /THE NORTH FACE/, brandKey: 'north-face', facadeType: 'sports-industrial', fasciaH: 1.30, materialStyle: 'custom-brand', bg: '#18181b', bg2: '#0c0c0f', fg: '#ffffff', accent: '#ef4444', isLight: false, font: 'geometric', weight: '800', tracking: 10, title: 'THE NORTH FACE', subTag: 'NEVER STOP EXPLORING', emblem: 'stripe-bar', interiorKey: 'int-outside' },
  { match: /TANGOO/, brandKey: 'tangoo', facadeType: 'luxury-fashion', fasciaH: 1.24, materialStyle: 'custom-brand', bg: '#f8f5ef', bg2: '#eae3d6', fg: '#18181b', accent: '#18181b', isLight: true, font: 'geometric', weight: '800', tracking: 16, title: 'TANGOO', subTag: 'CONTEMPORARY FASHION BOUTIQUE', emblem: 'geo-bar', interiorKey: 'int-tangoo' },

  // --- TECH, ELECTRONICS & HOME LIVING ---
  { match: /\bHP\b/, brandKey: 'hp-store', facadeType: 'minimalist-tech', fasciaH: 1.28, materialStyle: 'custom-brand', bg: '#0096d6', bg2: '#0077b3', fg: '#ffffff', accent: '#bae6fd', isLight: false, font: 'geometric', weight: '800', tracking: 10, title: 'hp  EXPERIENCE STORE', subTag: 'LAPTOPS • PAVILION • OMEN GAMING', emblem: 'monogram-circ', interiorKey: 'int-hp-store' },
  { match: /\bVIVO\b/, brandKey: 'vivo-store', facadeType: 'minimalist-tech', fasciaH: 1.26, materialStyle: 'custom-brand', bg: '#f8fafc', bg2: '#e8eef5', fg: '#2563eb', accent: '#3b82f6', isLight: true, font: 'geometric', weight: '800', tracking: 16, title: 'vivo', subTag: 'FLAGSHIP EXPERIENCE STORE', emblem: 'ring', interiorKey: 'int-vivo-store' },
  { match: /36 CHINESE|36 YITING/, brandKey: 'chinese-36', facadeType: 'modern-bistro', fasciaH: 1.30, materialStyle: 'custom-brand', bg: '#15803d', bg2: '#14532d', fg: '#fef08a', accent: '#eab308', isLight: false, font: 'cjkSerif', weight: '800', tracking: 8, title: '36 YITING', subTag: 'CLASSIC CANTONESE & DIM SUM', emblem: 'kanji-seal', interiorKey: 'int-chinese-36' },
  { match: /HARVEY NORMAN/, brandKey: 'harvey-norman', facadeType: 'minimalist-tech', fasciaH: 1.34, materialStyle: 'harvey-norman-red-blue', bg: '#1c1917', bg2: '#0f0d0c', fg: '#ffffff', accent: '#dc2626', isLight: false, font: 'geometric', weight: '800', tracking: 8, title: 'Harvey Norman', subTag: 'ELECTRICAL • COMPUTERS • FURNITURE', emblem: 'red-box', interiorKey: 'int-tech' },
  { match: /SAMSUNG/, brandKey: 'samsung', facadeType: 'minimalist-tech', fasciaH: 1.26, materialStyle: 'samsung-obsidian-cobalt', bg: '#0b1021', bg2: '#060913', fg: '#ffffff', accent: '#1428a0', isLight: false, font: 'geometric', weight: '800', tracking: 12, title: 'SAMSUNG', subTag: 'EXPERIENCE STORE • GALAXY AI', emblem: 'ring', interiorKey: 'int-tech' },
  { match: /DAISO/, brandKey: 'daiso', facadeType: 'open-market', fasciaH: 1.32, materialStyle: 'daiso-magenta', bg: '#d6006e', bg2: '#a80055', fg: '#ffffff', accent: '#fbcfe8', isLight: false, font: 'geometric', weight: '900', tracking: 10, title: 'DAISO JAPAN', subTag: '100-YEN LIFESTYLE VARIETY STORE', emblem: 'stripe-bar', interiorKey: 'int-nitori' },
  { match: /CHAGEE|霸王茶姬/, brandKey: 'chagee', facadeType: 'cafe-patisserie', fasciaH: 1.34, materialStyle: 'chagee-oriental-crimson', bg: '#8c181d', bg2: '#5e0e12', fg: '#f8efe0', accent: '#d4af37', isLight: false, font: 'classicSerif', weight: '700', tracking: 10, title: 'CHAGEE  霸王茶姬', subTag: 'ORIENTAL TEAHOUSE', emblem: 'cup', interiorKey: 'int-teahouse-dessert' },
  { match: /BEST DENKI/, brandKey: 'best-denki', facadeType: 'minimalist-tech', fasciaH: 1.30, materialStyle: 'custom-brand', bg: '#1e3a8a', bg2: '#172554', fg: '#ffffff', accent: '#38bdf8', isLight: false, font: 'geometric', weight: '800', tracking: 8, title: 'BEST DENKI', subTag: 'JAPANESE HOME ELECTRONICS', emblem: 'bolt', interiorKey: 'int-tech' },
  { match: /ALL IT/, brandKey: 'all-it', facadeType: 'minimalist-tech', fasciaH: 1.30, materialStyle: 'custom-brand', bg: '#1e40af', bg2: '#172554', fg: '#ffffff', accent: '#60a5fa', isLight: false, font: 'condensed', weight: '900', tracking: 8, title: 'ALL IT HYPERMARKET', subTag: 'PC • GAMING • TECH SUPERSTORE', emblem: 'bolt', interiorKey: 'int-tech' },
  { match: /HUAWEI/, brandKey: 'huawei', facadeType: 'minimalist-tech', fasciaH: 1.24, materialStyle: 'custom-brand', bg: '#f4f4f5', bg2: '#e4e4e7', fg: '#111827', accent: '#dc2626', isLight: true, font: 'geometric', weight: '700', tracking: 12, title: 'HUAWEI', subTag: 'EXPERIENCE STORE', emblem: 'leaf', interiorKey: 'int-tech' },
  { match: /\bOPPO\b/, brandKey: 'oppo', facadeType: 'minimalist-tech', fasciaH: 1.24, materialStyle: 'custom-brand', bg: '#15803d', bg2: '#14532d', fg: '#ffffff', accent: '#86efac', isLight: false, font: 'geometric', weight: '700', tracking: 18, title: 'OPPO', subTag: 'FIND X FLAGSHIP', emblem: 'ring', interiorKey: 'int-tech' },
  { match: /\bHONOR\b/, brandKey: 'honor', facadeType: 'minimalist-tech', fasciaH: 1.24, materialStyle: 'custom-brand', bg: '#0b2254', bg2: '#07173b', fg: '#ffffff', accent: '#38bdf8', isLight: false, font: 'geometric', weight: '700', tracking: 16, title: 'HONOR', subTag: 'MAGIC FLAGSHIP STORE', emblem: 'star', interiorKey: 'int-tech' },
  { match: /\bTRAPO\b/, brandKey: 'trapo', facadeType: 'minimalist-tech', fasciaH: 1.26, materialStyle: 'custom-brand', bg: '#e2e8f0', bg2: '#cbd5e1', fg: '#0f2d6b', accent: '#2563eb', isLight: true, font: 'geometric', weight: '900', tracking: 12, title: 'TRAPO', subTag: 'AUTOMOTIVE MATS & CAR ACCESSORIES', emblem: 'shield', interiorKey: 'int-tech' },
  { match: /\bLAMY\b/, brandKey: 'lamy', facadeType: 'minimalist-tech', fasciaH: 1.24, materialStyle: 'custom-brand', bg: '#18181b', bg2: '#0c0c0f', fg: '#ffffff', accent: '#dc2626', isLight: false, font: 'geometric', weight: '800', tracking: 18, title: 'LAMY', subTag: 'GERMAN WRITING INSTRUMENTS • HEIDELBERG', emblem: 'geo-bar', interiorKey: 'int-stationery' },
  { match: /CUCKOO|COWAY/, brandKey: 'cuckoo', facadeType: 'minimalist-tech', fasciaH: 1.26, materialStyle: 'custom-brand', bg: '#991b1b', bg2: '#7f1d1d', fg: '#ffffff', accent: '#fca5a5', isLight: false, font: 'geometric', weight: '800', tracking: 12, title: '', subTag: 'BEYOND STANDARDS • HEALTHY HOME', emblem: 'wave', interiorKey: 'int-wellness-appliance' },
  { match: /ITONE/, brandKey: 'itone', facadeType: 'minimalist-tech', fasciaH: 1.28, materialStyle: 'custom-brand', bg: '#dc2626', bg2: '#991b1b', fg: '#ffffff', accent: '#fef08a', isLight: false, font: 'condensed', weight: '800', tracking: 8, title: 'ITone SUPERSTORE', subTag: 'ASUS • LENOVO • MSI GAMING', emblem: 'bolt', interiorKey: 'int-tech' },
  { match: /CELCOMDIGI/, brandKey: 'celcomdigi', facadeType: 'minimalist-tech', fasciaH: 1.28, materialStyle: 'custom-brand', bg: '#1e40af', bg2: '#1d4ed8', fg: '#ffffff', accent: '#facc15', isLight: false, font: 'geometric', weight: '800', tracking: 6, title: 'CelcomDigi', subTag: '5G EXPRESS FLAGSHIP', emblem: 'bolt', interiorKey: 'int-tech' },
  { match: /REMAX/, brandKey: 'remax', facadeType: 'minimalist-tech', fasciaH: 1.24, materialStyle: 'custom-brand', bg: '#1e293b', bg2: '#0f172a', fg: '#ffffff', accent: '#38bdf8', isLight: false, font: 'geometric', weight: '800', tracking: 14, title: 'REMAX', subTag: 'SMART GADGETS & AUDIO TECH', emblem: 'bolt', interiorKey: 'int-tech' },
  { match: /YAMAHA/, brandKey: 'yamaha', facadeType: 'minimalist-tech', fasciaH: 1.30, materialStyle: 'custom-brand', bg: '#4c1d95', bg2: '#2e1065', fg: '#ffffff', accent: '#c084fc', isLight: false, font: 'geometric', weight: '800', tracking: 12, title: 'YAMAHA MUSIC', subTag: 'PIANOS • GUITARS • ACADEMY', emblem: 'music', interiorKey: 'int-radio-music' },
  { match: /ON AIR 1|AFORADIO/, brandKey: 'on-air', facadeType: 'minimalist-tech', fasciaH: 1.28, materialStyle: 'custom-brand', bg: '#0f172a', bg2: '#070b14', fg: '#ffffff', accent: '#38bdf8', isLight: false, font: 'condensed', weight: '800', tracking: 10, title: 'ON AIR 1', subTag: 'BY AFORADIO • LIVE BROADCAST STUDIO', emblem: 'music', interiorKey: 'int-radio-music' },
  { match: /TUTU TOE|SONATA/, brandKey: 'tutu-toe', facadeType: 'luxury-fashion', fasciaH: 1.24, materialStyle: 'custom-brand', bg: '#fdf2f8', bg2: '#fce7f3', fg: '#831843', accent: '#ec4899', isLight: true, font: 'classicSerif', weight: '700', italic: true, tracking: 6, title: 'Tutu Toe Dance Academy', subTag: 'BALLET • CONTEMPORARY • K-POP', emblem: 'star', interiorKey: 'int-dance-studio' },

  // --- FURNITURE, HOME LIVING & KITCHENWARE ---
  { match: /KAISON/, brandKey: 'kaison', facadeType: 'minimalist-tech', fasciaH: 1.28, materialStyle: 'custom-brand', bg: '#9c856b', bg2: '#826d56', fg: '#ffffff', accent: '#f5efe6', isLight: false, font: 'classicSerif', weight: '700', tracking: 16, title: 'KAISON', subTag: 'HOME DÉCOR & FLORALS', emblem: 'leaf', interiorKey: 'int-furniture' },
  { match: /HOME['’]?S HARMONY/, brandKey: 'homes-harmony', facadeType: 'minimalist-tech', fasciaH: 1.26, materialStyle: 'homes-harmony-linen', bg: '#efe8dc', bg2: '#dfd4c2', fg: '#1c1814', accent: '#b4944e', isLight: true, font: 'classicSerif', weight: '700', tracking: 10, title: "HOME'S HARMONY", subTag: 'LUXURY BEDDING • DRAPERY & LIVING', emblem: 'leaf', interiorKey: 'int-furniture' },
  { match: /GETHÁ|GETHA/, brandKey: 'getha', facadeType: 'minimalist-tech', fasciaH: 1.24, materialStyle: 'custom-brand', bg: '#1e3a8a', bg2: '#172554', fg: '#ffffff', accent: '#93c5fd', isLight: false, font: 'classicSerif', weight: '700', tracking: 14, title: 'GETHÁ', subTag: '100% NATURAL LATEX SLEEP KINGDOM', emblem: 'star', interiorKey: 'int-furniture' },
  { match: /\bSIGNATURE\b/, brandKey: 'signature-kitchen', facadeType: 'minimalist-tech', fasciaH: 1.26, materialStyle: 'custom-brand', bg: '#292524', bg2: '#1c1917', fg: '#fde68a', accent: '#f59e0b', isLight: false, font: 'didone', weight: '700', tracking: 16, title: 'SIGNATURE', subTag: 'BESPOKE CULINARY CABINETS', emblem: 'geo-bar', interiorKey: 'int-furniture' },
  { match: /GINTELL/, brandKey: 'gintell', facadeType: 'minimalist-tech', fasciaH: 1.28, materialStyle: 'custom-brand', bg: '#1e1b4b', bg2: '#110f30', fg: '#fde68a', accent: '#eab308', isLight: false, font: 'geometric', weight: '800', tracking: 14, title: 'GINTELL', subTag: 'WELLNESS MASSAGE CHAIRS', emblem: 'star', interiorKey: 'int-massage-wellness' },
  { match: /LE CREUSET/, brandKey: 'le-creuset', facadeType: 'minimalist-tech', fasciaH: 1.26, materialStyle: 'custom-brand', bg: '#c2410c', bg2: '#9a3412', fg: '#ffffff', accent: '#fdba74', isLight: false, font: 'classicSerif', weight: '700', tracking: 12, title: 'LE CREUSET', subTag: 'FRENCH CAST IRON COOKWARE • EST. 1925', emblem: 'flame', interiorKey: 'int-kitchenware' },
  { match: /DREAME/, brandKey: 'dreame', facadeType: 'minimalist-tech', fasciaH: 1.26, materialStyle: 'custom-brand', bg: '#18181b', bg2: '#09090b', fg: '#ffffff', accent: '#38bdf8', isLight: false, font: 'geometric', weight: '800', tracking: 14, title: 'dreame', subTag: 'SMART ROBOTIC VACUUMS & HOME TECH', emblem: 'bolt', interiorKey: 'int-home-appliance' },
  { match: /\bXZQT\b/, brandKey: 'xzqt', facadeType: 'minimalist-tech', fasciaH: 1.38, materialStyle: 'custom-brand', bg: '#1c1917', bg2: '#0f0d0c', fg: '#fde68a', accent: '#f59e0b', isLight: false, font: 'didone', weight: '700', tracking: 18, title: 'XZQT', subTag: 'ITALIAN DESIGNER LIVING • CALLIGARIS', emblem: 'diamond', interiorKey: 'int-cellini' },
  { match: /STANZO/, brandKey: 'stanzo', facadeType: 'minimalist-tech', fasciaH: 1.38, materialStyle: 'custom-brand', bg: '#111827', bg2: '#090d16', fg: '#fde68a', accent: '#f59e0b', isLight: false, font: 'didone', weight: '700', tracking: 16, title: 'STANZO COLLECTION', subTag: '5F OVAL • LUXURY INTERIORS', emblem: 'crown', interiorKey: 'int-cellini' },

  // --- TOYS, KIDS, ARCADE & GALLERIES ---
  { match: /LEGO/, brandKey: 'lego', facadeType: 'entertainment-marquee', fasciaH: 1.44, materialStyle: 'lego-yellow-red', bg: '#dc2626', bg2: '#b91c1c', fg: '#fef08a', accent: '#facc15', isLight: false, font: 'geometric', weight: '900', tracking: 8, title: 'LEGO® CERTIFIED STORE', subTag: 'STAR WARS • TECHNIC • CREATOR', emblem: 'brick', interiorKey: 'int-toys-bright' },
  { match: /TOYS\s*["“”']?R["“”']?\s*US/, brandKey: 'toysrus', facadeType: 'entertainment-marquee', fasciaH: 1.46, materialStyle: 'toysrus-rainbow-blue', bg: '#1d4ed8', bg2: '#1e3a8a', fg: '#fef08a', accent: '#facc15', isLight: false, font: 'geometric', weight: '900', tracking: 6, title: 'TOYS“R”US', subTag: 'LEGO • NERF • BARBIE • GACHAPON', emblem: 'star', interiorKey: 'int-toys-bright' },
  { match: /MOTHERCARE/, brandKey: 'mothercare', facadeType: 'entertainment-marquee', fasciaH: 1.34, materialStyle: 'custom-brand', bg: '#0e7490', bg2: '#084c61', fg: '#ffffff', accent: '#67e8f9', isLight: false, font: 'geometric', weight: '700', tracking: 10, title: 'mothercare', subTag: 'STROLLERS • NURSERY • MATERNITY', emblem: 'heart', interiorKey: 'int-toys-bright' },
  { match: /WILFORD/, brandKey: 'wilford', facadeType: 'entertainment-marquee', fasciaH: 1.36, materialStyle: 'custom-brand', bg: '#312e81', bg2: '#1e1b4b', fg: '#ffffff', accent: '#a78bfa', isLight: false, font: 'condensed', weight: '800', tracking: 10, title: 'WILFORD', subTag: 'KIDS ELECTRIC SUPERCARS', emblem: 'bolt', interiorKey: 'int-toys-bright' },
  { match: /HOBILITY/, brandKey: 'hobility', facadeType: 'entertainment-marquee', fasciaH: 1.34, materialStyle: 'custom-brand', bg: '#312e81', bg2: '#1e1b4b', fg: '#f5d0fe', accent: '#c084fc', isLight: false, font: 'condensed', weight: '800', tracking: 10, title: 'HOBILITY', subTag: 'JAPANESE FIGURES & COLLECTIBLES', emblem: 'star', interiorKey: 'int-toys-bright' },
  { match: /TREEHOUSE/, brandKey: 'treehouse', facadeType: 'entertainment-marquee', fasciaH: 1.34, materialStyle: 'custom-brand', bg: '#14532d', bg2: '#0c351c', fg: '#fef3c7', accent: '#4ade80', isLight: false, font: 'classicSerif', weight: '700', tracking: 10, title: 'TREEHOUSE', subTag: 'WOODEN TOYS & FAMILY GAMES', emblem: 'leaf', interiorKey: 'int-toys-bright' },
  { match: /GAMER['’]?S HIDEOUT|KEDAI PERMAINAN/, brandKey: 'gamers-hideout', facadeType: 'entertainment-marquee', fasciaH: 1.34, materialStyle: 'custom-brand', bg: '#0f172a', bg2: '#070b14', fg: '#f8fafc', accent: '#38bdf8', isLight: false, font: 'condensed', weight: '900', tracking: 10, title: "GAMER'S HIDEOUT", subTag: 'PLAYSTATION • NINTENDO SWITCH • PC', emblem: 'bolt', interiorKey: 'int-tech' },
  { match: /PLAYTIME/, brandKey: 'playtime', facadeType: 'entertainment-marquee', fasciaH: 1.34, materialStyle: 'custom-brand', bg: '#0d9488', bg2: '#0f766e', fg: '#fef08a', accent: '#5eead4', isLight: false, font: 'geometric', weight: '800', tracking: 10, title: 'PLAYTIME', subTag: 'INDOOR KIDS PLAYGROUND & ARCADE', emblem: 'star', interiorKey: 'int-toys-bright' },
  { match: /TAISHI PLANET/, brandKey: 'taishi-planet', facadeType: 'entertainment-marquee', fasciaH: 1.44, materialStyle: 'custom-brand', bg: '#581c87', bg2: '#3b0764', fg: '#fef08a', accent: '#ec4899', isLight: false, font: 'condensed', weight: '900', tracking: 8, title: 'TAISHI PLANET', subTag: 'UFO CLAW MACHINES & ARCADE', emblem: 'star', interiorKey: 'int-taishi' },
  { match: /VRFUN|INFINIT WAR/, brandKey: 'vrfun', facadeType: 'entertainment-marquee', fasciaH: 1.44, materialStyle: 'custom-brand', bg: '#3b0764', bg2: '#1e0436', fg: '#67e8f9', accent: '#ec4899', isLight: false, font: 'condensed', weight: '900', tracking: 10, title: 'VRFUN ARCADE', subTag: 'NEON VR SHOOTING ARENA', emblem: 'bolt', interiorKey: 'int-mission-q' },
  { match: /THE LEDGE ART/, brandKey: 'the-ledge', facadeType: 'luxury-fashion', fasciaH: 1.30, materialStyle: 'custom-brand', bg: '#0f172a', bg2: '#070b14', fg: '#f8fafc', accent: '#38bdf8', isLight: false, font: 'didone', weight: '700', tracking: 14, title: 'THE LEDGE ART GALLERY', subTag: 'CONTEMPORARY MALAYSIAN VISUAL ARTS', emblem: 'geo-bar', interiorKey: 'int-gallery' },
  { match: /KAKISENI|LITTLE PALETTE/, brandKey: 'kakiseni', facadeType: 'luxury-fashion', fasciaH: 1.28, materialStyle: 'custom-brand', bg: '#1e293b', bg2: '#0f172a', fg: '#f8fafc', accent: '#f59e0b', isLight: false, font: 'geometric', weight: '700', tracking: 8, title: '', subTag: 'PERFORMING ARTS & STUDIO', emblem: 'star', interiorKey: 'int-gallery' },
  { match: /PANORAMIC MRT/, brandKey: 'mrt-overlook', facadeType: 'minimalist-tech', fasciaH: 1.28, materialStyle: 'custom-brand', bg: '#0f172a', bg2: '#082f49', fg: '#e0f2fe', accent: '#38bdf8', isLight: false, font: 'geometric', weight: '700', tracking: 10, title: '1UE 3F PANORAMIC OVERLOOK', subTag: 'MRT KAJANG LINE VIEWING DECK', emblem: 'globe', interiorKey: 'int-gallery' },

  // --- BANKS, CONVENIENCE, TRANSIT & SCUBA ---
  { match: /CIMB BANK/, brandKey: 'cimb', facadeType: 'minimalist-tech', fasciaH: 1.28, materialStyle: 'custom-brand', bg: '#b91c1c', bg2: '#881313', fg: '#ffffff', accent: '#fecaca', isLight: false, font: 'geometric', weight: '800', tracking: 10, title: 'CIMB BANK', subTag: 'RETAIL BANKING & ATM', emblem: 'shield', interiorKey: 'int-bank' },
  { match: /HSBC/, brandKey: 'hsbc', facadeType: 'minimalist-tech', fasciaH: 1.28, materialStyle: 'custom-brand', bg: '#f8fafc', bg2: '#e2e8f0', fg: '#111827', accent: '#dc2626', isLight: true, font: 'classicSerif', weight: '700', tracking: 10, title: 'HSBC AMANAH', subTag: 'ISLAMIC PREMIER & WEALTH BANKING', emblem: 'shield', interiorKey: 'int-bank' },
  { match: /AL-TAMIJ/, brandKey: 'altamij', facadeType: 'minimalist-tech', fasciaH: 1.24, materialStyle: 'custom-brand', bg: '#14532d', bg2: '#0c351c', fg: '#dcfce7', accent: '#eab308', isLight: false, font: 'geometric', weight: '700', tracking: 8, title: 'AL-TAMIJ CURRENCY', subTag: 'LICENSED MONEY CHANGER', emblem: 'globe', interiorKey: 'int-bank' },
  { match: /AEROLINE/, brandKey: 'aeroline', facadeType: 'minimalist-tech', fasciaH: 1.28, materialStyle: 'custom-brand', bg: '#1e293b', bg2: '#0f172a', fg: '#67e8f9', accent: '#22d3ee', isLight: false, font: 'geometric', weight: '800', tracking: 12, title: 'AEROLINE LOUNGE', subTag: 'SINGAPORE • PENANG LUXURY COACH', emblem: 'globe', interiorKey: 'int-bank' },
  { match: /\bCU\b/, brandKey: 'cu-mart', facadeType: 'open-market', fasciaH: 1.32, materialStyle: 'custom-brand', bg: '#581c87', bg2: '#3b0764', fg: '#bef264', accent: '#a3e635', isLight: false, font: 'geometric', weight: '900', tracking: 10, title: 'CU MART', subTag: 'KOREAN CONVENIENCE • K-CORN DOGS', emblem: 'monogram-circ', interiorKey: 'int-pharmacy' },
  { match: /SEALANTIS/, brandKey: 'sealantis', facadeType: 'sports-industrial', fasciaH: 1.34, materialStyle: 'custom-brand', bg: '#0c4a6e', bg2: '#072f48', fg: '#e0f2fe', accent: '#38bdf8', isLight: false, font: 'geometric', weight: '800', tracking: 10, title: 'SEALANTIS DIVE CENTRE', subTag: 'PADI 5★ INDOOR SCUBA POOL', emblem: 'wave', interiorKey: 'int-sealantis' },

  // --- DINING, JAPANESE, KOREAN, CAFÉS & BAKERIES ---
  { match: /NANDO['’]?S/, brandKey: 'nandos', facadeType: 'modern-bistro', fasciaH: 1.34, materialStyle: 'nandos-black-timber', bg: '#141210', bg2: '#0b0a09', fg: '#ef4444', accent: '#dc2626', isLight: false, font: 'classicSerif', weight: '800', italic: true, tracking: 4, title: "Nando's", subTag: '', emblem: 'flame', interiorKey: 'int-western-dining' },
  { match: /SHAKE SHACK/, brandKey: 'shake-shack', facadeType: 'modern-bistro', fasciaH: 1.36, materialStyle: 'custom-brand', bg: '#18181b', bg2: '#0c0c0f', fg: '#ffffff', accent: '#22c55e', isLight: false, font: 'geometric', weight: '800', tracking: 10, title: 'SHAKE SHACK', subTag: 'SHACKBURGER • CRINKLE FRIES • CONCRETES', emblem: 'flame', interiorKey: 'int-western-qsr' },
  { match: /\bKFC\b/, brandKey: 'kfc', facadeType: 'modern-bistro', fasciaH: 1.34, materialStyle: 'custom-brand', bg: '#dc2626', bg2: '#991b1b', fg: '#ffffff', accent: '#ffffff', isLight: false, font: 'condensed', weight: '900', italic: true, tracking: 8, title: 'KFC', subTag: 'ORIGINAL RECIPE & HOT & SPICY', emblem: 'stripe-bar', interiorKey: 'int-western-qsr' },
  { match: /TEXAS CHICKEN/, brandKey: 'texas-chicken', facadeType: 'modern-bistro', fasciaH: 1.34, materialStyle: 'custom-brand', bg: '#991b1b', bg2: '#7f1d1d', fg: '#fef08a', accent: '#facc15', isLight: false, font: 'condensed', weight: '900', tracking: 8, title: 'TEXAS CHICKEN', subTag: 'CRUNCHY CHICKEN & HONEY BISCUITS', emblem: 'star', interiorKey: 'int-western-qsr' },
  { match: /BURGER KING/, brandKey: 'burger-king', facadeType: 'modern-bistro', fasciaH: 1.34, materialStyle: 'custom-brand', bg: '#b91c1c', bg2: '#7f1d1d', fg: '#fde047', accent: '#f97316', isLight: false, font: 'condensed', weight: '900', tracking: 6, title: 'BURGER KING', subTag: 'FLAME-GRILLED WHOPPER', emblem: 'crown', interiorKey: 'int-western-qsr' },
  { match: /TGI FRIDAYS/, brandKey: 'tgi-fridays', facadeType: 'modern-bistro', fasciaH: 1.38, materialStyle: 'custom-brand', bg: '#b91c1c', bg2: '#7f1d1d', fg: '#ffffff', accent: '#f87171', isLight: false, font: 'condensed', weight: '900', tracking: 8, title: 'TGI FRIDAYS', subTag: 'AMERICAN RIBS • GRILL & BAR', emblem: 'stripe-bar', interiorKey: 'int-western-dining' },
  { match: /CHILI['’]?S/, brandKey: 'chilis', facadeType: 'modern-bistro', fasciaH: 1.38, materialStyle: 'custom-brand', bg: '#881313', bg2: '#5c0c0c', fg: '#fef3c7', accent: '#22c55e', isLight: false, font: 'geometric', weight: '800', tracking: 8, title: "Chili's GRILL & BAR", subTag: 'SIZZLING FAJITAS & BABY BACK RIBS', emblem: 'flame', interiorKey: 'int-chilis' },
  { match: /MIXUE/, brandKey: 'mixue', facadeType: 'cafe-patisserie', fasciaH: 1.34, materialStyle: 'custom-brand', bg: '#dc2626', bg2: '#b91c1c', fg: '#ffffff', accent: '#fef08a', isLight: false, font: 'geometric', weight: '900', tracking: 6, title: 'MIXUE 蜜雪冰城', subTag: 'FRESH ICE CREAM & LEMONADE', emblem: 'crown', interiorKey: 'int-teahouse-dessert' },
  { match: /INSIDE SCOOP/, brandKey: 'inside-scoop', facadeType: 'cafe-patisserie', fasciaH: 1.32, materialStyle: 'custom-brand', bg: '#e8df82', bg2: '#d8cd64', fg: '#1e1b18', accent: '#78350f', isLight: true, font: 'geometric', weight: '900', tracking: 8, title: 'INSIDE SCOOP', subTag: 'HANDCRAFTED MALAYSIAN GELATO & WAFFLES', emblem: 'cup', interiorKey: 'int-teahouse-dessert' },
  { match: /TIM HORTONS/, brandKey: 'tim-hortons', facadeType: 'cafe-patisserie', fasciaH: 1.34, materialStyle: 'custom-brand', bg: '#efe5d4', bg2: '#e2d4be', fg: '#c8102e', accent: '#c8102e', isLight: true, font: 'classicSerif', weight: '800', italic: true, tracking: 4, title: 'Tim Hortons', subTag: 'ALWAYS FRESH COFFEE & TIMBITS', emblem: 'cup', interiorKey: 'int-bakery' },
  { match: /GARRETT POPCORN/, brandKey: 'garrett-popcorn', facadeType: 'cafe-patisserie', fasciaH: 1.30, materialStyle: 'custom-brand', bg: '#1e3a8a', bg2: '#14265d', fg: '#fde68a', accent: '#facc15', isLight: false, font: 'classicSerif', weight: '800', tracking: 6, title: 'GARRETT POPCORN', subTag: 'CHICAGO MIX • HANDCRAFTED SINCE 1949', emblem: 'cup', interiorKey: 'int-bakery' },
  { match: /PATCHI/, brandKey: 'patchi', facadeType: 'cafe-patisserie', fasciaH: 1.24, materialStyle: 'custom-brand', bg: '#3b1e14', bg2: '#24110b', fg: '#f8e6c2', accent: '#c9a66b', isLight: false, font: 'classicSerif', weight: '700', italic: true, tracking: 8, title: 'Patchi', subTag: 'LUXURY ARTISANAL CHOCOLATE', emblem: 'diamond', interiorKey: 'int-bakery' },
  { match: /SECRET RECIPE/, brandKey: 'secret-recipe', facadeType: 'cafe-patisserie', fasciaH: 1.32, materialStyle: 'custom-brand', bg: '#9f1239', bg2: '#700c27', fg: '#ffe4e6', accent: '#fb7185', isLight: false, font: 'classicSerif', weight: '700', italic: true, tracking: 4, title: 'Secret Recipe', subTag: 'CAKES & CAFÉ • SINCE 1997', emblem: 'cup', interiorKey: 'int-bakery' },
  { match: /LAVENDER/, brandKey: 'lavender-bakery', facadeType: 'cafe-patisserie', fasciaH: 1.32, materialStyle: 'custom-brand', bg: '#581c87', bg2: '#3b0764', fg: '#fef3c7', accent: '#d8b4fe', isLight: false, font: 'classicSerif', weight: '700', italic: true, tracking: 6, title: 'Lavender Bakery', subTag: 'EUROPEAN ARTISAN PATISSERIE', emblem: 'leaf', interiorKey: 'int-bakery' },
  { match: /SUN MOULIN/, brandKey: 'sun-moulin', facadeType: 'cafe-patisserie', fasciaH: 1.30, materialStyle: 'custom-brand', bg: '#3b281c', bg2: '#241810', fg: '#fde68a', accent: '#f59e0b', isLight: false, font: 'classicSerif', weight: '700', tracking: 8, title: 'SUN MOULIN', subTag: 'HOKKAIDO ARTISAN BAKERY', emblem: 'cup', interiorKey: 'int-bakery' },
  { match: /MIL TOAST|PARK['’]?S BAGELS|VERRONA HILLS/, brandKey: 'artisan-cafe', facadeType: 'cafe-patisserie', fasciaH: 1.28, materialStyle: 'custom-brand', bg: '#f4ede0', bg2: '#e6dbc8', fg: '#322014', accent: '#c98836', isLight: true, font: 'classicSerif', weight: '700', tracking: 6, title: '', subTag: 'ARTISAN BAKERY & CAFÉ', emblem: 'cup', interiorKey: 'int-bakery' },
  { match: /CÔNG CÀ PHÊ/, brandKey: 'cong-caphe', facadeType: 'cafe-patisserie', fasciaH: 1.30, materialStyle: 'custom-brand', bg: '#164e36', bg2: '#0f3625', fg: '#fef08a', accent: '#4ade80', isLight: false, font: 'classicSerif', weight: '700', tracking: 8, title: 'CỘNG CÀ PHÊ', subTag: 'HANOI COCONUT COFFEE', emblem: 'star', interiorKey: 'int-teahouse-dessert' },
  { match: /GIGI COFFEE/, brandKey: 'gigi-coffee', facadeType: 'cafe-patisserie', fasciaH: 1.30, materialStyle: 'custom-brand', bg: '#1d4ed8', bg2: '#1e3a8a', fg: '#ffffff', accent: '#93c5fd', isLight: false, font: 'geometric', weight: '800', tracking: 10, title: 'GIGI COFFEE', subTag: 'DAILY CRAFTED SPECIALTY COFFEE', emblem: 'cup', interiorKey: 'int-bakery' },
  { match: /CHEEVIT CHEEVA/, brandKey: 'cheevit-cheeva', facadeType: 'cafe-patisserie', fasciaH: 1.30, materialStyle: 'custom-brand', bg: '#f6efe4', bg2: '#e8ddcc', fg: '#3b281c', accent: '#d97706', isLight: true, font: 'classicSerif', weight: '700', tracking: 6, title: 'CHEEVIT CHEEVA', subTag: 'CHIANG MAI BINGSU & DESSERT BAR', emblem: 'cup', interiorKey: 'int-teahouse-dessert' },
  { match: /NYONYA COLORS/, brandKey: 'nyonya-colors', facadeType: 'cafe-patisserie', fasciaH: 1.30, materialStyle: 'custom-brand', bg: '#065f46', bg2: '#064e3b', fg: '#fef3c7', accent: '#34d399', isLight: false, font: 'classicSerif', weight: '700', tracking: 8, title: 'NYONYA COLORS', subTag: 'PERANAKAN KUIH & LOCAL DELIGHTS', emblem: 'bowl', interiorKey: 'int-chinese-asian' },
  { match: /FAMOUS AMOS|LA BOHEME|BAKER['’]?S COTTAGE|YONG SHENG|JUNGLE HOUSE|BEE CHENG HIANG/, brandKey: 'heritage-bakery', facadeType: 'cafe-patisserie', fasciaH: 1.30, materialStyle: 'custom-brand', bg: '#6b2c12', bg2: '#451a0a', fg: '#fef3c7', accent: '#f59e0b', isLight: false, font: 'classicSerif', weight: '700', tracking: 6, title: '', subTag: 'FRESHLY BAKED & CONFECTIONS', emblem: 'cup', interiorKey: 'int-bakery' },
  { match: /STUFF['’]?D|RICHEESE/, brandKey: 'qsr-wrap-chicken', facadeType: 'modern-bistro', fasciaH: 1.32, materialStyle: 'custom-brand', bg: '#991b1b', bg2: '#7f1d1d', fg: '#fde047', accent: '#f97316', isLight: false, font: 'condensed', weight: '800', tracking: 6, title: '', subTag: 'KEBABS • BURRITOS • CRISPY CHICKEN', emblem: 'flame', interiorKey: 'int-western-qsr' },
  { match: /RICH KOPITIAM|YAT YAT SENG|LITTLE CRAVINGS|WONG KOK|FOOD STREET|THE FISH BOWL/, brandKey: 'local-kopitiam', facadeType: 'cafe-patisserie', fasciaH: 1.32, materialStyle: 'custom-brand', bg: '#3f2210', bg2: '#261408', fg: '#fde68a', accent: '#f59e0b', isLight: false, font: 'classicSerif', weight: '700', tracking: 6, title: '', subTag: 'KOPITIAM & STREET EATS', emblem: 'bowl', interiorKey: 'int-teh-tarik' },
  { match: /DIN TAI FUNG/, brandKey: 'dintaifung', facadeType: 'modern-bistro', fasciaH: 1.38, materialStyle: 'dintaifung-crimson-wood', bg: '#7f1d1d', bg2: '#4d1010', fg: '#fef2f2', accent: '#f59e0b', isLight: false, font: 'cjkSerif', weight: '800', tracking: 8, title: '鼎泰豐  DIN TAI FUNG', subTag: '18-FOLD XIAO LONG BAO • TAIWAN', emblem: 'kanji-seal', interiorKey: 'int-dintaifung' },
  { match: /TANYU/, brandKey: 'tanyu', facadeType: 'modern-bistro', fasciaH: 1.38, materialStyle: 'tanyu-charcoal-orange', bg: '#181617', bg2: '#0c0b0c', fg: '#ffffff', accent: '#f97316', isLight: false, font: 'cjkSerif', weight: '800', tracking: 8, title: '探鱼  TANYU GRILLED FISH', subTag: 'CHONGQING CHARCOAL GRILLED FISH', emblem: 'flame', interiorKey: 'int-tanyu' },
  { match: /GONG CHA|貢茶/, brandKey: 'gong-cha', facadeType: 'cafe-patisserie', fasciaH: 1.32, materialStyle: 'custom-brand', bg: '#1c1917', bg2: '#0f0d0c', fg: '#ffffff', accent: '#dc2626', isLight: false, font: 'cjkSerif', weight: '700', tracking: 6, title: 'Gong cha  貢茶', subTag: 'SIGNATURE MILK FOAM & BREWED TEA', emblem: 'kanji-seal', interiorKey: 'int-teahouse-dessert' },
  { match: /RESTORAN JOHNNY|JOHNNY['’]?S/, brandKey: 'johnnys', facadeType: 'modern-bistro', fasciaH: 1.34, materialStyle: 'custom-brand', bg: '#15803d', bg2: '#14532d', fg: '#ffffff', accent: '#4ade80', isLight: false, font: 'geometric', weight: '900', tracking: 10, title: "JOHNNY'S", subTag: 'THAI STEAMBOAT & RESTAURANTS', emblem: 'flame', interiorKey: 'int-chinese-asian' },
  { match: /PUTIEN/, brandKey: 'putien', facadeType: 'modern-bistro', fasciaH: 1.36, materialStyle: 'custom-brand', bg: '#1e242c', bg2: '#11151b', fg: '#ffffff', accent: '#56b4d3', isLight: false, font: 'geometric', weight: '800', tracking: 14, title: 'PUTIEN', subTag: '莆田 • MICHELIN-STARRED FUJIAN CUISINE', emblem: 'kanji-seal', interiorKey: 'int-putien' },
  { match: /SHABU-YO|FEI FAN|HOTPOT KITCHEN/, brandKey: 'hotpot-dining', facadeType: 'modern-bistro', fasciaH: 1.36, materialStyle: 'custom-brand', bg: '#7c1a1a', bg2: '#4d0f0f', fg: '#fde68a', accent: '#f59e0b', isLight: false, font: 'cjkSerif', weight: '800', tracking: 6, title: '', subTag: 'HOTPOT & SHABU BUFFET', emblem: 'flame', interiorKey: 'int-hotpot' },
  { match: /DRAGON-I|YUN NANS|TAI ER|GO UNIQUE|THE CHICKEN RICE SHOP|YGF MALATANG|WOK HEY/, brandKey: 'asian-dining', facadeType: 'modern-bistro', fasciaH: 1.36, materialStyle: 'custom-brand', bg: '#7c1a1a', bg2: '#4d0f0f', fg: '#fde68a', accent: '#f59e0b', isLight: false, font: 'cjkSerif', weight: '800', tracking: 6, title: '', subTag: 'SIGNATURE ASIAN DINING', emblem: 'kanji-seal', interiorKey: 'int-chinese-asian' },
  { match: /SUSHIYA|MENYA MUSASHI|HOKKAIDO SUSHI|ROCKU YAKINIKU|MAKII MAKII/, brandKey: 'japanese-dining', facadeType: 'japanese-machiya', fasciaH: 1.36, materialStyle: 'hinoki-oak', bg: '#261a12', bg2: '#17100b', fg: '#fde68a', accent: '#ef4444', isLight: false, font: 'cjkSerif', weight: '800', tracking: 6, title: '', subTag: 'AUTHENTIC JAPANESE DINING', emblem: 'kanji-seal', interiorKey: 'int-japanese-dining' },
  { match: /SHIN JJAJANG|HANSANG|WANG DONKAS/, brandKey: 'korean-dining', facadeType: 'modern-bistro', fasciaH: 1.36, materialStyle: 'custom-brand', bg: '#2c1816', bg2: '#1a0e0d', fg: '#fde68a', accent: '#ef4444', isLight: false, font: 'geometric', weight: '800', tracking: 6, title: '', subTag: 'KOREAN KITCHEN & BBQ', emblem: 'bowl', interiorKey: 'int-korean-dining' },
  { match: /EU YAN SANG/, brandKey: 'eu-yan-sang', facadeType: 'luxury-fashion', fasciaH: 1.36, materialStyle: 'euyansang-imperial-crimson', bg: '#6b1414', bg2: '#420a0a', fg: '#fde047', accent: '#eab308', isLight: false, font: 'cjkSerif', weight: '800', tracking: 8, title: '余仁生  EU YAN SANG', subTag: 'TRADITIONAL CHINESE MEDICINE • EST. 1879', emblem: 'kanji-seal', interiorKey: 'int-apothecary' },
  { match: /LO HONG KA/, brandKey: 'tcm-herbal', facadeType: 'luxury-fashion', fasciaH: 1.34, materialStyle: 'custom-brand', bg: '#5c260a', bg2: '#3a1604', fg: '#fde047', accent: '#eab308', isLight: false, font: 'cjkSerif', weight: '700', tracking: 8, title: '老行家  LO HONG KA', subTag: 'IMPERIAL BIRD’S NEST & WELLNESS', emblem: 'kanji-seal', interiorKey: 'int-apothecary' },
  { match: /ANTE|ASTONS|MARCO|FISH & CO/, brandKey: 'western-grill-bistro', facadeType: 'modern-bistro', fasciaH: 1.36, materialStyle: 'custom-brand', bg: '#2b1e16', bg2: '#19110c', fg: '#fde68a', accent: '#f59e0b', isLight: false, font: 'classicSerif', weight: '700', tracking: 6, title: '', subTag: 'STEAKHOUSE & WESTERN GRILL', emblem: 'flame', interiorKey: 'int-western-dining' },
  { match: /WONDERMAMA|CILI KAMPUNG|PHỞ VIETZ|ABSOLUTE THAI|JATUJAK|PASAR EATAI|NOODLE SHACK|RESTORAN JOHNNY|TAI HO JIAK/, brandKey: 'signature-bistro', facadeType: 'modern-bistro', fasciaH: 1.36, materialStyle: 'custom-brand', bg: '#2b1e16', bg2: '#19110c', fg: '#fde68a', accent: '#f59e0b', isLight: false, font: 'classicSerif', weight: '700', tracking: 6, title: '', subTag: 'SPECIALTY RESTAURANT', emblem: 'flame', interiorKey: 'int-chinese-asian' }
];

/**
 * 100% Real 1 Utama Shopping Centre Brand Architectural Profile Classifier
 * Assigns each of the 341 real 1U single-brand tenants its genuine facade architecture, bespoke brand font family,
 * tracking, variable architectural fascia height, material finish, and vector emblem!
 */
export function getStoreBrandProfile(store) {
  const uName = (store.name || '').toUpperCase();
  const st = store.style || 'fashion';
  const FONTS = BRAND_FONTS;
  const cleanTitle = (store.name || '').replace(/\s*\([^)]*\)/g, '').trim();

  // Check additive fidelity brandStyleOverrides BEFORE built-in defaults (skipping blocked dual-brand split overrides!)
  for (const rule of brandStyleOverrides) {
    if (!rule) continue;
    if (rule.brandKey && BLOCKED_DUAL_BRAND_FIDELITY_KEYS.has(rule.brandKey)) continue;
    const ruleTitle = rule.displayTitle || rule.title || '';
    if (ruleTitle.includes('•')) continue;
    let matched = false;
    if (rule.match instanceof RegExp) {
      matched = rule.match.test(uName);
    } else if (typeof rule.match === 'function') {
      matched = Boolean(rule.match(store, uName));
    } else if (typeof rule.match === 'string') {
      matched = store.id === rule.match || store.lot === rule.match || uName.includes(rule.match.toUpperCase());
    }
    if (matched) {
      return {
        ...rule,
        facadeType: rule.facadeType || 'luxury-fashion',
        fasciaH: rule.fasciaH || 1.26,
        materialStyle: rule.materialStyle || 'custom-brand',
        fontFamily: rule.fontFamily || FONTS[rule.font] || FONTS.geometric,
        weight: rule.weight || '700',
        italic: Boolean(rule.italic),
        tracking: rule.tracking ?? 8,
        displayTitle: ruleTitle || cleanTitle,
        subTag: rule.subTag || '',
        brandKey: rule.brandKey || `fidelity-${(store.lot || '1u').toLowerCase()}`,
        emblem: rule.emblem || 'geo-bar',
        bg: rule.bg || store.brandBg || '#18181b',
        bg2: rule.bg2 || rule.bg || store.brandBg || '#0f1014',
        fg: rule.fg || store.brandFg || '#ffffff',
        accent: rule.accent || store.accent || '#d4af37',
        isLight: Boolean(rule.isLight),
        interiorKey: rule.interiorKey || ''
      };
    }
  }

  if (uName.includes('MR. D.I.Y') || uName.includes('MR.D.I.Y') || uName.includes('MR DIY')) {
    return { facadeType: 'open-market', fasciaH: 1.42, materialStyle: 'mrdiy-black-yellow', fontFamily: FONTS.geometric, weight: '800', italic: false, tracking: 4, displayTitle: 'MR.D.I.Y.', brandKey: 'mr-diy', isLight: false };
  }
  if (uName.includes('TOP TOY')) {
    return { facadeType: 'entertainment-marquee', fasciaH: 1.44, materialStyle: 'toptoy-pastel-claw', fontFamily: FONTS.geometric, weight: '800', italic: false, tracking: 6, displayTitle: 'TOP TOY', brandKey: 'top-toy', isLight: true };
  }
  if (uName.includes('JAYA GROCER')) {
    return { facadeType: 'open-market', fasciaH: 1.48, materialStyle: 'jaya-woodblock-silver', fontFamily: FONTS.classicSerif, weight: '700', italic: true, tracking: 2, displayTitle: 'Jaya GROCER', brandKey: 'jaya-grocer', isLight: false };
  }
  if (uName.includes('IPPUDO')) {
    return { facadeType: 'japanese-machiya', fasciaH: 1.38, materialStyle: 'obsidian-stone', fontFamily: FONTS.geometric, weight: '600', italic: false, tracking: 14, displayTitle: 'IPPUDO', brandKey: 'ippudo', isLight: false };
  }
  if (uName.includes('SEPHORA') || st === 'sephora') {
    return { facadeType: 'luxury-fashion', fasciaH: 1.18, materialStyle: 'sephora-pitch-black', fontFamily: FONTS.geometric, weight: '500', italic: false, tracking: 22, displayTitle: 'SEPHORA', brandKey: 'sephora', isLight: false, isSephora: true };
  }
  if (uName.includes('UNIQLO')) {
    return { facadeType: 'luxury-fashion', fasciaH: 1.24, materialStyle: 'pure-white-red', fontFamily: FONTS.geometric, weight: '700', italic: false, tracking: 6, displayTitle: 'UNIQLO', brandKey: 'uniqlo', isLight: true, isUniqlo: true };
  }
  if (uName.includes('PARKSON')) {
    return { facadeType: 'luxury-fashion', fasciaH: 1.54, materialStyle: 'parkson-iceblue-chrome', fontFamily: FONTS.geometric, weight: '600', italic: false, tracking: 16, displayTitle: 'PARKSON Elite', brandKey: 'parkson', isLight: true };
  }
  if (uName.includes('TOMMY HILFIGER')) {
    return { facadeType: 'luxury-fashion', fasciaH: 1.18, materialStyle: 'ivory-limestone', fontFamily: FONTS.geometric, weight: '600', italic: false, tracking: 14, displayTitle: 'TOMMY HILFIGER', brandKey: 'tommy', isLight: true };
  }
  if (uName.includes('COME TRUE')) {
    return { facadeType: 'cafe-patisserie', fasciaH: 1.26, materialStyle: 'cometrue-grey-oak', fontFamily: FONTS.geometric, weight: '600', italic: false, tracking: 4, displayTitle: 'Come True CAFE', brandKey: 'come-true', isLight: true };
  }
  if (uName.includes('HEYTEA')) {
    return { facadeType: 'cafe-patisserie', fasciaH: 1.28, materialStyle: 'heytea-corrugated-silver', fontFamily: FONTS.geometric, weight: '700', italic: false, tracking: 10, displayTitle: 'HEYTEA', brandKey: 'heytea', isLight: true };
  }
  if (uName.includes('ZUS') || uName.includes('COFFEE MEETS PASTRY')) {
    const isPastry = uName.includes('PASTRY');
    return {
      facadeType: 'cafe-patisserie',
      fasciaH: 1.30,
      materialStyle: isPastry ? 'zus-cream-plaster' : 'zus-navy',
      fontFamily: FONTS.geometric,
      weight: '700',
      italic: false,
      tracking: 6,
      displayTitle: isPastry ? 'COFFEE MEETS PASTRY BY ZUS' : 'ZUS COFFEE',
      brandKey: isPastry ? 'zus-pastry' : 'zus-coffee',
      isLight: isPastry
    };
  }
  if (uName.includes('KYOCHON')) {
    return { facadeType: 'modern-bistro', fasciaH: 1.38, materialStyle: 'walnut-terracotta', fontFamily: FONTS.geometric, weight: '600', italic: false, tracking: 3, displayTitle: 'KyoChon 1991', brandKey: 'kyochon', isLight: false };
  }
  if (uName.includes('FOOD DISTRICT')) {
    return { facadeType: 'modern-bistro', fasciaH: 1.46, materialStyle: 'food-district-subway', fontFamily: FONTS.geometric, weight: '700', italic: false, tracking: 10, displayTitle: 'FOOD DISTRICT', brandKey: 'food-district', isLight: true };
  }
  if (uName.includes('HAIDILAO') || uName.includes('HAI DI LAO')) {
    return { facadeType: 'modern-bistro', fasciaH: 1.40, materialStyle: 'crimson-lacquer', fontFamily: FONTS.cjkSerif, weight: '800', italic: false, tracking: 6, displayTitle: '海底捞 HAIDILAO', brandKey: 'haidilao', isLight: false };
  }
  if (uName.includes('STARBUCKS')) {
    const isReserve = uName.includes('RESERVE');
    return {
      facadeType: 'cafe-patisserie',
      fasciaH: 1.32,
      materialStyle: 'starbucks-charcoal-stone',
      fontFamily: FONTS.geometric,
      weight: isReserve ? '600' : '700',
      italic: false,
      tracking: isReserve ? 14 : 16,
      displayTitle: isReserve ? 'STARBUCKS RESERVE' : 'STARBUCKS',
      brandKey: isReserve ? 'starbucks-reserve' : 'starbucks-classic',
      isLight: false
    };
  }
  if (uName.includes('UNDER ARMOUR')) {
    return { facadeType: 'sports-industrial', fasciaH: 1.32, materialStyle: 'ua-black-red', fontFamily: FONTS.geometric, weight: '700', italic: false, tracking: 10, displayTitle: 'UNDER ARMOUR', brandKey: 'under-armour', isLight: false };
  }
  if (uName.includes('PUMA')) {
    return { facadeType: 'sports-industrial', fasciaH: 1.32, materialStyle: 'puma-black-red', fontFamily: FONTS.geometric, weight: '800', italic: false, tracking: 8, displayTitle: 'PUMA', brandKey: 'puma', isLight: false };
  }
  if (uName.includes('OUTSIDE')) {
    return { facadeType: 'sports-industrial', fasciaH: 1.32, materialStyle: 'outside-birch-plywood', fontFamily: FONTS.geometric, weight: '600', italic: false, tracking: 6, displayTitle: 'outside', brandKey: 'outside', isLight: true };
  }
  if (uName.includes('NIKE')) {
    return { facadeType: 'sports-industrial', fasciaH: 1.30, materialStyle: 'obsidian-stone', fontFamily: FONTS.condensed, weight: '700', italic: true, tracking: 6, displayTitle: 'NIKE', brandKey: 'nike', isLight: false };
  }
  if (uName.includes('ADIDAS')) {
    return { facadeType: 'sports-industrial', fasciaH: 1.34, materialStyle: 'adidas-frosted-cyan', fontFamily: FONTS.geometric, weight: '700', italic: false, tracking: 4, displayTitle: 'adidas', brandKey: 'adidas', isLight: true };
  }
  if (uName.includes('MINISO')) {
    return { facadeType: 'open-market', fasciaH: 1.32, materialStyle: 'miniso-coral-charcoal', fontFamily: FONTS.geometric, weight: '700', italic: false, tracking: 10, displayTitle: 'MINISO', brandKey: 'miniso', isLight: false };
  }
  if (uName.includes('NEXT GEN') || uName.includes('NEXTGEN')) {
    return { facadeType: 'entertainment-marquee', fasciaH: 1.48, materialStyle: 'nextgen-white-rainbow', fontFamily: FONTS.geometric, weight: '800', italic: false, tracking: 6, displayTitle: 'NEXT GEN', brandKey: 'nextgen', isLight: true };
  }
  if (uName.includes('ROLLERWA')) {
    return { facadeType: 'entertainment-marquee', fasciaH: 1.48, materialStyle: 'rollerwa-neon-navy', fontFamily: FONTS.classicSerif, weight: '700', italic: true, tracking: 4, displayTitle: 'RollerWa', brandKey: 'rollerwa', isLight: false };
  }
  if (uName.includes('GAME ON')) {
    return { facadeType: 'entertainment-marquee', fasciaH: 1.48, materialStyle: 'gameon-steel-grid', fontFamily: FONTS.condensed, weight: '800', italic: false, tracking: 8, displayTitle: 'GAMEON', brandKey: 'game-on', isLight: false };
  }
  if (uName.includes('BHC')) {
    return { facadeType: 'modern-bistro', fasciaH: 1.38, materialStyle: 'bhc-yellow-mosaic', fontFamily: FONTS.geometric, weight: '800', italic: false, tracking: 4, displayTitle: 'bhc CHICKEN', brandKey: 'bhc', isLight: true };
  }
  if (uName.includes('MODU')) {
    return { facadeType: 'korean-hanok', fasciaH: 1.38, materialStyle: 'modu-hanok-cream', fontFamily: FONTS.classicSerif, weight: '700', italic: false, tracking: 8, displayTitle: 'MODU 모두', brandKey: 'modu', isLight: true };
  }
  if (uName.includes('TEH TARIK')) {
    return { facadeType: 'modern-bistro', fasciaH: 1.36, materialStyle: 'emerald-gold-heritage', fontFamily: FONTS.classicSerif, weight: '700', italic: false, tracking: 6, displayTitle: 'TEH TARIK CLUB', brandKey: 'teh-tarik', isLight: false };
  }
  if (uName.includes('WINDLAB')) {
    return { facadeType: 'entertainment-marquee', fasciaH: 1.44, materialStyle: 'windlab-perforated-silver', fontFamily: FONTS.geometric, weight: '800', italic: false, tracking: 12, displayTitle: 'WINDLAB', brandKey: 'windlab', isLight: true };
  }
  if (uName.includes('PJPAC')) {
    return { facadeType: 'entertainment-marquee', fasciaH: 1.54, materialStyle: 'pjpac-canary-yellow', fontFamily: FONTS.geometric, weight: '800', italic: false, tracking: 14, displayTitle: 'PJPAC', brandKey: 'pjpac', isLight: true };
  }
  if (uName.includes('WANGSA BOWL')) {
    return { facadeType: 'entertainment-marquee', fasciaH: 1.48, materialStyle: 'wangsa-white-diecut', fontFamily: FONTS.condensed, weight: '800', italic: false, tracking: 6, displayTitle: 'Wangsa BOWL', brandKey: 'wangsa-bowl', isLight: true };
  }
  if (uName.includes('TOY CATCHER')) {
    return { facadeType: 'entertainment-marquee', fasciaH: 1.44, materialStyle: 'toycatcher-white-diag', fontFamily: FONTS.geometric, weight: '900', italic: false, tracking: 4, displayTitle: 'TOY CATCHERS', brandKey: 'toy-catcher', isLight: true };
  }
  if (uName.includes('CAMP5')) {
    return { facadeType: 'sports-industrial', fasciaH: 1.46, materialStyle: 'camp5-concrete-glass', fontFamily: FONTS.geometric, weight: '700', italic: false, tracking: 6, displayTitle: 'camp 5', brandKey: 'camp5', isLight: true };
  }
  if (uName.includes('DIVA KARAOKE')) {
    return { facadeType: 'luxury-fashion', fasciaH: 1.44, materialStyle: 'diva-neoclassical', fontFamily: FONTS.classicSerif, weight: '700', italic: true, tracking: 8, displayTitle: 'Diva KARAOKE', brandKey: 'diva-karaoke', isLight: true };
  }
  if (uName.includes('CROSS FIRE')) {
    return { facadeType: 'entertainment-marquee', fasciaH: 1.48, materialStyle: 'crossfire-cobalt-steel', fontFamily: FONTS.condensed, weight: '900', italic: false, tracking: 10, displayTitle: 'CROSS FIRE', brandKey: 'cross-fire', isLight: false };
  }
  if (uName.includes('CELLINI')) {
    return { facadeType: 'minimalist-tech', fasciaH: 1.38, materialStyle: 'cellini-charcoal-blue', fontFamily: FONTS.classicSerif, weight: '700', italic: false, tracking: 14, displayTitle: 'CELLINI', brandKey: 'cellini', isLight: false };
  }
  if (uName.includes('CELEBRITY FITNESS') || st === 'gym') {
    return {
      facadeType: 'minimalist-tech',
      fasciaH: 1.38,
      materialStyle: 'celebrity-fitness',
      fontFamily: FONTS.geometric,
      weight: '800',
      italic: false,
      tracking: 8,
      displayTitle: uName.includes('SPIN') ? 'CELEBRITY FITNESS SPIN & YOGA' : 'CELEBRITY FITNESS',
      brandKey: 'celebrity-fitness',
      isLight: false
    };
  }
  if (uName.includes('BRANDS OUTLET')) {
    return { facadeType: 'luxury-fashion', fasciaH: 1.28, materialStyle: 'brands-outlet-orange', fontFamily: FONTS.geometric, weight: '800', italic: false, tracking: 10, displayTitle: 'BRANDS OUTLET', brandKey: 'brands-outlet', isLight: false };
  }
  if (uName.includes('POPULAR BOOKSTORE') || uName.startsWith('POPULAR')) {
    return { facadeType: 'open-market', fasciaH: 1.34, materialStyle: 'popular-crimson', fontFamily: FONTS.geometric, weight: '800', italic: false, tracking: 10, displayTitle: 'POPULAR', brandKey: 'popular', isLight: false };
  }
  if (uName.includes('DECATHLON')) {
    return { facadeType: 'sports-industrial', fasciaH: 1.46, materialStyle: 'decathlon-indigo', fontFamily: FONTS.geometric, weight: '800', italic: false, tracking: 10, displayTitle: 'DECATHLON', brandKey: 'decathlon', isLight: false };
  }
  if (uName.includes('AEON')) {
    return { facadeType: 'open-market', fasciaH: 1.44, materialStyle: 'pure-white-magenta', fontFamily: FONTS.geometric, weight: '800', italic: false, tracking: 16, displayTitle: 'ÆON', brandKey: 'aeon', isLight: true };
  }
  if (uName.includes('DEGEM')) {
    return { facadeType: 'luxury-fashion', fasciaH: 1.20, materialStyle: 'degem-deep-navy', fontFamily: FONTS.classicSerif, weight: '700', italic: false, tracking: 16, displayTitle: 'DeGem', brandKey: 'degem', isLight: false };
  }
  if (uName === 'H&M' || uName.startsWith('H&M ')) {
    return { facadeType: 'luxury-fashion', fasciaH: 1.24, materialStyle: 'hm-light-stone', fontFamily: FONTS.classicSerif, weight: '800', italic: true, tracking: 6, displayTitle: 'H&M', brandKey: 'hm', isLight: true };
  }
  if (uName.includes('STEVE MADDEN')) {
    return { facadeType: 'luxury-fashion', fasciaH: 1.20, materialStyle: 'obsidian-stone', fontFamily: FONTS.geometric, weight: '700', italic: false, tracking: 12, displayTitle: 'STEVE MADDEN', brandKey: 'luxury-dark', isLight: false };
  }
  if (uName.includes('CALVIN KLEIN')) {
    return { facadeType: 'luxury-fashion', fasciaH: 1.20, materialStyle: 'ck-greige-taupe', fontFamily: FONTS.geometric, weight: '500', italic: false, tracking: 12, displayTitle: 'Calvin Klein', brandKey: 'calvin-klein', isLight: false };
  }
  if (uName.includes('LACOSTE')) {
    return { facadeType: 'luxury-fashion', fasciaH: 1.20, materialStyle: 'obsidian-stone', fontFamily: FONTS.geometric, weight: '700', italic: false, tracking: 14, displayTitle: 'LACOSTE', brandKey: 'lacoste', isLight: false };
  }
  if (uName.includes('OCCITANE')) {
    return { facadeType: 'luxury-fashion', fasciaH: 1.24, materialStyle: 'loccitane-provence-yellow', fontFamily: FONTS.classicSerif, weight: '700', italic: false, tracking: 10, displayTitle: "L'OCCITANE EN PROVENCE", brandKey: 'loccitane', isLight: true };
  }
  if (uName.includes('LANCÔME') || uName.includes('LANCOME')) {
    return { facadeType: 'luxury-fashion', fasciaH: 1.20, materialStyle: 'obsidian-stone', fontFamily: FONTS.classicSerif, weight: '600', italic: false, tracking: 18, displayTitle: 'LANCÔME', brandKey: 'lancome', isLight: false };
  }
  if (uName.includes('YSL')) {
    return { facadeType: 'luxury-fashion', fasciaH: 1.20, materialStyle: 'obsidian-stone', fontFamily: FONTS.didone, weight: '600', italic: false, tracking: 14, displayTitle: 'YVES SAINT LAURENT', brandKey: 'ysl', isLight: false };
  }
  if (uName.includes('MARKS & SPENCER')) {
    return { facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'ms-pure-white', fontFamily: FONTS.geometric, weight: '700', italic: false, tracking: 12, displayTitle: 'MARKS & SPENCER', brandKey: 'ms', isLight: true };
  }
  if (uName.includes('MADAM KWAN')) {
    return { facadeType: 'modern-bistro', fasciaH: 1.32, materialStyle: 'madam-kwans-cream', fontFamily: FONTS.classicSerif, weight: '700', italic: true, tracking: 6, displayTitle: "Madam Kwan's", brandKey: 'madam-kwans', isLight: true };
  }
  if (uName.includes('DENZA')) {
    return { facadeType: 'minimalist-tech', fasciaH: 1.26, materialStyle: 'obsidian-stone', fontFamily: FONTS.geometric, weight: '700', italic: false, tracking: 14, displayTitle: 'DENZA BY BYD', brandKey: 'denza', isLight: false, interiorKey: 'int-tech' };
  }
  if (uName.includes('FRED PERRY')) {
    return { facadeType: 'luxury-fashion', fasciaH: 1.24, materialStyle: 'custom-brand', bg: '#14241c', bg2: '#0c1712', fg: '#fde68a', accent: '#d4af37', fontFamily: FONTS.classicSerif, weight: '700', italic: false, tracking: 14, displayTitle: 'FRED PERRY', subTag: 'BRITISH HERITAGE • LAUREL WREATH', emblem: 'crown', brandKey: 'fred-perry', isLight: false, interiorKey: 'int-apparel-dark' };
  }
  if (uName.includes('TGV')) {
    return { facadeType: 'entertainment-marquee', fasciaH: 1.54, materialStyle: 'tgv-corrugated-imax', fontFamily: FONTS.geometric, weight: '800', italic: false, tracking: 8, displayTitle: 'TGV CINEMAS', brandKey: 'tgv', isLight: true };
  }
  if (uName.includes('MAYBANK')) {
    return { facadeType: 'minimalist-tech', fasciaH: 1.24, materialStyle: 'maybank-yellow', fontFamily: FONTS.geometric, weight: '800', italic: false, tracking: 8, displayTitle: 'Maybank', brandKey: 'maybank', isLight: true };
  }
  if (uName.includes('LULULEMON')) {
    return { facadeType: 'luxury-fashion', fasciaH: 1.24, materialStyle: 'lululemon-charcoal-omega', bg: '#1c1d22', bg2: '#101115', fg: '#ffffff', accent: '#e11d48', fontFamily: FONTS.geometric, weight: '700', italic: false, tracking: 10, displayTitle: 'lululemon', subTag: 'TECHNICAL YOGA & ATHLETIC APPAREL', emblem: 'wave', brandKey: 'lululemon', isLight: false, interiorKey: 'int-apparel-dark' };
  }
  if (uName.includes('ZARA')) {
    return { facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'zara-champagne-taupe', fontFamily: FONTS.didone, weight: '700', italic: false, tracking: 6, displayTitle: 'ZARA', brandKey: 'zara', isLight: false };
  }
  if (uName.includes('CHANEL')) {
    return { facadeType: 'luxury-fashion', fasciaH: 1.18, materialStyle: 'obsidian-stone', fontFamily: FONTS.geometric, weight: '700', italic: false, tracking: 22, displayTitle: 'CHANEL', brandKey: 'chanel', isLight: false, interiorKey: 'int-chanel' };
  }
  if (uName.includes('COACH')) {
    return { facadeType: 'luxury-fashion', fasciaH: 1.22, materialStyle: 'coach-charcoal-amber', fontFamily: FONTS.classicSerif, weight: '700', italic: false, tracking: 16, displayTitle: 'COACH', brandKey: 'coach', isLight: false };
  }
  if (uName.includes('DIOR')) {
    return { facadeType: 'luxury-fashion', fasciaH: 1.16, materialStyle: 'ivory-limestone', fontFamily: FONTS.didone, weight: '600', italic: false, tracking: 14, displayTitle: 'DIOR', brandKey: 'dior', isLight: true };
  }
  if (uName.includes('MUJI')) {
    return { facadeType: 'minimalist-tech', fasciaH: 1.24, materialStyle: 'muji-burgundy', fontFamily: FONTS.geometric, weight: '700', italic: false, tracking: 8, displayTitle: 'MUJI 無印良品', brandKey: 'muji', isLight: false };
  }
  if (uName.includes('GSC')) {
    return { facadeType: 'entertainment-marquee', fasciaH: 1.54, materialStyle: 'gsc-honey-oak', fontFamily: FONTS.geometric, weight: '900', italic: false, tracking: 8, displayTitle: 'GSC', brandKey: 'gsc', isLight: true };
  }
  if (uName.includes('TGV')) {
    return { facadeType: 'entertainment-marquee', fasciaH: 1.54, materialStyle: 'tgv-corrugated-imax', fontFamily: FONTS.geometric, weight: '800', italic: false, tracking: 8, displayTitle: 'TGV CINEMAS', brandKey: 'tgv', isLight: true };
  }
  if (uName.includes('POP MART')) {
    return { facadeType: 'entertainment-marquee', fasciaH: 1.44, materialStyle: 'popmart-lime-crown', fontFamily: FONTS.condensed, weight: '800', italic: false, tracking: 6, displayTitle: 'POP MART', brandKey: 'pop-mart', isLight: true };
  }
  if (uName.includes('MACHINES')) {
    return { facadeType: 'minimalist-tech', fasciaH: 1.22, materialStyle: 'machines-apple-black', fontFamily: FONTS.geometric, weight: '500', italic: false, tracking: 4, displayTitle: 'machines', brandKey: 'machines', isLight: false };
  }
  if (uName.includes('DYSON')) {
    return { facadeType: 'minimalist-tech', fasciaH: 1.22, materialStyle: 'obsidian-stone', fontFamily: FONTS.geometric, weight: '600', italic: false, tracking: 6, displayTitle: 'dyson', brandKey: 'dyson', isLight: false };
  }
  if (uName.includes('CHÂTERAISÉ') || uName.includes('CHATERAISE')) {
    return { facadeType: 'cafe-patisserie', fasciaH: 1.26, materialStyle: 'warm-cream-plaster', fontFamily: FONTS.classicSerif, weight: '600', italic: true, tracking: 4, displayTitle: 'Châteraisé', brandKey: 'chateraise', isLight: true };
  }

  // Match against 100%-coverage STORE_BRAND_STYLES registry (every real 1U tenant across LG..5F!)
  for (const rule of STORE_BRAND_STYLES) {
    if (rule.match.test(uName)) {
      return {
        facadeType: rule.facadeType,
        fasciaH: rule.fasciaH || 1.26,
        materialStyle: rule.materialStyle || 'custom-brand',
        fontFamily: FONTS[rule.font] || FONTS.geometric,
        weight: rule.weight || '700',
        italic: Boolean(rule.italic),
        tracking: rule.tracking ?? 8,
        displayTitle: rule.title || cleanTitle,
        subTag: rule.subTag || '',
        brandKey: rule.brandKey,
        emblem: rule.emblem || 'geo-bar',
        bg: rule.bg || store.brandBg || '#18181b',
        bg2: rule.bg2 || rule.bg || store.brandBg || '#0f1014',
        fg: rule.fg || store.brandFg || '#ffffff',
        accent: rule.accent || store.accent || '#d4af37',
        isLight: Boolean(rule.isLight),
        interiorKey: rule.interiorKey || ''
      };
    }
  }

  // Dynamic fallback using store's own authentic brand palette (zero unthemed defaults!)
  const isLightCustom = isHexLight(store.brandBg || '#18181b');
  return {
    facadeType: st === 'dining' || st === 'korean' ? 'modern-bistro' : st === 'tech' || st === 'furniture' ? 'minimalist-tech' : st === 'sports' ? 'sports-industrial' : 'luxury-fashion',
    fasciaH: 1.26,
    materialStyle: 'custom-brand',
    fontFamily: isLightCustom ? FONTS.didone : FONTS.geometric,
    weight: '700',
    italic: false,
    tracking: 10,
    displayTitle: cleanTitle,
    subTag: '',
    brandKey: `custom-${(store.lot || '1u').toLowerCase()}`,
    emblem: 'geo-bar',
    bg: store.brandBg || '#18181b',
    bg2: store.brandBg || '#111318',
    fg: store.brandFg || (isLightCustom ? '#181512' : '#ffffff'),
    accent: store.accent || '#d4af37',
    isLight: isLightCustom,
    interiorKey: st === 'fashion' ? (isLightCustom ? 'int-apparel-light' : 'int-apparel-dark') : ''
  };
}

/**
 * 100% REAL 1 UTAMA SHOPPING CENTRE AUTHENTIC BRAND LOGOTYPE & ARCHITECTURAL FASCIA RENDERER
 * Direct-into-atlas painter `paintStorefrontFascia(ctx, store, targetW, targetH, opts)` eliminates
 * 670 transient canvases & 734 MB of discarded CPU raster churn + eliminates the `fasciaCache` disposed-texture leak!
 */
const NOOP_EMISSIVE_CTX = new Proxy(
  {
    fillStyle: '#000',
    strokeStyle: '#000',
    lineWidth: 1,
    font: '16px sans-serif',
    textAlign: 'left',
    textBaseline: 'alphabetic',
    lineJoin: 'miter',
    lineCap: 'butt',
    globalAlpha: 1,
    shadowColor: 'transparent',
    shadowBlur: 0,
    shadowOffsetX: 0,
    shadowOffsetY: 0,
    measureText: (s) => ({ width: String(s ?? '').length * 8 }),
    createLinearGradient: () => ({ addColorStop() {} }),
    createRadialGradient: () => ({ addColorStop() {} })
  },
  {
    get(target, prop) {
      if (prop in target) return target[prop];
      return () => {};
    }
  }
);

export function paintStorefrontFascia(ctx, store, targetW = 512, targetH = 128, { ctxE = null, fasciaHeight = 1.48 } = {}) {
  const prof = getStoreBrandProfile(store);
  const realAspect = Math.max(3.2, (store.width || 16) / fasciaHeight);
  const h = 192;
  const w = Math.min(2048, Math.max(768, Math.round((h * realAspect) / 64) * 64));
  const texAspect = w / h;
  const corrX = texAspect / realAspect;

  const em = ctxE || NOOP_EMISSIVE_CTX;
  ctx.save();
  ctx.scale(targetW / w, targetH / h);
  if (ctxE) {
    ctxE.save();
    ctxE.scale(targetW / w, targetH / h);
    ctxE.fillStyle = '#000000';
    ctxE.fillRect(0, 0, w, h);
  }

  const fidelityFascia = getFidelityFasciaPainter(store, prof);
  if (fidelityFascia && !BLOCKED_DUAL_BRAND_FIDELITY_KEYS.has(fidelityFascia.key)) {
    try {
      if (fidelityFascia.painter(ctx, w, h, store, prof, ctxE || null, corrX) === true) {
        ctx.restore();
        if (ctxE) ctxE.restore();
        return prof;
      }
    } catch (err) {
      console.warn(`[Fidelity:graphics] Fascia painter "${fidelityFascia.key}" failed:`, err);
    }
    ctx.clearRect(0, 0, w, h);
    if (ctxE) {
      ctxE.fillStyle = '#000000';
      ctxE.fillRect(0, 0, w, h);
    }
  }

  return _paintProceduralFasciaBody(ctx, em, w, h, store, prof, corrX, Boolean(ctxE));
}

function _paintProceduralFasciaBody(ctx, ctxE, w, h, store, prof, corrX, hasRealEmissive) {
  let fgCol = '#f8fafc';
  let emissiveTextCol = '#ffffff';
  let drawEmissive = true;

  // 1. REAL ARCHITECTURAL FACADE MATERIAL FINISH PER BRAND
  switch (prof.materialStyle) {
    case 'tgv-corrugated-imax': {
      // Photo-matched 3F EZ101 TGV Maybank IMAX: Vertical corrugated pale-grey industrial steel cladding (#c8ccd2)!
      ctx.fillStyle = '#c8ccd2';
      ctx.fillRect(0, 0, w, h);
      for (let rx = 0; rx < w; rx += 14) {
        ctx.fillStyle = 'rgba(255,255,255,0.42)';
        ctx.fillRect(rx, 0, 5, h);
        ctx.fillStyle = 'rgba(71,85,105,0.28)';
        ctx.fillRect(rx + 6, 0, 5, h);
      }
      ctx.fillStyle = '#0ea5e9';
      ctx.fillRect(0, h - 7, w, 7);
      ctxE.fillStyle = '#38bdf8';
      ctxE.fillRect(0, h - 7, w, 7);
      fgCol = '#0f172a';
      emissiveTextCol = '#38bdf8';
      break;
    }
    case 'gsc-honey-oak': {
      // Photo-matched 4F EZ403 GSC Cinemas: Towering warm honey-oak vertical timber slat wall (#c5a87e) + subtle warm cove!
      ctx.fillStyle = '#c5a87e';
      ctx.fillRect(0, 0, w, h);
      for (let rx = 0; rx < w; rx += 16) {
        const tone = rx % 32 === 0 ? '#b79668' : '#d0b58d';
        ctx.fillStyle = tone;
        ctx.fillRect(rx, 0, 11, h);
        ctx.fillStyle = '#5c4529';
        ctx.fillRect(rx + 11, 0, 5, h);
      }
      ctx.fillStyle = '#facc15';
      ctx.fillRect(0, h - 6, w, 6);
      ctxE.fillStyle = '#fde047';
      ctxE.fillRect(0, h - 6, w, 6);
      fgCol = '#141414';
      emissiveTextCol = '#fef08a';
      break;
    }
    case 'wangsa-white-diecut': {
      // Photo-matched 4F EZ401 Wangsa Bowl: Bright crisp white sculpted fascia (#f8fafc) w/ fiery orange-gold bottom edge!
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, w, h);
      ctxE.fillStyle = 'rgba(255,255,255,0.42)';
      ctxE.fillRect(0, 0, w, h);
      ctx.fillStyle = '#f97316';
      ctx.fillRect(0, h - 8, w, 8);
      fgCol = '#dc2626';
      emissiveTextCol = '#fb923c';
      break;
    }
    case 'toycatcher-white-diag': {
      // Photo-matched 4F EZ402 Toy Catchers: Crisp pure white fascia crisscrossed with diagonal black graphic lines!
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, w, h);
      ctxE.fillStyle = 'rgba(255,255,255,0.48)';
      ctxE.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#18181b';
      ctx.lineWidth = 5;
      for (let d = -h; d < w + h; d += 92) {
        ctx.beginPath();
        ctx.moveTo(d, 0);
        ctx.lineTo(d + h * 0.85, h);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(d + 46, h);
        ctx.lineTo(d + 46 + h * 0.85, 0);
        ctx.stroke();
      }
      // Clean white center backing pad behind rainbow logo
      ctx.fillStyle = 'rgba(255,255,255,0.92)';
      ctx.fillRect(w * 0.24, 18, w * 0.52, h - 36);
      fgCol = '#ec4899';
      emissiveTextCol = '#f472b6';
      break;
    }
    case 'camp5-concrete-glass': {
      // Photo-matched 5F EZ501 Camp5: Architectural light-grey concrete/frosted glass band w/ lime-yellow bottom hairline!
      ctx.fillStyle = '#adb2b8';
      ctx.fillRect(0, 0, w, h);
      for (let rx = 0; rx < w; rx += 96) {
        ctx.fillStyle = rx % 192 === 0 ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.08)';
        ctx.fillRect(rx, 0, 94, h);
      }
      ctx.fillStyle = '#bef264';
      ctx.fillRect(0, h - 7, w, 7);
      ctxE.fillStyle = '#bef264';
      ctxE.fillRect(0, h - 7, w, 7);
      fgCol = '#ffffff';
      emissiveTextCol = '#ffffff';
      break;
    }
    case 'diva-neoclassical': {
      // Photo-matched 5F EZ502 Diva Karaoke: Warm neoclassical taupe-beige panel with champagne-gold wainscot borders!
      ctx.fillStyle = '#b8a690';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#e5c67a';
      ctx.lineWidth = 6;
      ctx.strokeRect(18, 16, w - 36, h - 32);
      ctx.strokeStyle = '#f5f5f4';
      ctx.lineWidth = 2;
      ctx.strokeRect(28, 24, w - 56, h - 48);
      fgCol = '#fff8e7';
      emissiveTextCol = '#fde68a';
      break;
    }
    case 'crossfire-cobalt-steel': {
      // Photo-matched 5F EZ503 Cross Fire: Brushed silver-steel panels framed in cobalt blue (#1d4ed8) + glowing cyan LED!
      const sg = ctx.createLinearGradient(0, 0, 0, h);
      sg.addColorStop(0, '#cbd5e1');
      sg.addColorStop(0.5, '#94a3b8');
      sg.addColorStop(1, '#64748b');
      ctx.fillStyle = sg;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#1d4ed8';
      ctx.lineWidth = 18;
      ctx.strokeRect(9, 9, w - 18, h - 18);
      ctx.strokeStyle = '#22d3ee';
      ctx.lineWidth = 5;
      ctx.strokeRect(20, 20, w - 40, h - 40);
      ctxE.strokeStyle = '#22d3ee';
      ctxE.lineWidth = 6;
      ctxE.strokeRect(20, 20, w - 40, h - 40);
      fgCol = '#0f172a';
      emissiveTextCol = '#fb923c';
      break;
    }
    case 'cellini-charcoal-blue': {
      ctx.fillStyle = '#181a1f';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(0, h - 5, w, 5);
      ctxE.fillStyle = '#38bdf8';
      ctxE.fillRect(0, h - 5, w, 5);
      fgCol = '#ffffff';
      emissiveTextCol = '#ffffff';
      break;
    }
    case 'celebrity-fitness': {
      // Photo-matched Celebrity Fitness (S216A & EZ216A): Sleek dark charcoal-obsidian brushed steel fascia with glowing crimson-red fitness club LED cove!
      const cfG = ctx.createLinearGradient(0, 0, 0, h);
      cfG.addColorStop(0, '#18181f');
      cfG.addColorStop(0.5, '#101016');
      cfG.addColorStop(1, '#09090d');
      ctx.fillStyle = cfG;
      ctx.fillRect(0, 0, w, h);
      for (let rx = 0; rx < w; rx += 96) {
        ctx.fillStyle = 'rgba(255,255,255,0.04)';
        ctx.fillRect(rx, 0, 2, h);
      }
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(0, h - 8, w, 8);
      ctxE.fillStyle = '#ef4444';
      ctxE.fillRect(0, h - 8, w, 8);
      fgCol = '#ffffff';
      emissiveTextCol = '#fca5a5';
      break;
    }
    case 'brands-outlet-orange': {
      // Photo-matched 1F F118 Brands Outlet (BO): Vibrant orange-red architectural fascia with crisp white logotype!
      const boG = ctx.createLinearGradient(0, 0, 0, h);
      boG.addColorStop(0, '#ea580c');
      boG.addColorStop(1, '#c2410c');
      ctx.fillStyle = boG;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(0, h - 6, w, 6);
      ctxE.fillStyle = 'rgba(254, 240, 138, 0.55)';
      ctxE.fillRect(0, h - 6, w, 6);
      fgCol = '#ffffff';
      emissiveTextCol = '#ffffff';
      break;
    }
    case 'popular-crimson': {
      // Photo-matched 2F S116 Popular Bookstore: Iconic crimson-red fascia with white POPULAR logotype!
      const popG = ctx.createLinearGradient(0, 0, 0, h);
      popG.addColorStop(0, '#dc2626');
      popG.addColorStop(1, '#991b1b');
      ctx.fillStyle = popG;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, h - 5, w, 5);
      fgCol = '#ffffff';
      emissiveTextCol = '#ffffff';
      break;
    }
    case 'decathlon-indigo': {
      // Photo-matched 1F F319 Decathlon: Deep indigo-cobalt blue (#2c2e83) architectural monolith!
      ctx.fillStyle = '#2c2e83';
      ctx.fillRect(0, 0, w, h);
      ctxE.fillStyle = 'rgba(44, 46, 131, 0.25)';
      ctxE.fillRect(0, 0, w, h);
      fgCol = '#ffffff';
      emissiveTextCol = '#ffffff';
      break;
    }
    case 'degem-deep-navy': {
      ctx.fillStyle = '#111c3a';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#d4af37';
      ctx.fillRect(0, h - 5, w, 5);
      fgCol = '#f8fafc';
      emissiveTextCol = '#fef3c7';
      break;
    }
    case 'hm-light-stone': {
      ctx.fillStyle = '#dedad2';
      ctx.fillRect(0, 0, w, h);
      fgCol = '#dc2626';
      emissiveTextCol = '#ef4444';
      break;
    }
    case 'ck-greige-taupe': {
      ctx.fillStyle = '#9e978e';
      ctx.fillRect(0, 0, w, h);
      fgCol = '#ffffff';
      emissiveTextCol = '#ffffff';
      break;
    }
    case 'loccitane-provence-yellow': {
      ctx.fillStyle = '#eab308';
      ctx.fillRect(0, 0, w, h);
      ctxE.fillStyle = 'rgba(234, 179, 8, 0.28)';
      ctxE.fillRect(0, 0, w, h);
      ctx.fillStyle = '#78350f';
      ctx.fillRect(0, h - 6, w, 6);
      fgCol = '#2c1808';
      drawEmissive = false;
      break;
    }
    case 'ms-pure-white': {
      // Photo-matched POV-27 M&S / MARKS & SPENCER: Bright cream-white corner flagship fascia!
      ctx.fillStyle = '#faf8f4';
      ctx.fillRect(0, 0, w, h);
      ctxE.fillStyle = 'rgba(250, 248, 244, 0.42)';
      ctxE.fillRect(0, 0, w, h);
      ctx.fillStyle = '#18181b';
      ctx.fillRect(0, h - 4, w, 4);
      fgCol = '#111114';
      drawEmissive = false;
      break;
    }
    case 'zara-champagne-taupe': {
      ctx.fillStyle = '#c6baa7';
      ctx.fillRect(0, 0, w, h);
      fgCol = '#ffffff';
      emissiveTextCol = '#ffffff';
      break;
    }
    case 'madam-kwans-cream': {
      ctx.fillStyle = '#f3ebdc';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#047857';
      ctx.fillRect(0, h - 6, w, 6);
      fgCol = '#047857';
      drawEmissive = false;
      break;
    }
    case 'maybank-yellow': {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#fde047');
      g.addColorStop(0.5, '#facc15');
      g.addColorStop(1, '#eab308');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      ctxE.fillStyle = 'rgba(250, 204, 21, 0.52)';
      ctxE.fillRect(0, 0, w, h);
      fgCol = '#111827';
      drawEmissive = false;
      break;
    }
    case 'mrdiy-black-yellow': {
      // Photo-matched 1 Utama S319 MR. D.I.Y.: Signature vibrant yellow fascia (#facc15) framed in charcoal-black & crimson-red trim!
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#fde047');
      bg.addColorStop(0.5, '#facc15');
      bg.addColorStop(1, '#eab308');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctxE.fillStyle = 'rgba(250, 204, 21, 0.44)';
      ctxE.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#18181b';
      ctx.lineWidth = 8;
      ctx.strokeRect(4, 4, w - 8, h - 8);
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(0, h - 8, w, 8);
      fgCol = '#dc2626';
      emissiveTextCol = '#ef4444';
      drawEmissive = false;
      break;
    }
    case 'popmart-lime-crown': {
      // Photo-matched 1 Utama S333 POP MART: Luminous backlit lime-yellow (#d4e426) surround w/ subtle crown pattern!
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#d9eb2a');
      bg.addColorStop(0.5, '#cde01f');
      bg.addColorStop(1, '#bfd218');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctxE.fillStyle = 'rgba(218, 236, 46, 0.72)';
      ctxE.fillRect(0, 0, w, h);
      // Repeating subtle lime-olive POP MART crown silhouette watermark!
      ctx.fillStyle = 'rgba(130, 150, 12, 0.22)';
      for (let cx = 42; cx < w; cx += 92) {
        for (let cy = 36; cy < h; cy += 74) {
          ctx.beginPath();
          ctx.moveTo(cx - 18, cy + 12);
          ctx.lineTo(cx - 22, cy - 8);
          ctx.lineTo(cx - 9, cy + 2);
          ctx.lineTo(cx, cy - 14);
          ctx.lineTo(cx + 9, cy + 2);
          ctx.lineTo(cx + 22, cy - 8);
          ctx.lineTo(cx + 18, cy + 12);
          ctx.closePath();
          ctx.fill();
        }
      }
      fgCol = '#ffffff';
      emissiveTextCol = '#ffffff';
      break;
    }
    case 'toptoy-pastel-claw': {
      // Photo-matched 1 Utama S330 TOP TOY: Pastel cyan-lavender scalloped claw-machine graphic marquee!
      const bg = ctx.createLinearGradient(0, 0, w, 0);
      bg.addColorStop(0, '#9be7f5');
      bg.addColorStop(0.35, '#c8b8f8');
      bg.addColorStop(0.68, '#f6b8d8');
      bg.addColorStop(1, '#9be7f5');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctxE.fillStyle = 'rgba(215, 235, 255, 0.62)';
      ctxE.fillRect(0, 0, w, h);
      // Playful scalloped pastel wave border along bottom
      ctx.fillStyle = '#ffffff';
      for (let sx = 0; sx <= w; sx += 44) {
        ctx.beginPath();
        ctx.arc(sx, h - 4, 22, Math.PI, 0);
        ctx.fill();
      }
      fgCol = '#ffffff';
      emissiveTextCol = '#ffffff';
      break;
    }
    case 'jaya-woodblock-silver': {
      // Photo-matched 1 Utama LG309 Jaya Grocer: Stacked multi-tone brown wood-block mosaic fascia + brushed-silver center box + thick bright-red bottom portal band!
      const woodPalette = ['#6b4226', '#8a5832', '#52311a', '#9e6b3f', '#784c2b', '#442815'];
      const bw = 42;
      const bh = 28;
      for (let ry = 0; ry < h - 20; ry += bh) {
        const off = (Math.floor(ry / bh) % 2) * 21;
        for (let rx = -bw; rx < w + bw; rx += bw) {
          const idx = Math.abs(Math.floor(rx * 13 + ry * 7)) % woodPalette.length;
          ctx.fillStyle = woodPalette[idx];
          ctx.fillRect(rx + off + 1, ry + 1, bw - 2, bh - 2);
        }
      }
      // Protruding brushed-silver central signage plaque box
      const boxW = Math.min(w * 0.56, 680);
      const bx = (w - boxW) * 0.5;
      const sg = ctx.createLinearGradient(bx, 18, bx, h - 34);
      sg.addColorStop(0, '#eef2f6');
      sg.addColorStop(0.5, '#dce3eb');
      sg.addColorStop(1, '#c3ccd8');
      ctx.fillStyle = sg;
      ctx.fillRect(bx, 16, boxW, h - 44);
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 4;
      ctx.strokeRect(bx, 16, boxW, h - 44);
      ctxE.fillStyle = 'rgba(220, 228, 238, 0.35)';
      ctxE.fillRect(bx, 16, boxW, h - 44);
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(0, h - 22, w, 22);
      fgCol = '#146c32';
      emissiveTextCol = '#ffffff';
      break;
    }
    case 'miniso-coral-charcoal': {
      // Photo-matched 1 Utama LG308C MINISO: Two-band stepped charcoal-black top + warm coral-pink (#f2748b) backlit portal + white LED lines!
      ctx.fillStyle = '#1b1d22';
      ctx.fillRect(0, 0, w, 46);
      const bg = ctx.createLinearGradient(0, 46, 0, h);
      bg.addColorStop(0, '#f47b92');
      bg.addColorStop(0.55, '#f26c84');
      bg.addColorStop(1, '#e85b74');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 46, w, h - 46);
      ctxE.fillStyle = 'rgba(244, 128, 150, 0.65)';
      ctxE.fillRect(0, 46, w, h - 46);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 44, w, 4);
      ctx.fillRect(0, h - 8, w, 8);
      ctxE.fillStyle = '#ffffff';
      ctxE.fillRect(0, h - 8, w, 8);
      fgCol = '#ffffff';
      emissiveTextCol = '#ffffff';
      break;
    }
    case 'adidas-frosted-cyan': {
      // Photo-matched 1 Utama LG307-LG307A ADIDAS: 3D beveled off-white square-grid blocks + electric CYAN-BLUE bottom LED edge (replaces magenta!)
      ctx.fillStyle = '#f4f7fa';
      ctx.fillRect(0, 0, w, h);
      ctxE.fillStyle = 'rgba(240, 248, 255, 0.72)';
      ctxE.fillRect(0, 0, w, h - 10);
      const cell = 44;
      for (let gx = 0; gx < w; gx += cell) {
        for (let gy = 0; gy < h; gy += cell) {
          const sh = 240 + Math.floor(hash2(gx, gy) * 14);
          ctx.fillStyle = `rgb(${sh},${sh + 2},${sh + 4})`;
          ctx.fillRect(gx + 3, gy + 3, cell - 6, cell - 6);
          ctx.strokeStyle = 'rgba(148, 163, 184, 0.42)';
          ctx.lineWidth = 2;
          ctx.strokeRect(gx + 3, gy + 3, cell - 6, cell - 6);
        }
      }
      ctx.fillStyle = '#00b4ff';
      ctx.fillRect(0, h - 9, w, 9);
      ctxE.fillStyle = '#38d2ff';
      ctxE.fillRect(0, h - 9, w, 9);
      fgCol = '#0f172a';
      drawEmissive = false;
      break;
    }
    case 'food-district-subway': {
      // Photo-matched 1 Utama S346-S347 FOOD DISTRICT: Glossy white subway-tile fascia!
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, w, h);
      const tw = 56;
      const th = 28;
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.34)';
      ctx.lineWidth = 2;
      for (let ty = 0; ty < h; ty += th) {
        const off = (Math.floor(ty / th) % 2) * 28;
        for (let tx = -tw; tx < w + tw; tx += tw) {
          ctx.strokeRect(tx + off, ty, tw, th);
        }
      }
      ctxE.fillStyle = 'rgba(248, 250, 252, 0.55)';
      ctxE.fillRect(0, 0, w, h);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(0, h - 5, w, 5);
      fgCol = '#1e293b';
      drawEmissive = false;
      break;
    }
    case 'puma-black-red':
    case 'ua-black-red': {
      // Photo-matched 1 Utama S345 PUMA & S347A-S348 Under Armour: Matte dark charcoal fascia + bold glossy PUMA/UA crimson bottom portal bar!
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#181b22');
      bg.addColorStop(0.5, '#222630');
      bg.addColorStop(1, '#14171d');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctxE.fillStyle = 'rgba(32, 36, 44, 0.34)';
      ctxE.fillRect(0, 0, w, h - 16);
      ctx.fillStyle = '#dc1424';
      ctx.fillRect(0, h - 16, w, 16);
      ctxE.fillStyle = '#e01626';
      ctxE.fillRect(0, h - 16, w, 16);
      fgCol = '#ffffff';
      emissiveTextCol = '#ffffff';
      break;
    }
    case 'parkson-iceblue-chrome': {
      // Photo-matched 1 Utama G320 & S320 PARKSON ELITE: Full-width luminous backlit cool ice-blue/white frosted lightbox fascia w/ brushed steel seams & champagne bottom trim!
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#dff0fc');
      bg.addColorStop(0.5, '#f4fafe');
      bg.addColorStop(1, '#d4e8f8');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctxE.fillStyle = 'rgba(220, 240, 255, 0.56)';
      ctxE.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(100, 116, 139, 0.35)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(w * 0.22, 0); ctx.lineTo(w * 0.22, h);
      ctx.moveTo(w * 0.78, 0); ctx.lineTo(w * 0.78, h);
      ctx.stroke();
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(0, 0, w, 6);
      ctx.fillStyle = '#64748b';
      ctx.fillRect(0, h - 7, w, 7);
      fgCol = '#1e293b';
      emissiveTextCol = '#000000';
      break;
    }
    case 'cometrue-grey-oak': {
      // Photo-matched 1 Utama G315A Come True Cafe: Matte architectural cool-grey plaster framed in warm light-oak trim!
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#c8ccd0');
      bg.addColorStop(0.5, '#d4d7db');
      bg.addColorStop(1, '#bcc1c7');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#c49a6c';
      ctx.fillRect(0, 0, w, 10);
      ctx.fillRect(0, h - 10, w, 10);
      fgCol = '#2a2e33';
      drawEmissive = false;
      break;
    }
    case 'heytea-corrugated-silver': {
      // Photo-matched 1 Utama LG313 HEYTEA: Horizontally corrugated brushed silver-gray metal fascia!
      ctx.fillStyle = '#b4bcc6';
      ctx.fillRect(0, 0, w, h);
      for (let ry = 0; ry < h; ry += 12) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.24)';
        ctx.fillRect(0, ry, w, 4);
        ctx.fillStyle = 'rgba(42, 48, 56, 0.22)';
        ctx.fillRect(0, ry + 6, w, 4);
      }
      ctxE.fillStyle = 'rgba(200, 210, 220, 0.28)';
      ctxE.fillRect(0, 0, w, h);
      fgCol = '#ffffff';
      emissiveTextCol = '#ffffff';
      break;
    }
    case 'zus-cream-plaster': {
      // Photo-matched 1 Utama G601A COFFEE MEETS PASTRY BY ZUS: Smooth warm cream architectural plaster!
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#f3ece0');
      bg.addColorStop(0.5, '#f8f2e8');
      bg.addColorStop(1, '#e8dfd0');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#0f2e78';
      ctx.fillRect(0, h - 6, w, 6);
      fgCol = '#0f2e78';
      drawEmissive = false;
      break;
    }
    case 'zus-navy': {
      // Authentic 1 Utama ZUS COFFEE: Signature deep royal-navy blue (#0A2240) fascia!
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#0c274a');
      bg.addColorStop(0.5, '#0A2240');
      bg.addColorStop(1, '#071930');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctxE.fillStyle = 'rgba(10, 34, 64, 0.45)';
      ctxE.fillRect(0, 0, w, h);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(0, h - 6, w, 6);
      fgCol = '#ffffff';
      emissiveTextCol = '#ffffff';
      break;
    }
    case 'sephora-pitch-black': {
      // Photo-matched 1 Utama G139C SEPHORA: Sleek monolithic pitch-black overhead fascia (horizontal B&W stripes go on the 3D piers!)
      ctx.fillStyle = '#0a0b0e';
      ctx.fillRect(0, 0, w, h);
      fgCol = '#ffffff';
      emissiveTextCol = '#ffffff';
      break;
    }
    case 'starbucks-charcoal-stone': {
      // Photo-matched POV-28 1F Highstreet & GF STARBUCKS: Dark timber upper fascia + signature glowing perforated brass pin-light lower soffit band!
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#231d19');
      bg.addColorStop(0.72, '#1a1512');
      bg.addColorStop(1, '#3b2b1d');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      // Warm perforated brass pin-light soffit strip along bottom 26px
      ctx.fillStyle = '#5c4228';
      ctx.fillRect(0, h - 26, w, 26);
      for (let px = 14; px < w - 8; px += 22) {
        ctx.fillStyle = '#fde68a';
        ctx.beginPath();
        ctx.arc(px, h - 13, 3.2, 0, Math.PI * 2);
        ctx.fill();
        ctxE.fillStyle = '#fcd34d';
        ctxE.beginPath();
        ctxE.arc(px, h - 13, 3.0, 0, Math.PI * 2);
        ctxE.fill();
      }
      fgCol = '#ffffff';
      emissiveTextCol = '#ffffff';
      break;
    }
    case 'nandos-black-timber': {
      // Photo-matched POV-28 1F Highstreet Nando's: Matte-black upper fascia over warm backlit honey-timber slat lower soffit!
      ctx.fillStyle = '#111010';
      ctx.fillRect(0, 0, w, h - 28);
      ctx.fillStyle = '#9c6b3b';
      ctx.fillRect(0, h - 28, w, 28);
      for (let sx = 0; sx < w; sx += 16) {
        ctx.fillStyle = 'rgba(42, 24, 10, 0.35)';
        ctx.fillRect(sx, h - 28, 4, 28);
      }
      ctxE.fillStyle = 'rgba(245, 180, 96, 0.32)';
      ctxE.fillRect(0, h - 28, w, 28);
      fgCol = '#ef4444';
      emissiveTextCol = '#ef4444';
      break;
    }
    case 'res-toe-run-burgundy': {
      // Photo-matched POV-22 2F Promenade Res|Toe|Run: Crisp white KEDAI KASUT surround framing deep burgundy backlit panel!
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, w, h);
      const padX = Math.round(w * 0.08);
      ctx.fillStyle = '#881337';
      ctx.fillRect(padX, 18, w - padX * 2, h - 32);
      ctxE.fillStyle = 'rgba(136, 19, 55, 0.32)';
      ctxE.fillRect(padX, 18, w - padX * 2, h - 32);
      fgCol = '#ffffff';
      emissiveTextCol = '#ffffff';
      break;
    }
    case 'outside-birch-plywood': {
      // Photo-matched 1 Utama S343 outside: Light blonde birch/plywood timber fascia framed in matte black metal!
      const bg = ctx.createLinearGradient(0, 0, w, 0);
      bg.addColorStop(0, '#d8be98');
      bg.addColorStop(0.5, '#e4cca8');
      bg.addColorStop(1, '#d2b68e');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      for (let py = 0; py < h; py += 8) {
        ctx.fillStyle = py % 16 === 0 ? 'rgba(130, 92, 46, 0.08)' : 'rgba(255, 245, 224, 0.08)';
        ctx.fillRect(0, py, w, 3);
      }
      ctx.strokeStyle = '#181a1f';
      ctx.lineWidth = 10;
      ctx.strokeRect(5, 5, w - 10, h - 10);
      fgCol = '#ffffff';
      emissiveTextCol = '#ffffff';
      break;
    }
    case 'chanel-backlit-white': {
      // Photo-matched 1 Utama G330 CHANEL: Matte warm-ivory fascia framed in glossy black metal perimeter w/ crisp right-of-center jet-black CHANEL!
      ctx.fillStyle = '#f8f6f0';
      ctx.fillRect(0, 0, w, h);
      ctxE.fillStyle = 'rgba(248, 246, 240, 0.52)';
      ctxE.fillRect(10, 10, w - 20, h - 20);
      ctx.fillStyle = '#08080a';
      ctx.fillRect(0, 0, w, 10);
      ctx.fillRect(0, h - 10, w, 10);
      fgCol = '#08080a';
      emissiveTextCol = '#000000';
      drawEmissive = true;
      break;
    }
    case 'coach-charcoal-amber': {
      // Photo-matched POV-26 G309 COACH: Matte-black fascia + crisp sharp black geometric square lattice over warm-gold backlight (ZERO blurry orange dots!)
      ctx.fillStyle = '#141518';
      ctx.fillRect(0, 0, w, h);
      const gxStart = Math.round(w * 0.56);
      const gxW = w - gxStart - 16;
      const gyStart = 24;
      const gyH = h - 48;
      // Luminous uniform warm champagne-gold glass panel behind the black steel lattice
      const gg = ctx.createLinearGradient(gxStart, gyStart, gxStart, gyStart + gyH);
      gg.addColorStop(0, '#f8dfa0');
      gg.addColorStop(0.5, '#e8bd62');
      gg.addColorStop(1, '#d19e42');
      ctx.fillStyle = gg;
      ctx.fillRect(gxStart, gyStart, gxW, gyH);
      ctxE.fillStyle = '#e6b858';
      ctxE.fillRect(gxStart, gyStart, gxW, gyH);
      // Crisp matte-black architectural geometric lattice mullions over gold backlight
      ctx.strokeStyle = '#111215';
      ctx.lineWidth = 6;
      ctxE.strokeStyle = '#000000';
      ctxE.lineWidth = 6;
      const cell = 36;
      for (let gx = gxStart; gx <= gxStart + gxW; gx += cell) {
        ctx.beginPath(); ctx.moveTo(gx, gyStart); ctx.lineTo(gx, gyStart + gyH); ctx.stroke();
        ctxE.beginPath(); ctxE.moveTo(gx, gyStart); ctxE.lineTo(gx, gyStart + gyH); ctxE.stroke();
      }
      for (let gy = gyStart; gy <= gyStart + gyH; gy += cell) {
        ctx.beginPath(); ctx.moveTo(gxStart, gy); ctx.lineTo(gxStart + gxW, gy); ctx.stroke();
        ctxE.beginPath(); ctxE.moveTo(gxStart, gy); ctxE.lineTo(gxStart + gxW, gy); ctxE.stroke();
      }
      ctx.strokeRect(gxStart, gyStart, gxW, gyH);
      fgCol = '#ffffff';
      emissiveTextCol = '#ffffff';
      break;
    }
    case 'nextgen-white-rainbow': {
      // Photo-matched 1 Utama F602-F603 Next Gen: Crisp matte white facade + subtle bottom rainbow trim!
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, w, h);
      ctxE.fillStyle = 'rgba(255, 255, 255, 0.72)';
      ctxE.fillRect(0, 0, w, h - 14);
      const rbCols = ['#ec4899', '#ef4444', '#f97316', '#facc15', '#84cc16', '#8b5cf6'];
      const sw = w / rbCols.length;
      rbCols.forEach((col, i) => {
        ctx.fillStyle = col;
        ctx.fillRect(i * sw, h - 10, sw + 2, 10);
      });
      fgCol = '#1e1b4b';
      drawEmissive = false;
      break;
    }
    case 'rollerwa-neon-navy': {
      // Photo-matched 1 Utama F603A-F613 RollerWa: Deep matte navy-blue fascia + subtle electric-pink accent!
      const bg = ctx.createLinearGradient(0, 0, w, 0);
      bg.addColorStop(0, '#101d48');
      bg.addColorStop(0.5, '#172a66');
      bg.addColorStop(1, '#101d48');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#ff2a9d';
      ctx.fillRect(0, h - 8, w, 8);
      ctxE.fillStyle = '#ff2a9d';
      ctxE.fillRect(0, h - 8, w, 8);
      fgCol = '#ffffff';
      emissiveTextCol = '#ffffff';
      break;
    }
    case 'gameon-steel-grid': {
      // Photo-matched 1 Utama F601 GAME ON: Exposed charcoal-steel grid over textured off-white plaster!
      ctx.fillStyle = '#eae5dc';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#252932';
      ctx.lineWidth = 5;
      for (let gx = 0; gx < w; gx += 64) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }
      for (let gy = 0; gy < h; gy += 64) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }
      // Dark steel center plaque holding crisp glowing GAMEON + orange joystick O
      const pw = Math.min(w * 0.62, 720);
      ctx.fillStyle = '#1b1f27';
      ctx.fillRect((w - pw) * 0.5, 16, pw, h - 32);
      ctx.fillStyle = '#ea580c';
      ctx.fillRect(0, h - 10, w, 10);
      ctxE.fillStyle = '#ea580c';
      ctxE.fillRect(0, h - 10, w, 10);
      fgCol = '#ffffff';
      emissiveTextCol = '#ffffff';
      break;
    }
    case 'bhc-yellow-mosaic': {
      // Photo-matched 1 Utama G601 BHC CHICKEN: Golden-yellow small square mosaic-tile top fascia over dark walnut edge!
      const cell = 24;
      const yPal = ['#f4b400', '#fcc419', '#e5a300', '#ffd43b', '#eab308'];
      for (let gx = 0; gx < w; gx += cell) {
        for (let gy = 0; gy < h - 16; gy += cell) {
          ctx.fillStyle = yPal[Math.abs(Math.floor(gx * 7 + gy * 11)) % yPal.length];
          ctx.fillRect(gx + 1, gy + 1, cell - 2, cell - 2);
        }
      }
      ctx.fillStyle = '#3b2414';
      ctx.fillRect(0, h - 16, w, 16);
      fgCol = '#1b1714';
      drawEmissive = false;
      break;
    }
    case 'modu-hanok-cream': {
      // Photo-matched 1 Utama LG602 MODU: Smooth matte cream-white fascia in thin timber border!
      ctx.fillStyle = '#f8f4ea';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#78502b';
      ctx.lineWidth = 8;
      ctx.strokeRect(4, 4, w - 8, h - 8);
      fgCol = '#4a2e16';
      drawEmissive = false;
      break;
    }
    case 'windlab-perforated-silver': {
      // Photo-matched 1 Utama S601 WINDLAB: Light silver-grey perforated metal upper fascia w/ orange bottom accent!
      const bg = ctx.createLinearGradient(0, 0, w, 0);
      bg.addColorStop(0, '#cfd5de');
      bg.addColorStop(0.5, '#e2e7ee');
      bg.addColorStop(1, '#c6cdd6');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(40, 48, 58, 0.22)';
      for (let px = 12; px < w; px += 16) {
        for (let py = 12; py < h - 14; py += 16) {
          ctx.beginPath();
          ctx.arc(px, py, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.fillStyle = '#f97316';
      ctx.fillRect(0, h - 10, w, 10);
      fgCol = '#14181f';
      drawEmissive = false;
      break;
    }
    case 'pjpac-canary-yellow': {
      // Authentic 1 Utama PJPAC (S611): Sculptural bright canary-yellow/amber arched fascia!
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#fbbf24');
      bg.addColorStop(1, '#f59e0b');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      fgCol = '#ffffff';
      emissiveTextCol = '#ffffff';
      break;
    }
    case 'satin-white-emerald': {
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#f3f5f3');
      bg.addColorStop(0.5, '#fcfdfc');
      bg.addColorStop(1, '#e4eae6');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#15803d';
      ctx.fillRect(0, h - 8, w, 8);
      fgCol = '#146c32';
      emissiveTextCol = '#1ea84c';
      drawEmissive = false;
      break;
    }
    case 'pure-white-magenta': {
      ctx.fillStyle = '#f8f9fa';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#b81d77';
      ctx.fillRect(0, h - 7, w, 7);
      fgCol = '#b81d77';
      drawEmissive = false;
      break;
    }
    case 'hinoki-oak': {
      for (let x = 0; x < w; x += 18) {
        const sh = 0.88 + hash2(x, 4.1) * 0.22;
        ctx.fillStyle = `rgb(${Math.floor(196 * sh)},${Math.floor(156 * sh)},${Math.floor(108 * sh)})`;
        ctx.fillRect(x, 0, 14, h);
        ctx.fillStyle = '#4a2f1a';
        ctx.fillRect(x + 14, 0, 4, h);
      }
      ctx.fillStyle = 'rgba(20, 17, 15, 0.88)';
      ctx.fillRect(w * 0.20, 20, w * 0.60, h - 40);
      fgCol = '#ffffff';
      emissiveTextCol = '#fff8ec';
      break;
    }
    case 'sephora-stripe': {
      const stripeW = Math.max(24, Math.round(w / 28));
      for (let sx = 0; sx < w; sx += stripeW) {
        ctx.fillStyle = Math.round(sx / stripeW) % 2 === 0 ? '#f7f7f8' : '#08080a';
        ctx.fillRect(sx, 0, stripeW, h);
      }
      ctx.fillStyle = '#08080a';
      ctx.fillRect(w * 0.24, 0, w * 0.52, h);
      fgCol = '#ffffff';
      emissiveTextCol = '#ffffff';
      break;
    }
    case 'pure-white-red': {
      ctx.fillStyle = '#fafbfc';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#e11d48';
      ctx.fillRect(0, h - 7, w, 7);
      fgCol = '#e11d48';
      drawEmissive = false;
      break;
    }
    case 'emerald-gold-heritage': {
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#0f3d2e');
      bg.addColorStop(0.5, '#14533e');
      bg.addColorStop(1, '#0b2d22');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#d4af5e';
      ctx.lineWidth = 4;
      ctx.strokeRect(12, 12, w - 24, h - 24);
      fgCol = '#f8e6ba';
      emissiveTextCol = '#ffe8b0';
      break;
    }
    case 'champagne-limestone':
    case 'ivory-limestone': {
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#ede7dc');
      bg.addColorStop(0.5, '#f7f3eb');
      bg.addColorStop(1, '#e0d7c7');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      drawMarbleVeins(ctx, Math.min(w, h), '#bfb09a', 0.08, 10);
      ctx.fillStyle = '#b4944e';
      ctx.fillRect(0, h - 5, w, 5);
      fgCol = '#1c1814';
      drawEmissive = false;
      break;
    }
    case 'travertine-cream':
    case 'warm-cream-plaster': {
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#f0eae0');
      bg.addColorStop(0.55, '#f8f4ed');
      bg.addColorStop(1, '#e3dacd');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      fgCol = '#1f1914';
      drawEmissive = false;
      break;
    }
    case 'smoked-oak-brass':
    case 'walnut-terracotta': {
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#1e1713');
      bg.addColorStop(0.5, '#2b2019');
      bg.addColorStop(1, '#16110e');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      for (let x = 0; x < w; x += 22) {
        ctx.fillStyle = 'rgba(186, 132, 78, 0.12)';
        ctx.fillRect(x, 0, 7, h);
      }
      ctx.fillStyle = '#c4964c';
      ctx.fillRect(0, h - 4, w, 4);
      fgCol = '#fcf7ee';
      emissiveTextCol = '#ffecd0';
      break;
    }
    case 'crimson-lacquer': {
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#1c1214');
      bg.addColorStop(0.5, '#2a1618');
      bg.addColorStop(1, '#140c0d');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#b91c1c';
      ctx.fillRect(0, h - 6, w, 6);
      fgCol = '#ffffff';
      emissiveTextCol = '#fff6e8';
      break;
    }
    case 'raw-concrete': {
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#2a3039');
      bg.addColorStop(0.5, '#353c47');
      bg.addColorStop(1, '#22272f');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 280; i++) {
        ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.05)';
        ctx.fillRect(hash2(i, 1.3) * w, hash2(i, 4.7) * h, 18, 6);
      }
      fgCol = '#f8fafc';
      emissiveTextCol = '#f8fafc';
      break;
    }
    case 'brushed-silver': {
      const bg = ctx.createLinearGradient(0, 0, w, 0);
      bg.addColorStop(0, '#dadfe7');
      bg.addColorStop(0.5, '#eef1f5');
      bg.addColorStop(1, '#d2d8e0');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      fgCol = '#111827';
      drawEmissive = false;
      break;
    }
    case 'velvet-navy': {
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#11182b');
      bg.addColorStop(0.5, '#1a2540');
      bg.addColorStop(1, '#0d1322');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(0, h - 5, w, 5);
      fgCol = '#ffffff';
      emissiveTextCol = '#e6f4ff';
      break;
    }
    case 'nitori-teal': {
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#0f9f90');
      bg.addColorStop(0.5, '#0d9488');
      bg.addColorStop(1, '#0b7a6f');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, h - 7, w, 7);
      ctxE.fillStyle = 'rgba(13, 148, 136, 0.36)';
      ctxE.fillRect(0, 0, w, h);
      fgCol = '#ffffff';
      emissiveTextCol = '#ffffff';
      break;
    }
    case 'iora-alabaster': {
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#f7f2ea');
      bg.addColorStop(0.5, '#f2ebe0');
      bg.addColorStop(1, '#e6dccd');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#8b6a44';
      ctx.fillRect(0, h - 5, w, 5);
      fgCol = '#181512';
      drawEmissive = false;
      break;
    }
    case 'melvita-provence': {
      // Single-brand Melvita warm Provence honey-cream (#faf3e0 -> #ede1c4) + golden amber trim
      const gM = ctx.createLinearGradient(0, 0, 0, h);
      gM.addColorStop(0, '#faf3e0');
      gM.addColorStop(1, '#ede1c4');
      ctx.fillStyle = gM;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#eab308';
      ctx.fillRect(0, h - 6, w, 6);
      fgCol = '#14532d';
      drawEmissive = false;
      break;
    }
    case 'hooga-nordic': {
      // Photo-matched POV-15 F140B HOOGA: Warm horizontal dark-walnut timber cladding (#443022 -> #2b1d14) + crisp glowing white H O O G A!
      const gH = ctx.createLinearGradient(0, 0, 0, h);
      gH.addColorStop(0, '#443022');
      gH.addColorStop(0.5, '#38261a');
      gH.addColorStop(1, '#281b12');
      ctx.fillStyle = gH;
      ctx.fillRect(0, 0, w, h);
      for (let py = 0; py < h; py += 14) {
        ctx.fillStyle = py % 28 === 0 ? 'rgba(166, 122, 82, 0.14)' : 'rgba(14, 8, 4, 0.28)';
        ctx.fillRect(0, py, w, 2);
      }
      fgCol = '#ffffff';
      emissiveTextCol = '#ffffff';
      break;
    }
    case 'neals-cobalt': {
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#1a4485');
      bg.addColorStop(0.5, '#15376b');
      bg.addColorStop(1, '#0e264d');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(147, 197, 253, 0.45)';
      ctx.lineWidth = 4;
      ctx.strokeRect(10, 10, w - 20, h - 20);
      ctx.fillStyle = '#93c5fd';
      ctx.fillRect(0, h - 6, w, 6);
      fgCol = '#ffffff';
      emissiveTextCol = '#e0f2fe';
      break;
    }
    case 'giordano-slate': {
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#20293a');
      bg.addColorStop(0.5, '#18202e');
      bg.addColorStop(1, '#101520');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(0, h - 6, w, 6);
      fgCol = '#ffffff';
      emissiveTextCol = '#ffffff';
      break;
    }
    case 'aldo-black':
    case 'aldo-ivory': {
      // Photo-matched POV-27 & POV-30 ALDO: Crisp matte-black architectural fascia with bold glowing white ALDO!
      const gA = ctx.createLinearGradient(0, 0, 0, h);
      gA.addColorStop(0, '#14151a');
      gA.addColorStop(1, '#090a0d');
      ctx.fillStyle = gA;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#e4e4e7';
      ctx.fillRect(0, h - 4, w, 4);
      fgCol = '#ffffff';
      emissiveTextCol = '#ffffff';
      break;
    }
    case 'naelofar-blush': {
      // Single-brand NAELOFAR champagne-blush satin fascia + rose-gold trim
      const gN = ctx.createLinearGradient(0, 0, 0, h);
      gN.addColorStop(0, '#f8ebed');
      gN.addColorStop(1, '#ebd5d9');
      ctx.fillStyle = gN;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#c99383';
      ctx.fillRect(0, h - 6, w, 6);
      fgCol = '#5c232c';
      drawEmissive = false;
      break;
    }
    case 'samsonite-navy': {
      // Single-brand Samsonite deep midnight navy (#102a4e -> #091830) + electric sky-blue trim
      const gS = ctx.createLinearGradient(0, 0, 0, h);
      gS.addColorStop(0, '#102a4e');
      gS.addColorStop(1, '#091830');
      ctx.fillStyle = gS;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(0, h - 6, w, 6);
      fgCol = '#ffffff';
      emissiveTextCol = '#ffffff';
      break;
    }
    case 'tomaz-espresso': {
      // Single-brand TOMAZ royal espresso-black (#211c17 -> #13100d) + antique gold trim
      const gT = ctx.createLinearGradient(0, 0, 0, h);
      gT.addColorStop(0, '#211c17');
      gT.addColorStop(1, '#13100d');
      ctx.fillStyle = gT;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#d4af37';
      ctx.fillRect(0, h - 6, w, 6);
      fgCol = '#ffffff';
      emissiveTextCol = '#fde68a';
      break;
    }
    case 'mission-q-neon': {
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#161233');
      bg.addColorStop(0.5, '#0e0b22');
      bg.addColorStop(1, '#070512');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#f43f5e';
      ctx.lineWidth = 4;
      ctx.strokeRect(8, 8, w - 16, h - 16);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(0, h - 6, w, 6);
      ctxE.fillStyle = '#f43f5e';
      ctxE.fillRect(0, h - 6, w, 6);
      fgCol = '#fef08a';
      emissiveTextCol = '#fef08a';
      break;
    }
    case 'homes-harmony-linen': {
      // Photo-matched 2F S319A HOME'S HARMONY: Warm woven-linen cream-taupe backdrop with deep espresso-walnut architectural surround
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#f7f3eb');
      bg.addColorStop(0.5, '#f0e8da');
      bg.addColorStop(1, '#e3d6c3');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(122, 75, 42, 0.14)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < w; gx += 14) {
        ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
      }
      ctx.strokeStyle = '#7a4b2a';
      ctx.lineWidth = 6;
      ctx.strokeRect(8, 8, w - 16, h - 16);
      ctx.fillStyle = '#5c341a';
      ctx.fillRect(0, h - 7, w, 7);
      fgCol = '#3b2313';
      drawEmissive = false;
      break;
    }
    case 'tanyu-charcoal-orange': {
      // Photo-matched LG311 TANYU GRILLED FISH 探鱼: Industrial dark charcoal-slate metal ribs with glowing neon-orange grilled-fish accent trim
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#18181b');
      bg.addColorStop(0.5, '#121215');
      bg.addColorStop(1, '#09090b');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
      for (let rx = 0; rx < w; rx += 26) {
        ctx.fillRect(rx, 0, 4, h);
      }
      ctx.strokeStyle = '#ff5a00';
      ctx.lineWidth = 4;
      ctx.strokeRect(10, 10, w - 20, h - 20);
      ctx.fillStyle = '#ff5a00';
      ctx.fillRect(0, h - 8, w, 8);
      ctxE.fillStyle = '#ff5a00';
      ctxE.fillRect(0, h - 8, w, 8);
      fgCol = '#ffffff';
      emissiveTextCol = '#ffedd5';
      break;
    }
    case 'dintaifung-crimson-wood': {
      // Photo-matched G316 DIN TAI FUNG 鼎泰豐: Warm Taiwanese slatted cedar wood backdrop with dark espresso center plaque & crimson seal trim
      for (let x = 0; x < w; x += 20) {
        const sh = 0.86 + hash2(x, 3.7) * 0.22;
        ctx.fillStyle = `rgb(${Math.floor(168 * sh)},${Math.floor(118 * sh)},${Math.floor(72 * sh)})`;
        ctx.fillRect(x, 0, 15, h);
        ctx.fillStyle = '#241710';
        ctx.fillRect(x + 15, 0, 5, h);
      }
      ctx.fillStyle = 'rgba(26, 17, 13, 0.92)';
      ctx.fillRect(w * 0.14, 16, w * 0.72, h - 32);
      ctx.strokeStyle = '#d4af37';
      ctx.lineWidth = 3;
      ctx.strokeRect(w * 0.14, 16, w * 0.72, h - 32);
      ctx.fillStyle = '#c8102e';
      ctx.fillRect(0, h - 7, w, 7);
      ctxE.fillStyle = '#c8102e';
      ctxE.fillRect(0, h - 7, w, 7);
      fgCol = '#ffffff';
      emissiveTextCol = '#fff6e5';
      break;
    }
    case 'euyansang-imperial-crimson': {
      // Photo-matched LG117 EU YAN SANG 余仁生: Imperial heritage crimson-burgundy lacquer with double antique-gold Chinese lattice frame
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#88131d');
      bg.addColorStop(0.5, '#6e0e16');
      bg.addColorStop(1, '#4c080e');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#e5b84b';
      ctx.lineWidth = 4;
      ctx.strokeRect(10, 10, w - 20, h - 20);
      ctx.lineWidth = 2;
      ctx.strokeRect(18, 18, w - 36, h - 36);
      ctx.fillStyle = '#e5b84b';
      ctx.fillRect(0, h - 6, w, 6);
      fgCol = '#fff8eb';
      emissiveTextCol = '#fde68a';
      break;
    }
    case 'watsons-teal': {
      // Photo-matched LG210 & F220 WATSONS: Luminous signature Watsons aqua-teal (#009da5) lightbox fascia with neon-lime accent bar
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#00b0b9');
      bg.addColorStop(0.5, '#009da5');
      bg.addColorStop(1, '#007d84');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctxE.fillStyle = 'rgba(0, 176, 185, 0.42)';
      ctxE.fillRect(0, 0, w, h);
      ctx.fillStyle = '#a3e635';
      ctx.fillRect(0, h - 8, w, 8);
      ctxE.fillStyle = '#a3e635';
      ctxE.fillRect(0, h - 8, w, 8);
      fgCol = '#ffffff';
      emissiveTextCol = '#ffffff';
      break;
    }
    case 'guardian-orange': {
      // Photo-matched LG112 & F129 GUARDIAN: Vibrant Guardian health-pharmacy orange (#f36f21) backlit fascia with crisp white/navy trim
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#ff7c2e');
      bg.addColorStop(0.5, '#f36f21');
      bg.addColorStop(1, '#d9580f');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctxE.fillStyle = 'rgba(243, 111, 33, 0.42)';
      ctxE.fillRect(0, 0, w, h);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, h - 8, w, 8);
      fgCol = '#ffffff';
      emissiveTextCol = '#ffffff';
      break;
    }
    case 'owndays-monochrome': {
      // Photo-matched LG312B & G118 OWNDAYS: Architectural matte jet-black optical fascia with crisp double white hairline frame
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#141417');
      bg.addColorStop(0.5, '#0c0c0e');
      bg.addColorStop(1, '#050507');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
      ctx.lineWidth = 3;
      ctx.strokeRect(12, 12, w - 24, h - 24);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, h - 5, w, 5);
      fgCol = '#ffffff';
      emissiveTextCol = '#ffffff';
      break;
    }
    case 'pandora-blush-white': {
      // Photo-matched G109 & F305 PANDORA: Soft blush-pink & alabaster satin lacquer fascia with rose-gold bottom reveal
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#fdf6f8');
      bg.addColorStop(0.5, '#f8e8ee');
      bg.addColorStop(1, '#f0d8e1');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#d49ba7';
      ctx.lineWidth = 4;
      ctx.strokeRect(10, 10, w - 20, h - 20);
      ctx.fillStyle = '#b87b87';
      ctx.fillRect(0, h - 6, w, 6);
      fgCol = '#141214';
      drawEmissive = false;
      break;
    }
    case 'swarovski-midnight-crystal': {
      // Photo-matched G108 & G311 SWAROVSKI: Deep midnight crystal-blue & diamond-facet shimmer fascia with champagne-gold trim
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#101d38');
      bg.addColorStop(0.5, '#0a1326');
      bg.addColorStop(1, '#050a14');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.lineWidth = 1.5;
      for (let fx = -h; fx < w + h; fx += 56) {
        ctx.beginPath(); ctx.moveTo(fx, 0); ctx.lineTo(fx + h, h); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(fx + h, 0); ctx.lineTo(fx, h); ctx.stroke();
      }
      ctx.strokeStyle = '#e2c792';
      ctx.lineWidth = 3;
      ctx.strokeRect(10, 10, w - 20, h - 20);
      ctx.fillStyle = '#e2c792';
      ctx.fillRect(0, h - 6, w, 6);
      fgCol = '#ffffff';
      emissiveTextCol = '#fff8eb';
      break;
    }
    case 'rolex-emerald-gold': {
      // Photo-matched G310 ROLEX • CORTINA WATCH: Iconic fluted emerald-green wave backdrop with 18k brushed-gold bezel frame
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#006039');
      bg.addColorStop(0.5, '#004b2c');
      bg.addColorStop(1, '#00331d');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      for (let gx = 0; gx < w; gx += 18) {
        ctx.fillStyle = gx % 36 === 0 ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.08)';
        ctx.fillRect(gx, 0, 9, h);
      }
      ctx.strokeStyle = '#d4af37';
      ctx.lineWidth = 6;
      ctx.strokeRect(10, 10, w - 20, h - 20);
      ctx.fillStyle = '#d4af37';
      ctx.fillRect(0, h - 7, w, 7);
      ctxE.fillStyle = 'rgba(212, 175, 55, 0.45)';
      ctxE.fillRect(0, h - 7, w, 7);
      fgCol = '#f9e498';
      emissiveTextCol = '#fef08a';
      break;
    }
    case 'lululemon-charcoal-omega': {
      // Photo-matched G313 LULULEMON: Sleek architectural dark charcoal vertical-batten facade with crimson-red & glowing white accents
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#1f2126');
      bg.addColorStop(0.5, '#17191d');
      bg.addColorStop(1, '#101114');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      for (let bx = 0; bx < w; bx += 22) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.035)';
        ctx.fillRect(bx, 0, 3, h);
      }
      ctx.fillStyle = '#d31334';
      ctx.fillRect(0, h - 7, w, 7);
      ctxE.fillStyle = '#d31334';
      ctxE.fillRect(0, h - 7, w, 7);
      fgCol = '#ffffff';
      emissiveTextCol = '#ffffff';
      break;
    }
    case 'chagee-oriental-crimson': {
      // Photo-matched CHAGEE 霸王茶姬: Oriental crimson lacquer & warm ivory border with antique gold trim
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#961b20');
      bg.addColorStop(0.5, '#7c1318');
      bg.addColorStop(1, '#580b0f');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#f5ebd6';
      ctx.lineWidth = 4;
      ctx.strokeRect(10, 10, w - 20, h - 20);
      ctx.strokeStyle = '#d4af37';
      ctx.lineWidth = 2;
      ctx.strokeRect(18, 18, w - 36, h - 36);
      ctx.fillStyle = '#f5ebd6';
      ctx.fillRect(0, h - 7, w, 7);
      fgCol = '#f8efe0';
      emissiveTextCol = '#fff6e6';
      break;
    }
    case 'lego-yellow-red': {
      // Photo-matched 2F LEGO Certified Store: Bright LEGO yellow stud-embossed fascia with crimson bottom band
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#ffe01b');
      bg.addColorStop(0.5, '#ffd500');
      bg.addColorStop(1, '#f2c200');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctxE.fillStyle = 'rgba(255, 213, 0, 0.45)';
      ctxE.fillRect(0, 0, w, h);
      // Subtle 3D Lego stud pattern across background
      ctx.strokeStyle = 'rgba(180, 120, 0, 0.18)';
      ctx.lineWidth = 2;
      for (let sx = 28; sx < w; sx += 44) {
        for (let sy = 26; sy < h - 18; sy += 40) {
          ctx.beginPath();
          ctx.arc(sx, sy, 11, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
      ctx.fillStyle = '#e3000b';
      ctx.fillRect(0, h - 10, w, 10);
      ctxE.fillStyle = '#e3000b';
      ctxE.fillRect(0, h - 10, w, 10);
      fgCol = '#111827';
      drawEmissive = false;
      break;
    }
    case 'muji-burgundy': {
      // Photo-matched G135 MUJI 無印良品: Signature Muji burgundy (#7f0019) matte fascia with warm hinoki-oak bottom reveal
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#8a001c');
      bg.addColorStop(0.5, '#7f0019');
      bg.addColorStop(1, '#5e0012');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#c89d66';
      ctx.fillRect(0, h - 7, w, 7);
      fgCol = '#ffffff';
      emissiveTextCol = '#ffffff';
      break;
    }
    case 'daiso-magenta': {
      // Photo-matched DAISO JAPAN: Vibrant Daiso magenta-pink (#d6006e) backlit fascia with crisp white trim
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#e60077');
      bg.addColorStop(0.5, '#d6006e');
      bg.addColorStop(1, '#ad0059');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctxE.fillStyle = 'rgba(214, 0, 110, 0.42)';
      ctxE.fillRect(0, 0, w, h);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, h - 7, w, 7);
      fgCol = '#ffffff';
      emissiveTextCol = '#ffffff';
      break;
    }
    case 'samsung-obsidian-cobalt': {
      // Photo-matched SAMSUNG EXPERIENCE STORE: Sleek obsidian-black brushed aluminum fascia with glowing Galaxy cobalt-blue LED edge
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#121726');
      bg.addColorStop(0.5, '#0b0e18');
      bg.addColorStop(1, '#05070c');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.32)';
      ctx.lineWidth = 3;
      ctx.strokeRect(10, 10, w - 20, h - 20);
      ctx.fillStyle = '#1428a0';
      ctx.fillRect(0, h - 8, w, 8);
      ctxE.fillStyle = '#2563eb';
      ctxE.fillRect(0, h - 8, w, 8);
      fgCol = '#ffffff';
      emissiveTextCol = '#ffffff';
      break;
    }
    case 'machines-apple-black': {
      // Photo-matched 2F S309-S310 MACHINES: Monolithic Apple-Partner matte obsidian-black fascia with satin silver reveal
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#141416');
      bg.addColorStop(0.5, '#0b0b0d');
      bg.addColorStop(1, '#050506');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
      ctx.lineWidth = 2;
      ctx.strokeRect(10, 10, w - 20, h - 20);
      ctx.fillStyle = '#e4e4e7';
      ctx.fillRect(0, h - 5, w, 5);
      fgCol = '#ffffff';
      emissiveTextCol = '#ffffff';
      break;
    }
    case 'harvey-norman-red-blue': {
      // Photo-matched 1F/2F HARVEY NORMAN Flagship: Deep charcoal-navy architectural fascia with signature crimson & cobalt bottom bands
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#161e2e');
      bg.addColorStop(0.5, '#0f1623');
      bg.addColorStop(1, '#090d16');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#1d4ed8';
      ctx.fillRect(0, h - 12, w, 6);
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(0, h - 6, w, 6);
      ctxE.fillStyle = '#dc2626';
      ctxE.fillRect(0, h - 6, w, 6);
      fgCol = '#ffffff';
      emissiveTextCol = '#ffffff';
      break;
    }
    case 'toysrus-rainbow-blue': {
      // Photo-matched 2F TOYS "R" US: Royal Toy-Box blue fascia with bright rainbow segmented bottom marquee bar
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#0055a5');
      bg.addColorStop(0.5, '#004488');
      bg.addColorStop(1, '#003266');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      const rb = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#38bdf8', '#ec4899'];
      const segW = w / rb.length;
      rb.forEach((c, idx) => {
        ctx.fillStyle = c;
        ctx.fillRect(idx * segW, h - 9, segW + 2, 9);
        ctxE.fillStyle = c;
        ctxE.fillRect(idx * segW, h - 9, segW + 2, 9);
      });
      fgCol = '#ffffff';
      emissiveTextCol = '#ffffff';
      break;
    }
    case 'jdsports-black-yellow': {
      // Photo-matched JD SPORTS King of Trainers: Gloss pitch-black fascia with electric sports-yellow framing & bottom LED bar
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#141417');
      bg.addColorStop(0.5, '#0b0b0d');
      bg.addColorStop(1, '#040405');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 3;
      ctx.strokeRect(10, 10, w - 20, h - 20);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(0, h - 8, w, 8);
      ctxE.fillStyle = '#facc15';
      ctxE.fillRect(0, h - 8, w, 8);
      fgCol = '#ffffff';
      emissiveTextCol = '#ffffff';
      break;
    }
    case 'custom-brand': {
      const bg1 = prof.bg || store.brandBg || '#18181b';
      const bg2 = prof.bg2 || bg1;
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, bg1);
      bg.addColorStop(1, bg2);
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      // Subtle horizontal architectural reveal & glowing accent bottom lip
      ctx.strokeStyle = prof.isLight ? 'rgba(24,20,16,0.12)' : 'rgba(255,255,255,0.12)';
      ctx.lineWidth = 3;
      ctx.strokeRect(8, 8, w - 16, h - 16);
      const acc = prof.accent || store.accent || '#d4af37';
      ctx.fillStyle = acc;
      ctx.fillRect(0, h - 6, w, 6);
      if (!prof.isLight) {
        ctxE.fillStyle = acc;
        ctxE.fillRect(0, h - 6, w, 6);
      }
      fgCol = prof.fg || (prof.isLight ? '#181512' : '#ffffff');
      emissiveTextCol = prof.isLight ? fgCol : '#ffffff';
      drawEmissive = !prof.isLight;
      break;
    }
    default: {
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#12151c');
      bg.addColorStop(0.5, '#1a1e28');
      bg.addColorStop(1, '#0d0f14');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      fgCol = '#ffffff';
      emissiveTextCol = '#ffffff';
      break;
    }
  }

  // Subtle architectural stone/panel cladding vertical seam lines
  if (prof.materialStyle !== 'parkson-bronze-dark') {
    const isChanel = prof.materialStyle === 'chanel-backlit-white';
    ctx.strokeStyle = isChanel ? 'rgba(8,8,10,0.09)' : prof.isLight ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.04)';
    ctx.lineWidth = 2;
    const panelStep = w / Math.max(4, Math.round((store.width || 16) / 4.2));
    for (let px = panelStep; px < w - 10; px += panelStep) {
      ctx.beginPath();
      ctx.moveTo(px, 6);
      ctx.lineTo(px, h - 8);
      ctx.stroke();
      if (isChanel) {
        ctxE.strokeStyle = 'rgba(0,0,0,0.22)';
        ctxE.lineWidth = 2;
        ctxE.beginPath();
        ctxE.moveTo(px, 7);
        ctxE.lineTo(px, h - 7);
        ctxE.stroke();
      }
    }
  }

  // Subtle authentic real-mall tiny lot plaque tucked cleanly in the bottom-right corner ONLY (NEVER a fake subtitle!)
  if (store.lot) {
    ctx.save();
    ctx.fillStyle = prof.isLight ? 'rgba(40, 34, 28, 0.45)' : 'rgba(255, 255, 255, 0.42)';
    ctx.font = '600 16px "Jost", sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(store.lot, w - 22, h - 18);
    ctx.restore();
  }

  // 2. BESPOKE 100% AUTHENTIC REAL 1 UTAMA BRAND LOGOTYPE & EMBLEM RENDERER
  const drawAuthenticBrand = (targetCtx, isEmissive) => {
    if (isEmissive && !drawEmissive) return;
    targetCtx.save();
    targetCtx.translate(w * 0.5, 0);
    targetCtx.scale(corrX, 1.0);
    const maxW = (w / corrX) * 0.84;
    targetCtx.textAlign = 'center';

    switch (prof.brandKey) {
      case 'mr-diy': {
        // Photo-matched 1 Utama S319 MR. D.I.Y.: Signature yellow fascia with red hammer crest + MR.D.I.Y. • ALWAYS LOW PRICES!
        const hx = -296;
        const hy = 92;
        // Red & charcoal tool-hammer crest medallion on left
        targetCtx.fillStyle = '#18181b';
        targetCtx.beginPath();
        targetCtx.arc(hx, hy, 40, 0, Math.PI * 2);
        targetCtx.fill();
        targetCtx.strokeStyle = '#dc2626';
        targetCtx.lineWidth = 4;
        targetCtx.stroke();
        // Vector red claw-hammer silhouette inside crest
        targetCtx.fillStyle = '#facc15';
        targetCtx.fillRect(hx - 4, hy - 8, 8, 34);
        targetCtx.fillStyle = '#ef4444';
        targetCtx.fillRect(hx - 22, hy - 22, 44, 15);
        targetCtx.lineJoin = 'round';
        targetCtx.font = '900 72px "Montserrat", "Jost", sans-serif';
        targetCtx.strokeStyle = '#18181b';
        targetCtx.lineWidth = 10;
        targetCtx.strokeText('MR.D.I.Y.', 48, 102);
        targetCtx.fillStyle = '#dc2626';
        targetCtx.fillText('MR.D.I.Y.', 48, 102);
        // Crimson bottom pill banner for ALWAYS LOW PRICES
        drawRoundRectPath(targetCtx, -180, 120, 456, 32, 16);
        targetCtx.fillStyle = '#dc2626';
        targetCtx.fill();
        targetCtx.fillStyle = '#ffffff';
        fillAutoFitText(targetCtx, 'ALWAYS LOW PRICES  •  S319', 48, 143, 420, 19, '800', '"Jost", sans-serif', 6);
        break;
      }

      case 'top-toy': {
        // Photo-matched 1 Utama S330 TOP TOY: Bold glowing pure-white rounded TOP TOY + playful sparkle stars!
        targetCtx.fillStyle = isEmissive ? '#ffffff' : 'rgba(56, 40, 120, 0.28)';
        fillAutoFitText(targetCtx, 'TOP TOY', 4, 120, maxW * 0.66, 84, '900', '"Montserrat", "Jost", sans-serif', 8);
        targetCtx.fillStyle = '#ffffff';
        fillAutoFitText(targetCtx, 'TOP TOY', 0, 116, maxW * 0.66, 84, '900', '"Montserrat", "Jost", sans-serif', 8);
        break;
      }

      case 'zus-pastry': {
        // Photo-matched 1 Utama G601A COFFEE MEETS PASTRY BY ZUS: Royal-blue typography on warm cream plaster!
        targetCtx.fillStyle = '#0f2e78';
        fillAutoFitText(targetCtx, 'COFFEE MEETS PASTRY', 0, 94, maxW * 0.72, 46, '800', '"Jost", sans-serif', 8);
        targetCtx.fillStyle = '#1e40af';
        fillAutoFitText(targetCtx, 'BY ZUS', 0, 142, maxW * 0.42, 34, '700', '"Jost", sans-serif', 12);
        break;
      }

      case 'sephora': {
        // Photo-matched 1 Utama G139C SEPHORA: Crisp minimalist glowing white S E P H O R A across pitch-black fascia!
        targetCtx.fillStyle = '#ffffff';
        fillAutoFitText(targetCtx, 'SEPHORA', 0, 118, maxW * 0.68, 72, '500', '"Jost", sans-serif', 22);
        break;
      }

      case 'miniso': {
        // Authentic 1 Utama MINISO (LG308C) All-Pink IP Flagship: Iconic crimson shopping-bag wink emblem + bold white MINISO on pink!
        const lx = -Math.min(maxW * 0.28, 175);
        targetCtx.fillStyle = '#dc2626';
        targetCtx.fillRect(lx - 38, 52, 76, 86);
        targetCtx.strokeStyle = '#dc2626';
        targetCtx.lineWidth = 6;
        targetCtx.beginPath();
        targetCtx.arc(lx, 52, 20, Math.PI, 0);
        targetCtx.stroke();
        targetCtx.strokeStyle = '#ffffff';
        targetCtx.lineWidth = 4;
        targetCtx.beginPath();
        targetCtx.arc(lx, 96, 18, 0.2, Math.PI - 0.2);
        targetCtx.stroke();
        targetCtx.fillStyle = '#ffffff';
        fillAutoFitText(targetCtx, 'MINISO', 46, 118, maxW * 0.62, 68, '700', '"Jost", sans-serif', 10);
        break;
      }

      case 'zara': {
        // Photo-matched LUXE G ZARA: Glowing crisp white editorial Playfair ZARA on champagne-taupe travertine!
        targetCtx.fillStyle = '#ffffff';
        fillAutoFitText(targetCtx, 'ZARA', 0, 126, maxW * 0.56, 92, '800', '"Playfair Display", "Georgia", serif', -3);
        break;
      }

      case 'tommy': {
        // Exact iconic TOMMY [White|Crimson Flag framed by Navy Stripes] HILFIGER!
        const flagW = 72;
        const flagH = 44;
        const fy = 74;
        // Navy top & bottom bands
        targetCtx.fillStyle = '#0c2340';
        targetCtx.fillRect(-flagW * 0.5, fy, flagW, 8);
        targetCtx.fillRect(-flagW * 0.5, fy + flagH - 8, flagW, 8);
        // White left & Crimson right center squares
        targetCtx.fillStyle = '#ffffff';
        targetCtx.fillRect(-flagW * 0.5, fy + 8, flagW * 0.5, flagH - 16);
        targetCtx.fillStyle = '#cc0c2f';
        targetCtx.fillRect(0, fy + 8, flagW * 0.5, flagH - 16);
        // Clean TOMMY on left, HILFIGER on right!
        targetCtx.fillStyle = '#0c2340';
        targetCtx.textAlign = 'right';
        fillAutoFitText(targetCtx, 'TOMMY', -flagW * 0.5 - 22, 112, maxW * 0.36, 48, '600', '"Jost", sans-serif', 12);
        targetCtx.textAlign = 'left';
        fillAutoFitText(targetCtx, 'HILFIGER', flagW * 0.5 + 22, 112, maxW * 0.42, 48, '600', '"Jost", sans-serif', 12);
        break;
      }

      case 'parkson': {
        // Photo-matched 1 Utama PARKSON Elite 百盛: Golden triple-petal P medallion + glowing white PARKSON Elite 百盛 across anchor bays!
        const bays = maxW > 1100 ? [-430, 430] : [0];
        for (const bx of bays) {
          // Golden Parkson P-leaf crest on left of each bay
          const cx = bx - 315;
          targetCtx.fillStyle = '#d4af37';
          targetCtx.beginPath();
          targetCtx.arc(cx, 96, 32, 0, Math.PI * 2);
          targetCtx.fill();
          targetCtx.fillStyle = '#0f172a';
          targetCtx.font = '900 36px "Playfair Display", serif';
          targetCtx.textAlign = 'center';
          targetCtx.textBaseline = 'middle';
          targetCtx.fillText('P', cx, 98);
          if (!isEmissive) {
            targetCtx.strokeStyle = '#0f172a';
            targetCtx.lineWidth = 6;
            targetCtx.font = '700 60px "Jost", sans-serif';
            targetCtx.strokeText('PARKSON', bx - 105, 96);
            targetCtx.font = 'italic 600 52px "Playfair Display", "Cormorant Garamond", serif';
            targetCtx.strokeText('Elite', bx + 120, 96);
            targetCtx.font = '700 54px "Noto Serif JP", serif';
            targetCtx.strokeText('百盛', bx + 242, 96);
          }
          targetCtx.fillStyle = '#ffffff';
          targetCtx.font = '700 60px "Jost", sans-serif';
          targetCtx.fillText('PARKSON', bx - 105, 96);
          targetCtx.font = 'italic 600 52px "Playfair Display", "Cormorant Garamond", serif';
          targetCtx.fillText('Elite', bx + 120, 96);
          targetCtx.font = '700 54px "Noto Serif JP", serif';
          targetCtx.fillText('百盛', bx + 242, 96);
        }
        break;
      }

      case 'come-true': {
        // Authentic 1 Utama Come True CAFE 成真咖啡 (G315A): Dark forest-charcoal concentric swirl emblem cleanly >= 54px left of COME TRUE CAFE 成真咖啡!
        const ctLabel = 'COME TRUE CAFE  成真咖啡';
        const ctFont = '"Jost", "Noto Serif JP", sans-serif';
        const ctM = fitTextMetrics(targetCtx, ctLabel, maxW - 124, 46, '700', ctFont, 3, false);
        const emblemR = 30;
        const gap = 56;
        const totalW = emblemR * 2 + gap + ctM.width;
        const lx = -totalW * 0.5 + emblemR;
        const tx = lx + emblemR + gap;
        const ink = isEmissive ? '#000000' : '#113834';

        targetCtx.strokeStyle = ink;
        targetCtx.lineWidth = 4.5;
        targetCtx.beginPath();
        targetCtx.arc(lx, 96, emblemR, 0, Math.PI * 2);
        targetCtx.stroke();
        targetCtx.lineWidth = 3;
        targetCtx.beginPath();
        targetCtx.arc(lx, 96, 20, 0.25, Math.PI * 1.85);
        targetCtx.stroke();
        targetCtx.beginPath();
        targetCtx.arc(lx, 96, 10, 0, Math.PI * 2);
        targetCtx.stroke();

        targetCtx.fillStyle = ink;
        targetCtx.textAlign = 'left';
        targetCtx.font = `700 ${ctM.size}px ${ctFont}`;
        drawTrackedText(targetCtx, ctLabel, tx, 113, ctM.tracking);
        targetCtx.textAlign = 'center';
        break;
      }

      case 'jaya-grocer': {
        // Authentic 1 Utama Jaya Grocer (LG309): Bright red italic Jaya + fresh green uppercase GROCER + shopping trolley produce icon!
        const lx = -Math.min(maxW * 0.35, 250);
        // Stylized red shopping basket/trolley icon with twin wheels & green leaf sprouts
        targetCtx.strokeStyle = '#dc2626';
        targetCtx.lineWidth = 5;
        targetCtx.beginPath();
        targetCtx.moveTo(lx - 32, 66);
        targetCtx.lineTo(lx - 20, 106);
        targetCtx.lineTo(lx + 24, 106);
        targetCtx.lineTo(lx + 34, 74);
        targetCtx.closePath();
        targetCtx.stroke();
        targetCtx.fillStyle = '#dc2626';
        targetCtx.beginPath();
        targetCtx.arc(lx - 14, 116, 5, 0, Math.PI * 2);
        targetCtx.arc(lx + 18, 116, 5, 0, Math.PI * 2);
        targetCtx.fill();
        targetCtx.fillStyle = '#16a34a';
        targetCtx.beginPath();
        targetCtx.ellipse(lx - 4, 66, 16, 8, -0.5, 0, Math.PI * 2);
        targetCtx.fill();
        targetCtx.fillStyle = '#dc2626';
        targetCtx.textAlign = 'right';
        fillAutoFitText(targetCtx, 'Jaya', -14, 110, maxW * 0.36, 74, '700', '"Cormorant Garamond", "Georgia", serif', 1, true);
        targetCtx.fillStyle = '#15803d';
        targetCtx.textAlign = 'left';
        fillAutoFitText(targetCtx, 'GROCER', 2, 110, maxW * 0.44, 60, '800', '"Jost", sans-serif', 5);
        targetCtx.textAlign = 'center';
        targetCtx.fillStyle = '#334155';
        fillAutoFitText(targetCtx, 'FRESH MARKET & ARTISAN GROCERIES  •  LG309', 32, 144, 460, 17, '800', '"Jost", sans-serif', 5);
        break;
      }

      case 'ippudo': {
        // Photo-matched 1 Utama LG352 IPPUDO: Crisp WHITE circular wave + clean white IPPUDO on matte black!
        const ipMain = 'IPPUDO';
        const mEn = fitTextMetrics(targetCtx, ipMain, maxW * 0.56, 66, '600', '"Jost", sans-serif', 14, false);
        const spiralR = 32;
        const gap1 = 44;
        const totalW = spiralR * 2 + gap1 + mEn.width;
        const lx = -totalW * 0.5 + spiralR;
        const txEn = lx + spiralR + gap1;

        targetCtx.strokeStyle = '#ffffff';
        targetCtx.lineWidth = 5.5;
        targetCtx.lineCap = 'round';
        targetCtx.beginPath();
        for (let step = 0; step <= 64; step++) {
          const t = (step / 64) * Math.PI * 4.5;
          const r = 3.0 + (step / 64) * (spiralR - 3.0);
          const sx = lx + Math.cos(t) * r;
          const sy = 96 + Math.sin(t) * r;
          if (step === 0) targetCtx.moveTo(sx, sy);
          else targetCtx.lineTo(sx, sy);
        }
        targetCtx.stroke();
        targetCtx.lineCap = 'butt';

        targetCtx.fillStyle = '#ffffff';
        targetCtx.textAlign = 'left';
        targetCtx.font = `600 ${mEn.size}px "Jost", sans-serif`;
        drawTrackedText(targetCtx, ipMain, txEn, 116, mEn.tracking);
        targetCtx.textAlign = 'center';
        break;
      }

      case 'kyochon': {
        // Authentic 1 Utama KyoChon 1991: Clean refined warm white KyoChon + champagne-gold 1991
        targetCtx.fillStyle = isEmissive ? '#ffecd0' : '#fcf8f2';
        fillAutoFitText(targetCtx, 'KyoChon', -56, 114, maxW * 0.56, 68, '600', '"Jost", sans-serif', 2);
        targetCtx.fillStyle = '#d4a656';
        fillAutoFitText(targetCtx, '1991', 168, 114, maxW * 0.24, 48, '500', '"Jost", sans-serif', 6);
        break;
      }

      case 'heytea': {
        // Authentic 1 Utama HEYTEA 喜茶 (LG313): Crisp circular emblem with unmistakable side-profile sipping boy + HEYTEA 喜茶!
        const htLabel = 'HEYTEA  喜茶';
        const htFont = '"Jost", "Noto Serif JP", sans-serif';
        const htM = fitTextMetrics(targetCtx, htLabel, maxW - 124, 54, '700', htFont, 8, false);
        const badgeR = 35;
        const gap = 46;
        const totalW = badgeR * 2 + gap + htM.width;
        const lx = -totalW * 0.5 + badgeR;
        const tx = lx + badgeR + gap;

        targetCtx.save();
        targetCtx.translate(lx, 96);
        targetCtx.strokeStyle = '#ffffff';
        targetCtx.lineWidth = 3.5;
        targetCtx.beginPath();
        targetCtx.arc(0, 0, badgeR, 0, Math.PI * 2);
        targetCtx.stroke();

        // Crisp side-profile silhouette of the sipping boy (clean hair, forehead, nose, lips, chin, neck, shoulder)
        targetCtx.fillStyle = '#ffffff';
        targetCtx.beginPath();
        targetCtx.moveTo(-22, 24);
        targetCtx.lineTo(-22, 12);
        targetCtx.quadraticCurveTo(-24, -4, -18, -15); // back of head
        targetCtx.quadraticCurveTo(-10, -25, 3, -22); // crown & swept hair top
        targetCtx.quadraticCurveTo(9, -19, 10, -14); // front hair lock / bangs
        targetCtx.lineTo(4, -13); // brow indent
        targetCtx.lineTo(5, -8); // forehead
        targetCtx.lineTo(10, -3); // nose tip
        targetCtx.lineTo(5, -1); // philtrum
        targetCtx.lineTo(7, 2); // upper lip
        targetCtx.lineTo(4, 5); // mouth sipping gap
        targetCtx.lineTo(6, 7); // lower lip
        targetCtx.lineTo(4, 12); // chin
        targetCtx.quadraticCurveTo(-2, 14, -4, 18); // jaw to throat
        targetCtx.lineTo(-4, 24); // front neck
        targetCtx.closePath();
        targetCtx.fill();

        // Tilted tea cup + hand gripping base + crisp diagonal straw entering lips!
        targetCtx.save();
        targetCtx.translate(16, 10);
        targetCtx.rotate(-0.42);
        // Tapered cup body
        targetCtx.beginPath();
        targetCtx.moveTo(-8, -9);
        targetCtx.lineTo(8, -9);
        targetCtx.lineTo(6, 11);
        targetCtx.lineTo(-6, 11);
        targetCtx.closePath();
        targetCtx.fill();
        // Cup lid rim
        targetCtx.fillRect(-9.5, -12, 19, 2.5);
        // Hand / fingers silhouette cradling cup bottom
        targetCtx.beginPath();
        targetCtx.arc(2, 10, 4.5, -0.4, Math.PI + 0.6);
        targetCtx.fill();
        targetCtx.restore();

        // Crisp straw from tilted cup lid to lips
        targetCtx.strokeStyle = '#ffffff';
        targetCtx.lineWidth = 2.4;
        targetCtx.lineCap = 'round';
        targetCtx.beginPath();
        targetCtx.moveTo(12, 1);
        targetCtx.lineTo(5, 3);
        targetCtx.stroke();
        targetCtx.restore();

        targetCtx.fillStyle = '#ffffff';
        targetCtx.textAlign = 'left';
        targetCtx.font = `700 ${htM.size}px ${htFont}`;
        drawTrackedText(targetCtx, htLabel, tx, 114, htM.tracking);
        targetCtx.textAlign = 'center';
        break;
      }

      case 'zus-coffee': {
        // Authentic 1 Utama ZUS COFFEE & PASTRY (G601A): Stylized white Zeus/coffee cup emblem + bright white ZUS COFFEE & PASTRY on deep navy!
        const zusLabel = prof.displayTitle || 'ZUS COFFEE & PASTRY';
        const zusFont = '"Jost", sans-serif';
        const zusM = fitTextMetrics(targetCtx, zusLabel, maxW - 120, 48, '700', zusFont, 5, false);
        const badgeR = 33;
        const gap = 44;
        const totalW = badgeR * 2 + gap + zusM.width;
        const lx = -totalW * 0.5 + badgeR;
        const tx = lx + badgeR + gap;

        targetCtx.save();
        targetCtx.translate(lx, 96);
        targetCtx.strokeStyle = '#ffffff';
        targetCtx.lineWidth = 3.5;
        targetCtx.beginPath();
        targetCtx.arc(0, 0, badgeR, 0, Math.PI * 2);
        targetCtx.stroke();
        // Stylized white coffee cup + Zeus lightning/crown emblem inside
        targetCtx.fillStyle = '#ffffff';
        targetCtx.beginPath();
        targetCtx.moveTo(-13, -6);
        targetCtx.lineTo(13, -6);
        targetCtx.lineTo(9, 17);
        targetCtx.lineTo(-9, 17);
        targetCtx.closePath();
        targetCtx.fill();
        // Cup lid + Zeus crown/lightning crest above cup
        targetCtx.fillRect(-15, -11, 30, 3.5);
        targetCtx.beginPath();
        targetCtx.moveTo(-9, -14);
        targetCtx.lineTo(-4, -22);
        targetCtx.lineTo(0, -16);
        targetCtx.lineTo(4, -23);
        targetCtx.lineTo(9, -14);
        targetCtx.closePath();
        targetCtx.fill();
        // Lightning bolt cutout inside cup
        targetCtx.fillStyle = '#0A2240';
        targetCtx.beginPath();
        targetCtx.moveTo(2, -3);
        targetCtx.lineTo(-4, 6);
        targetCtx.lineTo(0, 6);
        targetCtx.lineTo(-2, 14);
        targetCtx.lineTo(5, 4);
        targetCtx.lineTo(1, 4);
        targetCtx.closePath();
        targetCtx.fill();
        targetCtx.restore();

        targetCtx.fillStyle = '#ffffff';
        targetCtx.textAlign = 'left';
        targetCtx.font = `700 ${zusM.size}px ${zusFont}`;
        drawTrackedText(targetCtx, zusLabel, tx, 113, zusM.tracking);
        targetCtx.textAlign = 'center';
        break;
      }

      case 'uniqlo': {
        // Authentic 1 Utama UNIQLO: Twin crisp crimson squares (UNI/QLO & ユニ/クロ) — ZERO subtitle!
        for (const [ox, l1, l2] of [[-68, 'UNI', 'QLO'], [68, 'ユニ', 'クロ']]) {
          targetCtx.fillStyle = '#dc2626';
          targetCtx.fillRect(ox - 54, 42, 108, 108);
          targetCtx.fillStyle = '#ffffff';
          targetCtx.font = '700 35px "Jost", sans-serif';
          targetCtx.fillText(l1, ox, 87);
          targetCtx.fillText(l2, ox, 132);
        }
        break;
      }

      case 'food-district': {
        // Authentic 1 Utama FOOD DISTRICT (S346-S347): Razor-crisp F [O][O] D  DISTRICT with vibrant Bauhaus circular OO icons (ZERO missing D!)
        targetCtx.fillStyle = '#0f294a';
        targetCtx.font = '800 66px "Jost", sans-serif';
        targetCtx.fillText('F', -290, 118);
        // Vibrant Bauhaus geometric O-circle emblems cleanly between F and D!
        targetCtx.fillStyle = '#0284c7';
        targetCtx.beginPath();
        targetCtx.arc(-236, 94, 24, 0, Math.PI * 2);
        targetCtx.fill();
        targetCtx.fillStyle = '#d95d2b';
        targetCtx.beginPath();
        targetCtx.arc(-182, 94, 24, 0, Math.PI * 2);
        targetCtx.fill();
        targetCtx.fillStyle = '#0d9488';
        targetCtx.beginPath();
        targetCtx.arc(-182, 94, 10, 0, Math.PI * 2);
        targetCtx.fill();
        targetCtx.fillStyle = '#0f294a';
        targetCtx.font = '800 66px "Jost", sans-serif';
        targetCtx.fillText('D', -126, 118);
        fillAutoFitText(targetCtx, 'DISTRICT', 112, 118, maxW * 0.48, 64, '800', '"Jost", sans-serif', 9);
        break;
      }

      case 'haidilao': {
        // Photo-matched G116 HAIDILAO HOT POT 海底捞: Iconic crimson rounded-square Hi badge w/ chili-flame dot + 海底捞火锅 HAIDILAO HOT POT!
        const lx = -Math.min(maxW * 0.37, 275);
        drawRoundRectPath(targetCtx, lx - 44, 48, 88, 88, 16);
        targetCtx.fillStyle = '#dc2626';
        targetCtx.fill();
        targetCtx.strokeStyle = '#fbbf24';
        targetCtx.lineWidth = 3;
        targetCtx.stroke();
        targetCtx.fillStyle = '#ffffff';
        targetCtx.font = '900 46px "Jost", sans-serif';
        targetCtx.fillText('Hi', lx, 108);
        targetCtx.fillStyle = '#facc15';
        targetCtx.beginPath();
        targetCtx.arc(lx + 16, 68, 5, 0, Math.PI * 2);
        targetCtx.fill();
        targetCtx.fillStyle = isEmissive ? '#fff6e8' : '#ffffff';
        fillAutoFitText(targetCtx, '海底捞火锅  HAIDILAO', 52, 102, maxW * 0.72, 58, '800', '"Noto Serif JP", "Jost", sans-serif', 5);
        targetCtx.fillStyle = '#fbbf24';
        fillAutoFitText(targetCtx, 'SICHUAN HOT POT  •  G116', 52, 146, maxW * 0.64, 20, '700', '"Jost", sans-serif', 6);
        break;
      }

      case 'starbucks-reserve': {
        // Authentic STARBUCKS RESERVE: Gold ★ / — / R emblem cleanly left of STARBUCKS RESERVE (ZERO T overlap!)
        const lx = -Math.min(maxW * 0.44, 375);
        targetCtx.fillStyle = '#d4af5e';
        targetCtx.font = '700 28px "Jost", sans-serif';
        targetCtx.fillText('★', lx, 74);
        targetCtx.fillRect(lx - 20, 84, 40, 3);
        targetCtx.font = '600 40px "Jost", sans-serif';
        targetCtx.fillText('R', lx, 128);
        targetCtx.fillStyle = isEmissive ? '#ffecd0' : '#f3e5c8';
        fillAutoFitText(targetCtx, 'STARBUCKS RESERVE', 62, 112, maxW * 0.68, 48, '600', '"Jost", sans-serif', 10);
        break;
      }

      case 'starbucks-classic': {
        // Photo-matched POV-28 1F Highstreet F352A STARBUCKS: Iconic glowing emerald-green Siren disc + crisp white STARBUCKS above perforated brass pin-light soffit!
        const lx = -Math.min(maxW * 0.34, 285);
        targetCtx.fillStyle = '#00704a';
        targetCtx.beginPath();
        targetCtx.arc(lx, 88, 38, 0, Math.PI * 2);
        targetCtx.fill();
        targetCtx.strokeStyle = '#ffffff';
        targetCtx.lineWidth = 3;
        targetCtx.beginPath();
        targetCtx.arc(lx, 88, 32, 0, Math.PI * 2);
        targetCtx.stroke();
        // Stylized white crown-star & twin-tail siren motif inside disc
        targetCtx.fillStyle = '#ffffff';
        targetCtx.font = '700 18px "Jost", sans-serif';
        targetCtx.fillText('★', lx, 78);
        targetCtx.beginPath();
        targetCtx.arc(lx, 96, 12, 0, Math.PI * 2);
        targetCtx.fill();
        targetCtx.fillStyle = '#ffffff';
        fillAutoFitText(targetCtx, 'STARBUCKS', 46, 102, maxW * 0.62, 54, '800', '"Jost", sans-serif', 12);
        break;
      }

      case 'under-armour': {
        // Authentic UNDER ARMOUR interlocking top-U & bottom-inverted-A curved crest + crisp athletic wordmark!
        const uaLabel = 'UNDER ARMOUR';
        const uaFont = '"Jost", sans-serif';
        const uaM = fitTextMetrics(targetCtx, uaLabel, maxW - 124, 54, '800', uaFont, 7, false);
        const crestHalfW = 35;
        const gap = 46;
        const totalW = crestHalfW * 2 + gap + uaM.width;
        const lx = -totalW * 0.5 + crestHalfW;
        const tx = lx + crestHalfW + gap;

        targetCtx.save();
        targetCtx.translate(lx, 96);
        const bgCut = isEmissive ? '#000000' : '#262b36';

        // Helper for bottom inverted-A arch (opens downward)
        const traceBottomA = () => {
          targetCtx.beginPath();
          targetCtx.moveTo(-34, 34);
          targetCtx.bezierCurveTo(-33, 2, -18, -18, 0, -18);
          targetCtx.bezierCurveTo(18, -18, 33, 2, 34, 34);
          targetCtx.lineTo(20, 34);
          targetCtx.bezierCurveTo(19, 10, 11, -5, 0, -5);
          targetCtx.bezierCurveTo(-11, -5, -19, 10, -20, 34);
          targetCtx.closePath();
        };

        // Helper for top U arch (opens upward)
        const traceTopU = () => {
          targetCtx.beginPath();
          targetCtx.moveTo(-34, -34);
          targetCtx.bezierCurveTo(-33, -2, -18, 18, 0, 18);
          targetCtx.bezierCurveTo(18, 18, 33, -2, 34, -34);
          targetCtx.lineTo(20, -34);
          targetCtx.bezierCurveTo(19, -10, 11, 5, 0, 5);
          targetCtx.bezierCurveTo(-11, 5, -19, -10, -20, -34);
          targetCtx.closePath();
        };

        targetCtx.fillStyle = '#ffffff';
        traceBottomA();
        targetCtx.fill();

        // Crisp dark weave separation around top U before filling top U
        targetCtx.strokeStyle = bgCut;
        targetCtx.lineWidth = 4;
        targetCtx.lineJoin = 'round';
        traceTopU();
        targetCtx.stroke();

        targetCtx.fillStyle = '#ffffff';
        traceTopU();
        targetCtx.fill();
        targetCtx.restore();

        targetCtx.fillStyle = '#ffffff';
        targetCtx.textAlign = 'left';
        targetCtx.font = `800 ${uaM.size}px ${uaFont}`;
        drawTrackedText(targetCtx, uaLabel, tx, 114, uaM.tracking);
        targetCtx.textAlign = 'center';
        break;
      }

      case 'outside': {
        // Photo-matched 1 Utama S343 outside: Bold crisp white lowercase `outside` + bright YELLOW triangle dot over the `i`!
        targetCtx.fillStyle = '#ffffff';
        fillAutoFitText(targetCtx, 'outsıde', 0, 118, maxW * 0.68, 76, '700', '"Jost", sans-serif', 4);
        // Signature yellow triangle dot above the `i`
        targetCtx.fillStyle = '#facc15';
        targetCtx.beginPath();
        targetCtx.moveTo(42, 62);
        targetCtx.lineTo(54, 42);
        targetCtx.lineTo(66, 62);
        targetCtx.closePath();
        targetCtx.fill();
        break;
      }

      case 'puma': {
        // Authentic 1 Utama PUMA (S345): Bold white PUMA + clean non-self-intersecting leaping PUMA cat silhouette!
        targetCtx.fillStyle = '#ffffff';
        fillAutoFitText(targetCtx, 'PUMA', -42, 124, maxW * 0.50, 78, '800', '"Jost", sans-serif', 8);
        targetCtx.save();
        targetCtx.translate(154, 86);
        targetCtx.beginPath();
        targetCtx.moveTo(-48, 28); // hind paw tip
        targetCtx.quadraticCurveTo(-24, 14, -8, 6); // hind thigh & belly
        targetCtx.quadraticCurveTo(10, 2, 26, -6); // ribcage
        targetCtx.lineTo(44, -2); // outstretched forepaw
        targetCtx.lineTo(47, -8); // paw tip
        targetCtx.lineTo(31, -13); // wrist back to chest
        targetCtx.lineTo(42, -23); // muzzle
        targetCtx.lineTo(38, -29); // forehead
        targetCtx.lineTo(32, -32); // ear
        targetCtx.lineTo(25, -24); // nape
        targetCtx.quadraticCurveTo(4, -20, -16, -12); // arched muscular spine
        targetCtx.quadraticCurveTo(-36, -10, -54, -24); // sweeping upward tail top
        targetCtx.quadraticCurveTo(-56, -20, -52, -16); // tail tip
        targetCtx.quadraticCurveTo(-36, -4, -22, 0); // tail base
        targetCtx.quadraticCurveTo(-34, 10, -48, 28); // back of hind leg
        targetCtx.closePath();
        targetCtx.fill();
        targetCtx.restore();
        break;
      }

      case 'nike': {
        // Authentic NIKE Swoosh vector + condensed italic NIKE
        const lx = -135;
        targetCtx.fillStyle = '#ffffff';
        targetCtx.beginPath();
        targetCtx.moveTo(lx - 35, 84);
        targetCtx.quadraticCurveTo(lx - 48, 122, lx - 12, 116);
        targetCtx.lineTo(lx + 68, 78);
        targetCtx.lineTo(lx - 8, 102);
        targetCtx.quadraticCurveTo(lx - 26, 104, lx - 35, 84);
        targetCtx.closePath();
        targetCtx.fill();
        fillAutoFitText(targetCtx, 'NIKE', 64, 120, 260, 78, '700', '"Oswald", sans-serif', 6, true);
        break;
      }

      case 'adidas': {
        // Authentic 1 Utama adidas (LG307): Sharp dark 3-stripes mountain + crisp lowercase adidas on frosted white cube-block!
        const lx = -135;
        targetCtx.fillStyle = '#111827';
        for (let i = 0; i < 3; i++) {
          targetCtx.save();
          targetCtx.translate(lx - 24 + i * 24, 116);
          targetCtx.rotate(-0.50);
          targetCtx.fillRect(-7, -(26 + i * 16), 14, 26 + i * 16);
          targetCtx.restore();
        }
        fillAutoFitText(targetCtx, 'adidas', 58, 118, 280, 74, '700', '"Jost", sans-serif', 3);
        break;
      }

      case 'nextgen': {
        // Photo-matched 1 Utama F602-F603 NEXT GEN: Bold two-tone deep-navy/purple tubular NEXT GEN + gear accent + HAPPY MEMORIES FACTORY pill!
        targetCtx.fillStyle = '#312e81';
        fillAutoFitText(targetCtx, 'NEXT', -126, 98, 220, 74, '900', '"Montserrat", "Jost", sans-serif', 4);
        targetCtx.fillStyle = '#7c3aed';
        fillAutoFitText(targetCtx, 'GEN', 112, 98, 200, 74, '900', '"Montserrat", "Jost", sans-serif', 4);
        // Colorful tubular gear icon between NEXT and GEN
        targetCtx.strokeStyle = '#ec4899';
        targetCtx.lineWidth = 5;
        targetCtx.beginPath();
        targetCtx.arc(-4, 74, 16, 0, Math.PI * 2);
        targetCtx.stroke();
        // Rounded magenta/indigo pill for HAPPY MEMORIES FACTORY
        drawRoundRectPath(targetCtx, -195, 114, 390, 38, 19);
        targetCtx.fillStyle = '#4c1d95';
        targetCtx.fill();
        targetCtx.fillStyle = '#ffffff';
        fillAutoFitText(targetCtx, 'HAPPY MEMORIES FACTORY', 0, 141, 350, 20, '700', '"Jost", sans-serif', 4);
        break;
      }

      case 'rollerwa': {
        // Photo-matched 1 Utama F603A-F613 RollerWa: Crisp pure-white cursive RollerWa on deep navy!
        targetCtx.fillStyle = '#ffffff';
        fillAutoFitText(targetCtx, 'RollerWa', 0, 118, 380, 82, '700', '"Playfair Display", "Cormorant Garamond", serif', 2, true);
        break;
      }

      case 'game-on': {
        // Photo-matched 1 Utama F601 GAME ON: Bold white GAMEON with glowing orange-red joystick `O` + SPORTS HUB!
        targetCtx.fillStyle = '#ffffff';
        fillAutoFitText(targetCtx, 'GAME', -110, 102, 260, 86, '900', '"Oswald", sans-serif', 6);
        // Signature orange-red circular joystick `O`
        targetCtx.fillStyle = '#ea580c';
        targetCtx.beginPath();
        targetCtx.arc(54, 72, 34, 0, Math.PI * 2);
        targetCtx.fill();
        targetCtx.fillStyle = '#1b1f27';
        targetCtx.beginPath();
        targetCtx.arc(54, 72, 16, 0, Math.PI * 2);
        targetCtx.fill();
        targetCtx.fillStyle = '#ffffff';
        targetCtx.beginPath();
        targetCtx.arc(54, 72, 7, 0, Math.PI * 2);
        targetCtx.fill();
        fillAutoFitText(targetCtx, 'N', 124, 102, 80, 86, '900', '"Oswald", sans-serif', 4);
        targetCtx.fillStyle = '#fb923c';
        fillAutoFitText(targetCtx, 'SPORTS HUB', 0, 146, maxW * 0.50, 26, '800', '"Jost", sans-serif', 10);
        break;
      }

      case 'bhc': {
        // Photo-matched 1 Utama G601 BHC CHICKEN: Bold dark-espresso/white `bhc CHICKEN` framed on golden-yellow mosaic fascia!
        drawRoundRectPath(targetCtx, -235, 36, 470, 112, 18);
        targetCtx.fillStyle = '#241c18';
        targetCtx.fill();
        targetCtx.fillStyle = '#facc15';
        fillAutoFitText(targetCtx, 'bhc', -112, 118, 190, 84, '900', '"Montserrat", "Jost", sans-serif', 2);
        targetCtx.fillStyle = '#ffffff';
        fillAutoFitText(targetCtx, 'CHICKEN', 102, 116, 230, 56, '800', '"Jost", sans-serif', 6);
        break;
      }

      case 'modu': {
        // Photo-matched 1 Utama LG602 MODU: Refined dark-bronze MODU SAMGYETANG on smooth matte cream fascia!
        targetCtx.fillStyle = '#4a2e16';
        fillAutoFitText(targetCtx, 'MODU', 0, 92, maxW * 0.56, 72, '700', '"Cormorant Garamond", serif', 16);
        targetCtx.fillStyle = '#78502b';
        fillAutoFitText(targetCtx, 'SAMGYETANG  •  모두', 0, 136, maxW * 0.56, 24, '700', '"Jost", sans-serif', 8);
        break;
      }

      case 'windlab': {
        // Photo-matched 1 Utama S601 WINDLAB: Bold dark-charcoal WINDLAB + glowing orange turbofan ring on perforated silver!
        const lx = -196;
        targetCtx.strokeStyle = '#ea580c';
        targetCtx.lineWidth = 7;
        targetCtx.beginPath();
        targetCtx.arc(lx, 94, 30, 0, Math.PI * 2);
        targetCtx.stroke();
        targetCtx.beginPath();
        targetCtx.arc(lx, 94, 15, 0.5, Math.PI * 1.9);
        targetCtx.stroke();
        targetCtx.fillStyle = '#14181f';
        fillAutoFitText(targetCtx, 'WINDLAB', 40, 114, maxW * 0.64, 72, '800', '"Jost", sans-serif', 12);
        break;
      }

      case 'pjpac': {
        // Photo-matched 1 Utama S611 PJPAC: Giant white-faced/yellow-extruded PJPAC on golden-marigold portal arch!
        targetCtx.fillStyle = 'rgba(146, 64, 14, 0.42)';
        fillAutoFitText(targetCtx, 'PJPAC', 6, 102, maxW * 0.58, 96, '800', '"Jost", sans-serif', 16);
        targetCtx.fillStyle = '#ffffff';
        fillAutoFitText(targetCtx, 'PJPAC', 0, 96, maxW * 0.58, 96, '800', '"Jost", sans-serif', 16);
        targetCtx.fillStyle = '#78350f';
        fillAutoFitText(targetCtx, 'PETALING JAYA PERFORMING ARTS CENTRE', 0, 140, maxW * 0.72, 22, '800', '"Jost", sans-serif', 6);
        break;
      }

      case 'coach': {
        // Photo-matched 1 Utama G309 COACH: Clean bold white COACH positioned left-of-center beside amber glass blocks!
        targetCtx.fillStyle = '#ffffff';
        fillAutoFitText(targetCtx, 'COACH', -160, 110, maxW * 0.44, 74, '700', '"Cormorant Garamond", serif', 16);
        targetCtx.fillStyle = '#d4a656';
        fillAutoFitText(targetCtx, 'NEW YORK', -160, 146, maxW * 0.28, 22, '600', '"Jost", sans-serif', 10);
        break;
      }

      case 'wangsa-bowl': {
        // Photo-matched 4F EZ401 Wangsa Bowl: Red cursive "Wangsa" + bold orange-gold "BOWL" w/ flame bowling-ball O & bowling pin L!
        targetCtx.fillStyle = '#dc2626';
        fillAutoFitText(targetCtx, 'Wangsa', -185, 110, 270, 74, '800', '"Playfair Display", "Georgia", serif', 2, true);
        targetCtx.fillStyle = '#f97316';
        fillAutoFitText(targetCtx, 'B', 18, 118, 80, 84, '900', '"Oswald", sans-serif', 2);
        // Flame-ringed orange-gold bowling ball `O`
        targetCtx.fillStyle = '#ea580c';
        targetCtx.beginPath();
        targetCtx.arc(92, 88, 32, 0, Math.PI * 2);
        targetCtx.fill();
        targetCtx.fillStyle = '#18181b';
        for (const [dx, dy] of [[-8, -8], [7, -9], [0, 5]]) {
          targetCtx.beginPath();
          targetCtx.arc(92 + dx, 88 + dy, 4.5, 0, Math.PI * 2);
          targetCtx.fill();
        }
        targetCtx.fillStyle = '#f59e0b';
        fillAutoFitText(targetCtx, 'W', 166, 118, 92, 84, '900', '"Oswald", sans-serif', 2);
        // Sculpted white/red-neck bowling pin `L`
        targetCtx.fillStyle = '#dc2626';
        targetCtx.fillRect(226, 48, 22, 74);
        targetCtx.fillStyle = '#facc15';
        targetCtx.fillRect(226, 62, 22, 10);
        targetCtx.fillStyle = '#f59e0b';
        targetCtx.fillRect(226, 108, 52, 16);
        break;
      }

      case 'toy-catcher': {
        // Photo-matched 4F EZ402 TOY CATCHERS: Puffy black-outlined rainbow bubble letters!
        const letters = 'TOY CATCHERS';
        const rainbow = ['#ec4899', '#f97316', '#eab308', '#22c55e', '#06b6d4', '#3b82f6', '#a855f7'];
        targetCtx.textAlign = 'center';
        targetCtx.textBaseline = 'middle';
        targetCtx.font = '900 72px "Montserrat", "Jost", sans-serif';
        const startX = -((letters.length - 1) * 46) * 0.5;
        for (let i = 0; i < letters.length; i++) {
          const ch = letters[i];
          if (ch === ' ') continue;
          const cx = startX + i * 46;
          const cy = 98 + (i % 2 === 0 ? -4 : 4);
          if (!isEmissive) {
            targetCtx.strokeStyle = '#111827';
            targetCtx.lineWidth = 10;
            targetCtx.strokeText(ch, cx, cy);
          }
          targetCtx.fillStyle = rainbow[i % rainbow.length];
          targetCtx.fillText(ch, cx, cy);
        }
        break;
      }

      case 'camp5': {
        // Photo-matched 5F EZ501 Camp5: Crisp frosted white stencil "camp" + iconic oval around "5"!
        targetCtx.fillStyle = '#ffffff';
        fillAutoFitText(targetCtx, 'camp', -56, 116, 260, 78, '700', '"Jost", sans-serif', 6);
        targetCtx.strokeStyle = '#ffffff';
        targetCtx.lineWidth = 6;
        targetCtx.beginPath();
        targetCtx.ellipse(122, 92, 46, 54, 0, 0, Math.PI * 2);
        targetCtx.stroke();
        targetCtx.fillStyle = '#bef264';
        fillAutoFitText(targetCtx, '5', 122, 116, 70, 74, '800', '"Jost", sans-serif', 0);
        break;
      }

      case 'diva-karaoke': {
        // Photo-matched 5F EZ502 Diva Karaoke: Refined champagne-gold cursive "Diva" + "KARAOKE SIGNATURE"!
        targetCtx.fillStyle = isEmissive ? '#fde68a' : '#fffbeb';
        fillAutoFitText(targetCtx, 'Diva', -126, 112, 240, 82, '700', '"Playfair Display", serif', 4, true);
        targetCtx.fillStyle = '#f5d08a';
        fillAutoFitText(targetCtx, 'KARAOKE  •  SIGNATURE', 142, 108, 340, 32, '700', '"Jost", sans-serif', 8);
        break;
      }

      case 'cross-fire': {
        // Photo-matched 5F EZ503 CROSS FIRE: Glowing 3D orange flame icon + stacked cobalt/orange CROSS FIRE!
        const fx = -215;
        targetCtx.fillStyle = '#f97316';
        targetCtx.beginPath();
        targetCtx.moveTo(fx, 44);
        targetCtx.quadraticCurveTo(fx + 38, 78, fx + 24, 134);
        targetCtx.quadraticCurveTo(fx, 148, fx - 24, 134);
        targetCtx.quadraticCurveTo(fx - 38, 78, fx, 44);
        targetCtx.fill();
        targetCtx.fillStyle = '#fde047';
        targetCtx.beginPath();
        targetCtx.moveTo(fx, 72);
        targetCtx.quadraticCurveTo(fx + 18, 96, fx + 10, 128);
        targetCtx.quadraticCurveTo(fx, 136, fx - 10, 128);
        targetCtx.quadraticCurveTo(fx - 18, 96, fx, 72);
        targetCtx.fill();
        targetCtx.fillStyle = isEmissive ? '#38bdf8' : '#0f172a';
        fillAutoFitText(targetCtx, 'CROSS', -20, 116, 260, 76, '900', '"Oswald", sans-serif', 8);
        targetCtx.fillStyle = '#f97316';
        fillAutoFitText(targetCtx, 'FIRE', 196, 116, 200, 76, '900', '"Oswald", sans-serif', 8);
        break;
      }

      case 'cellini': {
        // Photo-matched 4F OV401 Cellini: Bright sky-blue square "CO" emblem + crisp white serif "CELLINI"!
        targetCtx.fillStyle = '#38bdf8';
        targetCtx.fillRect(-255, 50, 88, 88);
        targetCtx.fillStyle = '#ffffff';
        targetCtx.font = '800 42px "Jost", sans-serif';
        targetCtx.textAlign = 'center';
        targetCtx.textBaseline = 'middle';
        targetCtx.fillText('CO', -211, 96);
        targetCtx.fillStyle = '#ffffff';
        fillAutoFitText(targetCtx, 'CELLINI', 56, 114, 380, 72, '700', '"Cormorant Garamond", serif', 18);
        break;
      }

      case 'celebrity-fitness': {
        // Photo-matched 2F S216A & 3F EZ216A CELEBRITY FITNESS: Glowing crimson-red 5-point Star emblem + bold white CELEBRITY & fiery red FITNESS!
        const sx = -268;
        const sy = 96;
        targetCtx.save();
        targetCtx.translate(sx, sy);
        targetCtx.fillStyle = '#ef4444';
        targetCtx.beginPath();
        for (let i = 0; i < 10; i++) {
          const r = i % 2 === 0 ? 44 : 18;
          const a = -Math.PI * 0.5 + (i * Math.PI) / 5;
          if (i === 0) targetCtx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
          else targetCtx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        targetCtx.closePath();
        targetCtx.fill();
        // Inner bright white/coral star facet core
        targetCtx.fillStyle = isEmissive ? '#ffffff' : '#fecaca';
        targetCtx.beginPath();
        for (let i = 0; i < 10; i++) {
          const r = i % 2 === 0 ? 20 : 8;
          const a = -Math.PI * 0.5 + (i * Math.PI) / 5;
          if (i === 0) targetCtx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
          else targetCtx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        targetCtx.closePath();
        targetCtx.fill();
        targetCtx.restore();

        targetCtx.fillStyle = '#ffffff';
        fillAutoFitText(targetCtx, 'CELEBRITY', -42, 108, 290, 62, '800', '"Jost", sans-serif', 6);
        targetCtx.fillStyle = isEmissive ? '#f87171' : '#ef4444';
        fillAutoFitText(targetCtx, 'FITNESS', 218, 108, 230, 62, '800', '"Jost", sans-serif', 6);
        targetCtx.fillStyle = isEmissive ? '#fca5a5' : '#e2e8f0';
        fillAutoFitText(targetCtx, 'EVERYDAY IS SHOWTIME  •  MEGACLUB', 58, 148, 460, 20, '700', '"Jost", sans-serif', 6);
        break;
      }

      case 'brands-outlet': {
        targetCtx.fillStyle = '#ffffff';
        targetCtx.strokeStyle = '#ffffff';
        targetCtx.lineWidth = 5;
        targetCtx.strokeRect(-288, 52, 86, 86);
        fillAutoFitText(targetCtx, 'BO', -245, 114, 72, 54, '900', '"Jost", sans-serif', 2);
        fillAutoFitText(targetCtx, 'BRANDS OUTLET', 56, 118, 440, 68, '800', '"Jost", sans-serif', 10);
        break;
      }

      case 'popular': {
        // Photo-matched S219 POPULAR 大众书局: White square open-book ribbon P badge + bold POPULAR 大众书局!
        const px = -265;
        targetCtx.fillStyle = '#ffffff';
        targetCtx.fillRect(px - 44, 48, 88, 88);
        targetCtx.fillStyle = '#dc2626';
        fillAutoFitText(targetCtx, 'P', px, 108, 60, 58, '900', '"Playfair Display", serif', 0);
        // Open book pages vector base under the P
        targetCtx.strokeStyle = '#dc2626';
        targetCtx.lineWidth = 3.5;
        targetCtx.beginPath();
        targetCtx.moveTo(px - 28, 122);
        targetCtx.quadraticCurveTo(px - 14, 115, px, 124);
        targetCtx.quadraticCurveTo(px + 14, 115, px + 28, 122);
        targetCtx.stroke();
        targetCtx.fillStyle = '#ffffff';
        fillAutoFitText(targetCtx, 'POPULAR  大众书局', 58, 104, 480, 62, '800', '"Jost", "Noto Serif JP", sans-serif', 6);
        targetCtx.fillStyle = '#fecaca';
        fillAutoFitText(targetCtx, 'BOOKSTORE  •  STATIONERY  •  MULTIMEDIA', 58, 146, 460, 19, '700', '"Jost", sans-serif', 5);
        break;
      }

      case 'decathlon': {
        // Photo-matched 1F F319 Decathlon: Glowing white 2025 Decathlon Orbit emblem + bold DECATHLON!
        const ox = -265;
        targetCtx.strokeStyle = '#ffffff';
        targetCtx.lineWidth = 10;
        targetCtx.beginPath();
        targetCtx.arc(ox, 92, 30, 0.35, Math.PI * 1.82);
        targetCtx.stroke();
        targetCtx.beginPath();
        targetCtx.moveTo(ox + 18, 68);
        targetCtx.lineTo(ox + 36, 92);
        targetCtx.lineTo(ox + 16, 116);
        targetCtx.stroke();
        targetCtx.fillStyle = '#ffffff';
        fillAutoFitText(targetCtx, 'DECATHLON', 52, 106, 460, 74, '800', '"Jost", sans-serif', 12);
        targetCtx.fillStyle = '#93c5fd';
        fillAutoFitText(targetCtx, 'SPORTS MEGACENTRE  •  QUECHUA • KIPSTA • TRIBORD  •  F319', 52, 148, 480, 18, '700', '"Jost", sans-serif', 5);
        break;
      }

      case 'aeon': {
        // Photo-matched Malaysian AEON: Glowing hot-magenta (#d6006e) ÆON eternity ring + channel letters on pure white!
        const ax = -255;
        targetCtx.strokeStyle = '#d6006e';
        targetCtx.lineWidth = 5;
        targetCtx.beginPath();
        targetCtx.ellipse(ax, 92, 38, 22, -0.25, 0, Math.PI * 2);
        targetCtx.stroke();
        targetCtx.fillStyle = '#d6006e';
        fillAutoFitText(targetCtx, 'ÆON', 38, 110, 380, 82, '800', '"Jost", sans-serif', 20);
        targetCtx.fillStyle = '#9d174d';
        fillAutoFitText(targetCtx, 'SUPERMARKET & DEPARTMENT STORE  •  1 UTAMA', 38, 150, 440, 18, '700', '"Jost", sans-serif', 6);
        break;
      }

      case 'hm': {
        targetCtx.fillStyle = '#dc2626';
        fillAutoFitText(targetCtx, 'H&M', 0, 126, 280, 96, '800', '"Playfair Display", serif', 6, true);
        break;
      }

      case 'lacoste': {
        targetCtx.fillStyle = '#ffffff';
        fillAutoFitText(targetCtx, 'LACOSTE', -46, 116, 360, 68, '700', '"Jost", sans-serif', 14);
        // Iconic emerald-green Lacoste crocodile silhouette badge!
        targetCtx.fillStyle = '#16a34a';
        targetCtx.beginPath();
        targetCtx.ellipse(196, 98, 42, 16, -0.08, 0, Math.PI * 2);
        targetCtx.fill();
        targetCtx.beginPath();
        targetCtx.moveTo(154, 94);
        targetCtx.lineTo(132, 82);
        targetCtx.lineTo(148, 108);
        targetCtx.closePath();
        targetCtx.fill();
        targetCtx.fillStyle = '#dc2626';
        targetCtx.fillRect(228, 94, 12, 6);
        break;
      }

      case 'lancome': {
        targetCtx.fillStyle = '#ffffff';
        fillAutoFitText(targetCtx, 'LANCÔME', 0, 116, 420, 66, '600', '"Cormorant Garamond", serif', 20);
        targetCtx.fillStyle = '#f472b6';
        targetCtx.beginPath();
        targetCtx.arc(0, 44, 10, 0, Math.PI * 2);
        targetCtx.fill();
        break;
      }

      case 'ysl': {
        targetCtx.fillStyle = '#d4af37';
        fillAutoFitText(targetCtx, 'YSL', -220, 116, 130, 68, '700', '"Playfair Display", serif', 4);
        targetCtx.fillStyle = '#ffffff';
        fillAutoFitText(targetCtx, 'YVES SAINT LAURENT', 74, 112, 460, 46, '600', '"Cormorant Garamond", serif', 10);
        break;
      }

      case 'madam-kwans': {
        // Photo-matched G337 MADAM KWAN'S: Heritage Nyonya red seal + emerald-green cursive Madam Kwan's + golden crescent moon & star!
        targetCtx.fillStyle = '#b91c1c';
        targetCtx.fillRect(-310, 56, 64, 68);
        targetCtx.strokeStyle = '#eab308';
        targetCtx.lineWidth = 2.5;
        targetCtx.strokeRect(-305, 61, 54, 58);
        targetCtx.fillStyle = '#fef08a';
        targetCtx.font = '800 22px "Noto Serif JP", serif';
        targetCtx.fillText('關氏', -278, 98);
        targetCtx.fillStyle = '#047857';
        fillAutoFitText(targetCtx, "Madam Kwan's", 8, 106, 420, 70, '700', '"Playfair Display", serif', 2, true);
        targetCtx.fillStyle = '#785c38';
        fillAutoFitText(targetCtx, 'MALAYSIAN CUISINE  •  EST. 1977', 8, 146, 380, 19, '700', '"Jost", sans-serif', 6);
        targetCtx.fillStyle = '#eab308';
        targetCtx.beginPath();
        targetCtx.arc(258, 84, 24, 0.3, Math.PI * 1.7);
        targetCtx.fill();
        targetCtx.fillStyle = '#f3ebdc';
        targetCtx.beginPath();
        targetCtx.arc(266, 80, 18, 0, Math.PI * 2);
        targetCtx.fill();
        break;
      }

      case 'denza': {
        targetCtx.strokeStyle = '#38bdf8';
        targetCtx.lineWidth = 5;
        targetCtx.beginPath();
        targetCtx.arc(-215, 96, 28, 0, Math.PI * 2);
        targetCtx.stroke();
        targetCtx.beginPath();
        targetCtx.moveTo(-215, 74);
        targetCtx.lineTo(-201, 102);
        targetCtx.lineTo(-215, 118);
        targetCtx.lineTo(-229, 102);
        targetCtx.closePath();
        targetCtx.stroke();
        targetCtx.fillStyle = '#ffffff';
        fillAutoFitText(targetCtx, 'DENZA', 24, 106, 360, 68, '800', '"Jost", sans-serif', 16);
        targetCtx.fillStyle = '#93c5fd';
        fillAutoFitText(targetCtx, 'BY BYD  •  LUXURY EV SHOWROOM', 24, 148, 410, 19, '600', '"Jost", sans-serif', 6);
        break;
      }

      case 'fred-perry': {
        // Golden laurel wreath ring + crisp heritage FRED PERRY serif
        targetCtx.strokeStyle = '#d4af37';
        targetCtx.lineWidth = 4.5;
        targetCtx.beginPath();
        targetCtx.arc(-235, 96, 28, 0.35, Math.PI * 2 - 0.35);
        targetCtx.stroke();
        targetCtx.fillStyle = '#fde68a';
        fillAutoFitText(targetCtx, 'FRED PERRY', 36, 106, 420, 62, '700', '"Cormorant Garamond", serif', 14);
        targetCtx.fillStyle = '#d4af37';
        fillAutoFitText(targetCtx, 'BRITISH HERITAGE  •  EST. 1952', 36, 148, 390, 19, '600', '"Jost", sans-serif', 6);
        break;
      }

      case 'maybank': {
        targetCtx.fillStyle = '#111827';
        targetCtx.beginPath();
        targetCtx.arc(-205, 96, 32, 0, Math.PI * 2);
        targetCtx.fill();
        targetCtx.fillStyle = '#facc15';
        targetCtx.font = '900 34px "Jost", sans-serif';
        targetCtx.textAlign = 'center';
        targetCtx.textBaseline = 'middle';
        targetCtx.fillText('M', -205, 98);
        targetCtx.fillStyle = '#111827';
        fillAutoFitText(targetCtx, 'Maybank', 34, 106, 380, 68, '800', '"Jost", sans-serif', 6);
        targetCtx.fillStyle = '#374151';
        fillAutoFitText(targetCtx, 'HUMANISING FINANCIAL SERVICES', 34, 148, 390, 19, '700', '"Jost", sans-serif', 5);
        break;
      }

      case 'muji': {
        // Photo-matched G135 MUJI 無印良品: Signature Muji burgundy (#7f0019) fascia with crisp white square badge & MUJI 無印良品!
        const lx = -245;
        targetCtx.strokeStyle = '#ffffff';
        targetCtx.lineWidth = 4;
        targetCtx.strokeRect(lx - 42, 50, 84, 84);
        targetCtx.fillStyle = '#ffffff';
        targetCtx.font = '800 28px "Jost", sans-serif';
        targetCtx.fillText('MUJI', lx, 86);
        targetCtx.font = '700 20px "Noto Serif JP", serif';
        targetCtx.fillText('無印良品', lx, 116);
        targetCtx.fillStyle = '#ffffff';
        fillAutoFitText(targetCtx, 'MUJI  無印良品', 48, 106, 440, 68, '800', '"Jost", "Noto Serif JP", sans-serif', 10);
        targetCtx.fillStyle = '#f5d0c5';
        fillAutoFitText(targetCtx, 'NO-BRAND QUALITY GOODS  •  G135', 48, 148, 420, 19, '700', '"Jost", sans-serif', 6);
        break;
      }

      case 'gsc': {
        // Photo-matched 4F EZ403 GSC Cinemas: Matte-black gold-halo GSC filmstrip emblem + sleek charcoal contrast plaque for glowing format rows!
        if (!isEmissive) {
          targetCtx.fillStyle = '#141414';
          targetCtx.fillRect(-355, 34, 780, 124);
          targetCtx.strokeStyle = '#facc15';
          targetCtx.lineWidth = 6;
          targetCtx.strokeRect(-355, 34, 220, 124);
          targetCtx.strokeStyle = 'rgba(250, 204, 21, 0.45)';
          targetCtx.lineWidth = 3;
          targetCtx.strokeRect(-130, 34, 555, 124);
        }
        targetCtx.fillStyle = isEmissive ? '#fef08a' : '#facc15';
        fillAutoFitText(targetCtx, 'GSC', -245, 122, 185, 86, '900', '"Jost", sans-serif', 6);
        // 2 Crisp High-Contrast Glowing Rows of GSC Cinema Formats!
        targetCtx.fillStyle = '#ffffff';
        fillAutoFitText(targetCtx, 'BIG   |   SCREENX   |   4DX   |   ATMOS', 148, 84, 515, 34, '800', '"Jost", sans-serif', 6);
        targetCtx.fillStyle = '#fde047';
        fillAutoFitText(targetCtx, 'PRESTIGE LOUNGE   •   play PARK   •   15 HALLS', 148, 134, 515, 28, '700', '"Jost", sans-serif', 6);
        break;
      }

      case 'tgv': {
        // Photo-matched 3F EZ101 TGV Maybank IMAX: Stacked bright yellow Maybank box over 3D glowing electric-cyan IMAX® + red TGV Cinemas (>=26% bottom padding so lintel never clips IMAX®!)
        targetCtx.fillStyle = '#facc15';
        targetCtx.fillRect(-350, 16, 250, 56);
        targetCtx.fillStyle = '#111827';
        fillAutoFitText(targetCtx, 'Maybank', -225, 56, 220, 38, '900', '"Jost", sans-serif', 2);
        targetCtx.fillStyle = isEmissive ? '#38bdf8' : '#0284c7';
        fillAutoFitText(targetCtx, 'IMAX®', -225, 132, 250, 62, '900', '"Jost", sans-serif', 12);
        targetCtx.fillStyle = isEmissive ? '#fb7185' : '#e11d48';
        fillAutoFitText(targetCtx, 'TGV Cinemas', 155, 88, 390, 64, '800', '"Playfair Display", serif', 4, true);
        targetCtx.fillStyle = isEmissive ? '#38bdf8' : '#0f172a';
        fillAutoFitText(targetCtx, 'BITES  •  HALLS 1–7  •  TGV JUNIOR', 155, 134, 390, 22, '700', '"Jost", sans-serif', 6);
        break;
      }

      case 'pop-mart': {
        // Photo-matched 1 Utama S333 POP MART: Bold crisp white POP MART glowing on vibrant lime-yellow crown surround!
        targetCtx.fillStyle = isEmissive ? '#ffffff' : 'rgba(92, 108, 8, 0.32)';
        fillAutoFitText(targetCtx, 'POP MART', 4, 122, 420, 86, '900', '"Oswald", sans-serif', 10);
        targetCtx.fillStyle = '#ffffff';
        fillAutoFitText(targetCtx, 'POP MART', 0, 118, 420, 86, '900', '"Oswald", sans-serif', 10);
        break;
      }

      case 'chanel': {
        // Photo-matched POV-27 G330 CHANEL: Gloss-black portal with crisp upper white fascia trim + glowing white CHANEL!
        if (!isEmissive) {
          targetCtx.fillStyle = '#f8f8f6';
          targetCtx.fillRect(-maxW * 0.6, 0, maxW * 1.2, 16);
        }
        targetCtx.fillStyle = '#ffffff';
        fillAutoFitText(targetCtx, 'CHANEL', 0, 120, 440, 76, '700', '"Jost", sans-serif', 24);
        break;
      }

      case 'ms': {
        // Photo-matched POV-27 G332-G339 MARKS & SPENCER: Bright cream-white corner flagship fascia w/ M&S, PASAR RAYA G-332-336 & MARKS & SPENCER!
        if (!isEmissive) {
          targetCtx.fillStyle = '#111114';
          fillAutoFitText(targetCtx, 'M&S', -240, 114, 180, 74, '800', '"Jost", sans-serif', 6);
          targetCtx.fillStyle = '#52525b';
          fillAutoFitText(targetCtx, 'PASAR RAYA  G-332–336', 90, 68, 360, 20, '700', '"Jost", sans-serif', 5);
          targetCtx.fillStyle = '#111114';
          fillAutoFitText(targetCtx, 'MARKS & SPENCER', 90, 126, 420, 48, '700', '"Jost", sans-serif', 10);
        }
        break;
      }

      case 'nandos': {
        // Photo-matched POV-28 1F Highstreet Nando's: Single glowing crimson-red script Nando's on black fascia over warm timber soffit (ZERO double logos!)
        targetCtx.fillStyle = '#ef4444';
        fillAutoFitText(targetCtx, "Nando's", 0, 108, 420, 84, '800', '"Playfair Display", "Georgia", serif', 3, true);
        break;
      }

      case 'res-toe-run': {
        // Photo-matched POV-22 2F Promenade Res|Toe|Run: White KEDAI KASUT surround framing deep burgundy backlit Res|Toe|Run!
        if (!isEmissive) {
          targetCtx.fillStyle = '#fecdd3';
          fillAutoFitText(targetCtx, 'KEDAI KASUT', 0, 48, maxW * 0.72, 16, '800', '"Jost", sans-serif', 4);
        }
        targetCtx.fillStyle = '#ffffff';
        fillAutoFitText(targetCtx, 'Res|Toe|Run', 0, 126, maxW * 0.80, 74, '800', '"Jost", sans-serif', 5);
        break;
      }

      case 'michael-kors': {
        // Photo-matched POV-26 G308 MICHAEL KORS: Warm-ivory stone fascia + crisp backlit metallic-white MICHAEL KORS!
        targetCtx.fillStyle = isEmissive ? '#ffffff' : '#26211c';
        fillAutoFitText(targetCtx, 'MICHAEL KORS', 0, 114, 520, 64, '700', '"Jost", sans-serif', 18);
        break;
      }

      case 'hp-store': {
        // Photo-matched POV-19 LG210 HP Experience Store: Iconic crisp white HP circle badge + bold white HP EXPERIENCE STORE!
        const hx = -235;
        targetCtx.fillStyle = '#ffffff';
        targetCtx.beginPath();
        targetCtx.arc(hx, 96, 44, 0, Math.PI * 2);
        targetCtx.fill();
        if (!isEmissive) {
          targetCtx.fillStyle = '#0096d6';
          targetCtx.font = 'italic 900 50px "Jost", sans-serif';
          targetCtx.fillText('hp', hx, 112);
        }
        targetCtx.fillStyle = '#ffffff';
        fillAutoFitText(targetCtx, 'HP EXPERIENCE STORE', 48, 106, 450, 56, '800', '"Jost", sans-serif', 8);
        targetCtx.fillStyle = '#e0f2fe';
        fillAutoFitText(targetCtx, 'LAPTOPS  •  OMEN GAMING  •  MONITORS', 48, 148, 430, 18, '700', '"Jost", sans-serif', 5);
        break;
      }

      case 'nitori': {
        // Photo-matched 1F F101 NITORI: White square Japanese ニトリ emblem + bold white NITORI & HOME FURNISHINGS!
        targetCtx.fillStyle = '#ffffff';
        targetCtx.fillRect(-310, 40, 108, 108);
        targetCtx.fillStyle = isEmissive ? '#000000' : '#0d9488';
        targetCtx.font = '900 32px "Noto Serif JP", "Jost", sans-serif';
        targetCtx.fillText('ニトリ', -256, 88);
        targetCtx.font = '800 22px "Jost", sans-serif';
        targetCtx.fillText('NITORI', -256, 128);
        targetCtx.fillStyle = '#ffffff';
        fillAutoFitText(targetCtx, 'NITORI  ニトリ', 54, 102, 460, 68, '800', '"Jost", sans-serif', 8);
        targetCtx.fillStyle = isEmissive ? '#99f6e4' : '#ccfbf1';
        fillAutoFitText(targetCtx, 'JAPAN HOME FURNISHINGS  •  F101', 54, 148, 460, 22, '700', '"Jost", sans-serif', 6);
        break;
      }

      case 'iora': {
        // Photo-matched 1F F139 iORA: Minimalist warm alabaster fascia with crisp matte-black serif iORA & bronze vertical accent!
        targetCtx.fillStyle = '#8b6a44';
        targetCtx.fillRect(-168, 52, 5, 88);
        targetCtx.fillStyle = '#181512';
        fillAutoFitText(targetCtx, 'iORA', 12, 118, 280, 82, '600', '"Bodoni Moda", "Playfair Display", serif', 18);
        targetCtx.fillStyle = '#6b5335';
        fillAutoFitText(targetCtx, 'SINGAPORE  •  TAILORED KNITS', 12, 154, 340, 18, '600', '"Jost", sans-serif', 8);
        break;
      }

      case 'melvita': {
        // Dedicated single-brand MELVITA Provence fascia: Golden 3-cell hexagonal honeycomb cluster + organic forest-green serif Melvita
        if (!isEmissive) {
          const hx = -210;
          const hy = 94;
          targetCtx.strokeStyle = '#d97706';
          targetCtx.fillStyle = '#fbbf24';
          targetCtx.lineWidth = 3.5;
          for (const [ox, oy] of [[0, -16], [-15, 10], [15, 10]]) {
            targetCtx.beginPath();
            for (let s = 0; s < 6; s++) {
              const a = (s * Math.PI) / 3 + Math.PI / 6;
              const px = hx + ox + Math.cos(a) * 14;
              const py = hy + oy + Math.sin(a) * 14;
              if (s === 0) targetCtx.moveTo(px, py);
              else targetCtx.lineTo(px, py);
            }
            targetCtx.closePath();
            targetCtx.fill();
            targetCtx.stroke();
          }
          targetCtx.fillStyle = '#14532d';
          fillAutoFitText(targetCtx, 'Melvita', 34, 106, 360, 74, '700', '"Cormorant Garamond", serif', 6, true);
          targetCtx.fillStyle = '#92400e';
          fillAutoFitText(targetCtx, 'ORGANIC BEAUTY  •  PROVENCE FRANCE', 34, 148, 410, 19, '700', '"Jost", sans-serif', 4);
        }
        break;
      }

      case 'hooga': {
        // Photo-matched POV-15 F140B HOOGA: Wide-spaced crisp white glowing H O O G A sans-serif letters on warm dark-walnut timber (NO triangle, NO subtitle!)
        targetCtx.fillStyle = '#ffffff';
        fillAutoFitText(targetCtx, 'H O O G A', 0, 116, 460, 78, '600', '"Jost", sans-serif', 24);
        break;
      }

      case 'neals-yard': {
        // Photo-matched 1F F142 NEAL'S YARD REMEDIES: Circular white Apothecary Tree-of-Life seal + classic serif logotype!
        const tx = -310;
        const ty = 96;
        targetCtx.strokeStyle = '#ffffff';
        targetCtx.lineWidth = 3.5;
        targetCtx.beginPath();
        targetCtx.arc(tx, ty, 38, 0, Math.PI * 2);
        targetCtx.stroke();
        // Tree crown & roots inside apothecary seal
        targetCtx.fillStyle = '#93c5fd';
        targetCtx.beginPath();
        targetCtx.arc(tx, ty - 10, 18, 0, Math.PI * 2);
        targetCtx.fill();
        targetCtx.fillStyle = '#ffffff';
        targetCtx.fillRect(tx - 3, ty - 4, 6, 28);
        for (const [bx, by] of [[-12, -14], [12, -14], [0, -22], [-10, 18], [10, 18]]) {
          targetCtx.beginPath();
          targetCtx.arc(tx + bx, ty + by, 5, 0, Math.PI * 2);
          targetCtx.fill();
        }
        targetCtx.fillStyle = '#ffffff';
        fillAutoFitText(targetCtx, "NEAL'S YARD REMEDIES", 48, 102, 510, 52, '700', '"Cormorant Garamond", serif', 8);
        targetCtx.fillStyle = '#bfdbfe';
        fillAutoFitText(targetCtx, 'COVENT GARDEN  •  ORGANIC APOTHECARY', 48, 146, 480, 20, '600', '"Jost", sans-serif', 6);
        break;
      }

      case 'giordano': {
        // Photo-matched 1F F107 GIORDANO: Red square G badge + bold geometric white GIORDANO!
        targetCtx.fillStyle = '#dc2626';
        targetCtx.fillRect(-268, 52, 82, 82);
        targetCtx.fillStyle = '#ffffff';
        targetCtx.font = '800 48px "Jost", sans-serif';
        targetCtx.fillText('G', -227, 110);
        fillAutoFitText(targetCtx, 'GIORDANO', 46, 114, 410, 70, '800', '"Jost", sans-serif', 14);
        break;
      }

      case 'aldo': {
        // Photo-matched POV-27 & POV-30 ALDO: Bold glowing crisp white ALDO on matte-black fascia!
        targetCtx.fillStyle = '#ffffff';
        fillAutoFitText(targetCtx, 'ALDO', 0, 118, 380, 84, '800', '"Jost", sans-serif', 22);
        break;
      }

      case 'naelofar': {
        // Dedicated single-brand NAELOFAR fascia: Rose-gold floral crescent + elegant serif NAELOFAR
        if (!isEmissive) {
          targetCtx.strokeStyle = '#9d4e5a';
          targetCtx.lineWidth = 4.5;
          targetCtx.beginPath();
          targetCtx.arc(-224, 94, 28, 0.3, Math.PI * 1.65);
          targetCtx.stroke();
          targetCtx.fillStyle = '#5c232c';
          fillAutoFitText(targetCtx, 'NAELOFAR', 34, 108, 390, 68, '700', '"Cormorant Garamond", serif', 14);
          targetCtx.fillStyle = '#8c4a54';
          fillAutoFitText(targetCtx, 'MODEST HIJAB COUTURE', 34, 150, 380, 19, '700', '"Jost", sans-serif', 6);
        }
        break;
      }

      case 'samsonite': {
        // Dedicated single-brand Samsonite fascia: 4-petal electric-blue swirl emblem + crisp white Samsonite
        const sx = -238;
        const sy = 94;
        targetCtx.fillStyle = '#38bdf8';
        for (let k = 0; k < 4; k++) {
          targetCtx.save();
          targetCtx.translate(sx, sy);
          targetCtx.rotate((k * Math.PI) / 2 + 0.35);
          targetCtx.beginPath();
          targetCtx.ellipse(17, 0, 15, 7.5, 0.4, 0, Math.PI * 2);
          targetCtx.fill();
          targetCtx.restore();
        }
        targetCtx.fillStyle = '#ffffff';
        fillAutoFitText(targetCtx, 'Samsonite', 36, 106, 400, 68, '700', '"Jost", sans-serif', 6);
        targetCtx.fillStyle = '#7dd3fc';
        fillAutoFitText(targetCtx, 'LUXURY TRAVEL LUGGAGE  •  EST. 1910', 36, 148, 420, 19, '700', '"Jost", sans-serif', 5);
        break;
      }

      case 'tomaz': {
        // Dedicated single-brand TOMAZ fascia: Golden royal crown crest + serif TOMAZ
        const cx = -212;
        targetCtx.fillStyle = '#facc15';
        targetCtx.beginPath();
        targetCtx.moveTo(cx - 24, 112);
        targetCtx.lineTo(cx - 28, 74);
        targetCtx.lineTo(cx - 11, 92);
        targetCtx.lineTo(cx, 68);
        targetCtx.lineTo(cx + 11, 92);
        targetCtx.lineTo(cx + 28, 74);
        targetCtx.lineTo(cx + 24, 112);
        targetCtx.closePath();
        targetCtx.fill();
        targetCtx.fillStyle = isEmissive ? '#fde68a' : '#ffffff';
        fillAutoFitText(targetCtx, 'TOMAZ', 34, 106, 360, 70, '700', '"Cormorant Garamond", serif', 16);
        targetCtx.fillStyle = '#facc15';
        fillAutoFitText(targetCtx, 'HERITAGE SHOES & BESPOKE SUITS', 34, 148, 410, 19, '700', '"Jost", sans-serif', 5);
        break;
      }

      case 'mission-q': {
        // Photo-matched 1F F625 MISSION Q: Glowing neon-gold escape-room keyhole crest + bold MISSION-Q!
        const kx = -245;
        const ky = 92;
        targetCtx.strokeStyle = '#facc15';
        targetCtx.lineWidth = 5;
        targetCtx.beginPath();
        targetCtx.arc(kx, ky, 34, 0, Math.PI * 2);
        targetCtx.stroke();
        targetCtx.fillStyle = '#f43f5e';
        targetCtx.beginPath();
        targetCtx.arc(kx, ky - 8, 11, 0, Math.PI * 2);
        targetCtx.fill();
        targetCtx.beginPath();
        targetCtx.moveTo(kx - 6, ky - 2);
        targetCtx.lineTo(kx + 6, ky - 2);
        targetCtx.lineTo(kx + 11, ky + 20);
        targetCtx.lineTo(kx - 11, ky + 20);
        targetCtx.closePath();
        targetCtx.fill();
        targetCtx.fillStyle = '#fef08a';
        fillAutoFitText(targetCtx, 'MISSION - Q', 42, 102, 410, 68, '900', '"Oswald", sans-serif', 10);
        targetCtx.fillStyle = '#fb7185';
        fillAutoFitText(targetCtx, 'REAL-LIFE ESCAPE ROOM  •  F625', 42, 148, 410, 22, '800', '"Jost", sans-serif', 6);
        break;
      }

      case 'homes-harmony': {
        // Photo-matched 2F S319A HOME'S HARMONY: Warm espresso-terracotta pitched-roof Double-H home crest + classic serif HOME'S HARMONY!
        const hx = -292;
        const hy = 94;
        targetCtx.fillStyle = '#7a4b2a';
        targetCtx.fillRect(hx - 42, hy - 40, 84, 80);
        targetCtx.strokeStyle = '#f0e8da';
        targetCtx.lineWidth = 3.5;
        targetCtx.beginPath();
        targetCtx.moveTo(hx - 32, hy - 8);
        targetCtx.lineTo(hx, hy - 30);
        targetCtx.lineTo(hx + 32, hy - 8);
        targetCtx.stroke();
        targetCtx.fillStyle = '#ffffff';
        targetCtx.font = '800 30px "Cormorant Garamond", serif';
        targetCtx.fillText('HH', hx, hy + 16);
        targetCtx.fillStyle = '#3b2313';
        fillAutoFitText(targetCtx, "HOME'S HARMONY", 48, 104, 480, 58, '700', '"Cormorant Garamond", serif', 8);
        targetCtx.fillStyle = '#7a4b2a';
        fillAutoFitText(targetCtx, 'SOFT FURNISHINGS  •  BEDDING & LIVING  •  S319A', 48, 146, 470, 19, '700', '"Jost", sans-serif', 5);
        break;
      }

      case 'tanyu': {
        // Photo-matched LG311 TANYU GRILLED FISH 探鱼: Glowing neon-orange grilled fish crest + bold 探鱼 TANYU GRILLED FISH!
        const fx = -288;
        const fy = 94;
        targetCtx.strokeStyle = '#ff5a00';
        targetCtx.lineWidth = 4.5;
        targetCtx.beginPath();
        targetCtx.arc(fx, fy, 40, 0, Math.PI * 2);
        targetCtx.stroke();
        // Vector leaping grilled fish silhouette inside neon ring
        targetCtx.fillStyle = '#ff5a00';
        targetCtx.beginPath();
        targetCtx.ellipse(fx - 4, fy, 22, 11, -0.15, 0, Math.PI * 2);
        targetCtx.fill();
        targetCtx.beginPath();
        targetCtx.moveTo(fx + 14, fy - 2);
        targetCtx.lineTo(fx + 30, fy - 14);
        targetCtx.lineTo(fx + 26, fy + 12);
        targetCtx.closePath();
        targetCtx.fill();
        targetCtx.fillStyle = '#18181b';
        targetCtx.beginPath();
        targetCtx.arc(fx - 15, fy - 2, 3, 0, Math.PI * 2);
        targetCtx.fill();
        targetCtx.fillStyle = isEmissive ? '#ffedd5' : '#ffffff';
        fillAutoFitText(targetCtx, '探鱼  TANYU', 46, 102, 460, 68, '900', '"Oswald", "Noto Serif JP", sans-serif', 8);
        targetCtx.fillStyle = '#ff5a00';
        fillAutoFitText(targetCtx, 'CHONGQING GRILLED FISH  •  LG311', 46, 148, 460, 22, '800', '"Jost", sans-serif', 6);
        break;
      }

      case 'dintaifung': {
        // Photo-matched G316 DIN TAI FUNG 鼎泰豐: Traditional crimson oval 鼎泰豐 calligraphy seal + crisp white serif DIN TAI FUNG!
        const dx = -286;
        const dy = 94;
        targetCtx.fillStyle = '#c8102e';
        targetCtx.beginPath();
        targetCtx.ellipse(dx, dy, 36, 46, 0, 0, Math.PI * 2);
        targetCtx.fill();
        targetCtx.strokeStyle = '#facc15';
        targetCtx.lineWidth = 2.5;
        targetCtx.stroke();
        targetCtx.fillStyle = '#ffffff';
        targetCtx.font = '800 22px "Noto Serif JP", serif';
        targetCtx.fillText('鼎泰豐', dx, dy + 6);
        targetCtx.fillStyle = isEmissive ? '#fff6e5' : '#ffffff';
        fillAutoFitText(targetCtx, 'DIN TAI FUNG  鼎泰豐', 48, 102, 480, 56, '700', '"Cormorant Garamond", "Noto Serif JP", serif', 8);
        targetCtx.fillStyle = '#f5d08a';
        fillAutoFitText(targetCtx, 'XIAOLONGBAO  •  TAIWANESE DUMPLING HOUSE', 48, 146, 470, 19, '700', '"Jost", sans-serif', 5);
        break;
      }

      case 'oriental-kopi': {
        // Photo-matched LG310 ORIENTAL KOPI 华阳: Octagonal golden-emerald Nanyang heritage seal + ORIENTAL KOPI 华阳!
        const kx = -288;
        const ky = 94;
        targetCtx.fillStyle = '#d4af37';
        targetCtx.beginPath();
        targetCtx.arc(kx, ky, 40, 0, Math.PI * 2);
        targetCtx.fill();
        targetCtx.fillStyle = '#0b2d22';
        targetCtx.beginPath();
        targetCtx.arc(kx, ky, 33, 0, Math.PI * 2);
        targetCtx.fill();
        targetCtx.fillStyle = '#fde68a';
        targetCtx.font = '900 26px "Noto Serif JP", serif';
        targetCtx.fillText('华阳', kx, ky + 8);
        targetCtx.fillStyle = isEmissive ? '#ffe8b0' : '#f8e6ba';
        fillAutoFitText(targetCtx, 'ORIENTAL KOPI  华阳', 52, 102, 480, 56, '700', '"Cormorant Garamond", "Noto Serif JP", serif', 6);
        targetCtx.fillStyle = '#d4af5e';
        fillAutoFitText(targetCtx, 'NANYANG KOPITIAM  •  SIGNATURE EGG TARTS & POLO BUNS', 52, 146, 480, 18, '700', '"Jost", sans-serif', 4);
        break;
      }

      case 'eu-yan-sang': {
        // Photo-matched LG117 EU YAN SANG 余仁生: Imperial gold gourd/seal crest + EU YAN SANG 余仁生!
        const ex = -286;
        const ey = 94;
        targetCtx.strokeStyle = '#e5b84b';
        targetCtx.lineWidth = 4;
        targetCtx.strokeRect(ex - 38, ey - 38, 76, 76);
        targetCtx.fillStyle = '#e5b84b';
        targetCtx.font = '900 24px "Noto Serif JP", serif';
        targetCtx.fillText('余仁生', ex, ey + 8);
        targetCtx.fillStyle = isEmissive ? '#fde68a' : '#fff8eb';
        fillAutoFitText(targetCtx, 'EU YAN SANG  余仁生', 52, 102, 480, 56, '700', '"Cormorant Garamond", "Noto Serif JP", serif', 8);
        targetCtx.fillStyle = '#e5b84b';
        fillAutoFitText(targetCtx, 'TRADITIONAL CHINESE MEDICINE  •  EST. 1879', 52, 146, 470, 19, '700', '"Jost", sans-serif', 5);
        break;
      }

      case 'watsons': {
        // Photo-matched LG210 & F220 WATSONS: Luminous lime-bordered white Watsons 'W' pill emblem + bold geometric Watsons!
        const wx = -265;
        const wy = 94;
        drawRoundRectPath(targetCtx, wx - 44, wy - 40, 88, 80, 22);
        targetCtx.fillStyle = '#ffffff';
        targetCtx.fill();
        targetCtx.strokeStyle = '#a3e635';
        targetCtx.lineWidth = 5;
        targetCtx.stroke();
        targetCtx.fillStyle = '#009da5';
        targetCtx.font = '900 50px "Jost", sans-serif';
        targetCtx.fillText('W', wx, wy + 16);
        targetCtx.fillStyle = '#ffffff';
        fillAutoFitText(targetCtx, 'Watsons', 38, 106, 410, 78, '800', '"Jost", sans-serif', 6);
        targetCtx.fillStyle = '#d9f99d';
        fillAutoFitText(targetCtx, 'LOOK GOOD  •  DO GOOD  •  FEEL GREAT', 38, 148, 430, 19, '700', '"Jost", sans-serif', 5);
        break;
      }

      case 'guardian': {
        // Photo-matched LG112 & F129 GUARDIAN: White/cobalt health-cross pulse medallion + bold lowercase guardian!
        const gx = -268;
        const gy = 94;
        targetCtx.fillStyle = '#ffffff';
        targetCtx.beginPath();
        targetCtx.arc(gx, gy, 40, 0, Math.PI * 2);
        targetCtx.fill();
        targetCtx.fillStyle = '#1d4ed8';
        targetCtx.fillRect(gx - 8, gy - 24, 16, 48);
        targetCtx.fillRect(gx - 24, gy - 8, 48, 16);
        targetCtx.fillStyle = '#f36f21';
        targetCtx.beginPath();
        targetCtx.arc(gx, gy, 7, 0, Math.PI * 2);
        targetCtx.fill();
        targetCtx.fillStyle = '#ffffff';
        fillAutoFitText(targetCtx, 'guardian', 44, 106, 420, 76, '800', '"Jost", sans-serif', 6);
        targetCtx.fillStyle = '#ffedd5';
        fillAutoFitText(targetCtx, 'HEALTH AND BEAUTY  •  PHARMACY', 44, 148, 430, 19, '700', '"Jost", sans-serif', 6);
        break;
      }

      case 'owndays': {
        // Photo-matched LG312B & G118 OWNDAYS: Minimalist vector eyeglasses frame icon + crisp monochrome OWNDAYS!
        const ox = -272;
        const oy = 94;
        targetCtx.strokeStyle = '#ffffff';
        targetCtx.lineWidth = 5;
        targetCtx.strokeRect(ox - 42, oy - 16, 34, 28);
        targetCtx.strokeRect(ox + 8, oy - 16, 34, 28);
        targetCtx.beginPath();
        targetCtx.moveTo(ox - 8, oy - 4);
        targetCtx.lineTo(ox + 8, oy - 4);
        targetCtx.stroke();
        targetCtx.fillStyle = '#ffffff';
        fillAutoFitText(targetCtx, 'OWNDAYS', 42, 106, 430, 72, '700', '"Jost", sans-serif', 16);
        targetCtx.fillStyle = '#a1a1aa';
        fillAutoFitText(targetCtx, 'TOKYO  •  FAST PRECISION OPTICAL', 42, 148, 430, 19, '600', '"Jost", sans-serif', 8);
        break;
      }

      case 'pandora': {
        // Photo-matched G109 & F305 PANDORA: Iconic royal crown perched above the 'O' in PANDORA on blush-white satin!
        targetCtx.fillStyle = '#141214';
        fillAutoFitText(targetCtx, 'PANDORA', 0, 114, 430, 68, '600', '"Jost", sans-serif', 18);
        // Signature Pandora Crown perched directly above the letter 'O' (x ≈ 52)
        const cx = 54;
        const cy = 48;
        targetCtx.fillStyle = '#141214';
        targetCtx.beginPath();
        targetCtx.moveTo(cx - 14, cy + 8);
        targetCtx.lineTo(cx - 17, cy - 6);
        targetCtx.lineTo(cx - 7, cy + 1);
        targetCtx.lineTo(cx, cy - 10);
        targetCtx.lineTo(cx + 7, cy + 1);
        targetCtx.lineTo(cx + 17, cy - 6);
        targetCtx.lineTo(cx + 14, cy + 8);
        targetCtx.closePath();
        targetCtx.fill();
        targetCtx.fillStyle = '#9d5b6b';
        fillAutoFitText(targetCtx, 'COPENHAGEN  •  FINE JEWELLERY', 0, 150, 380, 18, '600', '"Jost", sans-serif', 8);
        break;
      }

      case 'swarovski': {
        // Photo-matched G108 & G311 SWAROVSKI: Graceful crystal Swan vector silhouette + classic high-tracking serif SWAROVSKI!
        const sx = -268;
        const sy = 96;
        targetCtx.fillStyle = isEmissive ? '#fff8eb' : '#ffffff';
        // Swan body & faceted wing Plumes
        targetCtx.beginPath();
        targetCtx.moveTo(sx - 24, sy + 18);
        targetCtx.quadraticCurveTo(sx, sy + 24, sx + 26, sy + 12);
        targetCtx.quadraticCurveTo(sx + 16, sy - 12, sx - 6, sy - 6);
        targetCtx.closePath();
        targetCtx.fill();
        // Graceful S-curved swan neck & head
        targetCtx.strokeStyle = isEmissive ? '#fff8eb' : '#ffffff';
        targetCtx.lineWidth = 5.5;
        targetCtx.lineCap = 'round';
        targetCtx.beginPath();
        targetCtx.moveTo(sx - 18, sy + 14);
        targetCtx.bezierCurveTo(sx - 34, sy - 4, sx - 12, sy - 34, sx - 26, sy - 30);
        targetCtx.stroke();
        // Faceted crystal rays on swan back
        targetCtx.strokeStyle = '#e2c792';
        targetCtx.lineWidth = 3;
        for (let r = 0; r < 3; r++) {
          targetCtx.beginPath();
          targetCtx.moveTo(sx - 4 + r * 9, sy);
          targetCtx.lineTo(sx + 10 + r * 10, sy - 20 + r * 5);
          targetCtx.stroke();
        }
        targetCtx.fillStyle = isEmissive ? '#fff8eb' : '#ffffff';
        fillAutoFitText(targetCtx, 'SWAROVSKI', 46, 108, 450, 64, '600', '"Cormorant Garamond", serif', 18);
        targetCtx.fillStyle = '#e2c792';
        fillAutoFitText(targetCtx, 'AUSTRIAN CRYSTAL ATELIER  •  EST. 1895', 46, 148, 440, 18, '600', '"Jost", sans-serif', 6);
        break;
      }

      case 'rolex': {
        // Dedicated single-brand ROLEX boutique fascia: 5-point golden Rolex coronet crown + crisp gold serif ROLEX
        const rx = -220;
        const ry = 96;
        targetCtx.fillStyle = '#facc15';
        targetCtx.strokeStyle = '#facc15';
        targetCtx.lineWidth = 3.5;
        const pts = [[-24, -18], [-12, -28], [0, -34], [12, -28], [24, -18]];
        targetCtx.beginPath();
        targetCtx.ellipse(rx, ry + 18, 18, 5, 0, 0, Math.PI * 2);
        targetCtx.stroke();
        for (let i = 0; i < pts.length; i++) {
          const [px, py] = pts[i];
          targetCtx.beginPath();
          targetCtx.moveTo(rx + (i - 2) * 7, ry + 13);
          targetCtx.lineTo(rx + px, ry + py);
          targetCtx.stroke();
          targetCtx.beginPath();
          targetCtx.arc(rx + px, ry + py, 4.5, 0, Math.PI * 2);
          targetCtx.fill();
        }
        targetCtx.fillStyle = isEmissive ? '#fef08a' : '#f9e498';
        fillAutoFitText(targetCtx, 'ROLEX', 36, 104, 380, 74, '700', '"Cormorant Garamond", serif', 18);
        targetCtx.fillStyle = '#d4af37';
        fillAutoFitText(targetCtx, 'GENEVA  •  SWISS HOROLOGY', 36, 148, 420, 19, '700', '"Jost", sans-serif', 6);
        break;
      }

      case 'lululemon': {
        // Photo-matched G313 LULULEMON: Crimson circular medallion with glowing white stylized omega 'Ω' emblem + crisp lowercase lululemon!
        const lx = -265;
        const ly = 94;
        targetCtx.fillStyle = '#d31334';
        targetCtx.beginPath();
        targetCtx.arc(lx, ly, 40, 0, Math.PI * 2);
        targetCtx.fill();
        // Stylized Lululemon Omega 'Ω' hair-wave vector path inside crimson circle
        targetCtx.strokeStyle = '#ffffff';
        targetCtx.lineWidth = 7.5;
        targetCtx.lineCap = 'round';
        targetCtx.beginPath();
        targetCtx.moveTo(lx - 22, ly + 16);
        targetCtx.bezierCurveTo(lx - 10, ly + 18, lx - 18, ly - 22, lx, ly - 22);
        targetCtx.bezierCurveTo(lx + 18, ly - 22, lx + 10, ly + 18, lx + 22, ly + 16);
        targetCtx.stroke();
        targetCtx.fillStyle = '#ffffff';
        fillAutoFitText(targetCtx, 'lululemon', 44, 108, 430, 72, '700', '"Jost", sans-serif', 6);
        targetCtx.fillStyle = '#fca5a5';
        fillAutoFitText(targetCtx, 'TECHNICAL ATHLETIC APPAREL  •  VANCOUVER', 44, 148, 440, 18, '700', '"Jost", sans-serif', 6);
        break;
      }

      case 'chagee': {
        // Photo-matched CHAGEE 霸王茶姬: Oriental crimson & warm ivory with classical teacup/opera crest + CHAGEE 霸王茶姬 • ORIENTAL TEAHOUSE!
        const cx = -286;
        const cy = 94;
        targetCtx.fillStyle = '#f5ebd6';
        targetCtx.beginPath();
        targetCtx.arc(cx, cy, 40, 0, Math.PI * 2);
        targetCtx.fill();
        targetCtx.strokeStyle = '#d4af37';
        targetCtx.lineWidth = 3.5;
        targetCtx.stroke();
        // Classical oriental porcelain teacup + rising tea-leaf steam crest inside ivory medallion
        targetCtx.fillStyle = '#8c181d';
        targetCtx.beginPath();
        targetCtx.arc(cx, cy + 4, 18, 0, Math.PI);
        targetCtx.fill();
        targetCtx.fillRect(cx - 20, cy + 1, 40, 4);
        targetCtx.fillRect(cx - 12, cy + 21, 24, 4);
        targetCtx.strokeStyle = '#8c181d';
        targetCtx.lineWidth = 3;
        targetCtx.beginPath();
        targetCtx.moveTo(cx - 6, cy - 4);
        targetCtx.quadraticCurveTo(cx - 12, cy - 14, cx - 4, cy - 22);
        targetCtx.moveTo(cx + 6, cy - 4);
        targetCtx.quadraticCurveTo(cx + 12, cy - 14, cx + 4, cy - 22);
        targetCtx.stroke();
        targetCtx.fillStyle = isEmissive ? '#fff6e6' : '#f8efe0';
        fillAutoFitText(targetCtx, 'CHAGEE  霸王茶姬', 52, 102, 480, 58, '700', '"Cormorant Garamond", "Noto Serif JP", serif', 8);
        targetCtx.fillStyle = '#fde68a';
        fillAutoFitText(targetCtx, 'ORIENTAL TEAHOUSE  •  FRESH MILK TEA', 52, 146, 460, 19, '700', '"Jost", sans-serif', 6);
        break;
      }

      case 'lego': {
        // Photo-matched 2F LEGO Certified Store: Iconic red square Lego badge with white/black/yellow outline logotype!
        const lx = -275;
        const ly = 94;
        targetCtx.fillStyle = '#e3000b';
        targetCtx.fillRect(lx - 46, ly - 44, 92, 88);
        targetCtx.strokeStyle = '#ffffff';
        targetCtx.lineWidth = 3;
        targetCtx.strokeRect(lx - 46, ly - 44, 92, 88);
        targetCtx.font = '900 32px "Montserrat", "Jost", sans-serif';
        targetCtx.lineJoin = 'round';
        targetCtx.strokeStyle = '#facc15';
        targetCtx.lineWidth = 7;
        targetCtx.strokeText('LEGO', lx, ly + 10);
        targetCtx.strokeStyle = '#111827';
        targetCtx.lineWidth = 4;
        targetCtx.strokeText('LEGO', lx, ly + 10);
        targetCtx.fillStyle = '#ffffff';
        targetCtx.fillText('LEGO', lx, ly + 10);
        targetCtx.fillStyle = '#111827';
        fillAutoFitText(targetCtx, 'LEGO® CERTIFIED STORE', 54, 104, 480, 56, '900', '"Montserrat", "Jost", sans-serif', 4);
        targetCtx.fillStyle = '#b91c1c';
        fillAutoFitText(targetCtx, 'PICK A BRICK  •  STAR WARS  •  TECHNIC  •  ICONS', 54, 146, 470, 19, '800', '"Jost", sans-serif', 5);
        break;
      }

      case 'daiso': {
        // Photo-matched DAISO JAPAN: Magenta-pink 3-chevron arrow badge + bold white DAISO JAPAN!
        const dx = -276;
        const dy = 94;
        targetCtx.fillStyle = '#ffffff';
        targetCtx.fillRect(dx - 44, dy - 40, 88, 80);
        // 3 magenta right-pointing chevron arrows inside white square
        targetCtx.strokeStyle = '#d6006e';
        targetCtx.lineWidth = 6;
        targetCtx.lineCap = 'round';
        for (let c = -1; c <= 1; c++) {
          const ox = dx + c * 18 - 4;
          targetCtx.beginPath();
          targetCtx.moveTo(ox - 8, dy - 18);
          targetCtx.lineTo(ox + 8, dy);
          targetCtx.lineTo(ox - 8, dy + 18);
          targetCtx.stroke();
        }
        targetCtx.fillStyle = '#ffffff';
        fillAutoFitText(targetCtx, 'DAISO JAPAN', 48, 104, 450, 68, '900', '"Jost", sans-serif', 8);
        targetCtx.fillStyle = '#fbcfe8';
        fillAutoFitText(targetCtx, 'JAPANESE LIFESTYLE VARIETY STORE  •  大創産業', 48, 148, 460, 19, '700', '"Jost", "Noto Serif JP", sans-serif', 5);
        break;
      }

      case 'dyson': {
        // Photo-matched 1 Utama DYSON Demo Store: Matte obsidian with cyclonic ring emblem & geometric lowercase dyson logotype!
        const dx = -235;
        const dy = 94;
        targetCtx.strokeStyle = '#d946ef';
        targetCtx.lineWidth = 5;
        targetCtx.beginPath();
        targetCtx.arc(dx, dy, 32, 0, Math.PI * 2);
        targetCtx.stroke();
        targetCtx.strokeStyle = '#38bdf8';
        targetCtx.lineWidth = 3;
        targetCtx.beginPath();
        targetCtx.arc(dx, dy, 18, 0, Math.PI * 2);
        targetCtx.stroke();
        targetCtx.fillStyle = '#ffffff';
        fillAutoFitText(targetCtx, 'dyson', 34, 106, 360, 78, '600', '"Jost", "Montserrat", sans-serif', 6);
        targetCtx.fillStyle = '#e879f9';
        fillAutoFitText(targetCtx, 'DYSON DEMO  •  AIRWRAP  •  SUPERSONIC  •  V15 DETECT', 34, 148, 470, 18, '700', '"Jost", sans-serif', 5);
        break;
      }

      case 'samsung': {
        // Photo-matched SAMSUNG EXPERIENCE STORE: Deep cobalt tilted oval badge + SAMSUNG EXPERIENCE STORE!
        const sx = -268;
        const sy = 94;
        targetCtx.save();
        targetCtx.translate(sx, sy);
        targetCtx.rotate(-0.16);
        targetCtx.fillStyle = '#1428a0';
        targetCtx.beginPath();
        targetCtx.ellipse(0, 0, 56, 26, 0, 0, Math.PI * 2);
        targetCtx.fill();
        targetCtx.strokeStyle = '#60a5fa';
        targetCtx.lineWidth = 2.5;
        targetCtx.stroke();
        targetCtx.restore();
        targetCtx.fillStyle = '#ffffff';
        targetCtx.font = '800 18px "Jost", sans-serif';
        targetCtx.fillText('SAMSUNG', sx, sy + 6);
        fillAutoFitText(targetCtx, 'SAMSUNG', 48, 104, 440, 70, '800', '"Jost", sans-serif', 12);
        targetCtx.fillStyle = '#60a5fa';
        fillAutoFitText(targetCtx, 'EXPERIENCE STORE  •  GALAXY AI', 48, 148, 440, 20, '700', '"Jost", sans-serif', 6);
        break;
      }

      case 'machines': {
        // Photo-matched 2F S309-S310 MACHINES: Minimalist black with Apple logo silhouette + machines • APPLE PREMIUM PARTNER!
        const ax = -255;
        const ay = 96;
        targetCtx.fillStyle = '#ffffff';
        // Sculpted vector Apple logo silhouette with right-side bite & top tilted leaf
        targetCtx.beginPath();
        targetCtx.arc(ax - 10, ay + 2, 18, 0, Math.PI * 2);
        targetCtx.arc(ax + 10, ay + 2, 18, 0, Math.PI * 2);
        targetCtx.fill();
        // Bite cutout on right side of apple
        targetCtx.fillStyle = isEmissive ? '#000000' : '#0b0b0d';
        targetCtx.beginPath();
        targetCtx.arc(ax + 28, ay, 10, 0, Math.PI * 2);
        targetCtx.fill();
        // Apple leaf at top
        targetCtx.fillStyle = '#ffffff';
        targetCtx.beginPath();
        targetCtx.ellipse(ax + 4, ay - 22, 10, 5, -0.65, 0, Math.PI * 2);
        targetCtx.fill();
        fillAutoFitText(targetCtx, 'machines', 42, 106, 420, 74, '500', '"Jost", sans-serif', 6);
        targetCtx.fillStyle = '#a1a1aa';
        fillAutoFitText(targetCtx, 'APPLE PREMIUM PARTNER  •  S309–S310', 42, 148, 440, 19, '600', '"Jost", sans-serif', 7);
        break;
      }

      case 'harvey-norman': {
        // Photo-matched 1F/2F HARVEY NORMAN Flagship: Crimson & cobalt HN globe square + bold Harvey Norman!
        const hx = -288;
        const hy = 94;
        targetCtx.fillStyle = '#dc2626';
        targetCtx.fillRect(hx - 44, hy - 40, 88, 80);
        targetCtx.strokeStyle = '#ffffff';
        targetCtx.lineWidth = 3;
        targetCtx.strokeRect(hx - 44, hy - 40, 88, 80);
        targetCtx.fillStyle = '#1d4ed8';
        targetCtx.beginPath();
        targetCtx.arc(hx, hy, 28, 0, Math.PI * 2);
        targetCtx.fill();
        targetCtx.fillStyle = '#ffffff';
        targetCtx.font = '900 30px "Jost", sans-serif';
        targetCtx.fillText('HN', hx, hy + 10);
        fillAutoFitText(targetCtx, 'Harvey Norman', 48, 104, 470, 66, '800', '"Jost", sans-serif', 4);
        targetCtx.fillStyle = '#93c5fd';
        fillAutoFitText(targetCtx, 'ELECTRICAL  •  COMPUTERS  •  FURNITURE  •  BEDDING', 48, 148, 480, 19, '700', '"Jost", sans-serif', 5);
        break;
      }

      case 'toysrus': {
        // Photo-matched 2F TOYS "R" US: Multi-colored TOYS "Я" US with reversed Я inside glowing blue/yellow star badge!
        const sx = 28;
        const sy = 90;
        targetCtx.fillStyle = '#ef4444';
        fillAutoFitText(targetCtx, 'T', -220, 108, 65, 76, '900', '"Montserrat", "Jost", sans-serif', 0);
        targetCtx.fillStyle = '#f97316';
        fillAutoFitText(targetCtx, 'O', -155, 108, 65, 76, '900', '"Montserrat", "Jost", sans-serif', 0);
        targetCtx.fillStyle = '#eab308';
        fillAutoFitText(targetCtx, 'Y', -90, 108, 65, 76, '900', '"Montserrat", "Jost", sans-serif', 0);
        targetCtx.fillStyle = '#22c55e';
        fillAutoFitText(targetCtx, 'S', -28, 108, 65, 76, '900', '"Montserrat", "Jost", sans-serif', 0);
        // Star badge holding reversed 'Я'
        targetCtx.fillStyle = '#38bdf8';
        targetCtx.beginPath();
        for (let i = 0; i < 10; i++) {
          const r = i % 2 === 0 ? 40 : 18;
          const a = -Math.PI * 0.5 + (i * Math.PI) / 5;
          if (i === 0) targetCtx.moveTo(sx + Math.cos(a) * r, sy + Math.sin(a) * r);
          else targetCtx.lineTo(sx + Math.cos(a) * r, sy + Math.sin(a) * r);
        }
        targetCtx.closePath();
        targetCtx.fill();
        targetCtx.fillStyle = '#ffffff';
        targetCtx.font = '900 44px "Montserrat", "Jost", sans-serif';
        targetCtx.fillText('Я', sx, sy + 14);
        targetCtx.fillStyle = '#facc15';
        fillAutoFitText(targetCtx, 'U', 105, 108, 65, 76, '900', '"Montserrat", "Jost", sans-serif', 0);
        targetCtx.fillStyle = '#ec4899';
        fillAutoFitText(targetCtx, 'S', 168, 108, 65, 76, '900', '"Montserrat", "Jost", sans-serif', 0);
        targetCtx.fillStyle = '#fef08a';
        fillAutoFitText(targetCtx, 'TOYS  •  GAMES  •  COLLECTIBLES  •  BABY', 0, 148, 450, 19, '800', '"Jost", sans-serif', 6);
        break;
      }

      case 'jd-sports': {
        // Photo-matched JD SPORTS: Iconic yellow-and-black JD roundel badge + JD SPORTS • UNDISPUTED KING OF TRAINERS!
        const jx = -265;
        const jy = 94;
        targetCtx.fillStyle = '#facc15';
        targetCtx.fillRect(jx - 44, jy - 40, 88, 80);
        targetCtx.fillStyle = '#09090b';
        targetCtx.font = '900 46px "Oswald", "Jost", sans-serif';
        targetCtx.fillText('JD', jx, jy + 16);
        targetCtx.fillStyle = '#ffffff';
        fillAutoFitText(targetCtx, 'JD SPORTS', 44, 104, 420, 74, '900', '"Oswald", "Jost", sans-serif', 10);
        targetCtx.fillStyle = '#facc15';
        fillAutoFitText(targetCtx, 'UNDISPUTED KING OF TRAINERS', 44, 148, 430, 20, '800', '"Jost", sans-serif', 7);
        break;
      }

      default: {
        // Universal Bespoke Brand Renderer: Draws each store's authentic vector emblem + custom brand typography + subtle subTag!
        if (!isEmissive && !prof.isLight) {
          targetCtx.shadowColor = 'rgba(0,0,0,0.55)';
          targetCtx.shadowBlur = 8;
          targetCtx.shadowOffsetY = 3;
        }
        const emb = prof.emblem || 'geo-bar';
        const accCol = isEmissive ? emissiveTextCol : (prof.accent || store.accent || fgCol);
        const textCol = isEmissive ? emissiveTextCol : fgCol;
        const hasSub = Boolean(prof.subTag);
        const mainY = hasSub ? 98 : 114;

        // Draw left-side bespoke vector brand emblem badge
        const ex = -Math.min(maxW * 0.39, 285);
        const ey = hasSub ? 88 : 96;
        targetCtx.save();
        targetCtx.translate(ex, ey);
        targetCtx.fillStyle = accCol;
        targetCtx.strokeStyle = accCol;
        targetCtx.lineWidth = 4;

        if (emb === 'crown') {
          targetCtx.beginPath();
          targetCtx.moveTo(-24, 18);
          targetCtx.lineTo(-28, -14);
          targetCtx.lineTo(-10, 2);
          targetCtx.lineTo(0, -20);
          targetCtx.lineTo(10, 2);
          targetCtx.lineTo(28, -14);
          targetCtx.lineTo(24, 18);
          targetCtx.closePath();
          targetCtx.fill();
        } else if (emb === 'diamond') {
          targetCtx.beginPath();
          targetCtx.moveTo(0, -28);
          targetCtx.lineTo(26, 0);
          targetCtx.lineTo(0, 28);
          targetCtx.lineTo(-26, 0);
          targetCtx.closePath();
          targetCtx.stroke();
          targetCtx.beginPath();
          targetCtx.moveTo(0, -14);
          targetCtx.lineTo(13, 0);
          targetCtx.lineTo(0, 14);
          targetCtx.lineTo(-13, 0);
          targetCtx.closePath();
          targetCtx.fill();
        } else if (emb === 'leaf' || emb === 'cobalt-tree') {
          targetCtx.beginPath();
          targetCtx.arc(0, 0, 26, 0, Math.PI * 2);
          targetCtx.stroke();
          targetCtx.beginPath();
          targetCtx.ellipse(-5, -2, 13, 7, -0.5, 0, Math.PI * 2);
          targetCtx.ellipse(6, 4, 12, 6, 0.5, 0, Math.PI * 2);
          targetCtx.fill();
        } else if (emb === 'star') {
          targetCtx.beginPath();
          for (let i = 0; i < 10; i++) {
            const r = i % 2 === 0 ? 26 : 11;
            const a = -Math.PI * 0.5 + (i * Math.PI) / 5;
            if (i === 0) targetCtx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
            else targetCtx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
          }
          targetCtx.closePath();
          targetCtx.fill();
        } else if (emb === 'bolt') {
          targetCtx.beginPath();
          targetCtx.moveTo(6, -26);
          targetCtx.lineTo(-16, 4);
          targetCtx.lineTo(-2, 4);
          targetCtx.lineTo(-8, 26);
          targetCtx.lineTo(16, -4);
          targetCtx.lineTo(2, -4);
          targetCtx.closePath();
          targetCtx.fill();
        } else if (emb === 'shoe') {
          targetCtx.beginPath();
          targetCtx.moveTo(-24, -12);
          targetCtx.lineTo(-8, -12);
          targetCtx.lineTo(6, 4);
          targetCtx.lineTo(26, 6);
          targetCtx.lineTo(26, 16);
          targetCtx.lineTo(-24, 16);
          targetCtx.closePath();
          targetCtx.fill();
        } else if (emb === 'suitcase') {
          targetCtx.strokeRect(-18, -14, 36, 32);
          targetCtx.strokeRect(-8, -24, 16, 10);
          targetCtx.fillRect(-10, -8, 4, 20);
          targetCtx.fillRect(6, -8, 4, 20);
        } else if (emb === 'flame') {
          targetCtx.beginPath();
          targetCtx.moveTo(0, -28);
          targetCtx.quadraticCurveTo(24, -4, 14, 22);
          targetCtx.quadraticCurveTo(0, 30, -14, 22);
          targetCtx.quadraticCurveTo(-24, -4, 0, -28);
          targetCtx.fill();
        } else if (emb === 'bowl' || emb === 'cup') {
          targetCtx.beginPath();
          targetCtx.arc(0, -2, 22, 0, Math.PI);
          targetCtx.closePath();
          targetCtx.fill();
          targetCtx.fillRect(-24, -6, 48, 5);
        } else if (emb === 'watch' || emb === 'ring' || emb === 'globe') {
          targetCtx.beginPath();
          targetCtx.arc(0, 0, 24, 0, Math.PI * 2);
          targetCtx.stroke();
          targetCtx.beginPath();
          targetCtx.arc(0, 0, 10, 0, Math.PI * 2);
          targetCtx.fill();
        } else if (emb === 'heart') {
          targetCtx.beginPath();
          targetCtx.arc(-9, -6, 11, Math.PI, 0);
          targetCtx.arc(9, -6, 11, Math.PI, 0);
          targetCtx.lineTo(0, 22);
          targetCtx.closePath();
          targetCtx.fill();
        } else if (emb === 'wave' || emb === 'swirl') {
          for (let r = -1; r <= 1; r++) {
            targetCtx.beginPath();
            targetCtx.moveTo(-24, r * 11);
            targetCtx.quadraticCurveTo(-12, r * 11 - 10, 0, r * 11);
            targetCtx.quadraticCurveTo(12, r * 11 + 10, 24, r * 11);
            targetCtx.stroke();
          }
        } else if (emb === 'shield') {
          targetCtx.beginPath();
          targetCtx.moveTo(-20, -22);
          targetCtx.lineTo(20, -22);
          targetCtx.lineTo(20, 2);
          targetCtx.lineTo(0, 24);
          targetCtx.lineTo(-20, 2);
          targetCtx.closePath();
          targetCtx.stroke();
          targetCtx.fillRect(-8, -10, 16, 16);
        } else if (emb === 'cross') {
          targetCtx.fillRect(-7, -22, 14, 44);
          targetCtx.fillRect(-22, -7, 44, 14);
        } else if (emb === 'brick' || emb === 'red-box' || emb === 'monogram-sq') {
          targetCtx.fillRect(-26, -26, 52, 52);
          targetCtx.fillStyle = isEmissive ? '#000000' : (prof.bg || '#111827');
          targetCtx.font = '900 28px "Jost", sans-serif';
          targetCtx.fillText((prof.displayTitle || '1U').slice(0, 2).toUpperCase(), 0, 10);
        } else if (emb === 'kanji-seal') {
          targetCtx.fillStyle = '#dc2626';
          targetCtx.fillRect(-26, -26, 52, 52);
          targetCtx.strokeStyle = '#fde68a';
          targetCtx.lineWidth = 2.5;
          targetCtx.strokeRect(-21, -21, 42, 42);
          targetCtx.fillStyle = '#fef08a';
          targetCtx.font = '800 26px "Noto Serif JP", serif';
          targetCtx.fillText('名店', 0, 9);
        } else if (emb === 'music' || emb === 'paw') {
          targetCtx.beginPath();
          targetCtx.arc(0, 4, 14, 0, Math.PI * 2);
          targetCtx.fill();
          targetCtx.beginPath();
          targetCtx.arc(-14, -12, 6, 0, Math.PI * 2);
          targetCtx.arc(0, -18, 6, 0, Math.PI * 2);
          targetCtx.arc(14, -12, 6, 0, Math.PI * 2);
          targetCtx.fill();
        } else {
          // 'geo-bar' / 'monogram-circ' / 'stripe-bar'
          targetCtx.beginPath();
          targetCtx.arc(0, 0, 25, 0, Math.PI * 2);
          targetCtx.stroke();
          targetCtx.font = '800 24px "Jost", sans-serif';
          targetCtx.fillText((prof.displayTitle || '1U')[0], 0, 8);
        }
        targetCtx.restore();

        targetCtx.fillStyle = textCol;
        fillAutoFitText(
          targetCtx,
          prof.displayTitle,
          34,
          mainY,
          maxW * 0.74,
          prof.facadeType === 'luxury-fashion' ? 56 : 62,
          prof.weight,
          prof.fontFamily,
          prof.tracking,
          prof.italic
        );
        if (hasSub) {
          targetCtx.fillStyle = accCol;
          fillAutoFitText(
            targetCtx,
            prof.subTag,
            34,
            146,
            maxW * 0.72,
            20,
            '700',
            '"Jost", sans-serif',
            5,
            false
          );
        }
        targetCtx.shadowBlur = 0;
        targetCtx.shadowOffsetY = 0;
        break;
      }
    }
    targetCtx.restore();
  };

  drawAuthenticBrand(ctx, false);
  if (hasRealEmissive) drawAuthenticBrand(ctxE, true);
  ctx.restore();
  if (hasRealEmissive) ctxE.restore();
  return prof;
}

const fasciaCache = new Map();
export function createStorefrontFasciaTexture(store, fasciaHeight = 1.48, { cache = false } = {}) {
  if (cache && fasciaCache.has(store.id)) return fasciaCache.get(store.id);

  // Smart width-proportional crisp sizing: >= 50-80 px/m everywhere while cutting transient raster churn 4x!
  const sw = store.width || 16;
  const baseW = sw > 26 ? 1536 : sw > 12 ? 1024 : 512;
  const baseH = sw > 26 ? 192 : 128;
  const tScale = getTierTexScale();
  const outW = Math.max(384, Math.round((baseW * tScale) / 64) * 64);
  const outH = Math.max(96, Math.round((baseH * tScale) / 32) * 32);

  const cA = document.createElement('canvas');
  cA.width = outW;
  cA.height = outH;
  const ctx = cA.getContext('2d', { willReadFrequently: true });

  const cE = document.createElement('canvas');
  cE.width = outW;
  cE.height = outH;
  const ctxE = cE.getContext('2d', { willReadFrequently: true });

  paintStorefrontFascia(ctx, store, outW, outH, { ctxE, fasciaHeight });

  const out = {
    map: finalizeSignageTexture(cA, { srgb: true, tag: 'fascia-standalone' }),
    emissiveMap: finalizeSignageTexture(cE, { srgb: true, tag: 'fascia-em-standalone' })
  };
  if (cache) fasciaCache.set(store.id, out);
  return out;
}
export const createStorefrontSignTexture = createStorefrontFasciaTexture;

/**
 * Photorealistic Architectural Real 1 Utama Store Interior Panorama Texture (1024x512)
 * Projected cleanly onto ALL 3 interior walls (back, left, right) of a wide-open continuous 3D store room!
 * ZERO flat neon MS-Paint color blocks — real recessed shelf lighting, muted luxury/editorial palettes & depth!
 */
const HERO_BACKWALL_KEYS = new Set([
  'int-parkson', 'int-chanel', 'int-coach', 'int-sephora', 'int-ms-flagship',
  'int-hooga', 'int-putien', 'int-res-toe-run', 'int-popmart', 'int-cinema',
  'int-tangoo', 'int-xixili', 'int-starbucks', 'int-aeon-dept', 'int-jaya-grocer',
  'int-hp-store', 'int-vivo-store', 'int-mrdiy'
]);
const interiorBackCache = new Map();
let sharedBackwallAtlas = null;
function getSharedBackwallAtlas() {
  if (!sharedBackwallAtlas) {
    sharedBackwallAtlas = createUnifiedSignageAtlas({
      atlasW: 2048,
      atlasH: 2048,
      pad: 4,
      alphaEmissive: false,
      isSignage: true,
      fillBg: '#1c1f26',
      tag: 'backwall-mega-atlas'
    });
  }
  return sharedBackwallAtlas;
}

export function createStoreInteriorBackwallTexture(store) {
  const uName = (store.name || '').toUpperCase();
  const prof = getStoreBrandProfile(store);
  const st = store.style || 'fashion';
  const tScale = getTierTexScale();

  const fidelityBackwall = getFidelityBackwallPainter(store, prof);
  if (
    fidelityBackwall &&
    !BLOCKED_DUAL_BRAND_FIDELITY_KEYS.has(fidelityBackwall.key) &&
    !SUPERSEDED_FIDELITY_BACKWALL_KEYS.has(fidelityBackwall.key)
  ) {
    const fKey = `fidelity-bw:${fidelityBackwall.key}`;
    if (interiorBackCache.has(fKey)) return interiorBackCache.get(fKey);
    const outW = tScale <= 0.55 ? 384 : 512;
    const outH = outW >> 1;
    let painted = false;
    const view = getSharedBackwallAtlas().paintDirectAsTextureView(outW, outH, (fCtx, lw, lh) => {
      fCtx.save();
      fCtx.scale(lw / 1024, lh / 512);
      try {
        painted = fidelityBackwall.painter(fCtx, 1024, 512, store, prof) === true;
      } catch (err) {
        console.warn(`[Fidelity:graphics] Backwall painter "${fidelityBackwall.key}" failed:`, err);
      }
      fCtx.restore();
    });
    if (painted) {
      interiorBackCache.set(fKey, view);
      return view;
    }
  }

  let key = prof.isLight ? 'int-apparel-light' : 'int-apparel-dark';
  if (uName.includes('TGV') || uName.includes('IMAX') || uName.includes('GSC') || uName.includes('PJPAC') || uName.includes('CINEMA') || st === 'cinema') key = 'int-cinema';
  else if (uName.includes('PARKSON')) key = 'int-parkson';
  else if (uName.includes('CHANEL')) key = 'int-chanel';
  else if (uName.includes('COACH')) key = 'int-coach';
  else if (uName.includes('SEPHORA') || st === 'sephora') key = 'int-sephora';
  else if (uName.includes('COTTON ON')) key = 'int-cotton-on';
  else if (uName.includes('URBAN REVIVO')) key = 'int-urban-revivo';
  else if (uName.includes('MICHAEL KORS')) key = 'int-michael-kors';
  else if (uName.includes('MARKS & SPENCER')) key = 'int-ms-flagship';
  else if (uName.includes('XIXILI')) key = 'int-xixili';
  else if (/\bHP\b/.test(uName) || uName.includes('HP EXPERIENCE')) key = 'int-hp-store';
  else if (uName.includes('36 CHINESE') || uName.includes('36 YITING')) key = 'int-chinese-36';
  else if (uName.includes('VIVO')) key = 'int-vivo-store';
  else if (uName.includes('TANGOO')) key = 'int-tangoo';
  else if (uName.includes('XZQT')) key = 'int-xzqt';
  else if (uName.includes('STARBUCKS')) key = 'int-starbucks';
  else if (uName.includes('JAYA GROCER') || (uName.includes('AEON') && (store.floor === 0 || uName.includes('SUPERMARKET')) && !uName.includes('BAKERY'))) key = 'int-jaya-grocer';
  else if (uName.includes('AEON BAKERY')) key = 'int-bakery';
  else if (uName.includes('AEON')) key = 'int-aeon-dept';
  else if (uName.includes('MELVITA')) key = 'int-melvita';
  else if (uName.includes('HOOGA')) key = 'int-hooga';
  else if (uName.includes('PUTIEN')) key = 'int-putien';
  else if (uName.includes('RES|TOE|RUN')) key = 'int-res-toe-run';
  else if (/TOYS\s*["“”']?R["“”']?\s*US/.test(uName)) key = 'int-toysrus';
  else if (uName.includes('POP MART')) key = 'int-popmart';
  else if (uName.includes('TOP TOY')) key = 'int-toptoy';
  else if (uName.includes('CHAGEE') || uName.includes('霸王茶姬') || uName.includes('HEYTEA') || uName.includes('MIXUE') || uName.includes('LLAOLLAO') || uName.includes('TEALIVE') || uName.includes('GONG CHA') || uName.includes('KOI') || uName.includes('XING FU TANG') || uName.includes('BOOST') || uName.includes('BASKIN') || uName.includes('GODIVA') || uName.includes('ROYCE') || uName.includes('CHEEVIT') || uName.includes('CÔNG CÀ PHÊ') || uName.includes('INSIDE SCOOP')) key = 'int-teahouse-dessert';
  else if (uName.includes('SALON DU CHOCOLAT') || uName.includes('TOKYO SECRET') || uName.includes('THEATRE CAF') || uName.includes('SHOJIKIYA') || uName.includes('ZUS') || uName.includes('COME TRUE') || uName.includes('LAVENDER') || uName.includes('LA BOHEME') || uName.includes('FAMOUS AMOS') || uName.includes('GARRETT') || uName.includes('TIM HORTONS') || uName.includes('PATCHI') || uName.includes('GIGI COFFEE') || uName.includes('AUNTIE ANNE') || uName.includes('CINNABON') || uName.includes('SUN MOULIN') || uName.includes('BAKER') || uName.includes('MIL TOAST') || uName.includes('BAGEL') || uName.includes('VERRONA') || uName.includes('SECRET RECIPE') || uName.includes('CHÂTERAISÉ') || uName.includes('CHATERAISE') || uName.includes('YONG SHENG') || uName.includes('JUNGLE HOUSE') || uName.includes('BEE CHENG HIANG') || st === 'bakery' || st === 'cafe' || st === 'popcorn') key = 'int-bakery';
  else if (uName.includes('BURGER KING') || uName.includes('SHAKE SHACK') || uName.includes('KFC') || uName.includes('TEXAS CHICKEN') || uName.includes('SUBWAY') || uName.includes('A&W') || uName.includes('PIZZA HUT') || uName.includes('STUFF’D') || uName.includes("STUFF'D") || uName.includes('RICHEESE')) key = 'int-western-qsr';
  else if (uName.includes('HAIDILAO') || uName.includes('HAI DI LAO') || uName.includes('SHABU') || uName.includes('SUKI-YA') || uName.includes('FEI FAN') || uName.includes('HOTPOT')) key = 'int-hotpot';
  else if (uName.includes('TANYU') || uName.includes('探鱼')) key = 'int-tanyu';
  else if (uName.includes('ANTE') || uName.includes('CHILI') || uName.includes('NANDO') || uName.includes('TGI FRIDAYS') || uName.includes('ASTONS') || uName.includes('MARCO') || uName.includes('FISH & CO') || uName.includes('MORGANFIELD') || uName.includes('TONY ROMA') || uName.includes('ITALIANNIES')) key = 'int-western-dining';
  else if (uName.includes('IPPUDO') || uName.includes('SUSHI') || uName.includes('MENYA') || uName.includes('ROCKU') || uName.includes('MAKII') || uName.includes('RAKUTEN') || uName.includes('TONKATSU') || uName.includes('YAYOI') || uName.includes('MARUGAME') || uName.includes('BHC') || uName.includes('KYOCHON') || uName.includes('MODU') || uName.includes('SHIN JJAJANG') || uName.includes('HANSANG') || uName.includes('WANG DONKAS') || st === 'japanese' || st === 'korean') key = 'int-japanese-dining';
  else if (uName.includes('TEH TARIK') || uName.includes('ORIENTAL KOPI') || uName.includes('MADAM KWAN') || uName.includes('NYONYA COLORS') || uName.includes('FOOD DISTRICT') || uName.includes('RICH KOPITIAM') || uName.includes('YAT YAT SENG') || uName.includes('LITTLE CRAVINGS') || uName.includes('WONG KOK') || uName.includes('FOOD STREET') || uName.includes('THE FISH BOWL') || uName.includes('DIN TAI FUNG') || uName.includes('PUTIEN') || uName.includes('DRAGON-I') || uName.includes('YUN NANS') || uName.includes('TAI ER') || uName.includes('GO UNIQUE') || uName.includes('CHICKEN RICE') || uName.includes('MALATANG') || uName.includes('WOK HEY') || uName.includes('WONDERMAMA') || uName.includes('CILI KAMPUNG') || uName.includes('PHỞ') || uName.includes('ABSOLUTE THAI') || uName.includes('JATUJAK') || uName.includes('PASAR EATAI') || uName.includes('NOODLE SHACK') || uName.includes('JOHNNY') || uName.includes('TAI HO JIAK') || uName.includes('WAY 曜') || st === 'dining' || st === 'kopitiam') key = 'int-chinese-asian';
  else if (uName.includes('WANGSA BOWL') || (uName.includes('BOWL') && st === 'arcade')) key = 'int-bowling';
  else if (uName.includes('GAMER')) key = 'int-gaming';
  else if (uName.includes('ROLLERWA') || uName.includes('GAME ON') || uName.includes('MISSION Q') || uName.includes('VRFUN') || uName.includes('CROSS FIRE') || st === 'arcade') key = 'int-gameon';
  else if (uName.includes('NEXT GEN') || uName.includes('NEXTGEN') || uName.includes('TAISHI') || uName.includes('TOY CATCHER') || uName.includes('POP MART') || uName.includes('TOP TOY') || uName.includes('MINISO') || uName.includes('LEGO') || uName.includes('TOYS') || uName.includes('MOTHERCARE') || uName.includes('BABYSHOP') || uName.includes('PLAYTIME') || uName.includes('WILFORD') || uName.includes('HOBILITY') || uName.includes('TREEHOUSE') || uName.includes('KEDAI PERMAINAN') || uName.includes('KAFE PERMAINAN') || uName.includes('KIDDO') || uName.includes('GAAGOOKIDS') || st === 'toys') key = 'int-toys-bright';
  else if (uName.includes('PJPAC') || uName.includes('TGV') || uName.includes('GSC') || st === 'cinema') key = 'int-cinema';
  else if (uName.includes('CELEBRITY FITNESS') || st === 'gym') key = 'int-gym';
  else if (uName.includes('MR. D.I.Y') || uName.includes('MR DIY')) key = 'int-mrdiy';
  else if (uName.includes('POPULAR') || st === 'books') key = 'int-bookstore';
  else if (uName.includes('NEAL')) key = 'int-neals-yard';
  else if (uName.includes('LE CREUSET') || st === 'kitchenware') key = 'int-kitchenware';
  else if (uName.includes('CUCKOO') || uName.includes('COWAY') || uName.includes('BREO') || uName.includes('NESPRESSO')) key = 'int-wellness-appliance';
  else if (uName.includes('DYSON') || uName.includes('DREAME')) key = 'int-home-appliance';
  else if (uName.includes('GINTELL') || uName.includes('ITSU') || uName.includes('OSIM') || uName.includes('OGAWA')) key = 'int-massage-wellness';
  else if (uName.includes('OWNDAYS') || uName.includes('FOCUS POINT') || uName.includes('OPTICAL')) key = 'int-optical';
  else if (uName.includes('LAMY')) key = 'int-stationery';
  else if ((!uName.includes('CHOCOLAT') && uName.includes('SALON')) || uName.includes('NUMBER 76') || uName.includes('A-SALOON') || uName.includes('PEEK-A-BOO') || uName.includes('COCODRY') || uName.includes('STRIP') || uName.includes('BROWHAUS') || uName.includes('ASTERSPRING') || uName.includes('BEAUMEDICA') || uName.includes('HONEYPOT') || uName.includes('REHAT') || uName.includes('DR. KYO') || uName.includes('MONSOON-ID') || /NAIL\s*(SHOP|PARLOUR)|\bNAIL\b/.test(uName) || uName.includes('SOTHYS') || uName.includes('SIAM OASIS') || uName.includes('VICTORIA FACELIFT')) key = 'int-salon-spa';
  else if (uName.includes('TUTU TOE') || uName.includes('SONATA')) key = 'int-dance-studio';
  else if (uName.includes('ON AIR') || uName.includes('AFORADIO') || uName.includes('YAMAHA') || uName.includes('DIVA KARAOKE')) key = 'int-radio-music';
  else if (uName.includes('SEALANTIS')) key = 'int-sealantis';
  else if (uName.includes('FLOWRIDER')) key = 'int-flowrider';
  else if ((!uName.includes('TGV') && uName.includes('MAYBANK')) || uName.includes('CIMB') || uName.includes('HSBC') || uName.includes('AL-TAMIJ') || uName.includes('AEROLINE') || st === 'transit') key = 'int-bank';
  else if (uName.includes('GUARDIAN') || uName.includes('WATSONS') || uName.includes('CARING') || uName.includes('IJN') || uName.includes('BMS ORGANICS') || /\bCU\b/.test(uName)) key = 'int-pharmacy';
  else if (uName.includes('KENS APOTHECARY') || uName.includes('CLARINS') || uName.includes('BATH & BODY') || uName.includes('AESOP') || uName.includes('BELIF') || uName.includes('PURAS') || uName.includes('EU YAN SANG') || uName.includes('LO HONG KA')) key = 'int-apothecary';
  else if (uName.includes('SEPHORA') || uName.includes('CHANEL') || uName.includes('OCCITANE') || uName.includes('LANCÔME') || uName.includes('YSL') || uName.includes('M·A·C') || uName.includes('SA SA') || uName.includes('SHINS') || uName.includes('SELECTIV') || uName.includes('VANZO') || uName.includes('VICTORIA') || uName.includes('SHU UEMURA') || uName.includes('LANEIGE') || uName.includes('FACE SHOP') || st === 'sephora' || st === 'beauty') key = 'int-beauty-cosmetics';
  else if (uName.includes('SWAROVSKI') || uName.includes('PANDORA') || uName.includes('ROLEX') || uName.includes('TUDOR') || uName.includes('LOVE & CO') || uName.includes('CORTINA') || uName.includes('SWISS WATCH') || uName.includes('TAG HEUER') || uName.includes('DEGEM') || uName.includes('TOMEI') || uName.includes('OPULENCE') || uName.includes('DIAMOND & PLATINUM') || uName.includes('INFINITE WATCH') || uName.includes('WAH CHAN') || uName.includes('SK JEWELLERY') || uName.includes('TSL') || uName.includes('ROYAL SELANGOR') || uName.includes('WATATIME') || uName.includes('ECESIS') || uName.includes('TIMEKEEPER') || uName.includes('CRYSTAL CORNER') || uName.includes('DZI KINGDOM')) key = 'int-jewellery';
  else if (uName.includes('SAMSONITE') || uName.includes('WINTER TIME') || uName.includes('HYPERGEAR') || uName.includes('TOMTOC') || uName.includes('KIPLING')) key = 'int-luggage';
  else if (uName.includes('ALDO') || uName.includes('TOMAZ') || uName.includes('BATA') || uName.includes('GEOX') || uName.includes('CHARLES & KEITH') || uName.includes('CLARKS') || uName.includes('ECCO') || uName.includes('VINCCI') || uName.includes('CHRISTY NG') || uName.includes('SOMETIME') || uName.includes('BIRKENSTOCK') || uName.includes('SKECHERS') || uName.includes('FOOT LOCKER') || uName.includes('CONVERSE') || uName.includes('RES|TOE|RUN') || uName.includes('FIPPER') || uName.includes('STEVE MADDEN') || uName.includes('COACH') || uName.includes('FURLA') || uName.includes('BRAUN BÜFFEL') || uName.includes('BRAUN BUFFEL') || uName.includes('SUPERGA')) key = 'int-footwear';
  else if (uName.includes('NITORI') || uName.includes('DAISO') || uName.includes('HARMONY') || uName.includes('KAISON') || uName.includes('GETHÁ') || uName.includes('SIGNATURE') || uName.includes('MUJI')) key = 'int-minimalist-home';
  else if (uName.includes('CELLINI') || uName.includes('STANZO') || uName.includes('XZQT') || uName.includes('CALLIGARIS') || uName.includes('NATUZZI') || st === 'furniture') key = 'int-cellini';
  else if (uName.includes('LEDGE') || uName.includes('KAKISENI') || uName.includes('PANORAMIC MRT') || uName.includes('NERO EVENT') || uName.includes('SKYWALKER') || st === 'gallery') key = 'int-gallery';
  else if (uName.includes('MACHINES') || uName.includes('HARVEY NORMAN') || uName.includes('SAMSUNG') || uName.includes('BEST DENKI') || uName.includes('ALL IT') || uName.includes('HUAWEI') || uName.includes('OPPO') || uName.includes('HONOR') || uName.includes('XIAOMI') || uName.includes('ITONE') || uName.includes('CELCOMDIGI') || uName.includes('REMAX') || uName.includes('TRAPO') || uName.includes('DENZA') || uName.includes('MONTIGO') || st === 'tech') key = 'int-tech';
  else if (uName.includes('NIKE') || uName.includes('ADIDAS') || uName.includes('PUMA') || uName.includes('UNDER ARMOUR') || uName.includes('DECATHLON') || uName.includes('OUTSIDE') || uName.includes('NORTH FACE') || uName.includes('SPORTSDIRECT') || uName.includes('JD SPORTS') || uName.includes('ASICS') || uName.includes('NEW BALANCE') || uName.includes('SALOMON') || uName.includes('ANTA') || uName.includes('SPEEDO') || uName.includes('RIP CURL') || uName.includes('QUIKSILVER') || uName.includes('LI-NING') || uName.includes('MVP SPORTS') || uName.includes('TANGOO') || uName.includes('CAMP5') || uName.includes('WINDLAB') || st === 'sports') key = 'int-sports';
  else if (st === 'supermarket') key = 'int-jaya-grocer';
  else if (uName.includes('UNIQLO') || uName.includes('PARKSON') || uName.includes('TOMMY') || uName.includes('H&M') || uName.includes('BRANDS OUTLET') || uName.includes('IORA') || uName.includes('NICHII') || uName.includes('URBAN REVIVO') || uName.includes('MICHAEL KORS') || uName.includes('KEDAI BLESS') || uName.includes('MARKS & SPENCER') || uName.includes('BRITISHINDIA') || uName.includes('NAELOFAR') || uName.includes('BUTTONSCARVES') || uName.includes('SANS & SANS') || uName.includes('STYLE BY BEGA') || uName.includes('MELANGÉ')) key = 'int-apparel-light';
  else key = 'int-apparel-dark';

  if (interiorBackCache.has(key)) return interiorBackCache.get(key);

  const W = 1024;
  const H = 512;
  const isHeroBw = HERO_BACKWALL_KEYS.has(key);
  const bwW = tScale <= 0.55 ? (isHeroBw ? 512 : 384) : (isHeroBw ? 768 : 512);
  const bwH = bwW >> 1;
  const tex = getSharedBackwallAtlas().paintDirectAsTextureView(bwW, bwH, (ctx, lw, lh) => {
    ctx.save();
    ctx.scale(lw / W, lh / H);
    _paintBackwallBody(ctx, W, H, key, prof);
    ctx.restore();
  });
  interiorBackCache.set(key, tex);
  return tex;
}

function _paintBackwallBody(ctx, W, H, key, prof) {

  const fillWall = (topCol, botCol) => {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, topCol);
    g.addColorStop(1, botCol);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  };

  // Helper: photorealistic illuminated recessed architectural niche with soft cast shelf shadows & muted curated items
  const drawLitNiche = (nx, ny, nw, nh, wallCol, shelfCol, itemPal, rows = 4) => {
    // Deep recessed niche shadow
    ctx.fillStyle = 'rgba(10, 12, 16, 0.42)';
    ctx.fillRect(nx - 6, ny - 6, nw + 12, nh + 12);
    const ng = ctx.createLinearGradient(nx, ny, nx, ny + nh);
    ng.addColorStop(0, '#fff7e6');
    ng.addColorStop(0.14, wallCol);
    ng.addColorStop(1, '#1b1d22');
    ctx.fillStyle = ng;
    ctx.fillRect(nx, ny, nw, nh);

    const rowH = nh / (rows + 0.5);
    for (let r = 1; r <= rows; r++) {
      const sy = ny + r * rowH;
      // Warm under-shelf indirect LED glow
      const lg = ctx.createLinearGradient(nx, sy, nx, sy + 22);
      lg.addColorStop(0, 'rgba(255, 234, 194, 0.36)');
      lg.addColorStop(1, 'rgba(255, 234, 194, 0.0)');
      ctx.fillStyle = lg;
      ctx.fillRect(nx + 4, sy + 5, nw - 8, 20);

      // Sleek architectural shelf ledge
      ctx.fillStyle = shelfCol;
      ctx.fillRect(nx + 4, sy, nw - 8, 6);

      // Subtle curated products / folded garments / amber skincare bottles (muted real tones, ZERO neon squares!)
      const cols = Math.max(3, Math.floor((nw - 24) / 26));
      for (let i = 0; i < cols; i++) {
        if (hash2(nx + i * 7, r * 13) < 0.22) continue;
        const ix = nx + 14 + i * ((nw - 28) / cols);
        const iw = 10 + hash2(i, r + nx) * 10;
        const ih = 14 + hash2(r, i + ny) * Math.min(24, rowH * 0.48);
        ctx.fillStyle = itemPal[(i + r + Math.floor(nx)) % itemPal.length];
        ctx.fillRect(ix, sy - ih, iw, ih);
        // Subtle specular highlight on bottle/box edge
        ctx.fillStyle = 'rgba(255,255,255,0.22)';
        ctx.fillRect(ix + 1, sy - ih + 1, 2, ih - 2);
      }
    }
  };

  // Helper: multi-layered softly shaded luxury editorial fashion portrait inside a backlit lightbox (ZERO crude 2-ellipse cartoon faces!)
  const drawEditorialPortrait = (px, py, pw, ph, opts = {}) => {
    const bgTop = opts.bgTop || '#faf7f2';
    const bgBot = opts.bgBot || '#dfd8ce';
    const hairDark = opts.hairDark || '#1b1716';
    const hairMid = opts.hairMid || '#362d2a';
    const skinLight = opts.skinLight || '#f7e5d8';
    const skinMid = opts.skinMid || '#e2bea8';
    const skinShadow = opts.skinShadow || '#c2937c';
    const lipCol = opts.lipCol || '#a83344';
    const outfitCol = opts.outfitCol || '#17171b';
    const outfitHighlight = opts.outfitHighlight || '#32323a';

    ctx.save();
    ctx.beginPath();
    ctx.rect(px, py, pw, ph);
    ctx.clip();

    // Softly lit studio cyclorama backdrop with editorial radial key-light falloff
    const bgG = ctx.createLinearGradient(px, py, px, py + ph);
    bgG.addColorStop(0, bgTop);
    bgG.addColorStop(1, bgBot);
    ctx.fillStyle = bgG;
    ctx.fillRect(px, py, pw, ph);

    const cx = px + pw * 0.48;
    const cy = py + ph * 0.44;
    const sc = Math.min(pw / 280, ph / 340);

    const studioKey = ctx.createRadialGradient(cx - 28 * sc, cy - 34 * sc, 10 * sc, cx, cy, 185 * sc);
    studioKey.addColorStop(0, 'rgba(255, 252, 245, 0.72)');
    studioKey.addColorStop(0.65, 'rgba(255, 248, 238, 0.16)');
    studioKey.addColorStop(1, 'rgba(25, 20, 18, 0.12)');
    ctx.fillStyle = studioKey;
    ctx.fillRect(px, py, pw, ph);

    // Back cascading studio hair volume (soft layered waves, not a hard oval)
    const hairG = ctx.createLinearGradient(cx - 86 * sc, cy - 92 * sc, cx + 82 * sc, cy + 120 * sc);
    hairG.addColorStop(0, hairMid);
    hairG.addColorStop(0.5, hairDark);
    hairG.addColorStop(1, '#100e0e');
    ctx.fillStyle = hairG;
    ctx.beginPath();
    ctx.moveTo(cx - 64 * sc, cy - 28 * sc);
    ctx.bezierCurveTo(cx - 88 * sc, cy - 98 * sc, cx + 82 * sc, cy - 102 * sc, cx + 68 * sc, cy - 20 * sc);
    ctx.bezierCurveTo(cx + 82 * sc, cy + 48 * sc, cx + 66 * sc, cy + 108 * sc, cx + 38 * sc, cy + 132 * sc);
    ctx.lineTo(cx - 56 * sc, cy + 132 * sc);
    ctx.bezierCurveTo(cx - 84 * sc, cy + 92 * sc, cx - 80 * sc, cy + 32 * sc, cx - 64 * sc, cy - 28 * sc);
    ctx.closePath();
    ctx.fill();

    // Sculpted haute-couture tailored shoulder / silk collar drape
    const coatG = ctx.createLinearGradient(cx - 115 * sc, cy + 105 * sc, cx + 115 * sc, py + ph);
    coatG.addColorStop(0, outfitHighlight);
    coatG.addColorStop(0.55, outfitCol);
    coatG.addColorStop(1, '#0b0b0e');
    ctx.fillStyle = coatG;
    ctx.beginPath();
    ctx.moveTo(cx - 118 * sc, py + ph + 12);
    ctx.bezierCurveTo(cx - 112 * sc, cy + 112 * sc, cx - 54 * sc, cy + 88 * sc, cx - 22 * sc, cy + 82 * sc);
    ctx.lineTo(cx + 24 * sc, cy + 82 * sc);
    ctx.bezierCurveTo(cx + 62 * sc, cy + 88 * sc, cx + 114 * sc, cy + 112 * sc, cx + 122 * sc, py + ph + 12);
    ctx.closePath();
    ctx.fill();

    // Slender shaded neck + collarbone highlight
    const neckG = ctx.createLinearGradient(cx - 26 * sc, cy + 48 * sc, cx + 28 * sc, cy + 98 * sc);
    neckG.addColorStop(0, skinMid);
    neckG.addColorStop(0.45, skinLight);
    neckG.addColorStop(1, skinShadow);
    ctx.fillStyle = neckG;
    ctx.beginPath();
    ctx.moveTo(cx - 20 * sc, cy + 40 * sc);
    ctx.lineTo(cx + 20 * sc, cy + 40 * sc);
    ctx.quadraticCurveTo(cx + 24 * sc, cy + 80 * sc, cx + 38 * sc, cy + 104 * sc);
    ctx.quadraticCurveTo(cx, cy + 122 * sc, cx - 36 * sc, cy + 104 * sc);
    ctx.quadraticCurveTo(cx - 22 * sc, cy + 80 * sc, cx - 20 * sc, cy + 40 * sc);
    ctx.closePath();
    ctx.fill();

    // Soft chin cast shadow onto neck
    ctx.fillStyle = 'rgba(110, 68, 52, 0.24)';
    ctx.beginPath();
    ctx.ellipse(cx, cy + 56 * sc, 21 * sc, 11 * sc, 0, 0, Math.PI * 2);
    ctx.fill();

    // Sculpted editorial jawline & softly lit cheek/forehead plane
    const faceG = ctx.createRadialGradient(cx - 14 * sc, cy - 16 * sc, 6 * sc, cx + 6 * sc, cy + 4 * sc, 68 * sc);
    faceG.addColorStop(0, skinLight);
    faceG.addColorStop(0.58, skinMid);
    faceG.addColorStop(1, skinShadow);
    ctx.fillStyle = faceG;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 58 * sc);
    ctx.bezierCurveTo(cx + 42 * sc, cy - 58 * sc, cx + 48 * sc, cy - 10 * sc, cx + 38 * sc, cy + 20 * sc);
    ctx.bezierCurveTo(cx + 29 * sc, cy + 45 * sc, cx + 12 * sc, cy + 56 * sc, cx, cy + 56 * sc);
    ctx.bezierCurveTo(cx - 12 * sc, cy + 56 * sc, cx - 29 * sc, cy + 45 * sc, cx - 38 * sc, cy + 20 * sc);
    ctx.bezierCurveTo(cx - 48 * sc, cy - 10 * sc, cx - 42 * sc, cy - 58 * sc, cx, cy - 58 * sc);
    ctx.closePath();
    ctx.fill();

    // Soft cheekbone luminous blush & studio nose bridge highlight
    for (const side of [-1, 1]) {
      const chG = ctx.createRadialGradient(cx + side * 20 * sc, cy + 12 * sc, 2, cx + side * 20 * sc, cy + 12 * sc, 18 * sc);
      chG.addColorStop(0, 'rgba(218, 128, 122, 0.24)');
      chG.addColorStop(1, 'rgba(218, 128, 122, 0)');
      ctx.fillStyle = chG;
      ctx.beginPath();
      ctx.arc(cx + side * 20 * sc, cy + 12 * sc, 18 * sc, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = 'rgba(255, 250, 245, 0.45)';
    ctx.beginPath();
    ctx.ellipse(cx - 2 * sc, cy + 2 * sc, 3.2 * sc, 14 * sc, -0.05, 0, Math.PI * 2);
    ctx.fill();

    // Subtle arched brows & editorial gaze lashes
    ctx.strokeStyle = 'rgba(42, 30, 26, 0.72)';
    ctx.lineCap = 'round';
    for (const side of [-1, 1]) {
      ctx.lineWidth = Math.max(1.2, 2.2 * sc);
      ctx.beginPath();
      ctx.moveTo(cx + side * 9 * sc, cy - 16 * sc);
      ctx.quadraticCurveTo(cx + side * 20 * sc, cy - 22 * sc, cx + side * 31 * sc, cy - 15 * sc);
      ctx.stroke();

      // Upper lash line & subtle iris shadow
      ctx.lineWidth = Math.max(1.1, 2.0 * sc);
      ctx.beginPath();
      ctx.moveTo(cx + side * 11 * sc, cy - 5 * sc);
      ctx.quadraticCurveTo(cx + side * 19 * sc, cy - 9 * sc, cx + side * 28 * sc, cy - 5 * sc);
      ctx.stroke();
      ctx.fillStyle = 'rgba(34, 24, 22, 0.78)';
      ctx.beginPath();
      ctx.arc(cx + side * 19 * sc, cy - 4 * sc, 3.0 * sc, 0, Math.PI * 2);
      ctx.fill();
    }

    // Soft sculpted couture lips
    ctx.fillStyle = lipCol;
    ctx.beginPath();
    ctx.moveTo(cx - 14 * sc, cy + 29 * sc);
    ctx.quadraticCurveTo(cx - 5 * sc, cy + 23 * sc, cx, cy + 26 * sc);
    ctx.quadraticCurveTo(cx + 5 * sc, cy + 23 * sc, cx + 14 * sc, cy + 29 * sc);
    ctx.quadraticCurveTo(cx, cy + 38 * sc, cx - 14 * sc, cy + 29 * sc);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 232, 226, 0.35)';
    ctx.beginPath();
    ctx.ellipse(cx, cy + 31.5 * sc, 6 * sc, 1.8 * sc, 0, 0, Math.PI * 2);
    ctx.fill();

    // Side-swept glossy editorial hair sheen framing brow & temple
    ctx.fillStyle = hairDark;
    ctx.beginPath();
    ctx.moveTo(cx - 46 * sc, cy - 32 * sc);
    ctx.quadraticCurveTo(cx - 22 * sc, cy - 68 * sc, cx + 18 * sc, cy - 62 * sc);
    ctx.quadraticCurveTo(cx - 12 * sc, cy - 46 * sc, cx - 36 * sc, cy - 10 * sc);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 244, 232, 0.22)';
    ctx.lineWidth = Math.max(1.5, 3.2 * sc);
    ctx.beginPath();
    ctx.arc(cx - 6 * sc, cy - 32 * sc, 48 * sc, -Math.PI * 0.85, -Math.PI * 0.18);
    ctx.stroke();

    ctx.restore();
  };

  // Helper: dressed luxury retail boutique mannequin on architectural plinth (soft lighting, tailored drapery)
  const drawBoutiqueMannequin = (mx, baseY, sc, outfitCol, accentCol, standCol = '#c8a66a') => {
    ctx.save();
    // Soft floor contact shadow on plinth
    ctx.fillStyle = 'rgba(20, 18, 16, 0.22)';
    ctx.beginPath();
    ctx.ellipse(mx, baseY, 26 * sc, 6 * sc, 0, 0, Math.PI * 2);
    ctx.fill();
    // Brushed metal stand stem & base plate
    ctx.fillStyle = standCol;
    ctx.fillRect(mx - 2.5 * sc, baseY - 56 * sc, 5 * sc, 56 * sc);
    ctx.fillRect(mx - 18 * sc, baseY - 4 * sc, 36 * sc, 5 * sc);
    // Tailored skirt / coat lower drape
    const drapeG = ctx.createLinearGradient(mx - 24 * sc, baseY - 126 * sc, mx + 24 * sc, baseY - 36 * sc);
    drapeG.addColorStop(0, outfitCol);
    drapeG.addColorStop(1, accentCol);
    ctx.fillStyle = drapeG;
    ctx.beginPath();
    ctx.moveTo(mx - 15 * sc, baseY - 118 * sc);
    ctx.lineTo(mx + 15 * sc, baseY - 118 * sc);
    ctx.lineTo(mx + 26 * sc, baseY - 32 * sc);
    ctx.lineTo(mx - 26 * sc, baseY - 32 * sc);
    ctx.closePath();
    ctx.fill();
    // Sculpted blazer / dress bodice & shoulders
    ctx.fillStyle = outfitCol;
    ctx.beginPath();
    ctx.moveTo(mx - 22 * sc, baseY - 178 * sc);
    ctx.quadraticCurveTo(mx, baseY - 188 * sc, mx + 22 * sc, baseY - 178 * sc);
    ctx.lineTo(mx + 15 * sc, baseY - 116 * sc);
    ctx.lineTo(mx - 15 * sc, baseY - 116 * sc);
    ctx.closePath();
    ctx.fill();
    // Belted waist detail & lapel highlight
    ctx.fillStyle = standCol;
    ctx.fillRect(mx - 15 * sc, baseY - 124 * sc, 30 * sc, 5 * sc);
    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.lineWidth = Math.max(1.2, 2 * sc);
    ctx.beginPath();
    ctx.moveTo(mx - 6 * sc, baseY - 180 * sc);
    ctx.lineTo(mx, baseY - 148 * sc);
    ctx.lineTo(mx + 6 * sc, baseY - 180 * sc);
    ctx.stroke();
    // Neck & matte cream sculptural mannequin head
    ctx.fillStyle = '#ece5da';
    ctx.fillRect(mx - 4.5 * sc, baseY - 194 * sc, 9 * sc, 16 * sc);
    ctx.beginPath();
    ctx.ellipse(mx, baseY - 208 * sc, 11 * sc, 15 * sc, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  if (key === 'int-miniso') {
    // AUTHENTIC 1 UTAMA MINISO "ALL-PINK" IP FLAGSHIP INTERIOR (Soft pastel pink & glossy white shelving packed with plushies!)
    fillWall('#fdf2f8', '#fce7f3');
    ctx.fillStyle = '#ec4899';
    ctx.fillRect(0, 0, W, 62);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'MINISO  •  ALL-PINK IP FLAGSHIP  •  SANRIO  •  DISNEY  •  PLUSHIES', W * 0.5, 42, W - 80, 20, '700', '"Jost", sans-serif', 4);
    const minisoPal = ['#f472b6', '#93c5fd', '#fde047', '#86efac', '#d8b4fe', '#fda4af', '#ffffff'];
    for (let b = 0; b < 4; b++) {
      drawLitNiche(22 + b * 250, 78, 224, 316, '#fff1f7', '#f9a8d4', minisoPal, 5);
    }
    ctx.fillStyle = '#fbcfe8';
    ctx.fillRect(0, 412, W, 100);
    ctx.fillStyle = '#ec4899';
    ctx.fillRect(0, 408, W, 6);
  } else if (key === 'int-teh-tarik') {
    // AUTHENTIC TEH TARIK CLUB MALAYSIAN KOPITIAM: Heritage emerald metro tiles, warm teak, brass menu boards & golden pastries!
    fillWall('#144a38', '#0d3226');
    for (let row = 0; row < 12; row++) {
      for (let col = 0; col < 24; col++) {
        ctx.fillStyle = (row + col) % 2 === 0 ? 'rgba(34, 128, 92, 0.34)' : 'rgba(20, 96, 70, 0.34)';
        ctx.fillRect(col * 43 + (row % 2) * 20, 220 + row * 24, 40, 21);
      }
    }
    const okMenus = ['SIGNATURE TEH TARIK', 'NASI LEMAK AYAM', 'ROTI BAKAR KAYA', 'IPOH WHITE COFFEE'];
    for (let m = 0; m < 4; m++) {
      const mx = 18 + m * 250;
      ctx.fillStyle = '#241811';
      ctx.fillRect(mx, 44, 226, 152);
      ctx.strokeStyle = '#d4af5e';
      ctx.lineWidth = 3;
      ctx.strokeRect(mx, 44, 226, 152);
      ctx.fillStyle = '#fce8be';
      ctx.textAlign = 'center';
      fillAutoFitText(ctx, okMenus[m], mx + 113, 104, 198, 19, '700', '"Playfair Display", serif', 2);
      const glowD = ctx.createRadialGradient(mx + 113, 152, 4, mx + 113, 152, 42);
      glowD.addColorStop(0, 'rgba(245, 185, 78, 0.72)');
      glowD.addColorStop(1, 'rgba(36, 24, 17, 0.0)');
      ctx.fillStyle = glowD;
      ctx.fillRect(mx + 16, 118, 194, 72);
    }
    ctx.fillStyle = '#5c3820';
    ctx.fillRect(0, 356, W, 156);
    ctx.fillStyle = '#e8dfd0';
    ctx.fillRect(0, 344, W, 14);
  } else if (key === 'int-starbucks') {
    // AUTHENTIC 1 UTAMA STARBUCKS RESERVE (G139B-D): Dark smoked-walnut & brushed-brass Reserve Roastery origin menu boards (ZERO Come True Cafe clone!)
    fillWall('#2b221c', '#1c1510');
    for (let x = 0; x < W; x += 18) {
      ctx.fillStyle = x % 36 === 0 ? 'rgba(92, 66, 44, 0.35)' : 'rgba(24, 16, 12, 0.25)';
      ctx.fillRect(x, 0, 10, H);
    }
    const sbOrigins = [
      { title: '★ R  SUMATRA KERINCI', sub: 'Herbal Spice • Dark Cacao • Pour-Over' },
      { title: '★ R  ETHIOPIA YIRGACHEFFE', sub: 'Jasmine Blossom • Bergamot • Chemex' },
      { title: '★ R  COLD BREW MALT', sub: 'Small-Lot Nitro • Madagascar Vanilla' },
      { title: '★ R  ESPRESSO FLIGHT', sub: 'Black Eagle Pull • Micro-Lot Roast' }
    ];
    for (let m = 0; m < 4; m++) {
      const mx = 20 + m * 248;
      ctx.fillStyle = '#181412';
      ctx.fillRect(mx, 44, 224, 178);
      ctx.strokeStyle = '#c89e54';
      ctx.lineWidth = 3;
      ctx.strokeRect(mx, 44, 224, 178);
      ctx.fillStyle = '#e8c47a';
      ctx.textAlign = 'center';
      fillAutoFitText(ctx, sbOrigins[m].title, mx + 112, 98, 200, 17, '700', '"Jost", sans-serif', 2);
      ctx.fillStyle = '#d6cfc4';
      fillAutoFitText(ctx, sbOrigins[m].sub, mx + 112, 138, 198, 13, '500', '"Montserrat", sans-serif', 1);
      // Warm copper roaster highlight band
      const cg = ctx.createLinearGradient(mx + 24, 168, mx + 200, 168);
      cg.addColorStop(0, '#5c3416');
      cg.addColorStop(0.5, '#d49a52');
      cg.addColorStop(1, '#5c3416');
      ctx.fillStyle = cg;
      ctx.fillRect(mx + 28, 172, 168, 6);
    }
    // Lower sage-green fluted dado & warm oak retail bean shelf
    ctx.fillStyle = '#4e685a';
    ctx.fillRect(0, 268, W, 118);
    for (let sx = 0; sx < W; sx += 16) {
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      ctx.fillRect(sx, 268, 5, 118);
    }
    ctx.fillStyle = '#5c3d26';
    ctx.fillRect(0, 386, W, 126);
  } else if (key === 'int-bhc') {
    // AUTHENTIC 1 UTAMA BHC CHICKEN KOREAN BISTRO: Glossy yellow/white subway tiles + appetizing illustrated crispy chimaek menu boards!
    fillWall('#fffaf0', '#f4ebd0');
    for (let r = 0; r < 14; r++) {
      for (let c = 0; c < 20; c++) {
        ctx.fillStyle = (r + c) % 2 === 0 ? 'rgba(244, 180, 0, 0.16)' : 'rgba(255, 255, 255, 0.45)';
        ctx.fillRect(c * 52, r * 36, 48, 32);
      }
    }
    const bhcMenus = [
      { t: 'BBURINKLE 치킨', p: 'RM 36.90 • Cheese Dust Crispy' },
      { t: 'MACHO KING', p: 'RM 35.90 • Aged Soy & Honey' },
      { t: 'GOLD KING', p: 'RM 34.90 • Garlic Soy Glaze' },
      { t: 'CHEESE BALLS', p: 'RM 16.90 • Melted Mozzarella' }
    ];
    for (let m = 0; m < 4; m++) {
      const mx = 18 + m * 250;
      ctx.fillStyle = '#1b1d22';
      ctx.fillRect(mx, 36, 226, 210);
      ctx.strokeStyle = '#f4b400';
      ctx.lineWidth = 4;
      ctx.strokeRect(mx, 36, 226, 210);
      ctx.fillStyle = '#facc15';
      ctx.textAlign = 'center';
      fillAutoFitText(ctx, bhcMenus[m].t, mx + 113, 74, 200, 20, '800', '"Jost", sans-serif', 2);
      ctx.fillStyle = '#e5e7eb';
      fillAutoFitText(ctx, bhcMenus[m].p, mx + 113, 98, 200, 12, '600', '"Montserrat", sans-serif', 1);
      // Warm culinary lighting tray + layered crispy golden drumsticks/cheese balls with highlights & herbs (ZERO flat single orange circle!)
      const plG = ctx.createRadialGradient(mx + 113, 174, 10, mx + 113, 174, 68);
      plG.addColorStop(0, 'rgba(255, 214, 128, 0.48)');
      plG.addColorStop(1, 'rgba(27, 29, 34, 0)');
      ctx.fillStyle = plG;
      ctx.fillRect(mx + 14, 112, 198, 120);
      // Dark ceramic platter oval
      ctx.fillStyle = '#2d2926';
      ctx.beginPath();
      ctx.ellipse(mx + 113, 184, 72, 30, 0, 0, Math.PI * 2);
      ctx.fill();
      // 7 overlapping golden-brown crispy chicken pieces with warm glaze highlights & parsley flecks
      for (let cp = 0; cp < 7; cp++) {
        const ox = (cp - 3) * 16 + ((cp % 2) * 5 - 2);
        const oy = -8 + (cp % 3) * 8;
        ctx.fillStyle = cp % 2 === 0 ? '#c86c16' : '#df8922';
        ctx.beginPath();
        ctx.ellipse(mx + 113 + ox, 178 + oy, 18, 12, (cp - 3) * 0.25, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fde68a';
        ctx.beginPath();
        ctx.ellipse(mx + 110 + ox, 174 + oy, 6, 3, -0.3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#22c55e';
      for (let g = -2; g <= 2; g++) ctx.fillRect(mx + 113 + g * 18, 172 + (g % 2) * 8, 5, 3);
    }
    ctx.fillStyle = '#a8703c';
    ctx.fillRect(0, 348, W, 164);
  } else if (key === 'int-modu') {
    // AUTHENTIC SERENE KOREAN HANOK MODU SAMGYETANG DINING ROOM: Warm backlit translucent hanji shoji screens + stoneware ttukbaegi display shelves!
    fillWall('#f6efe2', '#e4d6be');
    for (let s = 0; s < 3; s++) {
      const sx = 46 + s * 326;
      const hanjiG = ctx.createRadialGradient(sx + 138, 175, 18, sx + 138, 175, 165);
      hanjiG.addColorStop(0, '#fffbf0');
      hanjiG.addColorStop(1, '#ede1ca');
      ctx.fillStyle = hanjiG;
      ctx.fillRect(sx, 44, 276, 250);
      ctx.strokeStyle = '#9b6e3e';
      ctx.lineWidth = 4;
      ctx.strokeRect(sx, 44, 276, 250);
      ctx.lineWidth = 2.5;
      for (let gx = sx + 34; gx < sx + 276; gx += 34) {
        ctx.beginPath();
        ctx.moveTo(gx, 44);
        ctx.lineTo(gx, 294);
        ctx.stroke();
      }
      for (let gy = 94; gy < 294; gy += 50) {
        ctx.beginPath();
        ctx.moveTo(sx, gy);
        ctx.lineTo(sx + 276, gy);
        ctx.stroke();
      }
      // Subtle ceramic celadon & dark ttukbaegi pot niche below screen
      ctx.fillStyle = '#5c4028';
      ctx.fillRect(sx + 16, 308, 244, 8);
      for (let p = 0; p < 3; p++) {
        ctx.fillStyle = p === 1 ? '#292524' : '#7b8c7c';
        ctx.beginPath();
        ctx.ellipse(sx + 68 + p * 70, 332, 22, 14, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#5c3a1c';
      ctx.textAlign = 'center';
      fillAutoFitText(ctx, s === 0 ? '모두 삼계탕' : s === 1 ? 'PERILLA SAMGYETANG' : 'GINSENG HERBAL BROTH', sx + 138, 368, 250, 18, '700', '"Cormorant Garamond", serif', 2);
    }
    ctx.fillStyle = '#b48a56';
    ctx.fillRect(0, 392, W, 120);
  } else if (key === 'int-heytea') {
    // AUTHENTIC 1 UTAMA HEYTEA MINIMALIST ZEN TEA BAR (ZERO coffee/croissant menu!)
    fillWall('#eceef2', '#d4d8df');
    const htItems = ['SUCCULENT GRAPE CHEEZO 多肉葡萄', 'ROASTED BROWN BOBO MILK 烤黑糖波波', 'CRISP GRAPE BOOM', 'CLOUD MATCHA LATTE'];
    ctx.fillStyle = '#1d2026';
    ctx.fillRect(42, 48, 430, 210);
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 3;
    ctx.strokeRect(42, 48, 430, 210);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'left';
    for (let i = 0; i < 4; i++) {
      fillAutoFitText(ctx, htItems[i], 64, 96 + i * 42, 386, 16, '700', '"Jost", sans-serif', 2);
    }
    drawLitNiche(516, 48, 464, 210, '#f4f6f9', '#64748b', ['#7c3aed', '#16a34a', '#b45309', '#f472b6', '#e2e8f0'], 2);
    ctx.fillStyle = '#d8dde6';
    ctx.fillRect(0, 314, W, 198);
  } else if (key === 'int-chanel') {
    // Photo-matched POV-27 G330 CHANEL: Gloss-black beauty gallery + beveled backlit editorial fashion portrait + crimson N°1 DE CHANEL flacon + lit counters!
    fillWall('#101114', '#08090c');
    // Left illuminated white-and-black makeup display niche
    ctx.fillStyle = '#18191e';
    ctx.fillRect(24, 34, 300, 356);
    drawLitNiche(38, 48, 272, 326, '#f9fafb', '#111215', ['#d4af37', '#18181b', '#b91c1c', '#f5e8c8', '#ec4899'], 5);
    // Center towering beveled backlit editorial fashion portrait lightbox (high-detail shaded portrait, ZERO crude oval!)
    ctx.fillStyle = '#22242a';
    ctx.fillRect(350, 20, 324, 384);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(356, 26, 312, 372);
    drawEditorialPortrait(362, 32, 300, 360, {
      bgTop: '#fbf9f6',
      bgBot: '#e3ded6',
      hairDark: '#191616',
      hairMid: '#3a302d',
      skinLight: '#f8e7dc',
      skinMid: '#e3bfa9',
      skinShadow: '#be917b',
      lipCol: '#a41f31',
      outfitCol: '#121216',
      outfitHighlight: '#2f2f38'
    });
    // Beveled backlit frame rim highlight
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
    ctx.lineWidth = 4;
    ctx.strokeRect(360, 30, 304, 364);
    ctx.strokeStyle = '#111114';
    ctx.lineWidth = 2;
    ctx.strokeRect(365, 35, 294, 354);
    // Crisp crimson N°1 DE CHANEL glass bottle bottom-right of portrait
    const botX = 568;
    const botY = 266;
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.beginPath();
    ctx.ellipse(botX + 38, botY + 114, 34, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    // Matte-black cylindrical cap
    ctx.fillStyle = '#111216';
    ctx.fillRect(botX + 18, botY, 40, 24);
    ctx.fillStyle = 'rgba(255,255,255,0.26)';
    ctx.fillRect(botX + 22, botY + 2, 6, 20);
    // Ruby-crimson sculpted glass flacon body
    const flG = ctx.createLinearGradient(botX + 4, botY + 24, botX + 72, botY + 112);
    flG.addColorStop(0, '#dc2626');
    flG.addColorStop(0.45, '#b91c1c');
    flG.addColorStop(0.82, '#7f1d1d');
    flG.addColorStop(1, '#ef4444');
    ctx.fillStyle = flG;
    ctx.fillRect(botX + 6, botY + 24, 64, 88);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
    ctx.fillRect(botX + 10, botY + 28, 7, 80);
    // Crisp white N°1 DE CHANEL label
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(botX + 13, botY + 46, 50, 42);
    ctx.fillStyle = '#111111';
    ctx.textAlign = 'center';
    ctx.font = '800 13px "Jost", sans-serif';
    ctx.fillText('N°1', botX + 38, botY + 62);
    ctx.font = '700 8px "Jost", sans-serif';
    ctx.fillText('DE CHANEL', botX + 38, botY + 76);
    // Right illuminated fragrance wall & golden Chanel tester counter
    ctx.fillStyle = '#18191e';
    ctx.fillRect(700, 34, 300, 356);
    drawLitNiche(714, 48, 272, 326, '#f9fafb', '#111215', ['#e5be67', '#f0d89a', '#18181b', '#d4af37', '#f5e8c8'], 5);
    ctx.fillStyle = '#0d0e12';
    ctx.fillRect(0, 404, W, 108);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.font = '700 22px "Jost", sans-serif';
    ctx.fillText('CHANEL  •  N°1 DE CHANEL  •  HAUTE PARFUMERIE', W * 0.5, 458);
  } else if (key === 'int-coach') {
    // AUTHENTIC 1 UTAMA COACH G309 WARM WALNUT & CREAM LEATHER GALLERY (Curated saddle-tan, espresso & chalk leather bags!)
    fillWall('#efe6d8', '#d8cab6');
    const coachPal = ['#8b4e24', '#3b2416', '#f2ece4', '#6b1d22', '#1c1917', '#b8864b'];
    for (let b = 0; b < 4; b++) {
      drawLitNiche(24 + b * 248, 44, 224, 344, '#e6dac8', '#5c3c22', coachPal, 4);
    }
    ctx.fillStyle = '#785436';
    ctx.fillRect(0, 404, W, 108);
  } else if (key === 'int-zara') {
    // AUTHENTIC 1 UTAMA ZARA G319 MINIMALIST TRAVERTINE & MONOCHROME FASHION GALLERY!
    fillWall('#ece6dc', '#d4ccbe');
    const zaraPal = ['#1c1b1a', '#f5f2ec', '#9e8f7b', '#3d3935', '#cfc7ba'];
    for (let b = 0; b < 4; b++) {
      drawLitNiche(24 + b * 248, 44, 224, 344, '#e4ddd2', '#262422', zaraPal, 3);
    }
    ctx.fillStyle = '#cdc5b8';
    ctx.fillRect(0, 404, W, 108);
  } else if (key === 'int-rollerwa') {
    // AUTHENTIC 1 UTAMA ROLLERWA RETRO K-POP NEON QUAD-SKATE BAY & ILLUMINATED SKATING RINK!
    fillWall('#161f4a', '#0c1028');
    // Disco spotlight cones sweeping across interior rink
    for (let sc = 0; sc < 4; sc++) {
      const sg = ctx.createRadialGradient(140 + sc * 250, 40, 10, 140 + sc * 250, 260, 220);
      sg.addColorStop(0, sc % 2 === 0 ? 'rgba(255, 77, 166, 0.42)' : 'rgba(56, 189, 248, 0.38)');
      sg.addColorStop(1, 'rgba(12, 16, 40, 0)');
      ctx.fillStyle = sg;
      ctx.fillRect(0, 0, W, 380);
    }
    ctx.fillStyle = '#ff4da6';
    ctx.fillRect(36, 36, W - 72, 6);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(36, 380, W - 72, 8);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, '롤러와  •  ROLLERWA K-POP NEON SKATING RINK', W * 0.5, 86, W - 120, 30, '800', '"Jost", sans-serif', 4);
    // Backlit quad-skate cubby shelves with sculpted skate silhouettes (ZERO tiny Atari dots!)
    const skateCols = ['#ff4da6', '#38bdf8', '#facc15', '#ffffff'];
    for (let b = 0; b < 4; b++) {
      const bx = 36 + b * 244;
      ctx.fillStyle = 'rgba(20, 30, 68, 0.88)';
      ctx.fillRect(bx, 114, 214, 242);
      ctx.strokeStyle = b % 2 === 0 ? '#ff4da6' : '#38bdf8';
      ctx.lineWidth = 3;
      ctx.strokeRect(bx, 114, 214, 242);
      for (let r = 0; r < 3; r++) {
        const sy = 178 + r * 72;
        ctx.fillStyle = '#e2e8f0';
        ctx.fillRect(bx + 12, sy, 190, 4);
        for (let k = 0; k < 3; k++) {
          const kx = bx + 42 + k * 64;
          // Recognizable retro quad skate boot + glowing wheels!
          ctx.fillStyle = skateCols[(b + r + k) % skateCols.length];
          ctx.fillRect(kx - 14, sy - 34, 16, 26);
          ctx.fillRect(kx - 14, sy - 16, 30, 10);
          ctx.fillStyle = '#ff4da6';
          ctx.beginPath();
          ctx.arc(kx - 8, sy - 3, 4.5, 0, Math.PI * 2);
          ctx.arc(kx + 10, sy - 3, 4.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    ctx.fillStyle = '#241e58';
    ctx.fillRect(0, 392, W, 120);
  } else if (key === 'int-nextgen') {
    // AUTHENTIC 1 UTAMA NEXT GEN HAPPY MEMORIES FACTORY: Vibrant climbing wall panels, indoor slide tubes & playful glowing zone graphics!
    fillWall('#fdf9f5', '#efeaf8');
    const ngCols = ['#ec4899', '#f97316', '#facc15', '#22c55e', '#38bdf8', '#8b5cf6'];
    // Left climbing wall with colorful polygonal holds!
    ctx.fillStyle = '#f4f0e8';
    ctx.fillRect(28, 96, 290, 286);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 5;
    ctx.strokeRect(28, 96, 290, 286);
    for (let h = 0; h < 28; h++) {
      ctx.fillStyle = ngCols[h % ngCols.length];
      ctx.beginPath();
      ctx.arc(58 + (h % 6) * 44, 126 + Math.floor(h / 6) * 52 + (h % 2) * 14, 9, 0, Math.PI * 2);
      ctx.fill();
    }
    // Center rainbow play-park gateway + glowing slide tube!
    for (let r = 0; r < 5; r++) {
      ctx.strokeStyle = ngCols[r];
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.arc(512, 340, 152 - r * 18, Math.PI, 0);
      ctx.stroke();
    }
    ctx.fillStyle = '#fff9f0';
    ctx.beginPath();
    ctx.arc(512, 340, 62, Math.PI, 0);
    ctx.fill();
    // Right neon arcade & ninja course zone!
    ctx.fillStyle = '#1e1b4b';
    ctx.fillRect(706, 96, 290, 286);
    ctx.strokeStyle = '#ec4899';
    ctx.lineWidth = 5;
    ctx.strokeRect(706, 96, 290, 286);
    for (let c = 0; c < 3; c++) {
      ctx.fillStyle = ngCols[(c + 2) % ngCols.length];
      ctx.fillRect(732 + c * 84, 146, 64, 118);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(740 + c * 84, 158, 48, 52);
    }
    ctx.fillStyle = '#1e1b4b';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'NEXT GEN  •  CLIMBING  •  SLIDES  •  NINJA  •  FAMILY PLAY', W * 0.5, 64, W - 80, 26, '800', '"Jost", sans-serif', 4);
    ctx.fillStyle = '#f4f0e8';
    ctx.fillRect(0, 396, W, 116);
  } else if (key === 'int-gameon') {
    // AUTHENTIC 1 UTAMA GAME ON SPORTS HUB: Vivid neon PS5 pods, mini-golf neon arches, ninja trusses & electric-orange interior floor!
    fillWall('#181c2c', '#0e111b');
    const zones = [
      { label: 'MINI GOLF', c: '#facc15', bg: '#163626' },
      { label: 'PS5 ARENA', c: '#38bdf8', bg: '#14244a' },
      { label: 'KARAOKE PODS', c: '#f472b6', bg: '#38163a' },
      { label: 'NINJA ZONE', c: '#f97316', bg: '#3b1d12' }
    ];
    for (let b = 0; b < 4; b++) {
      const bx = 28 + b * 246;
      const z = zones[b];
      const zg = ctx.createLinearGradient(bx, 50, bx, 366);
      zg.addColorStop(0, z.bg);
      zg.addColorStop(1, '#10141f');
      ctx.fillStyle = zg;
      ctx.fillRect(bx, 50, 218, 316);
      ctx.strokeStyle = z.c;
      ctx.lineWidth = 6;
      ctx.strokeRect(bx, 50, 218, 316);
      // Dynamic sports/arcade backlit graphics inside each zone bay (ZERO empty gray outline boxes!)
      ctx.strokeStyle = 'rgba(255,255,255,0.22)';
      ctx.lineWidth = 3;
      for (let l = 0; l < 5; l++) {
        ctx.beginPath();
        ctx.moveTo(bx + 18, 168 + l * 36);
        ctx.lineTo(bx + 200, 148 + l * 36);
        ctx.stroke();
      }
      ctx.fillStyle = z.c;
      ctx.globalAlpha = 0.24;
      ctx.beginPath();
      ctx.arc(bx + 109, 240, 56, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1.0;
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      fillAutoFitText(ctx, z.label, bx + 109, 114, 192, 24, '800', '"Oswald", sans-serif', 4);
      ctx.fillStyle = z.c;
      fillAutoFitText(ctx, 'NOW OPEN • LEVEL 1F', bx + 109, 342, 180, 13, '700', '"Jost", sans-serif', 2);
    }
    ctx.fillStyle = '#dc5214';
    ctx.fillRect(0, 396, W, 116);
  } else if (key === 'int-bowling') {
    // AUTHENTIC 4F EZ401 WANGSA BOWL: Cosmic 36-Lane Bowling Alley Interior with Glowing Cyan/Magenta Lane Hoods, Maple Lanes & Pin Decks (ZERO karaoke text!)
    fillWall('#0d1226', '#161b36');
    // Overhead cosmic neon light beams
    for (const [ny, nc] of [[24, '#38bdf8'], [42, '#c084fc']]) {
      ctx.fillStyle = nc;
      ctx.fillRect(0, ny, W, 6);
    }
    // Crisp illuminated Wangsa Bowl concourse banner header
    ctx.fillStyle = '#111936';
    ctx.fillRect(28, 62, W - 56, 66);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 4;
    ctx.strokeRect(28, 62, W - 56, 66);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'WANGSA BOWL  •  36 COSMIC LANES  •  PRO SHOP', W * 0.5, 105, W - 100, 28, '800', '"Oswald", sans-serif', 4);

    // 6 glowing pinsetter masking units + maple bowling lanes receding in perspective
    for (let l = 0; l < 6; l++) {
      const lx = 34 + l * 160;
      const lw = 144;
      // Glowing cosmic pinsetter hood with lane number
      const hg = ctx.createLinearGradient(lx, 146, lx, 224);
      hg.addColorStop(0, l % 2 === 0 ? '#1d4ed8' : '#7e22ce');
      hg.addColorStop(1, '#0f172a');
      ctx.fillStyle = hg;
      ctx.fillRect(lx, 146, lw, 76);
      ctx.strokeStyle = l % 2 === 0 ? '#38bdf8' : '#f472b6';
      ctx.lineWidth = 3;
      ctx.strokeRect(lx, 146, lw, 76);
      ctx.fillStyle = '#fde047';
      ctx.textAlign = 'center';
      fillAutoFitText(ctx, `LANE 0${l + 1}`, lx + lw * 0.5, 194, lw - 20, 22, '800', '"Jost", sans-serif', 2);

      // Pin deck dark recess + crisp white 10-pin triangle rack
      ctx.fillStyle = '#090d1a';
      ctx.fillRect(lx + 10, 224, lw - 20, 74);
      ctx.fillStyle = '#f8fafc';
      for (let pr = 0; pr < 3; pr++) {
        const count = 4 - pr;
        for (let pc = 0; pc < count; pc++) {
          const px = lx + lw * 0.5 + (pc - (count - 1) * 0.5) * 18;
          const py = 258 + pr * 13;
          ctx.fillRect(px - 3.5, py - 14, 7, 18);
          ctx.fillStyle = '#ef4444';
          ctx.fillRect(px - 3.5, py - 10, 7, 3);
          ctx.fillStyle = '#f8fafc';
        }
      }

      // Glossy honey-maple lane deck + dark ball gutters
      ctx.fillStyle = '#141926';
      ctx.fillRect(lx, 298, lw, 102);
      const lg = ctx.createLinearGradient(lx, 298, lx, 400);
      lg.addColorStop(0, '#a66e34');
      lg.addColorStop(1, '#d9a15b');
      ctx.fillStyle = lg;
      ctx.fillRect(lx + 16, 298, lw - 32, 102);
      // Glowing cosmic cyan/magenta lane guide arrows
      ctx.strokeStyle = l % 2 === 0 ? 'rgba(56,189,248,0.65)' : 'rgba(244,114,182,0.65)';
      ctx.lineWidth = 2;
      for (let gx = lx + 28; gx < lx + lw - 24; gx += 18) {
        ctx.beginPath();
        ctx.moveTo(gx, 304);
        ctx.lineTo(gx, 396);
        ctx.stroke();
      }
    }

    // Approach deck & glowing ball-return rack silhouettes
    ctx.fillStyle = '#1e2438';
    ctx.fillRect(0, 400, W, 112);
    const ballCols = ['#ef4444', '#38bdf8', '#facc15', '#a855f7', '#22c55e', '#f97316'];
    for (let b = 0; b < 6; b++) {
      ctx.fillStyle = ballCols[b];
      ctx.beginPath();
      ctx.arc(100 + b * 165, 446, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.35)';
      ctx.beginPath();
      ctx.arc(93 + b * 165, 439, 6, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (key === 'int-pjpac') {
    // AUTHENTIC 1 UTAMA PJPAC WARM FLUTED-OAK & GOLD PERFORMING ARTS THEATRE FOYER + ILLUSTRATED LIVE SHOW POSTERS!
    fillWall('#4a3222', '#261810');
    for (let x = 0; x < W; x += 20) {
      ctx.fillStyle = 'rgba(218, 174, 96, 0.20)';
      ctx.fillRect(x, 0, 8, H);
    }
    const shows = [
      { t: 'STAGE 1 THEATRE', s: 'BROADWAY MUSICALS', c1: '#7f1d1d', c2: '#fbbf24' },
      { t: 'SYMPHONY GALA', s: 'PHILHARMONIC LIVE', c1: '#1e1b4b', c2: '#38bdf8' },
      { t: 'NERO EVENT SPACE', s: 'CONTEMPORARY ARTS', c1: '#3b0764', c2: '#f472b6' },
      { t: 'ONE TIX LIVE', s: 'BOOK SHOWS NOW', c1: '#14532d', c2: '#fde047' }
    ];
    for (let p = 0; p < 4; p++) {
      const px = 32 + p * 246;
      const sh = shows[p];
      const pg = ctx.createLinearGradient(px, 50, px, 358);
      pg.addColorStop(0, sh.c1);
      pg.addColorStop(1, '#111014');
      ctx.fillStyle = pg;
      ctx.fillRect(px, 50, 210, 308);
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 5;
      ctx.strokeRect(px, 50, 210, 308);
      // Theatrical spotlight beam & stage curtain motif inside each musical poster!
      const beam = ctx.createRadialGradient(px + 105, 165, 6, px + 105, 165, 92);
      beam.addColorStop(0, sh.c2);
      beam.addColorStop(0.4, 'rgba(255,255,255,0.18)');
      beam.addColorStop(1, 'rgba(17,16,20,0)');
      ctx.fillStyle = beam;
      ctx.fillRect(px + 6, 56, 198, 220);
      // Velvet theatre arch silhouette
      ctx.strokeStyle = sh.c2;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(px + 105, 224, 62, Math.PI, 0);
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      fillAutoFitText(ctx, sh.t, px + 105, 298, 188, 19, '800', '"Jost", sans-serif', 2);
      ctx.fillStyle = sh.c2;
      fillAutoFitText(ctx, sh.s, px + 105, 330, 188, 13, '700', '"Montserrat", sans-serif', 2);
    }
    ctx.fillStyle = '#6c492d';
    ctx.fillRect(0, 392, W, 120);
  } else if (key === 'int-outside') {
    // AUTHENTIC 1 UTAMA outside (S343) OUTDOOR EXPEDITION GEAR FLAGSHIP: Natural birch slatwall, pitched camp-tent display, hanging jackets & backpacks (ZERO library bookshelves!)
    fillWall('#decbb0', '#bfa888');
    for (let x = 0; x < W; x += 24) {
      ctx.fillStyle = 'rgba(104, 78, 52, 0.14)';
      ctx.fillRect(x, 0, 4, H);
    }
    // Mountain contour expedition header mural
    ctx.fillStyle = '#2d4a3a';
    ctx.beginPath();
    ctx.moveTo(0, 170);
    ctx.lineTo(180, 62);
    ctx.lineTo(360, 152);
    ctx.lineTo(580, 48);
    ctx.lineTo(800, 148);
    ctx.lineTo(1024, 74);
    ctx.lineTo(1024, 190);
    ctx.lineTo(0, 190);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'outside  •  PATAGONIA  •  KEEN  •  SNOW PEAK  •  CAMPING', W * 0.5, 134, W - 90, 26, '700', '"Jost", sans-serif', 4);
    // 3 Curated Outdoor Gear Apparel & Backpack Display Bays
    const gearCols = ['#2d5a3c', '#c27824', '#1e3a5f', '#9a3412', '#d6c8b2'];
    for (let b = 0; b < 3; b++) {
      const bx = 42 + b * 324;
      ctx.fillStyle = '#cbb798';
      ctx.fillRect(bx, 208, 290, 178);
      ctx.strokeStyle = '#3b3f44';
      ctx.lineWidth = 4;
      ctx.strokeRect(bx, 208, 290, 178);
      // Hanging outdoor shell jackets & hiking packs silhouettes
      for (let k = 0; k < 4; k++) {
        ctx.fillStyle = gearCols[(b + k) % gearCols.length];
        ctx.fillRect(bx + 24 + k * 64, 240, 46, 94);
        ctx.fillStyle = 'rgba(0,0,0,0.22)';
        ctx.fillRect(bx + 44 + k * 64, 240, 4, 94);
      }
    }
    ctx.fillStyle = '#9a7852';
    ctx.fillRect(0, 404, W, 108);
  } else if (key === 'int-puma' || key === 'int-under-armour' || key === 'int-adidas') {
    // BRAND-DISTINCT ATHLETIC FLAGSHIP INTERIORS (ZERO cloned "ENGINEERED FOR MOTION" sticker!)
    const isAd = key === 'int-adidas';
    const isPumaKey = key === 'int-puma';
    fillWall(isAd ? '#eceef2' : '#242934', isAd ? '#d6dce4' : '#161a22');
    const brandTag = isAd ? 'ORIGINALS  •  RUNNING  •  FOOTBALL' : isPumaKey ? 'FOREVER FASTER  •  NITRO  •  MOTORSPORT' : 'PROTECT THIS HOUSE  •  UA FLOW  •  TRAINING';
    ctx.fillStyle = isAd ? '#111827' : '#dc2626';
    ctx.fillRect(0, 0, W, 56);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, brandTag, W * 0.5, 38, W - 80, 20, '800', '"Jost", sans-serif', 5);
    const pal = isAd ? ['#111827', '#ffffff', '#3b82f6', '#d946ef', '#cbd5e1'] : isPumaKey ? ['#dc2626', '#ffffff', '#18181b', '#facc15', '#94a3b8'] : ['#18181b', '#dc2626', '#cbd5e1', '#334155', '#ffffff'];
    for (let b = 0; b < 4; b++) {
      drawLitNiche(24 + b * 248, 72, 224, 314, isAd ? '#f4f6f9' : '#1c212c', isAd ? '#94a3b8' : '#475569', pal, 4);
    }
    ctx.fillStyle = isAd ? '#c69e6b' : '#1b2029';
    ctx.fillRect(0, 404, W, 108);
  } else if (key === 'int-dintaifung' || key === 'int-madamkwans' || key === 'int-chilis') {
    // DISTINCT RESTAURANT INTERIORS (Din Tai Fung glass Xiao Long Bao kitchen / Madam Kwan's Malaysian dining / Chili's Tex-Mex!)
    const isDTF = key === 'int-dintaifung';
    const isChilis = key === 'int-chilis';
    fillWall(isDTF ? '#f2e8d8' : isChilis ? '#3d1616' : '#3a2418', isDTF ? '#d8c8b0' : '#1c110d');
    const titles = isDTF
      ? ['XIAO LONG BAO 小籠包', 'STEAMING BAMBOO BASKETS', 'HAND-FOLDED 18 PLEATS', 'TAIWANESE DINING']
      : isChilis
        ? ['SIZZLING FAJITAS', 'BABY BACK RIBS', 'BIG MOUTH BURGERS', 'TEX-MEX GRILL']
        : ['NASI BOJARI', 'MALAYSIAN NASI LEMAK', 'CHAR KWAY TEOW', 'HERITAGE CURRY'];
    for (let m = 0; m < 4; m++) {
      const mx = 18 + m * 250;
      ctx.fillStyle = isDTF ? '#fff8eb' : '#1e1612';
      ctx.fillRect(mx, 56, 226, 166);
      ctx.strokeStyle = isChilis ? '#ef4444' : '#c9a056';
      ctx.lineWidth = 4;
      ctx.strokeRect(mx, 56, 226, 166);
      ctx.fillStyle = isDTF ? '#7f1d1d' : '#fde68a';
      ctx.textAlign = 'center';
      fillAutoFitText(ctx, titles[m], mx + 113, 146, 198, 20, '700', '"Playfair Display", serif', 2);
    }
    ctx.fillStyle = isDTF ? '#c89b66' : '#523422';
    ctx.fillRect(0, 344, W, 168);
  } else if (key === 'int-cellini') {
    // WARM ITALIAN LEATHER SOFA LIVING ROOM (Cellini / Stanzo / XZQT — Illuminated walnut wood-slat backdrops, designer floating shelves & framed gallery art!)
    fillWall('#e8dfd2', '#cbbba6');
    const artPals = [
      ['#1e3a5f', '#d4a359', '#f5ebe0'],
      ['#7c3f28', '#d9b382', '#2b2623'],
      ['#2d4a43', '#c89d54', '#efe8dc']
    ];
    for (let b = 0; b < 3; b++) {
      const bx = 36 + b * 326;
      // Warm walnut wood-slat architectural feature wall panel behind each sectional vignette
      ctx.fillStyle = '#4a3525';
      ctx.fillRect(bx, 52, 286, 224);
      for (let sl = 0; sl < 286; sl += 12) {
        ctx.fillStyle = sl % 24 === 0 ? '#6e4f37' : '#5a402c';
        ctx.fillRect(bx + sl, 52, 8, 224);
      }
      // Warm recessed LED cove top glow washing down the walnut slats
      const coveG = ctx.createLinearGradient(bx, 52, bx, 128);
      coveG.addColorStop(0, 'rgba(255, 236, 192, 0.55)');
      coveG.addColorStop(1, 'rgba(255, 236, 192, 0.0)');
      ctx.fillStyle = coveG;
      ctx.fillRect(bx, 52, 286, 76);
      ctx.strokeStyle = '#c49a52';
      ctx.lineWidth = 3;
      ctx.strokeRect(bx, 52, 286, 224);

      // Left half of panel: Framed contemporary abstract canvas art (warm ivory mat + geometric modernist motif)
      const ax = bx + 18;
      const ay = 74;
      ctx.fillStyle = '#f7f3eb';
      ctx.fillRect(ax, ay, 116, 148);
      ctx.strokeStyle = '#d4af37';
      ctx.lineWidth = 3;
      ctx.strokeRect(ax, ay, 116, 148);
      const pal = artPals[b];
      ctx.fillStyle = pal[0];
      ctx.fillRect(ax + 12, ay + 12, 92, 124);
      ctx.fillStyle = pal[1];
      ctx.beginPath();
      ctx.arc(ax + 58, ay + 74, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pal[2];
      ctx.fillRect(ax + 24, ay + 96, 68, 26);

      // Right half of panel: 3 Warm Backlit Floating Designer Living-Room Shelves with ceramic vases & art books!
      const sx = bx + 148;
      for (let sh = 0; sh < 3; sh++) {
        const sy = 104 + sh * 52;
        const lg = ctx.createLinearGradient(sx, sy, sx, sy + 18);
        lg.addColorStop(0, 'rgba(255, 234, 188, 0.48)');
        lg.addColorStop(1, 'rgba(255, 234, 188, 0.0)');
        ctx.fillStyle = lg;
        ctx.fillRect(sx, sy + 4, 120, 16);
        ctx.fillStyle = '#d4a359';
        ctx.fillRect(sx, sy, 120, 5);
        // Sculpted ceramic vase & stacked design books on shelf
        ctx.fillStyle = '#f5ebe0';
        ctx.fillRect(sx + 14, sy - 22, 16, 22);
        ctx.fillStyle = '#c89d54';
        ctx.beginPath();
        ctx.arc(sx + 58, sy - 11, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(sx + 82, sy - 16, 24, 16);
      }

      // Plush Italian L-shaped leather sectional sofa silhouette & bolster cushions in foreground
      ctx.fillStyle = b === 1 ? '#9c5234' : '#dfd6c8';
      ctx.fillRect(bx + 16, 258, 254, 42);
      ctx.fillStyle = b === 1 ? '#844226' : '#cfc3b2';
      ctx.fillRect(bx + 22, 294, 242, 68);
      for (let c = 0; c < 3; c++) {
        ctx.fillStyle = b === 1 ? '#b86b48' : '#efe8dc';
        ctx.fillRect(bx + 30 + c * 78, 264, 68, 28);
      }
    }
    ctx.fillStyle = '#8b6848';
    ctx.fillRect(0, 384, W, 128);
  } else if (key === 'int-gym') {
    // AUTHENTIC 1 UTAMA CELEBRITY FITNESS (S216A & EZ216A) DARK FITNESS MEGACLUB:
    // High-energy charcoal/obsidian cardio & free-weight studio, glowing crimson-red Star emblem, neon studio light coves, illuminated mirrors & sleek treadmill bays!
    fillWall('#14151c', '#090a0e');
    // Top crimson-red & charcoal fitness club header band
    ctx.fillStyle = '#181820';
    ctx.fillRect(0, 0, W, 62);
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(0, 58, W, 6);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'CELEBRITY FITNESS  •  CARDIO TREADMILLS  •  FREE WEIGHTS  •  SALTAR  •  SPIN STUDIO', W * 0.5, 40, W - 80, 19, '800', '"Jost", sans-serif', 4);

    // 3 Illuminated dark-tinted studio mirror & equipment bays + central glowing Red Star emblem wall!
    for (let b = 0; b < 3; b++) {
      const bx = 26 + b * 332;
      const bw = 308;
      // Recessed studio mirror bay with crimson & electric-violet diagonal LED light bars
      const mg = ctx.createLinearGradient(bx, 78, bx, 368);
      mg.addColorStop(0, '#1e2230');
      mg.addColorStop(0.5, '#151822');
      mg.addColorStop(1, '#0e1017');
      ctx.fillStyle = mg;
      ctx.fillRect(bx, 78, bw, 290);
      ctx.strokeStyle = b === 1 ? '#ef4444' : '#f43f5e';
      ctx.lineWidth = 4;
      ctx.strokeRect(bx, 78, bw, 290);

      // Glowing horizontal ceiling cove inside studio bay
      const lg = ctx.createLinearGradient(bx, 80, bx, 134);
      lg.addColorStop(0, 'rgba(239, 68, 68, 0.42)');
      lg.addColorStop(1, 'rgba(239, 68, 68, 0.0)');
      ctx.fillStyle = lg;
      ctx.fillRect(bx + 4, 80, bw - 8, 54);

      if (b === 1) {
        // Center Bay: Iconic Giant Glowing Crimson-Red Celebrity Fitness 5-Point Star & EVERYDAY IS SHOWTIME motivational neon!
        const cx = bx + bw * 0.5;
        const cy = 172;
        const starGlow = ctx.createRadialGradient(cx, cy, 8, cx, cy, 92);
        starGlow.addColorStop(0, 'rgba(239, 68, 68, 0.55)');
        starGlow.addColorStop(1, 'rgba(239, 68, 68, 0.0)');
        ctx.fillStyle = starGlow;
        ctx.fillRect(bx + 12, 86, bw - 24, 175);

        ctx.save();
        ctx.translate(cx, cy);
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
          const r = i % 2 === 0 ? 54 : 22;
          const a = -Math.PI * 0.5 + (i * Math.PI) / 5;
          if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
          else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#fecaca';
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
          const r = i % 2 === 0 ? 24 : 10;
          const a = -Math.PI * 0.5 + (i * Math.PI) / 5;
          if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
          else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        ctx.fillStyle = '#ffffff';
        fillAutoFitText(ctx, 'EVERYDAY IS SHOWTIME', cx, 254, bw - 36, 20, '800', '"Jost", sans-serif', 3);
      } else {
        // Left & Right Bays: Backlit functional training zone & 3-tier chrome dumbbell / kettlebell racks!
        ctx.fillStyle = '#fca5a5';
        fillAutoFitText(ctx, b === 0 ? 'CARDIO & TREADMILL ZONE' : 'FREE WEIGHTS & STRENGTH', bx + bw * 0.5, 114, bw - 32, 16, '800', '"Jost", sans-serif', 3);
        for (let r = 0; r < 2; r++) {
          const ry = 158 + r * 54;
          ctx.fillStyle = '#334155';
          ctx.fillRect(bx + 22, ry, bw - 44, 6);
          for (let d = 0; d < 7; d++) {
            const dx = bx + 34 + d * 36;
            ctx.fillStyle = d % 2 === 0 ? '#94a3b8' : '#ef4444';
            ctx.fillRect(dx, ry - 16, 10, 16);
            ctx.fillRect(dx + 16, ry - 16, 10, 16);
            ctx.fillStyle = '#e2e8f0';
            ctx.fillRect(dx + 10, ry - 10, 6, 4);
          }
        }
      }

      // Foreground Row of Sleek Commercial Cardio Treadmills & Spin Bikes (3 units per bay with glowing cyan LED telemetry screens & red accent stripes!)
      for (let t = 0; t < 3; t++) {
        const tx = bx + 54 + t * 100;
        // Treadmill running deck & red side rails
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(tx - 34, 332, 68, 22);
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(tx - 34, 348, 68, 5);
        // Dual inclined console uprights & handrail
        ctx.fillStyle = '#64748b';
        ctx.fillRect(tx - 24, 274, 6, 60);
        ctx.fillRect(tx + 18, 274, 6, 60);
        ctx.fillRect(tx - 28, 294, 56, 5);
        // Sleek tilted touchscreen fitness console with glowing cyan workout metrics
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(tx - 22, 248, 44, 28);
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 2;
        ctx.strokeRect(tx - 22, 248, 44, 28);
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(tx - 16, 254, 32, 12);
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(tx - 6, 269, 12, 4);
      }
    }
    // Dark charcoal rubberized gym flooring with red sprint-track lane lines
    ctx.fillStyle = '#111318';
    ctx.fillRect(0, 382, W, 130);
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(0, 382, W, 5);
    ctx.fillStyle = 'rgba(239, 68, 68, 0.35)';
    ctx.fillRect(0, 442, W, 4);
  } else if (key === 'int-taishi') {
    // VIBRANT PASTEL CLAW-MACHINE ARCADE (Taishi Planet / Toy Catcher!)
    fillWall('#241848', '#140c2c');
    const clawCols = ['#f472b6', '#38bdf8', '#facc15', '#34d399'];
    for (let m = 0; m < 6; m++) {
      const mx = 22 + m * 165;
      ctx.fillStyle = clawCols[m % clawCols.length];
      ctx.fillRect(mx, 48, 142, 348);
      ctx.fillStyle = '#fef9ff';
      ctx.fillRect(mx + 12, 92, 118, 178);
      for (let p = 0; p < 4; p++) {
        ctx.fillStyle = clawCols[(m + p + 1) % clawCols.length];
        ctx.beginPath();
        ctx.arc(mx + 34 + p * 24, 246, 15, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.fillStyle = '#312e81';
    ctx.fillRect(0, 412, W, 100);
  } else if (key === 'int-parkson') {
    // Photo-matched POV-32 PARKSON ELITE 百盛 LUXURY COSMETICS & BEAUTY HALL:
    // 4 crisp sunlit luxury cosmetics pavilions — SK-II crimson editorial portrait bay, DIOR ivory/obsidian, ALBION alabaster-gold, ARMANI beauty!
    fillWall('#f6f1e8', '#e2d7c4');
    // Warm sunlit luxury ceiling cove & brushed champagne cornice
    ctx.fillStyle = '#fffdf8';
    ctx.fillRect(0, 0, W, 38);
    ctx.fillStyle = '#c9a65a';
    ctx.fillRect(0, 38, W, 6);

    // Bay 1 (x=14..252): Sunlit Crimson SK-II Editorial Portrait Pavilion (ZERO crude oval!)
    ctx.fillStyle = '#8b121c';
    ctx.fillRect(14, 52, 238, 340);
    const skG = ctx.createRadialGradient(133, 165, 16, 133, 190, 140);
    skG.addColorStop(0, 'rgba(255, 224, 210, 0.36)');
    skG.addColorStop(1, 'rgba(92, 10, 18, 0.0)');
    ctx.fillStyle = skG;
    ctx.fillRect(14, 52, 238, 340);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.font = '800 36px "Cormorant Garamond", serif';
    ctx.fillText('SK-II', 133, 98);
    // Shaded editorial campaign lightbox + Pitera essence niche
    drawEditorialPortrait(26, 114, 108, 198, {
      bgTop: '#fdebe6',
      bgBot: '#e8c4be',
      hairDark: '#1c1514',
      hairMid: '#3f2c28',
      skinLight: '#fbeae0',
      skinMid: '#e6c2ae',
      skinShadow: '#c79782',
      lipCol: '#b91c1c',
      outfitCol: '#7f1d1d',
      outfitHighlight: '#b91c1c'
    });
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(26, 114, 108, 198);
    drawLitNiche(142, 114, 98, 198, '#fff7f5', '#991b1b', ['#dc2626', '#ffffff', '#f59e0b', '#b91c1c'], 4);
    ctx.fillStyle = '#faf7f2';
    ctx.fillRect(24, 326, 218, 60);
    ctx.fillStyle = '#b91c1c';
    ctx.fillRect(24, 326, 218, 7);

    // Bay 2 (x=266..504): Luminous Ivory & Obsidian DIOR Beauty Hall
    ctx.fillStyle = '#14151a';
    ctx.fillRect(266, 52, 238, 340);
    ctx.strokeStyle = '#d4af5e';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(270, 56, 230, 332);
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 38px "Bodoni Moda", "Playfair Display", serif';
    ctx.fillText('DIOR', 385, 100);
    drawLitNiche(282, 114, 206, 198, '#ffffff', '#18181b', ['#d4af37', '#f5e8c8', '#18181b', '#f472b6', '#e2e8f0'], 4);
    ctx.fillStyle = '#faf7f2';
    ctx.fillRect(280, 326, 210, 60);
    ctx.fillStyle = '#111114';
    ctx.fillRect(280, 326, 210, 7);

    // Bay 3 (x=518..756): Sunlit Alabaster-White & Champagne-Gold ALBION Skincare Boutique
    ctx.fillStyle = '#faf8f4';
    ctx.fillRect(518, 52, 238, 340);
    ctx.strokeStyle = '#d4b26a';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(522, 56, 230, 332);
    ctx.fillStyle = '#1c1917';
    ctx.font = '600 30px "Jost", sans-serif';
    fillAutoFitText(ctx, 'ALBION', 637, 98, 206, 30, '600', '"Jost", sans-serif', 10);
    drawLitNiche(534, 114, 206, 198, '#fffdf9', '#c8a662', ['#f5efe6', '#d4af37', '#cbd5e1', '#e5dec9', '#86efac'], 4);
    ctx.fillStyle = '#f3ede2';
    ctx.fillRect(532, 326, 210, 60);
    ctx.fillStyle = '#c8a662';
    ctx.fillRect(532, 326, 210, 7);

    // Bay 4 (x=770..1010): Sleek Obsidian & Vermilion ARMANI beauty Boutique
    ctx.fillStyle = '#151012';
    ctx.fillRect(770, 52, 240, 340);
    ctx.fillStyle = '#b91c1c';
    ctx.fillRect(770, 52, 240, 10);
    ctx.fillStyle = '#ffffff';
    fillAutoFitText(ctx, 'ARMANI beauty', 890, 98, 212, 26, '700', '"Jost", sans-serif', 3);
    drawLitNiche(786, 114, 208, 198, '#fbf6f2', '#991b1b', ['#18181b', '#dc2626', '#f5efe6', '#d4af37'], 4);
    ctx.fillStyle = '#faf7f2';
    ctx.fillRect(784, 326, 212, 60);
    ctx.fillStyle = '#b91c1c';
    ctx.fillRect(784, 326, 212, 7);

    // Bright reflective cream-marble beauty hall floor apron
    ctx.fillStyle = '#e7ddc9';
    ctx.fillRect(0, 404, W, 108);
    ctx.fillStyle = '#d4af5e';
    ctx.fillRect(0, 400, W, 4);
  } else if (key === 'int-aeon-dept') {
    // Photo-matched POV-16 1F/2F AEON DEPARTMENT STORE: Bright warm-ivory sales floor, magenta ÆON feature wall, apparel/luggage racks & EAS gates!
    fillWall('#f6f1e8', '#e5dccb');
    // Elongated recessed warm fluorescent ceiling troughs
    ctx.fillStyle = '#ffffff';
    for (let tx = 48; tx < W; tx += 220) {
      ctx.fillRect(tx, 12, 160, 14);
    }
    // Signature backlit magenta-pink ÆON department wall band
    ctx.fillStyle = '#b41975';
    ctx.fillRect(0, 40, W, 56);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'ÆON  •  FASHION • LUGGAGE • HOME & LIVING', W * 0.5, 76, W - 80, 26, '800', '"Jost", sans-serif', 8);
    // 4 bright illuminated department-store bays (apparel, luggage, lifestyle, handbags)
    const aeonPals = [
      ['#1e3a8a', '#f8fafc', '#be185d', '#64748b', '#e2e8f0'],
      ['#334155', '#991b1b', '#d4a359', '#1e293b', '#cbd5e1'],
      ['#f5efe6', '#8b6a44', '#475569', '#d6c5b3', '#ffffff'],
      ['#0f172a', '#be185d', '#e5dec9', '#94a3b8', '#f8fafc']
    ];
    for (let b = 0; b < 4; b++) {
      drawLitNiche(22 + b * 250, 112, 224, 268, '#fcfaf5', '#b41975', aeonPals[b], 4);
    }
    // Warm cream marble sales floor + crisp EAS security pedestals
    ctx.fillStyle = '#e5dccb';
    ctx.fillRect(0, 396, W, 116);
    for (const gx of [180, 440, 584, 844]) {
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(gx, 326, 16, 118);
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 2;
      ctx.strokeRect(gx, 326, 16, 118);
    }
  } else if (key === 'int-tommy') {
    // AUTHENTIC TOMMY HILFIGER HERITAGE AMERICAN BOUTIQUE (Crisp white shiplap, deep navy framing, crimson stripes!)
    fillWall('#f4f2ee', '#dcd8d0');
    ctx.fillStyle = '#0c2340';
    ctx.fillRect(0, 0, W, 54);
    ctx.fillStyle = '#cc0c2f';
    ctx.fillRect(0, 54, W, 10);
    const tPal = ['#0c2340', '#cc0c2f', '#f8fafc', '#2b4568', '#c8b89e', '#334155'];
    for (let b = 0; b < 4; b++) {
      drawLitNiche(24 + b * 248, 84, 222, 308, '#e8e6e2', '#0c2340', tPal, 4);
    }
    ctx.fillStyle = '#6c4e36';
    ctx.fillRect(0, 408, W, 104);
  } else if (key === 'int-jaya-grocer') {
    fillWall('#e7e5de', '#c4bfb4');
    // Subtle sage-emerald overhead gourmet market signage band
    ctx.fillStyle = '#1b4332';
    ctx.fillRect(0, 0, W, 74);
    const depts = ['FRESH PRODUCE', 'ARTISAN BAKERY', 'ORGANIC PANTRY', 'FINE DELI & CHEESE'];
    for (let d = 0; d < 4; d++) {
      ctx.fillStyle = '#f0fdf4';
      ctx.textAlign = 'center';
      fillAutoFitText(ctx, depts[d], d * 256 + 128, 48, 224, 19, '700', '"Montserrat", sans-serif', 3);
      drawLitNiche(d * 256 + 16, 94, 224, 232, '#d8d4c8', '#374151', ['#5c7c48', '#b86832', '#9c3c36', '#c29838', '#4e6c78', '#d6c8b2'], 4);
      // Warm oak fresh produce islands along lower third
      ctx.fillStyle = '#6c4426';
      ctx.fillRect(d * 256 + 12, 352, 232, 160);
      ctx.fillStyle = '#4a2c16';
      ctx.fillRect(d * 256 + 12, 352, 232, 12);
      const pCols = d === 0 ? ['#3d6b35', '#4f8540', '#2d5228'] : d === 1 ? ['#c47028', '#d88838', '#9e541c'] : d === 2 ? ['#9c2c2c', '#b83c36', '#782222'] : ['#c49a34', '#9e7c2a', '#d8b44e'];
      for (let f = 0; f < 22; f++) {
        ctx.fillStyle = pCols[f % 3];
        ctx.beginPath();
        ctx.arc(d * 256 + 32 + (f % 8) * 26, 384 + Math.floor(f / 8) * 18, 10, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (key === 'int-ippudo' || key === 'int-japanese-dining') {
    // Warm natural Kyoto Hinoki timber interior, backlit shoji menu lattice, hanging warm lanterns & cypress ramen/sushi bar
    fillWall('#4a3220', '#22160e');
    for (let x = 0; x < W; x += 20) {
      const sh = 0.86 + hash2(x, 2.2) * 0.24;
      ctx.fillStyle = `rgb(${Math.floor(156 * sh)},${Math.floor(114 * sh)},${Math.floor(74 * sh)})`;
      ctx.fillRect(x, 0, 14, H);
    }
    const jpMenus = key === 'int-ippudo'
      ? ['白丸元味  SHIROMARU', '赤丸新味  AKAMARU', 'からか麺  KARAKA']
      : ['本格寿司  OMAKASE SUSHI', '特製ラーメン  ARTISAN RAMEN', '炭火焼肉  WAGYU YAKINIKU'];
    for (let s = 0; s < 3; s++) {
      const sx = 54 + s * 326;
      const sg = ctx.createLinearGradient(sx, 118, sx, 290);
      sg.addColorStop(0, '#fff5df');
      sg.addColorStop(1, '#e6cf9e');
      ctx.fillStyle = sg;
      ctx.fillRect(sx, 118, 268, 166);
      ctx.strokeStyle = '#3d2414';
      ctx.lineWidth = 6;
      ctx.strokeRect(sx, 118, 268, 166);
      for (let gx = sx + 67; gx < sx + 268; gx += 67) {
        ctx.beginPath();
        ctx.moveTo(gx, 118);
        ctx.lineTo(gx, 284);
        ctx.stroke();
      }
      ctx.fillStyle = '#5c1818';
      ctx.textAlign = 'center';
      fillAutoFitText(ctx, jpMenus[s], sx + 134, 210, 232, 22, '800', '"Noto Serif JP", serif', 2);
    }
    // Natural pale hinoki timber ramen counter & ceramic bowls
    ctx.fillStyle = '#cfa06c';
    ctx.fillRect(0, 336, W, 24);
    ctx.fillStyle = '#3a2214';
    ctx.fillRect(0, 360, W, 152);
  } else if (key === 'int-food-district' || key === 'int-kyochon' || key === 'int-korean-dining') {
    // Food District food hall / KyoChon Korean fried chicken / Korean kitchen & BBQ
    fillWall('#2d221b', '#16110e');
    for (let row = 0; row < 18; row++) {
      for (let col = 0; col < 16; col++) {
        ctx.fillStyle = (row + col) % 2 === 0 ? 'rgba(128, 76, 52, 0.22)' : 'rgba(90, 52, 36, 0.18)';
        ctx.fillRect(col * 64 + (row % 2) * 32, row * 28, 60, 24);
      }
    }
    const labels = key === 'int-kyochon'
      ? ['SOY GARLIC CHICKEN', 'RED PEPPER SERIES', 'HONEY GLAZED WINGS', 'SALSA & RICE BOWLS']
      : key === 'int-korean-dining'
        ? ['BUDAE JJIGAE HOTPOT', 'JJAJANGMYEON NOODLES', 'CRISPY WANG DONKAS', 'KOREAN BBQ BANCHAN']
        : ['NASI LEMAK', 'TEPPANYAKI', 'DIM SUM', 'WOK NOODLES'];
    for (let s = 0; s < 4; s++) {
      const sx = s * 256 + 16;
      // Sleek matte charcoal framed backlit menu board
      ctx.fillStyle = '#181412';
      ctx.fillRect(sx, 72, 224, 156);
      ctx.strokeStyle = '#b48a4e';
      ctx.lineWidth = 3;
      ctx.strokeRect(sx, 72, 224, 156);
      ctx.fillStyle = '#f5e8d0';
      ctx.textAlign = 'center';
      fillAutoFitText(ctx, labels[s], sx + 112, 114, 198, 20, '700', '"Fraunces", serif', 2);
      // Soft realistic plated dish silhouette under warm spot
      const dg = ctx.createRadialGradient(sx + 112, 174, 4, sx + 112, 174, 48);
      dg.addColorStop(0, 'rgba(220, 155, 85, 0.65)');
      dg.addColorStop(1, 'rgba(24, 20, 18, 0.0)');
      ctx.fillStyle = dg;
      ctx.fillRect(sx + 20, 128, 184, 90);
      // Warm culinary counter & oak paneling
      ctx.fillStyle = '#c4baa8';
      ctx.fillRect(sx - 6, 336, 236, 16);
      ctx.fillStyle = '#473022';
      ctx.fillRect(sx - 6, 352, 236, 160);
    }
  } else if (key === 'int-western-qsr') {
    // AUTHENTIC BURGER KING / KFC / TEXAS CHICKEN / STUFF'D / RICHEESE QUICK-SERVICE KITCHEN & MENU BOARDS (ZERO Nasi Lemak / Wok Noodles!)
    fillWall('#3b1812', '#1c0b08');
    ctx.fillStyle = '#b91c1c';
    ctx.fillRect(0, 0, W, 56);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(0, 54, W, 4);
    ctx.fillStyle = '#fef08a';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'FLAME-GRILLED BURGERS  •  CRISPY FRIED CHICKEN  •  GOLDEN FRIES  •  ICE-COLD SHAKES', W * 0.5, 37, W - 80, 19, '800', '"Oswald", sans-serif', 4);
    const qsrMenus = ['FLAME-GRILLED WHOPPER', 'CRISPY CHICKEN BUCKET', 'LOADED FRIES & WRAPS', 'FLOAT & SUNDAE BAR'];
    for (let s = 0; s < 4; s++) {
      const sx = s * 256 + 16;
      ctx.fillStyle = '#18110e';
      ctx.fillRect(sx, 74, 224, 168);
      ctx.strokeStyle = '#f97316';
      ctx.lineWidth = 4;
      ctx.strokeRect(sx, 74, 224, 168);
      ctx.fillStyle = '#fef08a';
      fillAutoFitText(ctx, qsrMenus[s], sx + 112, 114, 198, 19, '800', '"Oswald", sans-serif', 2);
      // Golden burger / crispy chicken combo illustration glow
      const bg = ctx.createRadialGradient(sx + 112, 184, 6, sx + 112, 184, 52);
      bg.addColorStop(0, 'rgba(249, 115, 22, 0.75)');
      bg.addColorStop(1, 'rgba(24, 17, 14, 0.0)');
      ctx.fillStyle = bg;
      ctx.fillRect(sx + 20, 132, 184, 96);
    }
    ctx.fillStyle = '#7c2d12';
    ctx.fillRect(0, 344, W, 168);
  } else if (key === 'int-hotpot' || key === 'int-tanyu') {
    // AUTHENTIC HAIDILAO HOT POT / SHABU-YO / TANYU GRILLED FISH SICHUAN & HOTPOT DINING HALL (ZERO Teppanyaki / Dim Sum!)
    const isTanyu = key === 'int-tanyu';
    fillWall(isTanyu ? '#1c1817' : '#3a1012', isTanyu ? '#0d0b0b' : '#1c0708');
    ctx.fillStyle = isTanyu ? '#18181b' : '#7f1d1d';
    ctx.fillRect(0, 0, W, 58);
    ctx.fillStyle = isTanyu ? '#ff5a00' : '#facc15';
    ctx.fillRect(0, 54, W, 5);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    fillAutoFitText(
      ctx,
      isTanyu
        ? '探鱼  TANYU  •  CHONGQING CHARCOAL GRILLED FISH  •  GREEN PEPPERCORN & MALA'
        : '海底捞  SICHUAN MALA & COLLAGEN HOT POT  •  A5 WAGYU  •  HAND-PULLED LA MIAN',
      W * 0.5,
      38,
      W - 80,
      19,
      '800',
      '"Jost", sans-serif',
      4
    );
    const hpMenus = isTanyu
      ? ['GREEN PEPPER GRILLED FISH', 'CHONGQING SPICY MALA FISH', 'GARLIC & GOLDEN BEANCURD', 'SIZZLING SKEWERS & ICE JELLY']
      : ['SICHUAN MALA & TOMATO POT', 'MARBLED WAGYU & KUROBUTA', 'KUNG FU HAND-PULLED NOODLES', 'SIGNATURE 24-SAUCE BAR'];
    for (let s = 0; s < 4; s++) {
      const sx = s * 256 + 16;
      ctx.fillStyle = '#181210';
      ctx.fillRect(sx, 78, 224, 182);
      ctx.strokeStyle = isTanyu ? '#ff5a00' : '#d4af37';
      ctx.lineWidth = 4;
      ctx.strokeRect(sx, 78, 224, 182);
      ctx.fillStyle = isTanyu ? '#ffedd5' : '#fef08a';
      fillAutoFitText(ctx, hpMenus[s], sx + 112, 126, 198, 18, '800', '"Jost", sans-serif', 2);
      const hg = ctx.createRadialGradient(sx + 112, 192, 6, sx + 112, 192, 54);
      hg.addColorStop(0, isTanyu ? 'rgba(255, 90, 0, 0.72)' : 'rgba(239, 68, 68, 0.72)');
      hg.addColorStop(1, 'rgba(24, 18, 16, 0.0)');
      ctx.fillStyle = hg;
      ctx.fillRect(sx + 20, 142, 184, 102);
    }
    ctx.fillStyle = isTanyu ? '#27272a' : '#4c1114';
    ctx.fillRect(0, 356, W, 156);
  } else if (key === 'int-western-dining') {
    // AUTHENTIC ANTE / NANDO'S / TGI FRIDAYS / ASTONS / MARCO / FISH & CO WESTERN STEAKHOUSE & GRILL BISTRO (ZERO Dim Sum / Wok Noodles!)
    fillWall('#261d18', '#140f0c');
    ctx.fillStyle = '#1c1512';
    ctx.fillRect(0, 0, W, 56);
    ctx.fillStyle = '#d4af37';
    ctx.fillRect(0, 54, W, 4);
    ctx.fillStyle = '#fde68a';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'CHARGRILLED STEAKS & RIBS  •  TRUFFLE PASTA  •  FLAME-GRILLED PERI-PERI  •  WINE CELLAR', W * 0.5, 37, W - 80, 18, '700', '"Cormorant Garamond", serif', 4);
    const westMenus = ['CHARGRILLED STEAK & RIBS', 'TRUFFLE CARBONARA PASTA', 'FLAME-GRILLED PLATTERS', 'ARTISAN WINE & MOCKTAILS'];
    for (let s = 0; s < 4; s++) {
      const sx = s * 256 + 16;
      ctx.fillStyle = '#161210';
      ctx.fillRect(sx, 76, 224, 174);
      ctx.strokeStyle = '#c9a056';
      ctx.lineWidth = 3;
      ctx.strokeRect(sx, 76, 224, 174);
      ctx.fillStyle = '#fef3c7';
      fillAutoFitText(ctx, westMenus[s], sx + 112, 124, 198, 19, '700', '"Playfair Display", serif', 2);
      const wg = ctx.createRadialGradient(sx + 112, 188, 6, sx + 112, 188, 52);
      wg.addColorStop(0, 'rgba(217, 119, 6, 0.65)');
      wg.addColorStop(1, 'rgba(22, 18, 16, 0.0)');
      ctx.fillStyle = wg;
      ctx.fillRect(sx + 20, 140, 184, 96);
    }
    ctx.fillStyle = '#3f2a1d';
    ctx.fillRect(0, 352, W, 160);
  } else if (key === 'int-chinese-asian') {
    // AUTHENTIC PUTIEN / DRAGON-I / YUN NANS / TAI ER / ASIAN SPECIALTY DINING HALL
    fillWall('#381614', '#1c0b0a');
    ctx.fillStyle = '#5c1414';
    ctx.fillRect(0, 0, W, 56);
    ctx.fillStyle = '#eab308';
    ctx.fillRect(0, 54, W, 4);
    ctx.fillStyle = '#fde68a';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'HANDCRAFTED LA MIAN & DIM SUM  •  SIGNATURE WOK SPECIALTIES  •  HERITAGE ASIAN CUISINE', W * 0.5, 37, W - 80, 18, '700', '"Cormorant Garamond", serif', 4);
    const asMenus = ['SIGNATURE WOK SPECIALTIES', 'HAND-PULLED LA MIAN', 'STEAMED ARTISAN DUMPLINGS', 'DOUBLE-BOILED HERBAL SOUP'];
    for (let s = 0; s < 4; s++) {
      const sx = s * 256 + 16;
      ctx.fillStyle = '#1e1210';
      ctx.fillRect(sx, 76, 224, 174);
      ctx.strokeStyle = '#eab308';
      ctx.lineWidth = 3;
      ctx.strokeRect(sx, 76, 224, 174);
      ctx.fillStyle = '#fef08a';
      fillAutoFitText(ctx, asMenus[s], sx + 112, 134, 198, 19, '700', '"Playfair Display", serif', 2);
    }
    ctx.fillStyle = '#4a2618';
    ctx.fillRect(0, 352, W, 160);
  } else if (key === 'int-teahouse-dessert') {
    // AUTHENTIC CHAGEE / TEALIVE / LLAOLLAO / MIXUE / BASKIN ROBBINS / GODIVA ORIENTAL TEAHOUSE & GELATO DESSERT BAR
    fillWall('#f5eee2', '#dfd2be');
    ctx.fillStyle = '#7c1318';
    ctx.fillRect(0, 0, W, 58);
    ctx.fillStyle = '#d4af37';
    ctx.fillRect(0, 55, W, 4);
    ctx.fillStyle = '#fff6e6';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'ORIENTAL FRESH MILK TEA & OOLONG  •  ARTISAN GELATO & FROZEN YOGURT  •  FRUIT SMOOTHIES', W * 0.5, 38, W - 80, 18, '700', '"Cormorant Garamond", serif', 4);
    const teaMenus = ['WHITE PEACH OOLONG MILK TEA', 'JASMINE GREEN TEA LATTE', 'FROZEN YOGURT & GELATO BAR', 'BROWN SUGAR PEARL & BINGSŪ'];
    for (let s = 0; s < 4; s++) {
      const sx = s * 256 + 16;
      ctx.fillStyle = '#241815';
      ctx.fillRect(sx, 76, 224, 162);
      ctx.strokeStyle = '#d4af37';
      ctx.lineWidth = 3;
      ctx.strokeRect(sx, 76, 224, 162);
      ctx.fillStyle = '#fde68a';
      fillAutoFitText(ctx, teaMenus[s], sx + 112, 146, 198, 18, '700', '"Jost", sans-serif', 2);
    }
    ctx.fillStyle = '#c8b294';
    ctx.fillRect(0, 336, W, 176);
  } else if (key === 'int-bakery') {
    // AUTHENTIC LAVENDER / LA BOHEME / SUN MOULIN / SECRET RECIPE / FAMOUS AMOS ARTISAN BAKERY & PATISSERIE
    fillWall('#f4ebe0', '#dccbb6');
    ctx.fillStyle = '#4a2816';
    ctx.fillRect(0, 0, W, 58);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(0, 55, W, 4);
    ctx.fillStyle = '#fef3c7';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'ARTISAN SOURDOUGH & CROISSANTS  •  HOKKAIDO BRIOCHE  •  SIGNATURE LAYER CAKES & TARTS', W * 0.5, 38, W - 80, 18, '700', '"Cormorant Garamond", serif', 4);
    const bakPal = ['#d97706', '#b45309', '#f59e0b', '#fcd34d', '#78350f', '#fef3c7'];
    for (let b = 0; b < 4; b++) {
      drawLitNiche(22 + b * 250, 74, 224, 246, '#fff8ed', '#92400e', bakPal, 4);
    }
    ctx.fillStyle = '#8c5832';
    ctx.fillRect(0, 344, W, 168);
  } else if (key === 'int-sephora') {
    // Photo-matched POV-14 G139C SEPHORA: Glossy obsidian walls, warm amber backlit upper frieze, backlit Dr.Jart+ skincare bays & sleek B&W tester counter!
    fillWall('#121216', '#08080b');
    // Warm amber backlit architectural upper beauty frieze (matching real POV-14!)
    const ambG = ctx.createLinearGradient(0, 0, 0, 62);
    ambG.addColorStop(0, '#c6833c');
    ambG.addColorStop(0.55, '#eab974');
    ambG.addColorStop(1, '#9a5f26');
    ctx.fillStyle = ambG;
    ctx.fillRect(0, 0, W, 56);
    ctx.fillStyle = '#0a0a0d';
    ctx.fillRect(0, 56, W, 6);
    ctx.fillStyle = '#181410';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'SEPHORA  •  SKINCARE  •  MAKEUP  •  FRAGRANCE  •  CLEAN BEAUTY', W * 0.5, 36, W - 80, 20, '700', '"Jost", sans-serif', 8);

    // 4 Illuminated Sephora brand wall bays (Bays 1-2: crisp backlit Dr.Jart+ clinical skincare; Bays 3-4: Fenty / Rare / luxury beauty)
    const bayCfg = [
      { brand: 'Dr.Jart+', hdrBg: '#ffffff', hdrFg: '#111114', accent: '#facc15', pal: ['#facc15', '#86efac', '#ffffff', '#e2e8f0', '#4ade80', '#fde047'] },
      { brand: 'Dr.Jart+  CICAPAIR', hdrBg: '#f8fafc', hdrFg: '#14532d', accent: '#22c55e', pal: ['#4ade80', '#ffffff', '#bef264', '#cbd5e1', '#facc15', '#86efac'] },
      { brand: 'RARE • FENTY', hdrBg: '#18181b', hdrFg: '#ffffff', accent: '#f472b6', pal: ['#f472b6', '#e8c4b8', '#b89468', '#f5e8dc', '#9f1239', '#ffffff'] },
      { brand: 'FRAGRANCE BAR', hdrBg: '#141418', hdrFg: '#fef3c7', accent: '#d4af37', pal: ['#f5e8c8', '#d4af37', '#e2e8f0', '#fda4af', '#18181b', '#fbbf24'] }
    ];
    for (let p = 0; p < 4; p++) {
      const bx = 22 + p * 250;
      const cfg = bayCfg[p];
      ctx.fillStyle = cfg.hdrBg;
      ctx.fillRect(bx, 72, 226, 36);
      ctx.fillStyle = cfg.accent;
      ctx.fillRect(bx, 105, 226, 4);
      ctx.fillStyle = cfg.hdrFg;
      ctx.textAlign = 'center';
      fillAutoFitText(ctx, cfg.brand, bx + 113, 97, 204, 20, '800', '"Jost", sans-serif', 3);
      drawLitNiche(bx, 114, 226, 266, p < 2 ? '#fafbfc' : '#ece7e0', '#18181c', cfg.pal, 5);
    }
    // Sleek black-and-white lacquered Sephora beauty tester counter along bottom
    ctx.fillStyle = '#0e0f13';
    ctx.fillRect(0, 396, W, 116);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 392, W, 10);
    for (let sx = 0; sx < W; sx += 64) {
      ctx.fillStyle = sx % 128 === 0 ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0)';
      ctx.fillRect(sx, 404, 32, 108);
    }
  } else if (key === 'int-sports') {
    // PHOTOREALISTIC ATHLETIC FLAGSHIP: Architectural concrete walls, moody editorial monochrome campaign poster, sleek sneaker display wall & dark apparel racks!
    fillWall('#262c36', '#14171e');
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 2;
    for (let x = 256; x < W; x += 256) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    // Moody desaturated photographic athletic editorial lightbox (left)
    const pg = ctx.createLinearGradient(36, 46, 290, 370);
    pg.addColorStop(0, '#1e293b');
    pg.addColorStop(0.55, '#334155');
    pg.addColorStop(1, '#0f172a');
    ctx.fillStyle = pg;
    ctx.fillRect(36, 46, 258, 336);
    const rim = ctx.createRadialGradient(165, 190, 12, 165, 190, 130);
    rim.addColorStop(0, 'rgba(226, 232, 240, 0.30)');
    rim.addColorStop(1, 'rgba(15, 23, 42, 0.0)');
    ctx.fillStyle = rim;
    ctx.fillRect(36, 46, 258, 336);
    ctx.fillStyle = 'rgba(248, 250, 252, 0.85)';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'ENGINEERED FOR MOTION', 165, 344, 224, 16, '700', '"Montserrat", sans-serif', 4);

    // Architectural backlit sneaker wall (center)
    drawLitNiche(330, 48, 340, 332, '#1f2530', '#cbd5e1', ['#e2e8f0', '#64748b', '#991b1b', '#1e3a5f', '#3f4a56', '#cbd5e1'], 4);
    // Matte-black technical apparel shelving & racks (right)
    drawLitNiche(706, 48, 282, 332, '#242a34', '#475569', ['#1e293b', '#475569', '#3f4f42', '#7c2d12', '#94a3b8'], 3);
    ctx.fillStyle = '#1b2029';
    ctx.fillRect(0, 404, W, 108);
  } else if (key === 'int-cafe') {
    // PHOTOREALISTIC LUXURY CAFÉ / PATISSERIE: Warm plaster walls, backlit oak shelving, ceramic espresso bar & glass cake showcase!
    fillWall('#ede6da', '#d4c9b8');
    // Minimalist framed dark-walnut menu board
    ctx.fillStyle = '#251e19';
    ctx.fillRect(46, 58, 316, 178);
    ctx.strokeStyle = '#b89668';
    ctx.lineWidth = 3;
    ctx.strokeRect(46, 58, 316, 178);
    ctx.fillStyle = '#f5ece0';
    ctx.textAlign = 'left';
    const items = ['SINGLE ORIGIN POUR-OVER', 'HOKKAIDO CREAM SHORTCAKE', 'ROASTED OOLONG LATTE', 'ARTISAN BUTTER CROISSANT'];
    for (let i = 0; i < 4; i++) {
      fillAutoFitText(ctx, items[i], 68, 100 + i * 36, 274, 15, '600', '"Montserrat", sans-serif', 2);
    }
    drawLitNiche(404, 54, 574, 192, '#dfd6c8', '#7c5334', ['#d6c5b3', '#526150', '#8b5e3c', '#e8dfd0', '#3d352e'], 2);
    // Travertine marble counter & warm backlit glass patisserie case
    ctx.fillStyle = '#dfd8cd';
    ctx.fillRect(0, 318, W, 194);
    ctx.fillStyle = 'rgba(255, 248, 236, 0.88)';
    ctx.fillRect(420, 266, 540, 128);
    ctx.strokeStyle = '#9c7c58';
    ctx.lineWidth = 4;
    ctx.strokeRect(420, 266, 540, 128);
    const pastryCols = ['#c88e56', '#d8a49c', '#e6d2a4', '#7a5036', '#c49664', '#e0c6b2'];
    for (let k = 0; k < 6; k++) {
      ctx.fillStyle = pastryCols[k];
      ctx.fillRect(444 + k * 84, 326, 56, 30);
      ctx.fillStyle = '#f8f5f0';
      ctx.fillRect(440 + k * 84, 356, 64, 5);
    }
  } else if (key === 'int-uniqlo') {
    // PHOTOREALISTIC UNIQLO: Crisp gallery white walls + realistic folded muted knitwear stacks (subtle shading, zero flat neon!)
    fillWall('#f2f3f5', '#dcdfe4');
    const uPal = ['#b83232', '#2b3a4f', '#526150', '#c4a684', '#383d46', '#d6d2c8', '#783c3c', '#455a64'];
    for (let b = 0; b < 4; b++) {
      drawLitNiche(22 + b * 250, 44, 224, 356, '#ebedf0', '#94a3b8', uPal, 5);
    }
    ctx.fillStyle = '#d4d8df';
    ctx.fillRect(0, 418, W, 94);
  } else if (key === 'int-cinema') {
    // SLEEK DARK-CHARCOAL & WARM-GOLD CINEMA FOYER / CONCESSION BACKWALL (TGV / MAYBANK IMAX / BITES / GSC / PJPAC)
    fillWall('#0e121b', '#07090e');
    ctx.fillStyle = '#141824';
    ctx.fillRect(0, 0, W, 56);
    ctx.fillStyle = '#d4af37';
    ctx.fillRect(0, 52, W, 4);
    ctx.fillStyle = '#fef3c7';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 22px "Montserrat", "Jost", sans-serif';
    fitFillText(ctx, 'TGV CINEMAS  •  MAYBANK IMAX  •  BITES CONCESSION  •  INDULGE', W * 0.5, 28, W * 0.84);
    const posterTitles = ['MAYBANK IMAX', 'INDULGE VIP', 'TGV JUNIOR', 'NOW SHOWING'];
    for (let p = 0; p < 4; p++) {
      const px = 38 + p * 244;
      const pg = ctx.createLinearGradient(px, 76, px, 376);
      pg.addColorStop(0, p % 2 === 0 ? '#1b2b48' : '#3d1522');
      pg.addColorStop(1, '#090c14');
      ctx.fillStyle = pg;
      ctx.fillRect(px, 76, 200, 300);
      ctx.strokeStyle = '#c49a45';
      ctx.lineWidth = 3;
      ctx.strokeRect(px, 76, 200, 300);
      const og = ctx.createRadialGradient(px + 100, 184, 8, px + 100, 184, 82);
      og.addColorStop(0, p % 2 === 0 ? 'rgba(125, 211, 252, 0.52)' : 'rgba(251, 191, 36, 0.52)');
      og.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = og;
      ctx.fillRect(px, 76, 200, 220);
      ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
      ctx.fillRect(px + 12, 326, 176, 36);
      ctx.fillStyle = '#fde68a';
      ctx.font = '800 16px "Jost", sans-serif';
      fitFillText(ctx, posterTitles[p], px + 100, 344, 156);
    }
    ctx.fillStyle = '#11141d';
    ctx.fillRect(0, 396, W, 116);
    ctx.fillStyle = 'rgba(212, 175, 55, 0.35)';
    ctx.fillRect(0, 396, W, 3);
  } else if (key === 'int-mrdiy') {
    // Photo-matched S319 MR. D.I.Y.: Bright white illuminated retail warehouse aisles packed with hardware, household & yellow PRICE LOCK tags!
    fillWall('#f4f4f0', '#deded8');
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(0, 0, W, 38);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(0, 38, W, 8);
    const diyPal = ['#dc2626', '#facc15', '#2563eb', '#16a34a', '#f97316', '#e2e8f0', '#334155'];
    for (let b = 0; b < 4; b++) {
      drawLitNiche(22 + b * 250, 62, 224, 330, '#eef0f2', '#475569', diyPal, 5);
      // Signature yellow MR. D.I.Y. hanging aisle price-lock signage!
      ctx.fillStyle = '#facc15';
      ctx.fillRect(88 + b * 250, 66, 92, 26);
      ctx.fillStyle = '#b91c1c';
      ctx.font = '800 13px "Jost", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('PRICE LOCK', 134 + b * 250, 84);
    }
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(0, 408, W, 104);
  } else if (key === 'int-toysrus') {
    // Photo-matched POV-17 TOYS"R"US DEEP-PERSPECTIVE 3D-FEEL ILLUMINATED TOY SUPERSTORE AISLES (replaces flat 2D cartoon box!)
    fillWall('#eef5ff', '#d6e4f7');
    // Bright recessed retail ceiling with perspective linear LED light rows
    ctx.fillStyle = '#1d4ed8';
    ctx.fillRect(0, 0, W, 62);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(0, 58, W, 6);
    const aisles = [
      { label: 'LEGO®', col: '#dc2626', pal: ['#ef4444', '#facc15', '#2563eb', '#22c55e', '#f8fafc'] },
      { label: 'NERF & ACTION', col: '#f97316', pal: ['#f97316', '#1d4ed8', '#eab308', '#334155', '#38bdf8'] },
      { label: 'BARBIE & DOLLS', col: '#ec4899', pal: ['#f472b6', '#fbcfe8', '#c084fc', '#fde047', '#ffffff'] },
      { label: 'PLUSH & GAMES', col: '#0ea5e9', pal: ['#38bdf8', '#34d399', '#fbbf24', '#fb7185', '#a78bfa'] }
    ];
    for (let a = 0; a < 4; a++) {
      const ax = 18 + a * 250;
      const aw = 232;
      // Overhead glowing aisle header banner
      ctx.fillStyle = aisles[a].col;
      ctx.fillRect(ax + 12, 14, aw - 24, 34);
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.font = '900 18px "Jost", sans-serif';
      ctx.fillText(aisles[a].label, ax + aw * 0.5, 37);

      // Deep shadowed perspective aisle bay with warm top wash
      const bg = ctx.createLinearGradient(ax, 76, ax, 396);
      bg.addColorStop(0, '#ffffff');
      bg.addColorStop(0.55, '#e8eff8');
      bg.addColorStop(1, '#c7d5e8');
      ctx.fillStyle = bg;
      ctx.fillRect(ax, 76, aw, 320);

      // Left & right angled shelving depth wings + 5 stocked toy rows with cast drop shadows
      ctx.fillStyle = 'rgba(15, 23, 42, 0.14)';
      ctx.fillRect(ax, 76, 14, 320);
      ctx.fillRect(ax + aw - 14, 76, 14, 320);
      drawLitNiche(ax + 12, 84, aw - 24, 304, '#f8fafc', '#1e40af', aisles[a].pal, 5);

      // Soft warm ceiling downlight cone per aisle
      const lg = ctx.createRadialGradient(ax + aw * 0.5, 76, 8, ax + aw * 0.5, 190, 130);
      lg.addColorStop(0, 'rgba(255, 252, 235, 0.42)');
      lg.addColorStop(1, 'rgba(255, 252, 235, 0.0)');
      ctx.fillStyle = lg;
      ctx.fillRect(ax, 76, aw, 240);
    }
    // Bright glossy tile superstore floor with soft colored shelf bounce
    const fg = ctx.createLinearGradient(0, 398, 0, H);
    fg.addColorStop(0, '#dbe6f4');
    fg.addColorStop(1, '#c2d2e8');
    ctx.fillStyle = fg;
    ctx.fillRect(0, 398, W, H - 398);
  } else if (key === 'int-popmart' || key === 'int-toptoy' || key === 'int-toys-bright') {
    // Photo-matched POV-31 POP MART / TOP TOY: Vibrant hot-pink & neon-lime gallery-lit blind-box showcase walls!
    const isPop = key === 'int-popmart';
    fillWall(isPop ? '#fdf2f8' : key === 'int-toptoy' ? '#f3f0ff' : '#f1f5f9', isPop ? '#fce7f3' : key === 'int-toptoy' ? '#e0e7ff' : '#dde3ea');
    const toyPal = ['#ec4899', '#38bdf8', '#facc15', '#a78bfa', '#34d399', '#fb7185', '#fb923c'];
    drawLitNiche(24, 62, 300, 330, '#ffffff', isPop ? '#ec4899' : '#94a3b8', toyPal, 5);
    ctx.fillStyle = isPop ? '#db2777' : key === 'int-toptoy' ? '#1e1b4b' : '#18181b';
    ctx.fillRect(348, 62, 328, 330);
    ctx.strokeStyle = isPop ? '#fef08a' : key === 'int-toptoy' ? '#38bdf8' : '#d4e426';
    ctx.lineWidth = 6;
    ctx.strokeRect(352, 66, 320, 322);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.font = '900 34px "Jost", sans-serif';
    ctx.fillText(key === 'int-toptoy' ? 'SPACE • TOP TOY' : isPop ? 'POP MART • BLIND BOX' : 'COLLECTIBLES', 512, 128);
    drawLitNiche(372, 160, 280, 212, '#18181b', '#fde047', toyPal, 3);
    drawLitNiche(700, 62, 300, 330, '#ffffff', isPop ? '#ec4899' : '#94a3b8', toyPal, 5);
    ctx.fillStyle = isPop ? '#fbcfe8' : '#d8dee6';
    ctx.fillRect(0, 406, W, 106);
  } else if (key === 'int-tech') {
    // Sleek modern consumer tech showroom (Harvey Norman, Dreame, IT One, Machines) — illuminated OLED TV wall & device shelves!
    fillWall('#1c2028', '#101318');
    const techPal = ['#cbd5e1', '#38bdf8', '#94a3b8', '#e2e8f0', '#475569'];
    drawLitNiche(24, 54, 286, 334, '#242a34', '#64748b', techPal, 4);
    // Center illuminated OLED display wall
    const oledG = ctx.createLinearGradient(344, 54, 680, 330);
    oledG.addColorStop(0, '#0f172a');
    oledG.addColorStop(0.5, '#0284c7');
    oledG.addColorStop(1, '#312e81');
    ctx.fillStyle = oledG;
    ctx.fillRect(344, 64, 336, 206);
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 4;
    ctx.strokeRect(344, 64, 336, 206);
    ctx.fillStyle = '#f8fafc';
    ctx.textAlign = 'center';
    ctx.font = '700 24px "Jost", sans-serif';
    ctx.fillText('ULTRA HD • SMART LIVING', 512, 174);
    drawLitNiche(714, 54, 286, 334, '#242a34', '#64748b', techPal, 4);
    ctx.fillStyle = '#181c24';
    ctx.fillRect(0, 404, W, 108);
  } else if (key === 'int-furniture') {
    // Warm modern home living / designer furniture & framed art showroom (Signature Kitchen, Nitori, MUJI, Home's Harmony)
    fillWall('#efe8dc', '#d8cebe');
    const furnPal = ['#d6c5b3', '#8b6848', '#526150', '#c4a684', '#f5f0e6', '#b8944a'];
    for (let b = 0; b < 3; b++) {
      const bx = 26 + b * 332;
      drawLitNiche(bx, 54, 184, 334, '#e6ded0', '#8c6a4a', furnPal, 4);
      // Framed warm gallery artwork beside illuminated living-room shelving
      const ax = bx + 198;
      ctx.fillStyle = '#faf6f0';
      ctx.fillRect(ax, 68, 106, 148);
      ctx.strokeStyle = '#b8944a';
      ctx.lineWidth = 4;
      ctx.strokeRect(ax, 68, 106, 148);
      ctx.fillStyle = b === 1 ? '#7c4a32' : '#3b5249';
      ctx.fillRect(ax + 12, 80, 82, 124);
      ctx.fillStyle = '#e6c88a';
      ctx.beginPath();
      ctx.arc(ax + 53, 142, 26, 0, Math.PI * 2);
      ctx.fill();
      // Warm upholstered accent credenza below framed artwork
      ctx.fillStyle = '#8c623e';
      ctx.fillRect(ax, 256, 106, 128);
      ctx.fillStyle = '#d4af37';
      ctx.fillRect(ax + 8, 264, 90, 4);
    }
    ctx.fillStyle = '#bfa98e';
    ctx.fillRect(0, 404, W, 108);
  } else if (key === 'int-nitori') {
    // AUTHENTIC 1 UTAMA F101 NITORI JAPANESE HOME FURNISHINGS SHOWROOM:
    // Signature Nitori teal header band + warm birch living-room vignette, ceramic tableware wall & rolled bedding cubbies!
    fillWall('#f6f3ec', '#e5dec9');
    ctx.fillStyle = '#0d9488';
    ctx.fillRect(0, 0, W, 62);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'ニトリ  NITORI  •  SOFA & LIVING  •  KITCHENWARE  •  N-COOL BEDDING', W * 0.5, 42, W - 80, 20, '800', '"Jost", sans-serif', 4);
    const nitPal = ['#0d9488', '#f5f0e6', '#94a3b8', '#d6c5b3', '#cbd5e1', '#5eead4'];
    drawLitNiche(24, 78, 300, 308, '#faf8f2', '#c8b28e', nitPal, 5);
    // Center Scandinavian/Japanese living-room wall vignette (oak slats, framed botanical print & linen sofa)
    ctx.fillStyle = '#e8dec8';
    ctx.fillRect(348, 78, 328, 308);
    for (let sx = 354; sx < 672; sx += 16) {
      ctx.fillStyle = 'rgba(168, 128, 82, 0.28)';
      ctx.fillRect(sx, 78, 8, 308);
    }
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(442, 102, 140, 118);
    ctx.strokeStyle = '#0d9488';
    ctx.lineWidth = 4;
    ctx.strokeRect(442, 102, 140, 118);
    ctx.fillStyle = '#0d9488';
    ctx.beginPath();
    ctx.arc(512, 161, 34, 0, Math.PI * 2);
    ctx.fill();
    // Cozy Nitori oatmeal-linen 3-seater sofa & oak coffee table in center bay
    ctx.fillStyle = '#d4c9b8';
    ctx.fillRect(382, 268, 260, 88);
    ctx.fillStyle = '#0d9488';
    ctx.fillRect(402, 276, 52, 38);
    ctx.fillRect(570, 276, 52, 38);
    drawLitNiche(700, 78, 300, 308, '#faf8f2', '#c8b28e', nitPal, 5);
    ctx.fillStyle = '#d4bc94';
    ctx.fillRect(0, 404, W, 108);
  } else if (key === 'int-apothecary' || key === 'int-neals-yard') {
    // AUTHENTIC 1 UTAMA NEAL'S YARD REMEDIES ('int-neals-yard') & BOTANICAL/TCM APOTHECARY ('int-apothecary'):
    // Deep cobalt & warm oak apothecary cabinetry packed with rows of glowing cobalt-blue & amber glass tincture bottles!
    const isNeals = key === 'int-neals-yard';
    fillWall(isNeals ? '#142e5c' : '#241e1a', isNeals ? '#0b1b38' : '#14110e');
    ctx.fillStyle = isNeals ? '#1d4ed8' : '#3a2a1d';
    ctx.fillRect(0, 0, W, 58);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    fillAutoFitText(
      ctx,
      isNeals
        ? "NEAL'S YARD REMEDIES  •  ORGANIC ESSENTIAL OILS  •  HERBAL TINCTURES"
        : 'BOTANICAL & HERBAL APOTHECARY  •  ESSENTIAL OILS  •  WELLNESS ELIXIRS',
      W * 0.5,
      39,
      W - 80,
      19,
      '700',
      '"Cormorant Garamond", serif',
      4
    );
    const bottlePal = isNeals
      ? ['#1d4ed8', '#2563eb', '#1e40af', '#f8fafc', '#93c5fd', '#3b82f6']
      : ['#b45309', '#78350f', '#f5efe6', '#15803d', '#d97706', '#e2e8f0'];
    for (let b = 0; b < 4; b++) {
      drawLitNiche(22 + b * 250, 74, 224, 312, isNeals ? '#e0ecf8' : '#efe7da', isNeals ? '#1e3a8a' : '#785230', bottlePal, 5);
    }
    ctx.fillStyle = isNeals ? '#1e3a8a' : '#5c3d24';
    ctx.fillRect(0, 402, W, 110);
    ctx.fillStyle = '#d4af37';
    ctx.fillRect(0, 398, W, 5);
  } else if (key === 'int-melvita') {
    // DEDICATED SINGLE-BRAND MELVITA PROVENCE INTERIOR (F140A):
    // Full-width sunlit Provence honey-cream wall, organic argan & floral water apothecary bays flanking a central golden honeycomb hexagon gallery!
    fillWall('#fbf4e4', '#f1e4c8');
    ctx.fillStyle = '#15803d';
    ctx.fillRect(0, 0, W, 56);
    ctx.fillStyle = '#eab308';
    ctx.fillRect(0, 56, W, 4);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'Melvita  •  ORGANIC ARGAN OIL & FLORAL WATERS  •  PROVENCE FRANCE', W * 0.5, 38, W - 80, 20, '700', '"Cormorant Garamond", serif', 4);
    drawLitNiche(24, 76, 260, 310, '#fff9eb', '#d97706', ['#f59e0b', '#16a34a', '#fbbf24', '#fef08a', '#b45309'], 5);
    drawLitNiche(740, 76, 260, 310, '#fff9eb', '#d97706', ['#fbbf24', '#15803d', '#f59e0b', '#fef3c7', '#92400e'], 5);
    // Central golden honeycomb hexagon botanical wall
    ctx.fillStyle = '#fdf6e2';
    ctx.fillRect(304, 76, 416, 310);
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 3.5;
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 5; col++) {
        const hx = 356 + col * 72 + (row % 2) * 32;
        const hy = 122 + row * 64;
        if (hx > 690) continue;
        ctx.fillStyle = (row + col) % 2 === 0 ? 'rgba(251, 191, 36, 0.36)' : 'rgba(245, 158, 11, 0.18)';
        ctx.beginPath();
        for (let s = 0; s < 6; s++) {
          const a = (s * Math.PI) / 3 + Math.PI / 6;
          if (s === 0) ctx.moveTo(hx + Math.cos(a) * 26, hy + Math.sin(a) * 26);
          else ctx.lineTo(hx + Math.cos(a) * 26, hy + Math.sin(a) * 26);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    }
    ctx.fillStyle = '#bfa882';
    ctx.fillRect(0, 402, W, 110);
  } else if (key === 'int-hooga') {
    // Photo-matched POV-15 HOOGA SCANDINAVIAN HYGGE SHOWROOM (F140B):
    // Moody warm dark-walnut horizontal cladding, glowing warm-white cursive neon quote "Finding Hygge Every Single Moment",
    // warm amber backlit diffuser/ceramic shelving & black steel four-poster bed dressed in lavender-grey linens!
    fillWall('#2c241d', '#1c1611');
    // Subtle warm dark-walnut horizontal cladding planks
    for (let y = 0; y < 402; y += 22) {
      ctx.fillStyle = y % 44 === 0 ? 'rgba(138, 102, 68, 0.16)' : 'rgba(18, 12, 8, 0.24)';
      ctx.fillRect(0, y, W, 2);
    }
    // Glowing warm-white script neon quote along upper gallery wall (matched to real POV-15!)
    const ng = ctx.createRadialGradient(W * 0.5, 62, 12, W * 0.5, 62, 360);
    ng.addColorStop(0, 'rgba(255, 238, 198, 0.28)');
    ng.addColorStop(1, 'rgba(255, 238, 198, 0.0)');
    ctx.fillStyle = ng;
    ctx.fillRect(0, 0, W, 130);
    ctx.fillStyle = '#fff8e7';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'Finding Hooga Every Day, Every Moment', W * 0.5, 76, 720, 34, '600', '"Cormorant Garamond", "Georgia", serif', 3, true);

    // Left & Right warm-walnut backlit reed diffuser, ceramic vase & folded linen shelving bays
    drawLitNiche(24, 118, 286, 274, '#3d3025', '#d4a359', ['#f5efe6', '#d6c7b2', '#9ca3af', '#c8a986', '#faf6f0'], 4);
    drawLitNiche(714, 118, 286, 274, '#3d3025', '#d4a359', ['#ebe4d8', '#b89f82', '#6b7280', '#e5dec9', '#f8fafc'], 4);

    // Center signature black-steel four-poster hygge bed vignette dressed in soft lavender-grey & white linens!
    ctx.fillStyle = '#362c24';
    ctx.fillRect(334, 118, 356, 274);
    const bedGlow = ctx.createRadialGradient(512, 180, 16, 512, 230, 175);
    bedGlow.addColorStop(0, 'rgba(255, 232, 186, 0.44)');
    bedGlow.addColorStop(1, 'rgba(255, 232, 186, 0.0)');
    ctx.fillStyle = bedGlow;
    ctx.fillRect(334, 118, 356, 274);
    // Matte black four-poster canopy frame
    ctx.strokeStyle = '#111114';
    ctx.lineWidth = 7;
    ctx.strokeRect(366, 138, 292, 246);
    // Soft ivory pillows + lavender-grey duvet throw
    ctx.fillStyle = '#f8f5f0';
    ctx.fillRect(388, 258, 114, 38);
    ctx.fillRect(522, 258, 114, 38);
    ctx.fillStyle = '#b7b3c4';
    ctx.fillRect(374, 296, 276, 86);
    ctx.fillStyle = '#e8e2d8';
    ctx.fillRect(374, 296, 276, 24);
    // Warm honey-oak showroom floor apron
    ctx.fillStyle = '#6e553e';
    ctx.fillRect(0, 402, W, 110);
  } else if (key === 'int-putien') {
    // Photo-matched POV-20 G213A PUTIEN 莆田: Bright warm timber-mullioned Fujian dining interior + pale teal calligraphy scroll + warm pendant lanterns!
    fillWall('#f6efe3', '#e5dac7');
    ctx.fillStyle = '#56b4d3';
    ctx.fillRect(0, 0, W, 52);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, '莆田  PUTIEN  •  MICHELIN ONE-STAR FUJIAN CUISINE', W * 0.5, 34, W - 80, 22, '700', '"Noto Serif JP", serif', 5);
    // Bright open dining gallery with timber lattice dividers & glowing round rice-paper pendant lanterns
    for (let b = 0; b < 4; b++) {
      const bx = 24 + b * 248;
      ctx.fillStyle = '#fff9f0';
      ctx.fillRect(bx, 68, 224, 324);
      // Warm honey-timber mullion frame
      ctx.strokeStyle = '#8b5e34';
      ctx.lineWidth = 8;
      ctx.strokeRect(bx, 68, 224, 324);
      // Glowing pendant globe inside each dining bay
      ctx.strokeStyle = '#5c3c1e';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(bx + 112, 68);
      ctx.lineTo(bx + 112, 134);
      ctx.stroke();
      const lg = ctx.createRadialGradient(bx + 112, 154, 4, bx + 112, 154, 52);
      lg.addColorStop(0, '#fffce8');
      lg.addColorStop(0.5, '#fde68a');
      lg.addColorStop(1, 'rgba(253, 230, 138, 0)');
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.arc(bx + 112, 154, 52, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fef9c3';
      ctx.beginPath();
      ctx.arc(bx + 112, 154, 18, 0, Math.PI * 2);
      ctx.fill();
      // Dressed white-linen dining table & dark walnut chairs
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(bx + 36, 294, 152, 64);
      ctx.fillStyle = '#7cb3cf';
      ctx.fillRect(bx + 36, 294, 152, 12);
    }
    ctx.fillStyle = '#d6c8b2';
    ctx.fillRect(0, 404, W, 108);
  } else if (key === 'int-res-toe-run') {
    // Photo-matched POV-22 2F Promenade Res|Toe|Run: Bright pure-white sneaker boutique w/ backlit lifestyle poster headers, floor-to-ceiling black steel shelving & stacked canary-yellow shoeboxes!
    fillWall('#fbfcfd', '#eef1f5');
    // Bright white ceiling light cove + deep burgundy accent trim
    ctx.fillStyle = '#881337';
    ctx.fillRect(0, 0, W, 42);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'Res|Toe|Run  •  BIRKENSTOCK • HOKA • ON • NEW BALANCE • FITFLOP', W * 0.5, 28, W - 80, 18, '800', '"Jost", sans-serif', 5);
    const shoePal = ['#111827', '#dc2626', '#2563eb', '#f59e0b', '#10b981', '#e2e8f0', '#7c3aed', '#d97706'];
    const posters = [
      { label: 'BIRKENSTOCK', c1: '#e0f2fe', c2: '#bae6fd', fg: '#0f172a' },
      { label: 'HOKA  FLY HUMAN', c1: '#fef3c7', c2: '#fde68a', fg: '#1e3a8a' },
      { label: 'ON RUNNING', c1: '#f1f5f9', c2: '#cbd5e1', fg: '#111827' },
      { label: 'NEW BALANCE', c1: '#fee2e2', c2: '#fecaca', fg: '#7f1d1d' }
    ];
    // 4 floor-to-ceiling matte-black steel shelving bays on bright white backdrop
    for (let b = 0; b < 4; b++) {
      const bx = 22 + b * 250;
      const bw = 226;
      const ps = posters[b];
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(bx, 56, bw, 342);
      // Bright backlit lifestyle campaign poster header across top of each bay
      const pg = ctx.createLinearGradient(bx + 8, 58, bx + 8, 126);
      pg.addColorStop(0, ps.c1);
      pg.addColorStop(1, ps.c2);
      ctx.fillStyle = pg;
      ctx.fillRect(bx + 8, 58, bw - 16, 66);
      ctx.fillStyle = ps.fg;
      ctx.textAlign = 'center';
      fillAutoFitText(ctx, ps.label, bx + bw * 0.5, 99, bw - 32, 18, '800', '"Jost", sans-serif', 3);

      // Black steel upright posts
      ctx.fillStyle = '#18181b';
      ctx.fillRect(bx, 56, 8, 342);
      ctx.fillRect(bx + bw - 8, 56, 8, 342);
      // 4 illuminated horizontal black-steel shoe shelves packed with crisp sneaker silhouettes
      for (let r = 0; r < 4; r++) {
        const sy = 166 + r * 44;
        ctx.fillStyle = '#18181b';
        ctx.fillRect(bx, sy, bw, 5);
        for (let s = 0; s < 5; s++) {
          const sx = bx + 18 + s * 40;
          ctx.fillStyle = shoePal[(b * 7 + r * 3 + s) % shoePal.length];
          ctx.fillRect(sx, sy - 18, 28, 12);
          ctx.fillStyle = '#f8fafc';
          ctx.fillRect(sx - 1, sy - 6, 30, 5);
        }
      }
      // Stacked canary-yellow shoeboxes along the bottom of every bay (signature POV-22 merchandising!)
      ctx.fillStyle = '#18181b';
      ctx.fillRect(bx, 326, bw, 5);
      for (let col = 0; col < 3; col++) {
        const boxX = bx + 14 + col * 67;
        for (let st = 0; st < 3; st++) {
          const boxY = 374 - st * 21;
          ctx.fillStyle = st % 2 === 0 ? '#facc15' : '#fde047';
          ctx.fillRect(boxX, boxY, 62, 19);
          ctx.fillStyle = '#eab308';
          ctx.fillRect(boxX, boxY, 62, 5);
          ctx.strokeStyle = '#ca8a04';
          ctx.lineWidth = 1;
          ctx.strokeRect(boxX, boxY, 62, 19);
          // Crisp white side size-label sticker
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(boxX + 42, boxY + 7, 14, 8);
        }
      }
    }
    ctx.fillStyle = '#e5e7eb';
    ctx.fillRect(0, 404, W, 108);
  } else if (key === 'int-luggage') {
    // AUTHENTIC 1 UTAMA SAMSONITE / WINTER TIME / HYPERGEAR / TOMTOC / KIPLING:
    // Illuminated tiered hard-shell ribbed spinner suitcase gallery (carry-on, medium & trunk spinners with caster wheels & telescoping handles)!
    fillWall('#141c2e', '#0a0f1a');
    ctx.fillStyle = '#0c1e3a';
    ctx.fillRect(0, 0, W, 58);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(0, 56, W, 4);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'HARD-SHELL SPINNER LUGGAGE  •  POLYCARBONATE  •  BUSINESS CARRY  •  HERITAGE LEATHER', W * 0.5, 38, W - 80, 18, '700', '"Jost", sans-serif', 4);
    const caseCols = ['#cbd5e1', '#1e293b', '#991b1b', '#1d4ed8', '#b4944e', '#334155'];
    for (let b = 0; b < 4; b++) {
      const bx = 24 + b * 248;
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(bx, 74, 224, 314);
      ctx.strokeStyle = b === 3 ? '#d4af37' : '#38bdf8';
      ctx.lineWidth = 3;
      ctx.strokeRect(bx, 74, 224, 314);
      for (let tier = 0; tier < 2; tier++) {
        const sy = 216 + tier * 150;
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(bx + 12, sy, 200, 6);
        for (let c = 0; c < 3; c++) {
          const cx = bx + 26 + c * 62;
          const cw = 46;
          const ch = 76 + (tier * 12);
          const cy = sy - ch - 6;
          // Telescoping dual-tube suitcase handle
          ctx.strokeStyle = '#cbd5e1';
          ctx.lineWidth = 3;
          ctx.strokeRect(cx + 14, cy - 18, 18, 18);
          // Ribbed polycarbonate hard-shell spinner suitcase body
          ctx.fillStyle = caseCols[(b * 2 + tier + c) % caseCols.length];
          ctx.fillRect(cx, cy, cw, ch);
          ctx.strokeStyle = 'rgba(255,255,255,0.28)';
          ctx.lineWidth = 2;
          for (let r = 8; r < cw - 6; r += 9) {
            ctx.beginPath();
            ctx.moveTo(cx + r, cy + 6);
            ctx.lineTo(cx + r, cy + ch - 6);
            ctx.stroke();
          }
          // 4 Spinner caster wheels
          ctx.fillStyle = '#09090b';
          ctx.fillRect(cx + 4, sy - 6, 6, 6);
          ctx.fillRect(cx + cw - 10, sy - 6, 6, 6);
        }
      }
    }
    ctx.fillStyle = '#1e2533';
    ctx.fillRect(0, 404, W, 108);
  } else if (key === 'int-footwear') {
    // AUTHENTIC 1 UTAMA ALDO • NAELOFAR / CHARLES & KEITH / CLARKS / ECCO / VINCCI / BIRKENSTOCK:
    // Floating illuminated horizontal shoe-wall shelves with angled 3D footwear pairs + central full-height try-on mirror!
    const isDarkShoe = false;
    fillWall('#f4efe6', '#dfd5c6');
    ctx.fillStyle = '#231b15';
    ctx.fillRect(0, 0, W, 56);
    ctx.fillStyle = '#f5ebe0';
    ctx.textAlign = 'center';
    fillAutoFitText(
      ctx,
      'DESIGNER FOOTWEAR & LEATHER BOUTIQUE  •  TRY-ON SALON  •  HEELS • LOAFERS • SNEAKERS',
      W * 0.5,
      37,
      W - 80,
      18,
      '700',
      '"Jost", sans-serif',
      4
    );
    const shoeCols = ['#18181b', '#8b4e24', '#d6c5b3', '#991b1b', '#1e3a8a', '#b4944e', '#f472b6'];
    for (let b = 0; b < 4; b++) {
      const bx = 24 + b * 248;
      ctx.fillStyle = isDarkShoe ? '#262c3a' : '#fcf9f4';
      ctx.fillRect(bx, 72, 224, 316);
      ctx.strokeStyle = '#c9a66b';
      ctx.lineWidth = 3;
      ctx.strokeRect(bx, 72, 224, 316);
      for (let r = 1; r <= 5; r++) {
        const sy = 72 + r * 56;
        // Warm under-shelf LED strip
        const lg = ctx.createLinearGradient(bx, sy, bx, sy + 16);
        lg.addColorStop(0, 'rgba(255, 232, 185, 0.55)');
        lg.addColorStop(1, 'rgba(255, 232, 185, 0.0)');
        ctx.fillStyle = lg;
        ctx.fillRect(bx + 8, sy + 4, 208, 14);
        ctx.fillStyle = '#b4944e';
        ctx.fillRect(bx + 8, sy, 208, 4);
        // 4 Distinct side-profile shoe silhouettes on each illuminated floating shelf (ZERO tall handbag blocks!)
        for (let s = 0; s < 4; s++) {
          const sx = bx + 18 + s * 50;
          ctx.fillStyle = shoeCols[(b + r + s) % shoeCols.length];
          // Heel/upper back + sloped vamp + toe box + crisp white/tan sole
          ctx.beginPath();
          ctx.moveTo(sx, sy - 20);
          ctx.lineTo(sx + 14, sy - 20);
          ctx.lineTo(sx + 26, sy - 10);
          ctx.lineTo(sx + 38, sy - 8);
          ctx.lineTo(sx + 38, sy - 3);
          ctx.lineTo(sx, sy - 3);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = '#f8fafc';
          ctx.fillRect(sx, sy - 3, 38, 3);
        }
      }
    }
    ctx.fillStyle = isDarkShoe ? '#141820' : '#cabca6';
    ctx.fillRect(0, 404, W, 108);
  } else if (key === 'int-apparel-light' || key === 'int-apparel-dark') {
    // AUTHENTIC CONTEMPORARY APPAREL STORE MERCHANDISING (iORA, Giordano, Nichii, Padini, Brands Outlet, Mango, Pull&Bear, Cotton On, Levi's, HLA, G2000):
    // Brushed-steel perimeter garment rails with hanging shirts/blazers/dresses on hangers, central folded denim cubbies & backlit fitting-room portal (ZERO KEDAI BLESS leak!)
    const isL = key === 'int-apparel-light';
    fillWall(isL ? '#f3eee6' : '#1e222b', isL ? '#ded5c6' : '#12151b');
    ctx.fillStyle = isL ? '#262320' : '#111827';
    ctx.fillRect(0, 0, W, 56);
    ctx.fillStyle = '#d4af37';
    ctx.fillRect(0, 54, W, 4);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'NEW SEASON COLLECTION  •  TAILORED APPAREL  •  DENIM & KNITWEAR  •  FITTING ROOMS', W * 0.5, 37, W - 80, 18, '700', '"Jost", sans-serif', 4);

    const garmPal = isL
      ? ['#d6c7b2', '#8c6d53', '#2b3a4a', '#b85d43', '#526150', '#f5f0e6', '#3f3a36']
      : ['#1e3a5f', '#991b1b', '#d97706', '#e2e8f0', '#334155', '#475569', '#f8fafc'];

    for (let b = 0; b < 4; b++) {
      const bx = 22 + b * 250;
      ctx.fillStyle = isL ? '#faf6f0' : '#282d38';
      ctx.fillRect(bx, 72, 226, 316);
      ctx.strokeStyle = isL ? '#b8a992' : '#475569';
      ctx.lineWidth = 3;
      ctx.strokeRect(bx, 72, 226, 316);

      // Upper Tier: Brushed chrome horizontal garment rail with 9 hanging shirts/jackets on hangers!
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(bx + 12, 108, 202, 5);
      for (let g = 0; g < 9; g++) {
        const gx = bx + 18 + g * 21;
        // Coat hanger hook
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(gx + 7, 108);
        ctx.lineTo(gx + 7, 118);
        ctx.stroke();
        // Hanging tailored shirt / jacket / dress silhouette
        ctx.fillStyle = garmPal[(b * 3 + g) % garmPal.length];
        ctx.fillRect(gx, 118, 15, 92 + (g % 2) * 14);
        ctx.fillStyle = 'rgba(255,255,255,0.18)';
        ctx.fillRect(gx + 2, 118, 3, 90);
      }

      // Lower Tier: 2 Backlit oak shelves with neatly folded denim & knitwear stacks!
      for (let sh = 0; sh < 2; sh++) {
        const sy = 278 + sh * 68;
        ctx.fillStyle = '#a88458';
        ctx.fillRect(bx + 12, sy, 202, 6);
        for (let stIdx = 0; stIdx < 4; stIdx++) {
          const sx = bx + 20 + stIdx * 48;
          for (let fold = 0; fold < 4; fold++) {
            ctx.fillStyle = garmPal[(b + sh + stIdx + fold) % garmPal.length];
            ctx.fillRect(sx, sy - 10 - fold * 9, 38, 7);
          }
        }
      }
    }
    ctx.fillStyle = isL ? '#c8baa6' : '#151820';
    ctx.fillRect(0, 404, W, 108);
  } else if (key === 'int-mission-q') {
    // AUTHENTIC 1 UTAMA 1F F625 MISSION Q ESCAPE ROOM & VRFUN ARENA:
    // Cyberpunk steel puzzle-vault door, glowing gold keyhole timer, neon laser grid & mystery cipher chambers!
    fillWall('#0d0b20', '#060510');
    ctx.fillStyle = '#1e1b4b';
    ctx.fillRect(0, 0, W, 58);
    ctx.fillStyle = '#f43f5e';
    ctx.fillRect(0, 56, W, 4);
    ctx.fillStyle = '#fef08a';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'MISSION-Q ESCAPE ROOM  •  VAULT 01: CYBER HEIST  •  VAULT 02: PHARAOH TOMB  •  60:00', W * 0.5, 38, W - 80, 18, '800', '"Oswald", sans-serif', 4);
    for (let b = 0; b < 3; b++) {
      const bx = 34 + b * 328;
      ctx.fillStyle = '#15132e';
      ctx.fillRect(bx, 76, 296, 308);
      ctx.strokeStyle = b === 1 ? '#facc15' : '#38bdf8';
      ctx.lineWidth = 4;
      ctx.strokeRect(bx, 76, 296, 308);
      // Circular bank-vault gear wheel & glowing neon keyhole in center of each escape chamber door
      const cx = bx + 148;
      const cy = 224;
      ctx.strokeStyle = b === 1 ? '#f43f5e' : '#22d3ee';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(cx, cy, 78, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(cx, cy, 52, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#fef08a';
      fillAutoFitText(ctx, b === 0 ? 'CHAMBER I • ENIGMA' : b === 1 ? 'LOCKED • 59:42' : 'CHAMBER II • MATRIX', cx, 114, 250, 18, '800', '"Oswald", sans-serif', 3);
    }
    ctx.fillStyle = '#110e24';
    ctx.fillRect(0, 404, W, 108);
  } else if (key === 'int-jewellery') {
    // AUTHENTIC LUXURY JEWELLERY & SWISS TIMEPIECE SALON (Swarovski, Pandora, TAG Heuer, DeGem, Tomei, Wah Chan, SK, TSL, Royal Selangor):
    fillWall('#171422', '#0c0a12');
    ctx.fillStyle = '#1e1b4b';
    ctx.fillRect(0, 0, W, 56);
    ctx.fillStyle = '#d4af37';
    ctx.fillRect(0, 54, W, 4);
    ctx.fillStyle = '#fde68a';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'FINE DIAMONDS  •  916 & 999 GOLD  •  SWISS HAUTE HORLOGERIE  •  VIP SALON', W * 0.5, 37, W - 80, 18, '700', '"Cormorant Garamond", serif', 5);
    for (let b = 0; b < 4; b++) {
      const bx = 24 + b * 248;
      // Backlit champagne-velvet museum jewellery vitrine with glowing ring/watch bust stands
      ctx.fillStyle = '#26201b';
      ctx.fillRect(bx, 74, 224, 312);
      ctx.strokeStyle = '#d4af37';
      ctx.lineWidth = 4;
      ctx.strokeRect(bx, 74, 224, 312);
      const vg = ctx.createRadialGradient(bx + 112, 195, 12, bx + 112, 195, 118);
      vg.addColorStop(0, 'rgba(255, 240, 192, 0.75)');
      vg.addColorStop(1, 'rgba(38, 32, 27, 0.0)');
      ctx.fillStyle = vg;
      ctx.fillRect(bx + 8, 82, 208, 220);
      for (let p = 0; p < 3; p++) {
        const px = bx + 42 + p * 68;
        ctx.fillStyle = '#f5efe6';
        ctx.fillRect(px - 16, 228, 32, 48);
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(px, 210, 14, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    ctx.fillStyle = '#2d241c';
    ctx.fillRect(0, 400, W, 112);
  } else if (key === 'int-pharmacy') {
    // AUTHENTIC GUARDIAN / WATSONS / CARING / IJN FIRST PHARMACY / BMS ORGANICS CLINICAL WELLNESS INTERIOR:
    fillWall('#f8fafc', '#e2e8f0');
    ctx.fillStyle = '#0f766e';
    ctx.fillRect(0, 0, W, 60);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'HEALTH & BEAUTY PHARMACY  •  DISPENSARY  •  VITAMINS  •  DERMA SKINCARE', W * 0.5, 40, W - 80, 18, '800', '"Jost", sans-serif', 3);
    const pharmPal = ['#16a34a', '#ea580c', '#0284c7', '#ffffff', '#facc15', '#38bdf8'];
    for (let b = 0; b < 4; b++) {
      drawLitNiche(22 + b * 250, 76, 224, 314, '#ffffff', '#94a3b8', pharmPal, 5);
    }
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(0, 406, W, 106);
  } else if (key === 'int-bookstore') {
    // AUTHENTIC 1 UTAMA 2F S116 POPULAR BOOKSTORE:
    // Iconic crimson-red department headers & warm oak floor-to-ceiling multi-tier bookcases packed with colorful book spines!
    fillWall('#f6f2ea', '#e4dccd');
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(0, 0, W, 60);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'POPULAR BOOKSTORE  •  ENGLISH & CHINESE FICTION  •  MANGA  •  STATIONERY & GADGETS', W * 0.5, 40, W - 80, 19, '800', '"Jost", sans-serif', 4);
    const bookPal = ['#dc2626', '#1d4ed8', '#f59e0b', '#15803d', '#f8fafc', '#7c3aed', '#1e293b', '#ea580c'];
    for (let b = 0; b < 4; b++) {
      const bx = 22 + b * 250;
      ctx.fillStyle = '#5c3d24';
      ctx.fillRect(bx, 74, 224, 318);
      for (let r = 0; r < 5; r++) {
        const sy = 128 + r * 58;
        ctx.fillStyle = '#fff8eb';
        ctx.fillRect(bx + 8, sy - 46, 208, 46);
        for (let bk = 0; bk < 18; bk++) {
          ctx.fillStyle = bookPal[(b * 3 + r * 5 + bk) % bookPal.length];
          ctx.fillRect(bx + 12 + bk * 11, sy - 40 + (bk % 3) * 3, 9, 40 - (bk % 3) * 3);
        }
        ctx.fillStyle = '#8c623e';
        ctx.fillRect(bx + 6, sy, 212, 6);
      }
    }
    ctx.fillStyle = '#b4946c';
    ctx.fillRect(0, 406, W, 106);
  } else if (key === 'int-bank') {
    // AUTHENTIC MAYBANK / CIMB / AL-TAMIJ / AEROLINE BANKING & PREMIER CONCIERGE HALL:
    fillWall('#f1f5f9', '#cbd5e1');
    ctx.fillStyle = '#ca8a04';
    ctx.fillRect(0, 0, W, 64);
    ctx.fillStyle = '#111827';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'PREMIER RETAIL BANKING  •  24-HOUR EXPRESS ATM LOBBY  •  FOREIGN EXCHANGE', W * 0.5, 42, W - 80, 20, '800', '"Jost", sans-serif', 4);
    for (let b = 0; b < 4; b++) {
      const bx = 28 + b * 246;
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(bx, 88, 212, 286);
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 4;
      ctx.strokeRect(bx, 88, 212, 286);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(bx + 28, 128, 156, 108);
      ctx.fillStyle = '#ffffff';
      fillAutoFitText(ctx, b < 2 ? 'EXPRESS ATM • CASH' : 'TELLER COUNTER', bx + 106, 284, 176, 16, '700', '"Jost", sans-serif', 2);
    }
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(0, 404, W, 108);
  } else if (key === 'int-scuba' || key === 'int-sealantis' || key === 'int-flowrider') {
    // AUTHENTIC SEALANTIS PADI 5★ INDOOR SCUBA DIVE POOL ('int-sealantis') & FLOWRIDER SURF ARENA ('int-flowrider'):
    fillWall('#083344', '#041e2b');
    const poolG = ctx.createLinearGradient(0, 64, 0, 396);
    poolG.addColorStop(0, '#22d3ee');
    poolG.addColorStop(0.5, '#0284c7');
    poolG.addColorStop(1, '#0c4a6e');
    ctx.fillStyle = poolG;
    ctx.fillRect(28, 68, W - 56, 322);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 6;
    ctx.strokeRect(28, 68, W - 56, 322);
    ctx.strokeStyle = 'rgba(224, 242, 254, 0.45)';
    ctx.lineWidth = 4;
    for (let w = 0; w < 6; w++) {
      ctx.beginPath();
      ctx.moveTo(48, 118 + w * 46);
      ctx.quadraticCurveTo(W * 0.5, 92 + w * 46, W - 48, 118 + w * 46);
      ctx.stroke();
    }
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    const scubaHeader = key === 'int-flowrider'
      ? 'FLOWRIDER® 1 UTAMA  •  SHEET-WAVE SURF ARENA & BOARD PRO SHOP'
      : 'SEALANTIS DIVE CENTRE  •  PADI 5★ INDOOR SCUBA POOL & PRO SHOP';
    fillAutoFitText(ctx, scubaHeader, W * 0.5, 42, W - 80, 22, '800', '"Jost", sans-serif', 4);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 404, W, 108);
  } else if (key === 'int-gallery') {
    // AUTHENTIC 3F THE LEDGE ART GALLERY / KAKISENI JUNIOR / LITTLE PALETTE EXHIBITION HALL:
    fillWall('#fafaf9', '#e7e5e4');
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, W, 56);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'CONTEMPORARY MALAYSIAN VISUAL & PERFORMING ARTS  •  EXHIBITION GALLERY', W * 0.5, 37, W - 80, 19, '700', '"Jost", sans-serif', 5);
    const canvasPals = [
      ['#0284c7', '#fbbf24', '#f8fafc'],
      ['#be123c', '#f43f5e', '#fde047'],
      ['#065f46', '#34d399', '#fef3c7'],
      ['#4c1d95', '#38bdf8', '#f472b6']
    ];
    for (let b = 0; b < 4; b++) {
      const bx = 34 + b * 246;
      const pal = canvasPals[b];
      ctx.fillStyle = '#18181b';
      ctx.fillRect(bx, 86, 200, 256);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(bx + 10, 96, 180, 236);
      ctx.fillStyle = pal[0];
      ctx.fillRect(bx + 24, 110, 152, 208);
      ctx.fillStyle = pal[1];
      ctx.beginPath();
      ctx.arc(bx + 100, 204, 48, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pal[2];
      ctx.fillRect(bx + 42, 246, 116, 44);
    }
    ctx.fillStyle = '#d6d3d1';
    ctx.fillRect(0, 404, W, 108);
  } else if (key === 'int-beauty-cosmetics') {
    // AUTHENTIC LUXURY COSMETICS & FRAGRANCE ATELIER (L'Occitane, Lancôme, YSL, M·A·C, Sa Sa, Victoria's Secret, Shu Uemura, Laneige, The Face Shop):
    fillWall('#18141c', '#0d0b10');
    ctx.fillStyle = '#111111';
    ctx.fillRect(0, 0, W, 58);
    ctx.fillStyle = '#f472b6';
    ctx.fillRect(0, 55, W, 4);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'LUXURY SKINCARE  •  HAUTE PARFUMS  •  MAKEUP ARTISTRY STUDIO', W * 0.5, 38, W - 80, 19, '700', '"Cormorant Garamond", serif', 5);
    const cosPal = ['#f472b6', '#fbbf24', '#f8fafc', '#e11d48', '#fcd34d', '#f9a8d4', '#18181b'];
    for (let b = 0; b < 4; b++) {
      drawLitNiche(24 + b * 248, 76, 222, 310, '#fdf2f8', '#d4af37', cosPal, 5);
    }
    ctx.fillStyle = '#1f1924';
    ctx.fillRect(0, 404, W, 108);
  } else if (key === 'int-salon-spa') {
    // AUTHENTIC HAIR SALON, NAIL ATELIER & AESTHETIC SPA (Salon • Style By Bega, Number 76, A-Saloon, Beaumedica, Rehat~Rehat, Monsoon-ID — ZERO KEDAI BLESS!)
    fillWall('#faf6f0', '#e5dcd0');
    ctx.fillStyle = '#26201b';
    ctx.fillRect(0, 0, W, 58);
    ctx.fillStyle = '#d4af37';
    ctx.fillRect(0, 55, W, 4);
    ctx.fillStyle = '#f8f2e6';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'HAIR ATELIER  •  STYLING & COLORING  •  AESTHETIC SPA & BEAUTY CARE', W * 0.5, 38, W - 80, 19, '700', '"Cormorant Garamond", serif', 5);
    for (let b = 0; b < 4; b++) {
      const bx = 36 + b * 246;
      // Backlit arched oval vanity mirror & brass styling shelf
      ctx.fillStyle = '#fff9eb';
      ctx.beginPath();
      ctx.ellipse(bx + 100, 210, 74, 118, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#d4af37';
      ctx.lineWidth = 6;
      ctx.stroke();
      ctx.fillStyle = '#e0f2fe';
      ctx.beginPath();
      ctx.ellipse(bx + 100, 210, 62, 106, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#785230';
      ctx.fillRect(bx + 18, 344, 164, 10);
    }
    ctx.fillStyle = '#cbbba6';
    ctx.fillRect(0, 404, W, 108);
  } else if (key === 'int-dance-studio') {
    // AUTHENTIC TUTU TOE DANCE ACADEMY & BALLET CONSERVATORY (Pastel blush mirror wall & wooden ballet barre — ZERO ON AIR / AFORADIO!)
    fillWall('#fdf2f8', '#f5d0fe');
    ctx.fillStyle = '#831843';
    ctx.fillRect(0, 0, W, 58);
    ctx.fillStyle = '#f472b6';
    ctx.fillRect(0, 55, W, 4);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'BALLET & CONTEMPORARY DANCE ACADEMY  •  REHEARSAL STUDIO  •  ROYAL ACADEMY OF DANCE', W * 0.5, 38, W - 80, 18, '700', '"Cormorant Garamond", serif', 4);
    // Full-width studio practice mirrors + horizontal oak ballet barre
    for (let b = 0; b < 4; b++) {
      const bx = 26 + b * 246;
      ctx.fillStyle = '#e0f2fe';
      ctx.fillRect(bx, 78, 218, 296);
      ctx.strokeStyle = '#f9a8d4';
      ctx.lineWidth = 4;
      ctx.strokeRect(bx, 78, 218, 296);
    }
    // Continuous warm oak ballet barre & brass wall brackets across mirror wall
    ctx.fillStyle = '#b45309';
    ctx.fillRect(20, 262, W - 40, 10);
    ctx.fillStyle = '#d4a373';
    ctx.fillRect(0, 404, W, 108);
  } else if (key === 'int-radio-music' || key === 'int-music-dance') {
    // AUTHENTIC YAMAHA MUSIC SCHOOL & ON AIR 1 / AFORADIO BROADCAST CONSERVATORY:
    fillWall('#241838', '#140d22');
    ctx.fillStyle = '#3b0764';
    ctx.fillRect(0, 0, W, 58);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'MUSIC CONSERVATORY & ACOUSTIC STUDIO  •  CONCERT PIANOS  •  RECITAL HALL', W * 0.5, 38, W - 80, 19, '800', '"Jost", sans-serif', 4);
    const musPal = ['#f59e0b', '#f8fafc', '#38bdf8', '#ec4899', '#a855f7'];
    for (let b = 0; b < 4; b++) {
      drawLitNiche(24 + b * 248, 76, 222, 310, '#f8fafc', '#a855f7', musPal, 3);
    }
    ctx.fillStyle = '#8b6848';
    ctx.fillRect(0, 404, W, 108);
  } else if (key === 'int-home-appliance') {
    // AUTHENTIC DYSON DEMO / CUCKOO / COWAY / DREAME / LE CREUSET ENGINEERING & HOME APPLIANCE SHOWROOM (ZERO ULTRA HD TV wall!)
    fillWall('#181920', '#0d0e12');
    ctx.fillStyle = '#111217';
    ctx.fillRect(0, 0, W, 58);
    ctx.fillStyle = '#d946ef';
    ctx.fillRect(0, 55, W, 4);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'CYCLONIC AIRFLOW & HAIR SCIENCE  •  SMART PURIFICATION  •  HOME ENGINEERING DEMO', W * 0.5, 38, W - 80, 18, '700', '"Jost", sans-serif', 4);
    const appPal = ['#d946ef', '#38bdf8', '#cbd5e1', '#f97316', '#e2e8f0', '#94a3b8'];
    for (let b = 0; b < 4; b++) {
      drawLitNiche(24 + b * 248, 76, 222, 310, '#222530', '#64748b', appPal, 4);
    }
    ctx.fillStyle = '#1c1e26';
    ctx.fillRect(0, 404, W, 108);
  } else if (key === 'int-cotton-on') {
    // Photo-matched POV-13 G108-G109 COTTON ON: Wide bright sunlit retail sales floor with 3D-feel hanging apparel racks & stacked denim wall!
    fillWall('#f9f8f5', '#e9e5dc');
    // Bright sunlit ceiling track-light coves + signature red Cotton On zone header
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, 46);
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(0, 44, W, 5);
    ctx.fillStyle = '#18181b';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'COTTON:ON  •  DENIM LAB  •  GRAPHIC TEES  •  ESSENTIALS  •  EVERYDAY APPAREL', W * 0.5, 30, W - 80, 18, '800', '"Jost", sans-serif', 5);

    const denimCols = ['#1e3a8a', '#2563eb', '#3b82f6', '#1e293b', '#64748b', '#93c5fd'];
    const casualCols = ['#f8fafc', '#18181b', '#d6c7b2', '#dc2626', '#526150', '#94a3b8', '#e2d8ca'];

    // Left & Right wide sunlit oak-and-steel hanging apparel bays (3D-feel depth shadows + dense hangers)
    for (const bx of [20, 700]) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(bx, 64, 304, 326);
      ctx.strokeStyle = '#d6d1c6';
      ctx.lineWidth = 3;
      ctx.strokeRect(bx, 64, 304, 326);
      // Warm light-oak upper shelf + steel hanging rail
      ctx.fillStyle = '#d4b48c';
      ctx.fillRect(bx + 12, 106, 280, 10);
      ctx.fillStyle = '#27272a';
      ctx.fillRect(bx + 16, 134, 272, 5);
      for (let g = 0; g < 12; g++) {
        const gx = bx + 22 + g * 22;
        ctx.fillStyle = casualCols[(g + (bx > 500 ? 3 : 0)) % casualCols.length];
        ctx.fillRect(gx, 144, 17, 106 + (g % 2) * 12);
        ctx.fillStyle = 'rgba(0,0,0,0.08)';
        ctx.fillRect(gx + 13, 144, 4, 106);
      }
      // Foreground perspective folded-tee & knitwear oak merchandising table
      ctx.fillStyle = '#c8a67a';
      ctx.fillRect(bx + 24, 294, 256, 14);
      ctx.fillStyle = '#e5dccb';
      ctx.fillRect(bx + 36, 308, 232, 76);
      for (let st = 0; st < 4; st++) {
        for (let f = 0; f < 4; f++) {
          ctx.fillStyle = casualCols[(st * 2 + f) % casualCols.length];
          ctx.fillRect(bx + 42 + st * 58, 286 - f * 9, 44, 7);
        }
      }
    }

    // Center signature Cotton On DENIM WALL (backlit cubbies of indigo & washed folded jeans!)
    ctx.fillStyle = '#eef2f6';
    ctx.fillRect(344, 64, 336, 326);
    ctx.fillStyle = '#18181b';
    ctx.fillRect(344, 64, 336, 36);
    ctx.fillStyle = '#ffffff';
    fillAutoFitText(ctx, 'THE DENIM WALL  •  STRAIGHT • BAGGY • WIDE', 512, 88, 310, 14, '800', '"Jost", sans-serif', 3);
    for (let r = 0; r < 4; r++) {
      const sy = 152 + r * 58;
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(354, sy, 316, 6);
      for (let c = 0; c < 5; c++) {
        const dx = 362 + c * 61;
        for (let fold = 0; fold < 4; fold++) {
          ctx.fillStyle = denimCols[(r + c + fold) % denimCols.length];
          ctx.fillRect(dx, sy - 9 - fold * 8, 50, 7);
        }
      }
    }
    ctx.fillStyle = '#ded9ce';
    ctx.fillRect(0, 398, W, 114);
  } else if (key === 'int-urban-revivo') {
    // Photo-matched POV-14 G102A URBAN REVIVO: Sleek monochrome runway fashion wall with warm backlit botanical-green editorial backdrop!
    fillWall('#1a1b1f', '#0e0f13');
    // Matte obsidian architectural portal header
    ctx.fillStyle = '#111216';
    ctx.fillRect(0, 0, W, 46);
    ctx.fillStyle = '#f8fafc';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'URBAN REVIVO  •  RUNWAY EDITORIAL  •  CONTEMPORARY COLLECTION', W * 0.5, 30, W - 80, 17, '600', '"Jost", sans-serif', 12);

    // Left & Right sleek brushed-chrome monochrome fashion racks
    const urPal = ['#f5f3ee', '#18181b', '#a8a29e', '#3f3f46', '#d6cfc4', '#27272a'];
    for (const bx of [22, 718]) {
      ctx.fillStyle = '#f4f2ee';
      ctx.fillRect(bx, 62, 284, 328);
      ctx.strokeStyle = '#18181b';
      ctx.lineWidth = 4;
      ctx.strokeRect(bx, 62, 284, 328);
      // Chrome garment rail + tailored monochrome blazers/coats
      ctx.fillStyle = '#71717a';
      ctx.fillRect(bx + 18, 118, 248, 5);
      for (let g = 0; g < 9; g++) {
        const gx = bx + 26 + g * 26;
        ctx.fillStyle = urPal[(g + (bx > 500 ? 2 : 0)) % urPal.length];
        ctx.fillRect(gx, 128, 19, 134 + (g % 2) * 16);
      }
      drawBoutiqueMannequin(bx + 142, 382, 0.88, bx < 500 ? '#18181b' : '#d6cfc2', bx < 500 ? '#2e2e36' : '#b8afa0', '#27272a');
    }

    // Center dramatic warm backlit botanical-green editorial backdrop (signature POV-14 Urban Revivo feature!)
    const botX = 328;
    const botW = 368;
    const botG = ctx.createRadialGradient(512, 190, 20, 512, 220, 220);
    botG.addColorStop(0, '#c2dfba');
    botG.addColorStop(0.45, '#76a471');
    botG.addColorStop(0.85, '#3b6440');
    botG.addColorStop(1, '#1e3824');
    ctx.fillStyle = botG;
    ctx.fillRect(botX, 62, botW, 328);
    // Soft backlit botanical fern/monstera leaf silhouettes bathed in warm sunlit mist
    for (let l = 0; l < 11; l++) {
      const lx = botX + 26 + l * 33;
      const ly = 370 - (l % 3) * 44;
      ctx.fillStyle = l % 2 === 0 ? 'rgba(26, 56, 32, 0.42)' : 'rgba(220, 245, 210, 0.24)';
      ctx.beginPath();
      ctx.ellipse(lx, ly - 55, 22, 86, (l - 5) * 0.14, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 4;
    ctx.strokeRect(botX + 8, 70, botW - 16, 312);
    // Twin runway mannequins silhouetted against the glowing botanical-green studio wall
    drawBoutiqueMannequin(448, 382, 0.94, '#faf8f4', '#dcd5c9', '#18181b');
    drawBoutiqueMannequin(576, 382, 0.94, '#24252b', '#111216', '#18181b');

    ctx.fillStyle = '#27282e';
    ctx.fillRect(0, 398, W, 114);
  } else if (key === 'int-hp-store') {
    // Photo-matched POV-19 LG210 HP EXPERIENCE STORE: Signature blue HP step-and-repeat brand backdrop wall + glowing laptops & monitors on warm timber counter!
    fillWall('#f4f7fb', '#dde6f2');
    // Signature HP cyan-blue step-and-repeat brand backdrop wall across upper 296px!
    const hpBg = ctx.createLinearGradient(0, 0, W, 310);
    hpBg.addColorStop(0, '#006da8');
    hpBg.addColorStop(0.5, '#0096d6');
    hpBg.addColorStop(1, '#0077b6');
    ctx.fillStyle = hpBg;
    ctx.fillRect(0, 0, W, 296);

    // Subtle step-and-repeat tiled 'hp' roundel watermark grid across the blue brand wall
    ctx.save();
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 10; col++) {
        const rx = 56 + col * 102 + (row % 2) * 51;
        if (rx > W - 36) continue;
        const ry = 42 + row * 70;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
        ctx.beginPath();
        ctx.arc(rx, ry, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
        ctx.font = 'italic 800 22px "Jost", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('hp', rx, ry + 8);
      }
    }
    ctx.restore();

    // Central illuminated HP Experience feature banner + crisp series badges
    ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
    ctx.fillRect(312, 34, 400, 118);
    ctx.fillStyle = '#0096d6';
    ctx.beginPath();
    ctx.arc(374, 93, 36, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'italic 900 40px "Jost", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('hp', 374, 107);
    ctx.fillStyle = '#0f172a';
    ctx.textAlign = 'left';
    fillAutoFitText(ctx, 'HP EXPERIENCE STORE', 426, 86, 268, 22, '800', '"Jost", sans-serif', 2);
    ctx.fillStyle = '#0284c7';
    fillAutoFitText(ctx, 'SPECTRE  •  OMEN  •  ENVY  •  AI PC', 426, 118, 268, 13, '700', '"Montserrat", sans-serif', 2);

    // Warm honey-oak experience demo counter running full width with glowing laptops & ultrawide monitors!
    ctx.fillStyle = '#c89b66';
    ctx.fillRect(0, 296, W, 24);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 320, W, 192);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(0, 320, W, 6);

    // 5 Glowing laptops & desktop monitors on the timber counter
    for (let d = 0; d < 5; d++) {
      const dx = 64 + d * 196;
      const isMonitor = d === 2;
      const sw = isMonitor ? 156 : 112;
      const sh = isMonitor ? 92 : 68;
      const sy = 296 - sh - 12;
      // Sleek aluminum bezel & glowing cyan/indigo screen
      ctx.fillStyle = '#18181b';
      ctx.fillRect(dx, sy, sw, sh);
      const scrG = ctx.createLinearGradient(dx, sy, dx + sw, sy + sh);
      scrG.addColorStop(0, d % 2 === 0 ? '#38bdf8' : '#818cf8');
      scrG.addColorStop(1, d % 2 === 0 ? '#0369a1' : '#312e81');
      ctx.fillStyle = scrG;
      ctx.fillRect(dx + 5, sy + 5, sw - 10, sh - 10);
      // Aluminum stand / laptop keyboard base
      ctx.fillStyle = '#cbd5e1';
      if (isMonitor) {
        ctx.fillRect(dx + sw * 0.5 - 10, sy + sh, 20, 12);
        ctx.fillRect(dx + sw * 0.5 - 32, 292, 64, 6);
      } else {
        ctx.fillRect(dx - 8, 288, sw + 16, 8);
      }
    }
  } else if (key === 'int-chinese-36') {
    // Photo-matched POV-19 LG211A 36 CHINESE CUISINE: Gilded wood-lattice screen + emerald-green accents + warm amber dining hall!
    fillWall('#2c1d13', '#18100a');
    // Emerald-green lacquer header fascia with antique gold trim
    ctx.fillStyle = '#14532d';
    ctx.fillRect(0, 0, W, 56);
    ctx.fillStyle = '#d4af37';
    ctx.fillRect(0, 52, W, 5);
    ctx.fillStyle = '#fef3c7';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, '36 YITING  •  三十六一亭  •  CONTEMPORARY CANTONESE & SICHUAN', W * 0.5, 36, W - 80, 19, '700', '"Cormorant Garamond", serif', 4);

    // 3 Warm amber dining alcoves framed by ornate gilded wood-lattice fretwork screens!
    for (let b = 0; b < 3; b++) {
      const bx = 28 + b * 328;
      const bw = 304;
      // Glowing warm amber dining hall background behind lattice
      const ambG = ctx.createRadialGradient(bx + bw * 0.5, 196, 18, bx + bw * 0.5, 206, 175);
      ambG.addColorStop(0, '#ffe4b0');
      ambG.addColorStop(0.55, '#c4833e');
      ambG.addColorStop(1, '#4a2b16');
      ctx.fillStyle = ambG;
      ctx.fillRect(bx, 72, bw, 256);

      // Ornate gilded wood-lattice geometric Chinese fretwork screen
      ctx.strokeStyle = '#d4af37';
      ctx.lineWidth = 4;
      ctx.strokeRect(bx, 72, bw, 256);
      ctx.lineWidth = 2.5;
      for (let gx = bx + 38; gx < bx + bw; gx += 38) {
        ctx.beginPath();
        ctx.moveTo(gx, 72);
        ctx.lineTo(gx, 328);
        ctx.stroke();
      }
      for (let gy = 114; gy < 328; gy += 42) {
        ctx.beginPath();
        ctx.moveTo(bx, gy);
        ctx.lineTo(bx + bw, gy);
        ctx.stroke();
      }
      // Circular gilded moon-gate opening in center of each screen revealing warm dining table & pendant lantern
      ctx.fillStyle = '#24160e';
      ctx.beginPath();
      ctx.arc(bx + bw * 0.5, 200, 74, 0, Math.PI * 2);
      ctx.fill();
      const moonG = ctx.createRadialGradient(bx + bw * 0.5, 176, 6, bx + bw * 0.5, 196, 72);
      moonG.addColorStop(0, '#fff7dc');
      moonG.addColorStop(0.45, '#f59e0b');
      moonG.addColorStop(1, '#3b2112');
      ctx.fillStyle = moonG;
      ctx.beginPath();
      ctx.arc(bx + bw * 0.5, 200, 70, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#eab308';
      ctx.lineWidth = 4;
      ctx.stroke();

      // Emerald-green upholstered banquette booths & warm walnut dining counter below
      ctx.fillStyle = '#15803d';
      ctx.fillRect(bx + 12, 336, bw - 24, 58);
      ctx.fillStyle = '#d4af37';
      ctx.fillRect(bx + 12, 336, bw - 24, 4);
    }
    ctx.fillStyle = '#3b2416';
    ctx.fillRect(0, 400, W, 112);
  } else if (key === 'int-vivo-store') {
    // Photo-matched POV-19 LG211B vivo FLAGSHIP: Bright sunlit pure-white minimalist smartphone experience tables + signature vivo blue glow strip!
    fillWall('#fbfdff', '#eef3f9');
    // Signature luminous vivo royal-blue LED light strip across top architectural cornice!
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, 56);
    const blueGlow = ctx.createLinearGradient(0, 50, 0, 86);
    blueGlow.addColorStop(0, '#2563eb');
    blueGlow.addColorStop(0.35, 'rgba(56, 189, 248, 0.55)');
    blueGlow.addColorStop(1, 'rgba(56, 189, 248, 0.0)');
    ctx.fillStyle = blueGlow;
    ctx.fillRect(0, 50, W, 36);
    ctx.fillStyle = '#2563eb';
    ctx.fillRect(0, 48, W, 7);
    ctx.fillStyle = '#1d4ed8';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'vivo   •   X200 PRO   •   CO-ENGINEERED WITH ZEISS', W * 0.5, 34, W - 120, 22, '700', '"Jost", sans-serif', 6);

    // 3 Sunlit minimalist white product wall bays with sleek smartphone campaign visuals
    for (let b = 0; b < 3; b++) {
      const bx = 32 + b * 328;
      const bw = 300;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(bx, 82, bw, 214);
      ctx.strokeStyle = '#dbeafe';
      ctx.lineWidth = 3;
      ctx.strokeRect(bx, 82, bw, 214);
      const pg = ctx.createLinearGradient(bx + 14, 96, bx + bw - 14, 282);
      pg.addColorStop(0, b === 1 ? '#0f172a' : '#eff6ff');
      pg.addColorStop(1, b === 1 ? '#1d4ed8' : '#bfdbfe');
      ctx.fillStyle = pg;
      ctx.fillRect(bx + 14, 96, bw - 28, 186);
      // Sleek smartphone camera module silhouette inside backlit poster
      ctx.fillStyle = b === 1 ? '#38bdf8' : '#1e3a8a';
      ctx.fillRect(bx + bw * 0.5 - 30, 122, 60, 114);
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(bx + bw * 0.5, 154, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#60a5fa';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.fillStyle = b === 1 ? '#ffffff' : '#1e3a8a';
      ctx.textAlign = 'center';
      fillAutoFitText(ctx, b === 0 ? 'V40 PORTRAIT' : b === 1 ? 'X200 PRO • ZEISS' : 'FOLD3 PRO', bx + bw * 0.5, 266, bw - 48, 16, '800', '"Jost", sans-serif', 3);
    }

    // Minimalist pure-white & pale-oak smartphone experience tables across foreground
    ctx.fillStyle = '#f1f5f9';
    ctx.fillRect(0, 314, W, 198);
    for (let t = 0; t < 3; t++) {
      const tx = 44 + t * 324;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(tx, 336, 288, 62);
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 2;
      ctx.strokeRect(tx, 336, 288, 62);
      // 4 live demo smartphones resting on angled acrylic stands
      for (let p = 0; p < 4; p++) {
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(tx + 28 + p * 64, 316, 28, 22);
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(tx + 31 + p * 64, 319, 22, 16);
      }
    }
  } else if (key === 'int-tangoo') {
    // Photo-matched POV-21 1F Promenade TANGOO: Brightly lit white-and-oak glass fashion boutique with dressed mannequins & sleek clothing racks!
    fillWall('#fcfaf6', '#eee8de');
    // Sunlit minimalist cream ceiling + warm champagne brass trim
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, 44);
    ctx.fillStyle = '#d4b48c';
    ctx.fillRect(0, 42, W, 4);
    ctx.fillStyle = '#27231e';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'TANGOO  •  CONTEMPORARY RESORT & FASHION BOUTIQUE', W * 0.5, 29, W - 120, 18, '600', '"Jost", sans-serif', 10);

    // 4 Bright sunlit white-and-oak boutique bays alternating sleek clothing racks & dressed mannequins!
    const tangooPal = ['#f5efe6', '#d9a79c', '#8ea89c', '#c8a986', '#2b3a4a', '#ffffff'];
    for (let b = 0; b < 4; b++) {
      const bx = 22 + b * 250;
      const bw = 226;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(bx, 60, bw, 332);
      ctx.strokeStyle = '#dfd6c8';
      ctx.lineWidth = 3;
      ctx.strokeRect(bx, 60, bw, 332);
      // Warm light-oak vertical accent slats along bay back
      ctx.fillStyle = '#e7d6be';
      ctx.fillRect(bx + 10, 70, bw - 20, 72);
      for (let sx = bx + 16; sx < bx + bw - 14; sx += 12) {
        ctx.fillStyle = 'rgba(168, 128, 82, 0.24)';
        ctx.fillRect(sx, 70, 5, 72);
      }
      if (b === 1 || b === 2) {
        // Dressed boutique mannequins on sunlit ivory plinths
        ctx.fillStyle = '#f3ede3';
        ctx.fillRect(bx + 24, 348, bw - 48, 42);
        drawBoutiqueMannequin(bx + 76, 352, 0.86, b === 1 ? '#e2cfc4' : '#3a4f5c', b === 1 ? '#caa896' : '#263640', '#c8a66a');
        drawBoutiqueMannequin(bx + 154, 352, 0.82, b === 1 ? '#faf7f2' : '#d8b49c', b === 1 ? '#dfd6c8' : '#bc9278', '#c8a66a');
      } else {
        // Sleek brushed-brass clothing rack + folded oak shelves
        ctx.fillStyle = '#c8a66a';
        ctx.fillRect(bx + 18, 166, bw - 36, 5);
        for (let g = 0; g < 8; g++) {
          ctx.fillStyle = tangooPal[(b * 3 + g) % tangooPal.length];
          ctx.fillRect(bx + 26 + g * 22, 174, 16, 108 + (g % 2) * 14);
        }
        ctx.fillStyle = '#d4b48c';
        ctx.fillRect(bx + 18, 334, bw - 36, 8);
      }
    }
    ctx.fillStyle = '#e6ddd0';
    ctx.fillRect(0, 398, W, 114);
  } else if (key === 'int-michael-kors') {
    // Photo-matched POV-26 G308 MICHAEL KORS: Luminous warm-ivory luxury boutique with recessed handbag shelves & dressed mannequins!
    fillWall('#f7f2ea', '#e5dac8');
    // Champagne-gold luxury cornice & recessed ceiling glow
    ctx.fillStyle = '#fcfaf6';
    ctx.fillRect(0, 0, W, 44);
    ctx.fillStyle = '#c9a65a';
    ctx.fillRect(0, 42, W, 5);
    ctx.fillStyle = '#1c1917';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'MICHAEL KORS  •  COLLECTION  •  HANDBAGS & READY-TO-WEAR', W * 0.5, 29, W - 100, 18, '600', '"Jost", sans-serif', 10);

    const mkPal = ['#8b5a2b', '#f5f0e6', '#3b2416', '#c89d54', '#1c1917', '#d6c5b3'];
    // Left & Right illuminated travertine recessed handbag niches
    drawLitNiche(22, 62, 292, 326, '#faf6ef', '#c9a65a', mkPal, 4);
    drawLitNiche(710, 62, 292, 326, '#faf6ef', '#c9a65a', mkPal, 4);

    // Center luminous ivory & brushed-brass mannequin vitrine
    ctx.fillStyle = '#fffdf9';
    ctx.fillRect(338, 62, 348, 326);
    ctx.strokeStyle = '#c9a65a';
    ctx.lineWidth = 4;
    ctx.strokeRect(338, 62, 348, 326);
    // Warm sunlit luxury glow behind twin mannequins
    const mkGlow = ctx.createRadialGradient(512, 185, 16, 512, 210, 178);
    mkGlow.addColorStop(0, 'rgba(255, 244, 218, 0.78)');
    mkGlow.addColorStop(1, 'rgba(235, 224, 206, 0.0)');
    ctx.fillStyle = mkGlow;
    ctx.fillRect(342, 66, 340, 318);
    ctx.fillStyle = '#ece3d5';
    ctx.fillRect(364, 344, 296, 40);
    drawBoutiqueMannequin(448, 348, 0.94, '#b89468', '#8f6b42', '#d4af37');
    drawBoutiqueMannequin(576, 348, 0.94, '#1c1917', '#332f2c', '#d4af37');

    ctx.fillStyle = '#dfd4c2';
    ctx.fillRect(0, 398, W, 114);
  } else if (key === 'int-ms-flagship') {
    // Photo-matched POV-27 G332-G339 MARKS & SPENCER: Bright warm-cream editorial vitrine with 5 lit dressed mannequins & warm beige studio backdrop!
    fillWall('#faf6ef', '#e7decb');
    // Subtle sunlit ceiling fascia band
    ctx.fillStyle = '#fffdf9';
    ctx.fillRect(0, 0, W, 46);
    ctx.fillStyle = '#1c1917';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'M&S  •  MARKS & SPENCER  •  AUTUMN / WINTER COLLECTION  •  LONDON', W * 0.5, 30, W - 100, 18, '600', '"Jost", sans-serif', 8);

    // Warm cream-beige seamless architectural studio backdrop with 5 sunlit spotlight cones
    const studioG = ctx.createLinearGradient(0, 56, 0, 392);
    studioG.addColorStop(0, '#f7f1e5');
    studioG.addColorStop(1, '#dfd4c0');
    ctx.fillStyle = studioG;
    ctx.fillRect(22, 56, W - 44, 336);
    ctx.strokeStyle = '#c8bca6';
    ctx.lineWidth = 3;
    ctx.strokeRect(22, 56, W - 44, 336);

    // Subtle vertical studio architectural paneling lines
    ctx.strokeStyle = 'rgba(130, 116, 98, 0.18)';
    ctx.lineWidth = 2;
    for (let px = 216; px < W - 40; px += 196) {
      ctx.beginPath();
      ctx.moveTo(px, 56);
      ctx.lineTo(px, 392);
      ctx.stroke();
    }

    // Continuous pale limestone display riser + 5 dressed M&S editorial mannequins!
    ctx.fillStyle = '#ede5d7';
    ctx.fillRect(36, 344, W - 72, 44);
    const msLooks = [
      { x: 118, col: '#c29b72', acc: '#9c7852', sc: 0.94 }, // Camel trench coat
      { x: 314, col: '#1e304a', acc: '#111d2e', sc: 0.96 }, // Tailored British navy blazer
      { x: 512, col: '#f5efe6', acc: '#dfd4c2', sc: 0.98 }, // Ivory knit editorial dress
      { x: 710, col: '#5c3c28', acc: '#3e2618', sc: 0.96 }, // Warm espresso wool coat
      { x: 906, col: '#3b4942', acc: '#242e29', sc: 0.94 }  // Heritage olive tailored suit
    ];
    for (const mk of msLooks) {
      const spG = ctx.createRadialGradient(mk.x, 82, 8, mk.x, 195, 130);
      spG.addColorStop(0, 'rgba(255, 252, 240, 0.65)');
      spG.addColorStop(1, 'rgba(255, 252, 240, 0.0)');
      ctx.fillStyle = spG;
      ctx.fillRect(mk.x - 95, 58, 190, 290);
      drawBoutiqueMannequin(mk.x, 348, mk.sc, mk.col, mk.acc, '#b89b62');
    }
    ctx.fillStyle = '#d8cebc';
    ctx.fillRect(0, 398, W, 114);
  } else if (key === 'int-xixili') {
    // Photo-matched POV-28 1F Highstreet XIXILI: Warm cream & champagne-gold molded lingerie boutique interior w/ illuminated counter, shelves & brushed-gold mannequin stands!
    fillWall('#fbf6ee', '#eadcc9');
    // Subtle molded ivory French-wainscoting upper cornice & champagne-gold trim
    ctx.fillStyle = '#fffaf2';
    ctx.fillRect(0, 0, W, 46);
    ctx.fillStyle = '#d4af6a';
    ctx.fillRect(0, 44, W, 4);
    ctx.fillStyle = '#4a3a2d';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'XIXILI  •  INTIMATE APPAREL  •  PERSONAL FIT BOUTIQUE', W * 0.5, 30, W - 120, 18, '600', '"Cormorant Garamond", serif', 10);

    // Molded ivory-and-gold architectural wall paneling frames
    const xixPal = ['#f5d0dc', '#fce7f3', '#fff7ed', '#d6c5b3', '#e7c6c9', '#ffffff'];
    drawLitNiche(24, 62, 280, 320, '#fff9f2', '#d4af6a', xixPal, 5);
    drawLitNiche(720, 62, 280, 320, '#fff9f2', '#d4af6a', xixPal, 5);

    // Center molded cream & champagne-gold salon alcove with brushed-gold mannequin stands & illuminated marble counter!
    ctx.fillStyle = '#fdf7ee';
    ctx.fillRect(326, 62, 372, 320);
    ctx.strokeStyle = '#d4af6a';
    ctx.lineWidth = 4;
    ctx.strokeRect(326, 62, 372, 320);
    ctx.strokeStyle = 'rgba(212, 175, 106, 0.45)';
    ctx.lineWidth = 2;
    ctx.strokeRect(342, 78, 340, 288);
    const xg = ctx.createRadialGradient(512, 178, 16, 512, 200, 170);
    xg.addColorStop(0, 'rgba(255, 240, 224, 0.78)');
    xg.addColorStop(1, 'rgba(255, 240, 224, 0.0)');
    ctx.fillStyle = xg;
    ctx.fillRect(330, 66, 364, 312);

    drawBoutiqueMannequin(442, 330, 0.88, '#f5d0dc', '#d8a6b6', '#d4af6a');
    drawBoutiqueMannequin(582, 330, 0.88, '#f5ece0', '#dfd0bc', '#d4af6a');

    // Illuminated champagne-marble boutique reception & fitting counter along center-bottom
    ctx.fillStyle = '#fffbf4';
    ctx.fillRect(354, 326, 316, 64);
    ctx.fillStyle = '#d4af6a';
    ctx.fillRect(354, 326, 316, 6);
    ctx.fillStyle = '#e5d6c0';
    ctx.fillRect(0, 396, W, 116);
  } else if (key === 'int-xzqt') {
    // Photo-matched POV-31 3F Oval XZQT ITALIAN DESIGNER LIVING: Deep sunlit luxury Italian living gallery + bold black/red vertical SALE banners!
    fillWall('#f6f1e8', '#e3d8c7');
    // Sunlit showroom ceiling light coves + warm walnut architectural cornice
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, 42);
    ctx.fillStyle = '#262320';
    ctx.fillRect(0, 42, W, 6);
    ctx.fillStyle = '#1c1917';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'XZQT  •  ITALIAN DESIGNER LIVING  •  MODULAR SOFAS • DINING • INTERIORS', W * 0.5, 28, W - 80, 18, '700', '"Jost", sans-serif', 8);

    // 3 Deep sunlit Italian showroom vignettes (walnut wood-slat walls, warm pendant lamps, sculpted Italian leather sectionals)
    for (let b = 0; b < 3; b++) {
      const bx = 24 + b * 332;
      const bw = 312;
      const wg = ctx.createLinearGradient(bx, 58, bx, 386);
      wg.addColorStop(0, '#fffdf9');
      wg.addColorStop(0.65, '#eee6da');
      wg.addColorStop(1, '#d8ccb8');
      ctx.fillStyle = wg;
      ctx.fillRect(bx, 58, bw, 328);
      // Warm walnut architectural wood slats on back half of vignette
      ctx.fillStyle = '#6c4d34';
      ctx.fillRect(bx + 12, 72, 168, 224);
      for (let sl = 0; sl < 168; sl += 12) {
        ctx.fillStyle = sl % 24 === 0 ? '#856042' : '#573d28';
        ctx.fillRect(bx + 12 + sl, 72, 7, 224);
      }
      // Sculpted contemporary Italian modular sectional sofa in foreground
      ctx.fillStyle = b === 1 ? '#a45b38' : '#e6dfd4';
      ctx.fillRect(bx + 22, 266, 268, 44);
      ctx.fillStyle = b === 1 ? '#87482a' : '#d2c8b8';
      ctx.fillRect(bx + 26, 304, 260, 62);
      for (let c = 0; c < 3; c++) {
        ctx.fillStyle = b === 1 ? '#bc704b' : '#f4efe6';
        ctx.fillRect(bx + 34 + c * 84, 272, 74, 28);
      }

      // Signature POV-31 bold black-and-red hanging vertical SALE banner on right edge of each gallery window!
      const banX = bx + 198;
      const banY = 66;
      const banW = 102;
      const banH = 216;
      ctx.fillStyle = '#111114';
      ctx.fillRect(banX, banY, banW, banH);
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(banX, banY, banW, 18);
      ctx.fillRect(banX, banY + 62, banW, 86);
      ctx.fillRect(banX, banY + banH - 12, banW, 12);
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      fillAutoFitText(ctx, 'XZQT', banX + banW * 0.5, banY + 46, banW - 14, 18, '800', '"Jost", sans-serif', 4);
      fillAutoFitText(ctx, 'SALE', banX + banW * 0.5, banY + 112, banW - 12, 34, '900', '"Oswald", sans-serif', 3);
      ctx.fillStyle = '#fef08a';
      fillAutoFitText(ctx, 'UP TO 50% OFF', banX + banW * 0.5, banY + 138, banW - 12, 12, '800', '"Jost", sans-serif', 1);
      ctx.fillStyle = '#e5e7eb';
      fillAutoFitText(ctx, 'DESIGNER LIVING', banX + banW * 0.5, banY + 184, banW - 14, 11, '700', '"Jost", sans-serif', 1);
    }
    ctx.fillStyle = '#cbbba4';
    ctx.fillRect(0, 396, W, 116);
  } else if (key === 'int-kitchenware') {
    // AUTHENTIC FRENCH CAST-IRON COOKWARE BOUTIQUE (LE CREUSET — warm cream oak shelves + enameled Flame/Cerise/Marseille Dutch ovens!)
    fillWall('#f6f1e8', '#e6dccb');
    ctx.fillStyle = '#3b2416';
    ctx.fillRect(0, 0, W, 56);
    ctx.fillStyle = '#d9480f';
    ctx.fillRect(0, 52, W, 5);
    ctx.fillStyle = '#fffbeb';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'FRENCH CAST IRON COOKWARE  •  ENAMELLED DUTCH OVENS  •  STONEWARE GALLERY', W * 0.5, 36, W - 120, 18, '700', '"Cormorant Garamond", serif', 5);
    const potPal = ['#ea580c', '#dc2626', '#2563eb', '#16a34a', '#eab308', '#f5f0e6', '#0f766e'];
    for (let b = 0; b < 4; b++) {
      const bx = 22 + b * 250;
      ctx.fillStyle = '#fcf9f3';
      ctx.fillRect(bx, 72, 228, 318);
      ctx.strokeStyle = '#c8b69e';
      ctx.lineWidth = 3;
      ctx.strokeRect(bx, 72, 228, 318);
      for (let r = 0; r < 4; r++) {
        const sy = 140 + r * 68;
        ctx.fillStyle = '#b48a5a';
        ctx.fillRect(bx + 8, sy, 212, 8);
        for (let p = 0; p < 3; p++) {
          const px = bx + 26 + p * 64;
          const col = potPal[(b * 3 + r * 2 + p) % potPal.length];
          ctx.fillStyle = col;
          ctx.fillRect(px, sy - 34, 46, 32);
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(px + 6, sy - 30, 8, 22);
          ctx.fillStyle = col;
          ctx.fillRect(px - 4, sy - 38, 54, 7);
          ctx.fillStyle = '#d4af37';
          ctx.beginPath();
          ctx.arc(px + 23, sy - 41, 4.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    ctx.fillStyle = '#d4c3aa';
    ctx.fillRect(0, 404, W, 108);
  } else if (key === 'int-wellness-appliance') {
    // MODERN HOME WELLNESS, WATER PURIFIER & ESPRESSO SHOWROOM (CUCKOO / COWAY / BREO / NESPRESSO — ZERO Dyson hairdryers!)
    fillWall('#f4f6f9', '#dce2ea');
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, W, 56);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(0, 52, W, 4);
    ctx.fillStyle = '#f8fafc';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'HEALTHY HOME WELLNESS  •  WATER PURIFICATION  •  SMART LIVING EXPERIENCE', W * 0.5, 36, W - 120, 18, '700', '"Jost", sans-serif', 4);
    const wellPal = ['#ffffff', '#cbd5e1', '#1e293b', '#38bdf8', '#94a3b8', '#e2e8f0'];
    for (let b = 0; b < 4; b++) {
      drawLitNiche(24 + b * 248, 76, 222, 310, '#eef2f6', '#94a3b8', wellPal, 4);
    }
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(0, 404, W, 108);
  } else if (key === 'int-minimalist-home') {
    // JAPANESE & SCANDINAVIAN MINIMALIST HOME LIVING (MUJI / NITORI / KAISON / DAISO / HOME'S HARMONY — warm hinoki wood!)
    fillWall('#f5f0e6', '#e3d8c6');
    ctx.fillStyle = '#e7dfd0';
    ctx.fillRect(0, 0, W, 54);
    ctx.fillStyle = '#8b6a44';
    ctx.fillRect(0, 50, W, 4);
    ctx.fillStyle = '#2c241d';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'HOME LIVING  •  STORAGE  •  BEDDING & LINENS  •  CERAMICS & ESSENTIALS', W * 0.5, 34, W - 120, 18, '700', '"Jost", sans-serif', 5);
    const homePal = ['#f8f5ef', '#d6c7b2', '#8f7a62', '#a8b5a0', '#c4a882', '#64748b'];
    for (let b = 0; b < 4; b++) {
      drawLitNiche(24 + b * 248, 74, 222, 312, '#faf6ef', '#b49268', homePal, 5);
    }
    ctx.fillStyle = '#d3c5b0';
    ctx.fillRect(0, 404, W, 108);
  } else if (key === 'int-massage-wellness') {
    // SERENE MASSAGE CHAIR & WELLNESS PAVILION (ITSU / GINTELL / OSIM / OGAWA — warm oak slats + backlit zen panels!)
    fillWall('#2a231e', '#171310');
    ctx.fillStyle = '#1c1714';
    ctx.fillRect(0, 0, W, 56);
    ctx.fillStyle = '#c9a66b';
    ctx.fillRect(0, 52, W, 4);
    ctx.fillStyle = '#f5efe6';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'ERGONOMIC MASSAGE CHAIRS  •  WELLNESS THERAPY  •  RELAXATION LOUNGE', W * 0.5, 36, W - 120, 18, '600', '"Jost", sans-serif', 5);
    for (let b = 0; b < 3; b++) {
      const bx = 28 + b * 328;
      ctx.fillStyle = '#3c2f26';
      ctx.fillRect(bx, 74, 304, 314);
      for (let sl = bx + 12; sl < bx + 296; sl += 18) {
        ctx.fillStyle = '#6f523a';
        ctx.fillRect(sl, 84, 8, 294);
      }
      const gl = ctx.createRadialGradient(bx + 152, 230, 14, bx + 152, 230, 128);
      gl.addColorStop(0, 'rgba(255, 236, 198, 0.52)');
      gl.addColorStop(1, 'rgba(255, 236, 198, 0.0)');
      ctx.fillStyle = gl;
      ctx.fillRect(bx + 24, 104, 256, 250);
    }
    ctx.fillStyle = '#241e1a';
    ctx.fillRect(0, 404, W, 108);
  } else if (key === 'int-optical') {
    // BRIGHT ARCHITECTURAL OPTICAL BOUTIQUE (FOCUS POINT / OWNDAYS — backlit white eyewear bays + illuminated mirrors!)
    fillWall('#f8fafc', '#e2e8f0');
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, W, 54);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(0, 50, W, 4);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'DESIGNER EYEWEAR  •  PRECISION OPTOMETRY  •  SUNGLASSES & LENSES', W * 0.5, 34, W - 120, 18, '700', '"Jost", sans-serif', 5);
    const optPal = ['#18181b', '#78350f', '#0f172a', '#b4944e', '#475569', '#dc2626'];
    for (let b = 0; b < 4; b++) {
      drawLitNiche(24 + b * 248, 72, 222, 314, '#ffffff', '#cbd5e1', optPal, 6);
    }
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(0, 404, W, 108);
  } else if (key === 'int-stationery') {
    // BAUHAUS WRITING INSTRUMENTS & FINE STATIONERY GALLERY (LAMY)
    fillWall('#f4f4f5', '#e4e4e7');
    ctx.fillStyle = '#18181b';
    ctx.fillRect(0, 0, W, 54);
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(0, 50, W, 4);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'FINE WRITING INSTRUMENTS  •  FOUNTAIN PENS  •  DESIGN STATIONERY', W * 0.5, 34, W - 120, 18, '700', '"Jost", sans-serif', 6);
    const penPal = ['#ef4444', '#facc15', '#2563eb', '#18181b', '#10b981', '#f97316'];
    for (let b = 0; b < 4; b++) {
      drawLitNiche(24 + b * 248, 74, 222, 312, '#fafafa', '#a1a1aa', penPal, 5);
    }
    ctx.fillStyle = '#d4d4d8';
    ctx.fillRect(0, 404, W, 108);
  } else if (key === 'int-gaming') {
    // CONSOLE, ESPORTS & GAMING RETAIL WALL (GAMER'S HIDEOUT / GAMERS ARENA)
    fillWall('#0b1020', '#060812');
    ctx.fillStyle = '#111827';
    ctx.fillRect(0, 0, W, 56);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(0, 52, W, 4);
    ctx.fillStyle = '#f8fafc';
    ctx.textAlign = 'center';
    fillAutoFitText(ctx, 'PLAYSTATION • NINTENDO SWITCH • GAMING PC • COLLECTIBLES & GEAR', W * 0.5, 36, W - 120, 18, '800', '"Jost", sans-serif', 4);
    const gamPal = ['#38bdf8', '#ef4444', '#22c55e', '#a855f7', '#facc15', '#f8fafc'];
    for (let b = 0; b < 4; b++) {
      drawLitNiche(24 + b * 248, 74, 222, 312, '#131b33', '#38bdf8', gamPal, 5);
    }
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 404, W, 108);
  } else {
    // PHOTOREALISTIC LUXURY FASHION / DEPARTMENT STORE: 3 balanced illuminated architectural display niches (ZERO robotic trapezoid silhouettes!)
    fillWall(prof.isLight ? '#e4ddd2' : '#242730', prof.isLight ? '#c2b8a8' : '#12141a');
    const luxPal = ['#d6cdc0', '#383d46', '#8a6c50', '#243042', '#6b3b3e', '#525c50', '#c4b6a2'];
    drawLitNiche(28, 48, 290, 336, prof.isLight ? '#d8d0c4' : '#2c303a', '#7c6852', luxPal, 4);
    drawLitNiche(354, 48, 316, 336, prof.isLight ? '#e2dad0' : '#282c36', '#b89b62', luxPal, 4);
    drawLitNiche(706, 48, 290, 336, prof.isLight ? '#d8d0c4' : '#2c303a', '#7c6852', luxPal, 4);
    ctx.fillStyle = prof.isLight ? '#b8afa0' : '#181a20';
    ctx.fillRect(0, 404, W, 108);
  }

  // Soft overhead architectural wall-washer spotlight scallops across every interior!
  for (let s = 0; s < 4; s++) {
    const sx = 128 + s * 256;
    const sg = ctx.createRadialGradient(sx, 16, 8, sx, 76, 195);
    sg.addColorStop(0, 'rgba(255, 244, 218, 0.24)');
    sg.addColorStop(1, 'rgba(255, 244, 218, 0.0)');
    ctx.fillStyle = sg;
    ctx.fillRect(sx - 195, 0, 390, 260);
  }
}

/**
 * Authentic Real 1 Utama Upper Roof Secret Garden Cedar & Aged-Bronze Botanical Archway Plaque
 * (Replaces neon-green striped black banner!)
 */
let cachedSecretGardenSign = null;
export function createSecretGardenArchTexture() {
  if (cachedSecretGardenSign) return cachedSecretGardenSign;
  const w = 1024;
  const h = 192;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d', { willReadFrequently: true });

  // Rich weathered warm cedar-timber architectural sign backdrop
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#3a271b');
  bg.addColorStop(0.5, '#4c3424');
  bg.addColorStop(1, '#2b1d14');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 6) {
    ctx.fillStyle = y % 12 === 0 ? 'rgba(255,220,175,0.04)' : 'rgba(0,0,0,0.08)';
    ctx.fillRect(0, y, w, 3);
  }

  // Refined double brushed antique-brass architectural border
  ctx.strokeStyle = '#c9a66b';
  ctx.lineWidth = 4;
  ctx.strokeRect(10, 10, w - 20, h - 20);
  ctx.strokeStyle = 'rgba(201, 166, 107, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(20, 20, w - 40, h - 40);

  // Refined antique-brass Art-Deco geometric botanical flourishes (ZERO flat 2D green clipart blobs — 3D brass leaves are mounted physically!)
  for (const side of [-1, 1]) {
    const cx = w * 0.5 + side * 384;
    ctx.strokeStyle = '#d4b47c';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(cx - side * 42, 96);
    ctx.lineTo(cx + side * 42, 96);
    ctx.stroke();
    ctx.fillStyle = '#d4b47c';
    ctx.beginPath();
    ctx.moveTo(cx, 84);
    ctx.lineTo(cx + 10, 96);
    ctx.lineTo(cx, 108);
    ctx.lineTo(cx - 10, 96);
    ctx.closePath();
    ctx.fill();
  }

  ctx.textAlign = 'center';
  ctx.fillStyle = '#f8f2e4';
  fillAutoFitText(ctx, 'THE SECRET GARDEN', w * 0.5, 98, 680, 56, '700', '"Playfair Display", "Georgia", serif', 6);
  ctx.fillStyle = '#d4b47c';
  fillAutoFitText(ctx, '1 UTAMA UPPER ROOF  •  UR603A  •  500+ EXOTIC BOTANICAL SPECIES', w * 0.5, 146, 740, 21, '600', '"Montserrat", sans-serif', 3);

  cachedSecretGardenSign = finalizeTexture(c, { srgb: true });
  return cachedSecretGardenSign;
}

/**
 * Refined Real 1 Utama Creamy Travertine & Brushed Champagne-Brass Floor Inlay Medallion
 * (Replaces loud flat yellow MS-Paint rings!)
 */
let cachedMedallionTex = null;
export function createOvalMedallionTexture() {
  if (cachedMedallionTex) return cachedMedallionTex;
  const s = 1024;
  const c = document.createElement('canvas');
  c.width = c.height = s;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.clearRect(0, 0, s, s);

  const cx = s * 0.5;
  const cy = s * 0.5;
  // Subtle concentric pale travertine / warm stone & ultra-refined antique champagne-brass hairlines!
  const rings = [
    { r: 492, col: 'rgba(130, 118, 102, 0.22)', w: 18 },
    { r: 472, col: 'rgba(176, 148, 92, 0.42)', w: 3 },
    { r: 422, col: 'rgba(155, 142, 122, 0.16)', w: 10 },
    { r: 340, col: 'rgba(176, 148, 92, 0.36)', w: 2.5 },
    { r: 245, col: 'rgba(110, 102, 92, 0.18)', w: 12 }
  ];
  for (const rg of rings) {
    ctx.strokeStyle = rg.col;
    ctx.lineWidth = rg.w;
    ctx.beginPath();
    ctx.arc(cx, cy, rg.r, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(176, 148, 92, 0.24)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 250, cy + Math.sin(a) * 250);
    ctx.lineTo(cx + Math.cos(a) * 470, cy + Math.sin(a) * 470);
    ctx.stroke();
  }
  cachedMedallionTex = finalizeTexture(c, { srgb: true });
  return cachedMedallionTex;
}

/**
 * Alpha-Cutout Pinnate Tropical Royal-Palm Feathered Frond Texture (Kills origami 6-triangle palms!)
 */
let cachedPalmFrondTex = null;
export function createPalmFrondTexture() {
  if (cachedPalmFrondTex) return cachedPalmFrondTex;
  const w = 256;
  const h = 512;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.clearRect(0, 0, w, h);

  // Central woody fibrous rachis stem
  const stemG = ctx.createLinearGradient(w * 0.5, h, w * 0.5, 0);
  stemG.addColorStop(0, '#3e5c24');
  stemG.addColorStop(0.6, '#4d7c2c');
  stemG.addColorStop(1, '#65a336');
  ctx.strokeStyle = stemG;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(w * 0.5, h);
  ctx.lineTo(w * 0.5, 16);
  ctx.stroke();

  // 28 pairs of individual tapered serrated feathered palm leaflets!
  for (let i = 0; i < 28; i++) {
    const t = i / 27; // 0 = base, 1 = tip
    const y = h - 22 - t * (h - 46);
    const env = Math.sin(Math.pow(t, 0.72) * Math.PI * 0.94);
    const len = (24 + env * 94) * (0.92 + hash2(i, 2.1) * 0.16);
    const lw = 7.5 + env * 5.0;
    const sweep = 18 + t * 34;

    for (const side of [-1, 1]) {
      const shade = 0.76 + hash2(i * 3 + side, 5.7) * 0.34;
      const g = ctx.createLinearGradient(w * 0.5, y, w * 0.5 + side * len, y - sweep);
      g.addColorStop(0, `rgb(${Math.floor(22 * shade)},${Math.floor(84 * shade)},${Math.floor(34 * shade)})`);
      g.addColorStop(0.55, `rgb(${Math.floor(34 * shade)},${Math.floor(118 * shade)},${Math.floor(42 * shade)})`);
      g.addColorStop(1, `rgb(${Math.floor(58 * shade)},${Math.floor(144 * shade)},${Math.floor(48 * shade)})`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(w * 0.5, y + lw * 0.35);
      ctx.quadraticCurveTo(w * 0.5 + side * len * 0.55, y - sweep * 0.45 - lw * 0.4, w * 0.5 + side * len, y - sweep);
      ctx.quadraticCurveTo(w * 0.5 + side * len * 0.52, y - sweep * 0.35 + lw * 0.55, w * 0.5, y - lw * 0.35);
      ctx.closePath();
      ctx.fill();
    }
  }

  cachedPalmFrondTex = finalizeTexture(c, { srgb: true });
  cachedPalmFrondTex.wrapS = THREE.ClampToEdgeWrapping;
  cachedPalmFrondTex.wrapT = THREE.ClampToEdgeWrapping;
  return cachedPalmFrondTex;
}

/**
 * Alpha-Cutout Cascading Tropical Rainforest Ivy / Pothos Hanging Vine Garland Texture
 * (Completely eliminates flat solid green rectangular ribbons!)
 */
let cachedHangingVineTex = null;
export function createHangingVineTexture(withFlowers = false) {
  if (!withFlowers && cachedHangingVineTex) return cachedHangingVineTex;
  const w = 256;
  const h = 512;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.clearRect(0, 0, w, h);

  const strandX = [56, 128, 196];
  const leafCols = ['#14532d', '#166534', '#15803d', '#1e7a3b', '#3f7d20', '#2b5926'];
  const flowerCols = ['#db2777', '#e11d48', '#f472b6', '#fb7185', '#fef3c7'];

  for (let s = 0; s < strandX.length; s++) {
    const baseX = strandX[s];
    const maxLen = h * (0.72 + hash2(s, 3.3) * 0.25);

    // Delicate winding organic woody vine tendril
    ctx.strokeStyle = '#3b2c1d';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(baseX, 0);
    for (let y = 0; y <= maxLen; y += 16) {
      const wx = baseX + Math.sin(y * 0.032 + s * 2.1) * 14;
      ctx.lineTo(wx, y);
    }
    ctx.stroke();

    // Dense clustered overlapping heart-shaped tropical pothos / ivy leaves along each tendril
    for (let y = 8; y < maxLen - 10; y += 14) {
      const wx = baseX + Math.sin(y * 0.032 + s * 2.1) * 14;
      const side = (Math.floor(y / 14) + s) % 2 === 0 ? 1 : -1;
      const taper = 1.0 - (y / maxLen) * 0.42;
      const lr = (16 + hash2(y, s * 7.1) * 11) * taper;

      ctx.save();
      ctx.translate(wx + side * (6 + lr * 0.45), y);
      ctx.rotate(side * (0.35 + hash2(y * 2, s) * 0.55));
      ctx.fillStyle = leafCols[Math.floor(hash2(y + s * 13, 4.9) * leafCols.length)];
      ctx.beginPath();
      ctx.moveTo(0, -lr * 0.55);
      ctx.bezierCurveTo(lr * 0.85, -lr * 0.35, lr * 0.72, lr * 0.65, 0, lr);
      ctx.bezierCurveTo(-lr * 0.72, lr * 0.65, -lr * 0.85, -lr * 0.35, 0, -lr * 0.55);
      ctx.fill();
      // Subtle leaf midrib highlight
      ctx.strokeStyle = 'rgba(180, 235, 145, 0.26)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(0, -lr * 0.4);
      ctx.lineTo(0, lr * 0.85);
      ctx.stroke();
      ctx.restore();

      // Bougainvillea & orchid blossom clusters for Upper Roof Secret Garden pergola!
      if (withFlowers && hash2(y * 3, s + 9.2) > 0.66) {
        const fc = flowerCols[Math.floor(hash2(y, s * 19) * flowerCols.length)];
        for (let b = 0; b < 3; b++) {
          ctx.fillStyle = fc;
          ctx.beginPath();
          ctx.arc(
            wx + side * 12 + (hash2(y + b, 1.3) - 0.5) * 18,
            y + (hash2(y + b, 6.7) - 0.5) * 16,
            6 + hash2(b, y) * 5,
            0,
            Math.PI * 2
          );
          ctx.fill();
        }
      }
    }
  }

  const tex = finalizeTexture(c, { srgb: true });
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  if (!withFlowers) cachedHangingVineTex = tex;
  return tex;
}

/**
 * Procedural Wet Mossy Malaysian Karst Limestone Rock Maps (Albedo + Normal + Roughness)
 * Kills PS1 flat-shaded gray icosahedron rocks!
 */
let cachedMossyRockMaps = null;
export function createMossyRockMaps() {
  if (cachedMossyRockMaps) return cachedMossyRockMaps;
  const s = 512;
  const cA = document.createElement('canvas');
  cA.width = cA.height = s;
  const ctxA = cA.getContext('2d', { willReadFrequently: true });

  const cN = document.createElement('canvas');
  cN.width = cN.height = s;
  const ctxN = cN.getContext('2d', { willReadFrequently: true });
  ctxN.fillStyle = 'rgb(128,128,255)';
  ctxN.fillRect(0, 0, s, s);

  const cR = document.createElement('canvas');
  cR.width = cR.height = s;
  const ctxR = cR.getContext('2d', { willReadFrequently: true });
  ctxR.fillStyle = 'rgb(148,148,148)';
  ctxR.fillRect(0, 0, s, s);

  // Natural weathered Malaysian karst limestone with bright moss crown & damp splash gradient (NEVER pitch-black blobs!)
  const baseG = ctxA.createLinearGradient(0, 0, 0, s);
  baseG.addColorStop(0.0, '#4e6b3e'); // lush mossy crown
  baseG.addColorStop(0.32, '#7d7a70'); // weathered warm limestone
  baseG.addColorStop(0.72, '#62615a'); // damp stone
  baseG.addColorStop(1.0, '#424542'); // wet splash waterline
  ctxA.fillStyle = baseG;
  ctxA.fillRect(0, 0, s, s);

  // Horizontal geological strata crevices & organic mottled mineral patches
  for (let i = 0; i < 420; i++) {
    const x = hash2(i, 1.7) * s;
    const y = hash2(i, 5.3) * s;
    const rw = 18 + hash2(i, 8.1) * 72;
    const rh = 6 + hash2(i, 3.9) * 24;
    const isMoss = y < s * 0.45 && hash2(i, 9.4) > 0.42;
    ctxA.fillStyle = isMoss
      ? `rgba(${34 + Math.floor(hash2(i, 2.2) * 24)},${78 + Math.floor(hash2(i, 4.4) * 32)},32,0.52)`
      : `rgba(${38 + Math.floor(hash2(i, 2.2) * 42)},${38 + Math.floor(hash2(i, 2.2) * 38)},${36 + Math.floor(hash2(i, 2.2) * 34)},0.45)`;
    ctxA.fillRect(x - rw * 0.5, y - rh * 0.5, rw, rh);

    // Craggy rock relief normal map
    const nx = Math.floor(96 + hash2(i, 6.1) * 64);
    const ny = Math.floor(86 + hash2(i, 7.2) * 84);
    ctxN.fillStyle = `rgba(${nx},${ny},235,0.65)`;
    ctxN.fillRect(x - rw * 0.5, y - rh * 0.5, rw, rh * 0.5);

    // Wet low roughness near bottom (0.14), velvety moss roughness near top (0.85)
    const rv = y > s * 0.65 ? 36 + Math.floor(hash2(i, 3.1) * 35) : isMoss ? 215 : 145 + Math.floor(hash2(i, 3.1) * 45);
    ctxR.fillStyle = `rgb(${rv},${rv},${rv})`;
    ctxR.fillRect(x - rw * 0.5, y - rh * 0.5, rw, rh);
  }

  cachedMossyRockMaps = {
    map: finalizeTexture(cA, { srgb: true, repeatX: 2, repeatY: 2 }),
    normalMap: finalizeTexture(cN, { srgb: false, repeatX: 2, repeatY: 2 }),
    roughnessMap: finalizeTexture(cR, { srgb: false, repeatX: 2, repeatY: 2 })
  };
  return cachedMossyRockMaps;
}

/**
 * Submerged River Pebble Bed Texture for Translucent LG Rainforest Koi Pond
 */
let cachedRiverPebbleTex = null;
export function createRiverPebbleTexture() {
  if (cachedRiverPebbleTex) return cachedRiverPebbleTex;
  const s = 512;
  const c = document.createElement('canvas');
  c.width = c.height = s;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.fillStyle = '#182420';
  ctx.fillRect(0, 0, s, s);

  const stoneCols = ['#3d4a44', '#524b3f', '#2d3b38', '#685e4e', '#35403a', '#485249'];
  for (let i = 0; i < 650; i++) {
    const px = hash2(i, 2.3) * s;
    const py = hash2(i, 8.9) * s;
    const rx = 5 + hash2(i, 4.1) * 14;
    const ry = 4 + hash2(i, 6.7) * 10;
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(hash2(i, 1.1) * Math.PI);
    ctx.fillStyle = stoneCols[i % stoneCols.length];
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(10,16,14,0.45)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.restore();
  }
  cachedRiverPebbleTex = finalizeTexture(c, { srgb: true, repeatX: 6, repeatY: 4 });
  return cachedRiverPebbleTex;
}

/**
 * Dedicated Authentic 1 Utama IPPUDO (LG352) Vertical Stacked Kanji Lightbox Texture (一 / 風 / 堂 + Red Hanko Seal!)
 */
let cachedIppudoSignTex = null;
export function createIppudoVerticalSignTexture() {
  if (cachedIppudoSignTex) return cachedIppudoSignTex;
  const w = 256;
  const h = 768;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.fillStyle = '#14161a';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#3a3f4a';
  ctx.lineWidth = 8;
  ctx.strokeRect(6, 6, w - 12, h - 12);

  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.font = '800 128px "Noto Serif JP", serif';
  ctx.fillText('一', w * 0.5, 165);
  ctx.fillText('風', w * 0.5, 345);
  ctx.fillText('堂', w * 0.5, 525);

  // Authentic crimson Japanese square hanko seal at bottom!
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(w * 0.5 - 48, 590, 96, 96);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 4;
  ctx.strokeRect(w * 0.5 - 40, 598, 80, 80);
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 28px "Jost", sans-serif';
  ctx.fillText('IPPUDO', w * 0.5, 648);

  cachedIppudoSignTex = finalizeTexture(c, { srgb: true });
  return cachedIppudoSignTex;
}

/**
 * Architectural Industrial Ceiling Plenum Texture for 1UE / District K (Steel Trusses, Matte HVAC Ducts & Warm Recessed Downlight Cans — ZERO #000000 void!)
 */
let cachedPlenumMaps = null;
export function createIndustrialPlenumTexture() {
  if (cachedPlenumMaps) return cachedPlenumMaps;
  const s = 512;
  const cA = document.createElement('canvas');
  cA.width = cA.height = s;
  const ctx = cA.getContext('2d', { willReadFrequently: true });
  const cE = document.createElement('canvas');
  cE.width = cE.height = s;
  const ctxE = cE.getContext('2d', { willReadFrequently: true });
  ctxE.fillStyle = '#000000';
  ctxE.fillRect(0, 0, s, s);

  ctx.fillStyle = '#242934';
  ctx.fillRect(0, 0, s, s);
  // Matte steel structural trusses & acoustic deck ribs
  for (let i = 0; i < s; i += 32) {
    ctx.fillStyle = i % 64 === 0 ? '#2f3644' : '#1e232d';
    ctx.fillRect(0, i, s, 14);
  }
  // Cylindrical galvanized HVAC duct runs
  ctx.fillStyle = '#384152';
  ctx.fillRect(88, 0, 62, s);
  ctx.fillStyle = '#475569';
  ctx.fillRect(108, 0, 18, s);
  ctx.fillStyle = '#384152';
  ctx.fillRect(356, 0, 52, s);
  ctx.fillStyle = '#475569';
  ctx.fillRect(374, 0, 14, s);

  // Glowing warm architectural recessed downlight cans
  for (const [lx, ly] of [[256, 128], [256, 384], [48, 256], [464, 256]]) {
    ctx.fillStyle = '#fff5dc';
    ctx.beginPath();
    ctx.arc(lx, ly, 14, 0, Math.PI * 2);
    ctx.fill();
    const g = ctxE.createRadialGradient(lx, ly, 2, lx, ly, 36);
    g.addColorStop(0, '#fff7e0');
    g.addColorStop(0.5, 'rgba(255, 224, 165, 0.55)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctxE.fillStyle = g;
    ctxE.beginPath();
    ctxE.arc(lx, ly, 36, 0, Math.PI * 2);
    ctxE.fill();
  }
  cachedPlenumMaps = {
    map: finalizeTexture(cA, { srgb: true, repeatX: 0.08, repeatY: 0.08 }),
    emissiveMap: finalizeTexture(cE, { srgb: true, repeatX: 0.08, repeatY: 0.08 })
  };
  return cachedPlenumMaps;
}

/**
 * Signature 1 Utama Garrett Popcorn Wide Navy-Blue & Turquoise/White Vertical Stripe Texture (Wraps ALL 4 counter sides + arched canopy!)
 */
let cachedGarrettStripeTex = null;
export function createGarrettStripeTexture() {
  if (cachedGarrettStripeTex) return cachedGarrettStripeTex;
  const s = 512;
  const c = document.createElement('canvas');
  c.width = c.height = s;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  const w = 64;
  for (let x = 0; x < s; x += w) {
    const idx = Math.round(x / w);
    ctx.fillStyle = idx % 2 === 0 ? '#172554' : '#06b6d4';
    ctx.fillRect(x, 0, w, s);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x, 0, 4, s);
  }
  cachedGarrettStripeTex = finalizeTexture(c, { srgb: true, repeatX: 3, repeatY: 1 });
  return cachedGarrettStripeTex;
}

/**
 * Procedural Glazed Small Square Ceramic Mosaic Tile PBR Maps (Jaya Grocer Terracotta, BHC Mustard-Yellow, RollerWa White Mosaic!)
 * Cached + shares ONE normalMap Source and ONE roughnessMap Source across all color palettes!
 */
const mosaicTileCache = new Map();
let cachedMosaicSharedNR = null;
export function createMosaicTileMaps(baseHex = '#8a4b2a', altHex = '#a65c36', groutHex = '#382a24', repeatX = 2, repeatY = 4) {
  const cacheKey = `${baseHex}|${altHex}|${groutHex}|${repeatX}|${repeatY}`;
  if (mosaicTileCache.has(cacheKey)) return mosaicTileCache.get(cacheKey);
  const s = 512;
  const tiles = 16;
  const step = s / tiles;
  const cA = document.createElement('canvas');
  cA.width = cA.height = s;
  const ctxA = cA.getContext('2d', { willReadFrequently: true });
  ctxA.fillStyle = groutHex;
  ctxA.fillRect(0, 0, s, s);

  const colA = new THREE.Color(baseHex);
  const colB = new THREE.Color(altHex);
  const tmp = new THREE.Color();

  for (let gx = 0; gx < tiles; gx++) {
    for (let gy = 0; gy < tiles; gy++) {
      const h = hash2(gx * 7 + 3, gy * 11 + 5);
      tmp.copy(colA).lerp(colB, h);
      const x0 = gx * step;
      const y0 = gy * step;
      ctxA.fillStyle = `#${tmp.getHexString()}`;
      ctxA.fillRect(x0 + 2, y0 + 2, step - 4, step - 4);
      ctxA.fillStyle = 'rgba(255,255,255,0.14)';
      ctxA.fillRect(x0 + 3, y0 + 3, step - 6, 3);
    }
  }

  if (!cachedMosaicSharedNR) {
    const cN = document.createElement('canvas');
    cN.width = cN.height = s;
    const ctxN = cN.getContext('2d', { willReadFrequently: true });
    const cR = document.createElement('canvas');
    cR.width = cR.height = s;
    const ctxR = cR.getContext('2d', { willReadFrequently: true });
    ctxN.fillStyle = 'rgb(128,128,255)';
    ctxN.fillRect(0, 0, s, s);
    ctxR.fillStyle = 'rgb(220,220,220)';
    ctxR.fillRect(0, 0, s, s);
    for (let gx = 0; gx < tiles; gx++) {
      for (let gy = 0; gy < tiles; gy++) {
        const h = hash2(gx * 7 + 3, gy * 11 + 5);
        const x0 = gx * step;
        const y0 = gy * step;
        ctxN.fillStyle = 'rgb(88,128,240)';
        ctxN.fillRect(x0 + 1, y0 + 1, 2, step - 2);
        ctxN.fillStyle = 'rgb(168,128,240)';
        ctxN.fillRect(x0 + step - 3, y0 + 1, 2, step - 2);
        ctxN.fillStyle = 'rgb(128,88,240)';
        ctxN.fillRect(x0 + 1, y0 + 1, step - 2, 2);
        ctxN.fillStyle = 'rgb(128,168,240)';
        ctxN.fillRect(x0 + 1, y0 + step - 3, step - 2, 2);

        const rv = Math.floor(42 + h * 26);
        ctxR.fillStyle = `rgb(${rv},${rv},${rv})`;
        ctxR.fillRect(x0 + 2, y0 + 2, step - 4, step - 4);
      }
    }
    cachedMosaicSharedNR = {
      normalMap: createTexSource(cN),
      roughnessMap: createTexSource(cR)
    };
  }

  const out = {
    map: finalizeTexture(cA, { srgb: true, repeatX, repeatY }),
    normalMap: createSourceTextureView(cachedMosaicSharedNR.normalMap, { srgb: false, repeatX, repeatY }),
    roughnessMap: createSourceTextureView(cachedMosaicSharedNR.roughnessMap, { srgb: false, repeatX, repeatY })
  };
  mosaicTileCache.set(cacheKey, out);
  return out;
}

/**
 * Sparkling Faceted Silver Mirror-Mosaic Tile Maps for Outdoor Saranghae Finger-Heart Hand Statue!
 */
let cachedSilverMosaic = null;
export function createSilverMosaicMaps() {
  if (cachedSilverMosaic) return cachedSilverMosaic;
  const s = 512;
  const tiles = 24;
  const step = s / tiles;
  const cA = document.createElement('canvas');
  cA.width = cA.height = s;
  const ctxA = cA.getContext('2d', { willReadFrequently: true });
  const cN = document.createElement('canvas');
  cN.width = cN.height = s;
  const ctxN = cN.getContext('2d', { willReadFrequently: true });

  ctxA.fillStyle = '#8b95a2';
  ctxA.fillRect(0, 0, s, s);
  ctxN.fillStyle = 'rgb(128,128,255)';
  ctxN.fillRect(0, 0, s, s);

  for (let gx = 0; gx < tiles; gx++) {
    for (let gy = 0; gy < tiles; gy++) {
      const h = hash2(gx * 13, gy * 17);
      const lum = Math.floor(178 + h * 77);
      ctxA.fillStyle = `rgb(${lum},${lum + 2},${Math.min(255, lum + 6)})`;
      ctxA.fillRect(gx * step + 1.5, gy * step + 1.5, step - 3, step - 3);
      const nx = Math.floor(96 + hash2(gx + 5, gy) * 64);
      const ny = Math.floor(96 + hash2(gx, gy + 9) * 64);
      ctxN.fillStyle = `rgb(${nx},${ny},240)`;
      ctxN.fillRect(gx * step + 1.5, gy * step + 1.5, step - 3, step - 3);
    }
  }
  cachedSilverMosaic = {
    map: finalizeTexture(cA, { srgb: true, repeatX: 3, repeatY: 4 }),
    normalMap: finalizeTexture(cN, { srgb: false, repeatX: 3, repeatY: 4 })
  };
  return cachedSilverMosaic;
}

/**
 * Vibrant Backlit Food-Stall Menu Lightbox Textures (Replaces blank beige rectangles inside Food District & Bistros!)
 */
const foodMenuCache = new Map();
export function createFoodStallMenuTexture(idx = 0) {
  const k = idx % 6;
  if (foodMenuCache.has(k)) return foodMenuCache.get(k);
  const stalls = [
    { name: 'NASI LEMAK ROYALE', sub: 'Ayam Berempah • Sambal Sotong', accent: '#dc2626', dish: '#ea580c' },
    { name: 'TEPPANYAKI GRILL', sub: 'Sizzling Beef • Salmon Teriyaki', accent: '#f59e0b', dish: '#b45309' },
    { name: 'DIM SUM PAVILION', sub: 'Har Gow • Siu Mai • Egg Tarts', accent: '#0d9488', dish: '#d97706' },
    { name: 'WOK & NOODLE BAR', sub: 'Char Kway Teow • Curry Laksa', accent: '#ea580c', dish: '#c2410c' },
    { name: 'HAINANESE CHICKEN RICE', sub: 'Roasted & Poached Chicken', accent: '#16a34a', dish: '#ca8a04' },
    { name: 'SEOUL K-STREET BOWLS', sub: 'Bibimbap • Tteokbokki • Kimchi', accent: '#db2777', dish: '#e11d48' }
  ];
  const st = stalls[k];
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.fillStyle = '#1b1815';
  ctx.fillRect(0, 0, 512, 256);
  ctx.fillStyle = st.accent;
  ctx.fillRect(0, 0, 512, 54);
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  fillAutoFitText(ctx, st.name, 256, 38, 460, 28, '800', '"Jost", sans-serif', 4);
  ctx.fillStyle = '#fde68a';
  fillAutoFitText(ctx, st.sub, 256, 92, 460, 18, '600', '"Montserrat", sans-serif', 2);
  // Rich illuminated culinary plating photography-style cards with ceramic bowls, layered protein, garnish & prices (ZERO cartoon bullseye dots!)
  const prices = ['RM 18.90', 'RM 22.90', 'RM 16.50'];
  for (let d = 0; d < 3; d++) {
    const cx = 96 + d * 160;
    const cardX = cx - 68;
    // Warm spotlighted food frame
    const fg = ctx.createRadialGradient(cx, 166, 6, cx, 166, 64);
    fg.addColorStop(0, 'rgba(255, 224, 160, 0.38)');
    fg.addColorStop(1, 'rgba(27, 24, 21, 0.95)');
    ctx.fillStyle = fg;
    ctx.fillRect(cardX, 114, 136, 122);
    ctx.strokeStyle = 'rgba(255,255,255,0.16)';
    ctx.lineWidth = 2;
    ctx.strokeRect(cardX, 114, 136, 122);
    // Ceramic bowl shadow + sculpted ceramic plate
    ctx.fillStyle = 'rgba(0,0,0,0.48)';
    ctx.beginPath();
    ctx.ellipse(cx, 184, 52, 22, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = d === 1 ? '#292524' : '#f4efe6';
    ctx.beginPath();
    ctx.ellipse(cx, 178, 48, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    // Layered textured protein / rice / noodle garnish strips
    for (let s = -2; s <= 2; s++) {
      ctx.fillStyle = s % 2 === 0 ? st.dish : '#b45309';
      ctx.beginPath();
      ctx.ellipse(cx + s * 11, 174 + (s % 2) * 3, 12, 7, 0.25, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#22c55e';
    ctx.fillRect(cx - 16, 166, 8, 4);
    ctx.fillRect(cx + 8, 170, 7, 4);
    ctx.fillStyle = '#fde68a';
    ctx.font = '700 13px "Montserrat", sans-serif';
    ctx.fillText(prices[d], cx, 224);
  }
  const tex = packIntoSignAtlas(c);
  foodMenuCache.set(k, tex);
  return tex;
}

/**
 * Brand-Specific Illuminated Storefront Campaign Posters & Ticketing Kiosk Screens (Replaces duplicate "1 UTAMA DIRECTORY" maps!)
 */
const storePosterCache = new Map();
export function createStorePosterTexture(brandKey = 'default') {
  if (storePosterCache.has(brandKey)) return storePosterCache.get(brandKey);
  const presets = {
    rollerwa: { bg1: '#0a206e', bg2: '#3b0764', acc: '#ff4da6', k: 'ROLLERWA 1UE', t: 'SKATE PASSES', l1: '2 HOURS  •  RM 45', l2: 'ALL DAY  •  RM 65', l3: 'SCAN QR TO RENT SKATES' },
    gameon: { bg1: '#1c1917', bg2: '#7c2d12', acc: '#f97316', k: 'GAME ON SPORTS HUB', t: 'ALL-ACCESS PASS', l1: 'NINJA • MINI GOLF • PS5', l2: 'KARAOKE • KUNG FU', l3: 'BOOK AT RECEPTION' },
    nextgen: { bg1: '#1e1b4b', bg2: '#312e81', acc: '#facc15', k: 'NEXT GEN 1 UTAMA', t: 'HAPPY MEMORIES', l1: 'CLIMBING • SLIDES • VR', l2: 'FAMILY DAY PASSES', l3: 'LEVEL 1F & 2F 1UE' },
    pjpac: { bg1: '#181412', bg2: '#451a03', acc: '#f59e0b', k: 'PJPAC • ONETIX', t: 'NOW SHOWING', l1: 'STAGE 1 PROSCENIUM', l2: 'SYMPHONY & MUSICALS', l3: 'TICKETS AT BOX OFFICE' },
    sephora: { bg1: '#18141c', bg2: '#5c2440', acc: '#f8fafc', k: 'SEPHORA', t: 'BEAUTY PASS', l1: 'SKINCARE • MAKEUP', l2: 'FRAGRANCE • HAIR', l3: 'THE POWER OF BEAUTY' },
    puma: { bg1: '#2e0854', bg2: '#db2777', acc: '#ffffff', k: 'PUMA  •  S345', t: 'FOREVER FASTER', l1: 'FUTURE RIDER • NITRO', l2: 'SPEEDCAT • MOTORSPORT', l3: 'SHOP 24/7 AT PUMA.COM' },
    toptoy: { bg1: '#f8fafc', bg2: '#e0f2fe', acc: '#0284c7', k: 'TOP TOY', t: 'DREAM TOY LAND', l1: 'BLIND BOXES • SANRIO', l2: 'DISNEY • BUILDING SETS', l3: 'LOT S330 • 2F HIGHSTREET' },
    starbucks: { bg1: '#faf8f5', bg2: '#ece5d8', acc: '#00704a', k: 'STARBUCKS RESERVE', t: 'SPICE THINGS UP', l1: 'PUMPKIN SPICE LATTE', l2: 'SMALL-LOT ROASTS', l3: 'MOBILE ORDER & PAY' },
    heytea_left: { bg1: '#f8fafc', bg2: '#f1f5f9', acc: '#18181b', k: 'HEYTEA 喜茶', t: 'Real Quality', l1: '100% FRESH BREWED TEA', l2: 'REAL FRUIT • ZERO POWDER', l3: 'SUCCULENT GRAPE BOOM' },
    heytea_right: { bg1: '#fafaf9', bg2: '#f5efe6', acc: '#78350f', k: 'HEYTEA 喜茶', t: 'Real Milk', l1: 'ROASTED BROWN BOBO', l2: 'FRESH ORGANIC MILK', l3: 'NO ARTIFICIAL CREAMERS' },
    mrdiy_pl: { bg1: '#facc15', bg2: '#f59e0b', acc: '#dc2626', k: 'MR. D.I.Y.', t: 'PRICE LOCK', l1: 'HARGA KAMI TETAP SAMA!', l2: 'ALWAYS LOW PRICES', l3: 'LOT S319 • 2F HIGHSTREET' },
    beutea_menu: { bg1: '#fbf6ec', bg2: '#efe3cd', acc: '#92400e', k: '茶仙子 BEUTEA', t: 'SIGNATURE TEAS', l1: 'WHITE PEACH OOLONG • RM13', l2: 'JASMINE GREEN MILK • RM12', l3: 'DA HONG PAO LATTE • RM14' },
    boost_front: { bg1: '#65a30d', bg2: '#15803d', acc: '#fde047', k: 'BOOST JUICE', t: 'LOVE LIFE!', l1: 'MANGO MAGIC • ALL BERRY', l2: 'FRESH FRUIT SMOOTHIES', l3: '98% FAT FREE • LOT FK101' },
    default: { bg1: '#0f172a', bg2: '#1e293b', acc: '#e9b03f', k: '1 UTAMA', t: 'IT’S ALL IN ONE', l1: 'SHOPPING • DINING', l2: 'LEISURE • LIFESTYLE', l3: 'BANDAR UTAMA' }
  };
  const p = presets[brandKey] || presets.default;
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 384;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  const g = ctx.createLinearGradient(0, 0, 0, 384);
  g.addColorStop(0, p.bg1);
  g.addColorStop(1, p.bg2);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 384);
  ctx.strokeStyle = p.acc;
  ctx.lineWidth = 8;
  ctx.strokeRect(8, 8, 240, 368);
  const isLightPoster = ['toptoy', 'starbucks', 'heytea_left', 'heytea_right', 'beutea_menu', 'mrdiy_pl'].includes(brandKey);
  ctx.fillStyle = p.acc;
  ctx.fillRect(20, 24, 216, 40);
  ctx.fillStyle = isLightPoster && brandKey !== 'mrdiy_pl' ? '#ffffff' : '#09090b';
  ctx.textAlign = 'center';
  fillAutoFitText(ctx, p.k, 128, 51, 198, 16, '800', '"Jost", sans-serif', 2);
  ctx.fillStyle = isLightPoster ? '#18181b' : '#ffffff';
  fillAutoFitText(ctx, p.t, 128, 134, 212, 28, '800', '"Oswald", sans-serif', 3);
  ctx.fillStyle = p.acc;
  ctx.fillRect(48, 154, 160, 4);
  ctx.fillStyle = isLightPoster ? '#27272a' : '#f8fafc';
  fillAutoFitText(ctx, p.l1, 128, 210, 208, 16, '700', '"Montserrat", sans-serif', 1);
  fillAutoFitText(ctx, p.l2, 128, 248, 208, 16, '700', '"Montserrat", sans-serif', 1);
  ctx.fillStyle = isLightPoster ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.14)';
  ctx.fillRect(26, 294, 204, 54);
  ctx.fillStyle = isLightPoster ? '#18181b' : p.acc;
  fillAutoFitText(ctx, p.l3, 128, 328, 190, 14, '800', '"Jost", sans-serif', 1);
  const tex = packIntoSignAtlas(c);
  storePosterCache.set(brandKey, tex);
  return tex;
}

/**
 * Brand-Matched Exterior Restaurant Menu Lectern Texture (Kills blank white/gray menu stands outside Food District, BHC & Bistros!)
 * Downsized to crisp 512x384 (4x faster rasterization & 4x less temp RAM into mallArchitecture menuStandAtlas!)
 */
const menuStandCache = new Map();
export function createMenuStandTexture(store, { cache = false } = {}) {
  const key = store.id || store.name || 'menu';
  if (cache && menuStandCache.has(key)) return menuStandCache.get(key);
  const uName = (store.name || '').toUpperCase();
  const isBhc = uName.includes('BHC');
  const isFoodDist = uName.includes('FOOD DISTRICT');

  const W = 1024;
  const H = 768;
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.scale(256 / W, 256 / H);

  // Rich high-res menu card background
  ctx.fillStyle = isBhc ? '#1a1c22' : '#fbf7ef';
  ctx.fillRect(0, 0, W, H);

  // Outer frame & fine editorial inner rule
  ctx.strokeStyle = isBhc ? '#f4b400' : isFoodDist ? '#b8282e' : '#8b5e34';
  ctx.lineWidth = 18;
  ctx.strokeRect(10, 10, W - 20, H - 20);
  ctx.strokeStyle = isBhc ? 'rgba(244, 180, 0, 0.38)' : 'rgba(139, 94, 52, 0.32)';
  ctx.lineWidth = 3;
  ctx.strokeRect(30, 30, W - 60, H - 60);

  // Warm brand header banner
  const hGrad = ctx.createLinearGradient(36, 36, W - 36, 176);
  if (isBhc) {
    hGrad.addColorStop(0, '#f6be18');
    hGrad.addColorStop(1, '#e59f00');
  } else if (isFoodDist) {
    hGrad.addColorStop(0, '#162848');
    hGrad.addColorStop(1, '#223b66');
  } else {
    hGrad.addColorStop(0, '#3a2416');
    hGrad.addColorStop(1, '#26170e');
  }
  ctx.fillStyle = hGrad;
  ctx.fillRect(36, 36, W - 72, 138);

  const cleanName = (store.name || 'BISTRO').replace(/\s*\([^)]*\)/g, '').trim();
  ctx.fillStyle = isBhc ? '#111215' : '#fffaf0';
  ctx.textAlign = 'center';
  fillAutoFitText(ctx, `${cleanName}  •  MENU`, W * 0.5, 108, W - 140, 44, '800', '"Jost", sans-serif', 4);
  ctx.fillStyle = isBhc ? '#3a2c04' : '#f5d080';
  fillAutoFitText(
    ctx,
    isBhc
      ? 'KOREAN FRIED CHICKEN  •  LOT G601'
      : isFoodDist
        ? 'ARTISAN DINING HALL  •  LOT S346-S347'
        : `SIGNATURE SELECTION  •  ${store.lot || '1 UTAMA'}`,
    W * 0.5,
    152,
    W - 160,
    20,
    '700',
    '"Montserrat", sans-serif',
    5
  );

  // Column headers
  ctx.fillStyle = isBhc ? '#facc15' : '#8b5e34';
  ctx.textAlign = 'left';
  ctx.font = '800 22px "Montserrat", sans-serif';
  ctx.fillText('SIGNATURE DISHES', 64, 224);
  ctx.textAlign = 'right';
  ctx.fillText('PRICE (RM)', W - 64, 224);

  ctx.strokeStyle = isBhc ? 'rgba(250, 204, 21, 0.35)' : 'rgba(139, 94, 52, 0.35)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(64, 240);
  ctx.lineTo(W - 64, 240);
  ctx.stroke();

  const items = isBhc
    ? [
        ['Bburinkle Crispy Chicken', 'Signature cheese & herb seasoning', 'RM 36.90'],
        ['Macho King Wings', 'Aged soy & honey glaze', 'RM 35.90'],
        ['Gold King Crispy', 'Sweet garlic & golden soy crunch', 'RM 34.90'],
        ['Red King Hot & Spicy', 'Chili pepper & habanero kick', 'RM 35.90'],
        ['Creamy Cheese Balls (5 pcs)', 'Crispy golden mochi cheese', 'RM 16.90'],
        ['Sotteok Sotteok Skewer', 'Rice cake & sausage sweet glaze', 'RM 14.90']
      ]
    : isFoodDist
      ? [
          ['Nasi Lemak Royale Platter', 'Spiced ayam berempah & sambal', 'RM 18.90'],
          ['Teppanyaki Norwegian Salmon', 'Garlic butter rice & miso soup', 'RM 24.90'],
          ['Artisan Dim Sum Basket', 'Har gow, siew mai & chili oil', 'RM 16.50'],
          ['Seoul Beef Bulgogi Bibimbap', 'Hot stone bowl & kimchi', 'RM 19.90'],
          ['Penang Char Kuey Teow', 'Wok hei tiger prawns & cockles', 'RM 17.50'],
          ['Hainanese Roast Chicken', 'Fragrant rice & ginger scallion', 'RM 15.90']
        ]
      : [
          ['Chef Signature Platter', 'House-prepared seasonal specialty', 'RM 28.90'],
          ['Slow-Braised House Entrée', 'Artisan herbs & roasted jus', 'RM 32.90'],
          ['Crispy Golden Appetizer', 'Served with house dipping sauce', 'RM 16.90'],
          ['Wok-Seared Noodle Bowl', 'Fresh market greens & aromatic oil', 'RM 21.90'],
          ['Artisan Craft Beverage', 'Handcrafted chilled refresher', 'RM 12.90'],
          ['Signature Dessert Pairing', 'Warm house-baked sweet finish', 'RM 15.90']
        ];

  const startY = 294;
  const rowStep = 74;
  items.forEach(([title, desc, price], idx) => {
    const ry = startY + idx * rowStep;
    if (idx % 2 === 1) {
      ctx.fillStyle = isBhc ? 'rgba(255,255,255,0.04)' : 'rgba(139, 94, 52, 0.06)';
      ctx.fillRect(54, ry - 36, W - 108, 64);
    }
    ctx.fillStyle = isBhc ? '#f8fafc' : '#181e29';
    ctx.textAlign = 'left';
    fillAutoFitText(ctx, title, 68, ry - 4, 620, 28, '700', '"Montserrat", sans-serif', 0);

    ctx.fillStyle = isBhc ? '#94a3b8' : '#57534e';
    fillAutoFitText(ctx, desc, 68, ry + 20, 620, 17, '500', '"Montserrat", sans-serif', 0);

    ctx.fillStyle = isBhc ? '#facc15' : '#9a3412';
    ctx.textAlign = 'right';
    fillAutoFitText(ctx, price, W - 68, ry + 4, 210, 28, '800', '"Jost", sans-serif', 1);
  });

  const tex = finalizeTexture(c, { srgb: true, tag: 'menu-stand' });
  if (cache) menuStandCache.set(key, tex);
  return tex;
}

/**
 * Vertical-Grain Honey Oak Timber PBR Maps (MODU Korean Hanok vertical posts — ZERO horizontal brick stripes!)
 */
let cachedVertOak = null;
export function createVerticalOakMaps(repeatX = 1, repeatY = 2) {
  if (cachedVertOak) return cachedVertOak;
  const s = 512;
  const planks = 6;
  const step = s / planks;
  const cA = document.createElement('canvas');
  cA.width = cA.height = s;
  const ctxA = cA.getContext('2d', { willReadFrequently: true });
  const cN = document.createElement('canvas');
  cN.width = cN.height = s;
  const ctxN = cN.getContext('2d', { willReadFrequently: true });
  ctxN.fillStyle = 'rgb(128,128,255)';
  ctxN.fillRect(0, 0, s, s);
  for (let i = 0; i < planks; i++) {
    const x0 = i * step;
    const sh = 0.90 + hash2(i, 7.3) * 0.18;
    ctxA.fillStyle = `rgb(${Math.floor(204 * sh)},${Math.floor(164 * sh)},${Math.floor(118 * sh)})`;
    ctxA.fillRect(x0, 0, step - 2, s);
    for (let g = 0; g < 16; g++) {
      ctxA.fillStyle = g % 2 === 0 ? 'rgba(110,72,34,0.11)' : 'rgba(255,236,204,0.10)';
      ctxA.fillRect(x0 + g * (step / 16), 0, 2, s);
    }
    ctxA.fillStyle = '#7c5834';
    ctxA.fillRect(x0 + step - 2, 0, 2, s);
    ctxN.fillStyle = 'rgb(92,128,238)';
    ctxN.fillRect(x0, 0, 2, s);
  }
  cachedVertOak = {
    map: finalizeTexture(cA, { srgb: true, repeatX, repeatY }),
    normalMap: finalizeTexture(cN, { srgb: false, repeatX, repeatY })
  };
  return cachedVertOak;
}

/**
 * Warm Light-Oak Wood Plank Floor & Hanok Timber PBR Maps (Adidas Floor & MODU Samgyetang!)
 */
let cachedOakPlanks = null;
export function createOakPlankMaps(repeatX = 3, repeatY = 2) {
  if (cachedOakPlanks) return cachedOakPlanks;
  const s = 512;
  const planks = 8;
  const step = s / planks;
  const cA = document.createElement('canvas');
  cA.width = cA.height = s;
  const ctxA = cA.getContext('2d', { willReadFrequently: true });
  const cN = document.createElement('canvas');
  cN.width = cN.height = s;
  const ctxN = cN.getContext('2d', { willReadFrequently: true });
  ctxN.fillStyle = 'rgb(128,128,255)';
  ctxN.fillRect(0, 0, s, s);

  for (let i = 0; i < planks; i++) {
    const y0 = i * step;
    const sh = 0.88 + hash2(i, 3.1) * 0.22;
    ctxA.fillStyle = `rgb(${Math.floor(212 * sh)},${Math.floor(176 * sh)},${Math.floor(132 * sh)})`;
    ctxA.fillRect(0, y0, s, step - 3);
    for (let g = 0; g < 18; g++) {
      ctxA.fillStyle = g % 2 === 0 ? 'rgba(110,72,36,0.12)' : 'rgba(255,236,204,0.12)';
      ctxA.fillRect(0, y0 + g * (step / 18), s, 2);
    }
    ctxA.fillStyle = '#6c4d2e';
    ctxA.fillRect(0, y0 + step - 3, s, 3);
    ctxN.fillStyle = 'rgb(128,90,235)';
    ctxN.fillRect(0, y0, s, 3);
  }
  cachedOakPlanks = {
    map: finalizeTexture(cA, { srgb: true, repeatX, repeatY }),
    normalMap: finalizeTexture(cN, { srgb: false, repeatX, repeatY })
  };
  return cachedOakPlanks;
}

/**
 * Gridded Warm Amber Translucent Glass-Block Transom Maps for Coach (G309) (Kills flat safety-orange plastic box!)
 */
let cachedAmberGlassBlocks = null;
export function createAmberGlassBlockMaps() {
  if (cachedAmberGlassBlocks) return cachedAmberGlassBlocks;
  const w = 512;
  const h = 128;
  const cA = document.createElement('canvas');
  cA.width = w;
  cA.height = h;
  const ctx = cA.getContext('2d', { willReadFrequently: true });
  ctx.fillStyle = '#3b2616';
  ctx.fillRect(0, 0, w, h);
  const cols = 16;
  const rows = 3;
  const cw = w / cols;
  const ch = h / rows;
  for (let gx = 0; gx < cols; gx++) {
    for (let gy = 0; gy < rows; gy++) {
      const x0 = gx * cw;
      const y0 = gy * ch;
      const rg = ctx.createRadialGradient(x0 + cw * 0.5, y0 + ch * 0.5, 2, x0 + cw * 0.5, y0 + ch * 0.5, cw * 0.65);
      rg.addColorStop(0, '#f8d288');
      rg.addColorStop(0.55, '#c9883a');
      rg.addColorStop(1, '#7a491c');
      ctx.fillStyle = rg;
      ctx.fillRect(x0 + 2, y0 + 2, cw - 4, ch - 4);
      ctx.strokeStyle = 'rgba(255, 240, 200, 0.45)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x0 + 3, y0 + 3, cw - 6, ch - 6);
    }
  }
  cachedAmberGlassBlocks = finalizeTexture(cA, { srgb: true, repeatX: 2, repeatY: 1 });
  return cachedAmberGlassBlocks;
}

/**
 * Warm Porous Beige-Champagne Travertine Limestone PBR Maps (Zara piers/tables, Parkson piers, 3F Rainforest Canopy Overlook parapet!)
 */
const travertineCache = new Map();
let cachedTravertineSources = null;
export function createTravertineStoneMaps(repeatX = 2, repeatY = 2) {
  const cacheKey = `${repeatX}:${repeatY}`;
  if (travertineCache.has(cacheKey)) return travertineCache.get(cacheKey);

  if (!cachedTravertineSources) {
    // Lean 512x512 shared THREE.Source triplet across all repeat scales (saves 75% VRAM + 0 duplicate uploads!)
    const s = 512;
    const rows = 4;
    const cols = 2;
    const rowH = s / rows;
    const colW = s / cols;

    const cA = document.createElement('canvas');
    cA.width = cA.height = s;
    const ctxA = cA.getContext('2d', { willReadFrequently: true });

    const cN = document.createElement('canvas');
    cN.width = cN.height = s;
    const ctxN = cN.getContext('2d', { willReadFrequently: true });

    const cR = document.createElement('canvas');
    cR.width = cR.height = s;
    const ctxR = cR.getContext('2d', { willReadFrequently: true });

    // Base warm champagne travertine
    ctxA.fillStyle = '#d6c7b0';
    ctxA.fillRect(0, 0, s, s);
    ctxN.fillStyle = 'rgb(128,128,255)';
    ctxN.fillRect(0, 0, s, s);
    ctxR.fillStyle = 'rgb(148,148,148)';
    ctxR.fillRect(0, 0, s, s);

    // Subtle ashlar stone block tonal variations
    for (let r = 0; r < rows; r++) {
      const y0 = r * rowH;
      const xOffset = (r % 2) * (colW * 0.5);
      for (let c = -1; c <= cols; c++) {
        const x0 = c * colW + xOffset;
        const v = hash2(r * 7 + c, 13.7);
        const tone = 208 + Math.floor((v - 0.5) * 14);
        ctxA.fillStyle = `rgb(${tone + 10},${tone - 4},${tone - 24})`;
        ctxA.fillRect(x0 + 1, y0 + 1, colW - 2, rowH - 2);

        const rv = 140 + Math.floor((hash2(c + 5, r + 9) - 0.5) * 22);
        ctxR.fillStyle = `rgb(${rv},${rv},${rv})`;
        ctxR.fillRect(x0 + 1, y0 + 1, colW - 2, rowH - 2);
      }
    }

    // Realistic horizontal mineral vein strata bands (calcite & warm ochre layers)
    for (let i = 0; i < 64; i++) {
      const yBase = hash2(i, 2.9) * s;
      const bandH = 2 + hash2(i, 7.1) * 7;
      const isLight = i % 3 === 0;
      const alpha = 0.08 + hash2(i, 4.3) * 0.14;
      ctxA.fillStyle = isLight
        ? `rgba(246, 239, 224, ${alpha.toFixed(3)})`
        : i % 2 === 0
          ? `rgba(174, 149, 114, ${alpha.toFixed(3)})`
          : `rgba(138, 116, 86, ${(alpha * 0.85).toFixed(3)})`;

      ctxA.beginPath();
      ctxA.moveTo(0, yBase);
      for (let x = 0; x <= s; x += 32) {
        const wave = Math.sin((x / s) * Math.PI * 2 + i * 1.4) * 2.0;
        ctxA.lineTo(x, yBase + wave);
      }
      for (let x = s; x >= 0; x -= 32) {
        const wave = Math.sin((x / s) * Math.PI * 2 + i * 1.4 + 0.5) * 2.0;
        ctxA.lineTo(x, yBase + bandH + wave);
      }
      ctxA.closePath();
      ctxA.fill();

      ctxR.fillStyle = isLight ? 'rgba(112,112,112,0.34)' : 'rgba(168,168,168,0.28)';
      ctxR.fillRect(0, yBase, s, bandH * 0.7);
      ctxN.fillStyle = i % 2 === 0 ? 'rgba(128,136,252,0.28)' : 'rgba(128,120,252,0.28)';
      ctxN.fillRect(0, yBase, s, bandH * 0.5);
    }

    // Characteristic porous travertine elongated horizontal vugs / micro-pits
    for (let p = 0; p < 260; p++) {
      const px = hash2(p, 1.7) * s;
      const py = hash2(p, 8.3) * s;
      const pw = 2 + hash2(p, 5.5) * 8;
      const ph = 1.0 + hash2(p, 9.1) * 1.6;
      const pitAlpha = 0.14 + hash2(p, 3.3) * 0.22;
      ctxA.fillStyle = `rgba(104, 84, 60, ${pitAlpha.toFixed(3)})`;
      ctxA.fillRect(px, py, pw, ph);

      ctxR.fillStyle = 'rgb(208,208,208)';
      ctxR.fillRect(px, py, pw, ph);

      ctxN.fillStyle = 'rgb(128,98,240)';
      ctxN.fillRect(px, py, pw, Math.max(1, ph * 0.5));
      ctxN.fillStyle = 'rgb(128,158,240)';
      ctxN.fillRect(px, py + ph * 0.5, pw, Math.max(1, ph * 0.5));
    }

    // Subtle staggered ashlar joint seams
    ctxA.strokeStyle = '#9c8b74';
    ctxA.lineWidth = 2;
    ctxR.strokeStyle = 'rgb(218,218,218)';
    ctxR.lineWidth = 2.5;

    for (let r = 0; r < rows; r++) {
      const y0 = r * rowH;
      ctxA.beginPath();
      ctxA.moveTo(0, y0);
      ctxA.lineTo(s, y0);
      ctxA.stroke();

      ctxR.beginPath();
      ctxR.moveTo(0, y0);
      ctxR.lineTo(s, y0);
      ctxR.stroke();

      ctxN.fillStyle = 'rgb(128,96,242)';
      ctxN.fillRect(0, y0, s, 1.5);
      ctxN.fillStyle = 'rgb(128,160,242)';
      ctxN.fillRect(0, y0 + 1.5, s, 1.5);

      const xOffset = (r % 2) * (colW * 0.5);
      for (let c = 0; c <= cols; c++) {
        const vx = ((c * colW + xOffset) % s + s) % s;
        ctxA.beginPath();
        ctxA.moveTo(vx, y0);
        ctxA.lineTo(vx, y0 + rowH);
        ctxA.stroke();

        ctxR.beginPath();
        ctxR.moveTo(vx, y0);
        ctxR.lineTo(vx, y0 + rowH);
        ctxR.stroke();

        ctxN.fillStyle = 'rgb(96,128,242)';
        ctxN.fillRect(vx, y0, 1.5, rowH);
        ctxN.fillStyle = 'rgb(160,128,242)';
        ctxN.fillRect(vx + 1.5, y0, 1.5, rowH);
      }
    }

    cachedTravertineSources = {
      map: createTexSource(cA),
      normalMap: createTexSource(cN),
      roughnessMap: createTexSource(cR)
    };
  }

  const out = {
    map: createSourceTextureView(cachedTravertineSources.map, { srgb: true, repeatX, repeatY }),
    normalMap: createSourceTextureView(cachedTravertineSources.normalMap, { srgb: false, repeatX, repeatY }),
    roughnessMap: createSourceTextureView(cachedTravertineSources.roughnessMap, { srgb: false, repeatX, repeatY })
  };
  travertineCache.set(cacheKey, out);
  return out;
}

/**
 * High-Frequency Architectural Ribbed Commercial Carpet PBR Maps (Game On Sports Hub electric-orange entrance tunnel!)
 * Shares ONE normalMap Source and ONE roughnessMap Source across all carpet colors!
 */
const ribbedCarpetCache = new Map();
let cachedRibbedCarpetNR = null;
export function createRibbedCarpetMaps(hex = '#ea580c', repeatX = 6, repeatY = 6) {
  const cacheKey = `${hex}:${repeatX}:${repeatY}`;
  if (ribbedCarpetCache.has(cacheKey)) return ribbedCarpetCache.get(cacheKey);

  const cleanHex = typeof hex === 'string' && hex.startsWith('#') && hex.length === 7 ? hex.slice(1) : 'ea580c';
  const baseR = parseInt(cleanHex.slice(0, 2), 16);
  const baseG = parseInt(cleanHex.slice(2, 4), 16);
  const baseB = parseInt(cleanHex.slice(4, 6), 16);

  const s = 512;
  const ribPitch = 8; // 64 high-frequency architectural ribs across 512px

  const cA = document.createElement('canvas');
  cA.width = cA.height = s;
  const ctxA = cA.getContext('2d', { willReadFrequently: true });

  for (let x = 0; x < s; x += ribPitch) {
    ctxA.fillStyle = `rgb(${Math.min(255, Math.floor(baseR * 1.04))},${Math.min(255, Math.floor(baseG * 1.04))},${Math.min(255, Math.floor(baseB * 1.04))})`;
    ctxA.fillRect(x, 0, 2, s);
    ctxA.fillStyle = `rgb(${Math.min(255, Math.floor(baseR * 1.12))},${Math.min(255, Math.floor(baseG * 1.12))},${Math.min(255, Math.floor(baseB * 1.12))})`;
    ctxA.fillRect(x + 2, 0, 2, s);
    ctxA.fillStyle = `rgb(${Math.floor(baseR * 0.94)},${Math.floor(baseG * 0.94)},${Math.floor(baseB * 0.94)})`;
    ctxA.fillRect(x + 4, 0, 2, s);
    ctxA.fillStyle = `rgb(${Math.floor(baseR * 0.72)},${Math.floor(baseG * 0.72)},${Math.floor(baseB * 0.72)})`;
    ctxA.fillRect(x + 6, 0, 2, s);
  }
  for (let x = 0; x < s; x += 4) {
    for (let y = 0; y < s; y += 4) {
      const h = hash2(x * 0.73, y * 1.19);
      ctxA.fillStyle = h > 0.5 ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.11)';
      ctxA.fillRect(x, y, 2, 2);
    }
  }

  if (!cachedRibbedCarpetNR) {
    const cN = document.createElement('canvas');
    cN.width = cN.height = s;
    const ctxN = cN.getContext('2d', { willReadFrequently: true });
    const cR = document.createElement('canvas');
    cR.width = cR.height = s;
    const ctxR = cR.getContext('2d', { willReadFrequently: true });
    for (let x = 0; x < s; x += ribPitch) {
      ctxN.fillStyle = 'rgb(84,128,240)';
      ctxN.fillRect(x, 0, 2, s);
      ctxN.fillStyle = 'rgb(128,128,255)';
      ctxN.fillRect(x + 2, 0, 2, s);
      ctxN.fillStyle = 'rgb(172,128,240)';
      ctxN.fillRect(x + 4, 0, 2, s);
      ctxN.fillStyle = 'rgb(128,128,225)';
      ctxN.fillRect(x + 6, 0, 2, s);

      ctxR.fillStyle = 'rgb(220,220,220)';
      ctxR.fillRect(x, 0, 6, s);
      ctxR.fillStyle = 'rgb(245,245,245)';
      ctxR.fillRect(x + 6, 0, 2, s);
    }
    for (let x = 0; x < s; x += 4) {
      for (let y = 0; y < s; y += 4) {
        const h = hash2(x * 0.73, y * 1.19);
        const ny = 118 + Math.floor(h * 20);
        ctxN.fillStyle = `rgba(128,${ny},246,0.35)`;
        ctxN.fillRect(x, y, 3, 2);
        const rv = 216 + Math.floor(h * 26);
        ctxR.fillStyle = `rgba(${rv},${rv},${rv},0.55)`;
        ctxR.fillRect(x, y, 3, 3);
      }
    }
    cachedRibbedCarpetNR = {
      normalMap: createTexSource(cN),
      roughnessMap: createTexSource(cR)
    };
  }

  const out = {
    map: finalizeTexture(cA, { srgb: true, repeatX, repeatY }),
    normalMap: createSourceTextureView(cachedRibbedCarpetNR.normalMap, { srgb: false, repeatX, repeatY }),
    roughnessMap: createSourceTextureView(cachedRibbedCarpetNR.roughnessMap, { srgb: false, repeatX, repeatY })
  };
  ribbedCarpetCache.set(cacheKey, out);
  return out;
}

// ============================================================================
// PHOTO-MATCHED 1 UTAMA BESPOKE BRAND MEDALLION, BACKWALL & BOOTH LOGOS (ROUND-13)
// ============================================================================

let cachedSushiZanmaiLogoTex = null;
export function createSushiZanmaiLogoTexture() {
  if (cachedSushiZanmaiLogoTex) return cachedSushiZanmaiLogoTex;
  const w = 1024;
  const h = 640;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.clearRect(0, 0, w, h);

  // EXACT Photo-Match to real 1 Utama SK9A Sushi Zanmai (2_SK9A_SUSHI_ZANMAI.jpg):
  // Thick organic matcha-sage dry-brush donut ring (#84a942) with COMPLETELY OPEN transparent center so wooden dowels show through!
  ctx.save();
  ctx.translate(410, 320);
  for (let pass = 0; pass < 6; pass++) {
    ctx.strokeStyle = pass < 2 ? '#7ea33b' : pass < 4 ? '#8eb448' : '#6f9430';
    ctx.lineWidth = 86 - pass * 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(pass * 3 - 6, pass * 2 - 4, 186 - pass * 3, -Math.PI * 0.42 + pass * 0.05, Math.PI * 1.46 - pass * 0.04);
    ctx.stroke();
  }
  ctx.restore();

  // Vertical bold Japanese calligraphy 寿司三昧 running down the LEFT rim with radiant warm backlit white halo glow!
  const kanji = ['寿', '司', '三', '昧'];
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 108px "Noto Serif JP", "Yu Mincho", serif';
  kanji.forEach((ch, i) => {
    const ky = 128 + i * 124;
    ctx.save();
    ctx.shadowColor = '#fffde7';
    ctx.shadowBlur = 24;
    ctx.strokeStyle = '#fffde7';
    ctx.lineWidth = 14;
    ctx.strokeText(ch, 212, ky);
    ctx.fillStyle = '#0e0e0e';
    ctx.fillText(ch, 212, ky);
    ctx.restore();
  });

  // Horizontal bold brush-script "Sushi Zanmai" spanning across center-right with radiant warm backlit halo (unclipped full 'i'!)
  ctx.save();
  ctx.textAlign = 'left';
  ctx.font = 'italic 900 88px "Georgia", "Times New Roman", serif';
  ctx.shadowColor = '#fffde7';
  ctx.shadowBlur = 22;
  ctx.strokeStyle = '#fffde7';
  ctx.lineWidth = 13;
  ctx.strokeText('Sushi Zanmai', 282, 314, 650);
  ctx.fillStyle = '#0d0d0d';
  ctx.fillText('Sushi Zanmai', 282, 314, 650);
  ctx.restore();

  // Authentic crimson-red rectangular スシ stamp nestled at bottom-center of the green brush ring!
  ctx.save();
  ctx.translate(476, 480);
  ctx.rotate(0.06);
  ctx.fillStyle = '#b91c1c';
  ctx.fillRect(-78, -42, 156, 84);
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 52px "Noto Serif JP", sans-serif';
  ctx.fillText('スシ', 0, 2);
  ctx.restore();

  cachedSushiZanmaiLogoTex = packIntoSignAtlas(c);
  return cachedSushiZanmaiLogoTex;
}

let cachedMrDiyPillarTex = null;
export function createMrDiyPillarTexture() {
  if (cachedMrDiyPillarTex) return cachedMrDiyPillarTex;
  const w = 512;
  const h = 1024;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  // Photo-matched warm burnt-orange textured pillar from 2_S319_MR_D_I_Y_.jpg
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, '#dd6118');
  g.addColorStop(0.5, '#ea6a1e');
  g.addColorStop(1, '#c85012');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  // Subtle horizontal wood-plaster architectural seams
  ctx.fillStyle = 'rgba(0,0,0,0.06)';
  for (let y = 0; y < h; y += 36) ctx.fillRect(0, y, w, 2);
  // Crisp signature white painted "Always Low prices" typography directly on the orange column!
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'left';
  ctx.font = '600 54px "Plus Jakarta Sans", "Jost", sans-serif';
  ctx.fillText('Always', 52, 236);
  ctx.font = '800 132px "Plus Jakarta Sans", "Jost", sans-serif';
  ctx.fillText('Low', 112, 360);
  ctx.font = '600 54px "Plus Jakarta Sans", "Jost", sans-serif';
  ctx.fillText('prices', 246, 434);
  cachedMrDiyPillarTex = packIntoSignAtlas(c);
  return cachedMrDiyPillarTex;
}

let cachedMrDiyHammerTex = null;
export function createMrDiyHammerBadgeTexture() {
  if (cachedMrDiyHammerTex) return cachedMrDiyHammerTex;
  const s = 512;
  const c = document.createElement('canvas');
  c.width = c.height = s;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.clearRect(0, 0, s, s);

  // Circular bright yellow MR. D.I.Y. medallion badge
  ctx.fillStyle = '#facc15';
  ctx.beginPath();
  ctx.arc(256, 256, 242, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 10;
  ctx.stroke();

  // Cartoon smiling yellow-and-red hammer mascot centered above MR.D.I.Y.
  ctx.save();
  ctx.translate(256, 200);
  // Hammer handle
  ctx.fillStyle = '#b45309';
  drawRoundRectPath(ctx, -20, 0, 40, 128, 14);
  ctx.fill();
  // Hammer steel/red head
  ctx.fillStyle = '#dc2626';
  drawRoundRectPath(ctx, -98, -74, 196, 86, 22);
  ctx.fill();
  ctx.strokeStyle = '#18181b';
  ctx.lineWidth = 8;
  ctx.stroke();
  // Friendly cartoon eyes & smile
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(-32, -34, 18, 0, Math.PI * 2);
  ctx.arc(32, -34, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#111827';
  ctx.beginPath();
  ctx.arc(-28, -32, 9, 0, Math.PI * 2);
  ctx.arc(28, -32, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(0, -16, 26, 0.2, Math.PI - 0.2);
  ctx.stroke();
  ctx.restore();

  // Bold red MR.D.I.Y. wordmark inside bottom half of badge
  ctx.textAlign = 'center';
  ctx.font = '900 72px "Montserrat", "Jost", sans-serif';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 10;
  ctx.strokeText('MR.D.I.Y.', 256, 396);
  ctx.fillStyle = '#dc2626';
  ctx.fillText('MR.D.I.Y.', 256, 396);

  cachedMrDiyHammerTex = packIntoSignAtlas(c);
  return cachedMrDiyHammerTex;
}

let cachedMrDiyChalkTex = null;
export function createMrDiyChalkboardTexture() {
  if (cachedMrDiyChalkTex) return cachedMrDiyChalkTex;
  const w = 512;
  const h = 768;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.fillStyle = '#1d2026';
  ctx.fillRect(0, 0, w, h);

  // Subtle chalk smudge grain
  for (let i = 0; i < 320; i++) {
    ctx.fillStyle = 'rgba(255,255,255,0.03)';
    ctx.fillRect(hash2(i, 3.1) * w, hash2(i, 8.7) * h, 26, 10);
  }
  ctx.strokeStyle = 'rgba(248, 250, 252, 0.72)';
  ctx.fillStyle = 'rgba(248, 250, 252, 0.78)';
  ctx.lineWidth = 3.5;

  // Hand-drawn white chalk DIY tool line-art motifs (wrench, lightbulb, hammer, tape, gear, scissors)
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 3; col++) {
      const cx = 86 + col * 170;
      const cy = 96 + row * 136;
      const kind = (row * 3 + col) % 4;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(((row + col) % 3 - 1) * 0.35);
      if (kind === 0) {
        // Chalk wrench
        ctx.strokeRect(-10, -34, 20, 68);
        ctx.beginPath();
        ctx.arc(0, -40, 20, 0.4, Math.PI * 2 - 0.4);
        ctx.stroke();
      } else if (kind === 1) {
        // Chalk lightbulb
        ctx.beginPath();
        ctx.arc(0, -10, 24, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeRect(-10, 14, 20, 16);
      } else if (kind === 2) {
        // Chalk hammer
        ctx.strokeRect(-8, -8, 16, 46);
        ctx.strokeRect(-32, -32, 64, 24);
      } else {
        // Chalk gear
        ctx.beginPath();
        ctx.arc(0, 0, 26, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, 11, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }
  }
  ctx.textAlign = 'center';
  ctx.fillStyle = '#facc15';
  ctx.font = '800 32px "Jost", sans-serif';
  ctx.fillText('ALWAYS LOW PRICES', w * 0.5, h - 42);

  cachedMrDiyChalkTex = packIntoSignAtlas(c);
  return cachedMrDiyChalkTex;
}

let cachedIppudoDividerTex = null;
export function createIppudoDividerTexture() {
  if (cachedIppudoDividerTex) return cachedIppudoDividerTex;
  const w = 1024;
  const h = 256;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.fillStyle = '#585c62';
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 450; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.06)';
    ctx.fillRect(hash2(i, 1.7) * w, hash2(i, 5.3) * h, 18, 6);
  }
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f8fafc';
  ctx.font = '700 44px "Jost", sans-serif';
  ctx.fillText('SMILE   •   ARIGATOU   •   一風堂', w * 0.5, 118);
  ctx.fillStyle = '#e2e8f0';
  ctx.font = '500 22px "Jost", sans-serif';
  ctx.fillText('HAKATA TONKOTSU RAMEN  •  ESTABLISHED 1985', w * 0.5, 174);
  cachedIppudoDividerTex = packIntoSignAtlas(c);
  return cachedIppudoDividerTex;
}

let cachedBhcBackwallTex = null;
export function createBhcBackwallSignTexture() {
  if (cachedBhcBackwallTex) return cachedBhcBackwallTex;
  const w = 1024;
  const h = 512;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  // Raw textured grey Venetian plaster back wall
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#6a6e73');
  bg.addColorStop(0.5, '#7c8086');
  bg.addColorStop(1, '#5e6268');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 420; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.05)';
    ctx.fillRect(hash2(i, 2.1) * w, hash2(i, 7.9) * h, 42, 16);
  }
  ctx.textAlign = 'center';
  ctx.fillStyle = '#facc15';
  ctx.font = '900 132px "Montserrat", "Jost", sans-serif';
  ctx.fillText('bhc', w * 0.35, 250);
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 92px "Jost", sans-serif';
  ctx.fillText('CHICKEN', w * 0.67, 246);
  ctx.fillStyle = '#fde68a';
  ctx.font = '700 32px "Jost", sans-serif';
  ctx.fillText('TASTE THE ORIGINAL KOREAN FLAVOUR', w * 0.5, 336);
  cachedBhcBackwallTex = packIntoSignAtlas(c);
  return cachedBhcBackwallTex;
}

let cachedZusPastryMedallionTex = null;
export function createZusPastryMedallionTexture() {
  if (cachedZusPastryMedallionTex) return cachedZusPastryMedallionTex;
  const s = 512;
  const c = document.createElement('canvas');
  c.width = c.height = s;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.clearRect(0, 0, s, s);
  ctx.fillStyle = '#0f2e78';
  ctx.beginPath();
  ctx.arc(256, 256, 242, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 10;
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 84px "Cormorant Garamond", serif';
  ctx.fillText('coffee', 256, 218);
  ctx.font = '700 30px "Jost", sans-serif';
  ctx.fillText('MEETS PASTRY', 256, 274);
  ctx.fillStyle = '#93c5fd';
  ctx.font = '800 54px "Jost", sans-serif';
  ctx.fillText('BY ZUS', 256, 348);
  cachedZusPastryMedallionTex = packIntoSignAtlas(c);
  return cachedZusPastryMedallionTex;
}

let cachedStarbucksSirenTex = null;
export function createStarbucksSirenTexture() {
  if (cachedStarbucksSirenTex) return cachedStarbucksSirenTex;
  const s = 512;
  const c = document.createElement('canvas');
  c.width = c.height = s;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.clearRect(0, 0, s, s);
  ctx.fillStyle = '#00704a';
  ctx.beginPath();
  ctx.arc(256, 256, 242, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.arc(256, 256, 224, 0, Math.PI * 2);
  ctx.stroke();
  // Stylized iconic white Siren crown, flowing twin hair waves & central star
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(256, 226, 46, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(192, 168);
  ctx.lineTo(222, 126);
  ctx.lineTo(256, 152);
  ctx.lineTo(290, 126);
  ctx.lineTo(320, 168);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 16;
  for (const side of [-1, 1]) {
    for (let w = 0; w < 3; w++) {
      ctx.beginPath();
      ctx.arc(256 + side * (86 + w * 26), 278, 56 + w * 14, side > 0 ? Math.PI * 0.65 : -Math.PI * 0.35, side > 0 ? Math.PI * 1.45 : Math.PI * 0.45);
      ctx.stroke();
    }
  }
  ctx.fillStyle = '#00704a';
  ctx.beginPath();
  ctx.arc(256, 232, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 42px "Jost", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('★', 256, 150);
  cachedStarbucksSirenTex = packIntoSignAtlas(c);
  return cachedStarbucksSirenTex;
}

let cachedComeTrueWallTex = null;
export function createComeTrueWallLogoTexture() {
  if (cachedComeTrueWallTex) return cachedComeTrueWallTex;
  const w = 512;
  const h = 512;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.fillStyle = '#c8ccd0';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#2e3338';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(256, 195, 76, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(256, 195, 50, 0.3, Math.PI * 1.85);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(256, 195, 24, 0, Math.PI * 2);
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#25292e';
  ctx.font = '700 44px "Jost", sans-serif';
  ctx.fillText('Come True CAFE', 256, 344);
  ctx.font = '700 34px "Noto Serif JP", serif';
  ctx.fillText('成 真 咖 啡', 256, 398);
  cachedComeTrueWallTex = packIntoSignAtlas(c);
  return cachedComeTrueWallTex;
}

let cachedRollerWaNeonTex = null;
export function createRollerWaNeonSignTexture() {
  if (cachedRollerWaNeonTex) return cachedRollerWaNeonTex;
  const w = 1024;
  const h = 384;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.fillStyle = '#111d4a';
  ctx.fillRect(0, 0, w, h);
  ctx.textAlign = 'center';
  ctx.shadowColor = '#93c5fd';
  ctx.shadowBlur = 24;
  ctx.fillStyle = '#ffffff';
  ctx.font = 'italic 700 156px "Playfair Display", "Cormorant Garamond", serif';
  ctx.fillText('RollerWa', w * 0.5, 236);
  ctx.shadowBlur = 0;
  cachedRollerWaNeonTex = packIntoSignAtlas(c);
  return cachedRollerWaNeonTex;
}

let cachedRollerWaSkateTex = null;
export function createRollerWaSkateIconTexture() {
  if (cachedRollerWaSkateTex) return cachedRollerWaSkateTex;
  const s = 512;
  const c = document.createElement('canvas');
  c.width = c.height = s;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.fillStyle = '#3b3532';
  ctx.fillRect(0, 0, s, s);
  ctx.strokeStyle = '#ffffff';
  ctx.shadowColor = '#f472b6';
  ctx.shadowBlur = 22;
  ctx.lineWidth = 12;
  ctx.lineJoin = 'round';
  // Glowing white neon quad roller-skate outline
  ctx.beginPath();
  ctx.moveTo(156, 118);
  ctx.lineTo(256, 118);
  ctx.lineTo(268, 224);
  ctx.quadraticCurveTo(356, 232, 376, 294);
  ctx.lineTo(376, 326);
  ctx.lineTo(136, 326);
  ctx.lineTo(156, 118);
  ctx.closePath();
  ctx.stroke();
  // 4 neon quad skate wheels
  for (const wx of [174, 232, 298, 352]) {
    ctx.beginPath();
    ctx.arc(wx, 368, 26, 0, Math.PI * 2);
    ctx.stroke();
  }
  cachedRollerWaSkateTex = packIntoSignAtlas(c);
  return cachedRollerWaSkateTex;
}

let cachedPjpacMonogramTex = null;
export function createPjpacMonogramTexture() {
  if (cachedPjpacMonogramTex) return cachedPjpacMonogramTex;
  const s = 512;
  const c = document.createElement('canvas');
  c.width = c.height = s;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, s, s);
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 22;
  ctx.strokeRect(20, 20, s - 40, s - 40);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f59e0b';
  ctx.font = '900 132px "Jost", sans-serif';
  ctx.fillText('PJ', 256, 224);
  ctx.fillStyle = '#18181b';
  ctx.font = '900 124px "Jost", sans-serif';
  ctx.fillText('PAC', 256, 358);
  ctx.fillStyle = '#64748b';
  ctx.font = '700 26px "Jost", sans-serif';
  ctx.fillText('PERFORMING ARTS CENTRE', 256, 434);
  cachedPjpacMonogramTex = packIntoSignAtlas(c);
  return cachedPjpacMonogramTex;
}

let cachedWindlabBackwallTex = null;
export function createWindlabBackwallSignTexture() {
  if (cachedWindlabBackwallTex) return cachedWindlabBackwallTex;
  const w = 1024;
  const h = 512;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.fillStyle = '#0c0e13';
  ctx.fillRect(0, 0, w, h);
  // Glowing orange turbofan emblem + crisp white WINDLAB INDOOR SKYDIVING
  ctx.strokeStyle = '#f97316';
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.arc(210, 232, 74, 0, Math.PI * 2);
  ctx.stroke();
  for (let b = 0; b < 6; b++) {
    const a = (b / 6) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(210, 232);
    ctx.lineTo(210 + Math.cos(a) * 64, 232 + Math.sin(a) * 64);
    ctx.stroke();
  }
  ctx.textAlign = 'left';
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 108px "Jost", sans-serif';
  ctx.fillText('WINDLAB', 324, 248);
  ctx.fillStyle = '#fb923c';
  ctx.font = '700 36px "Jost", sans-serif';
  ctx.fillText('INDOOR SKYDIVING  •  1 UTAMA E', 328, 316);
  cachedWindlabBackwallTex = packIntoSignAtlas(c);
  return cachedWindlabBackwallTex;
}

let cachedPhotoismStripTex = null;
export function createPhotoismStripTexture() {
  if (cachedPhotoismStripTex) return cachedPhotoismStripTex;
  const w = 512;
  const h = 512;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.fillStyle = '#18181b';
  ctx.fillRect(0, 0, w, h);
  const stripCols = ['#f472b6', '#38bdf8', '#facc15', '#a78bfa'];
  for (let st = 0; st < 4; st++) {
    const sx = 24 + st * 120;
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(sx, 24, 102, 464);
    for (let fr = 0; fr < 4; fr++) {
      ctx.fillStyle = stripCols[(st + fr) % stripCols.length];
      ctx.fillRect(sx + 8, 36 + fr * 98, 86, 86);
      // Tiny smiling portrait silhouette inside each 4-cut frame
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.arc(sx + 51, 70 + fr * 98, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(sx + 51, 114 + fr * 98, 24, Math.PI, 0);
      ctx.fill();
    }
    ctx.fillStyle = '#18181b';
    ctx.textAlign = 'center';
    ctx.font = '700 13px "Jost", sans-serif';
    ctx.fillText('PHOTOISM', sx + 51, 466);
  }
  cachedPhotoismStripTex = packIntoSignAtlas(c);
  return cachedPhotoismStripTex;
}

const cachedRestroomWayfinding = new Map();
export function createRestroomWayfindingTexture(surauLabel = 'SURAU') {
  if (cachedRestroomWayfinding.has(surauLabel)) return cachedRestroomWayfinding.get(surauLabel);
  const w = 1024;
  const h = 160;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d', { willReadFrequently: true });

  // Sleek 1 Utama dark brushed-espresso architectural wayfinding bar (subtle, NEVER a shopfront!)
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#272320');
  bg.addColorStop(1, '#1a1715');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Thin brushed-champagne hairline border
  ctx.strokeStyle = '#c9a96e';
  ctx.lineWidth = 3;
  ctx.strokeRect(6, 6, w - 12, h - 12);

  const hasSurau = !/WC ONLY|WC • BABY CARE/i.test(surauLabel);
  // Minimalist crisp vector pictograms on left: Male | Female | OKU | Baby (plus Mosque Dome ONLY if Surau present!)
  const drawMan = (cx, cy) => {
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath(); ctx.arc(cx, cy - 26, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(cx - 10, cy - 13, 20, 24);
    ctx.fillRect(cx - 9, cy + 11, 7, 22);
    ctx.fillRect(cx + 2, cy + 11, 7, 22);
  };
  const drawWoman = (cx, cy) => {
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath(); ctx.arc(cx, cy - 26, 9, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(cx - 7, cy - 13); ctx.lineTo(cx + 7, cy - 13);
    ctx.lineTo(cx + 15, cy + 16); ctx.lineTo(cx - 15, cy + 16);
    ctx.closePath(); ctx.fill();
    ctx.fillRect(cx - 8, cy + 16, 6, 17);
    ctx.fillRect(cx + 2, cy + 16, 6, 17);
  };
  const drawOku = (cx, cy) => {
    ctx.strokeStyle = '#f8fafc'; ctx.fillStyle = '#f8fafc'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(cx - 2, cy - 24, 7, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx - 4, cy + 14, 15, 0.25 * Math.PI, 1.55 * Math.PI); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - 2, cy - 14); ctx.lineTo(cx - 2, cy + 4); ctx.lineTo(cx + 12, cy + 4); ctx.lineTo(cx + 16, cy + 22); ctx.stroke();
  };
  const drawMosque = (cx, cy) => {
    ctx.fillStyle = '#e2c285';
    ctx.beginPath();
    ctx.arc(cx, cy + 2, 18, Math.PI, 0);
    ctx.lineTo(cx + 18, cy + 24);
    ctx.lineTo(cx - 18, cy + 24);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(cx - 2, cy - 28, 4, 14);
    ctx.beginPath(); ctx.arc(cx, cy - 28, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1f1c19';
    ctx.beginPath(); ctx.arc(cx, cy + 24, 7, Math.PI, 0); ctx.fill();
  };

  drawMan(68, 80);
  drawWoman(116, 80);
  drawOku(172, 80);

  ctx.fillStyle = '#524940';
  ctx.fillRect(212, 34, 2, 92);

  if (hasSurau) drawMosque(252, 82);

  // Clean bilingual Malaysian mall wayfinding typography (auto-fitted — ZERO right-edge clipping!)
  ctx.fillStyle = '#f8fafc';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = '700 30px "Plus Jakarta Sans", "Jost", sans-serif';
  ctx.fillText(hasSurau ? `RESTROOMS  •  BABY ROOM  •  ${surauLabel}` : 'RESTROOMS  •  OKU  •  BABY ROOM  •  LIFT LOBBY', hasSurau ? 296 : 234, 62, 696);

  ctx.fillStyle = '#d4b882';
  ctx.font = '600 21px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    hasSurau
      ? 'TANDAS LELAKI & WANITA  •  OKU  •  BILIK BAYI  •  SURAU & WUDHU'
      : 'TANDAS LELAKI & WANITA  •  OKU  •  BILIK BAYI  •  LIF LOBI',
    hasSurau ? 296 : 234,
    108,
    696
  );

  const tex = packIntoSignAtlas(c);
  cachedRestroomWayfinding.set(surauLabel, tex);
  return tex;
}

const cachedDoorPlaques = new Map();
export function createDoorPlaqueTexture(iconKind, title, subtitle, bgHex = '#272320', fgHex = '#f8fafc', accentHex = '#c9a96e') {
  const key = `${iconKind}|${title}|${subtitle}|${bgHex}`;
  if (cachedDoorPlaques.has(key)) return cachedDoorPlaques.get(key);
  const w = 512;
  const h = 160;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d', { willReadFrequently: true });

  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 4;
  ctx.strokeRect(8, 8, w - 16, h - 16);

  // Icon badge on left
  ctx.fillStyle = accentHex;
  ctx.fillRect(22, 22, 106, 116);
  ctx.fillStyle = bgHex;
  const cx = 75;
  const cy = 80;
  if (iconKind === 'male') {
    ctx.beginPath(); ctx.arc(cx, cy - 28, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(cx - 12, cy - 13, 24, 28);
    ctx.fillRect(cx - 10, cy + 15, 8, 24);
    ctx.fillRect(cx + 2, cy + 15, 8, 24);
  } else if (iconKind === 'female') {
    ctx.beginPath(); ctx.arc(cx, cy - 28, 11, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(cx - 8, cy - 13); ctx.lineTo(cx + 8, cy - 13);
    ctx.lineTo(cx + 18, cy + 18); ctx.lineTo(cx - 18, cy + 18);
    ctx.closePath(); ctx.fill();
    ctx.fillRect(cx - 9, cy + 18, 7, 20);
    ctx.fillRect(cx + 2, cy + 18, 7, 20);
  } else if (iconKind === 'baby') {
    ctx.beginPath(); ctx.arc(cx, cy - 20, 14, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx, cy + 14, 22, Math.PI, 0); ctx.fill();
    ctx.fillRect(cx - 22, cy + 14, 44, 18);
  } else {
    // Surau subtle dome
    ctx.beginPath();
    ctx.arc(cx, cy + 4, 22, Math.PI, 0);
    ctx.lineTo(cx + 22, cy + 32);
    ctx.lineTo(cx - 22, cy + 32);
    ctx.closePath(); ctx.fill();
    ctx.fillRect(cx - 2.5, cy - 30, 5, 16);
    ctx.fillStyle = accentHex;
    ctx.beginPath(); ctx.arc(cx, cy + 32, 9, Math.PI, 0); ctx.fill();
  }

  ctx.fillStyle = fgHex;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = '800 36px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(title, 148, 62, 342);
  ctx.fillStyle = accentHex;
  ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(subtitle, 148, 106, 342);

  const tex = packIntoSignAtlas(c);
  cachedDoorPlaques.set(key, tex);
  return tex;
}

// ============================================================================
// ROUND-15 PHOTO-EXACT 1 UTAMA LANDMARK TEXTURES
// (Rainforest Striped Bridge Deck, Circular Glass Funnel, Terracotta Tile Floor, Checkered Centre Court Columns!)
// ============================================================================
let cachedRfBridgeStripeTex = null;
export function createRainforestBridgeStripeTexture() {
  if (cachedRfBridgeStripeTex) return cachedRfBridgeStripeTex;
  const w = 512;
  const h = 1024;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d', { willReadFrequently: true });

  // Light cream-terrazzo walkway base (#e8e5dd) with subtle stone speckle
  ctx.fillStyle = '#e8e5dd';
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 900; i++) {
    const sx = (i * 197) % w;
    const sy = (i * 313) % h;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(130,126,118,0.12)' : 'rgba(255,255,255,0.18)';
    ctx.fillRect(sx, sy, 2, 2);
  }

  // Alternating transverse muted sage-slate (#5b6661, 40%) and light cream (#e8e6de, 60%) terrazzo walkway bands (#009/#019 + Photo 1 & 2!)
  const pitch = 68;
  const darkH = 28;
  const sideMargin = 72;
  for (let y = 0; y < h; y += pitch) {
    ctx.fillStyle = '#5b6661';
    ctx.fillRect(sideMargin, y, w - sideMargin * 2, darkH);
    ctx.fillStyle = 'rgba(255,255,255,0.07)';
    ctx.fillRect(sideMargin, y + 2, w - sideMargin * 2, 3);
  }
  const bandH = 34;
  // Fine architectural tile grout lines (horizontal + vertical border seams)
  ctx.strokeStyle = 'rgba(92, 96, 100, 0.28)';
  ctx.lineWidth = 2;
  for (let y = 0; y <= h; y += bandH) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  for (const vx of [sideMargin, w - sideMargin, w * 0.5]) {
    ctx.beginPath();
    ctx.moveTo(vx, 0);
    ctx.lineTo(vx, h);
    ctx.stroke();
  }

  const tex = finalizeTexture(c, { repeatX: 1, repeatY: 4, srgb: true });
  cachedRfBridgeStripeTex = tex;
  return tex;
}

let cachedRfGlassGridTex = null;
export function createRainforestGlassGridTexture() {
  if (cachedRfGlassGridTex) return cachedRfGlassGridTex;
  const w = 512;
  const h = 512;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d', { willReadFrequently: true });

  // Bright daylight sky-tinted clear structural curtain-wall glass (#d4ebea) matching circular Rainforest glass funnel
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0.0, 'rgba(232, 246, 250, 0.30)');
  g.addColorStop(0.55, 'rgba(198, 232, 232, 0.34)');
  g.addColorStop(1.0, 'rgba(164, 210, 206, 0.44)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  // Crisp vertical & horizontal brushed dark-silver / forest-green curtain-wall mullions
  ctx.fillStyle = '#384644';
  const cols = 4;
  const rows = 4;
  for (let i = 0; i <= cols; i++) {
    ctx.fillRect(Math.round((i / cols) * w) - 4, 0, 8, h);
  }
  for (let j = 0; j <= rows; j++) {
    ctx.fillRect(0, Math.round((j / rows) * h) - 4, w, 8);
  }
  // Fine metallic highlight edge on mullions
  ctx.fillStyle = 'rgba(220, 238, 236, 0.45)';
  for (let i = 0; i < cols; i++) {
    ctx.fillRect(Math.round((i / cols) * w) + 4, 0, 2, h);
  }

  const tex = finalizeTexture(c, { repeatX: 10, repeatY: 2.5, srgb: true });
  cachedRfGlassGridTex = tex;
  return tex;
}

const cachedRfTerracottaMaps = new Map();
/**
 * Authentic 1 Utama GF Rainforest Floor Maps:
 * Orthogonal grid-aligned terracotta-orange/salmon-brick quarry tiles framed by cool grey-granite bands (#8e9094)!
 */
export function createRainforestTerracottaFloorMaps(repeatX = 0.14, repeatY = 0.14) {
  const cacheKey = `${repeatX}|${repeatY}`;
  if (cachedRfTerracottaMaps.has(cacheKey)) return cachedRfTerracottaMaps.get(cacheKey);

  const size = 512;
  const cA = document.createElement('canvas');
  cA.width = cA.height = size;
  const ctxA = cA.getContext('2d', { willReadFrequently: true });

  const cR = document.createElement('canvas');
  cR.width = cR.height = size;
  const ctxR = cR.getContext('2d', { willReadFrequently: true });

  const cN = document.createElement('canvas');
  cN.width = cN.height = size;
  const ctxN = cN.getContext('2d', { willReadFrequently: true });

  // Photo-matched POV-23 1 Utama GF Rainforest: Large-format terracotta-orange & warm grey-stone checkerboard tiles!
  ctxA.fillStyle = '#6f6a63';
  ctxA.fillRect(0, 0, size, size);
  ctxR.fillStyle = 'rgb(214,214,214)';
  ctxR.fillRect(0, 0, size, size);
  ctxN.fillStyle = 'rgb(128,128,255)';
  ctxN.fillRect(0, 0, size, size);

  const tiles = 4; // 4x4 large-format alternating terracotta & warm grey-stone checkerboard (128px each)
  const step = size / tiles;
  const clayPal = ['#cc7b54', '#d58760', '#c2704a', '#cf7f58'];
  const stonePal = ['#aba59c', '#b7b1a8', '#9f9990', '#b1aba2'];

  for (let tx = 0; tx < tiles; tx++) {
    for (let ty = 0; ty < tiles; ty++) {
      const sx = tx * step;
      const sy = ty * step;
      const isTerra = (tx + ty) % 2 === 0;
      const h = hash2(tx * 13.7 + 1.2, ty * 19.3 + 4.5);
      const pal = isTerra ? clayPal : stonePal;
      ctxA.fillStyle = pal[Math.floor(h * pal.length) % pal.length];
      ctxA.fillRect(sx + 2.5, sy + 2.5, step - 5, step - 5);

      // Subtle natural kiln-fired clay / honed limestone tonal wash
      const tg = ctxA.createLinearGradient(sx, sy, sx + step, sy + step);
      tg.addColorStop(0, isTerra ? 'rgba(255,232,208,0.16)' : 'rgba(255,252,246,0.14)');
      tg.addColorStop(1, isTerra ? 'rgba(92,42,20,0.12)' : 'rgba(62,58,54,0.11)');
      ctxA.fillStyle = tg;
      ctxA.fillRect(sx + 2.5, sy + 2.5, step - 5, step - 5);

      // Subtle natural quarry mineral flecks & soft cloud mottling
      for (let k = 0; k < 18; k++) {
        const fx = sx + 6 + hash2(tx * 23 + k, ty * 11 + k * 3) * (step - 12);
        const fy = sy + 6 + hash2(tx * 17 + k * 5, ty * 29 + k) * (step - 12);
        ctxA.fillStyle = isTerra
          ? (k % 2 === 0 ? 'rgba(96,44,22,0.14)' : 'rgba(252,214,186,0.16)')
          : (k % 2 === 0 ? 'rgba(58,55,50,0.13)' : 'rgba(242,239,232,0.15)');
        ctxA.fillRect(fx, fy, 3, 3);
      }

      // Honed satin stone roughness (soft warm sheen without artificial mirror glare)
      const rVal = Math.floor((isTerra ? 96 : 108) + h * 24);
      ctxR.fillStyle = `rgb(${rVal},${rVal},${rVal})`;
      ctxR.fillRect(sx + 3, sy + 3, step - 6, step - 6);

      // Crisp beveled tile edges in normal map
      ctxN.fillStyle = 'rgb(102,128,244)';
      ctxN.fillRect(sx + 2, sy + 2, 2.5, step - 4);
      ctxN.fillStyle = 'rgb(154,128,244)';
      ctxN.fillRect(sx + step - 4.5, sy + 2, 2.5, step - 4);
      ctxN.fillStyle = 'rgb(128,102,244)';
      ctxN.fillRect(sx + 2, sy + 2, step - 4, 2.5);
      ctxN.fillStyle = 'rgb(128,154,244)';
      ctxN.fillRect(sx + 2, sy + step - 4.5, step - 4, 2.5);
    }
  }

  const maps = {
    map: finalizeTexture(cA, { srgb: true, repeatX, repeatY }),
    roughnessMap: finalizeTexture(cR, { srgb: false, repeatX, repeatY }),
    normalMap: finalizeTexture(cN, { srgb: false, repeatX, repeatY })
  };
  cachedRfTerracottaMaps.set(cacheKey, maps);
  return maps;
}

export function createRainforestTerracottaFloorTexture() {
  return createRainforestTerracottaFloorMaps(0.125, 0.125).map;
}

let cachedImaxEscTex = null;
export function createImaxEscalatorTexture() {
  if (cachedImaxEscTex) return cachedImaxEscTex;
  const w = 1024;
  const h = 256;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  const g = ctx.createLinearGradient(0, 0, w, 0);
  g.addColorStop(0, '#005fa8');
  g.addColorStop(0.5, '#0072ce');
  g.addColorStop(1, '#00569c');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  ctx.fillRect(0, 0, w, 12);
  ctx.fillRect(0, h - 14, w, 14);
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 84px Impact, "Arial Black", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('EXPERIENCE IT IN IMAX', w * 0.5, h * 0.50);
  ctx.font = '700 24px system-ui, sans-serif';
  ctx.fillStyle = '#e0f2fe';
  ctx.fillText('TGV CINEMAS 3F  •  MAYBANK IMAX LASER', w * 0.5, h * 0.84);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  cachedImaxEscTex = tex;
  return tex;
}

let cachedSensoryPodTex = null;
export function createSensoryPodTexture() {
  if (cachedSensoryPodTex) return cachedSensoryPodTex;
  const w = 1024;
  const h = 512;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  // Vibrant multi-colored jigsaw-puzzle autism-inclusive wall (#161!)
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, w, h);
  const pCols = ['#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6', '#ec4899', '#14b8a6', '#facc15'];
  const cw = 128;
  const ch = 128;
  for (let gx = 0; gx < 8; gx++) {
    for (let gy = 0; gy < 4; gy++) {
      ctx.fillStyle = pCols[(gx * 3 + gy * 5) % pCols.length];
      ctx.globalAlpha = 0.84;
      ctx.fillRect(gx * cw + 4, gy * ch + 4, cw - 8, ch - 8);
      ctx.beginPath();
      ctx.arc((gx + 1) * cw, gy * ch + ch * 0.5, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(gx * cw + cw * 0.5, (gy + 1) * ch, 22, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1.0;
  // Crisp white banner panel for SENSORY POD 3D colorful block letters
  ctx.fillStyle = 'rgba(255,255,255,0.94)';
  ctx.fillRect(110, 88, 804, 152);
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 6;
  ctx.strokeRect(110, 88, 804, 152);
  const letters = 'SENSORY POD';
  ctx.font = '900 84px "Arial Black", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let i = 0; i < letters.length; i++) {
    ctx.fillStyle = pCols[i % pCols.length];
    ctx.fillText(letters[i], 195 + i * 64, 156);
  }
  ctx.fillStyle = '#334155';
  ctx.font = '700 22px system-ui, sans-serif';
  ctx.fillText('1 UTAMA INCLUSIVE CALM ROOM  •  2F OVAL', w * 0.5, 218);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  cachedSensoryPodTex = tex;
  return tex;
}

let cachedValetVistaTex = null;
export function createLuxeValetVistaTexture() {
  if (cachedValetVistaTex) return cachedValetVistaTex;
  const w = 1024;
  const h = 512;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  // Bright tropical Malaysian daylight sky over Central Park & Valet Porte-Cochere (#400-#401!)
  const sky = ctx.createLinearGradient(0, 0, 0, h * 0.65);
  sky.addColorStop(0, '#8cc8f2');
  sky.addColorStop(0.65, '#d6eefc');
  sky.addColorStop(1, '#f4f8fb');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);
  // Architectural bronze & limestone outdoor porte-cochere overhang + recessed warm downlights
  const roofG = ctx.createLinearGradient(0, 0, 0, 86);
  roofG.addColorStop(0, '#2a2520');
  roofG.addColorStop(1, '#474038');
  ctx.fillStyle = roofG;
  ctx.fillRect(0, 0, w, 78);
  ctx.fillStyle = '#c8a65a';
  ctx.fillRect(0, 78, w, 6);
  for (let lx = 96; lx < w; lx += 168) {
    const dg = ctx.createRadialGradient(lx, 56, 3, lx, 56, 26);
    dg.addColorStop(0, '#fff7dc');
    dg.addColorStop(1, 'rgba(255,247,220,0)');
    ctx.fillStyle = dg;
    ctx.fillRect(lx - 28, 32, 56, 46);
  }
  // Distant sunlit Bandar Utama architectural skyline silhouettes
  ctx.fillStyle = 'rgba(148, 176, 198, 0.42)';
  for (const [bx, bw, bh] of [[40, 95, 165], [160, 72, 130], [720, 110, 185], [860, 125, 145]]) {
    ctx.fillRect(bx, 316 - bh, bw, bh);
  }
  // Organic multi-layered dappled Central Park rainforest tree line (ZERO flat circle blobs!)
  const canopyCols = ['#1b4724', '#265c2e', '#347336', '#4c8c42', '#69a650'];
  for (let layer = 0; layer < 4; layer++) {
    for (let i = 0; i < 42; i++) {
      const tx = ((i * 27 + layer * 19) % (w + 60)) - 30;
      const ty = 296 - layer * 16 - Math.sin(i * 1.4 + layer) * 28;
      const rx = 24 + ((i * 13 + layer * 7) % 28);
      const ry = 16 + ((i * 11 + layer * 5) % 20);
      ctx.fillStyle = canopyCols[(layer + (i % 2)) % canopyCols.length];
      ctx.beginPath();
      ctx.ellipse(tx, ty, rx, ry, ((i % 5) - 2) * 0.14, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // Slender porte-cochere limestone columns & warm sunlit palm trunks
  ctx.fillStyle = '#4e3c2c';
  for (const px of [128, 342, 548, 912]) {
    ctx.fillRect(px, 232, 8, 94);
  }
  ctx.fillStyle = '#ddd6c7';
  for (const cx of [14, w - 58]) {
    ctx.fillRect(cx, 84, 44, 244);
  }
  // Sunlit cream porte-cochere drive apron & granite curb
  ctx.fillStyle = '#d8d2c6';
  ctx.fillRect(0, 326, w, 186);
  ctx.fillStyle = '#a49b8d';
  ctx.fillRect(0, 322, w, 14);
  // Subtle luxury valet SUV silhouette & champagne Valet podium sign
  ctx.fillStyle = '#1f232a';
  ctx.beginPath();
  ctx.roundRect(620, 290, 210, 62, 14);
  ctx.fill();
  ctx.fillStyle = '#9ec5e6';
  ctx.fillRect(654, 298, 134, 24);
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(665, 352, 20, 0, Math.PI * 2);
  ctx.arc(785, 352, 20, 0, Math.PI * 2);
  ctx.fill();
  // Warm sunlight bloom rays
  const sun = ctx.createRadialGradient(w * 0.42, 160, 12, w * 0.42, 160, 280);
  sun.addColorStop(0, 'rgba(255,250,230,0.68)');
  sun.addColorStop(1, 'rgba(255,250,230,0)');
  ctx.fillStyle = sun;
  ctx.fillRect(0, 0, w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  cachedValetVistaTex = tex;
  return tex;
}

let cachedAerialRootTex = null;
export function createAerialRootCurtainTexture() {
  if (cachedAerialRootTex) return cachedAerialRootTex;
  const w = 256;
  const h = 512;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.clearRect(0, 0, w, h);
  const shades = ['#6e462b', '#875838', '#52321e', '#9c6b47', '#4a2d1b'];
  for (let i = 0; i < 64; i++) {
    const sx = (i / 64) * w + ((i * 17) % 7) - 3;
    const drop = h * (0.52 + ((i * 31) % 10) * 0.048);
    ctx.strokeStyle = shades[i % shades.length];
    ctx.lineWidth = 1.6 + (i % 3) * 0.7;
    ctx.beginPath();
    ctx.moveTo(sx, 0);
    ctx.bezierCurveTo(sx + Math.sin(i) * 5, drop * 0.35, sx - Math.cos(i) * 5, drop * 0.72, sx + Math.sin(i * 1.7) * 4, drop);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  cachedAerialRootTex = tex;
  return tex;
}

let cachedBroadleafCanopyTex = null;
export function createBroadleafCanopyClusterTexture() {
  if (cachedBroadleafCanopyTex) return cachedBroadleafCanopyTex;
  const w = 512;
  const h = 512;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.clearRect(0, 0, w, h);

  // Thin dark woody branching twigs radiating from center
  ctx.strokeStyle = '#3b2b1d';
  ctx.lineCap = 'round';
  for (let b = 0; b < 9; b++) {
    const ang = (b / 9) * Math.PI * 2 + 0.25;
    const len = 140 + (b % 3) * 35;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(w * 0.5, h * 0.52);
    ctx.quadraticCurveTo(
      w * 0.5 + Math.cos(ang + 0.2) * len * 0.55,
      h * 0.52 + Math.sin(ang + 0.2) * len * 0.55,
      w * 0.5 + Math.cos(ang) * len,
      h * 0.52 + Math.sin(ang) * len
    );
    ctx.stroke();
  }

  // 78 layered individual pointed tropical rainforest leaves (sunlit lime-emerald -> mid rainforest green -> deep shaded forest green)
  const palette = ['#215524', '#2c6e2c', '#3b8832', '#4da13a', '#68b842', '#1b4720', '#7dc44e'];
  for (let i = 0; i < 78; i++) {
    const ring = i < 16 ? 0.24 : i < 44 ? 0.56 : 0.82;
    const ang = i * 2.39996 + (i % 5) * 0.14;
    const dist = ring * 188 + ((i * 29) % 34) - 17;
    const lx = w * 0.5 + Math.cos(ang) * dist;
    const ly = h * 0.5 + Math.sin(ang) * dist;
    const lw = 18 + (i % 5) * 4.5;
    const lh = 44 + (i % 6) * 8.5;
    const rot = ang + Math.sin(i * 1.7) * 0.55;

    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate(rot);
    // Pointed botanical tropical leaf silhouette
    ctx.fillStyle = palette[i % palette.length];
    ctx.beginPath();
    ctx.moveTo(0, -lh * 0.5);
    ctx.bezierCurveTo(lw * 0.9, -lh * 0.18, lw * 0.85, lh * 0.28, 0, lh * 0.5);
    ctx.bezierCurveTo(-lw * 0.85, lh * 0.28, -lw * 0.9, -lh * 0.18, 0, -lh * 0.5);
    ctx.closePath();
    ctx.fill();

    // Fine sunlit central midrib & subtle veins
    ctx.strokeStyle = i % 3 === 0 ? 'rgba(182, 232, 118, 0.45)' : 'rgba(22, 54, 24, 0.35)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(0, -lh * 0.42);
    ctx.lineTo(0, lh * 0.44);
    ctx.stroke();
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  cachedBroadleafCanopyTex = tex;
  return tex;
}

let cachedCcColumnTex = null;
export function createCentreCourtCheckeredColumnTexture() {
  if (cachedCcColumnTex) return cachedCcColumnTex;
  const w = 512;
  const h = 512;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d', { willReadFrequently: true });

  // Iconic Old Wing Centre Court crimson-red column wrap with red/white checkered top & bottom collars (#064, #453!)
  ctx.fillStyle = '#c81e2b';
  ctx.fillRect(0, 0, w, h);
  const sq = 32;
  for (const yStart of [0, 32, h - 64, h - 32]) {
    for (let x = 0; x < w; x += sq) {
      const alt = ((x / sq) + (yStart / sq)) % 2 === 0;
      ctx.fillStyle = alt ? '#ffffff' : '#b91c1c';
      ctx.fillRect(x, yStart, sq, sq);
    }
  }
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 44px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('CENTRE COURT', w * 0.5, h * 0.44);
  ctx.font = '700 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#fde68a';
  ctx.fillText('1 UTAMA • OLD WING', w * 0.5, h * 0.56);

  const tex = finalizeTexture(c, { srgb: true });
  cachedCcColumnTex = tex;
  return tex;
}

// ============================================================================
// ROUND-28 AUTHENTIC ZONE PBR MATERIAL MAP FACTORIES (512x512, CACHED)
// ============================================================================

const cachedRfBalconyPlasterMaps = new Map();
/**
 * Weathered Warm Sandstone / Terracotta Plaster Maps (#ba7e5d) with Horizontal Architectural Formwork Seams
 * for 1 Utama Rainforest Atrium Curved Balcony Facades!
 */
export function createRainforestBalconyPlasterMaps(repeatX = 1, repeatY = 1) {
  const cacheKey = `${repeatX}|${repeatY}`;
  if (cachedRfBalconyPlasterMaps.has(cacheKey)) return cachedRfBalconyPlasterMaps.get(cacheKey);

  const size = 512;
  const cA = document.createElement('canvas');
  cA.width = cA.height = size;
  const ctxA = cA.getContext('2d', { willReadFrequently: true });

  const cR = document.createElement('canvas');
  cR.width = cR.height = size;
  const ctxR = cR.getContext('2d', { willReadFrequently: true });

  const cN = document.createElement('canvas');
  cN.width = cN.height = size;
  const ctxN = cN.getContext('2d', { willReadFrequently: true });

  // Rich weathered sandstone-terracotta plaster base (#ba7e5d)
  ctxA.fillStyle = '#ba7e5d';
  ctxA.fillRect(0, 0, size, size);
  ctxR.fillStyle = 'rgb(196,196,196)';
  ctxR.fillRect(0, 0, size, size);
  ctxN.fillStyle = 'rgb(128,128,255)';
  ctxN.fillRect(0, 0, size, size);

  // Organic mineral trowel mottling & warm tropical patina clouds
  const mottles = ['#c68b69', '#aa6d4e', '#b47756', '#cc9575', '#9d6244'];
  for (let i = 0; i < 260; i++) {
    const mx = hash2(i, 1.9) * size;
    const my = hash2(i, 6.7) * size;
    const rx = 18 + hash2(i, 3.1) * 44;
    const ry = 10 + hash2(i, 8.3) * 24;
    ctxA.fillStyle = mottles[i % mottles.length];
    ctxA.globalAlpha = 0.12 + hash2(i, 4.5) * 0.10;
    ctxA.beginPath();
    ctxA.ellipse(mx, my, rx, ry, (hash2(i, 2.2) - 0.5) * 0.6, 0, Math.PI * 2);
    ctxA.fill();

    const rv = Math.floor(178 + hash2(i, 9.1) * 38);
    ctxR.fillStyle = `rgb(${rv},${rv},${rv})`;
    ctxR.globalAlpha = 0.22;
    ctxR.beginPath();
    ctxR.ellipse(mx, my, rx, ry, 0, 0, Math.PI * 2);
    ctxR.fill();
  }
  ctxA.globalAlpha = 1.0;
  ctxR.globalAlpha = 1.0;

  // Fine sand-aggregate stucco grain
  for (let i = 0; i < 1100; i++) {
    const sx = hash2(i, 5.3) * size;
    const sy = hash2(i, 11.7) * size;
    ctxA.fillStyle = i % 2 === 0 ? 'rgba(248,220,198,0.14)' : 'rgba(72,38,22,0.14)';
    ctxA.fillRect(sx, sy, 2, 2);
    ctxN.fillStyle = i % 2 === 0 ? 'rgb(142,136,248)' : 'rgb(114,120,248)';
    ctxN.fillRect(sx, sy, 2, 2);
  }

  // Subtle vertical weathered tropical rain patina washes beneath coping seams
  for (let i = 0; i < 24; i++) {
    const px = hash2(i, 14.3) * size;
    const pw = 10 + hash2(i, 19.1) * 26;
    const g = ctxA.createLinearGradient(px, 0, px, size);
    g.addColorStop(0, 'rgba(68,40,26,0.11)');
    g.addColorStop(0.45, 'rgba(68,40,26,0.03)');
    g.addColorStop(1, 'rgba(68,40,26,0.09)');
    ctxA.fillStyle = g;
    ctxA.fillRect(px, 0, pw, size);
  }

  // Crisp horizontal architectural formwork / drip-groove reveal seams every 128px
  for (let y = 0; y < size; y += 128) {
    ctxA.fillStyle = 'rgba(62, 34, 20, 0.42)';
    ctxA.fillRect(0, y, size, 4);
    ctxA.fillStyle = 'rgba(246, 212, 186, 0.22)';
    ctxA.fillRect(0, y + 4, size, 2.5);

    ctxR.fillStyle = 'rgb(232,232,232)';
    ctxR.fillRect(0, y, size, 4);

    ctxN.fillStyle = 'rgb(128,84,238)';
    ctxN.fillRect(0, y, size, 2);
    ctxN.fillStyle = 'rgb(128,172,238)';
    ctxN.fillRect(0, y + 2, size, 3);
  }

  const maps = {
    map: finalizeTexture(cA, { srgb: true, repeatX, repeatY }),
    roughnessMap: finalizeTexture(cR, { srgb: false, repeatX, repeatY }),
    normalMap: finalizeTexture(cN, { srgb: false, repeatX, repeatY })
  };
  cachedRfBalconyPlasterMaps.set(cacheKey, maps);
  return maps;
}

const cachedVerticalWalnutBattenMaps = new Map();
/**
 * Authentic GF / 2F Rainforest Vertical Walnut Timber-Slat Batten Column Maps
 * with Deep Dark Vertical Shadow Grooves & Rich Wood Grain!
 */
export function createVerticalWalnutBattenMaps(repeatX = 2, repeatY = 2) {
  const cacheKey = `${repeatX}|${repeatY}`;
  if (cachedVerticalWalnutBattenMaps.has(cacheKey)) return cachedVerticalWalnutBattenMaps.get(cacheKey);

  const size = 512;
  const cA = document.createElement('canvas');
  cA.width = cA.height = size;
  const ctxA = cA.getContext('2d', { willReadFrequently: true });

  const cR = document.createElement('canvas');
  cR.width = cR.height = size;
  const ctxR = cR.getContext('2d', { willReadFrequently: true });

  const cN = document.createElement('canvas');
  cN.width = cN.height = size;
  const ctxN = cN.getContext('2d', { willReadFrequently: true });

  // Deep matte dark architectural shadow-groove backing behind slats
  ctxA.fillStyle = '#110b07';
  ctxA.fillRect(0, 0, size, size);
  ctxR.fillStyle = 'rgb(242,242,242)';
  ctxR.fillRect(0, 0, size, size);
  ctxN.fillStyle = 'rgb(128,128,235)';
  ctxN.fillRect(0, 0, size, size);

  const slats = 16; // 32px pitch: 22px walnut timber batten + 10px deep dark shadow groove
  const pitch = size / slats;
  const slatW = 22;
  const walnutBase = ['#633f26', '#724a2d', '#583720', '#7b5234', '#694429'];

  for (let i = 0; i < slats; i++) {
    const x0 = i * pitch;
    const h = hash2(i, 4.7);
    ctxA.fillStyle = walnutBase[i % walnutBase.length];
    ctxA.fillRect(x0, 0, slatW, size);

    // Cylindrical side-shading & warm chamfer gleam on each vertical batten
    const sg = ctxA.createLinearGradient(x0, 0, x0 + slatW, 0);
    sg.addColorStop(0, 'rgba(18,10,5,0.42)');
    sg.addColorStop(0.16, 'rgba(255,214,174,0.16)');
    sg.addColorStop(0.55, 'rgba(255,220,185,0.05)');
    sg.addColorStop(0.86, 'rgba(22,12,6,0.22)');
    sg.addColorStop(1, 'rgba(12,7,4,0.52)');
    ctxA.fillStyle = sg;
    ctxA.fillRect(x0, 0, slatW, size);

    // Fine vertical walnut grain streaks along slat height
    for (let g = 0; g < 7; g++) {
      const gx = x0 + 2 + hash2(i * 11 + g, 2.3) * (slatW - 4);
      ctxA.fillStyle = g % 2 === 0 ? 'rgba(34,18,8,0.24)' : 'rgba(196,142,96,0.12)';
      ctxA.fillRect(gx, 0, 1.4, size);
    }

    // Satin oiled timber roughness
    const rVal = Math.floor(104 + h * 26);
    ctxR.fillStyle = `rgb(${rVal},${rVal},${rVal})`;
    ctxR.fillRect(x0 + 1, 0, slatW - 2, size);

    // Bold left & right vertical edge bevels in normal map so directional light sculpts each slat!
    ctxN.fillStyle = 'rgb(128,128,255)';
    ctxN.fillRect(x0 + 3, 0, slatW - 6, size);
    ctxN.fillStyle = 'rgb(44,128,236)';
    ctxN.fillRect(x0, 0, 3, size);
    ctxN.fillStyle = 'rgb(212,128,236)';
    ctxN.fillRect(x0 + slatW - 3, 0, 3, size);
  }

  const maps = {
    map: finalizeTexture(cA, { srgb: true, repeatX, repeatY }),
    roughnessMap: finalizeTexture(cR, { srgb: false, repeatX, repeatY }),
    normalMap: finalizeTexture(cN, { srgb: false, repeatX, repeatY })
  };
  cachedVerticalWalnutBattenMaps.set(cacheKey, maps);
  return maps;
}

const cachedHoneyOakPlankMaps = new Map();
/**
 * Authentic 2F New Wing / Kids / Promenade Warm Honey-Oak Wood-Plank Walkway Floor Maps!
 */
export function createHoneyOakPlankFloorMaps(repeatX = 0.22, repeatY = 0.22) {
  const cacheKey = `${repeatX}|${repeatY}`;
  if (cachedHoneyOakPlankMaps.has(cacheKey)) return cachedHoneyOakPlankMaps.get(cacheKey);

  const size = 512;
  const cA = document.createElement('canvas');
  cA.width = cA.height = size;
  const ctxA = cA.getContext('2d', { willReadFrequently: true });

  const cR = document.createElement('canvas');
  cR.width = cR.height = size;
  const ctxR = cR.getContext('2d', { willReadFrequently: true });

  const cN = document.createElement('canvas');
  cN.width = cN.height = size;
  const ctxN = cN.getContext('2d', { willReadFrequently: true });

  // Plank V-groove seam underlay
  ctxA.fillStyle = '#75502c';
  ctxA.fillRect(0, 0, size, size);
  ctxR.fillStyle = 'rgb(206,206,206)';
  ctxR.fillRect(0, 0, size, size);
  ctxN.fillStyle = 'rgb(128,128,255)';
  ctxN.fillRect(0, 0, size, size);

  const rows = 8; // 64px wide architectural oak planks
  const rowH = size / rows;
  const oakTones = ['#c7955b', '#bc894f', '#d0a067', '#b58148', '#c39055', '#cc9b61'];

  for (let r = 0; r < rows; r++) {
    const y0 = r * rowH;
    // Staggered running-bond butt joint (1 joint per row, seamlessly wrapping in X)
    const jointX = Math.floor(hash2(r, 9.7) * 420) + 46;
    const segs = [
      { x: 0, w: jointX, seed: r * 2 },
      { x: jointX, w: size - jointX, seed: r * 2 + 1 }
    ];

    for (const seg of segs) {
      const h = hash2(seg.seed, 3.3);
      ctxA.fillStyle = oakTones[Math.floor(h * oakTones.length) % oakTones.length];
      ctxA.fillRect(seg.x + 1, y0 + 1, seg.w - 2, rowH - 2);

      // Subtle warm honey-oak longitudinal grain & soft satin sheen
      for (let g = 0; g < 14; g++) {
        const gy = y0 + 3 + hash2(seg.seed * 17 + g, 5.1) * (rowH - 6);
        const gh = 1 + hash2(seg.seed * 7 + g, 8.9) * 2.2;
        ctxA.fillStyle = g % 3 === 0 ? 'rgba(116,72,30,0.16)' : g % 3 === 1 ? 'rgba(246,216,168,0.15)' : 'rgba(92,56,22,0.10)';
        ctxA.fillRect(seg.x + 1, gy, seg.w - 2, gh);
      }

      // Commercial satin-lacquered timber roughness
      const rVal = Math.floor(66 + h * 24);
      ctxR.fillStyle = `rgb(${rVal},${rVal},${rVal})`;
      ctxR.fillRect(seg.x + 1.5, y0 + 1.5, seg.w - 3, rowH - 3);
    }

    // Crisp horizontal V-bevel normal + vertical end butt-joint seam
    ctxN.fillStyle = 'rgb(128,100,244)';
    ctxN.fillRect(0, y0 + 1, size, 2);
    ctxN.fillStyle = 'rgb(128,156,244)';
    ctxN.fillRect(0, y0 + rowH - 3, size, 2);
    ctxN.fillStyle = 'rgb(102,128,244)';
    ctxN.fillRect(jointX - 2, y0 + 1, 2, rowH - 2);
    ctxN.fillStyle = 'rgb(154,128,244)';
    ctxN.fillRect(jointX, y0 + 1, 2, rowH - 2);
  }

  const maps = {
    map: finalizeTexture(cA, { srgb: true, repeatX, repeatY }),
    roughnessMap: finalizeTexture(cR, { srgb: false, repeatX, repeatY }),
    normalMap: finalizeTexture(cN, { srgb: false, repeatX, repeatY })
  };
  cachedHoneyOakPlankMaps.set(cacheKey, maps);
  return maps;
}

const cachedHerringboneRunnerMaps = new Map();
/**
 * Authentic 2F New Wing / Promenade Seamless 45°-Interlocking Oak Herringbone Runner Floor Maps!
 */
export function createHerringboneRunnerMaps(repeatX = 0.24, repeatY = 0.24) {
  const cacheKey = `${repeatX}|${repeatY}`;
  if (cachedHerringboneRunnerMaps.has(cacheKey)) return cachedHerringboneRunnerMaps.get(cacheKey);

  const size = 512;
  const cA = document.createElement('canvas');
  cA.width = cA.height = size;
  const ctxA = cA.getContext('2d', { willReadFrequently: true });

  const cR = document.createElement('canvas');
  cR.width = cR.height = size;
  const ctxR = cR.getContext('2d', { willReadFrequently: true });

  const cN = document.createElement('canvas');
  cN.width = cN.height = size;
  const ctxN = cN.getContext('2d', { willReadFrequently: true });

  ctxA.fillStyle = '#6c4926';
  ctxA.fillRect(0, 0, size, size);
  ctxR.fillStyle = 'rgb(204,204,204)';
  ctxR.fillRect(0, 0, size, size);
  ctxN.fillStyle = 'rgb(128,128,255)';
  ctxN.fillRect(0, 0, size, size);

  // Seamless periodic chevron-herringbone grid: 4 columns (128px each, halfW=64px) x 16 rows (pitchY=32px)
  const cols = 4;
  const colW = size / cols; // 128px
  const halfW = colW * 0.5; // 64px
  const rowsPerTile = 16;
  const pitchY = size / rowsPerTile; // 32px
  const tones = ['#c59258', '#b57f46', '#cfa06a', '#ab763e', '#be8b50', '#c9975e'];

  const drawParquetStrip = (x0, y0, x1, y1, x2, y2, x3, y3, toneIdx, roughVal, normTint) => {
    ctxA.fillStyle = tones[toneIdx % tones.length];
    ctxA.beginPath();
    ctxA.moveTo(x0, y0); ctxA.lineTo(x1, y1); ctxA.lineTo(x2, y2); ctxA.lineTo(x3, y3);
    ctxA.closePath();
    ctxA.fill();
    ctxA.strokeStyle = 'rgba(72, 46, 22, 0.42)';
    ctxA.lineWidth = 1.6;
    ctxA.stroke();

    // Subtle directional grain highlight line along parquet center axis
    ctxA.strokeStyle = toneIdx % 2 === 0 ? 'rgba(255,228,184,0.18)' : 'rgba(84,48,18,0.16)';
    ctxA.lineWidth = 2.0;
    ctxA.beginPath();
    ctxA.moveTo((x0 + x3) * 0.5, (y0 + y3) * 0.5);
    ctxA.lineTo((x1 + x2) * 0.5, (y1 + y2) * 0.5);
    ctxA.stroke();

    ctxR.fillStyle = `rgb(${roughVal},${roughVal},${roughVal})`;
    ctxR.beginPath();
    ctxR.moveTo(x0, y0); ctxR.lineTo(x1, y1); ctxR.lineTo(x2, y2); ctxR.lineTo(x3, y3);
    ctxR.closePath();
    ctxR.fill();
    ctxR.strokeStyle = 'rgb(204,204,204)';
    ctxR.lineWidth = 1.8;
    ctxR.stroke();

    ctxN.fillStyle = normTint;
    ctxN.beginPath();
    ctxN.moveTo(x0, y0); ctxN.lineTo(x1, y1); ctxN.lineTo(x2, y2); ctxN.lineTo(x3, y3);
    ctxN.closePath();
    ctxN.fill();
    ctxN.strokeStyle = 'rgb(98,108,236)';
    ctxN.lineWidth = 1.6;
    ctxN.stroke();
  };

  for (let c = 0; c < cols; c++) {
    const xL = c * colW;
    const xM = xL + halfW;
    const xR = xL + colW;
    // Draw rows -3..rowsPerTile+2 using wrapped row index so top & bottom edges stitch pixel-for-pixel!
    for (let r = -3; r <= rowsPerTile + 2; r++) {
      const wr = ((r % rowsPerTile) + rowsPerTile) % rowsPerTile;
      const y = r * pitchY;
      const hL = hash2(c * 7 + 1, wr * 13 + 3);
      const hR = hash2(c * 11 + 5, wr * 17 + 7);
      // Left ascending 45° strip
      drawParquetStrip(
        xL, y + halfW,
        xM, y,
        xM, y + pitchY,
        xL, y + halfW + pitchY,
        Math.floor(hL * tones.length),
        Math.floor(68 + hL * 26),
        'rgb(122,126,253)'
      );
      // Right descending 45° strip
      drawParquetStrip(
        xM, y,
        xR, y + halfW,
        xR, y + halfW + pitchY,
        xM, y + pitchY,
        Math.floor(hR * tones.length),
        Math.floor(70 + hR * 26),
        'rgb(134,126,253)'
      );
    }
  }

  const maps = {
    map: finalizeTexture(cA, { srgb: true, repeatX, repeatY }),
    roughnessMap: finalizeTexture(cR, { srgb: false, repeatX, repeatY }),
    normalMap: finalizeTexture(cN, { srgb: false, repeatX, repeatY })
  };
  cachedHerringboneRunnerMaps.set(cacheKey, maps);
  return maps;
}

const cachedSatinWalnutInlayMaps = new Map();
/**
 * Authentic LUXE G / GF Oval Curved Satin Walnut-Teak Floor Ribbon Inlay Maps
 * with Subtle Champagne-Bronze Micro-Pinstripe Accents!
 */
export function createSatinWalnutInlayMaps(repeatX = 0.20, repeatY = 0.20) {
  const cacheKey = `${repeatX}|${repeatY}`;
  if (cachedSatinWalnutInlayMaps.has(cacheKey)) return cachedSatinWalnutInlayMaps.get(cacheKey);

  const size = 512;
  const cA = document.createElement('canvas');
  cA.width = cA.height = size;
  const ctxA = cA.getContext('2d', { willReadFrequently: true });

  const cR = document.createElement('canvas');
  cR.width = cR.height = size;
  const ctxR = cR.getContext('2d', { willReadFrequently: true });

  const cN = document.createElement('canvas');
  cN.width = cN.height = size;
  const ctxN = cN.getContext('2d', { willReadFrequently: true });

  ctxA.fillStyle = '#331e10';
  ctxA.fillRect(0, 0, size, size);
  ctxR.fillStyle = 'rgb(185,185,185)';
  ctxR.fillRect(0, 0, size, size);
  ctxN.fillStyle = 'rgb(128,128,255)';
  ctxN.fillRect(0, 0, size, size);

  const strips = 8; // 64px sleek satin walnut architectural ribbon planks
  const stripH = size / strips;
  const walnutPalette = ['#573822', '#4c301c', '#613f27', '#51331e', '#5c3b24'];

  for (let i = 0; i < strips; i++) {
    const y0 = i * stripH;
    const h = hash2(i, 6.1);
    ctxA.fillStyle = walnutPalette[i % walnutPalette.length];
    ctxA.fillRect(0, y0 + 1, size, stripH - 2);

    // Silky longitudinal straight Burmese-walnut grain streaks
    for (let g = 0; g < 16; g++) {
      const gy = y0 + 2 + hash2(i * 19 + g, 3.7) * (stripH - 4);
      ctxA.fillStyle = g % 2 === 0 ? 'rgba(26,14,7,0.22)' : 'rgba(182,130,88,0.12)';
      ctxA.fillRect(0, gy, size, 1.4);
    }

    // Subtle champagne-bronze architectural inlay pinstripe every 4 strips
    if (i === 0 || i === 4) {
      ctxA.fillStyle = 'rgba(204, 176, 120, 0.42)';
      ctxA.fillRect(0, y0, size, 2.2);
      ctxR.fillStyle = 'rgb(42,42,42)';
      ctxR.fillRect(0, y0, size, 2.2);
    }

    // Silky commercial satin-gloss finish
    const rVal = Math.floor(52 + h * 22);
    ctxR.fillStyle = `rgb(${rVal},${rVal},${rVal})`;
    ctxR.fillRect(0, y0 + 2, size, stripH - 4);

    // Subtle micro-seam bevels
    ctxN.fillStyle = 'rgb(128,108,248)';
    ctxN.fillRect(0, y0 + 1, size, 1.5);
    ctxN.fillStyle = 'rgb(128,148,248)';
    ctxN.fillRect(0, y0 + stripH - 2.5, size, 1.5);
  }

  const maps = {
    map: finalizeTexture(cA, { srgb: true, repeatX, repeatY }),
    roughnessMap: finalizeTexture(cR, { srgb: false, repeatX, repeatY }),
    normalMap: finalizeTexture(cN, { srgb: false, repeatX, repeatY })
  };
  cachedSatinWalnutInlayMaps.set(cacheKey, maps);
  return maps;
}

const cachedBrushedTitaniumMaps = new Map();
/**
 * Authentic LUXE G Full-Span Brushed Champagne-Titanium Architectural Column & Wall Panel Maps
 * with Subtle Anisotropic Brushing & Sleek Vertical Shadow-Gap Reveal Seams!
 */
export function createBrushedTitaniumPanelMaps(repeatX = 2, repeatY = 1) {
  const cacheKey = `${repeatX}|${repeatY}`;
  if (cachedBrushedTitaniumMaps.has(cacheKey)) return cachedBrushedTitaniumMaps.get(cacheKey);

  const size = 512;
  const cA = document.createElement('canvas');
  cA.width = cA.height = size;
  const ctxA = cA.getContext('2d', { willReadFrequently: true });

  const cR = document.createElement('canvas');
  cR.width = cR.height = size;
  const ctxR = cR.getContext('2d', { willReadFrequently: true });

  const cN = document.createElement('canvas');
  cN.width = cN.height = size;
  const ctxN = cN.getContext('2d', { willReadFrequently: true });

  // Luminous brushed champagne-titanium metallic base gradient across panels (POV-26/27/30/32 — never turns dark charcoal in shadow!)
  const baseG = ctxA.createLinearGradient(0, 0, size, 0);
  baseG.addColorStop(0, '#e2d6c0');
  baseG.addColorStop(0.25, '#efe5d4');
  baseG.addColorStop(0.5, '#d9cab2');
  baseG.addColorStop(0.75, '#ece2d0');
  baseG.addColorStop(1, '#e2d6c0');
  ctxA.fillStyle = baseG;
  ctxA.fillRect(0, 0, size, size);

  ctxR.fillStyle = 'rgb(92,92,92)';
  ctxR.fillRect(0, 0, size, size);
  ctxN.fillStyle = 'rgb(128,128,255)';
  ctxN.fillRect(0, 0, size, size);

  // Ultra-fine anisotropic horizontal hairline brushed-titanium streaks
  for (let y = 0; y < size; y += 2) {
    const h = hash2(y, 11.3);
    ctxA.fillStyle = h > 0.5 ? `rgba(255,252,244,${(h - 0.5) * 0.18})` : `rgba(118,98,74,${(0.5 - h) * 0.12})`;
    ctxA.fillRect(0, y, size, 1.2);
    const rv = Math.floor(78 + h * 28);
    ctxR.fillStyle = `rgb(${rv},${rv},${rv})`;
    ctxR.fillRect(0, y, size, 1.5);
  }

  // 4 sleek vertical architectural champagne-titanium panel seams (128px pitch)
  const panels = 4;
  const panelW = size / panels;
  for (let p = 0; p < panels; p++) {
    const x = p * panelW;
    const shift = (p % 2 === 0) ? 'rgba(255,252,246,0.06)' : 'rgba(92,78,58,0.04)';
    ctxA.fillStyle = shift;
    ctxA.fillRect(x + 3, 0, panelW - 6, size);

    ctxA.fillStyle = '#5c4e3c';
    ctxA.fillRect(x, 0, 2.5, size);
    ctxA.fillStyle = 'rgba(255, 248, 236, 0.48)';
    ctxA.fillRect(x + 2.5, 0, 1.5, size);

    ctxR.fillStyle = 'rgb(184,184,184)';
    ctxR.fillRect(x, 0, 2.5, size);

    ctxN.fillStyle = 'rgb(76,128,244)';
    ctxN.fillRect(x, 0, 2, size);
    ctxN.fillStyle = 'rgb(180,128,244)';
    ctxN.fillRect(x + 2, 0, 2, size);
  }

  // Twin thin recessed metallic-gold horizontal architectural reveal bands (POV-27 & POV-32 LUXE G columns!)
  for (const gy of [156, 356]) {
    ctxA.fillStyle = '#d4af5e';
    ctxA.fillRect(0, gy, size, 6);
    ctxA.fillStyle = '#785a28';
    ctxA.fillRect(0, gy - 2, size, 2);
    ctxA.fillRect(0, gy + 6, size, 2);
    ctxR.fillStyle = 'rgb(44,44,44)';
    ctxR.fillRect(0, gy, size, 6);
    ctxN.fillStyle = 'rgb(128,88,242)';
    ctxN.fillRect(0, gy - 2, size, 2);
    ctxN.fillStyle = 'rgb(128,168,242)';
    ctxN.fillRect(0, gy + 6, size, 2);
  }

  const maps = {
    map: finalizeTexture(cA, { srgb: true, repeatX, repeatY }),
    roughnessMap: finalizeTexture(cR, { srgb: false, repeatX, repeatY }),
    normalMap: finalizeTexture(cN, { srgb: false, repeatX, repeatY })
  };
  cachedBrushedTitaniumMaps.set(cacheKey, maps);
  return maps;
}

// ============================================================================
// ROUND-29 PHASE 2 ZONE FLOOR & CRYSTAL PILASTER PBR MAP FACTORIES (512x512)
// ============================================================================

const cachedPromenadePorcelainMaps = new Map();
/**
 * Photo-matched POV-19..22 Promenade LG–2F Matte Pale-Cream Elongated Running-Bond Porcelain Floor Tiles!
 * Crisp off-white / warm-ivory 1:3 elongated plank-tiles with soft warm-greige mortar lines & realistic matte-satin sheen.
 */
export function createPromenadePorcelainMaps(repeatX = 0.20, repeatY = 0.20) {
  const cacheKey = `${repeatX}|${repeatY}`;
  if (cachedPromenadePorcelainMaps.has(cacheKey)) return cachedPromenadePorcelainMaps.get(cacheKey);

  const size = 512;
  const cA = document.createElement('canvas');
  cA.width = cA.height = size;
  const ctxA = cA.getContext('2d', { willReadFrequently: true });

  const cR = document.createElement('canvas');
  cR.width = cR.height = size;
  const ctxR = cR.getContext('2d', { willReadFrequently: true });

  const cN = document.createElement('canvas');
  cN.width = cN.height = size;
  const ctxN = cN.getContext('2d', { willReadFrequently: true });

  ctxA.fillStyle = '#c8c0b4';
  ctxA.fillRect(0, 0, size, size);
  ctxR.fillStyle = 'rgb(212,212,212)';
  ctxR.fillRect(0, 0, size, size);
  ctxN.fillStyle = 'rgb(128,128,255)';
  ctxN.fillRect(0, 0, size, size);

  const rows = 8; // 64px wide x 256px long elongated running-bond porcelain tiles (1:4 architectural proportion)
  const cols = 2;
  const tileH = size / rows;
  const tileW = size / cols;
  const pal = ['#f1ece2', '#ebe5da', '#f4f0e7', '#e8e2d7', '#eee9df'];

  for (let r = 0; r < rows; r++) {
    const y0 = r * tileH;
    const xOff = (r % 2) * (tileW * 0.5);
    for (let c = -1; c <= cols; c++) {
      const x0 = c * tileW + xOff;
      const h = hash2(c * 9.3 + r * 3.1, r * 17.7 + 2.4);
      ctxA.fillStyle = pal[Math.floor(h * pal.length) % pal.length];
      ctxA.fillRect(x0 + 1.5, y0 + 1.5, tileW - 3, tileH - 3);

      // Subtle mineral silk-matte porcelain micro-variation
      const g = ctxA.createLinearGradient(x0, y0, x0 + tileW, y0 + tileH);
      g.addColorStop(0, 'rgba(255,253,248,0.12)');
      g.addColorStop(1, 'rgba(164,154,140,0.08)');
      ctxA.fillStyle = g;
      ctxA.fillRect(x0 + 1.5, y0 + 1.5, tileW - 3, tileH - 3);

      // Realistic matte-satin porcelain roughness (132..156 -> ~0.52-0.61, NEVER mirror-gloss or dark wood!)
      const rv = Math.floor(132 + h * 24);
      ctxR.fillStyle = `rgb(${rv},${rv},${rv})`;
      ctxR.fillRect(x0 + 2, y0 + 2, tileW - 4, tileH - 4);

      ctxN.fillStyle = 'rgb(112,128,248)';
      ctxN.fillRect(x0 + 1.5, y0 + 1.5, 2, tileH - 3);
      ctxN.fillStyle = 'rgb(144,128,248)';
      ctxN.fillRect(x0 + tileW - 3.5, y0 + 1.5, 2, tileH - 3);
      ctxN.fillStyle = 'rgb(128,112,248)';
      ctxN.fillRect(x0 + 1.5, y0 + 1.5, tileW - 3, 2);
      ctxN.fillStyle = 'rgb(128,144,248)';
      ctxN.fillRect(x0 + 1.5, y0 + tileH - 3.5, tileW - 3, 2);
    }
  }

  const maps = {
    map: finalizeTexture(cA, { srgb: true, repeatX, repeatY }),
    roughnessMap: finalizeTexture(cR, { srgb: false, repeatX, repeatY }),
    normalMap: finalizeTexture(cN, { srgb: false, repeatX, repeatY })
  };
  cachedPromenadePorcelainMaps.set(cacheKey, maps);
  return maps;
}

const cachedHighstreetBandedRunnerMaps = new Map();
/**
 * Photo-matched POV-28 1F Highstreet Alternating Dark-Charcoal, Mid-Grey & Warm-Ivory Banded Floor Runner Maps!
 */
export function createHighstreetBandedRunnerMaps(repeatX = 0.18, repeatY = 0.18) {
  const cacheKey = `${repeatX}|${repeatY}`;
  if (cachedHighstreetBandedRunnerMaps.has(cacheKey)) return cachedHighstreetBandedRunnerMaps.get(cacheKey);

  const size = 512;
  const cA = document.createElement('canvas');
  cA.width = cA.height = size;
  const ctxA = cA.getContext('2d', { willReadFrequently: true });

  const cR = document.createElement('canvas');
  cR.width = cR.height = size;
  const ctxR = cR.getContext('2d', { willReadFrequently: true });

  const cN = document.createElement('canvas');
  cN.width = cN.height = size;
  const ctxN = cN.getContext('2d', { willReadFrequently: true });

  ctxA.fillStyle = '#4a4f57';
  ctxA.fillRect(0, 0, size, size);
  ctxR.fillStyle = 'rgb(198,198,198)';
  ctxR.fillRect(0, 0, size, size);
  ctxN.fillStyle = 'rgb(128,128,255)';
  ctxN.fillRect(0, 0, size, size);

  const bands = [
    { col: '#434852', rough: 96 },
    { col: '#848a94', rough: 88 },
    { col: '#ebe5d9', rough: 76 },
    { col: '#8a909a', rough: 88 }
  ];
  const rows = 8;
  const rowH = size / rows;
  const cols = 4;
  const colW = size / cols;

  for (let r = 0; r < rows; r++) {
    const y0 = r * rowH;
    const band = bands[r % bands.length];
    for (let c = 0; c < cols; c++) {
      const x0 = c * colW;
      const h = hash2(c * 11.1, r * 7.3);
      ctxA.fillStyle = band.col;
      ctxA.fillRect(x0 + 1.5, y0 + 1.5, colW - 3, rowH - 3);
      const g = ctxA.createLinearGradient(x0, y0, x0 + colW, y0 + rowH);
      g.addColorStop(0, 'rgba(255,255,255,0.08)');
      g.addColorStop(1, 'rgba(0,0,0,0.08)');
      ctxA.fillStyle = g;
      ctxA.fillRect(x0 + 1.5, y0 + 1.5, colW - 3, rowH - 3);

      const rv = Math.floor(band.rough + (h - 0.5) * 18);
      ctxR.fillStyle = `rgb(${rv},${rv},${rv})`;
      ctxR.fillRect(x0 + 2, y0 + 2, colW - 4, rowH - 4);

      ctxN.fillStyle = 'rgb(128,108,246)';
      ctxN.fillRect(x0 + 1.5, y0 + 1.5, colW - 3, 2);
      ctxN.fillStyle = 'rgb(128,148,246)';
      ctxN.fillRect(x0 + 1.5, y0 + rowH - 3.5, colW - 3, 2);
    }
  }

  const maps = {
    map: finalizeTexture(cA, { srgb: true, repeatX, repeatY }),
    roughnessMap: finalizeTexture(cR, { srgb: false, repeatX, repeatY }),
    normalMap: finalizeTexture(cN, { srgb: false, repeatX, repeatY })
  };
  cachedHighstreetBandedRunnerMaps.set(cacheKey, maps);
  return maps;
}

const cachedCrystalGlassBlockMaps = new Map();
/**
 * Photo-matched POV-32 PARKSON ELITE Backlit Sparkling Architectural Crystal Glass-Block Pilaster Maps!
 */
export function createCrystalGlassBlockMaps(repeatX = 1, repeatY = 1) {
  const cacheKey = `${repeatX}|${repeatY}`;
  if (cachedCrystalGlassBlockMaps.has(cacheKey)) return cachedCrystalGlassBlockMaps.get(cacheKey);

  const size = 512;
  const cA = document.createElement('canvas');
  cA.width = cA.height = size;
  const ctxA = cA.getContext('2d', { willReadFrequently: true });

  const cE = document.createElement('canvas');
  cE.width = cE.height = size;
  const ctxE = cE.getContext('2d', { willReadFrequently: true });

  const cR = document.createElement('canvas');
  cR.width = cR.height = size;
  const ctxR = cR.getContext('2d', { willReadFrequently: true });

  const cN = document.createElement('canvas');
  cN.width = cN.height = size;
  const ctxN = cN.getContext('2d', { willReadFrequently: true });

  ctxA.fillStyle = '#c8b898';
  ctxA.fillRect(0, 0, size, size);
  ctxE.fillStyle = '#3a3022';
  ctxE.fillRect(0, 0, size, size);
  ctxR.fillStyle = 'rgb(176,176,176)';
  ctxR.fillRect(0, 0, size, size);
  ctxN.fillStyle = 'rgb(128,128,255)';
  ctxN.fillRect(0, 0, size, size);

  const cols = 4;
  const rows = 8;
  const bw = size / cols;
  const bh = size / rows;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x0 = c * bw;
      const y0 = r * bh;
      const h = hash2(c * 13.3 + 2.1, r * 19.7 + 5.4);
      const rg = ctxA.createRadialGradient(x0 + bw * 0.5, y0 + bh * 0.5, 4, x0 + bw * 0.5, y0 + bh * 0.5, bw * 0.65);
      rg.addColorStop(0, '#fffdf5');
      rg.addColorStop(0.55, '#f2e6cf');
      rg.addColorStop(1, '#cbb68e');
      ctxA.fillStyle = rg;
      ctxA.fillRect(x0 + 4, y0 + 3, bw - 8, bh - 6);

      // Internal prismatic crystal bevel highlights
      ctxA.strokeStyle = 'rgba(255, 255, 255, 0.85)';
      ctxA.lineWidth = 2.5;
      ctxA.strokeRect(x0 + 8, y0 + 6, bw - 16, bh - 12);

      // Sparkling warm-ivory backlit core emissive map
      const eg = ctxE.createRadialGradient(x0 + bw * 0.5, y0 + bh * 0.5, 3, x0 + bw * 0.5, y0 + bh * 0.5, bw * 0.55);
      eg.addColorStop(0, h > 0.35 ? '#fff8e2' : '#f5e2ba');
      eg.addColorStop(0.6, '#d9bf8c');
      eg.addColorStop(1, '#5c4b34');
      ctxE.fillStyle = eg;
      ctxE.fillRect(x0 + 5, y0 + 4, bw - 10, bh - 8);

      // Glossy crystal glass roughness + pillowed normal bevel
      ctxR.fillStyle = 'rgb(28,28,28)';
      ctxR.fillRect(x0 + 5, y0 + 4, bw - 10, bh - 8);

      ctxN.fillStyle = 'rgb(84,128,240)';
      ctxN.fillRect(x0 + 4, y0 + 3, 6, bh - 6);
      ctxN.fillStyle = 'rgb(172,128,240)';
      ctxN.fillRect(x0 + bw - 10, y0 + 3, 6, bh - 6);
      ctxN.fillStyle = 'rgb(128,84,240)';
      ctxN.fillRect(x0 + 4, y0 + 3, bw - 8, 5);
      ctxN.fillStyle = 'rgb(128,172,240)';
      ctxN.fillRect(x0 + 4, y0 + bh - 8, bw - 8, 5);
    }
  }

  const maps = {
    map: finalizeTexture(cA, { srgb: true, repeatX, repeatY }),
    emissiveMap: finalizeTexture(cE, { srgb: true, repeatX, repeatY }),
    roughnessMap: finalizeTexture(cR, { srgb: false, repeatX, repeatY }),
    normalMap: finalizeTexture(cN, { srgb: false, repeatX, repeatY })
  };
  cachedCrystalGlassBlockMaps.set(cacheKey, maps);
  return maps;
}
