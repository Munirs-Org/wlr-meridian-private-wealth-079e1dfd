import Link from "next/link";
import { ArrowRight } from "lucide-react";

const topics = [
  {
    title: "Investment Management",
    body:
      "Discuss a long-term investment strategy that reflects your goals and your tolerance for risk.",
  },
  {
    title: "Retirement Planning",
    body:
      "Talk through when you want to retire and how your savings may support that transition.",
  },
  {
    title: "Estate and Tax Coordination",
    body:
      "Discuss estate planning priorities and how tax considerations fit into your broader plan.",
  },
];

export default function PrivateConsultationConsultationTopicCards() {
  return (
    <section
      id="consultation-topics"
      aria-labelledby="consultation-topics-heading"
      className="wlr-bg-editorial-rules bg-surface py-12"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <h2
          id="consultation-topics-heading"
          className="font-merriweather text-2xl font-bold leading-tight text-foreground md:text-3xl"
        >
          Topics We Can Discuss
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3 md:auto-rows-fr">
          {topics.map((topic) => (
            <Link
              key={topic.title}
              href="/wealth-management"
              aria-label={`${topic.title}: explore our wealth management services`}
              className="group flex h-full min-w-0 flex-col rounded-xl border border-border bg-background p-6 transition-opacity duration-200 hover:opacity-90 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
            >
              <span
                aria-hidden="true"
                className="mb-3 inline-block h-2 w-2 rounded-full bg-primary"
              />
              <h3 className="font-merriweather text-lg font-bold leading-snug text-foreground">
                {topic.title}
              </h3>
              <p className="mt-2 font-dm-sans text-base font-normal leading-relaxed text-foreground/80">
                {topic.body}
              </p>
              <span className="mt-auto flex items-center gap-2 pt-4 text-primary">
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
