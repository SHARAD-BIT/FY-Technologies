import { BriefLink, Lines } from '@/components/Text';
import type { SiteContent } from '@/lib/types';

export default function Cta({ cta, ui, email, preset }: { cta: SiteContent['cta']; ui: SiteContent['ui']; email: string; preset?: string }) {
  return (
    <section className="cta" id="contact">
      <div className="cta-lens" aria-hidden="true" />
      <div className="cta-inner wrap">
        <h2 className="cta-title reveal"><Lines lines={cta.title} /></h2>
        <p className="lede fade">{cta.lede}</p>
        <div className="cta-actions fade">
          <BriefLink className="btn btn-solid btn-lg" preset={preset}><span>{ui.startProject}</span></BriefLink>
          <a className="btn btn-glass glass btn-lg" href={`mailto:${email}`}><span>{cta.secondary}</span></a>
        </div>
      </div>
    </section>
  );
}
