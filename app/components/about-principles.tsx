import Link from "next/link";
import { Check } from "lucide-react";

const principles = [
  {
    title: "Transparency",
    description: "Understand why we recommend each step.",
  },
  {
    title: "Discipline",
    description: "Make decisions with long-term goals in view.",
  },
  {
    title: "Personal service",
    description: "Get guidance shaped around your priorities.",
  },
];

export default function AboutPrinciples() {
  return (
    <section
      id="advice-principles"
      aria-labelledby="advice-principles-heading"
      className="wlr-bg-editorial-rules bg-background py-12"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <h2
          id="advice-principles-heading"
          className="font-merriweather font-bold text-2xl md:text-3xl text-foreground"
        >
          The Principles Behind Our Advice
        </h2>

        <ul className="mt-8 grid grid-cols-1 gap-0 border-t border-border">
          {principles.map((principle) => (
            <li
              key={principle.title}
              className="flex items-start gap-4 border-b border-border py-6"
            >
              <span
                aria-hidden="true"
                className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-[var(--color-primary-foreground)]"
              >
                <Check className="h-4 w-4" strokeWidth={2.5} />
              </span>
              <div className="min-w-0">
                <h3 className="font-merriweather font-bold text-lg text-foreground">
                  {principle.title}
                </h3>
                <p className="mt-1 font-dm-sans font-normal text-base leading-relaxed text-foreground/80">
                  {principle.description}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <Link
            href="/advisory-approach"
            data-track-label="about_principles_advisory_approach"
            className="inline-flex items-center gap-2 font-dm-sans font-medium text-base text-primary underline underline-offset-4 transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm"
          >
            Explore Our Advisory Approach
          </Link>
        </div>
      </div>
    </section>
  );
}
