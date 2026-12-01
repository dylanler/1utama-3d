// ============================================================================
// FIDELITY DATA PATCHES — PROMENADE LINK (LG–3F)
// Photo-matched against 2025 1 Utama 4K Walkthrough Video (l3GO3u6Keaw)
// ============================================================================

export const storePatches = [
  // --- GF PROMENADE (floor 1) ---
  {
    match: { lot: 'G213A' },
    patch: {
      subtitle: 'Michelin-Starred Fujian Cuisine • Sky-Blue 莆田 Pillar & Gong Cha Corner',
      brandBg: '#334155',
      brandFg: '#ffffff',
      accent: '#7cb3cf'
    }
  },
  {
    match: { lot: 'G212' },
    patch: {
      subtitle: 'Artisan European Pastries • Muted Plum-Charcoal Facade',
      brandBg: '#3a323c',
      brandFg: '#ffffff',
      accent: '#c084fc'
    }
  },
  {
    match: { lot: 'G210C' },
    patch: {
      subtitle: 'Sichuan Sauerkraut Fish • Horizontal Black Slats & Mustard Interior',
      brandBg: '#121316',
      brandFg: '#ffffff',
      accent: '#facc15'
    }
  },
  {
    match: { lot: 'G215-G216' },
    patch: {
      subtitle: 'Thai Steamboat • Forest-Green Bulkhead • Oversea & Bask Bear Coffee',
      brandBg: '#2e6e42',
      brandFg: '#ffffff',
      accent: '#4ade80'
    }
  },
  {
    match: { lot: 'G201' },
    patch: {
      subtitle: 'Hokkaido Artisan Breads • Bright White & Sage-Green Bakery',
      brandBg: '#eef2eb',
      brandFg: '#166534',
      accent: '#4ade80'
    }
  },

  // --- 1F PROMENADE (floor 2) ---
  {
    match: { lot: 'F202-F203' },
    patch: {
      name: 'CU • VANZO',
      subtitle: 'South Korean Convenience (씨유) • Lime & Purple Pill Fascia',
      brandBg: '#6d28d9',
      brandFg: '#ffffff',
      accent: '#84cc16'
    }
  },

  // --- 2F PROMENADE (floor 3) ---
  {
    match: { lot: 'S202D' },
    patch: {
      subtitle: 'White & Cobalt-Blue Car Mats • Chartreuse Inside Scoop Ice Cream',
      brandBg: '#e5e7eb',
      brandFg: '#1d4ed8',
      accent: '#2563eb'
    }
  },
  {
    match: { lot: 'S212' },
    patch: {
      subtitle: 'White Fascia • Protruding Terracotta-Red Res|Toe|Run 3D Box',
      brandBg: '#f4f4f5',
      brandFg: '#18181b',
      accent: '#b94130'
    }
  },
  {
    match: { lot: 'S213A' },
    patch: {
      subtitle: 'ITSU 御手 Wellness Chairs & Hypergear Waterproof Gear',
      brandBg: '#f4f4f5',
      brandFg: '#18181b',
      accent: '#2563eb'
    }
  },
  {
    match: { lot: 'S216A' },
    patch: {
      subtitle: 'Pusat Gimnasium S-216A • Purple-White Glow & Corrugated Wall',
      brandBg: '#18181b',
      brandFg: '#ffffff',
      accent: '#a855f7'
    }
  }
];

export const kioskPatches = [
  {
    match: { id: 'k-pokedots' },
    patch: {
      sub: 'Hot-Pink Solid-Walled Pavilion • Potted Foliage & Wood Bench',
      color: '#e01b78',
      accent: '#ffffff'
    }
  },
  {
    match: { id: 'k-chizu' },
    patch: {
      sub: 'No.1 Cheese Tea • Beige Fascia, Teal Menu & Brown チズ Medallion',
      color: '#c8a97e',
      accent: '#0d9488'
    }
  },
  {
    match: { id: 'k-samsung' },
    patch: {
      sub: 'SK2A Kedai Alat Telekomunikasi • Galaxy S25 Ultra & Galaxy AI',
      color: '#f8fafc',
      accent: '#1e293b'
    }
  },
  {
    match: { id: 'k-baskin' },
    patch: {
      sub: 'FK-8 Curved Purple Canopy • Magenta LED Trim & 31 Flavours',
      color: '#6b21a8',
      accent: '#ec4899'
    }
  }
];

export const extraKiosks = [
  {
    id: 'k-royce-gf',
    lot: 'GK210',
    name: 'ROYCE’',
    sub: 'Hokkaido Nama Chocolate • White & Royal-Blue Backlit Counter',
    floor: 1,
    x: 6.5,
    z: -6.2,
    color: '#f8fafc',
    accent: '#1d4ed8',
    kind: 'bakery'
  },
  {
    id: 'k-vanzo-1f',
    lot: 'FK2A',
    name: 'VANZO',
    sub: 'Smart Car Diffuser • Black & Gold Luxury Island Pavilion',
    floor: 2,
    x: -16.0,
    z: -6.2,
    color: '#111827',
    accent: '#d4af37',
    kind: 'perfume'
  },
  {
    id: 'k-lung-ngen',
    lot: 'SK3',
    name: 'LUNG NGEN CLAYPOT COFFEE',
    sub: 'Traditional Claypot Kopi • Terracotta Fretwork & Paper Lanterns',
    floor: 3,
    x: -1.5,
    z: 6.2,
    color: '#b84225',
    accent: '#f59e0b',
    kind: 'cafe'
  },
  {
    id: 'k-eureka-prom',
    lot: 'SK26',
    name: 'EUREKA SNACK BAR',
    sub: 'Timber-Slatted Gourmet Popcorn Island • 2F Promenade West',
    floor: 3,
    x: -22.5,
    z: -6.2,
    color: '#78350f',
    accent: '#facc15',
    kind: 'popcorn'
  }
];
