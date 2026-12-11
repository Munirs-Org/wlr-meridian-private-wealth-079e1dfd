import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What happens in the first conversation?",
    answer:
      "The first conversation is a relaxed, no-obligation discussion about your goals, your current financial picture, and the decisions you are weighing. We listen first, then explain how our advisory approach would apply to your situation.",
  },
  {
    question: "How should I prepare before we meet?",
    answer:
      "Bring whatever you have on hand: recent account statements, a sense of your income and expenses, and any estate documents or employer benefits you would like reviewed. A rough list of questions you want answered is just as useful as organized paperwork.",
  },
  {
    question: "Is there a cost or commitment for the introductory conversation?",
    answer:
      "No. The introductory conversation is complimentary. If we both decide Meridian is the right fit, we will walk you through our fee structure in plain terms before any engagement begins.",
  },
  {
    question: "Do you work with clients outside of Boston?",
    answer:
      "We are based in Boston and serve clients across Greater Boston, including Cambridge, Brookline, Newton, Wellesley, Lexington, Concord, Winchester, and surrounding Massachusetts communities. We can meet in person or by video.",
  },
  {
    question: "Can we meet virtually instead of in person?",
    answer:
      "Yes. Many clients prefer secure video meetings, and we are happy to accommodate whichever format is most convenient for you.",
  },
];

export default function HomeConsultationFaq() {
  return (
    <section
      id="before-we-meet"
      data-analytics-section="before-we-meet"
      aria-labelledby="before-we-meet-heading"
      className="w-full bg-[var(--color-background)] py-12"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] lg:gap-12">
          <div className="min-w-0">
            <p className="font-sans text-xs font-medium uppercase tracking-wider text-[#6e1f2a]">
              Getting Started
            </p>
            <h2
              id="before-we-meet-heading"
              className="mt-3 font-serif font-bold text-2xl md:text-3xl text-[#1a1a18]"
            >
              Before We Meet
            </h2>
            <p className="mt-4 font-sans text-base font-normal leading-relaxed text-[#1a1a18]">
              A few ways to prepare for an introductory conversation.
            </p>
            <Link
              href="/contact"
              data-track-label="faq_contact"
              className="mt-6 inline-flex items-center gap-1 font-sans text-sm font-medium text-[#6e1f2a] underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-[#6e1f2a] focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              Contact Meridian
            </Link>
          </div>

          <div className="min-w-0 border-t border-[#dcd5c4]">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={faq.question}
                  value={`faq-${index}`}
                  className="border-b border-[#dcd5c4]"
                >
                  <AccordionTrigger className="py-5 text-left font-sans text-base font-medium text-[#1a1a18] hover:no-underline focus-visible:ring-2 focus-visible:ring-[#6e1f2a] focus-visible:ring-offset-2 focus-visible:outline-none">
                    <span className="min-w-0 pr-4">{faq.question}</span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 font-sans text-base font-normal leading-relaxed text-[#1a1a18]">
                    {faq.answer}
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
