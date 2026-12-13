import { HomeHeroX, WhoWeAre, ScrollStatement, FactsStrip } from "../components/HomeX.jsx";
import { Container, SectionTitle } from "../components/ui.jsx";
import { MethodShowcase } from "../components/MethodShowcase.jsx";
import { tr } from "../i18n.js";
import { FoundersSection } from "../components/sections.jsx";
import { ChecklistBox } from "./Checklist.jsx";
import { AudienceCards, Benefits, FinalCta, HomeFaq, Timeline, TrustSection } from "../components/HomeSections.jsx";

// Home riposizionata su fiere ed eventi: hero → per chi → cosa ricevi → metodo (X interattiva) → come lavoriamo → persone e referenze → FAQ → CTA
export function HomePage({ setPage }) {
  return (
    <>
      <HomeHeroX setPage={setPage} />
      <WhoWeAre setPage={setPage} />
      <ScrollStatement />
      <FactsStrip />
      <Container className="relative z-10">
        <AudienceCards setPage={setPage} />
        <Benefits />
        <section className="mt-20 border-y border-white/10 py-20">
          <SectionTitle eyebrow={tr("Il nostro metodo")}
            title={<><span className="text-aqua">think.</span> <span className="text-violet">create.</span> <span className="text-aqua">convert.</span></>}
            text={tr("Un processo strutturato per trasformare ogni progetto in risultati concreti.")}
          />
          <MethodShowcase />
        </section>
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
