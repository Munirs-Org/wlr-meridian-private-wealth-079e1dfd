export default function WealthManagementHero() {
  return (
    <section
      data-analytics-section="hero"
      className="wlr-bg-editorial-rules bg-background pt-6 pb-12 lg:pt-8"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-12 lg:items-center lg:min-h-[min(85svh,calc(100svh-var(--site-header-height)))]">
          <div className="min-w-0">
            <p className="font-dm-sans text-xs font-medium uppercase tracking-widest text-[#6e1f2a]">
              Meridian Private Wealth
            </p>
            <h1 className="mt-4 font-merriweather text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
              Private Wealth Management in Boston
            </h1>
            <div aria-hidden="true" className="mt-5 h-[3px] w-16 bg-[#6e1f2a]" />
            <p className="mt-6 font-dm-sans text-base font-normal leading-relaxed text-foreground max-w-[46ch]">
              We help individuals, families, and business owners align their
              investments and financial plans with what matters most to them.
            </p>
            <div className="mt-8">
              <button
                type="button"
                data-open-quote="Private Wealth Management"
                data-quote-mode="book"
                data-track-label="hero_request_consultation"
                className="inline-flex items-center justify-center rounded-[8px] bg-[var(--primary)] px-6 py-3 font-dm-sans text-sm font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[#6e1f2a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf7f0] focus-visible:outline-none"
              >
                Schedule a Private Consultation
              </button>
              <noscript>
                <a
                  href="/private-consultation"
                  className="ml-4 font-dm-sans text-sm font-medium text-[#6e1f2a] underline underline-offset-4"
                >
                  Schedule a Private Consultation
                </a>
              </noscript>
            </div>
          </div>
          <figure className="min-w-0 m-0">
            <div className="overflow-hidden rounded-[14px] border border-[#dcd5c4] bg-[#f1ece0]">
              <img
                src="/assets/images/advisory-services__hero__background.jpg"
                alt="Historic brick rowhouses along a Beacon Hill street in Boston"
                width={900}
                height={900}
                loading="eager"
                decoding="sync"
                className="aspect-square h-auto w-full object-cover"
              />
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
