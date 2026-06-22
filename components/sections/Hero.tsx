'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { staggerContainer, fadeUp, useReducedMotion } from '@/lib/motion';
import { openWhatsAppGeneric } from '@/lib/whatsapp';
import { Button } from '@/components/ui/Button';
import { Placeholder } from '@/components/ui/Placeholder';
import { AvailabilityWidget } from './AvailabilityWidget';
import Image from 'next/image';

// ─────────────────────────────────────────────────────────────
// Hero — full-viewport cinematic opener (Part 3B)
// ─────────────────────────────────────────────────────────────

function scrollToSpaces() {
  const el = document.getElementById('spaces');
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

const HERO_IMAGES = ['/photos/1.png', '/photos/10.png', '/photos/2.png'];

export function Hero() {
  const reducedMotion = useReducedMotion();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const Container = reducedMotion ? 'div' : motion.div;
  const Item = reducedMotion ? 'div' : motion.div;

  const containerProps = reducedMotion
    ? {}
    : {
        variants: staggerContainer,
        initial: 'hidden' as const,
        animate: 'visible' as const,
      };

  const itemProps = reducedMotion ? {} : { variants: fadeUp };

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden flex flex-col"
      aria-label="Hero"
    >
      {/* ── Background Carousel with Ken Burns ── */}
      <div className="absolute inset-0 w-full h-full">
        {HERO_IMAGES.map((src, index) => (
          <div
            key={`${src}-${index}`}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ${
              index === currentImageIndex ? 'opacity-100 z-0' : 'opacity-0 -z-10'
            } ${reducedMotion ? '' : 'animate-ken-burns'}`}
          >
            <div style={{ filter: 'saturate(0.72) brightness(0.82) contrast(1.04) sepia(0.08)' }} className="w-full h-full">
              <Placeholder
                label={`Hero Image ${index + 1}`}
                src={src}
                ratio="16/9"
                className="!absolute inset-0 w-full h-full object-cover !rounded-none"
              />
            </div>
          </div>
        ))}
      </div>

      {/* ── Legibility & Cinematic Grading Stack ── */}
      {/* 1. Full-frame unifying veil (warm-dark) */}
      <div className="absolute inset-0 bg-[rgba(12,11,9,0.45)]" aria-hidden="true" />
      
      {/* 2. Top gradient to tame hot spots */}
      <div className="absolute top-0 inset-x-0 h-[35%] bg-gradient-to-b from-[rgba(12,11,9,0.7)] to-transparent" aria-hidden="true" />
      
      {/* 3. Bottom scrim */}
      <div className="absolute bottom-0 inset-x-0 h-[45%] bg-gradient-to-t from-[rgba(12,11,9,0.92)] to-transparent" aria-hidden="true" />

      {/* 4. Radial vignette (keeps focus on text) */}
      <div
        className="absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at center, rgba(0,0,0,0.55) 0%, transparent 65%)',
        }}
      />

      {/* ── Content stack ── */}
      <Container
        className="relative z-10 flex flex-1 flex-col items-center justify-center text-center max-w-[760px] mx-auto px-6 py-24"
        {...containerProps}
      >
        {/* 1. Logo crest placeholder */}
        <Item {...itemProps}>
          <div
            className="relative w-[72px] h-[72px] md:w-[88px] md:h-[88px] rounded-full overflow-hidden flex items-center justify-center mx-auto mb-5"
            aria-hidden="true"
          >
            <Image src="/logo.png" alt="Crest" fill className="object-cover" sizes="(max-width: 768px) 72px, 88px" />
          </div>
        </Item>

        {/* 2. Wordmark */}
        <Item {...itemProps}>
          <p
            className="font-wordmark text-liquid-gold-shadow tracking-[0.12em] text-xl md:text-2xl select-none"
          >
            THEE GRACE GARDEN
          </p>
        </Item>

        {/* 3. Gold hairline */}
        <Item {...itemProps}>
          <div className="gold-hairline max-w-[120px] mx-auto my-4" />
        </Item>

        {/* 4. Tagline between rules */}
        <Item {...itemProps}>
          <p className="text-xs tracking-[0.2em] uppercase text-brand-ivory/85 select-none">
            — WE FULFILL YOUR DREAMS —
          </p>
        </Item>

        {/* 5. Headline */}
        <Item {...itemProps}>
          <h1
            className="heading-hero font-display text-brand-ivory mt-6"
            style={{ textShadow: '0 2px 24px rgba(0,0,0,0.5)' }}
          >
            Where Every Celebration Turns{' '}
            <em className="italic text-brand-gold">Timeless</em>.
          </h1>
        </Item>

        {/* 6. Eyebrow stat line */}
        <Item {...itemProps}>
          <p className="eyebrow text-brand-ivory/85 mt-6">
            KANPUR · THREE LAWNS · TWO GRAND HALLS · 1,300+ CELEBRATIONS
          </p>
        </Item>

        {/* 7. Dual CTA buttons */}
        <Item {...itemProps}>
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <Button variant="gold" onClick={openWhatsAppGeneric}>
              Plan Your Event
            </Button>
            <Button variant="ghost" onClick={scrollToSpaces}>
              Explore The Venue
            </Button>
          </div>
        </Item>

        {/* 8. Availability widget */}
        <Item {...itemProps} className="w-full mt-10">
          <AvailabilityWidget />
        </Item>
      </Container>
    </section>
  );
}
