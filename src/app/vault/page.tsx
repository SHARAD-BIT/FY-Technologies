import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import VaultForm from '@/components/VaultForm';
import { JsonLd } from '@/components/Text';
import { getContent } from '@/lib/api';
import { crumbsLd, pageMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent();
  return pageMetadata(c, c.pages.vault);
}

export default async function VaultPage() {
  const c = await getContent();
  const page = c.pages.vault;
  return (
    <main>
      <PageHero c={c} page={page} />

      <section className="vault wrap" id="documents">
        <VaultForm copy={page.form} email={c.site.email} />
        <noscript>
          <p className="lede vault-nojs">
            {page.form.noScript} <a href={`mailto:${c.site.email}`}>{c.site.email}</a>.
          </p>
        </noscript>
      </section>

      <JsonLd data={crumbsLd(c, [{ name: page.crumb, path: page.path }])} />
    </main>
  );
}
