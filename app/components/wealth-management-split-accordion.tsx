import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const keyPoints: { trigger: string; panel: string }[] = [
  {
    trigger: "Portfolio strategy",
    panel:
      "Connect your investment choices to your goals, time horizon, and tolerance for risk.",
  },
  {
    trigger: "Income planning",
    panel:
      "Consider how retirement spending and expected income fit together.",
  },
  {
    trigger: "Legacy coordination",
    panel:
      "Identify estate planning priorities to discuss with your legal advisors.",
  },
  {
    trigger: "Long-term review",
    panel:
      "Revisit the plan as your circumstances and priorities change.",
  },
];

export default function WealthManagementSplitAccordion() {
  return (
    <section
      id="wealth-plan-scope"
      aria-labelledby="wealth-plan-scope-heading"
      className="w-full bg-[#f1ece0] py-12"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-start lg:gap-10">
          <div>
            <h2
              id="wealth-plan-scope-heading"
              className="font-merriweather text-2xl font-bold text-[#1a1a18] md:text-3xl"
            >
              What Your Wealth Plan Can Cover
            </h2>
            <p className="mt-4 font-dm-sans text-base font-normal leading-relaxed text-[#1a1a18]">
              Start with the decisions in front of you, then connect them to
              the goals you want to work toward over time.
            </p>
            <Link
              href="/advisory-approach"
              data-track-label="wealth_plan_scope_advisory_approach"
              className="mt-6 inline-flex items-center gap-1.5 font-dm-sans text-sm font-medium text-[#6e1f2a] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6e1f2a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f1ece0]"
            >
              Explore Our Advisory Approach
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          <div className="min-w-0">
            <Accordion type="single" collapsible className="w-full">
              {keyPoints.map((point, index) => (
                <AccordionItem
                  key={point.trigger}
                  value={`wealth-plan-${index}`}
                  className="border-t border-[#dcd5c4] last:border-b"
                >
                  <AccordionTrigger className="min-w-0 py-5 text-left font-dm-sans text-base font-medium text-[#1a1a18] hover:no-underline hover:text-[#6e1f2a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6e1f2a] [&>svg]:text-[#6e1f2a]">
                    {point.trigger}
                  </AccordionTrigger>
                  <AccordionContent className="min-w-0 pb-5 font-dm-sans text-base font-normal leading-relaxed text-[#1a1a18]">
                    {point.panel}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
