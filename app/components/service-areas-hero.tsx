import { ArrowRight } from "lucide-react";

export default function ServiceAreasHero() {
  return (
    <section
      data-analytics-section="hero"
      className="relative w-full overflow-hidden bg-[#1a1a18] text-white"
    >
      {/* Full-bleed documentary image, civic focal point on the right */}
      <div className="absolute inset-0">
        <img
          src="/assets/images/service-areas__hero__background.jpg"
          alt="Civic architecture and streetscape in Greater Boston"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          className="h-full w-full object-cover object-[70%_center] lg:object-right"
        />
        {/* Localized ink gradient on the left, stopping partway across */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#1a1a18]/95 via-[#1a1a18]/70 to-transparent lg:to-[#1a1a18]/0"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#1a1a18]/60 to-transparent"
        />
      </div>

      <div className="relative mx-auto flex min-h-0 w-full max-w-7xl flex-col justify-center px-6 py-16 md:px-12 lg:min-h-[85svh] lg:py-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="col-span-1 lg:col-span-7">
            <p className="font-sans text-xs font-semibold uppercase tracking-wide text-white/80">
              Meridian Private Wealth
            </p>
            <h1 className="mt-4 max-w-[16ch] font-serif text-3xl font-bold leading-tight text-white text-balance sm:text-4xl lg:text-6xl">
              Wealth Management Service Areas
            </h1>
            <p className="mt-5 max-w-[48ch] font-sans text-base leading-relaxed text-white/90">
              Personalized investment management and financial planning for
              individuals, families, business owners, and professionals across
              Greater Boston.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                data-open-quote="Private Consultation"
                data-quote-mode="book"
                data-track-label="hero_request_consultation"
                className="inline-flex items-center justify-center rounded-md bg-[var(--primary)] px-6 py-3 font-sans text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1a1a18]"
              >
                Schedule a Private Consultation
              </button>
              <a
                href="/service-areas"
                data-track-label="hero_explore_service_areas"
                className="inline-flex items-center gap-2 rounded-md border border-white/40 px-6 py-3 font-sans text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1a1a18]"
              >
                Explore Service Areas
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
          {/* Right-hand focal area kept free of text */}
          <div className="hidden lg:col-span-5 lg:block" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
