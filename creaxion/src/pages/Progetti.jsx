import { tr } from "../i18n.js";
import { Badge, Container, SectionTitle } from "../components/ui.jsx";
import { projects } from "../data.js";
import { ClientsGrid, CtaBanner, StatsGrid } from "../components/sections.jsx";

export function ProgettiPage({ setPage }) {
  return (
    <Container>
      <section className="py-20">
        <SectionTitle as="h1" eyebrow={tr("Progetti")} title={tr("Progetti pensati per posizionare meglio il brand e generare risultati.")}
          text={tr(
            "Ogni progetto è unico. Questi sono alcuni dei lavori di cui andiamo più fieri."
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
        <SectionTitle eyebrow={tr("Clienti")} title={tr("Alcuni dei nostri clienti e dei risultati costruiti insieme.")}
          text={tr("Lavoriamo con brand in diversi settori, dalla GDO al B2B, dall'alimentare al tech.")}
        />
        <ClientsGrid />
      </section>
      <section className="py-20">
        <SectionTitle eyebrow={tr("I numeri")} title={tr("Risultati che parlano.")} centered />
        <StatsGrid />
      </section>
      <CtaBanner setPage={setPage} />
    </Container>
  );
}
