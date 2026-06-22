"use client";

// ─────────────────────────────────────────────────────────────
// StickyMobileCTABar — Mobile-only bottom action bar
// ─────────────────────────────────────────────────────────────

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CONTACT } from "@/lib/constants";
import { openWhatsAppGeneric } from "@/lib/whatsapp";
import { EASE_LUXURY } from "@/lib/motion";

export function StickyMobileCTABar() {
  const [visible, setVisible] = useState(true);

  /* ── Hide when footer is in viewport ── */
  useEffect(() => {
    const footer = document.getElementById("site-footer");
    if (!footer) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(!entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.25, ease: EASE_LUXURY }}
          className="
            lg:hidden
            fixed bottom-0 left-0 right-0 z-40
            h-14
            bg-brand-black border-t border-brand-gold/20
            flex items-stretch
          "
          role="group"
          aria-label="Quick actions"
        >
          {/* Call */}
          <a
            href={`tel:${CONTACT.phonePrimary}`}
            className="
              flex-1 flex flex-col items-center justify-center gap-0.5
              text-brand-ivory hover:text-brand-gold
              transition-colors duration-200
              active:bg-brand-gold/10
            "
            aria-label={`Call ${CONTACT.phonePrimaryDisplay}`}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
            </svg>
            <span className="text-[10px] uppercase tracking-wider font-body">
              Call
            </span>
          </a>

          {/* Divider */}
          <div
            className="w-px bg-brand-gold/10 my-2"
            aria-hidden="true"
          />

          {/* WhatsApp */}
          <button
            onClick={openWhatsAppGeneric}
            className="
              flex-1 flex flex-col items-center justify-center gap-0.5
              text-[#25D366] hover:text-[#1fba59]
              transition-colors duration-200
              active:bg-brand-gold/10
            "
            aria-label="Chat on WhatsApp"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            <span className="text-[10px] uppercase tracking-wider font-body">
              WhatsApp
            </span>
          </button>

          {/* Divider */}
          <div
            className="w-px bg-brand-gold/10 my-2"
            aria-hidden="true"
          />

          {/* Enquire */}
          <button
            onClick={openWhatsAppGeneric}
            className="
              flex-1 flex flex-col items-center justify-center gap-0.5
              text-brand-gold hover:text-brand-gold-bright
              transition-colors duration-200
              active:bg-brand-gold/10
            "
            aria-label="Send an enquiry on WhatsApp"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
            </svg>
            <span className="text-[10px] uppercase tracking-wider font-body">
              Enquire
            </span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
