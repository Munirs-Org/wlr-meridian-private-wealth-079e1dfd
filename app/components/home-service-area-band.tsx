import Link from "next/link";

const areas: { label: string; href: string; primary?: boolean }[] = [
  {
    label: "Boston, Massachusetts, United States",
    href: "/service-areas/boston-massachusetts-united-states",
    primary: true,
  },
  { label: "Cambridge", href: "/service-areas/cambridge" },
  { label: "Brookline", href: "/service-areas/brookline" },
  { label: "Newton", href: "/service-areas/newton" },
  { label: "Wellesley", href: "/service-areas/wellesley" },
  { label: "Lexington", href: "/service-areas/lexington" },
  { label: "Concord", href: "/service-areas/lexington" },
  { label: "Winchester", href: "/service-areas/boston-massachusetts-united-states" },
  { label: "Massachusetts", href: "/service-areas/massachusetts" },
];

export default function HomeServiceAreaBand() {
  return (
    <section
      data-analytics-section="service-area"
      aria-labelledby="service-area-heading"
      className="w-full bg-[var(--color-surface-alt)] py-12"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6">
          <div>
            <p className="font-sans text-xs font-medium uppercase tracking-wider text-[var(--color-primary)]">
              Where We Work
            </p>
            <h2
              id="service-area-heading"
              className="mt-2 font-serif font-bold text-2xl md:text-3xl text-[var(--color-foreground)]"
            >
              Based in Boston, Serving Greater Boston
            </h2>
            <p className="mt-3 max-w-2xl font-sans text-base font-normal leading-relaxed text-[var(--color-foreground)]/80">
              Personalized guidance for individuals, families, business owners,
              and professionals across Greater Boston.
            </p>
          </div>

          <ul className="flex flex-wrap gap-2.5">
            {areas.map((area) => (
              <li key={area.label}>
                <Link
                  href={area.href}
                  data-track-action="service_area_click"
                  data-track-label={`area_${area.label.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                  className={
                    area.primary
                      ? "inline-flex items-center rounded-full border border-[var(--color-primary)] bg-[var(--color-primary)]/10 px-4 py-1.5 font-sans text-sm font-medium text-[var(--color-primary)] transition-colors hover:bg-[var(--color-primary)]/20 focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:outline-none"
                      : "inline-flex items-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-1.5 font-sans text-sm font-normal text-[var(--color-foreground)] transition-colors hover:border-[var(--color-primary)]/40 focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:outline-none"
                  }
                >
                  {area.label}
                </Link>
              </li>
            ))}
          </ul>

          <div>
            <Link
              href="/service-areas"
              data-track-label="service_area_view_all"
              className="inline-flex items-center gap-1.5 font-sans text-sm font-medium text-[var(--color-primary)] underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:outline-none"
            >
              View service areas
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
