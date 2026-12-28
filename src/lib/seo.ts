import type { Metadata } from 'next';
import type { Faq, PageBase, Service, SiteContent } from './types';
import { isRealEmail, mapsUrl } from '@/lib/contact';

/**
 * The public origin of the site. Set NEXT_PUBLIC_SITE_URL in production: canonical
 * URLs, the sitemap, robots.txt and social images are all built from it.
 */
export function siteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000');
  return raw.replace(/\/+$/, '');
}

export const servicePath = (slug: string) => `/services/${slug}`;

/** Title, description, canonical URL and share tags for a standalone page. */
export function pageMetadata(c: SiteContent, page: PageBase): Metadata {
  const title = c.seo.titleTemplate.replace('%s', page.seo.title);
  return {
    title: page.seo.title,
    description: page.seo.description,
    alternates: { canonical: page.path },
    ...(page.noindex ? { robots: { index: false, follow: true } } : {}),
    openGraph: { type: 'website', siteName: c.site.name, title, description: page.seo.description, url: page.path, locale: 'en_US' },
    twitter: { card: 'summary_large_image', title, description: page.seo.description },
  };
}


export function organizationLd(c: SiteContent) {
  const url = siteUrl();
  return {
    '@context': 'https://schema.org',
    // With an office address the company is also a local business, which is what Google reads
    // for local results. It supports a Google Business Profile; it does not replace one.
    '@type': c.site.address ? ['Organization', 'ProfessionalService'] : 'Organization',
    '@id': `${url}/#organization`,
    name: c.site.name,
    url,
    description: c.site.description,
    logo: `${url}/logo.png`,
    image: `${url}/logo.png`,
    ...(isRealEmail(c.site.email) ? { email: c.site.email } : {}),
    ...(c.site.linkedin ? { sameAs: [c.site.linkedin] } : {}),
    ...(c.site.address
      ? {
          address: {
            '@type': 'PostalAddress',
            streetAddress: c.site.address.street,
            addressLocality: c.site.address.locality,
            addressRegion: c.site.address.region,
            postalCode: c.site.address.postalCode,
            addressCountry: c.site.address.country,
          },
          hasMap: mapsUrl(c.site.address),
        }
      : {}),
    ...(c.site.phones.length
      ? {
          telephone: c.site.phones[0].tel,
          contactPoint: c.site.phones.map((p) => ({ '@type': 'ContactPoint', telephone: p.tel, contactType: 'customer service' })),
        }
      : {}),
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

/** The breadcrumb trail below Home, for search results. */
export function crumbsLd(c: SiteContent, trail: { name: string; path: string }[]) {
  const url = siteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: c.ui.home, path: '' }, ...trail].map((t, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: t.name,
      item: `${url}${t.path}`,
    })),
  };
}

export const breadcrumbLd = (c: SiteContent, s: Service) =>
  crumbsLd(c, [{ name: c.pages.services.crumb, path: c.pages.services.path }, { name: s.name, path: servicePath(s.slug) }]);
