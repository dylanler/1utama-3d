// Stage 3 Fidelity Data Module: New Wing & The Oval Atrium (1F & 2F)
// Photo-matched against the 2025 1 Utama walkthrough (00:40:39-00:52:10, 01:16:09-01:23:55, vid-07)
// and aligned with the official 1utama.com.my 1F/2F Highstreet & Oval directory.

export const storePatches = [
  // ===================== 1F NEW WING & OVAL (floor: 2) =====================
  {
    match: { lot: 'F307A', floor: 2 },
    patch: {
      lot: 'F306',
      subtitle: 'Youth Casual Streetwear & Essentials • Official Lot F306 (1F Highstreet)'
    }
  },
  {
    match: { lot: 'F307B', floor: 2 },
    patch: {
      lot: 'F303A',
      subtitle: 'Quiksilver & Roxy Surf, Skate & Mountain Lifestyle • Official Lot F303A'
    }
  },
  {
    match: { lot: 'F308-F309', floor: 2 },
    patch: {
      brandBg: '#ebe7df',
      brandFg: '#18181b',
      accent: '#d6d0c4',
      subtitle: 'Barcelona Contemporary Fashion • Warm Stone Minimalist Facade'
    }
  },
  {
    match: { lot: 'F311B', floor: 2 },
    patch: {
      lot: 'F311',
      brandBg: '#141418',
      brandFg: '#ffffff',
      accent: '#a855f7',
      subtitle: 'Jet-Black Dyson Airwrap & Supersonic Demo Lab • Official Lot F311'
    }
  },
  {
    match: { lot: 'F318', floor: 2 },
    patch: {
      lot: 'F316',
      subtitle: 'Modern Office Attire & Sharp Workwear • Official Lot F316 (1F Highstreet)'
    }
  },
  {
    match: { lot: 'F319', floor: 2 },
    patch: {
      brandBg: '#364095',
      brandFg: '#ffffff',
      accent: '#818cf8',
      subtitle: '2025 Cobalt-Indigo Rebrand • Giant LED Wall & Outdoor Turf Tent Pop-Up'
    }
  },
  {
    match: { lot: 'F320', floor: 2 },
    patch: {
      name: "PARKSON ELITE (F - KIDS & MEN'S WEAR)",
      brandBg: '#e8ecf2',
      brandFg: '#ffffff',
      accent: '#cbd5e1',
      subtitle: "Brushed-Silver Backlit Rail Fascia • Sparkling LED Mosaic Pilasters • Kids & Men's Wear"
    }
  },
  {
    match: { lot: 'F328', floor: 2 },
    patch: {
      brandBg: '#111114',
      brandFg: '#ffffff',
      accent: '#ec4899',
      subtitle: 'Jet-Black Portal & Hot-Pink Neon Tokyo Makeup Atelier'
    }
  },
  {
    match: { lot: 'F331', floor: 2 },
    patch: {
      brandBg: '#111114',
      brandFg: '#ffffff',
      accent: '#eab308',
      subtitle: 'Padini Concept Store • Seed & Authentics • 1F Oval Arc'
    }
  },
  {
    match: { lot: 'F333A', floor: 2 },
    patch: {
      lot: 'F333',
      subtitle: 'Luxury Polycarbonate Travel Luggage • Official Lot F333 (1F Oval)'
    }
  },
  {
    match: { lot: 'F334', floor: 2 },
    patch: {
      lot: 'F329',
      subtitle: 'Italian Heritage Canvas Sneakers • Official Lot F329 (1F Oval)'
    }
  },
  {
    match: { lot: 'F337-F338', floor: 2 },
    patch: {
      brandBg: '#111316',
      brandFg: '#ffffff',
      accent: '#f97316',
      subtitle: 'Matte-Black Glowing 探魚 Corner Facade • Warm Orange LED Base & Dining Alcove'
    }
  },
  {
    match: { lot: 'F342', floor: 2 },
    patch: {
      brandBg: '#2e4b8d',
      brandFg: '#ffffff',
      accent: '#93c5fd',
      subtitle: 'Blue-and-White Gingham Portal • 3-Wick Candles & Fine Fragrance Mists'
    }
  },
  {
    match: { lot: 'F343-F343A', floor: 2 },
    patch: {
      brandBg: '#0d0d10',
      brandFg: '#ffffff',
      accent: '#f472b6',
      subtitle: 'Glossy Jet-Black Portal • Fine Fragrances & Lingerie Flagship'
    }
  },
  {
    match: { lot: 'F348', floor: 2 },
    patch: {
      brandBg: '#d8d5dc',
      brandFg: '#ffffff',
      accent: '#f4c2d7',
      subtitle: 'Sparkling Crystal-Glitter Fascia & Blush-Pink Austrian Crystal Salon'
    }
  },
  {
    match: { lot: 'F349-F350', floor: 2 },
    patch: {
      brandBg: '#1c1f26',
      brandFg: '#ffffff',
      accent: '#f472b6',
      subtitle: 'Glossy Charcoal-Slate Fascia • Malaysian Designer Lingerie'
    }
  },
  {
    match: { lot: 'F352B', floor: 2 },
    patch: {
      lot: 'F352',
      brandBg: '#141716',
      brandFg: '#ffffff',
      accent: '#4ade80',
      subtitle: 'Angus ShackBurgers • Crinkle Fries & Concrete Shakes • Official Lot F352'
    }
  },
  {
    match: { lot: 'F352A', floor: 2 },
    patch: {
      brandBg: '#1b241d',
      brandFg: '#ffffff',
      accent: '#4ade80',
      subtitle: 'Highstreet Espresso Lounge • Dark Timber & Perforated Brass Soffit'
    }
  },
  {
    match: { lot: 'F353', floor: 2 },
    patch: {
      name: 'LOVISA',
      brandBg: '#111114',
      brandFg: '#ffffff',
      accent: '#e2c275',
      style: 'luxury',
      subtitle: 'Trend-Forward Fashion Jewellery & Piercing Studio • Official Lot F353 (1F Highstreet)'
    }
  },

  // ===================== 2F NEW WING & OVAL (floor: 3) =====================
  {
    match: { lot: 'S302', floor: 3 },
    patch: {
      brandBg: '#dcd8cf',
      brandFg: '#1e3a8a',
      accent: '#3b82f6',
      subtitle: 'Light Grey-Cream Slatted Fascia • Directly Opposite Food District'
    }
  },
  {
    match: { lot: 'S305A', floor: 3 },
    patch: {
      brandBg: '#0f0f12',
      brandFg: '#ffffff',
      accent: '#d4e82b',
      subtitle: 'Black Glass Portal w/ Neon Lime-Yellow JDSPORTS.MY Header Band'
    }
  },
  {
    match: { lot: 'S305B', floor: 3 },
    patch: {
      brandBg: '#e2e4cf',
      brandFg: '#ffffff',
      accent: '#a3b18a',
      subtitle: 'Pale Sage-Cream Minimalist Wall w/ Flush Glowing White oppo Logo'
    }
  },
  {
    match: { lot: 'S306-S308', floor: 3 },
    patch: {
      lot: 'S306-S307-S308',
      brandBg: '#111114',
      brandFg: '#ffffff',
      accent: '#ef4444',
      subtitle: 'Monolithic Black Nike Running, Jordan & Football Flagship • Official Lot S306-S307-S308'
    }
  },
  {
    match: { lot: 'S306A', floor: 3 },
    patch: {
      lot: 'S308A',
      brandBg: '#f8fafc',
      brandFg: '#dc2626',
      accent: '#dc2626',
      subtitle: 'Comfit & Power Comfort Footwear Boutique • Official Lot S308A'
    }
  },
  {
    match: { lot: 'S308B', floor: 3 },
    patch: {
      lot: 'SK6A',
      subtitle: 'Multi-Level Cosmic Indoor Playground • Official Lot SK6A (2F Highstreet)'
    }
  },
  {
    match: { lot: 'S309-S310', floor: 3 },
    patch: {
      brandBg: '#1f2126',
      brandFg: '#ffffff',
      accent: '#e2e8f0',
      subtitle: 'Dark Charcoal Fascia w/ Glowing White machines • Apple Premium Partner'
    }
  },
  {
    match: { lot: 'S312', floor: 3 },
    patch: {
      brandBg: '#e5cf48',
      brandFg: '#18181b',
      accent: '#ca8a04',
      subtitle: 'Iconic Mustard-Yellow Vietnamese Colonial Arch Facade • Saigon Beef Pho'
    }
  },
  {
    match: { lot: 'S317A', floor: 3 },
    patch: {
      lot: 'S318A',
      subtitle: '100% Natural Latex Mattresses & Sleep Sanctuary • Official Lot S318A'
    }
  },
  {
    match: { lot: 'S317B', floor: 3 },
    patch: {
      lot: 'S318',
      subtitle: 'French Haute Institute Skincare & Facial Spa • Official Lot S318 (2F Oval South)'
    }
  },
  {
    match: { lot: 'S319', floor: 3 },
    patch: {
      brandBg: '#111114',
      brandFg: '#facc15',
      accent: '#dc2626',
      subtitle: 'Matte-Black Yellow-Logo Hardware Megastore • Faux-Boxwood Central Pillar'
    }
  },
  {
    match: { lot: 'S320', floor: 3 },
    patch: {
      name: 'PARKSON ELITE (S - TOYS & HOMES)',
      brandBg: '#e8ecf2',
      brandFg: '#ffffff',
      accent: '#cbd5e1',
      subtitle: 'Backlit White Serif PARKSON 百盛 • Charcoal Tiled LED Pier • Toys & Homes'
    }
  },
  {
    match: { lot: 'S320A', floor: 3 },
    patch: {
      lot: 'S326D',
      subtitle: 'Luxury Designer Kids Fashion Boutique • Official Lot S326D'
    }
  },
  {
    match: { lot: 'S322A', floor: 3 },
    patch: {
      lot: 'S322',
      subtitle: 'Japanese Anime Figures, Gundam & Hobby Kits • Official Lot S322'
    }
  },
  {
    match: { lot: 'S330A', floor: 3 },
    patch: {
      lot: 'S330',
      subtitle: 'Global Trendy Blind Boxes & Dream Toy Land • Official Lot S330'
    }
  },
  {
    match: { lot: 'S330B', floor: 3 },
    patch: {
      lot: 'S330A-S330B',
      subtitle: 'Traditional Thai Herbal Reflexology & Massage • Official Lot S330A-S330B'
    }
  },
  {
    match: { lot: 'S330C', floor: 3 },
    patch: {
      lot: 'S330C-S331',
      name: 'SAMSUNG SERVICE CENTRE',
      brandBg: '#0c1f4a',
      brandFg: '#ffffff',
      accent: '#38bdf8',
      subtitle: 'Authorized Galaxy Repair, Diagnostics & Care • Official Lot S330C-S331 (2F Oval)'
    }
  },
  {
    match: { lot: 'S332', floor: 3 },
    patch: {
      lot: 'S331A-S332',
      subtitle: 'Magic Flagship Store • Official Lot S331A-S332 (2F Oval North)'
    }
  },
  {
    match: { lot: 'S332A2', floor: 3 },
    patch: {
      lot: 'S333A',
      subtitle: 'UK Non-Invasive Facial Lifting & Skin Sanctuary • Official Lot S333A'
    }
  },
  {
    match: { lot: 'S333', floor: 3 },
    patch: {
      brandBg: '#ec1878',
      brandFg: '#ffffff',
      accent: '#fde047',
      subtitle: 'Vivid Hot-Pink Full-Height Portal • Yellow Blind-Box Counters & Stanchions'
    }
  },
  {
    match: { lot: 'S341B', floor: 3 },
    patch: {
      lot: 'S340',
      subtitle: 'Playful Designer Children’s Apparel & Accessories • Official Lot S340'
    }
  },
  {
    match: { lot: 'S342', floor: 3 },
    patch: {
      brandBg: '#f4f4f5',
      brandFg: '#111114',
      accent: '#38bdf8',
      subtitle: 'Crisp White Minimalist Gallery • Bold Black SALOMON Trail Running'
    }
  },
  {
    match: { lot: 'S343', floor: 3 },
    patch: {
      brandBg: '#2c2c30',
      brandFg: '#ffffff',
      accent: '#facc15',
      subtitle: 'Warm Charcoal Fascia w/ Crisp White Lowercase outside • Outdoor Expedition'
    }
  },
  {
    match: { lot: 'S345A', floor: 3 },
    patch: {
      lot: 'S345',
      brandBg: '#0d0d10',
      brandFg: '#ffffff',
      accent: '#ef4444',
      subtitle: 'Nitro Running & Motorsport Streetwear Flagship • Official Lot S345'
    }
  },
  {
    match: { lot: 'S345B', floor: 3 },
    patch: {
      name: 'DAISO JAPAN',
      brandBg: '#c81d77',
      brandFg: '#ffffff',
      accent: '#f472b6',
      style: 'toys',
      subtitle: 'Glossy Magenta-Plum Corner Portal • Japanese Lifestyle, Homeware & Value Essentials (2F Highstreet)'
    }
  }
];

export const kioskPatches = [
  {
    match: { id: 'k-havaianas', floor: 2 },
    patch: {
      lot: 'FK1A',
      sub: 'Red-Canopy Brazilian Flip-Flop Island • Official Lot FK1A (1F Highstreet)'
    }
  }
];

export const extraKiosks = [
  // ===================== 1F HIGHSTREET & OVAL KIOSKS (floor: 2) =====================
  {
    id: 'k-aveda-1f',
    lot: 'FK3C',
    name: 'AVEDA BOTANICAL KIOSK',
    sub: 'Espresso Wood-Slat Column Wrap & Forest Screen • 1F Oval Entry',
    floor: 2,
    x: 112.5,
    z: 12.6,
    color: '#3b2a20',
    accent: '#86efac',
    kind: 'perfume'
  },
  {
    id: 'k-nateskin-1f',
    lot: 'FK3A',
    name: 'LUMI',
    sub: 'Radiant Botanical Skincare Bar • Official Lot FK3A (1F Highstreet)',
    floor: 2,
    x: 61.5,
    z: -10.5,
    color: '#e9e19f',
    accent: '#25368b',
    kind: 'perfume'
  },
  {
    id: 'k-juiceworks-1f',
    lot: 'FK3B',
    name: 'JUICE WORKS',
    sub: 'Freshly Blended Tropical Smoothies & Juices • Opposite Pull&Bear (FK3B)',
    floor: 2,
    x: 68.2,
    z: -12.6,
    color: '#15803d',
    accent: '#facc15',
    kind: 'cafe'
  },
  {
    id: 'k-tlj-1f',
    lot: 'FK3',
    name: 'TOUS les JOURS CAFÉ',
    sub: 'French-Asian Artisanal Bakery & Espresso Bar • Lot FK3 (1F Highstreet)',
    floor: 2,
    x: 92.5,
    z: -11.4,
    color: '#1f4e3d',
    accent: '#e6c98a',
    kind: 'bakery'
  },
  {
    id: 'k-although-1f',
    lot: 'FK5B',
    name: 'ALTHOUGH PATISSERIE',
    sub: 'Steel-and-Glass Greenhouse Café • 1F Highstreet Atrium',
    floor: 2,
    x: 74.5,
    z: -9.8,
    color: '#4b5563',
    accent: '#ec4899',
    kind: 'cafe'
  },

  // ===================== 2F HIGHSTREET CONCOURSE KIOSKS (floor: 3) =====================
  {
    id: 'k-chatime-2f',
    lot: 'SK7',
    name: 'CHATIME',
    sub: 'White & Purple Glowing Bubble Tea Counter w/ Brushed-Silver Frame • 2F Highstreet',
    floor: 3,
    x: 77.0,
    z: -11.4,
    color: '#5b21b6',
    accent: '#e9d5ff',
    kind: 'cafe'
  },
  {
    id: 'k-nateskin-2f',
    lot: 'SK9C',
    name: 'Nateskin.',
    sub: 'Cobalt-Blue Grooming & Personal Care Counter • Official Lot SK9C (2F Highstreet)',
    floor: 3,
    x: 92.5,
    z: -11.4,
    color: '#25368b',
    accent: '#93c5fd',
    kind: 'perfume'
  },
  {
    id: 'k-karafu-2f',
    lot: 'SK8',
    name: 'KARAFU',
    sub: 'Kedai Cenderamata Plushie & Gift Island w/ Illuminated Canopy • 2F Highstreet',
    floor: 3,
    x: 77.2,
    z: 11.4,
    color: '#ec4899',
    accent: '#fef08a',
    kind: 'toys'
  },
  {
    id: 'k-myeureka-2f',
    lot: 'SK8A',
    name: 'myEUREKA',
    sub: 'Black & Yellow Gourmet Popcorn Snack Bar • 2F Highstreet South',
    floor: 3,
    x: 92.5,
    z: 11.4,
    color: '#18181b',
    accent: '#facc15',
    kind: 'popcorn'
  }
];
