import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BriefLink, JsonLd, Lines, vars } from '@/components/Text';
import Cta from '@/components/sections/Cta';
import Faq from '@/components/sections/Faq';
import Services from '@/components/sections/Services';
import { getContent, getService } from '@/lib/api';
import { breadcrumbLd, faqLd, serviceLd, servicePath } from '@/lib/seo';

type Props = PageProps<'/services/[slug]'>;

/** Every service is prerendered at build time. */
export async function generateStaticParams() {
  const c = await getContent();
  return c.services.items.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const [c, s] = await Promise.all([getContent(), getService(slug)]);
  if (!s) return {};
  const title = c.seo.titleTemplate.replace('%s', s.seo.title);
  return {
    title: s.seo.title,
    description: s.seo.description,
    alternates: { canonical: servicePath(s.slug) },
    openGraph: { type: 'website', siteName: c.site.name, title, description: s.seo.description, url: servicePath(s.slug), locale: 'en_US' },
    twitter: { card: 'summary_large_image', title, description: s.seo.description },
  };
}

const no = (i: number) => String(i + 1).padStart(2, '0');

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const [c, s] = await Promise.all([getContent(), getService(slug)]);
  if (!s) notFound();
  const others = c.services.items.filter((o) => o.slug !== s.slug);
  const p = c.servicePage;

  return (
    <main>
      <section className="svc-hero wrap" data-hero>
        <nav className="crumbs fade" aria-label={c.ui.breadcrumb}>
          <Link href="/">{c.ui.home}</Link>
          <span aria-hidden="true">/</span>
          <Link href={c.pages.services.path}>{c.pages.services.crumb}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{s.name}</span>
        </nav>
        <h1 className="svc-title reveal"><Lines lines={s.hero.title} /></h1>
        <p className="lede fade" style={vars({ '--d': '.3s' })}>{s.hero.lede}</p>
        <div className="hero-ctas fade" style={vars({ '--d': '.45s' })}>
          <BriefLink className="btn btn-solid" preset={s.briefValue}><span>{c.ui.startProject}</span></BriefLink>
          <Link className="btn btn-glass glass" href={c.pages.services.path}><span>{p.allServices}</span></Link>
        </div>
      </section>

      <section className="includes wrap">
        <h2 className="display reveal"><Lines lines={p.includesTitle} /></h2>
        <div className="inc-grid">
          {s.includes.map((item, i) => (
            <article className="tile glass glass-flat fade" data-tilt="" key={item.title}>
              <div className="tile-no">{no(i)}</div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="fit wrap">
        <h2 className="display reveal"><Lines lines={p.fitTitle} /></h2>
        <ol className="fit-list">
          {s.fit.map((line) => <li className="fade" key={line}>{line}</li>)}
        </ol>
      </section>

      <Faq title={p.faqTitle} items={s.faq} />
      <Services title={p.relatedTitle} items={others} learnMore={c.ui.learnMore} />
      <Cta cta={c.cta} ui={c.ui} site={c.site} preset={s.briefValue} />

      <JsonLd data={serviceLd(c, s)} />
      <JsonLd data={breadcrumbLd(c, s)} />
      <JsonLd data={faqLd(s.faq)} />
    </main>
  );
}
