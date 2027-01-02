// Price answers for the chat. They are built from the same product data the pages show,
// so the chat can never name a price that differs from the page. No AI model is involved.
import { normal } from './chat-bibliothek';

export interface PreisGeraet {
  slug: string;
  title: string;
  /** The price exactly as the product page shows it, for example "ca. 57,69 €". */
  preis: string;
}

/** Builds the price data from the product list, with the same wording as the pages. */
export function preisDaten(
  produkte: { slug: string; title: string; offerCents: number }[],
  circa: (cents: number) => string,
  partner: { shop: string; priceChecked: string },
): PreisDaten {
  return {
    geraete: produkte.map((p) => ({ slug: p.slug, title: p.title, preis: circa(p.offerCents) })),
    shop: partner.shop,
    stand: partner.priceChecked,
  };
}

export interface PreisDaten {
  geraete: PreisGeraet[];
  shop: string;
  stand: string;
}

// Words a visitor may use for each device (normal form, see normal()). More specific first.
const woerter: [slug: string, namen: string[]][] = [
  ['led-maske-gesicht-hals', ['gesicht und hals', 'gesicht hals', 'gesicht + hals', 'mit hals', 'halsmaske', 'hals maske']],
  ['led-halsgeraet', ['halsgeraet', 'hals geraet', 'geraet fuer den hals', 'fuer den hals', 'hals', 'dekollete']],
  ['rotlicht-handschuh', ['handschuh', 'haende', 'hand maske', 'handmaske']],
  ['rotlicht-handgeraet', ['handgeraet', 'hand geraet', 'stab']],
  ['rotlicht-lampe-standfuss', ['lampe', 'standfuss', 'panel']],
  ['led-schutzbrille', ['brille', 'augenschutz']],
  ['led-gesichtsmaske-silikon', ['silikon', 'gesichtsmaske', 'gesichts maske', 'liebling']],
];

const preisFrage = /( preis|kostet|kosten | teuer| euro | eur |guenstigste|billigste|wie viel|wieviel|was zahl)/;
// Shipping and similar costs are not ours to state; those questions go on to the library and the model.
const nichtPreis = /(versand|liefer|porto|zoll|rueck|retoure|strom)/;

/** The fixed price answer for a message that asks about prices, otherwise undefined. */
export function preisAntwort(nachricht: string, daten: PreisDaten): string | undefined {
  const text = normal(nachricht);
  if (!preisFrage.test(text) || nichtPreis.test(text)) return undefined;
  const hinweis = `Das ist der Preis bei ${daten.shop} am ${daten.stand}, so wie er auf der Produktseite steht. Preise dort ändern sich, es gilt der Preis im Angebot.`;

  const slug = woerter.find(([, namen]) => namen.some((name) => text.includes(name)))?.[0];
  const geraet = daten.geraete.find((g) => g.slug === slug);
  if (geraet) return `Die Seite nennt für [${geraet.title}](/produkte/${geraet.slug}/) ${geraet.preis}. ${hinweis}`;

  const liste = daten.geraete.map((g) => `[${g.title}](/produkte/${g.slug}/): ${g.preis}`).join('\n');
  return `Die Preise auf der Seite:\n${liste}\n\n${hinweis.replace('Das ist der Preis', 'Das sind die Preise').replace('so wie er auf der Produktseite steht', 'so wie sie auf den Produktseiten stehen')}`;
}
