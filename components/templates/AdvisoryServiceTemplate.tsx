import React from "react";
import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import { readCptView, type CptView } from "@/components/templates/cpt-data";
import { Phone, CalendarCheck, ArrowRight, Check } from "lucide-react";

export type AdvisoryServiceData = unknown;

type Section = CptView["sections"][number];

function FactsRail({ facts }: { facts: { value: string; label: string }[] }): React.ReactElement | null {
  if (facts.length === 0) return null;
  return (
    <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 border-t border-[var(--border)]">
      {facts.map((fact: { value: string; label: string }, i: number) => (
        <div
          key={`fact-${i}`}
          className={`py-6 sm:px-6 ${i > 0 ? "sm:border-l border-[var(--border)]" : "sm:pl-0"}`}
        >
          <p className="font-serif text-3xl text-[var(--primary)]">{fact.value}</p>
          <p className="mt-1 text-sm text-[var(--muted-foreground)]">{fact.label}</p>
        </div>
      ))}
    </div>
  );
}

function SectionProse({ section }: { section: Section }): React.ReactElement {
  const paragraphs = Array.isArray(section.paragraphs) ? section.paragraphs : [];
  const bullets = Array.isArray(section.bullets) ? section.bullets : [];
  const stats = Array.isArray(section.stats) ? section.stats : [];
  const tableHeaders = section.table?.headers ?? [];
  const tableRows = section.table?.rows ?? [];
  return (
    <div className="max-w-3xl">
      {section.eyebrow ? (
        <p className="text-xs uppercase tracking-[0.2em] text-[var(--primary)] mb-3">{section.eyebrow}</p>
      ) : null}
      <h2 className="font-serif text-3xl md:text-4xl text-[var(--foreground)] leading-tight">{section.heading}</h2>
      <div className="mt-6 space-y-5">
        {paragraphs.map((paragraph: string, i: number) => (
          <p key={`p-${i}`} className="text-[var(--muted-foreground)] leading-relaxed">
            {paragraph}
          </p>
        ))}
      </div>
      {bullets.length > 0 ? (
        <ul className="mt-6 space-y-3">
          {bullets.map((bullet: string, i: number) => (
            <li key={`b-${i}`} className="flex items-start gap-3">
              <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--primary)]" aria-hidden="true" />
              <span className="text-[var(--foreground)]">{bullet}</span>
            </li>
          ))}
        </ul>
      ) : null}
      {stats.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 border border-[var(--border)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--border)]">
          {stats.map((stat: { value: string; label: string }, i: number) => (
            <div key={`s-${i}`} className="p-5">
              <p className="font-serif text-2xl text-[var(--foreground)]">{stat.value}</p>
              <p className="mt-1 text-sm text-[var(--muted-foreground)]">{stat.label}</p>
            </div>
          ))}
        </div>
      ) : null}
      {tableHeaders.length > 0 && tableRows.length > 0 ? (
        <div className="mt-8 overflow-x-auto">
          <table className="w-full text-left border border-[var(--border)]">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--surface-alt)]">
                {tableHeaders.map((header: string, i: number) => (
                  <th key={`th-${i}`} className="px-4 py-3 text-sm font-medium text-[var(--foreground)]">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tableRows.map((row: string[], i: number) => (
                <tr key={`tr-${i}`} className="border-b border-[var(--border)] last:border-b-0">
                  {row.map((cell: string, j: number) => (
                    <td key={`td-${i}-${j}`} className="px-4 py-3 text-sm text-[var(--muted-foreground)]">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </div>
  );
}

export function AdvisoryServiceTemplate({ data }: { data: AdvisoryServiceData }): React.ReactElement {
  const view: CptView = readCptView(data);

  const hero = view.hero;
  const cta = view.cta;
  const faqs = Array.isArray(view.faqs) ? view.faqs : [];
  const sections = Array.isArray(view.sections) ? view.sections : [];
  const relatedLinks = Array.isArray(view.relatedLinks) ? view.relatedLinks : [];
  const availableServices = Array.isArray(view.availableServices) ? view.availableServices : [];
  const parentArea = view.parentArea ?? null;
  const featuredImageUrl = view.featuredImageUrl ?? null;

  const firstEyebrow = view.seo?.firstH2 ?? "";

  return (
    <div className="flex-1 min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col">
      {/* Opening */}
      <section className="wlr-bg-editorial-rules border-b border-[var(--border)]">
        <div className="mx-auto w-full max-w-6xl px-6 pt-16 pb-12">
          {view.category ? (
            <p className="text-xs uppercase tracking-[0.25em] text-[var(--primary)] mb-4">{view.category}</p>
          ) : null}
          <h1 className="font-serif text-4xl md:text-5xl leading-tight max-w-3xl">
            {hero?.headline || view.title}
          </h1>
          {hero?.subheadline ? (
            <p className="mt-5 max-w-2xl text-lg text-[var(--muted-foreground)] leading-relaxed">
              {hero.subheadline}
            </p>
          ) : null}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            {hero?.ctaText && hero?.ctaLink ? (
              <Link
                href={hero.ctaLink}
                data-open-quote={view.title}
                className="inline-flex items-center gap-2 bg-[var(--primary)] text-[var(--primary-foreground)] px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
              >
                {hero.ctaText}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            ) : (
              <Link
                href="/contact"
                data-open-quote={view.title}
                className="inline-flex items-center gap-2 bg-[var(--primary)] text-[var(--primary-foreground)] px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
              >
                Request a Consultation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
            <Link
              href="tel:+16175550142"
              className="inline-flex items-center gap-2 border border-[var(--border)] px-6 py-3 text-sm font-medium text-[var(--foreground)] hover:bg-[var(--surface-alt)] transition-colors"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Speak with an Advisor
            </Link>
          </div>
          <FactsRail
            facts={[
              { value: "Fiduciary", label: "Advice held to a fiduciary standard, always" },
              { value: "25+ yrs", label: "Guiding families and business owners" },
              { value: "1:1", label: "A dedicated advisor for every client" },
            ]}
          />
        </div>
      </section>

      {/* Details */}
      {sections.length > 0 ? (
        <section className="border-b border-[var(--border)]">
          <div className="mx-auto w-full max-w-6xl px-6 py-12 space-y-16">
            {sections.map((section: Section, i: number) => (
              <SectionProse key={section.id || `section-${i}`} section={section} />
            ))}
          </div>
        </section>
      ) : null}

      {/* Process — alternating photo + step pairs */}
      {featuredImageUrl ? (
        <section className="border-b border-[var(--border)] bg-[var(--surface-alt)]">
          <div className="mx-auto w-full max-w-6xl px-6 py-12">
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--primary)] mb-3">The Engagement</p>
            <h2 className="font-serif text-3xl md:text-4xl">How we work with you</h2>
            <div className="mt-10 space-y-12">
              {[
                {
                  step: "01",
                  title: "Discovery conversation",
                  text: "We begin by listening — your goals, obligations, and the decisions ahead of you — before any recommendation is made.",
                },
                {
                  step: "02",
                  title: "A written plan",
                  text: "You receive a clear, documented strategy covering investments, retirement, estate coordination, and tax efficiency.",
                },
                {
                  step: "03",
                  title: "Disciplined stewardship",
                  text: "We implement the plan, then review it with you on a set cadence — adjusting for markets, legislation, and life.",
                },
              ].map((step: { step: string; title: string; text: string }, i: number) => (
                <div
                  key={step.step}
                  className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
                >
                  <div className={i % 2 === 1 ? "md:order-2" : ""}>
                    <img
                      src={featuredImageUrl}
                      alt={`${view.title} — ${step.title}`}
                      loading="eager"
                      decoding="sync"
                      className="w-full aspect-[4/3] object-cover border border-[var(--border)]"
                    />
                  </div>
                  <div className={i % 2 === 1 ? "md:order-1" : ""}>
                    <p className="font-serif text-5xl text-[var(--primary)]">{step.step}</p>
                    <h3 className="mt-3 font-serif text-2xl text-[var(--foreground)]">{step.title}</h3>
                    <p className="mt-3 text-[var(--muted-foreground)] leading-relaxed">{step.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Questions — two-column flowing list */}
      {faqs.length > 0 ? (
        <section className="border-b border-[var(--border)]">
          <div className="mx-auto w-full max-w-6xl px-6 py-12">
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--primary)] mb-3">Questions</p>
            <h2 className="font-serif text-3xl md:text-4xl">Common questions, answered plainly</h2>
            <div className="mt-10 columns-1 md:columns-2 gap-10 [column-fill:_balance]">
              {faqs.map((faq: { question: string; answer: string }, i: number) => (
                <div key={`faq-${i}`} className="break-inside-avoid mb-8 border-t border-[var(--border)] pt-5">
                  <h3 className="font-serif text-lg text-[var(--foreground)]">{faq.question}</h3>
                  <p className="mt-2 text-sm text-[var(--muted-foreground)] leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Next Step — two side-by-side action panels */}
      {cta?.headline ? (
        <section className="border-b border-[var(--border)]">
          <div className="mx-auto w-full max-w-6xl px-6 py-12">
            <h2 className="font-serif text-3xl md:text-4xl">{cta.headline}</h2>
            {cta.description ? (
              <p className="mt-4 max-w-2xl text-[var(--muted-foreground)] leading-relaxed">{cta.description}</p>
            ) : null}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border border-[var(--border)] bg-[var(--surface-alt)] p-8 flex flex-col">
                <CalendarCheck className="h-6 w-6 text-[var(--primary)]" aria-hidden="true" />
                <h3 className="mt-4 font-serif text-xl text-[var(--foreground)]">Book a consultation online</h3>
                <p className="mt-2 text-sm text-[var(--muted-foreground)] flex-1">
                  Choose a time that suits you and tell us what you would like to discuss.
                </p>
                {cta.buttonText && cta.buttonLink ? (
                  <Link
                    href={cta.buttonLink}
                    data-open-quote={view.title}
                    className="mt-6 inline-flex items-center gap-2 self-start bg-[var(--primary)] text-[var(--primary-foreground)] px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
                  >
                    {cta.buttonText}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                ) : (
                  <Link
                    href="/contact"
                    data-open-quote={view.title}
                    className="mt-6 inline-flex items-center gap-2 self-start bg-[var(--primary)] text-[var(--primary-foreground)] px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
                  >
                    Book Online
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
              <div className="border border-[var(--border)] bg-[var(--surface-alt)] p-8 flex flex-col">
                <Phone className="h-6 w-6 text-[var(--primary)]" aria-hidden="true" />
                <h3 className="mt-4 font-serif text-xl text-[var(--foreground)]">Call the advisory desk</h3>
                <p className="mt-2 text-sm text-[var(--muted-foreground)] flex-1">
                  Speak directly with an advisor — no call centre, no obligation.
                </p>
                <a
                  href="tel:+16175550142"
                  className="mt-6 inline-flex items-center gap-2 self-start border border-[var(--primary)] text-[var(--primary)] px-6 py-3 text-sm font-medium hover:bg-[var(--primary)] hover:text-[var(--primary-foreground)] transition-colors"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  (617) 555-0142
                </a>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {/* Related Advisory Services */}
      <section className="border-b border-[var(--border)]">
        <div className="mx-auto w-full max-w-6xl px-6 py-12">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--primary)] mb-3">Further Reading</p>
          <h2 className="font-serif text-3xl md:text-4xl">Related advisory services</h2>
          <div className="mt-8">
            <DynamicPostFeed
              postTypeSlug="advisory-services"
              contextual={{ currentSlug: view.slug, tags: view.tags }}
              limit={3}
            />
          </div>
        </div>
      </section>

      {/* Contextual links */}
      {(availableServices.length > 0 || relatedLinks.length > 0 || parentArea) ? (
        <section>
          <div className="mx-auto w-full max-w-6xl px-6 py-12">
            <h2 className="font-serif text-2xl">Explore more from Meridian Private Wealth</h2>
            <div className="mt-6 flex flex-wrap gap-3">
              {parentArea ? (
                <Link
                  href={parentArea.href}
                  className="inline-flex items-center border border-[var(--border)] px-4 py-2 text-sm text-[var(--foreground)] hover:bg-[var(--surface-alt)] transition-colors"
                >
                  {parentArea.label}
                </Link>
              ) : null}
              {availableServices.map((service: { label: string; href: string }, i: number) => (
                <Link
                  key={`svc-${i}`}
                  href={service.href}
                  className="inline-flex items-center border border-[var(--border)] px-4 py-2 text-sm text-[var(--foreground)] hover:bg-[var(--surface-alt)] transition-colors"
                >
                  {service.label}
                </Link>
              ))}
              {relatedLinks.map((link: { label: string; href: string }, i: number) => (
                <Link
                  key={`rel-${i}`}
                  href={link.href}
                  className="inline-flex items-center border border-[var(--border)] px-4 py-2 text-sm text-[var(--foreground)] hover:bg-[var(--surface-alt)] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}

export default AdvisoryServiceTemplate;
