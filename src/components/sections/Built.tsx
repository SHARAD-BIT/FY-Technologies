import { Lines } from '@/components/Text';
import type { SiteContent } from '@/lib/types';

/** A browser frame with an illustrative website scrolling inside it. */
export function Device({ built }: { built: SiteContent['built'] }) {
  const s = built.sample;
  return (
      <div className="built-stage">
        <div className="device glass glass-flat">
          <div className="device-bar">
            <div className="lights"><i /><i /><i /></div>
            <div className="url"><em>{built.url.scheme}</em>{built.url.host}</div>
            <span />
          </div>
          <div className="device-screen">
            <div className="site" aria-hidden="true">
              <div className="site-page" data-anim="">
                <div className="s-nav">
                  <b>{s.brand}</b>
                  {s.nav.map((n) => <span key={n}>{n}</span>)}
                  <i>{s.cta}</i>
                </div>
                <div className="s-hero">
                  <div className="s-copy">
                    <div className="s-h">{s.headline}</div>
                    <p>{s.body}</p>
                    <div className="s-btns"><i>{s.primary}</i><u>{s.secondary}</u></div>
                  </div>
                  <div className="s-art-pair"><div className="art art-1" /><div className="art art-2" /></div>
                </div>
                <div className="s-strip">{s.strip.map((n) => <span key={n}>{n}</span>)}</div>
                <div className="s-head"><div className="s-h2">{s.projectsTitle}</div><u>{s.viewAll}</u></div>
                <div className="s-grid">
                  {s.projects.map((p, i) => (
                    <div key={p.name}><div className={`art art-${i + 3}`} /><b>{p.name}</b><span>{p.type}</span></div>
                  ))}
                </div>
                <div className="s-quote"><p>{s.quote.text}</p><span>{s.quote.by}</span></div>
                <div className="s-cols">
                  {s.steps.map((st) => <div key={st.no}><em>{st.no}</em><b>{st.title}</b><p>{st.body}</p></div>)}
                </div>
                <div className="s-foot"><b>{s.brand}</b>{s.nav.map((n) => <span key={n}>{n}</span>)}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
  );
}

export default function Built({ built }: { built: SiteContent['built'] }) {
  return (
    <section className="built" id="build">
      <div className="built-head">
        <h2 className="display reveal"><Lines lines={built.title} /></h2>
      </div>
      <Device built={built} />
      <p className="built-sub fade">{built.caption}</p>
    </section>
  );
}
