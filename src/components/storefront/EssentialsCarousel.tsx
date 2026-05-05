import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, MessageCircle, Wrench } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { ESSENTIALS, type Essential } from '@/data/bike-essentials';

// Number of items shown on the homepage teaser. The full catalogue lives on
// /essentials. Picked at 5 — enough to show 2-3 categories, not so many that
// scrolling fatigue sets in before reaching ServiceSpotlight below.
const TEASER_LIMIT = 5;

// Out-of-the-box "ride essentials" — chain care, locks, tank pads, mounts.
// Built as a horizontal scroller (not a grid) deliberately — every other
// homepage section is a vertical card grid, so this one breaks the rhythm.
// Background uses a warm copper accent gradient instead of the dark slate
// every other section uses, giving the page a chapter break.

const PHONE = '+919108247377';

function inquiryUrl(e: Essential): string {
  const text = `Hi Sparkling Bear, I'd like to enquire about:\n\n${e.name} (${e.brand})\nPrice: ₹${e.price.toLocaleString('en-IN')}\n\nPlease confirm availability + delivery.`;
  return `https://wa.me/${PHONE.replace('+', '')}?text=${encodeURIComponent(text)}`;
}

export function EssentialsCarousel() {
  const { ref, isVisible } = useScrollAnimation();
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector('[data-essential-card]') as HTMLElement | null;
    const step = (card?.offsetWidth ?? 280) + 16; // card width + gap
    el.scrollBy({ left: step * dir * 2, behavior: 'smooth' });
  };

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className="relative py-12 md:py-16 overflow-hidden"
    >
      {/* Warm copper accent — this is the "chapter break" away from the
          page's dominant slate-on-slate palette. */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-950/40 via-zinc-950 to-rose-950/30" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(245,158,11,0.08),transparent_55%)]" />

      <div className="relative container mx-auto px-4">
        <div
          className={`flex items-end justify-between mb-6 transition-all duration-700 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Wrench className="h-4 w-4 text-amber-400" />
              <span className="text-xs uppercase tracking-[0.25em] text-amber-400 font-bold">
                Ride Essentials
              </span>
            </div>
            <Link to="/essentials" className="inline-block group/title">
              <h2 className="text-xl md:text-2xl lg:text-3xl font-bold uppercase tracking-wider text-foreground group-hover/title:text-amber-300 transition-colors">
                Out of the Box
              </h2>
            </Link>
            <p className="text-xs md:text-sm text-muted-foreground mt-2 max-w-lg">
              Chain care, brakes, plugs, mounts, gel seats, helmet care — the impulse-shelf at every motorcycle store.
            </p>
            <Link
              to="/essentials"
              className="mt-3 inline-flex items-center gap-1.5 text-xs md:text-sm font-bold text-amber-400 hover:text-amber-300 transition-colors"
            >
              View all {ESSENTIALS.length} essentials <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Scroll arrows — desktop only */}
          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={() => scrollBy(-1)}
              aria-label="Scroll left"
              className="w-10 h-10 rounded-full border border-border/50 bg-card/60 hover:bg-card hover:border-amber-400/50 transition-colors flex items-center justify-center"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => scrollBy(1)}
              aria-label="Scroll right"
              className="w-10 h-10 rounded-full border border-border/50 bg-card/60 hover:bg-card hover:border-amber-400/50 transition-colors flex items-center justify-center"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Horizontal snap scroller — scrollbar hidden cross-browser via inline
            style since the project doesn't include the tailwind-scrollbar plugin. */}
        <div
          ref={scrollerRef}
          className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory -mx-4 px-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {ESSENTIALS.slice(0, TEASER_LIMIT).map((e, i) => {
            const hasDiscount = e.mrp && e.mrp > e.price;
            const discount = hasDiscount ? Math.round(((e.mrp! - e.price) / e.mrp!) * 100) : 0;
            return (
              <a
                key={e.slug}
                data-essential-card
                href={inquiryUrl(e)}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative flex-shrink-0 w-[230px] md:w-[260px] snap-start rounded-2xl border border-border/30 bg-card hover:border-amber-400/40 hover:-translate-y-0.5 transition-all duration-500 overflow-hidden ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
                style={{ transitionDelay: isVisible ? `${i * 60 + 100}ms` : '0ms' }}
              >
                {/* Photo area — square, white bg so studio shots read clean */}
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

                {/* Body */}
                <div className="p-3 md:p-4">
                  <p className="text-[10px] uppercase tracking-wider text-amber-500/80 font-bold mb-1 truncate">
                    {e.brand}
                  </p>
                  <h3 className="text-sm font-semibold text-foreground line-clamp-2 leading-snug min-h-[2.4em] mb-1.5">
                    {e.name}
                  </h3>
                  <p className="text-[11px] text-muted-foreground line-clamp-2 leading-snug min-h-[2.6em] mb-3">
                    {e.blurb}
                  </p>
                  <div className="flex items-baseline gap-2 mb-3">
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
                    Inquire
                  </div>
                </div>
              </a>
            );
          })}

          {/* Trailing 'View all' tile — same width as the cards so the rhythm
              continues, but full-bleed amber so it reads as a CTA, not a product. */}
          <Link
            to="/essentials"
            className={`group relative flex-shrink-0 w-[230px] md:w-[260px] snap-start rounded-2xl border border-amber-400/30 bg-gradient-to-br from-amber-500/15 via-amber-600/10 to-rose-700/15 hover:border-amber-400/60 hover:-translate-y-0.5 transition-all duration-500 overflow-hidden flex flex-col items-center justify-center text-center p-6 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: isVisible ? `${TEASER_LIMIT * 60 + 100}ms` : '0ms' }}
          >
            <div className="w-12 h-12 rounded-full bg-amber-500/20 flex items-center justify-center mb-3">
              <ArrowRight className="h-5 w-5 text-amber-300" />
            </div>
            <span className="text-base md:text-lg font-bold uppercase tracking-wider text-foreground mb-1">
              View all {ESSENTIALS.length}
            </span>
            <span className="text-xs text-muted-foreground">
              Brakes, plugs, exhaust, gel seats, helmet care + more
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
