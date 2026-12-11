import Link from "next/link";

const cards = [
  {
    title: "Investment Management",
    body: "Build a long-term strategy around your goals.",
  },
  {
    title: "Retirement Planning",
    body: "Plan for the transition from work to retirement.",
  },
  {
    title: "Estate and Tax Coordination",
    body: "Coordinate estate planning and account for taxes in your wealth strategy.",
  },
];

const keyPoints = [
  "Personalized strategy",
  "Long-term planning",
  "Transparent guidance",
];

export default function WlrTemplatesServiceAreasServiceScope() {
  return (
    <section
      id="planning-services"
      aria-labelledby="planning-services-heading"
      className="wlr-bg-editorial-rules bg-[var(--color-surface)] py-12"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="font-sans font-medium text-sm uppercase tracking-wide text-[#6e1f2a]">
            Advisory Services
          </p>
          <h2
            id="planning-services-heading"
            className="mt-2 font-serif font-semibold text-3xl leading-tight text-[#1a1a18]"
          >
            What We Help You Plan
          </h2>
          <p className="mt-3 font-sans font-normal text-base leading-relaxed text-[#1a1a18]/80">
            Connect your investments and financial decisions to the goals that
            matter to you.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {cards.map((card) => (
            <article
              key={card.title}
              className="min-w-0 overflow-hidden rounded-[12px] border border-[#dcd5c4] bg-[#faf7f0] p-6"
            >
              <h3 className="font-serif font-semibold text-xl leading-snug text-[#1a1a18]">
                {card.title}
              </h3>
              <p className="mt-2 font-sans font-normal text-base leading-relaxed text-[#1a1a18]/80">
                {card.body}
              </p>
            </article>
          ))}
        </div>

        <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
          {keyPoints.map((point) => (
            <li
              key={point}
              className="flex min-w-0 items-center gap-2 font-sans font-medium text-sm text-[#1a1a18]"
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 shrink-0 rounded-full bg-[#6e1f2a]"
              />
              {point}
            </li>
          ))}
        </ul>

        <p className="mt-8 font-sans text-sm text-[#1a1a18]/70">
          Explore each area of advice on our{" "}
          <Link
            href="/wealth-management"
            className="font-medium text-[#6e1f2a] underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6e1f2a]"
          >
            wealth management
          </Link>{" "}
          overview.
        </p>
      </div>
    </section>
  );
}
