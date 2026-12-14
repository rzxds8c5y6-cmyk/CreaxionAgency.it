// Liquid glass: vetro che rifrange ciò che sta dietro.
// Ogni elemento con [data-lg] riceve un filtro SVG su misura (mappa di spostamento
// calcolata sulla sua forma). La rifrazione vera funziona solo nei browser Chromium:
// altrove (Safari, Firefox) resta un vetro smerigliato con lo stesso riflesso.
//   data-lg            vetro con bordo che curva la luce (header, pulsanti)
//   data-lg="lens"     lente piena che ingrandisce (la goccia sul titolo)

const SVG_NS = "http://www.w3.org/2000/svg";
let svg = null;
let seq = 0;
const state = new WeakMap();

export function canRefract() {
  if (typeof navigator === "undefined") return false;
  const brands = navigator.userAgentData?.brands;
  return !!brands && brands.some((b) => /Chromium/i.test(b.brand));
}

function host() {
  if (svg) return svg;
  svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("width", "0");
  svg.setAttribute("height", "0");
  svg.style.cssText = "position:absolute;width:0;height:0;overflow:hidden;pointer-events:none";
  document.body.appendChild(svg);
  return svg;
}

// Mappa di spostamento: rosso = x, verde = y, 128 = fermo.
function buildMap(w, h, radius, lens) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  const ctx = c.getContext("2d");
  const img = ctx.createImageData(w, h);
  const d = img.data;
  const r = Math.min(radius, w / 2, h / 2);
  const bezel = lens ? r : Math.min(r, Math.max(10, Math.min(w, h) * 0.42));
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const px = x + 0.5, py = y + 0.5;
      // distanza dal bordo del rettangolo arrotondato e direzione della normale
      const qx = Math.max(Math.abs(px - w / 2) - (w / 2 - r), 0);
      const qy = Math.max(Math.abs(py - h / 2) - (h / 2 - r), 0);
      const ql = Math.hypot(qx, qy);
      const inner = Math.min(Math.max(Math.abs(px - w / 2) - (w / 2 - r), Math.abs(py - h / 2) - (h / 2 - r)), 0);
      const dist = r - (ql + inner); // distanza dal bordo verso l'interno
      let dx = 0, dy = 0;
      if (dist > 0 && dist < bezel) {
        let nx, ny;
        if (ql > 0) { nx = (qx / ql) * Math.sign(px - w / 2); ny = (qy / ql) * Math.sign(py - h / 2); }
        else if (Math.abs(px - w / 2) - w / 2 > Math.abs(py - h / 2) - h / 2) { nx = Math.sign(px - w / 2); ny = 0; }
        else { nx = 0; ny = Math.sign(py - h / 2); }
        const t = 1 - dist / bezel; // 1 sul bordo, 0 verso il centro
        // profilo a "cupola": forte sul bordo, morbido verso il centro
        const m = lens ? Math.sin(t * Math.PI * 0.5) * (1 - t * 0.25) : Math.pow(t, 1.8);
        dx = -nx * m; dy = -ny * m;
      }
      const i = (y * w + x) * 4;
      d[i] = 128 + dx * 127; d[i + 1] = 128 + dy * 127; d[i + 2] = 128; d[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return c.toDataURL();
}

function filterFor(el, w, h, radius, lens) {
  const s = state.get(el);
  const id = s.id;
  let f = host().querySelector(`#${id}`);
  if (!f) {
    f = document.createElementNS(SVG_NS, "filter");
    f.setAttribute("id", id);
    f.setAttribute("color-interpolation-filters", "sRGB");
    f.setAttribute("filterUnits", "userSpaceOnUse");
    host().appendChild(f);
  }
  f.setAttribute("x", "0"); f.setAttribute("y", "0");
  f.setAttribute("width", String(w)); f.setAttribute("height", String(h));
  const scale = lens ? Math.min(w, h) * 0.55 : Math.min(48, Math.min(w, h) * 0.7);
  const map = buildMap(w, h, radius, lens);
  // lente: tre passaggi leggermente diversi per rosso, verde e blu (aberrazione cromatica)
  f.innerHTML = lens
    ? `<feImage href="${map}" x="0" y="0" width="${w}" height="${h}" result="map" preserveAspectRatio="none"/>
       <feDisplacementMap in="SourceGraphic" in2="map" scale="${scale}" xChannelSelector="R" yChannelSelector="G" result="dr"/>
       <feDisplacementMap in="SourceGraphic" in2="map" scale="${scale * 0.93}" xChannelSelector="R" yChannelSelector="G" result="dg"/>
       <feDisplacementMap in="SourceGraphic" in2="map" scale="${scale * 0.86}" xChannelSelector="R" yChannelSelector="G" result="db"/>
       <feColorMatrix in="dr" type="matrix" values="1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0" result="r"/>
       <feColorMatrix in="dg" type="matrix" values="0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0" result="g"/>
       <feColorMatrix in="db" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 1 0" result="b"/>
       <feBlend in="r" in2="g" mode="screen" result="rg"/>
       <feBlend in="rg" in2="b" mode="screen"/>`
    : `<feGaussianBlur in="SourceGraphic" stdDeviation="3" result="soft"/>
       <feImage href="${map}" x="0" y="0" width="${w}" height="${h}" result="map" preserveAspectRatio="none"/>
       <feDisplacementMap in="soft" in2="map" scale="${scale}" xChannelSelector="R" yChannelSelector="G"/>`;
  el.style.backdropFilter = lens ? `url(#${id})` : `url(#${id}) saturate(1.6) brightness(1.08)`;
}

function update(el) {
  const w = Math.round(el.offsetWidth), h = Math.round(el.offsetHeight);
  if (!w || !h) return;
  const s = state.get(el);
  if (s.w === w && s.h === h) return;
  s.w = w; s.h = h;
  const rad = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;
  try { filterFor(el, w, h, Math.min(rad, w / 2, h / 2), el.dataset.lg === "lens"); }
  catch { el.style.backdropFilter = "blur(16px) saturate(170%)"; } // il vetro non deve mai rompere la pagina
}

// Riflesso che segue il mouse (tutti i browser)
function onMove(e) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - r.left}px`);
  el.style.setProperty("--my", `${e.clientY - r.top}px`);
}

let ro = null, mo = null;
function attach(el) {
  if (state.has(el)) return;
  state.set(el, { id: `lg-${++seq}`, w: 0, h: 0 });
  if (el.dataset.lg !== "lens") el.addEventListener("pointermove", onMove, { passive: true });
  if (ro) { ro.observe(el); update(el); }
}

export function initLiquidGlass() {
  if (typeof window === "undefined" || mo) return;
  const refract = canRefract();
  document.documentElement.classList.add(refract ? "lg-refract" : "lg-frost");
  if (refract) ro = new ResizeObserver((entries) => entries.forEach((en) => update(en.target)));
  const scan = () => document.querySelectorAll("[data-lg]").forEach(attach);
  scan();
  let queued = 0;
  mo = new MutationObserver(() => {
    if (queued) return;
    queued = requestAnimationFrame(() => { queued = 0; scan(); });
  });
  mo.observe(document.body, { childList: true, subtree: true });
}
