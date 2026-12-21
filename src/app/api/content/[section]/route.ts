import { content } from '@/data/content';
import type { SiteContent } from '@/lib/types';

const CACHE = 'public, s-maxage=300, stale-while-revalidate=86400';

export function generateStaticParams() {
  return Object.keys(content).map((section) => ({ section }));
}

/** GET /api/content/hero, /api/content/faq, ...  ->  one top-level section. */
export async function GET(_req: Request, ctx: RouteContext<'/api/content/[section]'>) {
  const { section } = await ctx.params;
  if (!Object.hasOwn(content, section)) {
    return Response.json({ error: `Unknown section "${section}"`, sections: Object.keys(content) }, { status: 404 });
  }
  return Response.json(content[section as keyof SiteContent], { headers: { 'cache-control': CACHE } });
}
