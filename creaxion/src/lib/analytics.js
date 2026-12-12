export const GA_ID = "G-JQKV63MK1Y";
const CONSENT_KEY = "creaxion_analytics_consent_v1";
const DISABLE_KEY = "ga-disable-" + GA_ID;
const HOST = "creaxionagency.it";
const DENIED = { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" };
const GRANTED = { ...DENIED, analytics_storage: "granted" };
const EVENTS = new Set(["generate_lead", "click_email", "click_phone", "click_whatsapp", "click_book_call", "download_checklist", "quote_step"]);
// Parametri ammessi negli eventi: solo percorsi del sito e codici, mai dati personali.
const PARAMS = new Set(["lead_source", "form", "step_number", "step_name"]);
let initialized = false;
let lastPage = "";
let sessionChoice = null;

export function getAnalyticsConsent() {
  if (sessionChoice !== null) return sessionChoice;
  try { return window.localStorage.getItem(CONSENT_KEY); }
  catch { return null; }
}

function eligible() {
  return typeof window !== "undefined" && window.location.hostname === HOST && getAnalyticsConsent() === "granted";
}

export function initAnalytics() {
  if (!eligible()) return false;
  window[DISABLE_KEY] = false;
  if (initialized) return true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag("consent", "default", DENIED);
  window.gtag("consent", "update", GRANTED);
  window.gtag("js", new Date());
  window.gtag("config", GA_ID, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_expires: 15552000,
    cookie_update: false
  });
  const script = document.createElement("script");
  script.id = "creaxion-google-analytics";
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
  script.onerror = () => { script.remove(); initialized = false; lastPage = ""; };
  document.head.appendChild(script);
  initialized = true;
  return true;
}

export function setAnalyticsConsent(granted) {
  if (typeof window === "undefined") return;
  sessionChoice = granted ? "granted" : "denied";
  let saved = false;
  try { window.localStorage.setItem(CONSENT_KEY, sessionChoice); saved = true; }
  catch { /* choice remains valid in memory for this page */ }
  if (granted) {
    if (initialized && eligible()) {
      window[DISABLE_KEY] = false;
      window.gtag("consent", "update", GRANTED);
    } else initAnalytics();
    return;
  }
  window[DISABLE_KEY] = true;
  lastPage = "";
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0].trim();
    if (name === "_ga" || name.startsWith("_ga_")) {
      document.cookie = name + "=; Max-Age=0; path=/";
      document.cookie = name + "=; Max-Age=0; path=/; domain=." + HOST;
    }
  }
  // Reload only after a persisted withdrawal to unload the third-party tag.
  if (initialized && saved) window.location.reload();
  else if (initialized && window.gtag) window.gtag("consent", "update", DENIED);
}

function pageLocation() {
  return window.location.origin + window.location.pathname;
}

function safeReferrer() {
  try { return document.referrer ? new URL(document.referrer).origin : ""; }
  catch { return ""; }
}

export function trackPageView() {
  if (!initAnalytics()) return;
  const location = pageLocation();
  if (location === lastPage) return;
  const referrer = lastPage || safeReferrer();
  lastPage = location;
  window.gtag("event", "page_view", {
    send_to: GA_ID,
    page_location: location,
    page_title: document.title,
    page_referrer: referrer
  });
}

export function trackEvent(eventName, params = {}) {
  if (!EVENTS.has(eventName) || !eligible() || !initialized || window[DISABLE_KEY]) return;
  const extra = Object.fromEntries(Object.entries(params).filter(([k, v]) => PARAMS.has(k) && (typeof v === "string" || typeof v === "number")));
  window.gtag("event", eventName, { send_to: GA_ID, page_location: pageLocation(), ...extra });
}

// Pagina interna da cui si è arrivati alla pagina attuale (solo in memoria, nessun cookie).
// Serve a sapere da dove parte una richiesta: home, landing, articolo…
let currentPath = "";
function sameSiteReferrerPath() {
  try {
    const ref = document.referrer ? new URL(document.referrer) : null;
    return ref && ref.origin === window.location.origin && ref.pathname !== window.location.pathname ? ref.pathname : "";
  } catch { return ""; }
}
let previousPath = "";
export function notePage() {
  if (typeof window === "undefined") return;
  const path = window.location.pathname;
  if (path === currentPath) return;
  // primo caricamento: se si arriva da un'altra pagina del sito (link che ricarica la pagina), usa il referrer
  previousPath = currentPath || sameSiteReferrerPath();
  currentPath = path;
}
export function leadSource() {
  return previousPath || "(ingresso diretto)";
}
