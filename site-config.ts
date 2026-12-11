/**
 * site-config — the per-site content boundary (spec §3.2, Q9): chrome
 * components are generic STRUCTURE owned by the registry; everything a
 * visitor reads (nav links, logo, CTA, footer columns, contact) lives HERE.
 * Edit this file for site-wide content changes. Placeholder structure is
 * honest by design (D-017) — fill it with real site content, never fake data.
 */
const REGISTRY_SYNC_ITEMS = [
  "wlr-theme",
  "use-analytics",
  "bind-analytics",
  "button",
  "card",
  "hero-block",
  "wlr-header",
  "wlr-nav",
  "wlr-footer",
  "wlr-themed-footer",
] as const;
import type { WlrFooterProps } from "./components/chrome/wlr-footer";
import type { WlrHeaderProps } from "./components/chrome/wlr-header";

export interface SiteConfig {
  header: WlrHeaderProps;
  footer: WlrFooterProps & { footerVariants?: string[] };
}

export const siteConfig: SiteConfig = {
  header: {
    siteName: "Meridian Private Wealth",
    logoImageSrc: "/assets/brand/logo.png",
    nav: { links: [{"label":"Blog","href":"/blog"},{"label":"About","href":"/about"},{"label":"Wealth Management","href":"/wealth-management"},{"label":"Who We Serve","href":"/who-we-serve"},{"label":"Advisory Approach","href":"/advisory-approach"},{"label":"Private Consultation","href":"/private-consultation"}] },
    cta: {"label":"Schedule a Private Consultation","href":"/contact","action":"open_modal","target":"popup-get-a-quote","variant":"pill"},
    topBar: {"background":"#3871b0","phone":"+1 (617) 555-0182","email":"advisory@meridianwealth.example","promoText":"Boston, Massachusetts, United States · Cambridge · Brookline · Newton · Wellesley · Lexington · Concord · Winchester · Massachusetts"},
    headerBackground: "#faf7f0",
    navAlignment: "center",
  },
  footer: {
    siteName: "Meridian Private Wealth",
    columns: [{"title":"Service Areas","links":[{"label":"All Service Areas","href":"/service-areas"},{"label":"Boston, Massachusetts, United States","href":"/contact?area=boston"},{"label":"Cambridge","href":"/contact?area=cambridge"},{"label":"Brookline","href":"/contact?area=brookline"},{"label":"Newton","href":"/contact?area=newton"}]},{"title":"Company","links":[{"label":"Home","href":"/"},{"label":"About","href":"/about"},{"label":"Blog","href":"/blog"},{"label":"Contact","href":"/contact"}]},{"title":"Explore","links":[{"label":"Wealth Management","href":"/wealth-management"},{"label":"Who We Serve","href":"/who-we-serve"},{"label":"Advisory Approach","href":"/advisory-approach"},{"label":"Private Consultation","href":"/private-consultation"}]}],
    footerVariants: [],
    backgroundColor: "#ffffff",
    logoImageSrc: "/assets/brand/logo.png",
    tagline: "Meridian Private Wealth is a boutique financial advisory firm providing personalized wealth management and comprehensive financial planning solutions. We help individuals, families, business owners…",
    contact: {"phone":"+1 (617) 555-0182","serviceAreas":["Boston, Massachusetts, United States","Cambridge","Brookline","Newton","Wellesley","Lexington","Concord","Winchester","Massachusetts"],"email":"advisory@meridianwealth.example"},
    legal: "© 2026 Meridian Private Wealth. All rights reserved.",
  },
};
