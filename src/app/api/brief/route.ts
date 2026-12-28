import { content } from '@/data/content';
import { mailConfigured, oneLine, sendMail } from '@/lib/mail';

type Brief = { name: string; email: string; company: string; needs: string[]; message: string };

const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

/**
 * POST /api/brief  ->  receives the "Start a project" form.
 *
 * Delivery: set BRIEF_WEBHOOK_URL (a Slack/Zapier/Make webhook, or your own endpoint) and
 * each brief is forwarded there as JSON. Otherwise, with mail settings (src/lib/mail.ts), the
 * brief is emailed to the company inbox. With neither, the route still validates the brief and
 * answers { delivered: false }, and the form falls back to WhatsApp or the visitor's email app.
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: 'Invalid JSON' }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill this field.
  if (clean(body.website, 200)) return Response.json({ ok: true, delivered: true });

  const allowed = new Set(content.brief.needs);
  const brief: Brief = {
    name: clean(body.name, 120),
    email: clean(body.email, 200),
    company: clean(body.company, 160),
    needs: Array.isArray(body.needs) ? body.needs.filter((n): n is string => typeof n === 'string' && allowed.has(n)) : [],
    message: clean(body.message, 5000),
  };

  const fields: string[] = [];
  if (!brief.name) fields.push('name');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(brief.email)) fields.push('email');
  if (!brief.message) fields.push('message');
  if (fields.length) return Response.json({ ok: false, error: 'Missing or invalid fields', fields }, { status: 422 });

  const webhook = process.env.BRIEF_WEBHOOK_URL;
  if (!webhook) {
    if (!mailConfigured()) return Response.json({ ok: true, delivered: false });
    const c = content.brief;
    const lines = [`${c.name}: ${oneLine(brief.name)}`, `${c.email}: ${oneLine(brief.email)}`];
    if (brief.company) lines.push(`${c.company}: ${oneLine(brief.company)}`);
    if (brief.needs.length) lines.push(`${c.needLabel} ${brief.needs.join(', ')}`);
    try {
      await sendMail({
        subject: `${c.subject}: ${brief.needs.length ? brief.needs.join(', ') : brief.name}`,
        text: [...lines, '', brief.message].join('\n'),
        replyTo: brief.email,
      });
      return Response.json({ ok: true, delivered: true });
    } catch (err) {
      console.error('[brief] email failed:', (err as Error).message);
      return Response.json({ ok: false, error: 'Delivery failed' }, { status: 502 });
    }
  }

  try {
    const res = await fetch(webhook, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ ...brief, receivedAt: new Date().toISOString(), source: req.headers.get('referer') ?? '' }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`webhook responded ${res.status}`);
    return Response.json({ ok: true, delivered: true });
  } catch (err) {
    console.error('[brief] delivery failed:', (err as Error).message);
    return Response.json({ ok: false, error: 'Delivery failed' }, { status: 502 });
  }
}
