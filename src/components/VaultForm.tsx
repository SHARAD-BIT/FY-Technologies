'use client';

import { useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import type { Pages } from '@/lib/types';

type Copy = Pages['vault']['form'];
type Status = 'idle' | 'none' | 'total' | 'sending' | 'sent' | 'failed' | 'busy';
type Problem = 'type' | 'size';

const MAX_FILE = 3 * 1024 * 1024;
const MAX_TOTAL = 15 * 1024 * 1024;
const FILE_TYPES = /\.(pdf|jpe?g|png)$/i;
const ACCEPT = '.pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png';

const size = (bytes: number) => (bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`);

/**
 * The vault form, in two steps: first the sender's email, then one box for each document.
 * Clicking a box (or dropping a file on it) picks the file for that document. The form is
 * posted to /api/vault, which emails the documents to the company.
 */
export default function VaultForm({ copy, email: companyEmail }: { copy: Copy; email: string }) {
  const id = useId();
  const heading = useRef<HTMLHeadingElement>(null);
  const [step, setStep] = useState<1 | 2>(1);
  const [email, setEmail] = useState('');
  const [emailBad, setEmailBad] = useState(false);
  const [files, setFiles] = useState<Record<string, File>>({});
  const [problems, setProblems] = useState<Record<string, Problem>>({});
  const [status, setStatus] = useState<Status>('idle');
  const moved = useRef(false);
  const sent = status === 'sent';

  // After a step changes, move focus to its heading so a screen reader announces the new step.
  useEffect(() => {
    if (moved.current) heading.current?.focus();
  }, [step, sent]);

  const go = (next: 1 | 2) => { moved.current = true; setStep(next); };

  const onEmail = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setEmailBad(true);
      e.currentTarget.querySelector('input')?.focus();
      return;
    }
    setEmail(value);
    go(2);
  };

  const without = <T,>(map: Record<string, T>, key: string) => Object.fromEntries(Object.entries(map).filter(([k]) => k !== key));

  const onPick = (key: string, e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = ''; // so picking the same file again still counts as a change
    if (!file) return;
    if (status !== 'sending') setStatus('idle');
    const problem: Problem | null = !FILE_TYPES.test(file.name) ? 'type' : file.size > MAX_FILE ? 'size' : null;
    if (problem) {
      setProblems((p) => ({ ...p, [key]: problem }));
      setFiles((f) => without(f, key)); // the box shows the problem, not an earlier file
      return;
    }
    setProblems((p) => without(p, key));
    setFiles((f) => ({ ...f, [key]: file }));
  };

  const remove = (key: string) => {
    setFiles((f) => without(f, key));
    setProblems((p) => without(p, key));
    if (status !== 'sending') setStatus('idle');
  };

  async function onSend(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const chosen = copy.docs.filter((d) => files[d.key]);
    if (!chosen.length) { setStatus('none'); return; }
    if (chosen.reduce((sum, d) => sum + files[d.key].size, 0) > MAX_TOTAL) { setStatus('total'); return; }

    const data = new FormData(e.currentTarget); // carries the honeypot field
    data.set('email', email);
    chosen.forEach((d) => data.set(d.key, files[d.key]));
    setStatus('sending');
    try {
      const res = await fetch('/api/vault', { method: 'POST', body: data });
      if (res.status === 429) { setStatus('busy'); return; }
      const out = (await res.json().catch(() => ({}))) as { ok?: boolean; delivered?: boolean; fields?: string[] };
      if ((res.status === 413 || res.status === 422) && out.fields?.length) {
        if (out.fields.includes('email')) { setEmailBad(true); setStatus('idle'); go(1); return; }
        if (out.fields.includes('total')) { setStatus('total'); return; }
        const problem: Problem = res.status === 413 ? 'size' : 'type';
        setProblems((p) => ({ ...p, ...Object.fromEntries(out.fields!.map((k) => [k, problem])) }));
        setFiles((f) => Object.fromEntries(Object.entries(f).filter(([k]) => !out.fields!.includes(k))));
        setStatus('idle');
        return;
      }
      if (res.status === 413) { setStatus('total'); return; } // refused by the server in front of the app
      if (!res.ok || !out.ok || !out.delivered) throw new Error('not delivered');
      moved.current = true;
      setFiles({});
      setProblems({});
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  }

  if (sent) {
    return (
      <div className="vault-box">
        <h2 className="vault-h" ref={heading} tabIndex={-1}>{copy.sentTitle}</h2>
        <p className="vault-sub" role="status">{copy.sent}</p>
        <div className="vault-foot">
          <span />
          <button className="btn btn-glass glass" type="button" onClick={() => setStatus('idle')}><span>{copy.again}</span></button>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <form className="vault-box" onSubmit={onEmail} noValidate>
        <h2 className="vault-h" ref={heading} tabIndex={-1}>{copy.emailTitle}</h2>
        <p className="vault-sub">{copy.emailSub}</p>
        <label className="f vault-email">
          <span>{copy.email}</span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            inputMode="email"
            required
            value={email}
            className={emailBad ? 'bad' : undefined}
            aria-invalid={emailBad || undefined}
            onChange={(e) => { setEmail(e.target.value); setEmailBad(false); }}
          />
        </label>
        <div className="vault-foot">
          <p className={emailBad ? 'brief-note err' : 'brief-note'} role="status" aria-live="polite">{emailBad ? copy.emailInvalid : ''}</p>
          <button className="btn btn-solid" type="submit"><span>{copy.next}</span></button>
        </div>
      </form>
    );
  }

  const count = copy.docs.filter((d) => files[d.key]).length;
  const note =
    status === 'none' ? copy.none
    : status === 'total' ? copy.total
    : status === 'busy' ? copy.busy
    : status === 'failed' ? `${copy.failed} ${companyEmail}.`
    : '';

  return (
    <form className="vault-box" onSubmit={onSend} noValidate>
      <h2 className="vault-h" ref={heading} tabIndex={-1}>{copy.docsTitle}</h2>
      <p className="vault-sub">{copy.docsSub} {copy.hint}.</p>
      <p className="vault-as">
        {copy.sendingAs} <strong>{email}</strong>
        <button type="button" onClick={() => go(1)} disabled={status === 'sending'}>{copy.change}</button>
      </p>

      <ul className="docs">
        {copy.docs.map((d) => {
          const file = files[d.key];
          const problem = problems[d.key];
          return (
            <li className={['doc', file && 'has', problem && 'bad'].filter(Boolean).join(' ')} key={d.key}>
              <span className="doc-name" id={`${id}-${d.key}`}>{d.label}</span>
              <svg className="doc-ico" viewBox="0 0 24 24" aria-hidden="true">
                {file ? <path d="M5 12.5l4.5 4.5L19 7.5" /> : <path d="M12 16V5m0 0L7.5 9.5M12 5l4.5 4.5M5 19h14" />}
              </svg>
              <span className="doc-state" id={`${id}-${d.key}-state`}>
                {file ? (
                  <>
                    <b>{file.name}</b>
                    {size(file.size)}<i> · {copy.replace}</i>
                  </>
                ) : problem ? (
                  problem === 'type' ? copy.badType : copy.badSize
                ) : (
                  copy.upload
                )}
              </span>
              <input
                type="file"
                accept={ACCEPT}
                aria-labelledby={`${id}-${d.key}`}
                aria-describedby={`${id}-${d.key}-state`}
                disabled={status === 'sending'}
                onChange={(e) => onPick(d.key, e)}
              />
              {file && (
                <button type="button" className="doc-x" aria-label={`${copy.remove}: ${d.label}`} disabled={status === 'sending'} onClick={() => remove(d.key)} />
              )}
            </li>
          );
        })}
      </ul>

      {/* Honeypot: hidden from people, tempting to bots. */}
      <input className="hp" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <div className="vault-foot">
        <p className={note ? 'brief-note err' : 'brief-note'} role="status" aria-live="polite">
          {note || (count ? `${count} ${count === 1 ? copy.oneReady : copy.manyReady}` : '')}
        </p>
        <button className="btn btn-solid" type="submit" disabled={status === 'sending'}>
          <span>{status === 'sending' ? copy.sending : copy.submit}</span>
        </button>
      </div>
    </form>
  );
}
