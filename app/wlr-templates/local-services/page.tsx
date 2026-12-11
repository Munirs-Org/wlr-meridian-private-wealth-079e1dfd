import type { Metadata } from "next";
import WlrTemplatesLocalServicesHero from "../../components/wlr-templates-local-services-hero";
import WlrTemplatesLocalServicesRuledServiceMatrix from "../../components/wlr-templates-local-services-ruled-service-matrix";
import WlrTemplatesLocalServicesApproachAndFaq from "../../components/wlr-templates-local-services-approach-and-faq";
import WlrTemplatesLocalServicesCta from "../../components/wlr-templates-local-services-cta";

export const metadata: Metadata = {
  title: "Meridian | Wlr Templates/Local Services (Overview)",
  description:
    "Discover wlr templates/local services with Meridian Private Wealth. Featuring verified standards and dedicated client care in Boston. Call us now.",
  robots: { index: false, follow: false },
};

export default function WlrTemplatesLocalServicesPage() {
  return (
    <>
      <WlrTemplatesLocalServicesHero />
      <WlrTemplatesLocalServicesRuledServiceMatrix />
      <WlrTemplatesLocalServicesApproachAndFaq />
      <WlrTemplatesLocalServicesCta />
    </>
  );
}
