import type { Metadata } from 'next';
import Built from '@/components/sections/Built';
import Compare from '@/components/sections/Compare';
import Cta from '@/components/sections/Cta';
import Faq from '@/components/sections/Faq';
import Hero from '@/components/sections/Hero';
import { Intro, Pain } from '@/components/sections/Intro';
import Marquee from '@/components/sections/Marquee';
import Process from '@/components/sections/Process';
import Proof from '@/components/sections/Proof';
import Services from '@/components/sections/Services';
import Why from '@/components/sections/Why';
import Work from '@/components/sections/Work';
import { getContent } from '@/lib/api';

export const metadata: Metadata = { alternates: { canonical: '/' } };

export default async function Home() {
  const c = await getContent();
  return (
    <main>
      <Hero hero={c.hero} ui={c.ui} />
      <Built built={c.built} />
      <Marquee marquee={c.marquee} />
      <Intro intro={c.intro} services={c.services.items} />
      <Pain pain={c.pain} />
      <Work work={c.work} />
      <Compare compare={c.compare} />
      <Services id="services" title={c.services.title} items={c.services.items} learnMore={c.ui.learnMore} more={c.services.more} />
      <Process process={c.process} more={c.process.more} />
      <Proof proof={c.proof} />
      <Why why={c.why} />
      <Faq title={c.faq.title} items={c.faq.items} more={c.faq.more} />
      <Cta cta={c.cta} ui={c.ui} site={c.site} />
    </main>
  );
}
