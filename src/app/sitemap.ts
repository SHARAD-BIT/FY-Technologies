import type { MetadataRoute } from 'next';
import { getContent } from '@/lib/api';
import { servicePath, siteUrl } from '@/lib/seo';
import type { PageBase } from '@/lib/types';

/**
 * lastmod comes from each entry's `updated` date in the content store, the day that
 * page's content last changed. It is left out when there is no date. Do not fall back
 * to `new Date()`: a lastmod that moves on every fetch tells Google nothing, and it
 * stops trusting the field.
 */
const lastMod = (updated?: string) => (updated && !Number.isNaN(Date.parse(updated)) ? { lastModified: updated } : {});

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const c = await getContent();
  const url = siteUrl();
  return [
    { url: `${url}/`, ...lastMod(c.seo.updated), changeFrequency: 'monthly', priority: 1 },
    ...Object.values(c.pages).filter((p: PageBase) => !p.noindex).map((p) => ({ url: `${url}${p.path}`, ...lastMod(p.updated), changeFrequency: 'monthly' as const, priority: 0.9 })),
    ...c.services.items.map((s) => ({ url: `${url}${servicePath(s.slug)}`, ...lastMod(s.updated), changeFrequency: 'monthly' as const, priority: 0.8 })),
  ];
}
