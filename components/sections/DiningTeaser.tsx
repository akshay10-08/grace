"use client";

import React from "react";
import { openWhatsApp } from "@/lib/whatsapp";
import { BRAND } from "@/lib/constants";
import { Placeholder } from "@/components/ui/Placeholder";
import { Button } from "@/components/ui/Button";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function DiningTeaser() {
  return (
    <div className="bg-brand-ivory py-12 md:py-16">
      <div className="max-w-[1024px] mx-auto px-6">
        <RevealOnScroll>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="rounded-xl overflow-hidden">
              <Placeholder label="Plated Cuisine Image" src="/photos/7.png" ratio="4/3" />
            </div>
            <div>
              <p className="text-brand-gold text-xs tracking-[0.2em] uppercase mb-3 font-wordmark">
                In-House Catering
              </p>
              <h3 className="font-display text-3xl md:text-4xl text-brand-text-dark mb-5">
                Menus Crafted for Your{" "}
                <em className="text-brand-gold italic">Celebration</em>
              </h3>
              <p className="text-brand-muted leading-relaxed text-lg mb-4">
                From pure vegetarian feasts to elaborate multi-cuisine spreads —
                our in-house culinary team crafts menus as unique as your
                celebration. Every dish, every detail, customized to your taste.
              </p>
              <p className="text-sm italic text-brand-muted mb-8">
                No fixed packages. Every menu is bespoke.
              </p>
              <Button
                variant="ghost"
                onClick={() =>
                  openWhatsApp(
                    `Hi ${BRAND.name},\n\nI'd like to discuss custom catering and menu options for my upcoming event.\n\nPlease share details and pricing.\n\nThank you!`
                  )
                }
              >
                Request a Custom Menu & Quote
              </Button>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </div>
  );
}
