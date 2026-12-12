import { imageAlt } from "../image-alt.js";
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { tr } from "../i18n.js";
import { ThinkCreateConvert } from "./sections.jsx";

gsap.registerPlugin(ScrollTrigger);

const AQUA = "#00FFF6", VIOLET = "#A77BFA";
const reduceMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const subscribeMotion = (cb) => { const q = window.matchMedia("(prefers-reduced-motion: reduce)"); q.addEventListener("change", cb); return () => q.removeEventListener("change", cb); };
const useReducedMotion = () => useSyncExternalStore(subscribeMotion, reduceMotion, () => false);

const processSteps = () => [
  tr("Analizziamo mercato, competitor, obiettivi e opportunità. Nessuna azione prima di una strategia solida."),
  tr("Traduciamo la strategia in identità, contenuti e campagne. Creatività al servizio dei risultati."),
  tr("Attiviamo strumenti per generare contatti, clienti e crescita. Misuriamo tutto, ottimizziamo sempre."),
];

const RING = 150; // raggio dell'anello su cui stanno i tre punti (spazio SVG 400x400)
const CIRC = 2 * Math.PI * RING;
const orbit = (r) => `M${200 - r},200 a${r},${r} 0 1,0 ${2 * r},0 a${r},${r} 0 1,0 ${-2 * r},0`;

const phases = () => [
  { word: "think.",   color: AQUA, angle: 215, desc: tr("Strategia su misura."),  label: "absolute bottom-4 -left-2 text-left",  chips: [tr("Analisi e posizionamento"), tr("Brand strategy")] },
  { word: "create.",  color: VIOLET, angle: 325, desc: tr("Identità e contenuti."), label: "absolute bottom-4 -right-2 text-right", chips: [tr("Identità visiva"), tr("Content marketing"), tr("Campagne ADV")] },
  { word: "convert.", color: AQUA, angle: 90,  desc: tr("Risultati concreti."),   label: "absolute top-4 -left-14 w-28 text-center", chips: [tr("Lead generation"), tr("Funnel e automazioni"), tr("Analisi e ottimizzazione")] },
];
const point = (deg) => [200 + RING * Math.cos((deg * Math.PI) / 180), 200 + RING * Math.sin((deg * Math.PI) / 180)];

function Emblem({ active, onSelect }) {
  const root = useRef(null);
  const first = useRef(true);
  const list = phases();
  const cur = list[active];
  const still = useReducedMotion();
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (still) return;
    if (!("IntersectionObserver" in window)) { setVisible(true); return; }
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(root.current);
    return () => observer.disconnect();
  }, [still]);

  useLayoutEffect(() => {
    if (still) return;
    const el = root.current;
    const ctx = gsap.context(() => {
      gsap.set(".emb-tilt", { transformPerspective: 900 });
      gsap.timeline({ defaults: { ease: "power3.out" }, scrollTrigger: { trigger: el, start: "top 80%", once: true } })
        .from(".emb-frame", { scale: 0.85, opacity: 0, duration: 1, stagger: 0.15 }, 0)
        .from(".emb-ring", { strokeDashoffset: CIRC, duration: 1.8, ease: "power2.inOut" }, 0.1)
        .from(".emb-link", { opacity: 0, duration: 0.8, stagger: 0.12 }, 0.6)
        .from(".emb-x", { scale: 0.4, rotationY: -140, opacity: 0, duration: 1.4, ease: "back.out(1.3)" }, 0.2)
        .from(".emb-node", { scale: 0, duration: 0.5, stagger: 0.15, transformOrigin: "50% 50%" }, 1.0)
        .fromTo(".emb-label", { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.15, clearProps: "opacity,transform" }, 1.1);
      gsap.to(".emb-float", { y: -14, rotation: 1.8, duration: 3.2, ease: "sine.inOut", yoyo: true, repeat: -1,
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", toggleActions: "play pause resume pause" } });
      // inclinazione 3D che segue il mouse
      if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
      const rx = gsap.quickTo(".emb-tilt", "rotationX", { duration: 0.8, ease: "power3" });
      const ry = gsap.quickTo(".emb-tilt", "rotationY", { duration: 0.8, ease: "power3" });
      const move = (e) => {
        const r = el.getBoundingClientRect();
        ry(((e.clientX - r.left) / r.width - 0.5) * 30);
        rx(-((e.clientY - r.top) / r.height - 0.5) * 30);
      };
      const leave = () => { rx(0); ry(0); };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); };
    }, root);
    return () => ctx.revert();
  }, [still]);

  // a ogni cambio di fase la X "pulsa"
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (still || !visible || !root.current) return;
    const pulse = gsap.fromTo(root.current.querySelector(".emb-pulse"), { scale: 1 }, { scale: 1.08, duration: 0.35, yoyo: true, repeat: 1, ease: "power2.out" });
    return () => pulse.kill();
  }, [active, still, visible]);

  return (
    <div ref={root} role="group" aria-label={tr("Il metodo CreaXion: think, create, convert")}
      className={`relative mx-auto mb-20 aspect-square w-full max-w-[34rem] select-none ${visible ? "" : "emblem-offscreen"}`}>
      <div aria-hidden="true" className="emb-frame absolute inset-[1%] rounded-[2.5rem] border border-white/10 [background-image:linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] [background-size:34px_34px]" />
      <div aria-hidden="true" className="emb-frame absolute inset-[11%] rounded-[2rem] border border-white/[0.07]" />
      <div aria-hidden="true" className="absolute inset-[14%] rounded-full bg-[radial-gradient(circle,rgba(0,255,246,0.30),transparent_65%)] blur-2xl transition-opacity duration-700" style={{ opacity: active === 1 ? 0 : 1 }} />
      <div aria-hidden="true" className="absolute inset-[14%] rounded-full bg-[radial-gradient(circle,rgba(167,123,250,0.42),transparent_65%)] blur-2xl transition-opacity duration-700" style={{ opacity: active === 1 ? 1 : 0 }} />

      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="embg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={AQUA} /><stop offset="1" stopColor={VIOLET} /></linearGradient>
        </defs>
        <circle className="emb-spin-rev" cx="200" cy="200" r="186" fill="none" stroke="#fff" strokeOpacity="0.12" strokeWidth="1" strokeDasharray="3 10" />
        <circle className="emb-spin" cx="200" cy="200" r="118" fill="none" stroke="url(#embg)" strokeOpacity="0.5" strokeWidth="1.2" strokeDasharray="2 8" />
        <circle className="emb-ring" cx="200" cy="200" r={RING} fill="none" stroke="url(#embg)" strokeOpacity="0.8" strokeWidth="1.6" strokeDasharray={CIRC} />
        {list.map((p, i) => {
          const [x, y] = point(p.angle);
          const on = active === i;
          return (
            <g key={p.word} style={{ cursor: "pointer" }} onMouseEnter={() => onSelect(i)} onClick={() => onSelect(i)}>
              <line className={`emb-link ${on ? "emb-link-active" : ""}`} x1="200" y1="200" x2={x} y2={y} stroke={p.color}
                strokeWidth={on ? 2 : 1} strokeOpacity={on ? 0.95 : 0.25} strokeDasharray="4 6" style={{ transition: "stroke-opacity .5s, stroke-width .5s" }} />
              <circle cx={x} cy={y} r="28" fill="transparent" />
              <g className="emb-node">
                {on && <circle className="emb-ping" cx={x} cy={y} r="8" fill="none" stroke={p.color} strokeWidth="1.5" />}
                <circle cx={x} cy={y} r={on ? 10 : 6} fill={p.color} style={{ transition: "r .5s", filter: `drop-shadow(0 0 ${on ? 10 : 3}px ${p.color})` }} />
              </g>
            </g>
          );
        })}
        {!still && visible && [["9s", AQUA, 0], ["13s", VIOLET, -4], ["17s", "#ffffff", -9]].map(([dur, c, begin]) => (
          <circle key={dur} r="3" fill={c} style={{ filter: `drop-shadow(0 0 5px ${c})` }}>
            <animateMotion dur={dur} begin={`${begin}s`} repeatCount="indefinite" path={orbit(RING)} />
          </circle>
        ))}
      </svg>

      <div className="pointer-events-none absolute inset-0 grid place-items-center">
        <div className="emb-tilt w-[38%]">
          <div className="emb-float">
            <div className="emb-x">
              <img src="/logo-x.png" alt={imageAlt("emblem")} width="400" height="436" loading="lazy" decoding="async" className="emb-pulse h-auto w-full"
                style={{ filter: `drop-shadow(0 0 30px ${active === 1 ? "rgba(167,123,250,0.6)" : "rgba(0,255,246,0.5)"})`, transition: "filter .7s" }} />
            </div>
          </div>
        </div>
      </div>

      {list.map((p, i) => {
        const [x, y] = point(p.angle);
        return (
          <div key={p.word} className="pointer-events-none absolute" style={{ left: `${x / 4}%`, top: `${y / 4}%` }}>
            <button type="button" aria-pressed={active === i} onClick={() => onSelect(i)} onMouseEnter={() => onSelect(i)} onFocus={() => onSelect(i)}
              className={`emb-label pointer-events-auto z-10 rounded-xl p-1.5 transition-opacity duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-aqua ${p.label} ${active === i ? "opacity-100" : "opacity-60 hover:opacity-100"}`}>
              <span className="block whitespace-nowrap text-xl font-bold sm:text-2xl" style={{ color: p.color }}>{p.word}</span>
              <span className="hidden whitespace-nowrap text-sm text-white/70 sm:block">{p.desc}</span>
            </button>
          </div>
        );
      })}
    </div>
  );
}

// Descrizione completa della fase attiva, con le attività comprese e il tempo che manca al cambio
function Caption({ active, onSelect, paused, autoplay, steps }) {
  const list = phases();
  const cur = list[active];
  return (
    <div className="mx-auto -mt-6 mb-4 max-w-xl text-center" aria-live={paused ? "polite" : "off"}>
      <div key={active} className="emb-caption">
        <p className="text-3xl font-bold" style={{ color: cur.color }}>{cur.word}</p>
        <p className="mt-3 text-lg leading-8 text-white/75">{steps[active]}</p>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {cur.chips.map((c) => (
            <span key={c} className="rounded-full border px-3 py-1 text-xs text-white/80" style={{ borderColor: `${cur.color}66`, background: `${cur.color}14` }}>{c}</span>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-6 flex w-44 gap-2" aria-hidden="true">
        {list.map((p, i) => (
          <button key={p.word} type="button" tabIndex={-1} onClick={() => onSelect(i)} className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/15">
            {active === i && (
              <span key={`${active}-${autoplay}`} className="block h-full rounded-full"
                style={{ background: p.color, width: "100%", transformOrigin: "left", animation: autoplay ? "embfill 3.4s linear forwards" : "none" }} />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

// Emblema animato + le tre card: restano sincronizzati e si fermano quando ci passi sopra
export function MethodShowcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const wrap = useRef(null);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") { setInView(true); return; }
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.25 });
    io.observe(wrap.current);
    return () => io.disconnect();
  }, []);

  const prefersReduced = useReducedMotion();
  const autoplay = !prefersReduced && !paused && inView;
  useEffect(() => {
    if (prefersReduced || paused || !inView) return;
    const id = setInterval(() => { if (!document.hidden) setActive((a) => (a + 1) % 3); }, 3400);
    return () => clearInterval(id);
  }, [paused, inView, active, prefersReduced]);

  return (
    <div ref={wrap} className="mt-14" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <Emblem active={active} onSelect={setActive} />
      <Caption active={active} onSelect={setActive} paused={paused} autoplay={autoplay} steps={processSteps()} />
      <ThinkCreateConvert active={active} onSelect={setActive} />
    </div>
  );
}
