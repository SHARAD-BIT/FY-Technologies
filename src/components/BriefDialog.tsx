'use client';

import { useEffect, useRef } from 'react';
import { BriefFields, useBrief } from '@/components/BriefForm';
import type { SiteContent } from '@/lib/types';

/**
 * The "Start a project" form in a dialog. Any element with a data-brief attribute opens it;
 * data-brief="CRM" also ticks that need. On the contact page, where the same form is already
 * on screen, the click goes to that form instead.
 */
export default function BriefDialog({ copy, email, whatsapp }: { copy: SiteContent['brief']; email: string; whatsapp?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const brief = useBrief(copy, email, whatsapp);
  const { addNeed, fresh } = brief;

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const trigger = (e.target as Element | null)?.closest?.('[data-brief]');
      if (!trigger || !dialog.current?.showModal) return;
      e.preventDefault();
      // A page the visitor has left stays in the document, hidden, so only a form that is on screen counts.
      const inline = [...document.querySelectorAll<HTMLElement>('#brief-inline')].find((f) => f.getClientRects().length > 0);
      if (inline) {
        inline.scrollIntoView({ block: 'center' });
        inline.querySelector<HTMLInputElement>('input[name="name"]')?.focus({ preventScroll: true });
        return;
      }
      const preset = trigger.getAttribute('data-brief');
      if (preset) addNeed(preset);
      fresh();
      if (!dialog.current.open) dialog.current.showModal();
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
    // addNeed and fresh only call state setters, so the first ones stay valid.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <dialog
      className="brief"
      id="brief"
      ref={dialog}
      aria-labelledby="brief-title"
      onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
    >
      <form className="brief-form" onSubmit={brief.onSubmit} noValidate>
        <div className="brief-head">
          <h2 id="brief-title">{copy.title}</h2>
          <button type="button" className="brief-x" aria-label={copy.close} onClick={() => dialog.current?.close()} />
        </div>
        <p className="brief-sub">{copy.sub}</p>
        <BriefFields copy={copy} brief={brief} />
      </form>
    </dialog>
  );
}
