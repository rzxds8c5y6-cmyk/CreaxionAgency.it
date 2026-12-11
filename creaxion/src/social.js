// Link social e WhatsApp: cambiarli qui li aggiorna in tutto il sito (anche nei dati strutturati SEO).
export const INSTAGRAM_URL = "https://www.instagram.com/creaxion.agency/";
// TODO: sostituire con la pagina aziendale (linkedin.com/company/...) appena è stata creata.
export const LINKEDIN_URL = "https://www.linkedin.com/in/creaxion-agency-421803371/";

const WHATSAPP_NUMBER = "393317839690";
const WHATSAPP_TEXT = {
  it: "Ciao, vorrei informazioni per una fiera/evento",
  en: "Hello, I would like information about a trade fair/event",
  de: "Hallo, ich hätte gerne Informationen zu einer Messe/Veranstaltung",
  fr: "Bonjour, je souhaiterais des informations pour un salon/événement",
};
export const whatsappUrl = (lang = "it") =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_TEXT[lang] || WHATSAPP_TEXT.it)}`;
