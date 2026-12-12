import { useEffect, useRef, useState } from "react";
import { getLang } from "../i18n.js";
import { pathFor } from "../routes.js";
import { leadSource, trackEvent } from "../lib/analytics.js";
import { whatsappUrl } from "../social.js";
import { FAIRS, FAIR_KEYS } from "../fairs.js";
import { CONFIG, NEEDS, BUDGETS, CONTACT_LANGS } from "../configurator.js";
import { Button, Container, Icon, NavLink } from "../components/ui.jsx";
import { FormSelect } from "../components/FormSelect.jsx";

const STEPS = ["needs", "event", "size", "budget", "lang", "contact"];
const copy = () => CONFIG[getLang()] || CONFIG.it;
const inputClass = (error) => `w-full rounded-2xl border bg-black/40 px-5 py-4 text-base placeholder:text-white/50 outline-none transition-colors focus:border-aqua/60 ${error ? "border-red-400/60" : "border-white/10"}`;
const choiceClass = (on) => `flex min-h-[3.5rem] w-full cursor-pointer items-center gap-3 rounded-2xl border px-5 py-3 text-left text-base transition-colors ${on ? "border-aqua bg-aqua/10 text-white" : "border-white/15 text-white/80 hover:border-white/40"}`;

const initialData = (lang) => ({
  needs: [], fair: "", eventName: "", city: "", date: "",
  area: "", areaUnknown: false, budget: "",
  contactLang: CONTACT_LANGS.includes(lang) ? lang : "en",
  nome: "", azienda: "", email: "", telefono: "", messaggio: "", privacy: false,
});

function Choice({ type = "checkbox", name, checked, onChange, children }) {
  return (
    <label className={choiceClass(checked)}>
      <input type={type} name={name} checked={checked} onChange={onChange} className="h-5 w-5 shrink-0 accent-aqua" />
      <span>{children}</span>
    </label>
  );
}

export function PreventivoPage({ setPage }) {
  const lang = getLang(), c = copy(), s = c.steps;
  const [step, setStep] = useState(0);
  const [data, setData] = useState(() => initialData(lang));
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const sending = useRef(false);
  const heading = useRef(null);
  const moved = useRef(false);

  // arrivo da una pagina fiera: /preventivo?fair=fair_vinitaly → stand già selezionato e fiera compilata
  useEffect(() => {
    const fair = new URLSearchParams(window.location.search).get("fair") || "";
    if (Object.hasOwn(FAIRS, fair)) setData((d) => ({ ...d, fair, needs: d.needs.length ? d.needs : ["stand"] }));
  }, []);
  // un evento per ogni passo raggiunto: mostra dove le persone abbandonano il configuratore
  useEffect(() => {
    if (status === "success") return;
    trackEvent("quote_step", { step_number: step + 1, step_name: STEPS[step], lead_source: leadSource() });
  }, [step, status]);
  // a ogni cambio di passo il focus va al titolo del passo (tastiera e screen reader)
  useEffect(() => {
    if (!moved.current) return;
    heading.current?.focus({ preventScroll: true });
    heading.current?.closest("section")?.scrollIntoView({ block: "start" });
  }, [step, status]);

  const set = (key, value) => { setData((d) => ({ ...d, [key]: value })); setErrors({}); };
  const toggleNeed = (id) => set("needs", data.needs.includes(id) ? data.needs.filter((n) => n !== id) : [...data.needs, id]);

  const validate = (i) => {
    const e = {}, ce = c.errors;
    if (STEPS[i] === "needs" && !data.needs.length) e.needs = ce.needs;
    if (STEPS[i] === "event" && !data.fair && !data.eventName.trim()) e.eventName = ce.event;
    if (STEPS[i] === "size" && !data.areaUnknown && !(Number(data.area) > 0)) e.area = ce.size;
    if (STEPS[i] === "budget" && !data.budget) e.budget = ce.budget;
    if (STEPS[i] === "contact") {
      if (!data.nome.trim()) e.nome = ce.required;
      if (!data.azienda.trim()) e.azienda = ce.required;
      if (!data.email.trim()) e.email = ce.required;
      else if (!/\S+@\S+\.\S+/.test(data.email)) e.email = ce.email;
      if (!data.privacy) e.privacy = ce.privacy;
    }
    setErrors(e);
    return !Object.keys(e).length;
  };

  const go = (i) => { moved.current = true; setErrors({}); setStep(i); };
  const next = () => { if (validate(step)) go(step + 1); };

  const submit = async (event) => {
    event.preventDefault();
    if (step < STEPS.length - 1) return next();
    if (sending.current || !validate(step)) return;
    sending.current = true; setStatus("sending");
    const known = Object.hasOwn(FAIRS, data.fair) ? FAIRS[data.fair] : null;
    try {
      const res = await fetch("https://formspree.io/f/mgorqden", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: "Richiesta di preventivo (configuratore)",
          tipo_richiesta: "preventivo_configuratore",
          servizi: data.needs.map((id) => CONFIG.it.steps.needs.options[NEEDS.indexOf(id)]).join(", "),
          fiera_evento: known ? `${known.name} 2027` : data.eventName.trim(),
          citta: known ? known.city : data.city.trim(),
          periodo: known ? `${known.start} – ${known.end}` : data.date.trim(),
          superficie_mq: data.areaUnknown ? "non lo so ancora" : data.area,
          budget_eur: data.budget === "talk" ? "preferisce parlarne" : data.budget,
          lingua_contatto: data.contactLang,
          nome: data.nome, azienda: data.azienda, email: data.email, telefono: data.telefono, messaggio: data.messaggio,
          consenso_privacy: true,
          lingua_sito: lang,
          pagina_provenienza: leadSource(),
        }),
      });
      if (!res.ok) throw new Error("send failed");
      moved.current = true;
      setStatus("success");
      trackEvent("generate_lead", { form: "configuratore", lead_source: leadSource() });
    } catch {
      setStatus("error");
    } finally { sending.current = false; }
  };

  if (status === "success") {
    const t = c.thanks;
    return (
      <Container>
        <section className="mx-auto max-w-2xl scroll-mt-24 py-20">
          <h1 ref={heading} tabIndex={-1} className="text-4xl font-extrabold leading-tight tracking-tight outline-none md:text-5xl">{t.title}</h1>
          <p className="mt-5 text-lg leading-8 text-white/70">{t.text}</p>
          <a href={whatsappUrl(lang)} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-aqua px-6 py-4 text-base font-semibold text-black hover:shadow-[0_0_32px_rgba(0,255,246,0.45)]">
            <Icon name="whatsapp" size={18} />{t.whatsapp}
          </a>
          <div className="mt-12 border-t border-white/10 pt-8">
            <p className="text-sm font-semibold text-white/50">{t.checklistTitle}</p>
            <NavLink page="checklist" onNavigate={setPage} className="mt-2 inline-flex items-center gap-2 text-lg font-semibold text-aqua hover:underline">
              {t.checklist}<Icon name="arrow" size={16} />
            </NavLink>
          </div>
        </section>
      </Container>
    );
  }

  const key = STEPS[step];
  const err = (k) => errors[k] && <p id={`pv-${k}-err`} role="alert" className="mt-2 text-sm text-red-400">{errors[k]}</p>;
  const text = (k, label, type = "text", autoComplete = "off", placeholder = "") => (
    <div>
      <label htmlFor={`pv-${k}`} className="mb-2 block text-sm text-white/70">{label}</label>
      <input id={`pv-${k}`} type={type} inputMode={type === "number" ? "numeric" : undefined} min={type === "number" ? 1 : undefined}
        autoComplete={autoComplete} placeholder={placeholder} value={data[k]} onChange={(ev) => set(k, ev.target.value)}
        aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `pv-${k}-err` : undefined} className={inputClass(errors[k])} />
      {err(k)}
    </div>
  );

  return (
    <Container>
      <section className="mx-auto max-w-2xl scroll-mt-24 py-16 md:py-20">
        <p className="text-sm font-semibold text-aqua">{c.eyebrow}</p>
        <h1 className="mt-3 text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">{c.title}</h1>
        <p className="mt-4 text-lg leading-8 text-white/65">{c.intro}</p>

        <div className="mt-10" aria-hidden="true">
          <div className="flex gap-1.5">{STEPS.map((k, i) => <span key={k} className={`h-1.5 flex-1 rounded-full ${i <= step ? "bg-aqua" : "bg-white/15"}`} />)}</div>
        </div>

        <form onSubmit={submit} noValidate className="mt-6">
          <p className="text-sm text-white/50">{c.step(step + 1, STEPS.length)}</p>
          <h2 ref={heading} tabIndex={-1} className="mt-2 text-2xl font-bold outline-none md:text-3xl">{s[key].title}</h2>
          {s[key].hint && <p className="mt-2 text-white/55">{s[key].hint}</p>}

          <div className="mt-7">
            {key === "needs" && <>
              <div className="grid gap-3 sm:grid-cols-2">
                {NEEDS.map((id, i) => <Choice key={id} checked={data.needs.includes(id)} onChange={() => toggleNeed(id)}>{s.needs.options[i]}</Choice>)}
              </div>{err("needs")}
            </>}

            {key === "event" && <div className="space-y-4">
              <FormSelect label={s.event.fair} value={data.fair} onChange={(v) => set("fair", v)}
                options={[{ value: "", label: s.event.other }, ...FAIR_KEYS.map((k) => ({ value: k, label: `${FAIRS[k].name} 2027 · ${FAIRS[k].city}` }))]} />
              {!data.fair && <>
                {text("eventName", s.event.name)}
                <div className="grid gap-4 sm:grid-cols-2">{text("city", s.event.city)}{text("date", s.event.date, "text", "off", s.event.placeholderDate)}</div>
              </>}
            </div>}

            {key === "size" && <div className="space-y-4">
              {!data.areaUnknown && text("area", s.size.area, "number")}
              <Choice checked={data.areaUnknown} onChange={() => set("areaUnknown", !data.areaUnknown)}>{s.size.unknown}</Choice>
              {data.areaUnknown && err("area")}
            </div>}

            {key === "budget" && <>
              <div className="grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label={s.budget.title}>
                {[...BUDGETS.map((b) => [b, `${b} €`]), ["talk", s.budget.talk]].map(([v, label]) =>
                  <Choice key={v} type="radio" name="budget" checked={data.budget === v} onChange={() => set("budget", v)}>{label}</Choice>)}
              </div>{err("budget")}
            </>}

            {key === "lang" && <div className="grid gap-3 sm:grid-cols-3" role="radiogroup" aria-label={s.lang.title}>
              {CONTACT_LANGS.map((l) => <Choice key={l} type="radio" name="contactLang" checked={data.contactLang === l} onChange={() => set("contactLang", l)}>{s.lang.names[l]}</Choice>)}
            </div>}

            {key === "contact" && <div className="space-y-4">
              {text("nome", `${s.contact.name} *`, "text", "name")}
              {text("azienda", `${s.contact.company} *`, "text", "organization")}
              {text("email", `${s.contact.email} *`, "email", "email")}
              {text("telefono", s.contact.phone, "tel", "tel")}
              <div>
                <label htmlFor="pv-messaggio" className="mb-2 block text-sm text-white/70">{s.contact.message}</label>
                <textarea id="pv-messaggio" rows={4} value={data.messaggio} onChange={(ev) => set("messaggio", ev.target.value)} className={`${inputClass(false)} resize-none`} />
              </div>
              <label className="flex cursor-pointer items-start gap-3 pt-2">
                <input type="checkbox" checked={data.privacy} onChange={(ev) => set("privacy", ev.target.checked)} className="mt-1 h-5 w-5 shrink-0 accent-aqua" />
                <span className="text-sm leading-relaxed text-white/65">{s.contact.privacyBefore}{" "}
                  <a href={pathFor("privacy", lang)} target="_blank" rel="noopener noreferrer" className="text-aqua hover:underline">{s.contact.privacyLink}</a>{" "}{s.contact.privacyAfter}</span>
              </label>
              {err("privacy")}
            </div>}
          </div>

          <div className="mt-10 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
            {step > 0
              ? <Button variant="secondary" onClick={() => go(step - 1)} className="justify-center py-4">{c.back}</Button>
              : <span />}
            <Button type="submit" disabled={status === "sending"} className="justify-center py-4 text-base">
              {step < STEPS.length - 1 ? <>{c.next}<Icon name="arrow" size={16} /></> : status === "sending" ? c.sending : <>{c.send}<Icon name="arrow" size={16} /></>}
            </Button>
          </div>
          {status === "error" && <p role="alert" className="mt-4 text-sm text-red-400">{c.errors.send}</p>}
        </form>
      </section>
    </Container>
  );
}
