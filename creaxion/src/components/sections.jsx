import { trackEvent } from "../lib/analytics.js";
import { imageAlt } from "../image-alt.js";

import { tr } from "../i18n.js";
import { Button, Icon, SectionTitle } from "./ui.jsx";
import { clients, founders, offline, services, stats } from "../data.js";

// ─── ANIMATED STAT ────────────────────────────────────────────────────────────────

function AnimatedStat({ value, label, sub }) {
  // numero già scritto nell'HTML (niente conteggio da 0 via JavaScript)
  return (
    <article className="card-glow rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center">
      <span className="block text-5xl font-bold text-aqua">{value}</span>
      <div className="mt-4 font-semibold">{label}</div>
      <div className="mt-1.5 text-sm text-white/50">{sub}</div>
    </article>
  );
}

// ─── HERO MARK ────────────────────────────────────────────────────────────────────


// ─── THINK CREATE CONVERT (big, homepage) ────────────────────────────────────────

export function ThinkCreateConvert({ active = -1, onSelect } = {}) {
  const steps = [
    { num: "01", word: "Think",   color: "text-aqua",    border: "border-aqua/20",    bg: "bg-aqua/5",    desc: tr(
      "Analizziamo il tuo mercato, i competitor e gli obiettivi. Costruiamo una strategia solida prima di qualsiasi azione."
    ) },
    { num: "02", word: "Create",  color: "text-violet", border: "border-violet/20", bg: "bg-violet/5", desc: tr(
      "Traduciamo la strategia in identità visiva, contenuti e campagne. Creatività orientata ai risultati, non all'estetica fine a se stessa."
    ) },
    { num: "03", word: "Convert", color: "text-aqua",    border: "border-aqua/20",    bg: "bg-aqua/5",    desc: tr(
      "Attiviamo funnel, advertising e automazioni per trasformare attenzione in clienti reali. Misuriamo tutto, ottimizziamo sempre."
    ) },
  ];
  return (
    <div className="mt-16 grid gap-6 lg:grid-cols-3">
      {steps.map(({ num, word, color, border, bg, desc }, i) => (
        <article key={word} onMouseEnter={() => onSelect?.(i)}
          className={`card-glow relative overflow-hidden rounded-2xl border ${border} ${bg} p-10 transition-colors ${active === i ? (word === "Create" ? "border-violet/50" : "border-aqua/50") : ""}`}>
                    <div className={`mb-4 text-sm font-medium ${color}`}>{num}</div>
          <h3 className={`text-5xl font-bold tracking-tight ${color}`}>{word}</h3>
          <div className={`mt-4 h-0.5 w-12 rounded-full ${color.replace("text-","bg-")}`} />
          <p className="mt-5 text-base leading-7 text-white/60">{desc}</p>
        </article>
      ))}
    </div>
  );
}




export function ServiceCards() {
  return (
    <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {services().map((s) => (
        <article key={s.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-8">
          <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-aqua/20 bg-aqua/5 text-aqua">
            <Icon name={s.icon} />
          </div>
          <h3 className="text-2xl font-bold">{s.title}</h3>
          <p className="mt-3 leading-7 text-white/55">{s.text}</p>
          <ul className="mt-6 space-y-2.5">
            {s.items.map((item) => (
              <li key={item} className="flex items-center gap-3 text-white/65">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-aqua/10 text-aqua"><Icon name="check" size={11} /></span>
                {item}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}

function MockupImage({ type }) {
  const label = type === "sampling" ? "SAMPLING" : type === "print" ? "PRINT" : "EXPO";
  return (
    <div className="relative h-64 overflow-hidden bg-[#0a0a0a]">
      <img src={`/offline/${type}.jpg`} alt={imageAlt(type)} loading="lazy" decoding="async" className="h-full w-full object-cover" />
      <div className="absolute bottom-4 left-4" aria-hidden="true">
        <span className="text-sm font-medium rounded-full border border-white/10 bg-black/60 px-3 py-1 text-white/70 backdrop-blur">{label}</span>
      </div>
    </div>
  );
}

export function OfflineCards() {
  return (
    <div className="mt-12 grid gap-6 lg:grid-cols-3">
      {offline().map((item) => (
        <article key={item.title} className="card-glow overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
          <MockupImage type={item.type} />
          <div className="p-7">
            <h3 className="text-2xl font-bold">{item.title}</h3>
            <p className="mt-3 leading-7 text-white/55">{item.text}</p>
          </div>
        </article>
      ))}
    </div>
  );
}


export function StatsGrid() {
  return (
    <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {stats().map(([value, label, sub]) => (
        <AnimatedStat key={label} value={value} label={label} sub={sub} />
      ))}
    </div>
  );
}

export function ClientsGrid() {
  return (
    <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-3 xl:grid-cols-5">
      {clients.map(([name, logo, real]) => (
        <article key={name} className="card-glow flex flex-col items-center rounded-2xl border border-white/10 bg-white/[0.03] p-4 pb-6 text-center">
          <div className="flex h-28 w-full items-center justify-center rounded-2xl bg-white p-4">
            <img src={logo} alt={name} loading="lazy" decoding="async" className="h-full w-full object-contain" />
          </div>
          <div aria-hidden="true" className="mt-5 text-base font-bold tracking-[0.15em] md:text-lg">{name}</div>
          <span className="mt-2 text-xs text-white/70">{tr(real ? "Referenza cliente" : "Concept dimostrativo")}</span>
        </article>
      ))}
    </div>
  );
}

// ─── FOUNDERS ─────────────────────────────────────────────────────────────────────

export function FoundersSection() {
  return (
    <section className="py-20">
      <SectionTitle
        eyebrow={tr("Chi siamo")}
        title={<>{tr("Le persone dietro")}{" "}<span className="text-aqua">CreaXion.</span></>}
        text={tr(
          "Due professionisti con una visione comune: costruire brand che lasciano il segno e generano risultati concreti."
        )}
      />
      <div className="mt-12 grid gap-8 md:grid-cols-2 max-w-4xl">
        {founders().map((f) => (
          <article key={f.name} className="card-glow rounded-2xl border border-white/10 bg-white/[0.03] overflow-hidden">
            <div className="relative aspect-[4/5] overflow-hidden">
              <img
                src={f.photo}
                alt={f.name}
                loading="lazy" decoding="async"
                className="w-full h-full object-cover object-top transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
            </div>
            <div className="p-7">
              <h3 className="text-2xl font-bold">{f.name}</h3>
              <p className="mt-1 text-sm font-semibold text-aqua">{f.role}</p>
              <p className="mt-4 leading-7 text-white/60">{f.bio}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

// ─── CTA BANNER ──────────────────────────────────────────────────────────────────

export function CtaBanner({ setPage }) {
  return (
    <section className="pb-20">
      <div className="relative overflow-hidden rounded-2xl border border-violet/20 bg-white/[0.02] p-8 lg:p-14">
        <div className="relative grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <h2 className="text-4xl font-bold leading-tight md:text-5xl">{tr("Pronto a far")}{" "}
            <span className="text-aqua">{tr("crescere")}</span>{" "}{tr("il tuo brand?")}</h2>
          <div className="lg:text-right">
            <p className="mb-6 text-lg leading-7 text-white/60">{tr("Parliamo del tuo progetto e costruiamo insieme la strategia giusta.")}</p>
            <Button onClick={() => { trackEvent("click_book_call"); setPage("contatti"); }}>{tr("Prenota una call gratuita")}{" "}<Icon name="arrow" size={16} /></Button>
          </div>
        </div>
      </div>
    </section>
  );
}
