import Image from 'next/image';
import Link from 'next/link';
import { BriefLink } from '@/components/Text';
import { getYear } from '@/lib/api';
import type { SiteContent } from '@/lib/types';

export default async function Footer({ c }: { c: SiteContent }) {
  const year = await getYear();
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="foot-top">
          <div className="foot-brand">
            <Link className="logo logo-lg" href="/" title={c.ui.home}>
              <Image src="/logo.png" alt="" width={44} height={44} className="logo-mark" />
              <b>{c.site.mark}</b>{' '}
              <span>{c.site.rest}</span>
            </Link>
            <p className="foot-line">{c.footer.line}</p>
          </div>
          <nav className="foot-cols" aria-label={c.site.name}>
            {c.footer.columns.map((col, i) => (
              <div key={col.title}>
                <h2>{col.title}</h2>
                {col.links.map((l) => (l.brief
                  ? <BriefLink key={l.label}>{l.label}</BriefLink>
                  : <Link key={l.label} href={l.href}>{l.label}</Link>))}
                {i === c.footer.columns.length - 1 && <a href={`mailto:${c.site.email}`}>{c.site.email}</a>}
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
