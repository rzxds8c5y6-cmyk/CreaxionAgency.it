import { ChecklistBox } from "./Checklist.jsx";
import { HallPlan, PLAN } from "../components/HallPlan.jsx";
import { imageAlt } from "../image-alt.js";
import { getLang, tr } from "../i18n.js";
import { quoteHref } from "../quote.js";
import { COMMERCIAL } from "../commercial.js";
import { EXHIBITION } from "../exhibition.js";
import { FairDirectory } from "./Fair.jsx";
import { MarketDirectory } from "./Market.jsx";
import { GuideDirectory } from "./Magazine.jsx";
import { Container, SectionTitle, NavLink, Icon } from "../components/ui.jsx";

export function ExhibitionPage({ setPage }) {
  const c = EXHIBITION[getLang()];
  return (
    <Container>
      <section className="grid items-center gap-12 py-20 lg:grid-cols-2">
        <div>
          <SectionTitle as="h1" eyebrow={c.eyebrow} title={c.title} text={c.intro} />
          <div className="mt-8">
            <a href={quoteHref(getLang())} className="inline-flex items-center gap-2 rounded-full bg-aqua px-6 py-3 text-sm font-semibold text-black transition-shadow hover:shadow-[0_0_32px_rgba(0,255,246,0.45)]">{c.cta}<Icon name="arrow" size={16} /></a>
          </div>
        </div>
        <figure>
          <div className="rounded-3xl border border-white/10 bg-black/50 p-4 shadow-[0_0_80px_-20px_rgba(0,255,246,0.35)] sm:p-6">
            <div className="hidden sm:block"><HallPlan /></div>
            <div className="sm:hidden"><HallPlan compact /></div>
          </div>
          <figcaption className="mt-3 text-sm text-white/60">{(PLAN[getLang()] || PLAN.it).note}</figcaption>
        </figure>
      </section>
      <section className="border-y border-white/10 py-20">
        <SectionTitle title={c.heading} />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {c.services.map(([title,text],i) => <article key={title} className="card-glow rounded-3xl border border-white/10 bg-white/[0.03] p-8">
            <p className="mb-5 text-xs font-semibold text-aqua">0{i+1}</p>
            <h3 className="text-2xl font-bold">{title}</h3><p className="mt-4 leading-7 text-white/60">{text}</p>
          </article>)}
        </div>
      </section>
      <section className="border-b border-white/10 py-20">
        <SectionTitle title={c.typesTitle} />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">{c.types.map(([title,text]) => <article key={title} className="rounded-3xl border border-white/10 bg-white/[0.03] p-8"><h3 className="text-2xl font-bold">{title}</h3><p className="mt-4 leading-7 text-white/60">{text}</p></article>)}</div>
        <NavLink page="article_cost" onNavigate={setPage} className="mt-8 inline-flex items-center gap-2 text-sm text-aqua hover:underline">{c.typesLink}<Icon name="arrow" size={16} /></NavLink>
      </section>
      <section className="grid gap-12 py-20 lg:grid-cols-2">
        <div><SectionTitle title={c.process} /><ol className="mt-8 list-decimal space-y-4 pl-5 text-white/70">{c.steps.map(step => <li key={step}>{step}</li>)}</ol></div>
        <SectionTitle title={c.coverage} text={c.coverageText} />
      </section>
      <section className="border-y border-white/10 py-20">
        <SectionTitle title={c.faqTitle} />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">{c.faq.map(([q,a]) => <article key={q} className="rounded-3xl border border-white/10 bg-white/[0.03] p-8"><h3 className="text-xl font-bold">{q}</h3><p className="mt-4 leading-7 text-white/60">{a}</p></article>)}</div>
      </section>
      <div className="flex flex-wrap gap-4 py-8">{["rome_stands","partnerships"].map(key=><NavLink key={key} page={key} onNavigate={setPage} className="rounded-full border border-white/20 px-5 py-3 text-sm text-aqua hover:border-aqua">{COMMERCIAL[key][getLang()].label}</NavLink>)}</div>
      <MarketDirectory setPage={setPage} />
      <FairDirectory setPage={setPage} />
      <GuideDirectory setPage={setPage}/>
      <ChecklistBox setPage={setPage} className="mt-16" />
      <section className="py-20">
        <div className="flex flex-wrap items-center gap-5">
          <a href={quoteHref(getLang())} className="inline-flex items-center gap-2 rounded-full bg-aqua px-6 py-3 text-sm font-semibold text-black transition-shadow hover:shadow-[0_0_32px_rgba(0,255,246,0.45)]">{c.cta}<Icon name="arrow" size={16} /></a>
          <NavLink page="eventi" onNavigate={setPage} className="text-sm text-aqua hover:underline">{c.back}</NavLink>
        </div>
      </section>
    </Container>
  );
}
