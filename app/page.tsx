"use client";

import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { ScrollSpyProvider } from "@/components/providers/ScrollSpyProvider";
import { GlassHeader } from "@/components/GlassHeader";
import { Hero } from "@/components/sections/Hero";
import { TrustRibbon } from "@/components/sections/TrustRibbon";
import { OurStory } from "@/components/sections/OurStory";
import { SpacesShowcase } from "@/components/sections/SpacesShowcase";
import { WeddingTabs } from "@/components/sections/WeddingTabs";
import { MarqueeRibbon } from "@/components/sections/MarqueeRibbon";
import { AmenityGrid } from "@/components/sections/AmenityGrid";
import { DiningTeaser } from "@/components/sections/DiningTeaser";
import { RoomsTeaser } from "@/components/sections/RoomsTeaser";
import { Testimonials } from "@/components/sections/Testimonials";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { LocationContact } from "@/components/sections/LocationContact";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Footer } from "@/components/Footer";
import { MultiChannelFloat } from "@/components/MultiChannelFloat";
import { StickyMobileCTABar } from "@/components/StickyMobileCTABar";
import { BackToTop } from "@/components/BackToTop";

export default function Home() {
  return (
    <SmoothScrollProvider>
      <ScrollSpyProvider>
        {/* ── Fixed Shell ── */}
        <GlassHeader />
        <MultiChannelFloat />
        <StickyMobileCTABar />
        <BackToTop />

        {/* ── Single-Page Sections ── */}
        <main>
          {/* 1. Hero (black/regal) */}
          <Hero />

          {/* 2. Trust Ribbon (dark band) */}
          <TrustRibbon />

          {/* 3. Our Story (ivory) */}
          <OurStory />

          {/* 4. Spaces Showcase (black) */}
          <SpacesShowcase />

          {/* 5. Weddings & Celebrations (charcoal) */}
          <WeddingTabs />

          {/* 6. Moving Image Palette (marquee) */}
          <MarqueeRibbon />

          {/* 7. Amenities (ivory) */}
          <AmenityGrid />

          {/* 8. Dining Teaser (black) */}
          <DiningTeaser />

          {/* 9. Rooms Teaser (ivory) */}
          <RoomsTeaser />

          {/* 11. Testimonials (charcoal) */}
          <Testimonials />

          {/* 12. FAQ (ivory) */}
          <FaqAccordion />

          {/* 13. Location & Contact (ivory) */}
          <LocationContact />

          {/* 14. Final CTA (black full-bleed) */}
          <FinalCTA />
        </main>

        {/* 15. Footer (black) */}
        <Footer />
      </ScrollSpyProvider>
    </SmoothScrollProvider>
  );
}
