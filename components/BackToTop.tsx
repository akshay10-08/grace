"use client";

// ─────────────────────────────────────────────────────────────
// BackToTop — Scroll-to-top floating button
// ─────────────────────────────────────────────────────────────

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { EASE_LUXURY } from "@/lib/motion";

export function BackToTop() {
  const [show, setShow] = useState(false);

  /* ── Show after 2 viewport heights of scroll ── */
  useEffect(() => {
    const handleScroll = () => {
      setShow(window.scrollY > window.innerHeight * 2);
    };
    handleScroll(); // init
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.25, ease: EASE_LUXURY }}
          onClick={scrollToTop}
          className="
            fixed z-[41]
            w-12 h-12
            rounded-full
            bg-brand-gold text-brand-black
            flex items-center justify-center
            shadow-lg shadow-brand-gold/20
            hover:bg-brand-gold-bright hover:scale-105
            transition-all duration-200
            focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-brand-black
            right-6 bottom-[5.5rem] lg:bottom-[17rem]
          "
          aria-label="Back to top"
        >
          {/* Arrow-up SVG */}
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="18 15 12 9 6 15" />
          </svg>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
