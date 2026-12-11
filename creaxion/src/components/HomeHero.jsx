import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap, reduceMotion } from "../lib/smooth.js";
import SplitText from "./reactbits/SplitText.jsx";
import { Badge, Container } from "./ui.jsx";
import { QuoteButton, WhatsAppButton, btnPrimary, btnSecondary, homeCopy } from "./HomeSections.jsx";

export function HomeHero() {
  const c = homeCopy().hero;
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
        .from(".hero-rest", { y: 12, opacity: 0.75, duration: 0.35, stagger: 0.035 }, 0);
      gsap.to(".hero-bg", { y: 140, opacity: 0.15, ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true } });
      if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
      const par = el.querySelector(".hero-par");
      const xTo = gsap.quickTo(par, "x", { duration: 1.2, ease: "power3" });
      const yTo = gsap.quickTo(par, "y", { duration: 1.2, ease: "power3" });
      let frame = 0;
      let x = 0, y = 0;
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
    <section ref={root} className={`relative isolate flex min-h-[calc(100svh-4.5rem)] flex-col overflow-hidden ${visible ? "" : "hero-offscreen"}`}>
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
        <Badge>{c.badge}</Badge>
        <h1 className="mt-6 max-w-5xl text-[clamp(2.5rem,6.6vw,5.5rem)] font-bold leading-[1.04] tracking-tight">
          <SplitText tag="span" text={c.title} textAlign="center" splitType="words" delay={35} duration={0.55} trigger="load" rootMargin="0px" className="block" />{" "}
          <span className="hero-accent mt-3 block pb-2 text-cyan-400">{c.accent}</span>
        </h1>
        <p className="hero-rest mt-6 max-w-2xl text-lg leading-8 text-white/70">{c.sub}</p>
        <div className="hero-rest mt-9 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:justify-center">
          <QuoteButton className={`${btnPrimary} justify-center py-4 text-base`}>{c.quote}</QuoteButton>
          <WhatsAppButton className={`${btnSecondary} justify-center py-4 text-base`}>{c.whatsapp}</WhatsAppButton>
        </div>
      </Container>
    </section>
  );
}
