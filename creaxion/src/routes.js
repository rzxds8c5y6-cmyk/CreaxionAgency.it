// Pagine, lingue e indirizzi del sito (usato anche dallo script SEO in fase di build)
export const SITE = "https://creaxionagency.it";
export const LANGS = ["it", "en", "de", "fr"];
import { COMMERCIAL, COMMERCIAL_KEYS } from "./commercial.js";
import { FAIRS, FAIR_KEYS } from "./fairs.js";
import { MARKETS, MARKET_KEYS } from "./markets.js";
import { MAGAZINE, ARTICLES, ARTICLE_KEYS } from "./magazine.js";
import { CHECKLIST } from "./checklist.js";
import { CONFIG } from "./configurator.js";
export const PAGES = ["home", "agenzia", "servizi", "eventi", "progetti", "contatti", "privacy", "stand", ...COMMERCIAL_KEYS, ...FAIR_KEYS, ...MARKET_KEYS, "magazine", ...ARTICLE_KEYS, "checklist", "preventivo"];
export const SLUGS = {
  home:       { it: "", en: "", de: "", fr: "" },
  agenzia:    { it: "agenzia", en: "agency", de: "agentur", fr: "agence" },
  servizi:    { it: "servizi", en: "services", de: "leistungen", fr: "services" },
  eventi:     { it: "eventi", en: "events", de: "events", fr: "evenements" },
  progetti:   { it: "progetti", en: "projects", de: "projekte", fr: "projets" },
  contatti:   { it: "contatti", en: "contact", de: "kontakt", fr: "contact" },
  privacy:    { it: "privacy", en: "privacy", de: "datenschutz", fr: "confidentialite" },
  stand:      {"it":"stand-fieristici","en":"exhibition-stands","de":"messestaende","fr":"stands-exposition"},
  ...Object.fromEntries(COMMERCIAL_KEYS.map(key => [key, Object.fromEntries(LANGS.map(lang => [lang, COMMERCIAL[key][lang].slug]))])),
  ...Object.fromEntries(FAIR_KEYS.map(key => [key, Object.fromEntries(LANGS.map(lang => [lang, (lang==="it"?"stand-":lang==="en"?"exhibition-stand-":lang==="de"?"messestand-":"stand-")+FAIRS[key].slug]))])),
  ...Object.fromEntries(MARKET_KEYS.map(key => [key, Object.fromEntries(LANGS.map(lang => [lang, MARKETS[key][lang].slug]))])),
  magazine: Object.fromEntries(LANGS.map(lang => [lang, MAGAZINE[lang].slug])),
  checklist: Object.fromEntries(LANGS.map(lang => [lang, CHECKLIST[lang].slug])),
  preventivo: Object.fromEntries(LANGS.map(lang => [lang, CONFIG[lang].slug])),
  ...Object.fromEntries(ARTICLE_KEYS.map(key => [key, Object.fromEntries(LANGS.map(lang => [lang, ARTICLES[key][lang].slug]))])),
};
export function pathFor(page, lang = "it") {
  const slug = SLUGS[page]?.[lang] ?? "";
  const base = lang === "it" ? "" : `/${lang}`;
  return `${base}${slug ? `/${slug}` : ""}` || "/";
}
export function parsePath(pathname) {
  const parts = pathname.replace(/\/+$/, "").split("/").filter(Boolean);
  let lang = "it";
  if (["en", "de", "fr"].includes(parts[0])) lang = parts.shift();
  if (parts.length === 0) return { lang, page: "home" };
  if (parts.length === 1) for (const p of PAGES) if (SLUGS[p][lang] === parts[0]) return { lang, page: p };
  return { lang, page: "notfound" };
}
