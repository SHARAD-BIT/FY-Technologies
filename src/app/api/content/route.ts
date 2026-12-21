import { content } from '@/data/content';

const CACHE = 'public, s-maxage=300, stale-while-revalidate=86400';

/** GET /api/content  ->  everything the site renders. */
export async function GET() {
  return Response.json(content, { headers: { 'cache-control': CACHE } });
}
