// Stage 3 Fidelity Data Module: Rainforest Atrium (LG–3F)
// Photo-matched against the April 2025 1 Utama 4K walkthrough (https://www.youtube.com/watch?v=l3GO3u6Keaw).
// Strictly additive via src/data/fidelity/index.js — zero edits to mallLayout.js.

export const storePatches = [
  // === LG RAINFOREST (01:38:51–01:39:15) ===
  {
    match: { lot: 'LG302', floor: 0 },
    patch: {
      brandBg: '#f4f5f7',
      brandFg: '#dc2626',
      accent: '#dc2626',
      subtitle: 'Japanese Home Electronics & OLED TVs • Base of Rainforest Escalator'
    }
  },
  {
    match: { lot: 'LG350', floor: 0 },
    patch: {
      brandBg: '#23262e',
      brandFg: '#d9f99d',
      accent: '#f97316',
      subtitle: 'Nautical Seafood in a Pan • Wall-Mounted Marlin & Lifebuoy'
    }
  },
  {
    match: { lot: 'LG348', floor: 0 },
    patch: {
      brandBg: '#18181a',
      brandFg: '#ffffff',
      accent: '#ef4444',
      subtitle: 'Authentic Thai Street Cuisine • Matte Black Rainforest Dining'
    }
  },

  // === GF RAINFOREST (01:25:03–01:33:51) ===
  {
    match: { lot: 'G353', floor: 1 },
    patch: {
      brandBg: '#1f1f1f',
      brandFg: '#f5d08a',
      accent: '#d97706',
      subtitle: 'Highland Yunnan Steam Pot Chicken • Rainforest West Portal'
    }
  },
  {
    match: { lot: 'G355', floor: 1 },
    patch: {
      brandBg: '#a8b4b4',
      brandFg: '#f59e0b',
      accent: '#ea580c',
      subtitle: 'Self-Serving Hotpot • Open Canopy Concourse Dining Terrace'
    }
  },
  {
    match: { lot: 'G342-G343', floor: 1 },
    patch: {
      brandBg: '#1b4332',
      brandFg: '#d9f99d',
      accent: '#a3e635',
      subtitle: 'Iconic Malaysian Nasi Bojari • Deep Forest-Green Rainforest Facade'
    }
  },

  // === 1F RAINFOREST (00:51:15–00:52:03, 01:16:09–01:23:51) ===
  {
    match: { lot: 'F351', floor: 2 },
    patch: {
      brandBg: '#1b1817',
      brandFg: '#ef4444',
      accent: '#ef4444',
      subtitle: 'Flame-Grilled PERi-PERi Chicken • Raw Concrete & Carved Wood Patio'
    }
  },
  {
    match: { lot: 'F352', floor: 2 },
    patch: {
      brandBg: '#1e1e20',
      brandFg: '#ffffff',
      accent: '#15803d',
      subtitle: 'Rainforest Canopy Coffee • Ribbed Wave-Slat Timber Soffit'
    }
  },

  // === 2F RAINFOREST (00:00:12–00:05:12, 00:38:27–00:38:51) ===
  {
    match: { lot: 'S302', floor: 3 },
    patch: {
      brandBg: '#dcd8cf',
      brandFg: '#1e3a8a',
      accent: '#2563eb',
      subtitle: 'KEDAI PAKAIAN SUKAN • Light Slatted Fascia Opposite Food District'
    }
  },
  {
    match: { lot: 'S303A-S303B', floor: 3 },
    patch: {
      name: 'CONVERSE • NEW BALANCE',
      brandBg: '#141416',
      brandFg: '#ffffff',
      accent: '#f8fafc',
      subtitle: 'S303 Butik • Chuck Taylor All Star & Made in USA 990'
    }
  },
  {
    match: { lot: 'S346-S347', floor: 3 },
    patch: {
      brandBg: '#141519',
      brandFg: '#ffffff',
      accent: '#9f1239',
      subtitle: 'Pork-Free Food Hall • More Seats More Food Foliage Tunnels • Rainforest Bridge Edge'
    }
  },
  {
    match: { lot: 'S335A', floor: 3 },
    patch: {
      brandBg: '#9c856b',
      brandFg: '#ffffff',
      accent: '#e8dcc8',
      subtitle: 'Warm Taupe-Wood Home Décor & Florals • Rainforest Atrium Rim'
    }
  }
];

export const extraLandmarks = [
  {
    id: 'rf-treetop-adventure-gf',
    name: 'GF Rainforest Treetop Adventure & Arboretum',
    wing: 'New Wing • Ground Floor (G) Rainforest',
    floor: 1,
    x: 21.8,
    z: -9.8,
    yaw: 0.72,
    category: 'Eco Landmark',
    description: 'Check in at the natural bamboo G353 Treetop Adventure pavilion beside the Arboretum 1 Utama endangered-tree board and mustard-yellow canopy rope course.',
    isStamp: false,
    upoints: 100
  },
  {
    id: 'rf-food-district-2f',
    name: '2F Food District & Foliage Arches',
    wing: 'New Wing • 2F Rainforest',
    floor: 3,
    x: 24.8,
    z: 17.8,
    yaw: Math.PI,
    category: 'Dining Hub',
    description: 'Artisan pork-free food hall facing the 2F Rainforest Suspension Bridge with Western & Grill, Torii Teppanyaki, Hon Kee Porridge, and the burgundy More Seats More Food foliage tunnel.',
    isStamp: false,
    upoints: 100
  }
];
