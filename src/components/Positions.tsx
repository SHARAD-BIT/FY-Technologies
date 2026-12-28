'use client';

import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent, type MouseEvent } from 'react';
import type { Pages } from '@/lib/types';

type Careers = Pages['careers'];
type Status = 'idle' | 'invalid' | 'fileType' | 'fileSize' | 'idType' | 'idSize' | 'sending' | 'sent' | 'failed' | 'busy';

const MAX_RESUME = 5 * 1024 * 1024;
const RESUME_TYPES = /\.(pdf|doc|docx)$/i;
const MAX_ID = 2 * 1024 * 1024;
const ID_TYPES = /\.(pdf|jpe?g|png)$/i;
const REQUIRED = ['name', 'email', 'phone', 'city', 'experience'] as const;
/** Messages about one field, which go away as soon as that field changes. */
const FIELD_NOTES: Partial<Record<Status, string>> = { fileType: 'resume', fileSize: 'resume', idType: 'aadhaar', idSize: 'aadhaar' };

/**
 * A dropdown drawn by the site instead of the browser, so it matches the form.
 * It behaves like a native one: arrow keys, Home and End, Enter or Space to pick, Escape to
 * close, and typing a letter jumps to the option that starts with it. The value travels in a
 * hidden input, so the form reads it like any other field.
 */
function Select({ name, label, options, placeholder, value, onChange, invalid, clearable }: {
  name: string;
  label: React.ReactNode;
  options: string[];
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  invalid?: boolean;
  /** Adds a first row that empties the field again. For fields that may stay empty. */
  clearable?: boolean;
}) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const rows = clearable ? ['', ...options] : options;

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('pointerdown', outside);
    root.current?.querySelector('.sel-list')?.scrollIntoView({ block: 'nearest' });
    return () => document.removeEventListener('pointerdown', outside);
  }, [open]);

  const show = () => { setActive(Math.max(0, rows.indexOf(value))); setOpen(true); };
  const pick = (row: string) => { onChange(row); setOpen(false); };

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = rows.length - 1;
    if (e.key === 'Escape') {
      if (open) { e.preventDefault(); e.stopPropagation(); setOpen(false); }
    } else if (e.key === 'Tab') {
      setOpen(false);
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!open) show();
      else setActive((i) => Math.min(last, Math.max(0, i + (e.key === 'ArrowDown' ? 1 : -1))));
    } else if (e.key === 'Home' || e.key === 'End') {
      if (open) { e.preventDefault(); setActive(e.key === 'Home' ? 0 : last); }
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (open && active >= 0) pick(rows[active]);
      else show();
    } else if (e.key.length === 1) {
      const i = rows.findIndex((r) => r.toLowerCase().startsWith(e.key.toLowerCase()));
      if (i >= 0) { if (open) setActive(i); else onChange(rows[i]); }
    }
  };

  return (
    <div className={open ? 'f sel sel-open' : 'f sel'} ref={root}>
      <span id={`${id}-label`}>{label}</span>
      <input type="hidden" name={name} value={value} />
      <button
        type="button"
        className={invalid ? 'sel-btn bad' : 'sel-btn'}
        data-field={name}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-labelledby={`${id}-label`}
        aria-invalid={invalid || undefined}
        aria-activedescendant={open && active >= 0 ? `${id}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKey}
      >
        <span className={value ? undefined : 'sel-empty'}>{value || placeholder}</span>
      </button>
      {open && (
        <ul className="sel-list" id={`${id}-list`} role="listbox" aria-labelledby={`${id}-label`}>
          {rows.map((row, i) => (
            <li
              key={row || 'none'}
              id={`${id}-${i}`}
              role="option"
              aria-selected={row === value}
              className={[i === active && 'on', !row && 'sel-none'].filter(Boolean).join(' ') || undefined}
              onPointerEnter={() => setActive(i)}
              onClick={() => pick(row)}
            >
              {row || placeholder}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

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
  const [experience, setExperience] = useState('');
  const [notice, setNotice] = useState('');
  const copy = page.form;
  const f = copy.fields;

  const mailto = (title: string) => `mailto:${email}?subject=${encodeURIComponent(`${page.subject}: ${title}`)}`;
  const clear = (name: string) => setBad((prev) => prev.filter((n) => n !== name));
  const reset = (form?: HTMLFormElement | null) => { form?.reset(); setExperience(''); setNotice(''); };

  const open = (e: MouseEvent<HTMLAnchorElement>, title: string) => {
    if (!dialog.current?.showModal) return; // very old browser: let the email link work
    e.preventDefault();
    if (title !== position || status === 'sent') {
      reset(dialog.current.querySelector('form'));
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
    const picked = (key: string) => { const file = data.get(key); return file instanceof File && file.size > 0 ? file : null; };
    const resume = picked('resume');
    const aadhaar = picked('aadhaar');
    if (!aadhaar) data.delete('aadhaar');

    const invalid: string[] = REQUIRED.filter((key) => !value(key));
    if (!invalid.includes('email') && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value('email'))) invalid.push('email');
    if (!invalid.includes('phone') && value('phone').replace(/\D/g, '').length < 7) invalid.push('phone');
    if (!resume) invalid.push('resume');
    setBad(invalid);
    if (invalid.length) {
      setStatus('invalid');
      form.querySelector<HTMLElement>(`[data-field="${invalid[0]}"], [name="${invalid[0]}"]:not([type="hidden"])`)?.focus();
      return;
    }
    if (resume && (!RESUME_TYPES.test(resume.name) || resume.size > MAX_RESUME)) {
      setBad(['resume']);
      setStatus(RESUME_TYPES.test(resume.name) ? 'fileSize' : 'fileType');
      return;
    }
    if (aadhaar && (!ID_TYPES.test(aadhaar.name) || aadhaar.size > MAX_ID)) {
      setBad(['aadhaar']);
      setStatus(ID_TYPES.test(aadhaar.name) ? 'idSize' : 'idType');
      return;
    }

    data.set('position', position);
    setStatus('sending');
    try {
      const res = await fetch('/api/apply', { method: 'POST', body: data });
      if (res.status === 429) { setStatus('busy'); return; }
      const out = (await res.json().catch(() => ({}))) as { ok?: boolean; delivered?: boolean; fields?: string[] };
      if (res.status === 413) {
        const which = out.fields?.includes('aadhaar') ? 'aadhaar' : 'resume';
        setBad([which]);
        setStatus(which === 'aadhaar' ? 'idSize' : 'fileSize');
        return;
      }
      if (res.status === 422 && out.fields?.length) { setBad(out.fields); setStatus('invalid'); return; }
      if (!res.ok || !out.ok || !out.delivered) throw new Error('not delivered');
      setStatus('sent');
      reset(form);
    } catch {
      setStatus('failed');
    }
  }

  const field = (name: string) => ({
    name,
    className: bad.includes(name) ? 'bad' : undefined,
    'aria-invalid': bad.includes(name) || undefined,
    onInput: () => { clear(name); if (FIELD_NOTES[status] === name) setStatus('idle'); },
  });

  const note =
    status === 'invalid' ? copy.invalid
    : status === 'fileType' ? copy.fileType
    : status === 'fileSize' ? copy.fileSize
    : status === 'idType' ? copy.aadhaarType
    : status === 'idSize' ? copy.aadhaarSize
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
        // Escape closes an open dropdown first, and the form only on the next press.
        onCancel={(e) => { if (e.currentTarget.querySelector('.sel-open')) e.preventDefault(); }}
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
            <Select
              name="experience"
              label={f.experience}
              options={copy.experienceOptions}
              placeholder={copy.choose}
              value={experience}
              onChange={(v) => { setExperience(v); clear('experience'); }}
              invalid={bad.includes('experience')}
            />
            <Select
              name="notice"
              label={<>{f.notice} {optional}</>}
              options={copy.noticeOptions}
              placeholder={copy.choose}
              value={notice}
              onChange={setNotice}
              clearable
            />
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
            <span>{f.aadhaar} <em>{copy.optional}, {copy.aadhaarHint}</em></span>
            <input type="file" accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png" {...field('aadhaar')} />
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
