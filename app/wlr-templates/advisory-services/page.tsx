import type { Metadata } from "next";
import WlrTemplatesAdvisoryServicesHero from "../../components/wlr-templates-advisory-services-hero";
import WlrTemplatesAdvisoryServicesServiceAccordion from "../../components/wlr-templates-advisory-services-service-accordion";
import WlrTemplatesAdvisoryServicesProcessStrip from "../../components/wlr-templates-advisory-services-process-strip";
import WlrTemplatesAdvisoryServicesConsultationCta from "../../components/wlr-templates-advisory-services-consultation-cta";

export const metadata: Metadata = {
  title: "Meridian | Wlr Templates/Advisory Services (Guide)",
  description:
    "Discover wlr templates/advisory services with Meridian Private Wealth. Featuring verified standards and dedicated client care in Boston. Call us now.",
  robots: { index: false, follow: false },
};

export default function AdvisoryServicesTemplatePage() {
  return (
    <>
      <WlrTemplatesAdvisoryServicesHero />
      <WlrTemplatesAdvisoryServicesServiceAccordion />
      <WlrTemplatesAdvisoryServicesProcessStrip />
      <WlrTemplatesAdvisoryServicesConsultationCta />
    </>
  );
}
