// Stage 3 Fidelity Data Module: Rainforest Atrium (LG–3F)
// Photo-matched against the April 2025 1 Utama 4K walkthrough (https://www.youtube.com/watch?v=l3GO3u6Keaw).
// Strictly additive via src/data/fidelity/index.js — zero edits to mallLayout.js.

export const storePatches = [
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

  // === 2F RAINFOREST (00:00:12–00:05:12, 00:38:27–00:38:51) ===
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
      subtitle: 'Warm Taupe-Wood Home Décor & Florals • 2F Highstreet Rim'
    }
  }
];

export const extraLandmarks = [
  {
    id: 'rf-treetop-adventure-gf',
    name: 'GF Rainforest Treetop Adventure & Arboretum',
    wing: 'Rainforest',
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
    wing: 'Rainforest',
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
