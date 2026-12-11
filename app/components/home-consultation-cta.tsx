export default function HomeConsultationCta() {
  return (
    <section
      data-analytics-section="home-consultation-cta"
      aria-labelledby="home-consultation-cta-heading"
      className="w-full border-t border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-12 md:px-12">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-10">
          <div>
            <h2
              id="home-consultation-cta-heading"
              className="font-serif text-2xl font-bold leading-snug text-[var(--primary-foreground)] md:text-3xl"
            >
              Start With What&rsquo;s on Your Mind
            </h2>
            <p className="mt-3 max-w-xl font-sans text-base font-normal leading-relaxed text-[var(--primary-foreground)]/90">
              Talk with Meridian about the financial decisions you&rsquo;re facing.
            </p>
          </div>
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              data-open-quote
              data-track-label="home_cta_schedule_consultation"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-md bg-[var(--primary-foreground)] px-6 py-3 font-sans text-sm font-medium text-[var(--primary)] transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[var(--primary-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Schedule a Private Consultation
            </button>
            <a
              href="/private-consultation"
              data-track-label="home_cta_consultation_page"
              className="inline-flex items-center gap-1.5 font-sans text-sm font-medium text-[var(--primary-foreground)] underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-[var(--primary-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Or visit the consultation page
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
