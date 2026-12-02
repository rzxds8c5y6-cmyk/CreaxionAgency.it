import { useEffect, useRef, useState } from "react";
import { getLang, tr } from "../i18n.js";
import { Button, Icon } from "./ui.jsx";
import { trackEvent } from "../lib/analytics.js";
import { pathFor } from "../routes.js";
import { FAIRS, FAIR_KEYS } from "../fairs.js";
import { QUOTE_COPY, SERVICE_IDS, emptyQuote, quoteFromSearch, quotePayload } from "../quote.js";

// ─── CONTACT FORM ─────────────────────────────────────────────────────────────────

export function ContactForm() {
  const [form, setForm] = useState({ nome: "", azienda: "", email: "", telefono: "", messaggio: "", privacy: false });
  const [kind, setKind] = useState("general");
  const [details, setDetails] = useState(emptyQuote);
  const submitting = useRef(false);
  const c = QUOTE_COPY[getLang()];
  useEffect(() => {
    const initial = quoteFromSearch(window.location.search);
    setKind(initial.kind); setDetails(initial.details);
    if (initial.kind === "stand" && window.location.hash === "#quote-form") {
      requestAnimationFrame(() => document.getElementById("quote-form")?.scrollIntoView({block:"start"}));
    }
  }, []);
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
    if (submitting.current) return;
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    submitting.current = true;
    setStatus("sending");
    try {
      const res = await fetch("https://formspree.io/f/mgorqden", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({ ...form, ...quotePayload(kind,details), lingua: getLang() }),
      });
      if (!res.ok) throw new Error("Errore");
      setStatus("success");
      trackEvent("generate_lead");
      setForm({ nome: "", azienda: "", email: "", telefono: "", messaggio: "", privacy: false });
      setErrors({});
      setDetails(emptyQuote());
      setKind("general");
    } catch {
      setStatus("error");
    } finally { submitting.current = false; }
  };

  const field = (key, placeholder, type = "text", span = false) => (
    <div className={span ? "md:col-span-2" : ""}>
      <input type={type} name={key} aria-label={placeholder} autoComplete={key==="nome"?"name":key==="azienda"?"organization":key==="email"?"email":key==="telefono"?"tel":"off"} value={form[key]} placeholder={placeholder}
        onChange={(ev) => { setForm((f) => ({ ...f, [key]: ev.target.value })); setErrors((er) => ({ ...er, [key]: "" })); }}
        className={`w-full rounded-2xl border bg-black/40 px-5 py-4 text-sm placeholder:text-white/30 outline-none transition-colors duration-200 focus:border-cyan-400/60 ${errors[key] ? "border-red-400/60" : "border-white/10"}`}
      />
      {errors[key] && <p className="mt-1.5 text-xs text-red-400">{errors[key]}</p>}
    </div>
  );

  const inputStyle = "w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-4 text-sm text-white outline-none focus:border-cyan-400/60";
  const update = (key,value) => setDetails(d => ({...d,[key]:value}));
  const quoteField = (key,label,type="text") => <label className="block text-sm text-white/70">{label}<input className={inputStyle+" mt-2"} name={key} type={type} min={type==="number"?"0":undefined} step={type==="number"?"any":undefined} maxLength={type==="text"?150:undefined} value={details[key]} onChange={e=>update(key,e.target.value)}/></label>;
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
    <form id="quote-form" onSubmit={handleSubmit} noValidate className="scroll-mt-24 rounded-3xl border border-white/10 bg-white/[0.03] p-8">
      <h3 className="text-xl font-bold mb-6">{tr("Raccontaci il tuo progetto")}</h3>
      <label className="mb-5 block text-sm text-white/70">{c.kind}
        <select className={inputStyle+" mt-2"} value={kind} onChange={e=>setKind(e.target.value)}>
          <option value="general">{c.general}</option><option value="stand">{c.stand}</option>
        </select>
      </label>
      <div className="grid gap-4 md:grid-cols-2">
        {field("nome",     tr("Nome *"))}
        {field("azienda",  tr("Azienda"))}
        {field("email",    tr("Email *"),    "email", true)}
        {field("telefono", tr("Telefono"),   "tel",   true)}
        {kind === "stand" && <fieldset className="md:col-span-2 rounded-2xl border border-white/10 p-4">
          <legend className="px-2 text-sm font-semibold text-cyan-400">{c.details}</legend>
          <p className="mb-4 text-xs leading-5 text-white/55">{c.note}</p>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block text-sm text-white/70 md:col-span-2">{c.fair}
              <select className={inputStyle+" mt-2"} value={details.fair} onChange={e=>update("fair",e.target.value)}>
                <option value="">{c.other}</option>
                {FAIR_KEYS.map(key=><option key={key} value={key}>{FAIRS[key].name} 2027</option>)}
              </select>
            </label>
            {!details.fair && quoteField("fairName",c.fairName)}
            {quoteField("city",c.city)}{quoteField("date",c.date)}
            {quoteField("area",c.area,"number")}
            <label className="block text-sm text-white/70">{c.budget}
              <select className={inputStyle+" mt-2"} value={details.budget} onChange={e=>update("budget",e.target.value)}>
                <option value="">{c.choose}</option>
                {["< 3000","3000–5000","5000–10000","10000–20000","20000–50000","> 50000"].map(v=><option key={v} value={v}>{v} €</option>)}
              </select>
            </label>
            <fieldset className="md:col-span-2"><legend className="mb-3 text-sm text-white/70">{c.services}</legend>
              <div className="grid gap-3">{SERVICE_IDS.map((id,i)=><label key={id} className="flex items-start gap-3 text-sm text-white/70">
                <input type="checkbox" className="mt-1 accent-cyan-400" checked={details.services.includes(id)} onChange={e=>setDetails(d=>({...d,services:e.target.checked?[...d.services,id]:d.services.filter(v=>v!==id)}))}/>{c.options[i]}
              </label>)}</div>
            </fieldset>
          </div>
        </fieldset>}
        <div className="md:col-span-2">
          <textarea name="messaggio" aria-label={c.message} value={form.messaggio} placeholder={tr("Di cosa hai bisogno? Raccontaci il tuo progetto... *")}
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
            <a href={pathFor("privacy",getLang())} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">{tr("Privacy Policy")}</a>
            {" "}{tr(
            "e acconsento al trattamento dei miei dati personali ai sensi del Reg. UE 2016/679 (GDPR). *"
          )}</span>
        </label>
        {errors.privacy && <p className="mt-1.5 text-xs text-red-400">{errors.privacy}</p>}
      </div>
      <div className="mt-6 flex items-center gap-4">
        <Button type="submit" disabled={status === "sending"}>
          {status === "sending" ? tr("Invio in corso…") : <>{kind==="stand"?c.brief:tr("Invia richiesta")}{" "}<Icon name="arrow" size={16} /></>}
        </Button>
        {status === "error" && (
          <p role="alert" className="mt-4 text-sm text-red-400">{tr("Invio non riuscito. Riprova o scrivici a info@creaxionagency.it.")}</p>
        )}
      </div>
    </form>
  );
}
