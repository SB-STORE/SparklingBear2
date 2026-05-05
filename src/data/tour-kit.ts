// Tour Ready catalogue — apparel and luggage that comes out only when the
// rider is going somewhere far. Different theme from EssentialsCarousel
// (maintenance / impulse) — these are larger, lower-frequency purchases.
// Defined as a TS list for the same reasons as bike-essentials.ts: ships
// without a DB migration, click → WhatsApp inquiry.
//
// Brands intentionally cover Rynox, Viaterra, Cramster, Raida, Rahgear —
// the apparel/luggage families SB stocks for long-distance riders.

export interface TourItem {
  slug: string;
  name: string;
  brand: string;
  category: string;       // base-layer | rain-liner | gloves | tank-bag | saddle-bag
  price: number;
  mrp?: number;
  image: string;
  blurb: string;
}

export const TOUR_KIT: TourItem[] = [
  {
    slug: 'rynox-vapour-pro-base-layer',
    name: 'Rynox Vapour Pro Base Layer',
    brand: 'Rynox',
    category: 'base-layer',
    price: 1799,
    mrp: 2099,
    image: '/products/touring/rynox-vapour-pro-base-layer.jpg',
    blurb: 'Sweat-wicking compression fit. The first layer under your jacket.',
  },
  {
    slug: 'raida-revlox-rain-jacket-tour',
    name: 'Raida Revlox Rain Jacket',
    brand: 'Raida',
    category: 'rain-liner',
    price: 999,
    mrp: 1299,
    image: '/products/riding-gear/raida-revlox-rain-jacket.jpg',
    blurb: 'Packs into your tank bag. Lightweight, fully sealed seams.',
  },
  // Gloves intentionally NOT included here — apparel (jackets, gloves, pants)
  // belongs with the existing RIDING GEAR carousel on the homepage, which
  // pulls from the DB and groups all riding apparel together. Tour Ready is
  // scoped to touring-specific kit only: weather layers + luggage.
  {
    slug: 'rahgear-trailblazer-tank-bag',
    name: 'Rahgear TrailBlazer Hydration Tank Bag',
    brand: 'Rahgear',
    category: 'tank-bag',
    price: 4499,
    mrp: 4999,
    image: '/products/touring/rahgear-trailblazer-tank-bag.jpg',
    blurb: 'Strap-mount, 2L hydration ready. Universal fit, ADV-tested.',
  },
  {
    slug: 'viaterra-fly-tank-bag-tour',
    name: 'Viaterra Fly Magnetic Tank Bag',
    brand: 'Viaterra',
    category: 'tank-bag',
    price: 3299,
    mrp: 3699,
    image: '/products/luggage/viaterra-fly-tank-bag.webp',
    blurb: 'Magnetic base, no straps. 11L expandable, transparent map sleeve.',
  },
  {
    slug: 'viaterra-leh-saddlebags-tour',
    name: 'Viaterra Leh Waterproof Saddlebags',
    brand: 'Viaterra',
    category: 'saddle-bag',
    price: 9999,
    mrp: 11499,
    image: '/products/luggage/viaterra-leh-saddlebags.jpg',
    blurb: '50L pair, fully waterproof. The default Ladakh saddlebag set.',
  },
  {
    slug: 'raida-compass-v70-tour',
    name: 'Raida Compass V70 Saddle Bag',
    brand: 'Raida',
    category: 'saddle-bag',
    price: 4250,
    mrp: 4750,
    image: '/products/luggage/raida-compass-v70.webp',
    blurb: '70L expandable, reflective panels. Symmetrical mounting on any rack.',
  },
  {
    slug: 'viaterra-hammerhead-45l-tour',
    name: 'Viaterra Hammerhead 45L Tailbag',
    brand: 'Viaterra',
    category: 'tail-bag',
    price: 6299,
    mrp: 6999,
    image: '/products/luggage/viaterra-hammerhead-45l.webp',
    blurb: 'Cordura shell, fidlock magnetic top. Drops onto any pillion.',
  },
];
