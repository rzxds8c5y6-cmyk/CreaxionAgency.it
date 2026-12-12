import { imageAlt } from "../image-alt.js";
import { getLang } from "../i18n.js";
import { MARKETS, MARKET_KEYS, MARKET_COPY, MARKET_FAIRS, MARKET_SOURCES } from "../markets.js";
import { FAIRS } from "../fairs.js";
import { quoteHref } from "../quote.js";
import { Container, SectionTitle, NavLink, Icon } from "../components/ui.jsx";
const action = "inline-flex items-center gap-2 rounded-full bg-aqua px-6 py-3 text-sm font-semibold text-black transition-shadow hover:shadow-[0_0_32px_rgba(0,255,246,0.45)]";
export function MarketDirectory({setPage,except}) {
  const lang=getLang(),c=MARKET_COPY[lang];
  return <section className="border-y border-white/10 py-20"><SectionTitle title={c.markets} text={c.desc}/>
    <div className="mt-10 grid gap-6 md:grid-cols-2">{MARKET_KEYS.filter(key=>key!==except).map(key=>{const m=MARKETS[key][lang];return <NavLink key={key} page={key} onNavigate={setPage} className="card-glow block rounded-3xl border border-white/10 bg-white/[0.03] p-8">
      <h3 className="flex items-center justify-between gap-3 text-2xl font-bold">{m.label}<span className="text-aqua"><Icon name="arrow" size={16}/></span></h3><p className="mt-4 leading-7 text-white/60">{m.description}</p>
    </NavLink>;})}</div>
  </section>;
}
export function MarketPage({market,setPage}) {
  const lang=getLang(),m=MARKETS[market][lang],c=MARKET_COPY[lang];
  return <Container>
    <section className="grid items-center gap-12 py-20 lg:grid-cols-2">
      <div><SectionTitle as="h1" eyebrow={m.label} title={m.title} text={m.description}/>
        <div className="mt-8"><a href={quoteHref(lang)} className={action}>{c.cta}<Icon name="arrow" size={16}/></a></div>
      </div>
      <div className="overflow-hidden rounded-3xl border border-white/10"><img src="/offline/expo.jpg" alt={imageAlt("expo")} decoding="async" className="aspect-[4/3] w-full object-cover"/></div>
    </section>
    <section className="border-y border-white/10 py-20"><SectionTitle title={m.heading} text={m.intro}/>
      <div className="mt-12 grid gap-6 lg:grid-cols-3">{m.sections.map(([t,d],i)=><article key={t} className="card-glow rounded-3xl border border-white/10 bg-white/[0.03] p-8"><p className="mb-5 text-xs font-semibold text-aqua">0{i+1}</p><h3 className="text-2xl font-bold">{t}</h3><p className="mt-4 leading-7 text-white/60">{d}</p></article>)}</div>
    </section>
    <section className="py-20"><SectionTitle title={m.fairTitle} text={m.fairIntro}/>
      <div className="mt-10 grid gap-6 md:grid-cols-2">{MARKET_FAIRS[market].map(key=><NavLink key={key} page={key} onNavigate={setPage} className="card-glow block rounded-3xl border border-white/10 bg-white/[0.03] p-7"><p className="text-xs font-semibold uppercase tracking-wider text-aqua">{FAIRS[key].city}</p><h3 className="mt-3 flex items-center justify-between gap-3 text-xl font-bold">{FAIRS[key].name} 2027<Icon name="arrow" size={16}/></h3><p className="mt-3 leading-7 text-white/55">{FAIRS[key].sector[lang][0]}</p></NavLink>)}</div>
    </section>
    <section className="border-y border-white/10 py-20"><SectionTitle title={c.resources}/>
      <ul className="mt-8 space-y-3">{MARKET_SOURCES[market].map(([label,url])=><li key={url}><a href={url} target="_blank" rel="noopener noreferrer" className="text-sm text-aqua hover:underline">{label}</a></li>)}</ul><p className="mt-8 max-w-3xl text-sm leading-7 text-white/60">{c.scope}</p>
    </section>
    <MarketDirectory setPage={setPage} except={market}/>
    <section className="py-20 flex flex-wrap items-center gap-5"><a href={quoteHref(lang)} className={action}>{c.cta}<Icon name="arrow" size={16}/></a><NavLink page="stand" onNavigate={setPage} className="text-sm text-aqua hover:underline">{c.stand}</NavLink></section>
  </Container>;
}
