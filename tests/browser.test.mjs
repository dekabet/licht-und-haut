// End-to-end check in a real (headless) browser: add a product to the cart, open the
// cart, check the totals, and check what the customer sees when the checkout is not
// configured. Expects a preview server and a Chrome with remote debugging:
//   node tests/browser.test.mjs <site-url> <devtools-port>
const [site, port] = process.argv.slice(2);
const targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl);
await new Promise((resolve) => (ws.onopen = resolve));
let seq = 0;
const waiting = new Map();
const errors = [];
ws.onmessage = (message) => {
  const data = JSON.parse(message.data);
  if (data.id && waiting.has(data.id)) waiting.get(data.id)(data.result);
  if (data.method === 'Runtime.exceptionThrown') errors.push(data.params.exceptionDetails.text);
};
const send = (method, params = {}) =>
  new Promise((resolve) => {
    const id = ++seq;
    waiting.set(id, resolve);
    ws.send(JSON.stringify({ id, method, params }));
  });
const js = async (expression) =>
  (await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result?.value;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const open = async (path) => {
  await send('Page.navigate', { url: site + path });
  await sleep(1200);
};
let passed = 0;
let failed = 0;
const check = (name, condition, detail = '') => {
  condition ? passed++ : failed++;
  console.log(condition ? 'PASS' : 'FAIL', name, condition ? '' : detail);
};

await send('Page.enable');
await send('Runtime.enable');

await open('/warenkorb/');
check('empty cart shows the empty message', await js(`!document.querySelector('[data-korb-leer]').hidden && document.querySelector('[data-korb-voll]').hidden`));

await open('/produkte/led-schutzbrille/');
await js(`document.querySelector('[data-menge-schritt="1"]').click()`);
check('quantity stepper goes to 2', (await js(`document.querySelector('[data-menge]').value`)) === '2');
await js(`document.querySelector('[data-in-den-korb]').click()`);
check('header badge shows 2', (await js(`document.querySelector('[data-korb-zahl]').textContent`)) === '2');
await sleep(700);
check('cart slides in with the product', await js(`document.documentElement.classList.contains('korb-offen') && document.querySelector('.schublade [data-zeile] h3').textContent.includes('Schutzbrille')`));
check('free-shipping bar is partly filled', await js(`parseFloat(document.querySelector('.schublade [data-versand-balken]').style.width) > 30`));
await js(`document.querySelector('.schublade [data-korb-schliessen]').click()`);
check('cart closes again', await js(`!document.documentElement.classList.contains('korb-offen')`));

await open('/warenkorb/');
const text = (sel) => js(`document.querySelector('${sel}').textContent.replace(/\\u00a0/g,' ').trim()`);
check('subtotal is 19,80 €', (await text('[data-zwischensumme]')) === '19,80 €', await text('[data-zwischensumme]'));
check('shipping is 4,90 € below the free-shipping line', (await text('[data-versand]')) === '4,90 €', await text('[data-versand]'));
check('total is 24,70 €', (await text('[data-gesamt]')) === '24,70 €', await text('[data-gesamt]'));
check('cart page lists one product row', (await js(`document.querySelectorAll('.korb-seite [data-zeile]').length`)) === 1);

await open('/produkte/led-gesichtsmaske-silikon/');
await js(`document.querySelector('[data-in-den-korb]').click()`);
await open('/warenkorb/');
check('shipping becomes free above 49 €', (await text('[data-versand]')) === 'kostenlos', await text('[data-versand]'));
check('total is 118,80 €', (await text('[data-gesamt]')) === '118,80 €', await text('[data-gesamt]'));

await js(`document.querySelector('.korb-seite [data-zeile="led-schutzbrille"] [data-zeile-schritt="1"]').click()`);
check('plus button in the cart raises the quantity', (await text('[data-gesamt]')) === '128,70 €', await text('[data-gesamt]'));
await js(`document.querySelector('.korb-seite [data-zeile="led-schutzbrille"] [data-entfernen]').click()`);
check('removing a product updates the total', (await text('[data-gesamt]')) === '99,00 €', await text('[data-gesamt]'));

// The static preview has no checkout function, so the button must show a clear message and recover.
await js(`document.querySelector('.korb-seite [data-zur-kasse]').click()`);
await sleep(1500);
check('checkout failure shows a message', await js(`!document.querySelector('.korb-seite [data-kasse-fehler]').hidden`));
check('checkout button is usable again', await js(`!document.querySelector('.korb-seite [data-zur-kasse]').disabled && document.querySelector('.korb-seite [data-zur-kasse]').textContent === 'Zur Kasse'`));

await open('/');
await js(`document.querySelector('[data-farbe-wahl="blau"]').click()`);
check('light switcher changes colour and text', await js(`document.querySelector('[data-licht]').dataset.farbe === 'blau' && !document.querySelector('[data-farbe-inhalt="blau"]').hidden && document.querySelector('[data-farbe-inhalt="rot"]').hidden`));
await js(`document.querySelectorAll('.hero-punkte button')[1].click()`);
check('hero slider moves to the second picture', await js(`document.querySelectorAll('.hero-folie')[1].classList.contains('aktiv')`));
await js(`document.querySelector('.produkt-karte .schnell').click()`);
await sleep(500);
check('quick add on a product card opens the cart', await js(`document.documentElement.classList.contains('korb-offen')`));

await open('/danke/?session_id=cs_test');
check('thank-you page empties the cart', (await js(`document.querySelector('[data-korb-zahl]').textContent`)) === '0');

check('no script errors on any page', errors.length === 0, errors.join(' | '));
console.log(`\n${passed} passed, ${failed} failed`);
ws.close();
process.exit(failed ? 1 : 0);
