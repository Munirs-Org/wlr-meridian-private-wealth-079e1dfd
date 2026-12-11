import type { Metadata } from "next";
import PrivateConsultationHero from "../components/private-consultation-hero";
import PrivateConsultationConsultationExpectations from "../components/private-consultation-consultation-expectations";
import PrivateConsultationConsultationTopicCards from "../components/private-consultation-consultation-topic-cards";
import PrivateConsultationConsultationCta from "../components/private-consultation-consultation-cta";

export const metadata: Metadata = {
  title: "Wealth Management Private Consultation by Meridian",
  description:
    "Discover wealth management private consultation with Meridian Private Wealth. Delivering dependable quality and verified care in Boston. Call us now.",
};

export default function PrivateConsultationPage() {
  return (
    <>
      <PrivateConsultationHero />
      <PrivateConsultationConsultationExpectations />
      <PrivateConsultationConsultationTopicCards />
      <PrivateConsultationConsultationCta />
    </>
  );
}
