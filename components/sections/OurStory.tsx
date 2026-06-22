'use client';

import { SectionHeading } from '@/components/ui/SectionHeading';
import { Placeholder } from '@/components/ui/Placeholder';
import { OrnamentDivider } from '@/components/ui/OrnamentDivider';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';

// ─────────────────────────────────────────────────────────────
// Our Story — brand origin section on ivory background
// ─────────────────────────────────────────────────────────────

export function OurStory() {
  return (
    <section
      id="story"
      className="bg-brand-ivory py-16 md:py-20"
      aria-label="Our Story"
    >
      <div className="max-w-[1024px] mx-auto px-6">
        <RevealOnScroll stagger>
          <div className="lg:grid lg:grid-cols-12 gap-12 items-center">
            {/* ── Left column: image ── */}
            <div className="lg:col-span-5 mb-10 lg:mb-0">
              <div className="rounded-xl overflow-hidden">
                <Placeholder
                  label="Venue Aerial / Lit Lawn Image"
                  src="/photos/9.png"
                  ratio="4/3"
                  className="rounded-xl"
                />
              </div>
            </div>

            {/* ── Right column: copy ── */}
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Our Story"
                title="An Address That Kanpur *Trusts*"
                dark={false}
                className="!text-left"
              />

              <div className="mt-8 space-y-5">
                <p className="text-brand-text-dark/80 font-body leading-relaxed text-lg">
                  For over a decade, Kanpur has trusted Thee Grace Garden with its
                  biggest days — three grand lawns, two regal halls, and a thousand
                  celebrations that became memories.
                </p>
                <p className="text-brand-text-dark/80 font-body leading-relaxed text-lg">
                  Located in the heart of the city, opposite Indian Bank in Koyla
                  Nagar, we are your one-stop celebration address — from intimate
                  gatherings of fifty to monumental weddings of many hundreds.
                </p>
              </div>

              <OrnamentDivider className="mt-8 !mx-0 !justify-start" />
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
