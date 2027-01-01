// POST /api/checkout
// Takes the cart (slugs and quantities) from the browser, looks the prices up in the
// product catalogue on the server, and opens a Stripe Checkout page. The browser
// never sends a price, so it cannot change one.
//
// Needs the secret STRIPE_SECRET_KEY (Cloudflare Pages > Settings > Variables and Secrets).

import { products } from '../../src/data/products';
import { site } from '../../src/data/site';

interface Env {
  STRIPE_SECRET_KEY?: string;
  SITE_URL?: string;
}

const MAX_QTY = 10;
const MAX_LINES = 20;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });

export async function onRequestPost(context: { request: Request; env: Env }): Promise<Response> {
  const { request, env } = context;

  if (!env.STRIPE_SECRET_KEY) {
    return json({ error: 'Die Bezahlung ist noch nicht eingerichtet.' }, 503);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Der Warenkorb konnte nicht gelesen werden.' }, 400);
  }

  const raw = (body as { items?: unknown })?.items;
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > MAX_LINES) {
    return json({ error: 'Dein Warenkorb ist leer.' }, 400);
  }

  const lines: { slug: string; title: string; cents: number; qty: number }[] = [];
  for (const item of raw) {
    const slug = (item as { slug?: unknown })?.slug;
    const qty = (item as { qty?: unknown })?.qty;
    const product = typeof slug === 'string' ? products.find((p) => p.slug === slug) : undefined;
    if (!product || typeof qty !== 'number' || !Number.isInteger(qty) || qty < 1 || qty > MAX_QTY) {
      return json({ error: 'Ein Artikel im Warenkorb ist nicht mehr verfügbar.' }, 400);
    }
    lines.push({ slug: product.slug, title: product.title, cents: product.priceCents, qty });
  }

  const subtotal = lines.reduce((sum, l) => sum + l.cents * l.qty, 0);
  const shippingCents = subtotal >= site.shipping.freeFromCents ? 0 : site.shipping.feeCents;
  const origin = (env.SITE_URL || new URL(request.url).origin).replace(/\/$/, '');

  const form = new URLSearchParams();
  form.set('mode', 'payment');
  form.set('locale', 'de');
  form.set('success_url', `${origin}/danke/?session_id={CHECKOUT_SESSION_ID}`);
  form.set('cancel_url', `${origin}/warenkorb/`);
  form.set('billing_address_collection', 'auto');
  form.set('phone_number_collection[enabled]', 'true');
  site.shipping.countries.forEach((country, i) => {
    form.set(`shipping_address_collection[allowed_countries][${i}]`, country);
  });
  form.set('shipping_options[0][shipping_rate_data][type]', 'fixed_amount');
  form.set('shipping_options[0][shipping_rate_data][display_name]', `Standardversand (${site.shipping.deliveryText})`);
  form.set('shipping_options[0][shipping_rate_data][fixed_amount][amount]', String(shippingCents));
  form.set('shipping_options[0][shipping_rate_data][fixed_amount][currency]', 'eur');
  form.set(
    'custom_text[submit][message]',
    'Mit der Bestellung akzeptierst du unsere AGB und nimmst die Widerrufsbelehrung zur Kenntnis.',
  );
  lines.forEach((line, i) => {
    form.set(`line_items[${i}][quantity]`, String(line.qty));
    form.set(`line_items[${i}][price_data][currency]`, 'eur');
    form.set(`line_items[${i}][price_data][unit_amount]`, String(line.cents));
    form.set(`line_items[${i}][price_data][product_data][name]`, line.title);
    form.set(`line_items[${i}][price_data][product_data][metadata][slug]`, line.slug);
  });
  // Compact copy of the order for the webhook, e.g. "led-gesichtsmaske-silikon:1,led-schutzbrille:2"
  form.set('metadata[items]', lines.map((l) => `${l.slug}:${l.qty}`).join(','));

  const stripe = await fetch('https://api.stripe.com/v1/checkout/sessions', {
    method: 'POST',
    headers: {
      authorization: `Bearer ${env.STRIPE_SECRET_KEY}`,
      'content-type': 'application/x-www-form-urlencoded',
    },
    body: form,
  });

  const session = (await stripe.json().catch(() => ({}))) as { url?: string; error?: { message?: string } };
  if (!stripe.ok || !session.url) {
    console.error('Stripe checkout failed', stripe.status, session.error?.message);
    return json({ error: 'Die Kasse ist gerade nicht erreichbar.' }, 502);
  }
  return json({ url: session.url });
}
