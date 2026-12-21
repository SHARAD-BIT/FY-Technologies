/** Contact helpers. Safe to import from client components: no server-only code here. */

/** A placeholder address must never be offered to visitors or search engines as a real contact. */
export const isRealEmail = (email: string) => !email.endsWith('.example');

/**
 * A link that opens a WhatsApp chat with the given number, with a message already typed.
 * `number` is the full international number, digits only (91 then the ten digits for India).
 */
export const whatsappUrl = (number: string, text?: string) =>
  `https://wa.me/${number.replace(/\D/g, '')}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
