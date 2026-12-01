// ============================================================================
// FIDELITY DATA MODULE — zone-upper-ez-ur
// Scope: 3F New Wing & Sportszone, 4F-5F Entertainment Zone, UR Rooftop
// Verified against 2025 1 Utama Walkthrough Audit (Celebrity Fitness charcoal+purple,
// Oval 3F XZQT / 4F Cellini / 5F Stanzo, EZ401-503, UR601-603A)
// ============================================================================

export const storePatches = [
  // 3F Sportszone — Celebrity Fitness Upper Studios (2025 video 00:05:36: matte charcoal #18181b + glowing purple #a855f7 & white logo!)
  {
    match: { id: 'ez216a-celeb-n' },
    patch: {
      subtitle: 'Tribe Leaders • Saltar Trampoline • Dance Studio • Free Weights Over Lebuh BU',
      brandBg: '#18181b',
      brandFg: '#ffffff',
      accent: '#a855f7'
    }
  },
  {
    match: { id: 'ez216a-celeb-s' },
    patch: {
      subtitle: 'Peloton Cycling • Floating Yoga • Steam & Recovery Studios',
      brandBg: '#18181b',
      brandFg: '#f5f3ff',
      accent: '#a855f7'
    }
  },

  // 3F The Oval — XZQT (2025 video 00:40:51, 01:31:51: matte black glass gallery, white "XZQT Where Design Matters...", red SALE banners)
  {
    match: { lot: 'OV301' },
    patch: {
      subtitle: 'Where Design Matters... • Italian Leather Sofas & Marble Dining Galleries',
      brandBg: '#141416',
      brandFg: '#ffffff',
      accent: '#dc2626'
    }
  },
  {
    match: { lot: 'OV301-N' },
    patch: {
      subtitle: 'Where Design Matters... • Calligaris • Natuzzi • Red Tag Sale',
      brandBg: '#141416',
      brandFg: '#ffffff',
      accent: '#dc2626'
    }
  },

  // 4F The Oval — CELLINI (2025 video 00:41:39, 01:31:51: matte black signboard, crisp white serif CELLINI)
  {
    match: { lot: 'OV401' },
    patch: {
      subtitle: '4F Oval Gallery • Stacked Beneath 5F Stanzo • Motorized Leather Recliners',
      brandBg: '#121316',
      brandFg: '#f8fafc',
      accent: '#38bdf8'
    }
  },

  // 5F The Oval — STANZO (2025 video 00:41:39, 01:31:51: glowing white spaced lowercase "stanzo" on dark obsidian)
  {
    match: { lot: 'OV501' },
    patch: {
      subtitle: '5F Oval • Avant-Garde German & Italian Luxury Interiors • Above 4F Cellini',
      brandBg: '#0f1117',
      brandFg: '#ffffff',
      accent: '#e2e8f0'
    }
  }
];

export const kioskPatches = [
  {
    match: { id: 'k-newsplus' },
    patch: {
      sub: 'Cinema Snacks • Caramel Popcorn • Cold Beverages • EZ403 Foyer',
      color: '#1c1917',
      accent: '#facc15'
    }
  }
];

export const extraKiosks = [
  {
    id: 'k-gsc-epop',
    lot: 'EZ403-K',
    name: 'GSC e-TICKETING • PLAY PARK',
    sub: 'Express E-Ticket Kiosk • BIG 4K • 4DX • ScreenX 270°',
    floor: 5,
    x: 38.5,
    z: -15.2,
    color: '#1c1917',
    accent: '#facc15',
    kind: 'popcorn'
  }
];
