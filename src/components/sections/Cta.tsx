import { BriefLink, Lines } from '@/components/Text';
import { WhatsAppIcon } from '@/components/WhatsApp';
import { whatsappUrl } from '@/lib/contact';
import type { SiteContent } from '@/lib/types';

export default function Cta({ cta, ui, site, preset }: { cta: SiteContent['cta']; ui: SiteContent['ui']; site: SiteContent['site']; preset?: string }) {
  return (
    <section className="cta" id="contact">
      <div className="cta-lens" aria-hidden="true" />
      <div className="cta-inner wrap">
        <h2 className="cta-title reveal"><Lines lines={cta.title} /></h2>
        <p className="lede fade">{cta.lede}</p>
        <div className="cta-actions fade">
          <BriefLink className="btn btn-solid btn-lg" preset={preset}><span>{ui.startProject}</span></BriefLink>
          {site.whatsapp ? (
            <a className="btn btn-glass glass btn-lg" href={whatsappUrl(site.whatsapp.number, site.whatsapp.greeting)} target="_blank" rel="noopener">
              <WhatsAppIcon className="btn-ico" /><span>{cta.whatsapp}</span><span className="sr-only"> ({ui.newTab})</span>
            </a>
          ) : (
            <a className="btn btn-glass glass btn-lg" href={`mailto:${site.email}`}><span>{cta.secondary}</span></a>
          )}
        </div>
      </div>
    </section>
  );
}
