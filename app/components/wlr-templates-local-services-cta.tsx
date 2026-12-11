import Link from "next/link";
import { Phone } from "lucide-react";

export default function WlrTemplatesLocalServicesCta() {
  return (
    <section
      data-analytics-section="cta"
      aria-labelledby="local-services-cta-heading"
      className="w-full bg-[var(--color-neutral-dark)] py-12"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 justify-items-center gap-6 text-center">
          <h2
            id="local-services-cta-heading"
            className="font-serif font-bold text-2xl md:text-3xl leading-tight text-balance text-[var(--color-neutral-dark-foreground)]"
          >
            Begin With a Private Conversation
          </h2>
          <p className="font-sans font-normal text-base leading-relaxed max-w-xl text-[var(--color-neutral-dark-foreground)]">
            Tell us what you want to achieve and where you would like guidance.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              data-open-quote
              data-track-label="cta_schedule_consultation"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-[var(--color-primary)] px-6 py-3 font-sans font-semibold text-base text-[var(--primary-foreground)] transition-opacity duration-200 hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[var(--color-primary-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-neutral-dark)]"
            >
              Schedule a Private Consultation
            </button>
            <Link
              href="/contact"
              data-track-label="cta_contact"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] border border-[var(--color-border)] px-6 py-3 font-sans font-semibold text-base text-[var(--color-neutral-dark-foreground)] transition-opacity duration-200 hover:opacity-80 focus-visible:ring-2 focus-visible:ring-[var(--color-primary-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-neutral-dark)]"
            >
              Contact Us
            </Link>
            <a
              href="tel:+16175550182"
              data-track-label="phone_call"
              className="inline-flex items-center gap-2 font-sans font-semibold text-base text-[var(--color-neutral-dark-foreground)] underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-[var(--color-primary-foreground)] rounded-[6px]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              +1 (617) 555-0182
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
