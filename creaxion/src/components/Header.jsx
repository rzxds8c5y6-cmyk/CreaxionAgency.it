import { useEffect, useState } from "react";
import { pathFor } from "../routes.js";
import { getLang, tr } from "../i18n.js";
import { Button, Container, Icon, LangSwitch, Logo, NavLink } from "./ui.jsx";
import { pages } from "../data.js";

export function Header({ page, setPage, onSwitchLang }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    let current = window.scrollY > 20;
    setScrolled(current);
    const h = () => {
      const next = window.scrollY > 20;
      if (current !== next) { current = next; setScrolled(next); }
    };
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);
  useEffect(() => { setOpen(false); }, [page]);

  return (
    <header className={`sticky top-0 z-50 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 ${scrolled ? "border-b border-white/10 bg-black/85 shadow-2xl shadow-black/50 backdrop-blur-xl" : "border-b border-transparent bg-transparent backdrop-blur-sm"}`}>
      <Container className="flex items-center justify-between py-4">
        <Logo size="md" href={pathFor("home", getLang())} onClick={() => setPage("home")} />
        <nav className="hidden items-center gap-4 text-[13px] font-medium lg:flex xl:gap-7 xl:text-sm" aria-label={tr("Navigazione principale")}>
          {pages().map(([key, label]) => (
            <NavLink key={key} page={key} onNavigate={setPage} aria-current={page === key ? "page" : undefined}
              className={`relative rounded py-1 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-aqua ${page === key ? "text-aqua" : "text-white/65 hover:text-white"}`}>
              {label}
              {page === key && <span className="absolute -bottom-1 left-0 right-0 h-px rounded-full bg-aqua" />}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <LangSwitch page={page} onSwitch={onSwitchLang} className="hidden sm:flex" />
          <Button variant="secondary" onClick={() => setPage("contatti")} className="hidden sm:inline-flex lg:hidden xl:inline-flex">{tr("Prenota una call")}</Button>
          <button onClick={() => setOpen(!open)} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 transition hover:border-white/25 lg:hidden" aria-label={open ? tr("Chiudi menu") : tr("Apri menu")} aria-expanded={open}>
            <Icon name={open ? "close" : "menu"} size={18} />
          </button>
        </div>
      </Container>
      {open && (
        <div className="border-t border-white/10 bg-black/95 backdrop-blur-xl lg:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {pages().map(([key, label]) => (
              <NavLink key={key} page={key} onNavigate={setPage} aria-current={page === key ? "page" : undefined}
                className={`rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors ${page === key ? "bg-aqua/10 text-aqua" : "text-white/70 hover:bg-white/5 hover:text-white"}`}>
                {label}
              </NavLink>
            ))}
            <div className="mt-3 space-y-3 border-t border-white/10 pt-3">
              <LangSwitch page={page} onSwitch={onSwitchLang} className="flex px-2" />
              <Button onClick={() => setPage("contatti")} className="w-full justify-center">{tr("Prenota una call gratuita")}</Button>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
