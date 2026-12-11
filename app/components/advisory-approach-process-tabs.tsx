"use client";

import { useRef, useState } from "react";

type Tab = {
  id: string;
  label: string;
  description: string;
};

const TABS: Tab[] = [
  {
    id: "planning",
    label: "Planning",
    description:
      "Identify your priorities, from retirement timing to decisions that affect your family or business.",
  },
  {
    id: "investment-discipline",
    label: "Investment Discipline",
    description:
      "Connect a long-term investment strategy to your time horizon, risk tolerance, and cash flow needs.",
  },
  {
    id: "review",
    label: "Review",
    description:
      "Revisit your plan as your circumstances change and discuss whether adjustments serve your goals.",
  },
];

export default function AdvisoryApproachProcessTabs() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const move = (next: number) => {
    const clamped = (next + TABS.length) % TABS.length;
    setActive(clamped);
    tabRefs.current[clamped]?.focus();
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    const vertical = event.key === "ArrowUp" || event.key === "ArrowDown";
    if (event.key === "Home") {
      event.preventDefault();
      move(0);
    } else if (event.key === "End") {
      event.preventDefault();
      move(TABS.length - 1);
    } else if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      move(active + 1);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      move(active - 1);
    } else if (vertical) {
      event.preventDefault();
    }
  };

  return (
    <section
      id="advisory-process"
      aria-labelledby="advisory-process-heading"
      data-analytics-section="advisory_process"
      className="wlr-bg-editorial-rules bg-surface py-12"
    >
      <div className="mx-auto max-w-6xl px-6">
        <h2
          id="advisory-process-heading"
          className="font-serif text-2xl font-normal leading-snug text-foreground md:text-3xl"
        >
          Explore Our Wealth Management Advisory Approach
        </h2>
        <p className="mt-3 max-w-2xl font-sans text-base font-normal leading-relaxed text-foreground/80">
          We start with your goals, explain the trade-offs, and revisit
          decisions as your priorities change.
        </p>

        <div className="mt-8 rounded-xl border border-[#dcd5c4] bg-background">
          <div
            role="tablist"
            aria-label="Our advisory approach"
            className="grid grid-cols-1 gap-1 border-b border-[#dcd5c4] p-2 md:grid-cols-3 md:gap-2"
          >
            {TABS.map((tab, index) => {
              const selected = index === active;
              return (
                <button
                  key={tab.id}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`advisory-tab-${tab.id}`}
                  aria-selected={selected}
                  aria-controls={`advisory-panel-${tab.id}`}
                  tabIndex={selected ? 0 : -1}
                  data-track-action="tab_click"
                  data-track-label={`advisory_tab_${tab.id}`}
                  onKeyDown={onKeyDown}
                  onClick={() => setActive(index)}
                  className={`min-w-0 rounded-md px-4 py-3 text-left font-sans text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-[#6e1f2a] focus-visible:outline-none ${
                    selected
                      ? "border-b-2 border-[#6e1f2a] bg-[#f1ece0] text-foreground"
                      : "border-b-2 border-transparent text-foreground/70 hover:bg-[#f1ece0]/60 hover:text-foreground"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {TABS.map((tab, index) => {
            const selected = index === active;
            return (
              <div
                key={tab.id}
                role="tabpanel"
                id={`advisory-panel-${tab.id}`}
                aria-labelledby={`advisory-tab-${tab.id}`}
                hidden={!selected}
                tabIndex={0}
                className="px-6 py-6 focus-visible:outline-none"
              >
                <div className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 inline-block h-2 w-2 shrink-0 rounded-full bg-[#6e1f2a]"
                  />
                  <p className="min-w-0 font-sans text-base font-normal leading-relaxed text-foreground">
                    {tab.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
