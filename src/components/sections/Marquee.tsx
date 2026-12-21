import { Fragment } from 'react';
import type { SiteContent } from '@/lib/types';

/** Each row is rendered twice so the loop is seamless; the copy is hidden from assistive tech. */
export default function Marquee({ marquee }: { marquee: SiteContent['marquee'] }) {
  return (
    <section className="trusted" aria-label={marquee.label}>
      <p className="trusted-label fade">{marquee.label}</p>
      <div className="marquee">
        {marquee.rows.map((row, r) => (
          <div className="marquee-row" key={r}>
            <div className={r % 2 ? 'marquee-track rev' : 'marquee-track'} data-anim="">
              {[false, true].map((copy) => row.map((name) => (
                <Fragment key={`${copy}-${name}`}>
                  <span className="name" aria-hidden={copy || undefined}>{name}</span>
                  <i className="sep" aria-hidden="true" />
                </Fragment>
              )))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
