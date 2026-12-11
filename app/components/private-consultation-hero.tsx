import Link from "next/link";

export default function PrivateConsultationHero() {
  return (
    <section
      data-analytics-section="hero"
      className="wlr-bg-editorial-rules bg-background pt-6 pb-12 lg:pt-8"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center lg:gap-12 lg:min-h-[min(85svh,calc(100svh-var(--site-header-height)))]">
          <div className="min-w-0">
            <p className="font-dm-sans text-sm font-medium text-[#6e1f2a]">
              Private Consultation
            </p>
            <div className="mt-3 h-px w-16 bg-[#6e1f2a]" aria-hidden="true" />
            <h1 className="mt-5 font-merriweather text-4xl font-bold leading-[1.12] tracking-tight text-balance text-[#1a1a18] md:text-5xl">
              Your First Conversation With Meridian
            </h1>
            <p className="mt-5 max-w-[39ch] font-dm-sans text-base font-normal leading-relaxed text-[#1a1a18]/80 md:text-lg">
              Meet with Meridian Private Wealth to discuss your goals,
              financial priorities, and the decisions ahead.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                data-open-quote="Private Consultation"
                data-quote-mode="book"
                data-track-label="hero_request_consultation"
                className="inline-flex min-h-11 items-center justify-center rounded-[8px] bg-[#6e1f2a] px-6 font-dm-sans text-base font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[#5a1822] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6e1f2a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf7f0]"
              >
                Schedule a Private Consultation
              </button>
              <Link
                href="/contact"
                data-track-label="hero_contact"
                className="inline-flex min-h-11 items-center font-dm-sans text-base font-medium text-[#1a1a18] underline decoration-[#dcd5c4] underline-offset-4 transition-colors hover:decoration-[#6e1f2a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6e1f2a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf7f0]"
              >
                Contact Meridian
              </Link>
            </div>
          </div>
          <div className="min-w-0">
            <div className="relative overflow-hidden rounded-[14px] border border-[#dcd5c4] bg-[#f1ece0]">
              <img
                src="/assets/images/private-consultation__hero__background.jpg"
                alt="Massachusetts State House viewed from Beacon Street in Boston"
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                className="aspect-[4/5] w-full object-cover lg:aspect-[1/1]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
