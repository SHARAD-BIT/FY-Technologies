import { Lines } from '@/components/Text';
import type { Faq as FaqItem, Line } from '@/lib/types';

export default function Faq({ title, items }: { title: Line[]; items: FaqItem[] }) {
  return (
    <section className="faq wrap" id="faq">
      <h2 className="display reveal"><Lines lines={title} /></h2>
      <div className="faq-list">
        {items.map((f) => (
          <details className="qa glass glass-flat" key={f.q}>
            <summary>{f.q}<i /></summary>
            <div className="qa-body"><p>{f.a}</p></div>
          </details>
        ))}
      </div>
    </section>
  );
}
