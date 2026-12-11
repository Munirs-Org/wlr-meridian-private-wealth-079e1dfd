import type { Metadata } from "next";
import WealthManagementHero from "../components/wealth-management-hero";
import WealthManagementProofStrip from "../components/wealth-management-proof-strip";
import WealthManagementServiceGrid from "../components/wealth-management-service-grid";
import WealthManagementSplitAccordion from "../components/wealth-management-split-accordion";
import WealthManagementEditorialImage from "../components/wealth-management-editorial-image";
import WealthManagementCta from "../components/wealth-management-cta";

export const metadata: Metadata = {
  title: "Private Wealth Management Boston by Meridian - Hub",
  description:
    "Discover private wealth management boston with Meridian Private Wealth. Featuring verified standards and dedicated client care in Boston. Call us now.",
};

export default function WealthManagementPage() {
  return (
    <>
      <WealthManagementHero />
      <WealthManagementProofStrip />
      <WealthManagementServiceGrid />
      <WealthManagementSplitAccordion />
      <WealthManagementEditorialImage />
      <WealthManagementCta />
    </>
  );
}
