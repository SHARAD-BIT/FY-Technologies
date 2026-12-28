import { content } from '@/data/content';
import { mailConfigured, oneLine, sendMail } from '@/lib/mail';

/**
 * POST /api/apply  ->  receives a job application from the careers page.
 *
 * The form is sent as multipart form data, with the resume as a file and, if the applicant
 * chose to add one, an Aadhaar card. The application is emailed to the company inbox with
 * the files attached (see src/lib/mail.ts for the settings). Nothing is stored on the server. Without mail settings the route still validates the application and answers
 * { delivered: false }, and the form tells the applicant to email their CV instead.
 */

const MAX_FILE = 5 * 1024 * 1024;
const FILE_TYPES = /\.(pdf|doc|docx)$/i;
const MAX_ID = 2 * 1024 * 1024;
const ID_TYPES = /\.(pdf|jpe?g|png)$/i;

const upload = (data: FormData, key: string) => {
  const v = data.get(key);
  return v instanceof File && v.size > 0 ? v : null;
};
const attachment = async (file: File) => ({
  filename: file.name.replace(/[^\w.\- ()]+/g, '_').slice(-120),
  content: Buffer.from(await file.arrayBuffer()),
  contentType: file.type || undefined,
});

// At most a few applications from one address in ten minutes, to keep the inbox usable.
const WINDOW = 10 * 60 * 1000;
const LIMIT = 5;
const seen = new Map<string, number[]>();

function tooMany(ip: string | null) {
  if (!ip) return false; // no address to count by
  const now = Date.now();
  const recent = (seen.get(ip) ?? []).filter((t) => now - t < WINDOW);
  if (recent.length >= LIMIT) return true;
  seen.set(ip, [...recent, now]);
  if (seen.size > 5000) seen.clear();
  return false;
}

const text = (data: FormData, key: string, max: number) => {
  const v = data.get(key);
  return typeof v === 'string' ? v.trim().slice(0, max) : '';
};

export async function POST(req: Request) {
  let data: FormData;
  try {
    data = await req.formData();
  } catch {
    return Response.json({ ok: false, error: 'Invalid form data' }, { status: 400 });
  }

  // Honeypot: real applicants never see or fill this field.
  if (text(data, 'website', 200)) return Response.json({ ok: true, delivered: true });

  const careers = content.pages.careers;
  const f = careers.form.fields;
  const a = {
    position: text(data, 'position', 120),
    name: oneLine(text(data, 'name', 120)),
    email: oneLine(text(data, 'email', 200)),
    phone: oneLine(text(data, 'phone', 40)),
    city: oneLine(text(data, 'city', 120)),
    experience: oneLine(text(data, 'experience', 60)),
    company: oneLine(text(data, 'company', 160)),
    currentCtc: oneLine(text(data, 'currentCtc', 60)),
    expectedCtc: oneLine(text(data, 'expectedCtc', 60)),
    notice: oneLine(text(data, 'notice', 60)),
    link: oneLine(text(data, 'link', 300)),
    message: text(data, 'message', 5000),
  };
  const file = upload(data, 'resume');
  const aadhaar = upload(data, 'aadhaar'); // optional

  const fields: string[] = [];
  if (!careers.positions.some((p) => p.title === a.position)) fields.push('position');
  if (!a.name) fields.push('name');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a.email)) fields.push('email');
  if (a.phone.replace(/\D/g, '').length < 7) fields.push('phone');
  if (!a.city) fields.push('city');
  if (!a.experience) fields.push('experience');
  if (!file || !FILE_TYPES.test(file.name)) fields.push('resume');
  if (aadhaar && !ID_TYPES.test(aadhaar.name)) fields.push('aadhaar');
  if (fields.length || !file) return Response.json({ ok: false, error: 'Missing or invalid fields', fields }, { status: 422 });
  if (file.size > MAX_FILE) return Response.json({ ok: false, error: 'File too large', fields: ['resume'] }, { status: 413 });
  if (aadhaar && aadhaar.size > MAX_ID) return Response.json({ ok: false, error: 'File too large', fields: ['aadhaar'] }, { status: 413 });

  if (tooMany(req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || null)) {
    return Response.json({ ok: false, error: 'Too many applications, try again later' }, { status: 429 });
  }
  if (!mailConfigured()) return Response.json({ ok: true, delivered: false });

  const rows: [string, string][] = [
    [f.name, a.name],
    [f.email, a.email],
    [f.phone, a.phone],
    [f.city, a.city],
    [f.experience, a.experience],
    [f.company, a.company],
    [f.currentCtc, a.currentCtc],
    [f.expectedCtc, a.expectedCtc],
    [f.notice, a.notice],
    [f.link, a.link],
  ];
  const body = [
    `${careers.subject}: ${a.position}`,
    '',
    ...rows.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`),
    ...(a.message ? ['', `${f.message}:`, a.message] : []),
    '',
    `${f.resume}: ${file.name} (attached)`,
    ...(aadhaar ? [`${f.aadhaar}: ${aadhaar.name} (attached)`] : []),
  ].join('\n');

  try {
    await sendMail({
      subject: `${careers.subject}: ${a.position} - ${a.name}`,
      text: body,
      replyTo: a.email,
      attachments: await Promise.all([file, ...(aadhaar ? [aadhaar] : [])].map(attachment)),
    });
    return Response.json({ ok: true, delivered: true });
  } catch (err) {
    console.error('[apply] delivery failed:', (err as Error).message);
    return Response.json({ ok: false, error: 'Delivery failed' }, { status: 502 });
  }
}
