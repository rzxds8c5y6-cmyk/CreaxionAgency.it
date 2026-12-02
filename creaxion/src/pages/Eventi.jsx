import { tr } from "../i18n.js";
import SpotlightCard from "../components/reactbits/SpotlightCard.jsx";
import { Container, SectionTitle, NavLink } from "../components/ui.jsx";
import { CtaBanner, Ring360 } from "../components/sections.jsx";

export function EventiPage({ setPage }) {
  const items = [
    [tr("Eventi aziendali"), tr(
      "Dal concept alla realizzazione: eventi per clienti, partner e dipendenti, coerenti con l'identità del tuo brand."
    )],
    [tr("Congressi"), tr(
      "Congressi e convegni organizzati in ogni dettaglio, per un'esperienza chiara e curata per tutti i partecipanti."
    )],
    [tr("Stand fieristici"), tr(
      "Stand e spazi progettati per attirare attenzione, valorizzare il brand e generare contatti qualificati."
    )],
    [tr("Organizzazione multilingue"), tr(
      "Eventi pensati per un pubblico internazionale, organizzati in più lingue e in più paesi."
    )],
  ];
  return (
    <Container>
      <section className="py-20">
        <SectionTitle as="h1" eyebrow={tr("Eventi, fiere e congressi")}
          title={tr("Eventi, stand fieristici e congressi. In più lingue, in più paesi.")}
          text={tr(
            "Oltre alla comunicazione organizziamo l'evento intero, con un service a 360 gradi."
          )}
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {items.map(([t, d]) => (
            <SpotlightCard key={t} spotlightColor="#22d3ee" className="rounded-3xl p-8">
              <h3 className="text-2xl font-bold">{[tr("Stand fieristici"), tr("Eventi aziendali"), tr("Congressi")].includes(t) ? <NavLink page={t === tr("Stand fieristici") ? "stand" : t === tr("Congressi") ? "congress" : "corporate"} onNavigate={setPage} className="hover:text-cyan-400 transition-colors">{t}</NavLink> : t}</h3>
              <p className="mt-3 leading-7 text-white/55">{d}</p>
            </SpotlightCard>
          ))}
        </div>
      </section>
      <section className="grid items-center gap-12 border-y border-white/10 py-20 lg:grid-cols-2">
        <Ring360 />
        <SectionTitle title={<>{tr("Service a")}{" "}<span className="text-cyan-400">{tr("360 gradi.")}</span></>}
          text={tr(
            "Strategia, creatività, comunicazione, stampe, allestimenti e attivazioni in un'unica direzione, dall'idea alla realizzazione."
          )} />
      </section>
      <CtaBanner setPage={setPage} />
    </Container>
  );
}
