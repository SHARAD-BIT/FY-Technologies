import type { ReactNode } from 'react';
import { BriefLink, Lines, vars } from '@/components/Text';
import type { AppsDemo, CrmDemo, LmsDemo, SiteContent } from '@/lib/types';

/** Illustrative product screens, drawn in HTML and CSS from the demo data in the content API. */

function Crm({ d }: { d: CrmDemo }) {
  return (
    <div className="win crm">
      <div className="crm-side">
        <b className="crm-logo" />
        {d.nav.map((n, i) => <span key={n} className={i === 0 ? 'on' : undefined}>{n}</span>)}
      </div>
      <div className="crm-main">
        <div className="crm-top">
          <div className="crm-search">{d.search}</div>
          <i className="crm-new">{d.newDeal}</i>
          <em className="crm-av">{d.user}</em>
        </div>
        <div className="crm-kpis">
          {d.kpis.map((k) => <div key={k.label}><small>{k.label}</small><b>{k.value}</b></div>)}
        </div>
        <div className="crm-board">
          {d.columns.map((col) => (
            <div className="col" key={col.name}>
              <div className="col-h">{col.name} <i>{col.count}</i></div>
              {col.deals.map((deal) => (
                <div className={deal.moving ? 'deal drag' : 'deal'} data-anim={deal.moving ? '' : undefined} key={deal.name}>
                  <b>{deal.name}</b>
                  <span>{deal.note}</span>
                  <p><u className={deal.won ? 'ok' : undefined}>{deal.action}</u><em>{deal.owner}</em></p>
                </div>
              ))}
              {col.slot && <div className="slot" />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Lms({ d }: { d: LmsDemo }) {
  return (
    <div className="win lms">
      <div className="lms-main">
        <div className="lms-crumb">{d.crumb}</div>
        <div className="lms-title">{d.title}</div>
        <div className="lms-video">
          <i className="lms-play" />
          <div className="lms-bar"><span>{d.time.now}</span><div className="lms-track"><i /></div><span>{d.time.total}</span></div>
        </div>
        <div className="lms-tabs">
          {d.tabs.map((t, i) => (i === 0 ? <b key={t}>{t}</b> : <span key={t}>{t}</span>))}
        </div>
        <div className="lms-lines"><i /><i /><i /></div>
      </div>
      <div className="lms-side">
        <div className="lms-mod"><b>{d.module.name}</b><span>{d.module.progress}</span></div>
        <div className="lms-prog"><i /></div>
        <ul className="lms-list">
          {d.lessons.map((l) => (
            <li key={l.title} className={l.state === 'todo' ? undefined : l.state}><i /><span>{l.title}</span><em>{l.length}</em></li>
          ))}
        </ul>
        <div className="lms-cert"><b>{d.certificate.title}</b><span>{d.certificate.note}</span></div>
      </div>
    </div>
  );
}

function Phones({ d }: { d: AppsDemo }) {
  const visits = (list: AppsDemo['visits']) => (
    <ul className="ph-list">
      {list.map((v) => (
        <li key={v.time}><em>{v.time}</em><span><b>{v.title}</b>{v.client}</span><i className={v.done ? 'tick' : undefined} /></li>
      ))}
    </ul>
  );
  const card = (
    <div className="ph-card"><small>{d.summary.label}</small><b>{d.summary.value}</b><div className="ph-meter"><i /></div></div>
  );
  const tabs = (list: string[]) => list.map((t, i) => <span key={t} className={i === 0 ? 'on' : undefined}><i />{t}</span>);
  return (
    <div className="phones">
      <div className="phone-col">
        <span className="phone-os">{d.android.label}</span>
        <div className="phone and">
          <div className="screen">
            <div className="ph-status"><span>{d.clock}</span><i className="ph-hole" /><span className="ph-sig" /></div>
            <div className="ph-title">{d.title}</div>
            {card}
            {visits(d.visits)}
            <i className="ph-fab" />
            <div className="ph-nav and-nav">{tabs(d.android.tabs)}</div>
            <i className="ph-gesture" />
          </div>
        </div>
      </div>
      <div className="phone-col lower">
        <span className="phone-os">{d.ios.label}</span>
        <div className="phone ios">
          <div className="screen">
            <div className="ph-status"><span>{d.clock}</span><i className="ph-island" /><span className="ph-sig" /></div>
            <div className="ph-title">{d.title}</div>
            <div className="ph-seg">{d.segments.map((s, i) => (i === 0 ? <b key={s}>{s}</b> : <span key={s}>{s}</span>))}</div>
            {card}
            {visits(d.visits.slice(0, 3))}
            <div className="ph-nav ios-nav">{tabs(d.ios.tabs)}</div>
            <i className="ph-home" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Card({ index, tall, copy, children }: { index: number; tall?: boolean; copy: { title: string; body: string; features: string[] }; children: ReactNode }) {
  return (
    <article className="stack-card" style={vars({ '--i': index })}>
      <div className="stack-inner">
        <div className={tall ? 'shot shot-tall' : 'shot'} aria-hidden="true">{children}</div>
        <div className="stack-dim" />
        <div className="stack-cap glass">
          <h3>{copy.title}</h3>
          <p>{copy.body}</p>
          <ul className="feats">{copy.features.map((f) => <li key={f}>{f}</li>)}</ul>
        </div>
      </div>
    </article>
  );
}

export default function Work({ work }: { work: SiteContent['work'] }) {
  return (
    <section className="work" id="work">
      <div className="wrap">
        <div className="work-head">
          <h2 className="display reveal"><Lines lines={work.title} /></h2>
          <BriefLink className="see-all fade">{work.link} <span>&rarr;</span></BriefLink>
        </div>
        <div className="stack">
          <Card index={0} copy={work.crm}><Crm d={work.crm.demo} /></Card>
          <Card index={1} copy={work.lms}><Lms d={work.lms.demo} /></Card>
          <Card index={2} copy={work.apps} tall><Phones d={work.apps.demo} /></Card>
        </div>
      </div>
    </section>
  );
}
