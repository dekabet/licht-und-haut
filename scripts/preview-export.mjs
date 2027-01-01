// Makes a copy of the built site in ./preview that works from any folder or host:
// every link, script, style and font address is rewritten from "/..." to a relative
// path. Used for sharing a private preview; the real site is deployed from ./dist.
// Run with: npm run build && node scripts/preview-export.mjs
import { cpSync, readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const from = 'dist';
const to = 'preview';
rmSync(to, { recursive: true, force: true });
cpSync(from, to, { recursive: true });
// Some preview hosts reserve names that start with an underscore.
renameSync(join(to, '_astro'), join(to, 'assets'));

const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    statSync(path).isDirectory() ? walk(path) : files.push(path);
  }
})(to);

for (const file of files) {
  if (file.endsWith('.html')) {
    const depth = relative(to, file).split(sep).length - 1;
    const up = depth === 0 ? './' : '../'.repeat(depth);
    const html = readFileSync(file, 'utf8')
      .replace('data-basis="/" data-datei=""', `data-basis="${up}" data-datei="index.html"`)
      .replace(
      /\b(href|src)="\/(?!\/)([^"]*)"/g,
      (_, attr, path) =>
        `${attr}="${up}${path.replace(/^_astro\//, 'assets/')}${path === '' || path.endsWith('/') ? 'index.html' : ''}"`,
    );
    writeFileSync(file, html);
  } else if (file.endsWith('.css')) {
    writeFileSync(file, readFileSync(file, 'utf8').replaceAll('url(/_astro/', 'url(./'));
  }
}
// GitHub Pages runs files through Jekyll unless this marker file exists.
writeFileSync(join(to, '.nojekyll'), '');
console.log(`${files.length} files written to ${to}/`);
