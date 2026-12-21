import type { Faq, Service, SiteContent } from './types';

/**
 * The public origin of the site. Set NEXT_PUBLIC_SITE_URL in production: canonical
 * URLs, the sitemap, robots.txt and social images are all built from it.
 */
export function siteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000');
  return raw.replace(/\/+$/, '');
}

export const servicePath = (slug: string) => `/services/${slug}`;

/** A placeholder address must never reach search engines as the company's contact. */
const isRealEmail = (email: string) => !email.endsWith('.example');

export function organizationLd(c: SiteContent) {
  const url = siteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${url}/#organization`,
    name: c.site.name,
    url,
    description: c.site.description,
    logo: `${url}/icon.svg`,
    ...(isRealEmail(c.site.email) ? { email: c.site.email } : {}),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: c.servicePage.services,
      itemListElement: c.services.items.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.name, description: s.summary, url: `${url}${servicePath(s.slug)}` },
      })),
    },
  };
}

export function websiteLd(c: SiteContent) {
  const url = siteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${url}/#website`,
    name: c.site.name,
    url,
    description: c.seo.description,
    inLanguage: c.site.locale,
    publisher: { '@id': `${url}/#organization` },
  };
}

export function faqLd(items: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function serviceLd(c: SiteContent, s: Service) {
  const url = siteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.name,
    serviceType: s.name,
    description: s.seo.description,
    url: `${url}${servicePath(s.slug)}`,
    provider: { '@id': `${url}/#organization` },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: s.name,
      itemListElement: s.includes.map((i) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: i.title, description: i.body },
      })),
    },
  };
}

export function breadcrumbLd(c: SiteContent, s: Service) {
  const url = siteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: c.ui.home, item: url },
      { '@type': 'ListItem', position: 2, name: c.servicePage.services, item: `${url}/#services` },
      { '@type': 'ListItem', position: 3, name: s.name, item: `${url}${servicePath(s.slug)}` },
    ],
  };
}
