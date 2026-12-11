import {
  Users,
  Briefcase,
  GraduationCap,
  Sunset,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type AudienceRow = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const rows: AudienceRow[] = [
  {
    icon: Users,
    title: "Individuals and families",
    description:
      "Balance near-term needs with long-term goals and estate planning coordination.",
  },
  {
    icon: Briefcase,
    title: "Business owners",
    description:
      "Plan for personal financial goals alongside the demands of ownership.",
  },
  {
    icon: GraduationCap,
    title: "Professionals",
    description:
      "Align saving and investing with changing income and career priorities.",
  },
  {
    icon: Sunset,
    title: "People nearing retirement",
    description:
      "Prepare for the shift from saving to drawing on your investments.",
  },
];

export default function WhoWeServeRuledAudienceList() {
  return (
    <section
      id="client-needs"
      aria-labelledby="client-needs-heading"
      className="wlr-bg-editorial-rules bg-background py-12"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-8">
          <div className="min-w-0">
            <p className="font-sans text-sm font-medium text-primary">
              Who We Serve
            </p>
            <h2
              id="client-needs-heading"
              className="mt-2 font-serif text-3xl font-bold text-balance text-foreground"
            >
              Wealth Management for Life&rsquo;s Decisions
            </h2>
            <p className="mt-4 font-sans text-base font-normal leading-relaxed text-foreground/80">
              When financial priorities overlap, a personalized plan can help
              you decide what to address first.
            </p>
          </div>

          <ul className="min-w-0 divide-y divide-border border-y border-border">
            {rows.map((row) => (
              <li
                key={row.title}
                className="flex min-w-0 items-start gap-4 py-6"
              >
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary"
                >
                  <row.icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <div className="min-w-0">
                  <h3 className="font-sans text-base font-medium text-foreground">
                    {row.title}
                  </h3>
                  <p className="mt-1 font-sans text-base font-normal leading-relaxed text-foreground/80">
                    {row.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
