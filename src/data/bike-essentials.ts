// Bike-essentials catalogue — small unit-price impulse items that don't fit
// the helmets/gear/aux/fitments taxonomy but every rider eventually needs.
// Defined as a TS list (not in DB) so we can ship the section without a
// schema/migration step. Each tile renders via EssentialsCarousel and opens
// a WhatsApp inquiry — same flow as SupplementalProductCard.

export interface Essential {
  slug: string;
  name: string;
  brand: string;
  category: string;       // chain-care | mounts | protection | locks
  price: number;          // in INR (whole rupees)
  mrp?: number;
  image: string;          // path under public/
  blurb: string;          // 1-line pitch shown under the name
}

export const ESSENTIALS: Essential[] = [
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
    slug: 'did-520vx3-chain',
    name: 'D.I.D 520 VX3 X-Ring Chain',
    brand: 'D.I.D',
    category: 'chain-care',
    price: 5499,
    mrp: 6500,
    image: '/products/essentials/did-520vx3-chain.jpg',
    blurb: 'Made in Japan. 32% longer life vs OEM. 125–800cc.',
  },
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
