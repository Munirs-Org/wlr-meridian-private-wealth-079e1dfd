import Link from "next/link";

export default function AboutConsultationCta() {
  return (
    <section
      aria-labelledby="about-cta-heading"
      className="w-full bg-[var(--primary)] text-[var(--primary-foreground)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12 py-12">
        <div className="grid grid-cols-1 justify-items-center gap-6 text-center">
          <h2
            id="about-cta-heading"
            className="font-merriweather font-bold text-balance text-2xl md:text-3xl text-[var(--primary-foreground)]"
          >
            Let’s Talk About Your Financial Goals
          </h2>
          <p className="font-dm-sans font-normal text-base leading-relaxed max-w-xl text-[var(--primary-foreground)]">
            Book a private consultation or send us a question.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              data-open-quote
              data-track-label="about_request_consultation"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-[var(--primary-foreground)] px-6 py-3 font-dm-sans text-sm font-medium text-[var(--primary)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Schedule a Private Consultation
            </button>
            <Link
              href="/contact"
              data-track-label="about_contact"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] border border-[var(--primary-foreground)] px-6 py-3 font-dm-sans text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary-foreground)]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
