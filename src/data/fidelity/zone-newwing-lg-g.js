// ============================================================================
// STAGE 3 / ROUND 35 FIDELITY DATA PATCHES — NEW WING & HIGHSTREET (LG & G)
// Reconciled against official 1utama.com.my directory & 2025/2026 walkthroughs
// ============================================================================

export const storePatches = [
  // ===================== LG NEW WING (FLOOR 0) =====================
  {
    match: { lot: 'LG302', floor: 0 },
    patch: {
      brandBg: '#f4f5f7',
      brandFg: '#111827',
      accent: '#dc2626',
      subtitle: 'Japanese Home Electronics • OLED TVs & Smart Appliances'
    }
  },
  {
    match: { lot: 'LG306', floor: 0 },
    patch: {
      brandBg: '#0f172a',
      brandFg: '#fde68a',
      accent: '#38bdf8',
      subtitle: 'Ace Bottle Insulated Tumblers • Opposite Secret Recipe'
    }
  },
  {
    match: { lot: 'LG330A', floor: 0 },
    patch: {
      brandBg: '#2e3034',
      brandFg: '#ffffff',
      accent: '#dc2626',
      subtitle: 'Mate XT Ultimate Design • Pura Flagship & Smart Ecosystem'
    }
  },
  {
    match: { lot: 'LG333', floor: 0 },
    patch: {
      name: 'VERRONA HILLS BREAD & PATISSERIE',
      subtitle: 'Artisan Bread & French Pâtisserie • LG Oval'
    }
  },
  {
    match: { lot: 'LG307-LG307A', floor: 0 },
    patch: {
      brandBg: '#eef1f5',
      brandFg: '#111111',
      accent: '#111111',
      subtitle: 'Originals • Running • Performance Flagship • LG Highstreet'
    }
  },
  {
    match: { lot: 'LG308C', floor: 0 },
    patch: {
      brandBg: '#f9a8d4',
      brandFg: '#ffffff',
      accent: '#e11d48',
      subtitle: 'All-Pink IP Flagship • Sanrio • Blind Boxes & Plushies'
    }
  },
  {
    // Share LG308 span (117.56..128.56) cleanly with adjacent DAISO JAPAN (LG308E)
    match: { lot: 'LG308', floor: 0 },
    patch: {
      x: 120.28,
      width: 5.44
    }
  },
  {
    match: { lot: 'LG311', floor: 0 },
    patch: {
      brandBg: '#2c1e16',
      brandFg: '#fef3c7',
      accent: '#f59e0b',
      subtitle: 'Korean Soy Garlic & Red Pepper Chicken • Since 1991'
    }
  },
  {
    match: { lot: 'LG313', floor: 0 },
    patch: {
      brandBg: '#edeae4',
      brandFg: '#111111',
      accent: '#27272a',
      subtitle: 'Inspiration of Tea • Cheese Grape Boom & Roasted Brown Bobo'
    }
  },
  {
    match: { lot: 'LG357', floor: 0 },
    patch: {
      brandBg: '#e8dfc8',
      brandFg: '#c8102e',
      accent: '#c8102e',
      subtitle: 'Canadian Fresh Brewed Coffee & Timbits'
    }
  },
  {
    match: { lot: 'LG350', floor: 0 },
    patch: {
      brandBg: '#23262e',
      brandFg: '#bef264',
      accent: '#f97316',
      subtitle: 'Nautical Seafood in a Pan • LG Rainforest Waterside'
    }
  },
  {
    match: { lot: 'LG353-LG355', floor: 0 },
    patch: {
      brandBg: '#881337',
      brandFg: '#fff1f2',
      accent: '#fb7185',
      subtitle: 'Malaysian Artisan Cakes & Café • Opposite Montigo'
    }
  },
  {
    // Official 1utama.com.my lot code is LG351 (LG Rainforest)
    match: { lot: 'LG348', floor: 0 },
    patch: {
      lot: 'LG351',
      brandBg: '#18181a',
      brandFg: '#ffffff',
      accent: '#dc2626',
      subtitle: 'Authentic Thai Street Cuisine • LG Rainforest'
    }
  },
  {
    match: { lot: 'LG315', floor: 0 },
    patch: {
      name: 'CELCOMDIGI EXPRESS STORE',
      subtitle: '5G Express Flagship Hub • LG Oval'
    }
  },
  {
    // Trim BT1 Aeroline (23.2m -> 11.6m) to open non-overlapping frontage for Samsung (LG316A) & Kiehl's (LG316B-LG316C) next to Speedo (LG316)
    match: { lot: 'BT1', floor: 0 },
    patch: {
      x: 132.88,
      width: 11.6
    }
  },
  {
    match: { lot: 'LG318', floor: 0 },
    patch: {
      name: 'AL-TAMIJ CURRENCY EXCHANGE BUSINESS',
      subtitle: 'Licensed Money Changer • Oval LG'
    }
  },
  {
    match: { lot: 'LG309', floor: 0 },
    patch: {
      brandBg: '#1c1917',
      brandFg: '#ffffff',
      accent: '#dc2626',
      subtitle: 'Gourmet Supermarket • Fresh Produce • Bakery & Organic Pantry'
    }
  },

  // ===================== GF NEW WING — LUXE G & THE OVAL (FLOOR 1) =====================
  {
    match: { lot: 'G302', floor: 1 },
    patch: {
      brandBg: '#1d245e',
      brandFg: '#ffffff',
      accent: '#c8a96e',
      subtitle: 'Fine Diamond Jewellery • Kedai Barang Kemas • West LUXE G'
    }
  },
  {
    match: { lot: 'G303', floor: 1 },
    patch: {
      brandBg: '#f4f4f2',
      brandFg: '#dc2626',
      accent: '#dc2626',
      subtitle: 'Global Fashion Flagship • White Stone Portal • LUXE G'
    }
  },
  {
    match: { lot: 'G357', floor: 1 },
    patch: {
      brandBg: '#d6d4ce',
      brandFg: '#18181b',
      accent: '#52525b',
      subtitle: 'Minimalist Tailoring & Denim Flagship • LUXE G'
    }
  },
  {
    // Official 1utama.com.my lot code is G351
    match: { lot: 'G359', floor: 1 },
    patch: {
      lot: 'G351',
      brandBg: '#1c1d20',
      brandFg: '#ffffff',
      accent: '#22c55e',
      subtitle: 'French Tennis Heritage Polo & Oak Portal • LUXE G'
    }
  },
  {
    // Official 1utama.com.my lot code is G348-G349
    match: { lot: 'G327', floor: 1 },
    patch: {
      lot: 'G348-G349',
      brandBg: '#141518',
      brandFg: '#ffffff',
      accent: '#d4b464',
      subtitle: 'Italian Contemporary Leather Bags & Accessories • LUXE G'
    }
  },
  {
    // Official 1utama.com.my lot code is G323D
    match: { lot: 'G327B', floor: 1 },
    patch: {
      lot: 'G323D',
      subtitle: 'German Heritage Fine Leather Goods • Adjacent to Coffee Bean (G323C)'
    }
  },
  {
    match: { lot: 'G328', floor: 1 },
    patch: {
      brandBg: '#111114',
      brandFg: '#ffffff',
      accent: '#d946ef',
      subtitle: 'French Haute Parfumerie & Skincare • LUXE G'
    }
  },
  {
    match: { lot: 'G330', floor: 1 },
    patch: {
      brandBg: '#09090b',
      brandFg: '#ffffff',
      accent: '#f5f5f4',
      subtitle: 'Haute Parfumerie & Beauté • N°5 Portrait Gallery • GF Oval'
    }
  },
  {
    // Reconciled official 1 Utama directory lot span G322-G339
    match: { lot: 'G332-G336', floor: 1 },
    patch: {
      lot: 'G322-G339',
      brandBg: '#e9e4da',
      brandFg: '#18181b',
      accent: '#b4944e',
      subtitle: 'M&S Pasar Raya G322-G339 • British Fashion & Food Hall • The Oval'
    }
  },
  {
    // Official 1utama.com.my lot code is G341A
    match: { lot: 'G341B2', floor: 1 },
    patch: {
      lot: 'G341A',
      brandBg: '#f6f6f4',
      brandFg: '#111111',
      accent: '#111111',
      subtitle: 'Heidelberg Fine Fountain Pens & Writing Design • The Oval'
    }
  },
  {
    match: { lot: 'G345-G347', floor: 1 },
    patch: {
      brandBg: '#d99b16',
      brandFg: '#ffffff',
      accent: '#c8a96e',
      subtitle: 'Provence Botanical Skincare • Arched Brass Portal • The Oval'
    }
  },
  {
    // Official 1utama.com.my lot code is G341B
    match: { lot: 'G341B1', floor: 1 },
    patch: {
      lot: 'G341B',
      subtitle: 'Premier Banking Branch & ATM Lounge • The Oval'
    }
  },
  {
    match: { lot: 'G319', floor: 1 },
    patch: {
      brandBg: '#b7b4ae',
      brandFg: '#ffffff',
      accent: '#f5f2e6',
      subtitle: 'Woman • Man • Kids • Concrete & Ivory Portal • Adjacent to Parkson Elite'
    }
  },
  {
    match: { lot: 'G320', floor: 1 },
    patch: {
      brandBg: '#f4f4f5',
      brandFg: '#18181b',
      accent: '#c8b070',
      subtitle: 'Dior • SK-II • Guerlain • Estée Lauder • Luxury Department Store'
    }
  },
  {
    match: { lot: 'G307', floor: 1 },
    patch: {
      brandBg: '#162018',
      brandFg: '#d4af37',
      accent: '#d4af37',
      subtitle: 'American Luxury Heritage • Hunter-Green Panelled Boutique'
    }
  },
  {
    match: { lot: 'G308', floor: 1 },
    patch: {
      brandBg: '#e8e6e2',
      brandFg: '#18181b',
      accent: '#b4944e',
      subtitle: 'Jet Set Handbags • White Marble Portal • LUXE G Entrance'
    }
  },
  {
    // TUDOR moved to official concourse kiosk GK2A; inline slot G308B upgraded to missing GF LUXE anchor Kate Spade (G310)
    match: { lot: 'G308B', floor: 1 },
    patch: {
      lot: 'G310',
      name: 'KATE SPADE NEW YORK',
      brandBg: '#f5f2eb',
      brandFg: '#14532d',
      accent: '#15803d',
      style: 'luxury',
      subtitle: 'New York Handbags, Ready-to-Wear & Accessories • LUXE G'
    }
  },
  {
    match: { lot: 'G309', floor: 1 },
    patch: {
      brandBg: '#111114',
      brandFg: '#ffffff',
      accent: '#d4af37',
      subtitle: 'New York Leather • Gold-Grid Illuminated Portal • LUXE G'
    }
  },
  {
    match: { lot: 'G342-G343', floor: 1 },
    patch: {
      brandBg: '#1b4332',
      brandFg: '#d9f99d',
      accent: '#a3e635',
      subtitle: 'Iconic Malaysian Nasi Bojari • Forest-Green Portal • The Oval'
    }
  },
  {
    // Expanded lululemon flagship officially spans G311-G312
    match: { lot: 'G311', floor: 1 },
    patch: {
      lot: 'G311-G312',
      brandBg: '#f6f4ef',
      brandFg: '#18181b',
      accent: '#881337',
      subtitle: 'Expanded Flagship • Technical Yoga, Running & Athletic Apparel • GF LUXE'
    }
  },
  {
    // PURAS relocated to F142 (1F Old Wing); inline slot G312 upgraded to missing GF LUXE anchor Tommy Hilfiger (G313A)
    match: { lot: 'G312', floor: 1 },
    patch: {
      lot: 'G313A',
      name: 'TOMMY HILFIGER',
      brandBg: '#0f1d38',
      brandFg: '#ffffff',
      accent: '#dc2626',
      style: 'luxury',
      subtitle: 'Classic American Cool Menswear, Womenswear & Denim • GF LUXE'
    }
  },
  {
    // Official 1utama.com.my lot code is G318 (GF LUXE)
    match: { lot: 'G314', floor: 1 },
    patch: {
      lot: 'G318',
      brandBg: '#111216',
      brandFg: '#ffffff',
      accent: '#94a3b8',
      subtitle: 'Sime Darby Beyond Auto • DENZA D9 Luxury Electric MPV Showroom'
    }
  },
  {
    // Official 1utama.com.my lot code is G317 (GF Highstreet) & photo-matched matte-black fascia with crisp white lettering
    match: { lot: 'G314A', floor: 1 },
    patch: {
      lot: 'G317',
      brandBg: '#111215',
      brandFg: '#ffffff',
      accent: '#ffffff',
      subtitle: 'British Laurel Wreath Subcultural Fashion • GF Highstreet'
    }
  },
  {
    match: { lot: 'G315', floor: 1 },
    patch: {
      brandBg: '#d6d2c8',
      brandFg: '#18181b',
      accent: '#9d747d',
      subtitle: 'TSL | 謝瑞麟 Artisanal Fine Diamonds & Couture Jewellery'
    }
  },
  {
    // Official 1utama.com.my lot code is G321 (GF LUXE)
    match: { lot: 'G315B', floor: 1 },
    patch: {
      lot: 'G321',
      subtitle: 'Italian Breathable Leather Footwear • GF LUXE'
    }
  }
];

export const kioskPatches = [
  {
    match: { id: 'k-luxe-pop' },
    patch: {
      lot: 'GK3E',
      name: 'TOM FORD BEAUTY PAVILION',
      sub: 'Luxury Fragrance Showcase Pavilion • LUXE G (GK3E)'
    }
  }
];

// Official verified LG Oval / Highstreet & GF LUXE tenants + service facilities
export const extraStores = [
  // Physical non-overlapping storefronts on LG Oval (zero overlap with existing strips!)
  {
    id: 'lg308e-daiso',
    name: 'DAISO JAPAN',
    subtitle: 'Japanese Variety & Lifestyle Essentials • Adjacent to MINISO & Jaya Grocer',
    lot: 'LG308E',
    floor: 0,
    wing: 'The Oval',
    x: 125.84,
    z: -23.2,
    width: 5.44,
    side: 'N',
    brandBg: '#ec4899',
    brandFg: '#ffffff',
    accent: '#f9a8d4',
    style: 'toys'
  },
  {
    id: 'lg316a-samsung',
    name: 'SAMSUNG EXPERIENCE STORE',
    subtitle: 'Galaxy S25 Ultra • Foldables • SmartThings Flagship • LG Oval South',
    lot: 'LG316A',
    floor: 0,
    wing: 'The Oval',
    x: 141.64,
    z: 23.2,
    width: 5.68,
    side: 'S',
    brandBg: '#111827',
    brandFg: '#ffffff',
    accent: '#2563eb',
    style: 'tech'
  },
  {
    id: 'lg316bc-kiehls',
    name: 'KIEHL’S',
    subtitle: 'New York Apothecary Skincare Since 1851 • Adjacent to Speedo',
    lot: 'LG316B-LG316C',
    floor: 0,
    wing: 'The Oval',
    x: 147.44,
    z: 23.2,
    width: 5.68,
    side: 'S',
    brandBg: '#f5f1e8',
    brandFg: '#18181b',
    accent: '#18181b',
    style: 'beauty'
  },

  // Directory-verified LG Oval & GF LUXE tenants (directoryOnly so perimeter walls stay 100% overlap-free)
  {
    id: 'g323c-coffeebean',
    name: 'THE COFFEE BEAN & TEA LEAF',
    subtitle: 'Handcrafted Ice Blended® Drinks & Whole Leaf Teas • Alongside Braun Büffel (G323D)',
    lot: 'G323C',
    floor: 1,
    wing: 'LUXE G',
    x: 76.2,
    z: -20.2,
    width: 5.6,
    side: 'N',
    brandBg: '#3b1c4a',
    brandFg: '#ffffff',
    accent: '#d97706',
    style: 'kopitiam',
    directoryOnly: true,
    teleport: { x: 78.3, z: -17.5, yaw: 0 }
  },
  {
    id: 'g309a-yuanroom',
    name: 'YUAN ROOM BY ORIENTAL GROUP',
    subtitle: 'Fine Cantonese & Contemporary Chinese Dining • Adjacent to Coach & Valet',
    lot: 'G309A',
    floor: 1,
    wing: 'LUXE G',
    x: 70.5,
    z: 23.2,
    width: 6.4,
    side: 'S',
    brandBg: '#271e18',
    brandFg: '#fde68a',
    accent: '#d4af37',
    style: 'dining',
    directoryOnly: true,
    teleport: { x: 70.5, z: 17.5, yaw: Math.PI }
  },
  {
    id: 'g308a-luretta',
    name: 'LURETTA DOP',
    subtitle: 'Authentic Italian Bistro, Wood-Fired Pizza & Wine • Adjacent to Michael Kors & Valet',
    lot: 'G308A',
    floor: 1,
    wing: 'LUXE G',
    x: 88.0,
    z: 23.2,
    width: 6.4,
    side: 'S',
    brandBg: '#1c1917',
    brandFg: '#fef3c7',
    accent: '#b45309',
    style: 'dining',
    directoryOnly: true,
    teleport: { x: 88.0, z: 17.5, yaw: Math.PI }
  },
  {
    id: 'lg330-chateraise',
    name: 'CHATERAISE',
    subtitle: 'Yamanashi Japanese Patisserie, Cream Puffs & Fresh Cakes • LG Oval',
    lot: 'LG330',
    floor: 0,
    wing: 'The Oval',
    x: 54.9,
    z: -23.2,
    width: 5.8,
    side: 'N',
    brandBg: '#f7f3ec',
    brandFg: '#7c2d12',
    accent: '#b45309',
    style: 'bakery',
    directoryOnly: true,
    teleport: { x: 54.9, z: -17.5, yaw: 0 }
  },
  {
    id: 'lg346-garmin',
    name: 'GARMIN',
    subtitle: 'GPS Smartwatches, Fenix & Forerunner Sports Wearables • LG Oval',
    lot: 'LG346',
    floor: 0,
    wing: 'The Oval',
    x: 81.2,
    z: 23.2,
    width: 5.8,
    side: 'S',
    brandBg: '#111827',
    brandFg: '#ffffff',
    accent: '#38bdf8',
    style: 'tech',
    directoryOnly: true,
    teleport: { x: 81.2, z: 17.5, yaw: Math.PI }
  },
  {
    id: 'lg326-esquire',
    name: 'ESQUIRE KITCHEN',
    subtitle: 'Home-Style Szechuan & Shanghainese Chinese Dining • LG Oval',
    lot: 'LG326',
    floor: 0,
    wing: 'The Oval',
    x: 156.4,
    z: -23.2,
    width: 6.4,
    side: 'N',
    brandBg: '#7f1d1d',
    brandFg: '#fef3c7',
    accent: '#eab308',
    style: 'dining',
    directoryOnly: true,
    teleport: { x: 156.4, z: -17.5, yaw: 0 }
  },
  {
    id: 'lg311a-paoxiang',
    name: 'RESTAURANT PAO XIANG BAH KUT TEH',
    subtitle: 'Signature String-Tied Herbal Bah Kut Teh • LG Oval North',
    lot: 'LG311A',
    floor: 0,
    wing: 'The Oval',
    x: 136.5,
    z: -23.2,
    width: 5.8,
    side: 'N',
    brandBg: '#3f2312',
    brandFg: '#fef3c7',
    accent: '#d97706',
    style: 'dining',
    directoryOnly: true,
    teleport: { x: 136.5, z: -17.5, yaw: 0 }
  },
  {
    id: 'lg312a-shihlin',
    name: 'SHIHLIN TAIWAN STREET SNACKS',
    subtitle: 'XXL Crispy Chicken, Mee Sua & Sweet Plum Potato Fries • LG Highstreet',
    lot: 'LG312A',
    floor: 0,
    wing: 'Highstreet',
    x: 145.2,
    z: -23.2,
    width: 5.4,
    side: 'N',
    brandBg: '#b91c1c',
    brandFg: '#fef08a',
    accent: '#facc15',
    style: 'dining',
    directoryOnly: true,
    teleport: { x: 145.2, z: -17.5, yaw: 0 }
  }
];

// Directory-verified LG/GF New Wing & Oval restrooms/baby rooms & parking lobbies (directoryOnly: zero 3D portal overlap)
export const extraFacilities = [
  {
    id: 'fac-nw-lg-wc',
    name: 'LG NEW WING & OVAL RESTROOMS & BABY ROOM',
    subtitle: 'Gents & Ladies WC • OKU • Baby Care Room • Near LG Oval & Jaya Grocer',
    lot: 'LG-NW-WC',
    floor: 0,
    wing: 'The Oval',
    x: 162.5,
    z: -16.5,
    width: 6.0,
    side: 'N',
    brandBg: '#2b4c57',
    brandFg: '#ffffff',
    accent: '#94a3b8',
    style: 'transit',
    directoryOnly: true,
    teleport: { x: 162.5, z: -14.0, yaw: 0 }
  },
  {
    id: 'fac-nw-gf-wc',
    name: 'GF LUXE G & OVAL RESTROOMS & BABY ROOM',
    subtitle: 'Gents & Ladies WC • OKU • Baby Care Room • Near Valet Lobby & Oval Lift',
    lot: 'GF-NW-WC',
    floor: 1,
    wing: 'LUXE G',
    x: 84.5,
    z: -16.5,
    width: 6.0,
    side: 'N',
    brandBg: '#2b4c57',
    brandFg: '#ffffff',
    accent: '#d4af37',
    style: 'transit',
    directoryOnly: true,
    teleport: { x: 84.5, z: -14.0, yaw: 0 }
  },
  {
    id: 'fac-cp-centralpark-b1b2',
    name: 'CENTRAL PARK B1/B2 CAR PARK LOBBY',
    subtitle: '1PAY Ticketless LPR • Direct Lift Access from LUXE G Valet & LG Oval',
    lot: 'CP-B1B2',
    floor: 0,
    wing: 'New Wing LG',
    x: 79.5,
    z: 19.0,
    width: 8.0,
    side: 'S',
    brandBg: '#1e3a8a',
    brandFg: '#ffffff',
    accent: '#38bdf8',
    style: 'transit',
    directoryOnly: true,
    teleport: { x: 79.5, z: 16.0, yaw: Math.PI }
  },
  {
    id: 'fac-cp-underpass-basement',
    name: 'UNDERPASS BASEMENT CAR PARK LOBBY',
    subtitle: '1PAY Ticketless LPR • Direct Basement Tunnel Access • LG New Wing',
    lot: 'CP-UNDERPASS',
    floor: 0,
    wing: 'New Wing LG',
    x: 42.0,
    z: 19.0,
    width: 8.0,
    side: 'S',
    brandBg: '#15803d',
    brandFg: '#ffffff',
    accent: '#4ade80',
    style: 'transit',
    directoryOnly: true,
    teleport: { x: 42.0, z: 16.0, yaw: Math.PI }
  },
  {
    id: 'fac-cp-jayagrocer-express',
    name: 'JAYA GROCER ONECARD EXPRESS PARKING LOBBY',
    subtitle: 'ONECARD Preferred Express Bays • Direct Trolley Access to Jaya Grocer (LG309)',
    lot: 'CP-JG-EXPRESS',
    floor: 0,
    wing: 'The Oval',
    x: 168.0,
    z: 14.0,
    width: 8.0,
    side: 'E',
    brandBg: '#991b1b',
    brandFg: '#ffffff',
    accent: '#facc15',
    style: 'transit',
    directoryOnly: true,
    teleport: { x: 165.0, z: 14.0, yaw: -Math.PI / 2 }
  }
];

export const extraKiosks = [
  {
    id: 'k-tudor-gk2a',
    lot: 'GK2A',
    name: 'TUDOR',
    sub: 'Swiss Manufacture Luxury Timepieces • LUXE G Concourse Kiosk (GK2A)',
    floor: 1,
    x: 92.5,
    z: 13.5,
    color: '#111216',
    accent: '#dc2626',
    kind: 'luxury'
  }
];
