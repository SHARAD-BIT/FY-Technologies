import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { BriefLink, JsonLd, Scrub } from '@/components/Text';
import { ListSplit, TileGrid } from '@/components/sections/Blocks';
import Cta from '@/components/sections/Cta';
import Proof from '@/components/sections/Proof';
import { getContent } from '@/lib/api';
import { crumbsLd, pageMetadata, siteUrl } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent();
  return pageMetadata(c, c.pages.about);
}

export default async function AboutPage() {
  const c = await getContent();
  const page = c.pages.about;
  const url = siteUrl();

  return (
    <main>
      <PageHero c={c} page={page}>
        <BriefLink className="btn btn-solid"><span>{c.ui.startProject}</span></BriefLink>
        <Link className="btn btn-glass glass" href={c.pages.process.path}><span>{c.pages.services.engage.more.label}</span></Link>
      </PageHero>

      <section className="intro wrap">
        <div className="intro-grid">
          <h2 className="statement" data-scrub=""><Scrub parts={page.statement} /></h2>
          <div className="intro-side about-body fade">
            {page.body.map((p) => <p className="lede" key={p}>{p}</p>)}
          </div>
        </div>
      </section>

      <TileGrid title={page.values.title} items={page.values.items} />
      <Proof proof={c.proof} />
      <ListSplit title={page.never.title} items={page.never.items} />
      <Cta cta={c.cta} ui={c.ui} site={c.site} />

      <JsonLd data={crumbsLd(c, [{ name: page.crumb, path: page.path }])} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: page.seo.title,
          description: page.seo.description,
          url: `${url}${page.path}`,
          about: { '@id': `${url}/#organization` },
        }}
      />
    </main>
  );
}
