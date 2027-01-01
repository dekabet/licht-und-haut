// Shopping cart kept in the browser (localStorage). It stores only product slugs and
// quantities; prices are looked up on the server at checkout.

export interface CartLine {
  slug: string;
  qty: number;
}

const KEY = 'lh-warenkorb';
const MAX_QTY = 10;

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
      .map((l) => ({ slug: l.slug, qty: Math.min(l.qty, MAX_QTY) }));
  } catch {
    return [];
  }
}

export function writeCart(lines: CartLine[]): void {
  store.set(JSON.stringify(lines));
  updateBadge();
  document.dispatchEvent(new CustomEvent('warenkorb:geaendert'));
}

export function addToCart(slug: string, qty: number): void {
  const lines = readCart();
  const line = lines.find((l) => l.slug === slug);
  if (line) line.qty = Math.min(line.qty + qty, MAX_QTY);
  else lines.push({ slug, qty: Math.min(qty, MAX_QTY) });
  writeCart(lines);
}

export function setQty(slug: string, qty: number): void {
  const lines = readCart()
    .map((l) => (l.slug === slug ? { ...l, qty: Math.min(qty, MAX_QTY) } : l))
    .filter((l) => l.qty > 0);
  writeCart(lines);
}

export function clearCart(): void {
  writeCart([]);
}

function updateBadge(): void {
  const count = readCart().reduce((sum, l) => sum + l.qty, 0);
  document.querySelectorAll<HTMLElement>('[data-korb-zahl]').forEach((el) => {
    el.textContent = String(count);
    el.dataset.leer = count === 0 ? 'true' : 'false';
  });
}

let hideTimer: number | undefined;

function confirmAdded(title: string): void {
  const box = document.querySelector<HTMLElement>('[data-bestaetigung]');
  const text = document.querySelector<HTMLElement>('[data-bestaetigung-text]');
  if (!box || !text) return;
  text.textContent = `${title} liegt im Warenkorb.`;
  box.hidden = false;
  window.clearTimeout(hideTimer);
  hideTimer = window.setTimeout(() => (box.hidden = true), 6000);
}

document.addEventListener('click', (event) => {
  const target = event.target as HTMLElement | null;
  const button = target?.closest<HTMLElement>('[data-in-den-korb]');
  if (button) {
    const slug = button.dataset.inDenKorb!;
    const form = button.closest('[data-kauf]');
    const input = form?.querySelector<HTMLInputElement>('[data-menge]');
    const qty = Math.max(1, Math.min(MAX_QTY, Number(input?.value ?? 1) || 1));
    addToCart(slug, qty);
    confirmAdded(button.dataset.titel ?? 'Der Artikel');
    return;
  }
  const step = target?.closest<HTMLElement>('[data-menge-schritt]');
  if (step) {
    const input = step.parentElement?.querySelector<HTMLInputElement>('[data-menge]');
    if (!input) return;
    const next = (Number(input.value) || 1) + Number(step.dataset.mengeSchritt);
    input.value = String(Math.max(1, Math.min(MAX_QTY, next)));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }
});

window.addEventListener('storage', (event) => {
  if (event.key === KEY) updateBadge();
});

updateBadge();
