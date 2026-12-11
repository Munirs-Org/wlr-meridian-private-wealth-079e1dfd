import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";

export default function BlogEditorialCardGrid() {
  return (
    <section
      id="blog-library"
      aria-labelledby="blog-library-heading"
      data-analytics-section="blog-library"
      className="wlr-bg-editorial-rules bg-background py-12"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="min-w-0 max-w-2xl">
            <p className="font-sans font-medium text-sm text-primary">
              Wealth Management Blog
            </p>
            <h2
              id="blog-library-heading"
              className="mt-2 font-serif font-bold text-3xl leading-tight text-foreground"
            >
              Explore Wealth Management Blog
            </h2>
            <p className="mt-3 font-sans font-normal text-base leading-relaxed text-foreground/80">
              Start with a question about family wealth, retirement income, or
              business succession.
            </p>
          </div>
        </div>

        <div className="mt-10">
          <DynamicPostFeed postTypeSlug="blog" limit={24} />
        </div>
      </div>
    </section>
  );
}
