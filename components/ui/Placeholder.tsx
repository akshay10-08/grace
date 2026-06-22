'use client';

import React from 'react';
import Image from 'next/image';

// ─────────────────────────────────────────────────────────────
// Placeholder — styled image placeholder (Part 10)
// Renders a gold-accented block with a label instead of a real image,
// but renders an actual image if `src` is provided.
// ─────────────────────────────────────────────────────────────

interface PlaceholderProps {
  /** Descriptive label shown on the placeholder (also used as alt text) */
  label: string;
  /** CSS aspect-ratio value, e.g. '16/9', '4/3', '1/1', '3/4' */
  ratio?: string;
  /** Additional CSS classes */
  className?: string;
  /** Image source to render instead of the placeholder UI */
  src?: string;
  /** Additional CSS classes for the next/image component */
  imageClassName?: string;
}

export function Placeholder({ label, ratio = '16/9', className = '', src, imageClassName = 'object-cover' }: PlaceholderProps) {
  if (src) {
    return (
      <div 
        className={`relative overflow-hidden w-full h-full ${className}`} 
        style={{ aspectRatio: ratio }}
      >
        <Image 
          src={src} 
          alt={label} 
          fill 
          className={imageClassName}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={label}
      className={`placeholder-image flex-col gap-3 select-none ${className}`}
      style={{ aspectRatio: ratio }}
    >
      {/* Decorative flourish — faint gold unicode ornament */}
      <span
        className="absolute inset-0 flex items-center justify-center text-6xl pointer-events-none"
        aria-hidden="true"
      >
        <span className="text-brand-gold/[0.06]">✦</span>
      </span>

      {/* Main label */}
      <span className="relative z-10 font-wordmark text-brand-gold/40 text-xs sm:text-sm tracking-[0.15em] uppercase text-center leading-relaxed px-4">
        {label}
      </span>

      {/* "Replace me" tag */}
      <span className="absolute bottom-2 left-1/2 -translate-x-1/2 z-10 font-body text-[10px] tracking-[0.08em] uppercase text-brand-gold/20">
        replace me
      </span>
    </div>
  );
}
