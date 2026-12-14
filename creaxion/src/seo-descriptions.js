// Editorial bounds, not a search engine ranking requirement.
export const SEO_DESCRIPTION_MIN = 75;
export const SEO_DESCRIPTION_MAX = 155;
const DESCRIPTIONS = {
  "article_cost": {
    "it": "Superficie, progetto, strutture, grafica, trasporto, montaggio e servizi della fiera: le voci che fanno il prezzo di uno stand, spiegate una per una.",
    "en": "Floor space, design, build, graphics, transport, installation and organiser services: what drives exhibition stand cost, explained item by item.",
    "de": "Fläche, Planung, Standbau, Grafik, Transport, Auf- und Abbau, Messeservices: alle Posten, die den Preis eines Messestands bestimmen, einzeln erklärt.",
    "fr": "Surface, conception, structure, graphisme, transport, montage et services du salon : les postes qui font le prix d’un stand, expliqués un par un."
  },
  "fair_artigiano": {
    "it": "Stand per Artigiano in Fiera 2027 a Rho, 4–12 dicembre: progetto, grafica, insegne e allestimento per espositori. Preventivo scritto voce per voce.",
    "en": "Stands for Artigiano in Fiera 2027 in Milan (Rho), 4–12 December: design, graphics, signage and build for exhibitors. Itemised written quote.",
    "de": "Messestand für Artigiano in Fiera 2027 in Mailand (Rho), 4.–12. Dezember: Planung, Grafik, Beschilderung und Standbau. Schriftliches Angebot.",
    "fr": "Stand pour Artigiano in Fiera 2027 à Milan (Rho), 4–12 décembre : conception, graphisme, enseignes et montage pour exposants. Devis détaillé."
  },
  "fair_marmomac": {
    "it": "Stand per Marmomac 2027 a Verona: progettazione, grafica, produzione e logistica per espositori. Richiedi un preventivo a CreaXion.",
    "en": "Exhibition stands for Marmomac 2027 in Verona: design, graphics, production and logistics. Request a quote from CreaXion.",
    "de": "Messestände für Marmomac 2027 in Verona: Planung, Grafik, Produktion und Logistik. Fragen Sie ein Angebot bei CreaXion an.",
    "fr": "Stands pour Marmomac 2027 à Vérone : conception, graphisme, production et logistique. Demandez un devis à CreaXion."
  },
  "fair_fruitlogistica": {
    "it": "Stand per FRUIT LOGISTICA Berlin 2027: progettazione, grafica, produzione e logistica per espositori. Richiedi un preventivo a CreaXion.",
    "en": "Exhibition stands for FRUIT LOGISTICA Berlin 2027: design, graphics, production and logistics. Request a quote from CreaXion.",
    "de": "Messestände für FRUIT LOGISTICA Berlin 2027: Planung, Grafik, Produktion und Logistik. Fragen Sie ein Angebot bei CreaXion an.",
    "fr": "Stands pour FRUIT LOGISTICA Berlin 2027 : conception, graphisme, production et logistique. Demandez un devis à CreaXion."
  },
  "fair_hannovermesse": {
    "it": "Stand per HANNOVER MESSE 2027: progettazione, grafica, produzione e logistica per espositori. Richiedi un preventivo a CreaXion.",
    "en": "Exhibition stands for HANNOVER MESSE 2027: design, graphics, production and logistics. Request a quote from CreaXion.",
    "de": "Messestände für HANNOVER MESSE 2027: Planung, Grafik, Produktion und Logistik. Fragen Sie ein Angebot bei CreaXion an.",
    "fr": "Stands pour HANNOVER MESSE 2027 : conception, graphisme, production et logistique. Demandez un devis à CreaXion."
  },
  "fair_ligna": {
    "it": "Stand per LIGNA Hannover 2027: progettazione, grafica, produzione e logistica per espositori. Richiedi un preventivo a CreaXion.",
    "en": "Exhibition stands for LIGNA Hannover 2027: design, graphics, production and logistics. Request a quote from CreaXion.",
    "de": "Messestände für LIGNA Hannover 2027: Planung, Grafik, Produktion und Logistik. Fragen Sie ein Angebot bei CreaXion an.",
    "fr": "Stands pour LIGNA Hannover 2027 : conception, graphisme, production et logistique. Demandez un devis à CreaXion."
  },
  "fair_itma": {
    "it": "Stand per ITMA Hannover 2027: progettazione, grafica, produzione e logistica per espositori. Richiedi un preventivo a CreaXion.",
    "en": "Exhibition stands for ITMA Hannover 2027: design, graphics, production and logistics. Request a quote from CreaXion.",
    "de": "Messestände für ITMA Hannover 2027: Planung, Grafik, Produktion und Logistik. Fragen Sie ein Angebot bei CreaXion an.",
    "fr": "Stands pour ITMA Hannover 2027 : conception, graphisme, production et logistique. Demandez un devis à CreaXion."
  },
  "fair_agritechnica": {
    "it": "Stand per AGRITECHNICA 2027: progettazione, grafica, produzione e logistica per espositori. Richiedi un preventivo a CreaXion.",
    "en": "Exhibition stands for AGRITECHNICA 2027: design, graphics, production and logistics. Request a quote from CreaXion.",
    "de": "Messestände für AGRITECHNICA 2027: Planung, Grafik, Produktion und Logistik. Fragen Sie ein Angebot bei CreaXion an.",
    "fr": "Stands pour AGRITECHNICA 2027 : conception, graphisme, production et logistique. Demandez un devis à CreaXion."
  },
  "home": {
    "it": "Branding, social, eventi aziendali e stand fieristici con un solo referente. Costruiamo brand che si fanno notare, in italiano, inglese e tedesco.",
    "en": "Branding, social media, corporate events and exhibition stands with one point of contact. We build brands that stand out, in Italian, English and German.",
    "de": "Branding, Social Media, Firmenevents und Messestände in Italien mit einem deutschsprachigen Ansprechpartner. Wir bauen Marken, die auffallen.",
    "fr": "Branding, réseaux sociaux, événements et stands de salon avec un seul interlocuteur. Des marques qui se démarquent, en italien, anglais et allemand."
  },
  "privacy": {
    "it": "Informativa sulla privacy di CreaXion Agency: trattamento dei dati personali, moduli di contatto, cookie e strumenti di misurazione.",
    "en": "CreaXion Agency privacy notice covering personal data, contact forms, cookies and analytics. The full notice is available in Italian."
  },
  "progetti": {
    "fr": "Références clients de CreaXion et scénarios illustratifs de branding, sampling, stands et communication pour présenter nos services."
  },
  "stand": {
    "de": "Individuelle Messestände in Italien und Europa. CreaXion koordiniert Konzeption, Grafik, Produktion, Logistik und Aufbau aus einer Hand.",
    "fr": "Stands sur mesure en Italie et en Europe. CreaXion coordonne conception, graphisme, production, logistique et montage avec un interlocuteur unique."
  },
  "corporate": {
    "fr": "Nous concevons des événements pour entreprises, partenaires et collaborateurs : concept, logistique, communication et coordination opérationnelle."
  },
  "popup": {
    "de": "Temporäre Retail-Konzepte und Ausstattungen für Launches, Markenaktivierungen und Produktpräsentationen. Wir koordinieren Grafik und Produktion.",
    "fr": "Concepts retail et aménagements temporaires pour lancements et activations de marque. CreaXion coordonne graphisme, production et installation."
  },
  "market_italy": {
    "it": "Stand fieristici in Italia per espositori nazionali e internazionali. CreaXion coordina progettazione, comunicazione, produzione e logistica.",
    "en": "Exhibition stands in Italy for domestic and international exhibitors. CreaXion coordinates design, communication, production and logistics.",
    "de": "Messebau in Italien für nationale und internationale Aussteller. CreaXion koordiniert Planung, Kommunikation, Produktion und Logistik.",
    "fr": "Stands en Italie pour exposants nationaux et internationaux. CreaXion coordonne conception, communication, production et logistique."
  },
  "article_budget": {
    "en": "Compare exhibition stand quotations: assess total costs, exclusions and supplier responsibilities before choosing your exhibition partner.",
    "de": "Messebau-Angebote vergleichen: Gesamtkosten, ausgeschlossene Leistungen und Zuständigkeiten prüfen, bevor Sie einen Anbieter auswählen.",
    "fr": "Comparez les devis de stands : évaluez les coûts complets, les exclusions et les responsabilités avant de choisir votre prestataire."
  },
  "fair_sigep": {
    "it": "Stand per SIGEP Rimini 2027: progettazione, grafica, produzione e logistica per espositori. Richiedi un preventivo a CreaXion.",
    "en": "Exhibition stands for SIGEP Rimini 2027: design, graphics, production and logistics coordination. Request a quote from CreaXion.",
    "de": "Messestände für SIGEP Rimini 2027: Planung, Grafik, Produktion und Logistik für Aussteller. Fragen Sie ein Angebot bei CreaXion an.",
    "fr": "Stands pour SIGEP Rimini 2027 : conception, graphisme, production et logistique pour exposants. Demandez un devis à CreaXion."
  },
  "fair_mwc": {
    "it": "Stand per MWC Barcelona 2027: progettazione, grafica, produzione e logistica per espositori. Richiedi un preventivo a CreaXion.",
    "en": "Exhibition stands for MWC Barcelona 2027: design, graphics, production and logistics coordination. Request a quote from CreaXion.",
    "de": "Messestände für MWC Barcelona 2027: Planung, Grafik, Produktion und Logistik für Aussteller. Fragen Sie ein Angebot bei CreaXion an.",
    "fr": "Stands pour MWC Barcelona 2027 : conception, graphisme, production et logistique pour exposants. Demandez un devis à CreaXion."
  },
  "fair_cosmoprof": {
    "it": "Stand per Cosmoprof Bologna 2027: progettazione, grafica, produzione e logistica per espositori. Richiedi un preventivo a CreaXion.",
    "en": "Exhibition stands for Cosmoprof Bologna 2027: design, graphics, production and logistics coordination. Request a quote from CreaXion.",
    "de": "Messestände für Cosmoprof Bologna 2027: Planung, Grafik, Produktion und Logistik für Aussteller. Fragen Sie ein Angebot bei CreaXion an.",
    "fr": "Stands pour Cosmoprof Bologna 2027 : conception, graphisme, production et logistique pour exposants. Demandez un devis à CreaXion."
  },
  "fair_vinitaly": {
    "it": "Stand per Vinitaly Verona 2027: progettazione, grafica, produzione e logistica per espositori. Richiedi un preventivo a CreaXion.",
    "en": "Exhibition stands for Vinitaly Verona 2027: design, graphics, production and logistics coordination. Request a quote from CreaXion.",
    "de": "Messestände für Vinitaly Verona 2027: Planung, Grafik, Produktion und Logistik für Aussteller. Fragen Sie ein Angebot bei CreaXion an.",
    "fr": "Stands pour Vinitaly Verona 2027 : conception, graphisme, production et logistique pour exposants. Demandez un devis à CreaXion."
  },
  "fair_romabar": {
    "it": "Stand per Roma Bar Show 2027: progettazione, grafica, produzione e logistica per espositori. Richiedi un preventivo a CreaXion.",
    "en": "Exhibition stands for Roma Bar Show 2027: design, graphics, production and logistics coordination. Request a quote from CreaXion.",
    "de": "Messestände für Roma Bar Show 2027: Planung, Grafik, Produktion und Logistik für Aussteller. Fragen Sie ein Angebot bei CreaXion an.",
    "fr": "Stands pour Roma Bar Show 2027 : conception, graphisme, production et logistique pour exposants. Demandez un devis à CreaXion."
  },
  "fair_anuga": {
    "it": "Stand per Anuga Köln 2027: progettazione, grafica, produzione e logistica per espositori. Richiedi un preventivo a CreaXion.",
    "en": "Exhibition stands for Anuga Köln 2027: design, graphics, production and logistics coordination. Request a quote from CreaXion.",
    "de": "Messestände für Anuga Köln 2027: Planung, Grafik, Produktion und Logistik für Aussteller. Fragen Sie ein Angebot bei CreaXion an.",
    "fr": "Stands pour Anuga Köln 2027 : conception, graphisme, production et logistique pour exposants. Demandez un devis à CreaXion."
  },
  "fair_sps": {
    "it": "Stand per SPS Nürnberg 2027: progettazione, grafica, produzione e logistica per espositori. Richiedi un preventivo a CreaXion.",
    "en": "Exhibition stands for SPS Nürnberg 2027: design, graphics, production and logistics coordination. Request a quote from CreaXion.",
    "de": "Messestände für SPS Nürnberg 2027: Planung, Grafik, Produktion und Logistik für Aussteller. Fragen Sie ein Angebot bei CreaXion an.",
    "fr": "Stands pour SPS Nürnberg 2027 : conception, graphisme, production et logistique pour exposants. Demandez un devis à CreaXion."
  }
};
// Descrizioni allungate (14/12/2026): almeno 120 caratteri per usare lo spazio del risultato.
const DESCRIPTION_FIXES = {
 "article_brief": {
  "de": "Welche Angaben vor der Angebotsanfrage für einen Messestand wichtig sind: Ziele, Fläche, Exponate, technische Vorgaben und Zuständigkeiten."
 },
 "article_budget": {
  "it": "Come valutare il costo complessivo di uno stand fieristico: voci incluse, esclusioni e responsabilità da chiarire prima di scegliere un fornitore."
 },
 "branding": {
  "en": "Brand strategy, naming, logo and visual identity for businesses that want distinctive, consistent communication, from digital channels to trade fairs."
 },
 "contatti": {
  "it": "Parlaci del tuo progetto di stand, evento o brand: compila il form o contattaci direttamente. Rispondiamo entro 24 ore. San Cesareo, Roma.",
  "en": "Tell us about your stand, event or brand project: use the form or get in touch directly. We reply within 24 hours. San Cesareo, Rome.",
  "fr": "Parlez-nous de votre projet de stand, d’événement ou de marque : formulaire ou contact direct. Réponse sous 24 heures. San Cesareo, Rome."
 },
 "eventi": {
  "it": "Organizziamo eventi aziendali, congressi e stand fieristici in più lingue e in più paesi, con un service a 360 gradi e un solo referente."
 },
 "fair_agritechnica": {
  "en": "Exhibition stands for AGRITECHNICA 2027: design, graphics, production and logistics for exhibitors, with one point of contact. Request a quote.",
  "de": "Messestände für AGRITECHNICA 2027: Planung, Grafik, Produktion und Logistik für Aussteller, mit einem Ansprechpartner. Fragen Sie ein Angebot an.",
  "fr": "Stands pour AGRITECHNICA 2027 : conception, graphisme, production et logistique pour exposants, avec un seul interlocuteur. Demandez un devis."
 },
 "fair_hannovermesse": {
  "en": "Exhibition stands for HANNOVER MESSE 2027: design, graphics, production and logistics for exhibitors, with one point of contact. Request a quote.",
  "de": "Messestände für HANNOVER MESSE 2027: Planung, Grafik, Produktion und Logistik für Aussteller, mit einem Ansprechpartner. Fragen Sie ein Angebot an.",
  "fr": "Stands pour HANNOVER MESSE 2027 : conception, graphisme, production et logistique pour exposants, avec un seul interlocuteur. Demandez un devis."
 },
 "fair_itma": {
  "en": "Exhibition stands for ITMA Hannover 2027: design, graphics, production and logistics for exhibitors, with one point of contact. Request a quote.",
  "de": "Messestände für ITMA Hannover 2027: Planung, Grafik, Produktion und Logistik für Aussteller, mit einem Ansprechpartner. Fragen Sie ein Angebot an.",
  "fr": "Stands pour ITMA Hannover 2027 : conception, graphisme, production et logistique pour exposants, avec un seul interlocuteur. Demandez un devis."
 },
 "fair_ligna": {
  "en": "Exhibition stands for LIGNA Hannover 2027: design, graphics, production and logistics for exhibitors, with one point of contact. Request a quote.",
  "de": "Messestände für LIGNA Hannover 2027: Planung, Grafik, Produktion und Logistik für Aussteller, mit einem Ansprechpartner. Fragen Sie ein Angebot an.",
  "fr": "Stands pour LIGNA Hannover 2027 : conception, graphisme, production et logistique pour exposants, avec un seul interlocuteur. Demandez un devis."
 },
 "fair_marmomac": {
  "fr": "Stands pour Marmomac 2027 à Vérone : conception, graphisme, production et logistique pour exposants, avec un seul interlocuteur. Demandez un devis."
 },
 "magazine": {
  "de": "Praxisleitfäden für Aussteller und Unternehmen: Standplanung, Kosten, Angebote vergleichen, Messevorbereitung und Vertrieb nach der Messe."
 },
 "privacy": {
  "de": "Datenschutzerklärung von CreaXion Agency: welche personenbezogenen Daten wir verarbeiten, wofür und welche Rechte Sie haben (nur auf Italienisch).",
  "fr": "Politique de confidentialité de CreaXion Agency : quelles données personnelles nous traitons, pourquoi et quels sont vos droits (en italien uniquement)."
 },
 "progetti": {
  "de": "Kundenreferenzen von CreaXion und klar gekennzeichnete Beispielszenarien für Branding, Sampling, Messebau und Kommunikation."
 },
 "sampling": {
  "en": "We plan sampling campaigns and field promotions for brands, combining materials, operational coordination and communication under one direction."
 }
};
for (const [k,v] of Object.entries(DESCRIPTION_FIXES)) DESCRIPTIONS[k] = {...DESCRIPTIONS[k], ...v};
export function compactDescription(page,lang,description) { return DESCRIPTIONS[page]?.[lang] || description; }
