'use client';

import React from 'react';

// ─────────────────────────────────────────────────────────────
// SectionHeading — eyebrow + title (with *gold accent*) + subtitle
// ─────────────────────────────────────────────────────────────

interface SectionHeadingProps {
  /** Small uppercase gold text above the title */
  eyebrow?: string;
  /** Title string — wrap accent word(s) in *asterisks* for gold italic styling */
  title: string;
  /** Optional subtitle text below the title */
  subtitle?: string;
  /** true = dark background (ivory text), false = light background (dark text) */
  dark?: boolean;
  /** Additional CSS classes */
  className?: string;
}

/**
 * Parse a title string and convert *wrapped* text to styled <em> elements.
 * e.g. "Our *Spaces*" → ["Our ", <em>Spaces</em>]
 */
function parseTitle(title: string, dark: boolean): React.ReactNode[] {
  const parts = title.split(/(\*[^*]+\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('*') && part.endsWith('*')) {
      const text = part.slice(1, -1);
      return (
        <em
          key={i}
          className="not-italic font-display italic text-brand-gold"
        >
          {text}
        </em>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  dark = true,
  className = '',
}: SectionHeadingProps) {
  return (
    <div className={`text-center ${className}`}>
      {/* Eyebrow */}
      {eyebrow && (
        <p className="text-[0.75rem] tracking-[0.2em] uppercase text-brand-gold font-wordmark mb-3">
          {eyebrow}
        </p>
      )}

      {/* Title */}
      <h2
        className={`font-display font-semibold text-3xl md:text-4xl leading-[1.15] ${
          dark ? 'text-brand-ivory' : 'text-brand-text-dark'
        }`}
      >
        {parseTitle(title, dark)}
      </h2>

      {/* Subtitle */}
      {subtitle && (
        <p
          className={`mt-4 font-body text-base leading-relaxed max-w-2xl mx-auto ${
            dark ? 'text-brand-sand' : 'text-brand-muted'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
