'use client';

import { useRef, useState, type FormEvent, type MouseEvent } from 'react';
import type { Pages } from '@/lib/types';

type Careers = Pages['careers'];
type Status = 'idle' | 'invalid' | 'fileType' | 'fileSize' | 'sending' | 'sent' | 'failed' | 'busy';

const MAX_FILE = 5 * 1024 * 1024;
const FILE_TYPES = /\.(pdf|doc|docx)$/i;
const REQUIRED = ['name', 'email', 'phone', 'city', 'experience'] as const;

/**
 * The open positions and the application form.
 *
 * Each Apply button opens the form for that position. The form is posted to /api/apply,
 * which emails it to the company with the resume attached. Without JavaScript the button
 * is a plain link that starts an email instead.
 */
export default function Positions({ page, email }: { page: Careers; email: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [position, setPosition] = useState(page.positions[0]?.title ?? '');
  const [status, setStatus] = useState<Status>('idle');
  const [bad, setBad] = useState<string[]>([]);
  const copy = page.form;
  const f = copy.fields;

  const mailto = (title: string) => `mailto:${email}?subject=${encodeURIComponent(`${page.subject}: ${title}`)}`;

  const open = (e: MouseEvent<HTMLAnchorElement>, title: string) => {
    if (!dialog.current?.showModal) return; // very old browser: let the email link work
    e.preventDefault();
    if (title !== position || status === 'sent') {
      dialog.current.querySelector('form')?.reset();
      setBad([]);
    }
    setPosition(title);
    if (status !== 'sending') setStatus('idle');
    dialog.current.showModal();
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? '').trim();
    const file = data.get('resume');
    const resume = file instanceof File && file.size > 0 ? file : null;

    const invalid: string[] = REQUIRED.filter((key) => !value(key));
    if (!invalid.includes('email') && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value('email'))) invalid.push('email');
    if (!invalid.includes('phone') && value('phone').replace(/\D/g, '').length < 7) invalid.push('phone');
    if (!resume) invalid.push('resume');
    setBad(invalid);
    if (invalid.length) {
      setStatus('invalid');
      (form.elements.namedItem(invalid[0]) as HTMLElement | null)?.focus();
      return;
    }
    if (resume && (!FILE_TYPES.test(resume.name) || resume.size > MAX_FILE)) {
      setBad(['resume']);
      setStatus(FILE_TYPES.test(resume.name) ? 'fileSize' : 'fileType');
      return;
    }

    data.set('position', position);
    setStatus('sending');
    try {
      const res = await fetch('/api/apply', { method: 'POST', body: data });
      if (res.status === 413) { setBad(['resume']); setStatus('fileSize'); return; }
      if (res.status === 429) { setStatus('busy'); return; }
      const out = (await res.json()) as { ok: boolean; delivered?: boolean; fields?: string[] };
      if (res.status === 422 && out.fields?.length) { setBad(out.fields); setStatus('invalid'); return; }
      if (!res.ok || !out.ok || !out.delivered) throw new Error('not delivered');
      setStatus('sent');
      form.reset();
    } catch {
      setStatus('failed');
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
    : status === 'fileType' ? copy.fileType
    : status === 'fileSize' ? copy.fileSize
    : status === 'busy' ? copy.busy
    : status === 'sent' ? copy.sent
    : status === 'failed' ? `${copy.failed} ${email}.`
    : '';
  const isError = status !== 'idle' && status !== 'sending' && status !== 'sent';
  const optional = <em>{copy.optional}</em>;

  return (
    <>
      <ol className="fit-list job-list">
        {page.positions.map((p) => (
          <li className="fade" key={p.title}>
            <div>
              <h3>{p.title}</h3>
              {p.body && <p>{p.body}</p>}
            </div>
            <a className="row-cta" href={mailto(p.title)} onClick={(e) => open(e, p.title)}>
              {page.apply}<span className="sr-only">: {p.title}</span>
            </a>
          </li>
        ))}
      </ol>

      <dialog
        className="brief apply"
        ref={dialog}
        aria-labelledby="apply-title"
        onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
      >
        <form className="brief-form" onSubmit={onSubmit} noValidate>
          <div className="brief-head">
            <h2 id="apply-title">{copy.title} {position}</h2>
            <button type="button" className="brief-x" aria-label={copy.close} onClick={() => dialog.current?.close()} />
          </div>
          <p className="brief-sub">{copy.sub}</p>

          <div className="brief-grid">
            <label className="f">
              <span>{f.name}</span>
              <input type="text" autoComplete="name" required {...field('name')} />
            </label>
            <label className="f">
              <span>{f.email}</span>
              <input type="email" autoComplete="email" required {...field('email')} />
            </label>
            <label className="f">
              <span>{f.phone}</span>
              <input type="tel" autoComplete="tel" inputMode="tel" required {...field('phone')} />
            </label>
            <label className="f">
              <span>{f.city}</span>
              <input type="text" autoComplete="address-level2" required {...field('city')} />
            </label>
            <label className="f">
              <span>{f.experience}</span>
              <select required defaultValue="" {...field('experience')}>
                <option value="" disabled>{copy.choose}</option>
                {copy.experienceOptions.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            </label>
            <label className="f">
              <span>{f.notice} {optional}</span>
              <select name="notice" defaultValue="">
                <option value="">{copy.choose}</option>
                {copy.noticeOptions.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            </label>
            <label className="f">
              <span>{f.currentCtc} {optional}</span>
              <input type="text" name="currentCtc" placeholder={copy.ctcPlaceholder} />
            </label>
            <label className="f">
              <span>{f.expectedCtc} {optional}</span>
              <input type="text" name="expectedCtc" placeholder={copy.ctcPlaceholder} />
            </label>
          </div>
          <label className="f">
            <span>{f.company} {optional}</span>
            <input type="text" name="company" autoComplete="organization" />
          </label>
          <label className="f">
            <span>{f.link} {optional}</span>
            <input type="url" name="link" inputMode="url" placeholder="https://" />
          </label>
          <label className="f">
            <span>{f.resume} <em>{copy.resumeHint}</em></span>
            <input type="file" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" required {...field('resume')} />
          </label>
          <label className="f">
            <span>{f.message} {optional}</span>
            <textarea name="message" rows={3} />
          </label>
          {/* Honeypot: hidden from people, tempting to bots. */}
          <input className="hp" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />

          <div className="brief-foot">
            <p className={isError ? 'brief-note err' : 'brief-note'} role="status" aria-live="polite">{note}</p>
            <button className="btn btn-solid" type="submit" disabled={status === 'sending'}>
              <span>{status === 'sending' ? copy.sending : copy.submit}</span>
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}
