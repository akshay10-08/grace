"use client";

import React from "react";
import { openWhatsAppGeneric } from "@/lib/whatsapp";
import { CONTACT } from "@/lib/constants";
import { Placeholder } from "@/components/ui/Placeholder";
import { Button } from "@/components/ui/Button";
import { OrnamentDivider } from "@/components/ui/OrnamentDivider";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function FinalCTA() {
  return (
    <div className="relative min-h-[400px] flex items-center justify-center bg-brand-black overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <Placeholder
          label="Lit Mandap / Lawn at Night — CTA band"
          src="/photos/6.png"
          ratio="16/9"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-[600px] mx-auto px-6 py-20">
        <RevealOnScroll>
          <OrnamentDivider className="mb-8" />
          <h2 className="font-display text-2xl md:text-4xl text-brand-ivory italic leading-snug mb-8">
            Let&apos;s fulfill the celebration you&apos;ve always dreamed of.
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="gold" onClick={openWhatsAppGeneric}>
              Enquire on WhatsApp
            </Button>
            <Button variant="ghost" href={`tel:${CONTACT.phonePrimary}`}>
              Call Now
            </Button>
          </div>
        </RevealOnScroll>
      </div>
    </div>
  );
}
