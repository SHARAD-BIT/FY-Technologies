import { Lines } from '@/components/Text';
import type { SiteContent } from '@/lib/types';

const no = (i: number) => String(i + 1).padStart(2, '0');

export default function Process({ process }: { process: SiteContent['process'] }) {
  return (
    <section className="process wrap" id="process">
      <div className="process-side">
        <div className="process-sticky">
          <h2 className="display reveal"><Lines lines={process.title} /></h2>
          <div className="step-counter" aria-hidden="true">
            <div className="step-reel">{process.steps.map((_, i) => <span key={i}>{no(i)}</span>)}</div>
          </div>
          <div className="step-bar" aria-hidden="true"><i /></div>
        </div>
      </div>
      <ol className="steps">
        {process.steps.map((step, i) => (
          <li className="step glass glass-flat" key={step.label}>
            <span className="step-label">{no(i)} &nbsp; {step.label}</span>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
