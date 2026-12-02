

export const GA_ID = "G-JQKV63MK1Y";

const CONSENT_KEY = "creaxion_analytics_consent_v1";
const DISABLE_KEY = `ga-disable-${GA_ID}`;

let initialized = false;

export function getAnalyticsConsent() {
  try {
    return localStorage.getItem(CONSENT_KEY);
  } catch {
    return null;
  }
}

export function initAnalytics() {
  if (typeof window === "undefined") return false;

  if (window.location.hostname !== "creaxionagency.it") {
    return false;
  }

  if (getAnalyticsConsent() !== "granted") {
    return false;
  }

  window[DISABLE_KEY] = false;

  if (initialized) return true;

  window.dataLayer = window.dataLayer || [];

  window.gtag = function () {
    window.dataLayer.push(arguments);
  };

  window.gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied"
  });

  window.gtag("consent", "update", {
    analytics_storage: "granted"
  });

  window.gtag("js", new Date());

  window.gtag("config", GA_ID, {
    send_page_view: true,
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  });

  const script = document.createElement("script");

  script.id = "creaxion-google-analytics";
  script.async = true;
  script.src =
    `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;

  document.head.appendChild(script);

  initialized = true;

  return true;
}

export function setAnalyticsConsent(granted) {
  try {
    localStorage.setItem(
      CONSENT_KEY,
      granted ? "granted" : "denied"
    );
  } catch {
    if (granted) return;
  }

  if (granted) {
    window[DISABLE_KEY] = false;

    if (initialized && window.gtag) {
      window.gtag("consent", "update", {
        analytics_storage: "granted"
      });
    } else {
      initAnalytics();
    }
  } else {
    window[DISABLE_KEY] = true;

    if (window.gtag) {
      window.gtag("consent", "update", {
        analytics_storage: "denied",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied"
      });
    }

    document.cookie.split(";").forEach((cookie) => {
      const name = cookie.split("=")[0].trim();

      if (name === "_ga" || name.startsWith("_ga_")) {
        document.cookie =
          `${name}=; Max-Age=0; path=/`;
        document.cookie =
          `${name}=; Max-Age=0; path=/; domain=.creaxionagency.it`;
      }
    });
  }
}

export function trackEvent(eventName) {
  const allowedEvents = [
    "generate_lead",
    "click_email",
    "click_phone",
    "click_whatsapp",
    "request_quote",
    "view_service"
  ];

  if (!allowedEvents.includes(eventName)) return;

  if (getAnalyticsConsent() !== "granted") return;

  if (!initialized || !window.gtag) return;

  if (window[DISABLE_KEY]) return;

  window.gtag("event", eventName, {
    send_to: GA_ID
  });
}
