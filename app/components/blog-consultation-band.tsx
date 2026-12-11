"use client";

import Link from "next/link";

export default function BlogConsultationBand() {
  return (
    <section
      aria-labelledby="blog-consultation-heading"
      className="w-full bg-[var(--primary)] py-12 text-[var(--primary-foreground)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 text-center">
          <h2
            id="blog-consultation-heading"
            className="font-serif font-bold text-3xl leading-tight"
          >
            Bring Your Questions to Meridian
          </h2>
          <p className="mx-auto max-w-2xl font-sans font-normal text-base leading-relaxed">
            Talk with a Boston advisor about your priorities and where to start.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              data-open-quote
              data-track-label="blog_request_consultation"
              className="inline-flex min-h-11 items-center justify-center rounded-[8px] bg-[var(--primary)] px-6 py-3 font-sans font-medium text-[var(--primary-foreground)] ring-1 ring-inset ring-[var(--primary-foreground)]/40 transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-foreground)]"
            >
              Schedule a Private Consultation
            </button>
            <Link
              href="/contact"
              data-track-label="blog_contact"
              className="inline-flex min-h-11 items-center justify-center rounded-[8px] border border-[var(--primary-foreground)]/50 px-6 py-3 font-sans font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary-foreground)]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-foreground)]"
            >
              Contact Meridian
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
