// Structured data helpers (schema.org JSON-LD).
import { site } from '../data/site';
import type { Product } from '../data/products';

const abs = (path: string) => new URL(path, site.url).href;

export function breadcrumbLd(items: { label: string; href: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ label: 'Startseite', href: '/' }, ...items].map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.label,
      item: abs(item.href),
    })),
  };
}

export function productLd(p: Product) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.title,
    description: p.short,
    sku: p.slug,
    brand: { '@type': 'Brand', name: site.name },
    ...(p.image ? { image: abs(p.image) } : {}),
    offers: {
      '@type': 'Offer',
      url: abs(`/produkte/${p.slug}/`),
      priceCurrency: 'EUR',
      price: (p.priceCents / 100).toFixed(2),
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
      shippingDetails: {
        '@type': 'OfferShippingDetails',
        shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'DE' },
        shippingRate: {
          '@type': 'MonetaryAmount',
          currency: 'EUR',
          value: (p.priceCents >= site.shipping.freeFromCents ? 0 : site.shipping.feeCents / 100).toFixed(2),
        },
      },
      hasMerchantReturnPolicy: {
        '@type': 'MerchantReturnPolicy',
        applicableCountry: 'DE',
        returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
        merchantReturnDays: 14,
      },
    },
  };
}

export function faqLd(faq: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function articleLd(a: { title: string; description: string; date: Date; slug: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: a.description,
    datePublished: a.date.toISOString().slice(0, 10),
    dateModified: a.date.toISOString().slice(0, 10),
    inLanguage: 'de',
    mainEntityOfPage: abs(`/ratgeber/${a.slug}/`),
    author: { '@type': 'Organization', name: site.name },
    publisher: { '@type': 'Organization', name: site.name },
  };
}

export function organizationLd() {
  return [
    { '@context': 'https://schema.org', '@type': 'Organization', name: site.name, url: site.url },
    { '@context': 'https://schema.org', '@type': 'WebSite', name: site.name, url: site.url, inLanguage: 'de' },
  ];
}
