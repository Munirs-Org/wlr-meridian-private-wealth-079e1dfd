import Link from "next/link";

const HERO_IMAGE =
  "/assets/images/01-643028vz1uhzjmiqahwmifvukpv-j5wq9nyx1wunbykwcnopp-1ynj09a84sfaocd6u80chmvabgcmqwjmbpddyq9g48i22zrgudyvscotkjbhgpnp0slp0s9zonysve-bqa-cr2hlapxmptot6tbr1iuwl8qwck4zrkt-rzme7dysws0k8o5smt2kg6c7mo-3d5d08e38388.jpg";

export default function WlrTemplatesServiceAreasHero() {
  return (
    <section
      data-analytics-section="hero"
      className="wlr-bg-editorial-rules bg-background pt-6 pb-12"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 gap-8 lg:grid-cols-[1.08fr_1fr] lg:items-center lg:gap-12 lg:min-h-[calc(100svh-var(--site-header-height))]">
          <div className="min-w-0">
            <p className="font-sans font-medium text-sm tracking-wide text-[#6e1f2a]">
              Meridian Private Wealth
            </p>
            <h1 className="mt-3 font-serif font-semibold text-balance text-[clamp(1.75rem,4vw,3.5rem)] leading-[1.1] tracking-tight text-[#1a1a18]">
              Wealth Management in Boston
            </h1>
            <p className="mt-5 max-w-prose font-sans font-normal text-base leading-relaxed text-[#1a1a18]">
              Personalized investment and financial planning for individuals,
              families, business owners and professionals in Boston.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                data-open-quote="Private Consultation"
                data-quote-mode="book"
                data-track-label="hero_request_consultation"
                className="inline-flex items-center justify-center rounded-[8px] bg-[#6e1f2a] px-6 py-3 font-sans font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[#6e1f2a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf7f0]"
              >
                Schedule a Private Consultation
              </button>
              <Link
                href="/private-consultation"
                data-track-label="hero_learn_more"
                className="font-sans font-medium text-[#6e1f2a] underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-[#6e1f2a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf7f0]"
              >
                How a consultation works
              </Link>
            </div>
          </div>
          <div className="min-w-0">
            <div className="relative aspect-square w-full overflow-hidden rounded-[14px] border border-[#dcd5c4] bg-[#f1ece0] lg:max-h-[calc(100svh-var(--site-header-height)-6rem)]">
              <img
                src={HERO_IMAGE}
                alt="Historic Boston architecture in warm daylight"
                width={900}
                height={900}
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
