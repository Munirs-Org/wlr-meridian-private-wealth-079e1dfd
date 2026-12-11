"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { submitLeadForm } from "@/lib/analytics/lead-form";

const SERVICE_AREAS = [
  "Boston, Massachusetts, United States",
  "Cambridge",
  "Brookline",
  "Newton",
  "Wellesley",
  "Lexington",
  "Concord",
  "Winchester, Massachusetts",
  "Other",
];

const PLANNING_TOPICS = [
  "Private Wealth Management",
  "Retirement Planning",
  "Estate Planning Coordination",
  "Tax Planning Strategies",
];

const inputClasses =
  "w-full rounded-md border border-[#dcd5c4] bg-white px-3 py-2.5 font-sans text-base text-[#1a1a18] placeholder:text-[#8a8577] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6e1f2a] focus-visible:ring-offset-1 focus-visible:ring-offset-[#faf7f0]";

export default function ServiceAreasRegionalInquiryForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const topic = params.get("service") || params.get("item") || params.get("model") || params.get("subject");
    const note = params.get("order");
    const messageEl = messageRef.current;
    if (topic) {
      const select = document.getElementById("sa-topic") as HTMLSelectElement | null;
      if (select && PLANNING_TOPICS.includes(topic)) select.value = topic;
      else if (messageEl && !messageEl.value) messageEl.value = `I'd like to learn more about ${topic}.`;
    }
    if (note && messageEl && !messageEl.value) messageEl.value = note;
  }, []);

  function validate(data: FormData) {
    const next: Record<string, string> = {};
    if (!String(data.get("name") || "").trim()) next.name = "Please enter your name.";
    const email = String(data.get("email") || "").trim();
    if (!email) next.email = "Please enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Please enter a valid email address.";
    if (!String(data.get("message") || "").trim()) next.message = "Please tell us briefly what you'd like help with.";
    return next;
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const next = validate(new FormData(form));
    setErrors(next);
    if (Object.keys(next).length > 0) {
      const first = next.name ? nameRef : next.email ? emailRef : messageRef;
      first.current?.focus();
      return;
    }
    setStatus("submitting");
    form.setAttribute("aria-busy", "true");
    try {
      const outcome = await submitLeadForm(form);
      if (outcome === "success" || outcome === "spam") {
        setStatus("success");
        form.reset();
      } else if (outcome === "error") {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      form.removeAttribute("aria-busy");
    }
  }

  return (
    <section
      id="service-area-inquiry"
      aria-labelledby="service-area-inquiry-heading"
      className="w-full bg-[#faf7f0] py-12"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-12">
          <div className="min-w-0">
            <p className="font-sans text-xs font-semibold uppercase tracking-wide text-[#6e1f2a]">
              Regional Inquiry
            </p>
            <h2
              id="service-area-inquiry-heading"
              className="mt-3 font-serif text-2xl font-bold leading-tight text-[#1a1a18] md:text-4xl"
            >
              Ask Us About Working Together
            </h2>
            <p className="mt-4 max-w-prose font-sans text-base leading-relaxed text-[#1a1a18]">
              Tell us where you&rsquo;re based and what you&rsquo;d like help with. A member of our advisory team will
              follow up personally, and your first conversation carries no obligation.
            </p>
            <p className="mt-4 max-w-prose font-sans text-sm leading-relaxed text-[#5c574b]">
              Please don&rsquo;t include account numbers or other sensitive financial information in your message.
            </p>
            <Link
              href="/contact"
              data-track-label="service_area_inquiry_contact"
              className="mt-6 inline-flex items-center gap-2 font-sans text-sm font-semibold text-[#6e1f2a] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6e1f2a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf7f0]"
            >
              Contact Meridian
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          <div className="min-w-0 rounded-xl border border-[#dcd5c4] bg-white p-6 md:p-8">
            {status === "success" ? (
              <div role="status" aria-live="polite" className="py-8 text-center">
                <p className="font-serif text-xl font-bold text-[#1a1a18]">Thank you, your inquiry is on its way.</p>
                <p className="mt-3 font-sans text-base leading-relaxed text-[#5c574b]">
                  We&rsquo;ll be in touch shortly. If you&rsquo;d like to reach us sooner, visit our{" "}
                  <Link href="/contact" className="font-semibold text-[#6e1f2a] underline-offset-4 hover:underline">
                    contact page
                  </Link>
                  .
                </p>
              </div>
            ) : (
              <form
                id="service-area-inquiry-form"
                aria-label="Regional service area inquiry"
                data-attribute="lead"
                data-wlr-lead-handled
                noValidate
                onSubmit={onSubmit}
                className="grid grid-cols-1 gap-5"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="min-w-0">
                    <label htmlFor="sa-name" className="mb-1.5 block font-sans text-sm font-semibold text-[#1a1a18]">
                      Name <span aria-hidden="true" className="text-[#6e1f2a]">*</span>
                    </label>
                    <input
                      ref={nameRef}
                      id="sa-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "sa-name-error" : undefined}
                      className={inputClasses}
                    />
                    {errors.name ? (
                      <p id="sa-name-error" role="alert" className="mt-1.5 font-sans text-sm text-[#6e1f2a]">
                        {errors.name}
                      </p>
                    ) : null}
                  </div>
                  <div className="min-w-0">
                    <label htmlFor="sa-email" className="mb-1.5 block font-sans text-sm font-semibold text-[#1a1a18]">
                      Email <span aria-hidden="true" className="text-[#6e1f2a]">*</span>
                    </label>
                    <input
                      ref={emailRef}
                      id="sa-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "sa-email-error" : undefined}
                      className={inputClasses}
                    />
                    {errors.email ? (
                      <p id="sa-email-error" role="alert" className="mt-1.5 font-sans text-sm text-[#6e1f2a]">
                        {errors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="min-w-0">
                    <label htmlFor="sa-area" className="mb-1.5 block font-sans text-sm font-semibold text-[#1a1a18]">
                      Service Area
                    </label>
                    <select id="sa-area" name="service_area" className={inputClasses} defaultValue="">
                      <option value="" disabled>
                        Select your area
                      </option>
                      {SERVICE_AREAS.map((area) => (
                        <option key={area} value={area}>
                          {area}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="min-w-0">
                    <label htmlFor="sa-topic" className="mb-1.5 block font-sans text-sm font-semibold text-[#1a1a18]">
                      Planning Topic
                    </label>
                    <select id="sa-topic" name="planning_topic" className={inputClasses} defaultValue="">
                      <option value="" disabled>
                        Select a topic
                      </option>
                      {PLANNING_TOPICS.map((topic) => (
                        <option key={topic} value={topic}>
                          {topic}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="min-w-0">
                  <label htmlFor="sa-message" className="mb-1.5 block font-sans text-sm font-semibold text-[#1a1a18]">
                    Message <span aria-hidden="true" className="text-[#6e1f2a]">*</span>
                  </label>
                  <textarea
                    ref={messageRef}
                    id="sa-message"
                    name="message"
                    rows={5}
                    required
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "sa-message-error" : undefined}
                    className={`${inputClasses} resize-y`}
                  />
                  {errors.message ? (
                    <p id="sa-message-error" role="alert" className="mt-1.5 font-sans text-sm text-[#6e1f2a]">
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <input
                  type="text"
                  name="_honey"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="pointer-events-none absolute h-0 w-0 opacity-0"
                />

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    data-track-label="service_area_inquiry_submit"
                    className="inline-flex items-center justify-center rounded-lg bg-[#6e1f2a] px-6 py-3 font-sans text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6e1f2a] focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === "submitting" ? "Sending…" : "Send Inquiry"}
                  </button>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-lg border border-[#dcd5c4] bg-[#faf7f0] px-6 py-3 font-sans text-sm font-semibold text-[#1a1a18] transition-colors hover:border-[#6e1f2a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6e1f2a] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                  >
                    Contact Meridian
                  </Link>
                </div>

                <p aria-live="polite" className="min-h-[1.25rem] font-sans text-sm text-[#6e1f2a]">
                  {status === "submitting" ? "Sending your inquiry…" : ""}
                  {status === "error"
                    ? "Something went wrong sending your inquiry. Please try again, or reach us through our contact page."
                    : ""}
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
