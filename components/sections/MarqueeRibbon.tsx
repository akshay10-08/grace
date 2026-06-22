"use client";

import React from "react";
import { Placeholder } from "@/components/ui/Placeholder";
import { useReducedMotion } from "@/lib/motion";

const THUMBS = Array.from({ length: 8 }, (_, i) => `Gallery Thumb ${i + 1}`);

export function MarqueeRibbon() {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return (
      <div className="py-6 bg-brand-cream border-y border-brand-gold/20">
        <div className="flex flex-wrap justify-center gap-4 px-6 max-w-[1240px] mx-auto">
          {THUMBS.slice(0, 4).map((label, i) => (
            <div key={label} className="w-[200px] rounded-lg overflow-hidden">
              <Placeholder label={label} src={`/photos/${(i % 10) + 1}.png`} ratio="4/3" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      className="py-4 bg-brand-cream border-y border-brand-gold/20 overflow-hidden group"
      aria-label="Photo gallery marquee"
    >
      <div
        className="flex animate-marquee group-hover:[animation-play-state:paused]"
        style={{ width: "max-content" }}
      >
        {/* Duplicate strip for seamless loop */}
        {[...THUMBS, ...THUMBS].map((label, i) => (
          <div
            key={`${label}-${i}`}
            className="flex-shrink-0 w-[280px] h-[200px] mx-2 rounded-lg overflow-hidden"
          >
            <Placeholder label={label} src={`/photos/${(i % 10) + 1}.png`} ratio="4/3" className="h-full" />
          </div>
        ))}
      </div>
    </div>
  );
}
