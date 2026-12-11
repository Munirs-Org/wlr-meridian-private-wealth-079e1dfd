import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";

const communities = [
  "Boston, Massachusetts, United States",
  "Cambridge",
  "Brookline",
  "Newton",
  "Wellesley",
  "Lexington",
  "Concord",
  "Winchester, Massachusetts",
];

export default function ServiceAreasRegionalDirectory() {
  return (
    <section
      id="explore-service-areas"
      aria-labelledby="explore-service-areas-heading"
      data-analytics-section="explore-service-areas"
      className="wlr-bg-editorial-rules w-full bg-surface py-12"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="font-sans text-xs font-semibold uppercase tracking-wide text-[#6e1f2a]">
          Where We Work
        </p>
        <h2
          id="explore-service-areas-heading"
          className="mt-2 max-w-3xl font-serif text-2xl font-bold leading-tight text-[#1a1a18] md:text-4xl"
        >
          Explore Wealth Management Service Areas
        </h2>
        <p className="mt-3 max-w-2xl font-sans text-base leading-relaxed text-[#1a1a18]/80">
          Meridian Private Wealth serves clients in Boston, nearby communities,
          and across Massachusetts.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="min-w-0">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#dcd5c4] bg-[#f1ece0]">
              <img
                src="/assets/images/service-areas__product-grid__card-image.jpg"
                alt="Brick row houses along a Beacon Hill street in Boston"
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover"
              />
            </div>
            <p className="mt-4 font-sans text-base leading-relaxed text-[#1a1a18]/80">
              From our work with clients in Boston and the surrounding
              communities, we bring a local understanding to the financial
              decisions that shape a life here: selling a business, funding
              education, planning a retirement, and coordinating an estate.
              Wherever you are in Greater Boston, the same disciplined,
              transparent approach applies.
            </p>
          </div>

          <div className="min-w-0">
            <ul className="grid grid-cols-1 gap-x-10 sm:grid-cols-2">
              {communities.map((name) => (
                <li
                  key={name}
                  className="flex items-center gap-3 border-b border-[#dcd5c4] py-3 font-sans text-base text-[#1a1a18]"
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#6e1f2a]"
                  />
                  <span className="min-w-0">{name}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 font-sans text-sm leading-relaxed text-[#1a1a18]/70">
              These communities reflect where our clients live and work. If you
              are nearby and do not see your town listed, we are glad to talk.
            </p>
          </div>
        </div>

        <div className="mt-12">
          <DynamicPostFeed postTypeSlug="service-areas" limit={24} />
        </div>
      </div>
    </section>
  );
}
