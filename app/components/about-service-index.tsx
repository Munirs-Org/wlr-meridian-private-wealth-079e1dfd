import Link from "next/link";

const cards = [
  {
    href: "/who-we-serve",
    title: "Who We Help",
    description:
      "Individuals and families, business owners, and professionals across Greater Boston who want a clear, disciplined plan for the decisions ahead.",
  },
  {
    href: "/wealth-management",
    title: "What We Do",
    description:
      "Private wealth management, investment and retirement planning, estate planning coordination, and tax-efficient strategies under one advisory relationship.",
  },
];

export default function AboutServiceIndex() {
  return (
    <section
      id="clients-and-services"
      aria-labelledby="clients-and-services-heading"
      className="wlr-bg-editorial-rules bg-surface py-12"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="font-dm-sans text-sm font-medium text-[#6e1f2a]">
          Clients and Services
        </p>
        <h2
          id="clients-and-services-heading"
          className="mt-2 font-merriweather text-2xl font-bold text-[#1a1a18] md:text-3xl"
        >
          Who We Help and What We Do
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {cards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              data-track-action="service_click"
              data-track-label={`service_${card.href.replace(/\//g, "")}`}
              className="group block overflow-hidden rounded-xl border border-[#dcd5c4] bg-white p-8 transition-colors focus-visible:ring-2 focus-visible:ring-[#6e1f2a] focus-visible:outline-none hover:border-[#6e1f2a]/40"
            >
              <span
                aria-hidden="true"
                className="mb-4 block h-2 w-2 rounded-full bg-[#6e1f2a]"
              />
              <h3 className="font-merriweather text-xl font-bold text-[#1a1a18] underline-offset-4 group-hover:underline group-focus-visible:underline">
                {card.title}
              </h3>
              <p className="mt-3 font-dm-sans text-base leading-relaxed text-[#1a1a18]/80">
                {card.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
