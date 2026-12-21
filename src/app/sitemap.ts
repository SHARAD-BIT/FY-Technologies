import type { MetadataRoute } from 'next';
import { getContent } from '@/lib/api';
import { servicePath, siteUrl } from '@/lib/seo';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const c = await getContent();
  const url = siteUrl();
  return [
    { url: `${url}/`, changeFrequency: 'monthly', priority: 1 },
    ...Object.values(c.pages).map((p) => ({ url: `${url}${p.path}`, changeFrequency: 'monthly' as const, priority: 0.9 })),
    ...c.services.items.map((s) => ({ url: `${url}${servicePath(s.slug)}`, changeFrequency: 'monthly' as const, priority: 0.8 })),
  ];
}
