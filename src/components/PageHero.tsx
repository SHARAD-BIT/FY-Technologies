import Link from 'next/link';
import type { ReactNode } from 'react';
import { Lines, vars } from '@/components/Text';
import type { PageBase, SiteContent } from '@/lib/types';

/** The opening screen of a standalone page: breadcrumb, headline, a short introduction and optional buttons. */
export default function PageHero({ c, page, children }: { c: SiteContent; page: PageBase; children?: ReactNode }) {
  return (
    <section className="svc-hero wrap" data-hero>
      <nav className="crumbs fade" aria-label={c.ui.breadcrumb}>
        <Link href="/">{c.ui.home}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{page.crumb}</span>
      </nav>
      <h1 className="svc-title reveal"><Lines lines={page.hero.title} /></h1>
      <p className="lede fade" style={vars({ '--d': '.3s' })}>{page.hero.lede}</p>
      {children && <div className="hero-ctas fade" style={vars({ '--d': '.45s' })}>{children}</div>}
    </section>
  );
}
