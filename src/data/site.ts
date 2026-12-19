// Einzige Inhaltsquelle der Website (PLAN-WEBSITE-FABLE.md, Abschnitt 13).
// Keine hartcodierten Texte in Komponenten. Einträge mit draft: true werden NIE gerendert.
// Faktenbasis: Plan Abschnitt 2 und 8; Impressums- und Maschinendaten aus dem ersten
// Projekt (Projekte/Website/src/data/site.ts, dokumentierte Übernahme).

export const siteUrl = 'https://www.schreck-kunststofftechnik.de';

export const company = {
  name: 'Schreck Kunststofftechnik GmbH',
  shortName: 'SKT',
  street: 'Wolkersdorfer Straße 28',
  zip: '35099',
  city: 'Burgwald-Bottendorf',
  region: 'Hessen',
  country: 'DE',
  phoneDisplay: '+49 6451 5000-0',
  phoneLink: 'tel:+49645150000',
  faxDisplay: '+49 6451 5000-10',
  email: 'info@schreck-kunststofftechnik.com',
  founded: '1984',
  employees: '14', // Quelle: Unterlagen 2026. Sichtbar auf Über uns erst nach Bestätigung (docs/FRAGEN-SCHRECK.md)
  employeesConfirmed: false,
  // OpenStreetMap Nominatim, Hausnummer 28 (geprüft 19.12.2026). Vorher 51.017/8.832, rund 2 km daneben.
  geo: { latitude: 51.025, longitude: 8.8072 },
  mapsLink:
    'https://www.google.com/maps/search/?api=1&query=Schreck+Kunststofftechnik+Wolkersdorfer+Str.+28+35099+Burgwald',
  instagram: 'https://www.instagram.com/schreck_kunststofftechnik_gmbh/',
};

export const legal = {
  managingDirectors: ['Maximilian Grebe', 'Roman Manz'],
  register: 'Amtsgericht Marburg/Lahn, Handelsregister HRB 3981',
  vatId: 'DE 113086891',
};

export const certificate = {
  norm: 'DIN EN ISO 9001:2015',
  scope: 'Formenbau von der Konstruktion bis zur Serienreife',
  number: '000854.Q/24.R',
  validFrom: '28.06.2024',
  validTo: '27.06.2027',
  authority: 'SKZ-Cert GmbH',
  pdf: '/downloads/iso-9001-zertifikat-2024-2027.pdf',
};

export const industries = [
  'Medizin',
  'Labor',
  'Kosmetik',
  'Verpackung',
  'Filtertechnik',
  'Automobil',
  'Elektronik',
];

export const nav = [
  { label: 'Produkte', href: '/produkte/' },
  { label: 'Über uns', href: '/ueber-uns/' },
  { label: 'Karriere', href: '/karriere/' },
  { label: 'Downloads', href: '/downloads/' },
  { label: 'Kontakt', href: '/kontakt/' },
];

export const hero = {
  // \n = fester Umbruch (Hero rendert mit white-space: pre-line)
  h1: 'Präzisionsformen\nfür Kunststoffteile',
  subline:
    'Von der Produktidee bis zur Serienreife. Schreck entwickelt, fertigt und optimiert Formen für Medizin, Labor, Verpackung und technische Kleinteile.',
  badges: ['Seit 1984', 'ISO 9001:2015 zertifiziert', 'Von der Idee bis zur Serienreife'],
  image: '/images/hero-werkzeug.webp',
  imageMobile: '/images/hero-werkzeug-mobil.webp',
  imageAlt: 'Geöffnetes Spritzgusswerkzeug mit zwei Formhälften und Auswerferstiften',
};

export const trustStrip = [
  { value: 'Seit 1984', label: 'Formenbau aus Hessen' },
  { value: '1.000+', label: 'Formen bis zur Serienreife' },
  { value: '30+', label: 'ausgebildete Lehrlinge' },
  { value: 'ISO 9001', label: 'zertifiziert bis Juni 2027' },
];

export const processIntro =
  'Sieben Schritte, von der Konzeptionierung bis zur Dokumentation: Ihre Form bleibt durchgehend in einer Hand.';

// Die 7 Leistungsschritte aus den Flyern (identischer Wortlaut in allen sechs PDFs).
export const processSteps = [
  {
    title: 'Konzeptionierung',
    text: 'Aus Ihren Zeichnungen, Mustern oder Vorgaben entsteht das Werkzeugkonzept.',
  },
  {
    title: 'Konstruktion',
    text: 'Die Form wird im CAD konstruiert, inklusive Auslegung der Fließwege und Ersatzteile.',
  },
  {
    title: 'Entwicklung',
    text: 'Die Werkzeugkomponenten werden gefertigt und zur einbaufertigen Form montiert.',
  },
  {
    title: 'Abmusterung',
    text: 'Die fertige Form wird auf eigenen Spritzgießmaschinen abgemustert.',
  },
  {
    title: 'Vermessung',
    text: 'Musterteile werden vermessen, die Ergebnisse fließen in die Bewertung ein.',
  },
  {
    title: 'Optimierung',
    text: 'Erkenntnisse aus Abmusterung und Vermessung führen zur optimierten Serienform.',
  },
  {
    title: 'Dokumentation',
    text: 'Sie erhalten die Dokumentation des Werkzeugs zur Serienfreigabe.',
  },
];

// Art. 50 KI-VO: Kennzeichnung je Bild.
// 'bearbeitet': reales Teil aus den SKT-Prospekten, Foto mit KI bearbeitet (Hintergrund, Licht, teils Farbe).
// 'generiert': Abbildung vollständig mit KI erzeugt, kein Vorbild im Prospekt.
export type AiImageKind = 'bearbeitet' | 'generiert';
export const aiBadgeLabel: Record<AiImageKind, string> = {
  bearbeitet: 'KI-bearbeitet',
  generiert: 'KI-generiert',
};

export interface ProductGroup {
  id: string;
  title: string;
  cardTitle: string;
  cardText: string;
  pills: string[];
  intro: string[];
  demands: string[];
  examples: string[];
  examplesLabel: string;
  cardImage: { src: string; width: number; height: number; ai: AiImageKind };
  images: { src: string; alt: string; width: number; height: number; ai: AiImageKind }[];
  pdf: { href: string; label: string };
  note?: string;
  /** Eigene Unterseite /produkte/<id>/. Fehlt das Feld, gibt es nur den Abschnitt auf /produkte/. */
  detail?: ProductDetail;
}

export interface ProductDetail {
  h1: string;
  seoTitle: string;
  seoDescription: string;
  /** Querverweise auf andere Produktgruppen, jeweils mit belegtem Bezug */
  related: { id: string; text: string }[];
}

// Freischalter (Entscheidung Denis 19.12.2026): Produktunterseiten und FAQ bleiben
// ausgeblendet, bis SKT Inhalte geliefert bzw. die FAQ-Antworten freigegeben hat
// (docs/FRAGEN-SCHRECK.md). Solange false: keine Seiten, keine Links, nicht in der Sitemap.
// Beim Freischalten auch functions/index.ts (page_id 101/103/105/107) und public/llms.txt anpassen.
export const productPagesLive = false;
export const faqLive = false;

export const hasProductPage = (g: { detail?: ProductDetail }) => productPagesLive && !!g.detail;

export const productUrl = (g: { id: string; detail?: ProductDetail }) =>
  hasProductPage(g) ? `/produkte/${g.id}/` : `/produkte/#${g.id}`;

export const productGroups: ProductGroup[] = [
  {
    id: 'medizin',
    title: 'Formen für die Medizintechnik',
    cardTitle: 'Medizin',
    cardText:
      'Formen für Einmalspritzen, Schutzkappen und Kleinstteile. Partikelfreiheit und lange Lebensdauer sind dokumentierte Ansprüche.',
    pills: ['Einmalspritzen', 'Schutzkappen', 'Kleinstteile'],
    intro: [
      'Für die Medizintechnik fertigt SKT Formen für Einmalspritzen, Adaptionen, Schutzkappen, Verbindungselemente und Kleinstteile.',
      'Partikelfreiheit, austauschbare Ersatzteile und lange Lebensdauer sind die im Prospekt dokumentierten Ansprüche an diese Formen.',
    ],
    demands: [
      'Reproduzierbare Qualität',
      'Abfallfreie Produktion',
      'Lange Lebensdauer',
      'Austauschbare Ersatzteile',
      'Partikelfreiheit',
      'Wartungsarme Auslegung',
    ],
    examplesLabel: 'Produkte',
    examples: ['Einmalspritzen', 'Adaption', 'Schutzkappen', 'Verbindungselemente', 'Kleinstteile'],
    cardImage: { src: '/images/produkt-medizin-2.webp', width: 1200, height: 900, ai: 'bearbeitet' },
    images: [
      { src: '/images/produkt-medizin-1.webp', alt: 'Transparente Pipettenspitzen mit einer roten Spitze, KI-generierte Abbildung', width: 1086, height: 1448, ai: 'generiert' },
      { src: '/images/produkt-medizin-2.webp', alt: 'Transparente medizinische Kunststoffteile mit Kanüle', width: 1200, height: 900, ai: 'bearbeitet' },
    ],
    pdf: { href: '/downloads/skt-flyer-medizin.pdf', label: 'Prospekt Medizin' },
    detail: {
      h1: 'Spritzgussformen für die Medizintechnik',
      seoTitle: 'Spritzgussformen für die Medizintechnik | Schreck Kunststofftechnik GmbH',
      seoDescription:
        'Formen für Einmalspritzen, Adaptionen, Schutzkappen, Verbindungselemente und Kleinstteile. Ausgelegt auf Partikelfreiheit und lange Lebensdauer.',
      related: [
        { id: 'labor', text: 'Verbindungselemente und Partikelfreiheit gehören auch in der Labortechnik zu den Anforderungen.' },
        { id: 'miniaturteile', text: 'Kleinstteile fertigt SKT auch für andere Branchen, vom Verriegelungspin bis zum Zahnrad.' },
      ],
    },
  },
  {
    id: 'mehrkomponenten',
    title: 'Mehr-Komponenten-Formen',
    cardTitle: 'Mehr-Komponenten-Formen',
    cardText:
      'Formen, die zwei oder mehr Komponenten in einem Werkzeug verbinden. Ausgelegt auf schnelle Zyklen und abfallfreie Produktion.',
    pills: ['Dreiwegehahn', 'Funkschlüssel', 'Einstellrad'],
    intro: [
      'Mehr-Komponenten-Formen verbinden zwei oder mehr Kunststoffkomponenten in einem Werkzeug. SKT legt diese Formen auf reproduzierbare Qualität und abfallfreie Produktion aus.',
      'Belegte Produktbeispiele aus dem Prospekt: Dreiwegehahn, Funkschlüssel und Air-Condition-Einstellrad.',
    ],
    demands: [
      'Reproduzierbare Qualität',
      'Abfallfreie Produktion',
      'Austauschbare Ersatzteile',
      'Schneller Zyklus',
      'Wartungsarme Auslegung',
      'Lange Lebensdauer',
    ],
    examplesLabel: 'Produktbeispiele',
    examples: ['Dreiwegehahn', 'Funkschlüssel', 'Air-Condition-Einstellrad'],
    cardImage: { src: '/images/produkt-mehrkomponenten-1.webp', width: 1200, height: 800, ai: 'bearbeitet' },
    images: [
      { src: '/images/produkt-mehrkomponenten-1.webp', alt: 'Weißes Mehrkomponenten-Kunststoffteil mit blauem Einsatz', width: 1200, height: 800, ai: 'bearbeitet' },
      { src: '/images/produkt-mehrkomponenten-2.webp', alt: 'Blau-weißes Mehrkomponenten-Kunststoffteil im Größenvergleich mit einem Streichholz', width: 1200, height: 800, ai: 'bearbeitet' },
    ],
    pdf: { href: '/downloads/skt-flyer-mehrkomponenten.pdf', label: 'Prospekt Mehr-Komponenten-Formen' },
    detail: {
      h1: 'Mehr-Komponenten-Formen für Kunststoffteile',
      seoTitle: 'Mehr-Komponenten-Formen im Spritzguss | Schreck Kunststofftechnik GmbH',
      seoDescription:
        'Spritzgussformen, die zwei oder mehr Kunststoffkomponenten in einem Werkzeug verbinden. Beispiele: Dreiwegehahn, Funkschlüssel und Air-Condition-Einstellrad.',
      related: [
        { id: 'miniaturteile', text: 'Auch Kleinstartikel entstehen aus zwei Komponenten, zum Beispiel eine künstliche Pupille und eine Wippe.' },
      ],
    },
  },
  {
    id: 'innenanspritzung',
    title: 'Innenanspritzung',
    cardTitle: 'Innenanspritzung',
    cardText:
      'Werkzeuge für Produkte ohne sichtbare Anspritzpunkte. Der Anspritzpunkt liegt im Inneren des Bauteils.',
    pills: ['Verschlusstechnik'],
    intro: [
      'Bei der Innenanspritzung liegt der Anspritzpunkt im Inneren des Bauteils. Das Ergebnis sind Produkte ohne sichtbare Anspritzpunkte.',
      'Belegte Anwendung aus dem Prospekt ist die Verschlusstechnik.',
    ],
    demands: [
      'Höchste Oberflächengüte',
      'Reproduzierbare Maßqualität',
      'Schneller Zyklus',
      'Abfallfreie Produktion',
      'Balancierte Fließwege',
    ],
    examplesLabel: 'Anwendung',
    examples: ['Verschlusstechnik'],
    cardImage: { src: '/images/produkt-innenanspritzung-2.webp', width: 1200, height: 687, ai: 'bearbeitet' },
    images: [
      { src: '/images/produkt-innenanspritzung-1.webp', alt: 'Farbige Kunststofftuben mit schwarzen Verschlüssen, KI-generierte Abbildung', width: 1024, height: 1536, ai: 'generiert' },
      { src: '/images/produkt-innenanspritzung-2.webp', alt: 'Blauer und transparenter Kunststoffbecher für Innenanspritzung', width: 1200, height: 687, ai: 'bearbeitet' },
    ],
    pdf: { href: '/downloads/skt-flyer-innenanspritzung.pdf', label: 'Prospekt Innenanspritzung' },
  },
  {
    id: 'labor',
    title: 'Formen für die Labortechnik',
    cardTitle: 'Labor',
    cardText:
      'Formen für Pipetten, Küvetten, PCR-Gefäße und Filtertechnik. Mit Anforderungen an Partikelfreiheit und balancierte Fließwege.',
    pills: ['Pipetten', 'PCR-Gefäße', 'Küvetten'],
    intro: [
      'Für die Labortechnik fertigt SKT Formen für Pipetten, Küvetten, Verbindungselemente, PCR-Gefäße und Filtertechnik.',
      'Der Prospekt nennt Partikelfreiheit und balancierte Fließwege als zentrale Ansprüche an diese Formen.',
    ],
    demands: [
      'Reproduzierbare Qualität',
      'Schneller Zyklus',
      'Abfallfreie Produktion',
      'Balancierte Fließwege',
      'Austauschbare Ersatzteile',
      'Partikelfreiheit',
      'Wartungsarme Auslegung',
    ],
    examplesLabel: 'Produkte',
    examples: ['Pipetten', 'Küvetten', 'Verbindungselemente', 'PCR-Gefäße', 'Filtertechnik'],
    cardImage: { src: '/images/produkt-labor-1.webp', width: 1200, height: 797, ai: 'bearbeitet' },
    images: [
      { src: '/images/produkt-labor-1.webp', alt: 'Blaue Kunststoffstäbe für Laboranwendungen', width: 1200, height: 797, ai: 'bearbeitet' },
      { src: '/images/produkt-labor-2.webp', alt: 'Transparente Labor-Kunststoffteile aus Spritzguss', width: 900, height: 675, ai: 'bearbeitet' },
    ],
    pdf: { href: '/downloads/skt-flyer-labor.pdf', label: 'Prospekt Labor' },
    detail: {
      h1: 'Spritzgussformen für die Labortechnik',
      seoTitle: 'Spritzgussformen für die Labortechnik | Schreck Kunststofftechnik GmbH',
      seoDescription:
        'Formen für Pipetten, Küvetten, PCR-Gefäße, Verbindungselemente und Filtertechnik. Mit balancierten Fließwegen und Partikelfreiheit, ISO 9001:2015 zertifiziert.',
      related: [
        { id: 'medizin', text: 'Partikelfreiheit und Verbindungselemente sind auch in der Medizintechnik gefragt.' },
      ],
    },
  },
  {
    id: 'miniaturteile',
    title: 'Kleinstartikel-Formen',
    cardTitle: 'Miniaturteile',
    cardText:
      'Formen für Kleinstartikel wie Verriegelungspins, Zahnräder und optische Gehäuse. Auch als Metallumspritzung und in zwei Komponenten.',
    pills: ['Zahnräder', 'Metallumspritzung', 'Optische Gehäuse'],
    intro: [
      'Kleinstartikel-Formen fertigen Bauteile, deren Größe im Prospekt mit einem Streichholz verglichen wird. Reinraumtauglichkeit und optimale Entlüftung gehören zu den dokumentierten Ansprüchen.',
      'Zu den belegten Artikeln zählen Lichtwellenleiter-Stecker (im Prospekt: Optik und Verriegelung), eine künstliche Pupille aus zwei Komponenten und Metallumspritzungen.',
    ],
    demands: [
      'Reproduzierbare Qualität',
      'Austauschbare Ersatzteile',
      'Schneller Zyklus',
      'Wartungsarme Auslegung',
      'Lange Lebensdauer',
      'Optimale Entlüftung',
      'Reinraumtaugliche Form',
    ],
    examplesLabel: 'Artikel',
    examples: [
      'Optik und Verriegelung (Lichtwellenleiter-Stecker)',
      'Verriegelungspin',
      'Künstliche Pupille (zwei Komponenten)',
      'Metallumspritzung',
      'Rollen und Zahnräder',
      'Funktionsteile',
      'Wippe (zwei Komponenten)',
      'Optische Gehäuse',
      'Verriegelungsgehäuse',
      'Clip',
    ],
    cardImage: { src: '/images/produkt-miniaturteile-1.webp', width: 1200, height: 717, ai: 'bearbeitet' },
    images: [
      { src: '/images/produkt-miniaturteile-1.webp', alt: 'Miniaturteil aus weißem Kunststoff neben einem Streichholz', width: 1200, height: 717, ai: 'bearbeitet' },
      { src: '/images/produkt-miniaturteile-2.webp', alt: 'Kleine Kunststoffpräzisionsteile im Größenvergleich mit einem Streichholz', width: 1200, height: 704, ai: 'bearbeitet' },
    ],
    pdf: { href: '/downloads/skt-flyer-miniaturteile.pdf', label: 'Prospekt Miniaturteile' },
    detail: {
      h1: 'Formen für Miniaturteile und Kleinstartikel',
      seoTitle: 'Formen für Miniaturteile und Kleinstartikel | Schreck Kunststofftechnik GmbH',
      seoDescription:
        'Kleinstartikel-Formen für Lichtwellenleiter-Stecker, Verriegelungspins, Zahnräder und optische Gehäuse, auch mit Metallumspritzung. Reinraumtauglich ausgelegt.',
      related: [
        { id: 'mehrkomponenten', text: 'Einige Kleinstartikel bestehen aus zwei Komponenten. Mehr zu Formen für mehrere Komponenten.' },
        { id: 'medizin', text: 'Kleinstteile gehören auch zu den Produkten für die Medizintechnik.' },
      ],
    },
  },
  {
    id: 'verpackung',
    title: 'Formen für die Verpackungstechnik',
    cardTitle: 'Verpackung',
    cardText:
      'Formen für Verschlusstechnik, Schraubkappen und Inlays. Ausgelegt auf schnelle Zyklen und wartungsarmen Betrieb.',
    pills: ['Verschlusstechnik', 'Schraubkappen', 'Inlays'],
    intro: [
      'Für die Verpackungstechnik fertigt SKT Formen für Verschlusstechnik, Schraubkappen und Inlays.',
      'Schnelle Zyklen, abfallfreie Produktion und wartungsarme Auslegung sind die im Prospekt dokumentierten Ansprüche.',
    ],
    demands: [
      'Reproduzierbare Qualität',
      'Abfallfreie Produktion',
      'Austauschbare Ersatzteile',
      'Schneller Zyklus',
      'Wartungsarme Auslegung',
    ],
    examplesLabel: 'Produkte',
    examples: ['Verschlusstechnik', 'Schraubkappen', 'Inlays'],
    cardImage: { src: '/images/produkt-verpackung-1.webp', width: 1200, height: 814, ai: 'bearbeitet' },
    images: [
      { src: '/images/produkt-verpackung-1.webp', alt: 'Schraubkappen, Verschlüsse und Verpackungsteile aus Kunststoff', width: 1200, height: 814, ai: 'bearbeitet' },
      { src: '/images/produkt-verpackung-2.webp', alt: 'Runde Kunststoffdeckel und Verpackungskomponenten', width: 1200, height: 412, ai: 'bearbeitet' },
    ],
    pdf: { href: '/downloads/skt-flyer-verpackung.pdf', label: 'Prospekt Verpackung' },
  },
];

// Art. 50 KI-VO: Hinweis am Seitenende, Badge je Bild (siehe aiBadgeLabel).
export const aiProductNotice = {
  heading: 'Hinweis zu den Produktabbildungen',
  text: 'Die Produktabbildungen zeigen Kunststoffteile aus den SKT-Prospekten. Hintergrund, Beleuchtung und bei einzelnen Teilen die Farbe wurden mit KI bearbeitet. Zwei Abbildungen sind vollständig KI-generiert und entsprechend gekennzeichnet.',
  homepageHint: 'Die Produktabbildungen sind mit KI bearbeitet.',
};

// Reparatur und Schulung vor Ort: belegt über den Leistungskatalog aus Projekt 1
// (capabilities: "Reparatur", "Schulung vor Ort") und das Formular-Anliegen.
export const services = {
  heading: 'Reparatur & Schulung',
  intro: 'Zwei Leistungen, die nach der Serienfreigabe weiterlaufen.',
  items: [
    {
      title: 'Reparatur und Ersatzteile',
      text: 'SKT repariert Spritzgusswerkzeuge und fertigt austauschbare Ersatzteile. Senden Sie Ihre Anfrage mit dem Anliegen Ersatzteile oder Reparatur, gern mit Fotos der Form.',
      image: { src: '/images/reparatur.webp', alt: 'Reparatur eines Spritzgusswerkzeugs bei SKT', width: 1086, height: 1448, position: 'center 15%' },
      cta: { label: 'Reparatur anfragen', href: '/#anfrage' },
    },
    {
      title: 'Schulung vor Ort',
      text: 'SKT schult Ihr Team im Umgang mit der Form, vor Ort in Ihrer Produktion. Termin und Umfang stimmen Sie direkt mit uns ab.',
      // Quellfoto hat viel leeren Wandraum ueber dem Kopf, Position 100% schneidet fast ausschliesslich oben ab
      image: { src: '/images/einweisung.webp', alt: 'Einweisung an der Maschine durch SKT', width: 1086, height: 1448, position: 'center 100%' },
      cta: { label: 'Schulung anfragen', href: '/#anfrage' },
    },
  ],
};

export const montageService = {
  eyebrow: 'Leistung',
  heading: 'Montageservice',
  intro:
    'SKT liefert auf Wunsch nicht nur Einzelteile, sondern einbaufertige Baugruppen. Von der Montage bis zur Endbearbeitung erhalten Sie fertige Komponenten aus einer Hand.',
  points: [
    'Montage von Baugruppen aus Ihren Spritzgussteilen',
    'Entgraten und Endbearbeitung',
  ],
  image: { src: '/images/montageservice.webp', alt: 'Mitarbeiter montiert ein Spritzgusswerkzeug bei SKT', width: 1086, height: 1448 },
  cta: { label: 'Montage anfragen', href: '/#anfrage' },
};

export const machineryShowcase = {
  eyebrow: 'Ausstattung',
  heading: 'Ein Einblick in unseren Maschinenpark',
  intro: 'Vier Stationen auf dem Weg vom Rohteil zur fertigen Form: Fräsen, Drehen, Spritzguss und Senkerodieren.',
  // Modellnamen in der Bildunterschrift erst nach Bestätigung durch SKT (docs/FRAGEN-SCHRECK.md)
  modelsConfirmed: false,
  images: [
    { src: '/images/maschinenpark-fraesen.webp', alt: 'DMG Mori CMX 600 V bei SKT', caption: 'CNC-Fräsen', model: 'DMG Mori CMX 600 V', width: 1086, height: 1448 },
    { src: '/images/maschinenpark-drehen.webp', alt: 'Konventionelle Drehmaschine bei SKT', caption: 'Konventionelle Drehmaschine', width: 1086, height: 1448 },
    { src: '/images/maschinenpark-spritzguss.webp', alt: 'ENGEL Spritzgussmaschine bei SKT', caption: 'Spritzguss', model: 'ENGEL', width: 1086, height: 1448 },
    { src: '/images/maschinenpark-erodieren.webp', alt: 'OPS Ingersoll Gantry Eagle 400 bei SKT', caption: 'Senkerodieren', model: 'OPS Ingersoll Gantry Eagle 400', width: 1086, height: 1448 },
  ],
};

export const aboutTeaser = {
  heading: 'Formenbau aus Burgwald-Bottendorf',
  paragraphs: [
    'Die Schreck Kunststofftechnik GmbH steht seit 1984 für präzisen Werkzeugbau in Kunststoff, Aluminium und Zinkdruckguss. Ein erfahrenes Team begleitet Ihr Werkzeug von der Produktidee über Konstruktion bis zur Serienreife.',
    'Das Qualitätsmanagement ist nach DIN EN ISO 9001:2015 zertifiziert. Kunden kommen aus verschiedenen Industriezweigen, insbesondere aus Medizintechnik, Kosmetik und Verpackungstechnik.',
  ],
  image: { src: '/images/luftbild-skt.webp', alt: 'Luftaufnahme des SKT-Firmengebäudes in Burgwald-Bottendorf', width: 1451, height: 1084 },
};

export const careerTeaser = {
  heading: 'Arbeiten bei SKT',
  text: 'SKT baut Werkzeuge für Kunststoff, Aluminium und Zinkdruckguss in Burgwald-Bottendorf. Initiativbewerbungen aus Ausbildung, Werkzeugbau, Konstruktion und Büro sind jederzeit willkommen.',
};

export const finalCta = {
  heading: 'Projekt besprechen?',
  text: 'Senden Sie Ihre Anfrage mit Zeichnung oder CAD-Daten, rufen Sie an oder schreiben Sie eine E-Mail.',
};

// Multi-Step-Formular (Plan Abschnitt 7)
export const inquiryForm = {
  heading: 'Projekt anfragen',
  intro: 'In drei Schritten zu Ihrer Anfrage.',
  topics: ['Neuwerkzeugbau', 'Spritzgussteile', 'Ersatzteile oder Reparatur', 'Montageservice', 'Sonstiges'],
  privacyNote:
    'Ihre Angaben werden dabei nicht an unseren Server übertragen. Details in der',
};

export interface Job {
  slug: string;
  titel: string;
  umfang: string;
  aufgaben: string[];
  profil: string[];
  benefits: string[];
  ansprechpartner: string;
  draft: boolean;
}

// draft: true wird NIE gerendert. Echte Stellentexte liefert Denis nach (AP-1).
export const jobs: Job[] = [
  {
    slug: 'platzhalter-stelle',
    titel: '[KLÄREN: Titel aus stellenanzeige.png, Datei ist AVIF und muss konvertiert werden]',
    umfang: 'Vollzeit',
    aufgaben: [],
    profil: [],
    benefits: [],
    ansprechpartner: 'info@schreck-kunststofftechnik.com',
    draft: true,
  },
];

export const career = {
  intro: [
    'Bei Schreck Kunststofftechnik arbeiten Sie in einem technischen Umfeld, in dem Genauigkeit, Eigenverantwortung und die Freude an guten Lösungen zählen. Wir entwickeln und fertigen Werkzeuge für Kunststoff, Aluminium und Zinkdruckguss, von der ersten Produktidee bis zur serienreifen Form.',
    'Einstiegsmöglichkeiten gibt es bei uns in verschiedenen Bereichen: in der Ausbildung, in Konstruktion und CAD, im Werkzeugbau und in der Fertigung sowie in kaufmännischen und organisatorischen Aufgaben im Büro.',
    'Auch wenn aktuell keine passende Stelle ausgeschrieben ist, freuen wir uns jederzeit über Initiativbewerbungen von Menschen, die mitdenken, sauber arbeiten und ihre Erfahrung, ihr handwerkliches Können oder ihre Lernbereitschaft einbringen möchten.',
  ],
  initiative: {
    heading: 'Initiativbewerbung',
    text: 'Wenn gerade keine passende Stelle ausgeschrieben ist, können Sie sich trotzdem gern initiativ bewerben. Senden Sie Lebenslauf und ein kurzes Anschreiben per E-Mail.',
    mailSubject: 'Initiativbewerbung',
  },
};

export interface DownloadItem {
  title: string;
  description: string;
  href: string;
  draft?: boolean;
}

export const downloads: DownloadItem[] = [
  { title: 'Prospekt Mehr-Komponenten-Formen', description: 'Formen für zwei und mehr Komponenten, mit Produktbeispielen.', href: '/downloads/skt-flyer-mehrkomponenten.pdf' },
  { title: 'Prospekt Innenanspritzung', description: 'Produkte ohne sichtbare Anspritzpunkte, Anwendung Verschlusstechnik.', href: '/downloads/skt-flyer-innenanspritzung.pdf' },
  { title: 'Prospekt Labor', description: 'Formen für Pipetten, Küvetten, PCR-Gefäße und Filtertechnik.', href: '/downloads/skt-flyer-labor.pdf' },
  { title: 'Prospekt Medizin', description: 'Formen für Einmalspritzen, Schutzkappen und Kleinstteile.', href: '/downloads/skt-flyer-medizin.pdf' },
  { title: 'Prospekt Miniaturteile', description: 'Kleinstartikel-Formen, vom Verriegelungspin bis zum Zahnrad.', href: '/downloads/skt-flyer-miniaturteile.pdf' },
  { title: 'Prospekt Verpackung', description: 'Formen für Verschlusstechnik, Schraubkappen und Inlays.', href: '/downloads/skt-flyer-verpackung.pdf' },
  { title: 'ISO-9001-Zertifikat', description: 'DIN EN ISO 9001:2015, ausgestellt von SKZ-Cert, gültig bis 27.06.2027.', href: '/downloads/iso-9001-zertifikat-2024-2027.pdf' },
  // AVB öffentlich ja/nein ist AP-1-Entscheidung (OFFENE-FRAGEN.md Punkt 4).
  { title: 'Allgemeine Verkaufsbedingungen', description: 'AVB der Schreck Kunststofftechnik GmbH.', href: '/downloads/allgemeine-verkaufsbedingungen.pdf', draft: true },
];

// Maschinenpark Stand 01/2024, übernommen aus Projekt 1. Rendering erst nach
// SKT-Freigabe (AP-1, OFFENE-FRAGEN.md Punkt 6).
export const machinePark = {
  draft: true,
  asOf: 'Stand 01/2024',
  areas: [
    { area: 'Fräsen', entries: ['DMU 80 Mono Block, iTNC 530, 3 Achsen', 'DMG Mori CMX 600 V, 3 Achsen', 'Deckel FP4MK', 'DMU 50 T, TNC 426, 3 Achsen'] },
    { area: 'Drehen', entries: ['Trens'] },
    { area: 'Schleifen', entries: ['Elb Flachschleifmaschine', '2 x Jung Profilschleifmaschinen', 'Moore Koordinatenschleifmaschine', 'MSO Rundschleifmaschine'] },
    { area: 'Senkerodieren', entries: ['OPS Ingersoll Gantry 400', 'OPS Ingersoll Gantry Eagle 400'] },
    { area: 'Spritzgießen', entries: ['ARBURG, 35 t', 'ENGEL ES 200, 2 Komponenten, 80 t'] },
    { area: 'Konstruktion', entries: ['3 x CAD Cimatron', '2 x CAM Cimatron'] },
    { area: 'Qualitätssicherung', entries: ['Werth Profile-Projector', 'Tesa 2-D-Messplatz Micro Hite', 'optisches Messmikroskop, 20-fach', 'Koordinatenmessgerät PIONEER'] },
  ],
};

// VideoSection rendert nur bei Einträgen. Bleibt leer, bis Videos vorliegen.
export const videos: { title: string; src: string }[] = [];

export const aboutPage = {
  paragraphs: [
    'Die Schreck Kunststofftechnik GmbH blickt auf eine langjährige Tradition im Werkzeugbau zurück. Die Wurzeln des Unternehmens reichen bis in das Jahr 1984 zurück, als Hans Schreck das Einzelunternehmen Hans Schreck Kunststofftechnik gründete. Von Beginn an lag der Fokus auf der Entwicklung und Fertigung hochwertiger Werkzeuge für die industrielle Fertigung.',
    'Im Jahr 1991 wurde das Unternehmen in die Schreck Kunststofftechnik GmbH umgewandelt und in das Handelsregister unter HRB 276 beim Amtsgericht Frankenberg eingetragen. Später erfolgte die Änderung des Registereintrags auf HRB 3981 beim Amtsgericht Marburg. Als Gesellschafter wurden Hans Schreck und Ursula Schreck geführt. Mit der Umwandlung in eine GmbH wurde der Grundstein für weiteres Wachstum und eine langfristige Unternehmensentwicklung gelegt.',
    'Im Jahr 2013 trat Erwin Schunke als weiterer Gesellschafter in das Unternehmen ein und beteiligte sich an der Weiterentwicklung der Firma.',
    'Ein bedeutender Schritt in der Unternehmensgeschichte folgte im Jahr 2025: Die Schreck Kunststofftechnik GmbH wurde zu 100 % von den neuen Gesellschaftern Maximilian Grebe und Roman Manz übernommen. Mit der neuen Geschäftsführung wird die langjährige Tradition des Unternehmens fortgeführt und gleichzeitig der Fokus auf Innovation, Qualität und Zukunftsfähigkeit weiter gestärkt.',
    'Heute steht die Schreck Kunststofftechnik GmbH für präzisen Werkzeugbau im Bereich der Kunststoff-, Aluminium- und Zinkdruckgussverarbeitung. Das Leistungsspektrum reicht von der ersten Produktidee über die Entwicklung und Konstruktion bis hin zur Serienreife des Werkzeuges. Neben der Neuanfertigung gehören auch Änderungen, Wartungen und Reparaturen bestehender Werkzeuge zum festen Bestandteil des Leistungsangebots.',
    'Der Kundenstamm umfasst Unternehmen aus verschiedenen Industriezweigen, insbesondere aus den Bereichen Medizintechnik, Kosmetik und Verpackungstechnik. Darüber hinaus realisiert das Unternehmen auch Projekte für zahlreiche weitere Anwendungen der industriellen Fertigung.',
    'Mit jahrzehntelanger Erfahrung, technischem Know-how und einem hohen Qualitätsanspruch versteht sich die Schreck Kunststofftechnik GmbH als zuverlässiger Partner für anspruchsvolle Werkzeuglösungen, von der ersten Idee bis zur erfolgreichen Serienproduktion.',
  ],
  images: {
    aerial: { src: '/images/luftbild-skt.webp', alt: 'Luftaufnahme des SKT-Firmengebäudes', width: 1451, height: 1084 },
    entrance: { src: '/images/skt-eingang.webp', alt: 'Eingang der Schreck Kunststofftechnik GmbH', width: 1200, height: 900 },
    team: { src: '/images/team.webp', alt: 'Das SKT-Team am Standort Burgwald-Bottendorf', width: 800, height: 533 },
  },
};

// Aluminium- und Zinkdruckguss: steht im Seitentitel, ist aber noch nicht erklärt.
// Belegt ist bisher nur der Satz unten. Abschnitt bleibt ausgeblendet, bis SKT die Fragen
// in docs/FRAGEN-SCHRECK.md beantwortet hat. Dann Absätze ergänzen und draft auf false.
export const dieCasting = {
  draft: true,
  eyebrow: 'Druckguss',
  heading: 'Werkzeuge für Aluminium- und Zinkdruckguss',
  paragraphs: [
    'Neben Spritzgusswerkzeugen für Kunststoff baut SKT Werkzeuge für Aluminium- und Zinkdruckguss, ebenfalls von der Produktidee über die Konstruktion bis zur Serienreife.',
  ],
};

// FAQ: nur Antworten, die auf der Website oder in den Prospekten belegt sind.
export const faq = [
  {
    q: 'Wie läuft ein Projekt bei SKT ab?',
    a: 'In sieben Schritten: Konzeptionierung, Konstruktion, Entwicklung, Abmusterung, Vermessung, Optimierung und Dokumentation. Ihre Form bleibt dabei durchgehend in einer Hand, von der ersten Idee bis zur Serienreife.',
    link: { href: '/#ablauf', label: 'Ablauf im Detail' },
  },
  {
    q: 'Welche Unterlagen brauchen Sie für eine Anfrage?',
    a: 'Das Werkzeugkonzept entsteht aus Ihren Zeichnungen, Mustern oder Vorgaben. Hilfreich sind außerdem Angaben zu Stückzahl und Material. Wenn noch nicht alles feststeht, beschreiben Sie Ihr Projekt einfach so genau wie möglich.',
  },
  {
    q: 'Wie schicke ich Zeichnungen oder CAD-Daten?',
    a: 'Das Anfrageformular öffnet eine vorausgefüllte E-Mail in Ihrem E-Mail-Programm. Dort hängen Sie Zeichnungen, CAD-Daten oder Fotos an und senden die E-Mail ab. Möchten Sie vertrauliche Unterlagen auf einem anderen Weg übermitteln, rufen Sie uns an.',
    link: { href: '/#anfrage', label: 'Zum Anfrageformular' },
  },
  {
    q: 'Wird die Form vor dem Serienstart getestet?',
    a: 'Ja. Jede fertige Form wird auf eigenen Spritzgießmaschinen abgemustert. Die Musterteile werden vermessen, die Ergebnisse fließen in die Optimierung zur Serienform ein. Zur Serienfreigabe erhalten Sie die Dokumentation des Werkzeugs.',
  },
  {
    q: 'Repariert SKT auch bestehende Werkzeuge?',
    a: 'Ja. Neben der Neuanfertigung gehören Änderungen, Wartungen und Reparaturen bestehender Werkzeuge zum Leistungsangebot. SKT fertigt außerdem austauschbare Ersatzteile. Fotos der Form helfen bei der ersten Einschätzung.',
    link: { href: '/#reparatur-schulung', label: 'Reparatur und Ersatzteile' },
  },
  {
    q: 'Schult SKT unser Team im Umgang mit der Form?',
    a: 'Ja. SKT schult Ihr Team vor Ort in Ihrer Produktion. Termin und Umfang stimmen Sie direkt mit SKT ab.',
  },
  {
    q: 'Liefert SKT auch montierte Baugruppen?',
    a: 'Auf Wunsch ja. Der Montageservice umfasst die Montage von Baugruppen aus Ihren Spritzgussteilen sowie Entgraten und Endbearbeitung, sodass Sie einbaufertige Komponenten erhalten.',
    link: { href: '/#montageservice', label: 'Mehr zum Montageservice' },
  },
  {
    q: 'Ist SKT zertifiziert?',
    a: 'Ja. Das Qualitätsmanagement ist nach DIN EN ISO 9001:2015 zertifiziert, ausgestellt von der SKZ-Cert GmbH und gültig bis 27.06.2027. Das Zertifikat können Sie als PDF herunterladen.',
    link: { href: '/downloads/iso-9001-zertifikat-2024-2027.pdf', label: 'Zertifikat als PDF' },
  },
];

export const seo = {
  home: {
    title: 'Werkzeugbau für Kunststoff, Aluminium und Zinkdruckguss | Schreck Kunststofftechnik GmbH',
    description:
      'Präziser Werkzeugbau von der Produktidee bis zur Serienreife. Seit 1984 in Burgwald-Bottendorf, ISO 9001:2015 zertifiziert. Projektanfrage per E-Mail, Zeichnungen als Anhang.',
  },
  produkte: {
    title: 'Produkte: Spritzgusswerkzeuge und Formenbau | Schreck Kunststofftechnik GmbH',
    description:
      'Medizin, Mehr-Komponenten-Formen, Innenanspritzung, Labor, Miniaturteile und Verpackung: sechs Produktgruppen im Formenbau, mit Prospekten als PDF.',
  },
  ueberUns: {
    title: 'Über uns: Werkzeugbau seit 1984 | Schreck Kunststofftechnik GmbH',
    description:
      'Die Schreck Kunststofftechnik GmbH steht seit 1984 für präzisen Werkzeugbau in Burgwald-Bottendorf. Kunden aus Medizintechnik, Kosmetik und Verpackungstechnik, ISO 9001:2015 zertifiziert.',
  },
  karriere: {
    title: 'Karriere im Werkzeugbau | Schreck Kunststofftechnik GmbH',
    description:
      'Arbeiten bei SKT in Burgwald-Bottendorf: Stellenangebote und Initiativbewerbung im Werkzeugbau für Kunststoff, Aluminium und Zinkdruckguss.',
  },
  downloads: {
    title: 'Downloads: Prospekte und Zertifikat | Schreck Kunststofftechnik GmbH',
    description:
      'Sechs Produktprospekte und das ISO-9001-Zertifikat als PDF: Mehr-Komponenten-Formen, Innenanspritzung, Labor, Medizin, Miniaturteile, Verpackung.',
  },
  kontakt: {
    title: 'Kontakt und Anfahrt | Schreck Kunststofftechnik GmbH',
    description:
      'Schreck Kunststofftechnik GmbH, Wolkersdorfer Straße 28, 35099 Burgwald-Bottendorf. Telefon +49 6451 5000-0. Anfrage per E-Mail, Zeichnungen als Anhang.',
  },
  faq: {
    title: 'Häufige Fragen zum Formenbau | Schreck Kunststofftechnik GmbH',
    description:
      'Antworten zu Ablauf, Unterlagen, Abmusterung, Reparatur, Schulung und Montageservice bei der Schreck Kunststofftechnik GmbH in Burgwald-Bottendorf.',
  },
  impressum: {
    title: 'Impressum | Schreck Kunststofftechnik GmbH',
    description: 'Impressum der Schreck Kunststofftechnik GmbH, Wolkersdorfer Straße 28, 35099 Burgwald-Bottendorf.',
  },
  datenschutz: {
    title: 'Datenschutzerklärung | Schreck Kunststofftechnik GmbH',
    description: 'Datenschutzerklärung der Schreck Kunststofftechnik GmbH: Hosting, Projektanfrage-Formular, Ihre Rechte.',
  },
  danke: {
    title: 'Anfrage gesendet | Schreck Kunststofftechnik GmbH',
    description: 'Ihre Projektanfrage an die Schreck Kunststofftechnik GmbH wurde übermittelt.',
  },
};
