# Lichtroutine

German affiliate site for LED and red-light beauty devices. Static site built with
Astro, hosted on Cloudflare Pages. We do not sell anything: every product page
describes one device and links to its offer at a partner shop (AliExpress). A
purchase made through such a link earns a commission.

The site is built but not live. Run `npm run launch-check` to see what is open.

## How it earns

1. A visitor reads a guide or a product page and presses "Zum Angebot".
2. The link opens the offer at the partner shop in a new tab. Once
   `partner.linkTemplate` in `src/data/site.ts` holds the tracking pattern from
   the affiliate programme, every such link carries the tracking.
3. The visitor buys there. Order, payment, delivery and returns are the
   partner shop's. The programme pays the commission.

Every partner link is marked with an asterisk, carries `rel="sponsored nofollow"`
and is explained in the footer, on the product page and on "Über uns".

The earlier version with its own cart, Stripe checkout and seller pages
(shipping, withdrawal, terms) is kept under the git tag `own-checkout`.

## The chat assistant

The "Fragen?" button opens a small AI assistant.

- **Question library** (`src/data/chat-bibliothek.ts`, readable copy in
  `docs/chat-fragen.md`): 53 questions with answers written by hand. Suggested
  questions are answered from it in the browser. A message that contains a
  health-related trigger word (pregnancy, medication, acne, skin and eye
  conditions, recent treatments and so on) always gets the fixed answer from
  the library; no AI model is asked.
- **Free questions** go to `/api/chat` (`functions/api/chat.ts`), a Cloudflare
  Pages Function that asks a Workers AI model. The model only knows the
  library and the product list and works under the rules in `systemText()`.
- **Model**: set with `CHAT_MODEL` in `wrangler.toml` (Llama 3.3 70B on
  Cloudflare Workers AI). Branch deployments (anything but `main`) have their
  own setting there, to try another model without touching the live site.
- **Limits**: 500 characters per message, 12 messages per conversation,
  12 questions per 10 minutes and 60 per day from one address. On Cloudflare's
  free plan the daily AI allowance cannot be exceeded; when it is used up the
  assistant shows a "not available right now" message and the library answers
  keep working.
- Nothing is stored. The conversation lives in the browser's memory only.
- `node scripts/chat-probe.mjs https://<address>` sends 20 test questions to a
  deployed site and prints the answers for reading.
- After changing the library run `npm run chat-fragen` and `npm test`.

## Where things are

| What | Where |
| --- | --- |
| Site name, partner shop and link pattern, legal details, launch switch | `src/data/site.ts` |
| Products, offer links, prices, technical data | `src/data/products.ts` |
| Questions and answers | `src/data/faq.ts` |
| Guide articles (Markdown) | `src/content/ratgeber/` |
| Pages | `src/pages/` |
| Colours, type, layout | `src/styles/global.css` |
| Slider, switcher and other interactions | `src/scripts/` |
| Chat endpoint | `functions/api/chat.ts` |
| Cloudflare settings (project name, AI binding, chat model) | `wrangler.toml` |
| Photographs | `public/bilder/` |

## Commands

Node is not on the default PATH on this Mac:
`export PATH=~/.nvm/versions/node/v24.20.0/bin:$PATH`

| Command | What it does |
| --- | --- |
| `npm run dev` | Local preview with live reload |
| `npm run build` | Builds the site into `dist/` |
| `npm test` | Checks the built site: marked partner links, no cart leftovers, no broken links (run after `npm run build`) |
| `npm run deploy` | Builds, tests and publishes to Cloudflare Pages (project `lichtroutine`) |
| `npm run chat-fragen` | Writes the question library to `docs/chat-fragen.md` |
| `npm run launch-check` | Lists what is still missing before launch |

## Going live

1. Fill in `legal` in `src/data/site.ts` (company, address, country, email, phone).
2. Join the affiliate programme and put its link pattern into
   `partner.linkTemplate` in `src/data/site.ts`.
3. Re-check the prices in `src/data/products.ts` at the partner shop and set
   `partner.priceChecked` to that day.
4. Replace the draft Impressum and Datenschutz with reviewed texts.
5. The Cloudflare Pages project `lichtroutine` exists (test address
   https://lichtroutine.pages.dev, not listed by search engines). In the
   Cloudflare dashboard open it, choose Custom domains and add the domain.
6. Set `launched: true` in `src/data/site.ts` and run `npm run deploy`. Until
   then every page tells search engines not to list it.

## Design

A soft, photo-led beauty shop: warm cream ground, blush and peach washes, a
rose-to-peach gradient on the main buttons, Fraunces for headlines and DM Sans
for text. Movement is part of it: a hero picture slider, a moving announcement
strip, reveal on scroll, hover effects on cards, a light-colour switcher, a product gallery and a sticky buy
bar. All of it switches off for visitors who ask for reduced motion.

The photographs in `public/bilder/` are from Unsplash (Unsplash License, free
for commercial use; photographers are credited in the footer and listed in
`src/data/site.ts`). The product pictures in `public/produkte/` come from the
sellers' offers at the partner shop; permission to use them is still open.

## Rules for texts

The devices are cosmetic devices, not medical devices. No page may promise
healing or treatment (acne, wounds, pain, hair growth, guaranteed anti-ageing).
Describe the device and the care routine, and state limits plainly.
