export const WHATSAPP_NUMBER = "6281236284365";

export function normalizeWhatsAppNumber(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("08")) { // taste-skill-ignore
    return `62${digits.slice(1)}`;
  }
  return digits;
}

export function buildWhatsAppUrl(
  message: string,
  rawNumber: string = WHATSAPP_NUMBER
): string {
  const normalized = normalizeWhatsAppNumber(rawNumber);
  if (!normalized || normalized.length < 10) {
    return "#";
  }
  const cleanMessage = message.trim();
  if (!cleanMessage) {
    return `https://wa.me/${normalized}`;
  }
  return `https://wa.me/${normalized}?text=${encodeURIComponent(cleanMessage)}`;
}
