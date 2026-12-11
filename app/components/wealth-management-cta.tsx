"use client";

import Link from "next/link";

export default function WealthManagementCta() {
  return (
    <section
      id="consultation"
      data-analytics-section="wealth-management-cta"
      className="w-full bg-[var(--primary)] py-12"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="rounded-[12px] border border-white/25 bg-white/5 px-6 py-10 md:px-12 md:py-12">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,1fr)_auto]">
            <div>
              <h2 className="font-merriweather text-2xl font-bold text-white md:text-3xl">
                Talk Through Your Priorities
              </h2>
              <p className="mt-3 max-w-xl font-dm-sans text-base font-normal leading-relaxed text-white/85">
                Tell us what you are planning for and find out how Meridian can
                help.
              </p>
            </div>
            <div className="flex flex-col items-start gap-3 md:items-end">
              <button
                type="button"
                data-open-quote
                data-track-label="wealth_management_cta_schedule_consultation"
                className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-[8px] bg-[var(--primary-foreground)] px-6 py-3 font-dm-sans text-sm font-medium text-[var(--primary)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
              >
                Schedule a Private Consultation
              </button>
              <Link
                href="/contact"
                data-track-label="wealth_management_cta_contact"
                className="inline-flex items-center gap-1.5 font-dm-sans text-sm font-medium text-white underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Or send us a message
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
