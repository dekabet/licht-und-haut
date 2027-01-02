// Lists everything that still has to be filled in before the site can go live.
// Run with: npm run launch-check
import { products } from '../src/data/products.ts';
import { site, legal, partner } from '../src/data/site.ts';

const open = [];

for (const [key, value] of Object.entries(legal)) {
  if (String(value).includes('PLATZHALTER')) open.push(`Legal details: "${key}" is still a placeholder (src/data/site.ts)`);
}

if (!partner.linkTemplate)
  open.push('partner.linkTemplate is empty: buttons link straight to the offers and earn no commission (src/data/site.ts)');
else if (!partner.linkTemplate.includes('{url}')) open.push('partner.linkTemplate has no {url} placeholder');

for (const p of products) {
  if (!p.offerUrl) open.push(`${p.slug}: no offer link (offerUrl)`);
  if (!p.offerCents) open.push(`${p.slug}: no price (offerCents)`);
  if (!p.image) open.push(`${p.slug}: no product photo`);
  else if (p.symbolbild) open.push(`${p.slug}: the picture is a stand-in photo, not the actual product`);
  const missing = p.specs.filter(([, v]) => v === null).map(([label]) => label);
  if (missing.length) open.push(`${p.slug}: technical data missing: ${missing.join(', ')}`);
}

if (!site.launched) open.push('site.launched is false: every page tells search engines not to list it');

console.log(`\nLaunch check for ${site.name}\n`);
if (open.length === 0) {
  console.log('Nothing open in the site data.\n');
} else {
  for (const line of open) console.log(`- ${line}`);
  console.log(`\n${open.length} open points in the site data.`);
}
console.log(`
Also needed outside this repository:
- Accepted into the affiliate programme of ${partner.shop} (directly or through a network)
- Prices re-checked at ${partner.shop} (last read: ${partner.priceChecked}) and partner.priceChecked updated
- Permission for the product photos, or the pictures the programme supplies
- Reviewed texts for Impressum and Datenschutz
- Domain registered and added under Custom domains of the Cloudflare Pages project lichtroutine (site.url is ${site.url})
- Cloudflare Email Routing: ${legal.email} forwarded to your mailbox, test mail received
`);
