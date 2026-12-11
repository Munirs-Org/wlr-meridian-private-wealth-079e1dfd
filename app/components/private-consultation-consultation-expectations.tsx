import Link from "next/link";

const points = [
  {
    title: "The conversation",
    body: "Share the decisions that brought you here and ask how Meridian works with clients.",
  },
  {
    title: "Your priorities",
    body: "Talk through goals for your investments, retirement, or family.",
  },
  {
    title: "A practical next step",
    body: "Discuss whether Meridian’s planning approach fits what you need.",
  },
];

export default function PrivateConsultationConsultationExpectations() {
  return (
    <section
      aria-labelledby="consultation-expectations-heading"
      className="w-full bg-[var(--color-background)] py-12"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7 min-w-0">
            <p className="font-dm-sans text-sm font-medium text-[var(--color-primary)]">
              What to Expect
            </p>
            <h2
              id="consultation-expectations-heading"
              className="mt-3 font-merriweather text-2xl font-bold leading-tight text-[var(--color-foreground)] md:text-3xl"
            >
              Explore Wealth Management Private Consultation
            </h2>
            <p className="mt-4 max-w-prose font-dm-sans text-base font-normal leading-relaxed text-[var(--color-foreground)]">
              Start with what matters to you and find out how Meridian approaches
              financial planning.
            </p>

            <ul className="mt-8 space-y-6">
              {points.map((point) => (
                <li key={point.title} className="min-w-0">
                  <span
                    aria-hidden="true"
                    className="block h-px w-12 bg-[var(--color-primary)]"
                  />
                  <h3 className="mt-3 font-merriweather text-lg font-bold leading-snug text-[var(--color-foreground)]">
                    {point.title}
                  </h3>
                  <p className="mt-1 max-w-prose font-dm-sans text-base font-normal leading-relaxed text-[var(--color-foreground)]">
                    {point.body}
                  </p>
                </li>
              ))}
            </ul>

            <Link
              href="/advisory-approach"
              data-track-label="expectations_advisory_approach"
              className="mt-8 inline-block font-dm-sans text-base font-medium text-[var(--color-primary)] underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-background)]"
            >
              See Our Advisory Approach
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
