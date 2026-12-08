// Stage 3 Fidelity Data Registry: 1 Utama E (LG – 3F)
// Photo-matched against 2025 1 Utama walkthrough videos & official 1utama.com.my directory.

export const storePatches = [
  // LG 1UE E-Street verified tenant replacement
  {
    match: { lot: 'LG610-LG611', floor: 0 },
    patch: {
      name: 'FENG WANG FU HOTPOT 凤望府',
      subtitle: 'Authentic Chengdu Old-Style Sichuan Hotpot • E-Street',
      brandBg: '#7f1d1d',
      brandFg: '#fde68a',
      accent: '#dc2626',
      style: 'dining'
    }
  },

  // GF 1UE verified storefront palette & official directory metadata corrections
  {
    match: { lot: 'G621-G622', floor: 1 },
    patch: {
      name: 'DUA NASI KARI MALATANG (YGF 楊國福)',
      brandBg: '#f4f4f5',
      brandFg: '#18181b',
      accent: '#facc15',
      subtitle: 'Malatang & Nasi Kari • Yangguofu Signature Bone Broth • Yellow Column Wrap'
    }
  },
  {
    match: { lot: 'G619-G620', floor: 1 },
    patch: {
      brandBg: '#5c221d',
      brandFg: '#ffffff',
      accent: '#a49e46',
      subtitle: 'Ipoh Chicken Horfun • Hainanese Chicken Rice • Ipoh Curry Mee'
    }
  },
  {
    match: { lot: 'G623-G625', floor: 1 },
    patch: {
      name: 'PASAR EATAI',
      brandBg: '#3f2218',
      brandFg: '#fef3c7',
      accent: '#ea580c',
      subtitle: 'Halal Chinese Muslim Restaurant • Lanzhou Beef Noodles, Xinjiang Kebabs & Rotating Hotpot'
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
    match: { lot: 'G616', floor: 1 },
    patch: {
      brandBg: '#4c1d95',
      brandFg: '#fef08a',
      accent: '#eab308',
      subtitle: 'Muslim-Friendly Wellness Massage & Reflexology Spa'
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
    match: { lot: 'G610-G613', floor: 1 },
    patch: {
      brandBg: '#b91c1c',
      brandFg: '#ffffff',
      accent: '#facc15',
      subtitle: 'Kids Electric Supercars • Crimson Portal & Rainbow LED Header'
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

  // 1F 1UE District K verified official tenant & brand corrections
  {
    match: { lot: 'F619', floor: 2 },
    patch: {
      name: 'LITTLE PALETTE',
      subtitle: 'Korea’s 1st Drawing Kids’ Café in Malaysia • Art Play & Creative Workshop • 1UE 1F',
      brandBg: '#f8fafc',
      brandFg: '#18181b',
      accent: '#3b82f6'
    }
  },
  {
    match: { lot: 'F617A', floor: 2 },
    patch: {
      lot: 'F616-F617',
      name: 'TALENT CAFE',
      subtitle: 'KICG Models & Talent Casting Management Café • Adjacent to Yamaha Music',
      brandBg: '#1e1b26',
      brandFg: '#fef3c7',
      accent: '#f59e0b',
      style: 'cafe'
    }
  },
  {
    match: { lot: 'F614', floor: 2 },
    patch: {
      name: 'VRFunn',
      brandBg: '#facc15',
      brandFg: '#1e1b4b',
      accent: '#84cc16',
      subtitle: 'VR Escape Room & Neon Multiplayer Shooting Bays • vrfunn.my'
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

  // 2F 1UE & East/South Promenade official lot & tenant corrections
  {
    match: { lot: 'S620A', floor: 3 },
    patch: {
      lot: 'S223',
      subtitle: 'Factory Outlet Store Essentials • Official 2F Promenade Lot S223'
    }
  },
  {
    match: { lot: 'S620B', floor: 3 },
    patch: {
      lot: 'S223A-S225',
      subtitle: 'Baby & Kids Apparel Flagship • Official 2F Promenade Lot S223A-S225',
      brandBg: '#fefce8',
      brandFg: '#1e293b',
      accent: '#facc15'
    }
  },
  {
    match: { lot: 'S621A', floor: 3 },
    patch: {
      lot: 'S226',
      subtitle: 'Award-Winning Hair Styling & Colour Salon • Official 2F Promenade Lot S226'
    }
  },
  {
    match: { lot: 'S621B', floor: 3 },
    patch: {
      lot: 'SF1UEPK',
      name: 'PLAYTIME KIDS INCLUSIVE PLAYGROUND',
      subtitle: 'Inclusive Sensory & Active Kids Playground • 2F 1UE (SF1UEPK)',
      brandBg: '#065f46',
      brandFg: '#fef08a',
      accent: '#34d399'
    }
  },
  {
    match: { lot: 'S622', floor: 3 },
    patch: {
      lot: 'SK111',
      name: 'KIDDO CONCEPT',
      subtitle: 'Educational STEM Toys & Kids Ride-Ons • Official 2F Lot SK111'
    }
  },

  // 3F 1UE official T601 Next Gen & Skywalker/PJPAC lot alignment (keeps T602 intact for pov-10-hero.js)
  {
    match: { lot: 'T601', floor: 4, name: 'SKYWALKER ROOFTOP PARK' },
    patch: {
      lot: '3F-SKYWALKER',
      subtitle: 'Cantilevered Glass Sky Deck Overlooking Saranghae Bridge • 3F 1UE'
    }
  },
  {
    match: { id: 't601b-nextgen', floor: 4 },
    patch: {
      lot: 'T601',
      name: 'NEXT GEN [FAMILY EDUTAINMENT PARK] (3F)',
      subtitle: 'Official T601 Upper Mezzanine • VR Arena, Ninja & Family Party Suites'
    }
  },
  {
    match: { lot: 'T604', floor: 4 },
    patch: {
      lot: '3F-PJPAC',
      subtitle: 'PJPAC Stage 1 Upper Circle & Performing Arts Exhibition Hall'
    }
  }
];

export const extraStores = [
  // LG 1UE (E-Street) missing official dining tenants (directoryOnly: true -> zero wall overlap)
  {
    id: 'lg607-since1939',
    lot: 'LG607',
    name: 'SINCE 1939',
    subtitle: 'Heritage Nanyang Coffee, Toast & Traditional Kopitiam Classics • E-Street',
    floor: 0,
    wing: '1 Utama E',
    x: -146.2,
    z: -20.2,
    width: 6.0,
    side: 'N',
    brandBg: '#3b2416',
    brandFg: '#fef3c7',
    accent: '#d97706',
    style: 'kopitiam',
    directoryOnly: true,
    teleport: { x: -146.2, z: -15.5, yaw: Math.PI }
  },
  {
    id: 'lg609-chinswee',
    lot: 'LG609',
    name: 'CHIN SWEE VEGECITING',
    subtitle: 'Wholesome Chinese Vegetarian Cuisine & Herbal Soups • E-Street',
    floor: 0,
    wing: '1 Utama E',
    x: -135.8,
    z: -20.2,
    width: 6.0,
    side: 'N',
    brandBg: '#14532d',
    brandFg: '#ecfdf5',
    accent: '#4ade80',
    style: 'dining',
    directoryOnly: true,
    teleport: { x: -135.8, z: -15.5, yaw: Math.PI }
  },
  {
    id: 'lg612-kampungdining',
    lot: 'LG612',
    name: 'KAMPUNG DINING SIGNATURE',
    subtitle: 'Authentic Malaysian Kampung Heritage Dishes & Lauk-Pauk • E-Street',
    floor: 0,
    wing: '1 Utama E',
    x: -165.4,
    z: 20.2,
    width: 6.0,
    side: 'S',
    brandBg: '#451a03',
    brandFg: '#fef3c7',
    accent: '#eab308',
    style: 'dining',
    directoryOnly: true,
    teleport: { x: -165.4, z: 15.5, yaw: 0 }
  },
  {
    id: 'lg618-wonjobuanjib',
    lot: 'LG618-LG619-LG620',
    name: 'WONJO BUANJIB 원조부안집',
    subtitle: 'Signature Korean Aged Pork BBQ & Charcoal Grill • E-Street',
    floor: 0,
    wing: '1 Utama E',
    x: -136.4,
    z: 20.2,
    width: 9.0,
    side: 'S',
    brandBg: '#1c1917',
    brandFg: '#fef08a',
    accent: '#ef4444',
    style: 'korean',
    directoryOnly: true,
    teleport: { x: -136.4, z: 15.5, yaw: 0 }
  },

  // GF 1UE missing official inline stores & smart-locker / vending units
  {
    id: 'g628-kaki5',
    lot: 'G628',
    name: 'KAKI 5',
    subtitle: 'Malaysian Grab-and-Go Nasi Lemak, Kuih & Kopi • MRT Pintu B Link',
    floor: 1,
    wing: '1 Utama E',
    x: -178.4,
    z: 16.5,
    width: 4.8,
    side: 'W',
    brandBg: '#065f46',
    brandFg: '#fef08a',
    accent: '#facc15',
    style: 'kopitiam',
    directoryOnly: true,
    teleport: { x: -173.5, z: 16.5, yaw: Math.PI / 2 }
  },
  {
    id: 'g615-inki-optical',
    lot: 'G615',
    name: 'INKI OPTICAL',
    subtitle: 'Korean Minimalist Eyewear, Prescription Lenses & Blue-Light Frames • GF 1UE',
    floor: 1,
    wing: '1 Utama E',
    x: -151.0,
    z: -20.2,
    width: 4.5,
    side: 'N',
    brandBg: '#f8fafc',
    brandFg: '#18181b',
    accent: '#0f172a',
    style: 'fashion',
    directoryOnly: true,
    teleport: { x: -151.0, z: -15.5, yaw: Math.PI }
  },
  {
    id: 'loc1g1ue-drlocker',
    lot: 'LOC1G1UE',
    name: 'DR LOCKER',
    subtitle: '24/7 Smart Parcel & Luggage Storage Lockers • GF 1UE',
    floor: 1,
    wing: '1 Utama E',
    x: -131.8,
    z: -18.2,
    width: 2.2,
    side: 'E',
    brandBg: '#1e3a8a',
    brandFg: '#ffffff',
    accent: '#38bdf8',
    style: 'tech',
    directoryOnly: true,
    teleport: { x: -135.2, z: -17.5, yaw: -Math.PI / 2 }
  },
  {
    id: 'gv3-pocketmart',
    lot: 'GV3',
    name: 'POCKETMART VENDING MACHINE',
    subtitle: 'Automated Snacks, Cold Drinks & Daily Essentials Vending • GF 1UE',
    floor: 1,
    wing: '1 Utama E',
    x: -167.4,
    z: -18.2,
    width: 2.0,
    side: 'N',
    brandBg: '#dc2626',
    brandFg: '#ffffff',
    accent: '#fde047',
    style: 'tech',
    directoryOnly: true,
    teleport: { x: -167.4, z: -14.8, yaw: Math.PI }
  },

  // 1F 1UE District K missing official studio tenant
  {
    id: 'f623-the1ncubator',
    lot: 'F623-F623A',
    name: 'THE 1NCUBATOR',
    subtitle: '3 Rehearsal & Workshop Studios + Professional Recording Studio • District K',
    floor: 2,
    wing: '1 Utama E',
    x: -135.2,
    z: 20.2,
    width: 7.2,
    side: 'S',
    brandBg: '#18181b',
    brandFg: '#f8fafc',
    accent: '#a855f7',
    style: 'gallery',
    directoryOnly: true,
    teleport: { x: -135.2, z: 16.0, yaw: 0 }
  },

  // Official 1UE Valet Parking (ONEVP2) & 5 Official Drinking Water Fountains (directoryOnly: true -> 3D built in world/fidelity/zone-1ue.js)
  {
    id: 'onevp2-valet-1ue',
    lot: 'ONEVP2',
    name: '1 UTAMA VALET PARKING (1UE)',
    subtitle: 'Official 1 Utama E Valet Drop-Off & Jockey Counter • LG E-Street Alfresco',
    floor: 0,
    wing: '1 Utama E',
    x: -133.5,
    z: -16.8,
    width: 4.0,
    side: 'E',
    brandBg: '#1c1917',
    brandFg: '#fde68a',
    accent: '#d4af37',
    style: 'transit',
    directoryOnly: true,
    teleport: { x: -136.5, z: -16.8, yaw: -Math.PI / 2 }
  },
  {
    id: 'wf-lg616wf',
    lot: 'LG616WF',
    name: 'DRINKING WATER FOUNTAIN (LG 1UE)',
    subtitle: 'Filtered Drinking Water & Bottle Refill Station • Beside LG616 E-Street',
    floor: 0,
    wing: '1 Utama E',
    x: -140.2,
    z: 18.8,
    width: 1.4,
    side: 'S',
    brandBg: '#0284c7',
    brandFg: '#ffffff',
    accent: '#38bdf8',
    style: 'transit',
    directoryOnly: true,
    teleport: { x: -140.2, z: 15.8, yaw: 0 }
  },
  {
    id: 'wf-g615wf',
    lot: 'G615WF',
    name: 'DRINKING WATER FOUNTAIN (GF 1UE)',
    subtitle: 'Filtered Drinking Water & Bottle Refill Station • Beside G615 Inki Optical',
    floor: 1,
    wing: '1 Utama E',
    x: -151.4,
    z: -18.8,
    width: 1.4,
    side: 'N',
    brandBg: '#0284c7',
    brandFg: '#ffffff',
    accent: '#38bdf8',
    style: 'transit',
    directoryOnly: true,
    teleport: { x: -151.4, z: -15.8, yaw: Math.PI }
  },
  {
    id: 'wf-f618wf',
    lot: 'F618WF',
    name: 'DRINKING WATER FOUNTAIN (1F 1UE)',
    subtitle: 'Filtered Drinking Water & Bottle Refill Station • Beside F618 Yamaha Music',
    floor: 2,
    wing: '1 Utama E',
    x: -164.2,
    z: 18.8,
    width: 1.4,
    side: 'S',
    brandBg: '#0284c7',
    brandFg: '#ffffff',
    accent: '#38bdf8',
    style: 'transit',
    directoryOnly: true,
    teleport: { x: -164.2, z: 15.8, yaw: 0 }
  },
  {
    id: 'wf-s611wf',
    lot: 'S611WF',
    name: 'DRINKING WATER FOUNTAIN (2F 1UE)',
    subtitle: 'Filtered Drinking Water & Bottle Refill Station • Beside S611 PJPAC',
    floor: 3,
    wing: '1 Utama E',
    x: -174.5,
    z: 18.8,
    width: 1.4,
    side: 'S',
    brandBg: '#0284c7',
    brandFg: '#ffffff',
    accent: '#38bdf8',
    style: 'transit',
    directoryOnly: true,
    teleport: { x: -174.5, z: 15.8, yaw: 0 }
  },
  {
    id: 'wf-t601wf',
    lot: 'T601WF',
    name: 'DRINKING WATER FOUNTAIN (3F 1UE)',
    subtitle: 'Filtered Drinking Water & Bottle Refill Station • Beside T601 Next Gen 3F',
    floor: 4,
    wing: '1 Utama E',
    x: -155.0,
    z: -18.8,
    width: 1.4,
    side: 'N',
    brandBg: '#0284c7',
    brandFg: '#ffffff',
    accent: '#38bdf8',
    style: 'transit',
    directoryOnly: true,
    teleport: { x: -155.0, z: -15.8, yaw: Math.PI }
  }
];

export const kioskPatches = [
  {
    match: { id: 'k-popmart-robo' },
    patch: {
      lot: 'GV1',
      name: 'POP MART VENDING MACHINE',
      sub: 'Yellow Blind-Box Robo Vending • Undulating Rainbow Ribbon Wall • GV1'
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
    id: 'k-wk-gadget',
    lot: 'GK602',
    name: 'WK GADGET',
    sub: 'Mobile Accessories, Fast Chargers & Smart Audio • GF 1UE',
    floor: 1,
    x: -152.5,
    z: -11.2,
    color: '#0f172a',
    accent: '#38bdf8',
    kind: 'tech'
  },
  {
    id: 'k-dobi-valet',
    lot: 'GK603',
    name: 'DOBI VALET',
    sub: 'Express Laundry, Dry Cleaning & Sneaker Care Drop-Off • GF 1UE',
    floor: 1,
    x: -142.5,
    z: -11.5,
    color: '#0284c7',
    accent: '#fef08a',
    kind: 'tech'
  },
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
    lot: 'FK112',
    name: 'BOX HUNT',
    sub: 'Blind-Box & Collectibles Island • Adjacent to Memori FK113',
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
    name: 'JOM CHA BY FARM FRESH',
    sub: 'Farm Fresh Milk Tea, Soft Serve & Dairy Bar • FK109',
    floor: 2,
    x: -133.4,
    z: 8.2,
    color: '#f8fafc',
    accent: '#b94a3e',
    kind: 'cafe'
  }
];
