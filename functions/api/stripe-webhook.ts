// POST /api/stripe-webhook
// Stripe calls this address when a payment has gone through. The function checks
// that the call really comes from Stripe, builds a plain order summary (what to
// order from which supplier, and where it ships), and forwards it to
// ORDER_WEBHOOK_URL if that is set (for example an n8n workflow that emails it).
//
// Dropshipping step: for every paid order, place the matching order with the
// supplier listed in the summary, using the customer's shipping address.
//
// Needs STRIPE_WEBHOOK_SECRET; ORDER_WEBHOOK_URL is optional.

import { products } from '../../src/data/products';

interface Env {
  STRIPE_WEBHOOK_SECRET?: string;
  ORDER_WEBHOOK_URL?: string;
}

const TOLERANCE_SECONDS = 300;

async function hmacHex(secret: string, message: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const signature = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(message));
  return [...new Uint8Array(signature)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function verify(payload: string, header: string | null, secret: string): Promise<boolean> {
  if (!header) return false;
  const parts = header.split(',').map((part) => part.split('='));
  const timestamp = parts.find(([k]) => k === 't')?.[1];
  const signatures = parts.filter(([k]) => k === 'v1').map(([, v]) => v);
  if (!timestamp || signatures.length === 0) return false;
  if (Math.abs(Date.now() / 1000 - Number(timestamp)) > TOLERANCE_SECONDS) return false;
  const expected = await hmacHex(secret, `${timestamp}.${payload}`);
  return signatures.some((signature) => safeEqual(signature, expected));
}

export async function onRequestPost(context: { request: Request; env: Env }): Promise<Response> {
  const { request, env } = context;
  if (!env.STRIPE_WEBHOOK_SECRET) return new Response('Webhook not configured', { status: 503 });

  const payload = await request.text();
  const valid = await verify(payload, request.headers.get('stripe-signature'), env.STRIPE_WEBHOOK_SECRET);
  if (!valid) return new Response('Invalid signature', { status: 400 });

  const event = JSON.parse(payload) as { type: string; data: { object: Record<string, any> } };
  if (event.type !== 'checkout.session.completed') return new Response('Ignored', { status: 200 });

  const session = event.data.object;
  if (session.payment_status !== 'paid') return new Response('Not paid yet', { status: 200 });

  const items = String(session.metadata?.items ?? '')
    .split(',')
    .filter(Boolean)
    .map((entry) => {
      const [slug, qty] = entry.split(':');
      const product = products.find((p) => p.slug === slug);
      return {
        slug,
        quantity: Number(qty),
        title: product?.title ?? slug,
        supplierUrl: product?.supplierUrl ?? '',
        supplierCents: product?.supplierCents ?? null,
      };
    });

  const shipping = session.collected_information?.shipping_details ?? session.shipping_details ?? null;
  const order = {
    orderId: session.id,
    paidAt: new Date((session.created ?? Date.now() / 1000) * 1000).toISOString(),
    totalCents: session.amount_total,
    currency: session.currency,
    customer: {
      name: shipping?.name ?? session.customer_details?.name ?? '',
      email: session.customer_details?.email ?? '',
      phone: session.customer_details?.phone ?? '',
    },
    shippingAddress: shipping?.address ?? session.customer_details?.address ?? null,
    items,
  };

  if (env.ORDER_WEBHOOK_URL) {
    const forwarded = await fetch(env.ORDER_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(order),
    });
    // A non-2xx answer makes Stripe retry later, so an order is not lost if the receiver is down.
    if (!forwarded.ok) return new Response('Forwarding failed', { status: 502 });
  }

  return new Response('OK', { status: 200 });
}
