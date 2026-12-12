import { useRef, useState } from "react";
import { getLang } from "../i18n.js";
import { pathFor } from "../routes.js";
import { quoteHref } from "../quote.js";
import { leadSource, trackEvent } from "../lib/analytics.js";
import { CHECKLIST, CHECKLIST_PDF } from "../checklist.js";
import { Button, Container, Icon, NavLink, SectionTitle } from "../components/ui.jsx";

const copy = () => CHECKLIST[getLang()] || CHECKLIST.it;
const inputClass = (error) => `w-full rounded-2xl border bg-black/40 px-5 py-4 text-base placeholder:text-white/50 outline-none transition-colors focus:border-aqua/60 ${error ? "border-red-400/60" : "border-white/10"}`;

// ─── FORM ─────────────────────────────────────────────────────────────────────────

function ChecklistForm() {
  const c = copy().form, lang = getLang();
  const [form, setForm] = useState({ nome: "", azienda: "", email: "", privacy: false, marketing: false });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const sending = useRef(false);
  const set = (key, value) => { setForm((f) => ({ ...f, [key]: value })); setErrors((e) => ({ ...e, [key]: "" })); };

  const submit = async (event) => {
    event.preventDefault();
    if (sending.current) return;
    const e = {};
    if (!form.nome.trim()) e.nome = c.required;
    if (!form.azienda.trim()) e.azienda = c.required;
    if (!form.email.trim()) e.email = c.required;
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = c.invalidEmail;
    if (!form.privacy) e.privacy = c.privacyRequired;
    if (Object.keys(e).length) { setErrors(e); return; }
    sending.current = true; setStatus("sending");
    try {
      const res = await fetch("https://formspree.io/f/mgorqden", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: "Download checklist fiera",
          tipo_richiesta: "checklist_fiera",
          pagina_provenienza: leadSource(),
          nome: form.nome, azienda: form.azienda, email: form.email,
          consenso_privacy: true,
          consenso_marketing: form.marketing ? "sì" : "no",
          lingua: lang,
        }),
      });
      if (!res.ok) throw new Error("send failed");
      setStatus("success");
      trackEvent("download_checklist", { lead_source: leadSource() });
      // il PDF arriva comunque, con o senza consenso marketing
      const a = document.createElement("a");
      a.href = CHECKLIST_PDF; a.download = ""; document.body.appendChild(a); a.click(); a.remove();
    } catch {
      setStatus("error");
    } finally { sending.current = false; }
  };

  if (status === "success") {
    return (
      <div role="status" className="rounded-3xl border border-aqua/30 bg-white/[0.03] p-8">
        <h2 className="text-2xl font-bold">{c.successTitle}</h2>
        <p className="mt-3 leading-7 text-white/65">{c.successText}</p>
        <a href={CHECKLIST_PDF} download className="mt-6 inline-flex items-center gap-2 rounded-full bg-aqua px-6 py-3 text-sm font-semibold text-black hover:shadow-[0_0_32px_rgba(0,255,246,0.45)]">
          {c.download}<Icon name="arrow" size={16} />
        </a>
        <p className="mt-8 border-t border-white/10 pt-6 text-white/70">{c.next}</p>
        <a href={quoteHref(lang)} className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-aqua hover:underline">{c.quote}<Icon name="arrow" size={14} /></a>
      </div>
    );
  }

  const field = (key, label, type = "text", autoComplete) => (
    <div>
      <label htmlFor={`cl-${key}`} className="mb-2 block text-sm text-white/70">{label} *</label>
      <input id={`cl-${key}`} type={type} autoComplete={autoComplete} value={form[key]} onChange={(ev) => set(key, ev.target.value)}
        aria-invalid={!!errors[key]} aria-describedby={errors[key] ? `cl-${key}-err` : undefined} className={inputClass(errors[key])} />
      {errors[key] && <p id={`cl-${key}-err`} className="mt-1.5 text-xs text-red-400">{errors[key]}</p>}
    </div>
  );

  return (
    <form onSubmit={submit} noValidate className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
      <h2 className="text-2xl font-bold">{c.title}</h2>
      <div className="mt-6 space-y-4">
        {field("nome", c.name, "text", "name")}
        {field("azienda", c.company, "text", "organization")}
        {field("email", c.email, "email", "email")}
      </div>
      <label className="mt-6 flex cursor-pointer items-start gap-3">
        <input type="checkbox" checked={form.privacy} onChange={(ev) => set("privacy", ev.target.checked)} className="mt-1 h-5 w-5 shrink-0 accent-aqua" />
        <span className="text-sm leading-relaxed text-white/65">{c.privacyBefore}{" "}
          <a href={pathFor("privacy", getLang())} target="_blank" rel="noopener noreferrer" className="text-aqua hover:underline">{c.privacyLink}</a>{" "}{c.privacyAfter}</span>
      </label>
      {errors.privacy && <p className="mt-1.5 text-xs text-red-400">{errors.privacy}</p>}
      <label className="mt-4 flex cursor-pointer items-start gap-3">
        <input type="checkbox" checked={form.marketing} onChange={(ev) => set("marketing", ev.target.checked)} className="mt-1 h-5 w-5 shrink-0 accent-aqua" />
        <span className="text-sm leading-relaxed text-white/65">{c.marketing}</span>
      </label>
      <Button type="submit" disabled={status === "sending"} className="mt-7 w-full justify-center py-4 text-base sm:w-auto">
        {status === "sending" ? c.sending : <>{c.submit}<Icon name="arrow" size={16} /></>}
      </Button>
      {status === "error" && <p role="alert" className="mt-4 text-sm text-red-400">{c.error}</p>}
    </form>
  );
}

// ─── PAGINA ───────────────────────────────────────────────────────────────────────

export function ChecklistPage() {
  const c = copy();
  return (
    <Container>
      <section className="grid gap-10 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-x-12">
        <div className="lg:col-start-1">
          <SectionTitle as="h1" eyebrow={c.eyebrow} title={c.title} text={c.intro} />
          {c.pdfNote && <p className="mt-4 text-sm text-white/50">{c.pdfNote}</p>}
        </div>
        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1"><ChecklistForm /></div>
        <div className="lg:col-start-1">
          <h2 className="text-xl font-bold">{c.inside}</h2>
          <div className="mt-6 grid gap-8 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            {c.sections.map(([title, items], i) => (
              <div key={title}>
                <h3 className={`font-bold ${i === 1 ? "text-violet" : "text-aqua"}`}>{title}</h3>
                <ul className="mt-3 space-y-2 text-sm text-white/70">
                  {items.map((item) => <li key={item} className="flex gap-2"><span aria-hidden="true" className="mt-1 h-3 w-3 shrink-0 border border-white/40" />{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Container>
  );
}

// ─── BOX (home, stand fieristici, articoli del magazine) ──────────────────────────

export function ChecklistBox({ setPage, className = "" }) {
  const c = copy().box;
  return (
    <aside className={`flex flex-col gap-6 rounded-3xl border border-aqua/25 bg-white/[0.03] p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9 ${className}`}>
      <div className="max-w-xl">
        <h2 className="text-2xl font-bold">{c.title}</h2>
        <p className="mt-2 leading-7 text-white/65">{c.text}</p>
      </div>
      <NavLink page="checklist" onNavigate={setPage}
        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-aqua px-6 py-4 text-sm font-semibold text-black hover:shadow-[0_0_32px_rgba(0,255,246,0.45)]">
        {c.cta}<Icon name="arrow" size={16} />
      </NavLink>
    </aside>
  );
}
