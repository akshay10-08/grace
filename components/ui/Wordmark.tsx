'use client';

import React from 'react';

// ─────────────────────────────────────────────────────────────
// Wordmark — "THEE GRACE GARDEN" liquid-gold brand logotype
// ─────────────────────────────────────────────────────────────

type WordmarkSize = 'sm' | 'md' | 'lg';

interface WordmarkProps {
  /** Size of the wordmark: sm, md, or lg */
  size?: WordmarkSize;
  /** Additional CSS classes */
  className?: string;
}

const SIZE_CLASSES: Record<WordmarkSize, string> = {
  sm: 'text-sm',
  md: 'text-lg',
  lg: 'text-2xl',
};

export function Wordmark({ size = 'md', className = '' }: WordmarkProps) {
  return (
    <span
      className={`text-liquid-gold font-wordmark tracking-wordmark select-none ${SIZE_CLASSES[size]} ${className}`}
      style={{
        filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.45))',
      }}
      aria-label="Thee Grace Garden"
    >
      THEE GRACE GARDEN
    </span>
  );
}
