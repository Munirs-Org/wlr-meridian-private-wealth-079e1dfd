import Link from "next/link";

export default function AboutHero() {
  return (
    <section
      aria-labelledby="about-hero-heading"
      data-analytics-section="hero"
      className="wlr-bg-editorial-rules bg-background pt-8 pb-12 lg:pt-10"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:items-center lg:gap-12 lg:min-h-[min(620px,calc(100svh-var(--site-header-height,80px)))]">
          <div className="min-w-0">
            <p className="font-dm-sans font-medium text-sm text-[#6e1f2a]">
              Meridian Private Wealth
            </p>
            <h1
              id="about-hero-heading"
              className="font-merriweather font-bold text-balance text-3xl leading-tight text-[#1a1a18] sm:text-5xl lg:text-[clamp(3rem,4.4vw,3.5rem)]"
            >
              About Meridian Private Wealth
            </h1>
            <div aria-hidden="true" className="mt-4 h-[3px] w-16 rounded-full bg-[#6e1f2a]" />
            <p className="font-dm-sans font-normal mt-6 max-w-[48ch] text-base leading-relaxed text-[#1a1a18] lg:text-lg">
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
                className="inline-flex items-center justify-center rounded-[8px] bg-[#6e1f2a] px-6 py-3 font-dm-sans text-sm font-medium text-[var(--primary-foreground)] focus-visible:ring-2 focus-visible:ring-[#6e1f2a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf7f0]"
              >
                Schedule a Private Consultation
              </button>
              <Link
                href="/private-consultation"
                data-track-label="hero_learn_more"
                className="font-dm-sans text-sm font-medium text-[#6e1f2a] underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-[#6e1f2a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf7f0] rounded-[6px]"
              >
                What to expect
              </Link>
            </div>
            <noscript>
              <Link
                href="/private-consultation"
                className="mt-4 inline-block font-dm-sans text-sm text-[#6e1f2a] underline"
              >
                Book a private consultation
              </Link>
            </noscript>
          </div>
          <div className="min-w-0">
            <div className="mx-auto aspect-square w-full max-w-[400px] overflow-hidden rounded-[12px] border border-[#dcd5c4] bg-[#f1ece0]">
              <img
                src="/assets/images/about__hero__background.jpg"
                alt="Massachusetts State House and surrounding streetscape in Boston"
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                width={800}
                height={800}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
