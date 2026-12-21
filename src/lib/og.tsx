import { ImageResponse } from 'next/og';
import type { Line } from './types';

export const OG_SIZE = { width: 1200, height: 630 };

/** The social sharing card: brand, a two-line headline and a tagline, on black. */
export function ogImage({ brand, rest, lines, tagline }: { brand: string; rest: string; lines: Line[]; tagline: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          padding: '64px 72px', color: '#f5f5f7', backgroundColor: '#000',
          backgroundImage: 'radial-gradient(900px 520px at 22% 0%, rgba(255,255,255,0.16), rgba(0,0,0,0) 70%)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'baseline', fontSize: 34 }}>
          <span style={{ fontWeight: 800, letterSpacing: -2 }}>{brand}</span>
          <span style={{ marginLeft: 12, color: 'rgba(245,245,247,0.72)' }}>{rest}</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: lines.some((l) => l.text.length > 24) ? 78 : 112, fontWeight: 700, letterSpacing: -5, lineHeight: 1 }}>
          {lines.map((line) => (
            <span key={line.text} style={{ color: line.chrome ? '#a9a9af' : '#f5f5f7' }}>{line.text}</span>
          ))}
        </div>
        <div style={{ display: 'flex', fontSize: 30, color: 'rgba(245,245,247,0.72)' }}>{tagline}</div>
      </div>
    ),
    OG_SIZE,
  );
}
