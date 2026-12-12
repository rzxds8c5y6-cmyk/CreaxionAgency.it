import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { getLang } from "../i18n.js";
import { gsap, reduceMotion } from "../lib/smooth.js";
import SplitText from "./reactbits/SplitText.jsx";
import { Badge, Container } from "./ui.jsx";
import { QuoteButton, WhatsAppButton, btnPrimary, btnSecondary, homeCopy } from "./HomeSections.jsx";

// Etichette della planimetria (esempio illustrativo, non un progetto reale)
const PLAN = {
  it: { mine: "il tuo stand", open: "3 lati aperti", aisle: "Corridoio", note: "Esempio illustrativo di planimetria" },
  en: { mine: "your stand", open: "3 open sides", aisle: "Aisle", note: "Illustrative floor plan example" },
  de: { mine: "Ihr Stand", open: "3 offene Seiten", aisle: "Gang", note: "Beispielhafter Hallenplan" },
  fr: { mine: "votre stand", open: "3 côtés ouverts", aisle: "Allée", note: "Exemple de plan, à titre illustratif" },
};

// Pianta di un padiglione: stand vicini a linee sottili, un solo stand in Aqua.
function HallPlan({ compact = false }) {
  const t = PLAN[getLang()] || PLAN.it;
  const stands = [
    [32, 40, 96, 72, "A01"], [128, 40, 96, 72, "A02"], [224, 40, 72, 72, "A03"], [296, 40, 120, 72, "A04"], [416, 40, 112, 72, "A05"],
    [32, 160, 120, 96, "B10"], [352, 160, 80, 96, "B14"], [432, 160, 96, 96, "B15"],
    [32, 324, 144, 84, "C01"], [176, 324, 104, 84, "C02"], [280, 324, 104, 84, "C03"], [384, 324, 144, 84, "C04"],
  ];
  const big = compact ? 1.3 : 1;
  return (
    <svg viewBox={compact ? "152 136 256 168" : "0 0 560 440"} className="h-auto w-full" role="img" aria-label={t.note}>
      {!compact && <rect x="8" y="8" width="544" height="424" rx="4" fill="none" stroke="rgba(255,255,255,0.2)" />}
      {stands.map(([x, y, w, h, n]) => (
        <g key={n}>
          <rect x={x} y={y} width={w} height={h} fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.13)" />
          <text x={x + 8} y={y + 16} fill="rgba(255,255,255,0.32)" fontSize="9" style={{ fontVariantNumeric: "tabular-nums" }}>{n}</text>
        </g>
      ))}
      <text x="32" y="140" fill="rgba(255,255,255,0.4)" fontSize="10">{t.aisle} A</text>
      <text x="32" y="304" fill="rgba(255,255,255,0.4)" fontSize="10">{t.aisle} B</text>
      <rect x="168" y="160" width="168" height="120" fill="rgba(0,255,246,0.07)" stroke="#00FFF6" strokeWidth="1" />
      <path d="M168 160H336V280H168" fill="none" stroke="#00FFF6" strokeWidth="3" />
      <text x="182" y={compact ? 192 : 190} fill="#00FFF6" fontSize={12 * big} fontWeight="500">B12 · {t.mine}</text>
      <text x="182" y={compact ? 214 : 210} fill="rgba(255,255,255,0.7)" fontSize={11 * big} style={{ fontVariantNumeric: "tabular-nums" }}>7 × 5 m · 35 m²</text>
      <text x="182" y={compact ? 234 : 228} fill="rgba(255,255,255,0.7)" fontSize={11 * big}>{t.open}</text>
    </svg>
  );
}

export function HomeHero() {
  const c = homeCopy().hero;
  const t = PLAN[getLang()] || PLAN.it;
  const root = useRef(null);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(root.current);
    return () => observer.disconnect();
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
        .from(".hero-plan", { y: 30, opacity: 0, duration: 0.8 }, 0.15);
      gsap.to(".hero-bg", { y: 140, opacity: 0.15, ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true } });
      // lo sfondo e la planimetria seguono leggermente il mouse
      if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
      const par = el.querySelector(".hero-par");
      const plan = el.querySelector(".hero-plan-tilt");
      const xTo = gsap.quickTo(par, "x", { duration: 1.2, ease: "power3" });
      const yTo = gsap.quickTo(par, "y", { duration: 1.2, ease: "power3" });
      gsap.set(plan, { transformPerspective: 1100 });
      const rx = gsap.quickTo(plan, "rotationX", { duration: 1, ease: "power3" });
      const ry = gsap.quickTo(plan, "rotationY", { duration: 1, ease: "power3" });
      let frame = 0, x = 0, y = 0;
      const move = (e) => {
        x = e.clientX; y = e.clientY;
        if (frame) return;
        frame = requestAnimationFrame(() => {
          frame = 0;
          const r = el.getBoundingClientRect();
          if (!r.width || !r.height) return;
          const dx = (x - r.left) / r.width - 0.5, dy = (y - r.top) / r.height - 0.5;
          xTo(dx * -50); yTo(dy * -30);
          ry(dx * 10); rx(dy * -8);
        });
      };
      const leave = () => { rx(0); ry(0); };
      el.addEventListener("mousemove", move, { passive: true });
      el.addEventListener("mouseleave", leave);
      return () => { el.removeEventListener("mousemove", move); el.removeEventListener("mouseleave", leave); cancelAnimationFrame(frame); };
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={root} className={`relative isolate flex min-h-[calc(100svh-4.5rem)] items-center overflow-hidden ${visible ? "" : "hero-offscreen"}`}>
      <div aria-hidden="true" className="hero-bg pointer-events-none absolute inset-0 -z-10">
        <div className="hero-par absolute inset-0">
          <div className="hero-sun absolute bottom-[14%] left-1/2 -ml-[23rem] h-[46rem] w-[46rem]">
            <div className="hero-sun-pulse h-full w-full rounded-full bg-[radial-gradient(circle,rgba(167,123,250,0.45),rgba(0,255,246,0.12)_55%,transparent_70%)]" />
          </div>
          <div className="hero-floor" />
        </div>
        <div className="hero-scan" />
      </div>
      <Container className="grid w-full items-center gap-12 py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <div>
          <Badge>{c.badge}</Badge>
          <h1 className="mt-6 max-w-[14ch] text-[clamp(2.5rem,5.6vw,4.75rem)] font-extrabold leading-[1.04] tracking-tight">
            <SplitText tag="span" text={c.title.replace("-", "\u2011")} textAlign="left" splitType="words" delay={35} duration={0.55} trigger="load" rootMargin="0px" className="block" />{" "}
            <span className="hero-accent mt-3 block pb-2 text-aqua">{c.accent}</span>
          </h1>
          <p className="hero-rest mt-6 max-w-xl text-lg leading-8 text-white/70">{c.sub}</p>
          <div className="hero-rest mt-9 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row">
            <QuoteButton className={`${btnPrimary} justify-center py-4 text-base`}>{c.quote}</QuoteButton>
            <WhatsAppButton className={`${btnSecondary} justify-center py-4 text-base`}>{c.whatsapp}</WhatsAppButton>
          </div>
        </div>
        <figure className="hero-plan">
          <div className="hero-plan-tilt rounded-3xl border border-white/10 bg-black/50 p-4 shadow-[0_0_80px_-20px_rgba(0,255,246,0.35)] backdrop-blur-sm sm:p-6">
            <div className="hidden sm:block"><HallPlan /></div>
            <div className="sm:hidden"><HallPlan compact /></div>
          </div>
          <figcaption className="mt-3 text-sm text-white/60">{t.note}</figcaption>
        </figure>
      </Container>
    </section>
  );
}
