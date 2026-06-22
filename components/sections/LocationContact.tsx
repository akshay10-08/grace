"use client";

import React from "react";
import { LOCATION, HOURS, CONTACT } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function LocationContact() {
  return (
    <section id="contact" className="bg-brand-ivory py-16 md:py-20">
      <div className="max-w-[1024px] mx-auto px-6">
        <RevealOnScroll>
          <SectionHeading
            eyebrow="Visit Us"
            title="Find Your Way to *Grace*"
            dark={false}
          />
        </RevealOnScroll>

        <div className="grid lg:grid-cols-2 gap-12 mt-16">
          {/* Location Info */}
          <RevealOnScroll>
            <div className="space-y-6">
              {/* Address */}
              <div>
                <h3 className="font-display text-xl text-brand-text-dark mb-2">
                  Address
                </h3>
                <p className="text-brand-muted leading-relaxed">
                  {LOCATION.address}
                </p>
                <p className="text-brand-gold text-sm mt-1">
                  {LOCATION.landmark}
                </p>
              </div>

              {/* Hours */}
              <div>
                <h3 className="font-display text-xl text-brand-text-dark mb-2">
                  Hours
                </h3>
                <p className="text-brand-muted">
                  {HOURS.officeNote}: {HOURS.office}
                </p>
                <p className="text-brand-muted text-sm italic mt-1">
                  {HOURS.events}
                </p>
              </div>

              {/* Contact */}
              <div>
                <h3 className="font-display text-xl text-brand-text-dark mb-2">
                  Contact
                </h3>
                <div className="space-y-2">
                  <a
                    href={`tel:${CONTACT.phonePrimary}`}
                    className="flex items-center gap-2 text-brand-muted hover:text-brand-gold transition-colors"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                    </svg>
                    {CONTACT.phonePrimaryDisplay}
                  </a>
                  <a
                    href={`tel:${CONTACT.phoneSecondary}`}
                    className="flex items-center gap-2 text-brand-muted hover:text-brand-gold transition-colors"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                    </svg>
                    {CONTACT.phoneSecondaryDisplay}
                  </a>
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="flex items-center gap-2 text-brand-muted hover:text-brand-gold transition-colors"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="M22 7l-10 7L2 7" />
                    </svg>
                    {CONTACT.email}
                  </a>
                </div>
              </div>

              {/* Directions */}
              <div className="flex flex-wrap gap-3 pt-2">
                <Button
                  variant="ghost"
                  href={LOCATION.googleMapsUrl}
                  className="border-brand-text-dark/30 text-brand-text-dark hover:bg-brand-text-dark hover:text-brand-ivory"
                >
                  Get Directions
                </Button>
              </div>

              {/* Distance Widget */}
              <div className="flex flex-wrap gap-2 pt-2">
                {LOCATION.distances.map((d) => (
                  <span
                    key={d.label}
                    className="inline-flex items-center gap-1.5 rounded-full border border-brand-gold/20 px-4 py-1.5 text-xs text-brand-muted"
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#C8A24A" strokeWidth="1.5">
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0116 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    {d.label}: {d.distance}
                  </span>
                ))}
              </div>
            </div>
          </RevealOnScroll>

          {/* Map */}
          <RevealOnScroll>
            <div className="rounded-xl overflow-hidden border border-brand-gold/10 aspect-[4/3]">
              <iframe
                src={LOCATION.googleMapsEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Thee Grace Garden location on Google Maps"
                allowFullScreen
              />
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
