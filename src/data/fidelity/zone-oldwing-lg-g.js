// Stage 3 Fidelity Data Registry — Old Wing Lower Ground (LG) & Ground Floor (G)
// Photo-matched to 2025 1 Utama Walkthrough (seg-07, seg-08 & vid-03) and official 1 Utama directory.

export const storePatches = [
  // === GROUND FLOOR (G) OLD WING ===
  {
    match: { lot: 'G101' },
    patch: {
      accent: '#e2e8f0',
      subtitle: 'Royal Selangor Pewter • Dark Charcoal Gallery & Pewter Lattice Screens'
    }
  },
  {
    match: { lot: 'G102' },
    patch: {
      accent: '#dc2626',
      subtitle: 'LifeWear Flagship • Twin Red Plaques & Bright White Gallery'
    }
  },
  {
    match: { lot: 'G102A' },
    patch: {
      accent: '#f5f5f4',
      subtitle: 'Urban Revivo • Matte Espresso-Charcoal Portal & Contemporary Fashion'
    }
  },
  {
    match: { lot: 'G103' },
    patch: {
      accent: '#dc2626',
      subtitle: 'Swiss Avant-Garde Timepieces • Matte Black Racing Boutique'
    }
  },
  {
    match: { lot: 'G104', name: 'LOVE BONITO' },
    patch: {
      lot: 'G110',
      name: 'LOVE, BONITO',
      accent: '#d4a373',
      subtitle: 'Love, Bonito • Contemporary Asian Womenswear Flagship (Lot G110)'
    }
  },
  {
    match: { lot: 'G105' },
    patch: {
      accent: '#dc2626',
      subtitle: 'Denim & Red Batwing Portal • Brass Louver Fascia'
    }
  },
  {
    match: { lot: 'G106A' },
    patch: {
      lot: 'G106',
      accent: '#d4af37',
      subtitle: 'Watatime • Swiss Luxury Watches & Horology Salon (Lot G106)'
    }
  },
  {
    match: { lot: 'G108-G109' },
    patch: {
      accent: '#ffffff',
      subtitle: 'Cotton On • Terracotta-Crimson Fascia & Timber-Trimmed Entrance'
    }
  },
  {
    match: { lot: 'G115' },
    patch: {
      accent: '#ec4899',
      subtitle: 'Sa Sa Kedai Kosmetik • Matte Black & Hot-Pink Beauty Boutique'
    }
  },
  {
    match: { lot: 'G116', floor: 1 },
    patch: {
      lot: 'G116-G117A',
      accent: '#dc2626',
      subtitle: 'Haidilao Hot Pot • Iconic Red-and-White HI Emblem Dining Hall (Lot G116-G117A)'
    }
  },
  {
    match: { lot: 'G117', floor: 1 },
    patch: {
      lot: 'G117-G118-G119',
      accent: '#2b44e0',
      subtitle: 'Skechers • Cobalt LED Louvers & Slip-Ins Flagship (Lot G117-G118-G119)'
    }
  },
  {
    match: { lot: 'G119', floor: 1 },
    patch: {
      lot: 'G120-G121-G122',
      accent: '#e84c22',
      subtitle: 'Foot Locker • Global Sneaker Culture & Streetwear Flagship (Lot G120-G121-G122)'
    }
  },
  {
    match: { lot: 'G125' },
    patch: {
      accent: '#b83b7a',
      subtitle: 'AEON Supermarket & Wellness • White & Magenta Anchor with Marble Piers'
    }
  },
  {
    match: { lot: 'G126A' },
    patch: {
      lot: 'G126',
      brandBg: '#b8bbc0',
      brandFg: '#ffffff',
      accent: '#e5e7eb',
      subtitle: 'Tomei Kedai Emas • Cool Light-Grey Matte Fascia & White 3D Letters (Lot G126)'
    }
  },
  {
    match: { lot: 'G126B' },
    patch: {
      lot: 'G127',
      name: 'OPULENCE BY FOCUS POINT',
      brandBg: '#18181b',
      brandFg: '#f8fafc',
      accent: '#d4af37',
      style: 'luxury',
      subtitle: 'Opulence by Focus Point • Luxury Eyewear & Optical Boutique (Lot G127)'
    }
  },
  // Patch Charles & Keith (G129A -> G130) BEFORE Gigi Coffee (G128B -> G129A) to avoid lot collision
  {
    match: { lot: 'G129A', name: 'CHARLES & KEITH' },
    patch: {
      lot: 'G130',
      accent: '#f8fafc',
      subtitle: 'Charles & Keith • Cool Textured Stone Footwear & Bags Boutique (Lot G130)'
    }
  },
  {
    match: { lot: 'G128A' },
    patch: {
      lot: 'G130A',
      accent: '#f0e48c',
      subtitle: 'Công Cà Phê • Hanoi Vintage Vietnamese Coconut Coffee (Lot G130A)'
    }
  },
  {
    match: { lot: 'G128B' },
    patch: {
      lot: 'G129A',
      accent: '#38bdf8',
      subtitle: 'Gigi Coffee • Specialty Espresso & Crafted Cold Brew (Lot G129A)'
    }
  },
  {
    match: { lot: 'G133' },
    patch: {
      lot: 'G129',
      name: 'SACOOR BLUE+ONE',
      accent: '#3b82f6',
      subtitle: 'Sacoor Blue+One • Matte Charcoal Portal & Navy Accent Strip (Lot G129)'
    }
  },
  {
    match: { lot: 'G135' },
    patch: {
      accent: '#f5f5f4',
      subtitle: 'MUJI 無印良品 • Signature Muted Maroon-Brown Fascia & Minimalist Living'
    }
  },
  {
    match: { lot: 'G139E' },
    patch: {
      lot: 'G138',
      accent: '#d4af37',
      subtitle: 'Love & Co. • Bespoke Bridal Jewellery & Solitaire Diamonds (Lot G138)'
    }
  },
  {
    match: { lot: 'G139B-G139D' },
    patch: {
      accent: '#c8a85c',
      subtitle: 'Starbucks Reserve • Artisan Pour-Over Coffee & Roastery Concourse'
    }
  },
  {
    match: { lot: 'G139C' },
    patch: {
      accent: '#ffffff',
      subtitle: 'Sephora • Iconic Horizontal Black-and-White Zebra Piers & Beauty Bar'
    }
  },
  {
    match: { lot: 'G139A1' },
    patch: {
      lot: 'G142',
      accent: '#f43f5e',
      subtitle: 'M·A·C Cosmetics • Professional Makeup Artistry Studio (Lot G142)'
    }
  },
  {
    match: { lot: 'G139A2' },
    patch: {
      lot: 'G143A',
      accent: '#fde047',
      subtitle: 'Guardian Pharmacy • Health, Skincare & Beauty Essentials (Lot G143A)'
    }
  },
  {
    match: { lot: 'G140-G141' },
    patch: {
      accent: '#f3efe6',
      subtitle: 'Kens Apothecary • Diptyque, Byredo & Niche Fragrances'
    }
  },

  // === LOWER GROUND (LG) OLD WING ===
  {
    match: { lot: 'LG101' },
    patch: {
      accent: '#38bdf8',
      subtitle: 'ALL IT Hypermarket • Laptops, Custom Gaming PCs & Tech Accessories'
    }
  },
  // Replace misplaced South-side Texas Chicken (duplicate LG106) with official senQ Digital Station (LG102) beside ALL IT
  {
    match: { lot: 'LG106', side: 'S' },
    patch: {
      lot: 'LG102',
      name: 'senQ DIGITAL STATION',
      brandBg: '#991b1b',
      brandFg: '#ffffff',
      accent: '#facc15',
      style: 'tech',
      subtitle: 'senQ Digital Station • OLED TVs, Smart Home & Electronics Anchor (Lot LG102)'
    }
  },
  {
    match: { lot: 'LG103' },
    patch: {
      accent: '#f59e0b',
      subtitle: 'Lo Hong Ka 老行家 • Imperial Bird’s Nest & Wellness'
    }
  },
  {
    match: { lot: 'LG103B' },
    patch: {
      accent: '#eab308',
      subtitle: 'Eu Yan Sang 余仁生 • Traditional Chinese Medicine & Herbal Apothecary'
    }
  },
  {
    match: { lot: 'LG107', floor: 0 },
    patch: {
      name: 'SWEET FLORIST',
      brandBg: '#fdf2f8',
      brandFg: '#831843',
      accent: '#ec4899',
      style: 'fashion',
      subtitle: 'Sweet Florist • Handcrafted Bouquets, Orchids & Gift Hampers (Lot LG107)'
    }
  },
  // Official LG banking/service zone: CIMB ATM (LG109A5) & Minit Cobbler (LG110); Maybank is at G341B LUXE G
  {
    match: { lot: 'LG109A' },
    patch: {
      lot: 'LG109A5',
      name: 'CIMB ATM',
      brandBg: '#be123c',
      brandFg: '#ffffff',
      accent: '#fecdd3',
      style: 'transit',
      subtitle: 'CIMB 24-Hour ATM & Self-Service Cash Deposit Terminal (Lot LG109A5)'
    }
  },
  {
    match: { lot: 'LG110' },
    patch: {
      name: 'MINIT COBBLER',
      brandBg: '#2c1e16',
      brandFg: '#fde68a',
      accent: '#d97706',
      style: 'fashion',
      subtitle: 'Minit Cobbler • Shoe Repair, Key Duplication & Watch Services (Lot LG110)'
    }
  },
  {
    match: { lot: 'LG116' },
    patch: {
      name: 'KO HYANG 고향',
      brandBg: '#5c2414',
      brandFg: '#fef3c7',
      accent: '#f59e0b',
      style: 'korean',
      subtitle: 'Ko Hyang Korean Country Delights • Bibimbap, Stew & Bulgogi (Lot LG116)'
    }
  },
  {
    match: { lot: 'LG117', floor: 0 },
    patch: {
      name: 'I LOVE YOO!',
      brandBg: '#f59e0b',
      brandFg: '#1c1917',
      accent: '#dc2626',
      style: 'kopitiam',
      subtitle: 'I Love Yoo! • Freshly Fried You Tiao, Soya Milk & Porridge (Lot LG117)'
    }
  },
  {
    match: { lot: 'LG120', floor: 0 },
    patch: {
      name: 'MAGBIT',
      brandBg: '#1e293b',
      brandFg: '#f8fafc',
      accent: '#f472b6',
      style: 'fashion',
      subtitle: 'Magbit • Fashion Accessories, Bags & Lifestyle Boutique (Lot LG120)'
    }
  },
  {
    match: { lot: 'LG121', floor: 0 },
    patch: {
      name: 'AK NOODLES HOUSE',
      brandBg: '#7f1d1d',
      brandFg: '#fef3c7',
      accent: '#f59e0b',
      style: 'dining',
      subtitle: 'AK Noodles House • Signature Malaysian Noodles, Dumplings & Claypot (Lot LG121)'
    }
  },
  {
    match: { lot: 'LG122' },
    patch: {
      name: 'SAMTAI YAMCH’A 三泰飲茶',
      brandBg: '#2c1e16',
      brandFg: '#fde68a',
      accent: '#d97706',
      style: 'dining',
      subtitle: 'Samtai YAMCH’A • Artisan Hong Kong Dim Sum, Congee & Roasted Meats (Lot LG122)'
    }
  },
  {
    match: { lot: 'LG123' },
    patch: {
      name: 'MELAKA CORNER',
      brandBg: '#78350f',
      brandFg: '#fef3c7',
      accent: '#f59e0b',
      style: 'kopitiam',
      subtitle: 'Melaka Corner • Peranakan Nyonya Laksa, Chicken Rice Balls & Cendol (Lot LG123)'
    }
  },
  {
    match: { lot: 'LG125' },
    patch: {
      accent: '#b83b7a',
      subtitle: 'AEON Lower Ground • Electrical, Petemo Pet Care & Molly Fantasy'
    }
  },
  {
    match: { lot: 'LG125A' },
    patch: {
      name: 'AEON ELECTRICAL & PETEMO',
      accent: '#b83b7a',
      subtitle: 'AEON Lower Ground • Electrical, Petemo Pet Care & Molly Fantasy (Lot LG125)'
    }
  },
  {
    match: { lot: 'LG125B' },
    patch: {
      accent: '#b83b7a',
      subtitle: 'AEON Lower Ground • Electrical, Petemo & Family Delicatessen (Lot LG125)'
    }
  }
];

export const kioskPatches = [
  {
    match: { id: 'k-nespresso' },
    patch: {
      lot: 'GK106',
      sub: 'Grand Cru Coffee Pavilion • Centre Court West (Lot GK106)'
    }
  },
  {
    match: { id: 'k-nadeje' },
    patch: {
      color: '#22306a',
      accent: '#c8a64c',
      sub: 'Melaka Mille Crêpe • Navy & Gold Counter + Velvet Seating Lounge'
    }
  },
  {
    match: { id: 'k-cinnabon' },
    patch: {
      lot: 'GK103',
      color: '#1a2b56',
      accent: '#e2e8f0',
      sub: 'Cinnabon Bake & Brew • Fresh Cinnamon Rolls (Lot GK103)'
    }
  },
  {
    match: { id: 'k-bungkus' },
    patch: {
      color: '#2c3a24',
      accent: '#fde047',
      sub: 'Bungkus Kaw Kaw • Kopi, Teh Tarik & Nasi Lemak Kopitiam'
    }
  }
];

export const extraKiosks = [
  // Official GK105 is Ticco (Famous Amos is inline store G145)
  {
    id: 'k-ticco-gf',
    lot: 'GK105',
    name: 'TICCO',
    sub: 'Artisan Gelato, Waffles & Confections • Old Wing West Void (Lot GK105)',
    floor: 1,
    x: -108.0,
    z: -7.5,
    color: '#1e293b',
    accent: '#f59e0b',
    kind: 'bakery'
  },
  // Missing official Old Wing LG kiosks — positioned cleanly in open LG concourse bays (zero escalator/lift/threshold obstruction)
  {
    id: 'k-jynns-lg',
    lot: 'LGK101A',
    name: 'JYNNS',
    sub: 'Bird’s Nest, Herbal Wellness & Traditional Tonics • Old Wing LG',
    floor: 0,
    x: -107.0,
    z: 9.5,
    color: '#7c2d12',
    accent: '#fbbf24',
    kind: 'cafe'
  },
  {
    id: 'k-gindaco-lg',
    lot: 'LGK102',
    name: 'GINDACO 銀だこ',
    sub: 'Crispy Japanese Takoyaki • Old Wing LG Concourse',
    floor: 0,
    x: -76.0,
    z: -9.5,
    color: '#991b1b',
    accent: '#fde047',
    kind: 'bakery'
  },
  {
    id: 'k-chunkndunk-lg',
    lot: 'LGK102A-LGK103',
    name: 'CHUNK & DUNK',
    sub: 'Thick Soft-Baked Cookies & Specialty Milk • Old Wing LG',
    floor: 0,
    x: -63.0,
    z: -9.5,
    color: '#1e3a8a',
    accent: '#facc15',
    kind: 'bakery'
  },
  {
    id: 'k-eggette-lab-lg',
    lot: 'LGK107',
    name: 'EGGETTE LAB',
    sub: 'Hong Kong Crisp Bubble Waffles & Drinks • Old Wing LG',
    floor: 0,
    x: -63.0,
    z: 9.5,
    color: '#18181b',
    accent: '#f59e0b',
    kind: 'bakery'
  }
];

// Kept empty to preserve Round-34 zero-overlap invariant on packed Old Wing LG/GF perimeter walls;
// wayfinding & car park / restroom access are represented cleanly via landmarks & freestanding directory totems.
export const extraFacilities = [];

export const extraLandmarks = [
  {
    id: 'lm-ow-gf-tudor-pavilion',
    name: 'TUDOR Centre Court Pavilion (GF)',
    subtitle: 'Old Wing GF Centre Court • Matte-Black Swiss Horology Cube Pavilion',
    floor: 1,
    x: -74.0,
    z: 6.5,
    yaw: Math.PI
  },
  {
    id: 'lm-ow-lg-carpark-aeon',
    name: 'Old Wing LG Car Park & Restrooms',
    subtitle: 'Centre Court LG Car Park Access & Restrooms near AEON Electrical',
    floor: 0,
    x: -50.0,
    z: 0.0,
    yaw: Math.PI / 2
  }
];
