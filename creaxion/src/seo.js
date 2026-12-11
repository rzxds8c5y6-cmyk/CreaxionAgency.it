import { SITE, LANGS, pathFor } from "./routes.js";
import { EXHIBITION } from "./exhibition.js";
import { COMMERCIAL } from "./commercial.js";
import { FAIRS, fairSeo } from "./fairs.js";
import { MARKETS } from "./markets.js";
import { MAGAZINE, ARTICLES } from "./magazine.js";
import { CHECKLIST } from "./checklist.js";
import { CONFIG } from "./configurator.js";
import { compactTitle } from "./seo-titles.js";
import { compactDescription } from "./seo-descriptions.js";
// [titolo, descrizione] per pagina e lingua
export const META = {
  it: {
    home: ["CreaXion Agency — Comunicazione, eventi e stand fieristici a Roma", "Agenzia di comunicazione, branding, eventi, congressi e stand fieristici a Roma. Strategia, creatività e performance, online e offline, in più lingue e in più paesi."],
    agenzia: ["Agenzia e metodo", "Chi siamo e come lavoriamo: un team per branding, comunicazione, eventi e stand fieristici. Think, create, convert: tre fasi, un'unica direzione."],
    servizi: ["Servizi: branding, social, ADV, eventi e stand", "Branding, social media, advertising, siti web, eventi, congressi, stand fieristici, stampe e allestimenti in un'unica direzione creativa."],
    eventi: ["Eventi, congressi e stand fieristici", "Organizziamo eventi aziendali, congressi e stand fieristici in più lingue e in più paesi, con un service a 360 gradi."],
    progetti: ["Progetti e clienti", "Referenze di CreaXion e scenari dimostrativi di branding, sampling, stand fieristici e comunicazione per illustrare i nostri servizi."],
    contatti: ["Contatti", "Parlaci del tuo progetto: compila il form o contattaci direttamente. Rispondiamo entro 24 ore. San Cesareo, Roma."],
    privacy: ["Privacy Policy", "Informativa sul trattamento dei dati personali di CreaXion Agency."],
    notfound: ["Pagina non trovata", "La pagina che cerchi non esiste o è stata spostata."],
  },
  en: {
    home: ["CreaXion Agency — Communication, events and trade show stands in Rome", "Communication, branding, events, conferences and trade show stands from Rome. Strategy, creativity and performance, online and offline, delivered in multiple languages and countries."],
    agenzia: ["Agency and method", "Meet the team behind CreaXion and see how we work: branding, communication, events and trade show stands, guided by one method – think, create, convert."],
    servizi: ["Services: branding, social, advertising, events and stands", "Branding, social media, advertising, websites, events, conferences, trade show stands, print and exhibition builds, all under one creative direction."],
    eventi: ["Events, conferences and trade show stands", "We plan and deliver corporate events, conferences and trade show stands in multiple languages and countries, with a full 360° service."],
    progetti: ["Projects and clients", "CreaXion client references and illustrative branding, sampling and exhibition scenarios showing how we approach communication projects."],
    contatti: ["Contact", "Tell us about your project: use the form or get in touch directly. We reply within 24 hours. San Cesareo, Rome."],
    privacy: ["Privacy Policy", "How CreaXion Agency processes personal data (available in Italian only)."],
    notfound: ["Page not found", "The page you're looking for doesn't exist or has moved."],
  },
  de: {
    home: ["CreaXion Agency — Kommunikation, Events und Messestände in Rom", "Agentur für Kommunikation, Branding, Events, Kongresse und Messestände in Rom. Strategie, Kreativität und Performance, online wie offline, in mehreren Sprachen und Ländern."],
    agenzia: ["Agentur und Methode", "Das Team hinter CreaXion und unsere Arbeitsweise: Branding, Kommunikation, Events und Messestände – geführt von einer Methode: Think, Create, Convert."],
    servizi: ["Leistungen: Branding, Social Media, Werbung, Events und Messestände", "Branding, Social Media, Werbung, Websites, Events, Kongresse, Messestände, Druck und Messebau – alles unter einer kreativen Leitung."],
    eventi: ["Events, Kongresse und Messestände", "Wir planen und realisieren Firmenevents, Kongresse und Messestände in mehreren Sprachen und Ländern – mit Rundum-Service aus einer Hand."],
    progetti: ["Projekte und Kunden", "Kundenreferenzen von CreaXion und illustrative Szenarien für Branding, Sampling, Messebau und Kommunikation."],
    contatti: ["Kontakt", "Erzählen Sie uns von Ihrem Projekt – per Formular oder direkt. Wir antworten innerhalb von 24 Stunden. San Cesareo, Rom."],
    privacy: ["Datenschutzerklärung", "Informationen zur Verarbeitung personenbezogener Daten durch CreaXion Agency (nur auf Italienisch verfügbar)."],
    notfound: ["Seite nicht gefunden", "Die gesuchte Seite existiert nicht oder wurde verschoben."],
  },
  fr: {
    home: ["CreaXion Agency — Communication, événements et stands à Rome", "Agence de communication, branding, événementiel, congrès et stands de salon à Rome. Stratégie, créativité et performance, en ligne et hors ligne, en plusieurs langues et dans plusieurs pays."],
    agenzia: ["Agence et méthode", "L'équipe CreaXion et notre façon de travailler\u00a0: branding, communication, événements et stands, guidés par une seule méthode – think, create, convert."],
    servizi: ["Services\u00a0: branding, réseaux sociaux, publicité, événements et stands", "Branding, réseaux sociaux, publicité, sites web, événements, congrès, stands de salon, impression et aménagements\u00a0: une seule direction créative."],
    eventi: ["Événements, congrès et stands de salon", "Nous concevons et organisons événements d'entreprise, congrès et stands de salon en plusieurs langues et dans plusieurs pays, avec un service à 360°."],
    progetti: ["Projets et clients", "Rebranding, lancements de produits, sampling, stands de salon et génération de leads\u00a0: nos réalisations et quelques-unes des marques qui nous font confiance."],
    contatti: ["Contact", "Parlez-nous de votre projet\u00a0: formulaire ou contact direct. Nous répondons sous 24 heures. San Cesareo, Rome."],
    privacy: ["Politique de confidentialité", "Traitement des données personnelles par CreaXion Agency (disponible uniquement en italien)."],
    notfound: ["Page introuvable", "La page que vous cherchez n'existe pas ou a été déplacée."],
  },
};
export const HOME_TITLE = (lang) => META[lang].home[0];
export function seoFor(page, lang) {
  if (page === "preventivo") { const k=CONFIG[lang]; return {title:compactTitle(page,lang,k.seoTitle),description:compactDescription(page,lang,k.description)}; }
  if (page === "checklist") { const k=CHECKLIST[lang]; return {title:compactTitle(page,lang,k.seoTitle),description:compactDescription(page,lang,k.description)}; }
  if (page === "magazine" || Object.hasOwn(ARTICLES,page)) { const a=page==="magazine"?MAGAZINE[lang]:ARTICLES[page][lang]; return {title:compactTitle(page,lang,a.title),description:compactDescription(page,lang,a.description)}; }
  if (Object.hasOwn(MARKETS,page)) { const m=MARKETS[page][lang]; return {title:compactTitle(page,lang,m.title),description:compactDescription(page,lang,m.description)}; }
  if (FAIRS[page]) { const s = fairSeo(page,lang); return { title:compactTitle(page,lang,s.title), description:compactDescription(page,lang,s.description) }; }
  const [t, d] = page === "stand" ? [EXHIBITION[lang].title, EXHIBITION[lang].description] : COMMERCIAL[page] ? [COMMERCIAL[page][lang].title, COMMERCIAL[page][lang].description] : (META[lang][page] ?? META[lang].notfound);
  return { title: compactTitle(page,lang,t), description: compactDescription(page,lang,d) };
}
export const OG_LOCALE = { it: "it_IT", en: "en_GB", de: "de_DE", fr: "fr_FR" };
// Aggiorna i meta della pagina durante la navigazione (la prima visita li riceve già giusti dall'HTML)
export function applySeo(page, lang) {
  if (typeof document === "undefined") return;
  const { title, description } = seoFor(page, lang);
  const url = SITE + pathFor(page === "notfound" ? "home" : page, lang);
  document.title = title;
  const set = (sel, attr, val) => { const el = document.querySelector(sel); if (el) el.setAttribute(attr, val); };
  set('meta[name="description"]', "content", description);
  const canonical = document.querySelector('link[rel="canonical"]');
  if (page === "notfound") canonical?.remove();
  else if (canonical) canonical.href = url;
  else { const link = document.createElement("link"); link.rel = "canonical"; link.href = url; document.head.appendChild(link); }
  let robots = document.querySelector('meta[name="robots"]');
  if (page === "notfound") { if (!robots) { robots = document.createElement("meta"); robots.name = "robots"; document.head.appendChild(robots); } robots.content = "noindex"; }
  else robots?.remove();
  set('meta[property="og:title"]', "content", title);
  set('meta[property="og:description"]', "content", description);
  set('meta[property="og:url"]', "content", url);
  set('meta[property="og:locale"]', "content", OG_LOCALE[lang]);
  const socialImage = SITE + (lang === "it" ? "/og-image.png" : `/og-image-${lang}.png`);
  set('meta[property="og:image"]', "content", socialImage);
  set('meta[name="twitter:image"]', "content", socialImage);
  set('meta[name="twitter:title"]', "content", title);
  set('meta[name="twitter:description"]', "content", description);
  document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((n) => n.remove());
  if (page !== "notfound") {
    for (const l of [...LANGS, "x-default"]) {
      const a = document.createElement("link");
      a.rel = "alternate"; a.hreflang = l; a.href = SITE + pathFor(page, l === "x-default" ? "it" : l);
      document.head.appendChild(a);
    }
  }
}
