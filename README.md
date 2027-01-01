# Licht & Haut

German online shop for LED and red-light beauty devices. Static storefront built
with Astro, payments through Stripe Checkout, hosted on Cloudflare Pages.
Dropshipping: a supplier ships every order; the shop holds no stock.

The shop is built but not live. Run `npm run launch-check` to see what is open.

## How an order works

1. The customer fills the cart and presses "Zur Kasse".
2. `/api/checkout` looks up the prices in `src/data/products.ts` and opens a
   Stripe Checkout page. Stripe collects address, phone number and payment.
3. Stripe sends the customer to `/danke/` and calls `/api/stripe-webhook`.
4. The webhook checks that the call comes from Stripe and forwards a plain
   order summary (items, supplier link for each item, shipping address) to
   `ORDER_WEBHOOK_URL`, for example an n8n workflow that emails it to you.
   Without that address, paid orders are visible in the Stripe dashboard.
5. You place the order with the supplier, using the customer's address, and
   send the customer the tracking number.

## Where things are

| What | Where |
| --- | --- |
| Shop name, shipping prices, legal details, launch switch | `src/data/site.ts` |
| Products, prices, supplier links, technical data | `src/data/products.ts` |
| Questions and answers | `src/data/faq.ts` |
| Guide articles (Markdown) | `src/content/ratgeber/` |
| Pages | `src/pages/` |
| Colours, type, layout | `src/styles/tokens.css` (theme), `src/styles/global.css` (pages) |
| Product picture slot (shows wavelengths until a photo exists) | `src/components/ProductArt.astro` |
| Checkout and order functions | `functions/api/` |

## Commands

Node is not on the default PATH on this Mac:
`export PATH=~/.nvm/versions/node/v24.20.0/bin:$PATH`

| Command | What it does |
| --- | --- |
| `npm run dev` | Local preview with live reload (pages only, no checkout) |
| `npm run build` | Builds the site into `dist/` |
| `npm test` | Tests the checkout and order functions against a mocked Stripe |
| `npm run launch-check` | Lists what is still missing before launch |
| `npx wrangler pages dev dist` | Local preview including the checkout (needs `.dev.vars`) |

`tests/browser.test.mjs` checks the cart flow in a real browser; its header
explains how to run it.

## Going live

1. Fill in `legal` in `src/data/site.ts` (company, address, email, VAT note).
2. For each product in `src/data/products.ts`: supplier link, supplier price,
   product photo in `public/produkte/`, technical data from the listing.
3. Replace the draft legal pages (Impressum, Datenschutz, AGB, Widerruf) with
   reviewed texts from a legal-text service.
4. Create a Cloudflare Pages project from this repository
   (build command `npm run build`, output folder `dist`).
5. In Cloudflare Pages, set the secrets `STRIPE_SECRET_KEY` and
   `STRIPE_WEBHOOK_SECRET`, and optionally `ORDER_WEBHOOK_URL`.
6. In Stripe, add a webhook to `https://<domain>/api/stripe-webhook` for the
   event `checkout.session.completed`, and switch on the payment methods you want.
7. Place a test order with a Stripe test card, then a real one, and refund it.
8. Set `launched: true` in `src/data/site.ts`. Until then every page tells
   search engines not to list it.

## Design

The look follows the "Manifesto" theme from Hallmark (`~/work/design-refs/hallmark`):
a warm near-black sheet, Anton capitals at poster size, Public Sans for body
text, hairlines, square edges and one red. Rules that keep it from drifting:
every colour and font comes from a token in `tokens.css`, red is only for the
one word in the hero, the primary button, and the single red band, and there are
no drawn stand-in pictures. Product photos go into the picture slots; cards
print them in the theme's duotone, the product page shows them in colour.

## Rules for texts

The devices are cosmetic devices, not medical devices. No page may promise
healing or treatment (acne, wounds, pain, hair growth, guaranteed anti-ageing).
Describe the device and the care routine, and state limits plainly.
