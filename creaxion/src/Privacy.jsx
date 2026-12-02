const SECTIONS = [
  ["1. Titolare del Trattamento", `Creaxion Agency di Schweizer Ennio Federico
Via Monte di Casa, San Cesareo (RM)
P.IVA: 18247171004
Email: info@creaxionagency.it
Tel: 331 783 9690`],
  ["2. Dati raccolti", `Form di contatto: nome, ragione sociale, email, telefono e messaggio. Per i preventivi fieristici, eventuali informazioni facoltative sulla manifestazione, sede, superficie, budget, periodo e servizi richiesti. Questi dati sono utilizzati per rispondere alla richiesta e predisporre un preventivo, non inviati a Google Analytics.

Dati tecnici: indirizzo IP e dati di navigazione sono trattati dai fornitori tecnici (hosting) per il funzionamento e la sicurezza del sito.

Statistiche facoltative: con il tuo consenso usiamo Google Analytics 4 per misurare visite, pagine consultate, provenienza, informazioni sul dispositivo e sul browser e interazioni commerciali (clic sui contatti e invio riuscito del modulo). Possono essere trattati identificativi online e dati tecnici di connessione. Non inviamo a Google i dati inseriti nel modulo di contatto, né utilizziamo il tag per la personalizzazione pubblicitaria.`],
  ["3. Finalità e base giuridica", `• Rispondere alle richieste di contatto: consenso e misure precontrattuali (Art. 6, par. 1, lett. a e b GDPR).
- Adempiere agli obblighi fiscali e contabili, come la fattura elettronica: obbligo di legge (Art. 6, par. 1, lett. c GDPR).
- Sicurezza del sito e prevenzione delle frodi: legittimo interesse (Art. 6, par. 1, lett. f GDPR).
- Misurare visite e interazioni commerciali tramite Google Analytics: consenso (Art. 6, par. 1, lett. a GDPR), revocabile in qualsiasi momento senza pregiudicare la liceità del trattamento precedente.

Non utilizziamo i dati per finalità di marketing senza il tuo consenso esplicito.`],
  ["4. Conservazione dei dati", `• Richieste di contatto: per il tempo necessario a rispondere e comunque non oltre 24 mesi dall'ultima interazione.
- Documenti fiscali: 10 anni, come previsto dalla legge.`],
  ["5. Destinatari dei dati", `I dati possono essere comunicati ai seguenti soggetti, che trattano i dati per nostro conto o come autonomi titolari:
- Vercel, per l'hosting del sito;
- Google, per il servizio facoltativo Google Analytics 4 (informazioni: https://policies.google.com/privacy e https://policies.google.com/technologies/partner-sites);
- Formspree, per la gestione del form di contatto;
- commercialista e consulenti, per gli adempimenti fiscali;
- Agenzia delle Entrate e Sistema di Interscambio, per la fatturazione elettronica.

I dati non vengono ceduti a terzi per finalità commerciali.`],
  ["6. Trasferimenti fuori dall'Unione Europea", "Alcuni dei fornitori indicati possono trattare dati anche fuori dall'Unione Europea. In questo caso il trasferimento avviene nel rispetto del Capo V del GDPR, con garanzie adeguate (per esempio le clausole contrattuali standard o una decisione di adeguatezza)."],
  ["7. Diritti dell'interessato", `In qualità di interessato, hai diritto di:
- accedere ai tuoi dati personali;
- chiederne la rettifica o la cancellazione;
- opporti al trattamento o chiederne la limitazione;
- ricevere i tuoi dati in un formato leggibile (portabilità);
- revocare il consenso in qualsiasi momento;
- presentare reclamo all'autorità di controllo (Garante Privacy - www.garanteprivacy.it).

Per esercitare i tuoi diritti scrivi a: info@creaxionagency.it`],
  ["8. Cookie e archiviazione locale", "Usiamo archiviazione locale necessaria per ricordare lingua e scelta sui cookie. Google Analytics è facoltativo e il relativo tag viene caricato solo dopo il consenso alle statistiche. Può usare cookie come _ga e _ga_* per distinguere visitatori e sessioni. Puoi accettare o rifiutare con pari facilità e revocare la scelta dal link Preferenze cookie nel footer. Alla revoca interrompiamo il tracciamento e tentiamo di rimuovere i cookie Analytics accessibili dal sito. Non usiamo Google Analytics per la personalizzazione pubblicitaria."],
  ["9. Aggiornamenti", "Questa informativa può essere aggiornata in qualsiasi momento. La versione aggiornata sarà pubblicata su questa pagina con la relativa data di revisione."],
];

export function PrivacyPolicy() {
  return (
    <div className="mx-auto max-w-7xl px-5 lg:px-8">
      <section className="py-20 max-w-3xl">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-cyan-400">Informativa</p>
        <h1 className="text-4xl font-extrabold tracking-tight mb-10">Privacy Policy</h1>

        {SECTIONS.map(([title, text]) => (
          <div key={title} className="mb-8 rounded-2xl border border-white/10 bg-white/[0.02] p-7">
            <h2 className="text-lg font-bold text-cyan-400 mb-3">{title}</h2>
            <p className="text-white/65 leading-7 whitespace-pre-line">{text}</p>
          </div>
        ))}

        <p className="mt-8 text-xs text-white/35">Ultimo aggiornamento: Dicembre 2026</p>
      </section>
    </div>
  );
}

// FINE FILE Privacy.jsx
