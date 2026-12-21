import { getContent, getService } from '@/lib/api';
import { OG_SIZE, ogImage } from '@/lib/og';

export const alt = 'FY Technologies';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [c, s] = await Promise.all([getContent(), getService(slug)]);
  return ogImage({ brand: c.site.mark, rest: c.site.rest, lines: s ? s.hero.title : c.seo.ogTitle, tagline: c.seo.ogTagline });
}
