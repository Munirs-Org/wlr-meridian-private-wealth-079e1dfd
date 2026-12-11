import type { Metadata } from "next";
import Script from "next/script";
import { Merriweather } from "next/font/google";
const wlrMerriweatherInit = Merriweather({ subsets: ["latin"], variable: "--font-merriweather" });
import { DM_Sans } from "next/font/google";
const wlrDMSansInit = DM_Sans({ subsets: ["latin"], variable: "--font-dm_sans" });
import "./globals.css";
import { SiteMetadataHead } from "./site-metadata";
import SiteHeader from "./components/site-header";
import SiteFooter from "./components/site-footer";
import { analyticsBootstrapScript, bindAnalytics } from "../lib/bind-analytics";
import { AnalyticsProvider } from "../lib/analytics/analytics-provider";
import { GlobalQuoteModal } from "../components/quote-modal";

export const metadata: Metadata = {
  title: "Meridian Private Wealth",
  // A54: the description is the CONTENT-DERIVED one (or absent) — the raw
  // seed brief carried handoff provenance (the C17 text) into the visible
  // meta description of every deployed page; it must never again.
  description: "Meridian Private Wealth Wealth Management in Boston Connect your investments, retirement plans, and family priorities with advice shaped around your goals.",
};

// AN-2 analytics foundation + A55: the measurement id is bound at BUILD time
// from DB truth (a live, owner-accepted integrations row) or the deployment env
// — "" means honestly dormant: dataLayer + gtag shim + wlrTrack still ship and
// bind, gtag.js loads NO module and config fires NEVER. Never fabricated (D-017).
// ANALYTICS-FW-1: when a GTM container exists it is the single delivery path (the owner configures
// GA4 inside it) — the site then loads no direct gtag.js/config, so page views never double count.
const ga4MeasurementId = "";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // A Server Component body runs on the server only, so this call is a documented
  // no-op here (bindAnalytics() never touches a window that does not exist — it
  // returns false). The browser binding is the pre-hydration bootstrap below,
  // rendered from the same registry item; AN2_FOUNDATION_PASS executes both
  // renderings and asserts they produce identical dataLayer state. A site that
  // prefers a client-side binding swaps the inline script for a "use client"
  // module calling bindAnalytics() — idempotent either way.
  bindAnalytics();

  return (
    <html lang="en" className={wlrMerriweatherInit.variable + " " + wlrDMSansInit.variable}>
      <head>
        {/* gtag.js transport — loaded ONLY when a real measurement id exists
            (the registry runtime never fabricates one). */}
        {ga4MeasurementId ? (
          <Script
            id="wlr-gtag-library"
            src={"https://www.googletagmanager.com/gtag/js?id=" + ga4MeasurementId}
            strategy="afterInteractive"
          />
        ) : null}
        {/* Pre-hydration analytics init: dataLayer + gtag() + sticky params +
            window.wlrTrack — what the registry track() shim calls. Inline and
            beforeInteractive so the very first interaction is never lost. */}
        <Script id="wlr-gtag-init" strategy="beforeInteractive">
          {analyticsBootstrapScript({ measurementId: ga4MeasurementId })}
        </Script>
      </head>
      <body>
        {/* A54: build-time metadata — canonical/OG/twitter/JSON-LD from the site's own content. */}
        <SiteMetadataHead />
        <SiteHeader />
        <GlobalQuoteModal />
        <main>{children}</main>
        <SiteFooter />
        {/* ANALYTICS-FW-1: owner framework v2.1 (core + extended) — one delegated listener set */}
        <AnalyticsProvider currency="USD" />
        {/* ANN-1 targeting agent — inert by default (three-wall gated); the
            platform console wakes it per session with a signed one-time token */}
        <Script src="/wlr-target-agent.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
