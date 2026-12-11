import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";

export default function WealthManagementServiceGrid() {
  return (
    <section
      id="advisory-services"
      data-analytics-section="advisory-services"
      aria-labelledby="advisory-services-heading"
      className="wlr-bg-editorial-rules w-full bg-[var(--color-surface)] py-12"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="font-dm-sans text-xs font-medium uppercase tracking-widest text-[var(--color-primary)]">
            Advisory Services
          </p>
          <h2
            id="advisory-services-heading"
            className="mt-3 font-merriweather text-2xl font-bold leading-tight text-[var(--color-foreground)] md:text-3xl"
          >
            Explore Private Wealth Management in Boston
          </h2>
          <p className="mt-4 font-dm-sans text-base font-normal leading-relaxed text-[var(--color-foreground)]">
            Meridian brings investment decisions and financial planning together
            around your goals, timeline, and priorities.
          </p>
        </div>

        <div className="mt-10">
          <DynamicPostFeed postTypeSlug="advisory-services" limit={24} />
        </div>
      </div>
    </section>
  );
}
