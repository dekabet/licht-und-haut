// Central settings for the site. Everything marked PLATZHALTER must be filled in before launch.
// `npm run launch-check` lists what is still open.

export const site = {
  name: 'Lichtroutine',
  url: 'https://lichtroutine.de',
  tagline: 'LED-Lichtpflege für zu Hause',
  description:
    'LED-Masken und Rotlicht-Geräte für deine Pflegeroutine: sieben Geräte mit Lichtfarben, Daten und Preis, dazu ein ehrlicher Ratgeber.',
  // While false, every page carries a noindex tag so search engines do not list an unfinished site.
  launched: false,
};

// The partner shop the buy buttons lead to. We earn a commission on purchases made
// through these links; we do not sell, ship or take payment ourselves.
export const partner = {
  shop: 'AliExpress',
  // Tracking link pattern from the affiliate programme, with {url} where the encoded
  // address of the offer goes, for example
  // 'https://www.awin1.com/cread.php?awinmid=111&awinaffid=222&ued={url}'.
  // While empty, the buttons link straight to the offer and no commission is earned.
  linkTemplate: '',
  // Day the prices in products.ts were read at the partner shop.
  priceChecked: '1. Januar 2027',
};

export function partnerLink(url: string): string {
  return partner.linkTemplate ? partner.linkTemplate.replace('{url}', encodeURIComponent(url)) : url;
}

// Attributes every partner link carries: opens in a new tab and is marked as paid for search engines.
export const partnerRel = 'sponsored nofollow noopener';

// Taken on 02.01.2027 from the legal notice of seeberger-solutions.com, the owner's own
// site. The Florida register itself was not re-read that day.
export const legal = {
  company: 'Seeberger Solutions LLC',
  form: 'Limited Liability Company nach dem Recht des US-Bundesstaats Florida',
  owner: 'Kevin Seeberger',
  street: '2880W Oakland Park Blvd, Suite 225C',
  city: 'Oakland Park, FL 33311',
  country: 'Vereinigte Staaten von Amerika',
  register: 'Florida Department of State, Division of Corporations, Document Number L21000381765, eingetragen am 25. August 2021',
  // Follows the domain in site.url. Needs Cloudflare Email Routing on that domain,
  // forwarding kontakt@ to the owner's mailbox, before launch.
  email: `kontakt@${new URL(site.url).hostname}`,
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
      'LED-Masken aus Silikon mit Rot, Nahinfrarot und Blau im Überblick: Lichtfarben, Daten, Preis und der Link zum Angebot.',
  },
  {
    slug: 'rotlicht-geraete',
    title: 'Rotlicht-Geräte',
    heading: 'Rotlicht-Geräte für Gesicht und Körper',
    intro:
      'Ein Handgerät für einzelne Partien und ein Tischpanel für größere Flächen. Für alle, die Rotlicht ohne Maske nutzen möchten.',
    seoTitle: 'Rotlicht-Geräte für zu Hause kaufen',
    seoDescription:
      'Rotlicht-Handgerät und Rotlicht-Lampe für die Pflegeroutine zu Hause: Lichtfarben, Daten, Preis und der Link zum Angebot.',
  },
  {
    slug: 'zubehoer',
    title: 'Zubehör',
    heading: 'Zubehör für deine LED-Anwendung',
    intro: 'Augenschutz und Ergänzungen, die zur Maske oder zum Panel passen.',
    seoTitle: 'Zubehör für LED-Masken und Rotlicht-Geräte',
    seoDescription:
      'Schutzbrille und Ergänzungen für LED-Masken und Rotlicht-Geräte, mit Preis und Link zum Angebot.',
  },
] as const;

export function euro(cents: number): string {
  return (cents / 100).toLocaleString('de-DE', { style: 'currency', currency: 'EUR' });
}

// Prices are the partner shop's and change, so they are always shown as approximate.
export function circa(cents: number): string {
  return `ca. ${euro(cents)}`;
}

// Photo credits for the mood pictures in /public/bilder: Unsplash, under the Unsplash
// License (free to use, also commercially). Product pictures in /public/produkte come
// from the sellers' offers at the partner shop.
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
  'led-maske-oder-rotlichtlampe': 'rotlicht-geraet-am-arm',
  'was-bringt-eine-led-maske': 'portrait-abendlicht',
  'led-maske-stiftung-warentest': 'creme-textur',
  'led-maske-vor-oder-nach-skincare': 'haende-pflege',
  'led-maske-action': 'creme-weiss',
  'shark-cryoglow-oder-currentbody': 'gesicht-im-licht',
};
