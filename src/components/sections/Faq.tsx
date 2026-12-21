import Link from 'next/link';
import { Lines } from '@/components/Text';
import type { Faq as FaqItem, Line, NavLink } from '@/lib/types';

export default function Faq({ title, items, id = 'faq', more }: { title: Line[]; items: FaqItem[]; id?: string; more?: NavLink }) {
  return (
    <section className="faq wrap" id={id}>
      <h2 className="display reveal"><Lines lines={title} /></h2>
      <div className="faq-list">
        {items.map((f) => (
          <details className="qa glass glass-flat" key={f.q}>
            <summary>{f.q}<i /></summary>
            <div className="qa-body"><p>{f.a}</p></div>
          </details>
        ))}
        {more && <Link className="see-all more-link fade" href={more.href}>{more.label} <span>&rarr;</span></Link>}
      </div>
    </section>
  );
}
