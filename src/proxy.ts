import { NextResponse, type NextRequest } from 'next/server';
import { content } from '@/data/content';

/**
 * Gives unknown service URLs a real 404 status.
 *
 * Pages are streamed, so by the time a page discovers its slug does not exist the
 * response has already started as 200 (a "soft 404"). Checking the slug here, before
 * rendering starts, lets search engines see a proper 404 instead.
 */

const TTL = 5 * 60 * 1000;
let remote: { slugs: Set<string>; at: number } | null = null;

async function knownSlugs(): Promise<Set<string> | null> {
  const external = process.env.CONTENT_API_URL?.replace(/\/+$/, '');
  if (!external) return new Set(content.services.items.map((s) => s.slug));
  if (remote && Date.now() - remote.at < TTL) return remote.slugs;
  try {
    const res = await fetch(`${external}/api/services`, { signal: AbortSignal.timeout(2000) });
    if (!res.ok) throw new Error(String(res.status));
    const items = (await res.json()) as { slug: string }[];
    remote = { slugs: new Set(items.map((i) => i.slug)), at: Date.now() };
    return remote.slugs;
  } catch {
    return remote?.slugs ?? null; // unsure: let the page decide
  }
}

export async function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.match(/^\/services\/([^/]+)\/?$/)?.[1];
  if (!slug) return NextResponse.next();
  const slugs = await knownSlugs();
  if (slugs && !slugs.has(slug)) {
    // No route matches this path, so Next.js answers with not-found.tsx and a 404 status.
    return NextResponse.rewrite(new URL('/404', request.url));
  }
  return NextResponse.next();
}

export const config = { matcher: '/services/:slug' };
