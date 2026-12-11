"use client";

import Link from "next/link";

export default function WlrTemplatesServiceAreasConsultationCta() {
  return (
    <section
      data-analytics-section="consultation-cta"
      className="w-full bg-[var(--color-surface-alt)] py-12"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.65fr_1fr] gap-8">
          <div aria-hidden="true" className="hidden lg:block" />
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8 md:p-10">
            <h2 className="font-serif font-semibold text-3xl leading-tight text-[var(--color-foreground)]">
              Start With a Conversation
            </h2>
            <p className="mt-3 font-sans font-normal text-base leading-relaxed text-[var(--color-foreground)]">
              Tell us what you want to plan for and find out how we can help.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                data-open-quote
                data-track-label="cta_schedule_consultation"
                className="inline-flex items-center justify-center rounded-lg bg-[var(--color-primary)] px-6 py-3 font-sans font-medium text-base text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2"
              >
                Schedule a Private Consultation
              </button>
              <Link
                href="/contact"
                data-track-label="cta_contact_firm"
                className="inline-flex items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-6 py-3 font-sans font-medium text-base text-[var(--color-foreground)] transition-colors hover:bg-[var(--color-surface-alt)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2"
              >
                Contact the Firm
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
