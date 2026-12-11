"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, TrendingUp, ClipboardList, Landmark, Scale } from "lucide-react";

type Disclosure = {
  id: string;
  label: string;
  copy: string;
  href: string;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
};

const disclosures: Disclosure[] = [
  {
    id: "investment-management",
    label: "Investment management",
    copy: "Shape a long-term strategy around your goals and comfort with risk.",
    href: "/advisory-services/investment-management",
    icon: TrendingUp,
  },
  {
    id: "financial-planning",
    label: "Financial planning",
    copy: "Bring spending, saving, and investment decisions into one plan.",
    href: "/advisory-services/financial-planning",
    icon: ClipboardList,
  },
  {
    id: "retirement-estate",
    label: "Retirement and estate coordination",
    copy: "Plan for retirement income and coordinate estate priorities with your other advisors.",
    href: "/advisory-services/retirement-planning",
    icon: Landmark,
  },
  {
    id: "tax-strategies",
    label: "Tax-efficient wealth strategies",
    copy: "Consider the tax implications of investment and withdrawal decisions.",
    href: "/advisory-services/tax-planning-strategies",
    icon: Scale,
  },
];

export default function WlrTemplatesAdvisoryServicesServiceAccordion() {
  const [openId, setOpenId] = useState<string | null>(disclosures[0].id);

  return (
    <section
      id="advisory-scope"
      aria-labelledby="advisory-scope-heading"
      className="w-full bg-[var(--color-background)] py-12"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-8">
          <div>
            <p className="font-sans text-sm font-medium text-[var(--color-primary)]">
              Advisory Services
            </p>
            <h2
              id="advisory-scope-heading"
              className="mt-2 font-serif text-3xl font-semibold leading-tight text-[var(--color-foreground)]"
            >
              What We Help You Plan
            </h2>
            <p className="mt-4 font-sans text-base font-normal leading-relaxed text-[var(--color-foreground)]/80">
              Four areas of focus, one coordinated plan. Open a topic to see how
              we approach it, or go straight to the conversation.
            </p>
            <Link
              href="/contact"
              data-track-label="advisory_scope_contact"
              className="mt-6 inline-flex items-center gap-2 font-sans text-sm font-medium text-[var(--color-primary)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
            >
              Start a conversation
            </Link>
          </div>

          <div className="border-t border-[var(--color-border)]">
            {disclosures.map((item) => {
              const open = openId === item.id;
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  className="border-b border-[var(--color-border)]"
                >
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`advisory-panel-${item.id}`}
                    onClick={() => setOpenId(open ? null : item.id)}
                    data-track-label={`faq_${item.id}`}
                    className="flex w-full items-center gap-4 py-5 text-left transition-opacity duration-200 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-background)]"
                  >
                    <Icon
                      aria-hidden={true}
                      className="h-5 w-5 shrink-0 text-[var(--color-primary)]"
                    />
                    <span className="min-w-0 flex-1 font-sans text-base font-medium leading-snug text-[var(--color-foreground)]">
                      {item.label}
                    </span>
                    <ChevronDown
                      aria-hidden={true}
                      className={`h-5 w-5 shrink-0 text-[var(--color-foreground)]/60 transition-transform duration-200 ${
                        open ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    id={`advisory-panel-${item.id}`}
                    hidden={!open}
                    className="pb-5 pl-9 pr-8"
                  >
                    <p className="font-sans text-base font-normal leading-relaxed text-[var(--color-foreground)]/80">
                      {item.copy}
                    </p>
                    <Link
                      href={item.href}
                      data-track-action="service_click"
                      data-track-label={`service_${item.id}`}
                      className="mt-3 inline-flex items-center gap-1.5 font-sans text-sm font-medium text-[var(--color-primary)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                    >
                      Learn more
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
