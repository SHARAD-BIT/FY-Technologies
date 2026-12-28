import type { Metadata } from 'next';
import BriefForm from '@/components/BriefForm';
import PageHero from '@/components/PageHero';
import { JsonLd } from '@/components/Text';
import { getContent } from '@/lib/api';
import { mapsUrl, whatsappUrl } from '@/lib/contact';
import { crumbsLd, pageMetadata, siteUrl } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent();
  return pageMetadata(c, c.pages.contact);
}

const no = (i: number) => String(i + 1).padStart(2, '0');

export default async function ContactPage() {
  const c = await getContent();
  const page = c.pages.contact;
  const url = siteUrl();

  return (
    <main>
      <PageHero c={c} page={page} />

      <section className="ct wrap">
        <aside className="ct-side">
          {c.site.whatsapp && (
            <a className="ct-method glass glass-flat fade" href={whatsappUrl(c.site.whatsapp.number, c.site.whatsapp.greeting)} target="_blank" rel="noopener">
              <span className="ct-label">{page.whatsappLabel}</span>
              <span className="ct-value">{c.site.whatsapp.label}</span>
              <span className="sr-only">({c.ui.newTab})</span>
              <i className="arrow" aria-hidden="true" />
            </a>
          )}
          {c.site.phones.length > 0 && (
            <div className="ct-method ct-phones glass glass-flat fade">
              <span className="ct-label">{page.phoneLabel}</span>
              {c.site.phones.map((p) => <a className="ct-value" key={p.tel} href={`tel:${p.tel}`}>{p.label}</a>)}
            </div>
          )}
          <a className="ct-method glass glass-flat fade" href={`mailto:${c.site.email}`}>
            <span className="ct-label">{page.emailLabel}</span>
            <span className="ct-value">{c.site.email}</span>
            <i className="arrow" aria-hidden="true" />
          </a>
          {c.site.address && (
            <a className="ct-method glass glass-flat fade" href={mapsUrl(c.site.address)} target="_blank" rel="noopener">
              <span className="ct-label">{page.addressLabel}</span>
              <address className="ct-value ct-address">
                {c.site.address.lines.map((l) => <span key={l}>{l}</span>)}
              </address>
              <span className="ct-hint">{c.ui.map}<span className="sr-only"> ({c.ui.newTab})</span></span>
              <i className="arrow" aria-hidden="true" />
            </a>
          )}
          <div className="ct-next fade">
            <h2>{page.next.title}</h2>
            <ol>
              {page.next.steps.map((s, i) => (
                <li key={s.title}>
                  <span className="tile-no">{no(i)}</span>
                  <div><h3>{s.title}</h3><p>{s.body}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </aside>
        <BriefForm copy={c.brief} email={c.site.email} whatsapp={c.site.whatsapp?.number} title={page.formTitle} />
      </section>

      <JsonLd data={crumbsLd(c, [{ name: page.crumb, path: page.path }])} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: page.seo.title,
          description: page.seo.description,
          url: `${url}${page.path}`,
          about: { '@id': `${url}/#organization` },
        }}
      />
    </main>
  );
}
