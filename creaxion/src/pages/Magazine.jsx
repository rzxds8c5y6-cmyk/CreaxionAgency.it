import { getLang } from "../i18n.js";
import { MAGAZINE, ARTICLES, ARTICLE_KEYS, articleDate, ARTICLE_SOURCES } from "../magazine.js";
import { ARTICLE_TABLES } from "../article-tables.js";
import { quoteHref } from "../quote.js";
import { Container, SectionTitle, NavLink, Icon } from "../components/ui.jsx";
import { ChecklistBox } from "./Checklist.jsx";
const action="inline-flex items-center gap-2 rounded-full bg-aqua px-6 py-3 text-sm font-semibold text-black transition-shadow hover:shadow-[0_0_32px_rgba(0,255,246,0.45)]";
export function GuideDirectory({setPage,except,showTitle=true}) {
  const lang=getLang(),c=MAGAZINE[lang];
  return <section className="border-y border-white/10 py-16">
    {showTitle&&<SectionTitle title={except?c.related:c.guides}/>}
    <div className="mt-8 grid gap-6 md:grid-cols-2">{ARTICLE_KEYS.filter(k=>k!==except).map(key=>{const a=ARTICLES[key][lang];return <NavLink key={key} page={key} onNavigate={setPage} className="card-glow block rounded-3xl border border-white/10 bg-white/[0.03] p-8">
      <h3 className="flex items-start justify-between gap-4 text-xl font-bold">{a.title}<span className="shrink-0 text-aqua"><Icon name="arrow" size={16}/></span></h3><p className="mt-4 leading-7 text-white/60">{a.description}</p>
    </NavLink>;})}</div>
    {showTitle&&<NavLink page="magazine" onNavigate={setPage} className="mt-8 inline-block text-sm text-aqua hover:underline">{c.all}</NavLink>}
  </section>;
}
export function MagazinePage({setPage}) {
  const c=MAGAZINE[getLang()];
  return <Container><section className="py-20"><SectionTitle as="h1" eyebrow="CreaXion" title={c.title} text={c.intro}/></section><GuideDirectory setPage={setPage} showTitle={false}/></Container>;
}
// Su mobile ogni riga diventa una scheda con le etichette delle colonne.
function CompareTable({table:{title,head,rows,note}}) {
  return <div className="mt-8"><h3 className="text-lg font-bold">{title}</h3>
    <table className="mt-5 block w-full border-collapse text-left text-sm md:table">
      <thead className="hidden md:table-header-group"><tr>{head.map((h,i)=>i?<th key={h} scope="col" className="border-b border-white/20 p-3 font-semibold text-aqua">{h}</th>:<td key="corner" className="border-b border-white/20"/>)}</tr></thead>
      <tbody className="block space-y-4 md:table-row-group">{rows.map(([label,...cells])=><tr key={label} className="block rounded-2xl border border-white/10 bg-white/[0.03] p-4 md:table-row md:bg-transparent">
        <th scope="row" className="block pb-2 text-base font-semibold text-white md:table-cell md:w-1/5 md:border-b md:border-white/10 md:p-3 md:align-top md:text-sm">{label}</th>
        {cells.map((cell,i)=><td key={i} className="block py-2 leading-6 text-white/70 md:table-cell md:border-b md:border-white/10 md:p-3 md:align-top"><span className="block text-xs font-semibold text-aqua md:hidden">{head[i+1]}</span>{cell}</td>)}
      </tr>)}</tbody>
    </table>
    <p className="mt-4 text-sm leading-6 text-white/60">{note}</p></div>;
}
export function ArticlePage({article,setPage}) {
  const lang=getLang(),a=ARTICLES[article][lang],c=MAGAZINE[lang],table=ARTICLE_TABLES[article];
  const published=articleDate(article);
  const date=new Intl.DateTimeFormat(lang,{dateStyle:"long",timeZone:"UTC"}).format(new Date(published));
  return <Container><article className="mx-auto max-w-3xl py-20">
    <NavLink page="magazine" onNavigate={setPage} className="text-sm text-aqua hover:underline">{c.all}</NavLink>
    <div className="mt-8"><SectionTitle as="h1" eyebrow={c.guides} title={a.title} text={a.intro}/></div>
    <p className="mt-6 text-sm text-white/50">CreaXion Agency · {c.published} <time dateTime={published}>{date}</time></p>
    <div className="mt-12 space-y-12">{a.sections.map(([t,d],i)=><section key={t}><h2 className="text-2xl font-bold">{t}</h2><p className="mt-4 leading-8 text-white/70">{d}</p>{table?.section===i&&<CompareTable table={table[lang]}/>}</section>)}</div>
    <section className="mt-12 border-t border-white/10 pt-8"><h2 className="text-lg font-bold">{c.source}</h2><ul className="mt-4 space-y-3">{ARTICLE_SOURCES[article].map(([label,url])=><li key={url}><a href={url} target="_blank" rel="noopener noreferrer" className="text-sm text-aqua hover:underline">{label}</a></li>)}</ul></section>
    <div className="mt-10"><a href={quoteHref(lang)} className={action}>{c.cta}<Icon name="arrow" size={16}/></a></div>
    <ChecklistBox setPage={setPage} className="mt-12"/>
  </article><GuideDirectory setPage={setPage} except={article}/></Container>;
}
