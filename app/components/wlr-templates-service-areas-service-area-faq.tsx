const faqs = [
  {
    question: "Who do you work with?",
    answer:
      "We advise individuals, families, business owners and professionals who want a clear, disciplined approach to managing their wealth.",
  },
  {
    question: "Where do you work with clients?",
    answer:
      "We serve clients in Boston and across Massachusetts, including Cambridge, Brookline, Newton, Wellesley, Lexington, Concord and Winchester.",
  },
  {
    question: "How do I get started?",
    answer:
      "Schedule a private consultation to talk through your goals and see whether our services are the right fit for you.",
  },
];

export default function WlrTemplatesServiceAreasServiceAreaFaq() {
  return (
    <section
      aria-labelledby="area-faq-heading"
      className="w-full bg-[var(--color-neutral-dark)] py-12 text-[var(--color-neutral-dark-foreground)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <h2
          id="area-faq-heading"
          className="font-serif font-semibold text-3xl leading-tight"
        >
          Common Questions
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="border-t border-white/20 pt-6 md:border-t-0 md:border-l md:pl-8 md:pt-0"
            >
              <h3 className="flex items-start gap-3 font-sans font-medium text-lg leading-snug">
                <span
                  aria-hidden="true"
                  className="mt-2 inline-block h-2 w-2 shrink-0 rounded-full bg-[var(--color-primary)]"
                />
                {faq.question}
              </h3>
              <p className="mt-3 font-sans font-normal text-base leading-relaxed text-white/80">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
