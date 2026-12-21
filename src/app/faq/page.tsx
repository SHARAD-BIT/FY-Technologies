import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import { BriefLink, JsonLd } from '@/components/Text';
import Cta from '@/components/sections/Cta';
import Faq from '@/components/sections/Faq';
import { getContent } from '@/lib/api';
import { crumbsLd, faqLd, pageMetadata, servicePath } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent();
  return pageMetadata(c, c.pages.faq);
}

export default async function FaqPage() {
  const c = await getContent();
  const page = c.pages.faq;

  return (
    <main>
      <PageHero c={c} page={page}>
        <BriefLink className="btn btn-solid"><span>{c.ui.startProject}</span></BriefLink>
      </PageHero>

      <Faq id="basics" title={page.generalTitle} items={c.faq.items} />
      <Faq id="working-together" title={page.workingTitle} items={c.pages.process.faq} />
      {c.services.items.map((s) => (
        <Faq
          key={s.slug}
          id={s.slug}
          title={[{ text: s.cell.label }]}
          items={s.faq}
          more={{ label: page.serviceMore, href: servicePath(s.slug) }}
        />
      ))}
      <Cta cta={c.cta} ui={c.ui} site={c.site} />

      <JsonLd data={crumbsLd(c, [{ name: page.crumb, path: page.path }])} />
      {/* The process and service questions are marked up on their own pages, so each answer is claimed once. */}
      <JsonLd data={faqLd(c.faq.items)} />
    </main>
  );
}
