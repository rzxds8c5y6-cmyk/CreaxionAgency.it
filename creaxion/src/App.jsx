import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { parsePath, pathFor } from "./routes.js";
import { getLang, setLang, tr } from "./i18n.js";
import { refreshScroll, scrollToTop } from "./lib/smooth.js";
import { applySeo } from "./seo.js";
import { getAnalyticsConsent, notePage, setAnalyticsConsent, trackPageView, trackEvent } from "./lib/analytics.js";
import { AgenziaPage } from "./pages/Agenzia.jsx";
import { ServiziPage } from "./pages/Servizi.jsx";
import { EventiPage } from "./pages/Eventi.jsx";
import { ProgettiPage } from "./pages/Progetti.jsx";
import { ContattiPage } from "./pages/Contatti.jsx";
import { Icon, LangNotice } from "./components/ui.jsx";
import { NotFoundPage } from "./pages/NotFound.jsx";
import { HomePage } from "./pages/Home.jsx";
import { ExhibitionPage } from "./pages/Exhibition.jsx";
import { CommercialPage } from "./pages/Commercial.jsx";
import { COMMERCIAL } from "./commercial.js";
import { FAIRS } from "./fairs.js";
import { FairPage } from "./pages/Fair.jsx";
import { MARKETS } from "./markets.js";
import { MarketPage } from "./pages/Market.jsx";
import { ARTICLES } from "./magazine.js";
import { MagazinePage, ArticlePage } from "./pages/Magazine.jsx";
import { ChecklistPage } from "./pages/Checklist.jsx";
import { PreventivoPage } from "./pages/Preventivo.jsx";
import { Header } from "./components/Header.jsx";
import { CookieBanner, Footer } from "./components/Footer.jsx";
import { whatsappUrl } from "./social.js";

const LazyPrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy.jsx").then(({ PrivacyPolicy }) => ({ default: PrivacyPolicy })));

// ─── ROOT ─────────────────────────────────────────────────────────────────────────

function initialLocation() {
  return parsePath(window.location.pathname);
}

export default function App({ initialLoc, privacyComponent: PrivacyPolicy = LazyPrivacyPolicy } = {}) {
  const [loc, setLoc] = useState(() => initialLoc ?? initialLocation());
  const [showCookieBanner, setShowCookieBanner] = useState(false);
  // il pulsante WhatsApp fisso compare dopo l'hero, per non duplicare quello in pagina
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolledPastHero(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    setShowCookieBanner(!["granted", "denied"].includes(getAnalyticsConsent()));
  }, []);
  const { lang, page } = loc;
  setLang(lang); // prima del render dei figli: tutti i testi usano questa lingua
  const locRef = useRef(loc);
  locRef.current = loc;

  const navigate = useCallback((key, hash) => {
    window.history.pushState({}, "", pathFor(key, getLang()) + (hash ? `#${hash}` : ""));
    setLoc({ lang: getLang(), page: key });
    if (!hash) scrollToTop();
  }, []);

  const switchLang = useCallback((l) => {
    const p = locRef.current.page === "notfound" ? "home" : locRef.current.page;
    window.history.pushState({}, "", pathFor(p, l));
    setLoc({ lang: l, page: p });
  }, []);

  const showPrivacy = useCallback(() => { navigate("privacy"); }, [navigate]);

  useEffect(() => {
    window._showPrivacy = showPrivacy; // usato dal link nel modulo contatti
    return () => { delete window._showPrivacy; };
  }, [showPrivacy]);

  const handleAnalyticsConsent = useCallback((granted) => {
    setAnalyticsConsent(granted);
    setShowCookieBanner(false);
    if (granted) trackPageView();
  }, []);
  const openCookiePreferences = useCallback(() => setShowCookieBanner(true), []);

  // Track only the contact channel, never the address, number or message.
  useEffect(() => {
    const onContactClick = (event) => {
      const link = event.target?.closest?.("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") || "";
      if (href.startsWith("mailto:")) trackEvent("click_email");
      else if (href.startsWith("tel:")) trackEvent("click_phone");
      else if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(href)) trackEvent("click_whatsapp");
    };
    document.addEventListener("click", onContactClick, true);
    return () => document.removeEventListener("click", onContactClick, true);
  }, []);

  // tasto indietro/avanti del browser
  useEffect(() => {
    const onPop = () => setLoc(parsePath(window.location.pathname));
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  // titolo, descrizione, lingua e canonical della pagina
  useEffect(() => {
    applySeo(page, lang);
    document.documentElement.lang = lang;
    notePage();
    trackPageView();
  }, [page, lang]);

  // dopo un cambio pagina il focus passa al contenuto (utile a tastiera e screen reader)
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return; }
    document.getElementById("main-content")?.focus({ preventScroll: true });
  }, [page, lang]);

  useEffect(() => { refreshScroll(); }, [page]);

  // link con ancora (es. /marketing-digitale#adv): porta alla sezione dopo il render
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id || id === "main-content") return;
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: "start" }));
    return () => cancelAnimationFrame(frame);
  }, [page, lang]);

  const renderPage = () => {
    const props = { setPage: navigate };
    if (Object.hasOwn(ARTICLES,page)) return <ArticlePage key={page} article={page} {...props}/>;
    if (page === "magazine") return <MagazinePage {...props}/>;
    if (page === "checklist") return <ChecklistPage />;
    if (page === "preventivo") return <PreventivoPage {...props} />;
    if (Object.hasOwn(MARKETS,page)) return <MarketPage key={page} market={page} {...props}/>;
    if (FAIRS[page]) return <FairPage key={page} fairKey={page} {...props} />;
    if (COMMERCIAL[page]) return <CommercialPage key={page} service={page} {...props} />;
    switch (page) {
      case "agenzia":  return <AgenziaPage  {...props} />;
      case "servizi":  return <ServiziPage  {...props} />;
      case "eventi":   return <EventiPage   {...props} />;
      case "stand":    return <ExhibitionPage {...props} />;
      case "progetti": return <ProgettiPage {...props} />;
      case "contatti": return <ContattiPage />;
      case "privacy":
        return (
          <><LangNotice>{tr(
              "Questa pagina è disponibile solo in italiano, lingua del documento legalmente vincolante."
            )}</LangNotice><Suspense fallback={null}><PrivacyPolicy /></Suspense></>
        );
      case "notfound": return <NotFoundPage {...props} />;
      default:         return <HomePage    {...props} />;
    }
  };

  return (
    <div key={lang} className="min-h-screen bg-black text-white">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-aqua focus:px-4 focus:py-2 focus:font-semibold focus:text-black">{tr("Vai al contenuto")}</a>
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-40 left-1/3 h-80 w-80 animate-[glowPulse_4s_ease-in-out_infinite] rounded-full bg-aqua/10 blur-3xl" />
        <div className="absolute top-96 right-0 h-96 w-96 animate-[glowPulse_4s_ease-in-out_infinite_1.5s] rounded-full bg-violet/8 blur-3xl" />
        <div className="absolute bottom-1/3 left-0 h-64 w-64 animate-[glowPulse_4s_ease-in-out_infinite_3s] rounded-full bg-aqua/6 blur-3xl" />
      </div>
      <Header page={page} setPage={navigate} onSwitchLang={switchLang} />
      <main className="relative outline-none" id="main-content" tabIndex={-1}>{renderPage()}</main>
      <Footer page={page} setPage={navigate} onSwitchLang={switchLang} onOpenCookies={openCookiePreferences} />
      {/* pulsante WhatsApp fisso su mobile, non nelle pagine con un modulo (coprirebbe i pulsanti) */}
      {!showCookieBanner && scrolledPastHero && !["preventivo", "checklist", "contatti"].includes(page) && (
        <a href={whatsappUrl(lang)} target="_blank" rel="noopener noreferrer" aria-label={tr("Scrivici su WhatsApp")}
          className="fixed right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-aqua text-black shadow-lg shadow-black/40 hover:shadow-[0_0_32px_rgba(0,255,246,0.45)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua md:hidden"
          style={{ bottom: "max(1rem, env(safe-area-inset-bottom))" }}>
          <Icon name="whatsapp" size={26} />
        </a>
      )}
      {showCookieBanner && (
        <CookieBanner onChoose={handleAnalyticsConsent} onShowPrivacy={showPrivacy} />
      )}
    </div>
  );
}
