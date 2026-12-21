import { BriefLink, Lines } from '@/components/Text';
import type { SiteContent } from '@/lib/types';

export default function Compare({ compare }: { compare: SiteContent['compare'] }) {
  const [a, b] = compare.options;
  return (
    <section className="lanes wrap" id="compare">
      <div className="lanes-head">
        <h2 className="display reveal"><Lines lines={compare.title} /></h2>
        <p className="lede fade">{compare.lede}</p>
      </div>
      <div className="lanes-panel glass glass-flat fade">
        <table className="lanes-table">
          <caption className="sr-only">{compare.caption}</caption>
          <thead>
            <tr>
              <th scope="col"><span className="sr-only">{compare.rowHeader}</span></th>
              <th scope="col"><span className="lane-no">{a.no}</span><span className="lane-name">{a.name}</span><span className="lane-desc">{a.desc}</span></th>
              <th scope="col"><span className="lane-no">{b.no}</span><span className="lane-name chrome">{b.name}</span><span className="lane-desc">{b.desc}</span></th>
            </tr>
          </thead>
          <tbody>
            {compare.rows.map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                <td data-lane={a.name}>{row.a}</td>
                <td data-lane={b.name}>{row.b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <BriefLink className="see-all fade">{compare.link} <span>&rarr;</span></BriefLink>
    </section>
  );
}
