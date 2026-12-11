"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { siteConfig } from "../../site-config";

const links = [
  ["Blog", "/blog"],
  ["About", "/about"],
  ["Wealth Management", "/wealth-management"],
  ["Who We Serve", "/who-we-serve"],
  ["Advisory Approach", "/advisory-approach"],
  ["Private Consultation", "/private-consultation"],
] as const;
const ctaLabel = "Schedule a Private Consultation";
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)]";

type SiteHeaderProps = { theme?: string; variant?: string; className?: string };

export default function SiteHeader({ theme, variant, className = "" }: SiteHeaderProps = {}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header data-theme={theme} data-variant={variant} className={`sticky top-0 z-50 isolate [transform:translateZ(0)] border-b border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-foreground)] [font-family:var(--font-body)] ${className}`} onKeyDown={(event) => {
      if (open && event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }}>
      <div className="mx-auto flex min-h-20 max-w-[1440px] items-center justify-between gap-4 px-6 xl:px-10">
        <Link href="/" aria-label="Meridian Private Wealth" data-track-label="logo" onClick={() => setOpen(false)} className={`shrink-0 ${focus}`}>
          <img src={siteConfig.header.logoImageSrc || "/assets/brand/logo.png"} alt="Meridian Private Wealth" loading="eager" decoding="sync" className="h-11 sm:h-14 w-auto max-w-[240px] sm:max-w-[320px] object-contain" />
          <span className="sr-only">Meridian Private Wealth</span>
        </Link>
        <nav id="site-primary-navigation" aria-label="Primary navigation" className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] flex-col overflow-y-auto border-b border-[var(--color-border)] bg-[var(--color-background)] px-6 py-4 xl:static xl:flex xl:min-w-0 xl:flex-1 xl:flex-row xl:flex-wrap xl:items-center xl:justify-center xl:gap-x-5 xl:gap-y-1.5 xl:overflow-visible xl:border-0 xl:bg-transparent xl:p-0`}>
          {links.map(([label, href]) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} onClick={() => setOpen(false)} className={`whitespace-nowrap py-2.5 text-sm underline-offset-[6px] hover:text-[var(--primary)] hover:underline xl:py-2 ${pathname === href ? "text-[var(--primary)] underline" : ""} ${focus}`}>
              {label}
            </Link>
          ))}
          <Link href="/contact" aria-current={pathname === "/contact" ? "page" : undefined} onClick={() => setOpen(false)} className={`whitespace-nowrap py-2.5 text-sm underline-offset-[6px] hover:text-[var(--primary)] hover:underline xl:hidden ${pathname === "/contact" ? "text-[var(--primary)] underline" : ""} ${focus}`}>Contact</Link>
        </nav>
        <div className="flex shrink-0 items-center gap-3">
          <button type="button" data-track-label="header_schedule_consultation" onClick={() => {
            setOpen(false);
            window.dispatchEvent(new CustomEvent("wlr:open-quote", { detail: { mode: "book", ctaLabel } }));
          }} className={`${open ? "absolute right-6 top-[calc(100%+22rem)] z-10 inline-flex" : "hidden"} shrink-0 whitespace-nowrap rounded-full bg-[var(--primary)] px-5 py-3 text-sm font-medium text-[var(--primary-foreground)] hover:opacity-90 xl:static xl:inline-flex ${focus}`}>
            {ctaLabel}
          </button>
          <button ref={toggle} type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="site-primary-navigation" onClick={() => setOpen(!open)} className={`inline-flex size-11 items-center justify-center rounded-md xl:hidden ${focus}`}>
            {open ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}
