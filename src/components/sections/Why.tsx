import Link from 'next/link';
import { Lines } from '@/components/Text';
import type { SiteContent } from '@/lib/types';

const no = (i: number) => String(i + 1).padStart(2, '0');

export default function Why({ why }: { why: SiteContent['why'] }) {
  const tiles = why.tiles.slice(0, -1);
  const last = why.tiles[why.tiles.length - 1];
  return (
    <section className="why wrap" id="why">
      <div className="bento">
        <h2 className="display why-title reveal"><Lines lines={why.title} /></h2>
        {tiles.map((t, i) => (
          <article className="tile glass glass-flat fade" data-tilt="" key={t.title}>
            <div className="tile-no">{no(i)}</div>
            <h3>{t.title}</h3>
            <p>{t.body}</p>
          </article>
        ))}
        <article className="tile tile-art fade">
          <div className="log" aria-hidden="true">
            <p><b>{why.log.command}</b> {why.log.version}</p>
            {why.log.rows.map((r, i) => (
              <p key={r.label} className={i === why.log.rows.length - 1 ? 'log-watch' : undefined}><i />{r.label}<span>{r.status}</span></p>
            ))}
          </div>
          <div className="tile-glass glass">
            <div className="tile-no">{no(tiles.length)}</div>
            <h3>{last.title}</h3>
            <p>{last.body}</p>
          </div>
        </article>
      </div>
      <Link className="see-all more-link fade" href={why.more.href}>{why.more.label} <span>&rarr;</span></Link>
    </section>
  );
}
