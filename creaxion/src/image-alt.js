import { getLang } from './i18n.js';
const descriptions={
  emblem: {it:"Simbolo X di CreaXion",en:"CreaXion X emblem",de:"X-Symbol von CreaXion",fr:"Symbole X de CreaXion"},
  "expo": {
    "it": "Esempio illustrativo di stand fieristico",
    "en": "Illustrative example of an exhibition stand",
    "de": "Illustratives Beispiel eines Messestands",
    "fr": "Exemple illustratif de stand d’exposition"
  },
  "print": {
    "it": "Esempio illustrativo di materiali stampati",
    "en": "Illustrative example of printed materials",
    "de": "Illustratives Beispiel für Druckmaterialien",
    "fr": "Exemple illustratif de supports imprimés"
  },
  "sampling": {
    "it": "Esempio illustrativo di attività di sampling",
    "en": "Illustrative example of a sampling activation",
    "de": "Illustratives Beispiel einer Sampling-Aktion",
    "fr": "Exemple illustratif d’une opération de sampling"
  }
};
export function imageAlt(type) { return descriptions[type]?.[getLang()] || descriptions[type]?.it || ''; }
