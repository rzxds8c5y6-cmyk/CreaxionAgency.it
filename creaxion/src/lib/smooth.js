import { useSyncExternalStore } from "react";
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

let refreshFrame = 0;

// Keep native wheel, trackpad and touch scrolling. GSAP observes native scroll.
export const scrollToTop = () => window.scrollTo({ top: 0, behavior: "instant" });

export const refreshScroll = () => {
  cancelAnimationFrame(refreshFrame);
  refreshFrame = requestAnimationFrame(() => { refreshFrame = 0; ScrollTrigger.refresh(); });
};
