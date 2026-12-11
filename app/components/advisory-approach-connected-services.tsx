import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

const services = [
  "Investment Management",
  "Retirement Planning",
  "Estate Planning Coordination",
  "Tax-Efficient Wealth Management",
];

export default function AdvisoryApproachConnectedServices() {
  return (
    <section
      id="connected-services"
      aria-labelledby="connected-services-heading"
      className="w-full bg-[#f1ece0] py-12"
    >
      <div className="mx-auto max-w-6xl px-6">
        <h2
          id="connected-services-heading"
          className="font-serif text-2xl font-normal leading-snug text-[#1a1a18] md:text-3xl"
        >
          How Our Services Work Together
        </h2>
        <p className="mt-3 max-w-2xl font-sans text-base font-normal leading-relaxed text-[#1a1a18]">
          A decision about your portfolio can also affect retirement income,
          taxes, or what you leave to family. We consider those decisions
          together.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          {/* Wide image-led service card */}
          <div className="min-w-0">
            <Link
              href="/wealth-management"
              data-track-action="service_click"
              data-track-label="service_private-wealth-management"
              className="group relative block overflow-hidden rounded-xl border border-[#dcd5c4] bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6e1f2a]"
            >
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src="/assets/images/our-approach__features-2__card-image.jpg"
                  alt="The gold dome of the Massachusetts State House above Beacon Street"
                  width={1200}
                  height={750}
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-6">
                <p className="font-sans text-xs font-semibold uppercase tracking-widest text-[#6e1f2a]">
                  Advisory Services
                </p>
                <h3 className="mt-1.5 font-serif text-xl font-normal leading-snug text-[#1a1a18]">
                  Private Wealth Management
                </h3>
                <p className="mt-2 font-sans text-base font-normal leading-relaxed text-[#1a1a18]">
                  A coordinated strategy across investments, retirement, estate,
                  and tax decisions, built around your goals.
                </p>
                <span className="mt-4 inline-flex items-center gap-2 font-sans text-sm font-semibold text-[#6e1f2a] underline-offset-4 group-hover:underline group-focus-visible:underline">
                  Explore Private Wealth Management
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                  />
                </span>
              </div>
            </Link>
          </div>

          {/* Narrower checklist, vertically offset on desktop */}
          <div className="min-w-0 lg:mt-12">
            <p className="font-sans text-xs font-semibold uppercase tracking-widest text-[#1a1a18]">
              Considered Together
            </p>
            <ul className="mt-4 divide-y divide-[#dcd5c4] border-y border-[#dcd5c4]">
              {services.map((service) => (
                <li
                  key={service}
                  className="flex min-w-0 items-start gap-3 py-4"
                >
                  <Check
                    aria-hidden="true"
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#6e1f2a]"
                  />
                  <span className="font-sans text-base font-normal leading-relaxed text-[#1a1a18]">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
