import { tr } from "../i18n.js";
import { Badge, Container, SectionTitle } from "../components/ui.jsx";
import { projects } from "../data.js";
import { ClientsGrid, CtaBanner, StatsGrid } from "../components/sections.jsx";

export function ProgettiPage({ setPage }) {
  return (
    <Container>
      <section className="py-20">
        <SectionTitle as="h1" eyebrow={tr("Scenari progettuali")} title={tr("Dalla strategia alla realizzazione: idee per brand diversi.")}
          text={tr(
            "Questi scenari sono esempi illustrativi di servizi e non rappresentano commesse realizzate o risultati conseguiti."
          )}
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {projects().map(([title, client, category, summary]) => (
            <article key={title} className="card-glow rounded-3xl border border-white/10 bg-white/[0.03] p-8">
              <Badge>{category}</Badge>
              <h3 className="mt-5 text-2xl font-bold">{title}</h3>
              <p className="mt-1 text-xs text-white/40 font-medium">{client}</p>
              <p className="mt-5 leading-7 text-white/55">{summary}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="border-y border-white/10 py-20">
        <SectionTitle eyebrow={tr("Brand reali e progetti dimostrativi")} title={tr("Identità diverse, un approccio su misura.")}
          text={tr("Le referenze cliente sono distinte dai concept creativi, sviluppati per illustrare il nostro approccio.")}
        />
        <ClientsGrid />
      </section>
      <section className="py-20">
        <SectionTitle eyebrow={tr("Il nostro approccio in numeri")} title={<>{tr("Un metodo,")}{" "}<span className="text-cyan-400">{tr("molte possibilità.")}</span></>} centered />
        <StatsGrid />
      </section>
      <CtaBanner setPage={setPage} />
    </Container>
  );
}
