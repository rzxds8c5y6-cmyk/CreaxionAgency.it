import { MethodShowcase } from "../components/MethodShowcase.jsx";
import { tr } from "../i18n.js";
import { HomeHero } from "../components/HomeHero.jsx";
import { Container, SectionTitle } from "../components/ui.jsx";
import { BrandMarquee, ClientsGrid, CtaBanner, EventsBand, FoundersSection, OfflineCards, ServiceCards, StatsGrid } from "../components/sections.jsx";

// ─── PAGES ───────────────────────────────────────────────────────────────────────

export function HomePage({ setPage }) {
  return (
    <>
      <HomeHero setPage={setPage} />
      <Container className="relative z-10">
        <BrandMarquee />

        <section className="py-20">
          <SectionTitle eyebrow={tr("Cosa facciamo")}
            title={<>{tr("Strategia, creatività e performance.")}<br /><span className="text-cyan-400">{tr("Un obiettivo: far crescere il tuo business.")}</span></>}
            text={tr(
              "Ci occupiamo di comunicazione, eventi, fiere e congressi a 360°, online e offline, in più paesi e in più lingue, con un metodo chiaro e risultati misurabili."
            )}
          />
          <ServiceCards />
        </section>

        <EventsBand setPage={setPage} />

        <section className="border-y border-white/10 py-20">
          <SectionTitle eyebrow={tr("Il nostro metodo")}
            title={<><span className="text-cyan-400">think.</span> <span className="text-fuchsia-400">create.</span> <span className="text-cyan-400">convert.</span></>}
            text={tr(
              "Un processo strutturato per trasformare ogni progetto in risultati concreti."
            )}
          />
          <MethodShowcase />
        </section>

        <section className="py-20">
          <SectionTitle eyebrow={tr("Dal digitale al fisico")} title={<>{tr("Il tuo brand,")}{" "}<span className="text-cyan-400">{tr("ovunque.")}</span></>}
            text={tr(
              "Sampling, stampa e allestimenti fieristici diventano parte di un unico sistema di brand coerente."
            )}
          />
          <OfflineCards />
        </section>

        <section className="border-y border-white/10 py-20">
          <SectionTitle eyebrow={tr("Risultati che parlano")} title={<>{tr("Numeri reali,")}{" "}<span className="text-cyan-400">{tr("risultati concreti.")}</span></>}
            text={tr(
              "Misuriamo ogni azione. Questi sono alcuni dei risultati dei nostri clienti."
            )}
          />
          <StatsGrid />
        </section>

        <FoundersSection />

        <section className="border-y border-white/10 py-20">
          <SectionTitle eyebrow={tr("Alcuni dei nostri clienti")} title={tr("Clienti che ci affidano crescita, identità e comunicazione.")} />
          <ClientsGrid />
        </section>

        <CtaBanner setPage={setPage} />
      </Container>
    </>
  );
}
