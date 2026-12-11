"use client";

export default function WlrTemplatesAdvisoryServicesConsultationCta() {
  function openQuote() {
    window.dispatchEvent(
      new CustomEvent("wlr:open-quote", { detail: { mode: "book" } })
    );
  }

  return (
    <section
      data-analytics-section="consultation-cta"
      aria-labelledby="advisory-consultation-heading"
      className="w-full bg-[var(--primary)] text-[var(--primary-foreground)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-12 md:px-12">
        <div className="grid grid-cols-1 justify-items-center gap-6 text-center">
          <h2
            id="advisory-consultation-heading"
            className="font-serif text-3xl font-semibold leading-tight md:text-4xl"
          >
            Let&rsquo;s Talk About Your Goals
          </h2>
          <p className="max-w-xl font-sans text-base font-normal leading-relaxed">
            Tell us what you&rsquo;re planning for and see whether Meridian is a
            fit.
          </p>
          <button
            type="button"
            data-open-quote
            data-track-label="cta_schedule_consultation"
            onClick={openQuote}
            className="inline-flex items-center justify-center rounded-[8px] bg-[var(--primary-foreground)] px-6 py-3 font-sans text-base font-medium text-[var(--primary)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
          >
            Schedule a Private Consultation
          </button>
        </div>
      </div>
    </section>
  );
}
