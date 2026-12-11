import { Ear, Compass, Map, RefreshCw } from "lucide-react";

const steps = [
  {
    icon: Ear,
    name: "Listen",
    copy: "Discuss what matters to you and which decisions you face.",
  },
  {
    icon: Compass,
    name: "Define",
    copy: "Agree on priorities, time horizons, and trade-offs.",
  },
  {
    icon: Map,
    name: "Plan",
    copy: "Set out recommendations and practical next steps.",
  },
  {
    icon: RefreshCw,
    name: "Review",
    copy: "Revisit the plan as your circumstances and goals change.",
  },
];

export default function WlrTemplatesAdvisoryServicesProcessStrip() {
  return (
    <section
      id="advisory-process"
      data-analytics-section="advisory-process"
      className="w-full bg-[var(--color-surface-alt)] py-12"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <h2 className="font-serif text-3xl font-semibold leading-tight text-[var(--color-foreground)]">
          How We Build Your Plan
        </h2>

        <ol className="mt-8 grid grid-cols-1 gap-6 rounded-[var(--radius-lg,14px)] border border-[var(--color-border)] bg-[var(--color-surface)] md:grid-cols-4 md:gap-0 md:divide-x md:divide-[var(--color-border)]">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <li
                key={step.name}
                className="min-w-0 px-6 py-6 first:pt-6 md:px-6 md:py-8"
              >
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)]"
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <span className="font-sans text-sm font-medium tabular-nums text-[var(--color-primary)]">
                    Step {index + 1}
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-xl font-semibold leading-snug text-[var(--color-foreground)]">
                  {step.name}
                </h3>
                <p className="mt-2 font-sans text-base font-normal leading-relaxed text-[var(--color-foreground)]/80">
                  {step.copy}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
