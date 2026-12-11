import React from "react";
import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import { readCptView, type CptView } from "@/components/templates/cpt-data";
import { ArrowRight, Phone, CalendarCheck, MapPin, ChevronRight } from "lucide-react";

export type ServiceAreaData = unknown;

export function ServiceAreaTemplate({ data }: { data: ServiceAreaData }) {
  const view: CptView = readCptView(data);

  const hero = view.hero;
  const heroHeadline = hero?.headline && hero.headline.length > 0 ? hero.headline : view.title;
  const heroSub = hero?.subheadline ?? "";
  const heroCtaText = hero?.ctaText && hero.ctaText.length > 0 ? hero.ctaText : "Schedule a Consultation";
  const heroCtaLink = hero?.ctaLink && hero.ctaLink.length > 0 ? hero.ctaLink : "/contact";

  const sections: CptView["sections"] = Array.isArray(view.sections) ? view.sections : [];
  const faqs: CptView["faqs"] = Array.isArray(view.faqs) ? view.faqs : [];
  const services: CptView["availableServices"] = Array.isArray(view.availableServices) ? view.availableServices : [];
  const relatedLinks: CptView["relatedLinks"] = Array.isArray(view.relatedLinks) ? view.relatedLinks : [];
  const tags: string[] = Array.isArray(view.tags) ? view.tags : [];
  const cta = view.cta;
  const parentService = view.parentService;
  const parentArea = view.parentArea;
  const featuredImageUrl: string | null = view.featuredImageUrl ?? null;

  const firstEyebrowSeed = view.seo?.firstH2 && view.seo.firstH2.length > 0 ? view.seo.firstH2 : "";

  return (
    <div className="flex-1 min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col">
      {/* ── 1. Opening: asymmetric 7/5 hero ─────────────────────────── */}
      <section className="wlr-bg-editorial-rules border-b border-[var(--border)]">
        <div className="mx-auto w-full max-w-6xl px-6 pt-12 pb-12 md:pt-16 md:pb-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-center">
            <div className="md:col-span-7">
              <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-xs text-[var(--muted-foreground)] mb-6">
                <Link href="/" className="hover:text-[var(--primary)]">Home</Link>
                <ChevronRight className="h-3 w-3" aria-hidden="true" />
                <Link href="/service-areas" className="hover:text-[var(--primary)]">Service Areas</Link>
                <ChevronRight className="h-3 w-3" aria-hidden="true" />
                <span className="text-[var(--foreground)]">{view.title}</span>
              </nav>
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted-foreground)] mb-4">
                {view.category && view.category.length > 0 ? view.category : "Meridian Private Wealth"}
              </p>
              <h1 className="font-serif text-4xl md:text-5xl leading-[1.1] tracking-tight text-[var(--foreground)]">
                {heroHeadline}
              </h1>
              {heroSub.length > 0 ? (
                <p className="mt-5 text-base md:text-lg leading-relaxed text-[var(--muted-foreground)] max-w-prose">
                  {heroSub}
                </p>
              ) : null}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href={heroCtaLink}
                  className="inline-flex items-center gap-2 rounded-sm bg-[var(--primary)] px-6 py-3 text-sm font-medium text-[var(--primary-foreground)] hover:opacity-90 transition-opacity"
                >
                  <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                  {heroCtaText}
                </Link>
                <Link
                  href="/contact"
                  data-open-quote={view.title}
                  className="inline-flex items-center gap-2 rounded-sm border border-[var(--border)] px-6 py-3 text-sm font-medium text-[var(--foreground)] hover:border-[var(--primary)] hover:text-[var(--primary)] transition-colors"
                >
                  Request an Introduction
                </Link>
              </div>
            </div>
            <div className="md:col-span-5">
              <figure className="border border-[var(--border)] bg-[var(--surface-alt)] p-2">
                {featuredImageUrl ? (
                  <img
                    src={featuredImageUrl}
                    alt={`Financial advisory view of ${view.title}`}
                    loading="eager"
                    decoding="sync"
                    className="h-72 md:h-[26rem] w-full object-cover"
                  />
                ) : (
                  <div className="h-72 md:h-[26rem] w-full flex items-center justify-center bg-[var(--surface-alt)]">
                    <MapPin className="h-10 w-10 text-[var(--primary)]" aria-hidden="true" />
                  </div>
                )}
                <figcaption className="px-2 py-3 text-xs text-[var(--muted-foreground)]">
                  Serving clients throughout {view.title} — boutique, fiduciary-minded counsel.
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. Offerings: horizontally scrolling rail ────────────────── */}
      {services.length > 0 ? (
        <section className="border-b border-[var(--border)]" aria-label="Offerings">
          <div className="mx-auto w-full max-w-6xl px-6 py-12">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
              <h2 className="font-serif text-2xl md:text-3xl text-[var(--foreground)]">
                Wealth Management in {view.title}
              </h2>
              <Link href="/services" className="inline-flex items-center gap-1 text-sm font-medium text-[var(--primary)] hover:underline">
                View all services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory">
              {services.map((service: CptView["availableServices"][number], i: number) => (
                <Link
                  key={`${service.href}-${i}`}
                  href={service.href}
                  className="group snap-start shrink-0 w-64 border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--primary)] transition-colors"
                >
                  <div className="h-28 w-full bg-[var(--surface-alt)] flex items-center justify-center border-b border-[var(--border)]">
                    <span className="font-serif text-3xl text-[var(--primary)]" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="p-4">
                    <h3 className="text-sm font-medium text-[var(--foreground)] group-hover:text-[var(--primary)] transition-colors">
                      {service.label}
                    </h3>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs text-[var(--muted-foreground)]">
                      Explore
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* ── 3. Details: prose beside inclusions panel ─────────────────── */}
      {sections.length > 0 ? (
        <section className="border-b border-[var(--border)]" aria-label="Details">
          <div className="mx-auto w-full max-w-6xl px-6 py-12">
            {sections.map((section: CptView["sections"][number], i: number) => {
              const paragraphs: string[] = Array.isArray(section.paragraphs) ? section.paragraphs : [];
              const bullets: string[] = Array.isArray(section.bullets) ? section.bullets : [];
              const stats: CptView["sections"][number]["stats"] = Array.isArray(section.stats) ? section.stats : [];
              const tableHeaders: string[] = section.table?.headers ?? [];
              const tableRows: string[][] = section.table?.rows ?? [];
              const eyebrow = i === 0 && firstEyebrowSeed.length > 0 ? firstEyebrowSeed : section.eyebrow;

              return (
                <article key={section.id ?? `section-${i}`} className={i > 0 ? "mt-12 pt-12 border-t border-[var(--border)]" : ""}>
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
                    <div className="md:col-span-7">
                      {eyebrow && eyebrow.length > 0 ? (
                        <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted-foreground)] mb-3">{eyebrow}</p>
                      ) : null}
                      <h2 className="font-serif text-2xl md:text-3xl leading-snug text-[var(--foreground)]">
                        {section.heading}
                      </h2>
                      <div className="mt-5 space-y-4">
                        {paragraphs.map((paragraph: string, p: number) => (
                          <p key={`p-${p}`} className="text-[15px] leading-relaxed text-[var(--muted-foreground)]">
                            {paragraph}
                          </p>
                        ))}
                      </div>
                      {tableHeaders.length > 0 && tableRows.length > 0 ? (
                        <div className="mt-8 overflow-x-auto border border-[var(--border)]">
                          <table className="w-full text-sm">
                            <thead>
                              <tr className="bg-[var(--surface-alt)]">
                                {tableHeaders.map((header: string, h: number) => (
                                  <th key={`th-${h}`} className="border-b border-[var(--border)] px-4 py-3 text-left font-medium text-[var(--foreground)]">
                                    {header}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {tableRows.map((row: string[], r: number) => (
                                <tr key={`tr-${r}`} className="border-b border-[var(--border)] last:border-b-0">
                                  {row.map((cell: string, c: number) => (
                                    <td key={`td-${c}`} className="px-4 py-3 text-[var(--muted-foreground)]">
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
                    <aside className="md:col-span-5">
                      <div className="border border-[var(--border)] bg-[var(--surface-alt)] p-6 md:sticky md:top-8">
                        <h3 className="font-serif text-lg text-[var(--foreground)]">At a Glance</h3>
                        <div className="mt-1 mb-5 h-px w-12 bg-[var(--primary)]" aria-hidden="true" />
                        {stats.length > 0 ? (
                          <dl className="mb-6 space-y-4">
                            {stats.map((stat: CptView["sections"][number]["stats"][number], s: number) => (
                              <div key={`stat-${s}`} className="flex items-baseline justify-between gap-4 border-b border-[var(--border)] pb-3 last:border-b-0 last:pb-0">
                                <dt className="text-xs text-[var(--muted-foreground)]">{stat.label}</dt>
                                <dd className="font-serif text-xl text-[var(--primary)]">{stat.value}</dd>
                              </div>
                            ))}
                          </dl>
                        ) : null}
                        {bullets.length > 0 ? (
                          <ul className="space-y-3">
                            {bullets.map((bullet: string, b: number) => (
                              <li key={`b-${b}`} className="flex gap-3 text-sm text-[var(--muted-foreground)]">
                                <span className="mt-[7px] h-1.5 w-1.5 shrink-0 bg-[var(--primary)]" aria-hidden="true" />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        ) : null}
                        {parentService ? (
                          <p className="mt-6 border-t border-[var(--border)] pt-4 text-xs text-[var(--muted-foreground)]">
                            Part of{" "}
                            <Link href={parentService.href} className="text-[var(--primary)] hover:underline">
                              {parentService.label}
                            </Link>
                          </p>
                        ) : null}
                        {parentArea ? (
                          <p className="mt-2 text-xs text-[var(--muted-foreground)]">
                            Region:{" "}
                            <Link href={parentArea.href} className="text-[var(--primary)] hover:underline">
                              {parentArea.label}
                            </Link>
                          </p>
                        ) : null}
                      </div>
                    </aside>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ) : null}

      {/* ── 4. Questions: callouts in contrasting band ────────────────── */}
      {faqs.length > 0 ? (
        <section className="bg-[#1a1a18] text-white" aria-label="Questions">
          <div className="mx-auto w-full max-w-6xl px-6 py-12">
            <h2 className="font-serif text-2xl md:text-3xl text-white mb-8">
              Questions Clients in {view.title} Ask Most
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {faqs.slice(0, 3).map((faq: CptView["faqs"][number], f: number) => (
                <div key={`faq-${f}`} className="border-l-2 border-[var(--primary)] pl-5">
                  <h3 className="text-base font-medium text-white leading-snug">{faq.question}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-200">{faq.answer}</p>
                </div>
              ))}
            </div>
            {faqs.length > 3 ? (
              <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4">
                {faqs.slice(3).map((faq: CptView["faqs"][number], f: number) => (
                  <details key={`faq-more-${f}`} className="group border border-neutral-700 bg-[#1a1a18] px-5 py-4">
                    <summary className="cursor-pointer text-sm font-medium text-white list-none flex items-center justify-between gap-4">
                      {faq.question}
                      <ChevronRight className="h-4 w-4 text-neutral-400 group-open:rotate-90 transition-transform" aria-hidden="true" />
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed text-neutral-200">{faq.answer}</p>
                  </details>
                ))}
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      {/* ── Related Service Areas ─────────────────────────────────────── */}
      <section className="border-b border-[var(--border)]" aria-label="Related service areas">
        <div className="mx-auto w-full max-w-6xl px-6 py-12">
          <h2 className="font-serif text-2xl md:text-3xl text-[var(--foreground)] mb-2">
            Nearby Communities We Serve
          </h2>
          <div className="mb-8 h-px w-16 bg-[var(--primary)]" aria-hidden="true" />
          <DynamicPostFeed postTypeSlug="service-areas" contextual={{ currentSlug: view.slug, tags: tags }} limit={3} />
        </div>
      </section>

      {/* ── 5. Next Step: two side-by-side action panels ──────────────── */}
      <section aria-label="Next step">
        <div className="mx-auto w-full max-w-6xl px-6 py-12">
          {cta && cta.headline && cta.headline.length > 0 ? (
            <div className="mb-10 text-center max-w-2xl mx-auto">
              <h2 className="font-serif text-2xl md:text-3xl text-[var(--foreground)]">{cta.headline}</h2>
              {cta.description && cta.description.length > 0 ? (
                <p className="mt-3 text-[15px] leading-relaxed text-[var(--muted-foreground)]">{cta.description}</p>
              ) : null}
            </div>
          ) : null}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-[var(--border)] bg-[var(--surface-alt)] p-8 flex flex-col">
              <CalendarCheck className="h-6 w-6 text-[var(--primary)]" aria-hidden="true" />
              <h3 className="mt-4 font-serif text-xl text-[var(--foreground)]">Book a Consultation</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)] flex-1">
                Reserve a complimentary, no-obligation introductory conversation with a Meridian advisor.
              </p>
              <Link
                href={cta?.buttonLink && cta.buttonLink.length > 0 ? cta.buttonLink : "/contact"}
                data-open-quote={view.title}
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-sm bg-[var(--primary)] px-6 py-3 text-sm font-medium text-[var(--primary-foreground)] hover:opacity-90 transition-opacity"
              >
                {cta?.buttonText && cta.buttonText.length > 0 ? cta.buttonText : "Schedule Online"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="border border-[var(--border)] bg-[var(--surface)] p-8 flex flex-col">
              <Phone className="h-6 w-6 text-[var(--primary)]" aria-hidden="true" />
              <h3 className="mt-4 font-serif text-xl text-[var(--foreground)]">Speak With Us Directly</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)] flex-1">
                Prefer a conversation first? Call our Boston office and speak with a member of the advisory team.
              </p>
              <a
                href="tel:+16175550142"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-sm border border-[var(--border)] px-6 py-3 text-sm font-medium text-[var(--foreground)] hover:border-[var(--primary)] hover:text-[var(--primary)] transition-colors"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                (617) 555-0142
              </a>
            </div>
          </div>
          {relatedLinks.length > 0 ? (
            <div className="mt-10 border-t border-[var(--border)] pt-6">
              <h3 className="text-xs uppercase tracking-[0.2em] text-[var(--muted-foreground)] mb-4">Helpful Links</h3>
              <ul className="flex flex-wrap gap-x-6 gap-y-2">
                {relatedLinks.map((link: CptView["relatedLinks"][number], i: number) => (
                  <li key={`${link.href}-${i}`}>
                    <Link href={link.href} className="text-sm text-[var(--primary)] hover:underline">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </section>
    </div>
  );
}
