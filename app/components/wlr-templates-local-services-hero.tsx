import Link from "next/link";

const HERO_IMAGE =
  "/assets/images/01-643028vz1uhzjmiqahwmifvukpv-j5wq9nyx1wunbykwcnopp-1ynj09a84sfaocd6u80chmvabgcmqwjmbpddyq9g48i22zrgudyvscotkjbhgpnp0slp0s9zonysve-bqa-cr2hlapxmptot6tbr1iuwl8qwck4zrkt-rzme7dysws0k8o5smt2kg6c7mo-3d5d08e38388.jpg";

export default function WlrTemplatesLocalServicesHero() {
  return (
    <section
      data-analytics-section="hero"
      className="wlr-bg-editorial-rules bg-background pt-6 md:pt-8 pb-12"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 lg:gap-12 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] items-center min-h-[85svh]">
          <div className="min-w-0">
            <p className="font-sans font-semibold text-sm text-[#6e1f2a] mb-4">
              Meridian Private Wealth
            </p>
            <div className="h-px w-16 bg-[#6e1f2a] mb-6" aria-hidden="true" />
            <h1 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight text-balance text-[#1a1a18]">
              Private Wealth Management in Boston
            </h1>
            <p className="mt-6 font-sans font-normal text-base lg:text-lg leading-relaxed text-[#1a1a18]/80 max-w-prose">
              Personalized investment management and financial planning for
              individuals, families, business owners and professionals across
              Greater Boston.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                data-open-quote="Private Wealth Management"
                data-quote-mode="book"
                data-track-label="hero_request_consultation"
                className="inline-flex items-center justify-center rounded-[8px] bg-[#6e1f2a] px-6 py-3 font-sans font-semibold text-base text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6e1f2a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf7f0]"
              >
                Schedule a Private Consultation
              </button>
              <Link
                href="/private-consultation"
                data-track-label="hero_learn_more"
                className="inline-flex items-center gap-2 font-sans font-semibold text-base text-[#6e1f2a] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6e1f2a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf7f0] rounded"
              >
                Learn more about the consultation
              </Link>
            </div>
          </div>
          <figure className="min-w-0">
            <div className="relative aspect-square w-full overflow-hidden rounded-[14px] border border-[#dcd5c4] bg-[#f1ece0]">
              <img
                src={HERO_IMAGE}
                alt="Civic architecture along a Greater Boston street"
                loading="eager"
                decoding="sync"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
