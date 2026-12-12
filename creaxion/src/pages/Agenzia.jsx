import { tr } from "../i18n.js";
import { Container, SectionTitle } from "../components/ui.jsx";
import { CtaBanner, FoundersSection, ThinkCreateConvert } from "../components/sections.jsx";

export function AgenziaPage({ setPage }) {
  return (
    <Container>
      <section className="py-20">
        <SectionTitle as="h1" eyebrow={tr("Chi siamo")}
          title={tr("Strategia, creatività e visione per brand che vogliono crescere davvero.")}
          text={tr(
            "CreaXion unisce branding, comunicazione, performance, eventi, congressi e stand fieristici in un unico ecosistema, online e offline, in più lingue e in più paesi."
          )}
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            [tr("Approccio strategico"), tr(
              "Non agiamo per intuizione ma per analisi. Ogni progetto parte da dati, obiettivi e un piano preciso."
            )],
            [tr("Visione completa"),     tr(
              "Online e offline, brand e performance: gestiamo l'intera strategia in modo coerente."
            )],
            [tr("Partner, non fornitori"),tr(
              "Lavoriamo come un'estensione del tuo team, con piena trasparenza sui risultati e sulle decisioni."
            )],
          ].map(([t, d]) => (
            <article key={t} className="card-glow rounded-2xl border border-white/10 bg-white/[0.03] p-8">
              <h3 className="text-2xl font-bold">{t}</h3>
              <p className="mt-3 leading-7 text-white/55">{d}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="border-y border-white/10 py-20">
        <SectionTitle eyebrow={tr("Come lavoriamo")}
          title={tr("Un metodo chiaro per trasformare un'idea in un brand che funziona.")}
          text={tr("Tre fasi, un'unica direzione. Nessuna azione prima di una strategia solida.")}
        />
        <ThinkCreateConvert />
      </section>
      <FoundersSection />
      <CtaBanner setPage={setPage} />
    </Container>
  );
}
