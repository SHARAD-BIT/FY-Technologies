'use client';

import { useState, type FormEvent, type MouseEvent } from 'react';
import { WhatsAppIcon } from '@/components/WhatsApp';
import { isRealEmail, whatsappUrl } from '@/lib/contact';
import type { SiteContent } from '@/lib/types';

type Copy = SiteContent['brief'];
type Status = 'idle' | 'invalid' | 'invalidWa' | 'sending' | 'sent' | 'mail' | 'failed' | 'wa' | 'waFallback';
type Brief = { name: string; email: string; company: string; message: string; website: string; needs: string[] };

/**
 * State and submit logic of the project brief, shared by the dialog and the contact page.
 * The brief is posted to /api/brief; if the server has nowhere to deliver it, the visitor's
 * email app opens with the brief filled in. With a WhatsApp number, the visitor can instead
 * send the brief as a WhatsApp message.
 */
export function useBrief(copy: Copy, email: string, whatsapp?: string) {
  const [needs, setNeeds] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>('idle');
  const [bad, setBad] = useState<string[]>([]);
  /** The placeholder inbox reaches nobody, so when there is a WhatsApp number it is the way through. */
  const viaWhatsApp = Boolean(whatsapp) && !isRealEmail(email);

  const toggleNeed = (need: string) => setNeeds((prev) => (prev.includes(need) ? prev.filter((n) => n !== need) : [...prev, need]));
  const addNeed = (need: string) => setNeeds((prev) => (prev.includes(need) ? prev : [...prev, need]));
  /** Clears an old result message when the form is shown again. */
  const fresh = () => setStatus((s) => (s === 'sending' ? s : 'idle'));

  const read = (form: HTMLFormElement): Brief => {
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? '').trim();
    return { name: value('name'), email: value('email'), company: value('company'), message: value('message'), website: value('website'), needs };
  };

  /** The brief as plain text, for an email or a WhatsApp message. */
  const asText = (brief: Brief) => {
    const lines = [`${copy.name}: ${brief.name}`];
    if (brief.email) lines.push(`${copy.email}: ${brief.email}`);
    if (brief.company) lines.push(`${copy.company}: ${brief.company}`);
    if (brief.needs.length) lines.push(`${copy.needLabel} ${brief.needs.join(', ')}`);
    return [...lines, '', brief.message].join('\n');
  };

  const reject = (form: HTMLFormElement, invalid: string[], status: Status) => {
    setBad(invalid);
    if (!invalid.length) return false;
    setStatus(status);
    (form.elements.namedItem(invalid[0]) as HTMLElement | null)?.focus();
    return true;
  };

  /** Opens WhatsApp with the brief typed in. Runs inside the click, so the new tab is not blocked. */
  function onWhatsApp(e: MouseEvent<HTMLButtonElement>) {
    const form = e.currentTarget.form;
    if (!form || !whatsapp) return;
    const brief = read(form);
    if (brief.website) return; // honeypot
    if (reject(form, [!brief.name && 'name', !brief.message && 'message'].filter(Boolean) as string[], 'invalidWa')) return;
    window.open(whatsappUrl(whatsapp, `${copy.subject}\n\n${asText(brief)}`), '_blank', 'noopener');
    setStatus('wa');
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const brief = read(form);

    const invalid = [
      !brief.name && 'name',
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(brief.email) && 'email',
      !brief.message && 'message',
    ].filter(Boolean) as string[];
    if (reject(form, invalid, 'invalid')) return;

    setStatus('sending');
    try {
      const res = await fetch('/api/brief', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(brief) });
      const out = (await res.json()) as { ok: boolean; delivered?: boolean };
      if (!res.ok || !out.ok) throw new Error('rejected');
      if (out.delivered) {
        setStatus('sent');
        form.reset();
        setNeeds([]);
        return;
      }
      // The server accepted the brief but has nowhere to deliver it yet.
      if (viaWhatsApp) {
        // No real inbox either: point the visitor at the WhatsApp button, which does reach us.
        setStatus('waFallback');
        return;
      }
      // Hand it to the visitor's email app.
      const subject = `${copy.subject}: ${needs.length ? needs.join(', ') : brief.name}`;
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(asText(brief))}`;
      setStatus('mail');
    } catch {
      setStatus(viaWhatsApp ? 'waFallback' : 'failed');
    }
  }

  const field = (name: string) => ({
    name,
    className: bad.includes(name) ? 'bad' : undefined,
    'aria-invalid': bad.includes(name) || undefined,
    onInput: () => setBad((prev) => prev.filter((n) => n !== name)),
  });

  const note =
    status === 'invalid' ? copy.invalid
    : status === 'invalidWa' ? copy.whatsappInvalid
    : status === 'wa' ? copy.whatsappSent
    : status === 'waFallback' ? copy.whatsappFallback
    : status === 'sent' ? copy.sent
    : status === 'mail' ? `${copy.mailFallback} ${email}.`
    : status === 'failed' ? `${copy.failed} ${email}.`
    : '';

  return { needs, toggleNeed, addNeed, fresh, status, onSubmit, onWhatsApp: whatsapp ? onWhatsApp : undefined, field, note };
}

/** The fields of the brief, without the surrounding form element or heading. */
export function BriefFields({ copy, brief }: { copy: Copy; brief: ReturnType<typeof useBrief> }) {
  const { needs, toggleNeed, status, field, note, onWhatsApp } = brief;
  const isError = status === 'invalid' || status === 'invalidWa' || status === 'failed' || status === 'waFallback';
  return (
    <>
      <fieldset className="brief-need">
        <legend>{copy.needLabel}</legend>
        {copy.needs.map((need) => (
          <label key={need}>
            <input type="checkbox" name="need" value={need} checked={needs.includes(need)} onChange={() => toggleNeed(need)} />
            <span>{need}</span>
          </label>
        ))}
      </fieldset>

      <div className="brief-grid">
        <label className="f">
          <span>{copy.name}</span>
          <input type="text" autoComplete="name" required {...field('name')} />
        </label>
        <label className="f">
          <span>{copy.email}</span>
          <input type="email" autoComplete="email" required {...field('email')} />
        </label>
      </div>
      <label className="f">
        <span>{copy.company} <em>{copy.optional}</em></span>
        <input type="text" name="company" autoComplete="organization" />
      </label>
      <label className="f">
        <span>{copy.message}</span>
        <textarea rows={4} required {...field('message')} />
      </label>
      {/* Honeypot: hidden from people, tempting to bots. */}
      <input className="hp" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <div className="brief-foot">
        <p className={isError ? 'brief-note err' : 'brief-note'} role="status" aria-live="polite">{note}</p>
        <div className="brief-actions">
          {onWhatsApp && (
            <button className="btn btn-glass glass" type="button" onClick={onWhatsApp}>
              <WhatsAppIcon className="btn-ico" /><span>{copy.whatsapp}</span>
            </button>
          )}
          <button className="btn btn-solid" type="submit" disabled={status === 'sending'}>
            <span>{status === 'sending' ? copy.sending : copy.submit}</span>
          </button>
        </div>
      </div>
    </>
  );
}

/** The brief as a form on the page itself. Used on the contact page. */
export default function BriefForm({ copy, email, whatsapp, title }: { copy: Copy; email: string; whatsapp?: string; title: string }) {
  const brief = useBrief(copy, email, whatsapp);
  return (
    <form className="brief-form ct-form glass glass-flat fade" id="brief-inline" onSubmit={brief.onSubmit} noValidate aria-labelledby="brief-inline-title">
      <div className="brief-head"><h2 id="brief-inline-title">{title}</h2></div>
      <p className="brief-sub">{copy.sub}</p>
      <BriefFields copy={copy} brief={brief} />
    </form>
  );
}
