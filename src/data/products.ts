// Product catalogue. This file is the single source for the storefront AND for the
// prices charged at checkout (functions/api/checkout.ts imports it), so a price can
// never be changed from the browser.
//
// Before launch, for every product:
//   supplierUrl   link to the AliExpress listing (EU warehouse) you order from
//   supplierCents what that listing costs including shipping, in cents
//   image         replace the stand-in photo with a real product photo in
//                 /public/produkte/ and delete the line `symbolbild: true`
//   specs         replace every `null` with the value from the listing; rows that
//                 are still null are not shown on the page

export type Art = 'mask' | 'maskneck' | 'neck' | 'wand' | 'panel' | 'hand' | 'glasses';

export interface Product {
  slug: string;
  title: string;
  short: string;
  priceCents: number;
  collection: 'led-masken' | 'rotlicht-geraete' | 'zubehoer';
  art: Art;
  /** Main picture, shown on cards and first on the product page. */
  image?: string;
  /** Where to crop the picture, as a CSS object-position value. */
  imagePos?: string;
  /** Second picture for the product page (mood or detail). */
  image2?: string;
  /** True while the picture is a stand-in and not a photo of the actual product. */
  symbolbild?: boolean;
  /** Small label on the card, for example "Set". */
  badge?: string;
  /** Wavelengths in nanometres the device emits, shown on the wavelength scale. */
  waves: number[];
  highlights: string[];
  description: string[];
  steps: string[];
  specs: [label: string, value: string | null][];
  included: string[];
  articles: string[];
  supplierUrl: string;
  supplierCents: number | null;
}

const maskSteps = [
  'Gesicht reinigen und gut abtrocknen.',
  'Maske aufsetzen, Augenschutz nutzen und ein Programm wählen.',
  'Nach der Anwendung deine gewohnte Pflege auftragen.',
];

export const products: Product[] = [
  {
    slug: 'led-gesichtsmaske-silikon',
    image: '/bilder/led-maske-rot.jpg',
    image2: '/bilder/gesicht-im-licht.jpg',
    symbolbild: true,
    badge: 'Unser Liebling',
    title: 'LED-Gesichtsmaske aus Silikon',
    short: 'Weiche Maske mit Rot, Nahinfrarot und Blau. Kabellos, mit Timer.',
    priceCents: 9900,
    collection: 'led-masken',
    art: 'mask',
    waves: [415, 633, 830],
    highlights: [
      'Drei Lichtfarben: Rot, Nahinfrarot und Blau',
      'Flexibles Silikon, das sich dem Gesicht anpasst',
      'Kabellos mit Timer, du kannst dich dabei frei bewegen',
    ],
    description: [
      'Die Maske liegt weich auf dem Gesicht und wird mit einem Band am Hinterkopf gehalten. Du wählst eine Lichtfarbe, der Timer schaltet nach dem Programm von selbst ab.',
      'Sie ist ein Kosmetikgerät für deine Pflegeroutine: ein fester Moment am Abend, nach der Reinigung und vor Serum oder Creme. Sie ist kein Medizinprodukt und ersetzt keine ärztliche Behandlung.',
    ],
    steps: maskSteps,
    specs: [
      ['Lichtfarben', 'Rot, Nahinfrarot, Blau'],
      ['Material', 'Silikon'],
      ['Anzahl LEDs', null],
      ['Wellenlängen', null],
      ['Akkulaufzeit', null],
      ['Ladeanschluss', null],
      ['Gewicht', null],
    ],
    included: ['LED-Maske', 'Steuereinheit mit Akku', 'Halteband', 'Ladekabel', 'Anleitung'],
    articles: ['led-maske-farben-bedeutung', 'led-maske-anwendung'],
    supplierUrl: '',
    supplierCents: null,
  },
  {
    slug: 'led-maske-gesicht-hals',
    image: '/bilder/led-maske-gesicht-hals.jpg',
    image2: '/bilder/haut-nah.jpg',
    symbolbild: true,
    badge: 'Gesicht + Hals',
    title: 'LED-Maske für Gesicht und Hals',
    short: 'Maske mit Halsteil, für Gesicht, Hals und Dekolleté in einer Anwendung.',
    priceCents: 12900,
    collection: 'led-masken',
    art: 'maskneck',
    waves: [415, 633, 830],
    highlights: [
      'Gesicht und Hals in einem Durchgang',
      'Halsteil lässt sich abnehmen',
      'Drei Lichtfarben und Timer',
    ],
    description: [
      'Zur Gesichtsmaske gehört ein Halsteil, das du mit wenigen Handgriffen ansetzt. So deckst du Gesicht, Hals und den oberen Teil des Dekolletés in derselben Zeit ab.',
      'Das Set passt zu dir, wenn du den Hals in deiner Pflege genauso ernst nimmst wie das Gesicht. Es ist ein Kosmetikgerät und kein Medizinprodukt.',
    ],
    steps: maskSteps,
    specs: [
      ['Lichtfarben', 'Rot, Nahinfrarot, Blau'],
      ['Material', 'Silikon'],
      ['Anzahl LEDs', null],
      ['Wellenlängen', null],
      ['Akkulaufzeit', null],
      ['Ladeanschluss', null],
      ['Gewicht', null],
    ],
    included: ['LED-Maske', 'Halsteil', 'Steuereinheit mit Akku', 'Haltebänder', 'Ladekabel', 'Anleitung'],
    articles: ['led-maske-kaufen-checkliste', 'led-maske-anwendung'],
    supplierUrl: '',
    supplierCents: null,
  },
  {
    slug: 'led-handmaske',
    image: '/bilder/haende-pflege.jpg',
    image2: '/bilder/creme-textur.jpg',
    symbolbild: true,
    title: 'LED-Handmaske',
    short: 'Handschuhform mit roten und nahinfraroten LEDs für die Handrücken.',
    priceCents: 5900,
    collection: 'led-masken',
    art: 'hand',
    waves: [633, 830],
    highlights: [
      'Für den Handrücken, der im Alltag viel Licht und Wetter abbekommt',
      'Eine Hand nach der anderen, die andere bleibt frei',
      'Rot und Nahinfrarot',
    ],
    description: [
      'Die Handmaske schiebst du wie einen offenen Handschuh über die Hand. Die LEDs sitzen über dem Handrücken.',
      'Sie ergänzt die Gesichtsmaske, wenn du deine Hände in die Pflegeroutine einbeziehen willst. Kosmetikgerät, kein Medizinprodukt.',
    ],
    steps: [
      'Hände waschen und abtrocknen.',
      'Handmaske überziehen und das Programm starten.',
      'Danach Handcreme auftragen.',
    ],
    specs: [
      ['Lichtfarben', 'Rot, Nahinfrarot'],
      ['Material', 'Silikon'],
      ['Anzahl LEDs', null],
      ['Wellenlängen', null],
      ['Stromversorgung', null],
    ],
    included: ['LED-Handmaske', 'Steuereinheit', 'Ladekabel', 'Anleitung'],
    articles: ['led-maske-wellenlaenge', 'led-maske-anwendung'],
    supplierUrl: '',
    supplierCents: null,
  },
  {
    slug: 'rotlicht-handgeraet',
    image: '/bilder/rotlicht-geraet-am-arm.jpg',
    image2: '/bilder/serum-auftragen.jpg',
    symbolbild: true,
    badge: 'Zum Einstieg',
    title: 'Rotlicht-Handgerät',
    short: 'Kleines Gerät für einzelne Partien wie Stirn, Wangen oder Kinn.',
    priceCents: 4900,
    collection: 'rotlicht-geraete',
    art: 'wand',
    waves: [633, 830],
    highlights: ['Gezielt für einzelne Stellen', 'Passt in jede Kulturtasche', 'Rot und Nahinfrarot'],
    description: [
      'Das Handgerät führst du langsam über die Stelle, die du pflegen möchtest, oder hältst es für einige Minuten ruhig darauf.',
      'Es ist der einfachste Einstieg, wenn du Rotlicht ausprobieren willst, ohne gleich eine Maske zu kaufen. Kosmetikgerät, kein Medizinprodukt.',
    ],
    steps: [
      'Haut reinigen und abtrocknen.',
      'Gerät einschalten und nah an die Haut halten, nicht in das Licht blicken.',
      'Nach einigen Minuten zur nächsten Stelle wechseln, danach Pflege auftragen.',
    ],
    specs: [
      ['Lichtfarben', 'Rot, Nahinfrarot'],
      ['Anzahl LEDs', null],
      ['Wellenlängen', null],
      ['Akkulaufzeit', null],
      ['Ladeanschluss', null],
    ],
    included: ['Rotlicht-Handgerät', 'Ladekabel', 'Anleitung'],
    articles: ['rotlicht-zuhause-einsteiger', 'rotlicht-panel-oder-maske'],
    supplierUrl: '',
    supplierCents: null,
  },
  {
    slug: 'rotlicht-panel-tisch',
    image: '/bilder/rotlicht-panel.jpg',
    image2: '/bilder/rotlicht-am-fenster.jpg',
    symbolbild: true,
    title: 'Rotlicht-Panel für den Tisch',
    short: 'Standgerät für größere Flächen: Gesicht, Dekolleté, Schultern oder Beine.',
    priceCents: 11900,
    collection: 'rotlicht-geraete',
    art: 'panel',
    waves: [660, 850],
    highlights: [
      'Größere Fläche als jede Maske',
      'Steht auf dem Tisch, du sitzt davor',
      'Rot und Nahinfrarot, einzeln oder zusammen schaltbar',
    ],
    description: [
      'Das Panel stellst du auf Tisch oder Kommode und setzt dich in dem Abstand davor, den der Hersteller angibt. Es leuchtet eine deutlich größere Fläche aus als eine Maske.',
      'Es passt, wenn du Rotlicht nicht nur im Gesicht nutzen möchtest. Trage dabei die beiliegende Schutzbrille. Kosmetikgerät, kein Medizinprodukt.',
    ],
    steps: [
      'Panel standsicher aufstellen und Schutzbrille aufsetzen.',
      'Im empfohlenen Abstand davor setzen und den Timer starten.',
      'Nach der Anwendung das Gerät abkühlen lassen.',
    ],
    specs: [
      ['Lichtfarben', 'Rot, Nahinfrarot'],
      ['Anzahl LEDs', null],
      ['Wellenlängen', null],
      ['Leistungsaufnahme', null],
      ['Maße', null],
      ['Stromversorgung', 'Netzteil mit EU-Stecker'],
    ],
    included: ['Rotlicht-Panel', 'Standfuß', 'Netzkabel', 'Schutzbrille', 'Anleitung'],
    articles: ['rotlicht-panel-oder-maske', 'rotlicht-zuhause-einsteiger'],
    supplierUrl: '',
    supplierCents: null,
  },
  {
    slug: 'led-hals-dekollete-aufsatz',
    image: '/bilder/portrait-abendlicht.jpg',
    imagePos: '50% 35%',
    image2: '/bilder/led-maske-gesicht-hals.jpg',
    symbolbild: true,
    title: 'LED-Aufsatz für Hals und Dekolleté',
    short: 'Eigenes Teil für Hals und Dekolleté, wenn du schon eine Gesichtsmaske hast.',
    priceCents: 6900,
    collection: 'zubehoer',
    art: 'neck',
    waves: [633, 830],
    highlights: [
      'Liegt wie ein Latz auf Hals und Dekolleté',
      'Eigene Steuereinheit, unabhängig von der Maske nutzbar',
      'Rot und Nahinfrarot',
    ],
    description: [
      'Der Aufsatz wird im Nacken geschlossen und liegt flach auf Hals und Dekolleté auf.',
      'Er ist die passende Ergänzung zur Gesichtsmaske aus Silikon. Kosmetikgerät, kein Medizinprodukt.',
    ],
    steps: [
      'Hals und Dekolleté reinigen und abtrocknen.',
      'Aufsatz anlegen, im Nacken schließen und das Programm starten.',
      'Danach Pflege auftragen.',
    ],
    specs: [
      ['Lichtfarben', 'Rot, Nahinfrarot'],
      ['Material', 'Silikon'],
      ['Anzahl LEDs', null],
      ['Wellenlängen', null],
      ['Stromversorgung', null],
    ],
    included: ['LED-Aufsatz', 'Steuereinheit', 'Ladekabel', 'Anleitung'],
    articles: ['led-maske-kaufen-checkliste', 'led-maske-farben-bedeutung'],
    supplierUrl: '',
    supplierCents: null,
  },
  {
    slug: 'led-schutzbrille',
    image: '/bilder/hand-im-rotlicht.jpg',
    image2: '/bilder/rotlicht-panel.jpg',
    symbolbild: true,
    title: 'Schutzbrille für LED-Anwendungen',
    short: 'Lichtdichter Augenschutz für Maske, Handgerät und Panel.',
    priceCents: 990,
    collection: 'zubehoer',
    art: 'glasses',
    waves: [],
    highlights: ['Schirmt die Augen bei hellen LEDs ab', 'Verstellbares Band', 'Passt unter die meisten Masken'],
    description: [
      'Helle LEDs direkt vor den Augen sind unangenehm. Die Schutzbrille liegt eng an und lässt kaum Licht durch.',
      'Sinnvoll als Ersatz oder für eine zweite Person im Haushalt.',
    ],
    steps: ['Brille aufsetzen und Band anpassen.', 'Gerät erst danach einschalten.'],
    specs: [
      ['Material', null],
      ['Band', 'Verstellbar'],
    ],
    included: ['Schutzbrille'],
    articles: ['led-maske-empfindliche-haut', 'led-maske-anwendung'],
    supplierUrl: '',
    supplierCents: null,
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
