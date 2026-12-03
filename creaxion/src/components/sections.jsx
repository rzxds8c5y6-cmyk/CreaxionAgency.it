import { imageAlt } from "../image-alt.js";
import CountUp from "./reactbits/CountUp.jsx";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap, reduceMotion } from "../lib/smooth.js";
import { tr } from "../i18n.js";
import LogoLoop from "./reactbits/LogoLoop.jsx";
import SpotlightCard from "./reactbits/SpotlightCard.jsx";
import { Button, Icon, SectionTitle } from "./ui.jsx";
import { clients, founders, offline, processSteps, services, stats } from "../data.js";

// ─── ANIMATED STAT ────────────────────────────────────────────────────────────────

function AnimatedStat({ value, label, sub }) {
  const [, prefix, num, suffix] = value.match(/^([+-]?)([\d.]+)(.*)$/);
  return (
    <article className="card-glow rounded-3xl border border-white/10 bg-white/[0.03] p-8 text-center">
      <CountUp to={parseFloat(num)} prefix={prefix} suffix={suffix} decimals={num.includes(".") ? 1 : 0} duration={2} className="block text-5xl font-black text-cyan-400" />
      <div className="mt-4 font-semibold uppercase tracking-wide text-sm">{label}</div>
      <div className="mt-1.5 text-sm text-white/50">{sub}</div>
    </article>
  );
}

// ─── HERO MARK ────────────────────────────────────────────────────────────────────


// ─── THINK CREATE CONVERT (big, homepage) ────────────────────────────────────────

export function ThinkCreateConvert({ active = -1, onSelect } = {}) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    if (reduceMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from(ref.current.children, { y: 50, opacity: 0, duration: 0.8, stagger: 0.18, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 90%", once: true } });
    }, ref);
    return () => ctx.revert();
  }, []);
  const steps = [
    { num: "01", word: "Think",   color: "text-cyan-400",    border: "border-cyan-400/20",    bg: "bg-cyan-400/5",    desc: tr(
      "Analizziamo il tuo mercato, i competitor e gli obiettivi. Costruiamo una strategia solida prima di qualsiasi azione."
    ) },
    { num: "02", word: "Create",  color: "text-fuchsia-400", border: "border-fuchsia-400/20", bg: "bg-fuchsia-400/5", desc: tr(
      "Traduciamo la strategia in identità visiva, contenuti e campagne. Creatività orientata ai risultati, non all'estetica fine a se stessa."
    ) },
    { num: "03", word: "Convert", color: "text-cyan-400",    border: "border-cyan-400/20",    bg: "bg-cyan-400/5",    desc: tr(
      "Attiviamo funnel, advertising e automazioni per trasformare attenzione in clienti reali. Misuriamo tutto, ottimizziamo sempre."
    ) },
  ];
  return (
    <div ref={ref} className="mt-16 grid gap-6 lg:grid-cols-3">
      {steps.map(({ num, word, color, border, bg, desc }, i) => (
        <article key={word} onMouseEnter={() => onSelect?.(i)}
          className={`card-glow relative overflow-hidden rounded-3xl border ${border} ${bg} p-10 transition-shadow duration-500 ${active === i ? (word === "Create" ? "shadow-[0_0_60px_-12px_rgba(217,70,239,0.5)] ring-1 ring-fuchsia-400/40" : "shadow-[0_0_60px_-12px_rgba(34,211,238,0.45)] ring-1 ring-cyan-400/40") : ""}`}>
          <div className="absolute -right-4 -top-4 text-[8rem] font-black leading-none opacity-5 select-none">{num}</div>
          <div className={`mb-4 text-xs font-semibold uppercase tracking-[0.3em] ${color}`}>{num}</div>
          <h3 className={`text-5xl font-black tracking-tight ${color}`}>{word}</h3>
          <div className={`mt-4 h-0.5 w-12 rounded-full ${color.replace("text-","bg-")}`} />
          <p className="mt-5 text-base leading-7 text-white/60">{desc}</p>
        </article>
      ))}
    </div>
  );
}

export function Ring360() {
  const ring = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) { setVisible(true); return; }
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(ring.current);
    return () => observer.disconnect();
  }, []);
  const items = [tr("Strategia"), tr("Creatività"), tr("Digital e ADV"), tr("Stampe e materiali"), tr("Allestimenti"), tr("Sampling e attivazioni")];
  return (
    <div ref={ring} className={`relative mx-auto aspect-square w-full max-w-md ${visible ? "" : "ring-offscreen"}`} style={{ "--r": "min(36vw, 180px)" }} aria-label={tr("Service a 360 gradi")} role="img">
      <div className="ring-orbit absolute inset-[14%] animate-[spin_40s_linear_infinite] rounded-full border border-dashed border-cyan-400/40" />
      <div className="ring-orbit absolute inset-[26%] animate-[spin_30s_linear_infinite_reverse] rounded-full border border-fuchsia-500/30" />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-6xl font-black text-transparent">360°</span>
      </div>
      {items.map((t, i) => {
        const deg = (i * 360) / items.length;
        return (
          <div key={t} className="absolute left-1/2 top-1/2" style={{ transform: `rotate(${deg}deg) translateY(calc(var(--r) * -1)) rotate(-${deg}deg)` }}>
            <span className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-cyan-400/30 bg-black/80 px-3 py-1.5 text-xs text-white/80">{t}</span>
          </div>
        );
      })}
    </div>
  );
}

export function EventsBand({ setPage }) {
  return (
    <section className="grid items-center gap-12 py-20 lg:grid-cols-2">
      <div>
        <SectionTitle eyebrow={tr("Eventi, fiere e congressi")}
          title={<>{tr("Non solo comunicazione.")}{" "}<span className="text-cyan-400">{tr("Organizziamo l'evento intero.")}</span></>}
          text={tr(
            "Congressi, eventi aziendali e stand fieristici, organizzati in più lingue e in più paesi, con un service a 360 gradi."
          )}
        />
        <ul className="mt-8 space-y-3">
          {[tr("Eventi aziendali e congressi"), tr("Stand e allestimenti fieristici"), tr("Organizzazione multilingue"), tr("Eventi in più paesi"), tr("Service a 360 gradi")].map((t) => (
            <li key={t} className="flex items-center gap-3 text-white/70">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-cyan-400/10 text-cyan-400"><Icon name="check" size={11} /></span>{t}
            </li>
          ))}
        </ul>
        <div className="mt-8"><Button onClick={() => setPage("eventi")}>{tr("Scopri eventi e fiere")}{" "}<Icon name="arrow" size={16} /></Button></div>
      </div>
      <Ring360 />
    </section>
  );
}

export function BrandMarquee() {
  const logos = clients.map(([name, logo, real]) => ({
    title: name + " – " + tr(real ? "Referenza cliente" : "Concept dimostrativo"),
    node: (
      <span className="flex h-14 w-36 flex-col items-center justify-center gap-1">
        <span className="flex min-h-0 flex-1 w-full items-center justify-center rounded-xl bg-white p-1.5"><img src={logo} alt={name} decoding="async" className="h-full w-full object-contain" /></span>
        <span className="shrink-0 text-[10px] leading-3 text-white/75">{tr(real ? "Referenza cliente" : "Concept dimostrativo")}</span>
      </span>
    ),
  }));
  return (
    <section className="overflow-hidden border-y border-white/10 py-8">
      <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.35em] text-white/35">{tr("Referenze e concept creativi")}</p>
      <LogoLoop logos={logos} speed={70} logoHeight={56} gap={28} pauseOnHover ariaLabel={tr("Referenze e concept creativi")} />
    </section>
  );
}

export function ServiceCards() {
  return (
    <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {services().map((s) => (
        <SpotlightCard key={s.title} spotlightColor="#22d3ee" className="rounded-3xl p-8">
          <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/5 text-cyan-300">
            <Icon name={s.icon} />
          </div>
          <h3 className="text-2xl font-bold">{s.title}</h3>
          <p className="mt-3 leading-7 text-white/55">{s.text}</p>
          <ul className="mt-6 space-y-2.5">
            {s.items.map((item) => (
              <li key={item} className="flex items-center gap-3 text-white/65">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-cyan-400/10 text-cyan-400"><Icon name="check" size={11} /></span>
                {item}
              </li>
            ))}
          </ul>
        </SpotlightCard>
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
        <span className="text-xs font-semibold uppercase tracking-[0.25em] rounded-full border border-white/10 bg-black/60 px-3 py-1 text-white/70 backdrop-blur">{label}</span>
      </div>
    </div>
  );
}

export function OfflineCards() {
  return (
    <div className="mt-12 grid gap-6 lg:grid-cols-3">
      {offline().map((item) => (
        <article key={item.title} className="card-glow overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]">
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

function MethodCards() {
  return (
    <div className="mt-12 grid gap-6 lg:grid-cols-3">
      {processSteps().map(([n, title, text]) => (
        <article key={n} className="card-glow rounded-3xl border border-white/10 bg-white/[0.025] p-8">
          <div className="mb-5 text-xs font-semibold text-cyan-400">{n}</div>
          <h3 className="text-2xl font-bold">{title}</h3>
          <p className="mt-3 leading-7 text-white/55">{text}</p>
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
        <article key={name} className="card-glow flex flex-col items-center rounded-3xl border border-white/10 bg-white/[0.03] p-4 pb-6 text-center">
          <div className="flex h-28 w-full items-center justify-center rounded-2xl bg-white p-4">
            <img src={logo} alt={name} loading="lazy" decoding="async" className="h-full w-full object-contain" />
          </div>
          <div aria-hidden="true" className="mt-5 text-base font-extrabold tracking-[0.15em] md:text-lg">{name}</div>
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
        title={<>{tr("Le persone dietro")}{" "}<span className="bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent">CreaXion.</span></>}
        text={tr(
          "Due professionisti con una visione comune: costruire brand che lasciano il segno e generano risultati concreti."
        )}
      />
      <div className="mt-12 grid gap-8 md:grid-cols-2 max-w-4xl">
        {founders().map((f) => (
          <article key={f.name} className="card-glow rounded-3xl border border-white/10 bg-white/[0.03] overflow-hidden">
            <div className="relative aspect-[4/5] overflow-hidden">
              <img
                src={f.photo}
                alt={f.name}
                loading="lazy" decoding="async"
                className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
            </div>
            <div className="p-7">
              <h3 className="text-2xl font-bold">{f.name}</h3>
              <p className="mt-1 text-sm font-semibold text-cyan-400">{f.role}</p>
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
      <div className="relative overflow-hidden rounded-[2rem] border border-fuchsia-500/20 bg-white/[0.02] p-8 lg:p-14">
        <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-fuchsia-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-10 left-10 h-60 w-60 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="relative grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <h2 className="text-4xl font-extrabold leading-tight md:text-5xl">{tr("Pronto a far")}{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent">{tr("crescere")}</span>{" "}{tr("il tuo brand?")}</h2>
          <div className="lg:text-right">
            <p className="mb-6 text-lg leading-7 text-white/60">{tr("Parliamo del tuo progetto e costruiamo insieme la strategia giusta.")}</p>
            <Button onClick={() => setPage("contatti")}>{tr("Prenota una call gratuita")}{" "}<Icon name="arrow" size={16} /></Button>
          </div>
        </div>
      </div>
    </section>
  );
}
