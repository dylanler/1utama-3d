// ============================================================================
// FIDELITY DATA MODULE — OLD WING 1F, 2F & 3F (zone-oldwing-1f-3f)
// Photo-matched against 2025 1 Utama Walkthrough Video (l3GO3u6Keaw) &
// official 1utama.com.my store/service directory (Round-35 audit).
// ============================================================================

export const storePatches = [
  // ---- 1F OLD WING (floor: 2, y = 12.0) ----
  {
    match: { lot: 'F101', floor: 2 },
    patch: {
      name: 'NITORI 日本ニトリ',
      subtitle: 'Japanese Home Furnishings • White & Teal Flagship • Adjacent F101A Jardin Coffee & Tea',
      brandBg: '#f8fafc',
      brandFg: '#008375',
      accent: '#008375'
    }
  },
  {
    match: { lot: 'F142', floor: 2 },
    patch: {
      subtitle: 'Organic Botanical Skincare • Deep Navy & Brick Pilaster • Adjacent F141 Melvita',
      brandBg: '#1b2a4a',
      brandFg: '#ffffff',
      accent: '#9a3412'
    }
  },
  {
    // Official 1utama.com.my lists F125 as single anchor: Beauty, Ladies', Men's, Shoes, Bags & Accessories
    match: { lot: 'F125', floor: 2 },
    patch: {
      subtitle: "Beauty, Ladies', Men's, Shoes, Bags & Accessories • Magenta Neon Portal",
      brandBg: '#fdf8fa',
      brandFg: '#c0268d',
      accent: '#c0268d'
    }
  },
  {
    match: { lot: 'F125B', floor: 2 },
    patch: {
      name: 'AEON',
      subtitle: '1F South Anchor Portal (F125) • Shoes, Handbags & Travel Accessories',
      brandBg: '#fdf8fa',
      brandFg: '#c0268d',
      accent: '#c0268d'
    }
  },
  {
    match: { lot: 'F107', floor: 2 },
    patch: {
      subtitle: 'Minimalist Everyday Essentials • Crisp White Fascia & Blue LED Screen',
      brandBg: '#f8fafc',
      brandFg: '#334155',
      accent: '#2563eb'
    }
  },
  {
    // Official 1utama.com.my lot: F112 (was F111)
    match: { lot: 'F111', floor: 2 },
    patch: {
      lot: 'F112',
      subtitle: 'Casual Menswear & Active Lifestyle • Matte White Fascia (F112)',
      brandBg: '#f8f7f4',
      brandFg: '#18181b',
      accent: '#d97706'
    }
  },
  {
    match: { lot: 'F118', floor: 2 },
    patch: {
      subtitle: 'Vibrant Cove-Lit Orange Casual Streetwear Megastore',
      brandBg: '#e66016',
      brandFg: '#ffffff',
      accent: '#fef08a'
    }
  },
  {
    // Note: F120/F121 are locked in pov-16-hero.js externalFullFacadeLots; keep lot F119 for Vincci mesh while noting official F120
    match: { lot: 'F119', floor: 2 },
    patch: {
      subtitle: 'Minimalist Ivory Footwear & Handbags Flagship • Official Lot F120',
      brandBg: '#f4efe6',
      brandFg: '#1c1814',
      accent: '#b4944e'
    }
  },
  {
    // Official 1utama.com.my lot: F121-F123 (was F122)
    match: { lot: 'F122', floor: 2 },
    patch: {
      lot: 'F121-F123',
      subtitle: 'Bespoke Designer Totes & Footwear Studio • Official Lot F121-F123',
      brandBg: '#f7f2eb',
      brandFg: '#231b15',
      accent: '#b4944e'
    }
  },
  {
    // Official 1utama.com.my lot: F123A (was F123)
    match: { lot: 'F123', floor: 2 },
    patch: {
      lot: 'F123A',
      subtitle: 'Contemporary Intimate Lingerie Boutique • Official Lot F123A',
      brandBg: '#f5e8ed',
      brandFg: '#6b1d3a',
      accent: '#db2777'
    }
  },
  {
    // Official 1utama.com.my lot: F141 (was F140A) + 2025 walkthrough vid-04 dark espresso-brown & golden honeycomb palette!
    match: { lot: 'F140A', floor: 2 },
    patch: {
      lot: 'F141',
      name: 'MELVITA',
      subtitle: 'French Organic Botanical Skincare • Dark Espresso & Golden Honeycomb Flagship (F141)',
      brandBg: '#2b1d14',
      brandFg: '#ffffff',
      accent: '#e5b84b'
    }
  },
  {
    // Note: F140B is locked in pov-15-hero.js externalFullFacadeLots; preserve lot F140B and note official F140
    match: { lot: 'F140B', floor: 2 },
    patch: {
      subtitle: 'Scandinavian Hygge Home Living, Linens & Diffusers • Official Lot F140'
    }
  },
  {
    // Official 1utama.com.my lot: F137A (was F136A)
    match: { lot: 'F136A', floor: 2 },
    patch: {
      lot: 'F137A',
      subtitle: 'Cream-Gold Seoul Botanical K-Beauty Skincare (F137A)',
      brandBg: '#f3ede0',
      brandFg: '#8c6b32',
      accent: '#c9a66b'
    }
  },
  {
    // Official 1utama.com.my lot: F133A (was F133A1)
    match: { lot: 'F133A1', floor: 2 },
    patch: {
      lot: 'F133A',
      subtitle: 'Parisian Contemporary Womenswear & Greige Plaster Boutique (F133A)',
      brandBg: '#f5f4f0',
      brandFg: '#27272a',
      accent: '#a1a1aa'
    }
  },
  {
    // Official 1utama.com.my lot: F132-F133 (was F133A2)
    match: { lot: 'F133A2', floor: 2 },
    patch: {
      lot: 'F132-F133',
      subtitle: 'Modern Minimalist Tailored Ladies Fashion (F132-F133)',
      brandBg: '#ece6dc',
      brandFg: '#1c1814',
      accent: '#8b6a44'
    }
  },
  {
    // Official 1utama.com.my: F130 is LOVE KNOT (Diamond & Platinum sits at F128-F129)
    match: { lot: 'F130C2', floor: 2 },
    patch: {
      lot: 'F130',
      name: 'LOVE KNOT',
      subtitle: 'Contemporary Bridal & Fine Jewellery Boutique • 1F Centre Court (F130)',
      brandBg: '#f6f1ea',
      brandFg: '#27201c',
      accent: '#c9a66b',
      style: 'luxury'
    }
  },
  {
    // Official 1utama.com.my: F131 is RAEA (Salon Du Chocolat is kiosk FK105A)
    match: { lot: 'F131A', floor: 2 },
    patch: {
      lot: 'F131',
      name: 'RAEA',
      subtitle: 'Modern Tailored Womenswear & Minimalist Apparel • 1F Centre Court (F131)',
      brandBg: '#f4f0e8',
      brandFg: '#1c1814',
      accent: '#a89070',
      style: 'fashion'
    }
  },
  {
    // 2025 walkthrough vid-04: VOIR taupe stone boutique in 1F Centre Court (Nyonya Colors is kiosk FK106)
    match: { lot: 'F131B', floor: 2 },
    patch: {
      name: 'VOIR',
      subtitle: 'Contemporary Malaysian Fashion • Taupe Stone Piers Boutique • 1F Centre Court',
      brandBg: '#e8e2d8',
      brandFg: '#1c1814',
      accent: '#8b6a44',
      style: 'fashion'
    }
  },
  {
    // Official 1utama.com.my: Diamond & Platinum is F128-F129 (MUJI is G135 on GF)
    match: { lot: 'F128', floor: 2 },
    patch: {
      lot: 'F128-F129',
      name: 'DIAMOND & PLATINUM',
      subtitle: 'Bridal Solitaires & Bespoke Diamond Jewellery • 1F Centre Court (F128-F129)',
      brandBg: '#1e1b4b',
      brandFg: '#e0e7ff',
      accent: '#a78bfa',
      style: 'luxury'
    }
  },
  {
    // Official 1utama.com.my: DRESSY CODE sits at F126-F127 (Wong Kok is at F225 1F Promenade)
    match: { lot: 'F126-F127', floor: 2 },
    patch: {
      name: 'DRESSY CODE',
      subtitle: 'Contemporary Ladies Fashion & Occasionwear • 1F Centre Court (F126-F127)',
      brandBg: '#f5efe6',
      brandFg: '#1c1814',
      accent: '#b4944e',
      style: 'fashion'
    }
  },

  // ---- 2F OLD WING (floor: 3, y = 18.0) ----
  {
    match: { lot: 'S101', floor: 3 },
    patch: {
      name: 'HARVEY NORMAN',
      subtitle: 'Electrical • Computers • Furniture • Bedding • White & Charcoal Flagship',
      brandBg: '#f5f5f4',
      brandFg: '#1e3a5f',
      accent: '#dc2626'
    }
  },
  {
    // Official LEGO Certified Store is at S227 (2F Promenade); clarify showcase role
    match: { lot: 'S101B', floor: 3 },
    patch: {
      subtitle: 'Brick Sets Showcase • Official LEGO® Certified Store at S227 (2F Promenade)'
    }
  },
  {
    match: { lot: 'S102A', floor: 3 },
    patch: {
      subtitle: 'PS5 • Nintendo Switch • Glowing Red Neon Console Gaming Flagship',
      brandBg: '#111214',
      brandFg: '#ffffff',
      accent: '#ef4444'
    }
  },
  {
    // Official 1utama.com.my lot: S102E (was S103B)
    match: { lot: 'S103B', floor: 3 },
    patch: {
      lot: 'S102E',
      subtitle: 'Natural Quartz Geodes & Feng Shui Crystals (S102E)'
    }
  },
  {
    // Official 1utama.com.my lot: S123A-S123AA (was S103C)
    match: { lot: 'S103C', floor: 3 },
    patch: {
      lot: 'S123A-S123AA',
      subtitle: 'Esports Peripherals • Custom PC & Gaming Chairs (S123A-S123AA)'
    }
  },
  {
    match: { lot: 'S106', floor: 3 },
    patch: {
      subtitle: 'Matte-Black Kitchen & Living Showroom • Adjacent to ITone & Dreame',
      brandBg: '#141416',
      brandFg: '#ffffff',
      accent: '#e4e4e7'
    }
  },
  {
    match: { lot: 'S109', floor: 3 },
    patch: {
      name: 'ITone SUPERSTORE',
      subtitle: 'ASUS • Lenovo • MSI Gaming Laptops & Tech Superstore (Red Fascia)'
    }
  },
  {
    // Official 1utama.com.my lot: S113 (was S113A) & category: Hair Care & Wig Beauty Store (not streetwear!)
    match: { lot: 'S113A', floor: 3 },
    patch: {
      lot: 'S113',
      name: 'U TWO',
      subtitle: 'Hair Care, Wig & Beauty Styling Studio • Opposite llaollao (S113)',
      brandBg: '#f8f5f0',
      brandFg: '#27201c',
      accent: '#c9a66b',
      style: 'beauty'
    }
  },
  {
    // Official 1utama.com.my lot: S113A (was S113B)
    match: { lot: 'S113B', floor: 3 },
    patch: {
      lot: 'S113A',
      subtitle: 'Luxury Manicure, Pedicure & Nail Spa (S113A)'
    }
  },
  {
    // Official 1utama.com.my lot: S108 (was S108A)
    match: { lot: 'S108A', floor: 3 },
    patch: {
      lot: 'S108',
      subtitle: 'Flame-Red French Enamelled Cast Iron Cookware Boutique (S108)',
      brandBg: '#b83d2c',
      brandFg: '#ffffff',
      accent: '#f8fafc'
    }
  },
  {
    // Official 1utama.com.my lot: S107 (was S108B)
    match: { lot: 'S108B', floor: 3 },
    patch: {
      lot: 'S107',
      subtitle: 'Smart Robot Vacuums & Haircare Flagship (S107)'
    }
  },
  {
    match: { lot: 'S116', floor: 3 },
    patch: {
      name: 'POPULAR BOOKSTORE',
      subtitle: 'Popular 大众书局 • Books, Manga, Stationery & Gadgets',
      brandBg: '#b91c1c',
      brandFg: '#ffffff',
      accent: '#fecaca'
    }
  },
  {
    match: { lot: 'S122', floor: 3 },
    patch: {
      name: 'FEI FAN HOTPOT 飛凡',
      subtitle: 'Espresso-Wood Artisan Hong Kong Hotpot Buffet • RM39.80–RM49.80',
      brandBg: '#4a3728',
      brandFg: '#ffffff',
      accent: '#d97706'
    }
  },
  {
    match: { lot: 'S142', floor: 3 },
    patch: {
      subtitle: 'Curved Slate-Grey Massage Chair Gallery • Spider-Man Edition • Opposite TGV Escalator',
      brandBg: '#52565c',
      brandFg: '#ffffff',
      accent: '#facc15'
    }
  },
  {
    match: { lot: 'S139A', floor: 3 },
    patch: {
      subtitle: 'Light-Oak Slatted Natural Rubber Sandals Boutique',
      brandBg: '#b89e76',
      brandFg: '#ffffff',
      accent: '#dc2626'
    }
  },
  {
    // Official 1utama.com.my lot: S138 (was S139B)
    match: { lot: 'S139B', floor: 3 },
    patch: {
      lot: 'S138',
      subtitle: 'Championship Badminton & Performance Athletics (S138)'
    }
  },
  {
    // Official 1utama.com.my lot: S110 (was S134)
    match: { lot: 'S134', floor: 3 },
    patch: {
      lot: 'S110',
      subtitle: 'Cold-Weather Travel Apparel & Luggage • 2F Centre Court (Official S110)'
    }
  },
  {
    match: { lot: 'S135', floor: 3 },
    patch: {
      subtitle: 'Crisp White Nursery, Strollers & Maternity Flagship',
      brandBg: '#f5f5f4',
      brandFg: '#52525b',
      accent: '#94a3b8'
    }
  },
  {
    // Official 1utama.com.my: Monster Curry & Cafe sits at S131 (replacing former Wondermama)
    match: { lot: 'S131A', floor: 3 },
    patch: {
      lot: 'S131',
      name: 'MONSTER CURRY & CAFE',
      subtitle: 'Japanese Demi-Glace Katsu Curry & Café • 2F Centre Court (S131)',
      brandBg: '#7f1d1d',
      brandFg: '#fef08a',
      accent: '#f59e0b',
      style: 'japanese'
    }
  },
  {
    // Official 1utama.com.my lot: S119B (was S131B)
    match: { lot: 'S131B', floor: 3 },
    patch: {
      lot: 'S119B',
      name: 'HONEYPOT WAX BOUTIQUE',
      subtitle: 'Boutique Waxing & Botanical Skin Studio (Official S119B)'
    }
  },
  {
    // Official 1utama.com.my lot: S126A (was S126A1)
    match: { lot: 'S126A1', floor: 3 },
    patch: {
      lot: 'S126A',
      subtitle: 'Crisp White Patterned Hosiery Boutique • Opposite HWC Coffee (S126A)',
      brandBg: '#a83b32',
      brandFg: '#ffffff',
      accent: '#f8fafc'
    }
  },
  {
    // Official 1utama.com.my lot: S126 (was S126A2)
    match: { lot: 'S126A2', floor: 3 },
    patch: {
      lot: 'S126',
      subtitle: 'Japanese Gel Manicure & Spa Nail Atelier (S126)'
    }
  },
  {
    match: { lot: 'S125', floor: 3 },
    patch: {
      subtitle: 'Bedding • Cookware • Yellow LEGO Toy World & Kids Living',
      brandBg: '#fdf8fa',
      brandFg: '#c0268d',
      accent: '#facc15'
    }
  },
  {
    match: { lot: 'S125B', floor: 3 },
    patch: {
      subtitle: 'Japanese Tableware • First Avenue Link Wing • Magenta Portal',
      brandBg: '#fdf8fa',
      brandFg: '#c0268d',
      accent: '#f472b6'
    }
  },

  // ---- 3F OLD WING — TGV CINEMAS MAYBANK IMAX (floor: 4, y = 24.0) ----
  {
    match: { lot: 'EZ101', floor: 4 },
    patch: {
      name: 'TGV CINEMAS MAYBANK IMAX',
      subtitle: 'Official Lot EZ101 • Corrugated Silver Wall • Maybank IMAX Laser • Junior • Beanie • Halls 1–7',
      brandBg: '#cfd3d8',
      brandFg: '#111827',
      accent: '#facc15'
    }
  },
  {
    match: { lot: 'EZ101B', floor: 4 },
    patch: {
      subtitle: 'TGV Cinemas (EZ101) • Beanie & Halls 1–7 Mezzanine • Dolby Digital Surround'
    }
  },
  {
    match: { lot: 'EZ101C', floor: 4 },
    patch: {
      subtitle: 'TGV Cinemas (EZ101) • MovieClub Self-Ticketing & Express Foyer'
    }
  },
  {
    match: { lot: 'EZ101-IMAX', floor: 4 },
    patch: {
      subtitle: 'TGV Cinemas (EZ101) • Double-Height Maybank IMAX Mezzanine'
    }
  },
  {
    match: { lot: 'EZ101-BITES', floor: 4 },
    patch: {
      subtitle: 'TGV Cinemas (EZ101) • Bites Concessions & Private Indulge Lounge'
    }
  },
  {
    match: { lot: 'EZ101-JR', floor: 4 },
    patch: {
      subtitle: 'TGV Cinemas (EZ101) • TGV Junior Family Playroom & Halls 1–7'
    }
  },
  {
    match: { lot: 'EZ101-BOX', floor: 4 },
    patch: {
      subtitle: 'TGV Cinemas (EZ101) • Bites & Banpresto Collectibles Gallery'
    }
  }
];

export const extraStores = [
  // 1F Old Wing official standalone tenants & 2025 walkthrough vid-04 observed tenants (directoryOnly: true -> zero wall overlap)
  {
    id: 'f101a-jardin',
    name: 'JARDIN COFFEE & TEA',
    subtitle: 'Botanical Specialty Coffee & Artisan Tea Bar • Adjacent to Nitori (F101A)',
    lot: 'F101A',
    floor: 2,
    wing: 'Old Wing',
    x: -125.8,
    z: -9.8,
    width: 4.5,
    side: 'W',
    brandBg: '#14532d',
    brandFg: '#f8fafc',
    accent: '#86efac',
    style: 'cafe',
    directoryOnly: true,
    teleport: { x: -121.5, z: -10.5, yaw: Math.PI / 2 }
  },
  {
    id: 'f114-citychain',
    name: 'CITY CHAIN & TRT',
    subtitle: 'Contemporary Timepieces & Lifestyle Accessories • Grey Fascia & Yellow Showcase',
    lot: 'F114',
    floor: 2,
    wing: 'Old Wing',
    x: -88.0,
    z: -22.2,
    width: 5.0,
    side: 'N',
    brandBg: '#3f3f46',
    brandFg: '#ffffff',
    accent: '#facc15',
    style: 'luxury',
    directoryOnly: true,
    teleport: { x: -88.0, z: -18.5, yaw: 0 }
  },
  {
    id: 'f115-casio',
    name: 'CASIO (G-SHOCK • BABY-G)',
    subtitle: 'G-SHOCK & BABY-G Vitrine • Circular Wall Clocks & Matte-Black Boutique',
    lot: 'F115',
    floor: 2,
    wing: 'Old Wing',
    x: -82.0,
    z: -22.2,
    width: 5.0,
    side: 'N',
    brandBg: '#111214',
    brandFg: '#ffffff',
    accent: '#ef4444',
    style: 'luxury',
    directoryOnly: true,
    teleport: { x: -82.0, z: -18.5, yaw: 0 }
  },

  // 2F Old Wing official 1utama.com.my Centre Court tenants (directoryOnly: true -> zero wall overlap)
  {
    id: 's120a-beaumedic',
    name: 'beauMedic by Kunzense',
    subtitle: 'Clinical Aesthetic & Wellness Atelier • Official Lot S120A (2F Centre Court)',
    lot: 'S120A-DIR',
    floor: 3,
    wing: 'Old Wing',
    x: -49.0,
    z: -22.2,
    width: 6.0,
    side: 'N',
    brandBg: '#f0e9df',
    brandFg: '#231b15',
    accent: '#c9a66b',
    style: 'beauty',
    directoryOnly: true,
    teleport: { x: -49.0, z: -18.2, yaw: 0 }
  },
  {
    id: 's120-glolaser',
    name: 'GLO LASER CENTRES',
    subtitle: 'Medical Laser & Skin Rejuvenation Clinic • 2F Centre Court (S120)',
    lot: 'S120',
    floor: 3,
    wing: 'Old Wing',
    x: -56.0,
    z: -22.2,
    width: 5.0,
    side: 'N',
    brandBg: '#f8fafc',
    brandFg: '#0f172a',
    accent: '#38bdf8',
    style: 'beauty',
    directoryOnly: true,
    teleport: { x: -56.0, z: -18.2, yaw: 0 }
  },
  {
    id: 's128-childhood',
    name: 'CHILDHOOD',
    subtitle: 'Nostalgic Retro Snacks, Classic Confectionery & Games • 2F Centre Court (S128)',
    lot: 'S128',
    floor: 3,
    wing: 'Old Wing',
    x: -55.0,
    z: 22.2,
    width: 5.0,
    side: 'S',
    brandBg: '#fef3c7',
    brandFg: '#78350f',
    accent: '#d97706',
    style: 'bakery',
    directoryOnly: true,
    teleport: { x: -55.0, z: 18.2, yaw: Math.PI }
  },
  {
    id: 's136-maxis',
    name: 'MAXIS CENTRE',
    subtitle: '5G Postpaid, Fibre Broadband & Flagship Devices • 2F Centre Court (S136)',
    lot: 'S136',
    floor: 3,
    wing: 'Old Wing',
    x: -82.0,
    z: 22.2,
    width: 5.0,
    side: 'S',
    brandBg: '#15803d',
    brandFg: '#ffffff',
    accent: '#86efac',
    style: 'tech',
    directoryOnly: true,
    teleport: { x: -82.0, z: 18.2, yaw: Math.PI }
  }
];

export const extraFacilities = [
  {
    // Official 1utama.com.my/services/ Customer Service Centre at 2nd Floor Centre Court
    // Placed flush against West void edge (x=-98.3) symmetric to oldwing-lift (z=-7.2), clear of escalators & k-tealive!
    id: 'fac-cs-2f-cc',
    facilityType: 'concierge-lounge',
    zoneColor: '#a10022',
    name: 'CUSTOMER SERVICE CENTRE (2F CENTRE COURT)',
    subtitle: '1 Utama Official Customer Service • ONECARD & 1PAY • Stroller & Wheelchair Loan',
    lot: '2F-CC-CS',
    floor: 3,
    wing: 'Old Wing',
    x: -100.5,
    z: 7.2,
    width: 4.4,
    side: 'E',
    teleport: { x: -104.2, z: 7.2, yaw: -Math.PI / 2 }
  }
];

export const kioskPatches = [
  {
    // Official 1utama.com.my lot: SK106 (was SK109)
    match: { id: 'k-mynews2f' },
    patch: {
      lot: 'SK106',
      name: 'HWC COFFEE',
      sub: 'Specialty Coffee • Raya Bliss • Opposite Soxworld (SK106)',
      color: '#141416',
      accent: '#38bdf8'
    }
  }
];

export const extraKiosks = [
  // ---- 1F OLD WING CENTRE COURT OFFICIAL KIOSKS (walkways z=±15.2..15.4, >4.5m clear of stores & void!) ----
  {
    id: 'k-maison-berger-1f',
    lot: 'FK102',
    name: 'MAISON BERGER PARIS',
    sub: 'French Catalytic Fragrance Lamps & Home Diffusers • 1F Centre Court (FK102)',
    floor: 2,
    x: -91.5,
    z: -15.4,
    color: '#1e1b26',
    accent: '#d4af37',
    kind: 'perfume'
  },
  {
    id: 'k-hygr-1f',
    lot: 'FK103',
    name: 'HYGR',
    sub: 'Natural Lip Balms, Deodorants & Eco Body Care • 1F Centre Court (FK103)',
    floor: 2,
    x: -79.5,
    z: -15.4,
    color: '#f5efe6',
    accent: '#15803d',
    kind: 'perfume'
  },
  {
    id: 'k-dolize-1f',
    lot: 'FK105',
    name: 'DOLIZE',
    sub: 'Artisan Desserts & Confectionery Kiosk • 1F Centre Court (FK105)',
    floor: 2,
    x: -69.5,
    z: -15.4,
    color: '#fdf2f8',
    accent: '#db2777',
    kind: 'bakery'
  },
  {
    id: 'k-salon-du-chocolat',
    lot: 'FK105A',
    name: 'SALON DU CHOCOLAT',
    sub: 'Belgian Chocolate Fountains, Crêpes & Waffles • 1F Centre Court (FK105A)',
    floor: 2,
    x: -60.5,
    z: 15.2,
    color: '#3b2416',
    accent: '#d4af37',
    kind: 'bakery'
  },
  {
    id: 'k-nyonya-colors-1f',
    lot: 'FK106',
    name: 'NYONYA COLORS',
    sub: 'Traditional Handcrafted Nyonya Kuih & Curry Laksa • 1F Centre Court (FK106)',
    floor: 2,
    x: -48.5,
    z: 15.2,
    color: '#0f766e',
    accent: '#a7f3d0',
    kind: 'bakery'
  },
  {
    id: 'k-oiyo-1f',
    lot: 'FK108',
    name: 'OIYO BY MONTIGO',
    sub: 'Insulated Tumblers & Lifestyle Drinkware • 1F Centre Court (FK108)',
    floor: 2,
    x: -88.5,
    z: 15.2,
    color: '#f4f0e8',
    accent: '#ea580c',
    kind: 'tech'
  },
  {
    // Official 1utama.com.my lot: FK108A (was FK112)
    id: 'k-caudalie-1f',
    lot: 'FK108A',
    name: 'CAUDALIE PARIS',
    sub: 'French Vinothérapie Skincare Pavilion • 1F Old Wing South (FK108A)',
    floor: 2,
    x: -102.0,
    z: 15.2,
    color: '#ede3d2',
    accent: '#b4944e',
    kind: 'perfume'
  },

  // ---- 2F OLD WING CENTRE COURT OFFICIAL KIOSKS ----
  {
    // Official 1utama.com.my lot: SK107 (was SK112)
    id: 'k-champignon-2f',
    lot: 'SK107',
    name: 'CHAMPIGNONS PÂTISSERIE',
    sub: 'Fluted White Artisan Bakery & Café • 2F Old Wing South (SK107)',
    floor: 3,
    x: -86.5,
    z: 15.2,
    color: '#f4f0e8',
    accent: '#b89468',
    kind: 'bakery'
  },
  {
    // Official 1utama.com.my 2F Centre Court TGV ticketing & promo kiosk (SK110)
    id: 'k-tgv-2f',
    lot: 'SK110',
    name: 'TGV CINEMAS KIOSK',
    sub: 'Express Movie Ticketing & IMAX Preview • 2F Centre Court (SK110)',
    floor: 3,
    x: -102.5,
    z: -15.2,
    color: '#18181b',
    accent: '#e11d48',
    kind: 'tech'
  }
];
