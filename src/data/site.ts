// Central settings for the shop. Everything marked PLATZHALTER must be filled in before launch.
// `npm run launch-check` lists what is still open.

export const site = {
  name: 'Licht & Haut',
  url: 'https://lichtundhaut.de',
  tagline: 'LED-Lichtpflege für zu Hause',
  description:
    'LED-Masken und Rotlicht-Geräte für deine Pflegeroutine. Versand aus der EU, 14 Tage Widerrufsrecht.',
  // While false, every page carries a noindex tag so search engines do not list an unfinished shop.
  launched: false,
  shipping: {
    freeFromCents: 4900,
    feeCents: 490,
    countries: ['DE'],
    deliveryText: '4 bis 8 Werktage',
  },
};

export const legal = {
  company: 'PLATZHALTER Firmenname',
  owner: 'PLATZHALTER Vor- und Nachname',
  street: 'PLATZHALTER Straße und Hausnummer',
  city: 'PLATZHALTER PLZ und Ort',
  country: 'Deutschland',
  email: 'PLATZHALTER E-Mail-Adresse',
  phone: 'PLATZHALTER Telefonnummer',
  vatId: 'PLATZHALTER USt-IdNr. oder Hinweis auf Kleinunternehmerregelung',
  weeeNumber: 'PLATZHALTER WEEE-Reg.-Nr.',
};

export const collections = [
  {
    slug: 'led-masken',
    title: 'LED-Masken',
    heading: 'LED-Masken für Gesicht, Hals und Hände',
    intro:
      'Weiche Silikonmasken mit roten, nahinfraroten und blauen LEDs. Aufsetzen, Programm wählen, zehn Minuten zurücklehnen.',
    seoTitle: 'LED-Masken kaufen: Gesicht, Hals und Hände',
    seoDescription:
      'LED-Masken aus Silikon mit Rot, Nahinfrarot und Blau. Kabellos, mit Timer, Versand aus der EU in 4 bis 8 Werktagen.',
  },
  {
    slug: 'rotlicht-geraete',
    title: 'Rotlicht-Geräte',
    heading: 'Rotlicht-Geräte für Gesicht und Körper',
    intro:
      'Ein Handgerät für einzelne Partien und ein Tischpanel für größere Flächen. Für alle, die Rotlicht ohne Maske nutzen möchten.',
    seoTitle: 'Rotlicht-Geräte für zu Hause kaufen',
    seoDescription:
      'Rotlicht-Handgerät und Rotlicht-Panel für die Pflegeroutine zu Hause. Versand aus der EU, 14 Tage Widerrufsrecht.',
  },
  {
    slug: 'zubehoer',
    title: 'Zubehör',
    heading: 'Zubehör für deine LED-Anwendung',
    intro: 'Augenschutz und Ergänzungen, die zur Maske oder zum Panel passen.',
    seoTitle: 'Zubehör für LED-Masken und Rotlicht-Geräte',
    seoDescription:
      'Schutzbrille und Aufsätze für LED-Masken und Rotlicht-Geräte. Passend zu den Geräten von Licht & Haut.',
  },
] as const;

export function euro(cents: number): string {
  return (cents / 100).toLocaleString('de-DE', { style: 'currency', currency: 'EUR' });
}

// Photo credits for the mood pictures in /public/bilder: Unsplash, under the Unsplash
// License (free to use, also commercially). Product pictures in /public/produkte come
// from the suppliers' AliExpress listings.
export const fotos = [
  'Nico Wagemans',
  'Fleur Kaan',
  'Christian Agbede',
  'Mohamed hamdi',
  'Laura Jaeger',
  'Kelsey Curtis',
  'Jocelyn Morales',
  'Nataliya Melnychuk',
  'Julius Toltesi',
  'Salvador Escalante',
  'Mustafi Numann',
];

// Picture for each guide article (file name in /public/bilder).
export const artikelBild: Record<string, string> = {
  'led-maske-farben-bedeutung': 'hand-im-rotlicht',
  'led-maske-anwendung': 'abendroutine-spiegel',
  'guenstige-led-maske-oder-markengeraet': 'creme-weiss',
  'led-maske-wellenlaenge': 'rotlicht-panel',
  'led-maske-empfindliche-haut': 'haut-nah',
  'rotlicht-panel-oder-maske': 'rotlicht-am-fenster',
  'led-maske-kaufen-checkliste': 'serum-auftragen',
  'rotlicht-zuhause-einsteiger': 'gesicht-im-licht',
};
