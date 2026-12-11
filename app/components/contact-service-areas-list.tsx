import Link from "next/link";

const areas = [
  "Boston, Massachusetts, United States",
  "Cambridge",
  "Brookline",
  "Newton",
  "Wellesley",
  "Lexington",
  "Concord",
  "Winchester",
  "Massachusetts",
];

export default function ContactServiceAreasList() {
  return (
    <section
      id="areas-served"
      aria-labelledby="areas-served-heading"
      data-analytics-section="contact_service_areas"
      className="wlr-bg-editorial-rules bg-background py-12"
    >
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-12">
          {/* Left rail */}
          <div className="lg:border-r lg:border-border lg:pr-12">
            <p className="font-dm-sans text-sm font-medium uppercase tracking-wide text-[#6e1f2a]">
              Coverage
            </p>
            <h2
              id="areas-served-heading"
              className="mt-2 font-merriweather text-2xl font-bold leading-tight text-[#1a1a18] md:text-3xl"
            >
              Areas We Serve
            </h2>
            <p className="mt-3 font-dm-sans text-base font-normal leading-relaxed text-[#1a1a18]/80">
              Based in Boston, serving clients across Massachusetts.
            </p>
            <Link
              href="/service-areas"
              data-track-label="contact_view_service_areas"
              className="mt-5 inline-flex items-center gap-2 font-dm-sans text-sm font-medium text-[#6e1f2a] underline underline-offset-4 transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6e1f2a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf7f0]"
            >
              View Service Areas
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          {/* Right: semantic list, two columns on desktop */}
          <div>
            <ul className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
              {areas.map((area) => (
                <li
                  key={area}
                  className="flex items-baseline gap-3 border-b border-border/70 pb-3 font-dm-sans text-base font-normal leading-relaxed text-[#1a1a18]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[#6e1f2a]"
                  />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 font-dm-sans text-sm font-normal leading-relaxed text-[#1a1a18]/70">
              This list describes our service coverage across Greater Boston,
              not branch office locations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
