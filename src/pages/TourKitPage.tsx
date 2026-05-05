import { Link } from 'react-router-dom';
import { ArrowLeft, MessageCircle, Compass } from 'lucide-react';
import { StorefrontLayout } from '@/components/layout/StorefrontLayout';
import { usePageTitle } from '@/hooks/use-page-title';
import { TOUR_KIT, type TourItem } from '@/data/tour-kit';

// Full-catalog page for the homepage 'Tour Ready' teaser. Apparel + luggage
// for long-distance riding, grouped by category for browse-ability.

const PHONE = '+919108247377';

function inquiryUrl(t: TourItem): string {
  const text = `Hi Sparkling Bear, I'd like to enquire about:\n\n${t.name} (${t.brand})\nPrice: ₹${t.price.toLocaleString('en-IN')}\n\nPlease confirm availability + delivery.`;
  return `https://wa.me/${PHONE.replace('+', '')}?text=${encodeURIComponent(text)}`;
}

const CATEGORY_ORDER: Array<{ slug: string; label: string }> = [
  { slug: 'base-layer',  label: 'Base Layers' },
  { slug: 'rain-liner',  label: 'Rain Liners' },
  { slug: 'tank-bag',    label: 'Tank Bags' },
  { slug: 'saddle-bag',  label: 'Saddle Bags' },
  { slug: 'tail-bag',    label: 'Tail Bags' },
  // Gloves intentionally not in this list — apparel lives in the RIDING GEAR
  // carousel on the homepage, alongside jackets and pants.
];

function TourCard({ t }: { t: TourItem }) {
  const hasDiscount = t.mrp && t.mrp > t.price;
  const discount = hasDiscount ? Math.round(((t.mrp! - t.price) / t.mrp!) * 100) : 0;

  return (
    <a
      href={inquiryUrl(t)}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col rounded-2xl border border-border/30 bg-card hover:border-indigo-400/50 hover:-translate-y-0.5 transition-all duration-300 overflow-hidden"
    >
      <div className="relative aspect-square bg-white p-4 overflow-hidden">
        <img
          src={t.image}
          alt={t.name}
          loading="lazy"
          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
        />
        {hasDiscount && (
          <span className="absolute top-2 right-2 text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-500 text-white">
            {discount}% OFF
          </span>
        )}
      </div>
      <div className="p-3 md:p-4 flex-1 flex flex-col">
        <p className="text-[10px] uppercase tracking-wider text-indigo-400/80 font-bold mb-1 truncate">
          {t.brand}
        </p>
        <h3 className="text-sm font-semibold text-foreground line-clamp-2 leading-snug min-h-[2.4em] mb-1.5">
          {t.name}
        </h3>
        <p className="text-[11px] text-muted-foreground line-clamp-2 leading-snug min-h-[2.6em] mb-3">
          {t.blurb}
        </p>
        <div className="flex items-baseline gap-2 mb-3 mt-auto">
          <span className="text-base font-bold text-foreground">
            ₹{t.price.toLocaleString('en-IN')}
          </span>
          {hasDiscount && (
            <span className="text-xs text-muted-foreground line-through">
              ₹{t.mrp!.toLocaleString('en-IN')}
            </span>
          )}
        </div>
        <div className="w-full h-9 inline-flex items-center justify-center rounded-md bg-indigo-500 group-hover:bg-indigo-400 text-white font-semibold text-sm transition-colors">
          <MessageCircle className="h-3.5 w-3.5 mr-1.5" />
          Inquire on WhatsApp
        </div>
      </div>
    </a>
  );
}

export default function TourKitPage() {
  usePageTitle('Tour Ready — Long Ride Kit');

  const byCategory = new Map<string, TourItem[]>();
  for (const t of TOUR_KIT) {
    if (!byCategory.has(t.category)) byCategory.set(t.category, []);
    byCategory.get(t.category)!.push(t);
  }

  return (
    <StorefrontLayout>
      <section className="relative pt-10 pb-8 md:pt-14 md:pb-10 overflow-hidden border-b border-border/30">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/45 via-zinc-950 to-sky-950/30" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(99,102,241,0.12),transparent_55%)]" />
        <div className="relative container mx-auto px-4">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground mb-4 transition-colors"
          >
            <ArrowLeft className="h-3 w-3" /> Back to home
          </Link>
          <div className="flex items-center gap-2 mb-2">
            <Compass className="h-4 w-4 text-indigo-400" />
            <span className="text-xs uppercase tracking-[0.25em] text-indigo-400 font-bold">
              Long Ride Kit · {TOUR_KIT.length} items
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold uppercase tracking-wider text-foreground">
            Tour Ready
          </h1>
          <p className="text-sm md:text-base text-muted-foreground mt-3 max-w-2xl">
            Base layers, rain liners, gloves, tank bags, saddle bags — what you pack when home is two days behind.
            Tap any item to inquire on WhatsApp; we confirm availability and delivery.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-10 md:py-14">
        {CATEGORY_ORDER.map(cat => {
          const items = byCategory.get(cat.slug);
          if (!items || items.length === 0) return null;
          return (
            <section key={cat.slug} className="mb-10 md:mb-14">
              <div className="flex items-baseline justify-between mb-4">
                <h2 className="text-lg md:text-xl font-bold uppercase tracking-wider text-gradient-chrome">
                  {cat.label}
                </h2>
                <span className="text-xs text-muted-foreground">{items.length} item{items.length > 1 ? 's' : ''}</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {items.map(t => <TourCard key={t.slug} t={t} />)}
              </div>
            </section>
          );
        })}
      </div>
    </StorefrontLayout>
  );
}
