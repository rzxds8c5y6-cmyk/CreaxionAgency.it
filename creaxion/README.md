# Sito CreaXion Agency

Da questa cartella esegui `npm ci` e poi `npm run dev`. Per verificare la versione di produzione esegui `npm run build` e `npm run preview`.

Su Vercel la directory del progetto è `creaxion` e la build genera `dist/`. Consulta le [guide operative](../README.md) prima della pubblicazione.

## Lingue, indirizzi e SEO

- **Lingue:** italiano (predefinita), inglese (`/en/...`), tedesco (`/de/...`) e francese (`/fr/...`). Il selettore è nell'header e nel footer.
- **Traduzioni:** tutte in `src/translations.js`, una riga per frase `[italiano, inglese, tedesco, francese]` (testi adattati, non traduzioni letterali). Nel codice i testi restano in italiano e vengono tradotti da `tr()`: per correggere una traduzione basta modificare la riga. Se una frase non ha traduzione, il sito mostra l'italiano.
- **Titoli e descrizioni per Google:** `src/seo.js`. **Indirizzi delle pagine:** `src/routes.js`.
- **Dopo `npm run build`** lo script `scripts/seo.mjs` genera una pagina per ogni indirizzo e lingua (meta, canonical, hreflang, Open Graph), `sitemap.xml`, `robots.txt` e `404.html`. Il dominio usato è in `src/routes.js` (`SITE`) e si può cambiare con la variabile `SITE_URL`.
- **Privacy Policy** resta solo in italiano (con un avviso in inglese e tedesco).

## Struttura del progetto

- `src/App.jsx`: solo la "regia" (indirizzi, lingua, SEO, tasto indietro del browser).
- `src/pages/`: una pagina per file (Home, Agenzia, Servizi, Eventi, Progetti, Contatti, PrivacyPolicy, NotFound).
- `src/components/`: header, footer, banner cookie, sezioni riutilizzabili, modulo contatti e `reactbits/` (effetti).
- `src/data.js`: elenchi di servizi, progetti, clienti, numeri e fondatori.
- `src/translations.js`: tutte le traduzioni. `src/routes.js` indirizzi. `src/seo.js` titoli e descrizioni.
- `public/`: immagini, loghi dei clienti (`clients/`), foto (`offline/`) e immagini per i social.
- `scripts/seo.mjs`: genera pagine, sitemap e robots dopo `npm run build`.
- `vercel.json`: reindirizzamenti (www, vecchi indirizzi) e intestazioni.
- Statistiche di visita: Vercel Web Analytics (si attiva da Vercel, scheda Analytics).
