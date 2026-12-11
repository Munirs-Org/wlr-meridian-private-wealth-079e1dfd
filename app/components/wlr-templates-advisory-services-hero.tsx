import Link from "next/link";

const HERO_IMAGE =
  "/assets/images/01-643028vz1uhzjmiqahwmifvukpv-j5wq9nyx1wunbykwcnopp-1ynj09a84sfaocd6u80chmvabgcmqwjmbpddyq9g48i22zrgudyvscotkjbhgpnp0slp0s9zonysve-bqa-cr2hlapxmptot6tbr1iuwl8qwck4zrkt-rzme7dysws0k8o5smt2kg6c7mo-3d5d08e38388.jpg";

export default function WlrTemplatesAdvisoryServicesHero() {
  return (
    <section
      data-analytics-section="hero"
      aria-labelledby="advisory-services-hero-heading"
      className="wlr-bg-editorial-rules relative w-full bg-[#faf7f0] pt-0 pb-12"
    >
      {/* Edge-to-edge photograph directly below the shared header */}
      <div className="relative h-[46svh] min-h-[280px] w-full overflow-hidden md:h-[52svh]">
        <img
          src={HERO_IMAGE}
          alt=""
          loading="eager"
          decoding="sync"
          className="absolute inset-0 h-full w-full object-cover object-[center_35%]"
        />
        {/* Directional scrim: bottom edge fades toward the paper panel, focal point stays clear */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[#faf7f0]"
        />
      </div>

      {/* Opaque paper panel overlapping the photo's lower edge */}
      <div className="mx-auto -mt-16 max-w-7xl px-6 md:-mt-24 md:px-12">
        <div className="relative z-10 rounded-xl border border-[#dcd5c4] bg-[#faf7f0] p-6 shadow-[0_1px_2px_rgba(26,26,24,0.06)] md:p-10">
          <div className="grid grid-cols-1 items-end gap-6 md:grid-cols-12">
            <div className="min-w-0 md:col-span-8">
              <p className="font-sans text-sm font-medium text-[#6e1f2a]">
                Meridian Private Wealth
              </p>
              <div className="mt-3 h-[3px] w-12 rounded-full bg-[#6e1f2a]" aria-hidden="true" />
              <h1
                id="advisory-services-hero-heading"
                className="mt-4 font-serif text-4xl font-semibold leading-tight text-[#1a1a18] md:max-w-[18ch] md:text-5xl"
              >
                Private Wealth Management
              </h1>
              <p className="mt-4 max-w-[52ch] font-sans text-base font-normal leading-relaxed text-[#1a1a18]">
                Meridian Private Wealth helps Greater Boston clients connect
                investment decisions, retirement planning, and the goals they
                have for their wealth.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  data-open-quote="Private Wealth Management"
                  data-quote-mode="book"
                  data-track-label="hero_request_consultation"
                  className="inline-flex items-center justify-center rounded-lg bg-[#6e1f2a] px-6 py-3 font-sans text-sm font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[#6e1f2a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf7f0] focus-visible:outline-none"
                >
                  Schedule a Private Consultation
                </button>
                <Link
                  href="/private-consultation"
                  data-track-label="hero_learn_more"
                  className="font-sans text-sm font-medium text-[#6e1f2a] underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-[#6e1f2a] focus-visible:ring-offset-2 focus-visible:outline-none"
                >
                  What to expect
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
