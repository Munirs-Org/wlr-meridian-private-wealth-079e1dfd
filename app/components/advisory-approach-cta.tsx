import Link from "next/link";
import { Phone } from "lucide-react";

export default function AdvisoryApproachCta() {
  return (
    <section
      id="consultation-cta"
      data-analytics-section="advisory-approach-cta"
      aria-labelledby="consultation-cta-heading"
      className="wlr-bg-editorial-rules w-full bg-[var(--primary)] py-12 text-[var(--primary-foreground)]"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <div className="grid grid-cols-1 justify-items-center gap-4 text-center">
          <p className="font-sans text-xs font-semibold uppercase tracking-widest text-[var(--primary-foreground)]/80">
            Private Consultation
          </p>
          <h2
            id="consultation-cta-heading"
            className="text-balance font-serif text-2xl font-normal leading-snug md:text-3xl"
          >
            Begin With a Conversation
          </h2>
          <p className="max-w-[54ch] font-sans text-base font-normal leading-relaxed text-[var(--primary-foreground)]/90">
            Tell us what decisions are ahead and see whether our approach fits
            your needs.
          </p>
          <div className="mt-2 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
            <button
              type="button"
              data-open-quote
              data-track-label="cta_schedule_consultation"
              className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-[8px] bg-[var(--primary-foreground)] px-6 py-3 font-sans text-sm font-semibold text-[var(--primary)] transition-opacity duration-200 hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[var(--primary-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Schedule a Private Consultation
            </button>
            <Link
              href="/contact"
              data-track-label="cta_contact"
              className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-[8px] border border-[var(--primary-foreground)]/50 px-6 py-3 font-sans text-sm font-semibold text-[var(--primary-foreground)] transition-colors duration-200 hover:bg-[var(--primary-foreground)]/10 focus-visible:ring-2 focus-visible:ring-[var(--primary-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Contact Us
            </Link>
            <a
              href="tel:+16175550182"
              data-track-label="phone_call"
              className="inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap px-4 py-3 font-sans text-sm font-semibold text-[var(--primary-foreground)] underline-offset-4 transition-colors duration-200 hover:underline focus-visible:ring-2 focus-visible:ring-[var(--primary-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              <Phone aria-hidden="true" className="h-4 w-4" />
              +1 (617) 555-0182
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
