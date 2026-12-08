// ============================================================================
// FIDELITY DATA PATCHES — PROMENADE LINK (LG–3F)
// Photo-matched against 2025 1 Utama 4K Walkthrough Video (l3GO3u6Keaw)
// & Official 1 Utama Directory Audit (Round 35)
// ============================================================================

export const storePatches = [
  // --- LG PROMENADE (floor 0) ---
  {
    match: { lot: 'LG218' },
    patch: {
      subtitle: 'Traditional Handmade Pastries, Wedding Cakes & Festive Gifts',
      brandBg: '#8c2318',
      brandFg: '#fef3c7',
      accent: '#d4af37'
    }
  },
  {
    match: { lot: 'LG221' },
    patch: {
      subtitle: 'Prescription Eyewear • Designer Frames & Contact Lenses',
      brandBg: '#172554',
      brandFg: '#ffffff',
      accent: '#38bdf8'
    }
  },
  {
    match: { lot: 'LG222' },
    patch: {
      subtitle: 'Raw Rainforest Honey • Botanical Honey Bar & Honeycomb Gifts',
      brandBg: '#4e2b14',
      brandFg: '#fef08a',
      accent: '#facc15'
    }
  },
  {
    match: { lot: 'LG211B' },
    patch: {
      subtitle: 'X-Series ZEISS Imaging Smartphones & Experience Store',
      brandBg: '#f8fafc',
      brandFg: '#2563eb',
      accent: '#3b82f6'
    }
  },
  {
    match: { lot: 'P289' },
    patch: {
      subtitle: 'PADI 5★ Indoor Scuba Training Pool & Dive Equipment • Promenade',
      brandBg: '#0c4a6e',
      brandFg: '#e0f2fe',
      accent: '#38bdf8'
    }
  },

  // --- GF PROMENADE (floor 1) ---
  {
    match: { lot: 'G213A' },
    patch: {
      subtitle: 'Michelin-Starred Fujian Cuisine • Sky-Blue 莆田 Pillar',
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
      name: 'JOHNNY’S RESTAURANT',
      subtitle: 'Thai Steamboat & Authentic Thai Cuisine • Forest-Green Bulkhead',
      brandBg: '#2e6e42',
      brandFg: '#ffffff',
      accent: '#4ade80'
    }
  },
  {
    match: { lot: 'G211' },
    patch: {
      subtitle: 'Hainanese Chicken Rice & Traditional Malaysian Favourites',
      brandBg: '#991b1b',
      brandFg: '#ffffff',
      accent: '#facc15'
    }
  },
  {
    match: { lot: 'G201' },
    patch: {
      name: 'SUNMOULIN',
      subtitle: 'Japanese Artisan Bakery & Breads • Bright White & Sage-Green Facade',
      brandBg: '#eef2eb',
      brandFg: '#166534',
      accent: '#4ade80'
    }
  },
  {
    match: { lot: 'G203A-G206' },
    patch: {
      lot: 'G203A-G205-G206',
      name: 'TGI FRIDAYS',
      subtitle: 'American Ribs, Burgers & Grill • Classic Red & White Striped Facade',
      brandBg: '#991b1b',
      brandFg: '#ffffff',
      accent: '#fef2f2'
    }
  },

  // --- 1F PROMENADE (floor 2) ---
  {
    match: { lot: 'F202' },
    patch: {
      lot: 'F202-F203',
      name: 'CU',
      subtitle: 'South Korean Convenience Store (씨유) • Lime & Purple Pill Fascia',
      brandBg: '#6d28d9',
      brandFg: '#ffffff',
      accent: '#84cc16'
    }
  },
  {
    match: { lot: 'F203' },
    patch: {
      subtitle: 'Healthy Car & Home Fragrances • Matte Black & Gold Boutique (Kiosk FK7B)',
      brandBg: '#141519',
      brandFg: '#fde68a',
      accent: '#d4af37'
    }
  },
  {
    match: { lot: 'F220A' },
    patch: {
      lot: 'F220',
      name: 'ECESIS',
      subtitle: 'Contemporary Womenswear & Minimalist Apparel Boutique',
      brandBg: '#f3efe8',
      brandFg: '#1c1917',
      accent: '#a8a29e',
      style: 'fashion'
    }
  },
  {
    match: { lot: 'F220B' },
    patch: {
      name: 'HYDRO FLASK',
      subtitle: 'TempShield Insulated Stainless Steel Bottles & Outdoor Hydration',
      brandBg: '#0f172a',
      brandFg: '#ffffff',
      accent: '#22d3ee',
      style: 'sports'
    }
  },
  {
    match: { lot: 'F223A1' },
    patch: {
      lot: 'F223',
      name: 'WATSONS',
      subtitle: 'Flagship Health, Beauty & Pharmacy • Look Good, Do Good, Feel Great',
      brandBg: '#0097a7',
      brandFg: '#ffffff',
      accent: '#67e8f9',
      style: 'beauty'
    }
  },
  {
    match: { lot: 'F221B' },
    patch: {
      name: 'BEGA',
      subtitle: 'Contemporary Malaysian Womenswear Boutique',
      brandBg: '#ede6da',
      brandFg: '#1c1814',
      accent: '#8b6a44'
    }
  },

  // --- 2F PROMENADE (floor 3) ---
  {
    match: { lot: 'S202C' },
    patch: {
      subtitle: 'Precision Automotive Car Mats & Accessories • Light-Grey & Cobalt Facade',
      brandBg: '#edf0f4',
      brandFg: '#1d4ed8',
      accent: '#3b82f6'
    }
  },
  {
    match: { lot: 'S202D' },
    patch: {
      subtitle: 'Chartreuse & Cream Malaysian Artisanal Musang King Ice Cream',
      brandBg: '#d4d838',
      brandFg: '#18181b',
      accent: '#f59e0b'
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
    match: { lot: 'S213A2' },
    patch: {
      subtitle: 'ITSU 御手 Japanese Ergonomic Massage Chairs & Wellness',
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
  },
  {
    match: { lot: 'S218A' },
    patch: {
      lot: 'S218',
      subtitle: 'Never Stop Exploring • Alpine Expedition Gear & Technical Outerwear',
      brandBg: '#111113',
      brandFg: '#ffffff',
      accent: '#dc2626'
    }
  },
  {
    match: { lot: 'S218B' },
    patch: {
      subtitle: 'Japanese Snacks & Matcha • Curved Reed-Fringe Arch & Grey Mosaic Pilasters',
      brandBg: '#d6c3a5',
      brandFg: '#ffffff',
      accent: '#78716c'
    }
  }
];

export const kioskPatches = [
  {
    match: { id: 'k-ogawa' },
    patch: {
      lot: 'FK7',
      name: 'VINSTELLA',
      sub: 'Crystal Bracelets & Fine Accessories • 1F Promenade (FK7)',
      color: '#f5efe6',
      accent: '#c9a66b',
      kind: 'fashion'
    }
  },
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
      lot: 'SK2E-SK2F',
      sub: 'No.1 Cheese Tea • Oak Pergola, Teal Menu & Brown チズ Pole Sign (SK2E-SK2F)',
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
    id: 'k-lung-ngen',
    lot: 'SK3',
    name: 'LUNG NGEN CLAYPOT COFFEE',
    sub: 'Traditional Claypot Kopi • Terracotta Fretwork & Paper Lanterns',
    floor: 3,
    x: -1.5,
    z: 6.3,
    color: '#b84225',
    accent: '#f59e0b',
    kind: 'cafe',
    teleport: { x: -1.5, z: 3.6, yaw: Math.PI }
  }
];

// Official 1 Utama Promenade directory tenants (directoryOnly: true -> searchable & teleports cleanly without overlapping continuous wall-to-wall strips)
export const extraStores = [
  // LG Promenade official directory anchors & kiosks
  { id: 'lg209-komugi', lot: 'LG209-LGK1A', name: 'KOMUGI', subtitle: 'Japanese Artisan Bakery & Hanjuku Cheese', floor: 0, wing: 'Promenade', x: -25.0, z: -7.0, width: 6.0, side: 'N', brandBg: '#451a03', brandFg: '#fef3c7', accent: '#f59e0b', style: 'bakery', directoryOnly: true, teleport: { x: -24.0, z: -4.2, yaw: 0 } },
  { id: 'lg210-wok-hey', lot: 'LG210', name: 'WOK HEY', subtitle: 'Modern Takeaway Wok-Fried Rice & Noodles • LG Promenade', floor: 0, wing: 'Promenade', x: -22.7, z: -7.0, width: 6.0, side: 'N', brandBg: '#18181b', brandFg: '#ffffff', accent: '#facc15', style: 'dining', directoryOnly: true, teleport: { x: -22.7, z: -4.2, yaw: 0 } },
  { id: 'lg211-koong-woh-tong', lot: 'LG211', name: 'KOONG WOH TONG', subtitle: 'Traditional Herbal Tea & Guilinggao Jelly', floor: 0, wing: 'Promenade', x: -19.5, z: -7.0, width: 5.0, side: 'N', brandBg: '#3f2e1e', brandFg: '#fef3c7', accent: '#d4af37', style: 'kopitiam', directoryOnly: true, teleport: { x: -19.5, z: -4.2, yaw: 0 } },
  { id: 'lg212-beryls', lot: 'LG212', name: 'BERYL’S', subtitle: 'Malaysian Tiramisu & Gourmet Chocolate Boutique', floor: 0, wing: 'Promenade', x: -16.5, z: -7.0, width: 5.0, side: 'N', brandBg: '#4a2511', brandFg: '#fde68a', accent: '#eab308', style: 'bakery', directoryOnly: true, teleport: { x: -16.5, z: -4.2, yaw: 0 } },
  { id: 'lg216-ogawa', lot: 'LG216', name: 'OGAWA', subtitle: 'Master Drive AI Massage Chairs & Wellness Sanctuary', floor: 0, wing: 'Promenade', x: -11.0, z: -7.0, width: 6.0, side: 'N', brandBg: '#7f1d1d', brandFg: '#ffffff', accent: '#facc15', style: 'furniture', directoryOnly: true, teleport: { x: -11.0, z: -4.2, yaw: 0 } },
  { id: 'lg216b-lac', lot: 'LG216B', name: 'LAC NUTRITION FOR LIFE', subtitle: 'Health Supplements, Collagen & Wellness Nutrition', floor: 0, wing: 'Promenade', x: -8.5, z: -7.0, width: 5.0, side: 'N', brandBg: '#065f46', brandFg: '#ffffff', accent: '#34d399', style: 'beauty', directoryOnly: true, teleport: { x: -8.5, z: -4.2, yaw: 0 } },
  { id: 'lg217-stryv', lot: 'LG217', name: 'STRYV', subtitle: 'Smart Grooming & Personal Care Hair Appliances', floor: 0, wing: 'Promenade', x: -6.0, z: -7.0, width: 5.0, side: 'N', brandBg: '#18181b', brandFg: '#ffffff', accent: '#94a3b8', style: 'tech', directoryOnly: true, teleport: { x: -6.0, z: -4.2, yaw: 0 } },
  { id: 'lg218a-hp-concept', lot: 'LG218A', name: 'HP CONCEPT STORE', subtitle: 'Official HP Concept Store • Spectre, Envy & OMEN', floor: 0, wing: 'Promenade', x: -13.0, z: -7.0, width: 6.0, side: 'N', brandBg: '#0096d6', brandFg: '#ffffff', accent: '#bae6fd', style: 'tech', directoryOnly: true, teleport: { x: -13.0, z: -4.2, yaw: 0 } },
  { id: 'lg219-better-vision', lot: 'LG219', name: 'BETTER VISION', subtitle: 'Optical Care, Prescription Eyewear & Contact Lenses', floor: 0, wing: 'Promenade', x: -3.2, z: -7.0, width: 5.0, side: 'N', brandBg: '#1e3a8a', brandFg: '#ffffff', accent: '#60a5fa', style: 'fashion', directoryOnly: true, teleport: { x: -3.2, z: -4.2, yaw: 0 } },
  { id: 'lg221a-kfry', lot: 'LG221A', name: 'K FRY', subtitle: 'Urban Korean Fried Chicken & Cheesy Bumbuk', floor: 0, wing: 'Promenade', x: -1.0, z: -7.0, width: 6.0, side: 'N', brandBg: '#18181b', brandFg: '#fef08a', accent: '#f59e0b', style: 'dining', directoryOnly: true, teleport: { x: -1.0, z: -4.2, yaw: 0 } },
  { id: 'lg221b-nam-heong', lot: 'LG221B', name: 'NAM HEONG IPOH', subtitle: 'Ipoh White Coffee, Egg Tarts & Dim Sum Heritage', floor: 0, wing: 'Promenade', x: 1.5, z: -7.0, width: 6.0, side: 'N', brandBg: '#7c2d12', brandFg: '#fef3c7', accent: '#f59e0b', style: 'kopitiam', directoryOnly: true, teleport: { x: 1.5, z: -4.2, yaw: 0 } },
  { id: 'lg221c-bananabro', lot: 'LG221C', name: 'BANANABRO', subtitle: 'Craving-Worthy Malaysian Banana Leaf Rice', floor: 0, wing: 'Promenade', x: 4.0, z: -7.0, width: 6.0, side: 'N', brandBg: '#14532d', brandFg: '#fef08a', accent: '#4ade80', style: 'dining', directoryOnly: true, teleport: { x: 4.0, z: -4.2, yaw: 0 } },
  { id: 'lg223-laem-charoen', lot: 'LG223', name: 'LAEM CHAROEN THAI SEAFOOD', subtitle: 'Authentic Thai Seafood & Deep-Fried Sea Bass', floor: 0, wing: 'Promenade', x: 8.5, z: -7.0, width: 7.0, side: 'N', brandBg: '#0f766e', brandFg: '#ffffff', accent: '#5eead4', style: 'dining', directoryOnly: true, teleport: { x: 8.5, z: -4.2, yaw: 0 } },
  { id: 'lgk1-mbg', lot: 'LGK1', name: 'MBG FRUIT SHOP', subtitle: 'Fresh Cut Tropical Fruits & Cold-Pressed Juices', floor: 0, wing: 'Promenade', x: -15.0, z: 0.0, width: 4.0, side: 'N', brandBg: '#15803d', brandFg: '#ffffff', accent: '#86efac', style: 'supermarket', directoryOnly: true, teleport: { x: -15.0, z: -3.5, yaw: 0 } },
  { id: 'lgk101a-jynns', lot: 'LGK101A', name: 'JYNNS', subtitle: 'Bird’s Nest, Herbal Tonics & Wellness Hampers', floor: 0, wing: 'Promenade', x: -10.0, z: 0.0, width: 4.0, side: 'N', brandBg: '#991b1b', brandFg: '#fef3c7', accent: '#d4af37', style: 'beauty', directoryOnly: true, teleport: { x: -10.0, z: -3.5, yaw: 0 } },
  { id: 'lgk102a-chunk-dunk', lot: 'LGK102A-LGK103', name: 'CHUNK & DUNK', subtitle: 'Freshly Baked Gooey Cookies & Milk Bar', floor: 0, wing: 'Promenade', x: 3.0, z: 0.0, width: 4.0, side: 'N', brandBg: '#78350f', brandFg: '#fef3c7', accent: '#fbbf24', style: 'bakery', directoryOnly: true, teleport: { x: 3.0, z: -3.5, yaw: 0 } },

  // GF Promenade official dining anchors & kiosk
  { id: 'g202-robataya', lot: 'G202-G203', name: 'ROBATAYA', subtitle: 'Japanese Charcoal Izakaya & Yakitori Grill', floor: 1, wing: 'Promenade', x: -4.0, z: 7.0, width: 6.0, side: 'S', brandBg: '#292524', brandFg: '#fde68a', accent: '#dc2626', style: 'japanese', directoryOnly: true, teleport: { x: -4.0, z: 4.2, yaw: Math.PI } },
  { id: 'g207-nippori', lot: 'G207', name: 'NIPPORI', subtitle: 'Home-Style Japanese Teishoku & Café Bistro', floor: 1, wing: 'Promenade', x: 6.0, z: 7.0, width: 6.0, side: 'S', brandBg: '#44403c', brandFg: '#fef3c7', accent: '#d4a373', style: 'japanese', directoryOnly: true, teleport: { x: 6.0, z: 4.2, yaw: Math.PI } },
  { id: 'g208-canton-i', lot: 'G208', name: 'CANTON-I', subtitle: 'Hong Kong Roast Duck, Congee & Wonton Noodles', floor: 1, wing: 'Promenade', x: 2.0, z: -7.0, width: 6.0, side: 'N', brandBg: '#7f1d1d', brandFg: '#fef3c7', accent: '#f59e0b', style: 'dining', directoryOnly: true, teleport: { x: 2.0, z: -4.2, yaw: 0 } },
  { id: 'g209-daves-bistro', lot: 'G209', name: 'DAVE’S BISTRO BAR & GRILL', subtitle: 'Roast Chicken, Wood-Fired Pizzas & Western Bistro', floor: 1, wing: 'Promenade', x: 4.5, z: -7.0, width: 6.0, side: 'N', brandBg: '#1c1917', brandFg: '#fef3c7', accent: '#ef4444', style: 'dining', directoryOnly: true, teleport: { x: 4.5, z: -4.2, yaw: 0 } },
  { id: 'g210a-soup-restaurant', lot: 'G210A', name: 'SOUP RESTAURANT', subtitle: 'Samsui Ginger Chicken & Traditional Herbal Soups', floor: 1, wing: 'Promenade', x: 7.5, z: -7.0, width: 6.0, side: 'N', brandBg: '#78350f', brandFg: '#fef3c7', accent: '#f59e0b', style: 'dining', directoryOnly: true, teleport: { x: 7.5, z: -4.2, yaw: 0 } },
  { id: 'g213-zhaoji', lot: 'G213', name: 'ZHAOJI DESSERTS', subtitle: 'Cantonese Ginger Milk Curd & Traditional Sweet Soups', floor: 1, wing: 'Promenade', x: -20.0, z: -7.0, width: 5.0, side: 'N', brandBg: '#451a03', brandFg: '#fef3c7', accent: '#f59e0b', style: 'bakery', directoryOnly: true, teleport: { x: -20.0, z: -4.2, yaw: 0 } },
  { id: 'g218-oversea', lot: 'G218', name: 'OVERSEA RESTAURANT', subtitle: 'Heritage Cantonese Dining & Charcoal-Roasted Char Siew', floor: 1, wing: 'Promenade', x: -12.0, z: -7.0, width: 7.0, side: 'N', brandBg: '#7f1d1d', brandFg: '#fde68a', accent: '#d4af37', style: 'dining', directoryOnly: true, teleport: { x: -12.0, z: -4.2, yaw: 0 } },
  { id: 'g218c-bask-bear', lot: 'G218C', name: 'BASK BEAR COFFEE', subtitle: 'Aren Palm Sugar Coffee & Korean-Style Toasties', floor: 1, wing: 'Promenade', x: -9.5, z: -7.0, width: 5.0, side: 'N', brandBg: '#1c1917', brandFg: '#fef3c7', accent: '#f59e0b', style: 'cafe', directoryOnly: true, teleport: { x: -9.5, z: -4.2, yaw: 0 } },
  { id: 'gk111-gong-cha', lot: 'GK111', name: 'GONG CHA (KIOSK GK111)', subtitle: 'Official Gong Cha Promenade Kiosk • Milk Foam & Brewed Tea', floor: 1, wing: 'Promenade', x: -24.5, z: -6.2, width: 4.0, side: 'N', brandBg: '#1c1917', brandFg: '#ffffff', accent: '#dc2626', style: 'kopitiam', directoryOnly: true, teleport: { x: -24.5, z: -3.6, yaw: 0 } },

  // 1F Promenade official anchors & kiosks
  { id: 'f200-gshock', lot: 'F200', name: 'G-SHOCK', subtitle: 'Casio Tough Timepieces & Limited Edition Collaborations', floor: 2, wing: 'Promenade', x: -26.0, z: -7.0, width: 5.0, side: 'N', brandBg: '#09090b', brandFg: '#ffffff', accent: '#dc2626', style: 'luxury', directoryOnly: true, teleport: { x: -25.0, z: -4.2, yaw: 0 } },
  { id: 'f205-camel-active', lot: 'F205', name: 'CAMEL ACTIVE', subtitle: 'Casual Menswear, Leather Footwear & Travel Bags', floor: 2, wing: 'Promenade', x: -18.0, z: -7.0, width: 5.0, side: 'N', brandBg: '#451a03', brandFg: '#fef3c7', accent: '#d97706', style: 'fashion', directoryOnly: true, teleport: { x: -18.0, z: -4.2, yaw: 0 } },
  { id: 'f209-timekeeper-smart', lot: 'F209', name: 'TIMEKEEPER SMART', subtitle: 'Smartwatches, Connected Timepieces & Accessories', floor: 2, wing: 'Promenade', x: 8.8, z: -7.0, width: 5.0, side: 'N', brandBg: '#1e293b', brandFg: '#fde68a', accent: '#d4af37', style: 'luxury', directoryOnly: true, teleport: { x: 8.8, z: -4.2, yaw: 0 } },
  { id: 'f211-ginger-lily', lot: 'F211', name: 'GINGER LILY', subtitle: 'Modern Malaysian Resort & Contemporary Womenswear', floor: 2, wing: 'Promenade', x: -13.0, z: -7.0, width: 5.0, side: 'N', brandBg: '#f5efe6', brandFg: '#1c1814', accent: '#b4944e', style: 'fashion', directoryOnly: true, teleport: { x: -13.0, z: -4.2, yaw: 0 } },
  { id: 'f213a-apros', lot: 'F213A', name: 'APROS', subtitle: 'Contemporary Menswear & Tailored Essentials', floor: 2, wing: 'Promenade', x: -10.0, z: -7.0, width: 5.0, side: 'N', brandBg: '#18181b', brandFg: '#ffffff', accent: '#94a3b8', style: 'fashion', directoryOnly: true, teleport: { x: -10.0, z: -4.2, yaw: 0 } },
  { id: 'f213b-seen', lot: 'F213B', name: 'SEEN', subtitle: 'Curated Optical & Fashion Eyewear Boutique', floor: 2, wing: 'Promenade', x: -6.0, z: -7.0, width: 5.0, side: 'N', brandBg: '#f8fafc', brandFg: '#0f172a', accent: '#334155', style: 'fashion', directoryOnly: true, teleport: { x: -6.0, z: -4.2, yaw: 0 } },
  { id: 'f217-shoploooh', lot: 'F217', name: 'SHOPLOOOH', subtitle: 'Malaysian Minimalist Everyday Womenswear Flagship', floor: 2, wing: 'Promenade', x: -4.0, z: -7.0, width: 6.0, side: 'N', brandBg: '#f5f0e8', brandFg: '#1c1917', accent: '#a8a29e', style: 'fashion', directoryOnly: true, teleport: { x: -4.0, z: -4.2, yaw: 0 } },
  { id: 'f221c-peranakan-place', lot: 'F221C', name: 'RESTORAN PERANAKAN PLACE', subtitle: 'Authentic Nyonya Cuisine, Ayam Pongteh & Cendol', floor: 2, wing: 'Promenade', x: -8.0, z: 7.0, width: 6.0, side: 'S', brandBg: '#0f766e', brandFg: '#fef3c7', accent: '#f59e0b', style: 'dining', directoryOnly: true, teleport: { x: -8.0, z: 4.2, yaw: Math.PI } },
  { id: 'fk109-jom-cha', lot: 'FK109', name: 'JOM CHA BY FARM FRESH', subtitle: 'Fresh Milk Boba Tea & Soft-Serve Ice Cream', floor: 2, wing: 'Promenade', x: -20.0, z: 6.3, width: 4.0, side: 'S', brandBg: '#15803d', brandFg: '#ffffff', accent: '#fde047', style: 'cafe', directoryOnly: true, teleport: { x: -20.0, z: 3.8, yaw: Math.PI } },

  // 2F Promenade official anchors & kiosks
  { id: 's202a-nesh', lot: 'S202A', name: 'NESH', subtitle: 'Smart Alkaline Water Purifiers & Home Wellness', floor: 3, wing: 'Promenade', x: -26.5, z: -7.0, width: 4.5, side: 'N', brandBg: '#0c4a6e', brandFg: '#ffffff', accent: '#38bdf8', style: 'tech', directoryOnly: true, teleport: { x: -25.5, z: -4.2, yaw: 0 } },
  { id: 's202c-sacree', lot: 'S202C', name: 'SACREE SCENT ARTISAN', subtitle: 'Handcrafted Botanical Diffusers & Artisan Candles', floor: 3, wing: 'Promenade', x: -24.5, z: -7.0, width: 4.5, side: 'N', brandBg: '#f5efe6', brandFg: '#292524', accent: '#b4944e', style: 'beauty', directoryOnly: true, teleport: { x: -24.5, z: -4.2, yaw: 0 } },
  { id: 's211-hedgren', lot: 'S211', name: 'HEDGREN', subtitle: 'Belgian Functional Travel Bags & Urban Backpacks', floor: 3, wing: 'Promenade', x: -12.0, z: -7.0, width: 5.0, side: 'N', brandBg: '#1e293b', brandFg: '#ffffff', accent: '#f97316', style: 'fashion', directoryOnly: true, teleport: { x: -12.0, z: -4.2, yaw: 0 } },
  { id: 's212-karafu', lot: 'S212', name: 'KARAFU', subtitle: 'Japanese Lifestyle & Colourful Everyday Accessories', floor: 3, wing: 'Promenade', x: -6.4, z: -7.0, width: 5.0, side: 'N', brandBg: '#f4f4f5', brandFg: '#18181b', accent: '#ec4899', style: 'fashion', directoryOnly: true, teleport: { x: -6.4, z: -4.2, yaw: 0 } },
  { id: 's213c-scholl', lot: 'S213C', name: 'SCHOLL', subtitle: 'Ergonomic Biomechanics Comfort Footwear', floor: 3, wing: 'Promenade', x: -1.0, z: -7.0, width: 5.0, side: 'N', brandBg: '#1d4ed8', brandFg: '#ffffff', accent: '#93c5fd', style: 'fashion', directoryOnly: true, teleport: { x: -1.0, z: -4.2, yaw: 0 } },
  { id: 's215-brooks', lot: 'S215', name: 'BROOKS', subtitle: 'Ghost & Glycerin Performance Running Shoes', floor: 3, wing: 'Promenade', x: -25.0, z: 7.0, width: 5.0, side: 'S', brandBg: '#0f172a', brandFg: '#ffffff', accent: '#38bdf8', style: 'sports', directoryOnly: true, teleport: { x: -25.0, z: 4.2, yaw: Math.PI } },
  { id: 's215a-urban-tee', lot: 'S215A', name: 'URBAN TEE', subtitle: 'Graphic Tees & Urban Streetwear Essentials', floor: 3, wing: 'Promenade', x: -20.2, z: 7.0, width: 5.0, side: 'S', brandBg: '#18181b', brandFg: '#ffffff', accent: '#facc15', style: 'fashion', directoryOnly: true, teleport: { x: -20.2, z: 4.2, yaw: Math.PI } },
  { id: 's219a-herschel', lot: 'S219A', name: 'HERSCHEL SUPPLY COMPANY', subtitle: 'Heritage Backpacks, Duffles & Travel Luggage', floor: 3, wing: 'Promenade', x: 5.0, z: 7.0, width: 5.0, side: 'S', brandBg: '#18181b', brandFg: '#ffffff', accent: '#e4e4e7', style: 'fashion', directoryOnly: true, teleport: { x: 5.0, z: 4.2, yaw: Math.PI } },
  { id: 's219b-vtmt', lot: 'S219B', name: 'VTMT', subtitle: 'Contemporary Streetwear & Lifestyle Apparel', floor: 3, wing: 'Promenade', x: 7.0, z: 7.0, width: 5.0, side: 'S', brandBg: '#141416', brandFg: '#ffffff', accent: '#a1a1aa', style: 'fashion', directoryOnly: true, teleport: { x: 7.0, z: 4.2, yaw: Math.PI } },
  { id: 's223-fos', lot: 'S223', name: 'F.O.S', subtitle: 'Factory Outlet Store • Everyday Value Apparel', floor: 3, wing: 'Promenade', x: -5.0, z: 7.0, width: 6.0, side: 'S', brandBg: '#dc2626', brandFg: '#ffffff', accent: '#fef08a', style: 'fashion', directoryOnly: true, teleport: { x: -5.0, z: 4.2, yaw: Math.PI } },
  { id: 'sk2c-myeureka', lot: 'SK2C', name: 'MYEUREKA SNACK BAR', subtitle: 'Malaysian Gourmet Popcorn • Salted Egg & Caramel', floor: 3, wing: 'Promenade', x: -21.0, z: 6.3, width: 4.0, side: 'S', brandBg: '#6b3a19', brandFg: '#facc15', accent: '#fef3c7', style: 'bakery', directoryOnly: true, teleport: { x: -21.0, z: 3.8, yaw: Math.PI } },
  { id: 'sk2d-nelsons', lot: 'SK2D', name: 'NELSON’S', subtitle: 'Hot Buttered Corn-in-Cup & Refreshments', floor: 3, wing: 'Promenade', x: -19.0, z: 6.3, width: 4.0, side: 'S', brandBg: '#eab308', brandFg: '#14532d', accent: '#16a34a', style: 'bakery', directoryOnly: true, teleport: { x: -19.0, z: 3.8, yaw: Math.PI } }
];
