import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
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
  // Each Apply button starts an email with the position already in the subject line.
  const apply = (position: string) => `mailto:${c.site.email}?subject=${encodeURIComponent(`${page.subject}: ${position}`)}`;

  return (
    <main>
      <PageHero c={c} page={page} />

      <section className="fit wrap" id="positions">
        <h2 className="display reveal"><Lines lines={page.openTitle} /></h2>
        <div>
          <p className="lede fit-lede fade">
            {page.applyBefore} <a href={`mailto:${c.site.email}`}>{c.site.email}</a> {page.applyAfter}
          </p>
          <ol className="fit-list job-list">
            {page.positions.map((p) => (
              <li className="fade" key={p.title}>
                <div>
                  <h3>{p.title}</h3>
                  {p.body && <p>{p.body}</p>}
                </div>
                <a className="row-cta" href={apply(p.title)}>
                  {page.apply}<span className="sr-only">: {p.title}</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <JsonLd data={crumbsLd(c, [{ name: page.crumb, path: page.path }])} />
    </main>
  );
}
