import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
export { gsap, ScrollTrigger };

export const reduceMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let lenis = null;

// Scroll fluido (Lenis) sincronizzato con GSAP ScrollTrigger
export function startSmoothScroll() {
  if (reduceMotion()) return () => {};
  lenis = new Lenis({ lerp: 0.1 });
  lenis.on("scroll", ScrollTrigger.update);
  const tick = (t) => lenis.raf(t * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  return () => { gsap.ticker.remove(tick); lenis.destroy(); lenis = null; };
}

export const scrollToTop = () =>
  lenis ? lenis.scrollTo(0, { immediate: true }) : window.scrollTo({ top: 0 });

export const refreshScroll = () => ScrollTrigger.refresh();
