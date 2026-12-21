'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import type { SiteContent } from '@/lib/types';

type Status = 'idle' | 'invalid' | 'sending' | 'sent' | 'mail' | 'failed';

/**
 * The "Start a project" form. Any element with a data-brief attribute opens it;
 * data-brief="CRM" also ticks that need.
 */
export default function BriefDialog({ copy, email }: { copy: SiteContent['brief']; email: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [needs, setNeeds] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>('idle');
  const [bad, setBad] = useState<string[]>([]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const trigger = (e.target as Element | null)?.closest?.('[data-brief]');
      if (!trigger || !dialog.current?.showModal) return;
      e.preventDefault();
      const preset = trigger.getAttribute('data-brief');
      if (preset) setNeeds((prev) => (prev.includes(preset) ? prev : [...prev, preset]));
      setStatus((s) => (s === 'sending' ? s : 'idle'));
      if (!dialog.current.open) dialog.current.showModal();
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  const toggleNeed = (need: string) => setNeeds((prev) => (prev.includes(need) ? prev.filter((n) => n !== need) : [...prev, need]));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? '').trim();
    const brief = { name: value('name'), email: value('email'), company: value('company'), message: value('message'), website: value('website'), needs };

    const invalid = [
      !brief.name && 'name',
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(brief.email) && 'email',
      !brief.message && 'message',
    ].filter(Boolean) as string[];
    setBad(invalid);
    if (invalid.length) {
      setStatus('invalid');
      (form.elements.namedItem(invalid[0]) as HTMLElement | null)?.focus();
      return;
    }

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
      // The server accepted the brief but has nowhere to deliver it yet: hand it to the visitor's email app.
      const subject = `${copy.subject}: ${needs.length ? needs.join(', ') : brief.name}`;
      const lines = [`${copy.name}: ${brief.name}`, `${copy.email}: ${brief.email}`];
      if (brief.company) lines.push(`${copy.company}: ${brief.company}`);
      if (needs.length) lines.push(`${copy.needLabel} ${needs.join(', ')}`);
      const body = [...lines, '', brief.message].join('\n');
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus('mail');
    } catch {
      setStatus('failed');
    }
  }

  const clearBad = (name: string) => setBad((prev) => prev.filter((n) => n !== name));
  const field = (name: string) => ({
    name,
    className: bad.includes(name) ? 'bad' : undefined,
    'aria-invalid': bad.includes(name) || undefined,
    onInput: () => clearBad(name),
  });

  const note =
    status === 'invalid' ? copy.invalid
    : status === 'sent' ? copy.sent
    : status === 'mail' ? `${copy.mailFallback} ${email}.`
    : status === 'failed' ? `${copy.failed} ${email}.`
    : '';

  return (
    <dialog
      className="brief"
      id="brief"
      ref={dialog}
      aria-labelledby="brief-title"
      onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
    >
      <form className="brief-form" onSubmit={onSubmit} noValidate>
        <div className="brief-head">
          <h2 id="brief-title">{copy.title}</h2>
          <button type="button" className="brief-x" aria-label={copy.close} onClick={() => dialog.current?.close()} />
        </div>
        <p className="brief-sub">{copy.sub}</p>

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
          <p className={status === 'invalid' || status === 'failed' ? 'brief-note err' : 'brief-note'} role="status" aria-live="polite">{note}</p>
          <button className="btn btn-solid" type="submit" disabled={status === 'sending'}>
            <span>{status === 'sending' ? copy.sending : copy.submit}</span>
          </button>
        </div>
      </form>
    </dialog>
  );
}
