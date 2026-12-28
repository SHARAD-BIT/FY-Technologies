import Image from 'next/image';
import Link from 'next/link';
import { LinkedInIcon } from '@/components/LinkedIn';
import { BriefLink } from '@/components/Text';
import { getYear } from '@/lib/api';
import { mapsUrl, whatsappUrl } from '@/lib/contact';
import type { SiteContent } from '@/lib/types';

export default async function Footer({ c }: { c: SiteContent }) {
  const year = await getYear();
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="foot-top">
          <div className="foot-brand">
            <Link className="logo logo-lg" href="/" title={c.ui.home}>
              <Image src="/fy-mark.png" alt={c.site.name} width={426} height={279} sizes="70px" className="logo-img" />
            </Link>
            <p className="foot-line">{c.footer.line}</p>
            {c.site.address && (
              <a className="foot-addr" href={mapsUrl(c.site.address)} target="_blank" rel="noopener" title={c.ui.map}>
                <address>{c.site.address.lines.map((l) => <span key={l}>{l}</span>)}</address>
                <span className="sr-only">{c.ui.map} ({c.ui.newTab})</span>
              </a>
            )}
            {c.site.linkedin && (
              <div className="foot-social">
                <a href={c.site.linkedin} target="_blank" rel="noopener" title={c.ui.linkedin}>
                  <LinkedInIcon />
                  <span className="sr-only">{c.ui.linkedin} ({c.ui.newTab})</span>
                </a>
              </div>
            )}
          </div>
          <nav className="foot-cols" aria-label={c.site.name}>
            {c.footer.columns.map((col, i) => (
              <div key={col.title}>
                <h2>{col.title}</h2>
                {col.links.map((l) => (l.brief
                  ? <BriefLink key={l.label}>{l.label}</BriefLink>
                  : <Link key={l.label} href={l.href}>{l.label}</Link>))}
                {i === c.footer.columns.length - 1 && (
                  <>
                    {c.site.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`}>{p.label}</a>)}
                    {c.site.whatsapp && (
                      <a href={whatsappUrl(c.site.whatsapp.number, c.site.whatsapp.greeting)} target="_blank" rel="noopener">
                        {c.ui.whatsapp}<span className="sr-only"> ({c.ui.newTab})</span>
                      </a>
                    )}
                    <a href={`mailto:${c.site.email}`}>{c.site.email}</a>
                  </>
                )}
              </div>
            ))}
          </nav>
        </div>
        <div className="foot-base">
          <span>&copy; {year} {c.footer.copyright}</span>
          <a href="#top">{c.ui.backToTop} &uarr;</a>
        </div>
      </div>
    </footer>
  );
}
