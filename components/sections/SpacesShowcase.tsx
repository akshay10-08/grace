"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SPACES } from "@/lib/constants";
import { openWhatsApp, buildSpaceEnquiryMessage } from "@/lib/whatsapp";
import { Placeholder } from "@/components/ui/Placeholder";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { modalVariants, backdropVariants } from "@/lib/motion";
import type { Space } from "@/lib/constants";

/* ── Space Card ─────────────────────────────────────────── */
function SpaceCard({
  space,
  onSelect,
}: {
  space: Space;
  onSelect: (s: Space) => void;
}) {
  return (
    <button
      onClick={() => onSelect(space)}
      className="group text-left w-full rounded-xl overflow-hidden bg-white border border-brand-gold/10 hover:border-brand-gold/30 transition-all duration-500"
      type="button"
    >
      <div className="overflow-hidden aspect-[4/3]">
        <div className="transition-transform duration-700 group-hover:scale-105 h-full">
          <Placeholder label={space.placeholder} src={space.imageSrc as string} ratio="4/3" className="h-full" />
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="font-display text-xl text-brand-text-dark">
            {space.evocativeName}
          </h3>
          <span className="shrink-0 rounded-full bg-brand-gold/10 text-brand-gold text-xs px-3 py-1 font-body">
            {space.capacity}
          </span>
        </div>
        <p className="text-brand-muted text-sm mb-3">{space.vibe}</p>
        <span className="text-brand-gold text-sm gold-underline-wipe inline-block">
          View Space →
        </span>
      </div>
    </button>
  );
}

/* ── Space Modal ────────────────────────────────────────── */
function SpaceModal({
  space,
  onClose,
}: {
  space: Space;
  onClose: () => void;
}) {
  React.useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEsc);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      variants={backdropVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <div
        className="absolute inset-0 bg-black/80"
        onClick={onClose}
        aria-hidden="true"
      />
      <motion.div
        className="relative w-full max-w-3xl bg-brand-ivory rounded-2xl overflow-y-auto max-h-[90vh] border border-brand-gold/20"
        variants={modalVariants}
        role="dialog"
        aria-modal="true"
        aria-label={space.evocativeName}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 text-brand-text-dark hover:text-brand-gold transition-colors bg-brand-black/5 rounded-full p-2"
          aria-label="Close"
          type="button"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        <Placeholder label={space.placeholder} src={space.imageSrc as string} ratio="16/9" />

        <div className="p-8">
          <div className="flex items-start justify-between gap-4 mb-4">
            <h3 className="font-display text-3xl text-brand-text-dark">
              {space.evocativeName}
            </h3>
            <span className="shrink-0 rounded-full bg-brand-gold/10 text-brand-gold text-sm px-4 py-1.5 font-body">
              {space.capacityRange}
            </span>
          </div>

          <p className="text-brand-muted leading-relaxed mb-8">
            {space.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-8">
            {space.features.map((f) => (
              <span
                key={f}
                className="flex items-center gap-1.5 text-sm text-brand-gold"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                {f}
              </span>
            ))}
          </div>

          <Button
            variant="gold"
            onClick={() =>
              openWhatsApp(buildSpaceEnquiryMessage(space.evocativeName))
            }
          >
            Enquire About This Space
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ── Spaces Showcase Section ────────────────────────────── */
export function SpacesShowcase() {
  const [selectedSpace, setSelectedSpace] = useState<Space | null>(null);

  return (
    <section id="spaces" className="bg-brand-cream py-16 md:py-20">
      <div className="max-w-[1024px] mx-auto px-6">
        <RevealOnScroll>
          <SectionHeading
            eyebrow="The Venue"
            title="Two Spaces, One *Grand* Address"
            subtitle="A magnificent open-air wedding lawn and a fully air-conditioned regal banquet hall."
            dark={false}
          />
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16 max-w-4xl mx-auto">
          {SPACES.map((space, i) => (
            <RevealOnScroll key={space.id} delay={i * 0.08}>
              <SpaceCard space={space} onSelect={setSelectedSpace} />
            </RevealOnScroll>
          ))}
        </div>


      </div>

      <AnimatePresence>
        {selectedSpace && (
          <SpaceModal
            space={selectedSpace}
            onClose={() => setSelectedSpace(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
