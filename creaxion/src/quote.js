import { FAIRS } from "./fairs.js";
import { pathFor } from "./routes.js";

// Tutti i pulsanti "Richiedi un preventivo" portano al configuratore (/preventivo), con la fiera già scelta se nota.
export function quoteHref(lang, fairKey = "") {
  return pathFor("preventivo", lang) + (Object.hasOwn(FAIRS, fairKey) ? `?fair=${fairKey}` : "");
}
export const QUOTE_COPY = {
  it: {kind:"Tipo di richiesta",general:"Contatto generale",stand:"Preventivo stand fieristico",details:"Informazioni sul progetto fieristico (facoltative)",fair:"Manifestazione",other:"Altra fiera / da definire",fairName:"Nome della fiera",city:"Città / sede",area:"Superficie indicativa (m²)",budget:"Budget indicativo (€)",choose:"Da definire",date:"Data o periodo",services:"Servizi richiesti",options:["Progettazione e allestimento completo","Grafica e stampa","Arredi e materiali","Trasporto, montaggio e smontaggio","Supporto marketing e attivazioni"],note:"Puoi inviare una richiesta anche se non conosci ancora tutti i dettagli.",message:"Descrivi il tuo progetto",brief:"Invia richiesta di preventivo"},
  en: {kind:"Type of enquiry",general:"General enquiry",stand:"Exhibition stand quotation",details:"Exhibition project details (optional)",fair:"Trade fair",other:"Other fair / undecided",fairName:"Fair name",city:"City / venue",area:"Estimated floor area (m²)",budget:"Indicative budget (€)",choose:"To be defined",date:"Date or period",services:"Required services",options:["Full stand design and build","Graphics and printing","Furniture and materials","Transport, installation and dismantling","Marketing and activations"],note:"You can send an enquiry even if some details are not yet known.",message:"Describe your project",brief:"Request a quote"},
  de: {kind:"Art der Anfrage",general:"Allgemeine Anfrage",stand:"Angebot für Messestand",details:"Angaben zum Messeprojekt (optional)",fair:"Messe",other:"Andere Messe / noch offen",fairName:"Name der Messe",city:"Stadt / Veranstaltungsort",area:"Ungefähre Fläche (m²)",budget:"Ungefährer Budgetrahmen (€)",choose:"Noch offen",date:"Datum oder Zeitraum",services:"Gewünschte Leistungen",options:["Komplette Standplanung und Messebau","Grafik und Druck","Möbel und Materialien","Transport, Auf- und Abbau","Marketing und Aktivierungen"],note:"Sie können auch dann eine Anfrage senden, wenn noch nicht alle Angaben feststehen.",message:"Beschreiben Sie Ihr Projekt",brief:"Angebot anfragen"},
  fr: {kind:"Type de demande",general:"Contact général",stand:"Devis pour un stand",details:"Informations sur le projet de salon (facultatives)",fair:"Salon",other:"Autre salon / à définir",fairName:"Nom du salon",city:"Ville / lieu",area:"Surface approximative (m²)",budget:"Budget indicatif (€)",choose:"À définir",date:"Date ou période",services:"Prestations souhaitées",options:["Conception et réalisation complète","Graphisme et impression","Mobilier et supports","Transport, montage et démontage","Marketing et activations"],note:"Vous pouvez envoyer votre demande même si certains détails restent à définir.",message:"Décrivez votre projet",brief:"Demander un devis"}
};
export const SERVICE_IDS = ["full_stand","graphics_print","furniture_materials","logistics_installation","marketing_activation"];
export const emptyQuote = () => ({fair:"",fairName:"",city:"",area:"",budget:"",date:"",services:[]});
export function quoteFromSearch(search) {
  const p = new URLSearchParams(search);
  const fair = p.get("fair") || "";
  return { kind:p.get("quote")==="stand"?"stand":"general", details:{...emptyQuote(),fair:Object.hasOwn(FAIRS,fair)?fair:""} };
}
export function quotePayload(kind, details) {
  if (kind !== "stand") return {tipo_richiesta:"generale"};
  const known = Object.hasOwn(FAIRS, details.fair) ? FAIRS[details.fair] : null;
  const fair = known ? known.name + " 2027" : details.fairName.trim();
  return {tipo_richiesta:"preventivo_stand",fiera:fair,citta:known?known.city:details.city.trim(),superficie_mq:details.area,budget_eur:details.budget,periodo:known?known.start+" – "+known.end:details.date.trim(),servizi_richiesti:details.services.join(", ")};
}
