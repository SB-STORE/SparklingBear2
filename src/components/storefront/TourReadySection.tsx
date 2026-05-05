import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, MessageCircle, Compass } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { TOUR_KIT, type TourItem } from '@/data/tour-kit';

// Mirrors TEASER_LIMIT in EssentialsCarousel — homepage is a teaser, full
// catalogue lives on /tour-kit.
const TEASER_LIMIT = 5;

// Tour Ready — companion section to EssentialsCarousel. Same horizontal-
// scroller pattern, but COOL indigo accent instead of the warm copper used
// for essentials. Two scrollers with different palettes break the dark
// uniform card-grid rhythm without introducing layout fragmentation.
//
// Theme: long-ride / touring kit. Apparel + luggage from Rynox, Viaterra,
// Cramster, Raida, Rahgear.

const PHONE = '+919108247377';

function inquiryUrl(t: TourItem): string {
  const text = `Hi Sparkling Bear, I'd like to enquire about:\n\n${t.name} (${t.brand})\nPrice: ₹${t.price.toLocaleString('en-IN')}\n\nPlease confirm availability + delivery.`;
  return `https://wa.me/${PHONE.replace('+', '')}?text=${encodeURIComponent(text)}`;
}

export function TourReadySection() {
  const { ref, isVisible } = useScrollAnimation();
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector('[data-tour-card]') as HTMLElement | null;
    const step = (card?.offsetWidth ?? 280) + 16;
    el.scrollBy({ left: step * dir * 2, behavior: 'smooth' });
  };

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className="relative py-12 md:py-16 overflow-hidden"
    >
      {/* Cool indigo accent — paired companion to the warm copper essentials.
          Two scrollers with contrasted palettes give the page two clear
          chapter breaks without repeating the same look. */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/45 via-zinc-950 to-sky-950/30" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(99,102,241,0.10),transparent_55%)]" />

      <div className="relative container mx-auto px-4">
        <div
          className={`flex items-end justify-between mb-6 transition-all duration-700 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Compass className="h-4 w-4 text-indigo-400" />
              <span className="text-xs uppercase tracking-[0.25em] text-indigo-400 font-bold">
                Long Ride Kit
              </span>
            </div>
            <Link to="/tour-kit" className="inline-block group/title">
              <h2 className="text-xl md:text-2xl lg:text-3xl font-bold uppercase tracking-wider text-foreground group-hover/title:text-indigo-300 transition-colors">
                Tour Ready
              </h2>
            </Link>
            <p className="text-xs md:text-sm text-muted-foreground mt-2 max-w-lg">
              Base layers, rain liners, tank bags, saddle bags — what you pack when home is two days behind.
            </p>
            <Link
              to="/tour-kit"
              className="mt-3 inline-flex items-center gap-1.5 text-xs md:text-sm font-bold text-indigo-400 hover:text-indigo-300 transition-colors"
            >
              View all {TOUR_KIT.length} touring picks <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={() => scrollBy(-1)}
              aria-label="Scroll left"
              className="w-10 h-10 rounded-full border border-border/50 bg-card/60 hover:bg-card hover:border-indigo-400/50 transition-colors flex items-center justify-center"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => scrollBy(1)}
              aria-label="Scroll right"
              className="w-10 h-10 rounded-full border border-border/50 bg-card/60 hover:bg-card hover:border-indigo-400/50 transition-colors flex items-center justify-center"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          ref={scrollerRef}
          className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory -mx-4 px-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {TOUR_KIT.slice(0, TEASER_LIMIT).map((t, i) => {
            const hasDiscount = t.mrp && t.mrp > t.price;
            const discount = hasDiscount ? Math.round(((t.mrp! - t.price) / t.mrp!) * 100) : 0;
            return (
              <a
                key={t.slug}
                data-tour-card
                href={inquiryUrl(t)}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative flex-shrink-0 w-[230px] md:w-[260px] snap-start rounded-2xl border border-border/30 bg-card hover:border-indigo-400/40 hover:-translate-y-0.5 transition-all duration-500 overflow-hidden ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
                style={{ transitionDelay: isVisible ? `${i * 60 + 100}ms` : '0ms' }}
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

                <div className="p-3 md:p-4">
                  <p className="text-[10px] uppercase tracking-wider text-indigo-400/80 font-bold mb-1 truncate">
                    {t.brand}
                  </p>
                  <h3 className="text-sm font-semibold text-foreground line-clamp-2 leading-snug min-h-[2.4em] mb-1.5">
                    {t.name}
                  </h3>
                  <p className="text-[11px] text-muted-foreground line-clamp-2 leading-snug min-h-[2.6em] mb-3">
                    {t.blurb}
                  </p>
                  <div className="flex items-baseline gap-2 mb-3">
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
                    Inquire
                  </div>
                </div>
              </a>
            );
          })}

          {/* Trailing 'View all' tile — same width as the cards. Indigo gradient
              echoing the section accent so it reads as the section's CTA. */}
          <Link
            to="/tour-kit"
            className={`group relative flex-shrink-0 w-[230px] md:w-[260px] snap-start rounded-2xl border border-indigo-400/30 bg-gradient-to-br from-indigo-500/15 via-indigo-600/10 to-sky-700/15 hover:border-indigo-400/60 hover:-translate-y-0.5 transition-all duration-500 overflow-hidden flex flex-col items-center justify-center text-center p-6 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: isVisible ? `${TEASER_LIMIT * 60 + 100}ms` : '0ms' }}
          >
            <div className="w-12 h-12 rounded-full bg-indigo-500/20 flex items-center justify-center mb-3">
              <ArrowRight className="h-5 w-5 text-indigo-300" />
            </div>
            <span className="text-base md:text-lg font-bold uppercase tracking-wider text-foreground mb-1">
              View all {TOUR_KIT.length}
            </span>
            <span className="text-xs text-muted-foreground">
              Base layers, rain liners, tank + saddle bags + more
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
