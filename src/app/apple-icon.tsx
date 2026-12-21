import { ImageResponse } from 'next/og';
import { getContent } from '@/lib/api';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default async function AppleIcon() {
  const c = await getContent();
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#000', color: '#fff', fontSize: 88, fontWeight: 800, letterSpacing: -6 }}>
        {c.site.mark}
      </div>
    ),
    size,
  );
}
