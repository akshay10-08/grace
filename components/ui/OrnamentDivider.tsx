import React from 'react';

// ─────────────────────────────────────────────────────────────
// OrnamentDivider — gold hairline with centered crown/fleur emblem
// ─────────────────────────────────────────────────────────────

interface OrnamentDividerProps {
  /** Additional CSS classes */
  className?: string;
}

export function OrnamentDivider({ className = '' }: OrnamentDividerProps) {
  return (
    <div
      className={`flex items-center justify-center mx-auto max-w-[200px] ${className}`}
      role="separator"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 200 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-6"
        aria-hidden="true"
      >
        {/* Gradient definition for fading lines */}
        <defs>
          <linearGradient id="orn-line-l" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#C8A24A" stopOpacity="0" />
            <stop offset="100%" stopColor="#C8A24A" stopOpacity="0.8" />
          </linearGradient>
          <linearGradient id="orn-line-r" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#C8A24A" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#C8A24A" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Left line */}
        <line
          x1="8"
          y1="12"
          x2="82"
          y2="12"
          stroke="url(#orn-line-l)"
          strokeWidth="0.75"
        />

        {/* Right line */}
        <line
          x1="118"
          y1="12"
          x2="192"
          y2="12"
          stroke="url(#orn-line-r)"
          strokeWidth="0.75"
        />

        {/* Center fleur-de-lis / crown motif */}
        <g transform="translate(100, 12)" fill="#C8A24A">
          {/* Central petal */}
          <path
            d="M0,-7 C1.5,-4 1.5,-1 0,1 C-1.5,-1 -1.5,-4 0,-7Z"
            opacity="0.9"
          />
          {/* Left petal */}
          <path
            d="M-4,-5 C-2.5,-3.5 -1.5,-1 -1,1 C-3,0 -5,-2 -4,-5Z"
            opacity="0.7"
          />
          {/* Right petal */}
          <path
            d="M4,-5 C2.5,-3.5 1.5,-1 1,1 C3,0 5,-2 4,-5Z"
            opacity="0.7"
          />
          {/* Left outer curl */}
          <path
            d="M-7,-3 C-5.5,-1.5 -4,0 -2.5,1 C-4.5,1.5 -7.5,0 -7,-3Z"
            opacity="0.45"
          />
          {/* Right outer curl */}
          <path
            d="M7,-3 C5.5,-1.5 4,0 2.5,1 C4.5,1.5 7.5,0 7,-3Z"
            opacity="0.45"
          />
          {/* Base bar */}
          <rect x="-5" y="2" width="10" height="0.75" rx="0.375" opacity="0.5" />
          {/* Small base dot */}
          <circle cx="0" cy="4.5" r="0.8" opacity="0.4" />
        </g>
      </svg>
    </div>
  );
}
