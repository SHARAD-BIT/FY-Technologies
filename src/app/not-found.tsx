import type { Metadata } from 'next';
import Link from 'next/link';
import { Lines } from '@/components/Text';
import { getContent } from '@/lib/api';

export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent();
  return { title: c.notFound.seoTitle, robots: { index: false, follow: true } };
}

export default async function NotFound() {
  const c = await getContent();
  return (
    <main id="top" className="nf wrap" data-hero>
      <h1 className="svc-title reveal"><Lines lines={c.notFound.title} /></h1>
      <p className="lede fade">{c.notFound.body}</p>
      <Link className="btn btn-solid fade" href="/"><span>{c.notFound.cta}</span></Link>
    </main>
  );
}
