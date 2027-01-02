// The question library as a static file. The chat panel loads it when it is opened, so
// suggested questions and sensitive topics are answered in the browser without any
// server or AI model.
import { bibliothek } from '../data/chat-bibliothek';

export function GET() {
  return new Response(
    JSON.stringify(bibliothek.map(({ id, frage, antwort, start, schluessel }) => ({ id, frage, antwort, start, schluessel }))),
    { headers: { 'content-type': 'application/json; charset=utf-8' } },
  );
}
