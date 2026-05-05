import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, MessageCircle, Hand } from 'lucide-react';
import { StorefrontLayout } from '@/components/layout/StorefrontLayout';
import { usePageTitle } from '@/hooks/use-page-title';
import { GLOVES, USE_LABELS, type Glove } from '@/data/gloves-catalog';

// Full gloves catalogue — every model SB stocks across the four apparel
// brands (Rynox, Viaterra, Cramster, Raida). Default sort is by brand, but
// users can filter by use case (sport / touring / urban / offroad / etc.)
// for at-a-glance shopping. WhatsApp inquiry on click — same flow as the
// rest of the storefront.

const PHONE = '+919108247377';

function inquiryUrl(g: Glove): string {
  const text = `Hi Sparkling Bear, I'd like to enquire about:\n\n${g.name} (${g.brand})\nPrice: ₹${g.price.toLocaleString('en-IN')}\n\nPlease confirm sizes, colours, and delivery.`;
  return `https://wa.me/${PHONE.replace('+', '')}?text=${encodeURIComponent(text)}`;
}

const BRAND_ORDER = ['Rynox', 'Viaterra', 'Cramster', 'Raida'] as const;
const USE_FILTERS: Array<Glove['use'] | 'all'> = ['all', 'sport', 'touring', 'urban', 'offroad', 'winter', 'short'];

function GloveCard({ g }: { g: Glove }) {
  const hasDiscount = g.mrp && g.mrp > g.price;
  const discount = hasDiscount ? Math.round(((g.mrp! - g.price) / g.mrp!) * 100) : 0;

  return (
    <a
      href={inquiryUrl(g)}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col rounded-2xl border border-border/30 bg-card hover:border-rose-400/50 hover:-translate-y-0.5 transition-all duration-300 overflow-hidden"
    >
      <div className="relative aspect-square bg-white p-3 overflow-hidden">
        <img
          src={g.image}
          alt={g.name}
          loading="lazy"
          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-2 left-2 text-[10px] font-bold px-1.5 py-0.5 rounded bg-black/55 text-white/95 backdrop-blur-sm uppercase tracking-wider">
          {USE_LABELS[g.use]}
        </span>
        {hasDiscount && (
          <span className="absolute top-2 right-2 text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-500 text-white">
            {discount}% OFF
          </span>
        )}
      </div>
      <div className="p-3 md:p-4 flex-1 flex flex-col">
        <p className="text-[10px] uppercase tracking-wider text-rose-400/80 font-bold mb-1 truncate">
          {g.brand}
        </p>
        <h3 className="text-sm font-semibold text-foreground line-clamp-2 leading-snug min-h-[2.4em] mb-1.5">
          {g.name}
        </h3>
        <p className="text-[11px] text-muted-foreground line-clamp-2 leading-snug min-h-[2.6em] mb-3">
          {g.blurb}
        </p>
        <div className="flex items-baseline gap-2 mb-3 mt-auto">
          <span className="text-base font-bold text-foreground">
            ₹{g.price.toLocaleString('en-IN')}
          </span>
          {hasDiscount && (
            <span className="text-xs text-muted-foreground line-through">
              ₹{g.mrp!.toLocaleString('en-IN')}
            </span>
          )}
        </div>
        <div className="w-full h-9 inline-flex items-center justify-center rounded-md bg-rose-500 group-hover:bg-rose-400 text-white font-semibold text-sm transition-colors">
          <MessageCircle className="h-3.5 w-3.5 mr-1.5" />
          Inquire on WhatsApp
        </div>
      </div>
    </a>
  );
}

export default function GlovesPage() {
  usePageTitle('Riding Gloves — Rynox · Viaterra · Cramster · Raida');
  const [useFilter, setUseFilter] = useState<Glove['use'] | 'all'>('all');

  const visible = useFilter === 'all'
    ? GLOVES
    : GLOVES.filter(g => g.use === useFilter);

  // Group visible gloves by brand, preserving BRAND_ORDER
  const byBrand = new Map<string, Glove[]>();
  for (const g of visible) {
    if (!byBrand.has(g.brand)) byBrand.set(g.brand, []);
    byBrand.get(g.brand)!.push(g);
  }

  return (
    <StorefrontLayout>
      {/* Header — rose accent, distinct from the copper essentials and indigo
          tour kit pages so the site has three clearly-different category homes. */}
      <section className="relative pt-10 pb-8 md:pt-14 md:pb-10 overflow-hidden border-b border-border/30">
        <div className="absolute inset-0 bg-gradient-to-br from-rose-950/45 via-zinc-950 to-fuchsia-950/30" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(244,63,94,0.10),transparent_55%)]" />
        <div className="relative container mx-auto px-4">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground mb-4 transition-colors"
          >
            <ArrowLeft className="h-3 w-3" /> Back to home
          </Link>
          <div className="flex items-center gap-2 mb-2">
            {/* Decorative icon — Hand isn't perfect for gloves but read enough */}
            <Hand className="h-4 w-4 text-rose-400" />
            <span className="text-xs uppercase tracking-[0.25em] text-rose-400 font-bold">
              Riding Apparel · {GLOVES.length} gloves
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold uppercase tracking-wider text-foreground">
            Gloves
          </h1>
          <p className="text-sm md:text-base text-muted-foreground mt-3 max-w-2xl">
            Every glove model from the four apparel brands SB stocks — Rynox, Viaterra, Cramster, Raida.
            Filter by use case below; tap any model to inquire on WhatsApp for sizes and colours.
          </p>

          {/* Use-case filter row */}
          <div className="mt-6 flex flex-wrap gap-2">
            {USE_FILTERS.map(f => (
              <button
                key={f}
                onClick={() => setUseFilter(f)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors border ${
                  useFilter === f
                    ? 'bg-rose-500 text-white border-rose-500'
                    : 'bg-card/40 text-muted-foreground border-border/40 hover:text-foreground hover:border-rose-400/40'
                }`}
              >
                {f === 'all' ? `All (${GLOVES.length})` : `${USE_LABELS[f as Glove['use']]} (${GLOVES.filter(g => g.use === f).length})`}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-10 md:py-14">
        {BRAND_ORDER.map(brand => {
          const items = byBrand.get(brand);
          if (!items || items.length === 0) return null;
          return (
            <section key={brand} className="mb-10 md:mb-14">
              <div className="flex items-baseline justify-between mb-4">
                <h2 className="text-lg md:text-xl font-bold uppercase tracking-wider text-gradient-chrome">
                  {brand}
                </h2>
                <span className="text-xs text-muted-foreground">{items.length} model{items.length > 1 ? 's' : ''}</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {items.map(g => <GloveCard key={g.slug} g={g} />)}
              </div>
            </section>
          );
        })}

        {visible.length === 0 && (
          <p className="text-center text-muted-foreground py-12">
            No gloves match this filter. Try a different use case.
          </p>
        )}
      </div>
    </StorefrontLayout>
  );
}
