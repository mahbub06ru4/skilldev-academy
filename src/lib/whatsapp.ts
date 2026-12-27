import { site } from '../data/site';

export const isWhatsAppConfigured = site.whatsappNumber.length >= 7;

export function whatsappUrl(message: string): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const inquiryMessage = `Assalamu Alaikum, I have a question about ${site.name}.`;
