import Link from "next/link";

const services = [
  {
    title: "Investment Management",
    body: "Disciplined, long-term portfolio strategies built around your goals, risk tolerance, and time horizon.",
    href: "/advisory-services/investment-management",
    emphasis: true,
  },
  {
    title: "Retirement Planning",
    body: "Clear income, withdrawal, and savings plans that help you retire on your own terms.",
    href: "/advisory-services/retirement-planning",
    emphasis: false,
  },
  {
    title: "Estate Planning Coordination",
    body: "We coordinate with your estate attorney so your wealth transfers according to your wishes.",
    href: "/advisory-services/estate-planning-coordination",
    emphasis: false,
  },
  {
    title: "Tax-Efficient Wealth Management",
    body: "Thoughtful tax-aware strategies across investments, income, and charitable giving.",
    href: "/advisory-services/tax-planning-strategies",
    emphasis: false,
  },
];

export default function ServiceAreasAdvisoryServiceStrip() {
  return (
    <section
      id="regional-advisory-services"
      aria-labelledby="regional-advisory-services-heading"
      className="wlr-bg-editorial-rules bg-surface-alt py-12"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="font-sans font-semibold text-xs tracking-wide uppercase text-primary">
            What We Do
          </p>
          <h2
            id="regional-advisory-services-heading"
            className="mt-2 font-serif font-bold text-2xl md:text-4xl text-foreground text-balance"
          >
            Advisory Services Across Greater Boston
          </h2>
          <p className="mt-3 font-sans font-normal text-base leading-relaxed text-foreground/80">
            Build a financial plan around your long-term goals.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-px lg:bg-border lg:rounded-[12px] lg:overflow-hidden">
          {services.map((service) => (
            <article
              key={service.title}
              className={
                service.emphasis
                  ? "min-w-0 bg-primary p-6 text-[#faf7f0]"
                  : "min-w-0 bg-surface p-6 text-foreground"
              }
            >
              <h3 className="flex items-start gap-2.5 font-sans font-semibold text-base leading-snug">
                <span
                  aria-hidden="true"
                  className={
                    service.emphasis
                      ? "mt-2 inline-block h-2 w-2 shrink-0 rounded-full bg-[#faf7f0]"
                      : "mt-2 inline-block h-2 w-2 shrink-0 rounded-full bg-primary"
                  }
                />
                <span className="min-w-0">{service.title}</span>
              </h3>
              <p
                className={
                  service.emphasis
                    ? "mt-3 font-sans font-normal text-sm leading-relaxed text-[#faf7f0]/85"
                    : "mt-3 font-sans font-normal text-sm leading-relaxed text-foreground/75"
                }
              >
                {service.body}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-8">
          <Link
            href="/wealth-management"
            data-track-label="service_strip_explore_wealth_management"
            className="inline-flex items-center gap-2 rounded-[8px] bg-primary px-5 py-2.5 font-sans font-semibold text-sm text-primary-foreground transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#f1ece0] focus-visible:outline-none"
          >
            Explore Wealth Management
          </Link>
        </div>
      </div>
    </section>
  );
}
