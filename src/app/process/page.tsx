import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { BriefLink, JsonLd } from '@/components/Text';
import { ListSplit, TileGrid } from '@/components/sections/Blocks';
import Cta from '@/components/sections/Cta';
import Faq from '@/components/sections/Faq';
import Process from '@/components/sections/Process';
import { getContent } from '@/lib/api';
import { crumbsLd, faqLd, pageMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent();
  return pageMetadata(c, c.pages.process);
}

export default async function ProcessPage() {
  const c = await getContent();
  const page = c.pages.process;

  return (
    <main>
      <PageHero c={c} page={page}>
        <BriefLink className="btn btn-solid"><span>{c.ui.startProject}</span></BriefLink>
        <Link className="btn btn-glass glass" href={c.pages.faq.path}><span>{c.faq.more.label}</span></Link>
      </PageHero>

      <Process process={c.process} title={page.stepsTitle} details={page.details} labels={page.labels} />
      <TileGrid title={page.working.title} items={page.working.items} cols={2} />
      <ListSplit id="after-launch" title={page.after.title} lede={page.after.lede} items={page.after.items} />
      <Faq title={page.faqTitle} items={page.faq} more={c.faq.more} />
      <Cta cta={c.cta} ui={c.ui} site={c.site} />

      <JsonLd data={crumbsLd(c, [{ name: page.crumb, path: page.path }])} />
      <JsonLd data={faqLd(page.faq)} />
    </main>
  );
}
