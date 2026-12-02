import { pathFor } from "../routes.js";
import { getLang, tr } from "../i18n.js";
import { Container, Icon, LangSwitch, Logo, NavLink } from "./ui.jsx";
import { pages } from "../data.js";

// ─── FOOTER ──────────────────────────────────────────────────────────────────────

export function Footer({ page, setPage, onSwitchLang }) {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/10">
      <Container className="grid gap-10 py-14 lg:grid-cols-4">
        <div>
          <Logo size="lg" href={pathFor("home", getLang())} onClick={() => setPage("home")} />
          <p className="mt-4 text-sm leading-6 text-white/50">{tr("Agenzia di comunicazione, branding, eventi e marketing online e offline.")}</p>
          <div className="mt-5 flex gap-3">
            <a href="https://www.instagram.com/creaxion.agency?igsh=MW1iZmZkczk3YXA1cQ%3D%3D&utm_source=qr"
              target="_blank" rel="noopener noreferrer" aria-label="Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/40 hover:border-cyan-400/30 hover:text-cyan-400 transition-colors">
              <Icon name="instagram" size={16} />
            </a>
            <a href="https://www.linkedin.com/in/creaxion-agency-421803371/"
              target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/40 hover:border-cyan-400/30 hover:text-cyan-400 transition-colors">
              <Icon name="linkedin" size={16} />
            </a>
          </div>
        </div>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-white/35">{tr("Link")}</h3>
          <ul className="mt-4 space-y-2.5">
            {pages().map(([key, label]) => (
              <li key={key}><NavLink page={key} onNavigate={setPage} className="text-sm text-white/55 hover:text-white transition-colors">{label}</NavLink></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-white/35">{tr("Servizi")}</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-white/55">
            {["Branding", "Social Media", tr("ADV"), tr("Siti web"), tr("Eventi e congressi"), tr("Stand fieristici"), tr("Stampe")].map((s) => <li key={s}>{s}</li>)}
          </ul>
        </div>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-white/35">{tr("Contatti")}</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><a href="mailto:info@creaxionagency.it" className="text-white/55 hover:text-cyan-400 transition-colors">info@creaxionagency.it</a></li>
            <li><a href="tel:+393317839690" className="text-white/55 hover:text-cyan-400 transition-colors">331 783 9690</a></li>
            <li><a href="tel:+393896205964" className="text-white/55 hover:text-cyan-400 transition-colors">389 620 5964</a></li>
            <li className="text-white/55">{tr("Via Monte di Casa, San Cesareo, Roma")}</li>
          </ul>
        </div>
      </Container>
      <div className="border-t border-white/10 py-5">
        <Container className="flex flex-col gap-2 text-xs text-white/30 sm:flex-row sm:justify-between sm:items-center">
          <span>© {year}{" "}{tr("CreaXion Agency di Schweizer Ennio Federico. Tutti i diritti riservati.")}</span>
          <div className="flex gap-4">
            <NavLink page="privacy" onNavigate={setPage} className="hover:text-cyan-400 transition-colors">{tr("Privacy Policy")}</NavLink>
            <LangSwitch page={page} onSwitch={onSwitchLang} />
            <span>{tr("P.IVA 18247171004")}</span>
          </div>
        </Container>
      </div>
    </footer>
  );
}

// ─── COOKIE BANNER ────────────────────────────────────────────────────────────────

export function CookieBanner({ onAccept, onShowPrivacy }) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6">
      <div className="mx-auto max-w-4xl rounded-2xl border border-white/15 bg-black/90 backdrop-blur-xl p-5 shadow-2xl shadow-black/50">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex-1">
            <p className="text-sm font-semibold mb-1">{tr("🍪 Questo sito usa cookie tecnici")}</p>
            <p className="text-xs leading-relaxed text-white/55">{tr(
              "Utilizziamo cookie tecnici necessari al funzionamento del sito. Non usiamo cookie di profilazione. Continuando accetti l'uso di questi cookie."
            )}{" "}
              <button onClick={onShowPrivacy} className="text-cyan-400 hover:underline">{tr("Leggi la Privacy Policy")}</button>
            </p>
          </div>
          <div className="flex gap-3 shrink-0">
            <button
              onClick={onAccept}
              className="rounded-full bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-black hover:bg-cyan-300 transition-colors"
            >{tr("Accetta")}</button>
          </div>
        </div>
      </div>
    </div>
  );
}
