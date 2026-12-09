/**
 * Store contact details come from the environment (set in Vercel), not from code:
 *   NEXT_PUBLIC_STORE_PHONE="+94772918753"
 * Every helper returns null when it isn't set, and the UI simply hides the contact links.
 */

export const STORE_PHONE = process.env.NEXT_PUBLIC_STORE_PHONE?.trim() || null;

/** "+94772918753" → "+94 77 291 8753" */
export function formatPhone(phone: string) {
  const digits = phone.replace(/\D/g, "");
  const m = digits.match(/^94(\d{2})(\d{3})(\d{4})$/);
  return m ? `+94 ${m[1]} ${m[2]} ${m[3]}` : phone;
}

export function telLink(phone: string) {
  return `tel:+${phone.replace(/\D/g, "")}`;
}

/** WhatsApp click-to-chat link, optionally with a pre-filled message. */
export function whatsappLink(phone: string, text?: string) {
  const base = `https://wa.me/${phone.replace(/\D/g, "")}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
