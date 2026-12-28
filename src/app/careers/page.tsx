import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import Positions from '@/components/Positions';
import { JsonLd, Lines } from '@/components/Text';
import { getContent } from '@/lib/api';
import { crumbsLd, pageMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent();
  return pageMetadata(c, c.pages.careers);
}

export default async function CareersPage() {
  const c = await getContent();
  const page = c.pages.careers;
  return (
    <main>
      <PageHero c={c} page={page} />

      <section className="fit wrap" id="positions">
        <h2 className="display reveal"><Lines lines={page.openTitle} /></h2>
        <div>
          <p className="lede fit-lede fade">
            {page.applyBefore} <a href={`mailto:${c.site.email}`}>{c.site.email}</a> {page.applyAfter}
          </p>
          <Positions page={page} email={c.site.email} />
        </div>
      </section>

      <JsonLd data={crumbsLd(c, [{ name: page.crumb, path: page.path }])} />
    </main>
  );
}
