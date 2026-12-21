import { content } from '@/data/content';

const CACHE = 'public, s-maxage=300, stale-while-revalidate=86400';

/** GET /api/services  ->  every service, in display order. */
export async function GET() {
  return Response.json(content.services.items, { headers: { 'cache-control': CACHE } });
}
