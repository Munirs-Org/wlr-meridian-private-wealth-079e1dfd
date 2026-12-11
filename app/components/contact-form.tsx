"use client";

import { useEffect, useState } from "react";
import { submitLeadForm } from "@/lib/analytics/lead-form";

const inputClasses =
  "w-full rounded-md border border-[#dcd5c4] bg-white px-4 py-3 font-dm-sans text-base text-[#1a1a18] placeholder:text-[#6b675e] focus-visible:ring-2 focus-visible:ring-[#6e1f2a] focus-visible:outline-none";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [prefill, setPrefill] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const item =
      params.get("item") ||
      params.get("service") ||
      params.get("model") ||
      params.get("order") ||
      params.get("subject");
    if (item) setPrefill(item);
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    try {
      const outcome = await submitLeadForm(e.currentTarget);
      if (outcome === "success" || outcome === "spam") {
        setStatus("success");
      } else if (outcome === "error") {
        setStatus("error");
      } else {
        setStatus("idle");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      id="contact-form"
      data-analytics-section="contact-form"
      aria-labelledby="contact-form-heading"
      className="w-full bg-[#f1ece0] py-12"
    >
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <div className="rounded-xl border border-[#dcd5c4] bg-[#faf7f0] p-6 sm:p-10">
          <h2
            id="contact-form-heading"
            className="font-merriweather text-2xl font-bold leading-tight text-[#1a1a18] md:text-3xl"
          >
            Send Us a Message
          </h2>
          <p className="mt-3 max-w-2xl font-dm-sans text-base leading-relaxed text-[#1a1a18]">
            Tell us how we can help. Please do not include account numbers or other sensitive
            financial details.
          </p>

          <form
            id="contact-message-form"
            aria-label="Send a message to Meridian Private Wealth"
            data-attribute="contact"
            data-wlr-lead-handled
            noValidate
            aria-busy={status === "sending"}
            onSubmit={handleSubmit}
            className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2"
          >
            <input
              type="text"
              name="_honey"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="pointer-events-none absolute h-0 w-0 opacity-0"
            />

            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block font-dm-sans text-sm font-medium text-[#1a1a18]"
              >
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder="Your full name"
                className={inputClasses}
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-1.5 block font-dm-sans text-sm font-medium text-[#1a1a18]"
              >
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
                className={inputClasses}
              />
            </div>

            <div className="md:col-span-2">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-dm-sans text-sm font-medium text-[#1a1a18]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={6}
                placeholder={
                  prefill
                    ? `I'd like to learn more about ${prefill}.`
                    : "What would you like to discuss?"
                }
                defaultValue={prefill ? `I'd like to learn more about ${prefill}.` : ""}
                className={inputClasses}
              />
            </div>

            <div className="md:col-span-2">
              <p className="font-dm-sans text-sm leading-relaxed text-[#6b675e]">
                We reply to every inquiry personally. Your information is used only to respond to
                your message.
              </p>
              <button
                type="submit"
                disabled={status === "sending"}
                data-track-label="contact_form_submit"
                className="mt-5 inline-flex items-center justify-center rounded-lg bg-[#6e1f2a] px-8 py-3 font-dm-sans text-base font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[#6e1f2a] focus-visible:ring-offset-2 focus-visible:outline-none disabled:opacity-60"
              >
                {status === "sending" ? "Sending…" : "Send Message"}
              </button>
              <p aria-live="polite" role="status" className="mt-4 min-h-[1.5rem] font-dm-sans text-sm">
                {status === "success" && (
                  <span className="text-[#1a1a18]">Your message was sent.</span>
                )}
                {status === "error" && (
                  <span role="alert" className="text-[#6e1f2a]">
                    We couldn’t send your message. Please try again or contact us directly.
                  </span>
                )}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
