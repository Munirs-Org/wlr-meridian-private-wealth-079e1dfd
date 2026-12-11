import type { Metadata } from "next";
import AboutHero from "../components/about-hero";
import AboutStory from "../components/about-story";
import AboutServiceIndex from "../components/about-service-index";
import AboutPrinciples from "../components/about-principles";
import AboutServiceArea from "../components/about-service-area";
import AboutConsultationCta from "../components/about-consultation-cta";

export const metadata: Metadata = {
  title: "About Meridian Private Wealth by Meridian - Center",
  description:
    "Discover about meridian private wealth with Meridian Private Wealth. Featuring verified standards and dedicated client care in Boston. Call us now.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutStory />
      <AboutServiceIndex />
      <AboutPrinciples />
      <AboutServiceArea />
      <AboutConsultationCta />
    </>
  );
}
