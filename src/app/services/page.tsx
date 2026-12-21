import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { BriefLink, JsonLd } from '@/components/Text';
import { ListSplit, TileGrid } from '@/components/sections/Blocks';
import Cta from '@/components/sections/Cta';
import { getContent } from '@/lib/api';
import { crumbsLd, pageMetadata, servicePath, siteUrl } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent();
  return pageMetadata(c, c.pages.services);
}

const no = (i: number) => String(i + 1).padStart(2, '0');

export default async function ServicesPage() {
  const c = await getContent();
  const page = c.pages.services;
  const url = siteUrl();

  return (
    <main>
      <PageHero c={c} page={page}>
        <BriefLink className="btn btn-solid"><span>{c.ui.startProject}</span></BriefLink>
      </PageHero>

      <section className="svx wrap" aria-label={page.crumb}>
        {c.services.items.map((s, i) => (
          <Link className="svx-card glass glass-flat fade" data-tilt="" href={servicePath(s.slug)} key={s.slug}>
            <div className="tile-no">{no(i)}</div>
            <i className="arrow" aria-hidden="true" />
            <h2>{s.name}</h2>
            <p>{s.summary}</p>
            <ul className="feats">{s.includes.slice(0, 4).map((inc) => <li key={inc.title}>{inc.title}</li>)}</ul>
          </Link>
        ))}
      </section>

      <TileGrid title={page.together.title} lede={page.together.lede} items={page.together.items} cols={2} />
      <ListSplit title={page.engage.title} items={page.engage.items} more={page.engage.more} />
      <Cta cta={c.cta} ui={c.ui} site={c.site} />

      <JsonLd data={crumbsLd(c, [{ name: page.crumb, path: page.path }])} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          itemListElement: c.services.items.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.name, url: `${url}${servicePath(s.slug)}` })),
        }}
      />
    </main>
  );
}
