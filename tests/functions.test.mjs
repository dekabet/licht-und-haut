// Tests for the checkout and order functions against a mocked Stripe.
// Run with: npm test
import { createHmac } from 'node:crypto';
import { onRequestPost as checkout } from '../.test-build/checkout.js';
import { onRequestPost as webhook } from '../.test-build/stripe-webhook.js';

let passed = 0;
let failed = 0;
const check = (name, condition) => {
  condition ? passed++ : failed++;
  console.log(condition ? 'PASS' : 'FAIL', name);
};
const realFetch = globalThis.fetch;
const cartRequest = (body) =>
  new Request('https://shop.test/api/checkout', { method: 'POST', body: JSON.stringify(body) });
const key = { STRIPE_SECRET_KEY: 'sk_test_x' };

// --- checkout ---------------------------------------------------------------
let response = await checkout({ request: cartRequest({ items: [{ slug: 'led-schutzbrille', qty: 1 }] }), env: {} });
check('503 without Stripe key', response.status === 503);

for (const [name, body] of [
  ['empty cart', { items: [] }],
  ['unknown product', { items: [{ slug: 'nope', qty: 1 }] }],
  ['quantity 0', { items: [{ slug: 'led-schutzbrille', qty: 0 }] }],
  ['quantity 99', { items: [{ slug: 'led-schutzbrille', qty: 99 }] }],
  ['fractional quantity', { items: [{ slug: 'led-schutzbrille', qty: 1.5 }] }],
  ['no items field', {}],
]) {
  response = await checkout({ request: cartRequest(body), env: key });
  check(`400 on ${name}`, response.status === 400);
}

let sent;
globalThis.fetch = async (url, init) => {
  sent = { url, init };
  return new Response(JSON.stringify({ url: 'https://checkout.stripe.test/s' }), { status: 200 });
};
response = await checkout({
  request: cartRequest({ items: [{ slug: 'led-schutzbrille', qty: 2, priceCents: 1 }] }),
  env: key,
});
let form = new URLSearchParams(sent.init.body.toString());
check('returns the Stripe address', (await response.json()).url === 'https://checkout.stripe.test/s');
check('price comes from the catalogue, not the browser', form.get('line_items[0][price_data][unit_amount]') === '990');
check('shipping fee charged below the free-shipping line', form.get('shipping_options[0][shipping_rate_data][fixed_amount][amount]') === '490');
check('ships to Germany only', form.get('shipping_address_collection[allowed_countries][0]') === 'DE');
check('returns to the thank-you page', form.get('success_url') === 'https://shop.test/danke/?session_id={CHECKOUT_SESSION_ID}');

response = await checkout({ request: cartRequest({ items: [{ slug: 'led-gesichtsmaske-silikon', qty: 1 }] }), env: key });
form = new URLSearchParams(sent.init.body.toString());
check('free shipping at 99 EUR', form.get('shipping_options[0][shipping_rate_data][fixed_amount][amount]') === '0');
check('order items stored for the webhook', form.get('metadata[items]') === 'led-gesichtsmaske-silikon:1');

globalThis.fetch = async () => new Response(JSON.stringify({ error: { message: 'bad' } }), { status: 400 });
response = await checkout({ request: cartRequest({ items: [{ slug: 'led-schutzbrille', qty: 1 }] }), env: key });
check('502 when Stripe refuses', response.status === 502);

// --- webhook ----------------------------------------------------------------
const secret = 'whsec_test';
const payload = JSON.stringify({
  type: 'checkout.session.completed',
  data: {
    object: {
      id: 'cs_1',
      payment_status: 'paid',
      created: 1798761600,
      amount_total: 9900,
      currency: 'eur',
      metadata: { items: 'led-gesichtsmaske-silikon:1' },
      customer_details: { email: 'kundin@example.de', phone: '+49', name: 'A B' },
      collected_information: {
        shipping_details: { name: 'A B', address: { line1: 'Weg 1', postal_code: '10115', city: 'Berlin', country: 'DE' } },
      },
    },
  },
});
const sign = (body, timestamp = Math.floor(Date.now() / 1000), withSecret = secret) =>
  `t=${timestamp},v1=${createHmac('sha256', withSecret).update(`${timestamp}.${body}`).digest('hex')}`;
const hook = (body, signature) =>
  new Request('https://shop.test/api/stripe-webhook', {
    method: 'POST',
    body,
    headers: signature ? { 'stripe-signature': signature } : {},
  });
const hookEnv = { STRIPE_WEBHOOK_SECRET: secret, ORDER_WEBHOOK_URL: 'https://orders.test/hook' };

let forwarded;
globalThis.fetch = async (url, init) => {
  forwarded = JSON.parse(init.body);
  return new Response('ok');
};
response = await webhook({ request: hook(payload, sign(payload)), env: hookEnv });
check('valid signature accepted', response.status === 200);
check(
  'order forwarded with address, item and customer',
  forwarded?.shippingAddress?.city === 'Berlin' &&
    forwarded.items[0].title === 'LED-Gesichtsmaske aus Silikon' &&
    forwarded.customer.email === 'kundin@example.de',
);
response = await webhook({ request: hook(payload, sign(payload, undefined, 'wrong')), env: hookEnv });
check('wrong signature rejected', response.status === 400);
response = await webhook({ request: hook(payload, null), env: hookEnv });
check('missing signature rejected', response.status === 400);
response = await webhook({ request: hook(payload, sign(payload, Math.floor(Date.now() / 1000) - 3600)), env: hookEnv });
check('old timestamp rejected', response.status === 400);
response = await webhook({ request: hook(payload + ' ', sign(payload)), env: hookEnv });
check('changed body rejected', response.status === 400);
globalThis.fetch = async () => new Response('down', { status: 500 });
response = await webhook({ request: hook(payload, sign(payload)), env: hookEnv });
check('502 when the order receiver is down, so Stripe retries', response.status === 502);
response = await webhook({ request: hook(payload, sign(payload)), env: {} });
check('503 without webhook secret', response.status === 503);

globalThis.fetch = realFetch;
console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
