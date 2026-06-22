"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { WEDDING_TABS, OCCASIONS } from "@/lib/constants";
import { openWhatsAppGeneric } from "@/lib/whatsapp";
import { Placeholder } from "@/components/ui/Placeholder";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { fadeIn } from "@/lib/motion";

export function WeddingTabs() {
  const [activeTab, setActiveTab] = useState("hindu");
  const currentTab = WEDDING_TABS.find((t) => t.id === activeTab) || WEDDING_TABS[0];

  return (
    <section id="weddings" className="bg-brand-ivory py-16 md:py-20">
      <div className="max-w-[1024px] mx-auto px-6">
        <RevealOnScroll>
          <SectionHeading
            eyebrow="Celebrations"
            title="Where Dreams Are *Fulfilled*"
            dark={false}
          />
        </RevealOnScroll>

        {/* Tab Bar */}
        <RevealOnScroll>
          <div className="flex justify-center mt-12 mb-12">
            <div className="flex gap-1 overflow-x-auto pb-2 scrollbar-hide max-w-full">
              {WEDDING_TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`whitespace-nowrap px-5 py-2.5 text-sm font-body tracking-wide transition-all duration-300 rounded-full ${
                    activeTab === tab.id
                      ? "bg-brand-gold/15 text-brand-gold border border-brand-gold/40"
                      : "text-brand-muted hover:text-brand-text-dark border border-transparent"
                  }`}
                  type="button"
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </RevealOnScroll>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTab.id}
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            <div className="rounded-xl overflow-hidden">
              <Placeholder label={currentTab.placeholder} src={currentTab.imageSrc as string} ratio="4/3" />
            </div>
            <div>
              <h3 className="font-display text-2xl md:text-3xl text-brand-text-dark mb-4">
                {currentTab.title}
              </h3>
              <p className="text-brand-muted leading-relaxed text-lg">
                {currentTab.description}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Occasion Chips */}
        <RevealOnScroll>
          <div className="mt-16 text-center">
            <p className="text-brand-gold text-xs tracking-[0.2em] uppercase mb-5 font-wordmark">
              We Host Every Occasion
            </p>
            <div className="flex flex-wrap justify-center gap-2 max-w-[800px] mx-auto">
              {OCCASIONS.map((occasion) => (
                <span
                  key={occasion}
                  className="rounded-full border border-brand-gold/30 text-brand-gold text-xs px-4 py-1.5 hover:bg-brand-gold/10 transition-colors"
                >
                  {occasion}
                </span>
              ))}
            </div>
          </div>
        </RevealOnScroll>

        {/* CTA */}
        <RevealOnScroll>
          <div className="text-center mt-12">
            <Button variant="gold" onClick={openWhatsAppGeneric}>
              Plan Your Event
            </Button>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
