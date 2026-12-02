import { tr } from "./i18n.js";

// ─── DATA ──────────────────────────────────────────────────────────────────────

export const pages = () => [
  ["home", tr("Home")],
  ["agenzia", tr("Agenzia")],
  ["servizi", tr("Servizi")],
  ["eventi", tr("Eventi")],
  ["progetti", tr("Progetti")],
  ["contatti", tr("Contatti")],
];

// Privacy policy not in nav but accessible via footer

export const services = () => [
  {
    icon: "strategy",
    title: tr("Strategia & Branding"),
    text: tr(
      "Posizionamento, naming, identità visiva e brand strategy per rendere il tuo brand riconoscibile e differente."
    ),
    items: [tr("Analisi e posizionamento"), "Naming", tr("Identità visiva"), tr("Brand strategy")],
  },
  {
    icon: "creative",
    title: tr("Comunicazione & Creatività"),
    text: tr(
      "Contenuti, campagne, social, grafica, copywriting, video e fotografia con una direzione coerente e d'impatto."
    ),
    items: [tr("Social media management"), tr("Campagne ADV"), tr("Content marketing"), tr("Grafica e copywriting")],
  },
  {
    icon: "growth",
    title: tr("Performance & Crescita"),
    text: tr(
      "Funnel, lead generation, advertising e ottimizzazione per trasformare attenzione in clienti reali."
    ),
    items: [tr("Lead generation"), tr("Funnel e automazioni"), tr("ADV"), tr("Analisi e ottimizzazione")],
  },
  {
    icon: "events",
    title: tr("Eventi, Fiere & Congressi"),
    text: tr(
      "Organizziamo eventi, congressi e partecipazioni fieristiche in più lingue e in più paesi, con un service a 360 gradi."
    ),
    items: [tr("Eventi e congressi"), tr("Stand fieristici"), tr("Organizzazione multilingue"), tr("Service a 360 gradi")],
  },
];

export const offline = () => [
  { type: "sampling", title: tr("Sampling & Attivazioni"), text: tr(
    "Portiamo il tuo brand nelle mani delle persone con esperienze tangibili e memorabili."
  ) },
  { type: "print",    title: tr("Stampe & Materiali"),     text: tr(
    "Cataloghi, brochure, packaging, espositori, materiali coordinati e stampe di qualsiasi genere."
  ) },
  { type: "expo",     title: tr("Allestimenti Fieristici"), text: tr(
    "Stand e spazi progettati per attirare attenzione, valorizzare il brand e generare contatti qualificati."
  ) },
];

export const stats = () => [
  ["+120%", tr("Lead generati"),       tr("in 90 giorni")],
  ["+80%",  tr("Richieste contatto"),  tr("da campagne ADV")],
  ["3.5x",  tr("ROAS medio"),          tr("sulle campagne gestite")],
  ["+65%",  tr("Aumento fatturato"),   tr("dei nostri clienti")],
];

export const clients = [
  ["HELEN DORON", "/clients/helen-doron.svg"],
  ["ULLALÀ",      "/clients/ullala.webp"],
  ["NEXORA",      "/clients/nexora.webp"],
  ["ALTURA",      "/clients/altura.webp"],
  ["VISION",      "/clients/vision.webp"],
];

export const projects = () => [
  [tr("Rebranding corporate"),       "Futura Group",   "Brand Identity", tr(
    "Rebranding completo, materiali stampati e nuova presenza digital per un'azienda in forte crescita."
  )],
  [tr("Lancio prodotto e sampling"), "Glem Food",      "Activation",     tr(
    "Concept, materiali POP, attivazione sul territorio e supporto ADV per il lancio di una nuova linea."
  )],
  [tr("Stand fieristico + lead flow"),"Nexora Systems", "Exhibition",     tr(
    "Stand, visual, landing dedicata e raccolta contatti automatizzata per evento B2B internazionale."
  )],
];

export const processSteps = () => [
  ["01", "Think",   tr(
    "Analizziamo mercato, competitor, obiettivi e opportunità. Nessuna azione prima di una strategia solida."
  )],
  ["02", "Create",  tr(
    "Traduciamo la strategia in identità, contenuti e campagne. Creatività al servizio dei risultati."
  )],
  ["03", "Convert", tr(
    "Attiviamo strumenti per generare contatti, clienti e crescita. Misuriamo tutto, ottimizziamo sempre."
  )],
];

export const founders = () => [
  {
    name: "Ennio Schweizer",
    role: "Project Manager & CEO",
    photo: "/ennio.jpg",
    bio: tr(
      "Guida la strategia e la visione di CreaXion, coordinando ogni progetto dalla fase di analisi alla realizzazione con un approccio orientato ai risultati."
    ),
  },
  {
    name: "Paola Grimaldi",
    role: tr("Marketing Specialist & Co-founder"),
    photo: "/paola.jpg",
    bio: tr(
      "Responsabile della direzione creativa e delle strategie di marketing, trasforma ogni brief in comunicazione efficace e campagne che generano valore reale."
    ),
  },
];

// ─── HOME SECTIONS ────────────────────────────────────────────────────────────────

export const heroPanels = () => [
  [tr("Brand & digital"), tr("Strategia, social e performance."), "servizi", true],
  [tr("Eventi e congressi"), tr("Organizzazione multilingue, in più paesi."), "eventi", false],
  [tr("Stand fieristici"), tr("Progettazione e allestimento."), "eventi", true],
  [tr("Service a 360°"), tr("Dall'idea alla realizzazione."), "eventi", false],
];

export const heroLines = () => [tr("Social media e advertising."), tr("Eventi e congressi."), tr("Stand e allestimenti fieristici."), tr("Organizzazione multilingue, in più paesi."), tr("Service a 360 gradi.")];
