import { tr } from "../i18n.js";
import { Container, Icon, SectionTitle } from "../components/ui.jsx";
import { ContactForm } from "../components/ContactForm.jsx";

export function ContattiPage() {
  const contacts = [
    ["mail",  tr("Email"),     "info@creaxionagency.it",                    "mailto:info@creaxionagency.it"],
    ["phone", tr("Telefono"), [["331 783 9690", "tel:+393317839690"], ["389 620 5964", "tel:+393896205964"]], null],
    ["pin",   tr("Sede"),      tr("Via Monte di Casa, San Cesareo, Roma"),       null],
  ];
  return (
    <Container>
      <section className="py-20">
        <SectionTitle as="h1" eyebrow={tr("Contatti")} title={tr("Parliamo del tuo progetto.")}
          text={tr("Compila il form o contattaci direttamente. Rispondiamo entro 24 ore.")}
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <ContactForm />
          <div className="space-y-5">
            {contacts.map(([icon, title, text, href]) => (
              <article key={title} className="card-glow rounded-3xl border border-white/10 bg-white/[0.03] p-7">
                <div className="mb-4 text-cyan-300"><Icon name={icon} /></div>
                <h3 className="text-lg font-bold">{title}</h3>
                {Array.isArray(text)
                  ? <div className="mt-2 space-y-1">
                      {text.map(([n, h]) => <a key={h} href={h} className="block text-white/60 hover:text-cyan-400 transition-colors">{n}</a>)}
                      <a href="https://wa.me/393317839690" target="_blank" rel="noopener noreferrer" className="block text-cyan-400 hover:underline">{tr("Scrivici su WhatsApp")}</a>
                    </div>
                  : href
                    ? <a href={href} className="mt-2 block text-white/60 hover:text-cyan-400 transition-colors">{text}</a>
                    : <p className="mt-2 text-white/60">{text}</p>
                }
              </article>
            ))}
            <article className="card-glow rounded-3xl border border-white/10 bg-white/[0.03] p-7">
              <h3 className="text-lg font-bold mb-4">{tr("Seguici")}</h3>
              <div className="flex gap-3">
                <a href="https://www.instagram.com/creaxion.agency?igsh=MW1iZmZkczk3YXA1cQ%3D%3D&utm_source=qr"
                  target="_blank" rel="noopener noreferrer" aria-label="Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/50 hover:border-cyan-400/40 hover:text-cyan-400 transition-colors">
                  <Icon name="instagram" size={18} />
                </a>
                <a href="https://www.linkedin.com/in/creaxion-agency-421803371/"
                  target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/50 hover:border-cyan-400/40 hover:text-cyan-400 transition-colors">
                  <Icon name="linkedin" size={18} />
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>
    </Container>
  );
}
