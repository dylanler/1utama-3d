// Stage 3 Fidelity Data Registry: 1 Utama E (LG – 3F)
// Photo-matched against 2025 1 Utama walkthrough video (seg-03, seg-05, seg-08).

export const storePatches = [
  // GF 1UE verified storefront palette & metadata corrections
  {
    match: { lot: 'G621-G622', floor: 1 },
    patch: {
      brandBg: '#f4f4f5',
      brandFg: '#18181b',
      accent: '#facc15',
      subtitle: 'Signature Mala Tang & Bone Broth • Bright Yellow Column Wrap'
    }
  },
  {
    match: { lot: 'G619-G620', floor: 1 },
    patch: {
      brandBg: '#5c221d',
      brandFg: '#ffffff',
      accent: '#a49e46',
      subtitle: 'Modern Peranakan Kopitiam • Olive-Gold & Maroon Fretwork'
    }
  },
  {
    match: { lot: 'G623-G625', floor: 1 },
    patch: {
      brandBg: '#f5ede0',
      brandFg: '#3f2a1d',
      accent: '#ea580c',
      subtitle: 'Coming Soon Illustrated Mural • Malaysian & Thai Street Eats'
    }
  },
  {
    match: { lot: 'G627', floor: 1 },
    patch: {
      brandBg: '#c8281e',
      brandFg: '#ffffff',
      accent: '#fef08a',
      subtitle: 'Since 1997 Ice Cream & Tea • Snow King Statue • MRT Pintu B'
    }
  },
  {
    match: { lot: 'G616-G617', floor: 1 },
    patch: {
      brandBg: '#4c1d95',
      brandFg: '#fef08a',
      accent: '#eab308',
      subtitle: 'Muslim-Friendly Wellness Spa & Aesthetic Clinic'
    }
  },
  {
    match: { lot: 'G618', floor: 1 },
    patch: {
      brandBg: '#facc15',
      brandFg: '#1e3a8a',
      accent: '#dc2626',
      subtitle: 'Clinical Pharmacy Beside 1UE Restrooms & Surau'
    }
  },
  {
    match: { lot: 'G613A-G613B', floor: 1 },
    patch: {
      brandBg: '#ede6d8',
      brandFg: '#2d2118',
      accent: '#d97706',
      subtitle: 'Seoul Steamed Brioche Bread • Curved Beige Soffit & Bread Pillar'
    }
  },
  {
    match: { lot: 'G602-G609', floor: 1 },
    patch: {
      brandBg: '#1c1e24',
      brandFg: '#ffffff',
      accent: '#ec4899',
      subtitle: 'Football • Running • Cycling • Full-Height Magenta LED Video Wall'
    }
  },

  // 1F 1UE District K verified storefront corrections
  {
    match: { lot: 'F619', floor: 2 },
    patch: {
      name: 'F619 KAFE PERMAINAN',
      subtitle: 'Kids Play Café • Ball Pit & Creative Workshop • 1UE 1F',
      brandBg: '#f8fafc',
      brandFg: '#18181b',
      accent: '#3b82f6'
    }
  },
  {
    match: { lot: 'F614', floor: 2 },
    patch: {
      brandBg: '#facc15',
      brandFg: '#1e1b4b',
      accent: '#84cc16',
      subtitle: 'VR Escape Room & Neon Shooting Bays • RM60/Pax'
    }
  },
  {
    match: { lot: 'F615', floor: 2 },
    patch: {
      brandBg: '#3f4248',
      brandFg: '#ffffff',
      accent: '#ef4444',
      subtitle: 'Live Broadcast Studio • Glowing Red & Blue Radio-Wave Sign'
    }
  },
  {
    match: { lot: 'F603A-F613', floor: 2 },
    patch: {
      brandBg: '#1e3a8a',
      brandFg: '#ffffff',
      accent: '#ec4899',
      subtitle: 'Korea’s Neon Roller Rink & Cafe Disco • Let The Good Times Roll'
    }
  },

  // 2F 1UE verified storefront corrections
  {
    match: { lot: 'S620', floor: 3 },
    patch: {
      name: 'BABYSHOP • F.O.S',
      subtitle: 'Baby & Kids Apparel Flagship • Opposite December Way Kidspark',
      brandBg: '#fefce8',
      brandFg: '#1e293b',
      accent: '#facc15'
    }
  }
];

export const kioskPatches = [
  {
    match: { id: 'k-popmart-robo' },
    patch: {
      sub: 'Yellow Blind-Box Vending • Undulating Rainbow Ribbon Wall'
    }
  },
  {
    match: { id: 'k-photoism' },
    patch: {
      sub: 'Korean 4-Cut Self-Photo Studio • Ivy & Fairy-Light Garland'
    }
  }
];

export const extraKiosks = [
  {
    id: 'k-december-kidspark',
    lot: 'SK602',
    name: 'DECEMBER WAY KIDSPARK',
    sub: 'Electric Ride-On Cars & Animals • RM10 • Opposite Babyshop',
    floor: 3,
    x: -135.4,
    z: -8.6,
    color: '#bae6fd',
    accent: '#f472b6',
    kind: 'toys'
  },
  {
    id: 'k-boxhunt',
    lot: 'FK102',
    name: 'BOX HUNT',
    sub: 'Blind-Box & Collectibles Island • 1UE Link',
    floor: 2,
    x: -133.4,
    z: -7.8,
    color: '#18181b',
    accent: '#f8fafc',
    kind: 'toys'
  },
  {
    id: 'k-farmfresh',
    lot: 'FK109',
    name: 'FARM FRESH MILKBAR',
    sub: 'Gabled Farmhouse Café • Fresh Milk & Soft Serve • 1UE Link',
    floor: 2,
    x: -133.4,
    z: 8.2,
    color: '#f8fafc',
    accent: '#b94a3e',
    kind: 'cafe'
  }
];
