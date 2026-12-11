export default function HomeHero() {
  return (
    <section
      data-analytics-section="hero"
      className="wlr-bg-editorial-rules border-b border-[#dcd5c4] bg-[#faf7f0] pt-8 pb-12 lg:pt-10"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-6 lg:min-h-[min(36rem,calc(100svh-var(--site-header-height)))] lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:gap-12">
          <div className="min-w-0">
            <p className="font-sans text-xs font-medium tracking-wider text-[#6e1f2a] uppercase">
              Meridian Private Wealth
            </p>
            <h1 className="mt-4 font-serif text-[clamp(2.25rem,5.2vw,4.75rem)] leading-[1.06] tracking-tight text-[#1a1a18] text-balance">
              Wealth Management in Boston
            </h1>
            <div className="mt-5 h-[3px] w-16 bg-[#6e1f2a]" aria-hidden="true" />
            <p className="mt-6 max-w-[45ch] font-sans text-base leading-relaxed text-[#1a1a18] md:text-lg">
              Connect your investments, retirement plans, and family priorities
              with advice shaped around your goals.
            </p>
            <div className="mt-8">
              <button
                type="button"
                data-open-quote="Private Consultation"
                data-quote-mode="book"
                data-track-label="hero_request_consultation"
                className="inline-flex items-center justify-center rounded-[8px] bg-[#6e1f2a] px-6 py-3 font-sans text-sm font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[#6e1f2a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf7f0] focus-visible:outline-none"
              >
                Schedule a Private Consultation
              </button>
              <noscript>
                <a
                  href="/private-consultation"
                  className="ml-4 inline-flex items-center font-sans text-sm font-medium text-[#6e1f2a] underline"
                >
                  Or visit the consultation page
                </a>
              </noscript>
            </div>
          </div>
          <div className="min-w-0 lg:justify-self-end">
            <div className="w-full max-w-[29rem] overflow-hidden rounded-[12px] border border-[#dcd5c4] bg-[#f1ece0]">
              <img
                src="/assets/images/01-643028vz1uhzjmiqahwmifvukpv-j5wq9nyx1wunbykwcnopp-1ynj09a84sfaocd6u80chmvabgcmqwjmbpddyq9g48i22zrgudyvscotkjbhgpnp0slp0s9zonysve-bqa-cr2hlapxmptot6tbr1iuwl8qwck4zrkt-rzme7dysws0k8o5smt2kg6c7mo-3d5d08e38388.jpg"
                alt="Massachusetts State House overlooking Boston Common"
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                className="aspect-square h-auto w-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
