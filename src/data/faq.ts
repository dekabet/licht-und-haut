import { site, euro } from './site';

export const faq = [
  {
    q: 'Wie oft kann ich eine LED-Maske nutzen?',
    a: 'Die meisten Hersteller empfehlen drei bis fünf Anwendungen pro Woche mit je 10 bis 15 Minuten. Maßgeblich ist die Anleitung deines Geräts.',
  },
  {
    q: 'Sind die Geräte Medizinprodukte?',
    a: 'Nein. Es sind Kosmetikgeräte für die Pflegeroutine zu Hause. Sie ersetzen keine ärztliche Behandlung und sind nicht zur Behandlung von Hauterkrankungen gedacht.',
  },
  {
    q: 'Woher wird geliefert und wie lange dauert es?',
    a: `Die Ware kommt aus einem Lager in der EU. Die Lieferung dauert in der Regel ${site.shipping.deliveryText}, Zollgebühren fallen nicht an.`,
  },
  {
    q: 'Was kostet der Versand?',
    a: `Ab ${euro(site.shipping.freeFromCents)} Bestellwert ist der Versand innerhalb Deutschlands kostenlos. Darunter berechnen wir ${euro(site.shipping.feeCents)}.`,
  },
  {
    q: 'Kann ich meine Bestellung zurückgeben?',
    a: 'Ja. Du hast 14 Tage Widerrufsrecht ab Erhalt der Ware. Wie die Rückgabe abläuft, steht auf der Seite Widerruf und Rückgabe.',
  },
  {
    q: 'Brauche ich einen Augenschutz?',
    a: 'Blicke nicht direkt in die LEDs und nutze den beiliegenden Augenschutz oder eine Schutzbrille, vor allem bei einem Panel.',
  },
  {
    q: 'Wer sollte die Geräte nicht ohne Rücksprache nutzen?',
    a: 'Sprich vorher mit deiner Ärztin oder deinem Arzt, wenn du lichtempfindlich bist, Medikamente nimmst, die die Haut lichtempfindlich machen, schwanger bist oder an Epilepsie leidest.',
  },
  {
    q: 'Wie kann ich bezahlen?',
    a: 'Die Zahlung läuft über den Zahlungsdienst Stripe. Welche Zahlungsarten dir angeboten werden, siehst du im Bezahlschritt.',
  },
  {
    q: 'Gibt es eine Gewährleistung?',
    a: 'Ja, es gilt die gesetzliche Gewährleistung von zwei Jahren.',
  },
];
