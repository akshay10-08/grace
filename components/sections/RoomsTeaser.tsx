"use client";

import React from "react";
import { openWhatsApp } from "@/lib/whatsapp";
import { BRAND } from "@/lib/constants";
import { Placeholder } from "@/components/ui/Placeholder";
import { Button } from "@/components/ui/Button";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function RoomsTeaser() {
  return (
    <div className="bg-brand-ivory py-12 md:py-16">
      <div className="max-w-[1024px] mx-auto px-6">
        <RevealOnScroll>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <p className="text-brand-gold text-xs tracking-[0.2em] uppercase mb-3 font-wordmark">
                Guest Rooms
              </p>
              <h3 className="font-display text-3xl md:text-4xl text-brand-text-dark mb-5">
                Stay Where the{" "}
                <em className="text-brand-gold italic">Celebration</em> Lives
              </h3>
              <p className="text-brand-muted leading-relaxed text-lg mb-8">
                Comfortable air-conditioned rooms so your outstation guests stay
                the celebration — no commutes, no logistics, just more time
                together.
              </p>
              <Button
                variant="ghost"
                onClick={() =>
                  openWhatsApp(
                    `Hi ${BRAND.name},\n\nI'd like to enquire about guest room availability for my upcoming event.\n\nPlease share room options and pricing.\n\nThank you!`
                  )
                }
                className="border-brand-text-dark/30 text-brand-text-dark hover:bg-brand-text-dark hover:text-brand-ivory"
              >
                Enquire About Rooms
              </Button>
            </div>
            <div className="order-1 lg:order-2 rounded-xl overflow-hidden">
              <Placeholder label="AC Guest Room Image" src="/photos/6.png" ratio="4/3" />
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </div>
  );
}
