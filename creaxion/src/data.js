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

// Only confirmed clients are labelled as client references; concept brands are not clients.
export const stats = () => [
  ["4", tr("Lingue del sito"), tr("Italiano, inglese, tedesco, francese")],
  ["3", tr("Fasi del metodo"), "Think. Create. Convert."],
  ["2", tr("Canali integrati"), tr("Online e offline")],
  ["1", tr("Referente di progetto"), tr("Coordinamento del progetto")],
];
export const clients = [
  ["HELEN DORON", "/clients/helen-doron.svg", true],
  ["ULLALÀ", "/clients/ullala.webp", true],
  ["NEXORA", "/clients/nexora.webp", false],
  ["ALTURA", "/clients/altura.webp", false],
  ["VISION", "/clients/vision.webp", false],
];
export const projects = () => [
  [tr("Identità visiva e materiali coordinati"), tr("Concept dimostrativo"), "Brand Identity", tr("Scenario di rebranding: identità visiva, applicazioni stampate e presenza digitale coerente.")],
  [tr("Lancio prodotto e sampling"), tr("Concept dimostrativo"), "Activation", tr("Scenario di lancio: concept, materiali POP, attivazione sul territorio e promozione digitale.")],
  [tr("Stand fieristico + lead flow"), tr("Concept dimostrativo"), "Exhibition", tr("Scenario fieristico: stand, visual, landing page e strumenti di raccolta contatti per un evento B2B.")],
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
  [tr("Stand fieristici"), tr("Progettazione e allestimento."), "stand", true],
  [tr("Service a 360°"), tr("Dall'idea alla realizzazione."), "eventi", false],
];

export const heroLines = () => [tr("Social media e advertising."), tr("Eventi e congressi."), tr("Stand e allestimenti fieristici."), tr("Organizzazione multilingue, in più paesi."), tr("Service a 360 gradi.")];
