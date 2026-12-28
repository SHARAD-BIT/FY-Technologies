import type { Attachment } from '@/lib/mail';

/** Small helpers shared by the routes that receive forms with files (/api/apply, /api/vault). */

/** A text field from the form, trimmed and cut to a sane length. */
export const text = (data: FormData, key: string, max: number) => {
  const v = data.get(key);
  return typeof v === 'string' ? v.trim().slice(0, max) : '';
};

/** A file field from the form, or null when nothing was chosen. */
export const upload = (data: FormData, key: string) => {
  const v = data.get(key);
  return v instanceof File && v.size > 0 ? v : null;
};

/** A file name that is safe to put in an email. */
export const safeName = (name: string) => name.replace(/['’]/g, '').replace(/[^\w.\- ()]+/g, '_').slice(-120);

/** An uploaded file as an email attachment. `prefix` goes in front of the file name. */
export const attachment = async (file: File, prefix = ''): Promise<Attachment> => ({
  filename: safeName(prefix ? `${prefix} - ${file.name}` : file.name),
  content: Buffer.from(await file.arrayBuffer()),
  contentType: file.type || undefined,
});

/** The address a request came from, as the server's proxy reports it. */
export const clientIp = (req: Request) => req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || null;

/**
 * Allows at most `limit` requests from one address in `windowMs`, to keep the inbox usable.
 * Counted in memory, so it starts again when the server restarts.
 */
export function rateLimiter(limit: number, windowMs: number) {
  const seen = new Map<string, number[]>();
  return (ip: string | null) => {
    if (!ip) return false; // no address to count by
    const now = Date.now();
    const recent = (seen.get(ip) ?? []).filter((t) => now - t < windowMs);
    if (recent.length >= limit) return true;
    seen.set(ip, [...recent, now]);
    if (seen.size > 5000) seen.clear();
    return false;
  };
}
