const principles = [
  {
    term: "Transparency",
    description: "Understand the reasoning behind a recommendation.",
  },
  {
    term: "Discipline",
    description: "Weigh decisions against your long-term goals.",
  },
  {
    term: "Personalized service",
    description: "Shape the plan around your circumstances.",
  },
];

export default function HomePrinciplesLedger() {
  return (
    <section
      id="advisory-principles"
      data-analytics-section="home-principles-ledger"
      className="wlr-bg-editorial-rules bg-surface py-12"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-12">
          <div>
            <p className="font-sans text-xs font-medium uppercase tracking-wider text-[#6e1f2a]">
              Our Principles
            </p>
            <h2 className="mt-3 font-serif text-2xl font-bold leading-tight text-[#1a1a18] md:text-3xl">
              What Guides Our Advice
            </h2>
          </div>

          <dl className="border-t border-[#dcd5c4]">
            {principles.map((item) => (
              <div
                key={item.term}
                className="grid grid-cols-1 gap-1 border-b border-[#dcd5c4] py-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:gap-6"
              >
                <dt className="flex items-baseline gap-3 font-sans text-base font-medium text-[#1a1a18]">
                  <span
                    aria-hidden="true"
                    className="mt-1 inline-block h-2 w-2 shrink-0 rounded-full bg-[#6e1f2a]"
                  />
                  {item.term}
                </dt>
                <dd className="pl-5 font-sans text-base font-normal leading-relaxed text-[#1a1a18]/80 sm:pl-0">
                  {item.description}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
