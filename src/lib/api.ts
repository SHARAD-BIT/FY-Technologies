import { cacheLife, cacheTag } from 'next/cache';
import { content as localContent } from '@/data/content';
import type { Service, SiteContent } from './types';

/**
 * Where the content API lives.
 *
 * CONTENT_API_URL  an external backend or CMS that serves the same JSON shape.
 * otherwise        this app's own /api routes.
 */
function apiBase(): string {
  if (process.env.CONTENT_API_URL) return process.env.CONTENT_API_URL.replace(/\/+$/, '');
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return `http://127.0.0.1:${process.env.PORT ?? 3000}`;
}

async function fetchJson<T>(path: string): Promise<T> {
  const res = await fetch(`${apiBase()}${path}`, {
    headers: { accept: 'application/json' },
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) throw new Error(`${path} responded ${res.status}`);
  return (await res.json()) as T;
}

/**
 * All site content, read through the API and cached.
 *
 * The cached result is part of the prerendered HTML, so crawlers get the full page
 * with no client-side fetching. It refreshes in the background about once an hour;
 * call revalidateTag('content') to refresh it on demand.
 *
 * If the API cannot be reached (for example during `next build`, when this app's own
 * server is not running yet) the same data is read from the local store, so a build
 * or a page never fails because of it.
 */
export async function getContent(): Promise<SiteContent> {
  'use cache';
  cacheLife('hours');
  cacheTag('content');
  try {
    return await fetchJson<SiteContent>('/api/content');
  } catch (err) {
    console.warn(`[content] API unreachable, using local store: ${(err as Error).message}`);
    return localContent;
  }
}

/** One service by slug, or null when there is no such service. */
export async function getService(slug: string): Promise<Service | null> {
  'use cache';
  cacheLife('hours');
  cacheTag('content');
  const local = () => localContent.services.items.find((s) => s.slug === slug) ?? null;
  // Only ask the API for slugs that could exist; anything else is a 404 without a round trip.
  if (!/^[a-z0-9-]{1,80}$/.test(slug)) return null;
  try {
    const res = await fetch(`${apiBase()}/api/services/${slug}`, {
      headers: { accept: 'application/json' },
      signal: AbortSignal.timeout(5000),
    });
    if (res.status === 404) return null;
    if (!res.ok) throw new Error(`/api/services/${slug} responded ${res.status}`);
    return (await res.json()) as Service;
  } catch (err) {
    console.warn(`[content] API unreachable, using local store: ${(err as Error).message}`);
    return local();
  }
}

/** The current year, cached so the footer stays prerenderable. */
export async function getYear(): Promise<number> {
  'use cache';
  cacheLife('days');
  return new Date().getFullYear();
}
