import Link from 'next/link';
import { BriefLink, Scrub } from '@/components/Text';
import { servicePath } from '@/lib/seo';
import type { SiteContent } from '@/lib/types';

export function Intro({ intro, services }: { intro: SiteContent['intro']; services: SiteContent['services']['items'] }) {
  const cells = [
    ...services.map((s) => ({ ...s.cell, href: servicePath(s.slug) })),
    intro.support,
  ];
  return (
    <section className="intro wrap" id="about">
      <div className="intro-grid">
        <h2 className="statement" data-scrub=""><Scrub parts={intro.statement} /></h2>
        <div className="intro-side fade">
          <p className="lede">{intro.body}</p>
          <div className="text-links">
            {intro.links.map((l) => (
              <Link key={l.href} className={l.quiet ? 'quiet' : undefined} href={l.href}>{l.label} &rarr;</Link>
            ))}
          </div>
        </div>
      </div>
      <div className="cells glass glass-flat fade">
        {cells.map((c) => (
          <Link className="cell" href={c.href} key={c.label}>
            <span className="tag">{c.tag}</span>
            <i className="arrow" />
            <span className="cell-label">{c.label}</span>
            <span className="cell-blurb">{c.blurb}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function Pain({ pain }: { pain: SiteContent['pain'] }) {
  return (
    <section className="pain wrap-narrow">
      <p className="pain-big" data-scrub=""><Scrub parts={pain.big} /></p>
      <p className="pain-small fade">
        {pain.small.before}<span className="g-underline">{pain.small.underline}</span>{pain.small.after}
      </p>
      <BriefLink className="btn btn-glass glass fade"><span>{pain.cta}</span></BriefLink>
    </section>
  );
}
