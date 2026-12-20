import * as THREE from 'three';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { internMaterial } from '../engine/materialRegistry.js';

// ============================================================================
// REAL2SIM TRIPLE-A MALAYSIAN SHOPPER & CULTURAL WARDROBE ENGINE
// Petaling Jaya / Bandar Utama / 1 Utama Shopping Centre authentic multicultural
// shopper generator with:
//   - Sculpted 3D draped Tudung / Bawal / Shawl Hijab + Baju Kurung modest wear
//   - Crisp procedural Malaysian Batik Terengganu/Kelantan & Modern Kurta textures
//   - Indian-Malaysian festive Kurta / Salwar Kameez / Draped Zari Dupatta shawls
//   - Everyday PJ smart-casual & Bandar Utama / KPMG office smart-casual w/ ID lanyards
//   - Exact bone-calibrated Malaysian handheld props (1 Utama, Uniqlo, Parkson,
//     Jaya Grocer, Sephora bags; CHAGEE, ZUS, TEALIVE iced cups; slings; backpacks)
//   - Full procedural rig fallback with identical Malaysian garments & accessories
// ============================================================================

const MODEL_SPECS = [
  { key: 'remy',   url: '/models/npc_remy.glb',   gender: 'M', targetH: 1.76 },
  { key: 'claire', url: '/models/npc_claire.glb', gender: 'F', targetH: 1.65 },
  { key: 'david',  url: '/models/npc_david.glb',  gender: 'M', targetH: 1.77 }
];

// Contemporary Malaysian mall casual wardrobe tints (natural matte fabrics — matched to 1 Utama walkthrough!)
export const MATTE_CASUAL_TOP_COLORS = [
  '#ece7df', // warm ivory / breezy white linen
  '#637d99', // chambray slate-blue
  '#6c8268', // sage olive
  '#b89c68', // camel khaki
  '#9c5c66', // dusty terracotta rose
  '#a8c8c0', // mint-sky Uniqlo boxy tee
  '#e6d58a', // butter-yellow cold-mall-AC cardigan/hoodie
  '#384c66', // Uniqlo muted navy
  '#7d323c', // burgundy tee/polo
  '#8c7a6b', // café mocha taupe
  '#c6cbd1', // heather dove grey
  '#d5c7b4'  // oatmeal beige
];

export const MATTE_CASUAL_BOTTOM_COLORS = [
  '#394659', // indigo denim / navy chino
  '#b89d7f', // camel khaki chino
  '#565e68', // slate charcoal trouser
  '#e5ddd0', // linen cream palazzo
  '#545e3d', // olive moss cargo / utility trouser
  '#475569', // dark denim
  '#cbb9a0'  // warm sand chino
];

const MATTE_SNEAKER_COLORS = ['#eceae4', '#76828e', '#c8b49a', '#4f5d70', '#d8cec0'];

// Authentic Tudung / Bawal / Shawl chiffon palette directly matched to 1 Utama walkthrough frames (#163)
const TUDUNG_PALETTE = [
  { name: 'oatmeal_cream',   hex: '#e8dec8', top: '#9d8373', bot: '#e5ddd0', style: 'shawl' },
  { name: 'dusty_rose',      hex: '#c48e96', top: '#e7ddd4', bot: '#4a4146', style: 'shawl' },
  { name: 'sage_celadon',    hex: '#a3b19b', top: '#ece7df', bot: '#3d4740', style: 'shawl' },
  { name: 'olive_moss',      hex: '#545e3d', top: '#e6ded0', bot: '#3a3b42', style: 'bawal' },
  { name: 'champagne_sand',  hex: '#d8c7ae', top: '#324258', bot: '#e3dacb', style: 'shawl' },
  { name: 'warm_taupe',      hex: '#9d8373', top: '#ede5da', bot: '#363840', style: 'shawl' },
  { name: 'dove_grey',       hex: '#b0b4ba', top: '#e2e5ea', bot: '#344052', style: 'shawl' },
  { name: 'matte_charcoal',  hex: '#25272e', top: '#e8e2d6', bot: '#cbb9a0', style: 'bawal', stripedTop: true },
  { name: 'deep_navy',       hex: '#2d3e56', top: '#f0ece4', bot: '#2f3848', style: 'bawal' },
  { name: 'rich_emerald',    hex: '#2e6552', top: '#dfd8ca', bot: '#2d3b38', style: 'shawl' },
  { name: 'heritage_maroon', hex: '#6f2c3c', top: '#6d2534', bot: '#362d34', style: 'bawal' },
  { name: 'dusty_mauve',     hex: '#b38b8c', top: '#e6dfe2', bot: '#463f4c', style: 'shawl' },
  { name: 'printed_cream',   hex: '#e4d8c8', top: '#d6c8b6', bot: '#3e3a38', style: 'shawl', printed: true }
];

const CAP_COLORS = ['#262a33', '#2e4159', '#596654', '#b8a58e', '#75333d'];

// Authentic Malaysian Batik & Modern Baju Melayu / Casual Linen Kurta male outfits
const MALAY_MALE_PALETTE = [
  { pattern: 'batik_indigo_gold',   bot: '#2f3847', songkok: false },
  { pattern: 'batik_emerald_cream', bot: '#3a3f3c', songkok: false },
  { pattern: 'batik_maroon_ochre',  bot: '#34363e', songkok: true  },
  { pattern: 'batik_teal_white',    bot: '#c5b49b', songkok: false },
  { pattern: 'kurta_linen_sage',    bot: '#dfd6c8', songkok: false },
  { pattern: 'kurta_linen_terracotta', bot: '#3c434f', songkok: false },
  { pattern: 'kurta_linen_navy',    bot: '#d2c3ad', songkok: true  },
  { pattern: 'kurta_linen_cream',   bot: '#434d5b', songkok: false }
];

// Authentic Indian-Malaysian Festive Kurta / Salwar Kameez / Saree-Accented Tunic outfits
const INDIAN_PALETTE = [
  { pattern: 'indian_peacock_gold',  bot: '#e4d9c4', dupatta: '#d9a441', dupattaBorder: '#0e6c76' },
  { pattern: 'indian_magenta_gold',  bot: '#e8ddd0', dupatta: '#dfb152', dupattaBorder: '#9a245d' },
  { pattern: 'indian_saffron_gold',  bot: '#3b3330', dupatta: '#942438', dupattaBorder: '#e2b54c' },
  { pattern: 'indian_royal_indigo',  bot: '#dfd6c6', dupatta: '#d89b44', dupattaBorder: '#3a2f76' }
];

// Everyday PJ / 1 Utama Smart-Casual & Bandar Utama / KPMG Office outfits
const OFFICE_PALETTE = [
  { top: '#e8edf2', bot: '#374151', lanyard: '#1d4ed8' }, // crisp white office shirt + KPMG blue lanyard
  { top: '#b9cde2', bot: '#2f3a4a', lanyard: '#9f1239' }, // sky-blue button-down + 1U crimson lanyard
  { top: '#dcd6e6', bot: '#404552', lanyard: '#0f766e' }, // soft lavender shirt + corporate teal lanyard
  { top: '#e2d8cc', bot: '#3d4551', lanyard: '#1e3a8a' }  // warm stone smart-casual + navy lanyard
];

const SHOPPING_BAG_BRANDS = ['1utama', 'uniqlo', 'parkson', 'jayagrocer', 'sephora'];
const DRINK_CUP_BRANDS = ['chagee', 'zus', 'tealive'];
const BACKPACK_COLORS = ['#2e3440', '#384659', '#4c594b', '#6d5d4e', '#433f47'];
const SLING_COLORS = ['#2b303a', '#5b4b3e', '#3e4c44', '#334155', '#78574a'];

// Diverse natural Malaysian skin tint multipliers (subtle, keeps facial features natural!)
const MALAYSIAN_SKIN_TINTS = [
  '#ffffff', // fair Chinese-Malaysian / East Asian
  '#f6e4d6', // light warm ivory-beige
  '#e8c6aa', // warm Malay golden-tan (sawo matang)
  '#d2a482', // rich warm brown Malay / Eurasian
  '#b48262'  // deeper warm Indian-Malaysian tone
];

const MALAYSIAN_HAIR_TINTS = ['#1c1918', '#28201b', '#382a22', '#221e1d'];

export const MALAYSIAN_CULTURE_PROFILES = [
  'tudung_modest',
  'malay_batik_kurta',
  'indian_festive',
  'pj_smart_casual',
  'office_bandar_utama'
];

/**
 * Deterministic Malaysian multicultural shopper profile selector matching real 1 Utama demographics:
 * - ~52% female / ~48% male
 * - Female: ~34% Tudung/Bawal/Shawl + Baju Kurung/Modest, ~13% Indian Salwar/Dupatta,
 *           ~9% Batik Moden blouse, ~12% Bandar Utama office w/ lanyard, ~32% PJ smart-casual
 * - Male:   ~22% Malaysian Batik Shirt / Modern Baju Melayu / Linen Kurta,
 *           ~12% Indian Embroidered Kurta, ~16% Bandar Utama office w/ lanyard, ~50% PJ smart-casual
 */
export function pickMalaysianProfile(seed = 1, forcedGender = null) {
  const s = Math.abs(Math.floor(seed)) || 1;
  // Deterministic well-mixed hash in [0, 1)
  const hash01 = (n) => {
    const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
    return x - Math.floor(x);
  };
  const rGender = hash01(s * 1.13);
  const rCulture = hash01(s * 2.71 + 19.3);
  const rVar = hash01(s * 4.37 + 53.1);
  const rBag = hash01(s * 6.19 + 89.7);
  const rDrink = hash01(s * 8.41 + 127.3);
  const rWear = hash01(s * 10.93 + 173.9);

  const isFemale = forcedGender ? forcedGender === 'F' : rGender < 0.52;
  const modelIdx = isFemale ? 1 : (s % 2 === 0 ? 0 : 2); // 1 = claire (F), 0 = remy (M), 2 = david (M)

  const profile = {
    gender: isFemale ? 'F' : 'M',
    modelIdx,
    culture: 'pj_smart_casual',
    topHex: MATTE_CASUAL_TOP_COLORS[Math.floor(rVar * MATTE_CASUAL_TOP_COLORS.length)],
    botHex: MATTE_CASUAL_BOTTOM_COLORS[Math.floor(hash01(s * 3.17) * MATTE_CASUAL_BOTTOM_COLORS.length)],
    topPattern: null,
    skinTint: MALAYSIAN_SKIN_TINTS[Math.floor(hash01(s * 5.23) * 3)],
    hairTint: MALAYSIAN_HAIR_TINTS[s % MALAYSIAN_HAIR_TINTS.length],
    hasTudung: false,
    tudungHex: null,
    tudungStyle: 'shawl',
    tudungPrinted: false,
    hasModestTunicHem: false,
    hasSongkok: false,
    hasCap: false,
    capHex: CAP_COLORS[s % CAP_COLORS.length],
    hasDupatta: false,
    dupattaHex: null,
    dupattaBorderHex: null,
    hasLanyard: false,
    lanyardHex: '#1d4ed8',
    bagBrand: null,
    drinkBrand: null,
    wearAccessory: null // 'sling' | 'backpack' | null
  };

  if (isFemale) {
    if (rCulture < 0.35) {
      // 1. Tudung / Bawal / Shawl Hijab + Baju Kurung / Modest Contemporary (~35% of female shoppers)
      const tp = TUDUNG_PALETTE[Math.floor(rVar * TUDUNG_PALETTE.length)];
      profile.culture = 'tudung_modest';
      profile.hasTudung = true;
      profile.tudungHex = tp.hex;
      profile.tudungStyle = tp.style;
      profile.tudungPrinted = Boolean(tp.printed);
      profile.hasModestTunicHem = true;
      profile.topHex = tp.top;
      profile.botHex = tp.bot;
      // Subtle Malay skin range (sawo matang / light golden-tan)
      profile.skinTint = MALAYSIAN_SKIN_TINTS[1 + (s % 3)];
      if (tp.stripedTop) {
        profile.topPattern = 'pj_breton_stripe';
      } else if (hash01(s * 9.11) < 0.30) {
        profile.topPattern = ['batik_teal_white', 'pj_tropical_floral', 'batik_emerald_cream', 'batik_maroon_ochre'][s % 4];
      }
    } else if (rCulture < 0.48) {
      // 2. Indian-Malaysian Salwar Kameez / Saree-Accented Tunic + Draped Dupatta (~13% of female)
      const ip = INDIAN_PALETTE[Math.floor(rVar * INDIAN_PALETTE.length)];
      profile.culture = 'indian_festive';
      profile.topPattern = ip.pattern;
      profile.topHex = '#ffffff';
      profile.botHex = ip.bot;
      profile.hasDupatta = true;
      profile.dupattaHex = ip.dupatta;
      profile.dupattaBorderHex = ip.dupattaBorder;
      profile.hasModestTunicHem = true;
      profile.skinTint = MALAYSIAN_SKIN_TINTS[3 + (s % 2)];
    } else if (rCulture < 0.57) {
      // 3. Contemporary Malaysian Batik Moden Blouse (~9% of female)
      const bp = ['batik_indigo_gold', 'batik_teal_white', 'batik_maroon_ochre', 'batik_emerald_cream'][s % 4];
      profile.culture = 'malay_batik_kurta';
      profile.topPattern = bp;
      profile.botHex = ['#dcd4c8', '#333f52', '#c8b49a'][s % 3];
      profile.skinTint = MALAYSIAN_SKIN_TINTS[s % 4];
    } else if (rCulture < 0.69) {
      // 4. Bandar Utama / KPMG / 1 First Avenue Office Smart-Casual (~12% of female)
      const op = OFFICE_PALETTE[Math.floor(rVar * OFFICE_PALETTE.length)];
      profile.culture = 'office_bandar_utama';
      profile.topHex = op.top;
      profile.botHex = op.bot;
      profile.hasLanyard = true;
      profile.lanyardHex = op.lanyard;
      profile.skinTint = MALAYSIAN_SKIN_TINTS[s % 4];
    } else {
      // 5. Everyday PJ / 1 Utama Smart-Casual (Uniqlo tee, striped top, tropical floral blouse)
      profile.culture = 'pj_smart_casual';
      if (rVar < 0.30) {
        profile.topPattern = 'pj_tropical_floral';
      } else if (rVar < 0.58) {
        profile.topPattern = 'pj_breton_stripe';
      }
      profile.skinTint = MALAYSIAN_SKIN_TINTS[s % 3];
    }
  } else {
    // Male shopper profiles
    if (rCulture < 0.22) {
      // 1. Malaysian Batik Shirt & Modern Baju Melayu / Casual Linen Kurta (~22% of male)
      const mp = MALAY_MALE_PALETTE[Math.floor(rVar * MALAY_MALE_PALETTE.length)];
      profile.culture = 'malay_batik_kurta';
      profile.topPattern = mp.pattern;
      profile.botHex = mp.bot;
      profile.hasSongkok = mp.songkok && hash01(s * 7.7) < 0.45;
      profile.skinTint = MALAYSIAN_SKIN_TINTS[1 + (s % 3)];
    } else if (rCulture < 0.34) {
      // 2. Indian-Malaysian Embroidered Festive Kurta (~12% of male)
      const ip = INDIAN_PALETTE[Math.floor(rVar * INDIAN_PALETTE.length)];
      profile.culture = 'indian_festive';
      profile.topPattern = ip.pattern;
      profile.botHex = ip.bot;
      profile.hasDupatta = hash01(s * 8.1) < 0.35;
      profile.dupattaHex = ip.dupatta;
      profile.dupattaBorderHex = ip.dupattaBorder;
      profile.skinTint = MALAYSIAN_SKIN_TINTS[3 + (s % 2)];
    } else if (rCulture < 0.50) {
      // 3. Bandar Utama / KPMG Office Smart-Casual w/ ID Lanyard (~16% of male)
      const op = OFFICE_PALETTE[Math.floor(rVar * OFFICE_PALETTE.length)];
      profile.culture = 'office_bandar_utama';
      profile.topHex = op.top;
      profile.botHex = op.bot;
      profile.hasLanyard = true;
      profile.lanyardHex = op.lanyard;
      profile.skinTint = MALAYSIAN_SKIN_TINTS[s % 4];
    } else {
      // 4. Everyday PJ / 1 Utama Smart-Casual (Uniqlo oversized tee, striped polo, chinos/denim, ~16% baseball cap!)
      profile.culture = 'pj_smart_casual';
      if (rVar < 0.26) {
        profile.topPattern = 'pj_breton_stripe';
      }
      if (hash01(s * 11.43) < 0.18) {
        profile.hasCap = true;
      }
      profile.skinTint = MALAYSIAN_SKIN_TINTS[s % 3];
    }
  }

  // Prevent matching top and bottom hex when solid colored
  if (!profile.topPattern && profile.topHex === profile.botHex) {
    profile.botHex = MATTE_CASUAL_BOTTOM_COLORS[(s + 2) % MATTE_CASUAL_BOTTOM_COLORS.length];
  }

  // Handheld & worn local Malaysian accessories (realistic frequencies matched to 1 Utama walkthrough #163!)
  if (rBag < 0.46) {
    profile.bagBrand = SHOPPING_BAG_BRANDS[Math.floor(hash01(s * 13.7) * SHOPPING_BAG_BRANDS.length)];
  }
  if (rDrink < 0.32) {
    profile.drinkBrand = DRINK_CUP_BRANDS[Math.floor(hash01(s * 17.3) * DRINK_CUP_BRANDS.length)];
  }
  if (!profile.hasDupatta && !profile.hasTudung) {
    if (rWear < 0.40) profile.wearAccessory = 'sling';
    else if (rWear < 0.58) profile.wearAccessory = 'backpack';
  }

  return profile;
}

let preloadedTemplates = [];
let _preloadPromise = null;
let rawWalkClipM = null;
let rawWalkClipF = null;
let rawIdleClip = null;
let sharedExtras = null;

// ============================================================================
// PROCEDURAL MALAYSIAN FABRIC & BRANDED PROP TEXTURE GENERATORS (CACHED ONCE!)
// ============================================================================

function makeCanvas(w, h) {
  if (typeof document !== 'undefined') {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return c;
  }
  return null;
}

function createMatteFabricTexture() {
  const size = 256;
  const canvas = makeCanvas(size, size);
  if (!canvas) return null;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });

  ctx.fillStyle = '#dce0e6';
  ctx.fillRect(0, 0, size, size);

  const img = ctx.getImageData(0, 0, size, size);
  const d = img.data;
  for (let y = 0; y < size; y++) {
    const warp = (y & 1) === 0 ? 4 : -4;
    const crease = Math.sin((y / size) * Math.PI * 4) * 5 + Math.cos((y / size) * Math.PI * 10) * 2.5;
    for (let x = 0; x < size; x++) {
      const weft = (x & 1) === 0 ? 3 : -3;
      const hash = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
      const grain = (hash - Math.floor(hash) - 0.5) * 14;
      const diagWeave = (((x + y) & 3) === 0 ? 3 : -1.5);
      const idx = (y * size + x) * 4;
      const delta = warp + weft + crease + grain + diagWeave;
      d[idx] = Math.max(0, Math.min(255, 220 + delta));
      d[idx + 1] = Math.max(0, Math.min(255, 224 + delta));
      d[idx + 2] = Math.max(0, Math.min(255, 230 + delta));
      d[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 5);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates crisp 256x256 tileable procedural canvases for authentic Malaysian Batik,
 * modern Linen Kurta, Indian Zari Embroidered Kurta/Salwar, PJ Breton Stripes,
 * Tropical Botanical Blouses, and Printed Chiffon Tudung!
 */
function buildCulturalPatternCanvas(patternKey) {
  const size = 256;
  const canvas = makeCanvas(size, size);
  if (!canvas) return null;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });

  // Helper: 5-petal Malaysian Bunga Raya / Batik floral motif
  const drawBatikFlower = (cx, cy, r, petalCol, coreCol, outlineCol) => {
    ctx.save();
    ctx.translate(cx, cy);
    for (let k = 0; k < 5; k++) {
      ctx.save();
      ctx.rotate((k * Math.PI * 2) / 5);
      ctx.beginPath();
      ctx.ellipse(0, -r * 0.58, r * 0.34, r * 0.54, 0, 0, Math.PI * 2);
      ctx.fillStyle = petalCol;
      ctx.fill();
      ctx.strokeStyle = outlineCol;
      ctx.lineWidth = 1.6;
      ctx.stroke();
      // Fine batik vein line
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.2);
      ctx.lineTo(0, -r * 0.85);
      ctx.strokeStyle = coreCol;
      ctx.lineWidth = 1.1;
      ctx.stroke();
      ctx.restore();
    }
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.22, 0, Math.PI * 2);
    ctx.fillStyle = coreCol;
    ctx.fill();
    // Canting isen stipple dots around flower
    ctx.fillStyle = outlineCol;
    for (let k = 0; k < 10; k++) {
      const a = (k * Math.PI * 2) / 10;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * r * 1.18, Math.sin(a) * r * 1.18, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  };

  const drawLeaf = (x, y, angle, len, col, veinCol) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(len * 0.5, -len * 0.36, len, 0);
    ctx.quadraticCurveTo(len * 0.5, len * 0.36, 0, 0);
    ctx.fillStyle = col;
    ctx.fill();
    ctx.strokeStyle = veinCol;
    ctx.lineWidth = 1.1;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(len * 0.88, 0);
    ctx.stroke();
    ctx.restore();
  };

  if (patternKey === 'batik_indigo_gold') {
    ctx.fillStyle = '#1f365c';
    ctx.fillRect(0, 0, size, size);
    // Subtle canting wax-crackle diagonal mesh
    ctx.strokeStyle = 'rgba(218, 174, 88, 0.22)';
    ctx.lineWidth = 1.2;
    for (let i = -size; i < size * 2; i += 32) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + size, size);
      ctx.stroke();
    }
    // Flowing batik vine scrolls
    ctx.strokeStyle = '#d9a74c';
    ctx.lineWidth = 2.4;
    for (let row = 0; row < 2; row++) {
      const oy = row * 128 + 64;
      ctx.beginPath();
      ctx.moveTo(0, oy);
      ctx.bezierCurveTo(64, oy - 48, 192, oy + 48, 256, oy);
      ctx.stroke();
    }
    for (const [fx, fy, fr] of [[48, 56, 24], [176, 56, 20], [112, 184, 25], [240, 184, 20], [0, 184, 20]]) {
      drawLeaf(fx - 26, fy + 10, -0.5, 26, '#305787', '#e9c87a');
      drawLeaf(fx + 14, fy - 12, 0.6, 24, '#305787', '#e9c87a');
      drawBatikFlower(fx, fy, fr, '#dfa848', '#f6ebd5', '#f3dfae');
    }
  } else if (patternKey === 'batik_emerald_cream') {
    ctx.fillStyle = '#1d5d48';
    ctx.fillRect(0, 0, size, size);
    // Diagonal Parang / fern ribbon bands
    for (let d = -size; d < size * 2; d += 64) {
      ctx.save();
      ctx.strokeStyle = '#e9dec8';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      for (let t = 0; t <= size; t += 16) {
        const px = d + t;
        const py = t + Math.sin(t * 0.08) * 10;
        if (t === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();
    }
    for (let y = 32; y < size; y += 64) {
      for (let x = 32; x < size; x += 64) {
        const shift = ((y / 64) % 2) * 32;
        drawLeaf((x + shift) % size, y, -0.78, 28, '#cba14f', '#f4ead6');
        drawBatikFlower((x + shift + 28) % size, (y + 24) % size, 15, '#eee4cf', '#c9993c', '#f5eedc');
      }
    }
  } else if (patternKey === 'batik_maroon_ochre') {
    ctx.fillStyle = '#6f2233';
    ctx.fillRect(0, 0, size, size);
    // Pucuk rebung (Malaysian bamboo shoot) chevrons + heritage medallions
    ctx.strokeStyle = '#df9a49';
    ctx.lineWidth = 2.0;
    for (let y = 0; y < size; y += 64) {
      ctx.beginPath();
      for (let x = 0; x <= size; x += 32) {
        ctx.lineTo(x, y + (x % 64 === 0 ? 12 : 42));
      }
      ctx.stroke();
    }
    for (const [fx, fy, r] of [[64, 64, 24], [192, 64, 24], [128, 192, 24], [0, 192, 24], [256, 192, 24]]) {
      drawBatikFlower(fx, fy, r, '#e09b4a', '#f2dec2', '#f3d4a4');
      drawLeaf(fx - 28, fy, -0.35, 24, '#923544', '#f0cf99');
    }
  } else if (patternKey === 'batik_teal_white') {
    ctx.fillStyle = '#1f6775';
    ctx.fillRect(0, 0, size, size);
    // Modern KL contemporary lattice + crisp white/coral botanical leaves
    ctx.strokeStyle = 'rgba(241, 246, 246, 0.28)';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < size; i += 32) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, size);
      ctx.moveTo(0, i);
      ctx.lineTo(size, i);
      ctx.stroke();
    }
    for (const [fx, fy] of [[44, 48], [172, 48], [108, 176], [236, 176]]) {
      drawLeaf(fx - 20, fy + 16, -0.7, 34, '#f0f5f4', '#2c7e8c');
      drawLeaf(fx + 10, fy - 14, 0.85, 30, '#e39e72', '#f7efe6');
      drawBatikFlower(fx, fy, 17, '#f2f7f6', '#df9668', '#b8dce0');
    }
  } else if (patternKey.startsWith('kurta_linen_')) {
    const baseCols = {
      kurta_linen_sage: ['#7f9680', '#a9bca8', '#e2e8de'],
      kurta_linen_terracotta: ['#b56c54', '#d1927a', '#f0ddd2'],
      kurta_linen_navy: ['#324766', '#556e91', '#d8e1ec'],
      kurta_linen_cream: ['#e3dacb', '#cfc2ae', '#f6f1e7']
    };
    const [bg, slub, trim] = baseCols[patternKey] || baseCols.kurta_linen_sage;
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, size, size);
    // Authentic slubbed casual linen weave
    for (let y = 0; y < size; y += 3) {
      ctx.fillStyle = (y % 6 === 0) ? slub : 'rgba(255,255,255,0.08)';
      ctx.globalAlpha = 0.25;
      ctx.fillRect(0, y, size, 1.4);
    }
    for (let x = 0; x < size; x += 5) {
      ctx.fillStyle = trim;
      ctx.globalAlpha = 0.12;
      ctx.fillRect(x, 0, 1.2, size);
    }
    ctx.globalAlpha = 1.0;
    // Delicate tonal vertical geometric embroidery stitch columns
    ctx.strokeStyle = trim;
    ctx.lineWidth = 1.4;
    for (let x = 64; x < size; x += 128) {
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, size);
      ctx.stroke();
    }
    ctx.setLineDash([]);
  } else if (patternKey.startsWith('indian_')) {
    const palettes = {
      indian_peacock_gold: ['#0f6e78', '#e5bc52', '#198b96'],
      indian_magenta_gold: ['#9b245e', '#ebc76a', '#bd3c7b'],
      indian_saffron_gold: ['#c97d22', '#f1d277', '#9c2536'],
      indian_royal_indigo: ['#3c317a', '#e6bd56', '#574a9e']
    };
    const [bg, gold, accent] = palettes[patternKey] || palettes.indian_peacock_gold;
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, size, size);
    // Silk sheen horizontal micro-slub
    ctx.fillStyle = 'rgba(255, 248, 220, 0.08)';
    for (let y = 0; y < size; y += 4) ctx.fillRect(0, y, size, 1.2);
    // Woven antique-gold zari diamond lattice & ethnic buti motifs
    ctx.strokeStyle = gold;
    ctx.lineWidth = 1.5;
    for (let y = 24; y < size; y += 48) {
      for (let x = 24; x < size; x += 48) {
        const ox = ((y / 48) % 2) * 24;
        const px = (x + ox) % size;
        ctx.beginPath();
        ctx.moveTo(px, y - 9);
        ctx.lineTo(px + 7, y);
        ctx.lineTo(px, y + 9);
        ctx.lineTo(px - 7, y);
        ctx.closePath();
        ctx.fillStyle = accent;
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(px, y, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = gold;
        ctx.fill();
      }
    }
    // Rich horizontal woven gold zari border band
    ctx.fillStyle = gold;
    ctx.fillRect(0, size - 26, size, 4);
    ctx.fillRect(0, size - 10, size, 3);
    ctx.strokeStyle = gold;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    for (let x = 0; x <= size; x += 16) {
      ctx.lineTo(x, size - 18 + (x % 32 === 0 ? -4 : 4));
    }
    ctx.stroke();
  } else if (patternKey === 'pj_breton_stripe') {
    // Classic Uniqlo / PJ casual crisp cream & navy horizontal fine stripes
    ctx.fillStyle = '#ece6dc';
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = '#33445c';
    for (let y = 0; y < size; y += 18) {
      ctx.fillRect(0, y, size, 6);
    }
  } else if (patternKey === 'pj_tropical_floral') {
    // Contemporary PJ floral blouse (seen in sheet_12 #147 & sheet_18 #220)
    ctx.fillStyle = '#2d4056';
    ctx.fillRect(0, 0, size, size);
    for (const [fx, fy] of [[42, 46], [164, 62], [96, 152], [218, 188], [34, 214]]) {
      drawLeaf(fx - 18, fy + 8, -0.5, 24, '#6e9478', '#d5e4d6');
      drawLeaf(fx + 10, fy - 12, 0.7, 22, '#5a8268', '#d5e4d6');
      drawBatikFlower(fx, fy, 14, '#e6b8ba', '#f5e4b8', '#f2e8e6');
    }
  } else if (patternKey === 'tudung_floral_cream') {
    // Delicate printed Malaysian satin/chiffon tudung (seen in sheet_02 #027/#028!)
    ctx.fillStyle = '#e5dacb';
    ctx.fillRect(0, 0, size, size);
    for (const [fx, fy] of [[48, 52], [176, 48], [112, 168], [232, 192]]) {
      drawLeaf(fx - 20, fy + 10, -0.55, 26, '#9c8c7c', '#c8b8a6');
      drawBatikFlower(fx, fy, 15, '#c29a94', '#7e635a', '#dfd0c2');
    }
  } else {
    ctx.fillStyle = '#dcd4c8';
    ctx.fillRect(0, 0, size, size);
  }

  return canvas;
}

function getCulturalPatternCanvas(patternKey) {
  const ex = initSharedExtras();
  if (ex.patternCanvasCache.has(patternKey)) return ex.patternCanvasCache.get(patternKey);
  const c = buildCulturalPatternCanvas(patternKey);
  ex.patternCanvasCache.set(patternKey, c);
  return c;
}

function getCulturalPatternTexture(patternKey, repeatX = 2, repeatY = 2) {
  const ex = initSharedExtras();
  const key = `patTex_${patternKey}_${repeatX}_${repeatY}`;
  if (ex.texCache.has(key)) return ex.texCache.get(key);
  const c = getCulturalPatternCanvas(patternKey);
  if (!c) return ex.matteFabricTex;
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  ex.texCache.set(key, tex);
  return tex;
}

/**
 * Generates crisp 256x256 branded Malaysian shopping bag textures:
 * 1 Utama, Uniqlo, Parkson, Jaya Grocer, Sephora!
 */
function createBrandedBagTexture(brand) {
  const w = 256;
  const h = 256;
  const canvas = makeCanvas(w, h);
  if (!canvas) return null;
  const ctx = canvas.getContext('2d');

  if (brand === 'uniqlo') {
    // Classic crisp white Uniqlo paper carrier bag with iconic red square logo
    ctx.fillStyle = '#f4f2ee';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#d4d0c8';
    ctx.fillRect(0, 0, w, 12);
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(w / 2 - 44, h / 2 - 46, 88, 88);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 28px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('UNI', w / 2, h / 2 - 8);
    ctx.fillText('QLO', w / 2, h / 2 + 26);
  } else if (brand === '1utama') {
    // Signature 1 Utama champagne-cream & burgundy-gold carrier bag
    ctx.fillStyle = '#efe6d5';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#7c1d34';
    ctx.fillRect(0, 0, w, 24);
    ctx.fillRect(0, h - 18, w, 18);
    ctx.strokeStyle = '#c89b3c';
    ctx.lineWidth = 4;
    ctx.strokeRect(18, 38, w - 36, h - 72);
    ctx.fillStyle = '#7c1d34';
    ctx.font = 'bold 46px serif';
    ctx.textAlign = 'center';
    ctx.fillText('1U', w / 2, h / 2 + 4);
    ctx.fillStyle = '#4a3728';
    ctx.font = 'bold 17px sans-serif';
    ctx.fillText('1 UTAMA', w / 2, h / 2 + 34);
  } else if (brand === 'parkson') {
    // Parkson warm ivory & heritage forest-emerald bag
    ctx.fillStyle = '#e9e2d2';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#1b5e4a';
    ctx.fillRect(0, h / 2 - 36, w, 72);
    ctx.fillStyle = '#e4c272';
    ctx.fillRect(0, h / 2 - 38, w, 4);
    ctx.fillRect(0, h / 2 + 34, w, 4);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 27px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('PARKSON', w / 2, h / 2 + 10);
  } else if (brand === 'jayagrocer') {
    // Jaya Grocer fresh emerald & warm kraft eco-tote
    ctx.fillStyle = '#c7a477';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#166534';
    ctx.fillRect(0, 0, w, 46);
    ctx.beginPath();
    ctx.arc(w / 2, h / 2 + 10, 56, 0, Math.PI * 2);
    ctx.fillStyle = '#166534';
    ctx.fill();
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 21px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('JAYA', w / 2, h / 2 + 4);
    ctx.fillStyle = '#fde047';
    ctx.font = 'bold 17px sans-serif';
    ctx.fillText('GROCER', w / 2, h / 2 + 26);
  } else {
    // Sephora iconic black-and-white vertical stripes
    ctx.fillStyle = '#f5f5f4';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#1c1d22';
    for (let x = 0; x < w; x += 32) {
      ctx.fillRect(x, 0, 16, h);
    }
    ctx.fillStyle = '#141519';
    ctx.fillRect(24, h / 2 - 28, w - 48, 56);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 24px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('SEPHORA', w / 2, h / 2 + 9);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates crisp 128x128 Malaysian boba/coffee drink cup textures:
 * CHAGEE, ZUS COFFEE, TEALIVE!
 */
function createDrinkCupTexture(brand) {
  const w = 128;
  const h = 128;
  const canvas = makeCanvas(w, h);
  if (!canvas) return null;
  const ctx = canvas.getContext('2d');

  if (brand === 'chagee') {
    // Signature CHAGEE cream & burgundy Chinoiserie floral tea cup
    ctx.fillStyle = '#f3eadb';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#8b1e33';
    ctx.fillRect(0, 0, w, 16);
    ctx.fillRect(0, h - 18, w, 18);
    ctx.strokeStyle = '#c94c5b';
    ctx.lineWidth = 2;
    for (let x = 16; x < w; x += 32) {
      ctx.beginPath();
      ctx.arc(x, 42, 9, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.fillStyle = '#8b1e33';
    ctx.font = 'bold 17px serif';
    ctx.textAlign = 'center';
    ctx.fillText('CHAGEE', w / 2, h / 2 + 12);
  } else if (brand === 'zus') {
    // Signature ZUS COFFEE deep royal blue & crisp white cup
    ctx.fillStyle = '#163578';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, h / 2 - 22, w, 44);
    ctx.fillStyle = '#163578';
    ctx.font = 'bold 22px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('ZUS', w / 2, h / 2 + 2);
    ctx.font = 'bold 10px sans-serif';
    ctx.fillText('COFFEE', w / 2, h / 2 + 15);
  } else {
    // TEALIVE purple & cream milk tea cup with dark boba pearls along the bottom
    ctx.fillStyle = '#dfd0bc';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#5b21b6';
    ctx.fillRect(0, 22, w, 42);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 15px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('tealive', w / 2, 48);
    // Boba pearls at base
    ctx.fillStyle = '#261a14';
    for (let x = 8; x < w; x += 14) {
      ctx.beginPath();
      ctx.arc(x, h - 12 - ((x * 7) % 12), 5.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createDupattaTexture(baseHex, borderHex) {
  const size = 128;
  const canvas = makeCanvas(size, size);
  if (!canvas) return null;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);
  // Subtle shimmering zari border along left & right edges (U = 0..0.14 and 0.86..1.0)
  ctx.fillStyle = borderHex;
  ctx.fillRect(0, 0, 16, size);
  ctx.fillRect(size - 16, 0, 16, size);
  ctx.fillStyle = '#f2d06b';
  ctx.fillRect(14, 0, 4, size);
  ctx.fillRect(size - 18, 0, 4, size);
  ctx.fillRect(3, 0, 2, size);
  ctx.fillRect(size - 5, 0, 2, size);
  // Subtle scattered golden motifs
  ctx.fillStyle = 'rgba(245, 215, 118, 0.45)';
  for (let y = 16; y < size; y += 28) {
    for (let x = 32; x < size - 24; x += 28) {
      ctx.beginPath();
      ctx.arc(x, y, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createLanyardBadgeTexture(accentHex) {
  const w = 64;
  const h = 96;
  const canvas = makeCanvas(w, h);
  if (!canvas) return null;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#f5f6f8';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = accentHex;
  ctx.fillRect(0, 0, w, 20);
  ctx.fillStyle = '#cbd5e1';
  ctx.fillRect(16, 28, 32, 34);
  ctx.fillStyle = '#475569';
  ctx.fillRect(12, 70, 40, 5);
  ctx.fillStyle = '#94a3b8';
  ctx.fillRect(18, 80, 28, 4);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createNpcShadowTexture() {
  const size = 128;
  const canvas = makeCanvas(size, size);
  if (!canvas) return null;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(size * 0.5, size * 0.5, 2, size * 0.5, size * 0.5, size * 0.5);
  grad.addColorStop(0.0, 'rgba(8, 10, 16, 0.72)');
  grad.addColorStop(0.45, 'rgba(8, 10, 16, 0.36)');
  grad.addColorStop(0.78, 'rgba(8, 10, 16, 0.10)');
  grad.addColorStop(1.0, 'rgba(8, 10, 16, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Recolors a GLB clothing texture either with a solid matte hex OR with a tiled
 * procedural Malaysian Batik / Indian Zari / Striped / Floral fabric pattern while
 * strictly preserving original 3D crease luminance, skin tones, eyes, and warm hair!
 */
function getRecoloredDarkClothingTexture(baseMap, hexColor, isCombinedBody = false, patternKey = null) {
  const ex = initSharedExtras();
  if (!baseMap || !baseMap.image) {
    return patternKey ? getCulturalPatternTexture(patternKey, 3, 3) : ex.matteFabricTex;
  }
  const cacheKey = `rc2_${baseMap.uuid}_${patternKey || hexColor}_${isCombinedBody ? 'body' : 'cloth'}`;
  if (ex.texCache.has(cacheKey)) return ex.texCache.get(cacheKey);

  try {
    const srcImg = baseMap.image;
    const w = Math.min(512, srcImg.naturalWidth || srcImg.width || 256);
    const h = Math.min(512, srcImg.naturalHeight || srcImg.height || 256);
    if (w <= 0 || h <= 0) return ex.matteFabricTex;

    const canvas = makeCanvas(w, h);
    if (!canvas) return ex.matteFabricTex;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(srcImg, 0, 0, w, h);

    const imgData = ctx.getImageData(0, 0, w, h);
    const data = imgData.data;

    let patData = null;
    let patSize = 256;
    if (patternKey) {
      const patCanvas = getCulturalPatternCanvas(patternKey);
      if (patCanvas) {
        patSize = patCanvas.width;
        patData = patCanvas.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, patSize, patSize).data;
      }
    }

    const target = new THREE.Color(hexColor || '#dcd4c8');
    const tr = Math.round(target.r * 255);
    const tg = Math.round(target.g * 255);
    const tb = Math.round(target.b * 255);

    // Tile repetition density on garment UV (higher repeat keeps batik flowers crisp & realistic scale!)
    const tileScale = patternKey && patternKey.startsWith('pj_breton') ? 3 : 2;

    for (let y = 0; y < h; y++) {
      const warp = (y & 1) === 0 ? 3 : -3;
      const py = (y * tileScale) % patSize;
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];

        // ONLY protect skin/hair/eyes on combined body+clothing atlases (remy Body).
        // Dedicated clothing meshes (Wolf3D_Outfit_Bottom/Top, Ch28_Pants/Hoody, Tops/Bottoms)
        // are 100% fabric — never skip purple/orange leggings stripes as 'skin' or 'warm hair'!
        if (isCombinedBody) {
          const isSkin = r > g + 8 && r > 64;
          const isWarmHair = r > b + 12 && r > 52;
          const isBrightEye = r > 180 && g > 180 && b > 180;
          if (isSkin || isWarmHair || isBrightEye) continue;
        }

        let pr = tr;
        let pg = tg;
        let pb = tb;
        if (patData) {
          const px = (x * tileScale) % patSize;
          const pi = (py * patSize + px) * 4;
          pr = patData[pi];
          pg = patData[pi + 1];
          pb = patData[pi + 2];
        }

        if (!isCombinedBody) {
          // Uniform tailored matte fabric recolor/pattern with gentle normalized crease shading
          // (completely eliminates striped athletic legging patterns while keeping realistic cloth folds!)
          const weft = (x & 1) === 0 ? 2 : -2;
          const lum255 = (r * 0.299 + g * 0.587 + b * 0.114) / 255;
          const shade = patData
            ? Math.max(0.80, Math.min(1.10, 0.84 + (lum255 - 0.35) * 0.28))
            : Math.max(0.84, Math.min(1.07, 0.90 + (lum255 - 0.38) * 0.22));
          const grain = ((((x * 17 + y * 31) & 7) - 3.5) * 1.5) + (warp >> 1) + weft;
          data[i] = Math.max(0, Math.min(255, Math.round(pr * shade + grain)));
          data[i + 1] = Math.max(0, Math.min(255, Math.round(pg * shade + grain)));
          data[i + 2] = Math.max(0, Math.min(255, Math.round(pb * shade + grain)));
        } else {
          const maxC = Math.max(r, g, b);
          const minC = Math.min(r, g, b);
          const isNeutralDarkCloth = (maxC - minC) < 16 && r < 65 && g < 65 && b < 65;
          if (isNeutralDarkCloth) {
            const weft = (x & 1) === 0 ? 3 : -3;
            const lum = Math.min(1, (r * 0.299 + g * 0.587 + b * 0.114) / 65);
            const shade = 0.84 + lum * 0.28;
            const grain = ((((x * 17 + y * 31) & 7) - 3.5) * 2.0) + warp + weft;
            data[i] = Math.max(0, Math.min(255, Math.round(pr * shade + grain)));
            data[i + 1] = Math.max(0, Math.min(255, Math.round(pg * shade + grain)));
            data[i + 2] = Math.max(0, Math.min(255, Math.round(pb * shade + grain)));
          }
        }
      }
    }
    ctx.putImageData(imgData, 0, 0);

    const tex = new THREE.CanvasTexture(canvas);
    tex.flipY = baseMap.flipY;
    tex.wrapS = baseMap.wrapS;
    tex.wrapT = baseMap.wrapT;
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    ex.texCache.set(cacheKey, tex);
    return tex;
  } catch {
    return patternKey ? getCulturalPatternTexture(patternKey, 3, 3) : ex.matteFabricTex;
  }
}

// ============================================================================
// SCULPTED 3D MALAYSIAN GARMENT & ACCESSORY GEOMETRIES (ALL IN EXACT METERS!)
// ============================================================================

function mergeCleanGeos(geos) {
  const prepared = geos.map((src) => {
    const g = src.index ? src.toNonIndexed() : src.clone();
    if (!g.attributes.normal) g.computeVertexNormals();
    if (!g.attributes.uv) {
      g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    }
    return g;
  });
  const merged = mergeGeometries(prepared, false);
  for (const g of prepared) g.dispose();
  return merged;
}

/**
 * Sculpted 3D Malaysian Tudung / Hijab Head Cowl + Neck Wrap (modeled in exact Head-bone meters).
 * Uses polar face-opening parameterization around +Z so eyes, nose, and mouth remain 100% clear
 * while forehead rim, temples, ears, chin wrap, hair bun (sanggul), and neck are seamlessly covered!
 */
function createTudungHeadGeometry() {
  const segA = 28; // around face opening
  const segT = 12; // from face opening rim back over crown & nape
  const positions = [];
  const uvs = [];
  const indices = [];

  // Head-center reference in Claire's normalized Head-bone meter frame:
  // Wolf3D_Head is X: ±0.085, Y: -0.119..+0.173, Z: -0.080..+0.127 (eyes at Y:+0.05..0.09, Z:+0.089)
  const cx = 0.0;
  const cy = 0.068;
  const cz = 0.010;

  for (let it = 0; it <= segT; it++) {
    const t = it / segT;
    for (let ia = 0; ia <= segA; ia++) {
      const a = (ia / segA) * Math.PI * 2; // 0 = top brow, PI/2 = left cheek, PI = chin, 3PI/2 = right cheek
      const sinA = Math.sin(a);
      const cosA = Math.cos(a);

      // Clean oval face window opening angle around +Z:
      // Keeps eyes (Y:+0.05..0.09, Z:+0.089), cheeks (|X|<=0.068), nose, and chin 100% unobstructed
      // while framing the forehead hairline, temples, ears, jaw, and back of skull seamlessly!
      const openTheta = 0.98 - 0.14 * cosA + 0.10 * Math.pow(sinA, 2);
      const theta = THREE.MathUtils.lerp(openTheta, Math.PI, t);
      const sinTh = Math.sin(theta);
      const cosTh = Math.cos(theta);

      // Cranial radii clearing skull cleanly by ~1.3cm + subtle back hair-bun (sanggul) volume!
      const rx = 0.105;
      const ry = 0.123;
      const rz = 0.112;

      // Subtle chiffon drape flare near lower jaw/sides and gentle back bun fullness
      const isLowerBack = Math.max(0, -cosA) * Math.sin(t * Math.PI);
      const sanggul = Math.exp(-Math.pow((t - 0.78) / 0.22, 2)) * Math.max(0, -cosA * 0.4 + 0.6) * 0.018;
      const chinTuck = Math.max(0, -cosA) * (1 - t) * 0.010;
      const foldWave = Math.sin(a * 4.0 + t * 5.0) * 0.0026 * Math.sin(t * Math.PI);

      // Slight graceful outward roll right at the front face-framing hem (t = 0)
      const rimFlare = t < 0.15 ? (1 - t / 0.15) * 0.004 : 0;

      const x = cx + sinTh * sinA * (rx + rimFlare + foldWave);
      const y = cy + sinTh * cosA * (ry + rimFlare) - isLowerBack * 0.016 - chinTuck;
      const z = cz + cosTh * (rz + sanggul);

      positions.push(x, y, z);
      uvs.push(ia / segA, t);
    }
  }

  for (let it = 0; it < segT; it++) {
    for (let ia = 0; ia < segA; ia++) {
      const a = it * (segA + 1) + ia;
      const b = a + 1;
      const c = a + (segA + 1);
      const d = c + 1;
      indices.push(a, c, b);
      indices.push(b, c, d);
    }
  }

  const cowlGeo = new THREE.BufferGeometry();
  cowlGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  cowlGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  cowlGeo.setIndex(indices);
  cowlGeo.computeVertexNormals();

  // Seamless neck/throat chiffon wrap strictly below chin (top = -0.028m) connecting into Spine2 drape
  const neckGeo = new THREE.CylinderGeometry(0.074, 0.102, 0.112, 18, 3, false);
  neckGeo.scale(1.0, 1.0, 0.94);
  neckGeo.translate(0, -0.084, -0.006);

  const merged = mergeCleanGeos([cowlGeo, neckGeo]);
  cowlGeo.dispose();
  neckGeo.dispose();
  return merged;
}

/**
 * Sculpted 3D Malaysian Tudung Chest & Shoulder Drape Cape (modeled in exact Spine2-bone meters).
 * - 'shawl': Graceful flowing asymmetrical selendang/shawl drape over shoulders & upper chest
 * - 'bawal': Crisp classic Malaysian bawal triangular V-point front & back drape
 * Carefully clears outer arms so walking arm swing NEVER clips the scarf!
 */
function createTudungDrapeGeometry(style = 'shawl') {
  const segA = 32;
  const segV = 10;
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let iv = 0; iv <= segV; iv++) {
    const v = iv / segV; // 0 = neck collar top, 1 = lower chest/back chiffon hem
    for (let ia = 0; ia <= segA; ia++) {
      const a = (ia / segA) * Math.PI * 2; // 0 = front chest (+Z), PI/2 = left shoulder (+X), PI = back (-Z)
      const sinA = Math.sin(a);
      const cosA = Math.cos(a);

      // Collar sits flush around neck (+0.135m above Spine2), expands over collarbone/chest,
      // stays strictly inside arm swing envelope (rx <= 0.195m at outer shoulder!)
      const rxTop = 0.098;
      const rzTop = 0.094;
      const rxBot = style === 'bawal' ? 0.188 : 0.198;
      const rzFrontBot = 0.158; // clears chest front (+0.134m) cleanly by ~2.4cm!
      const rzBackBot = 0.108;  // clears upper back (-0.073m) cleanly by ~3.5cm!

      // Curved shoulder ease (expands quickly over shoulders then drapes softly downward)
      const ease = Math.pow(v, 0.58);
      const rx = THREE.MathUtils.lerp(rxTop, rxBot, ease);
      const rz = cosA >= 0
        ? THREE.MathUtils.lerp(rzTop, rzFrontBot, ease)
        : THREE.MathUtils.lerp(rzTop, rzBackBot, ease);

      // Hem drop profile: longer on front chest & upper back, gracefully shorter over outer arms!
      const frontAmt = Math.max(0, cosA);
      const backAmt = Math.max(0, -cosA);
      const sideAmt = Math.abs(sinA);
      let dropLen;
      if (style === 'bawal') {
        // Iconic pointed triangular bawal V-drape front & subtle V back
        dropLen = 0.145 + Math.pow(frontAmt, 1.45) * 0.195 + Math.pow(backAmt, 1.4) * 0.145 - sideAmt * 0.045;
      } else {
        // Flowing asymmetrical Malaysian shawl/selendang (longer soft cascade on front-left side)
        const asym = Math.max(0, sinA * 0.65 + cosA * 0.75) * 0.065;
        dropLen = 0.150 + frontAmt * 0.165 + backAmt * 0.135 + asym - sideAmt * 0.035;
      }

      // Delicate chiffon vertical pleat ripples
      const pleat = Math.sin(a * 7.0 + (style === 'shawl' ? 0.8 : 0)) * 0.0055 * v;
      const x = sinA * (rx + pleat);
      const z = cosA * (rz + pleat) + 0.004;
      const y = 0.138 - v * dropLen;

      positions.push(x, y, z);
      uvs.push(ia / segA, v);
    }
  }

  for (let iv = 0; iv < segV; iv++) {
    for (let ia = 0; ia < segA; ia++) {
      const a = iv * (segA + 1) + ia;
      const b = a + 1;
      const c = a + (segA + 1);
      const d = c + 1;
      indices.push(a, b, c);
      indices.push(b, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Tailored Baju Kurung / Modest Tunic Hem (closed upper waist join, tapered feminine waist-to-hip A-line)
 * used on the procedural fallback rig.
 */
function createModestTunicHemGeometry(fullLength = false) {
  const segA = 24;
  const slices = fullLength
    ? [
        [0.14, 0.112, 0.088, 0.014],
        [0.09, 0.142, 0.106, 0.012],
        [0.02, 0.172, 0.122, 0.010],
        [-0.08, 0.194, 0.132, 0.008],
        [-0.24, 0.210, 0.136, 0.004],
        [-0.48, 0.224, 0.142, 0.000],
        [-0.76, 0.240, 0.148, -0.004]
      ]
    : [
        [0.14, 0.112, 0.088, 0.014],
        [0.08, 0.144, 0.108, 0.012],
        [0.00, 0.176, 0.124, 0.010],
        [-0.10, 0.196, 0.134, 0.008],
        [-0.20, 0.208, 0.138, 0.006]
      ];
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let iv = 0; iv < slices.length; iv++) {
    const v = iv / (slices.length - 1);
    const [y, rx, rz, cz] = slices[iv];
    for (let ia = 0; ia <= segA; ia++) {
      const a = (ia / segA) * Math.PI * 2;
      const sinA = Math.sin(a);
      const cosA = Math.cos(a);
      const pleat = Math.sin(a * 8.0) * (fullLength ? 0.006 : 0.003) * v;
      const ventLift = !fullLength && v > 0.72 ? Math.pow(Math.abs(sinA), 6) * 0.024 * ((v - 0.72) / 0.28) : 0;
      positions.push(sinA * (rx + pleat), y + ventLift, cosA * (rz + pleat) + cz);
      uvs.push((ia / segA) * 2.0, v * (fullLength ? 2.4 : 0.9));
    }
  }
  const ringStride = segA + 1;
  for (let iv = 0; iv < slices.length - 1; iv++) {
    for (let ia = 0; ia < segA; ia++) {
      const a = iv * ringStride + ia;
      const b = a + 1;
      const c = a + ringStride;
      const d = c + 1;
      indices.push(a, b, c);
      indices.push(b, d, c);
    }
  }
  // Close top waist rim to prevent any hollow air gap from elevated cameras
  const capCenterIdx = positions.length / 3;
  positions.push(0, slices[0][0] - 0.005, slices[0][3]);
  uvs.push(0.5, 0);
  for (let ia = 0; ia < segA; ia++) {
    indices.push(capCenterIdx, ia + 1, ia);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * TRUE SKELETALLY SKINNED Baju Kurung Moden Tunic (walking) & Flowing Kain Kurung Skirt (idle)
 * sculpted directly in npc_claire.glb bind-pose coordinates from exact vertex cross-section slices
 * and bound to Spine / Hips / LeftUpLeg / RightUpLeg (/ LeftLeg / RightLeg):
 * - Top rim tucks snugly INSIDE Wolf3D_Outfit_Top waist (y=1.17, rx=0.098, closed cap -> ZERO air gap!)
 * - Thigh hem smoothly follows BOTH legs during walking strides (ZERO thigh poke-through!)
 */
function getSkinnedBajuKurungGeometry(skeleton, fullLength = false) {
  const ex = initSharedExtras();
  const findBone = (name, fallback = 0) => {
    const idx = skeleton.bones.findIndex((b) => b.name === name);
    return idx >= 0 ? idx : fallback;
  };
  const iHips = findBone('Hips', 0);
  const iSpine = findBone('Spine', iHips);
  const iLUp = findBone('LeftUpLeg', iHips);
  const iRUp = findBone('RightUpLeg', iHips);
  const iLLeg = findBone('LeftLeg', iLUp);
  const iRLeg = findBone('RightLeg', iRUp);

  const cacheKey = `sk_kurung_${fullLength ? 'full' : 'tunic'}_${iHips}_${iSpine}_${iLUp}_${iRUp}_${iLLeg}_${iRLeg}`;
  if (ex.geoCache.has(cacheKey)) return ex.geoCache.get(cacheKey);

  // Exact laser-scanned Claire GLB cross-sections + generous upper-thigh cloth ease (0% mid-stride graze!)
  const slices = fullLength
    ? [
        [1.175, 0.098, 0.078, 0.058], // tucked snugly inside Wolf3D_Outfit_Top waist!
        [1.140, 0.128, 0.102, 0.052],
        [1.080, 0.168, 0.130, 0.038],
        [1.020, 0.196, 0.142, 0.032],
        [0.950, 0.218, 0.148, 0.032],
        [0.860, 0.236, 0.156, 0.038],
        [0.740, 0.242, 0.154, 0.038],
        [0.600, 0.244, 0.142, 0.020],
        [0.440, 0.248, 0.132, -0.006],
        [0.240, 0.256, 0.126, -0.022]
      ]
    : [
        [1.175, 0.098, 0.078, 0.058], // tucked snugly inside Wolf3D_Outfit_Top waist!
        [1.140, 0.128, 0.102, 0.052],
        [1.080, 0.168, 0.130, 0.038],
        [1.020, 0.198, 0.144, 0.032],
        [0.950, 0.222, 0.152, 0.032],
        [0.860, 0.240, 0.160, 0.038], // +2.2cm upper-thigh radial ease!
        [0.750, 0.248, 0.164, 0.040], // +2.2cm mid-thigh radial ease!
        [0.660, 0.254, 0.166, 0.040]  // graceful flared Baju Kurung Moden tunic hem (0% stride clipping!)
      ];

  const smoothstep = (e0, e1, x) => {
    const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
    return t * t * (3 - 2 * t);
  };

  const segA = 28;
  const positions = [];
  const uvs = [];
  const skinIndices = [];
  const skinWeights = [];
  const indices = [];

  const pushSkin = (x, y) => {
    if (y >= 1.11) {
      const wSpine = smoothstep(1.09, 1.17, y) * 0.72;
      skinIndices.push(iHips, iSpine, 0, 0);
      skinWeights.push(1 - wSpine, wSpine, 0, 0);
    } else if (!fullLength || y >= 0.58) {
      // Tight lateral leg weighting so left/right front-thigh cloth panels move in 96% lockstep with each thigh!
      const legW = smoothstep(1.05, 0.85, y) * 0.96;
      const sideL = smoothstep(-0.045, 0.045, x);
      const wH = Math.max(0.03, 1 - legW);
      const wL = legW * sideL;
      const wR = legW * (1 - sideL);
      const sum = wH + wL + wR;
      skinIndices.push(iHips, iLUp, iRUp, 0);
      skinWeights.push(wH / sum, wL / sum, wR / sum, 0);
    } else {
      // Lower skirt gently follows thighs + knees/calves
      const calfW = smoothstep(0.58, 0.28, y) * 0.58;
      const upW = 1 - calfW;
      const sideL = smoothstep(-0.055, 0.055, x);
      const wLU = upW * sideL;
      const wRU = upW * (1 - sideL);
      const wLL = calfW * sideL;
      const wRL = calfW * (1 - sideL);
      const sum = wLU + wRU + wLL + wRL;
      skinIndices.push(iLUp, iRUp, iLLeg, iRLeg);
      skinWeights.push(wLU / sum, wRU / sum, wLL / sum, wRL / sum);
    }
  };

  for (let iv = 0; iv < slices.length; iv++) {
    const v = iv / (slices.length - 1);
    const [y, rx, rz, cz] = slices[iv];
    for (let ia = 0; ia <= segA; ia++) {
      const a = (ia / segA) * Math.PI * 2;
      const sinA = Math.sin(a);
      const cosA = Math.cos(a);
      // Subtle superellipse fullness along ±45° outer-front thigh quadrants + extra forward stride ease on front hem
      const thighBand = smoothstep(1.08, 0.86, y);
      const diagFullness = 1.0 + 0.085 * Math.pow(Math.sin(2 * a), 2) * thighBand;
      const frontStrideEase = Math.max(0, cosA) * 0.012 * thighBand;
      const pleat = Math.sin(a * 8.0) * (fullLength ? 0.0055 : 0.0032) * v;
      // Subtle classic Baju Kurung side vent ease
      const ventLift = !fullLength && v > 0.78 ? Math.pow(Math.abs(sinA), 6) * 0.020 * ((v - 0.78) / 0.22) : 0;
      const x = sinA * (rx * diagFullness + pleat);
      const z = cosA * (rz * diagFullness + pleat) + cz + frontStrideEase;
      positions.push(x, y + ventLift, z);
      uvs.push((ia / segA) * 2.0, v * (fullLength ? 2.6 : 0.95));
      pushSkin(x, y);
    }
  }

  const ringStride = segA + 1;
  for (let iv = 0; iv < slices.length - 1; iv++) {
    for (let ia = 0; ia < segA; ia++) {
      const a = iv * ringStride + ia;
      const b = a + 1;
      const c = a + ringStride;
      const d = c + 1;
      indices.push(a, b, c);
      indices.push(b, d, c);
    }
  }

  // Closed top waist join tucked inside Wolf3D_Outfit_Top -> ZERO hollow gap!
  const capIdx = positions.length / 3;
  positions.push(0, slices[0][0] - 0.006, slices[0][3]);
  uvs.push(0.5, 0);
  pushSkin(0, slices[0][0]);
  for (let ia = 0; ia < segA; ia++) {
    indices.push(capIdx, ia + 1, ia);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(skinIndices, 4));
  geo.setAttribute('skinWeight', new THREE.Float32BufferAttribute(skinWeights, 4));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  ex.geoCache.set(cacheKey, geo);
  return geo;
}

/**
 * Sculpted Indian-Malaysian Draped Dupatta / Saree Pallu Shoulder Shawl (Spine2-bone meters).
 * Flows diagonally across chest from right waist over left shoulder and down the left back!
 */
function createDupattaGeometry() {
  const segL = 24;
  const segW = 4;
  const positions = [];
  const uvs = [];
  const indices = [];

  // Smooth spline path in Spine2 meters (X = left/right, Y = up/down, Z = front/back)
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.145, -0.22, 0.148),  // front right hip drape
    new THREE.Vector3(-0.025, -0.05, 0.162),  // diagonal across front chest
    new THREE.Vector3(0.095,  0.095, 0.125),  // left clavicle rise
    new THREE.Vector3(0.118,  0.158, 0.010),  // crest over left shoulder
    new THREE.Vector3(0.115,  0.055, -0.105), // upper left back
    new THREE.Vector3(0.105, -0.255, -0.122)  // flowing back tail
  ]);

  const halfW = 0.072;
  const upRef = new THREE.Vector3(0, 1, 0);
  const fwdRef = new THREE.Vector3(0, 0, 1);

  for (let il = 0; il <= segL; il++) {
    const t = il / segL;
    const p = curve.getPoint(t);
    const tang = curve.getTangent(t).normalize();
    // Compute ribbon side vector smoothly tangent to torso surface
    const ref = Math.abs(tang.y) > 0.85 ? fwdRef : upRef;
    const side = new THREE.Vector3().crossVectors(tang, ref).normalize();
    // Slight taper over shoulder crest so it gathers naturally like real silk chiffon!
    const pinch = 1.0 - 0.34 * Math.exp(-Math.pow((t - 0.56) / 0.14, 2));
    const w = halfW * pinch;

    for (let iw = 0; iw <= segW; iw++) {
      const u = iw / segW; // 0..1 across scarf width (zari gold borders at 0 and 1!)
      const off = (u - 0.5) * 2 * w;
      const arch = Math.sin(u * Math.PI) * 0.008; // gentle pillow fullness
      const nrm = new THREE.Vector3().crossVectors(side, tang).normalize();
      positions.push(
        p.x + side.x * off + nrm.x * arch,
        p.y + side.y * off + nrm.y * arch,
        p.z + side.z * off + nrm.z * arch
      );
      uvs.push(u, t);
    }
  }

  for (let il = 0; il < segL; il++) {
    for (let iw = 0; iw < segW; iw++) {
      const a = il * (segW + 1) + iw;
      const b = a + 1;
      const c = a + (segW + 1);
      const d = c + 1;
      indices.push(a, b, c);
      indices.push(b, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Sculpted Traditional Malaysian Velvet Songkok (exact Head-bone meters).
 */
function createSongkokGeometry() {
  const geo = new THREE.CylinderGeometry(0.095, 0.104, 0.108, 22, 2, false);
  geo.scale(0.95, 1.0, 1.15);
  // Subtle authentic Malay songkok center longitudinal crown crease
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    if (y > 0.045) {
      const dip = Math.exp(-Math.pow(x / 0.032, 2)) * 0.011;
      pos.setY(i, y - dip);
    }
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Sculpted PJ Casual Baseball Cap (exact Head-bone meters — matched to 1 Utama walkthrough #163).
 */
function createBaseballCapGeometry() {
  const crown = new THREE.SphereGeometry(0.108, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.56);
  crown.scale(0.96, 0.94, 1.08);
  const brim = new THREE.CylinderGeometry(0.092, 0.102, 0.010, 14, 1, false, -Math.PI * 0.38, Math.PI * 0.76);
  brim.scale(0.96, 1.0, 1.48);
  brim.rotateX(0.14);
  brim.translate(0, -0.008, 0.068);
  const merged = mergeCleanGeos([crown, brim]);
  crown.dispose();
  brim.dispose();
  return merged;
}

/**
 * Sculpted Branded Paper Shopping Bag (handles at y = 0, body hanging cleanly to y = -0.34m).
 * Designed with +Y up so rotating by Math.PI around X in LeftHand/RightHand hangs it PLUMB DOWN!
 */
function createShoppingBagGeometry() {
  // Crisp rectangular tapered paper carrier bag with proper front/back/side UVs
  const bagW = 0.25;
  const bagH = 0.28;
  const bagD = 0.095;
  const body = new THREE.BoxGeometry(bagW, bagH, bagD);
  // Subtle paper-bag taper (wider at base, slightly tucked at top opening)
  const bp = body.attributes.position;
  for (let i = 0; i < bp.count; i++) {
    const y = bp.getY(i);
    if (y > 0) {
      bp.setZ(i, bp.getZ(i) * 0.78);
      bp.setX(i, bp.getX(i) * 0.94);
    }
  }
  body.translate(0, -0.205, 0);
  body.computeVertexNormals();

  // Dual arched twisted cord handles gripping right at y = 0 (fingers!)
  const h1 = new THREE.TorusGeometry(0.056, 0.0065, 6, 14, Math.PI);
  h1.translate(0, -0.068, 0.034);
  const h2 = new THREE.TorusGeometry(0.056, 0.0065, 6, 14, Math.PI);
  h2.translate(0, -0.068, -0.034);

  return { bodyGeo: body, handlesGeo: mergeCleanGeos([h1, h2]) };
}

/**
 * Sculpted Iced Malaysian Boba / Kopitiam Drink Cup (CHAGEE / ZUS / TEALIVE)
 * Centered at hand grip (y = 0), lid at y = +0.075m, angled straw extending up to y = +0.145m!
 */
function createDrinkCupGeometries() {
  const cupBodyGeo = new THREE.CylinderGeometry(0.043, 0.031, 0.142, 16, 1, false);
  cupBodyGeo.translate(0, 0.004, 0);

  const lidBase = new THREE.CylinderGeometry(0.046, 0.045, 0.012, 16);
  lidBase.translate(0, 0.078, 0);
  const lidDome = new THREE.SphereGeometry(0.043, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.45);
  lidDome.scale(1.0, 0.55, 1.0);
  lidDome.translate(0, 0.082, 0);

  const straw = new THREE.CylinderGeometry(0.0045, 0.0045, 0.095, 8);
  straw.rotateZ(-0.18);
  straw.translate(0.012, 0.115, 0);

  const lidAndStrawGeo = mergeCleanGeos([lidBase, lidDome, straw]);
  lidBase.dispose();
  lidDome.dispose();
  straw.dispose();

  return { cupBodyGeo, lidAndStrawGeo };
}

/**
 * Sculpted Fitted Uniqlo-Style Crossbody Crescent Sling Bag (parameterized per model chestFrontZ & chestBackZ).
 * Routes strictly outside both chest front AND thick-hoody back (zero splinter clipping through David's back!)
 * and over outer right shoulder (x = -0.118m, zero chin/neck poke!).
 */
function createCrossbodySlingGeometry(frontZ = 0.142, backZ = -0.078) {
  const fz = frontZ + 0.004;
  const bz = backZ - 0.016;
  const strapCurve = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(-0.118,  0.106,  0.016),          // outer right collarbone/shoulder (11.8cm clear of neck!)
      new THREE.Vector3(-0.074,  0.042,  fz * 0.90),      // flush upper-right chest
      new THREE.Vector3( 0.022, -0.052,  fz),             // center-left mid chest (crescent pouch anchor)
      new THREE.Vector3( 0.142, -0.145,  fz * 0.45),      // wraps neatly below left armpit
      new THREE.Vector3( 0.114, -0.136,  bz * 0.92),      // left lower back (clears thick hoody!)
      new THREE.Vector3(-0.018, -0.024,  bz),             // flush mid back (clears thick hoody!)
      new THREE.Vector3(-0.108,  0.064,  bz * 0.88)       // back up over right shoulder
    ],
    true
  );
  const strap = new THREE.TubeGeometry(strapCurve, 32, 0.0095, 6, true);

  // Soft curved crescent dumpling pouch seated FLUSH against the chest strap
  const pouch = new THREE.SphereGeometry(0.082, 14, 10);
  pouch.scale(1.12, 0.56, 0.34);
  const pp = pouch.attributes.position;
  for (let i = 0; i < pp.count; i++) {
    const x = pp.getX(i);
    const y = pp.getY(i);
    const z = pp.getZ(i);
    pp.setY(i, y + x * x * 2.2);
    pp.setZ(i, z - x * x * 1.4);
  }
  pouch.computeVertexNormals();
  pouch.rotateZ(-0.58);
  pouch.rotateX(-0.08);
  pouch.translate(0.026, -0.056, fz + 0.004);

  const merged = mergeCleanGeos([strap, pouch]);
  strap.dispose();
  pouch.dispose();
  return merged;
}

function getCrossbodySlingGeometry(chestFrontZ = 0.142, chestBackZ = -0.078) {
  const ex = initSharedExtras();
  const key = `sling_${chestFrontZ.toFixed(3)}_${chestBackZ.toFixed(3)}`;
  if (ex.geoCache.has(key)) return ex.geoCache.get(key);
  const geo = createCrossbodySlingGeometry(chestFrontZ, chestBackZ);
  ex.geoCache.set(key, geo);
  return geo;
}

/**
 * Sculpted Compact Malaysian Mall Day Backpack (modeled in Spine2-bone meters, resting on back -Z).
 */
function createBackpackGeometry() {
  const main = new THREE.BoxGeometry(0.255, 0.315, 0.115);
  main.translate(0, -0.055, -0.058);

  const dome = new THREE.CylinderGeometry(0.058, 0.058, 0.252, 10, 1, false, 0, Math.PI);
  dome.rotateZ(Math.PI / 2);
  dome.translate(0, 0.102, -0.058);

  const pocket = new THREE.BoxGeometry(0.205, 0.135, 0.042);
  pocket.translate(0, -0.115, -0.128);

  const loop = new THREE.TorusGeometry(0.032, 0.007, 6, 10, Math.PI);
  loop.translate(0, 0.155, -0.052);

  const merged = mergeCleanGeos([main, dome, pocket, loop]);
  main.dispose();
  dome.dispose();
  pocket.dispose();
  loop.dispose();
  return merged;
}

/**
 * Sculpted Bandar Utama / KPMG Corporate ID Lanyard (Spine2-bone meters, chest front).
 */
function createLanyardGeometries() {
  // V-shaped ribbon hanging from collar to chest badge
  const leftStr = new THREE.BoxGeometry(0.012, 0.23, 0.004);
  leftStr.rotateZ(-0.24);
  leftStr.translate(0.034, 0.042, 0.0);

  const rightStr = new THREE.BoxGeometry(0.012, 0.23, 0.004);
  rightStr.rotateZ(0.24);
  rightStr.translate(-0.034, 0.042, 0.0);

  const ribbonGeo = mergeCleanGeos([leftStr, rightStr]);
  leftStr.dispose();
  rightStr.dispose();

  const badgeGeo = new THREE.BoxGeometry(0.056, 0.088, 0.005);
  badgeGeo.translate(0, -0.095, 0.004);

  return { ribbonGeo, badgeGeo };
}

function initSharedExtras() {
  if (sharedExtras) return sharedExtras;

  const { bodyGeo: bagBodyGeo, handlesGeo: bagHandlesGeo } = createShoppingBagGeometry();
  const { cupBodyGeo, lidAndStrawGeo } = createDrinkCupGeometries();
  const { ribbonGeo: lanyardRibbonGeo, badgeGeo: lanyardBadgeGeo } = createLanyardGeometries();

  const bagBrandMats = {};
  for (const b of SHOPPING_BAG_BRANDS) {
    const tex = createBrandedBagTexture(b);
    bagBrandMats[b] = internMaterial(new THREE.MeshStandardMaterial({
      color: '#ffffff',
      map: tex,
      roughness: 0.72,
      metalness: 0.04,
      envMapIntensity: 0.35
    }));
  }

  const drinkBrandMats = {};
  const drinkLidMats = {
    chagee: internMaterial(new THREE.MeshStandardMaterial({ color: '#8b1e33', roughness: 0.42, metalness: 0.05 })),
    zus: internMaterial(new THREE.MeshStandardMaterial({ color: '#111827', roughness: 0.40, metalness: 0.05 })),
    tealive: internMaterial(new THREE.MeshStandardMaterial({ color: '#e9d5ff', roughness: 0.38, metalness: 0.04 }))
  };
  for (const d of DRINK_CUP_BRANDS) {
    const tex = createDrinkCupTexture(d);
    drinkBrandMats[d] = internMaterial(new THREE.MeshStandardMaterial({
      color: '#ffffff',
      map: tex,
      roughness: 0.45,
      metalness: 0.04,
      envMapIntensity: 0.4
    }));
  }

  sharedExtras = {
    // Shopping bags
    bagBodyGeo,
    bagHandlesGeo,
    bagBrandMats,
    bagHandleMat: internMaterial(new THREE.MeshStandardMaterial({ color: '#2a2724', roughness: 0.75 })),

    // Iced drinks
    cupBodyGeo,
    lidAndStrawGeo,
    drinkBrandMats,
    drinkLidMats,

    // Cultural 3D garment geometries (all shared across entire crowd!)
    tudungHeadGeo: createTudungHeadGeometry(),
    tudungDrapeShawlGeo: createTudungDrapeGeometry('shawl'),
    tudungDrapeBawalGeo: createTudungDrapeGeometry('bawal'),
    broochGeo: new THREE.SphereGeometry(0.010, 8, 6),
    broochMat: internMaterial(new THREE.MeshStandardMaterial({ color: '#e4c268', roughness: 0.28, metalness: 0.72 })),
    tunicHemGeo: createModestTunicHemGeometry(false),
    fullSkirtGeo: createModestTunicHemGeometry(true),
    songkokGeo: createSongkokGeometry(),
    songkokMat: internMaterial(new THREE.MeshStandardMaterial({ color: '#1f222a', roughness: 0.94, metalness: 0.0, envMapIntensity: 0.14 })),
    capGeo: createBaseballCapGeometry(),
    capMats: CAP_COLORS.map(
      (c) => internMaterial(new THREE.MeshStandardMaterial({ color: c, roughness: 0.85, metalness: 0.0, envMapIntensity: 0.18 }))
    ),
    dupattaGeo: createDupattaGeometry(),

    // Everyday PJ & Office accessories
    slingGeo: createCrossbodySlingGeometry(),
    slingMats: SLING_COLORS.map(
      (c) => internMaterial(new THREE.MeshStandardMaterial({ color: c, roughness: 0.68, metalness: 0.06, envMapIntensity: 0.3 }))
    ),
    backpackGeo: createBackpackGeometry(),
    backpackMats: BACKPACK_COLORS.map(
      (c) => internMaterial(new THREE.MeshStandardMaterial({ color: c, roughness: 0.78, metalness: 0.04, envMapIntensity: 0.25 }))
    ),
    lanyardRibbonGeo,
    lanyardBadgeGeo,

    // Shared procedural fallback geometries (lean merged primitives -> ~4-6 DC per fallback rig!)
    fbTorsoAndArmsFullGeo: (() => {
      const torso = new THREE.CylinderGeometry(0.155, 0.142, 0.44, 12);
      torso.scale(1.05, 1.0, 0.72);
      torso.translate(0, -0.05, 0);
      const lArm = new THREE.CylinderGeometry(0.044, 0.032, 0.52, 8);
      lArm.translate(0.20, -0.14, 0);
      const rArm = new THREE.CylinderGeometry(0.044, 0.032, 0.52, 8);
      rArm.translate(-0.20, -0.14, 0);
      const m = mergeCleanGeos([torso, lArm, rArm]);
      torso.dispose(); lArm.dispose(); rArm.dispose();
      return m;
    })(),
    fbTorsoAndSleevesGeo: (() => {
      const torso = new THREE.CylinderGeometry(0.155, 0.142, 0.44, 12);
      torso.scale(1.05, 1.0, 0.72);
      torso.translate(0, -0.05, 0);
      const lSlv = new THREE.CylinderGeometry(0.044, 0.038, 0.28, 8);
      lSlv.translate(0.20, -0.02, 0);
      const rSlv = new THREE.CylinderGeometry(0.044, 0.038, 0.28, 8);
      rSlv.translate(-0.20, -0.02, 0);
      const m = mergeCleanGeos([torso, lSlv, rSlv]);
      torso.dispose(); lSlv.dispose(); rSlv.dispose();
      return m;
    })(),
    fbHeadAndForearmsGeo: (() => {
      const neck = new THREE.CylinderGeometry(0.052, 0.058, 0.09, 10);
      neck.translate(0, 0.20, 0);
      const head = new THREE.SphereGeometry(0.092, 12, 10);
      head.scale(0.92, 1.12, 0.98);
      head.translate(0, 0.295, 0.012);
      const lFore = new THREE.CylinderGeometry(0.036, 0.030, 0.25, 8);
      lFore.translate(0.20, -0.27, 0);
      const rFore = new THREE.CylinderGeometry(0.036, 0.030, 0.25, 8);
      rFore.translate(-0.20, -0.27, 0);
      const m = mergeCleanGeos([neck, head, lFore, rFore]);
      neck.dispose(); head.dispose(); lFore.dispose(); rFore.dispose();
      return m;
    })(),
    fbHeadOnlyGeo: (() => {
      const neck = new THREE.CylinderGeometry(0.052, 0.058, 0.09, 10);
      neck.translate(0, 0.20, 0);
      const head = new THREE.SphereGeometry(0.092, 12, 10);
      head.scale(0.92, 1.12, 0.98);
      head.translate(0, 0.295, 0.012);
      const m = mergeCleanGeos([neck, head]);
      neck.dispose(); head.dispose();
      return m;
    })(),
    fbHairCapGeo: (() => {
      const hc = new THREE.SphereGeometry(0.098, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.62);
      hc.scale(0.94, 1.10, 1.02);
      hc.translate(0, 0.088, 0.004);
      return hc;
    })(),
    fbLegsPairGeo: (() => {
      const l = new THREE.CylinderGeometry(0.072, 0.056, 0.86, 10);
      l.translate(0.095, -0.45, 0);
      const r = new THREE.CylinderGeometry(0.072, 0.056, 0.86, 10);
      r.translate(-0.095, -0.45, 0);
      const m = mergeCleanGeos([l, r]);
      l.dispose(); r.dispose();
      return m;
    })(),
    fbShoesPairGeo: (() => {
      const l = new THREE.BoxGeometry(0.095, 0.08, 0.22);
      l.translate(0.095, -0.90, 0.04);
      const r = new THREE.BoxGeometry(0.095, 0.08, 0.22);
      r.translate(-0.095, -0.90, 0.04);
      const m = mergeCleanGeos([l, r]);
      l.dispose(); r.dispose();
      return m;
    })(),
    propRacketShaftGeo: new THREE.CylinderGeometry(0.012, 0.012, 0.38, 6),
    propRacketHeadGeo: new THREE.CylinderGeometry(0.11, 0.11, 0.024, 12),
    propBatGeo: new THREE.CylinderGeometry(0.03, 0.016, 0.82, 8),
    propPhoneGeo: new THREE.BoxGeometry(0.065, 0.125, 0.012),

    // Ground contact shadow (positioned at y=0.026, renderOrder=4 cleanly ABOVE y+0.022 planar floor reflectors!)
    shadowGeo: new THREE.CircleGeometry(0.44, 20),
    shadowMat: internMaterial(new THREE.MeshBasicMaterial({
      map: createNpcShadowTexture(),
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2
    })),
    matteFabricTex: createMatteFabricTexture(),
    handleMat: internMaterial(new THREE.MeshStandardMaterial({ color: '#1e2430', roughness: 0.65 })),
    racketHeadMat: internMaterial(new THREE.MeshStandardMaterial({ color: '#723139', roughness: 0.52, metalness: 0.15 })),
    batMat: internMaterial(new THREE.MeshStandardMaterial({ color: '#cbd5e1', metalness: 0.78, roughness: 0.22 })),

    // Ultra-lean material, geometry & texture caches (keeps GPU draw calls & VRAM tiny!)
    matCache: new Map(),
    geoCache: new Map(),
    texCache: new Map(),
    patternCanvasCache: new Map()
  };
  return sharedExtras;
}

function getCachedFabricMaterial(hexColor, { doubleSide = false, patternKey = null, roughness = 0.86 } = {}) {
  const ex = initSharedExtras();
  const key = `fab_${patternKey || hexColor}_${doubleSide ? 'ds' : 'ss'}_${roughness}`;
  if (ex.matCache.has(key)) return ex.matCache.get(key);
  const map = patternKey ? getCulturalPatternTexture(patternKey, 2, 2) : ex.matteFabricTex;
  const mat = internMaterial(new THREE.MeshStandardMaterial({
    color: patternKey ? '#ffffff' : hexColor,
    map,
    roughness,
    metalness: 0.0,
    envMapIntensity: 0.16,
    emissive: new THREE.Color('#181614'),
    emissiveIntensity: 0.08,
    side: doubleSide ? THREE.DoubleSide : THREE.FrontSide
  }));
  ex.matCache.set(key, mat);
  return mat;
}

function getCachedDupattaMaterial(baseHex, borderHex) {
  const ex = initSharedExtras();
  const key = `dup_${baseHex}_${borderHex}`;
  if (ex.matCache.has(key)) return ex.matCache.get(key);
  const mat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#ffffff',
    map: createDupattaTexture(baseHex, borderHex),
    roughness: 0.62,
    metalness: 0.14,
    envMapIntensity: 0.35,
    side: THREE.DoubleSide
  }));
  ex.matCache.set(key, mat);
  return mat;
}

function getCachedLanyardMaterials(accentHex) {
  const ex = initSharedExtras();
  const rKey = `lan_r_${accentHex}`;
  const bKey = `lan_b_${accentHex}`;
  if (!ex.matCache.has(rKey)) {
    ex.matCache.set(
      rKey,
      internMaterial(new THREE.MeshStandardMaterial({ color: accentHex, roughness: 0.72, metalness: 0.04, side: THREE.DoubleSide }))
    );
  }
  if (!ex.matCache.has(bKey)) {
    ex.matCache.set(
      bKey,
      internMaterial(new THREE.MeshStandardMaterial({
        color: '#ffffff',
        map: createLanyardBadgeTexture(accentHex),
        roughness: 0.36,
        metalness: 0.05
      }))
    );
  }
  return { ribbonMat: ex.matCache.get(rKey), badgeMat: ex.matCache.get(bKey) };
}

function getCachedSkinOrHairMaterial(baseMat, tintHex, kind) {
  const ex = initSharedExtras();
  const key = `sh_${baseMat.uuid}_${kind}_${tintHex}`;
  if (ex.matCache.has(key)) return ex.matCache.get(key);
  const cloned = baseMat.clone();
  cloned.roughnessMap = null;
  cloned.metalnessMap = null;
  cloned.metalness = 0.0;
  cloned.roughness = kind === 'skin' ? 0.64 : 0.74;
  cloned.envMapIntensity = kind === 'skin' ? 0.22 : 0.18;
  cloned.color.set(tintHex);
  cloned.needsUpdate = true;
  const interned = internMaterial(cloned);
  ex.matCache.set(key, interned);
  return interned;
}

function getCachedFallbackSkinMaterial(skinTint) {
  const ex = initSharedExtras();
  const hex = skinTint === '#ffffff' ? '#ebd0ba' : skinTint;
  const key = `fb_skin_${hex}`;
  if (ex.matCache.has(key)) return ex.matCache.get(key);
  const mat = internMaterial(new THREE.MeshStandardMaterial({
    color: hex,
    roughness: 0.65,
    metalness: 0.0
  }));
  ex.matCache.set(key, mat);
  return mat;
}

function getCachedFallbackHairMaterial(hairTint) {
  const ex = initSharedExtras();
  const hex = hairTint || '#221d1a';
  const key = `fb_hair_${hex}`;
  if (ex.matCache.has(key)) return ex.matCache.get(key);
  const mat = internMaterial(new THREE.MeshStandardMaterial({
    color: hex,
    roughness: 0.78,
    metalness: 0.0
  }));
  ex.matCache.set(key, mat);
  return mat;
}

// ============================================================================
// MIXAMO / RPM SKELETAL PRELOAD & EXACT BONE-SPACE CALIBRATION
// ============================================================================

function normalizeBoneName(name) {
  return (name || '')
    .replace(/^mixamorig\d*[:_]?/i, '')
    .replace(/^Armature\|/i, '')
    .trim();
}

const Q_TUCK_IDLE = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), 0.12);
const Q_TUCK_WALK_M_L = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), 0.08);
const Q_TUCK_WALK_M_R = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), 0.07);
const Q_TUCK_WALK_F = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), 0.12);

function buildRetargetedClip(rawClip, clipName, qRestHips, validBoneSet) {
  if (!rawClip) return null;
  const tracks = [];
  const tmpQ = new THREE.Quaternion();
  const outQ = new THREE.Quaternion();
  const identQ = new THREE.Quaternion();
  const isOffsetHips = Math.abs(qRestHips.x) > 0.25 || Math.abs(qRestHips.y) > 0.25 || Math.abs(qRestHips.z) > 0.25;
  const isIdle = clipName.startsWith('idle_');
  const isFemaleWalk = clipName === 'walk_claire';

  for (const tr of rawClip.tracks) {
    if (!tr.name.endsWith('.quaternion')) continue;
    const rawBone = tr.name.slice(0, tr.name.lastIndexOf('.quaternion'));
    const boneName = normalizeBoneName(rawBone);
    if (!validBoneSet.has(boneName)) continue;

    const vals = new Float32Array(tr.values.length);
    if (boneName === 'Hips' && isOffsetHips) {
      for (let i = 0; i < tr.values.length; i += 4) {
        tmpQ.set(tr.values[i], tr.values[i + 1], tr.values[i + 2], tr.values[i + 3]);
        outQ.copy(qRestHips).multiply(tmpQ);
        vals[i] = outQ.x;
        vals[i + 1] = outQ.y;
        vals[i + 2] = outQ.z;
        vals[i + 3] = outQ.w;
      }
    } else if (boneName === 'Head' || boneName === 'Neck') {
      const tmpE = new THREE.Euler(0, 0, 0, 'YXZ');
      for (let i = 0; i < tr.values.length; i += 4) {
        tmpQ.set(tr.values[i], tr.values[i + 1], tr.values[i + 2], tr.values[i + 3]).normalize();
        tmpE.setFromQuaternion(tmpQ, 'YXZ');
        tmpE.x = 0;
        tmpQ.setFromEuler(tmpE);
        outQ.copy(identQ).slerp(tmpQ, 0.06);
        vals[i] = outQ.x;
        vals[i + 1] = outQ.y;
        vals[i + 2] = outQ.z;
        vals[i + 3] = outQ.w;
      }
    } else if (boneName === 'LeftArm' || boneName === 'RightArm') {
      const qTuck = isIdle
        ? Q_TUCK_IDLE
        : isFemaleWalk
          ? Q_TUCK_WALK_F
          : boneName === 'LeftArm'
            ? Q_TUCK_WALK_M_L
            : Q_TUCK_WALK_M_R;
      for (let i = 0; i < tr.values.length; i += 4) {
        tmpQ.set(tr.values[i], tr.values[i + 1], tr.values[i + 2], tr.values[i + 3]);
        outQ.copy(qTuck).multiply(tmpQ);
        vals[i] = outQ.x;
        vals[i + 1] = outQ.y;
        vals[i + 2] = outQ.z;
        vals[i + 3] = outQ.w;
      }
    } else if (boneName === 'LeftHand' || boneName === 'RightHand') {
      for (let i = 0; i < tr.values.length; i += 4) {
        tmpQ.set(tr.values[i], tr.values[i + 1], tr.values[i + 2], tr.values[i + 3]);
        outQ.copy(identQ).slerp(tmpQ, 0.45);
        vals[i] = outQ.x;
        vals[i + 1] = outQ.y;
        vals[i + 2] = outQ.z;
        vals[i + 3] = outQ.w;
      }
    } else {
      vals.set(tr.values);
    }
    tracks.push(new THREE.QuaternionKeyframeTrack(`${boneName}.quaternion`, tr.times.slice(), vals));
  }
  return tracks.length > 0 ? new THREE.AnimationClip(clipName, rawClip.duration, tracks) : null;
}

// ============================================================================
// ZERO-FBXLOADER BINARY ANIMATION PACK PARSER ("NANI" Contract #5: npc_anims.bin)
// Eliminates FBXLoader + fflate (~200 kB raw / ~65 kB br) off the Three chunk!
// ============================================================================

function buildProceduralFallbackWalkClip(name = 'ProceduralWalk') {
  const times = new Float32Array([0, 0.25, 0.5, 0.75, 1.0]);
  const makeXQuats = (angles) => {
    const out = new Float32Array(angles.length * 4);
    const q = new THREE.Quaternion();
    const axis = new THREE.Vector3(1, 0, 0);
    for (let i = 0; i < angles.length; i++) {
      q.setFromAxisAngle(axis, angles[i]);
      out[i * 4] = q.x;
      out[i * 4 + 1] = q.y;
      out[i * 4 + 2] = q.z;
      out[i * 4 + 3] = q.w;
    }
    return out;
  };
  return new THREE.AnimationClip(name, 1.0, [
    new THREE.QuaternionKeyframeTrack('LeftUpLeg.quaternion', times, makeXQuats([0, 0.34, 0, -0.34, 0])),
    new THREE.QuaternionKeyframeTrack('RightUpLeg.quaternion', times, makeXQuats([0, -0.34, 0, 0.34, 0])),
    new THREE.QuaternionKeyframeTrack('LeftLeg.quaternion', times, makeXQuats([0.12, 0.08, 0.24, 0.42, 0.12])),
    new THREE.QuaternionKeyframeTrack('RightLeg.quaternion', times, makeXQuats([0.24, 0.42, 0.12, 0.08, 0.24])),
    new THREE.QuaternionKeyframeTrack('LeftArm.quaternion', times, makeXQuats([0, -0.22, 0, 0.22, 0])),
    new THREE.QuaternionKeyframeTrack('RightArm.quaternion', times, makeXQuats([0, 0.22, 0, -0.22, 0]))
  ]);
}

function buildProceduralFallbackIdleClip(name = 'ProceduralIdle') {
  const times = new Float32Array([0, 2.0, 4.0]);
  const q0 = new THREE.Quaternion();
  const q1 = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), 0.025);
  const vals = new Float32Array([
    q0.x, q0.y, q0.z, q0.w,
    q1.x, q1.y, q1.z, q1.w,
    q0.x, q0.y, q0.z, q0.w
  ]);
  return new THREE.AnimationClip(name, 4.0, [
    new THREE.QuaternionKeyframeTrack('Spine1.quaternion', times, vals)
  ]);
}

export function parseBinaryAnimationPack(arrayBuffer) {
  const result = { walk: null, femaleWalk: null, idle: null };
  if (!arrayBuffer || arrayBuffer.byteLength < 16) return result;
  const view = new DataView(arrayBuffer);
  // Magic "NANI" (0x4E 0x41 0x4E 0x49)
  if (
    view.getUint8(0) !== 0x4e ||
    view.getUint8(1) !== 0x41 ||
    view.getUint8(2) !== 0x4e ||
    view.getUint8(3) !== 0x49
  ) {
    return result;
  }
  const version = view.getUint32(4, true);
  if (version !== 1) return result;
  const clipCount = view.getUint32(8, true);
  const jsonLen = view.getUint32(12, true);
  if (16 + jsonLen > arrayBuffer.byteLength) return result;

  const jsonBytes = new Uint8Array(arrayBuffer, 16, jsonLen);
  const jsonText =
    typeof TextDecoder !== 'undefined'
      ? new TextDecoder('utf-8').decode(jsonBytes)
      : String.fromCharCode(...jsonBytes);
  const metaClips = JSON.parse(jsonText);
  if (!Array.isArray(metaClips)) return result;

  const payloadByteOffset = 16 + ((jsonLen + 3) & ~3);
  const payloadFloats = new Float32Array(
    arrayBuffer,
    payloadByteOffset,
    Math.floor((arrayBuffer.byteLength - payloadByteOffset) / 4)
  );

  for (let c = 0; c < Math.min(clipCount, metaClips.length); c++) {
    const mc = metaClips[c];
    if (!mc || !Array.isArray(mc.tracks)) continue;
    const tracks = [];
    for (let t = 0; t < mc.tracks.length; t++) {
      const tr = mc.tracks[t];
      const stride = tr.type === 'quat' ? 4 : 3;
      const times = payloadFloats.subarray(tr.timesOffset, tr.timesOffset + tr.timesCount);
      const values = payloadFloats.subarray(tr.valuesOffset, tr.valuesOffset + tr.timesCount * stride);
      if (tr.type === 'quat') {
        tracks.push(new THREE.QuaternionKeyframeTrack(tr.name, times, values));
      } else {
        tracks.push(new THREE.VectorKeyframeTrack(tr.name, times, values));
      }
    }
    const clip = new THREE.AnimationClip(mc.name || `clip_${c}`, Number(mc.duration) || 1.0, tracks);
    if (mc.name === 'walk') result.walk = clip;
    else if (mc.name === 'femaleWalk') result.femaleWalk = clip;
    else if (mc.name === 'idle') result.idle = clip;
  }
  return result;
}

async function loadBinaryAnimations(url = '/models/npc_anims.bin') {
  try {
    if (typeof fetch !== 'function') throw new Error('fetch unavailable');
    const resp = await fetch(url);
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const buf = await resp.arrayBuffer();
    const parsed = parseBinaryAnimationPack(buf);
    return {
      walk: parsed.walk || buildProceduralFallbackWalkClip('walk'),
      femaleWalk: parsed.femaleWalk || parsed.walk || buildProceduralFallbackWalkClip('femaleWalk'),
      idle: parsed.idle || buildProceduralFallbackIdleClip('idle')
    };
  } catch (err) {
    console.warn('[HumanRig] Binary anim pack fallback:', err);
    return {
      walk: buildProceduralFallbackWalkClip('walk'),
      femaleWalk: buildProceduralFallbackWalkClip('femaleWalk'),
      idle: buildProceduralFallbackIdleClip('idle')
    };
  }
}

export function isRealisticHumansReady() {
  return preloadedTemplates.length > 0;
}

/**
 * Lazy-loads GLTFLoader + DRACOLoader + NANI binary animations & rigged .glb templates asynchronously
 * AFTER Frame 0 (zero FBXLoader / fflate, zero main-thread launch stall!).
 */
export async function preloadRealisticHumans() {
  initSharedExtras();
  if (preloadedTemplates.length > 0) return;
  if (_preloadPromise) return _preloadPromise;

  _preloadPromise = (async () => {
    const [{ GLTFLoader }, { DRACOLoader }] = await Promise.all([
      import('three/addons/loaders/GLTFLoader.js'),
      import('three/addons/loaders/DRACOLoader.js')
    ]);

    const gltfLoader = new GLTFLoader();
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath('/draco/');
    gltfLoader.setDRACOLoader(dracoLoader);

    const loadGLB = (url) =>
      new Promise((resolve) => {
        gltfLoader.load(
          url,
          (gltf) => resolve(gltf),
          undefined,
          (err) => {
            console.warn('[HumanRig] Failed to load GLB:', url, err);
            resolve(null);
          }
        );
      });

    const [animPack, ...gltfs] = await Promise.all([
      loadBinaryAnimations('/models/npc_anims.bin'),
      ...MODEL_SPECS.map((s) => loadGLB(s.url))
    ]);

    dracoLoader.dispose();

    rawWalkClipM = animPack.walk;
    rawWalkClipF = animPack.femaleWalk || animPack.walk;
    rawIdleClip = animPack.idle;

    const tmpPos = new THREE.Vector3();
    const tmpQuat = new THREE.Quaternion();
    const tmpScale = new THREE.Vector3();

    for (let i = 0; i < MODEL_SPECS.length; i++) {
      const spec = MODEL_SPECS[i];
      const gltf = gltfs[i];
      if (!gltf || !gltf.scene) continue;

      const scene = gltf.scene;
      const boneSet = new Set();
      let qRestHips = new THREE.Quaternion();
      const claimedMatUuids = new Set();
      const namedBones = {};

      scene.traverse((obj) => {
        if (obj.isBone) {
          const clean = normalizeBoneName(obj.name);
          obj.name = clean;
          boneSet.add(clean);
          namedBones[clean] = obj;
          if (clean === 'Hips') {
            qRestHips = obj.quaternion.clone();
          }
        }
        if (obj.isMesh) {
          obj.castShadow = true;
          obj.receiveShadow = true;
          obj.frustumCulled = false;

          if (obj.material && !Array.isArray(obj.material)) {
            if (claimedMatUuids.has(obj.material.uuid)) {
              obj.material = obj.material.clone();
            }
            claimedMatUuids.add(obj.material.uuid);
          }

          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          for (const m of mats) {
            if (!m) continue;
            const objNm = (obj.name || '').toLowerCase();
            const matNm = (m.name || '').toLowerCase();
            const n = `${objNm} ${matNm}`;
            if (!n.includes('lash')) {
              m.transparent = false;
              m.depthWrite = true;
              m.opacity = 1.0;
              m.alphaTest = 0;
            } else {
              m.transparent = false;
              m.alphaTest = 0.5;
              m.depthWrite = true;
            }

            const isLashMesh = n.includes('lash');
            const isEyeOrGlass = objNm.includes('eye') || matNm.includes('eye') || n.includes('glass');
            const isRemyCombinedBody = spec.key === 'remy' && objNm === 'body';
            const isSkinMesh =
              !isRemyCombinedBody && (
                objNm === 'wolf3d_body' ||
                objNm === 'ch28_body' ||
                objNm.includes('head') ||
                objNm.includes('skin') ||
                objNm.includes('teeth') ||
                matNm.includes('skin')
              );
            const isHairMesh = objNm.includes('hair') || matNm.includes('hair');

            if (isLashMesh) {
              m.roughness = 0.8;
              m.metalness = 0.0;
              m.envMapIntensity = 0.15;
            } else if (isEyeOrGlass) {
              m.roughness = Math.min(m.roughness ?? 0.2, 0.22);
              m.metalness = 0.05;
              m.envMapIntensity = 0.85;
            } else if (isRemyCombinedBody) {
              m.roughnessMap = null;
              m.metalnessMap = null;
              m.roughness = 0.78;
              m.metalness = 0.0;
              m.envMapIntensity = 0.18;
              m.emissive = new THREE.Color('#181614');
              m.emissiveIntensity = 0.10;
              if (!m.userData.origMap) m.userData.origMap = m.map;
              m.color.set('#ffffff');
              m.map = getRecoloredDarkClothingTexture(m.userData.origMap, MATTE_CASUAL_TOP_COLORS[0], true);
            } else if (isSkinMesh) {
              m.roughnessMap = null;
              m.metalnessMap = null;
              m.roughness = 0.64;
              m.metalness = 0.0;
              m.envMapIntensity = 0.22;
              if (m.color) m.color.set('#ffffff');
            } else if (isHairMesh) {
              m.roughnessMap = null;
              m.metalnessMap = null;
              m.roughness = 0.74;
              m.metalness = 0.0;
              m.envMapIntensity = 0.18;
              if (m.color) m.color.set('#ffffff');
            } else {
              m.roughnessMap = null;
              m.metalnessMap = null;
              m.roughness = 0.88;
              m.metalness = 0.0;
              m.envMapIntensity = 0.18;
              m.emissive = new THREE.Color('#181614');
              m.emissiveIntensity = 0.14;
              if (!m.userData.origMap) m.userData.origMap = m.map;
              if (m.userData.origMap && m.userData.origMap.image) {
                m.color.set('#ffffff');
                m.map = getRecoloredDarkClothingTexture(m.userData.origMap, MATTE_CASUAL_TOP_COLORS[1], false);
              } else if (m.color && m.color.r + m.color.g + m.color.b < 1.65) {
                m.color.lerp(new THREE.Color('#dcd4c8'), 0.65);
              }
            }
            m.needsUpdate = true;
          }
        }
      });

      // Compute exact bounding height & floor offset so EVERY model stands flush at y = 0.00!
      scene.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(scene);
      const h = Math.max(0.5, box.max.y - box.min.y);
      const normScale = spec.targetH / h;
      const baseYOffset = -box.min.y * normScale;

      // Exact bone-space meter calibration (compensates for Hips scale = 0.01 on remy/david vs 1.0 on claire!)
      let boneToMeter = 1 / normScale;
      const refBone = namedBones.Head || namedBones.Spine2 || namedBones.Hips;
      if (refBone) {
        refBone.matrixWorld.decompose(tmpPos, tmpQuat, tmpScale);
        const boneWorldScale = Math.max(0.0005, Math.abs(tmpScale.y) * normScale);
        boneToMeter = 1 / boneWorldScale;
      }

      // Per-model chest depth offsets relative to Spine2 (calibrated directly from GLB mesh bounds!)
      const chestFrontZ = spec.key === 'remy' ? 0.185 : spec.key === 'david' ? 0.165 : 0.142;
      const chestBackZ = spec.key === 'remy' ? -0.112 : spec.key === 'david' ? -0.128 : -0.078;
      const headTopY = spec.key === 'claire' ? 0.172 : spec.key === 'remy' ? 0.195 : 0.215;

      const walkClip = buildRetargetedClip(
        spec.gender === 'M' ? rawWalkClipM : rawWalkClipF,
        `walk_${spec.key}`,
        qRestHips,
        boneSet
      );
      const idleClip = buildRetargetedClip(rawIdleClip, `idle_${spec.key}`, qRestHips, boneSet);

      preloadedTemplates.push({
        ...spec,
        scene,
        normScale,
        baseYOffset,
        boneToMeter,
        chestFrontZ,
        chestBackZ,
        headTopY,
        walkClip,
        idleClip
      });
    }
  })();

  try {
    await _preloadPromise;
  } finally {
    if (preloadedTemplates.length === 0) _preloadPromise = null;
  }
}

function getTintedMaterial(baseMat, tintHex, cacheKey, recolorMap = null, isCombinedBody = false) {
  const ex = initSharedExtras();
  const mapTag = recolorMap ? (recolorMap === ex.matteFabricTex ? 'mf' : recolorMap.uuid) : 'none';
  const fullKey = `${baseMat.uuid}_${cacheKey}_${tintHex}_${mapTag}`;
  if (ex.matCache.has(fullKey)) return ex.matCache.get(fullKey);
  const cloned = baseMat.clone();
  cloned.roughnessMap = null;
  cloned.metalnessMap = null;
  cloned.metalness = 0.0;
  cloned.roughness = isCombinedBody ? 0.78 : 0.88;
  cloned.envMapIntensity = 0.18;
  cloned.emissive = new THREE.Color('#181614');
  cloned.emissiveIntensity = isCombinedBody ? 0.10 : 0.14;
  if (recolorMap && recolorMap !== ex.matteFabricTex) {
    cloned.map = recolorMap;
    cloned.color.set('#ffffff');
  } else {
    if (recolorMap === ex.matteFabricTex) cloned.map = ex.matteFabricTex;
    cloned.color.set(tintHex);
  }
  cloned.needsUpdate = true;
  const interned = internMaterial(cloned);
  ex.matCache.set(fullKey, interned);
  return interned;
}

// Zero-GC scratch objects for per-frame gravity-vertical bag & iced-drink stabilization
const _gParentQ = new THREE.Quaternion();
const _gTargetQ = new THREE.Quaternion();
const _gEuler = new THREE.Euler(0, 0, 0, 'YXZ');

/**
 * Keeps carried shopping bags hanging 100% vertically downward under gravity (with gentle
 * natural walk-pendulum micro-sway) and iced CHAGEE/ZUS/TEALIVE drink cups upright,
 * canceling arm/wrist pitch & roll during Mixamo walk cycles while staying glued to the palm!
 */
export function syncRigGravityProps(rig, elapsed = 0) {
  if (!rig || !rig.gravityProps || rig.gravityProps.length === 0) return;
  rig.group.updateMatrixWorld(true);
  const npcYaw = rig.group.rotation.y || 0;
  const phase = rig.phase || 0;
  for (let i = 0; i < rig.gravityProps.length; i++) {
    const gp = rig.gravityProps[i];
    if (!gp.node || !gp.parentBone) continue;
    gp.parentBone.getWorldQuaternion(_gParentQ);
    if (gp.mode === 'bag') {
      // Wide branded bag face parallel to shopper's thigh (npcYaw + PI/2), plumb vertical under gravity!
      const sway = rig.isIdle ? 0.0 : Math.sin(elapsed * 3.6 + phase) * 0.045;
      _gEuler.set(0, npcYaw + Math.PI * 0.5, sway, 'YXZ');
    } else {
      // Iced drink cup held strictly upright so straw & lid point straight up!
      _gEuler.set(0.03, npcYaw, 0, 'YXZ');
    }
    _gTargetQ.setFromEuler(_gEuler);
    gp.node.quaternion.copy(_gParentQ).invert().multiply(_gTargetQ);
  }
}

// ============================================================================
// SHARED CULTURAL ATTACHMENT BUILDER (WORKS ON BOTH .GLB AND PROCEDURAL RIGS!)
// ============================================================================

function attachMalaysianCulturalWear({
  ex,
  profile,
  bones,
  refSkinnedMesh = null,
  gravityProps = [],
  b2m,
  chestFrontZ,
  chestBackZ,
  headTopY,
  allowBag,
  sitting,
  idlePose,
  helmetHex,
  prop,
  seed
}) {
  const { headBone, spine2Bone, hipsBone, leftHandBone, rightHandBone } = bones;

  // Helper: attach an upright meter-space group cleanly onto a bone with exact meter scaling
  const makeBoneAnchor = (bone, ox = 0, oy = 0, oz = 0) => {
    const a = new THREE.Group();
    a.scale.setScalar(b2m);
    a.position.set(ox * b2m, oy * b2m, oz * b2m);
    bone.add(a);
    return a;
  };

  // 1. Sculpted 3D Draped Tudung / Bawal / Shawl Hijab + Matching Modest Baju Kurung Tunic Hem
  if (profile.hasTudung && !helmetHex && headBone) {
    const tudungMat = getCachedFabricMaterial(profile.tudungHex || '#c48e96', {
      doubleSide: true,
      patternKey: profile.tudungPrinted ? 'tudung_floral_cream' : null,
      roughness: 0.86
    });

    const headAnchor = makeBoneAnchor(headBone, 0, 0, 0);
    const cowl = new THREE.Mesh(ex.tudungHeadGeo, tudungMat);
    cowl.castShadow = false;
    cowl.receiveShadow = true;
    headAnchor.add(cowl);

    if (spine2Bone) {
      const drapeAnchor = makeBoneAnchor(spine2Bone, 0, 0, 0);
      const drapeGeo = profile.tudungStyle === 'bawal' ? ex.tudungDrapeBawalGeo : ex.tudungDrapeShawlGeo;
      const drape = new THREE.Mesh(drapeGeo, tudungMat);
      drape.castShadow = false;
      drape.receiveShadow = true;
      drapeAnchor.add(drape);

      // Subtle Malaysian gold/pearl kerongsang hijab brooch pin at collarbone
      const brooch = new THREE.Mesh(ex.broochGeo, ex.broochMat);
      brooch.position.set(0.052, 0.056, chestFrontZ + 0.012);
      brooch.castShadow = false;
      drapeAnchor.add(brooch);
    }
  }

  // 2. Tailored Baju Kurung Moden Tunic (TRUE SkinnedMesh on Claire -> ZERO air gap, ZERO stride clipping!)
  //    and Flowing Full-Length A-Line Kain Kurung Skirt (on standing idle Baju Kurung ladies!)
  if (profile.hasModestTunicHem && !sitting) {
    const isFullSkirt = Boolean(idlePose && profile.culture === 'tudung_modest');
    const hemMat = getCachedFabricMaterial(
      isFullSkirt ? profile.botHex : profile.topHex,
      {
        doubleSide: true,
        patternKey: !isFullSkirt ? profile.topPattern : null,
        roughness: 0.86
      }
    );
    if (refSkinnedMesh && refSkinnedMesh.skeleton && refSkinnedMesh.parent) {
      const skGeo = getSkinnedBajuKurungGeometry(refSkinnedMesh.skeleton, isFullSkirt);
      const skMesh = new THREE.SkinnedMesh(skGeo, hemMat);
      skMesh.name = isFullSkirt ? 'BajuKurung_SkinnedSkirt' : 'BajuKurung_SkinnedTunic';
      skMesh.castShadow = false;
      skMesh.receiveShadow = true;
      skMesh.frustumCulled = false;
      skMesh.bind(refSkinnedMesh.skeleton, refSkinnedMesh.bindMatrix);
      refSkinnedMesh.parent.add(skMesh);
    } else if (hipsBone) {
      const hipsAnchor = makeBoneAnchor(hipsBone, 0, 0, 0);
      const hemMesh = new THREE.Mesh(isFullSkirt ? ex.fullSkirtGeo : ex.tunicHemGeo, hemMat);
      hemMesh.castShadow = false;
      hemMesh.receiveShadow = true;
      hipsAnchor.add(hemMesh);
    }
  }

  // 3. Traditional Malaysian Velvet Songkok OR PJ Casual Baseball Cap
  if (profile.hasSongkok && !helmetHex && headBone) {
    const headAnchor = makeBoneAnchor(headBone, 0, headTopY - 0.025, 0.008);
    const songkok = new THREE.Mesh(ex.songkokGeo, ex.songkokMat);
    songkok.rotation.x = -0.06;
    songkok.castShadow = false;
    songkok.receiveShadow = true;
    headAnchor.add(songkok);
  } else if (profile.hasCap && !profile.hasTudung && !helmetHex && headBone) {
    const headAnchor = makeBoneAnchor(headBone, 0, headTopY - 0.068, 0.012);
    const cap = new THREE.Mesh(ex.capGeo, ex.capMats[Math.abs(seed) % ex.capMats.length]);
    cap.rotation.x = -0.08;
    cap.castShadow = false;
    cap.receiveShadow = true;
    headAnchor.add(cap);
  }

  // 4. Indian-Malaysian Draped Dupatta / Saree Shoulder Shawl (with gold zari borders)
  if (profile.hasDupatta && spine2Bone) {
    const dupAnchor = makeBoneAnchor(spine2Bone, 0, 0, 0);
    // Adjust depth gently to match male/female torso depth cleanly
    const zScale = Math.max(0.95, chestFrontZ / 0.145);
    dupAnchor.scale.set(b2m, b2m, b2m * zScale);
    const dupMat = getCachedDupattaMaterial(profile.dupattaHex || '#d9a441', profile.dupattaBorderHex || '#0e6c76');
    const dupMesh = new THREE.Mesh(ex.dupattaGeo, dupMat);
    dupMesh.castShadow = false;
    dupMesh.receiveShadow = true;
    dupAnchor.add(dupMesh);
  }

  // 5. Bandar Utama / KPMG Corporate ID Lanyard (chest-anchored, crisp white access card!)
  if (profile.hasLanyard && spine2Bone) {
    const lanAnchor = makeBoneAnchor(spine2Bone, 0, 0.015, chestFrontZ + 0.012);
    const { ribbonMat, badgeMat } = getCachedLanyardMaterials(profile.lanyardHex || '#1d4ed8');
    const ribbon = new THREE.Mesh(ex.lanyardRibbonGeo, ribbonMat);
    const badge = new THREE.Mesh(ex.lanyardBadgeGeo, badgeMat);
    ribbon.castShadow = false;
    badge.castShadow = false;
    lanAnchor.add(ribbon, badge);
  }

  // 6. Worn Everyday Accessories: Fitted Crossbody Crescent Sling Bag OR Compact Mall Day Backpack
  if (!sitting && !prop && spine2Bone) {
    if (profile.wearAccessory === 'sling' && !profile.hasTudung) {
      const slingAnchor = makeBoneAnchor(spine2Bone, 0, 0, 0);
      const slingGeo = getCrossbodySlingGeometry(chestFrontZ, chestBackZ);
      const sling = new THREE.Mesh(slingGeo, ex.slingMats[Math.abs(seed) % ex.slingMats.length]);
      sling.castShadow = false;
      sling.receiveShadow = true;
      slingAnchor.add(sling);
    } else if (profile.wearAccessory === 'backpack') {
      const bpAnchor = makeBoneAnchor(spine2Bone, 0, 0.01, chestBackZ - 0.018);
      const bp = new THREE.Mesh(ex.backpackGeo, ex.backpackMats[Math.abs(seed) % ex.backpackMats.length]);
      bp.castShadow = false;
      bp.receiveShadow = true;
      bpAnchor.add(bp);
    }
  }

  // 7. Branded Malaysian Shopping Bag (1 Utama / Uniqlo / Parkson / Jaya Grocer / Sephora)
  //    Tracked in gravityProps so syncRigGravityProps keeps it hanging 100% plumb straight downward!
  if (allowBag && !sitting && !prop && profile.bagBrand && leftHandBone) {
    const bagAnchor = new THREE.Group();
    bagAnchor.scale.setScalar(b2m);
    bagAnchor.position.set(0.005 * b2m, 0.072 * b2m, -0.056 * b2m);
    bagAnchor.rotation.set(Math.PI, Math.PI * 0.5, 0);
    const bodyMesh = new THREE.Mesh(
      ex.bagBodyGeo,
      ex.bagBrandMats[profile.bagBrand] || ex.bagBrandMats['1utama']
    );
    const handlesMesh = new THREE.Mesh(ex.bagHandlesGeo, ex.bagHandleMat);
    bodyMesh.castShadow = false;
    bodyMesh.receiveShadow = true;
    handlesMesh.castShadow = false;
    bagAnchor.add(bodyMesh, handlesMesh);
    leftHandBone.add(bagAnchor);
    gravityProps.push({ node: bagAnchor, parentBone: leftHandBone, mode: 'bag' });
  }

  // 8. Branded Iced Malaysian Bubble Tea / Coffee Cup (CHAGEE / ZUS / TEALIVE) in RightHand!
  //    Tracked in gravityProps so it stays upright with lid & straw pointing straight up!
  if (allowBag && !sitting && !prop && profile.drinkBrand && rightHandBone) {
    const cupAnchor = new THREE.Group();
    cupAnchor.scale.setScalar(b2m);
    cupAnchor.position.set(0.012 * b2m, 0.074 * b2m, -0.042 * b2m);
    cupAnchor.rotation.set(Math.PI, 0, 0.04);
    const cupMesh = new THREE.Mesh(
      ex.cupBodyGeo,
      ex.drinkBrandMats[profile.drinkBrand] || ex.drinkBrandMats.chagee
    );
    const lidMesh = new THREE.Mesh(
      ex.lidAndStrawGeo,
      ex.drinkLidMats[profile.drinkBrand] || ex.drinkLidMats.chagee
    );
    cupMesh.castShadow = false;
    cupMesh.receiveShadow = true;
    lidMesh.castShadow = false;
    cupAnchor.add(cupMesh, lidMesh);
    rightHandBone.add(cupAnchor);
    gravityProps.push({ node: cupAnchor, parentBone: rightHandBone, mode: 'cup' });
  }
}

// ============================================================================
// PROCEDURAL FALLBACK RIG (SUPPORTS FULL MALAYSIAN TUDUNG, BATIK, DUPATTA & PROPS!)
// ============================================================================

function buildProceduralFallbackRig(seed, profile, { allowBag, sitting, idlePose, helmetHex, prop }) {
  const ex = initSharedExtras();
  const g = new THREE.Group();

  // Soft grounded radial AO contact shadow disc directly beneath every NPC's shoes
  // Positioned at y=0.026 (renderOrder=4) cleanly ABOVE y+0.022 planar floor reflectors so marble never washes it out!
  const footShadow = new THREE.Mesh(ex.shadowGeo, ex.shadowMat);
  footShadow.rotation.x = -Math.PI / 2;
  footShadow.position.y = 0.026;
  footShadow.renderOrder = 4;
  g.add(footShadow);

  const skinMat = getCachedFallbackSkinMaterial(profile.skinTint);
  const topMat = getCachedFabricMaterial(profile.topHex, { patternKey: profile.topPattern, roughness: 0.86 });
  const botMat = getCachedFabricMaterial(profile.botHex, { roughness: 0.88 });
  const shoeMat = getCachedFabricMaterial(MATTE_SNEAKER_COLORS[Math.abs(seed) % MATTE_SNEAKER_COLORS.length], { roughness: 0.78 });
  const hairMat = getCachedFallbackHairMaterial(profile.hairTint);

  const hipsBone = new THREE.Group();
  hipsBone.position.set(0, sitting ? 0.72 : 0.96, 0);
  g.add(hipsBone);

  const spine2Bone = new THREE.Group();
  spine2Bone.position.set(0, 0.30, 0);
  hipsBone.add(spine2Bone);

  const torsoMesh = new THREE.Mesh(profile.hasTudung ? ex.fbTorsoAndArmsFullGeo : ex.fbTorsoAndSleevesGeo, topMat);
  torsoMesh.castShadow = true;
  torsoMesh.receiveShadow = true;
  spine2Bone.add(torsoMesh);

  const skinMesh = new THREE.Mesh(profile.hasTudung ? ex.fbHeadOnlyGeo : ex.fbHeadAndForearmsGeo, skinMat);
  skinMesh.castShadow = true;
  spine2Bone.add(skinMesh);

  const headBone = new THREE.Group();
  headBone.position.set(0, 0.22, 0);
  spine2Bone.add(headBone);

  if (!profile.hasTudung) {
    const hairCap = new THREE.Mesh(ex.fbHairCapGeo, hairMat);
    headBone.add(hairCap);
  }

  // Hand bone anchors (local +Y pointing DOWN to match Mixamo LeftHand/RightHand convention!)
  const makeHandAnchor = (xOff) => {
    const arm = new THREE.Group();
    arm.position.set(xOff, 0.12, 0);
    spine2Bone.add(arm);
    const hand = new THREE.Group();
    hand.position.set(0, -0.52, 0);
    hand.rotation.x = Math.PI; // match Mixamo hand +Y = down
    arm.add(hand);
    return { arm, hand };
  };

  const left = makeHandAnchor(0.20);
  const right = makeHandAnchor(-0.20);

  const legsMesh = new THREE.Mesh(ex.fbLegsPairGeo, botMat);
  legsMesh.castShadow = true;
  const shoesMesh = new THREE.Mesh(ex.fbShoesPairGeo, shoeMat);
  hipsBone.add(legsMesh, shoesMesh);
  const leftLeg = hipsBone;
  const rightLeg = hipsBone;

  const gravityProps = [];
  attachMalaysianCulturalWear({
    ex,
    profile,
    bones: { headBone, spine2Bone, hipsBone, leftHandBone: left.hand, rightHandBone: right.hand },
    refSkinnedMesh: null,
    gravityProps,
    b2m: 1.0,
    chestFrontZ: 0.135,
    chestBackZ: -0.082,
    headTopY: 0.17,
    allowBag,
    sitting,
    idlePose,
    helmetHex,
    prop,
    seed
  });

  const personalScale = (profile.gender === 'F' ? 0.96 : 1.02) * (0.96 + (Math.abs(seed) % 5) * 0.02);
  g.scale.setScalar(personalScale);

  const rig = {
    group: g,
    charRoot: g,
    isSkinnedGLB: false,
    isIdle: Boolean(idlePose || sitting),
    profile,
    gravityProps,
    phase: seed * 1.7,
    mixer: null,
    walkAction: null,
    idleAction: null,
    torso: spine2Bone,
    headGroup: headBone,
    baseHeadRotY: 0,
    leftLeg,
    leftCalf: null,
    rightLeg,
    rightCalf: null,
    leftArm: left.arm,
    leftForearm: null,
    rightArm: right.arm,
    rightForearm: null
  };
  syncRigGravityProps(rig, 0);
  return rig;
}

// ============================================================================
// MAIN EXPORT: INSTANTIATE AUTHENTIC MALAYSIAN SHOPPER / STAFF RIG
// ============================================================================

/**
 * Instantiate an anatomically sculpted, skeletally animated AAA .glb Malaysian shopper or staff member!
 * Maintains 100% backwards-compatible return signature for crowdSystem, mallArchitecture & iconicAttractions.
 */
export function createSculptedHumanRig(
  seed = 1,
  {
    allowBag = true,
    sitting = false,
    idlePose = false,
    shirtHex = null,
    pantsHex = null,
    helmetHex = null,
    prop = null,
    modelIdx = null,
    culturalProfile = null,
    scaleMultiplier = 1.0
  } = {}
) {
  const ex = initSharedExtras();

  // Determine cultural profile:
  // - If caller passed an explicit culturalProfile (crowdSystem), use it directly!
  // - If caller passed explicit uniform colors / sports prop / helmet (staff, surfer, concierge),
  //   respect their uniform strictly and only add tasteful local Malaysian touches (e.g., uniform tudung on ~22% female staff).
  const isCustomUniform = Boolean(shirtHex || helmetHex || prop || sitting);
  let profile;
  if (culturalProfile) {
    profile = { ...culturalProfile };
  } else if (isCustomUniform) {
    const baseModel = modelIdx !== null ? Math.abs(modelIdx) % 3 : Math.abs(seed) % 3;
    const isFemale = baseModel === 1;
    profile = {
      gender: isFemale ? 'F' : 'M',
      modelIdx: baseModel,
      culture: 'uniform_staff',
      topHex: shirtHex || MATTE_CASUAL_TOP_COLORS[(Math.abs(seed) * 3) % MATTE_CASUAL_TOP_COLORS.length],
      botHex: pantsHex || MATTE_CASUAL_BOTTOM_COLORS[(Math.abs(seed) * 5) % MATTE_CASUAL_BOTTOM_COLORS.length],
      topPattern: null,
      skinTint: MALAYSIAN_SKIN_TINTS[Math.abs(seed) % MALAYSIAN_SKIN_TINTS.length],
      hairTint: MALAYSIAN_HAIR_TINTS[Math.abs(seed) % MALAYSIAN_HAIR_TINTS.length],
      hasTudung: Boolean(isFemale && !helmetHex && !prop && !sitting && Math.abs(seed) % 4 === 0),
      tudungHex: shirtHex ? '#dcd4c8' : '#7e95a8',
      tudungStyle: 'bawal',
      tudungPrinted: false,
      hasModestTunicHem: false,
      hasSongkok: false,
      hasDupatta: false,
      hasLanyard: false,
      bagBrand: null,
      drinkBrand: null,
      wearAccessory: null
    };
  } else {
    profile = pickMalaysianProfile(seed, modelIdx === 1 ? 'F' : modelIdx === 0 || modelIdx === 2 ? 'M' : null);
  }

  if (shirtHex) profile.topHex = shirtHex;
  if (pantsHex) profile.botHex = pantsHex;
  if (modelIdx !== null) profile.modelIdx = Math.abs(modelIdx) % 3;

  // Procedural fallback with full Malaysian garments & accessories if called before GLB preload!
  if (preloadedTemplates.length === 0) {
    return buildProceduralFallbackRig(seed, profile, { allowBag, sitting, idlePose, helmetHex, prop });
  }

  const g = new THREE.Group();

  // Soft grounded radial contact shadow disc directly beneath every NPC's shoes (zero floating feet!)
  // Soft grounded radial AO contact shadow disc directly beneath every NPC's shoes
  // Positioned at y=0.026 (renderOrder=4) cleanly ABOVE y+0.022 planar floor reflectors so marble never washes it out!
  const footShadow = new THREE.Mesh(ex.shadowGeo, ex.shadowMat);
  footShadow.rotation.x = -Math.PI / 2;
  footShadow.position.y = 0.026;
  footShadow.renderOrder = 4;
  g.add(footShadow);

  const tmplIdx = Math.abs(profile.modelIdx ?? seed) % preloadedTemplates.length;
  const tmpl = preloadedTemplates[tmplIdx];

  // Ensure tudung/modest skirt only attaches to female template ('claire') so male models never get hijabs
  if (tmpl.gender !== 'F') {
    profile.hasTudung = false;
    profile.hasModestTunicHem = false;
  } else {
    profile.hasSongkok = false;
  }

  const charRoot = SkeletonUtils.clone(tmpl.scene);
  const basePersonalRatio = (0.95 + (Math.abs(seed) % 5) * 0.022) * scaleMultiplier;
  const personalScale = tmpl.normScale * basePersonalRatio;
  charRoot.scale.setScalar(personalScale);
  charRoot.position.y = tmpl.baseYOffset * basePersonalRatio + (sitting ? -0.26 : 0.0);
  g.add(charRoot);

  const topHex = profile.topHex || MATTE_CASUAL_TOP_COLORS[(Math.abs(seed) * 3) % MATTE_CASUAL_TOP_COLORS.length];
  const botHex = profile.botHex || MATTE_CASUAL_BOTTOM_COLORS[(Math.abs(seed) * 5) % MATTE_CASUAL_BOTTOM_COLORS.length];
  const shoeHex = MATTE_SNEAKER_COLORS[Math.abs(seed) % MATTE_SNEAKER_COLORS.length];

  let headBone = null;
  let leftHandBone = null;
  let rightHandBone = null;
  let leftShoulderBone = null;
  let rightShoulderBone = null;
  let leftArmBone = null;
  let rightArmBone = null;
  let leftForeArmBone = null;
  let rightForeArmBone = null;
  let leftUpLegBone = null;
  let rightUpLegBone = null;
  let leftLegBone = null;
  let rightLegBone = null;
  let spineBone = null;
  let spine2Bone = null;
  let hipsBone = null;
  let refSkinnedMesh = null;

  charRoot.traverse((obj) => {
    if (obj.isBone) {
      if (obj.name === 'Head') headBone = obj;
      else if (obj.name === 'LeftHand') leftHandBone = obj;
      else if (obj.name === 'RightHand') rightHandBone = obj;
      else if (obj.name === 'LeftShoulder') leftShoulderBone = obj;
      else if (obj.name === 'RightShoulder') rightShoulderBone = obj;
      else if (obj.name === 'LeftArm') leftArmBone = obj;
      else if (obj.name === 'RightArm') rightArmBone = obj;
      else if (obj.name === 'LeftForeArm') leftForeArmBone = obj;
      else if (obj.name === 'RightForeArm') rightForeArmBone = obj;
      else if (obj.name === 'LeftUpLeg') leftUpLegBone = obj;
      else if (obj.name === 'RightUpLeg') rightUpLegBone = obj;
      else if (obj.name === 'LeftLeg') leftLegBone = obj;
      else if (obj.name === 'RightLeg') rightLegBone = obj;
      else if (obj.name === 'Spine2') spine2Bone = obj;
      else if (obj.name === 'Spine1' || obj.name === 'Spine') spineBone = obj;
      else if (obj.name === 'Hips') hipsBone = obj;
    }
    if (obj.isMesh) {
      obj.castShadow = true;
      obj.receiveShadow = true;
      obj.frustumCulled = false;

      const nm = obj.name || '';
      const nmLower = nm.toLowerCase();

      if (obj.isSkinnedMesh && (nm === 'Wolf3D_Outfit_Bottom' || (!refSkinnedMesh && tmpl.gender === 'F' && nm.includes('Bottom')))) {
        refSkinnedMesh = obj;
      }

      if (nm === 'Wolf3D_Glasses') {
        obj.visible = Math.abs(seed) % 3 === 0;
      }

      // Hide Claire's hair mesh whenever wearing a sculpted 3D tudung/hijab (ZERO hair poking through chiffon!)
      if (profile.hasTudung && nmLower.includes('hair')) {
        obj.visible = false;
        return;
      }

      const isRemyBodyMesh = tmpl.key === 'remy' && nm === 'Body';
      const isTopMesh = nm === 'Wolf3D_Outfit_Top' || nm === 'Tops' || nm === 'Ch28_Hoody' || nm === 'Ch02_Cloth';
      const isBotMesh = nm === 'Wolf3D_Outfit_Bottom' || nm === 'Bottoms' || nm === 'Ch28_Pants';
      const isShoeMesh = nm === 'Ch28_Sneakers' || nm === 'Shoes' || nm === 'Wolf3D_Outfit_Footwear';
      const isSkinMesh =
        !isRemyBodyMesh &&
        (nm === 'Wolf3D_Head' || nm === 'Wolf3D_Body' || nm === 'Ch28_Body');
      const isHairMesh = nmLower.includes('hair');

      if (isRemyBodyMesh && obj.material && !Array.isArray(obj.material)) {
        const srcMap = obj.material.userData?.origMap || obj.material.map;
        const rcMap = getRecoloredDarkClothingTexture(srcMap, topHex, true, null);
        obj.material = getTintedMaterial(obj.material, topHex, 'remy_body', rcMap, true);
      } else if (isTopMesh && obj.material && !Array.isArray(obj.material)) {
        const srcMap = obj.material.userData?.origMap || obj.material.map;
        const rcMap = getRecoloredDarkClothingTexture(srcMap, topHex, false, profile.topPattern || null);
        const keyTag = profile.topPattern ? `top_${profile.topPattern}` : 'top';
        obj.material = getTintedMaterial(obj.material, topHex, keyTag, rcMap, false);
      } else if (isBotMesh && obj.material && !Array.isArray(obj.material)) {
        const srcMap = obj.material.userData?.origMap || obj.material.map;
        const rcMap = getRecoloredDarkClothingTexture(srcMap, botHex, false, null);
        obj.material = getTintedMaterial(obj.material, botHex, 'bot', rcMap, false);
      } else if (isShoeMesh && obj.material && !Array.isArray(obj.material)) {
        const srcMap = obj.material.userData?.origMap || obj.material.map;
        const rcMap = getRecoloredDarkClothingTexture(srcMap, shoeHex, false, null);
        obj.material = getTintedMaterial(obj.material, shoeHex, 'shoe', rcMap, false);
      } else if (isSkinMesh && obj.material && !Array.isArray(obj.material) && profile.skinTint && profile.skinTint !== '#ffffff') {
        obj.material = getCachedSkinOrHairMaterial(obj.material, profile.skinTint, 'skin');
      } else if (isHairMesh && obj.material && !Array.isArray(obj.material) && profile.hairTint) {
        obj.material = getCachedSkinOrHairMaterial(obj.material, profile.hairTint, 'hair');
      }
    }
  });

  // Exact bone-to-meter factor compensating for BOTH template bone scaling (0.01 on remy/david!)
  // and per-shopper height ratio (so every tudung, bag, drink cup, and lanyard is real-world meter scale!)
  const b2m = tmpl.boneToMeter;
  const upperSpine = spine2Bone || spineBone;

  // Attach Malaysian 3D garments (tudung, skinned baju kurung tunic/skirt, songkok, dupatta) & local props
  const gravityProps = [];
  attachMalaysianCulturalWear({
    ex,
    profile,
    bones: {
      headBone,
      spine2Bone: upperSpine,
      hipsBone,
      leftHandBone,
      rightHandBone
    },
    refSkinnedMesh,
    gravityProps,
    b2m,
    chestFrontZ: tmpl.chestFrontZ,
    chestBackZ: tmpl.chestBackZ,
    headTopY: tmpl.headTopY,
    allowBag,
    sitting,
    idlePose,
    helmetHex,
    prop,
    seed
  });

  // Legacy sports / phone props for iconicAttractions (FlowRider, batting cage, etc.) — shared geometries & bone-scaled!
  if (prop && rightHandBone) {
    const propG = new THREE.Group();
    propG.scale.setScalar(b2m);
    if (prop === 'racket') {
      const shaft = new THREE.Mesh(ex.propRacketShaftGeo, ex.handleMat);
      shaft.position.set(0, 0.16, 0.05);
      const headR = new THREE.Mesh(ex.propRacketHeadGeo, ex.racketHeadMat);
      headR.rotation.z = Math.PI / 2;
      headR.position.set(0, 0.36, 0.05);
      propG.add(shaft, headR);
    } else if (prop === 'bat') {
      const bat = new THREE.Mesh(ex.propBatGeo, ex.batMat);
      bat.position.set(0, 0.36, 0.04);
      propG.add(bat);
    } else if (prop === 'phone') {
      const ph = new THREE.Mesh(ex.propPhoneGeo, ex.handleMat);
      ph.position.set(0, 0.06, 0.04);
      propG.add(ph);
    }
    rightHandBone.add(propG);
  }

  // Real Skeletal AnimationMixer driving motion-captured Mixamo walk & natural standing idle!
  const mixer = new THREE.AnimationMixer(charRoot);
  let walkAction = null;
  let idleAction = null;
  let baseHeadRotY = 0;

  if (idlePose || sitting) {
    if (tmpl.idleClip) {
      idleAction = mixer.clipAction(tmpl.idleClip);
      idleAction.play();
      mixer.update((Math.abs(seed) * 0.73) % Math.max(0.5, tmpl.idleClip.duration));
    }
    if (!sitting) {
      if (!tmpl.idleClip) {
        if (leftShoulderBone) leftShoulderBone.quaternion.set(0.509, 0.465, -0.605, 0.398);
        if (rightShoulderBone) rightShoulderBone.quaternion.set(0.557, -0.446, 0.538, 0.447);
        if (leftArmBone) leftArmBone.quaternion.set(0.472, 0.165, 0.087, 0.861).premultiply(Q_TUCK_IDLE);
        if (rightArmBone) rightArmBone.quaternion.set(0.499, -0.144, -0.112, 0.847).premultiply(Q_TUCK_IDLE);
      }
      if (leftForeArmBone) leftForeArmBone.quaternion.set(0.03, 0.0, 0.21, 0.977);
      if (rightForeArmBone) rightForeArmBone.quaternion.set(0.03, 0.0, -0.20, 0.979);
      if (headBone) {
        const yawOffset = ((Math.abs(seed) % 7) - 3) * 0.04;
        headBone.rotation.y += yawOffset;
        baseHeadRotY = headBone.rotation.y;
      }
    }
    if (sitting && leftUpLegBone && rightUpLegBone && leftLegBone && rightLegBone) {
      leftUpLegBone.rotation.x = -1.35;
      rightUpLegBone.rotation.x = -1.35;
      leftLegBone.rotation.x = 1.35;
      rightLegBone.rotation.x = 1.35;
    }
  } else {
    if (tmpl.walkClip) {
      walkAction = mixer.clipAction(tmpl.walkClip);
      walkAction.play();
      mixer.update((Math.abs(seed) * 0.41) % Math.max(0.5, tmpl.walkClip.duration));
    } else if (tmpl.idleClip) {
      idleAction = mixer.clipAction(tmpl.idleClip);
      idleAction.play();
      mixer.update((Math.abs(seed) * 0.5) % Math.max(0.5, tmpl.idleClip.duration));
    }
  }

  const noopPivot = new THREE.Group();

  const rig = {
    group: g,
    charRoot,
    isSkinnedGLB: true,
    isIdle: Boolean(idlePose || sitting),
    profile,
    gravityProps,
    phase: seed * 1.7,
    mixer,
    walkAction,
    idleAction,
    torso: upperSpine || noopPivot,
    headGroup: headBone || noopPivot,
    baseHeadRotY,
    leftLeg: noopPivot,
    leftCalf: null,
    rightLeg: noopPivot,
    rightCalf: null,
    leftArm: noopPivot,
    leftForearm: null,
    rightArm: noopPivot,
    rightForearm: null
  };
  // Align shopping bags straight down under gravity & drinks upright on Frame 1!
  syncRigGravityProps(rig, 0);
  return rig;
}
