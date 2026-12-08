// ============================================================================
// FIDELITY DATA MODULE — zone-upper-ez-ur
// Scope: 3F New Wing & Sportszone, 4F-5F Entertainment Zone, UR Rooftop
// Verified against 2025 1 Utama Directory & Walkthrough Video Audit:
//   - Celebrity Fitness (S-216A / EZ216A) matte charcoal + purple
//   - 3F Oval XZQT (OV301 sole 3F Oval showroom; Calligaris/Natuzzi inside OV301)
//   - 4F Oval CELLINI (OV401 matte black + white serif, zero blue accent)
//   - 5F Oval stanzo (OV501 deep obsidian + luminous white lowercase)
//   - 4F-5F EZ401 Wangsa Bowl, EZ402 Toy Catcher, EZ403 GSC 1 Utama (13 halls),
//     EZ405 Steam Jet Car Spa, EZ501 Camp5, EZ502 Diva Karaoke (5F), EZ503 Cross Fire
//   - 4F Kiosks: EK3 Sarang Sajin, EK3A Pocketmart, EK5 Newsplus
//   - 4F Facility: EVCS457 EV Charging Station (4th Floor Oval)
//   - UR601 ASCARO Padel, UR602 Padang @1U, UR603 Baseball Cage @ 1 Utama, UR603A Secret Garden
// ============================================================================

export const storePatches = [
  // 3F Old Wing — TGV Cinemas 1 Utama (official 12-hall lineup)
  {
    match: { id: 'ez101-tgv-w' },
    patch: {
      subtitle: '12 Halls • Maybank IMAX with Laser • Indulge • Beanieplex • Junior • Luxe'
    }
  },
  {
    match: { id: 'ez101-tgv-ws' },
    patch: {
      name: 'TGV CINEMAS • BEANIEPLEX & INDULGE',
      subtitle: '12 Halls • Double-Height Mezzanine • Indulge • Beanieplex • Dolby Digital'
    }
  },

  // 3F Sportszone — Celebrity Fitness Upper Studios (2025 video 00:05:36: matte charcoal #18181b + purple #a855f7)
  {
    match: { id: 'ez216a-celeb-n' },
    patch: {
      name: 'CELEBRITY FITNESS',
      subtitle: 'Pusat Gimnasium (S-216A) • Saltar Trampoline • Dance Studio • Free Weights Over Lebuh BU',
      brandBg: '#18181b',
      brandFg: '#ffffff',
      accent: '#a855f7'
    }
  },
  {
    match: { id: 'ez216a-celeb-s' },
    patch: {
      name: 'CELEBRITY FITNESS • SPIN & YOGA',
      lot: 'EZ216A',
      subtitle: 'Peloton Cycling • Floating Yoga • Steam & Recovery Studios • S-216A',
      brandBg: '#18181b',
      brandFg: '#f5f3ff',
      accent: '#a855f7'
    }
  },

  // 3F Highstreet — The Ledge Art Gallery
  {
    match: { lot: '3F-LEDGE' },
    patch: {
      name: 'THE LEDGE ART GALLERY',
      subtitle: '3F Highstreet • Contemporary Malaysian Visual Arts & Exhibitions • Free Admission',
      brandBg: '#0f172a',
      brandFg: '#f8fafc',
      accent: '#d4af37'
    }
  },

  // 3F The Oval — XZQT (OV301 is the sole official 3F Oval showroom; distributes Calligaris & Natuzzi inside OV301)
  {
    match: { lot: 'OV301' },
    patch: {
      name: 'XZQT',
      subtitle: 'Where Design Matters... • Calligaris & Designer Leather Sofas • 3F The Oval',
      brandBg: '#141416',
      brandFg: '#ffffff',
      accent: '#dc2626'
    }
  },
  {
    match: { lot: 'OV302' },
    patch: {
      name: 'XZQT • CALLIGARIS GALLERY',
      lot: 'OV301',
      subtitle: 'Where Design Matters... • Calligaris Dining Tables & Chairs • 3F Oval North',
      brandBg: '#141416',
      brandFg: '#ffffff',
      accent: '#dc2626'
    }
  },
  {
    match: { lot: 'OV303' },
    patch: {
      name: 'XZQT • DESIGNER LIVING',
      lot: 'OV301',
      subtitle: 'Where Design Matters... • Italian Leather Sectionals & Living • 3F Oval South',
      brandBg: '#141416',
      brandFg: '#ffffff',
      accent: '#dc2626'
    }
  },

  // 4F The Oval — CELLINI (2025 video 00:41:39, 01:31:51: matte black transom, crisp white serif CELLINI, zero blue accent)
  {
    match: { lot: 'OV401' },
    patch: {
      name: 'CELLINI',
      subtitle: '4F The Oval • Contemporary Furniture & Motorized Leather Recliners • Below 5F stanzo',
      brandBg: '#121316',
      brandFg: '#ffffff',
      accent: '#e2e8f0'
    }
  },

  // 5F The Oval — STANZO (2025 video 00:41:39, 01:31:51: glowing white lowercase "stanzo" on obsidian)
  {
    match: { lot: 'OV501' },
    patch: {
      name: 'STANZO COLLECTION',
      subtitle: '5F The Oval • Avant-Garde German & Italian Luxury Interiors • Above 4F Cellini',
      brandBg: '#0f1117',
      brandFg: '#ffffff',
      accent: '#e2e8f0'
    }
  },

  // 4F Entertainment Zone — GSC 1 Utama (Sept 2025 reopening: 13 upgraded halls, 1,595 seats)
  {
    match: { lot: 'EZ403' },
    patch: {
      name: 'GSC 1 UTAMA',
      subtitle: '13 Upgraded Halls (1,595 Seats) • Hong Leong Bank BIG Hall • ScreenX • 4DX • Dolby Atmos',
      brandBg: '#c5a87e',
      brandFg: '#141414',
      accent: '#facc15'
    }
  },
  {
    match: { lot: 'EZ403-PREST' },
    patch: {
      name: 'GSC 1 UTAMA • PRESTIGE & PLAYPARK',
      subtitle: 'Hong Leong Bank Prestige Hall • GSC PlayPark • VIP Recliner Dining Suites',
      brandBg: '#c5a87e',
      brandFg: '#141414',
      accent: '#f59e0b'
    }
  },

  // 4F Entertainment Zone — Wangsa Bowl & Toy Catcher
  {
    match: { lot: 'EZ401' },
    patch: {
      name: 'WANGSA BOWL',
      subtitle: '4F Entertainment Zone • 36-Lane Ten-Pin Bowling • Cosmic Glow Lanes & Pro Shop',
      brandBg: '#0f1f4b',
      brandFg: '#fef08a',
      accent: '#38bdf8'
    }
  },
  {
    match: { lot: 'EZ402' },
    patch: {
      name: 'TOY CATCHER',
      subtitle: '4F Entertainment Zone • 100+ Plushie Claw Machines • Gachapon Wall & Prize Counter',
      brandBg: '#831843',
      brandFg: '#fbcfe8',
      accent: '#f472b6'
    }
  },

  // 5F Entertainment Zone — Camp5, Diva Karaoke (5F only), Cross Fire
  {
    match: { lot: 'EZ501' },
    patch: {
      name: 'CAMP5',
      subtitle: '5F Entertainment Zone • 24m Panoramic Glass Lead Wall • Bouldering • Eat Well Café',
      brandBg: '#1c1917',
      brandFg: '#fed7aa',
      accent: '#f97316'
    }
  },
  {
    match: { lot: 'EZ502' },
    patch: {
      name: 'DIVA KARAOKE',
      subtitle: '5F Entertainment Zone • VIP Themed KTV Suites • Concert Sound & Lounge Dining',
      brandBg: '#2e1065',
      brandFg: '#f5d0fe',
      accent: '#e879f9'
    }
  },
  {
    match: { lot: 'EZ503' },
    patch: {
      name: 'CROSS FIRE',
      subtitle: '5F Entertainment Zone • maimai DX • Sound Voltex • Taiko • Arcade & Racing',
      brandBg: '#09090b',
      brandFg: '#67e8f9',
      accent: '#22d3ee'
    }
  },

  // UR Upper Roof — Official Directory Names & Venue Capacities
  {
    match: { id: 'ur601-ascaro-padel' },
    patch: {
      name: 'ASCARO PADEL & SOCIAL CLUB',
      subtitle: '4 Covered Padel Courts + Outdoor Gym • Sunset Lounge & KLCC Views • UR601',
      brandBg: '#0f172a',
      brandFg: '#f8fafc',
      accent: '#38bdf8'
    }
  },
  {
    match: { id: 'ur602-padang-futsal' },
    patch: {
      name: 'PADANG @1U',
      subtitle: '5 Rooftop Futsal Courts • FIFA Synthetic Turf & Floodlit Sports Cage • UR602',
      brandBg: '#15803d',
      brandFg: '#ffffff',
      accent: '#4ade80'
    }
  },
  {
    match: { id: 'ur603-baseball-cage' },
    patch: {
      name: 'BASEBALL CAGE @ 1 UTAMA',
      subtitle: 'Automated Rooftop Baseball & Softball Batting Cages • Pitch Speed Radar • UR603',
      brandBg: '#1e293b',
      brandFg: '#fde68a',
      accent: '#f59e0b'
    }
  },
  {
    match: { id: 'ur603a-secret-garden' },
    patch: {
      name: 'THE SECRET GARDEN',
      subtitle: 'Southeast Asia’s Largest Rooftop Botanical Garden • 500+ Exotic Flora & Glasshouse • UR603A',
      brandBg: '#065f46',
      brandFg: '#ecfdf5',
      accent: '#34d399'
    }
  }
];

export const extraStores = [
  // Official 4F Entertainment Zone tenant: Steam Jet Car Spa (EZ405)
  {
    id: 'ez405-steam-jet-car-spa',
    name: 'STEAM JET CAR SPA',
    subtitle: '4F Entertainment Zone • Eco Steam Car Wash • Polishing, Waxing & Interior Detailing',
    lot: 'EZ405',
    floor: 5,
    wing: 'Entertainment Zone',
    x: 118.0,
    z: 22.0,
    width: 10.0,
    side: 'S',
    brandBg: '#0c4a6e',
    brandFg: '#f0f9ff',
    accent: '#38bdf8',
    style: 'service',
    directoryOnly: true,
    teleport: { x: 112.0, z: 14.0, yaw: 0 }
  },
  // Official 4F Oval EV Charging Station (EVCS457) — directory-only entry pointing to the 4F Oval East EV supercharger bay
  // (kept out of extraFacilities so mallArchitecture never spawns a carpark-lobby portal box in front of EZ502 Diva Karaoke)
  {
    id: 'fac-evcs457',
    name: 'EV CHARGING STATION (4F OVAL)',
    subtitle: '1 Utama 4th Floor EV Charging Bays • 180kW AC & DC Fast Chargers • Lot EVCS457',
    lot: 'EVCS457',
    floor: 5,
    wing: 'The Oval',
    x: 164.0,
    z: -18.3,
    width: 8.0,
    side: 'E',
    brandBg: '#064e3b',
    brandFg: '#ecfdf5',
    accent: '#10b981',
    style: 'service',
    directoryOnly: true,
    teleport: { x: 158.0, z: -14.0, yaw: -1.2 }
  }
];

export const kioskPatches = [
  {
    match: { id: 'k-newsplus' },
    patch: {
      sub: 'Newspapers • Magazines • Hot Coffee • Cold Drinks & Cinema Snacks • EK5',
      color: '#1c1917',
      accent: '#facc15'
    }
  }
];

// Official 4F Entertainment Zone kiosks (positioned on solid concourse clear of voids, escalators & store thresholds)
export const extraKiosks = [
  {
    id: 'k-sarang-sajin',
    lot: 'EK3',
    name: 'SARANG SAJIN 사랑사진',
    sub: 'Foto Cinta • Pink Korean Self-Photo Booth • Near GSC & Wangsa Bowl',
    floor: 5,
    x: 66.0,
    z: 11.5,
    color: '#ec4899',
    accent: '#fce7f3',
    kind: 'photobooth'
  },
  {
    id: 'k-pocketmart',
    lot: 'EK3A',
    name: 'POCKETMART',
    sub: '24/7 Smart Vending Machine • Snacks & Cold Beverages • 4F EZ',
    floor: 5,
    x: 74.0,
    z: 11.5,
    color: '#0f172a',
    accent: '#38bdf8',
    kind: 'tech'
  }
];

// EVCS457 is registered as a directoryOnly entry in extraStores above (pointing to the modeled 4F Oval East EV bays)
// so mallArchitecture never spawns a 3D carpark-lobby vestibule in front of EZ502 Diva Karaoke.
export const extraFacilities = [];
