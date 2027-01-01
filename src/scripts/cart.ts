// Shopping cart. It lives in the browser (localStorage) and stores only product
// slugs and quantities; prices are looked up on the server at checkout. The same
// code fills the slide-in cart and the full cart page.

export interface CartLine {
  slug: string;
  qty: number;
}

interface ShopProduct {
  slug: string;
  title: string;
  priceCents: number;
  image: string;
}

interface ShopData {
  products: ShopProduct[];
  freeFrom: number;
  fee: number;
}

const KEY = 'lh-warenkorb';
const MAX_QTY = 10;
const shop: ShopData = JSON.parse(document.getElementById('shop-daten')?.textContent ?? '{"products":[],"freeFrom":0,"fee":0}');
// On the live site every address starts at "/". A preview copy hosted in a folder sets
// data-basis (path back to the site root) and data-datei ("index.html") on <html>.
const basis = document.documentElement.dataset.basis ?? '/';
const datei = document.documentElement.dataset.datei ?? '';
const adresse = (path: string) => basis + path.replace(/^\//, '');
const euro = (cents: number) => (cents / 100).toLocaleString('de-DE', { style: 'currency', currency: 'EUR' });

// Some browsers block storage (private mode, embedded previews). The cart then lives
// in memory for the current page only, instead of failing.
let memory = '[]';
const store = {
  get(): string {
    try {
      return localStorage.getItem(KEY) ?? '[]';
    } catch {
      return memory;
    }
  },
  set(value: string): void {
    memory = value;
    try {
      localStorage.setItem(KEY, value);
    } catch {
      /* storage blocked: keep the in-memory copy */
    }
  },
};

export function readCart(): CartLine[] {
  try {
    const raw = JSON.parse(store.get());
    if (!Array.isArray(raw)) return [];
    return raw
      .filter((l) => l && typeof l.slug === 'string' && Number.isInteger(l.qty) && l.qty > 0)
      .filter((l) => shop.products.some((p) => p.slug === l.slug))
      .map((l) => ({ slug: l.slug, qty: Math.min(l.qty, MAX_QTY) }));
  } catch {
    return [];
  }
}

export function writeCart(lines: CartLine[]): void {
  store.set(JSON.stringify(lines));
  render();
}

export function addToCart(slug: string, qty: number): void {
  const lines = readCart();
  const line = lines.find((l) => l.slug === slug);
  if (line) line.qty = Math.min(line.qty + qty, MAX_QTY);
  else lines.push({ slug, qty: Math.min(qty, MAX_QTY) });
  writeCart(lines);
}

export function setQty(slug: string, qty: number): void {
  writeCart(
    readCart()
      .map((l) => (l.slug === slug ? { ...l, qty: Math.min(qty, MAX_QTY) } : l))
      .filter((l) => l.qty > 0),
  );
}

export function clearCart(): void {
  writeCart([]);
}

function row(line: CartLine, product: ShopProduct): HTMLElement {
  const el = document.createElement('article');
  el.className = 'korb-zeile';
  el.dataset.zeile = line.slug;
  el.innerHTML = `
    <img src="${adresse(product.image)}" alt="" width="92" height="92" loading="lazy" />
    <div>
      <h3><a href="${adresse(`/produkte/${product.slug}/`)}${datei}"></a></h3>
      <div class="korb-bedienung">
        <div class="menge">
          <button type="button" data-zeile-schritt="-1" aria-label="Menge verringern">−</button>
          <input type="number" data-zeile-menge min="1" max="${MAX_QTY}" inputmode="numeric" />
          <button type="button" data-zeile-schritt="1" aria-label="Menge erhöhen">+</button>
        </div>
        <button type="button" class="entfernen" data-entfernen>Entfernen</button>
      </div>
    </div>
    <p class="preis" data-zeilensumme></p>`;
  el.querySelector('a')!.textContent = product.title;
  const input = el.querySelector<HTMLInputElement>('[data-zeile-menge]')!;
  input.value = String(line.qty);
  input.setAttribute('aria-label', `Menge ${product.title}`);
  el.querySelector<HTMLElement>('[data-zeilensumme]')!.textContent = euro(product.priceCents * line.qty);
  return el;
}

function setAll(selector: string, text: string): void {
  document.querySelectorAll<HTMLElement>(selector).forEach((el) => (el.textContent = text));
}

let lastCount = -1;

function render(): void {
  const cart = readCart();
  const count = cart.reduce((sum, l) => sum + l.qty, 0);
  let subtotal = 0;

  document.querySelectorAll<HTMLElement>('[data-korb-liste]').forEach((list) => {
    list.replaceChildren();
    for (const line of cart) {
      const product = shop.products.find((p) => p.slug === line.slug)!;
      list.append(row(line, product));
    }
  });
  for (const line of cart) subtotal += shop.products.find((p) => p.slug === line.slug)!.priceCents * line.qty;

  const shipping = subtotal >= shop.freeFrom || subtotal === 0 ? 0 : shop.fee;
  setAll('[data-zwischensumme]', euro(subtotal));
  setAll('[data-versand]', subtotal === 0 ? '–' : shipping === 0 ? 'kostenlos' : euro(shipping));
  setAll('[data-gesamt]', euro(subtotal + shipping));
  setAll(
    '[data-versand-text]',
    subtotal === 0
      ? `Ab ${euro(shop.freeFrom)} liefern wir kostenlos.`
      : shipping === 0
        ? 'Dein Versand ist kostenlos.'
        : `Noch ${euro(shop.freeFrom - subtotal)} bis zum kostenlosen Versand.`,
  );
  document.querySelectorAll<HTMLElement>('[data-versand-balken]').forEach((bar) => {
    bar.style.width = `${Math.min(100, (subtotal / shop.freeFrom) * 100)}%`;
  });
  document.querySelectorAll<HTMLElement>('[data-korb-leer]').forEach((el) => (el.hidden = count > 0));
  document.querySelectorAll<HTMLElement>('[data-korb-voll]').forEach((el) => (el.hidden = count === 0));

  document.querySelectorAll<HTMLElement>('[data-korb-zahl]').forEach((badge) => {
    badge.textContent = String(count);
    if (lastCount !== -1 && count > lastCount) {
      badge.classList.remove('huepft');
      void badge.offsetWidth;
      badge.classList.add('huepft');
    }
  });
  lastCount = count;
}

// ---- Slide-in cart --------------------------------------------------------
const root = document.documentElement;
let opener: HTMLElement | null = null;

function openDrawer(): void {
  opener = document.activeElement as HTMLElement | null;
  root.classList.add('korb-offen');
  document.querySelector<HTMLElement>('[data-korb-schliessen]')?.focus();
}

function closeDrawer(): void {
  root.classList.remove('korb-offen');
  opener?.focus();
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && root.classList.contains('korb-offen')) closeDrawer();
});

document.addEventListener('click', async (event) => {
  const target = event.target as HTMLElement;

  if (target.closest('[data-korb-oeffnen]')) return openDrawer();
  if (target.closest('[data-korb-schliessen]')) return closeDrawer();

  const add = target.closest<HTMLElement>('[data-in-den-korb]');
  if (add) {
    const input = add.closest('[data-kauf]')?.querySelector<HTMLInputElement>('[data-menge]');
    const qty = Math.max(1, Math.min(MAX_QTY, Number(input?.value ?? 1) || 1));
    addToCart(add.dataset.inDenKorb!, qty);
    return openDrawer();
  }

  const pageStep = target.closest<HTMLElement>('[data-menge-schritt]');
  if (pageStep) {
    const input = pageStep.parentElement?.querySelector<HTMLInputElement>('[data-menge]');
    if (input) {
      const next = (Number(input.value) || 1) + Number(pageStep.dataset.mengeSchritt);
      input.value = String(Math.max(1, Math.min(MAX_QTY, next)));
    }
    return;
  }

  const line = target.closest<HTMLElement>('[data-zeile]');
  if (line) {
    const slug = line.dataset.zeile!;
    if (target.closest('[data-entfernen]')) return setQty(slug, 0);
    const step = target.closest<HTMLElement>('[data-zeile-schritt]');
    if (step) {
      const current = readCart().find((l) => l.slug === slug)?.qty ?? 1;
      return setQty(slug, Math.max(1, current + Number(step.dataset.zeileSchritt)));
    }
  }

  const pay = target.closest<HTMLButtonElement>('[data-zur-kasse]');
  if (pay) {
    const error = pay.parentElement?.querySelector<HTMLElement>('[data-kasse-fehler]');
    if (error) error.hidden = true;
    pay.disabled = true;
    pay.textContent = 'Kasse wird geöffnet';
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ items: readCart() }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.url) throw new Error(data.error || 'Die Kasse ist gerade nicht erreichbar.');
      window.location.href = data.url;
    } catch (err) {
      if (error) {
        error.textContent = `${(err as Error).message} Bitte versuche es gleich noch einmal.`;
        error.hidden = false;
      }
      pay.disabled = false;
      pay.textContent = 'Zur Kasse';
    }
  }
});

document.addEventListener('change', (event) => {
  const input = (event.target as HTMLElement).closest<HTMLInputElement>('[data-zeile-menge]');
  if (!input) return;
  setQty(input.closest<HTMLElement>('[data-zeile]')!.dataset.zeile!, Math.max(1, Number(input.value) || 1));
});

window.addEventListener('storage', (event) => {
  if (event.key === KEY) render();
});

render();
