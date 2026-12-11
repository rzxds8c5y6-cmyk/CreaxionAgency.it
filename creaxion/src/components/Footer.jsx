import { pathFor } from "../routes.js";
import { getLang, tr } from "../i18n.js";
import { Container, Icon, LangSwitch, Logo, NavLink } from "./ui.jsx";
import { pages } from "../data.js";
import { MAGAZINE } from "../magazine.js";
import { INSTAGRAM_URL, LINKEDIN_URL, whatsappUrl } from "../social.js";

// ─── FOOTER ──────────────────────────────────────────────────────────────────────

const COOKIE_COPY = {
  it: { title: "Preferenze cookie", text: "Usiamo strumenti necessari al funzionamento del sito. Solo con il tuo consenso utilizziamo Google Analytics per misurare visite e interazioni. Puoi rifiutare o modificare la scelta in qualsiasi momento.", reject: "Rifiuta statistiche", accept: "Accetta statistiche", settings: "Preferenze cookie" },
  en: { title: "Cookie preferences", text: "We use tools necessary for the website to work. Only with your consent do we use Google Analytics to measure visits and interactions. You can decline or change your choice at any time.", reject: "Decline analytics", accept: "Accept analytics", settings: "Cookie preferences" },
  de: { title: "Cookie-Einstellungen", text: "Wir verwenden technisch notwendige Funktionen. Nur mit Ihrer Einwilligung nutzen wir Google Analytics zur Messung von Besuchen und Interaktionen. Sie können ablehnen oder Ihre Auswahl jederzeit ändern.", reject: "Statistik ablehnen", accept: "Statistik akzeptieren", settings: "Cookie-Einstellungen" },
  fr: { title: "Préférences de cookies", text: "Nous utilisons les outils nécessaires au fonctionnement du site. Uniquement avec votre consentement, nous utilisons Google Analytics pour mesurer les visites et interactions. Vous pouvez refuser ou modifier votre choix à tout moment.", reject: "Refuser les statistiques", accept: "Accepter les statistiques", settings: "Préférences de cookies" }
};
const cookieCopy = () => COOKIE_COPY[getLang()] || COOKIE_COPY.it;

export function Footer({ page, setPage, onSwitchLang, onOpenCookies }) {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/10">
      <Container className="grid gap-10 py-14 lg:grid-cols-4">
        <div>
          <Logo size="lg" href={pathFor("home", getLang())} onClick={() => setPage("home")} />
          <p className="mt-4 text-sm leading-6 text-white/50">{tr("Agenzia di comunicazione, branding, eventi e marketing online e offline.")}</p>
          <div className="mt-5 flex gap-3">
            <a href={INSTAGRAM_URL}
              target="_blank" rel="noopener noreferrer" aria-label="Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/40 hover:border-cyan-400/30 hover:text-cyan-400 transition-colors">
              <Icon name="instagram" size={16} />
            </a>
            <a href={LINKEDIN_URL}
              target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/40 hover:border-cyan-400/30 hover:text-cyan-400 transition-colors">
              <Icon name="linkedin" size={16} />
            </a>
          </div>
        </div>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-white/35">{tr("Link")}</h3>
          <ul className="mt-4 space-y-2.5">
            {[...pages(),["magazine",MAGAZINE[getLang()].label],["partnerships",tr("Collaborazioni tra agenzie")]].map(([key, label]) => (
              <li key={key}><NavLink page={key} onNavigate={setPage} className="text-sm text-white/55 hover:text-white transition-colors">{label}</NavLink></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-white/35">{tr("Servizi")}</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-white/55">
            {[["Branding","branding"], ["Social Media","digital","social"], [tr("ADV"),"digital","adv"], [tr("Siti web"),"digital","siti-web"], [tr("Eventi e congressi"),"eventi"], [tr("Stand fieristici"),"stand"], [tr("Stampe"),"print"]].map(([s,key,hash]) => <li key={s}><NavLink page={key} hash={hash} onNavigate={setPage} className="hover:text-cyan-400 transition-colors">{s}</NavLink></li>)}
          </ul>
        </div>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-white/35">{tr("Contatti")}</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><a href="mailto:info@creaxionagency.it" className="text-white/55 hover:text-cyan-400 transition-colors">info@creaxionagency.it</a></li>
            <li><a href="tel:+393317839690" className="text-white/55 hover:text-cyan-400 transition-colors">331 783 9690</a></li>
            <li><a href="tel:+393896205964" className="text-white/55 hover:text-cyan-400 transition-colors">389 620 5964</a></li>
            <li><a href={whatsappUrl(getLang())} target="_blank" rel="noopener noreferrer" className="text-white/55 hover:text-cyan-400 transition-colors">{tr("Scrivici su WhatsApp")}</a></li>
            <li className="text-white/55">{tr("Via Monte di Casa, San Cesareo, Roma")}</li>
          </ul>
        </div>
      </Container>
      <div className="border-t border-white/10 py-5">
        <Container className="flex flex-col gap-2 text-xs text-white/30 sm:flex-row sm:justify-between sm:items-center">
          <span>© {year}{" "}{tr("CreaXion Agency di Schweizer Ennio Federico. Tutti i diritti riservati.")}</span>
          <div className="flex flex-wrap gap-4">
            <NavLink page="privacy" onNavigate={setPage} className="hover:text-cyan-400 transition-colors">{tr("Privacy Policy")}</NavLink>
            <button type="button" onClick={onOpenCookies} className="hover:text-cyan-400 transition-colors">{cookieCopy().settings}</button>
            <LangSwitch page={page} onSwitch={onSwitchLang} />
            <span>{tr("P.IVA 18247171004")}</span>
          </div>
        </Container>
      </div>
    </footer>
  );
}

// ─── COOKIE BANNER ────────────────────────────────────────────────────────────────

export function CookieBanner({ onChoose, onShowPrivacy }) {
  const copy = cookieCopy();
  const buttonClass = "rounded-full border border-cyan-400/70 px-5 py-2.5 text-sm font-semibold text-cyan-300 hover:bg-cyan-400/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300 transition-colors";
  return (
    <section aria-label={copy.title} className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6">
      <div className="mx-auto max-w-4xl rounded-2xl border border-white/15 bg-black/95 backdrop-blur-xl p-5 shadow-2xl shadow-black/50">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex-1">
            <h2 className="text-sm font-semibold mb-1">{copy.title}</h2>
            <p className="text-sm leading-relaxed text-white/70">{copy.text}{" "}
              <button type="button" onClick={onShowPrivacy} className="text-cyan-400 underline">{tr("Leggi la Privacy Policy")}</button>
            </p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <button type="button" onClick={() => onChoose(false)} className={buttonClass}>{copy.reject}</button>
            <button type="button" onClick={() => onChoose(true)} className={buttonClass}>{copy.accept}</button>
          </div>
        </div>
      </div>
    </section>
  );
}
