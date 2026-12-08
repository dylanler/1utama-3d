// Stage 3 Fidelity Data Module: Rainforest Atrium (LG–3F)
// Photo-matched against the April 2025 1 Utama 4K walkthrough (https://www.youtube.com/watch?v=l3GO3u6Keaw)
// and aligned with the official 2026 1 Utama tenant directory audit.
// Strictly additive via src/data/fidelity/index.js — zero edits to mallLayout.js.

export const storePatches = [
  // === LG RAINFOREST (floor 0) ===
  // Realign LG Rainforest West/North entry lots (match lot + name so swaps are order-independent!)
  {
    match: { lot: 'LG302', name: 'BEST DENKI', floor: 0 },
    patch: {
      lot: 'LG302',
      name: 'MONTIGO',
      subtitle: 'Insulated Tumblers & Drinkware Flagship • LG Rainforest',
      brandBg: '#0f172a',
      brandFg: '#fde68a',
      accent: '#38bdf8',
      style: 'fashion'
    }
  },
  {
    match: { lot: 'LG305', name: 'ANTA SUPERSTORE', floor: 0 },
    patch: {
      lot: 'LG305',
      name: 'BEST DENKI',
      subtitle: 'Japanese Home Electronics & OLED TVs • LG Rainforest',
      brandBg: '#f4f5f7',
      brandFg: '#dc2626',
      accent: '#dc2626',
      style: 'tech'
    }
  },
  {
    match: { lot: 'LG306', name: 'MONTIGO', floor: 0 },
    patch: {
      lot: 'LG306',
      name: 'ANTA SUPERSTORE',
      subtitle: 'Performance Basketball & Running Footwear • LG Rainforest',
      brandBg: '#111827',
      brandFg: '#ffffff',
      accent: '#ef4444',
      style: 'sports'
    }
  },
  {
    match: { lot: 'LG330A', floor: 0 },
    patch: {
      lot: 'LG303-LG303A',
      subtitle: 'Mate XT • Pura Flagship & Smart Ecosystem • LG Rainforest'
    }
  },
  {
    match: { lot: 'LG333', floor: 0 },
    patch: {
      name: 'VERRONA HILLS BREAD & PATISSERIE',
      subtitle: 'Artisan Bread & French Pâtisserie Kiosk • LG Rainforest'
    }
  },
  // Realign LG Rainforest South strip lots
  {
    match: { lot: 'LG357', name: 'TIM HORTONS', floor: 0 },
    patch: {
      lot: 'LG349',
      subtitle: 'Canadian Fresh Brewed Coffee & Timbits • LG Rainforest'
    }
  },
  {
    match: { lot: 'LG358', floor: 0 },
    patch: {
      lot: 'LG357-LG358',
      subtitle: 'Artisan Hand-Rolled Bagels & Cream Cheese • LG Rainforest'
    }
  },
  {
    match: { lot: 'LG348', name: 'ABSOLUTE THAI', floor: 0 },
    patch: {
      lot: 'LG351',
      subtitle: 'Authentic Thai Street Cuisine • LG Rainforest'
    }
  },

  // === GF RAINFOREST (floor 1, 01:25:03–01:33:51) ===
  // Move Lacoste off G359 -> G351 BEFORE reassigning Yun Nans G353 -> G359
  {
    match: { lot: 'G359', name: 'LACOSTE', floor: 1 },
    patch: {
      lot: 'G351',
      subtitle: 'French Tennis Heritage Polo & Footwear • GF LUXE'
    }
  },
  {
    match: { id: 'g353-yunnans', floor: 1 },
    patch: {
      lot: 'G359',
      brandBg: '#1f1f1f',
      brandFg: '#f5d08a',
      accent: '#d97706',
      subtitle: 'Highland Yunnan Steam Pot Chicken • GF Rainforest West Portal'
    }
  },
  {
    match: { lot: 'G358A', name: 'STEVE MADDEN', floor: 1 },
    patch: {
      lot: 'G353',
      subtitle: 'New York Runway Footwear & Leather Boots • GF Rainforest'
    }
  },
  {
    match: { lot: 'G358B', floor: 1 },
    patch: {
      lot: 'G358',
      name: 'MELANGE',
      subtitle: 'Korean Botanical Skincare & Beauty Boutique • GF Rainforest',
      brandBg: '#f6f3ee',
      brandFg: '#1f2937',
      accent: '#84a98c',
      style: 'beauty'
    }
  },
  {
    match: { lot: 'G357', name: 'CALVIN KLEIN', floor: 1 },
    patch: {
      lot: 'G356-G357',
      name: 'BROOKS BROTHERS',
      subtitle: 'American Heritage Tailoring & Classic Menswear • GF Rainforest',
      brandBg: '#0f1e3a',
      brandFg: '#f8fafc',
      accent: '#d4af37',
      style: 'luxury'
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
  // Replace Din Tai Fung at G343A with SUSHIRO (opened 10 Jul 2026)
  {
    match: { lot: 'G343A', floor: 1 },
    patch: {
      lot: 'G343A',
      name: 'SUSHIRO スシロー',
      subtitle: 'Japan’s No.1 Kaiten Sushi • Conveyor Belt Nigiri & Ramen • GF Rainforest',
      brandBg: '#b91c1c',
      brandFg: '#ffffff',
      accent: '#facc15',
      style: 'japanese'
    }
  },
  // Replace G360A/G360B (Astons / HSBC Amanah) with Strangers (G360) & Space Panda (G362)
  {
    match: { lot: 'G360A', floor: 1 },
    patch: {
      lot: 'G360',
      name: 'STRANGERS',
      subtitle: 'Specialty Coffee, Artisan Crepes & Café Dining • GF LUXE',
      brandBg: '#1c1917',
      brandFg: '#f5efe6',
      accent: '#c9a66b',
      style: 'cafe'
    }
  },
  {
    match: { lot: 'G360B', floor: 1 },
    patch: {
      lot: 'G362',
      name: 'SPACE PANDA',
      subtitle: 'Neon Claw Machine Arcade & Plushie Catcher • GF Rainforest',
      brandBg: '#1e1b4b',
      brandFg: '#67e8f9',
      accent: '#ec4899',
      style: 'arcade'
    }
  },
  // Update Treetop Adventure lot from placeholder G-RF to official G363
  {
    match: { id: 'g-rf-treetop', floor: 1 },
    patch: {
      lot: 'G363',
      name: 'TREETOP ADVENTURE @ RAINFOREST',
      subtitle: 'Rainforest Canopy Rope Course & Arboretum 1 Utama Pavilion • G363'
    }
  },

  // === 1F RAINFOREST (floor 2, 00:51:15–00:52:03, 01:15:50–01:23:51) ===
  {
    match: { lot: 'F301', floor: 2 },
    patch: {
      brandBg: '#161414',
      brandFg: '#ffffff',
      accent: '#dc2626',
      subtitle: 'French Plant-Based Skincare • Backlit Double Serum Gallery • 1F Rainforest'
    }
  },
  {
    match: { lot: 'F305A', floor: 2 },
    patch: {
      lot: 'F305',
      subtitle: 'Contemporary Fashion & Streetwear Concept Store • 1F Rainforest'
    }
  },
  {
    match: { lot: 'F305B', floor: 2 },
    patch: {
      name: 'INFINITE WATCH & CO',
      brandBg: '#f3ede2',
      brandFg: '#1c1917',
      accent: '#f97316',
      subtitle: 'MIDO • Longines • Tissot • Swiss Timepiece Boutique • 1F Rainforest'
    }
  },
  {
    match: { lot: 'F355-F357', floor: 2 },
    patch: {
      lot: 'F355-F356-F357',
      subtitle: 'Japanese Charcoal Yakiniku • Opposite Clarins & 1F WC'
    }
  },
  {
    match: { lot: 'F352B', floor: 2 },
    patch: {
      lot: 'F352',
      name: 'SHAKE SHACK',
      brandBg: '#18181b',
      brandFg: '#ffffff',
      accent: '#4ade80',
      subtitle: 'Angus ShackBurgers • Crinkle Fries & Concrete Shakes • F352 1F Rainforest'
    }
  },
  {
    match: { lot: 'F351', floor: 2 },
    patch: {
      brandBg: '#1b1817',
      brandFg: '#ef4444',
      accent: '#ef4444',
      subtitle: 'Flame-Grilled PERi-PERi Chicken • Raw Concrete & Carved Wood Patio'
    }
  },

  // === 2F RAINFOREST / HIGHSTREET (floor 3, 00:00:12–00:05:12, 00:38:27–00:38:51) ===
  {
    match: { lot: 'S303A', name: 'CONVERSE', floor: 3 },
    patch: {
      lot: 'S303',
      subtitle: 'Chuck Taylor All Star & Streetwear Flagship • 2F Rainforest'
    }
  },
  {
    match: { lot: 'S303B', name: 'NEW BALANCE', floor: 3 },
    patch: {
      lot: 'S303A-S303B',
      subtitle: 'Made in USA 990 • Lifestyle & Running Trainers • 2F Rainforest'
    }
  },
  {
    match: { lot: 'S306-S308', name: 'NIKE', floor: 3 },
    patch: {
      lot: 'S306-S307-S308',
      subtitle: 'Running • Jordan • Football Flagship • 2F Highstreet'
    }
  },
  {
    match: { lot: 'S341A', floor: 3 },
    patch: {
      lot: 'S341',
      name: 'CASEBANG',
      subtitle: 'Custom Designer Phone Cases & Tech Accessories • 2F Rainforest',
      brandBg: '#18181b',
      brandFg: '#facc15',
      accent: '#ec4899',
      style: 'tech'
    }
  },
  {
    match: { lot: 'S345A', name: 'PUMA', floor: 3 },
    patch: {
      lot: 'S345',
      subtitle: 'Nitro Running & Motorsport Streetwear Flagship • 2F Rainforest'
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
      subtitle: 'Warm Taupe-Wood Home Décor & Florals • 2F Highstreet Rim'
    }
  }
];

export const extraStores = [
  // Missing LG Rainforest tenants & eco-attractions (directoryOnly so zero overlapping storefront boxes)
  {
    id: 'lg347-signature-tomei',
    name: 'SIGNATURE BY TOMEI',
    subtitle: 'Bespoke Diamond & 916 Fine Gold Atelier • LG Rainforest',
    lot: 'LG347-LG348',
    floor: 0,
    wing: 'Rainforest',
    x: 42.0,
    z: 23.2,
    width: 6.0,
    side: 'S',
    brandBg: '#271e17',
    brandFg: '#fde68a',
    accent: '#d4af37',
    style: 'luxury',
    directoryOnly: true,
    teleport: { x: 42.0, z: 17.5, yaw: Math.PI }
  },
  {
    id: 'lg338-meetarik',
    name: 'MEE TARIK FAIZAL KONG',
    subtitle: 'Hand-Pulled Halal Beef Noodles & Dumplings • LG Rainforest',
    lot: 'LG338',
    floor: 0,
    wing: 'Rainforest',
    x: 52.0,
    z: -23.2,
    width: 6.0,
    side: 'N',
    brandBg: '#7f1d1d',
    brandFg: '#fef3c7',
    accent: '#f59e0b',
    style: 'dining',
    directoryOnly: true,
    teleport: { x: 52.0, z: -17.5, yaw: 0 }
  },
  {
    id: 'lg1uprf-rainforest',
    name: 'RAINFOREST',
    subtitle: 'Indoor Tropical Rainforest Sanctuary, Koi Pond & Arapaima Aquarium • LG1UPRF',
    lot: 'LG1UPRF',
    floor: 0,
    wing: 'Rainforest',
    x: 38.0,
    z: 0.0,
    width: 14.0,
    side: 'N',
    brandBg: '#14532d',
    brandFg: '#dcfce7',
    accent: '#4ade80',
    style: 'gallery',
    directoryOnly: true,
    teleport: { x: 38.0, z: -9.5, yaw: Math.PI }
  },
  {
    id: 'lg1uparbo-arboretum',
    name: 'ARBORETUM',
    subtitle: '1 Utama Living Botanical Endangered-Tree Exhibit • LG1UPARBO',
    lot: 'LG1UPARBO',
    floor: 0,
    wing: 'Rainforest',
    x: 24.0,
    z: -6.5,
    width: 8.0,
    side: 'N',
    brandBg: '#166534',
    brandFg: '#fef08a',
    accent: '#22c55e',
    style: 'gallery',
    directoryOnly: true,
    teleport: { x: 24.0, z: -11.0, yaw: Math.PI }
  },
  {
    id: 'lgskatepark-rf',
    name: 'SKATE PARK',
    subtitle: 'Indoor Skate & Street Action Bowl • LGSKATEPARK',
    lot: 'LGSKATEPARK',
    floor: 0,
    wing: 'Rainforest',
    x: 22.0,
    z: 10.5,
    width: 8.0,
    side: 'S',
    brandBg: '#1e293b',
    brandFg: '#f8fafc',
    accent: '#f97316',
    style: 'sports',
    directoryOnly: true,
    teleport: { x: 22.0, z: 14.5, yaw: 0 }
  },
  // Missing 1F Rainforest restaurants (directoryOnly)
  {
    id: 'f345a-kimgary',
    name: 'HONG KONG KIM GARY RESTAURANT',
    subtitle: 'Hong Kong Cha Chaan Teng, Baked Rice & Milk Tea • 1F Rainforest',
    lot: 'F345A',
    floor: 2,
    wing: 'Rainforest',
    x: 26.0,
    z: 23.2,
    width: 6.5,
    side: 'S',
    brandBg: '#991b1b',
    brandFg: '#fef08a',
    accent: '#facc15',
    style: 'dining',
    directoryOnly: true,
    teleport: { x: 26.0, z: 17.5, yaw: Math.PI }
  },
  {
    id: 'f338a-barbqplaza',
    name: 'BAR B Q PLAZA',
    subtitle: 'Signature Brass-Dome Thai-Japanese Self-Grill & Gon Mascot • 1F Rainforest',
    lot: 'F338A',
    floor: 2,
    wing: 'Rainforest',
    x: 44.0,
    z: 23.2,
    width: 6.5,
    side: 'S',
    brandBg: '#15803d',
    brandFg: '#fef08a',
    accent: '#ef4444',
    style: 'dining',
    directoryOnly: true,
    teleport: { x: 44.0, z: 17.5, yaw: Math.PI }
  }
];

export const extraLandmarks = [
  {
    id: 'rf-treetop-adventure-gf',
    name: 'GF Rainforest Treetop Adventure @ Rainforest & Arboretum',
    wing: 'Rainforest',
    floor: 1,
    x: 21.8,
    z: -9.8,
    yaw: 0.72,
    category: 'Eco Landmark',
    description: 'Check in at the natural bamboo G363 Treetop Adventure @ Rainforest pavilion beside the Arboretum 1 Utama endangered-tree board and mustard-yellow canopy rope course.',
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
