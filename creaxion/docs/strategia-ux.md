# Strategia UX – creaxionagency.it

Bozza del 12/12/2026, da discutere con Ennio e Paola. Si basa sul brief del sito e sul lavoro delle fasi 1–6. **Non contiene dati di traffico o di vendita**: non ne abbiamo ancora. Tutto quello che segue è un'ipotesi da verificare, non un fatto.

---

## 1. Obiettivo

| Livello | Obiettivo |
|---|---|
| **Azienda** | Trovare i primi clienti paganti per stand ed eventi |
| **Sito (prodotto)** | Più richieste di preventivo **qualificate** da espositori italiani e DACH e da aziende che organizzano eventi |
| **Primo trimestre** | Obiettivo di **apprendimento**, non di numeri: capire da dove arrivano le richieste, chi le fa e dove le persone si fermano |

Senza un dato di partenza, fissare oggi «+30% richieste» sarebbe un numero inventato. Prima si misura per 8–12 settimane, poi si fissano i target.

### North Star

**Richieste di preventivo qualificate al mese.**
Una richiesta è qualificata quando indica fiera o evento, periodo e almeno un servizio. Il configuratore `/preventivo` raccoglie già questi campi.

Metriche di supporto, già misurate con GA4 (solo con consenso ai cookie):

| Metrica | Evento già presente |
|---|---|
| Preventivi inviati (configuratore + modulo contatti) | `generate_lead` |
| Checklist scaricate | `download_checklist` |
| Contatti diretti | `click_whatsapp`, `click_email`, `click_phone`, `click_book_call` |

Manca: **da quale pagina parte la richiesta** (home, landing Verona, articolo…) e **in quale passo si abbandona il configuratore**. Vedi §6.

---

## 2. Per chi è il sito (Jobs to Be Done)

### A. Espositore italiano (PMI)
- **Lavoro principale:** «Presentarmi bene alla prossima fiera senza perdere settimane a coordinare fornitori».
- **Lavoro emotivo:** non arrivare al montaggio con l'ansia che qualcosa manchi.
- **Lavoro sociale:** fare bella figura con clienti e distributori in fiera.

### B. Espositore tedesco, svizzero o austriaco che espone in Italia
- **Lavoro principale:** «Gestire un Messeauftritt in Italia come se fosse a casa: regole, fornitori e scadenze chiari, in tedesco».
- **Lavoro emotivo:** fidarsi di un fornitore lontano che non può controllare di persona.

### C. Azienda che organizza un evento (convention, kick-off, congresso, lancio)
- **Lavoro principale:** «Far riuscire l'evento con un solo interlocutore che coordina sede, materiali e comunicazione».
- **Lavoro sociale:** chi organizza internamente ci mette la faccia davanti al management.

### Mappa del lavoro dell'espositore, con il sito accanto

| Fase | Cosa fa la persona | Esito desiderato | Dove il sito risponde oggi |
|---|---|---|---|
| Definire | Sceglie la fiera, fissa obiettivi e budget | Ridurre l'incertezza su quanto costa | Articolo «Quanto costa uno stand», pagine fiera 2027 |
| Cercare | Cerca allestitori | Trovare in fretta chi lavora su quella fiera o sede | Landing Milano, Verona, fiere 2027, SEO in DE con «Italien» |
| Preparare | Raccoglie planimetria e regolamento | Sapere cosa inviare per un preventivo | Box «Cosa inviarci», articolo brief, checklist |
| Confermare | Confronta preventivi | Confrontare offerte a parità di servizi | Articolo «Confrontare i preventivi», «6 segnali d'allarme» |
| Eseguire | Montaggio e fiera | Nessuna sorpresa | Timeline «16 settimane», un solo referente |
| Concludere | Follow-up dei contatti | Trasformare i contatti in clienti | Articolo «Follow-up entro 48 ore» |

Le prime quattro fasi avvengono **prima** del contatto: il sito deve vincere lì.

---

## 3. Le quattro forze del cambio

Perché un'azienda dovrebbe lasciare il suo allestitore di sempre, o il fai-da-te, per un'agenzia nuova?

| Forza | Cosa pesa | Cosa fa o può fare il sito |
|---|---|---|
| **Spinta** (via dal vecchio) | Troppi fornitori da coordinare, preventivi poco chiari, nessun aiuto dopo la fiera | «Un solo referente», preventivo voce per voce, follow-up incluso |
| **Attrazione** (verso di noi) | Un referente unico, in tedesco per il DACH, risposte rapide | Hero, landing DE, configuratore, WhatsApp |
| **Ansia** (frena) | **Agenzia nuova, nessun progetto reale da mostrare.** «E se sbagliano proprio la mia fiera?» | ⚠️ È la forza più forte. Oggi mitigata solo in parte: persone vere, concept dichiarati come tali, metodo scritto |
| **Abitudine** (frena) | «Ho sempre lavorato con X», oppure lo stand fornito dall'organizzatore | Proporsi anche per un pezzo solo (grafiche, materiali, follow-up) come primo passo a basso rischio |

**Conclusione:** il sito oggi lavora bene su spinta e attrazione. La leva più grande ancora scoperta è **ridurre l'ansia** di chi sceglie un'agenzia senza portfolio.

---

## 4. Albero delle opportunità

```
Più richieste di preventivo qualificate
│
├─ Prima del contatto: «Non so se posso fidarmi di un'agenzia nuova»
│   ├─ Offerta «primo progetto» a basso rischio (check gratuito dei materiali)   ← brief §2.5, da decidere
│   ├─ Esperienze reali di Ennio e Paola (lingue, settori, lavori precedenti)    ← brief §2.5, da compilare
│   └─ Reel e caroselli Instagram come prova delle capacità creative             ← brief §2.5, non ancora fatto
│
├─ Durante la ricerca: «Non trovo chi lavora sulla mia fiera o sede»
│   ├─ Landing Rimini e BolognaFiere                                             ← previste dal brief, non fatte
│   └─ Pagine fiera per i settori dei primi clienti reali
│
├─ Durante la richiesta: «Non so cosa scrivere, ho poche informazioni»
│   ├─ Configuratore che accetta «non lo so ancora»                              ← fatto
│   └─ Misurare dove si abbandona il configuratore                               ← da fare (§6)
│
└─ Dopo la richiesta: «Non so quando e se mi rispondono»
    ├─ Tempo di risposta reale dichiarato (oggi «24 ore», da confermare)
    └─ Chi risponde su WhatsApp e in che orari                                   ← brief, da decidere
```

**Opportunità da affrontare per prima:** «Non so se posso fidarmi di un'agenzia nuova». Ha l'impatto maggiore (è l'ansia del §3), riguarda tutti e tre i segmenti e non richiede sviluppo pesante.

---

## 5. Concorrenza (da completare con una ricerca vera)

| Tipo | Chi | Perché ci sceglierebbero |
|---|---|---|
| **Diretti** | Allestitori e agenzie fieristiche italiane a Milano, Verona, Roma | Un solo referente per stand + comunicazione + follow-up; italiano, inglese e tedesco |
| **Indiretti** | Allestitore del paese d'origine che viaggia in Italia (per il DACH) | Conosciamo fornitori, regole e sedi italiane; costi di trasferta più bassi |
| **Stesso lavoro, altra soluzione** | Stand preallestito dell'organizzatore; fai-da-te con 4–5 fornitori | Grafica, materiali e follow-up anche quando lo stand non è nostro |

Il terzo gruppo è quello che di solito si dimentica, ed è probabilmente il più grande. I nomi dei concorrenti diretti non li ho inseriti: vanno cercati e verificati, non inventati.

**Posizionamento proposto:** non «un altro allestitore», ma **il referente unico per tutta la fiera**: prima, durante e dopo. Nessuno dei concorrenti tipici vende il follow-up come parte del servizio.

---

## 6. Ipotesi da verificare (in ordine di rischio)

Formato: *Crediamo che [azione] per [chi] porti a [risultato]. Lo sapremo quando [segnale].*

| # | Ipotesi | Tipo | Test | Successo se… |
|---|---|---|---|---|
| 1 | Un'offerta «primo progetto» a basso rischio aumenta le richieste da chi non ci conosce | Desiderabilità | Sezione in home per 8 settimane, con tracciamento del clic | Almeno 3 richieste citano l'offerta |
| 2 | Gli espositori DACH cercano «Messestand Italien» e simili, e le landing DE li intercettano | Desiderabilità | Search Console dopo la pubblicazione | Le pagine DE compaiono nelle ricerche entro 8 settimane |
| 3 | Il configuratore a passi converte meglio del vecchio modulo | Usabilità | Evento per ogni passo (§7) | Almeno metà di chi apre il configuratore lo completa |
| 4 | La checklist porta contatti che poi chiedono un preventivo | Valore | Incrocio email checklist ↔ richieste | Almeno 1 contatto su 10 chiede un preventivo entro 3 mesi |
| 5 | Le aziende accettano un primo incarico parziale (solo grafiche o follow-up) | Valore | Domanda diretta nelle prime 5 chiamate | Almeno 3 su 5 dicono di sì |

**Test più economico da fare subito:** parlare con 5 espositori (2 italiani, 2 DACH, 1 organizzatore di eventi) e chiedere com'è andata la **loro ultima fiera**. Non chiedere cosa vorrebbero dal sito: chiedere cosa è successo, cosa li ha fatti arrabbiare, chi hanno chiamato.

---

## 7. Cosa misurare (HEART, solo 2 categorie)

| Categoria | Segnale | Metrica | Stato |
|---|---|---|---|
| **Successo del compito** | Chi apre il configuratore lo completa | % completamento per passo | ✅ evento `quote_step` per ogni passo (da registrare in GA4, vedi configurazione-analytics.md) |
| **Adozione** | Chi arriva trova la strada per il preventivo | Richieste per pagina di partenza | ✅ `lead_source` negli eventi e `pagina_provenienza` nelle email Formspree |

Felicità, coinvolgimento e ritorno per ora non servono: il sito non è un prodotto da usare ogni giorno.

Limite onesto: GA4 misura solo chi accetta i cookie. I numeri saranno **parziali**. Per il conteggio vero delle richieste fa fede Formspree.

---

## 8. Controllo etico

| Domanda | Stato |
|---|---|
| Diciamo qualcosa di falso? | Concept segnati «non un cliente reale», planimetria «esempio illustrativo», nessun numero inventato. Restano da confermare le promesse elencate in verifiche-pre-pubblicazione.md (24 ore, referente in tedesco, servizi eventi) |
| Raccogliamo dati senza permesso? | Analytics solo con consenso; checklist con consenso marketing separato e facoltativo |
| Chi resta escluso? | Contrasto e aree di tocco corretti. La checklist PDF è solo in italiano: chi legge in inglese o tedesco riceve un documento che non capisce |
| Pre-mortem: «Tra un anno il sito ha fatto danni. Cosa è successo?» | Abbiamo promesso «risposta in 24 ore» o «referente in tedesco» e non l'abbiamo mantenuto. **Per questo vanno confermate prima di pubblicare.** |

---

## 9. Prossimi 90 giorni

| Quando | Cosa | Chi decide |
|---|---|---|
| Subito | Confermare i punti di verifiche-pre-pubblicazione.md e pubblicare | Ennio, Paola |
| Settimana 1 | Aggiungere tracciamento passi configuratore e pagina di provenienza | Sviluppo |
| Settimane 1–3 | 5 conversazioni con espositori (§6) | Ennio, Paola |
| Settimana 2 | Decidere l'offerta «primo progetto» e scrivere le esperienze reali dei fondatori | Ennio, Paola |
| Settimane 3–4 | Landing Rimini e BolognaFiere, se le conversazioni confermano l'interesse | Sviluppo |
| Settimana 12 | Prima revisione con i dati: fissare target numerici veri | Tutti |
