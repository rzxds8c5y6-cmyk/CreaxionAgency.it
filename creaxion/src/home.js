// Testi della home (Fase 2: home riposizionata su fiere ed eventi).
// Le promesse operative sono da confermare con Ennio e Paola prima di pubblicare: vedi docs/verifiche-pre-pubblicazione.md.

// Giorni lavorativi per il preventivo: lasciare null finché il team non conferma un numero.
export const QUOTE_DAYS = null;

const quoteLine = {
  it: (d) => d ? `Preventivo dettagliato entro ${d} giorni lavorativi` : "Preventivo scritto e dettagliato, voce per voce",
  en: (d) => d ? `Detailed quote within ${d} working days` : "A written, itemised quote",
  de: (d) => d ? `Detailliertes Angebot innerhalb von ${d} Werktagen` : "Ein schriftliches, detailliertes Angebot – Position für Position",
  fr: (d) => d ? `Devis détaillé sous ${d} jours ouvrés` : "Un devis écrit et détaillé, poste par poste",
};

export const HOME = {
  it: {
    hero: {
      badge: "Fiere, stand ed eventi aziendali",
      title: "La tua fiera, dall'idea al follow-up.",
      accent: "Un solo referente.",
      sub: "Progettiamo lo stand, prepariamo grafiche e contenuti, organizziamo eventi aziendali e congressi. In italiano, inglese e tedesco.",
      quote: "Richiedi un preventivo",
      whatsapp: "Scrivici su WhatsApp",
    },
    audience: {
      eyebrow: "Per chi lavoriamo",
      title: "Tre tipi di aziende, un solo modo di lavorare.",
      items: [
        ["Aziende che espongono in fiera", "Stand, grafiche, materiali e contatti raccolti: dalla scelta dello spazio al follow-up.", "stand"],
        ["Aziende che organizzano eventi", "Convention, kick-off, congressi e lanci prodotto, anche in più lingue.", "eventi"],
        ["Aziende estere che espongono in Italia", "Da Germania, Svizzera e Austria: un referente in Italia che parla tedesco.", "market_italy"],
      ],
    },
    benefits: {
      eyebrow: "Cosa ricevi lavorando con noi",
      title: "Meno fornitori da coordinare. Più tempo per i tuoi clienti.",
      items: [
        "Un unico referente dal primo contatto al follow-up",
        quoteLine.it(QUOTE_DAYS),
        "Cronoprogramma scritto con tutte le scadenze della fiera",
        "Comunicazione in italiano, inglese e tedesco",
        "Grafiche, stand, stampa e contenuti social coerenti tra loro",
        "Piano di follow-up dei contatti raccolti in fiera",
      ],
    },
    timeline: {
      eyebrow: "Come lavoriamo",
      title: "Dalla prima idea al follow-up, settimana per settimana.",
      text: "Il nostro metodo think. create. convert. applicato a una fiera: ogni fase ha tempi, attività e responsabilità chiare.",
      steps: [
        ["16–12 settimane prima", "Obiettivi, budget, scelta dello spazio, brief.", 0],
        ["12–8 settimane prima", "Concept dello stand, grafiche, piano contenuti.", 1],
        ["8–4 settimane prima", "Produzione, stampa, inviti e promozione pre-fiera.", 1],
        ["4–1 settimane prima", "Logistica, montaggio, materiali per il team.", 1],
        ["In fiera", "Assistenza, contenuti social in diretta, raccolta contatti.", 2],
        ["Entro 48 ore dopo", "Follow-up dei contatti e report.", 2],
      ],
    },
    trust: {
      eyebrow: "Chi c'è dietro",
      title: "Persone vere, lavori veri, esempi dichiarati.",
      text: "Siamo un'agenzia giovane: ti mostriamo chi siamo, per chi abbiamo lavorato e, separatamente, i concept che usiamo per far vedere il nostro approccio.",
      refsTitle: "Referenze cliente",
      refLabel: "Referenza cliente",
      conceptsTitle: "Concept dimostrativi",
      conceptLabel: "Concept dimostrativo – non un cliente reale",
      goal: "Obiettivo", solution: "Soluzione", shows: "Cosa mostra",
      concepts: [
        ["NEXORA", "/clients/nexora.webp", "Dare a un marchio tecnologico un'identità riconoscibile anche da lontano, in fiera.", "Monogramma dinamico e palette aqua-viola, pensati per insegne, ledwall e grafiche di grande formato.", "Come costruiamo un segno che funziona su uno stand."],
        ["ALTURA", "/clients/altura.webp", "Posizionare un marchio premium con un tono sobrio ed elegante.", "Logotipo essenziale con simbolo montano e colori caldi e neutri.", "Come adattiamo stile e materiali a un pubblico di fascia alta."],
        ["VISION", "/clients/vision.webp", "Rendere immediato un marchio legato all'immagine e alla visione.", "Simbolo a otturatore integrato nel nome, leggibile in piccolo e in grande.", "Come un'identità resta coerente su digitale, stampa e allestimento."],
      ],
    },
    faq: {
      eyebrow: "Domande frequenti",
      title: "Prima di contattarci.",
      items: [
        ["Quanto prima dovrei contattarvi?", "L'ideale è 16 settimane prima della fiera: c'è il tempo per obiettivi, progetto, produzione e promozione. Possiamo lavorare anche con tempi più stretti, ma le scelte su spazio, materiali e fornitori diventano più limitate."],
        ["Lavorate in tutta Italia e all'estero?", "Sì. Seguiamo fiere ed eventi in tutta Italia e accompagniamo le aziende italiane anche nelle fiere in Germania. Per le aziende di Germania, Svizzera e Austria coordiniamo la partecipazione alle fiere italiane."],
        ["Seguite anche solo la grafica?", "Sì. Possiamo occuparci solo delle grafiche dello stand, dei materiali stampati o dei contenuti social, anche se lo stand è realizzato da un altro fornitore."],
        ["Quanto costa uno stand?", "Indicativamente, tra 500 e 1.000 € al m², spazio in fiera escluso. Dipende da superficie, tipo di stand (preallestito, personalizzato o su misura), materiali, grafiche, arredi, tecnologie, logistica e servizi in fiera. Per questo partiamo da obiettivi e budget e ti inviamo un preventivo voce per voce."],
        ["Parlate tedesco?", "Sì. Possiamo seguirti in italiano, inglese e tedesco, sia nei contatti sia nei materiali per la fiera."],
      ],
      more: "Approfondisci: quanto costa uno stand",
    },
    cta: {
      title: "Hai una fiera nel 2027?",
      text: "Raccontaci data e padiglione: ti rispondiamo con un piano.",
      quote: "Richiedi un preventivo",
      whatsapp: "WhatsApp",
      email: "Email",
    },
  },

  en: {
    hero: {
      badge: "Trade fairs, stands and corporate events",
      title: "Your trade fair, from first idea to follow-up.",
      accent: "One point of contact.",
      sub: "We design your stand, prepare graphics and content, and organise corporate events and conferences. In Italian, English and German.",
      quote: "Request a quote",
      whatsapp: "Message us on WhatsApp",
    },
    audience: {
      eyebrow: "Who we work for",
      title: "Three kinds of companies, one way of working.",
      items: [
        ["Companies exhibiting at trade fairs", "Stand, graphics, materials and lead capture: from choosing the space to the follow-up.", "stand"],
        ["Companies organising events", "Conventions, kick-offs, conferences and product launches, in more than one language.", "eventi"],
        ["Foreign companies exhibiting in Italy", "From Germany, Switzerland and Austria: one contact in Italy who speaks German.", "market_italy"],
      ],
    },
    benefits: {
      eyebrow: "What you get when you work with us",
      title: "Fewer suppliers to coordinate. More time for your customers.",
      items: [
        "One single contact from first call to follow-up",
        quoteLine.en(QUOTE_DAYS),
        "A written schedule with every trade fair deadline",
        "Communication in Italian, English and German",
        "Graphics, stand, print and social content that match",
        "A follow-up plan for the leads collected at the fair",
      ],
    },
    timeline: {
      eyebrow: "How we work",
      title: "From first idea to follow-up, week by week.",
      text: "Our think. create. convert. method applied to a trade fair: every phase has clear timing, tasks and responsibilities.",
      steps: [
        ["16–12 weeks before", "Goals, budget, choice of space, brief.", 0],
        ["12–8 weeks before", "Stand concept, graphics, content plan.", 1],
        ["8–4 weeks before", "Production, printing, invitations and pre-show promotion.", 1],
        ["4–1 weeks before", "Logistics, build-up, materials for your team.", 1],
        ["At the fair", "On-site support, live social content, lead capture.", 2],
        ["Within 48 hours after", "Lead follow-up and report.", 2],
      ],
    },
    trust: {
      eyebrow: "Who is behind it",
      title: "Real people, real work, clearly labelled examples.",
      text: "We are a young agency: we show you who we are, who we have worked for and, separately, the concepts we use to illustrate our approach.",
      refsTitle: "Client references",
      refLabel: "Client reference",
      conceptsTitle: "Demonstration concepts",
      conceptLabel: "Demonstration concept – not a real client",
      goal: "Goal", solution: "Solution", shows: "What it shows",
      concepts: [
        ["NEXORA", "/clients/nexora.webp", "Give a tech brand an identity that is recognisable from a distance at a trade fair.", "A dynamic monogram and an aqua-violet palette, designed for signage, LED walls and large-format graphics.", "How we build a mark that works on a stand."],
        ["ALTURA", "/clients/altura.webp", "Position a premium brand with a calm, elegant tone.", "A minimal logotype with a mountain symbol and warm, neutral colours.", "How we adapt style and materials to a high-end audience."],
        ["VISION", "/clients/vision.webp", "Make a brand about images and vision instantly readable.", "A shutter symbol built into the name, legible at small and large sizes.", "How an identity stays consistent across digital, print and stand design."],
      ],
    },
    faq: {
      eyebrow: "FAQ",
      title: "Before you get in touch.",
      items: [
        ["How early should I contact you?", "Ideally 16 weeks before the fair: that leaves time for goals, design, production and promotion. We can work with shorter timelines, but choices of space, materials and suppliers become more limited."],
        ["Do you work across Italy and abroad?", "Yes. We handle trade fairs and events all over Italy and also support Italian companies at trade fairs in Germany. For companies from Germany, Switzerland and Austria we coordinate participation in Italian trade fairs."],
        ["Can you handle just the graphics?", "Yes. We can take care of the stand graphics, printed materials or social content only, even if the stand itself is built by another supplier."],
        ["How much does a stand cost?", "As a guide, €500 to €1,000 per m², excluding floor space rental. It depends on floor area, stand type (shell scheme, customised or bespoke), materials, graphics, furniture, technology, logistics and on-site services. That is why we start from your goals and budget and send you an itemised quote."],
        ["Do you speak German?", "Yes. We can work with you in Italian, English and German, both in our communication and in your trade fair materials."],
      ],
      more: "Read more: how much a stand costs",
    },
    cta: {
      title: "Exhibiting at a trade fair in 2027?",
      text: "Tell us the date and hall: we will reply with a plan.",
      quote: "Request a quote",
      whatsapp: "WhatsApp",
      email: "Email",
    },
  },

  de: {
    hero: {
      badge: "Messen, Messestände und Firmenevents",
      title: "Ihr Messeauftritt in Italien – von der Idee bis zum Follow-up.",
      accent: "Ein Ansprechpartner.",
      sub: "Wir planen Ihren Messestand, erstellen Grafiken und Inhalte und organisieren Firmenevents und Kongresse. Auf Italienisch, Englisch und Deutsch.",
      quote: "Angebot anfragen",
      whatsapp: "Schreiben Sie uns auf WhatsApp",
    },
    audience: {
      eyebrow: "Für wen wir arbeiten",
      title: "Drei Arten von Unternehmen, eine Arbeitsweise.",
      items: [
        ["Unternehmen, die auf Messen ausstellen", "Stand, Grafiken, Materialien und Kontakterfassung: von der Flächenwahl bis zum Follow-up.", "stand"],
        ["Unternehmen, die Events organisieren", "Tagungen, Kick-offs, Kongresse und Produktvorstellungen – auch mehrsprachig.", "eventi"],
        ["Ausländische Aussteller in Italien", "Aus Deutschland, der Schweiz und Österreich: ein deutschsprachiger Ansprechpartner in Italien.", "market_italy"],
      ],
    },
    benefits: {
      eyebrow: "Was Sie bei uns bekommen",
      title: "Weniger Dienstleister koordinieren. Mehr Zeit für Ihre Kunden.",
      items: [
        "Ein einziger Ansprechpartner vom ersten Kontakt bis zum Follow-up",
        quoteLine.de(QUOTE_DAYS),
        "Ein schriftlicher Zeitplan mit allen Messefristen",
        "Kommunikation auf Italienisch, Englisch und Deutsch",
        "Grafiken, Stand, Druck und Social-Media-Inhalte aus einem Guss",
        "Ein Follow-up-Plan für die auf der Messe gewonnenen Kontakte",
      ],
    },
    timeline: {
      eyebrow: "So arbeiten wir",
      title: "Von der ersten Idee bis zum Follow-up, Woche für Woche.",
      text: "Unsere Methode think. create. convert. für Ihren Messeauftritt: Jede Phase hat klare Termine, Aufgaben und Zuständigkeiten.",
      steps: [
        ["16–12 Wochen vorher", "Ziele, Budget, Flächenwahl, Briefing.", 0],
        ["12–8 Wochen vorher", "Standkonzept, Grafiken, Content-Plan.", 1],
        ["8–4 Wochen vorher", "Produktion, Druck, Einladungen und Vorab-Promotion.", 1],
        ["4–1 Wochen vorher", "Logistik, Aufbau, Materialien für Ihr Team.", 1],
        ["Auf der Messe", "Betreuung vor Ort, Social-Media-Inhalte live, Kontakterfassung.", 2],
        ["Innerhalb von 48 Stunden danach", "Follow-up der Kontakte und Bericht.", 2],
      ],
    },
    trust: {
      eyebrow: "Wer dahintersteht",
      title: "Echte Menschen, echte Arbeit, klar gekennzeichnete Beispiele.",
      text: "Wir sind eine junge Agentur: Wir zeigen Ihnen, wer wir sind, für wen wir gearbeitet haben und – getrennt davon – die Konzepte, mit denen wir unseren Ansatz veranschaulichen.",
      refsTitle: "Kundenreferenzen",
      refLabel: "Kundenreferenz",
      conceptsTitle: "Demonstrationskonzepte",
      conceptLabel: "Demonstrationskonzept – kein echter Kunde",
      goal: "Ziel", solution: "Lösung", shows: "Was es zeigt",
      concepts: [
        ["NEXORA", "/clients/nexora.webp", "Einer Tech-Marke eine Identität geben, die auf der Messe schon von Weitem erkennbar ist.", "Ein dynamisches Monogramm und eine Aqua-Violett-Palette für Beschilderung, LED-Wände und Großformate.", "Wie wir ein Zeichen entwickeln, das auf einem Messestand funktioniert."],
        ["ALTURA", "/clients/altura.webp", "Eine Premium-Marke mit ruhigem, elegantem Ton positionieren.", "Ein reduziertes Logo mit Bergsymbol und warmen, neutralen Farben.", "Wie wir Stil und Materialien an ein anspruchsvolles Publikum anpassen."],
        ["VISION", "/clients/vision.webp", "Eine Marke rund um Bild und Vision sofort verständlich machen.", "Ein Blendensymbol im Namen, lesbar in kleinen wie großen Formaten.", "Wie eine Identität digital, im Druck und am Stand konsistent bleibt."],
      ],
    },
    faq: {
      eyebrow: "Häufige Fragen",
      title: "Bevor Sie uns kontaktieren.",
      items: [
        ["Wie früh sollte ich Sie kontaktieren?", "Ideal sind 16 Wochen vor der Messe: Dann bleibt Zeit für Ziele, Planung, Produktion und Promotion. Kürzere Fristen sind möglich, aber die Auswahl bei Fläche, Materialien und Dienstleistern wird kleiner."],
        ["Arbeiten Sie in ganz Italien und im Ausland?", "Ja. Wir betreuen Messen und Events in ganz Italien und begleiten italienische Unternehmen auch auf Messen in Deutschland. Für Unternehmen aus Deutschland, der Schweiz und Österreich koordinieren wir die Teilnahme an italienischen Messen."],
        ["Übernehmen Sie auch nur die Grafik?", "Ja. Wir können uns ausschließlich um Standgrafiken, Druckmaterialien oder Social-Media-Inhalte kümmern, auch wenn der Stand von einem anderen Dienstleister gebaut wird."],
        ["Was kostet ein Messestand?", "Als Richtwert 500 bis 1.000 € pro m², ohne Standmiete. Das hängt von Fläche, Standtyp (Systemstand, individualisiert oder maßgefertigt), Materialien, Grafiken, Möbeln, Technik, Logistik und Services vor Ort ab. Deshalb starten wir mit Ihren Zielen und Ihrem Budget und senden Ihnen ein Angebot mit Einzelpositionen."],
        ["Sprechen Sie Deutsch?", "Ja. Wir betreuen Sie auf Italienisch, Englisch und Deutsch – in der Kommunikation ebenso wie bei Ihren Messematerialien."],
      ],
      more: "Mehr dazu: Was ein Messestand kostet",
    },
    cta: {
      title: "Sie stellen 2027 auf einer Messe aus?",
      text: "Nennen Sie uns Termin und Halle: Wir antworten mit einem Plan.",
      quote: "Angebot anfragen",
      whatsapp: "WhatsApp",
      email: "E-Mail",
    },
  },

  fr: {
    hero: {
      badge: "Salons, stands et événements d'entreprise",
      title: "Votre salon, de la première idée au suivi.",
      accent: "Un seul interlocuteur.",
      sub: "Nous concevons votre stand, préparons graphismes et contenus, et organisons événements d'entreprise et congrès. En italien, anglais et allemand.",
      quote: "Demander un devis",
      whatsapp: "Écrivez-nous sur WhatsApp",
    },
    audience: {
      eyebrow: "Pour qui nous travaillons",
      title: "Trois types d'entreprises, une seule façon de travailler.",
      items: [
        ["Entreprises qui exposent sur des salons", "Stand, graphismes, supports et collecte de contacts : du choix de l'espace jusqu'au suivi.", "stand"],
        ["Entreprises qui organisent des événements", "Conventions, kick-off, congrès et lancements de produits, y compris en plusieurs langues.", "eventi"],
        ["Entreprises étrangères qui exposent en Italie", "D'Allemagne, de Suisse et d'Autriche : un interlocuteur en Italie qui parle allemand.", "market_italy"],
      ],
    },
    benefits: {
      eyebrow: "Ce que vous obtenez avec nous",
      title: "Moins de prestataires à coordonner. Plus de temps pour vos clients.",
      items: [
        "Un interlocuteur unique du premier contact jusqu'au suivi",
        quoteLine.fr(QUOTE_DAYS),
        "Un planning écrit avec toutes les échéances du salon",
        "Une communication en italien, anglais et allemand",
        "Graphismes, stand, impression et contenus sociaux cohérents",
        "Un plan de suivi des contacts recueillis sur le salon",
      ],
    },
    timeline: {
      eyebrow: "Notre méthode",
      title: "De la première idée au suivi, semaine après semaine.",
      text: "Notre méthode think. create. convert. appliquée à un salon : chaque phase a des délais, des tâches et des responsabilités clairs.",
      steps: [
        ["16 à 12 semaines avant", "Objectifs, budget, choix de l'espace, brief.", 0],
        ["12 à 8 semaines avant", "Concept du stand, graphismes, plan de contenus.", 1],
        ["8 à 4 semaines avant", "Production, impression, invitations et promotion avant le salon.", 1],
        ["4 à 1 semaines avant", "Logistique, montage, supports pour votre équipe.", 1],
        ["Pendant le salon", "Assistance, contenus sociaux en direct, collecte de contacts.", 2],
        ["Dans les 48 heures après", "Suivi des contacts et rapport.", 2],
      ],
    },
    trust: {
      eyebrow: "Qui sommes-nous",
      title: "De vraies personnes, de vrais travaux, des exemples clairement signalés.",
      text: "Nous sommes une jeune agence : nous vous montrons qui nous sommes, pour qui nous avons travaillé et, séparément, les concepts qui illustrent notre approche.",
      refsTitle: "Références clients",
      refLabel: "Référence client",
      conceptsTitle: "Concepts de démonstration",
      conceptLabel: "Concept de démonstration – pas un vrai client",
      goal: "Objectif", solution: "Solution", shows: "Ce qu'il montre",
      concepts: [
        ["NEXORA", "/clients/nexora.webp", "Donner à une marque tech une identité reconnaissable de loin sur un salon.", "Un monogramme dynamique et une palette aqua-violet, pensés pour la signalétique, les murs LED et les grands formats.", "Comment nous créons un signe qui fonctionne sur un stand."],
        ["ALTURA", "/clients/altura.webp", "Positionner une marque premium avec un ton sobre et élégant.", "Un logotype épuré avec un symbole de montagne et des couleurs chaudes et neutres.", "Comment nous adaptons style et matériaux à un public haut de gamme."],
        ["VISION", "/clients/vision.webp", "Rendre immédiatement lisible une marque liée à l'image et à la vision.", "Un symbole d'obturateur intégré au nom, lisible en petit comme en grand format.", "Comment une identité reste cohérente entre digital, impression et stand."],
      ],
    },
    faq: {
      eyebrow: "Questions fréquentes",
      title: "Avant de nous contacter.",
      items: [
        ["Combien de temps à l'avance faut-il vous contacter ?", "Idéalement 16 semaines avant le salon : cela laisse le temps pour les objectifs, la conception, la production et la promotion. Des délais plus courts sont possibles, mais le choix de l'espace, des matériaux et des prestataires se réduit."],
        ["Travaillez-vous dans toute l'Italie et à l'étranger ?", "Oui. Nous suivons des salons et des événements dans toute l'Italie et accompagnons aussi les entreprises italiennes sur les salons en Allemagne. Pour les entreprises d'Allemagne, de Suisse et d'Autriche, nous coordonnons la participation aux salons italiens."],
        ["Pouvez-vous vous occuper uniquement du graphisme ?", "Oui. Nous pouvons prendre en charge seulement les graphismes du stand, les supports imprimés ou les contenus sociaux, même si le stand est construit par un autre prestataire."],
        ["Combien coûte un stand ?", "À titre indicatif, entre 500 et 1 000 € par m², hors location de surface. Cela dépend de la surface, du type de stand (pré-équipé, personnalisé ou sur mesure), des matériaux, des graphismes, du mobilier, de la technologie, de la logistique et des services sur place. C'est pourquoi nous partons de vos objectifs et de votre budget pour vous envoyer un devis poste par poste."],
        ["Parlez-vous allemand ?", "Oui. Nous pouvons vous accompagner en italien, anglais et allemand, dans nos échanges comme dans vos supports pour le salon."],
      ],
      more: "En savoir plus : combien coûte un stand",
    },
    cta: {
      title: "Vous exposez sur un salon en 2027 ?",
      text: "Indiquez-nous la date et le hall : nous vous répondons avec un plan.",
      quote: "Demander un devis",
      whatsapp: "WhatsApp",
      email: "E-mail",
    },
  },
};

// Schema FAQPage per i dati strutturati della home (usato da scripts/seo.mjs)
export const homeFaqLd = (lang) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: HOME[lang].faq.items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});
