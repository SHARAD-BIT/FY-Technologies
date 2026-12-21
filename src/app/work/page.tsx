import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { BriefLink, JsonLd, Lines } from '@/components/Text';
import { TileGrid } from '@/components/sections/Blocks';
import { Device } from '@/components/sections/Built';
import Cta from '@/components/sections/Cta';
import Marquee from '@/components/sections/Marquee';
import { DemoCard, ProjectStack } from '@/components/sections/Work';
import { getContent } from '@/lib/api';
import { crumbsLd, pageMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent();
  return pageMetadata(c, c.pages.work);
}

export default async function WorkPage() {
  const c = await getContent();
  const page = c.pages.work;

  return (
    <main>
      <PageHero c={c} page={page}>
        <BriefLink className="btn btn-solid"><span>{c.ui.startProject}</span></BriefLink>
        <Link className="btn btn-glass glass" href={c.pages.services.path}><span>{c.servicePage.allServices}</span></Link>
      </PageHero>

      <ProjectStack projects={c.projects} newTab={c.ui.newTab} />
      <Marquee marquee={c.marquee} />

      {page.items.map((item) => (
        <section className="case" id={item.key} key={item.key}>
          <div className="case-head wrap">
            <h2 className="display reveal"><Lines lines={item.title} /></h2>
            <div className="case-side fade">
              <p className="lede">{item.body}</p>
              <ul className="ticks">{item.points.map((p) => <li key={p}>{p}</li>)}</ul>
              <Link className="see-all" href={item.link.href}>{item.link.label} <span>&rarr;</span></Link>
            </div>
          </div>
          {item.key === 'website'
            ? <Device built={c.built} />
            : <div className="wrap"><DemoCard kind={item.key} work={c.work} /></div>}
        </section>
      ))}

      <TileGrid title={page.also.title} items={page.also.items} />
      <Cta cta={c.cta} ui={c.ui} site={c.site} />

      <JsonLd data={crumbsLd(c, [{ name: page.crumb, path: page.path }])} />
    </main>
  );
}
