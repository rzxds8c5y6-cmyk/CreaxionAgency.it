import { tr } from "../i18n.js";
import { Container, SectionTitle } from "../components/ui.jsx";
import { CtaBanner, OfflineCards, ServiceCards } from "../components/sections.jsx";
import { ServiceDirectory } from "./Commercial.jsx";

export function ServiziPage({ setPage }) {
  return (
    <Container>
      <section className="py-20">
        <SectionTitle as="h1" eyebrow={tr("Servizi")}
          title={tr(
            "Diamo forma a brand completi: online, offline, dal concept all'attivazione."
          )}
          text={tr(
            "Branding, social, ADV, siti web, eventi, congressi, stand fieristici, stampe e allestimenti in un'unica direzione creativa coerente."
          )}
        />
        <ServiceCards />
        <div className="mt-20">
          <SectionTitle eyebrow={tr("Offline & Attivazioni")} title={<>{tr("Il tuo brand,")}{" "}<span className="text-cyan-400">{tr("ovunque.")}</span></>} />
          <OfflineCards />
        </div>
      </section>
      <ServiceDirectory setPage={setPage} />
      <CtaBanner setPage={setPage} />
    </Container>
  );
}
