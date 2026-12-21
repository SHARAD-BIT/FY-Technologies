import Link from 'next/link';
import { Lines } from '@/components/Text';
import type { Line, NavLink, Pages, SiteContent } from '@/lib/types';

const no = (i: number) => String(i + 1).padStart(2, '0');

type Props = {
  process: SiteContent['process'];
  /** Replaces the heading, on the process page. */
  title?: Line[];
  /** Link to the full page, on the home page. */
  more?: NavLink;
  /** What the client gets and gives at each step, on the process page. */
  details?: Pages['process']['details'];
  labels?: Pages['process']['labels'];
};

export default function Process({ process, title, more, details, labels }: Props) {
  return (
    <section className="process wrap" id="process">
      <div className="process-side">
        <div className="process-sticky">
          <h2 className="display reveal"><Lines lines={title ?? process.title} /></h2>
          <div className="step-counter" aria-hidden="true">
            <div className="step-reel">{process.steps.map((_, i) => <span key={i}>{no(i)}</span>)}</div>
          </div>
          <div className="step-bar" aria-hidden="true"><i /></div>
          {more && <Link className="see-all more-link fade" href={more.href}>{more.label} <span>&rarr;</span></Link>}
        </div>
      </div>
      <ol className="steps">
        {process.steps.map((step, i) => (
          <li className="step glass glass-flat" key={step.label}>
            <span className="step-label">{no(i)} &nbsp; {step.label}</span>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
            {details?.[i] && labels && (
              <dl className="step-meta">
                <div><dt>{labels.get}</dt><dd>{details[i].get}</dd></div>
                <div><dt>{labels.need}</dt><dd>{details[i].need}</dd></div>
              </dl>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
