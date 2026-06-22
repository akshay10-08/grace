'use client';

import { useState, useCallback, useMemo } from 'react';
import { ENQUIRY_OPTIONS, BRAND } from '@/lib/constants';
import { openWhatsApp } from '@/lib/whatsapp';
import { Button } from '@/components/ui/Button';

// ─────────────────────────────────────────────────────────────
// AvailabilityWidget — slim glass card, check availability → WhatsApp
// ─────────────────────────────────────────────────────────────

/** Build a quick availability WhatsApp message from widget data */
function buildAvailabilityMessage(data: {
  date?: string;
  occasion?: string;
  guests?: string;
}): string {
  const lines = [
    `Hi ${BRAND.name},`,
    ``,
    `I'd like to check availability for an upcoming event.`,
  ];

  if (data.date) lines.push(``, `*Preferred Date:* ${data.date}`);
  if (data.occasion) lines.push(`*Event Type:* ${data.occasion}`);
  if (data.guests) lines.push(`*Approx Guests:* ${data.guests}`);

  lines.push(``, `Please confirm if this date is available. Thank you!`);

  return lines.join('\n');
}

/** Today's date as YYYY-MM-DD for the min attr */
function getTodayISO(): string {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export function AvailabilityWidget() {
  const [date, setDate] = useState('');
  const [occasion, setOccasion] = useState('');
  const [guests, setGuests] = useState('');

  const todayISO = useMemo(getTodayISO, []);

  const handleSubmit = useCallback(() => {
    const msg = buildAvailabilityMessage({
      date: date || undefined,
      occasion: occasion || undefined,
      guests: guests || undefined,
    });
    openWhatsApp(msg);
  }, [date, occasion, guests]);

  /* ── Shared input classes ── */
  const inputBase =
    'w-full bg-transparent text-brand-ivory border-b border-brand-gold/30 pb-2 pt-1 text-[16px] font-body placeholder:text-brand-muted focus:outline-none focus:border-brand-gold transition-colors';

  return (
    <div
      className="glass-widget rounded-2xl p-4 md:p-6 max-w-[800px] mx-auto w-full"
      role="form"
      aria-label="Check availability"
    >
      {/* ── Desktop: 3 inputs + button in a row ── */}
      <div className="hidden md:flex items-end gap-4">
        {/* Event Date */}
        <div className="flex-1 min-w-0">
          <label
            htmlFor="avail-date"
            className="block text-[11px] uppercase tracking-[0.15em] text-brand-sand mb-1 font-wordmark"
          >
            Event Date
          </label>
          <input
            id="avail-date"
            type="date"
            min={todayISO}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={`${inputBase} date-input`}
            aria-label="Select event date"
            style={{ colorScheme: 'dark' }}
          />
        </div>

        {/* Event Type */}
        <div className="flex-1 min-w-0">
          <label
            htmlFor="avail-type"
            className="block text-[11px] uppercase tracking-[0.15em] text-brand-sand mb-1 font-wordmark"
          >
            Event Type
          </label>
          <select
            id="avail-type"
            value={occasion}
            onChange={(e) => setOccasion(e.target.value)}
            className={`${inputBase} appearance-none cursor-pointer`}
            aria-label="Select event type"
          >
            <option value="" disabled className="bg-brand-black text-brand-muted">
              Select occasion
            </option>
            {ENQUIRY_OPTIONS.occasions.map((opt) => (
              <option key={opt} value={opt} className="bg-brand-black text-brand-ivory">
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* Approx Guests */}
        <div className="flex-1 min-w-0">
          <label
            htmlFor="avail-guests"
            className="block text-[11px] uppercase tracking-[0.15em] text-brand-sand mb-1 font-wordmark"
          >
            Approx Guests
          </label>
          <select
            id="avail-guests"
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className={`${inputBase} appearance-none cursor-pointer`}
            aria-label="Select approximate guest count"
          >
            <option value="" disabled className="bg-brand-black text-brand-muted">
              Select range
            </option>
            {ENQUIRY_OPTIONS.guestRanges.map((opt) => (
              <option key={opt} value={opt} className="bg-brand-black text-brand-ivory">
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* Submit */}
        <div className="shrink-0">
          <Button variant="gold" size="md" onClick={handleSubmit}>
            Check Availability
          </Button>
        </div>
      </div>

      {/* ── Mobile: single CTA button ── */}
      <div className="md:hidden flex justify-center">
        <Button variant="gold" size="md" onClick={handleSubmit}>
          Check Availability
        </Button>
      </div>
    </div>
  );
}
