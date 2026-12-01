import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap, reduceMotion } from "../lib/smooth.js";
import { tr } from "../i18n.js";
import { ThinkCreateConvert } from "./sections.jsx";

const RING = 150; // raggio dell'anello su cui stanno i tre punti (spazio SVG 400x400)
const CIRC = 2 * Math.PI * RING;
const orbit = (r) => `M${200 - r},200 a${r},${r} 0 1,0 ${2 * r},0 a${r},${r} 0 1,0 ${-2 * r},0`;

const phases = () => [
  { word: "think.",   color: "#22d3ee", angle: 215, desc: tr("Strategia su misura."),  wrap: "absolute left-0 top-[2%]", align: "text-left" },
  { word: "create.",  color: "#e879f9", angle: 325, desc: tr("Identità e contenuti."), wrap: "absolute right-0 top-[2%]", align: "text-right" },
  { word: "convert.", color: "#22d3ee", angle: 90,  desc: tr("Risultati concreti."),   wrap: "absolute inset-x-0 -bottom-14 flex justify-center", align: "text-center" },
];
const point = (deg) => [200 + RING * Math.cos((deg * Math.PI) / 180), 200 + RING * Math.sin((deg * Math.PI) / 180)];

function Emblem({ active, onSelect }) {
  const root = useRef(null);
  const first = useRef(true);
  const list = phases();
  const cur = list[active];
  const still = reduceMotion();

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
        .from(".emb-label", { y: 18, opacity: 0, duration: 0.7, stagger: 0.15 }, 1.1);
      gsap.to(".emb-float", { y: -14, rotation: 1.8, duration: 3.2, ease: "sine.inOut", yoyo: true, repeat: -1 });
      // inclinazione 3D che segue il mouse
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
    if (still || !root.current) return;
    gsap.fromTo(root.current.querySelector(".emb-pulse"), { scale: 1 }, { scale: 1.08, duration: 0.35, yoyo: true, repeat: 1, ease: "power2.out" });
  }, [active, still]);

  return (
    <div ref={root} role="group" aria-label={tr("Il metodo CreaXion: think, create, convert")}
      className="relative mx-auto mb-20 aspect-square w-full max-w-[34rem] select-none">
      <div aria-hidden="true" className="emb-frame absolute inset-[1%] rounded-[2.5rem] border border-white/10 [background-image:linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] [background-size:34px_34px]" />
      <div aria-hidden="true" className="emb-frame absolute inset-[11%] rounded-[2rem] border border-white/[0.07]" />
      <div aria-hidden="true" className="absolute inset-[14%] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.38),transparent_65%)] blur-2xl transition-opacity duration-700" style={{ opacity: active === 1 ? 0 : 1 }} />
      <div aria-hidden="true" className="absolute inset-[14%] rounded-full bg-[radial-gradient(circle,rgba(217,70,239,0.42),transparent_65%)] blur-2xl transition-opacity duration-700" style={{ opacity: active === 1 ? 1 : 0 }} />

      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="embg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#22d3ee" /><stop offset="1" stopColor="#d946ef" /></linearGradient>
        </defs>
        <circle className="emb-spin-rev" cx="200" cy="200" r="186" fill="none" stroke="#fff" strokeOpacity="0.12" strokeWidth="1" strokeDasharray="3 10" />
        <circle className="emb-spin" cx="200" cy="200" r="118" fill="none" stroke="url(#embg)" strokeOpacity="0.5" strokeWidth="1.2" strokeDasharray="2 8" />
        <circle className="emb-ring" cx="200" cy="200" r={RING} fill="none" stroke="url(#embg)" strokeOpacity="0.8" strokeWidth="1.6" strokeDasharray={CIRC} />
        {list.map((p, i) => {
          const [x, y] = point(p.angle);
          const on = active === i;
          return (
            <g key={p.word}>
              <line className={`emb-link ${on ? "emb-link-active" : ""}`} x1="200" y1="200" x2={x} y2={y} stroke={p.color}
                strokeWidth={on ? 2 : 1} strokeOpacity={on ? 0.95 : 0.25} strokeDasharray="4 6" style={{ transition: "stroke-opacity .5s, stroke-width .5s" }} />
              <g className="emb-node">
                {on && <circle className="emb-ping" cx={x} cy={y} r="8" fill="none" stroke={p.color} strokeWidth="1.5" />}
                <circle cx={x} cy={y} r={on ? 10 : 6} fill={p.color} style={{ transition: "r .5s", filter: `drop-shadow(0 0 ${on ? 10 : 3}px ${p.color})` }} />
              </g>
            </g>
          );
        })}
        {!still && [["9s", "#22d3ee", 0], ["13s", "#e879f9", -4], ["17s", "#ffffff", -9]].map(([dur, c, begin]) => (
          <circle key={dur} r="3" fill={c} style={{ filter: `drop-shadow(0 0 5px ${c})` }}>
            <animateMotion dur={dur} begin={`${begin}s`} repeatCount="indefinite" path={orbit(RING)} />
          </circle>
        ))}
      </svg>

      <div className="absolute inset-0 grid place-items-center">
        <div className="emb-tilt w-[38%]">
          <div className="emb-float">
            <div className="emb-x">
              <img src="/logo-x.png" alt="" aria-hidden="true" width="400" height="436" className="emb-pulse h-auto w-full"
                style={{ filter: `drop-shadow(0 0 30px ${active === 1 ? "rgba(217,70,239,0.6)" : "rgba(34,211,238,0.55)"})`, transition: "filter .7s" }} />
            </div>
          </div>
        </div>
      </div>

      {list.map((p, i) => (
        <div key={p.word} className={p.wrap}>
          <button type="button" aria-pressed={active === i} onClick={() => onSelect(i)} onMouseEnter={() => onSelect(i)} onFocus={() => onSelect(i)}
            className={`emb-label z-10 max-w-[11rem] rounded-xl p-2 ${p.align} transition-opacity duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${active === i ? "opacity-100" : "opacity-55 hover:opacity-90"}`}>
            <span className="block text-xl font-bold sm:text-2xl" style={{ color: p.color }}>{p.word}</span>
            <span className="block text-sm text-white/65">{p.desc}</span>
            <span className="mt-1.5 block h-0.5 rounded-full transition-all duration-500" style={{ background: p.color, width: active === i ? "100%" : "0%" }} />
          </button>
        </div>
      ))}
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

  useEffect(() => {
    if (reduceMotion() || paused || !inView) return;
    const id = setInterval(() => setActive((a) => (a + 1) % 3), 3400);
    return () => clearInterval(id);
  }, [paused, inView, active]);

  return (
    <div ref={wrap} className="mt-14" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <Emblem active={active} onSelect={setActive} />
      <ThinkCreateConvert active={active} onSelect={setActive} />
    </div>
  );
}
