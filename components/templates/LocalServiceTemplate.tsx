"use client";

import React, { useState } from "react";
import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import { readCptView, type CptView } from "@/components/templates/cpt-data";
import { Compass, ShieldCheck, MapPin, Landmark, ArrowRight, ChevronRight, FileText, Users } from "lucide-react";

export type LocalServiceData = unknown;

const serif = { fontFamily: "'Merriweather', Georgia, 'Times New Roman', serif" } as const;

function DetailRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  if (!value) return null;
  return (
    <div className="flex items-start gap-4 py-4 border-b border-[var(--border)] last:border-b-0">
      <span className="mt-0.5 text-[var(--primary)]" aria-hidden="true">{icon}</span>
      <div>
        <dt className="text-[11px] uppercase tracking-[0.18em] text-[var(--muted-foreground)]">{label}</dt>
        <dd className="mt-1 text-[var(--foreground)] text-sm leading-relaxed">{value}</dd>
      </div>
    </div>
  );
}

export function LocalServiceTemplate({ data }: { data: LocalServiceData }) {
  const view: CptView = readCptView(data);
  const [activeTab, setActiveTab] = useState<number>(0);

  const hero = view.hero;
  const sections: CptView["sections"] = Array.isArray(view.sections) ? view.sections : [];
  const faqs: CptView["faqs"] = Array.isArray(view.faqs) ? view.faqs : [];
  const relatedLinks: CptView["relatedLinks"] = Array.isArray(view.relatedLinks) ? view.relatedLinks : [];
  const availableServices: CptView["availableServices"] = Array.isArray(view.availableServices) ? view.availableServices : [];
  const tags: string[] = Array.isArray(view.tags) ? view.tags : [];
  const cta = view.cta;
  const parentArea = view.parentArea;
  const featuredImageUrl = view.featuredImageUrl;
  const ctaHeadline = cta?.headline ?? "";

  const heroCtaHref = hero && hero.ctaLink ? hero.ctaLink : "/contact";
  const heroCtaText = hero && hero.ctaText ? hero.ctaText : "Request a Consultation";

  return (
    <div className="flex-1 min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col">
      {/* ——— Opening: centered typographic masthead ——— */}
      <section className="wlr-bg-editorial-rules border-b border-[var(--border)]">
        <div className="mx-auto w-full max-w-5xl px-6 lg:px-10 pt-16 pb-10 text-center">
          {view.category ? (
            <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--primary)]">{view.category}</p>
          ) : null}
          <h1 className="mt-5 text-3xl sm:text-4xl lg:text-[44px] leading-[1.15] tracking-tight" style={serif}>
            {view.title}
          </h1>
          {hero && hero.subheadline ? (
            <p className="mt-5 mx-auto max-w-2xl text-[var(--muted-foreground)] text-base leading-relaxed">
              {hero.subheadline}
            </p>
          ) : null}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href={heroCtaHref}
              className="inline-flex items-center gap-2 rounded-sm bg-[var(--primary)] px-7 py-3 text-sm font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90"
            >
              {heroCtaText}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              data-open-quote={view.title}
              className="inline-flex items-center gap-2 rounded-sm border border-[var(--border)] px-7 py-3 text-sm font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--surface-alt)]"
            >
              Start a Conversation
            </Link>
          </div>
          {featuredImageUrl ? (
            <div className="mt-12">
              <img
                src={featuredImageUrl}
                alt={`${view.title} — Meridian Private Wealth advisory context`}
                loading="eager"
                decoding="sync"
                className="h-56 sm:h-72 w-full object-cover rounded-sm border border-[var(--border)]"
              />
            </div>
          ) : null}
        </div>
      </section>

      {/* ——— Details: hairline list with small icons ——— */}
      <section className="mx-auto w-full max-w-5xl px-6 lg:px-10 py-12">
        <dl className="mx-auto max-w-3xl">
          <DetailRow icon={<MapPin className="h-4 w-4" aria-hidden="true" />} label="Service Area" value={view.title} />
          <DetailRow
            icon={<Landmark className="h-4 w-4" aria-hidden="true" />}
            label="Provided By"
            value={view.parentService && view.parentService.label ? view.parentService.label : "Meridian Private Wealth"}
          />
          <DetailRow
            icon={<ShieldCheck className="h-4 w-4" aria-hidden="true" />}
            label="Approach"
            value="Fiduciary-minded, transparent, and disciplined — strategies aligned with your long-term goals."
          />
          {tags.length > 0 ? (
            <div className="flex items-start gap-4 py-4">
              <span className="mt-0.5 text-[var(--primary)]" aria-hidden="true">
                <Compass className="h-4 w-4" />
              </span>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.18em] text-[var(--muted-foreground)]">Focus Areas</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {tags.map((tag: string) => (
                    <span
                      key={tag}
                      className="rounded-sm border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-1 text-xs text-[var(--foreground)]"
                    >
                      {tag}
                    </span>
                  ))}
                </dd>
              </div>
            </div>
          ) : null}
        </dl>
      </section>

      {/* ——— Offerings: tabs per section group ——— */}
      {sections.length > 0 ? (
        <section className="border-y border-[var(--border)] bg-[var(--surface-alt)]">
          <div className="mx-auto w-full max-w-5xl px-6 lg:px-10 py-12">
            <div role="tablist" aria-label="Advisory offerings" className="flex flex-wrap gap-x-8 gap-y-2 border-b border-[var(--border)]">
              {sections.map((section: CptView["sections"][number], i: number) => (
                <button
                  key={section.id ?? `tab-${i}`}
                  role="tab"
                  id={`tab-${i}`}
                  aria-selected={activeTab === i}
                  aria-controls={`panel-${i}`}
                  onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                    e.preventDefault();
                    setActiveTab(i);
                  }}
                  className={`-mb-px border-b-2 px-1 py-3 text-sm transition-colors ${
                    activeTab === i
                      ? "border-[var(--primary)] text-[var(--primary)] font-medium"
                      : "border-transparent text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {section.heading || `Overview ${i + 1}`}
                </button>
              ))}
            </div>
            {sections.map((section: CptView["sections"][number], i: number) => {
              const paragraphs = Array.isArray(section.paragraphs) ? section.paragraphs : [];
              const bullets = Array.isArray(section.bullets) ? section.bullets : [];
              const stats = Array.isArray(section.stats) ? section.stats : [];
              const tableHeaders = section.table?.headers ?? [];
              const tableRows = section.table?.rows ?? [];
              return (
                <div
                  key={section.id ?? `panel-${i}`}
                  role="tabpanel"
                  id={`panel-${i}`}
                  aria-labelledby={`tab-${i}`}
                  hidden={activeTab !== i}
                  className="grid gap-10 pt-10 lg:grid-cols-[1.6fr_1fr]"
                >
                  <div>
                    {section.eyebrow || (i === 0 && view.seo?.firstH2) ? (
                      <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--primary)]">
                        {section.eyebrow || view.seo?.firstH2}
                      </p>
                    ) : null}
                    <h2 className="mt-2 text-2xl sm:text-3xl leading-snug" style={serif}>
                      {section.heading}
                    </h2>
                    {paragraphs.map((p: string, pi: number) => (
                      <p key={pi} className="mt-4 text-[var(--muted-foreground)] leading-relaxed">
                        {p}
                      </p>
                    ))}
                    {bullets.length > 0 ? (
                      <ul className="mt-6 space-y-3">
                        {bullets.map((b: string, bi: number) => (
                          <li key={bi} className="flex items-start gap-3 text-sm leading-relaxed text-[var(--foreground)]">
                            <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    {tableHeaders.length > 0 && tableRows.length > 0 ? (
                      <div className="mt-8 overflow-x-auto">
                        <table className="w-full border-collapse text-sm">
                          <thead>
                            <tr>
                              {tableHeaders.map((h: string, hi: number) => (
                                <th
                                  key={hi}
                                  className="border-b border-[var(--foreground)] px-3 py-2 text-left text-[11px] uppercase tracking-[0.16em] text-[var(--muted-foreground)] font-medium"
                                >
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {tableRows.map((row: string[], ri: number) => (
                              <tr key={ri} className="border-b border-[var(--border)]">
                                {row.map((cell: string, ci: number) => (
                                  <td key={ci} className="px-3 py-3 text-[var(--foreground)]">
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
                  <aside>
                    {activeTab === 0 && featuredImageUrl ? (
                      <img
                        src={featuredImageUrl}
                        alt={`${section.heading || "Advisory"} — client consultation imagery`}
                        loading="eager"
                        decoding="sync"
                        className="h-64 w-full rounded-sm border border-[var(--border)] object-cover"
                      />
                    ) : null}
                    {stats.length > 0 ? (
                      <dl className="mt-6 grid grid-cols-2 gap-px border border-[var(--border)] bg-[var(--border)]">
                        {stats.map((s: CptView["sections"][number]["stats"][number], si: number) => (
                          <div key={si} className="bg-[var(--background)] p-4">
                            <dt className="text-xl text-[var(--primary)]" style={serif}>{s.value}</dt>
                            <dd className="mt-1 text-xs text-[var(--muted-foreground)] leading-snug">{s.label}</dd>
                          </div>
                        ))}
                      </dl>
                    ) : null}
                    {availableServices.length > 0 ? (
                      <nav aria-label="Related offerings" className="mt-6 border-t border-[var(--border)] pt-4">
                        <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--muted-foreground)]">Also Offered</p>
                        <ul className="mt-3 space-y-2">
                          {availableServices.map((svc: CptView["availableServices"][number], si: number) => (
                            <li key={si}>
                              <Link
                                href={svc.href}
                                className="inline-flex items-center gap-2 text-sm text-[var(--foreground)] hover:text-[var(--primary)]"
                              >
                                {svc.label}
                                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </nav>
                    ) : null}
                  </aside>
                </div>
              );
            })}
          </div>
        </section>
      ) : null}

      {/* ——— Questions: centered narrow column ——— */}
      {faqs.length > 0 ? (
        <section className="mx-auto w-full max-w-2xl px-6 lg:px-10 py-12">
          <div className="text-center">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--primary)]">Client Questions</p>
            <h2 className="mt-2 text-2xl sm:text-3xl" style={serif}>Considerations Before We Begin</h2>
          </div>
          <div className="mt-8">
            {faqs.map((faq: CptView["faqs"][number], fi: number) => (
              <details key={fi} className="group border-b border-[var(--border)] py-4">
                <summary className="flex cursor-pointer items-center justify-between gap-4 text-left text-[var(--foreground)] text-sm font-medium marker:hidden">
                  {faq.question}
                  <span className="text-[var(--primary)] transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      ) : null}

      {/* ——— Related links ——— */}
      {relatedLinks.length > 0 ? (
        <section className="border-t border-[var(--border)] bg-[var(--surface-alt)]">
          <div className="mx-auto w-full max-w-5xl px-6 lg:px-10 py-12">
            <div className="flex items-center gap-3">
              <Users className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
              <h2 className="text-lg" style={serif}>Explore Nearby Communities</h2>
            </div>
            <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
              {relatedLinks.map((link: CptView["relatedLinks"][number], li: number) => (
                <li key={li}>
                  <Link href={link.href} className="inline-flex items-center gap-2 text-sm text-[var(--foreground)] hover:text-[var(--primary)]">
                    <FileText className="h-3.5 w-3.5 text-[var(--primary)]" aria-hidden="true" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 border-t border-[var(--border)] pt-8">
              <h2 className="text-lg" style={serif}>More from Meridian Private Wealth</h2>
              <div className="mt-4">
                <DynamicPostFeed postTypeSlug="local-services" contextual={{ currentSlug: view.slug, tags: view.tags }} limit={3} />
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {/* ——— Next Step: high-contrast band ——— */}
      {ctaHeadline ? (
        <section className="mt-auto bg-[var(--primary)] text-[var(--primary-foreground)]">
          <div className="mx-auto w-full max-w-5xl px-6 lg:px-10 py-16 text-center">
            <h2 className="text-2xl sm:text-3xl leading-snug" style={serif}>{ctaHeadline}</h2>
            {cta?.description ? (
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[var(--primary-foreground)] opacity-90">
                {cta.description}
              </p>
            ) : null}
            <Link
              href={cta?.buttonLink ? cta.buttonLink : "/contact"}
              data-open-quote={view.title}
              className="mt-8 inline-flex items-center gap-2 rounded-sm border border-[var(--primary-foreground)] bg-transparent px-8 py-3 text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary-foreground)] hover:text-[var(--primary)]"
            >
              {cta?.buttonText ? cta.buttonText : "Schedule Your Consultation"}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      ) : null}
    </div>
  );
}
