export default function PrivateConsultationConsultationCta() {
  return (
    <section
      data-analytics-section="cta"
      aria-labelledby="consultation-cta-heading"
      className="w-full bg-[var(--color-neutral-dark)] py-12 text-[var(--color-neutral-dark-foreground)]"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 justify-items-center gap-6 px-6 text-center md:px-12">
        <h2
          id="consultation-cta-heading"
          className="font-[family-name:var(--font-display)] text-3xl font-bold leading-tight md:text-4xl"
        >
          Find a Time to Talk
        </h2>
        <p className="max-w-prose font-[family-name:var(--font-body)] text-base font-normal leading-relaxed">
          Tell us when you&rsquo;re available for a private conversation.
        </p>
        <div className="flex w-full flex-col items-center justify-center gap-4 sm:flex-row">
          <button
            type="button"
            data-open-quote
            data-track-label="cta_schedule_consultation"
            className="inline-flex min-h-11 items-center justify-center rounded-[8px] bg-[var(--color-primary)] px-6 py-3 font-[family-name:var(--font-body)] text-base font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-neutral-dark)]"
          >
            Schedule a Private Consultation
          </button>
          <a
            href="/contact"
            data-track-label="cta_contact"
            className="inline-flex min-h-11 items-center justify-center rounded-[8px] border border-[var(--color-border)] px-6 py-3 font-[family-name:var(--font-body)] text-base font-medium text-[var(--color-neutral-dark-foreground)] transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-neutral-dark)]"
          >
            Contact Us Instead
          </a>
        </div>
        <a
          href="tel:+16175550182"
          data-track-label="phone_call"
          className="font-[family-name:var(--font-body)] text-sm font-medium underline underline-offset-4 hover:opacity-80"
        >
          Or call +1 (617) 555-0182
        </a>
      </div>
    </section>
  );
}
