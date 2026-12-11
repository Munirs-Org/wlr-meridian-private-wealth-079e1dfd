import type { Metadata } from "next";
import BlogHero from "../components/blog-hero";
import BlogEditorialCardGrid from "../components/blog-editorial-card-grid";
import BlogTopicAccordion from "../components/blog-topic-accordion";
import BlogConsultationBand from "../components/blog-consultation-band";

export const metadata: Metadata = {
  title: "Wealth Management Blog: Meridian Private Wealth HQ",
  description:
    "Discover wealth management blog with Meridian Private Wealth. Featuring verified standards and dedicated client care in Boston. Call us now.",
};

export default function BlogPage() {
  return (
    <>
      <BlogHero />
      <BlogEditorialCardGrid />
      <BlogTopicAccordion />
      <BlogConsultationBand />
    </>
  );
}
