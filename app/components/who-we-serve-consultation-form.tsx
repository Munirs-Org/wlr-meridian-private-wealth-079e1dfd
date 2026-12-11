"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { submitLeadForm } from "@/lib/analytics/lead-form";

const AUDIENCE_OPTIONS = [
  "Individual or family",
  "Business owner",
  "Professional or executive",
  "Retiree or pre-retiree",
  "Not sure yet",
];

const TOPIC_OPTIONS = [
  "Investment strategy",
  "Retirement planning",
  "Estate planning coordination",
  "Tax-efficient wealth management",
  "Business succession",
  "Something else",
];

export default function WhoWeServeConsultationForm() {
  const [status, setStatus] = useState<"idle" | "pending" | "success" | "error">("idle");
  const [prefill, setPrefill] = useState({ subject: "", message: "" });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const subject = params.get("subject") || params.get("service") || params.get("item") || "";
    const message = params.get("message") || "";
    setPrefill({ subject, message });
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "pending") return;
    setStatus("pending");
    const outcome = await submitLeadForm(e.currentTarget);
    if (outcome === "success" || outcome === "spam") {
      setStatus("success");
    } else if (outcome === "error") {
      setStatus("error");
    } else {
      setStatus("idle");
    }
  }

  return (
    <section
      id="consultation"
      data-analytics-section="consultation"
      aria-labelledby="consultation-heading"
      className="wlr-bg-editorial-rules bg-surface py-12"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <div className="min-w-0">
            <p className="font-sans text-sm font-medium text-[#6e1f2a]">Private Consultation</p>
            <h2 id="consultation-heading" className="mt-2 font-serif text-3xl font-bold text-balance text-[#1a1a18]">
              Tell Us What You&rsquo;re Considering
            </h2>
            <p className="mt-4 font-sans text-base font-normal leading-relaxed text-[#1a1a18]">
              Share what you&rsquo;d like to discuss in a private consultation. Please leave out account numbers and
              other sensitive financial details.
            </p>
            <Link
              href="/contact"
              data-track-label="consultation_other_ways_to_contact"
              className="mt-6 inline-flex items-center gap-2 font-sans text-sm font-medium text-[#6e1f2a] underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-[#6e1f2a] focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              Other Ways to Contact Us
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          <div className="min-w-0 rounded-xl border border-[#dcd5c4] bg-white p-6 md:p-8">
            {status === "success" ? (
              <div role="status" aria-live="polite" className="py-8 text-center">
                <p className="font-serif text-2xl font-bold text-[#1a1a18]">Thank you for reaching out.</p>
                <p className="mt-3 font-sans text-base leading-relaxed text-[#1a1a18]">
                  Your message has been received. A member of our team will follow up with you shortly.
                </p>
              </div>
            ) : (
              <form
                id="who-we-serve-consultation-form"
                aria-label="Consultation inquiry"
                data-attribute="lead"
                noValidate
                data-wlr-lead-handled
                onSubmit={handleSubmit}
                className="grid grid-cols-1 gap-5 sm:grid-cols-2"
              >
                <input
                  type="text"
                  name="_honey"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="pointer-events-none absolute h-0 w-0 opacity-0"
                />

                <div className="min-w-0">
                  <label htmlFor="consultation-name" className="font-sans text-sm font-medium text-[#1a1a18]">
                    Name
                  </label>
                  <input
                    id="consultation-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    className="mt-1.5 w-full rounded-md border border-[#dcd5c4] bg-white px-3 py-2 font-sans text-base text-[#1a1a18] focus-visible:ring-2 focus-visible:ring-[#6e1f2a] focus-visible:outline-none"
                  />
                </div>

                <div className="min-w-0">
                  <label htmlFor="consultation-email" className="font-sans text-sm font-medium text-[#1a1a18]">
                    Email
                  </label>
                  <input
                    id="consultation-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className="mt-1.5 w-full rounded-md border border-[#dcd5c4] bg-white px-3 py-2 font-sans text-base text-[#1a1a18] focus-visible:ring-2 focus-visible:ring-[#6e1f2a] focus-visible:outline-none"
                  />
                </div>

                <div className="min-w-0">
                  <label htmlFor="consultation-audience" className="font-sans text-sm font-medium text-[#1a1a18]">
                    Which best describes you? <span className="font-normal text-[#6e1f2a]">(optional)</span>
                  </label>
                  <select
                    id="consultation-audience"
                    name="audience"
                    className="mt-1.5 w-full rounded-md border border-[#dcd5c4] bg-white px-3 py-2 font-sans text-base text-[#1a1a18] focus-visible:ring-2 focus-visible:ring-[#6e1f2a] focus-visible:outline-none"
                  >
                    <option value="">Select one</option>
                    {AUDIENCE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="min-w-0">
                  <label htmlFor="consultation-topic" className="font-sans text-sm font-medium text-[#1a1a18]">
                    Planning topic <span className="font-normal text-[#6e1f2a]">(optional)</span>
                  </label>
                  <select
                    id="consultation-topic"
                    name="topic"
                    defaultValue={prefill.subject}
                    key={prefill.subject}
                    className="mt-1.5 w-full rounded-md border border-[#dcd5c4] bg-white px-3 py-2 font-sans text-base text-[#1a1a18] focus-visible:ring-2 focus-visible:ring-[#6e1f2a] focus-visible:outline-none"
                  >
                    <option value="">Select a topic</option>
                    {TOPIC_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="min-w-0 sm:col-span-2">
                  <label htmlFor="consultation-message" className="font-sans text-sm font-medium text-[#1a1a18]">
                    Message <span className="font-normal text-[#6e1f2a]">(optional)</span>
                  </label>
                  <textarea
                    id="consultation-message"
                    name="message"
                    rows={4}
                    defaultValue={prefill.message}
                    key={prefill.message}
                    className="mt-1.5 w-full rounded-md border border-[#dcd5c4] bg-white px-3 py-2 font-sans text-base text-[#1a1a18] focus-visible:ring-2 focus-visible:ring-[#6e1f2a] focus-visible:outline-none"
                  />
                </div>

                {status === "error" && (
                  <p role="alert" className="sm:col-span-2 font-sans text-sm text-[#6e1f2a]">
                    Something went wrong sending your message. Please try again, or reach us through our contact page.
                  </p>
                )}

                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    disabled={status === "pending"}
                    data-track-label="consultation_submit"
                    className="w-full rounded-lg bg-[#6e1f2a] px-6 py-3 font-sans text-base font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[#6e1f2a] focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === "pending" ? "Sending…" : "Request a Consultation"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
