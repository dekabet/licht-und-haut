// Lists everything that still has to be filled in before the shop can go live.
// Run with: npm run launch-check
import { products } from '../src/data/products.ts';
import { site, legal } from '../src/data/site.ts';

const open = [];

for (const [key, value] of Object.entries(legal)) {
  if (String(value).includes('PLATZHALTER')) open.push(`Legal details: "${key}" is still a placeholder (src/data/site.ts)`);
}

for (const p of products) {
  if (!p.supplierUrl) open.push(`${p.slug}: no supplier link (supplierUrl)`);
  if (p.supplierCents === null) open.push(`${p.slug}: no supplier price (supplierCents)`);
  else if (p.supplierCents > p.priceCents * 0.45)
    open.push(`${p.slug}: supplier price is above 45% of the retail price`);
  if (!p.image) open.push(`${p.slug}: no product photo`);
  else if (p.symbolbild) open.push(`${p.slug}: the picture is a stand-in photo, not the actual product`);
  const missing = p.specs.filter(([, v]) => v === null).map(([label]) => label);
  if (missing.length) open.push(`${p.slug}: technical data missing: ${missing.join(', ')}`);
}

if (!site.launched) open.push('site.launched is false: every page tells search engines not to list it');

console.log(`\nLaunch check for ${site.name}\n`);
if (open.length === 0) {
  console.log('Nothing open in the shop data.\n');
} else {
  for (const line of open) console.log(`- ${line}`);
  console.log(`\n${open.length} open points in the shop data.`);
}
console.log(`
Also needed outside this repository:
- Stripe: STRIPE_SECRET_KEY and STRIPE_WEBHOOK_SECRET set in Cloudflare Pages
- Stripe webhook pointing to https://<domain>/api/stripe-webhook (event: checkout.session.completed)
- Reviewed legal texts for Impressum, Datenschutz, AGB and Widerruf
- Domain connected, one real test order placed and refunded
`);
