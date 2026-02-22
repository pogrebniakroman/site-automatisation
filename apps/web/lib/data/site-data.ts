// ============================================================
// SITE DATA
// Central source of truth for all static content.
// ============================================================

// ─── Services ──────────────────────────────────────────────

export interface Service {
  id: string;
  icon: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  benefits: string[];
  tools: string[];
  timeline: string;
  roiEstimate: string;
  targetAudience: string[];
}

export const SERVICES: Service[] = [
  {
    id: "workflow",
    icon: "⚡",
    title: "Workflow-Automatisierung",
    shortDesc: "Repetitive Prozesse automatisch ausführen — rund um die Uhr, ohne Fehler.",
    fullDesc:
      "Wir analysieren Ihre manuellen Arbeitsabläufe und bauen vollautomatische Workflows mit n8n. Von der Auftragsannahme über Benachrichtigungen bis zur Rechnungsstellung — alles läuft automatisch.",
    benefits: [
      "Bis zu 90% Zeitersparnis bei Routineaufgaben",
      "Keine manuellen Fehler mehr",
      "24/7 Verfügbarkeit ohne Mehrkosten",
      "Skaliert mit Ihrem Wachstum",
    ],
    tools: ["n8n", "Zapier", "Make"],
    timeline: "1–3 Wochen",
    roiEstimate: "3–6 Monate",
    targetAudience: ["Handwerk", "Dienstleister", "Immobilien"],
  },
  {
    id: "dokumente",
    icon: "📄",
    title: "KI-Dokumentenverarbeitung",
    shortDesc: "Rechnungen, Angebote und Verträge automatisch auslesen, prüfen und weiterleiten.",
    fullDesc:
      "Unsere KI liest eingehende Dokumente (PDFs, E-Mail-Anhänge, Scans) aus, extrahiert relevante Daten, prüft auf Korrektheit und leitet sie in Ihr System weiter — vollautomatisch und mit 99%+ Genauigkeit.",
    benefits: [
      "Keine manuelle Dateneingabe mehr",
      "99%+ Erkennungsgenauigkeit",
      "Kompatibel mit allen Dateiformaten",
      "DSGVO-konforme Verarbeitung",
    ],
    tools: ["Claude AI", "OCR", "Supabase"],
    timeline: "2–4 Wochen",
    roiEstimate: "2–4 Monate",
    targetAudience: ["Handwerk", "Steuerberatung", "Immobilien"],
  },
  {
    id: "crm",
    icon: "🔗",
    title: "CRM & System-Integration",
    shortDesc: "Alle Ihre Tools sprechen miteinander — automatisch und in Echtzeit.",
    fullDesc:
      "Wir verbinden Ihr CRM, Buchhaltungssystem, E-Mail-Tool und weitere Anwendungen zu einem nahtlosen Ökosystem. Keine doppelte Datenpflege, keine Inkonsistenzen.",
    benefits: [
      "Einmalige Datenpflege, überall verfügbar",
      "Echtzeit-Synchronisierung",
      "Weniger Softwarekosten durch bessere Nutzung",
      "Schnellere Prozesse durch direkten Datenzugriff",
    ],
    tools: ["REST APIs", "Webhooks", "n8n", "Supabase"],
    timeline: "2–6 Wochen",
    roiEstimate: "3–5 Monate",
    targetAudience: ["Dienstleister", "Immobilien"],
  },
  {
    id: "kundenservice",
    icon: "💬",
    title: "Kundenservice-KI",
    shortDesc: "KI-Chatbot und automatische E-Mail-Antworten für schnellen, professionellen Service.",
    fullDesc:
      "Wir implementieren einen KI-Assistenten, der häufige Kundenanfragen sofort beantwortet, Termine bucht und komplexere Fälle an Ihr Team eskaliert — auf Ihrer Website, per E-Mail oder per WhatsApp.",
    benefits: [
      "Sofortige Antwortzeiten für Kunden",
      "80% weniger Routineanfragen im Team",
      "Konsistente, professionelle Kommunikation",
      "Mehrsprachig verfügbar",
    ],
    tools: ["Claude AI", "WhatsApp", "E-Mail"],
    timeline: "2–4 Wochen",
    roiEstimate: "2–3 Monate",
    targetAudience: ["Dienstleister", "Handwerk", "Immobilien"],
  },
  {
    id: "leadmanagement",
    icon: "🎯",
    title: "Lead-Management-Automatisierung",
    shortDesc: "Eingehende Anfragen automatisch qualifizieren, kategorisieren und nachverfolgen.",
    fullDesc:
      "Kein Lead fällt mehr durchs Raster. Unser KI-System analysiert eingehende Anfragen, bewertet deren Qualität, erstellt personalisierte Angebote und verwaltet die Follow-Up-Sequenz — vollautomatisch.",
    benefits: [
      "Schnellere Reaktionszeiten (unter 5 Minuten)",
      "Höhere Abschlussrate durch besseres Follow-Up",
      "Priorisierung nach Lead-Qualität",
      "Vollständige Nachverfolgung",
    ],
    tools: ["Claude AI", "Supabase", "Resend"],
    timeline: "2–4 Wochen",
    roiEstimate: "1–3 Monate",
    targetAudience: ["Dienstleister", "Handwerk", "Immobilien"],
  },
  {
    id: "reporting",
    icon: "📊",
    title: "Reporting & Analytics",
    shortDesc: "Automatische Berichte und Dashboards — immer aktuell, immer verfügbar.",
    fullDesc:
      "Statt stundenlang Daten zusammenzutragen: Unsere Automatisierung zieht Daten aus allen Quellen, erstellt aussagekräftige Reports und sendet diese automatisch an die richtigen Personen.",
    benefits: [
      "Berichte immer aktuell und fehlerfrei",
      "Spart 3–8 Stunden pro Woche",
      "Datengetriebene Entscheidungen",
      "Individuelle KPIs nach Ihren Bedürfnissen",
    ],
    tools: ["n8n", "Supabase", "Google Sheets", "Resend"],
    timeline: "1–3 Wochen",
    roiEstimate: "2–4 Monate",
    targetAudience: ["Dienstleister", "Handwerk", "Immobilien"],
  },
];

// ─── Case Studies ───────────────────────────────────────────

export interface CaseStudy {
  slug: string;
  title: string;
  client: string;
  industry: "Handwerk" | "Dienstleister" | "Immobilien";
  location: string;
  challenge: string;
  solution: string;
  solutionDetails: string[];
  results: { metric: string; value: string; label: string }[];
  testimonial: { text: string; author: string; role: string };
  services: string[];
  duration: string;
  accentColor: string;
  iconEmoji: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "sanitaer-mueller",
    title: "15 Stunden/Woche gespart — Angebotserstellung vollautomatisiert",
    client: "Sanitärtechnik Müller GmbH",
    industry: "Handwerk",
    location: "München, Bayern",
    challenge:
      "Thomas Müller und sein Team verbrachten täglich 3 Stunden mit der manuellen Erstellung von Angeboten, Auftragsbestätigungen und Rechnungen. Die E-Mail-Flut kostete zusätzlich wertvolle Zeit.",
    solution:
      "Wir haben einen vollautomatischen Angebotsworkflow implementiert, der auf Kundenanfragen per E-Mail reagiert, Angebote auf Basis vorhandener Preistabellen erstellt und diese direkt an den Kunden sendet.",
    solutionDetails: [
      "KI liest eingehende Anfragen aus und klassifiziert den Auftragstyp",
      "Automatische Angebotserstellung aus Vorlagen + Preisdatenbank",
      "Digitale Unterschrift per E-Mail-Link",
      "Automatische Auftragsbestätigung und Terminplanung",
      "Rechnungserstellung nach Auftragsabschluss",
    ],
    results: [
      { metric: "15h", value: "15h", label: "Zeitersparnis pro Woche" },
      { metric: "3x", value: "3x", label: "Mehr Angebote pro Tag" },
      { metric: "94%", value: "94%", label: "Angebotsgenauigkeit" },
      { metric: "€28k", value: "€28k", label: "Jährliche Kostenersparnis" },
    ],
    testimonial: {
      text: "Früher haben wir am Tag 3-4 Angebote schreiben können. Jetzt läuft das automatisch, und wir schaffen 12 pro Tag ohne Mehraufwand. Das hat unser Wachstum enorm beschleunigt.",
      author: "Thomas Müller",
      role: "Geschäftsführer, Sanitärtechnik Müller GmbH",
    },
    services: ["Workflow-Automatisierung", "KI-Dokumentenverarbeitung", "Lead-Management"],
    duration: "3 Wochen Implementierung",
    accentColor: "blue",
    iconEmoji: "🔧",
  },
  {
    slug: "immobilien-schaefer",
    title: "80% weniger Verwaltungsaufwand in der Mieterverwaltung",
    client: "Schäfer Immobilien GmbH",
    industry: "Immobilien",
    location: "Frankfurt, Hessen",
    challenge:
      "Die Verwaltung von 120 Wohneinheiten bedeutete täglich hunderte von E-Mails, manuelle Dokumentenprüfung, Übergabeprotokolle und Nebenkostenabrechnungen — alles per Hand.",
    solution:
      "Komplette Automatisierung der Mieterkommunikation, Dokumentenverarbeitung und Abrechnungsprozesse. Mieteranfragen werden klassifiziert und automatisch beantwortet oder weitergeleitet.",
    solutionDetails: [
      "KI-gestützte Klassifizierung und Bearbeitung von Mieteranfragen",
      "Automatische Dokumentenprüfung bei Ein- und Auszug",
      "Automatisierte Nebenkostenabrechnung",
      "Digitale Übergabeprotokolle mit Fotoerkennung",
      "Automatische Mahnläufe und Zahlungserinnerungen",
    ],
    results: [
      { metric: "80%", value: "80%", label: "Weniger Verwaltungsaufwand" },
      { metric: "2h", value: "2h", label: "Tägliche Zeitersparnis" },
      { metric: "100%", value: "100%", label: "Pünktliche Abrechnungen" },
      { metric: "€35k", value: "€35k", label: "Ersparnis vs. externe Verwaltung" },
    ],
    testimonial: {
      text: "Ich kann jetzt 120 Einheiten mit einem Assistent verwalten, wo früher 2 Vollzeitkräfte nötig waren. Die Automatisierung hat mein Geschäftsmodell komplett verändert.",
      author: "Sandra Schäfer",
      role: "Geschäftsführerin, Schäfer Immobilien GmbH",
    },
    services: ["KI-Dokumentenverarbeitung", "Workflow-Automatisierung", "CRM-Integration"],
    duration: "4 Wochen Implementierung",
    accentColor: "purple",
    iconEmoji: "🏠",
  },
  {
    slug: "beratung-koch",
    title: "Reporting-Automatisierung spart 8 Stunden pro Woche",
    client: "Koch & Partner Unternehmensberatung",
    industry: "Dienstleister",
    location: "Hamburg, Hamburg",
    challenge:
      "Das Beraterteam verbrachte jeden Montag Stunden damit, Daten aus verschiedenen Systemen manuell zusammenzutragen und Kundenberichte zu erstellen. Fehler waren unvermeidlich.",
    solution:
      "Automatisches Reporting-System, das Daten aus CRM, Projektmanagement und Finanzsystem zusammenführt und jeden Montag automatisch kundenspezifische Berichte generiert und versendet.",
    solutionDetails: [
      "Automatische Datensammlung aus 5 verschiedenen Quellen",
      "KI-generierte Zusammenfassungen und Empfehlungen",
      "Individuelle Berichte pro Kunden (PDF + Dashboard)",
      "Automatischer Versand montags um 8:00 Uhr",
      "Abweichungsanalyse mit Handlungsempfehlungen",
    ],
    results: [
      { metric: "8h", value: "8h", label: "Zeitersparnis pro Woche" },
      { metric: "0", value: "0", label: "Manuelle Fehler in Berichten" },
      { metric: "100%", value: "100%", label: "Pünktliche Berichte" },
      { metric: "+22%", value: "+22%", label: "Kundenzufriedenheit" },
    ],
    testimonial: {
      text: "Unsere Kunden bekommen jetzt jeden Montag um 8 Uhr ihren Bericht — automatisch, fehlerfrei und personalisiert. Das hat unsere Professionalität enorm gesteigert.",
      author: "Dr. Peter Koch",
      role: "Geschäftsführender Partner, Koch & Partner",
    },
    services: ["Reporting & Analytics", "CRM-Integration", "Workflow-Automatisierung"],
    duration: "2 Wochen Implementierung",
    accentColor: "green",
    iconEmoji: "📈",
  },
  {
    slug: "elektro-weber",
    title: "Null manuelle Rechnungsfehler — Komplettautomatisierung",
    client: "Weber Elektrotechnik GmbH",
    industry: "Handwerk",
    location: "Stuttgart, Baden-Württemberg",
    challenge:
      "Regelmäßige Fehler in der Rechnungsstellung führten zu Zahlungsverzögerungen und einem aufreibenden Mahnprozess. Das Team verlor wöchentlich 5 Stunden allein mit Rechnungskorrektur.",
    solution:
      "Vollautomatischer Rechnungsworkflow von der Auftragserfassung bis zum Zahlungseingang, inklusive automatischer Mahnläufe und DATEV-Export.",
    solutionDetails: [
      "KI-gestützte Rechnungsprüfung vor dem Versand",
      "Automatischer DATEV-Export für den Steuerberater",
      "Dreistufiger automatischer Mahnprozess",
      "Zahlungseingangs-Monitoring und Benachrichtigung",
      "Integration mit Handwerkersoftware",
    ],
    results: [
      { metric: "0", value: "0", label: "Rechnungsfehler seit Einführung" },
      { metric: "5h", value: "5h", label: "Weniger Aufwand pro Woche" },
      { metric: "-30%", value: "-30%", label: "Kürzere Zahlungszeiten" },
      { metric: "€18k", value: "€18k", label: "Weniger offene Forderungen" },
    ],
    testimonial: {
      text: "Seit der Automatisierung haben wir keine Rechnungsfehler mehr gehabt. Und unser Zahlungseingang hat sich enorm verbessert, weil das Mahnsystem einfach zuverlässig läuft.",
      author: "Klaus Weber",
      role: "Inhaber, Weber Elektrotechnik GmbH",
    },
    services: ["KI-Dokumentenverarbeitung", "Workflow-Automatisierung"],
    duration: "2 Wochen Implementierung",
    accentColor: "orange",
    iconEmoji: "⚡",
  },
];

// ─── Testimonials ───────────────────────────────────────────

export interface Testimonial {
  text: string;
  author: string;
  role: string;
  company: string;
  industry: string;
  rating: number;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    text: "Die Implementierung war in 2 Wochen abgeschlossen und wir sparen seitdem 15 Stunden pro Woche. Absolut professionelles Team, das genau versteht, was kleine Betriebe brauchen.",
    author: "Thomas Müller",
    role: "Geschäftsführer",
    company: "Sanitärtechnik Müller",
    industry: "Handwerk",
    rating: 5,
  },
  {
    text: "Ich war skeptisch, ob KI-Automatisierung für mein Immobilienunternehmen passt. Nach dem ersten Gespräch war klar: das ist genau das, was ich gebraucht habe. 80% weniger Verwaltungsaufwand.",
    author: "Sandra Schäfer",
    role: "Geschäftsführerin",
    company: "Schäfer Immobilien",
    industry: "Immobilien",
    rating: 5,
  },
  {
    text: "Endlich reagiert unser Unternehmen auf Kundenanfragen innerhalb von Minuten statt Stunden. Die KI beantwortet Standard-Anfragen selbst und ich bekomme nur noch die wichtigen Fälle.",
    author: "Maria Hoffmann",
    role: "Inhaberin",
    company: "Hoffmann Reinigungsservice",
    industry: "Dienstleister",
    rating: 5,
  },
];

// ─── Stats ──────────────────────────────────────────────────

export const STATS = [
  { value: "50+", label: "Zufriedene Kunden" },
  { value: "87%", label: "Ø Zeitersparnis" },
  { value: "2–4 Wo.", label: "Implementierung" },
  { value: "€0", label: "Erstberatung" },
];

// ─── Team ───────────────────────────────────────────────────

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  skills: string[];
  emoji: string;
}

export const TEAM: TeamMember[] = [
  {
    name: "Max Steinberg",
    role: "CEO & KI-Stratege",
    bio: "10 Jahre Erfahrung in der Digitalisierung des deutschen Mittelstands. Spezialisiert auf KI-Strategien für KMU.",
    skills: ["KI-Strategie", "n8n", "Claude AI", "Prozessoptimierung"],
    emoji: "👨‍💼",
  },
  {
    name: "Laura Zimmermann",
    role: "Head of Automation Engineering",
    bio: "Expertin für komplexe Workflow-Automatisierungen und System-Integrationen. Hat über 100 Automatisierungsprojekte umgesetzt.",
    skills: ["n8n", "API-Integration", "TypeScript", "Supabase"],
    emoji: "👩‍💻",
  },
  {
    name: "Thomas Richter",
    role: "Business Development",
    bio: "Hilft Unternehmen, das volle Potenzial der Automatisierung zu erkennen. Branchenerfahrung in Handwerk, Immobilien und Dienstleistungen.",
    skills: ["Beratung", "Handwerk", "Immobilien", "Vertrieb"],
    emoji: "🤝",
  },
];

// ─── Process Steps ──────────────────────────────────────────

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Analyse & Beratung",
    description:
      "In einem kostenlosen 30-Minuten-Gespräch analysieren wir Ihre aktuellen Prozesse und identifizieren die größten Automatisierungspotenziale.",
    icon: "🔍",
  },
  {
    step: "02",
    title: "Maßgeschneidertes Konzept",
    description:
      "Wir erstellen einen konkreten Automatisierungsplan mit realistischen Zeitschätzungen, Kostenübersicht und erwartetem ROI.",
    icon: "📋",
  },
  {
    step: "03",
    title: "Schnelle Umsetzung",
    description:
      "Unsere Experten implementieren die Lösung in 1–4 Wochen. Sie werden regelmäßig über den Fortschritt informiert.",
    icon: "⚡",
  },
  {
    step: "04",
    title: "Support & Weiterentwicklung",
    description:
      "Nach dem Start begleiten wir Sie langfristig. Bei Änderungen oder neuen Automatisierungsideen sind wir jederzeit erreichbar.",
    icon: "🛡️",
  },
];

// ─── Industries ─────────────────────────────────────────────

export const INDUSTRIES = [
  {
    id: "handwerk",
    emoji: "🔧",
    title: "Handwerk & Bau",
    description: "Für Sanitärbetriebe, Elektriker, Maler und Bauunternehmen",
    painPoints: [
      "Stundenlanges Angebote schreiben",
      "Rechnungsfehler und Mahnprozesse",
      "Terminplanung per Telefon und E-Mail",
    ],
    solutions: [
      "Automatische Angebotserstellung",
      "Fehlerfreie Rechnungsstellung",
      "Online-Terminbuchung mit Bestätigung",
    ],
    results: "15h/Woche gespart im Schnitt",
    caseStudySlug: "sanitaer-mueller",
  },
  {
    id: "dienstleister",
    emoji: "💼",
    title: "Dienstleister",
    description: "Für Berater, Agenturen, Reinigungsunternehmen und mehr",
    painPoints: [
      "Kundenanfragen zu spät beantwortet",
      "Manuelles Reporting kostet Stunden",
      "CRM und Buchhaltung nicht verbunden",
    ],
    solutions: [
      "KI antwortet in unter 5 Minuten",
      "Automatische wöchentliche Reports",
      "Vollständige Systemintegration",
    ],
    results: "8h/Woche für Reporting gespart",
    caseStudySlug: "beratung-koch",
  },
  {
    id: "immobilien",
    emoji: "🏠",
    title: "Immobilienverwaltung",
    description: "Für Immobilienverwalter, Makler und Eigentümer",
    painPoints: [
      "Hunderte Mieter-E-Mails täglich",
      "Manuelle Nebenkostenabrechnungen",
      "Übergabeprotokolle per Hand",
    ],
    solutions: [
      "KI bearbeitet 80% der Anfragen",
      "Automatische Jahresabrechnungen",
      "Digitale Protokolle mit Fotoerkennung",
    ],
    results: "80% weniger Verwaltungsaufwand",
    caseStudySlug: "immobilien-schaefer",
  },
];

// ─── FAQ ────────────────────────────────────────────────────

export interface FAQ {
  question: string;
  answer: string;
}

export const FAQS: FAQ[] = [
  {
    question: "Wie lange dauert die Implementierung?",
    answer:
      "Die meisten Projekte sind in 1–4 Wochen vollständig implementiert. Einfachere Workflows können innerhalb einer Woche live gehen. Die genaue Dauer besprechen wir im Erstgespräch.",
  },
  {
    question: "Brauche ich technisches Know-how?",
    answer:
      "Nein. Wir übernehmen die komplette technische Umsetzung. Nach der Implementierung erklären wir Ihnen, wie alles funktioniert, und Sie können mit unserer Unterstützung Anpassungen vornehmen.",
  },
  {
    question: "Was kostet die Automatisierung?",
    answer:
      "Die Kosten hängen vom Umfang des Projekts ab. Einfache Workflows starten ab €1.500, komplexere Systeme liegen typischerweise zwischen €3.000 und €15.000. Das Erstgespräch und die Analyse sind kostenlos.",
  },
  {
    question: "Bin ich an einen Vertrag gebunden?",
    answer:
      "Nein. Wir arbeiten projektbasiert und ohne Langzeitverträge. Unser optionaler Support-Service läuft monatlich kündbar.",
  },
  {
    question: "Ist meine Datensicherheit gewährleistet?",
    answer:
      "Ja. Alle Systeme werden DSGVO-konform in Deutschland oder der EU betrieben. Wir arbeiten ausschließlich mit zertifizierten Anbietern und schließen Auftragsverarbeitungsverträge ab.",
  },
  {
    question: "Funktioniert das auch mit meiner bestehenden Software?",
    answer:
      "In den meisten Fällen ja. Wir haben Erfahrung mit über 50 verschiedenen Softwarelösungen. Wenn Ihre Software eine API oder einen Export hat, können wir sie integrieren.",
  },
];

// ─── Trust Logos ────────────────────────────────────────────

export const TRUST_ITEMS = [
  { label: "n8n", description: "Workflow Engine" },
  { label: "Claude AI", description: "KI-Analyse" },
  { label: "Supabase", description: "Datenbank" },
  { label: "Resend", description: "E-Mail" },
  { label: "DSGVO", description: "Konform" },
  { label: "Made in 🇩🇪", description: "Deutschland" },
];
