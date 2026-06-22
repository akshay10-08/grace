'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

// ─────────────────────────────────────────────────────────────
// TrustRibbon — gold count-up stats on a dark band
// ─────────────────────────────────────────────────────────────

interface StatItem {
  target: number;
  decimals: number;
  suffix: string;
  prefix: string;
  label: string;
}

const STATS: StatItem[] = [
  { target: 4.4, decimals: 1, suffix: '★', prefix: '', label: 'On Google' },
  { target: 1300, decimals: 0, suffix: '+', prefix: '', label: 'Celebrations' },
  { target: 3, decimals: 0, suffix: '', prefix: '', label: 'Grand Lawns' },
  { target: 2, decimals: 0, suffix: '', prefix: '', label: 'Regal Halls' },
  { target: 150, decimals: 0, suffix: '+', prefix: '', label: 'Car Parking' },
];

const COUNT_DURATION = 1500; // ms

/**
 * Hook: animates a number from 0 to `target` over `duration` ms
 * using requestAnimationFrame. Starts when `shouldStart` is true.
 */
function useCountUp(
  target: number,
  decimals: number,
  shouldStart: boolean,
  duration = COUNT_DURATION
): string {
  const [display, setDisplay] = useState('0');
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (!shouldStart) return;

    let start: number | null = null;

    function step(timestamp: number) {
      if (!start) start = timestamp;
      const elapsed = timestamp - start;
      const progress = Math.min(elapsed / duration, 1);

      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * target;

      setDisplay(current.toFixed(decimals));

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(step);
      }
    }

    rafRef.current = requestAnimationFrame(step);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [shouldStart, target, decimals, duration]);

  return display;
}

function StatCounter({ stat }: { stat: StatItem }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  const displayValue = useCountUp(stat.target, stat.decimals, visible);

  return (
    <div ref={ref} className="flex flex-col items-center text-center px-2">
      <span
        className="font-display text-brand-gold text-3xl md:text-4xl font-semibold tabular-nums"
        aria-label={`${stat.target}${stat.suffix} ${stat.label}`}
      >
        {stat.prefix}
        {displayValue}
        {stat.suffix}
      </span>
      <span className="text-xs uppercase tracking-widest text-brand-muted mt-1 font-body">
        {stat.label}
      </span>
    </div>
  );
}

export function TrustRibbon() {
  return (
    <div
      className="bg-brand-ivory py-8 md:py-10 border-y border-brand-gold/20"
      role="region"
      aria-label="Venue highlights"
    >
      <div className="max-w-[1024px] mx-auto flex flex-wrap justify-center items-center gap-8 md:gap-0 px-6">
        {STATS.map((stat, i) => (
          <div key={stat.label} className="flex items-center">
            <StatCounter stat={stat} />

            {/* Gold dot separator — visible on desktop between items */}
            {i < STATS.length - 1 && (
              <span
                className="hidden md:block w-1 h-1 rounded-full bg-brand-gold/40 mx-8 shrink-0"
                aria-hidden="true"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
