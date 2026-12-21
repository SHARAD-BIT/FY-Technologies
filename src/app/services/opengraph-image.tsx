import { getContent } from '@/lib/api';
import { OG_SIZE, ogImage } from '@/lib/og';

export const alt = 'FY Technologies';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function Image() {
  const c = await getContent();
  return ogImage({ brand: c.site.mark, rest: c.site.rest, lines: c.pages.services.hero.title, tagline: c.seo.ogTagline });
}
