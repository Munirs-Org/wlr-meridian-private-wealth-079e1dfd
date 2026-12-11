import { ArrowRight } from "lucide-react";

export default function WhoWeServeCivicPaperHero() {
  return (
    <section
      data-analytics-section="hero"
      className="wlr-bg-editorial-rules relative bg-background pt-6 pb-12 md:pt-8 md:pb-12"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="relative overflow-hidden rounded-[14px] border border-[#dcd5c4]">
          {/* Full-width photographic stage */}
          <div className="relative h-[46svh] min-h-[280px] w-full md:h-[52svh]">
            <img
              src="/assets/images/who-we-serve__hero__background.jpg"
              alt="Meridian Private Wealth civic-paper-hero"
              loading="eager"
              decoding="sync"
              className="absolute inset-0 h-full w-full object-cover object-center md:object-[center_35%]"
            />
            {/* Directional bottom scrim so the paper inset reads cleanly */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#1a1a18]/45 via-[#1a1a18]/15 to-transparent"
            />
          </div>

          {/* Bottom-aligned opaque warm paper inset with left-aligned copy */}
          <div className="relative bg-[#faf7f0] px-6 py-8 md:px-12 md:py-10">
            <div className="grid grid-cols-1 items-end gap-6 md:grid-cols-12">
              <div className="md:col-span-8">
                <p className="font-sans text-sm font-medium text-[#6e1f2a]">
                  Wealth Management Who We Serve
                </p>
                <h1 className="mt-2 font-serif text-3xl font-bold leading-tight text-balance text-[#1a1a18] md:max-w-[20ch] md:text-5xl">
                  Advice for Your Next Decision
                </h1>
                <p className="mt-4 font-sans text-base font-normal leading-relaxed text-[#1a1a18] md:max-w-[62ch]">
                  Personalized wealth management and financial planning for
                  individuals, families, business owners, and professionals
                  across Greater Boston.
                </p>
                <div className="mt-6">
                  <button
                    type="button"
                    data-open-quote="Private Consultation"
                    data-quote-mode="book"
                    data-track-label="hero_request_consultation"
                    className="inline-flex items-center gap-2 rounded-[8px] bg-[#6e1f2a] px-6 py-3 font-sans text-sm font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[#6e1f2a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf7f0] focus-visible:outline-none"
                  >
                    Schedule a Private Consultation
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
              <div className="hidden md:col-span-4 md:block" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
