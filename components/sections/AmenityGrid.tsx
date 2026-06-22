"use client";

import React from "react";
import { AMENITIES } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

/* ── Simple line-style SVG icons ────────────────────────── */
const ICONS: Record<string, React.ReactNode> = {
  lawn: (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#C8A24A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 8c0 0-6 4-6 12h12c0-8-6-12-6-12z" />
      <line x1="20" y1="20" x2="20" y2="34" />
      <path d="M14 28c3-2 6-2 6 0" />
      <path d="M26 28c-3-2-6-2-6 0" />
      <line x1="8" y1="34" x2="32" y2="34" />
    </svg>
  ),
  hall: (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#C8A24A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 34V16l14-10 14 10v18" />
      <path d="M16 34v-10h8v10" />
      <line x1="4" y1="34" x2="36" y2="34" />
      <path d="M20 6l-2-2h4l-2 2z" fill="#C8A24A" />
    </svg>
  ),
  room: (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#C8A24A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="6" y="18" width="28" height="12" rx="2" />
      <path d="M10 18v-4a2 2 0 012-2h16a2 2 0 012 2v4" />
      <line x1="6" y1="30" x2="6" y2="34" />
      <line x1="34" y1="30" x2="34" y2="34" />
      <path d="M14 18v-2a2 2 0 012-2h8a2 2 0 012 2v2" />
    </svg>
  ),
  catering: (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#C8A24A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 8v6c0 2 2 4 6 4s6-2 6-4V8" />
      <line x1="20" y1="18" x2="20" y2="34" />
      <line x1="14" y1="34" x2="26" y2="34" />
      <line x1="8" y1="8" x2="8" y2="20" />
      <line x1="6" y1="8" x2="10" y2="8" />
      <line x1="8" y1="20" x2="8" y2="34" />
    </svg>
  ),
  decor: (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#C8A24A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6l2 6h6l-5 4 2 6-5-4-5 4 2-6-5-4h6z" />
      <circle cx="10" cy="30" r="3" />
      <circle cx="30" cy="30" r="3" />
      <circle cx="20" cy="34" r="2" />
    </svg>
  ),
  dj: (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#C8A24A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="20" cy="22" r="10" />
      <circle cx="20" cy="22" r="3" />
      <path d="M20 6v6" />
      <path d="M26 8l-3 5" />
      <path d="M14 8l3 5" />
    </svg>
  ),
  parking: (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#C8A24A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="6" y="14" width="28" height="16" rx="3" />
      <circle cx="12" cy="30" r="3" />
      <circle cx="28" cy="30" r="3" />
      <path d="M10 14l2-6h16l2 6" />
      <line x1="12" y1="20" x2="18" y2="20" />
    </svg>
  ),
  power: (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#C8A24A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 6l-8 16h12l-8 16" />
    </svg>
  ),
  "indoor-outdoor": (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#C8A24A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="30" cy="10" r="4" />
      <path d="M6 34V18l10-6 10 6v16" />
      <path d="M12 34v-8h8v8" />
      <path d="M30 16v4" />
      <path d="M28 18h4" />
    </svg>
  ),
  location: (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#C8A24A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6c-5.5 0-10 4.5-10 10 0 8 10 18 10 18s10-10 10-18c0-5.5-4.5-10-10-10z" />
      <circle cx="20" cy="16" r="4" />
    </svg>
  ),
  payment: (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#C8A24A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="10" width="32" height="20" rx="3" />
      <line x1="4" y1="18" x2="36" y2="18" />
      <line x1="10" y1="24" x2="18" y2="24" />
      <line x1="10" y1="27" x2="14" y2="27" />
    </svg>
  ),
};

export function AmenityGrid() {
  return (
    <section id="amenities" className="bg-brand-ivory py-10 md:py-12">
      <div className="max-w-[1024px] mx-auto px-6">
        <RevealOnScroll>
          <SectionHeading
            eyebrow="Amenities & Facilities"
            title="Everything Under One *Roof*"
            dark={false}
          />
        </RevealOnScroll>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-4 mt-8 max-w-[800px] mx-auto">
          {AMENITIES.map((amenity, i) => (
            <RevealOnScroll key={amenity.label} delay={i * 0.05}>
              <div className="text-center p-3 rounded-xl hover:bg-brand-gold/5 transition-colors duration-300">
                <div className="flex justify-center mb-1.5">
                  {ICONS[amenity.icon] || ICONS.decor}
                </div>
                <p className="text-xs text-brand-text-dark font-medium">
                  {amenity.label}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
