// ─────────────────────────────────────────────────────────────
// WhatsApp helper — every contact CTA uses this (Part 7A)
// ─────────────────────────────────────────────────────────────

import { CONTACT, BRAND } from "./constants";

/**
 * Opens WhatsApp with a pre-filled message.
 * Pass the RAW string; encodeURIComponent handles line breaks/specials.
 */
export function openWhatsApp(message: string): void {
  const phone = CONTACT.whatsappNumber;
  window.open(
    `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
    "_blank",
    "noopener,noreferrer"
  );
}

/** Generic greeting message */
export function openWhatsAppGeneric(): void {
  openWhatsApp(
    `Hi ${BRAND.name},\nI'd like to know more about your venue for an upcoming event.\n\nPlease share details.`
  );
}

/** Pre-filled message with space name */
export function buildSpaceEnquiryMessage(spaceName: string): string {
  return `Hi ${BRAND.name},\n\nI'm interested in *${spaceName}* for an upcoming celebration.\n\nCould you please share availability, pricing, and details?\n\nThank you!`;
}

/** Build a formatted enquiry message from form data */
export function buildEnquiryMessage(data: {
  name: string;
  phone: string;
  email?: string;
  city?: string;
  occasion?: string;
  guests?: string;
  date?: string;
  space?: string;
  food?: string;
  rooms?: string;
  notes?: string;
  source?: string;
}): string {
  const lines = [
    `Hi ${BRAND.name},`,
    ``,
    `I'd like to enquire about hosting an event at your venue.`,
    ``,
    `*Name:* ${data.name}`,
    `*Phone:* ${data.phone}`,
  ];

  if (data.email) lines.push(`*Email:* ${data.email}`);
  if (data.city) lines.push(`*City:* ${data.city}`);
  if (data.occasion) lines.push(`*Occasion:* ${data.occasion}`);
  if (data.guests) lines.push(`*Expected Guests:* ${data.guests}`);
  if (data.date) lines.push(`*Preferred Date:* ${data.date}`);
  if (data.space) lines.push(`*Preferred Space:* ${data.space}`);
  if (data.food) lines.push(`*Food Preference:* ${data.food}`);
  if (data.rooms) lines.push(`*Rooms Needed:* ${data.rooms}`);
  if (data.notes) lines.push(`\n*Additional Notes:*\n${data.notes}`);

  lines.push(``, `Looking forward to hearing from you!`);

  return lines.join("\n");
}

/** Build a quick enquiry message (name + phone only) */
export function buildQuickEnquiryMessage(data: {
  name: string;
  phone: string;
  email?: string;
  city?: string;
  source?: string;
}): string {
  const lines = [
    `Hi ${BRAND.name},`,
    ``,
    `I'd like to enquire about your venue.`,
    ``,
    `*Name:* ${data.name}`,
    `*Phone:* ${data.phone}`,
  ];

  if (data.email) lines.push(`*Email:* ${data.email}`);
  if (data.city) lines.push(`*City:* ${data.city}`);
  if (data.source) lines.push(`*Enquiry for:* ${data.source}`);

  lines.push(``, `Please share availability and details. Thank you!`);

  return lines.join("\n");
}
