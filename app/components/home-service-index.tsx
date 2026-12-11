import Link from "next/link";

const services = [
  {
    title: "Private Wealth Management",
    description:
      "A coordinated strategy that brings your investments, planning, and long-term goals into one disciplined framework.",
    href: "/advisory-services/private-wealth-management",
    image:
      "/assets/images/02-mu3voe02mw-lzljh6rcg03ba801yvt-jywtxkdo6zh75ipgk5z3q4fnltz5-j8xncs0hahfjrelkmhedzqczod0w-kdjha5j7njfhu-vh-ehwatbujgmlgdem9z03h4uai6p2zaigeehlw0ovya2ig7fqbg2b6gwhdg-nz0cpcxo0dw8fzbitdtr9jkk3l4-088c33b1ff82.jpg",
  },
  {
    title: "Retirement Planning",
    description:
      "Clear income, withdrawal, and savings decisions so your retirement works on your terms, not on guesswork.",
    href: "/advisory-services/retirement-planning",
    image:
      "/assets/images/03-vb6gi-bzauxkke9wsspv2nnal8agtsv4f9arcn-28r3qitbanypdscuslbhy8yxmzo9toavloavd8vxoz8zr-36o2k5lzqx3zjqmas7k-kdle71imp2qeud1oq0gpfwkxhhqm2-jucwqxumqaeakkbgyvlpkfkkguvquf75z7f6ktrrdq-oh4b162wiiwhgm-f22e169c416c.jpg",
  },
  {
    title: "Estate Planning Coordination",
    description:
      "We work alongside your attorney and CPA so your estate plan and your wealth plan tell the same story.",
    href: "/advisory-services/estate-planning-coordination",
    image:
      "/assets/images/04-hr-7ywny38d9knwr6cwewr-rp9z-w85capvncjenn4ysms4jzcu-pzo1zgp6xuviwpzbs8rc8fso4qkhzuilbouvmgsft7icyg6wifv8apfanuucpmwtdoyjyjokbl-h-opoystd6ltljvggek6jjuiz-kzvbjz1lwk8ppbf1ywjkdkyvccm5irfcowx8pg-a46fc185d498.jpg",
  },
  {
    title: "Tax Planning Strategies",
    description:
      "Tax-aware portfolio and income decisions designed to keep more of what you earn working for you.",
    href: "/advisory-services/tax-planning-strategies",
    image: "/assets/images/home__product-grid__card-image-4.jpg",
  },
];

const proofPoints = [
  "Boston-based boutique advisory firm",
  "Personalized investment management",
  "Comprehensive financial planning",
];

export default function HomeServiceIndex() {
  return (
    <section
      aria-labelledby="home-service-index-heading"
      className="wlr-bg-editorial-rules bg-background py-12"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="font-sans text-xs font-medium uppercase tracking-wider text-[#6e1f2a]">
              Advisory Services
            </p>
            <h2
              id="home-service-index-heading"
              className="mt-2 font-serif text-2xl font-bold text-[#1a1a18] md:text-3xl"
            >
              Explore Wealth Management In Boston
            </h2>
          </div>
          <Link
            href="/wealth-management"
            data-track-label="service_index_view_all"
            className="group inline-flex items-center gap-1.5 font-sans text-sm font-medium text-[#6e1f2a] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6e1f2a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf7f0]"
          >
            View wealth management services
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none">
              &rarr;
            </span>
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <Link
              key={service.href}
              href={service.href}
              aria-labelledby={`service-card-${service.href.split("/").pop()}`}
              data-track-action="service_click"
              data-track-label={`service_${service.href.split("/").pop()}`}
              className="group relative flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#dcd5c4] bg-white transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6e1f2a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf7f0] motion-reduce:transition-none"
            >
              <div className="aspect-video w-full overflow-hidden bg-[#f1ece0]">
                <img
                  src={service.image}
                  alt="Meridian Private Wealth service-index"
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3
                  id={`service-card-${service.href.split("/").pop()}`}
                  className="font-serif text-lg font-bold leading-snug text-[#1a1a18] underline-offset-4 group-hover:underline group-focus-visible:underline"
                >
                  {service.title}
                </h3>
                <p className="mt-2 font-sans text-sm font-normal leading-relaxed text-[#1a1a18]/80">
                  {service.description}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 rounded-lg border border-[#dcd5c4] bg-white px-6 py-5">
          <ul className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {proofPoints.map((point) => (
              <li key={point} className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#6e1f2a]"
                />
                <span className="font-sans text-sm font-normal text-[#1a1a18]">
                  {point}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
