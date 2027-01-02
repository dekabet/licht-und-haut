// Checks the built site in ./dist: every buy button is a marked partner link, nothing
// of the old cart and checkout is left, and no page links to a page that does not exist.
// Run with: npm run build && npm test
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { products } from '../src/data/products.ts';
import { partnerLink } from '../src/data/site.ts';

let failed = 0;
const check = (ok, label) => {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${label}`);
  if (!ok) failed++;
};

const pages = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (name.endsWith('.html')) pages.push(path);
  }
})('dist');
const html = Object.fromEntries(pages.map((p) => [p, readFileSync(p, 'utf8')]));
const esc = (s) => s.replaceAll('&', '&amp;');

for (const p of products) {
  const page = html[join('dist', 'produkte', p.slug, 'index.html')] ?? '';
  const link = `href="${esc(partnerLink(p.offerUrl))}" target="_blank" rel="sponsored nofollow noopener"`;
  check(page.split(link).length - 1 >= 2, `${p.slug}: buy button and sticky bar are marked partner links`);
  check(!page.includes('"offers"'), `${p.slug}: no offer in the structured data`);
}

const all = Object.values(html).join('\n');
const outbound = [...all.matchAll(/<a [^>]*href="https?:\/\/[^"]*aliexpress[^"]*"[^>]*>/g)].map((m) => m[0]);
check(outbound.length > 0 && outbound.every((a) => a.includes('rel="sponsored nofollow noopener"')), 'every link to the partner shop is marked sponsored');
for (const word of ['Warenkorb', 'Stripe', 'data-in-den-korb', 'Zur Kasse', 'Widerrufsbelehrung', 'ohne Zoll'])
  check(!all.includes(word), `no page mentions "${word}"`);
for (const gone of ['warenkorb', 'danke', 'agb', 'widerruf', 'versand'])
  check(!existsSync(join('dist', gone)), `page /${gone}/ is gone`);

const broken = new Set();
for (const [file, text] of Object.entries(html))
  for (const [, href] of text.matchAll(/href="(\/[^"#?]*)"/g)) {
    const target = join('dist', href);
    if (!existsSync(target) && !existsSync(join(target, 'index.html'))) broken.add(`${href} (in ${file})`);
  }
check(broken.size === 0, `no broken internal links${broken.size ? ': ' + [...broken].slice(0, 5).join(', ') : ''}`);
check(all.includes('Partnerlinks: Kaufst du über einen Link mit Sternchen'), 'footer explains the partner links');

console.log(`\n${failed === 0 ? 'All checks passed' : failed + ' failed'}`);
process.exit(failed ? 1 : 0);
