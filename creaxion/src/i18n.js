// Traduzioni "alla gettext": la chiave è il testo italiano, se manca la traduzione resta l'italiano.
import { entries } from "./translations.js";
export { LANGS } from "./routes.js";
const dict = { it: {}, en: {}, de: {}, fr: {} };
for (const [it, en, de, fr] of entries) { if (en) dict.en[it] = en; if (de) dict.de[it] = de; if (fr) dict.fr[it] = fr; }
let CUR = "it";
export const setLang = (l) => { CUR = l; };
export const getLang = () => CUR;
export const tr = (s) => dict[CUR][s] ?? s;
