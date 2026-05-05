// Riding gloves catalogue — full glove range from the four apparel brands SB
// stocks (Rynox, Viaterra, Cramster, Raida). Sourced via brand-site crawl;
// each entry maps to one base model with one representative variant image
// (color choices confirmed at inquiry).
//
// Sits in src/data/ alongside bike-essentials.ts and tour-kit.ts. Same TS-
// list pattern, same WhatsApp inquiry flow on click. Powers the /gloves
// catalog page and the Riding Apparel teaser on the homepage.

export interface Glove {
  slug: string;
  name: string;
  brand: string;
  use: 'sport' | 'touring' | 'urban' | 'offroad' | 'winter' | 'short';
  price: number;          // INR (whole rupees)
  mrp?: number;
  image: string;
  blurb: string;
}

export const GLOVES: Glove[] = [
  // ─── Rynox (8 models) ───
  {
    slug: 'rynox-tornado-pro-4',
    name: 'Rynox Tornado Pro 4 — Carbon Edition',
    brand: 'Rynox', use: 'sport', price: 5499, mrp: 5999,
    image: '/products/gloves/rynox-tornado-pro-4.jpg',
    blurb: 'Carbon knuckle, full gauntlet. Track-spec armour for the road.',
  },
  {
    slug: 'rynox-advento-pro',
    name: 'Rynox Advento Pro Gloves',
    brand: 'Rynox', use: 'touring', price: 4499, mrp: 4999,
    image: '/products/gloves/rynox-advento-pro.jpg',
    blurb: 'Full leather + perforated panels. The everyday touring glove.',
  },
  {
    slug: 'rynox-helium-gt-2',
    name: 'Rynox Helium GT 2 Gloves',
    brand: 'Rynox', use: 'sport', price: 3999, mrp: 4499,
    image: '/products/gloves/rynox-helium-gt-2.jpg',
    blurb: 'Vented leather, soft knuckle. Hot-weather sport-touring.',
  },
  {
    slug: 'rynox-helium-gt',
    name: 'Rynox Helium GT Gloves',
    brand: 'Rynox', use: 'sport', price: 3199, mrp: 3499,
    image: '/products/gloves/rynox-helium-gt.jpg',
    blurb: 'Predecessor to the GT 2 — short cuff, pre-curved fit.',
  },
  {
    slug: 'rynox-air-gt',
    name: 'Rynox Air GT Gloves',
    brand: 'Rynox', use: 'touring', price: 2999, mrp: 3299,
    image: '/products/gloves/rynox-air-gt.png',
    blurb: 'Mesh + leather hybrid. Indian-summer-friendly.',
  },
  {
    slug: 'rynox-urban-pro-2',
    name: 'Rynox Urban Pro 2 Gloves',
    brand: 'Rynox', use: 'urban', price: 2599, mrp: 2899,
    image: '/products/gloves/rynox-urban-pro-2.jpg',
    blurb: 'City commute glove. Touchscreen tip, Velcro cuff.',
  },
  {
    slug: 'rynox-gravel-dualsport',
    name: 'Rynox Gravel Dualsport Gloves',
    brand: 'Rynox', use: 'offroad', price: 2299, mrp: 2499,
    image: '/products/gloves/rynox-gravel-dualsport.png',
    blurb: 'Light, vented, full-finger — trail rides + dual-sport ADV.',
  },
  {
    slug: 'rynox-dry-ice',
    name: 'Rynox Dry Ice Insulated Waterproof Gloves',
    brand: 'Rynox', use: 'winter', price: 4199, mrp: 4699,
    image: '/products/gloves/rynox-dry-ice.jpg',
    blurb: 'Sealed waterproof + insulated. For sub-10°C and rain.',
  },

  // ─── Viaterra (13 models) ───
  {
    slug: 'viaterra-grid-mk3',
    name: 'Viaterra Grid MK3 Full Gauntlet',
    brand: 'Viaterra', use: 'sport', price: 4799, mrp: 5199,
    image: '/products/gloves/viaterra-grid-mk3.webp',
    blurb: 'CE Level-1, carbon knuckle, full gauntlet. Latest of the Grid line.',
  },
  {
    slug: 'viaterra-grid',
    name: 'Viaterra Grid Full Gauntlet',
    brand: 'Viaterra', use: 'sport', price: 3799, mrp: 4099,
    image: '/products/gloves/viaterra-grid.webp',
    blurb: 'Original Grid. Goatskin shell, hard knuckle. Sport-touring staple.',
  },
  {
    slug: 'viaterra-holeshot-pro',
    name: 'Viaterra Holeshot Pro Semi-Gauntlet',
    brand: 'Viaterra', use: 'sport', price: 4399, mrp: 4799,
    image: '/products/riding-gear/viaterra-holeshot-pro.webp',
    blurb: 'Hybrid semi-gauntlet — airflow + protection in one.',
  },
  {
    slug: 'viaterra-holeshot',
    name: 'Viaterra Holeshot Short Cuff',
    brand: 'Viaterra', use: 'short', price: 3499, mrp: 3799,
    image: '/products/gloves/viaterra-holeshot.webp',
    blurb: 'Short-cuff version of the Pro. Daily street rides.',
  },
  {
    slug: 'viaterra-kruger',
    name: 'Viaterra Kruger Touring Gloves',
    brand: 'Viaterra', use: 'touring', price: 4199, mrp: 4499,
    image: '/products/gloves/viaterra-kruger.webp',
    blurb: 'Built for long highway days. Padded palm, weatherproof.',
  },
  {
    slug: 'viaterra-tundra-v3',
    name: 'Viaterra Tundra v3 Waterproof Winter',
    brand: 'Viaterra', use: 'winter', price: 4499, mrp: 4899,
    image: '/products/gloves/viaterra-tundra-v3.jpg',
    blurb: 'Sealed against rain, insulated for cold. Ladakh-grade.',
  },
  {
    slug: 'viaterra-roost-v2',
    name: 'Viaterra Roost v2 Offroad',
    brand: 'Viaterra', use: 'offroad', price: 2499, mrp: 2799,
    image: '/products/gloves/viaterra-roost-v2.webp',
    blurb: 'Updated Roost. Lightweight, single-layer palm, knuckle bumper.',
  },
  {
    slug: 'viaterra-roost',
    name: 'Viaterra Roost Offroad',
    brand: 'Viaterra', use: 'offroad', price: 1899, mrp: 2099,
    image: '/products/gloves/viaterra-roost.webp',
    blurb: 'Original Roost — entry trail-riding glove.',
  },
  {
    slug: 'viaterra-shifter',
    name: 'Viaterra Shifter Short Leather',
    brand: 'Viaterra', use: 'short', price: 2799, mrp: 3099,
    image: '/products/gloves/viaterra-shifter.webp',
    blurb: 'All-leather, short cuff. Cafe-racer friendly.',
  },
  {
    slug: 'viaterra-fuel',
    name: 'Viaterra Fuel Retro Classic',
    brand: 'Viaterra', use: 'urban', price: 2399, mrp: 2699,
    image: '/products/gloves/viaterra-fuel.webp',
    blurb: 'Vintage-look leather. For Royal Enfield, Triumph riders.',
  },
  {
    slug: 'viaterra-miller-urban',
    name: 'Viaterra Miller Urban Riding',
    brand: 'Viaterra', use: 'urban', price: 1999, mrp: 2299,
    image: '/products/gloves/viaterra-miller.webp',
    blurb: 'Daily commute glove. Touchscreen tip, breathable mesh.',
  },
  {
    slug: 'viaterra-fender-men',
    name: 'Viaterra Fender Daily Use (Men)',
    brand: 'Viaterra', use: 'urban', price: 1499, mrp: 1799,
    image: '/products/gloves/viaterra-fender-men.jpg',
    blurb: 'Entry-level commute. Soft knuckle, basic protection.',
  },
  {
    slug: 'viaterra-fender-women',
    name: 'Viaterra Fender Daily Use (Women)',
    brand: 'Viaterra', use: 'urban', price: 1499, mrp: 1799,
    image: '/products/gloves/viaterra-fender-women.webp',
    blurb: 'Same Fender, women\'s sizing. Entry commute glove.',
  },

  // ─── Cramster (5 models) ───
  {
    slug: 'cramster-k2k',
    name: 'Cramster K2K Touring Gloves',
    brand: 'Cramster', use: 'touring', price: 2799, mrp: 3099,
    image: '/products/gloves/cramster-k2k.jpg',
    blurb: 'Cramster\'s long-distance staple. Knuckle armour, all-weather.',
  },
  {
    slug: 'cramster-flux-wp',
    name: 'Cramster Flux WP Waterproof',
    brand: 'Cramster', use: 'winter', price: 2499, mrp: 2799,
    image: '/products/gloves/cramster-flux-wp.jpg',
    blurb: 'Sealed seams, insulated. Rain + cold-weather glove.',
  },
  {
    slug: 'cramster-flux-sp',
    name: 'Cramster Flux SP Gloves',
    brand: 'Cramster', use: 'sport', price: 1999, mrp: 2299,
    image: '/products/gloves/cramster-flux-sp.jpg',
    blurb: 'Sport-touring glove. Soft knuckle, leather palm.',
  },
  {
    slug: 'cramster-breezer-sp',
    name: 'Cramster Breezer SP Gloves',
    brand: 'Cramster', use: 'sport', price: 1799, mrp: 1999,
    image: '/products/gloves/cramster-breezer-sp.jpg',
    blurb: 'Mesh-heavy Breezer with sport-spec hard knuckle.',
  },
  {
    slug: 'cramster-breezer',
    name: 'Cramster Breezer Gloves',
    brand: 'Cramster', use: 'urban', price: 1399, mrp: 1599,
    image: '/products/gloves/cramster-breezer.jpg',
    blurb: 'Maximum airflow. The original Indian-summer glove.',
  },

  // ─── Raida (12 models) ───
  {
    slug: 'raida-aeroprix-carbon',
    name: 'Raida AeroPrix Carbon Edition',
    brand: 'Raida', use: 'sport', price: 4499, mrp: 4999,
    image: '/products/gloves/raida-aeroprix-carbon.png',
    blurb: 'Carbon knuckle, race-spec. Track + spirited road.',
  },
  {
    slug: 'raida-aeroprix',
    name: 'Raida AeroPrix Motorcycle Gloves',
    brand: 'Raida', use: 'sport', price: 3199, mrp: 3499,
    image: '/products/gloves/raida-aeroprix.png',
    blurb: 'Full leather, hard knuckle. Standard sport-glove choice.',
  },
  {
    slug: 'raida-cruiserpro-ii',
    name: 'Raida CruisePro II Gloves',
    brand: 'Raida', use: 'urban', price: 2899, mrp: 3199,
    image: '/products/riding-gear/raida-cruiserpro-ii.png',
    blurb: 'Retro cruiser glove — perforated leather, KNOX SPS sliders.',
  },
  {
    slug: 'raida-airwave',
    name: 'Raida AirWave Motorcycle Gloves',
    brand: 'Raida', use: 'sport', price: 3299, mrp: 3699,
    image: '/products/riding-gear/raida-airwave-gloves.png',
    blurb: 'Mesh + leather hybrid. KNOX armour, hot-weather rides.',
  },
  {
    slug: 'raida-carbonite',
    name: 'Raida Carbonite Gloves',
    brand: 'Raida', use: 'sport', price: 2999, mrp: 3299,
    image: '/products/gloves/raida-carbonite.png',
    blurb: 'Carbon-look knuckle, mid-tier sport glove.',
  },
  {
    slug: 'raida-drift-evo',
    name: 'Raida Drift EVO Motorcycle Gloves',
    brand: 'Raida', use: 'urban', price: 2399, mrp: 2699,
    image: '/products/gloves/raida-drift-evo.png',
    blurb: 'Updated Drift — slimmer fit, refined touchscreen tip.',
  },
  {
    slug: 'raida-drift',
    name: 'Raida Drift Motorcycle Gloves',
    brand: 'Raida', use: 'urban', price: 1999, mrp: 2299,
    image: '/products/gloves/raida-drift.png',
    blurb: 'Original Drift — daily commute mainstay.',
  },
  {
    slug: 'raida-alps-waterproof',
    name: 'Raida Alps Waterproof Gloves',
    brand: 'Raida', use: 'winter', price: 3799, mrp: 4199,
    image: '/products/gloves/raida-alps-waterproof.webp',
    blurb: 'Sealed waterproof, fleece liner. Cold + wet specialist.',
  },
  {
    slug: 'raida-aqdry',
    name: 'Raida AqDry Waterproof Gloves',
    brand: 'Raida', use: 'winter', price: 2299, mrp: 2599,
    image: '/products/gloves/raida-aqdry.png',
    blurb: 'Lighter waterproof option. Monsoon rides without bulk.',
  },
  {
    slug: 'raida-trailcraft-offroad',
    name: 'Raida Trailcraft Off-Road Gloves',
    brand: 'Raida', use: 'offroad', price: 1899, mrp: 2099,
    image: '/products/gloves/raida-trailcraft-offroad.png',
    blurb: 'Lightweight trail-riding glove. Camo + Hi-Viz options.',
  },
  {
    slug: 'raida-avantur-2',
    name: 'Raida Avantur 2 Gloves',
    brand: 'Raida', use: 'offroad', price: 2199, mrp: 2499,
    image: '/products/gloves/raida-avantur-2.png',
    blurb: 'ADV-spec glove. Knuckle bumper, abrasion-resistant palm.',
  },
  {
    slug: 'raida-avantur-mx',
    name: 'Raida Avantur MX Gloves',
    brand: 'Raida', use: 'offroad', price: 1499, mrp: 1699,
    image: '/products/gloves/raida-avantur-mx.png',
    blurb: 'Pure MX glove. Single-layer palm, no bulk.',
  },
];

export const USE_LABELS: Record<Glove['use'], string> = {
  sport:   'Sport / Track',
  touring: 'Touring',
  urban:   'Urban / Commute',
  offroad: 'Off-Road / ADV',
  winter:  'Winter / Waterproof',
  short:   'Short Cuff',
};
