import type { MetadataRoute } from 'next';
import { getContent } from '@/lib/api';

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const c = await getContent();
  return {
    name: c.site.name,
    short_name: c.site.name,
    description: c.seo.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#000000',
    theme_color: '#000000',
    icons: [
      { src: '/icon.png', sizes: '128x128', type: 'image/png' },
      { src: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
      { src: '/logo.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
