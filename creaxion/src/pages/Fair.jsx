import { getLang } from "../i18n.js";
import { quoteHref } from "../quote.js";
import { FAIRS, FAIR_KEYS, FAIR_COPY, COUNTRY, fairSeo } from "../fairs.js";
import { Container, SectionTitle, NavLink, Icon } from "../components/ui.jsx";
const locales = {it:"it-IT",en:"en-GB",de:"de-DE",fr:"fr-FR"};
const action = "inline-flex items-center gap-2 rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-black hover:bg-cyan-300 transition-colors";
function dates(f,lang) {
  const format = new Intl.DateTimeFormat(locales[lang], {day:"numeric",month:"long",year:"numeric",timeZone:"UTC"});
  return format.format(new Date(f.start))+" – "+format.format(new Date(f.end));
}
export function FairDirectory({setPage,except}) {
  const lang=getLang(), c=FAIR_COPY[lang];
  return <section className="border-y border-white/10 py-20">
    <SectionTitle title={except?c.more:c.index} text={except?undefined:c.indexIntro}/>
    <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {FAIR_KEYS.filter(k=>k!==except).map(key=>{const f=FAIRS[key];return <NavLink key={key} page={key} onNavigate={setPage} className="card-glow block rounded-3xl border border-white/10 bg-white/[0.03] p-7">
        <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400">{f.city} · {COUNTRY[f.country][lang]}</p>
        <h3 className="mt-3 flex items-center justify-between gap-3 text-xl font-bold">{f.name}<span className="text-cyan-400"><Icon name="arrow" size={16}/></span></h3>
        <p className="mt-3 text-sm text-white/60">{dates(f,lang)}</p><p className="mt-3 leading-7 text-white/55">{f.sector[lang][0]}</p>
      </NavLink>;})}
    </div>
  </section>;
}
export function FairPage({fairKey,setPage}) {
  const lang=getLang(),f=FAIRS[fairKey],c=FAIR_COPY[lang],sector=f.sector[lang],seo=fairSeo(fairKey,lang);
  return <Container>
    <section className="grid items-center gap-12 py-20 lg:grid-cols-2">
      <div><SectionTitle as="h1" eyebrow={c.eyebrow} title={seo.title} text={seo.description}/>
        <div className="mt-8"><a href={quoteHref(lang,fairKey)} className={action}>{c.cta}<Icon name="arrow" size={16}/></a></div>
      </div>
      <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400">{c.dateLabel}</p>
        <p className="mt-3 text-2xl font-bold">{dates(f,lang)}</p>
        <p className="mt-3 text-white/70">{f.city} · {COUNTRY[f.country][lang]}</p>
        <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-cyan-400">{c.sectorLabel}</p><p className="mt-3 text-white/70">{sector[0]}</p>
        <div className="mt-6 flex flex-wrap gap-4 text-sm"><a className="text-cyan-400 hover:underline" href={f.url} target="_blank" rel="noopener noreferrer">{c.official}</a>{f.source!==f.url&&<a className="text-cyan-400 hover:underline" href={f.source} target="_blank" rel="noopener noreferrer">{c.dateSource}</a>}</div>
      </div>
    </section>
    <section className="border-y border-white/10 py-20">
      <SectionTitle title={c.approach}/>
      <div className="mt-10 grid gap-6 lg:grid-cols-2">{sector.slice(1).map((text,i)=><article key={text} className="card-glow rounded-3xl border border-white/10 bg-white/[0.03] p-8"><p className="mb-5 text-xs font-semibold text-cyan-400">0{i+1}</p><p className="leading-7 text-white/70">{text}</p></article>)}</div>
    </section>
    <section className="grid gap-12 py-20 lg:grid-cols-2">
      <div><SectionTitle title={c.check}/><ul className="mt-8 space-y-4">{c.items.map(x=><li key={x} className="flex items-start gap-3 text-white/70"><span className="mt-1 text-cyan-400"><Icon name="check" size={16}/></span>{x}</li>)}</ul>
      <div className="mt-8 flex flex-wrap items-center gap-4"><a href={quoteHref(lang,fairKey)} className={action}>{c.cta}<Icon name="arrow" size={16}/></a><NavLink page="stand" onNavigate={setPage} className="text-sm text-cyan-400 hover:underline">{c.stand}</NavLink></div></div>
      <div className="self-start rounded-3xl border border-white/10 bg-white/[0.03] p-8"><p className="text-xs font-semibold uppercase tracking-wider text-cyan-400">Think. Create. Convert.</p><p className="mt-5 leading-7 text-white/60">{c.notice}</p></div>
    </section>
    <FairDirectory setPage={setPage} except={fairKey}/>
  </Container>;
}
