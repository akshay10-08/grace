'use client';

import React, { useRef, useCallback, type ButtonHTMLAttributes } from 'react';
import { useReducedMotion } from '@/lib/motion';

// ─────────────────────────────────────────────────────────────
// Button — gold / ghost / dark variants with magnetic hover
// ─────────────────────────────────────────────────────────────

type Variant = 'gold' | 'ghost' | 'dark';
type Size = 'sm' | 'md' | 'lg';

interface ButtonBaseProps {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  disabled?: boolean;
  className?: string;
  children: React.ReactNode;
}

interface ButtonAsButton extends ButtonBaseProps {
  href?: undefined;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  type?: ButtonHTMLAttributes<HTMLButtonElement>['type'];
}

interface ButtonAsLink extends ButtonBaseProps {
  href: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  type?: undefined;
}

export type ButtonProps = ButtonAsButton | ButtonAsLink;

/* ── Size map ── */
const SIZE_CLASSES: Record<Size, string> = {
  sm: 'px-5 py-2 text-[11px]',
  md: 'px-8 py-3 text-xs',
  lg: 'px-10 py-4 text-sm',
};

/* ── Variant base styles ── */
const VARIANT_CLASSES: Record<Variant, string> = {
  gold: [
    'bg-brand-gold text-brand-black',
    'hover:brightness-110',
    'active:brightness-95',
  ].join(' '),
  ghost: [
    'bg-transparent text-brand-gold border border-brand-gold/50',
    'hover:bg-brand-gold hover:text-brand-black',
    'active:brightness-95',
  ].join(' '),
  dark: [
    'bg-brand-charcoal text-brand-ivory border border-brand-gold/15',
    'hover:bg-brand-gold/10 hover:border-brand-gold/30',
    'active:bg-brand-gold/15',
  ].join(' '),
};

/* ── Shared classes ── */
const SHARED =
  'inline-flex items-center justify-center gap-2 rounded-full uppercase font-wordmark tracking-wide transition-all duration-300 ease-out select-none disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-brand-gold focus-visible:outline-offset-2';

/* ── Gold spinner SVG ── */
function Spinner() {
  return (
    <svg
      className="animate-spin h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="3"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8v3a5 5 0 00-5 5H4z"
      />
    </svg>
  );
}

export function Button(props: ButtonProps) {
  const {
    variant = 'gold',
    size = 'md',
    loading = false,
    disabled = false,
    className = '',
    children,
  } = props;

  const ref = useRef<HTMLButtonElement | HTMLAnchorElement>(null);
  const reducedMotion = useReducedMotion();

  /* ── Magnetic hover ── */
  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (reducedMotion || !ref.current) return;
      // Skip on touch devices
      if (window.matchMedia('(pointer: coarse)').matches) return;

      const rect = ref.current.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const maxShift = 6;
      const dx = (x / (rect.width / 2)) * maxShift;
      const dy = (y / (rect.height / 2)) * maxShift;
      ref.current.style.transform = `translate(${dx}px, ${dy}px)`;
    },
    [reducedMotion],
  );

  const handleMouseLeave = useCallback(() => {
    if (ref.current) {
      ref.current.style.transform = 'translate(0, 0)';
    }
  }, []);

  const classes = [SHARED, SIZE_CLASSES[size], VARIANT_CLASSES[variant], className]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      {loading && <Spinner />}
      <span className={loading ? 'opacity-70' : ''}>{children}</span>
    </>
  );

  /* ── Render as <a> if href is provided ── */
  if (props.href !== undefined) {
    const isExternal = props.href.startsWith('http');
    return (
      <a
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={props.href}
        onClick={props.onClick}
        className={classes}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        aria-disabled={disabled || loading}
        style={{ willChange: 'transform' }}
      >
        {content}
      </a>
    );
  }

  /* ── Render as <button> ── */
  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      type={props.type ?? 'button'}
      onClick={props.onClick}
      disabled={disabled || loading}
      className={classes}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-busy={loading}
      style={{ willChange: 'transform' }}
    >
      {content}
    </button>
  );
}
