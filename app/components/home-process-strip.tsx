import Link from "next/link";
import { Ear, Compass, Map, RefreshCw } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Listen",
    body: "Start with what matters to you and the decisions you face.",
    icon: Ear,
  },
  {
    number: "02",
    title: "Define",
    body: "Clarify your priorities and time horizons.",
    icon: Compass,
  },
  {
    number: "03",
    title: "Plan",
    body: "Connect investment and financial planning choices.",
    icon: Map,
  },
  {
    number: "04",
    title: "Review",
    body: "Revisit the plan as your circumstances change.",
    icon: RefreshCw,
  },
];

export default function HomeProcessStrip() {
  return (
    <section
      id="planning-process"
      aria-labelledby="planning-process-heading"
      className="wlr-bg-editorial-rules bg-background py-12"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-sans text-xs font-medium uppercase tracking-widest text-[#6e1f2a]">
              Our Process
            </p>
            <h2
              id="planning-process-heading"
              className="mt-2 font-serif text-2xl font-bold text-[#1a1a18] md:text-3xl"
            >
              How We Build Your Plan
            </h2>
          </div>
          <Link
            href="/advisory-approach"
            data-track-label="process_explore_advisory_approach"
            className="inline-flex items-center gap-2 whitespace-nowrap font-sans text-sm font-medium text-[#6e1f2a] underline underline-offset-4 hover:text-[#521620] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6e1f2a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf7f0]"
          >
            Explore our advisory approach
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>

        <ol className="mt-8 grid grid-cols-1 gap-0 overflow-hidden rounded-xl border border-[#dcd5c4] bg-surface md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <li
                key={step.number}
                className={`min-w-0 border-[#dcd5c4] p-6 ${
                  index > 0 ? "border-t md:border-t-0 md:border-l" : ""
                } ${index === 2 ? "md:border-t lg:border-t-0" : ""} ${
                  index === 1 ? "max-md:border-t" : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-sans text-xs font-medium tabular-nums text-[#6e1f2a]">
                    {step.number}
                  </span>
                  <Icon
                    aria-hidden="true"
                    className="h-6 w-6 text-[#6e1f2a]"
                    strokeWidth={1.5}
                  />
                </div>
                <h3 className="mt-4 font-serif text-lg font-bold text-[#1a1a18]">
                  {step.title}
                </h3>
                <p className="mt-2 font-sans text-sm font-normal leading-relaxed text-[#1a1a18]">
                  {step.body}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
