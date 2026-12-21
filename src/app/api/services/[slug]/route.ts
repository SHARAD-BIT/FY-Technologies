import { content } from '@/data/content';

const CACHE = 'public, s-maxage=300, stale-while-revalidate=86400';

export function generateStaticParams() {
  return content.services.items.map((s) => ({ slug: s.slug }));
}

/** GET /api/services/crm-development  ->  one service. */
export async function GET(_req: Request, ctx: RouteContext<'/api/services/[slug]'>) {
  const { slug } = await ctx.params;
  const service = content.services.items.find((s) => s.slug === slug);
  if (!service) return Response.json({ error: `Unknown service "${slug}"` }, { status: 404 });
  return Response.json(service, { headers: { 'cache-control': CACHE } });
}
