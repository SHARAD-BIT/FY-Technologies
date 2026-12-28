import { content } from '@/data/content';
import { attachment, clientIp, rateLimiter, text, upload } from '@/lib/forms';
import { mailConfigured, oneLine, sendMail } from '@/lib/mail';

/**
 * POST /api/vault  ->  receives documents from the vault page.
 *
 * The form is sent as multipart form data: the sender's email and one file for each
 * document they chose to add (see `pages.vault.form.docs` in the content store for the
 * list). The documents are emailed to the company inbox as attachments (see
 * src/lib/mail.ts for the settings). Nothing is stored on the server.
 */

const MAX_FILE = 3 * 1024 * 1024;
// Email grows by about a third in transit, and Gmail refuses messages over 25 MB.
const MAX_TOTAL = 15 * 1024 * 1024;
const FILE_TYPES = /\.(pdf|jpe?g|png)$/i;

const tooMany = rateLimiter(5, 10 * 60 * 1000);

export async function POST(req: Request) {
  let data: FormData;
  try {
    data = await req.formData();
  } catch {
    return Response.json({ ok: false, error: 'Invalid form data' }, { status: 400 });
  }

  // Honeypot: real people never see or fill this field.
  if (text(data, 'website', 200)) return Response.json({ ok: true, delivered: true });

  const copy = content.pages.vault.form;
  const email = oneLine(text(data, 'email', 200));
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ ok: false, error: 'Missing or invalid fields', fields: ['email'] }, { status: 422 });
  }

  const sent = copy.docs.flatMap((doc) => {
    const file = upload(data, doc.key);
    return file ? [{ ...doc, file }] : [];
  });
  if (!sent.length) return Response.json({ ok: false, error: 'No documents', fields: [] }, { status: 422 });

  const wrongType = sent.filter((d) => !FILE_TYPES.test(d.file.name)).map((d) => d.key);
  if (wrongType.length) return Response.json({ ok: false, error: 'Unsupported file type', fields: wrongType }, { status: 422 });
  const tooBig = sent.filter((d) => d.file.size > MAX_FILE).map((d) => d.key);
  if (tooBig.length) return Response.json({ ok: false, error: 'File too large', fields: tooBig }, { status: 413 });
  if (sent.reduce((sum, d) => sum + d.file.size, 0) > MAX_TOTAL) {
    return Response.json({ ok: false, error: 'Files too large together', fields: ['total'] }, { status: 413 });
  }

  if (tooMany(clientIp(req))) return Response.json({ ok: false, error: 'Too many uploads, try again later' }, { status: 429 });
  if (!mailConfigured()) return Response.json({ ok: true, delivered: false });

  const body = [
    `${copy.subject}: ${email}`,
    '',
    ...sent.map((d) => `${d.label}: ${d.file.name} (attached)`),
  ].join('\n');

  try {
    await sendMail({
      subject: `${copy.subject}: ${email}`,
      text: body,
      replyTo: email,
      attachments: await Promise.all(sent.map((d) => attachment(d.file, d.label))),
    });
    return Response.json({ ok: true, delivered: true });
  } catch (err) {
    console.error('[vault] delivery failed:', (err as Error).message);
    return Response.json({ ok: false, error: 'Delivery failed' }, { status: 502 });
  }
}
