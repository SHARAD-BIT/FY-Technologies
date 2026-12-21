import { Lines } from '@/components/Text';
import type { SiteContent } from '@/lib/types';

export default function Proof({ proof }: { proof: SiteContent['proof'] }) {
  return (
    <section className="proof">
      <div className="proof-ghost" aria-hidden="true">{proof.ghost}</div>
      <div className="wrap">
        <div className="proof-copy">
          <p className="proof-lead reveal"><Lines lines={proof.lead} /></p>
          <p className="proof-body fade">{proof.body}</p>
        </div>
        <div className="stats glass glass-flat fade">
          {proof.stats.map((s) => (
            <div className="stat" key={s.label}>
              <span className="stat-num">{s.value}</span>
              <span className="stat-label">{s.label}</span>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
