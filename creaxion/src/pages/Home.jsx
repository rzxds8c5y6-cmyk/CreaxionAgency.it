import { HomeHero } from "../components/HomeHero.jsx";
import { Container } from "../components/ui.jsx";
import { FoundersSection } from "../components/sections.jsx";
import { ChecklistBox } from "./Checklist.jsx";
import { AudienceCards, Benefits, FinalCta, HomeFaq, Timeline, TrustSection } from "../components/HomeSections.jsx";

// Home riposizionata su fiere ed eventi: hero → per chi → cosa ricevi → come lavoriamo → persone e referenze → FAQ → CTA
export function HomePage({ setPage }) {
  return (
    <>
      <HomeHero />
      <Container className="relative z-10">
        <AudienceCards setPage={setPage} />
        <Benefits />
        <Timeline />
        <FoundersSection />
        <TrustSection />
        <ChecklistBox setPage={setPage} className="mt-20" />
        <HomeFaq setPage={setPage} />
        <FinalCta />
      </Container>
    </>
  );
}
