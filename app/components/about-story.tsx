export default function AboutStory() {
  return (
    <section
      id="firm-story"
      aria-labelledby="firm-story-heading"
      className="bg-background py-12"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:items-center md:gap-12">
          {/* Copy first in source order; photograph takes the left column on desktop */}
          <div className="md:order-2">
            <p className="font-dm-sans text-sm font-medium text-primary">
              Our Story
            </p>
            <h2
              id="firm-story-heading"
              className="font-merriweather mt-2 text-balance text-2xl font-bold text-foreground md:text-4xl"
            >
              About Meridian Private Wealth Story
            </h2>
            <p className="font-dm-sans mt-4 max-w-prose text-base leading-relaxed text-foreground">
              We&rsquo;re a boutique Boston advisory firm. We build lasting
              client relationships by explaining our recommendations and
              shaping long-term plans around each client&rsquo;s goals.
            </p>
            <p className="font-dm-sans mt-4 max-w-prose text-base leading-relaxed text-foreground">
              Meridian Private Wealth was founded on a simple conviction:
              financial advice works best when it is personal, transparent,
              and patient. Rather than steering clients toward products, we
              take the time to understand what each family, business owner,
              or professional is actually trying to achieve, then build a
              disciplined plan around that picture.
            </p>
            <p className="font-dm-sans mt-4 max-w-prose text-base leading-relaxed text-foreground">
              From our home in Boston, we serve clients across Greater Boston
              through long-term investment strategies, retirement planning,
              estate planning coordination, and tax-efficient wealth
              management. Every recommendation is explained in plain
              language, so the people we work with always understand not
              just what we advise, but why.
            </p>
          </div>
          <figure className="md:order-1">
            <div className="overflow-hidden rounded-xl border border-border bg-surface">
              <img
                src="/assets/images/03-vb6gi-bzauxkke9wsspv2nnal8agtsv4f9arcn-28r3qitbanypdscuslbhy8yxmzo9toavloavd8vxoz8zr-36o2k5lzqx3zjqmas7k-kdle71imp2qeud1oq0gpfwkxhhqm2-jucwqxumqaeakkbgyvlpkfkkguvquf75z7f6ktrrdq-oh4b162wiiwhgm-f22e169c416c.jpg"
                alt="Brick rowhouses along a street in Boston’s Beacon Hill neighborhood"
                loading="eager"
                decoding="sync"
                className="aspect-[4/3] h-auto w-full object-cover"
              />
            </div>
            <figcaption className="font-dm-sans mt-3 text-sm text-foreground/70">
              Brick rowhouses in Beacon Hill, a short walk from the
              neighborhoods where many of our clients live and work.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
