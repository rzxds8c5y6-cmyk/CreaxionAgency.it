import { getLang } from "../i18n.js";
import { EVENTS_PAGE } from "../events.js";
import { Container, Icon, NavLink, SectionTitle } from "../components/ui.jsx";
import { QuoteButton, WhatsAppButton } from "../components/HomeSections.jsx";

// Pagina eventi ampliata: tipi di evento, processo, servizi multilingue, FAQ (schema FAQPage in scripts/seo.mjs)
export function EventiPage({ setPage }) {
  const c = EVENTS_PAGE[getLang()] || EVENTS_PAGE.it;
  return (
    <Container>
      <section className="py-20">
        <SectionTitle as="h1" eyebrow={c.eyebrow} title={c.title} text={c.intro} />
        <div className="mt-8 flex flex-wrap gap-4"><QuoteButton>{c.cta}</QuoteButton><WhatsAppButton>WhatsApp</WhatsAppButton></div>
      </section>

      <section className="border-t border-white/10 py-20">
        <SectionTitle title={c.typesTitle} />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {c.types.map(([title, text, page]) => (
            <article key={title} className="flex flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-8">
              <h3 className="text-2xl font-bold">{title}</h3>
              <p className="mt-3 flex-1 leading-7 text-white/60">{text}</p>
              <NavLink page={page} onNavigate={setPage} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 hover:underline">{c.more}<Icon name="arrow" size={14} /></NavLink>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-white/10 py-20">
        <SectionTitle title={c.servicesTitle} />
        <dl className="mt-12 grid gap-x-10 gap-y-8 md:grid-cols-2">
          {c.services.map(([title, text]) => (
            <div key={title} className="border-t border-white/10 pt-6">
              <dt className="text-lg font-bold">{title}</dt>
              <dd className="mt-2 leading-7 text-white/60">{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="border-t border-white/10 py-20">
        <SectionTitle title={c.processTitle} />
        <ol className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-5">
          {c.process.map(([title, text], i) => (
            <li key={title} className="bg-black p-6">
              <span className="text-sm font-semibold text-white/40">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-white/60">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-t border-white/10 py-20">
        <SectionTitle title={c.langTitle} text={c.langText} />
      </section>

      <section className="border-t border-white/10 py-20">
        <SectionTitle title={c.faqTitle} />
        <div className="mt-10 max-w-3xl divide-y divide-white/10 border-y border-white/10">
          {c.faq.map(([q, a]) => (
            <details key={q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {q}<span className="shrink-0 text-cyan-400 transition-transform group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="mt-4 leading-7 text-white/65">{a}</p>
            </details>
          ))}
        </div>
        <div className="mt-10"><QuoteButton>{c.cta}</QuoteButton></div>
      </section>
    </Container>
  );
}
