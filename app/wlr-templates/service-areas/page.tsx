import type { Metadata } from "next";
import WlrTemplatesServiceAreasHero from "../../components/wlr-templates-service-areas-hero";
import WlrTemplatesServiceAreasServiceScope from "../../components/wlr-templates-service-areas-service-scope";
import WlrTemplatesServiceAreasServiceAreaFaq from "../../components/wlr-templates-service-areas-service-area-faq";
import WlrTemplatesServiceAreasConsultationCta from "../../components/wlr-templates-service-areas-consultation-cta";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Wlr Templates/Service Areas by Meridian - Overview",
  description:
    "Discover wlr templates/service areas with Meridian Private Wealth. Featuring verified standards and dedicated client care in Boston. Call us now.",
};

export default function WlrTemplatesServiceAreasPage() {
  return (
    <>
      <WlrTemplatesServiceAreasHero />
      <WlrTemplatesServiceAreasServiceScope />
      <WlrTemplatesServiceAreasServiceAreaFaq />
      <WlrTemplatesServiceAreasConsultationCta />
    </>
  );
}