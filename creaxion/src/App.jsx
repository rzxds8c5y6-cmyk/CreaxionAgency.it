import { Suspense, lazy, useCallback, useEffect, useRef, useState } from "react";
import { parsePath, pathFor } from "./routes.js";
import { getLang, setLang, tr } from "./i18n.js";
import { refreshScroll, scrollToTop, startSmoothScroll } from "./lib/smooth.js";
import { applySeo } from "./seo.js";
import { AgenziaPage } from "./pages/Agenzia.jsx";
import { ServiziPage } from "./pages/Servizi.jsx";
import { EventiPage } from "./pages/Eventi.jsx";
import { ProgettiPage } from "./pages/Progetti.jsx";
import { ContattiPage } from "./pages/Contatti.jsx";
import { LangNotice } from "./components/ui.jsx";
import { NotFoundPage } from "./pages/NotFound.jsx";
import { HomePage } from "./pages/Home.jsx";
import { Header } from "./components/Header.jsx";
import { CookieBanner, Footer } from "./components/Footer.jsx";

const PrivacyPolicy = lazy(() => import("./Privacy.jsx").then((m) => ({ default: m.PrivacyPolicy })));

// ─── ROOT ─────────────────────────────────────────────────────────────────────────

function initialLocation() {
  return parsePath(window.location.pathname);
}

export default function App() {
  const [loc, setLoc] = useState(initialLocation);
  const [cookieAccepted, setCookieAccepted] = useState(
    () => typeof localStorage !== "undefined" && localStorage.getItem("cookie_accepted") === "1"
  );
  const { lang, page } = loc;
  setLang(lang); // prima del render dei figli: tutti i testi usano questa lingua
  const locRef = useRef(loc);
  locRef.current = loc;

  const navigate = useCallback((key) => {
    window.history.pushState({}, "", pathFor(key, getLang()));
    setLoc({ lang: getLang(), page: key });
    scrollToTop();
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

  const handleAcceptCookie = useCallback(() => {
    localStorage.setItem("cookie_accepted", "1");
    setCookieAccepted(true);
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
  }, [page, lang]);

  // dopo un cambio pagina il focus passa al contenuto (utile a tastiera e screen reader)
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return; }
    document.getElementById("main-content")?.focus({ preventScroll: true });
  }, [page, lang]);

  useEffect(() => startSmoothScroll(), []);
  useEffect(() => { refreshScroll(); }, [page]);

  const renderPage = () => {
    const props = { setPage: navigate };
    switch (page) {
      case "agenzia":  return <AgenziaPage  {...props} />;
      case "servizi":  return <ServiziPage  {...props} />;
      case "eventi":   return <EventiPage   {...props} />;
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
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-cyan-400 focus:px-4 focus:py-2 focus:font-semibold focus:text-black">{tr("Vai al contenuto")}</a>
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-40 left-1/3 h-80 w-80 animate-[glowPulse_4s_ease-in-out_infinite] rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute top-96 right-0 h-96 w-96 animate-[glowPulse_4s_ease-in-out_infinite_1.5s] rounded-full bg-fuchsia-500/8 blur-3xl" />
        <div className="absolute bottom-1/3 left-0 h-64 w-64 animate-[glowPulse_4s_ease-in-out_infinite_3s] rounded-full bg-cyan-500/6 blur-3xl" />
      </div>
      <Header page={page} setPage={navigate} onSwitchLang={switchLang} />
      <main className="relative outline-none" id="main-content" tabIndex={-1}>{renderPage()}</main>
      <Footer page={page} setPage={navigate} onSwitchLang={switchLang} />
      {!cookieAccepted && (
        <CookieBanner onAccept={handleAcceptCookie} onShowPrivacy={showPrivacy} />
      )}
    </div>
  );
}
