import { ArrowRight } from "lucide-react";

export default function ContactHero() {
  return (
    <section
      data-analytics-section="hero"
      className="wlr-bg-editorial-rules bg-background pt-8 pb-12"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 md:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center lg:gap-12 lg:min-h-[min(560px,calc(100svh-var(--site-header-height)))]">
          <div className="min-w-0">
            <p className="font-dm-sans text-sm font-medium uppercase tracking-wide text-[#6e1f2a]">
              Boston, Massachusetts
            </p>
            <h1 className="mt-3 font-merriweather text-[clamp(1.75rem,4.2vw,3.5rem)] font-bold leading-[1.12] tracking-tight text-balance text-[#1a1a18]">
              Contact Meridian Private Wealth
            </h1>
            <div aria-hidden="true" className="mt-5 h-[3px] w-16 bg-[#6e1f2a]" />
            <p className="mt-5 max-w-[48ch] font-dm-sans text-base font-normal leading-relaxed text-[#1a1a18] md:text-lg">
              Talk with our Boston advisory team about investment strategy,
              retirement planning, or the financial decisions ahead.
            </p>
            <div className="mt-8">
              <button
                type="button"
                aria-haspopup="dialog"
                data-open-quote="Private Consultation"
                data-quote-mode="book"
                data-track-label="hero_request_consultation"
                className="inline-flex items-center gap-2 rounded-[8px] bg-[#6e1f2a] px-6 py-3 font-dm-sans text-base font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6e1f2a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf7f0]"
              >
                Request a Private Consultation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
          <div className="min-w-0">
            <div className="overflow-hidden rounded-[14px] border border-[#dcd5c4] bg-[#f1ece0]">
              <img
                src="/assets/images/contact__hero__background.jpg"
                alt="Massachusetts State House overlooking Beacon Street in Boston"
                loading="eager"
                decoding="sync"
                className="aspect-[4/5] w-full object-cover lg:aspect-square"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
