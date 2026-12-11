import type { Metadata } from "next";
import AdvisoryApproachHero from "../components/advisory-approach-hero";
import AdvisoryApproachProcessTabs from "../components/advisory-approach-process-tabs";
import AdvisoryApproachConnectedServices from "../components/advisory-approach-connected-services";
import AdvisoryApproachCta from "../components/advisory-approach-cta";

export const metadata: Metadata = {
  title: "Meridian: Wealth Management Advisory Approach (HQ)",
  description:
    "Discover wealth management advisory approach with Meridian Private Wealth. Delivering dependable quality and verified care in Boston. Call us now.",
};

export default function AdvisoryApproachPage() {
  return (
    <>
      <AdvisoryApproachHero />
      <AdvisoryApproachProcessTabs />
      <AdvisoryApproachConnectedServices />
      <AdvisoryApproachCta />
    </>
  );
}
