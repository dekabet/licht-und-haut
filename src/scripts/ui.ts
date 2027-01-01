// Small interactions: reveal on scroll, header shadow, hero slider, light-colour
// switcher, product gallery and the sticky buy bar. Everything degrades to a plain,
// fully visible page when scripts are off or motion is reduced.

const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---- Reveal on scroll -------------------------------------------------------
const reveal = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('sichtbar');
        reveal.unobserve(entry.target);
      }
    }
  },
  { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
);
document.querySelectorAll('.auftritt').forEach((el) => reveal.observe(el));

// ---- Header shadow once the page is scrolled --------------------------------
const header = document.querySelector('.kopf');
const onScroll = () => header?.classList.toggle('gescrollt', window.scrollY > 12);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ---- Hero slider --------------------------------------------------------------
document.querySelectorAll<HTMLElement>('[data-hero]').forEach((hero) => {
  const images = [...hero.querySelectorAll<HTMLElement>('.hero-bild')];
  const slides = [...hero.querySelectorAll<HTMLElement>('.hero-folie')];
  const dots = [...hero.querySelectorAll<HTMLElement>('.hero-punkte button')];
  if (slides.length < 2) return;
  let index = 0;
  let timer: number | undefined;

  const show = (next: number) => {
    index = (next + slides.length) % slides.length;
    [images, slides, dots].forEach((group) => group.forEach((el, i) => el.classList.toggle('aktiv', i === index)));
    dots.forEach((dot, i) => dot.setAttribute('aria-current', i === index ? 'true' : 'false'));
  };
  const start = () => {
    window.clearInterval(timer);
    if (!calm) timer = window.setInterval(() => show(index + 1), 7000);
  };

  dots.forEach((dot, i) =>
    dot.addEventListener('click', () => {
      show(i);
      start();
    }),
  );
  hero.addEventListener('mouseenter', () => window.clearInterval(timer));
  hero.addEventListener('mouseleave', start);
  hero.addEventListener('focusin', () => window.clearInterval(timer));
  hero.addEventListener('focusout', start);
  start();
});

// ---- Light-colour switcher -----------------------------------------------------
document.querySelectorAll<HTMLElement>('[data-licht]').forEach((box) => {
  const buttons = [...box.querySelectorAll<HTMLButtonElement>('[data-farbe-wahl]')];
  const panels = [...box.querySelectorAll<HTMLElement>('[data-farbe-inhalt]')];
  buttons.forEach((button) =>
    button.addEventListener('click', () => {
      const colour = button.dataset.farbeWahl!;
      box.dataset.farbe = colour;
      buttons.forEach((b) => b.setAttribute('aria-selected', String(b === button)));
      panels.forEach((panel) => (panel.hidden = panel.dataset.farbeInhalt !== colour));
    }),
  );
});

// ---- Product gallery -----------------------------------------------------------
document.querySelectorAll<HTMLElement>('[data-galerie]').forEach((gallery) => {
  const images = [...gallery.querySelectorAll<HTMLElement>('.galerie-gross img')];
  const thumbs = [...gallery.querySelectorAll<HTMLButtonElement>('.galerie-klein button')];
  thumbs.forEach((thumb, i) =>
    thumb.addEventListener('click', () => {
      images.forEach((img, j) => img.classList.toggle('aktiv', i === j));
      thumbs.forEach((t, j) => t.setAttribute('aria-pressed', String(i === j)));
    }),
  );
});

// ---- Sticky buy bar: appears when the main buy button has scrolled away --------
const bar = document.querySelector<HTMLElement>('[data-kaufleiste]');
const buy = document.querySelector<HTMLElement>('[data-kauf]');
if (bar && buy) {
  new IntersectionObserver(([entry]) => {
    bar.classList.toggle('sichtbar', !entry.isIntersecting && entry.boundingClientRect.top < 0);
  }).observe(buy);
}
