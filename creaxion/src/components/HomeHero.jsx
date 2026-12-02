import { useEffect, useRef, useState } from "react";
import { lightMotion } from "../lib/smooth.js";
import { tr } from "../i18n.js";
import { Badge, Button, Container, Icon } from "./ui.jsx";
import { heroLines, heroPanels } from "../data.js";

export function HomeHero({ setPage }) {
  const root = useRef(null);
  const [visible, setVisible] = useState(false);
  const [phrase, setPhrase] = useState(0);
  const lines = heroLines();
  const light = lightMotion();

  useEffect(() => {
    if (light) return;
    if (!("IntersectionObserver" in window)) { setVisible(true); return; }
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(root.current);
    return () => observer.disconnect();
  }, [light]);

  useEffect(() => {
    if (light || !visible) return;
    const timer = setInterval(() => {
      if (!document.hidden) setPhrase((p) => (p + 1) % lines.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [light, visible, lines.length]);
  return (
    <section ref={root} className={`hero-fast relative isolate flex min-h-[calc(100svh-4.5rem)] flex-col overflow-hidden ${visible && !light ? "hero-running" : ""}`}>
      <div aria-hidden="true" className="hero-bg pointer-events-none absolute inset-0 -z-10">
        <div className="hero-par absolute inset-0">
          <div className="hero-sun absolute bottom-[14%] left-1/2 -ml-[23rem] h-[46rem] w-[46rem]">
            <div className="hero-sun-pulse h-full w-full rounded-full bg-[radial-gradient(circle,rgba(217,70,239,0.5),rgba(34,211,238,0.14)_55%,transparent_70%)]" />
          </div>
          <div className="hero-floor" />
        </div>
        <div className="hero-scan" />
      </div>
      <Container className="flex flex-1 flex-col items-center justify-center py-16 text-center">
        <Badge>{tr("Comunicazione, eventi e fiere")}</Badge>
        <h1 className="mt-6 max-w-5xl text-[clamp(2.75rem,7.4vw,6rem)] font-bold leading-[1.02] tracking-tight">
          <span className="block hero-entrance">{tr("Costruiamo brand che si fanno notare.")}</span>
          <span className="hero-accent mt-2 block bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text pb-2 text-transparent">{tr("E che vendono.")}</span>
        </h1>
        <div className="hero-rest mt-6 min-h-8 text-lg sm:text-xl font-medium text-cyan-300">
          <span key={light ? "static" : phrase} className={light ? "" : "hero-phrase"}>{light ? lines[1] : lines[phrase]}</span>
        </div>
        <p className="hero-rest mt-4 max-w-xl text-lg leading-8 text-white/65">{tr(
          "Dalla strategia alla realizzazione, progettiamo comunicazione, eventi e fiere, online e offline, che generano risultati concreti per la tua azienda."
        )}</p>
        <div className="hero-rest mt-8 flex flex-wrap justify-center gap-4">
          <Button onClick={() => setPage("contatti")}>{tr("Prenota una call gratuita")}{" "}<Icon name="arrow" size={16} /></Button>
          <Button variant="secondary" onClick={() => setPage("servizi")}>{tr("Scopri come lavoriamo")}</Button>
        </div>
      </Container>
      <Container className="grid gap-4 pb-8 sm:grid-cols-2 lg:grid-cols-4">
        {heroPanels().map(([t, d, to, cyan]) => (
          <button key={t} onClick={() => setPage(to)} className={`hud-panel rounded border bg-black/60 p-4 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${cyan ? "border-cyan-400/40 hover:border-cyan-300" : "border-fuchsia-500/50 hover:border-fuchsia-400"}`}>
            <b className={`block text-lg ${cyan ? "text-cyan-400" : "text-fuchsia-400"}`}>{t}</b>
            <span className="mt-1 block text-sm text-white/65">{d}</span>
          </button>
        ))}
      </Container>
    </section>
  );
}
