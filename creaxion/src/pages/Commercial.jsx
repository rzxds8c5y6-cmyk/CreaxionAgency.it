import { imageAlt } from "../image-alt.js";
import { getLang } from "../i18n.js";
import { COMMERCIAL, COMMERCIAL_KEYS, SERVICE_COMMON, RELATED, SERVICE_MEDIA } from "../commercial.js";
import { EXHIBITION } from "../exhibition.js";
import { FAIRS } from "../fairs.js";
import { Container, SectionTitle, NavLink, Icon } from "../components/ui.jsx";

function QuoteLink({setPage,children}) { return <NavLink page="preventivo" onNavigate={setPage} className={action}>{children}</NavLink>; }
const action = "inline-flex items-center gap-2 rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-black hover:bg-cyan-300 transition-colors";
function entry(key,lang) { return key === "stand" ? EXHIBITION[lang] : COMMERCIAL[key][lang]; }

export function ServiceDirectory({setPage}) {
  const lang = getLang(), u = SERVICE_COMMON[lang];
  return <section className="border-t border-white/10 py-20">
    <SectionTitle title={u.index} text={u.intro} />
    <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {["stand", ...COMMERCIAL_KEYS].map(key => { const c=entry(key,lang); return <NavLink key={key} page={key} onNavigate={setPage} className="card-glow block rounded-3xl border border-white/10 bg-white/[0.03] p-7">
        <h3 className="flex items-center justify-between gap-3 text-xl font-bold">{c.label}<span className="text-cyan-400"><Icon name="arrow" size={16}/></span></h3>
        <p className="mt-3 leading-7 text-white/55">{c.description}</p>
      </NavLink>; })}
    </div>
  </section>;
}
export function CommercialPage({service,setPage}) {
  const lang=getLang(), c=COMMERCIAL[service][lang], u=SERVICE_COMMON[lang], image=SERVICE_MEDIA[service];
  return <Container>
    <section className="grid items-center gap-12 py-20 lg:grid-cols-2">
      <div>
        <SectionTitle as="h1" eyebrow={c.label} title={c.title} text={c.intro}/>
        <div className="mt-8"><QuoteLink service={service} lang={lang} setPage={setPage}>{u.cta}<Icon name="arrow" size={16}/></QuoteLink></div>
      </div>
      {image ? <div className="overflow-hidden rounded-3xl border border-white/10"><img src={image} alt={imageAlt(service.endsWith('_stands') ? 'expo' : service)} decoding="async" className="aspect-[4/3] w-full object-cover"/></div> :
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-10">
        <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-fuchsia-500/10 blur-3xl"/>
        <div className="relative"><p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400">Think. Create. Convert.</p>
        <p className="mt-6 text-2xl font-bold leading-relaxed">{c.description}</p></div>
      </div>}
    </section>
    <section className="border-y border-white/10 py-20"><SectionTitle title={u.heading}/>
      <div className={`mt-12 grid gap-6 ${c.services.length === 4 ? "md:grid-cols-2" : "lg:grid-cols-3"}`}>{c.services.map(([title,text,id],i)=><article key={title} id={id} className="card-glow scroll-mt-28 rounded-3xl border border-white/10 bg-white/[0.03] p-8">
        <p className="mb-5 text-xs font-semibold text-cyan-400">0{i+1}</p><h3 className="text-2xl font-bold">{title}</h3><p className="mt-4 leading-7 text-white/60">{text}</p>
      </article>)}</div>
    </section>
    {(c.venue || c.events) && <section className="grid gap-12 py-20 lg:grid-cols-2">
      {c.venue && <div><SectionTitle title={c.venueTitle}/>
        <dl className="mt-8 space-y-6">{c.venue.map(([k,v])=><div key={k}><dt className="text-sm font-semibold text-cyan-400">{k}</dt><dd className="mt-1 leading-7 text-white/70">{v}</dd></div>)}</dl>
      </div>}
      {c.events && <div><SectionTitle title={c.eventsTitle}/>
        <ul className="mt-8 divide-y divide-white/10 border-y border-white/10">{c.events.map(([name,dates,url])=><li key={name} className="flex flex-wrap items-baseline justify-between gap-2 py-4">
          <a href={url} target="_blank" rel="noopener noreferrer" className="font-semibold hover:text-cyan-400">{name}</a><span className="text-white/60">{dates}</span>
        </li>)}</ul>
        {c.fairLinks && <div className="mt-6 flex flex-wrap gap-3">{c.fairLinks.map(key=><NavLink key={key} page={key} onNavigate={setPage} className="rounded-full border border-white/20 px-4 py-2 text-sm text-cyan-400 hover:border-cyan-400">{FAIRS[key].name} 2027</NavLink>)}</div>}
        <p className="mt-6 text-sm leading-6 text-white/50">{c.eventsNote}</p>
      </div>}
    </section>}
    <section className="py-20"><SectionTitle title={u.faq}/>
      <div className="mt-10 grid gap-6 lg:grid-cols-2">{c.faq.map(([q,a])=><article key={q} className="rounded-3xl border border-white/10 bg-white/[0.03] p-8"><h3 className="text-xl font-bold">{q}</h3><p className="mt-4 leading-7 text-white/60">{a}</p></article>)}</div>
    </section>
    <section className="border-y border-white/10 py-20"><SectionTitle title={u.related}/>
      <div className="mt-8 flex flex-wrap gap-4">{RELATED[service].map(key=><NavLink key={key} page={key} onNavigate={setPage} className="rounded-full border border-white/20 px-5 py-3 text-sm text-cyan-400 hover:border-cyan-400">{entry(key,lang).label}</NavLink>)}</div>
    </section>
    {service === "rome_stands" && <div className="mt-8"><a href="https://www.fieraroma.it/esponi/" target="_blank" rel="noopener noreferrer" className="text-sm text-cyan-400 hover:underline">Fiera Roma – {({it:"Informazioni per espositori",en:"Exhibitor information",de:"Ausstellerinformationen",fr:"Informations exposants"})[lang]}</a></div>}
    <section className="py-20"><SectionTitle title={u.brief}/><div className="mt-8 flex flex-wrap items-center gap-5">
      <QuoteLink service={service} lang={lang} setPage={setPage}>{u.cta}<Icon name="arrow" size={16}/></QuoteLink>
      <NavLink page="servizi" onNavigate={setPage} className="text-sm text-cyan-400 hover:underline">{u.back}</NavLink>
    </div></section>
  </Container>;
}
