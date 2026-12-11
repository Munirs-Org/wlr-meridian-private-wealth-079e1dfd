import Link from "next/link";

const rows = [
  {
    service: "Investment Management",
    focus:
      "Build a long-term strategy around your goals and risk tolerance.",
    href: "/advisory-services/investment-management",
  },
  {
    service: "Retirement Planning",
    focus:
      "Consider how savings and investments can support your retirement goals.",
    href: "/advisory-services/retirement-planning",
  },
  {
    service: "Estate Planning Coordination",
    focus:
      "Align your financial plan with your estate planning priorities.",
    href: "/advisory-services/estate-planning-coordination",
  },
  {
    service: "Tax Planning Strategies",
    focus:
      "Consider tax implications when making investment and planning decisions.",
    href: "/advisory-services/tax-planning-strategies",
  },
];

export default function WlrTemplatesLocalServicesRuledServiceMatrix() {
  return (
    <section
      id="advisory-services"
      aria-labelledby="advisory-services-heading"
      className="wlr-bg-editorial-rules bg-background py-12"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <h2
          id="advisory-services-heading"
          className="font-serif font-bold text-2xl md:text-3xl leading-tight text-foreground"
        >
          Wealth Management Services
        </h2>
        <p className="mt-3 max-w-2xl font-sans font-normal text-base leading-relaxed text-foreground/80">
          A clear view of the planning work we do for clients across Greater
          Boston, and where each discipline fits in your overall plan.
        </p>

        <div className="mt-8 overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--color-border)]">
                <th
                  scope="col"
                  className="py-3 pr-6 font-sans font-semibold text-sm uppercase tracking-wide text-foreground/70"
                >
                  Service
                </th>
                <th
                  scope="col"
                  className="py-3 font-sans font-semibold text-sm uppercase tracking-wide text-foreground/70"
                >
                  Planning focus
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr
                  key={row.service}
                  className="border-b border-[var(--color-border)] align-top"
                >
                  <th
                    scope="row"
                    className="py-4 pr-6 font-sans font-semibold text-base text-foreground"
                  >
                    <span className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-[0.55rem] h-2 w-2 shrink-0 rounded-full bg-[var(--color-primary)]"
                      />
                      <Link
                        href={row.href}
                        data-track-action="service_click"
                        data-track-label={`service_${row.service
                          .toLowerCase()
                          .replace(/[^a-z0-9]+/g, "-")}`}
                        className="relative z-10 hover:text-[var(--color-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-primary)]"
                      >
                        {row.service}
                      </Link>
                    </span>
                  </th>
                  <td className="py-4 font-sans font-normal text-base leading-relaxed text-foreground/80">
                    {row.focus}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
