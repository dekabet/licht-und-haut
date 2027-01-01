// Product catalogue. This file is the single source for the storefront AND for the
// prices charged at checkout (functions/api/checkout.ts imports it), so a price can
// never be changed from the browser.
//
// Every product is tied to one AliExpress listing (supplierUrl). Photos, lights and
// technical data come from that listing, checked on 01.01.2027. "laut Anbieter"
// marks figures taken from the seller's listing and not measured by us.
// Before launch, for every product:
//   - order a sample and confirm the data, the plug and the CE mark
//   - confirm where the listing ships from and how long delivery takes
//   - fill every `null` in specs (rows that are still null are not shown)

export interface Product {
  slug: string;
  title: string;
  short: string;
  priceCents: number;
  collection: 'led-masken' | 'rotlicht-geraete' | 'zubehoer';
  /** Main picture, shown on cards and first on the product page. */
  image?: string;
  /** Where to crop the picture, as a CSS object-position value. */
  imagePos?: string;
  /** Second picture for the product page. */
  image2?: string;
  /** True while the picture is a stand-in and not a photo of the actual product. */
  symbolbild?: boolean;
  /** Small label on the card, for example "Set". */
  badge?: string;
  /** Wavelengths in nanometres the device emits according to the listing. */
  waves: number[];
  highlights: string[];
  description: string[];
  steps: string[];
  specs: [label: string, value: string | null][];
  included: string[];
  articles: string[];
  /** AliExpress listing this product is ordered from. */
  supplierUrl: string;
  /** Listing price in cents on the day it was checked, including shipping to Germany. */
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
    image: '/produkte/led-gesichtsmaske-silikon-1.jpg',
    image2: '/produkte/led-gesichtsmaske-silikon-2.jpg',
    badge: 'Unser Liebling',
    title: 'LED-Gesichtsmaske aus Silikon',
    short: 'Weiche Maske mit sieben Lichtfarben und Nahinfrarot. Wiederaufladbar, mit Steuereinheit.',
    priceCents: 9900,
    collection: 'led-masken',
    waves: [440, 630, 850],
    highlights: [
      'Sieben Lichtfarben von Blau bis Rot, dazu Nahinfrarot',
      'Flexibles Silikon, das sich dem Gesicht anpasst',
      'Wiederaufladbar, mit Steuereinheit am Kabel',
    ],
    description: [
      'Die Maske liegt weich auf dem Gesicht und wird mit Bändern am Hinterkopf gehalten. An der Steuereinheit wählst du Lichtfarbe und Dauer.',
      'Sie ist ein Kosmetikgerät für deine Pflegeroutine: ein fester Moment am Abend, nach der Reinigung und vor Serum oder Creme. Sie ist kein Medizinprodukt und ersetzt keine ärztliche Behandlung.',
    ],
    steps: maskSteps,
    specs: [
      ['Lichtfarben', 'Sieben Farben und Nahinfrarot'],
      ['Wellenlängen', '440 bis 630 nm und 850 nm (laut Anbieter)'],
      ['Anzahl LEDs', '240 (laut Anbieter)'],
      ['Material', 'Silikon'],
      ['Stromversorgung', 'Wiederaufladbar'],
      ['Akkulaufzeit', null],
      ['Gewicht', null],
    ],
    included: ['LED-Maske', 'Steuereinheit', 'Haltebänder', 'Ladekabel', 'Anleitung'],
    articles: ['led-maske-farben-bedeutung', 'led-maske-anwendung'],
    supplierUrl: 'https://de.aliexpress.com/item/1005010225381336.html',
    supplierCents: 5769,
  },
  {
    slug: 'led-maske-gesicht-hals',
    image: '/produkte/led-maske-gesicht-hals-1.jpg',
    image2: '/produkte/led-maske-gesicht-hals-2.jpg',
    badge: 'Gesicht + Hals',
    title: 'LED-Maske für Gesicht und Hals',
    short: 'Silikonmaske mit eigenem Halsteil. Sieben Lichtfarben und Nahinfrarot.',
    priceCents: 12900,
    collection: 'led-masken',
    waves: [450, 625, 850],
    highlights: [
      'Gesichtsmaske und Halsteil im Set',
      'Sieben Lichtfarben, dazu Nahinfrarot',
      'Augenschutz und verstellbare Bänder liegen bei',
    ],
    description: [
      'Zum Set gehören eine Gesichtsmaske und ein Halsteil, die du zusammen oder einzeln trägst. So deckst du Gesicht und Hals in derselben Zeit ab.',
      'Das Set passt zu dir, wenn du den Hals in deiner Pflege genauso ernst nimmst wie das Gesicht. Es ist ein Kosmetikgerät und kein Medizinprodukt.',
    ],
    steps: maskSteps,
    specs: [
      ['Lichtfarben', 'Sieben Farben und Nahinfrarot'],
      ['Wellenlängen', 'Blau 440 bis 465 nm, Rot 620 bis 630 nm, Nahinfrarot 850 nm (laut Anbieter)'],
      ['Anzahl LEDs', '60 im Gesichtsteil, 60 im Halsteil (laut Anbieter)'],
      ['Material', 'Silikon'],
      ['Akkulaufzeit', null],
      ['Gewicht', null],
    ],
    included: ['LED-Maske', 'Halsteil', 'Steuereinheit', 'Haltebänder', 'Augenschutz', 'Ladekabel', 'Beutel'],
    articles: ['led-maske-kaufen-checkliste', 'led-maske-anwendung'],
    supplierUrl: 'https://de.aliexpress.com/item/1005007878938368.html',
    supplierCents: 6999,
  },
  {
    slug: 'rotlicht-handschuh',
    image: '/produkte/rotlicht-handschuh-1.jpg',
    image2: '/produkte/rotlicht-handschuh-2.jpg',
    title: 'Rotlicht-Handschuh',
    short: 'Weiche Hülle für die Hand mit rotem und nahinfrarotem Licht, innen und außen.',
    priceCents: 5900,
    collection: 'led-masken',
    waves: [],
    highlights: [
      'Rotes und nahinfrarotes Licht auf beiden Seiten der Hand',
      'Weiches Material, einfach überziehen',
      'Eine Hand nach der anderen, die andere bleibt frei',
    ],
    description: [
      'Den Handschuh ziehst du wie einen Fäustling über die Hand. Die LEDs sitzen innen auf beiden Seiten.',
      'Er ergänzt die Gesichtsmaske, wenn du deine Hände in die Pflegeroutine einbeziehen willst. Kosmetikgerät, kein Medizinprodukt.',
    ],
    steps: ['Hände waschen und abtrocknen.', 'Handschuh überziehen und einschalten.', 'Danach Handcreme auftragen.'],
    specs: [
      ['Lichtfarben', 'Rot und Nahinfrarot (laut Anbieter)'],
      ['Wellenlängen', null],
      ['Anzahl LEDs', null],
      ['Stromversorgung', 'Netzteil mit Kabelschalter'],
    ],
    included: ['Rotlicht-Handschuh', 'Netzteil', 'Kabel mit Schalter'],
    articles: ['led-maske-wellenlaenge', 'led-maske-anwendung'],
    supplierUrl: 'https://de.aliexpress.com/item/1005007744943008.html',
    supplierCents: 4519,
  },
  {
    slug: 'rotlicht-handgeraet',
    image: '/produkte/rotlicht-handgeraet-1.jpg',
    image2: '/produkte/rotlicht-handgeraet-2.jpg',
    badge: 'Zum Einstieg',
    title: 'Rotlicht-Handgerät',
    short: 'Kleines Gerät aus Edelstahl für einzelne Partien, mit Timer, Etui und Schutzbrille.',
    priceCents: 4900,
    collection: 'rotlicht-geraete',
    waves: [460, 630, 660, 850, 900],
    highlights: [
      'Fünf LEDs mit Blau, Rot und Nahinfrarot',
      'Schaltet nach fünf Minuten von selbst ab',
      'Mit Etui und Schutzbrille',
    ],
    description: [
      'Das Handgerät hältst du für einige Minuten nah an die Stelle, die du pflegen möchtest. Der Timer schaltet es nach fünf Minuten ab.',
      'Es ist der einfachste Einstieg, wenn du Rotlicht ausprobieren willst, ohne gleich eine Maske zu kaufen. Kosmetikgerät, kein Medizinprodukt.',
    ],
    steps: [
      'Haut reinigen und abtrocknen.',
      'Schutzbrille aufsetzen, Gerät einschalten und nah an die Haut halten.',
      'Nach fünf Minuten zur nächsten Stelle wechseln, danach Pflege auftragen.',
    ],
    specs: [
      ['Lichtfarben', 'Blau, Rot, Nahinfrarot'],
      ['Wellenlängen', '460, 630, 660, 850 und 900 nm (laut Anbieter)'],
      ['Anzahl LEDs', '5 (laut Anbieter)'],
      ['Material', 'Edelstahl (laut Anbieter)'],
      ['Gewicht', '200 g (laut Anbieter)'],
      ['Timer', '5 Minuten'],
      ['Ladeanschluss', null],
    ],
    included: ['Rotlicht-Handgerät', 'Etui', 'Schutzbrille', 'Ladekabel'],
    articles: ['rotlicht-zuhause-einsteiger', 'rotlicht-panel-oder-maske'],
    supplierUrl: 'https://de.aliexpress.com/item/1005013760573264.html',
    supplierCents: 3659,
  },
  {
    slug: 'rotlicht-lampe-standfuss',
    image: '/produkte/rotlicht-lampe-standfuss-1.jpg',
    image2: '/produkte/rotlicht-lampe-standfuss-2.jpg',
    title: 'Rotlicht-Lampe mit Standfuß',
    short: 'Panel auf höhenverstellbarem Standfuß für größere Flächen, mit Timer und Fernbedienung am Kabel.',
    priceCents: 11900,
    collection: 'rotlicht-geraete',
    waves: [660, 850],
    highlights: [
      'Größere Fläche als jede Maske',
      'Höhe und Neigung lassen sich einstellen',
      'Rot und Nahinfrarot, fünf Helligkeitsstufen und Timer',
    ],
    description: [
      'Die Lampe steht auf einem Standfuß neben Sofa, Bett oder Yogamatte. Du stellst Höhe und Neigung ein und setzt oder legst dich in dem Abstand davor, den der Hersteller angibt.',
      'Sie passt, wenn du Rotlicht nicht nur im Gesicht nutzen möchtest. Trage dabei einen Augenschutz. Kosmetikgerät, kein Medizinprodukt.',
    ],
    steps: [
      'Lampe standsicher aufstellen und Augenschutz aufsetzen.',
      'Höhe und Neigung einstellen, Helligkeit und Timer wählen.',
      'Nach der Anwendung das Gerät abkühlen lassen.',
    ],
    specs: [
      ['Lichtfarben', 'Rot, Nahinfrarot'],
      ['Wellenlängen', '660 und 850 nm (laut Anbieter)'],
      ['Anzahl LEDs', '126 (laut Anbieter)'],
      ['Helligkeit', '5 Stufen'],
      ['Timer', 'Ja, mit automatischer Abschaltung'],
      ['Maße', null],
      ['Stromversorgung', null],
    ],
    included: ['Rotlicht-Panel', 'Standfuß mit Stange', 'Kabel mit Bedienteil', 'Schlafmaske als Augenschutz'],
    articles: ['rotlicht-panel-oder-maske', 'rotlicht-zuhause-einsteiger'],
    supplierUrl: 'https://de.aliexpress.com/item/1005012393185707.html',
    supplierCents: 4779,
  },
  {
    slug: 'led-halsgeraet',
    image: '/produkte/led-halsgeraet-1.jpg',
    title: 'LED-Gerät für den Hals',
    short: 'Leichtes Gerät, das am Hals anliegt. Sieben Lichtfarben, kabellos.',
    priceCents: 6900,
    collection: 'zubehoer',
    waves: [],
    highlights: [
      'Liegt vorn am Hals an und lässt die Hände frei',
      'Sieben Lichtfarben, Stärke einstellbar',
      'Kabellos, lädt über USB-C',
    ],
    description: [
      'Das Gerät legst du vorn um den Hals. Du wählst eine Lichtfarbe und die Stärke, der Timer schaltet es ab.',
      'Es ist die passende Ergänzung zur Gesichtsmaske, wenn du den Hals einzeln pflegen möchtest. Kosmetikgerät, kein Medizinprodukt.',
    ],
    steps: [
      'Hals reinigen und abtrocknen.',
      'Gerät anlegen, Lichtfarbe wählen und starten.',
      'Danach Pflege auftragen.',
    ],
    specs: [
      ['Lichtfarben', 'Sieben Farben'],
      ['Wellenlängen', null],
      ['Akku', '400 mAh (laut Anbieter)'],
      ['Ladezeit', 'etwa 2 Stunden (laut Anbieter)'],
      ['Laufzeit', '2 bis 3 Stunden (laut Anbieter)'],
      ['Ladeanschluss', 'USB-C'],
    ],
    included: ['LED-Gerät für den Hals', 'Ladekabel', 'Anleitung'],
    articles: ['led-maske-kaufen-checkliste', 'led-maske-farben-bedeutung'],
    supplierUrl: 'https://de.aliexpress.com/item/1005009984512827.html',
    supplierCents: 2639,
  },
  {
    slug: 'led-schutzbrille',
    image: '/produkte/led-schutzbrille-1.jpg',
    image2: '/produkte/led-schutzbrille-2.jpg',
    title: 'Schutzbrille für LED-Anwendungen',
    short: 'Lichtdichter Augenschutz mit verstellbarem Band für Maske, Handgerät und Lampe.',
    priceCents: 990,
    collection: 'zubehoer',
    waves: [],
    highlights: ['Schirmt die Augen bei hellen LEDs ab', 'Verstellbares Band', 'Klein genug für unter die Maske'],
    description: [
      'Helle LEDs direkt vor den Augen sind unangenehm. Die Augenschalen liegen eng an und lassen kaum Licht durch.',
      'Sinnvoll als Ersatz oder für eine zweite Person im Haushalt.',
    ],
    steps: ['Brille aufsetzen und Band anpassen.', 'Gerät erst danach einschalten.'],
    specs: [
      ['Band', 'Verstellbar'],
      ['Material', null],
    ],
    included: ['Schutzbrille'],
    articles: ['led-maske-empfindliche-haut', 'led-maske-anwendung'],
    supplierUrl: 'https://de.aliexpress.com/item/1005008735132849.html',
    supplierCents: 439,
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
