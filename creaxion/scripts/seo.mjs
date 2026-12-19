// Dopo "vite build": crea una pagina HTML per ogni indirizzo e lingua con i meta giusti
// (così Google e le anteprime social li leggono anche senza eseguire JavaScript),
// più sitemap.xml, robots.txt e 404.html.
import fs from "fs";
import path from "path";
import { createHash } from "crypto";
import { SITE as DEFAULT_SITE, LANGS, PAGES, pathFor } from "../src/routes.js";
import { seoFor, OG_LOCALE } from "../src/seo.js";
import { SEO_TITLE_LIMIT } from "../src/seo-titles.js";
import { SEO_DESCRIPTION_MIN, SEO_DESCRIPTION_MAX } from "../src/seo-descriptions.js";
import { EXHIBITION } from "../src/exhibition.js";
import { COMMERCIAL, COMMERCIAL_KEYS } from "../src/commercial.js";
import { FAIRS, FAIR_KEYS } from "../src/fairs.js";
import { MARKETS, MARKET_KEYS } from "../src/markets.js";
import { ARTICLES, ARTICLE_KEYS, articleDate } from "../src/magazine.js";
import { INSTAGRAM_URL, LINKEDIN_URL } from "../src/social.js";
import { homeFaqLd } from "../src/home.js";
import { eventsFaqLd } from "../src/events.js";
import { renderPage } from "../.prerender/entry-server.js";

const SITE = (process.env.SITE_URL || DEFAULT_SITE).replace(/\/$/, "");
const dist = path.resolve("dist");
const tpl = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const OG = { it: "/og-image.png", en: "/og-image-en.png", de: "/og-image-de.png", fr: "/og-image-fr.png" };

const ld = (lang) => JSON.stringify({
  "@context": "https://schema.org", "@type": "ProfessionalService",
  name: "CreaXion Agency", url: SITE + pathFor("home", lang), logo: SITE + "/icon-512.png", image: SITE + OG[lang],
  description: seoFor("home", lang).description,
  email: "info@creaxionagency.it", telephone: "+39 331 783 9690", vatID: "IT18247171004",
  address: { "@type": "PostalAddress", addressLocality: "San Cesareo", addressRegion: "RM", addressCountry: "IT" },
  sameAs: [INSTAGRAM_URL, LINKEDIN_URL],
  areaServed: [{ "@type": "Country", name: "Italy" }, { "@type": "Country", name: "Germany" }, { "@type": "Country", name: "Austria" }, { "@type": "Country", name: "Switzerland" }],
  knowsLanguage: ["it", "en", "de"],
  slogan: "Think. Create. Convert.",
  founder: [{ "@type": "Person", name: "Ennio Schweizer" }, { "@type": "Person", name: "Paola Grimaldi" }],
});

function block(page, lang) {
  const { title, description } = seoFor(page, lang);
  const url = SITE + pathFor(page === "notfound" ? "home" : page, lang);
  const head = [`<title>${esc(title)}</title>`, `<meta name="description" content="${esc(description)}" />`];
  if (page === "notfound") head.push(`<meta name="robots" content="noindex" />`);
  else {
    head.push(`<link rel="canonical" href="${url}" />`);
    for (const l of [...LANGS, "x-default"]) head.push(`<link rel="alternate" hreflang="${l}" href="${SITE + pathFor(page, l === "x-default" ? "it" : l)}" />`);
  }
  head.push(
    `<meta property="og:type" content="website" />`, `<meta property="og:site_name" content="CreaXion Agency" />`,
    `<meta property="og:title" content="${esc(title)}" />`, `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${url}" />`, `<meta property="og:image" content="${SITE + OG[lang]}" />`,
    `<meta property="og:locale" content="${OG_LOCALE[lang]}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`, `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`, `<meta name="twitter:image" content="${SITE + OG[lang]}" />`,
  );
  if (Object.hasOwn(ARTICLES,page)) head.push(`<script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org","@type":"Article",headline:ARTICLES[page][lang].title,description,url,mainEntityOfPage:url,datePublished:articleDate(page),inLanguage:lang,author:{"@type":"Organization",name:"CreaXion Agency",url:SITE},publisher:{"@type":"Organization",name:"CreaXion Agency",url:SITE}})}</script>`);
  if (page === "home") head.push(`<script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org","@type":"WebSite",name:"CreaXion Agency",url,inLanguage:lang,publisher:{"@type":"Organization",name:"CreaXion Agency",url:SITE}})}</script>`);
  else if (page !== "notfound") head.push(`<script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"CreaXion Agency",item:SITE + pathFor("home", lang)},{"@type":"ListItem",position:2,name:title.replace(/ \| CreaXion$/, ""),item:url}]})}</script>`);
  if (page === "home") head.push(`<script type="application/ld+json">${ld(lang)}</script>`);
  if (page === "home") head.push(`<script type="application/ld+json">${JSON.stringify(homeFaqLd(lang))}</script>`);
  if (page === "eventi") head.push(`<script type="application/ld+json">${JSON.stringify(eventsFaqLd(lang))}</script>`);
  if (COMMERCIAL[page]) head.push(`<script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org","@type":"Service",name:COMMERCIAL[page][lang].title,description:COMMERCIAL[page][lang].description,url,provider:{"@type":"Organization",name:"CreaXion Agency",url:SITE}})}</script>`);
  if (Object.hasOwn(MARKETS,page)) head.push(`<script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org","@type":"Service",name:title,description,url,provider:{"@type":"Organization",name:"CreaXion Agency",url:SITE},areaServed:{"@type":"Country",name:page==="market_italy"?"Italy":"Germany"}})}</script>`);
  if (FAIRS[page]) head.push(`<script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org","@type":"Service",name:title,description,url,provider:{"@type":"Organization",name:"CreaXion Agency",url:SITE}})}</script>`);
  if (page === "stand") head.push(`<script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org","@type":"Service",name:EXHIBITION[lang].title,description:EXHIBITION[lang].description,url,provider:{"@type":"Organization",name:"CreaXion Agency",url:SITE},areaServed:["Italy","Europe"]})}</script>`);
  return "<!--seo:start-->\n    " + head.join("\n    ") + "\n    <!--seo:end-->";
}
const render = (page, lang) => {
  const route = pathFor(page, lang);
  const content = renderPage(page, lang);
  if (!content.includes('id="main-content"')) throw new Error(`Missing prerendered content: ${page}/${lang}`);
  if (page !== "notfound" && !/<h1(?:\s|>)/.test(content)) throw new Error(`Missing primary heading: ${page}/${lang}`);
  const markup = page === "notfound" ? `<div id="root">${content}</div>` : `<div id="root" data-prerender-path="${esc(route)}">${content}</div>`;
  if (!tpl.includes('<div id="root"></div>')) throw new Error("Missing HTML root");
  return tpl.replace(/<!--seo:start-->[\s\S]*?<!--seo:end-->/, () => block(page, lang)).replace(/<html lang="[^"]*"/, `<html lang="${lang}"`).replace('<div id="root"></div>', () => markup);
};
const write = (file, html) => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, html); };

let n = 0;
for (const lang of LANGS) for (const page of PAGES) {
  const p = pathFor(page, lang);
  write(p === "/" ? path.join(dist, "index.html") : path.join(dist, p, "index.html"), render(page, lang)); n++;
}
write(path.join(dist, "404.html"), render("notfound", "it"));

// Data di ultima modifica per la sitemap: cambia solo se cambiano i meta o il contenuto principale.
// scripts/lastmod.json va salvato in git insieme alle modifiche ai contenuti.
const lastmodFile = path.resolve("scripts/lastmod.json");
const previous = fs.existsSync(lastmodFile) ? JSON.parse(fs.readFileSync(lastmodFile, "utf8")) : {};
const today = new Date().toISOString().slice(0, 10);
const lastmod = {};
function lastmodFor(route) {
  const html = fs.readFileSync(path.join(dist, route, "index.html"), "utf8");
  const main = html.match(/<main\b[\s\S]*?<\/main>/i)?.[0];
  const head = html.match(/<!--seo:start-->[\s\S]*?<!--seo:end-->/)?.[0];
  if (!main || !head) throw new Error("Missing SEO or main content: " + route);
  const hash = createHash("sha256").update(head + "\n" + main).digest("hex");
  lastmod[route] = previous[route]?.hash === hash ? previous[route] : { hash, date: today };
  return lastmod[route].date;
}

const urls = [];
for (const page of PAGES) for (const lang of LANGS) {
  const alts = [...LANGS, "x-default"].map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE + pathFor(page, l === "x-default" ? "it" : l)}" />`).join("\n");
  urls.push(`  <url>\n    <loc>${SITE + pathFor(page, lang)}</loc>\n    <lastmod>${lastmodFor(pathFor(page, lang))}</lastmod>\n${alts}\n  </url>`);
}
write(path.join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`);
if (!process.env.VERCEL && !process.env.CI) fs.writeFileSync(lastmodFile, JSON.stringify(lastmod, null, 1) + "\n");
write(path.join(dist, "robots.txt"), `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`SEO: ${n} pagine prerenderizzate + 404.html, sitemap.xml, robots.txt (${SITE})`);

// Fail deployment if routes, canonical, alternate links or content are missing.
const seen = new Set();
for (const lang of LANGS) for (const page of PAGES) {
  const route = pathFor(page, lang);
  if (seen.has(route)) throw new Error("Duplicate route " + route);
  seen.add(route);
  const html = fs.readFileSync(path.join(dist, route, "index.html"), "utf8");
  if (!html.includes('<link rel="canonical" href="' + SITE + route + '"')) throw new Error("Canonical mismatch " + route);
  for (const l of [...LANGS,"x-default"]) if (!html.includes('hreflang="' + l + '" href="' + SITE + pathFor(page,l==="x-default"?"it":l) + '"')) throw new Error("Hreflang mismatch " + route);
  if (!html.includes('data-prerender-path="' + route + '"')) throw new Error("Prerender mismatch " + route);
  const {title,description} = seoFor(page,lang);
  if (!description || description.length < SEO_DESCRIPTION_MIN || description.length > SEO_DESCRIPTION_MAX) throw new Error("SEO description length: " + route + " (" + (description?.length ?? 0) + ")");
  if (!title || title.length > SEO_TITLE_LIMIT) throw new Error("SEO title too long: " + route + " (" + title.length + ")");
  for (const match of html.matchAll(/<img\b[^>]*>/gi)) {
    if (!/\salt\s*=\s*(?:"[^"]*"|'[^']*')/i.test(match[0])) throw new Error("Missing image alt attribute: " + route + " " + match[0].slice(0,200));
  }
  if (!html.includes('href="' + pathFor("stand",lang) + '"')) throw new Error("Missing exhibition link " + route);
}
for (const lang of LANGS) {
  const html = fs.readFileSync(path.join(dist, pathFor("servizi",lang), "index.html"), "utf8");
  for (const key of COMMERCIAL_KEYS) if (!html.includes('href="' + pathFor(key,lang) + '"')) throw new Error("Missing service link " + key + "/" + lang);
}
for (const lang of LANGS) {
  const html = fs.readFileSync(path.join(dist, pathFor("stand",lang), "index.html"), "utf8");
  for (const key of FAIR_KEYS) if (!html.includes('href="' + pathFor(key,lang) + '"')) throw new Error("Missing fair link " + key + "/" + lang);
}
for (const lang of LANGS) {
  const html = fs.readFileSync(path.join(dist, pathFor("stand",lang), "index.html"), "utf8");
  for (const key of MARKET_KEYS) if (!html.includes('href="' + pathFor(key,lang) + '"')) throw new Error("Missing market link " + key + "/" + lang);
}
for (const lang of LANGS) {
  const html = fs.readFileSync(path.join(dist, pathFor("magazine",lang), "index.html"), "utf8");
  for (const key of ARTICLE_KEYS) if (!html.includes('href="' + pathFor(key,lang) + '"')) throw new Error("Missing article link " + key + "/" + lang);
}
console.log("SEO checks passed: " + seen.size + " unique routes, canonical, hreflang, content and internal links.");
