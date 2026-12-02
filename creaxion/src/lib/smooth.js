import { useSyncExternalStore } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
export { gsap, ScrollTrigger };

export const reduceMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function subscribeMotion(callback) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (query.addEventListener) { query.addEventListener("change", callback); return () => query.removeEventListener("change", callback); }
  query.addListener(callback); return () => query.removeListener(callback);
}
export function useReducedMotion() {
  return useSyncExternalStore(subscribeMotion, reduceMotion, () => false);
}

let lenis = null;
let refreshFrame = 0;

// Scroll fluido (Lenis) sincronizzato con GSAP ScrollTrigger
export function startSmoothScroll() {
  if (reduceMotion() || window.matchMedia('(pointer: coarse) and (hover: none)').matches) return () => {};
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
