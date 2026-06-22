"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FAQ_TABS } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function FaqAccordion() {
  const [activeTab, setActiveTab] = useState("spaces");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const currentTab = FAQ_TABS.find((t) => t.id === activeTab) || FAQ_TABS[0];

  const toggleQuestion = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  // Reset open question when tab changes
  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    setOpenIndex(null);
  };

  // FAQPage JSON-LD
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_TABS.flatMap((tab) =>
      tab.questions.map((q) => ({
        "@type": "Question",
        name: q.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: q.a,
        },
      }))
    ),
  };

  return (
    <section id="faq" className="bg-brand-ivory py-16 md:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="max-w-[1024px] mx-auto px-6">
        <RevealOnScroll>
          <SectionHeading
            eyebrow="Frequently Asked Questions"
            title="Everything You Need to *Know*"
            dark={false}
          />
        </RevealOnScroll>

        {/* Tab Bar */}
        <RevealOnScroll>
          <div className="flex justify-center mt-10 mb-10">
            <div className="flex gap-1 overflow-x-auto pb-2 max-w-full">
              {FAQ_TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className={`whitespace-nowrap px-4 py-2 text-sm font-body tracking-wide transition-all duration-300 rounded-full ${
                    activeTab === tab.id
                      ? "bg-brand-gold/15 text-brand-gold border border-brand-gold/40 font-semibold"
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

        {/* Accordion */}
        <div className="max-w-[800px] mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {currentTab.questions.map((item, i) => (
                <div
                  key={i}
                  className="border-b border-brand-gold/10 last:border-b-0"
                >
                  <button
                    onClick={() => toggleQuestion(i)}
                    className="w-full text-left flex justify-between items-center py-5 group"
                    type="button"
                    aria-expanded={openIndex === i}
                  >
                    <span className="text-brand-text-dark font-medium pr-4 group-hover:text-brand-gold transition-colors">
                      {item.q}
                    </span>
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className={`flex-shrink-0 text-brand-gold transition-transform duration-300 ${
                        openIndex === i ? "rotate-180" : ""
                      }`}
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>

                  <AnimatePresence>
                    {openIndex === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="text-brand-muted text-sm leading-relaxed pb-5">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
