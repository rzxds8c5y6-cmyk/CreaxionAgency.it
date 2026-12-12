import { getLang, tr } from "../i18n.js";
import { LANGS, pathFor } from "../routes.js";

// ─── ICONS ──────────────────────────────────────────────────────────────────────

export function Icon({ name, size = 24 }) {
  const props = {
    width: size, height: size, viewBox: "0 0 24 24",
    fill: "none", stroke: "currentColor",
    strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round",
    "aria-hidden": "true",
  };
  const icons = {
    arrow:     <><path d="M5 12h14"/><path d="m13 5 7 7-7 7"/></>,
    strategy:  <><circle cx="12" cy="12" r="8"/><path d="M12 8v8"/><path d="M8 12h8"/></>,
    creative:  <><path d="m4 20 4-1 10-10-3-3L5 16l-1 4Z"/><path d="m14 6 3 3"/></>,
    growth:    <><path d="M4 19V5"/><path d="M4 19h16"/><path d="m7 15 4-4 3 3 5-7"/></>,
    events:    <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18"/><path d="M8 3v4"/><path d="M16 3v4"/></>,
    menu:      <><path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/></>,
    close:     <><path d="M6 6l12 12"/><path d="M18 6 6 18"/></>,
    mail:      <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></>,
    phone:     <path d="M6.5 4.5c1.2-.8 3.2 1 3.5 2 .2.7-.2 1.4-.8 2l-1 1c1.1 2.2 2.8 3.9 5 5l1-1c.6-.6 1.3-1 2-.8 1 .3 2.8 2.3 2 3.5-.8 1.2-2 2-3.4 1.8-6.7-1-10.4-4.7-11.4-11.4-.2-1.4.6-2.6 1.8-3.4Z"/>,
    whatsapp:  <><path d="M3.5 20.5l1.3-4.1A8.5 8.5 0 1 1 7.8 19.6l-4.3.9Z"/><path d="M9.2 8.4c.4-.4 1-.3 1.2.2l.5 1.2c.1.3 0 .6-.2.8l-.4.4c.6 1.2 1.5 2.1 2.7 2.7l.4-.4c.2-.2.5-.3.8-.2l1.2.5c.5.2.6.8.2 1.2-.5.5-1.2.8-1.9.6-2.4-.6-4.3-2.5-4.9-4.9-.2-.7.1-1.5.4-2.1Z"/></>,
    pin:       <><path d="M12 21s6-5.2 6-11a6 6 0 0 0-12 0c0 5.8 6 11 6 11Z"/><circle cx="12" cy="10" r="2"/></>,
    check:     <path d="M20 6 9 17l-5-5"/>,
    instagram: <><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></>,
    linkedin:  <><rect x="2" y="2" width="20" height="20" rx="3"/><path d="M7 17V10"/><circle cx="7" cy="7" r="1" fill="currentColor" stroke="none"/><path d="M11 17v-4a2 2 0 0 1 4 0v4"/><path d="M11 13v4"/></>,
  };
  return <svg {...props}>{icons[name] || icons.strategy}</svg>;
}

// ─── LOGO ─────────────────────────────────────────────────────────────────────────

function LogoImg({ size = 32 }) {
  return (
    <img
      src="/logo-x.png"
      alt="X"
      width={size}
      height={size}
      style={{ display: "inline-block", verticalAlign: "middle", objectFit: "contain" }}
    />
  );
}

const isModifiedClick = (e) => e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button > 0;

export function Logo({ size = "md", onClick, href = "/" }) {
  const textSizes = { sm: "text-lg", md: "text-2xl", lg: "text-3xl", xl: "text-5xl" };
  const imgSizes  = { sm: 22, md: 28, lg: 36, xl: 52 };
  const cls = `font-bold tracking-tight leading-none ${textSizes[size]}`;
  const inner = (
    <span className="inline-flex items-center gap-0">
      <span className="text-white">Crea</span>
      <LogoImg size={imgSizes[size]} />
      <span className="text-white">ion</span>
    </span>
  );
  if (onClick) {
    return (
      <a href={href} onClick={(e) => { if (isModifiedClick(e)) return; e.preventDefault(); onClick(); }}
        className={`${cls} rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-aqua`} aria-label={tr("CreaXion — Home")}>
        {inner}
      </a>
    );
  }
  return <span className={cls}>{inner}</span>;
}

// ─── PRIMITIVES ──────────────────────────────────────────────────────────────────

export function Container({ children, className = "" }) {
  return <div className={`mx-auto max-w-7xl px-5 lg:px-8 ${className}`}>{children}</div>;
}

export function Button({ children, onClick, variant = "primary", type = "button", disabled = false, className = "" }) {
  const base = "inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-aqua focus-visible:ring-offset-2 focus-visible:ring-offset-black";
  const variants = {
    primary:   "bg-aqua text-black hover:shadow-[0_0_32px_rgba(0,255,246,0.45)] hover:scale-[1.02] active:scale-[0.98]",
    secondary: "border border-white/20 text-white hover:border-aqua hover:bg-white/5 active:scale-[0.98]",
  };
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
}

export function SectionTitle({ eyebrow, title, text, centered = false, as: Heading = "h2" }) {
  return (
    <div className={`max-w-3xl ${centered ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-aqua">{eyebrow}</p>}
      <Heading className="text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">{title}</Heading>
      {text && <p className="mt-5 text-lg leading-8 text-white/60">{text}</p>}
    </div>
  );
}

export function Badge({ children }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-aqua/20 bg-aqua/5 px-3 py-1 text-xs font-semibold text-aqua">
      {children}
    </span>
  );
}

// ─── HEADER ──────────────────────────────────────────────────────────────────────

export function NavLink({ page, hash, onNavigate, className, children, ...rest }) {
  return (
    <a href={pathFor(page, getLang()) + (hash ? `#${hash}` : "")} onClick={(e) => { if (isModifiedClick(e)) return; e.preventDefault(); onNavigate(page, hash); }} className={className} {...rest}>
      {children}
    </a>
  );
}

const LANG_NAMES = { it: "Italiano", en: "English", de: "Deutsch", fr: "Français" };

export function LangSwitch({ page, onSwitch, className = "" }) {
  const cur = getLang();
  return (
    <div className={`items-center gap-1 text-xs font-semibold ${className || "flex"}`} role="group" aria-label={tr("Cambia lingua")}>
      {LANGS.map((l) => (
        <a key={l} href={pathFor(page === "notfound" ? "home" : page, l)} hrefLang={l} lang={l} title={LANG_NAMES[l]}
          aria-current={l === cur ? "true" : undefined}
          onClick={(e) => { if (isModifiedClick(e)) return; e.preventDefault(); onSwitch(l); }}
          className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded lg:min-h-0 lg:min-w-0 lg:px-2 lg:py-1 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-aqua ${l === cur ? "bg-aqua/15 text-aqua" : "text-white/55 hover:text-white"}`}>
          {l.toUpperCase()}
        </a>
      ))}
    </div>
  );
}

export function LangNotice({ children }) {
  if (getLang() === "it") return null;
  return (
    <Container className="pt-8">
      <p className="rounded-2xl border border-aqua/20 bg-aqua/5 px-5 py-4 text-sm text-white/70">{children}</p>
    </Container>
  );
}
