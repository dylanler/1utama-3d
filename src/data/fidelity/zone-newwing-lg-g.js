// ============================================================================
// STAGE 3 FIDELITY DATA PATCHES — NEW WING & HIGHSTREET (LG & G)
// Photo-matched against 2025 1 Utama Walkthrough (01:24:10–01:39:35)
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
    match: { lot: 'LG357-LG358', floor: 0 },
    patch: {
      name: 'TIM HORTONS • PARK’S BAGELS',
      brandBg: '#e8dfc8',
      brandFg: '#c8102e',
      accent: '#c8102e',
      subtitle: 'Canadian Coffee Classics • Timbits & Artisan Hand-Rolled Bagels'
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
    match: { lot: 'LG348', floor: 0 },
    patch: {
      brandBg: '#18181a',
      brandFg: '#ffffff',
      accent: '#dc2626',
      subtitle: 'Authentic Thai Street Cuisine • Opposite Huawei Experience'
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
    match: { lot: 'G359', floor: 1 },
    patch: {
      brandBg: '#1c1d20',
      brandFg: '#ffffff',
      accent: '#22c55e',
      subtitle: 'French Tennis Heritage Polo & Oak Portal • LUXE G'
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
    match: { lot: 'G332-G339', floor: 1 },
    patch: {
      brandBg: '#e9e4da',
      brandFg: '#18181b',
      accent: '#b4944e',
      subtitle: 'M&S Pasar Raya • British Fashion & Food Hall • GF Oval'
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
      subtitle: 'Iconic Malaysian Nasi Bojari • Forest-Green Portal • Oval'
    }
  },
  {
    match: { lot: 'G311-G312', floor: 1 },
    patch: {
      brandBg: '#f6f4ef',
      brandFg: '#18181b',
      accent: '#881337',
      subtitle: 'Technical Yoga Apparel & Pure Botanical Apothecary • LUXE G'
    }
  },
  {
    match: { lot: 'G314', floor: 1 },
    patch: {
      brandBg: '#111216',
      brandFg: '#ffffff',
      accent: '#94a3b8',
      subtitle: 'Sime Darby Beyond Auto • DENZA D9 Luxury EV Showroom & Fred Perry'
    }
  },
  {
    match: { lot: 'G315', floor: 1 },
    patch: {
      brandBg: '#d6d2c8',
      brandFg: '#18181b',
      accent: '#9d747d',
      subtitle: 'TSL | 謝瑞麟 Artisanal Diamonds & Geox Italian Footwear'
    }
  }
];

export const kioskPatches = [
  {
    match: { id: 'k-luxe-pop' },
    patch: {
      name: 'REPLICA • TOM FORD • BELL & ROSS',
      sub: 'Maison Margiela Replica, Tom Ford, Bell & Ross & Tudor Pavilions • LUXE G'
    }
  }
];
