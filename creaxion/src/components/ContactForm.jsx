import { useState } from "react";
import { getLang, tr } from "../i18n.js";
import { Button, Icon } from "./ui.jsx";
import { trackEvent } from "../lib/analytics.js";

// ─── CONTACT FORM ─────────────────────────────────────────────────────────────────

export function ContactForm() {
  const [form, setForm] = useState({ nome: "", azienda: "", email: "", telefono: "", messaggio: "", privacy: false });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  const validate = () => {
    const e = {};
    if (!form.nome.trim())     e.nome     = tr("Campo obbligatorio");
    if (!form.email.trim())    e.email    = tr("Campo obbligatorio");
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = tr("Email non valida");
    if (!form.messaggio.trim()) e.messaggio = tr("Raccontaci del tuo progetto");
    if (!form.privacy)         e.privacy  = tr("Devi accettare la Privacy Policy per continuare");
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setStatus("sending");
    try {
      const res = await fetch("https://formspree.io/f/mgorqden", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, lingua: getLang() }),
      });
      if (!res.ok) throw new Error("Errore");
      setStatus("success");
      trackEvent("generate_lead");
      setForm({ nome: "", azienda: "", email: "", telefono: "", messaggio: "", privacy: false });
      setErrors({});
    } catch {
      setStatus("error");
    }
  };

  const field = (key, placeholder, type = "text", span = false) => (
    <div className={span ? "md:col-span-2" : ""}>
      <input type={type} value={form[key]} placeholder={placeholder}
        onChange={(ev) => { setForm((f) => ({ ...f, [key]: ev.target.value })); setErrors((er) => ({ ...er, [key]: "" })); }}
        className={`w-full rounded-2xl border bg-black/40 px-5 py-4 text-sm placeholder:text-white/30 outline-none transition-colors duration-200 focus:border-cyan-400/60 ${errors[key] ? "border-red-400/60" : "border-white/10"}`}
      />
      {errors[key] && <p className="mt-1.5 text-xs text-red-400">{errors[key]}</p>}
    </div>
  );

  if (status === "success") {
    return (
      <div className="flex flex-col items-center justify-center gap-5 rounded-3xl border border-cyan-400/20 bg-cyan-400/5 p-12 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/10 text-cyan-400"><Icon name="check" size={28} /></div>
        <h3 className="text-2xl font-bold">{tr("Messaggio inviato!")}</h3>
        <p className="text-white/60">{tr("Ti risponderemo entro 24 ore per fissare una call conoscitiva.")}</p>
        <Button onClick={() => setStatus("idle")} variant="secondary">{tr("Invia un altro messaggio")}</Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
      <h3 className="text-xl font-bold mb-6">{tr("Raccontaci il tuo progetto")}</h3>
      <div className="grid gap-4 md:grid-cols-2">
        {field("nome",     tr("Nome *"))}
        {field("azienda",  tr("Azienda"))}
        {field("email",    tr("Email *"),    "email", true)}
        {field("telefono", tr("Telefono"),   "tel",   true)}
        <div className="md:col-span-2">
          <textarea value={form.messaggio} placeholder={tr("Di cosa hai bisogno? Raccontaci il tuo progetto... *")}
            onChange={(ev) => { setForm((f) => ({ ...f, messaggio: ev.target.value })); setErrors((er) => ({ ...er, messaggio: "" })); }}
            rows={5} className={`w-full resize-none rounded-2xl border bg-black/40 px-5 py-4 text-sm placeholder:text-white/30 outline-none transition-colors duration-200 focus:border-cyan-400/60 ${errors.messaggio ? "border-red-400/60" : "border-white/10"}`}
          />
          {errors.messaggio && <p className="mt-1.5 text-xs text-red-400">{errors.messaggio}</p>}
        </div>
      </div>
      <div className="mt-5 md:col-span-2">
        <label className="flex items-start gap-3 cursor-pointer group">
          <input
            type="checkbox"
            checked={form.privacy}
            onChange={(ev) => { setForm((f) => ({ ...f, privacy: ev.target.checked })); setErrors((er) => ({ ...er, privacy: "" })); }}
            className="mt-0.5 h-4 w-4 rounded border-white/20 bg-black/40 accent-cyan-400 cursor-pointer"
          />
          <span className="text-sm text-white/60 leading-relaxed">{tr("Ho letto e accetto la")}{" "}
            <button type="button" onClick={() => window._showPrivacy && window._showPrivacy()} className="text-cyan-400 hover:underline">{tr("Privacy Policy")}</button>
            {" "}{tr(
            "e acconsento al trattamento dei miei dati personali ai sensi del Reg. UE 2016/679 (GDPR). *"
          )}</span>
        </label>
        {errors.privacy && <p className="mt-1.5 text-xs text-red-400">{errors.privacy}</p>}
      </div>
      <div className="mt-6 flex items-center gap-4">
        <Button type="submit" disabled={status === "sending"}>
          {status === "sending" ? tr("Invio in corso…") : <>{tr("Invia richiesta")}{" "}<Icon name="arrow" size={16} /></>}
        </Button>
        {status === "error" && (
          <p role="alert" className="mt-4 text-sm text-red-400">{tr("Invio non riuscito. Riprova o scrivici a info@creaxionagency.it.")}</p>
        )}
      </div>
    </form>
  );
}
