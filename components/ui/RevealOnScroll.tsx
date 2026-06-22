'use client';

import React from 'react';
import { motion, type Variants } from 'framer-motion';
import {
  fadeUp,
  staggerContainer,
  useReducedMotion,
  EASE_LUXURY,
} from '@/lib/motion';

// ─────────────────────────────────────────────────────────────
// RevealOnScroll — scroll-triggered entrance animation
// ─────────────────────────────────────────────────────────────

interface RevealOnScrollProps {
  children: React.ReactNode;
  /** Additional CSS classes */
  className?: string;
  /** Delay in seconds before animation starts */
  delay?: number;
  /** Override the default fadeUp variant */
  variant?: Variants;
  /** If true, wraps children in a stagger container; each direct child animates sequentially */
  stagger?: boolean;
}

export function RevealOnScroll({
  children,
  className = '',
  delay = 0,
  variant,
  stagger = false,
}: RevealOnScrollProps) {
  const reducedMotion = useReducedMotion();

  /* If user prefers reduced motion, render without animation wrapper */
  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  /* ── Stagger mode: container staggers, each child fades up ── */
  if (stagger) {
    return (
      <motion.div
        className={className}
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        {...(delay > 0
          ? { transition: { delayChildren: delay } }
          : {})}
      >
        {React.Children.map(children, (child) => {
          if (!React.isValidElement(child)) return child;
          return (
            <motion.div variants={fadeUp}>
              {child}
            </motion.div>
          );
        })}
      </motion.div>
    );
  }

  /* ── Single element reveal ── */
  const activeVariant: Variants = variant ?? fadeUp;

  /* Apply delay by overriding the visible transition */
  const delayedVariant: Variants = delay > 0
    ? {
        ...activeVariant,
        visible: {
          ...(typeof activeVariant.visible === 'object'
            ? activeVariant.visible
            : {}),
          transition: {
            duration: 0.7,
            ease: EASE_LUXURY,
            delay,
          },
        },
      }
    : activeVariant;

  return (
    <motion.div
      className={className}
      variants={delayedVariant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
    >
      {children}
    </motion.div>
  );
}
