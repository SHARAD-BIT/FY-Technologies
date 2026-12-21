import Link from 'next/link';
import { Lines } from '@/components/Text';
import { servicePath } from '@/lib/seo';
import type { Line, NavLink, Service } from '@/lib/types';

/** The list of services. Used on the home page (all) and on a service page (the others). */
export default function Services({ title, items, learnMore, id, more }: { title: Line[]; items: Service[]; learnMore: string; id?: string; more?: NavLink }) {
  return (
    <section className="services wrap" id={id}>
      <h2 className="display services-title reveal"><Lines lines={title} /></h2>
      <div className="rows">
        {items.map((s) => (
          <Link className="row fade" id={id ? `svc-${s.slug}` : undefined} href={servicePath(s.slug)} key={s.slug}>
            <h3>{s.name}</h3>
            <p>{s.summary}</p>
            <span className="row-cta">{learnMore} &rarr;</span>
          </Link>
        ))}
      </div>
      {more && <Link className="see-all more-link fade" href={more.href}>{more.label} <span>&rarr;</span></Link>}
    </section>
  );
}
