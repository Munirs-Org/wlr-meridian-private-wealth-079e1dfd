import Link from "next/link";
import { Phone } from "lucide-react";
import { siteConfig } from "../../site-config";

const columns = [
  { title: "Service Areas", links: [
    ["All Service Areas", "/service-areas"],
    ["Boston, Massachusetts, United States", "/contact?area=boston"],
    ["Cambridge", "/contact?area=cambridge"],
    ["Brookline", "/contact?area=brookline"],
    ["Newton", "/contact?area=newton"],
  ] },
  { title: "Company", links: [["Home", "/"], ["About", "/about"], ["Blog", "/blog"], ["Contact", "/contact"]] },
  { title: "Explore", links: [["Wealth Management", "/wealth-management"], ["Who We Serve", "/who-we-serve"], ["Advisory Approach", "/advisory-approach"], ["Private Consultation", "/private-consultation"]] },
];

const linkStyle = "rounded-sm underline-offset-4 hover:text-[var(--color-primary)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]";

export default function SiteFooter({ className = "" }: { className?: string; theme?: string; variant?: string } = {}) {
  const { contact } = siteConfig.footer;
  const phone = contact?.phone || "+1 (617) 555-0182";
  const email = contact?.email?.trim();
  const areas = Array.isArray(contact?.serviceAreas) ? contact.serviceAreas.join(" · ") : contact?.serviceAreas;

  return (
    <footer className={`border-t border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-foreground)] ${className}`}>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-x-10 gap-y-8 py-12 md:grid-cols-2 xl:grid-cols-[minmax(17rem,1.4fr)_minmax(12rem,1fr)_minmax(7rem,.65fr)_minmax(10rem,1fr)]">
          <div>
            <Link href="/" aria-label="Meridian Private Wealth" data-track-label="logo" className={`inline-flex ${linkStyle}`}>
              <img src="/assets/brand/logo.png" alt="Meridian Private Wealth" loading="eager" decoding="sync" className="h-11 sm:h-14 w-auto max-w-[240px] sm:max-w-[320px] object-contain" />
              <span className="sr-only">Meridian Private Wealth</span>
            </Link>
            <div className="text-[color:color-mix(in_srgb,var(--color-foreground)_78%,var(--color-surface))]">
              {siteConfig.footer.tagline ? <p className="mt-4 max-w-xs text-sm leading-relaxed">{siteConfig.footer.tagline}</p> : null}
            </div>
            <address className="mt-4 space-y-2 text-sm not-italic leading-relaxed">
              <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} data-track-label="phone_call" className={`inline-flex items-center gap-2 ${linkStyle}`}><Phone size={15} aria-hidden="true" />{phone}</a>
              {email && !/\.example$/i.test(email) ? <p><a href={`mailto:${email}`} className={`break-all ${linkStyle}`}>{email}</a></p> : null}
              {contact?.address ? <p className="whitespace-pre-line">{contact.address}</p> : null}
              {contact?.hours ? <p className="whitespace-pre-line">{contact.hours}</p> : null}
            </address>
          </div>
          {columns.map(({ title, links }) => (
            <nav key={title} aria-label={`Footer ${title}`}>
              <h2 className="mb-4 text-base font-semibold [font-family:var(--font-display)]">{title}</h2>
              <ul className="space-y-2.5 text-sm leading-relaxed">
                {links.map(([label, href]) => <li key={href}><Link href={href} className={linkStyle}>{label}</Link></li>)}
              </ul>
            </nav>
          ))}
        </div>
        {areas ? <p className="pb-6 text-sm leading-relaxed"><span className="font-semibold">Serving:</span> {areas}</p> : null}
        <div className="border-t border-[var(--color-border)] py-5 text-sm leading-relaxed">
          <p>© 2026 Meridian Private Wealth. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
