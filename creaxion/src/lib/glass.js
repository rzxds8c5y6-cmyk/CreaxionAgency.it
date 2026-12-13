// Riflesso del vetro: un solo ascoltatore per tutta la pagina.
let ready = false;
export function initGlass() {
  if (ready || typeof window === "undefined") return;
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  ready = true;
  document.addEventListener("pointermove", (e) => {
    const el = e.target.closest?.(".glass");
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  }, { passive: true });
}
