import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
export { gsap, ScrollTrigger };

export const reduceMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const lightMotion = () => reduceMotion() || (typeof window !== "undefined" && window.matchMedia("(pointer: coarse), (hover: none), (max-width: 767px)").matches);

let lenis = null;
let refreshFrame = 0;

// Scroll fluido (Lenis) sincronizzato con GSAP ScrollTrigger
export function startSmoothScroll() {
  if (lightMotion()) return () => {};
  lenis = new Lenis({ lerp: 0.1 });
  lenis.on("scroll", ScrollTrigger.update);
  const tick = (t) => lenis.raf(t * 1000);
  gsap.ticker.add(tick);
  return () => { gsap.ticker.remove(tick); lenis.destroy(); lenis = null; };
}

export const scrollToTop = () =>
  lenis ? lenis.scrollTo(0, { immediate: true }) : window.scrollTo({ top: 0 });

export const refreshScroll = () => {
  cancelAnimationFrame(refreshFrame);
  refreshFrame = requestAnimationFrame(() => { refreshFrame = 0; ScrollTrigger.refresh(); });
};
