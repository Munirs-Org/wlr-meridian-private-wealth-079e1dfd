import type { Metadata } from "next";
import ServiceAreasHero from "../components/service-areas-hero";
import ServiceAreasRegionalDirectory from "../components/service-areas-regional-directory";
import ServiceAreasAdvisoryServiceStrip from "../components/service-areas-advisory-service-strip";
import ServiceAreasRegionalInquiryForm from "../components/service-areas-regional-inquiry-form";

export const metadata: Metadata = {
  title: "Meridian | Wealth Management Service Areas (Guide)",
  description:
    "Discover wealth management service areas with Meridian Private Wealth. Featuring verified standards and dedicated client care in Boston. Call us now.",
};

export default function ServiceAreasPage() {
  return (
    <>
      <ServiceAreasHero />
      <ServiceAreasRegionalDirectory />
      <ServiceAreasAdvisoryServiceStrip />
      <ServiceAreasRegionalInquiryForm />
    </>
  );
}
