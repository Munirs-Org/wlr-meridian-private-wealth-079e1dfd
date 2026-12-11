import { Phone, Mail, ArrowRight } from "lucide-react";

const methods = [
  {
    href: "tel:+16175550182",
    label: "Call our team",
    detail: "+1 (617) 555-0182",
    detailClass: "tabular-nums",
    icon: Phone,
    trackLabel: "phone_call",
  },
  {
    href: "mailto:advisory@meridianwealth.example",
    label: "Email our team",
    detail: "advisory@meridianwealth.example",
    detailClass: "overflow-wrap:anywhere break-words",
    icon: Mail,
    trackLabel: "email",
  },
];

export default function ContactMethods() {
  return (
    <section
      id="direct-contact"
      aria-labelledby="direct-contact-heading"
      className="wlr-bg-editorial-rules bg-surface py-12"
    >
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="direct-contact-heading"
            className="font-merriweather text-2xl font-bold leading-tight text-foreground md:text-4xl"
          >
            Contact Meridian Private Wealth Directly
          </h2>
          <p className="mt-4 font-dm-sans text-base font-normal leading-relaxed text-foreground/80">
            Call or email with questions about wealth management and financial
            planning.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
          {methods.map((method) => {
            const Icon = method.icon;
            return (
              <a
                key={method.label}
                href={method.href}
                data-track-label={method.trackLabel}
                className="group flex items-center justify-between gap-4 rounded-xl border border-[#dcd5c4] bg-background p-6 transition-colors duration-200 hover:border-[#6e1f2a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6e1f2a] focus-visible:ring-offset-2"
              >
                <span className="flex min-w-0 items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#6e1f2a]/10 text-[#6e1f2a]"
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-dm-sans text-sm font-medium text-foreground/70">
                      {method.label}
                    </span>
                    <span
                      className={`mt-1 block font-dm-sans text-lg font-bold text-foreground ${method.detailClass}`}
                    >
                      {method.detail}
                    </span>
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="shrink-0 text-[#6e1f2a] transition-transform duration-200 group-hover:translate-x-1"
                >
                  <ArrowRight className="h-5 w-5" strokeWidth={1.75} />
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
