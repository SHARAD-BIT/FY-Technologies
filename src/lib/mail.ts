import nodemailer from 'nodemailer';
import { content } from '@/data/content';

/**
 * Sends email from the forms (job applications and project briefs) to the company inbox.
 *
 * It needs an SMTP login in the environment:
 *   SMTP_USER  the address that sends the mail (for Gmail, the Gmail address)
 *   SMTP_PASS  its password (for Gmail, an "app password", not the account password)
 * Optional: SMTP_HOST (smtp.gmail.com), SMTP_PORT (465), MAIL_TO (the site's email address).
 * Without SMTP_USER and SMTP_PASS nothing is sent and the forms say so.
 */

const env = (key: string) => process.env[key]?.trim() || undefined;

export const mailConfigured = () => Boolean(env('SMTP_USER') && env('SMTP_PASS'));

export type Attachment = { filename: string; content: Buffer; contentType?: string };

/** Keeps a value on one line, so it can never add a header to the message. */
export const oneLine = (v: string) => v.replace(/[\r\n]+/g, ' ').trim();

export async function sendMail({ subject, text, replyTo, attachments }: { subject: string; text: string; replyTo?: string; attachments?: Attachment[] }) {
  const user = env('SMTP_USER');
  const pass = env('SMTP_PASS');
  if (!user || !pass) throw new Error('SMTP_USER and SMTP_PASS are not set');

  const host = env('SMTP_HOST') ?? 'smtp.gmail.com';
  const port = Number(env('SMTP_PORT') ?? 465);
  const transport = nodemailer.createTransport({
    host,
    port,
    secure: port === 465, // 465 is TLS from the start; other ports upgrade with STARTTLS when offered
    // Google shows app passwords in groups of four with spaces; the spaces are not part of it.
    auth: { user, pass: host.endsWith('gmail.com') ? pass.replace(/\s+/g, '') : pass },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });

  await transport.sendMail({
    from: { name: content.site.name, address: env('MAIL_FROM') ?? user },
    to: env('MAIL_TO') ?? content.site.email,
    replyTo: replyTo ? oneLine(replyTo) : undefined,
    subject: oneLine(subject),
    text,
    attachments,
  });
}
