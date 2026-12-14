import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { tr } from "../i18n.js";
import { gsap, reduceMotion, useReducedMotion } from "../lib/smooth.js";
import { canRefract } from "../lib/liquidGlass.js";
import SplitText from "./reactbits/SplitText.jsx";
import TextType from "./reactbits/TextType.jsx";
import { Badge, Container, NavLink } from "./ui.jsx";
import { QuoteButton, WhatsAppButton, homeCopy } from "./HomeSections.jsx";

// Pulsanti di vetro dell'apertura
const glassBtn = "inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-base font-semibold text-white transition-[box-shadow,background-color] focus:outline-none focus-visible:ring-2 focus-visible:ring-aqua focus-visible:ring-offset-2 focus-visible:ring-offset-black";

// Cosa facciamo, a rotazione sotto il titolo
const heroLines = () => [tr("Social media e advertising."), tr("Eventi e congressi."), tr("Stand e allestimenti fieristici."), tr("Organizzazione multilingue, in più paesi."), tr("Service a 360 gradi.")];
// Quattro porte d'ingresso ai servizi, in fondo all'hero
const heroPanels = () => [
  [tr("Brand & digital"), tr("Strategia, social e performance."), "servizi", true],
  [tr("Eventi e congressi"), tr("Organizzazione multilingue, in più paesi."), "eventi", false],
  [tr("Stand fieristici"), tr("Progettazione e allestimento."), "stand", true],
  [tr("Service a 360°"), tr("Dall'idea alla realizzazione."), "eventi", false],
];

export function HomeHero({ setPage }) {
  const c = homeCopy().hero;
  const root = useRef(null);
  const still = useReducedMotion();
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);
  // Goccia di vetro: segue il mouse sopra il titolo, altrimenti ci scivola sopra da sola
  const lens = useRef(null);
  const live = useRef(true);
  live.current = visible;
  useEffect(() => {
    if (reduceMotion() || !canRefract()) return;
    const sec = root.current, el = lens.current, h1 = sec.querySelector("h1");
    let box = { cx: 0, cy: 0, w: 0 }, size = 0;
    const measure = () => {
      const s = sec.getBoundingClientRect(), h = h1.getBoundingClientRect();
      const fs = parseFloat(getComputedStyle(h1).fontSize);
      size = Math.round(Math.max(110, Math.min(fs * 1.7, 190)));
      el.style.width = el.style.height = `${size}px`;
      box = { cx: h.left - s.left + h.width / 2, cy: h.top - s.top + fs * 0.55, w: h.width, sw: s.width };
    };
    measure();
    const xTo = gsap.quickTo(el, "x", { duration: 0.9, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.9, ease: "power3" });
    gsap.set(el, { x: box.cx - box.w * 0.3 - size / 2, y: box.cy - size / 2 });
    const intro = gsap.fromTo(el, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.8, delay: 0.9, ease: "back.out(1.6)" });
    let mouse = false, raf = 0;
    const t0 = performance.now();
    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      if (mouse || !live.current) return;
      const t = (now - t0) / 1000;
      const x = box.cx + Math.sin(t * 0.42) * box.w * 0.36;
      xTo(Math.min(Math.max(x, size / 2 + 12), box.sw - size / 2 - 12) - size / 2);
      yTo(box.cy + Math.sin(t * 0.84) * size * 0.12 - size / 2);
    };
    raf = requestAnimationFrame(tick);
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const move = (e) => {
      const s = sec.getBoundingClientRect();
      mouse = true;
      xTo(e.clientX - s.left - size / 2);
      yTo(e.clientY - s.top - size / 2);
    };
    const leave = () => { mouse = false; };
    if (fine) { sec.addEventListener("pointermove", move, { passive: true }); sec.addEventListener("pointerleave", leave); }
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(raf);
      intro.kill();
      gsap.killTweensOf(el);
      sec.removeEventListener("pointermove", move); sec.removeEventListener("pointerleave", leave);
      window.removeEventListener("resize", measure);
    };
  }, []);
  useLayoutEffect(() => {
    if (reduceMotion()) return;
    const el = root.current;
    const ctx = gsap.context(() => {
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .from(".hero-floor", { opacity: 0, duration: 0.65 }, 0)
        .from(".hero-sun", { y: 240, opacity: 0, duration: 0.85 }, 0)
        .from(".hero-accent", { y: 18, opacity: 0.55, duration: 0.45 }, 0)
        .from(".hero-rest", { y: 12, opacity: 0.75, duration: 0.35, stagger: 0.035 }, 0)
        .from(".hero-panel", { y: 24, opacity: 0, duration: 0.5, stagger: 0.07 }, 0.25);
      gsap.to(".hero-bg", { y: 140, opacity: 0.15, ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true } });
      if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
      const par = el.querySelector(".hero-par");
      const xTo = gsap.quickTo(par, "x", { duration: 1.2, ease: "power3" });
      const yTo = gsap.quickTo(par, "y", { duration: 1.2, ease: "power3" });
      let frame = 0, x = 0, y = 0;
      const move = (e) => {
        x = e.clientX; y = e.clientY;
        if (frame) return;
        frame = requestAnimationFrame(() => {
          frame = 0;
          const r = el.getBoundingClientRect();
          if (!r.width || !r.height) return;
          xTo(((x - r.left) / r.width - 0.5) * -50);
          yTo(((y - r.top) / r.height - 0.5) * -30);
        });
      };
      el.addEventListener("mousemove", move, { passive: true });
      return () => { el.removeEventListener("mousemove", move); cancelAnimationFrame(frame); };
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={root} className={`relative isolate -mt-[72px] flex min-h-[100svh] flex-col overflow-hidden pt-[72px] ${visible ? "" : "hero-offscreen"}`}>
      <div aria-hidden="true" className="hero-bg pointer-events-none absolute inset-0 -z-10">
        <div className="hero-par absolute inset-0">
          <div className="hero-sun absolute bottom-[14%] left-1/2 -ml-[23rem] h-[46rem] w-[46rem]">
            <div className="hero-sun-pulse h-full w-full rounded-full bg-[radial-gradient(circle,rgba(167,123,250,0.5),rgba(0,255,246,0.14)_55%,transparent_70%)]" />
          </div>
          <div className="hero-floor" />
        </div>
        <div className="hero-scan" />
      </div>
      <Container className="flex flex-1 flex-col items-center justify-center py-16 text-center">
        <Badge>Think. Create. Convert.</Badge>
        <h1 className="mt-6 max-w-5xl text-[clamp(2.75rem,7.4vw,6rem)] font-extrabold leading-[1.02] tracking-tight">
          <span lang="en" className="block"><SplitText tag="span" text="Be impossible to ignore." textAlign="center" splitType="words" delay={35} duration={0.55} trigger="load" rootMargin="0px" className="block -mb-[0.2em] pb-[0.2em]" /></span>{" "}
          <span className="hero-accent mt-3 block text-[0.55em] leading-tight bg-gradient-to-r from-aqua to-violet bg-clip-text pb-2 text-transparent">{tr("Brand, eventi e stand fieristici.")}</span>
        </h1>
        <div className="hero-rest mt-6 h-8 text-xl font-medium text-aqua">
          {still ? heroLines()[0] : <TextType text={heroLines()} typingSpeed={45} deletingSpeed={25} pauseDuration={1600} cursorCharacter="_" startOnVisible />}
        </div>
        <p className="hero-rest mt-4 max-w-xl text-lg leading-8 text-white/70">{tr(
          "Dalla strategia alla realizzazione, progettiamo comunicazione, eventi e fiere, online e offline, che generano risultati concreti per la tua azienda."
        )}</p>
        <div className="hero-rest mt-8 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:justify-center">
          <QuoteButton data-lg className={`${glassBtn} lg lg-aqua`}>{c.quote}</QuoteButton>
          <WhatsAppButton data-lg className={`${glassBtn} lg`}>{c.whatsapp}</WhatsAppButton>
        </div>
      </Container>
      <div ref={lens} data-lg="lens" aria-hidden="true" className="lg-lens" />
      <Container className="grid gap-4 pb-8 sm:grid-cols-2 lg:grid-cols-4">
        {heroPanels().map(([t, d, to, aqua]) => (
          <NavLink key={t} page={to} onNavigate={setPage}
            className={`hero-panel block rounded-2xl border bg-black/60 p-4 text-left backdrop-blur-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-aqua ${aqua ? "border-aqua/40 hover:border-aqua" : "border-violet/50 hover:border-violet"}`}>
            <b className={`block text-lg ${aqua ? "text-aqua" : "text-violet"}`}>{t}</b>
            <span className="mt-1 block text-sm text-white/70">{d}</span>
          </NavLink>
        ))}
      </Container>
    </section>
  );
}
