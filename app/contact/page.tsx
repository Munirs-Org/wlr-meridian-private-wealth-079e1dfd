import type { Metadata } from "next";
import ContactHero from "../components/contact-hero";
import ContactMethods from "../components/contact-methods";
import ContactForm from "../components/contact-form";
import ContactServiceAreasList from "../components/contact-service-areas-list";

export const metadata: Metadata = {
  title: "Meridian | Contact Meridian Private Wealth (Guide)",
  description:
    "Discover contact meridian private wealth with Meridian Private Wealth. Featuring verified standards and dedicated client care in Boston. Call us now.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactMethods />
      <ContactForm />
      <ContactServiceAreasList />
    </>
  );
}
