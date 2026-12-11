import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const topics: { question: string; answer: string }[] = [
  {
    question: "Where should I start with long-term financial planning?",
    answer:
      "Start with a clear picture of what you own, what you owe, and what you want your money to accomplish. Our articles on financial planning walk through how to set priorities, build a spending and savings framework, and turn broad goals into an ordered plan you can act on.",
  },
  {
    question: "How do I know if my investment strategy fits my goals?",
    answer:
      "A suitable strategy reflects your time horizon, risk tolerance, and the specific outcomes you are funding, whether that is retirement, education, or a business transition. Our investment management and portfolio management pieces explain how to evaluate allocation, costs, and discipline over market cycles.",
  },
  {
    question: "What should I understand about taxes and my wealth?",
    answer:
      "Tax-aware decisions compound over decades. Our tax planning strategies articles cover the timing of income and deductions, the treatment of investment accounts, and how coordination with your other advisors can keep more of what you earn working toward your goals.",
  },
  {
    question: "How does estate planning fit into wealth management?",
    answer:
      "Estate planning coordination ensures your assets, beneficiaries, and documents reflect your intentions. We publish guidance on working alongside your attorney, structuring charitable giving, and preparing the next generation to steward family wealth responsibly.",
  },
  {
    question: "I own a business. What should I be reading?",
    answer:
      "Business owners face distinct decisions around compensation, succession, and liquidity events. Our business succession planning and retirement planning articles address how to align the value trapped in your business with the personal financial plan behind it.",
  },
];

export default function BlogTopicAccordion() {
  return (
    <section
      id="guidance-topics"
      aria-labelledby="guidance-topics-heading"
      className="wlr-bg-editorial-rules w-full bg-surface py-12"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-8">
          <div>
            <p className="font-sans text-sm font-medium uppercase tracking-wide text-[#6e1f2a]">
              Guidance by Topic
            </p>
            <h2
              id="guidance-topics-heading"
              className="mt-3 font-serif text-3xl font-bold leading-tight text-[#1a1a18]"
            >
              Find Guidance by Topic
            </h2>
            <p className="mt-4 font-sans text-base leading-relaxed text-[#1a1a18]/80">
              Explore the decisions that shape a long-term financial plan. Each
              topic gathers the questions we hear most often from clients across
              Greater Boston, with practical answers drawn from our advisory
              work.
            </p>
          </div>

          <div className="border-t border-[#dcd5c4]">
            <Accordion type="single" collapsible className="w-full">
              {topics.map((topic, index) => (
                <AccordionItem
                  key={topic.question}
                  value={`topic-${index}`}
                  className="border-b border-[#dcd5c4]"
                >
                  <AccordionTrigger className="py-5 text-left font-sans text-base font-medium text-[#1a1a18] hover:no-underline focus-visible:ring-2 focus-visible:ring-[#6e1f2a] focus-visible:ring-offset-2">
                    {topic.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 font-sans text-base leading-relaxed text-[#1a1a18]/80">
                    {topic.answer}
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
