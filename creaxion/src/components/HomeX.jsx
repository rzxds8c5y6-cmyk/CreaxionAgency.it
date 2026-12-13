// Home «X»: ispirata alla struttura del modello Build Unit (titolo + oggetto 3D, pannello di vetro
// con tre schede, testo che si accende allo scroll, dati in breve), con la X originale del logo.
import { useLayoutEffect, useRef } from "react";
import { tr } from "../i18n.js";
import { gsap, reduceMotion } from "../lib/smooth.js";
import { Container, Icon, NavLink } from "./ui.jsx";
import { XScene } from "./XScene.jsx";
import { LightField } from "./LightField.jsx";
import { QuoteButton, WhatsAppButton, btnPrimary, homeCopy } from "./HomeSections.jsx";

const services = () => [
  ["01", tr("Brand & digital"), tr("Identità, contenuti e campagne che si fanno notare, online e offline."), "servizi", "aqua"],
  ["02", tr("Eventi e congressi"), tr("Congressi ed eventi aziendali organizzati in più lingue e in più paesi."), "eventi", "violet"],
  ["03", tr("Stand fieristici"), tr("Dal concept al montaggio: uno stand pensato per fermare chi passa."), "stand", "aqua"],
];

// Solo fatti già scritti sul sito (sottotitolo e tempistiche della home)
const facts = () => [
  ["3", tr("lingue"), tr("Lavoriamo in italiano, inglese e tedesco.")],
  ["48 h", tr("dopo la fiera"), tr("Per il follow-up dei contatti raccolti allo stand.")],
  ["16", tr("settimane prima"), tr("Il momento giusto per iniziare a preparare la fiera.")],
];

export function HomeHeroX({ setPage }) {
  const c = homeCopy().hero;
  const root = useRef(null);
  useLayoutEffect(() => {
    if (reduceMotion()) return;
    const ctx = gsap.context(() => {
      gsap.timeline({ defaults: { ease: "power4.out" } })
        .from(".hx-bg", { opacity: 0, duration: 2, ease: "power2.out" }, 0)
        .from(".hx-scene", { opacity: 0, scale: 0.86, duration: 1.8, ease: "power3.out" }, 0)
        .from(".hx-line", { yPercent: 110, duration: 1.1, stagger: 0.1 }, 0.15)
        .from(".hx-in", { y: 18, opacity: 0, duration: 0.8, stagger: 0.08 }, 0.55);
      gsap.to(".hx-scene", { yPercent: 12, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative -mt-[76px] overflow-hidden pt-[76px]">
      {/* sfondo animato: fili di luce come seta, calmi dietro il titolo */}
      <div className="hx-bg pointer-events-none absolute inset-0" aria-hidden="true">
        <LightField className="absolute inset-0" scale={0.55} glassDrop={false} />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-b from-transparent to-black" />
      </div>
      <div className="hx-glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <Container className="relative grid min-h-[calc(100svh-76px)] items-center gap-6 pb-40 pt-8 lg:min-h-[min(calc(100svh-76px),680px)] lg:grid-cols-12 lg:pb-36 lg:pt-6">
        <div className="relative z-10 lg:col-span-6">
          <p className="hx-in glass inline-flex rounded-full px-4 py-1.5 text-[13px] font-medium text-white/85">Think. Create. Convert.</p>
          <h1 lang="en" className="mt-6 font-display text-[clamp(3.1rem,5.4vw,5.6rem)] font-bold leading-[0.92] tracking-[-0.04em]">
            <span className="-mb-[0.12em] block overflow-hidden pb-[0.18em]"><span className="hx-line block">Be impossible</span></span>
            <span className="-mx-[0.3em] -my-[0.25em] block overflow-hidden px-[0.3em] pb-[0.3em] pt-[0.2em]"><span className="hx-line block">to <span className="hx-ignore">ignore.</span></span></span>
          </h1>
          <p className="hx-in mt-6 max-w-md text-xl font-medium leading-8 text-white">
            <span className="text-aqua">{tr("Brand, eventi e stand fieristici.")}</span>{" "}
            <span className="text-white/80">{tr("Dalla strategia alla realizzazione, in Italia e nei paesi DACH.")}</span>
          </p>
          <div className="hx-in mt-9 flex flex-wrap gap-3">
            <QuoteButton className={`${btnPrimary} whitespace-nowrap py-3.5 text-base`}>{c.quote}</QuoteButton>
            <WhatsAppButton className="glass inline-flex items-center gap-2 whitespace-nowrap rounded-full px-6 py-3.5 text-base font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-aqua">{c.whatsapp}</WhatsAppButton>
          </div>
        </div>

        {/* la X: su desktop occupa la metà destra, su telefono sta sotto il titolo */}
        <div className="hx-scene relative h-[78vw] max-h-[520px] lg:absolute lg:top-0 lg:bottom-32 lg:right-[-4%] lg:h-auto lg:max-h-none lg:w-[54%]">
          <XScene className="absolute inset-0" />
          <p className="hx-in pointer-events-none absolute bottom-[14%] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white/80 backdrop-blur lg:bottom-[8%]">
            ↔ {tr("Trascina la X")}
          </p>
        </div>
      </Container>
    </section>
  );
}

export function WhoWeAre({ setPage }) {
  const root = useRef(null);
  useLayoutEffect(() => {
    if (reduceMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from(".ww-panel", { y: 80, opacity: 0, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: root.current, start: "top 92%" } });
      gsap.from(".ww-card", { y: 50, opacity: 0, duration: 0.9, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: ".ww-cards", start: "top 88%" } });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={root} className="relative z-10 -mt-36 lg:-mt-28">
      <Container>
        <div className="ww-panel glass-solid rounded-[2rem] p-6 sm:p-10 lg:p-14">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <h2 className="font-display text-4xl font-bold leading-[1.02] tracking-[-0.03em] sm:text-5xl lg:col-span-6 lg:text-6xl">{tr("Chi siamo davvero")}</h2>
            <div className="lg:col-span-6">
              <p className="text-lg leading-8 text-white/85">{tr("Un'agenzia giovane che unisce strategia, grafica, eventi e stand fieristici. Seguiamo personalmente ogni progetto, dal primo contatto al follow-up dopo la fiera.")}</p>
              <NavLink page="agenzia" onNavigate={setPage} className="mt-6 inline-flex items-center gap-2 font-semibold text-aqua hover:underline">
                {tr("Scopri l'agenzia")}<Icon name="arrow" size={16} />
              </NavLink>
            </div>
          </div>
          <div className="ww-cards mt-10 grid gap-4 md:grid-cols-3 lg:mt-14">
            {services().map(([n, title, text, page, tone]) => (
              <NavLink key={n} page={page} onNavigate={setPage}
                className={`ww-card glass glass-${tone} group flex min-h-[15rem] flex-col rounded-3xl p-7 focus:outline-none focus-visible:ring-2 focus-visible:ring-aqua`}>
                <span className={`text-sm font-semibold ${tone === "aqua" ? "text-aqua" : "text-violet"}`}>{n}</span>
                <h3 className="mt-auto font-display text-2xl font-bold tracking-[-0.02em]">{title}</h3>
                <p className="mt-3 text-base leading-7 text-white/75">{text}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white/90">
                  {tr("Scopri")}<span className="transition-transform duration-300 group-hover:translate-x-1"><Icon name="arrow" size={14} /></span>
                </span>
              </NavLink>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export function ScrollStatement() {
  const root = useRef(null);
  const words = tr("Un'idea forte, costruita bene e consegnata nei tempi. Strategia, grafica, stand ed eventi in un solo gruppo, in Italia e nei paesi DACH. Perché il tuo marchio non passi inosservato.").split(" ");
  useLayoutEffect(() => {
    if (reduceMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".ss-word", { opacity: 0.16 }, { opacity: 1, stagger: 0.05, ease: "none",
        scrollTrigger: { trigger: root.current, start: "top 75%", end: "bottom 45%", scrub: true } });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={root} className="py-28 lg:py-40">
      <Container>
        <p className="max-w-5xl font-display text-[clamp(2rem,4.4vw,4.25rem)] font-semibold leading-[1.12] tracking-[-0.03em]">
          {words.map((w, i) => <span key={i} className="ss-word">{w}{" "}</span>)}
        </p>
      </Container>
    </section>
  );
}

export function FactsStrip() {
  const root = useRef(null);
  useLayoutEffect(() => {
    if (reduceMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from(".fs-card", { y: 40, opacity: 0, duration: 0.9, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: root.current, start: "top 85%" } });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={root} className="pb-24">
      <Container>
        <p className="text-sm font-semibold text-aqua">{tr("In breve")}</p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {facts().map(([big, unit, text], i) => (
            <div key={big} className={`fs-card glass glass-${i === 1 ? "violet" : "aqua"} rounded-3xl p-7`}>
              <p className="font-display text-6xl font-bold tracking-[-0.04em]">{big}</p>
              <p className="mt-1 text-lg font-semibold text-white">{unit}</p>
              <p className="mt-3 text-base leading-7 text-white/75">{text}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <QuoteButton className={`${btnPrimary} py-4 text-base`}>{tr("Parliamo del tuo progetto.")}</QuoteButton>
        </div>
      </Container>
    </section>
  );
}
