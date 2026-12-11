import { CalendarCheck } from "lucide-react";

export default function AdvisoryApproachHero() {
  return (
    <section
      data-analytics-section="hero"
      className="wlr-bg-editorial-rules bg-background pt-6 pb-12 md:pt-8"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <div className="grid grid-cols-1 justify-items-center gap-4 md:gap-5 text-center">
          <p className="font-sans text-xs font-semibold uppercase tracking-widest text-[#6e1f2a]">
            Meridian Private Wealth
          </p>
          <h1 className="max-w-[18ch] text-balance font-serif text-4xl font-normal leading-tight text-[#1a1a18] md:text-5xl">
            How We Advise Clients
          </h1>
          <div aria-hidden="true" className="h-px w-16 bg-[#6e1f2a]" />
          <p className="max-w-[52ch] text-pretty font-sans text-base font-normal leading-relaxed text-[#1a1a18]">
            From Boston, we help you connect long-term investment decisions
            with retirement, estate, and tax planning priorities.
          </p>
          <button
            type="button"
            data-open-quote="Private Consultation"
            data-quote-mode="book"
            data-track-label="hero_request_consultation"
            className="inline-flex items-center gap-2 rounded-[8px] bg-[#6e1f2a] px-6 py-3 font-sans text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[#5a1822] focus-visible:ring-2 focus-visible:ring-[#6e1f2a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf7f0] focus-visible:outline-none"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            Schedule a Private Consultation
          </button>
          <figure className="mt-2 w-full max-w-[34rem]">
            <div className="overflow-hidden rounded-[14px] border border-[#dcd5c4] bg-white">
              <img
                src="/assets/images/our-approach__hero__background.jpg"
                alt="A stone tower of the Longfellow Bridge above the Charles River"
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 font-sans text-xs text-[#1a1a18]/70">
              The Longfellow Bridge over the Charles River, Boston
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
