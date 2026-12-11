import type { Metadata } from "next";
import WhoWeServeCivicPaperHero from "../components/who-we-serve-civic-paper-hero";
import WhoWeServeRuledAudienceList from "../components/who-we-serve-ruled-audience-list";
import WhoWeServeArchitecturalServiceGrid from "../components/who-we-serve-architectural-service-grid";
import WhoWeServeConsultationForm from "../components/who-we-serve-consultation-form";

export const metadata: Metadata = {
  title: "Wealth Management Who We Serve by Meridian - Guide",
  description:
    "Discover wealth management who we serve with Meridian Private Wealth. Featuring verified standards and dedicated client care in Boston. Call us now.",
};

export default function WhoWeServePage() {
  return (
    <>
      <WhoWeServeCivicPaperHero />
      <WhoWeServeRuledAudienceList />
      <WhoWeServeArchitecturalServiceGrid />
      <WhoWeServeConsultationForm />
    </>
  );
}
