// Sezioni della home riposizionata su fiere ed eventi (testi in src/home.js).
import { getLang } from "../i18n.js";
import { HOME } from "../home.js";
import { quoteHref } from "../quote.js";
import { whatsappUrl } from "../social.js";
import { clients } from "../data.js";
import { Icon, NavLink, SectionTitle } from "./ui.jsx";

export const homeCopy = () => HOME[getLang()] || HOME.it;

const btn = "inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-aqua focus-visible:ring-offset-2 focus-visible:ring-offset-black";
export const btnPrimary = `${btn} bg-aqua text-black transition-shadow hover:shadow-[0_0_32px_rgba(0,255,246,0.45)]`;
export const btnSecondary = `${btn} border border-white/20 text-white hover:border-aqua hover:bg-white/5`;

export function QuoteButton({ children, className = btnPrimary, ...rest }) {
  return <a href={quoteHref(getLang())} className={className} {...rest}>{children}<Icon name="arrow" size={16} /></a>;
}
export function WhatsAppButton({ children, className = btnSecondary, ...rest }) {
  return <a href={whatsappUrl(getLang())} target="_blank" rel="noopener noreferrer" className={className} {...rest}><Icon name="whatsapp" size={18} />{children}</a>;
}

// ─── PER CHI LAVORIAMO ────────────────────────────────────────────────────────────

export function AudienceCards({ setPage }) {
  const c = homeCopy().audience;
  return (
    <section className="py-20">
      <SectionTitle eyebrow={c.eyebrow} title={c.title} />
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {c.items.map(([title, text, page]) => (
          <NavLink key={page} page={page} onNavigate={setPage}
            className="group flex flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition-colors hover:border-aqua/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-aqua">
            <h3 className="text-2xl font-bold leading-snug">{title}</h3>
            <p className="mt-4 flex-1 leading-7 text-white/60">{text}</p>
            <span className="mt-8 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-aqua transition-colors group-hover:border-aqua">
              <Icon name="arrow" size={16} />
            </span>
          </NavLink>
        ))}
      </div>
    </section>
  );
}

// ─── COSA RICEVI ──────────────────────────────────────────────────────────────────

export function Benefits() {
  const c = homeCopy().benefits;
  return (
    <section className="border-y border-white/10 py-20">
      <SectionTitle eyebrow={c.eyebrow} title={c.title} />
      <ul className="mt-12 grid gap-x-10 gap-y-6 md:grid-cols-2">
        {c.items.map((item) => (
          <li key={item} className="flex gap-4 border-t border-white/10 pt-6 text-lg leading-7">
            <span className="mt-0.5 shrink-0 text-aqua"><Icon name="check" size={22} /></span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

// ─── COME LAVORIAMO (timeline) ────────────────────────────────────────────────────

const PHASES = [
  ["think.", "text-aqua"],
  ["create.", "text-violet"],
  ["convert.", "text-aqua"],
];

export function Timeline() {
  const c = homeCopy().timeline;
  return (
    <section className="py-20">
      <SectionTitle eyebrow={c.eyebrow} title={c.title} text={c.text} />
      <ol className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
        {c.steps.map(([when, what, phase], i) => (
          <li key={when} className="flex flex-col bg-black p-7">
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-sm font-semibold text-white/60">{String(i + 1).padStart(2, "0")}</span>
              <span className={`text-sm font-bold ${PHASES[phase][1]}`}>{PHASES[phase][0]}</span>
            </div>
            <h3 className="mt-6 text-xl font-bold">{when}</h3>
            <p className="mt-3 leading-7 text-white/60">{what}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

// ─── FIDUCIA: referenze reali e concept dimostrativi ──────────────────────────────

export function TrustSection() {
  const c = homeCopy().trust;
  const refs = clients.filter(([, , real]) => real);
  return (
    <section className="border-y border-white/10 py-20">
      <SectionTitle eyebrow={c.eyebrow} title={c.title} text={c.text} />

      <h3 className="mt-14 text-xl font-bold">{c.refsTitle}</h3>
      <div className="mt-6 grid grid-cols-2 gap-6 md:max-w-xl">
        {refs.map(([name, logo]) => (
          <article key={name} className="rounded-3xl border border-white/10 bg-white/[0.03] p-4 pb-5 text-center">
            <div className="flex h-24 items-center justify-center rounded-2xl bg-white p-4">
              <img src={logo} alt={name} loading="lazy" decoding="async" className="h-full w-full object-contain" />
            </div>
            <p className="mt-4 text-sm text-white/70">{c.refLabel}</p>
          </article>
        ))}
      </div>

      <h3 className="mt-14 text-xl font-bold">{c.conceptsTitle}</h3>
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {c.concepts.map(([name, logo, goal, solution, shows]) => (
          <article key={name} className="flex flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-6">
            <div className="flex h-28 items-center justify-center rounded-2xl bg-white p-4">
              <img src={logo} alt={`${name} – ${c.conceptLabel}`} loading="lazy" decoding="async" className="h-full w-full object-contain" />
            </div>
            <p className="mt-5 text-xs font-semibold text-violet">{c.conceptLabel}</p>
            <dl className="mt-4 space-y-3 text-sm leading-6">
              {[[c.goal, goal], [c.solution, solution], [c.shows, shows]].map(([k, v]) => (
                <div key={k}><dt className="font-semibold text-white">{k}</dt><dd className="text-white/60">{v}</dd></div>
              ))}
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────────

export function HomeFaq({ setPage }) {
  const c = homeCopy().faq;
  return (
    <section className="py-20">
      <SectionTitle eyebrow={c.eyebrow} title={c.title} />
      <div className="mt-10 max-w-3xl divide-y divide-white/10 border-y border-white/10">
        {c.items.map(([q, a]) => (
          <details key={q} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold [&::-webkit-details-marker]:hidden">
              {q}
              <span className="shrink-0 text-aqua transition-transform group-open:rotate-45" aria-hidden="true">+</span>
            </summary>
            <p className="mt-4 leading-7 text-white/65">{a}</p>
          </details>
        ))}
      </div>
      <NavLink page="article_cost" onNavigate={setPage} className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-aqua hover:underline">
        {c.more}<Icon name="arrow" size={14} />
      </NavLink>
    </section>
  );
}

// ─── CTA FINALE ───────────────────────────────────────────────────────────────────

export function FinalCta() {
  const c = homeCopy().cta;
  return (
    <section className="pb-20">
      <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 lg:p-14">
        <h2 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">{c.title}</h2>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-white/65">{c.text}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <QuoteButton>{c.quote}</QuoteButton>
          <WhatsAppButton>{c.whatsapp}</WhatsAppButton>
          <a href="mailto:info@creaxionagency.it" className={btnSecondary}><Icon name="mail" size={18} />{c.email}</a>
        </div>
      </div>
    </section>
  );
}
