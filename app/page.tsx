import HomeConsultationCta from "./components/home-consultation-cta";
import HomeConsultationFaq from "./components/home-consultation-faq";
import HomeHero from "./components/home-hero";
import HomePrinciplesLedger from "./components/home-principles-ledger";
import HomeProcessStrip from "./components/home-process-strip";
import HomeServiceAreaBand from "./components/home-service-area-band";
import HomeServiceIndex from "./components/home-service-index";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeServiceIndex />
      <HomePrinciplesLedger />
      <HomeProcessStrip />
      <HomeServiceAreaBand />
      <HomeConsultationFaq />
      <HomeConsultationCta />
    </>
  );
}
