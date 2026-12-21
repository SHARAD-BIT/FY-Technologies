import Link from 'next/link';
import { Lines } from '@/components/Text';
import type { Item, Line, NavLink } from '@/lib/types';

const no = (i: number) => String(i + 1).padStart(2, '0');

/** A heading over a grid of numbered glass tiles. */
export function TileGrid({ title, lede, items, cols = 3, id }: { title: Line[]; lede?: string; items: Item[]; cols?: 2 | 3; id?: string }) {
  return (
    <section className="includes wrap" id={id}>
      <div className="includes-head">
        <h2 className="display reveal"><Lines lines={title} /></h2>
        {lede && <p className="lede fade">{lede}</p>}
      </div>
      <div className={cols === 2 ? 'inc-grid inc-two' : 'inc-grid'}>
        {items.map((item, i) => (
          <article className="tile glass glass-flat fade" data-tilt="" key={item.title}>
            <div className="tile-no">{no(i)}</div>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/** A heading on the left, a numbered list on the right. Items are plain lines, or a title with a sentence under it. */
export function ListSplit({ title, lede, items, more, id }: { title: Line[]; lede?: string; items: (string | Item)[]; more?: NavLink; id?: string }) {
  return (
    <section className="fit wrap" id={id}>
      <h2 className="display reveal"><Lines lines={title} /></h2>
      <div>
        {lede && <p className="lede fit-lede fade">{lede}</p>}
        <ol className="fit-list">
          {items.map((item) => (typeof item === 'string'
            ? <li className="fade" key={item}>{item}</li>
            : <li className="fade" key={item.title}><div><h3>{item.title}</h3><p>{item.body}</p></div></li>))}
        </ol>
        {more && <Link className="see-all more-link fade" href={more.href}>{more.label} <span>&rarr;</span></Link>}
      </div>
    </section>
  );
}
