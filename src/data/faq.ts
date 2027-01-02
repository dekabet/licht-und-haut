import { partner } from './site';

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
    q: 'Verkauft ihr die Geräte selbst?',
    a: `Nein. Wir stellen Geräte vor und erklären sie. Kaufen kannst du sie über unsere Links direkt bei ${partner.shop}. Dein Vertrag kommt mit dem Händler dort zustande, nicht mit uns.`,
  },
  {
    q: 'Was bedeutet das Sternchen an den Links?',
    a: 'Links mit Sternchen sind Partnerlinks. Kaufst du darüber, erhalten wir vom Händler eine Provision. Für dich ändert sich der Preis nicht.',
  },
  {
    q: 'Stimmen die Preise auf der Seite?',
    a: `Es sind die Preise, die ${partner.shop} am ${partner.priceChecked} für die Lieferung nach Deutschland angezeigt hat. Preise dort ändern sich häufig. Es gilt der Preis, den du im Angebot siehst.`,
  },
  {
    q: 'An wen wende ich mich bei Fragen zu Lieferung, Rückgabe oder einem Defekt?',
    a: `An den Händler, bei dem du gekauft hast, also über dein Kundenkonto bei ${partner.shop}. Versand, Widerruf und Gewährleistung laufen über ihn. Lieferzeit und Versandort stehen im jeweiligen Angebot.`,
  },
  {
    q: 'Brauche ich einen Augenschutz?',
    a: 'Blicke nicht direkt in die LEDs und nutze den beiliegenden Augenschutz oder eine Schutzbrille, vor allem bei einem Panel.',
  },
  {
    q: 'Wer sollte die Geräte nicht ohne Rücksprache nutzen?',
    a: 'Sprich vorher mit deiner Ärztin oder deinem Arzt, wenn du lichtempfindlich bist, Medikamente nimmst, die die Haut lichtempfindlich machen, schwanger bist oder an Epilepsie leidest.',
  },
];
