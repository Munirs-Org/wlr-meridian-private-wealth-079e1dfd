"use client";

import { Check, ChevronRight } from "lucide-react";

export default function BlogHero() {
  return (
    <section
      data-analytics-section="hero"
      aria-labelledby="blog-hero-heading"
      className="wlr-bg-editorial-rules bg-background pt-0 pb-12"
    >
      <div className="relative">
        {/* Edge-to-edge photo behind the upper edge of the panel */}
        <div className="relative h-[280px] w-full overflow-hidden md:h-[380px]">
          <img
            src="/assets/images/blog__hero__background.jpg"
            alt="The Massachusetts State House framed by brick buildings in Boston"
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className="h-full w-full object-cover"
          />
          {/* Directional scrim: soft dark edge at the top fading to transparent */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#1a1a18]/40 to-transparent"
          />
        </div>

        {/* Centered opaque warm-paper panel overlapping the photo's lower edge */}
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="relative z-10 -mt-24 border border-border bg-[#faf7f0] p-8 shadow-none md:-mt-32 md:p-12">
            <p className="font-sans text-sm font-medium text-[#6e1f2a]">
              Meridian Private Wealth
            </p>
            <h1
              id="blog-hero-heading"
              className="mt-3 max-w-[15ch] font-serif text-4xl font-bold leading-tight text-[#1a1a18] md:text-5xl"
            >
              Wealth Management Blog
            </h1>
            <div aria-hidden="true" className="mt-4 h-0.5 w-16 bg-[#6e1f2a]" />
            <p className="mt-5 max-w-[60ch] font-sans text-base leading-relaxed text-[#1a1a18]">
              Perspectives from Boston on investing, retirement, and planning
              for the people and priorities that matter to you.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                data-open-quote="Private Consultation"
                data-quote-mode="book"
                data-track-label="hero_request_consultation"
                className="inline-flex items-center gap-2 rounded-[8px] bg-[#6e1f2a] px-6 py-3 font-sans text-sm font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[#6e1f2a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf7f0] focus-visible:outline-none"
              >
                Schedule a Private Consultation
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="inline-flex items-center gap-2 font-sans text-sm text-[#1a1a18]">
                <Check className="h-4 w-4 text-[#6e1f2a]" aria-hidden="true" />
                No obligation, simply a conversation
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
