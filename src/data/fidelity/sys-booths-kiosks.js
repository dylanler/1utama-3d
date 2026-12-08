// ============================================================================
// Stage 3 Fidelity Data Module: sys-booths-kiosks
// Photo-matched 2025 walkthrough metadata patches for existing concourse KIOSKS.
// New concourse booths, kiosks & atrium setups are built directly in
// src/world/fidelity/sys-booths-kiosks.js (with full custom 3D + interactables)
// so they never fall through to mallArchitecture's generic newsplus branch.
// ============================================================================

export const kioskPatches = [
  // LG
  {
    match: { id: 'k-bungkus' },
    patch: {
      name: 'BUNGKUS KAW KAW',
      sub: 'Cham, Nasi Lemak & Teh Tarik • Old Wing West Void',
      color: '#2c3a24',
      accent: '#fde047'
    }
  },

  // GF (G)
  {
    match: { id: 'k-photoism' },
    patch: {
      name: 'PHOTOISM',
      sub: 'Korean 4-Cut Self-Photo Studio • Ivy & Fairy-Light Trim',
      color: '#18181b',
      accent: '#f8fafc'
    }
  },
  {
    match: { id: 'k-popmart-robo' },
    patch: {
      lot: 'GV1',
      name: 'POP MART VENDING MACHINE',
      sub: 'Blind-Box Robo Shop Vending & Undulating Rainbow Ribbon Wall • 1UE GF',
      color: '#facc15',
      accent: '#111827'
    }
  },
  {
    match: { id: 'k-nespresso' },
    patch: {
      name: 'NESPRESSO',
      sub: 'Grand Cru Coffee Boutique & Capsule Tasting Bar • Centre Court West',
      color: '#1c1917',
      accent: '#d4af37'
    }
  },
  {
    match: { id: 'k-cinnabon' },
    patch: {
      name: 'CINNABON',
      sub: 'Freshly Baked Cinnamon Rolls & Specialty Coffee • Opposite Tomei',
      color: '#1a2b56',
      accent: '#fde68a'
    }
  },
  {
    match: { id: 'k-nadeje' },
    patch: {
      name: 'NADEJE PATISSERIE',
      sub: 'Melaka Mille Crêpe & Crimson Velvet Seating Lounge • Opposite AEON',
      color: '#25267a',
      accent: '#c8a64c'
    }
  },
  {
    match: { id: 'k-luxe-pop' },
    patch: {
      name: 'TOM FORD BEAUTY PAVILION',
      sub: 'LUXE G Luxury Fragrance Pavilion & Pebble Seating',
      color: '#111318',
      accent: '#d4af37'
    }
  },

  // 1F (F)
  {
    match: { id: 'k-memori' },
    patch: {
      name: 'MEMORI 추억',
      sub: 'Korean 4-Cut Self-Photo Booth & Hollywood Vanity Mirror • 1UE Link',
      color: '#6d5fa8',
      accent: '#f472b6'
    }
  },
  {
    match: { id: 'k-boost' },
    patch: {
      name: 'BOOST JUICE BARS',
      sub: 'Love Life Smoothies & Fresh Juices • Outside AEON 1F',
      color: '#65a30d',
      accent: '#bef264'
    }
  },
  {
    match: { id: 'k-baskin' },
    patch: {
      name: 'BASKIN-ROBBINS',
      sub: '31 Handcrafted Flavours • Purple & Pink LED Canopy • 1F Promenade',
      color: '#6b21a8',
      accent: '#ec4899'
    }
  },
  {
    match: { id: 'k-ogawa' },
    patch: {
      name: 'OGAWA WELLNESS PAVILION',
      sub: 'Massage Chair Showcase Island • 1F Promenade Center',
      color: '#27272a',
      accent: '#dc2626'
    }
  },
  {
    match: { id: 'k-havaianas' },
    patch: {
      lot: 'FK1A',
      name: 'HAVAIANAS',
      sub: 'Terracotta-Red Brazilian Flip-Flop Pavilion • 1F Highstreet',
      color: '#d84315',
      accent: '#fef08a'
    }
  },
  {
    match: { id: 'k-yomaro' },
    patch: {
      name: 'YOMARO YOGURT',
      sub: 'German Frozen Yogurt & Fresh Toppings • 1F Highstreet',
      color: '#166534',
      accent: '#f97316'
    }
  },

  // 2F (S)
  {
    match: { id: 'k-tealive' },
    patch: {
      name: 'tealive plus',
      sub: 'Exclusive Tea Blends • Purple Hexagonal Island & POSITIVITY Sign',
      color: '#312e81',
      accent: '#c084fc'
    }
  },
  {
    match: { id: 'k-mynews2f' },
    patch: {
      name: 'HWC COFFEE',
      sub: 'Matte-Black Steel Island • 3 Digital Menu Screens • Opposite Soxworld',
      color: '#18181b',
      accent: '#38bdf8'
    }
  },
  {
    match: { id: 'k-chizu' },
    patch: {
      name: 'CHIZU チズ',
      sub: 'No. 1 Cheese Tea in Malaysia • Morning Deal 30% Off • 2F Promenade',
      color: '#9a7b56',
      accent: '#2dd4bf'
    }
  },
  {
    match: { id: 'k-samsung' },
    patch: {
      name: 'SAMSUNG EXPERIENCE',
      sub: 'Galaxy S25 Ultra • Galaxy AI • SK2A 2F Promenade',
      color: '#0f172a',
      accent: '#38bdf8'
    }
  },
  {
    match: { id: 'k-pokedots' },
    patch: {
      name: 'pokédots.',
      sub: 'Hot-Pink Concourse Island • 2F Promenade East',
      color: '#ec1878',
      accent: '#fce7f3'
    }
  },
  {
    match: { id: 'k-haagen' },
    patch: {
      name: 'HÄAGEN-DAZS',
      sub: 'Luxury Gelato & Ice Cream Café Booth • 2F Highstreet',
      color: '#4c0519',
      accent: '#fde68a'
    }
  },
  {
    match: { id: 'k-sushizanmai' },
    patch: {
      name: 'SUSHI ZANMAI 寿司三昧',
      sub: 'Open-Concept Timber-Slatted Conveyor Sushi Pavilion • 2F Highstreet',
      color: '#8ab14c',
      accent: '#dc2626'
    }
  }
];
