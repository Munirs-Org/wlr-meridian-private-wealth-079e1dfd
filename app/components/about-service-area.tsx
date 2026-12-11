import Link from "next/link";

const serviceAreas = [
  { label: "Boston, Massachusetts", href: "/service-areas/boston-massachusetts-united-states" },
  { label: "Cambridge", href: "/service-areas/cambridge" },
  { label: "Brookline", href: "/service-areas/brookline" },
  { label: "Newton", href: "/service-areas/newton" },
  { label: "Wellesley", href: "/service-areas/wellesley" },
  { label: "Lexington", href: "/service-areas/lexington" },
  { label: "Concord", href: "/service-areas/lexington" },
  { label: "Winchester, Massachusetts", href: "/service-areas/lexington" },
];

export default function AboutServiceArea() {
  return (
    <section
      id="greater-boston"
      aria-labelledby="greater-boston-heading"
      className="w-full bg-[var(--color-surface-alt)] py-12"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:gap-12">
          <div>
            <p className="font-dm-sans text-sm font-medium text-[var(--color-primary)]">
              Greater Boston
            </p>
            <h2
              id="greater-boston-heading"
              className="font-merriweather mt-2 text-2xl font-bold text-[var(--color-foreground)] md:text-3xl"
            >
              Where We Work With Clients
            </h2>
          </div>
          <div>
            <p className="font-dm-sans text-base leading-relaxed text-[var(--color-foreground)]">
              We serve clients across Massachusetts, including Boston, Cambridge,
              Brookline, Newton, Wellesley, Lexington, Concord, and Winchester.
            </p>
            <ul className="mt-6 grid grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2">
              {serviceAreas.map((area) => (
                <li key={area.label}>
                  <Link
                    href={area.href}
                    data-track-action="service_area_click"
                    data-track-label={`area_${area.label.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                    className="font-dm-sans text-base text-[var(--color-foreground)] underline decoration-[var(--color-border)] underline-offset-4 transition-colors hover:text-[var(--color-primary)] focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:outline-none"
                  >
                    {area.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Link
                href="/service-areas"
                className="inline-flex items-center gap-2 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-2.5 font-dm-sans text-sm font-medium text-[var(--color-foreground)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:outline-none"
              >
                Explore Our Service Areas
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
