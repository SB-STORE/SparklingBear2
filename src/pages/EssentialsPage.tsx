import { Link } from 'react-router-dom';
import { ArrowLeft, MessageCircle, Wrench } from 'lucide-react';
import { StorefrontLayout } from '@/components/layout/StorefrontLayout';
import { usePageTitle } from '@/hooks/use-page-title';
import { ESSENTIALS, type Essential } from '@/data/bike-essentials';

// Full-catalog page for the homepage 'Out of the Box' teaser. Lists every
// essential, grouped by category for browse-ability. Same WhatsApp inquiry
// flow as the carousel cards.

const PHONE = '+919108247377';

function inquiryUrl(e: Essential): string {
  const text = `Hi Sparkling Bear, I'd like to enquire about:\n\n${e.name} (${e.brand})\nPrice: ₹${e.price.toLocaleString('en-IN')}\n\nPlease confirm availability + delivery.`;
  return `https://wa.me/${PHONE.replace('+', '')}?text=${encodeURIComponent(text)}`;
}

const CATEGORY_ORDER: Array<{ slug: string; label: string }> = [
  { slug: 'chain-care',  label: 'Chain Care' },
  { slug: 'brakes',      label: 'Brakes' },
  { slug: 'performance', label: 'Engine Performance' },
  { slug: 'mounts',      label: 'Phone Mounts' },
  { slug: 'protection',  label: 'Tank & Body Protection' },
  { slug: 'comfort',     label: 'Comfort' },
  { slug: 'apparel',     label: 'Footwear' },
  { slug: 'cleaning',    label: 'Cleaning' },
  { slug: 'locks',       label: 'Security' },
];

function EssentialCard({ e }: { e: Essential }) {
  const hasDiscount = e.mrp && e.mrp > e.price;
  const discount = hasDiscount ? Math.round(((e.mrp! - e.price) / e.mrp!) * 100) : 0;

  return (
    <a
      href={inquiryUrl(e)}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col rounded-2xl border border-border/30 bg-card hover:border-amber-400/50 hover:-translate-y-0.5 transition-all duration-300 overflow-hidden"
    >
      <div className="relative aspect-square bg-white p-4 overflow-hidden">
        <img
          src={e.image}
          alt={e.name}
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
        <p className="text-[10px] uppercase tracking-wider text-amber-500/80 font-bold mb-1 truncate">
          {e.brand}
        </p>
        <h3 className="text-sm font-semibold text-foreground line-clamp-2 leading-snug min-h-[2.4em] mb-1.5">
          {e.name}
        </h3>
        <p className="text-[11px] text-muted-foreground line-clamp-2 leading-snug min-h-[2.6em] mb-3">
          {e.blurb}
        </p>
        <div className="flex items-baseline gap-2 mb-3 mt-auto">
          <span className="text-base font-bold text-foreground">
            ₹{e.price.toLocaleString('en-IN')}
          </span>
          {hasDiscount && (
            <span className="text-xs text-muted-foreground line-through">
              ₹{e.mrp!.toLocaleString('en-IN')}
            </span>
          )}
        </div>
        <div className="w-full h-9 inline-flex items-center justify-center rounded-md bg-amber-500 group-hover:bg-amber-400 text-zinc-950 font-semibold text-sm transition-colors">
          <MessageCircle className="h-3.5 w-3.5 mr-1.5" />
          Inquire on WhatsApp
        </div>
      </div>
    </a>
  );
}

export default function EssentialsPage() {
  usePageTitle('Out of the Box — Ride Essentials');

  // Group items by category, preserving CATEGORY_ORDER ordering
  const byCategory = new Map<string, Essential[]>();
  for (const e of ESSENTIALS) {
    if (!byCategory.has(e.category)) byCategory.set(e.category, []);
    byCategory.get(e.category)!.push(e);
  }

  return (
    <StorefrontLayout>
      {/* Page header — copper accent matches the homepage carousel */}
      <section className="relative pt-10 pb-8 md:pt-14 md:pb-10 overflow-hidden border-b border-border/30">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-950/40 via-zinc-950 to-rose-950/30" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(245,158,11,0.10),transparent_55%)]" />
        <div className="relative container mx-auto px-4">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground mb-4 transition-colors"
          >
            <ArrowLeft className="h-3 w-3" /> Back to home
          </Link>
          <div className="flex items-center gap-2 mb-2">
            <Wrench className="h-4 w-4 text-amber-400" />
            <span className="text-xs uppercase tracking-[0.25em] text-amber-400 font-bold">
              Ride Essentials · {ESSENTIALS.length} items
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold uppercase tracking-wider text-foreground">
            Out of the Box
          </h1>
          <p className="text-sm md:text-base text-muted-foreground mt-3 max-w-2xl">
            Chain care, brakes, performance, mounts, comfort, cleaning, security — small things that sit on every garage shelf.
            Tap any item to inquire on WhatsApp; we confirm availability and delivery.
          </p>
        </div>
      </section>

      {/* Category-grouped grid */}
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
                {items.map(e => <EssentialCard key={e.slug} e={e} />)}
              </div>
            </section>
          );
        })}
      </div>
    </StorefrontLayout>
  );
}
