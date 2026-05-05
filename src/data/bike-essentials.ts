// Bike-essentials catalogue — small to mid unit-price items that don't fit
// the helmets/gear/aux/fitments taxonomy cleanly but every rider eventually
// needs. Defined as a TS list (not in DB) so we can ship the section without
// a schema/migration step. Each tile renders via EssentialsCarousel and
// opens a WhatsApp inquiry — same flow as SupplementalProductCard.
//
// Ordering tells a shop-by-task story when scrolled left-to-right:
//   chain care → brakes → engine performance → electronics → tank/seat
//   → apparel → comfort → cleaning → security.

export interface Essential {
  slug: string;
  name: string;
  brand: string;
  category: string;
  price: number;          // INR (whole rupees)
  mrp?: number;
  image: string;
  blurb: string;          // 1-line pitch shown under the name
}

export const ESSENTIALS: Essential[] = [
  // ─── Chain care ───
  {
    slug: 'motul-c2-chain-lube',
    name: 'Motul C2 Chain Lube — Road',
    brand: 'Motul',
    category: 'chain-care',
    price: 599,
    mrp: 750,
    image: '/products/essentials/motul-c2-chain-lube.jpg',
    blurb: 'O / X / Z-ring safe. The standard road-bike chain spray.',
  },
  {
    slug: 'liqui-moly-chain-cleaner',
    name: 'Liqui Moly Motorbike Chain Cleaner',
    brand: 'Liqui Moly',
    category: 'chain-care',
    price: 1199,
    mrp: 1399,
    image: '/products/essentials/liqui-moly-chain-cleaner.png',
    blurb: 'Strips grime in seconds. Pair with Motul C2 for chain day.',
  },
  {
    slug: 'rolon-chain-sprocket-kit',
    name: 'Rolon O-Ring Chain & Sprocket Kit',
    brand: 'Rolon',
    category: 'chain-care',
    price: 3499,
    mrp: 3999,
    image: '/products/essentials/rolon-chain-sprocket.png',
    blurb: 'India\'s #1 chain. Synthetic-lubed, induction-hardened sprockets.',
  },

  // ─── Brakes ───
  {
    slug: 'vesrah-brake-pads',
    name: 'Vesrah HH Ceramic Brake Pads',
    brand: 'Vesrah',
    category: 'brakes',
    price: 1799,
    mrp: 2199,
    image: '/products/essentials/vesrah-brake-pads.jpg',
    blurb: 'Made in Japan. High-friction HH compound — bite + low fade.',
  },

  // ─── Engine performance ───
  {
    slug: 'bmc-air-filter',
    name: 'BMC Performance Air Filter',
    brand: 'BMC',
    category: 'performance',
    price: 5499,
    mrp: 5999,
    image: '/products/essentials/bmc-air-filter.png',
    blurb: 'Italian cotton-gauze. Reusable, washable. More airflow vs OEM.',
  },
  {
    slug: 'ngk-cr8eix-iridium-plug',
    name: 'NGK CR8EIX Iridium Spark Plug',
    brand: 'NGK',
    category: 'performance',
    price: 949,
    mrp: 1299,
    image: '/products/essentials/ngk-cr8eix-spark-plug.jpg',
    blurb: 'Iridium tip — quicker starts, better mileage. Fits Himalayan, ADV, Dominar, Interceptor.',
  },
  {
    slug: 'red-rooster-stellar-exhaust',
    name: 'Red Rooster Stellar Slip-On Exhaust',
    brand: 'Red Rooster',
    category: 'performance',
    price: 21999,
    mrp: 24999,
    image: '/products/essentials/redrooster-stellar-exhaust.jpg',
    blurb: 'SS304 slip-on, ECU-safe. Deeper note + ~20% performance gain.',
  },

  // ─── Electronics & cockpit ───
  {
    slug: 'bobo-bm4-pro',
    name: 'BOBO BM4 Pro Mobile Mount',
    brand: 'BOBO',
    category: 'mounts',
    price: 1799,
    mrp: 2199,
    image: '/products/mobile-mounts/bobo-bm4-pro.jpg',
    blurb: 'Quick-release with vibration damper. Fits up to 7" phones.',
  },

  // ─── Tank & seat comfort ───
  {
    slug: 'bikespec-universal-tank-pad',
    name: 'Bike Spec Universal Tank Pad',
    brand: 'Bike Spec',
    category: 'protection',
    price: 449,
    mrp: 599,
    image: '/products/essentials/bikespec-tank-pad.jpg',
    blurb: 'Carbon-look gel pad. Saves your tank from key + zipper scratches.',
  },
  {
    slug: 'grandpitstop-gel-seat',
    name: 'Grand Pitstop Honeycomb Gel Seat',
    brand: 'Grand Pitstop',
    category: 'comfort',
    price: 1499,
    mrp: 2099,
    image: '/products/essentials/grandpitstop-gel-seat.jpg',
    blurb: 'Honeycomb gel + airflow. Fixes the long-ride numb-bum problem.',
  },

  // ─── Apparel ───
  {
    slug: 'korda-tourmaster-boots',
    name: 'Korda TourMaster Riding Boots',
    brand: 'Korda',
    category: 'apparel',
    price: 8999,
    mrp: 9999,
    image: '/products/essentials/korda-tourmaster-boots.jpg',
    blurb: 'D3O ankle armour, waterproof leather. The everyday touring boot.',
  },

  // ─── Helmet care ───
  {
    slug: 'motul-m1-helmet-clean',
    name: 'Motul M1 Helmet & Visor Clean',
    brand: 'Motul',
    category: 'cleaning',
    price: 449,
    mrp: 549,
    image: '/products/essentials/motul-helmet-clean.jpg',
    blurb: 'Cleans bug splatter + visor smears. No streaks, anti-insect.',
  },

  // ─── Security ───
  {
    slug: 'lgp-helmet-lock',
    name: 'LGP 3-Digit Helmet Lock',
    brand: 'LGP',
    category: 'locks',
    price: 449,
    mrp: 599,
    image: '/products/essentials/lgp-helmet-lock.jpg',
    blurb: 'Retractable steel cable, 3-digit combo. Park anywhere.',
  },
];
