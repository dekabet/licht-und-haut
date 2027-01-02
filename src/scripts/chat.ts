// Chat panel. Suggested questions and sensitive topics are answered from the question
// library in the browser. Only free questions go to /api/chat. The conversation lives
// in memory and is gone when the page is left.
import { normal } from '../data/chat-bibliothek';
import { preisAntwort, type PreisDaten } from '../data/chat-preise';

interface Eintrag {
  id: string;
  frage: string;
  antwort: string;
  start?: boolean;
  schluessel?: string[];
}
interface Nachricht {
  rolle: 'nutzer' | 'assistent';
  text: string;
}

const MAX_ZEICHEN = 500;
const PAUSE =
  'Der Assistent ist gerade nicht erreichbar. Antworten auf viele Fragen findest du im [Ratgeber](/ratgeber/) und in den [häufigen Fragen](/faq/).';

const wurzel = document.documentElement;
const basis = wurzel.dataset.basis ?? '/';
const datei = wurzel.dataset.datei ?? '';

const knopf = document.querySelector<HTMLButtonElement>('[data-chat-oeffnen]');
const fenster = document.querySelector<HTMLElement>('[data-chat]');

if (knopf && fenster) {
  const verlauf = fenster.querySelector<HTMLElement>('[data-chat-verlauf]')!;
  const vorschlaege = fenster.querySelector<HTMLElement>('[data-chat-vorschlaege]')!;
  const formular = fenster.querySelector<HTMLFormElement>('[data-chat-formular]')!;
  const feld = fenster.querySelector<HTMLTextAreaElement>('[data-chat-feld]')!;
  const senden = fenster.querySelector<HTMLButtonElement>('[data-chat-senden]')!;
  const zu = fenster.querySelector<HTMLButtonElement>('[data-chat-schliessen]')!;

  let bibliothek: Eintrag[] = [];
  let preise: PreisDaten | undefined;
  let geladen = false;
  let wartet = false;
  const nachrichten: Nachricht[] = [];

  // ---- Rendering: plain text, with links to pages of this site only ----------------------
  const sicher = (text: string) =>
    text.replace(/[&<>"']/g, (z) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[z]!);
  const adresse = (pfad: string) => basis + pfad.replace(/^\//, '') + (datei && pfad.endsWith('/') ? datei : '');
  const html = (text: string) =>
    sicher(text)
      .replace(/\[([^\]]+)\]\((\/[a-z0-9\-/]*)\)/g, (_, name, pfad) => `<a href="${adresse(pfad)}">${name}</a>`)
      .replace(/\n+/g, '<br />');

  function zeige(rolle: Nachricht['rolle'], text: string): HTMLElement {
    const blase = document.createElement('div');
    blase.className = `chat-blase chat-${rolle}`;
    blase.innerHTML = html(text);
    verlauf.append(blase);
    verlauf.scrollTop = verlauf.scrollHeight;
    return blase;
  }

  function merke(rolle: Nachricht['rolle'], text: string) {
    nachrichten.push({ rolle, text });
    // The server accepts 12 messages; keep the newest ones.
    while (nachrichten.length > 11) nachrichten.shift();
    if (nachrichten[0]?.rolle === 'assistent') nachrichten.shift();
  }

  const fest = (frage: string) => {
    const text = normal(frage);
    return bibliothek.find((e) => e.schluessel?.some((wort) => text.includes(wort)));
  };

  async function frage(text: string, eintrag?: Eintrag) {
    if (wartet) return;
    vorschlaege.hidden = true;
    zeige('nutzer', text);
    merke('nutzer', text);

    // Fixed answers first: the library, then prices as the pages show them.
    const bekannt = eintrag?.antwort ?? fest(text)?.antwort ?? (preise && preisAntwort(text, preise));
    if (bekannt) {
      zeige('assistent', bekannt);
      merke('assistent', bekannt);
      return;
    }

    wartet = true;
    senden.disabled = true;
    const punkte = zeige('assistent', '…');
    punkte.classList.add('chat-wartet');
    let antwort = PAUSE;
    try {
      const response = await fetch(`${basis}api/chat`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ nachrichten }),
      });
      const daten = (await response.json()) as { antwort?: string; fehler?: string };
      antwort = daten.antwort ?? daten.fehler ?? PAUSE;
    } catch {
      // Offline, or a host without the chat endpoint (for example the preview copy).
    }
    punkte.classList.remove('chat-wartet');
    punkte.innerHTML = html(antwort);
    verlauf.scrollTop = verlauf.scrollHeight;
    merke('assistent', antwort);
    wartet = false;
    senden.disabled = false;
  }

  async function lade() {
    if (geladen) return;
    geladen = true;
    try {
      const daten = (await (await fetch(`${basis}chat-bibliothek.json`)).json()) as { eintraege: Eintrag[]; preise: PreisDaten };
      bibliothek = daten.eintraege;
      preise = daten.preise;
    } catch {
      bibliothek = [];
    }
    for (const eintrag of bibliothek.filter((e) => e.start)) {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'chat-chip';
      chip.textContent = eintrag.frage;
      chip.addEventListener('click', () => frage(eintrag.frage, eintrag));
      vorschlaege.append(chip);
    }
  }

  function oeffne() {
    fenster!.hidden = false;
    knopf!.setAttribute('aria-expanded', 'true');
    wurzel.classList.add('chat-offen');
    void lade();
    feld.focus();
  }
  function schliesse() {
    fenster!.hidden = true;
    knopf!.setAttribute('aria-expanded', 'false');
    wurzel.classList.remove('chat-offen');
    knopf!.focus();
  }

  knopf.addEventListener('click', () => (fenster.hidden ? oeffne() : schliesse()));
  zu.addEventListener('click', schliesse);
  fenster.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') schliesse();
  });

  // A link to "#chat" opens the assistant directly.
  if (location.hash === '#chat') oeffne();

  formular.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = feld.value.trim().slice(0, MAX_ZEICHEN);
    if (!text) return;
    feld.value = '';
    void frage(text);
  });
  feld.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      formular.requestSubmit();
    }
  });
}
