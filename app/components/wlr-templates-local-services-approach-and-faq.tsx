import Link from "next/link";
import {
  Eye,
  Compass,
  UserCheck,
  Handshake,
  ArrowRight,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const highlights = [
  {
    icon: Eye,
    title: "Transparent advice",
    body: "Clear reasoning behind every recommendation, with no hidden incentives.",
  },
  {
    icon: Compass,
    title: "Disciplined decision-making",
    body: "A consistent process that keeps your plan on course through market noise.",
  },
  {
    icon: UserCheck,
    title: "Personalized service",
    body: "Advice shaped around your goals, your family, and your business.",
  },
  {
    icon: Handshake,
    title: "Long-term client relationships",
    body: "We plan in years and decades, not quarters, alongside the people we serve.",
  },
];

const faqs = [
  {
    question: "What happens in the first conversation?",
    answer:
      "We start by listening. You share what is on your mind, whether that is a retirement date, a business sale, or an investment portfolio that no longer fits. We ask questions, explain how we work, and outline what a planning engagement with Meridian Private Wealth would look like. There is no cost and no obligation to the first conversation.",
  },
  {
    question: "How is your advice delivered and priced?",
    answer:
      "Engagements are structured around your needs, from comprehensive financial planning to ongoing investment management. Before any work begins, we put the scope and the fee in writing so you know exactly what you are paying for. We are compensated only by our clients, never by commissions on products.",
  },
];

export default function WlrTemplatesLocalServicesApproachAndFaq() {
  return (
    <section
      id="local-details"
      aria-labelledby="local-details-heading"
      className="w-full bg-[var(--color-surface-alt)] py-12"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="font-sans font-semibold text-sm uppercase tracking-wide text-[var(--color-primary)]">
            Our Approach
          </p>
          <h2
            id="local-details-heading"
            className="mt-2 font-serif font-bold text-2xl md:text-3xl leading-tight text-[var(--color-foreground)]"
          >
            What to Expect
          </h2>
          <p className="mt-3 font-sans font-normal text-base leading-relaxed text-[var(--color-foreground)]/80">
            Our advice starts with your financial goals.
          </p>
        </div>

        {/* Ruled icon strip: four approach highlights */}
        <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 border-y border-[var(--color-border)] py-8">
          {highlights.map(({ icon: Icon, title, body }) => (
            <li key={title} className="flex min-w-0 flex-col">
              <span
                aria-hidden="true"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)]"
              >
                <Icon className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <h3 className="mt-4 font-sans font-semibold text-base text-[var(--color-foreground)]">
                {title}
              </h3>
              <p className="mt-1.5 font-sans font-normal text-sm leading-relaxed text-[var(--color-foreground)]/75">
                {body}
              </p>
            </li>
          ))}
        </ul>

        {/* Two-column accordion grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 items-start">
          <Accordion type="single" collapsible className="w-full">
            {faqs.slice(0, 1).map((faq, i) => (
              <AccordionItem
                key={faq.question}
                value={`faq-${i}`}
                className="rounded-[var(--radius-lg,14px)] border border-[var(--color-border)] bg-[var(--color-surface)] px-6"
              >
                <h3>
                  <AccordionTrigger className="text-left font-sans font-semibold text-base text-[var(--color-foreground)] hover:no-underline focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]">
                    {faq.question}
                  </AccordionTrigger>
                </h3>
                <AccordionContent className="font-sans font-normal text-base leading-relaxed text-[var(--color-foreground)]/80">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <Accordion type="single" collapsible className="w-full">
            {faqs.slice(1).map((faq, i) => (
              <AccordionItem
                key={faq.question}
                value={`faq-${i + 1}`}
                className="rounded-[var(--radius-lg,14px)] border border-[var(--color-border)] bg-[var(--color-surface)] px-6"
              >
                <h3>
                  <AccordionTrigger className="text-left font-sans font-semibold text-base text-[var(--color-foreground)] hover:no-underline focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]">
                    {faq.question}
                  </AccordionTrigger>
                </h3>
                <AccordionContent className="font-sans font-normal text-base leading-relaxed text-[var(--color-foreground)]/80">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="mt-10">
          <Link
            href="/service-areas"
            data-track-label="faq_view_service_areas"
            className="inline-flex items-center gap-2 rounded-[8px] bg-[var(--color-primary)] px-6 py-3 font-sans font-semibold text-base text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2"
          >
            View Service Areas
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
