"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LOCATION } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { fadeIn } from "@/lib/motion";

const TESTIMONIALS = [
  {
    quote:
      "An absolutely grand experience. The lawns were beautifully maintained and the staff went above and beyond.",
    name: "[Guest Name 1]",
    event: "Wedding, 2024",
  },
  {
    quote:
      "We hosted our daughter's wedding here and everything was perfect. The two-hall setup was a lifesaver for our joint family function.",
    name: "[Guest Name 2]",
    event: "Wedding Reception, 2024",
  },
  {
    quote:
      "Professional, spacious, and truly regal. Would recommend to anyone looking for a premium venue in Kanpur.",
    name: "[Guest Name 3]",
    event: "Corporate Event, 2023",
  },
];

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  }, []);

  // Auto-advance
  useEffect(() => {
    const timer = setInterval(goNext, 5000);
    return () => clearInterval(timer);
  }, [goNext]);

  return (
    <div className="bg-brand-cream py-12 md:py-16 border-y border-brand-gold/20">
      <div className="max-w-[800px] mx-auto px-6">
        <RevealOnScroll>
          <SectionHeading
            eyebrow="Testimonials"
            title="Trusted by *Thousands*"
            dark={false}
          />
        </RevealOnScroll>

        {/* Carousel */}
        <div className="mt-12 min-h-[200px] flex flex-col items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              variants={fadeIn}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="text-center"
            >
              <blockquote className="font-display text-xl md:text-2xl text-brand-text-dark italic leading-relaxed mb-6">
                &ldquo;{TESTIMONIALS[activeIndex].quote}&rdquo;
              </blockquote>
              <p className="text-brand-muted text-sm">
                — {TESTIMONIALS[activeIndex].name},{" "}
                {TESTIMONIALS[activeIndex].event}
              </p>
              <p className="text-brand-muted/70 text-xs mt-2">
                [Placeholder — awaiting real testimonials]
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                i === activeIndex
                  ? "bg-brand-gold w-6"
                  : "bg-brand-muted/30 hover:bg-brand-muted/60"
              }`}
              aria-label={`View testimonial ${i + 1}`}
              type="button"
            />
          ))}
        </div>

        {/* Google Reviews Badge */}
        <RevealOnScroll>
          <div className="text-center mt-10">
            <a
              href={LOCATION.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 glass-widget rounded-xl px-6 py-3 hover:border-brand-gold/50 transition-colors"
            >
              <span className="text-brand-gold text-lg font-display font-semibold">
                4.4★
              </span>
              <span className="text-brand-sand text-sm">
                on Google · 1,300+ ratings ·{" "}
                <span className="text-brand-gold underline">Read Reviews</span>
              </span>
            </a>
          </div>
        </RevealOnScroll>
      </div>
    </div>
  );
}
