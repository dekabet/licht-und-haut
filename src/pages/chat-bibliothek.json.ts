// The question library as a static file. The chat panel loads it when it is opened, so
// suggested questions and sensitive topics are answered in the browser without any
// server or AI model.
import { bibliothek } from '../data/chat-bibliothek';
import { preisDaten } from '../data/chat-preise';
import { products } from '../data/products';
import { circa, partner } from '../data/site';

export function GET() {
  return new Response(
    JSON.stringify({
      eintraege: bibliothek.map(({ id, frage, antwort, start, schluessel }) => ({ id, frage, antwort, start, schluessel })),
      // The prices as the pages show them, so price questions are answered without a model.
      preise: preisDaten(products, circa, partner),
    }),
    { headers: { 'content-type': 'application/json; charset=utf-8' } },
  );
}
