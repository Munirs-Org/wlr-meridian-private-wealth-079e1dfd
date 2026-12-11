import Link from "next/link";
import { ArrowRight } from "lucide-react";

const services = [
  {
    title: "Investment Management",
    description: "Build a long-term strategy around your goals.",
    href: "/wealth-management#investment-management",
    image: "/assets/images/who-we-serve__product-grid__card-image.jpg",
    alt: "Meridian Private Wealth architectural-service-grid",
  },
  {
    title: "Retirement Planning",
    description: "Plan for how you will fund retirement.",
    href: "/wealth-management#retirement-planning",
    image: "/assets/images/who-we-serve__product-grid__card-image-2.jpg",
    alt: "Meridian Private Wealth architectural-service-grid",
  },
  {
    title: "Estate Planning Coordination",
    description: "Align your wealth plan with your estate planning priorities.",
    href: "/wealth-management#estate-planning-coordination",
    image: "/assets/images/who-we-serve__product-grid__card-image-3.jpg",
    alt: "Meridian Private Wealth architectural-service-grid",
  },
  {
    title: "Tax-Efficient Wealth Management",
    description: "Consider taxes when making investment and planning decisions.",
    href: "/wealth-management#tax-efficient-wealth-management",
    image: "/assets/images/home__product-grid__card-image-4.jpg",
    alt: "Meridian Private Wealth architectural-service-grid",
  },
];

export default function WhoWeServeArchitecturalServiceGrid() {
  return (
    <section
      id="planning-services"
      aria-labelledby="planning-services-heading"
      className="w-full bg-[#f1ece0] py-12"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="min-w-0">
            <p className="font-sans text-sm font-medium text-[#6e1f2a]">
              Advisory Services
            </p>
            <h2
              id="planning-services-heading"
              className="mt-2 font-serif text-3xl font-bold text-[#1a1a18]"
            >
              Services for the Decisions Ahead
            </h2>
          </div>
          <Link
            href="/wealth-management"
            data-track-action="service_click"
            data-track-label="service_wealth-management"
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap font-sans text-sm font-medium text-[#6e1f2a] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6e1f2a]"
          >
            Explore Wealth Management
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <Link
              key={service.title}
              href={service.href}
              data-track-action="service_click"
              data-track-label={`service_${service.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
              className="group relative flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#dcd5c4] bg-white transition-opacity duration-200 hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6e1f2a]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#f1ece0]">
                <img
                  src={service.image}
                  alt={service.alt}
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-serif text-lg font-bold leading-snug text-[#1a1a18]">
                  {service.title}
                </h3>
                <p className="mt-2 font-sans text-base font-normal text-[#1a1a18]">
                  {service.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 font-sans text-sm font-medium text-[#6e1f2a]">
                  Learn more
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
