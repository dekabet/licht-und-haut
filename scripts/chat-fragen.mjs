// Writes the question library as a readable list to docs/chat-fragen.md.
// Run with: npm run chat-fragen
import { writeFileSync } from 'node:fs';
import { bibliothek } from '../src/data/chat-bibliothek.ts';

const gruppen = [...new Set(bibliothek.map((e) => e.gruppe))];
let text = `# Fragenbibliothek des KI-Assistenten

${bibliothek.length} Fragen mit geprüften Antworten. Quelle: \`src/data/chat-bibliothek.ts\`.
Diese Datei wird mit \`npm run chat-fragen\` erzeugt, bitte nicht von Hand ändern.

- **Vorschlag**: erscheint beim Öffnen des Chats als antippbare Frage.
- **Feste Antwort**: Enthält eine Nachricht eines dieser Wörter, wird genau dieser Text
  ausgegeben und kein KI-Modell gefragt.
- Alle anderen Einträge sind das Wissen, aus dem das Modell freie Fragen beantwortet.
`;
for (const gruppe of gruppen) {
  text += `\n## ${gruppe}\n`;
  for (const e of bibliothek.filter((x) => x.gruppe === gruppe)) {
    text += `\n### ${e.frage}\n\n${e.antwort}\n`;
    const marken = [e.start ? 'Vorschlag' : '', e.schluessel ? `Feste Antwort bei: ${e.schluessel.map((w) => w.trim()).join(', ')}` : ''].filter(Boolean);
    if (marken.length) text += `\n_${marken.join(' · ')}_\n`;
  }
}
writeFileSync('docs/chat-fragen.md', text);
console.log(`${bibliothek.length} questions written to docs/chat-fragen.md`);
