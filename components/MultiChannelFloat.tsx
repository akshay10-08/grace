"use client";

// ─────────────────────────────────────────────────────────────
// MultiChannelFloat — Desktop floating contact buttons
// ─────────────────────────────────────────────────────────────

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CONTACT } from "@/lib/constants";
import { openWhatsAppGeneric } from "@/lib/whatsapp";
import { EASE_LUXURY } from "@/lib/motion";

/* ── Button data ── */
const FLOAT_BUTTONS = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    ariaLabel: "Chat on WhatsApp",
    color: "hover:ring-[#25D366]/50",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="text-[#25D366]"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
    action: "whatsapp" as const,
  },
  {
    id: "call",
    label: "Call Us",
    ariaLabel: `Call ${CONTACT.phonePrimaryDisplay}`,
    color: "hover:ring-brand-gold/50",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="text-brand-gold"
      >
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
      </svg>
    ),
    action: "call" as const,
  },
  {
    id: "enquire",
    label: "Enquire",
    ariaLabel: "Send an enquiry",
    color: "hover:ring-brand-gold/50",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="text-brand-gold"
      >
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
      </svg>
    ),
    action: "enquire" as const,
  },
];

export function MultiChannelFloat() {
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

  const handleAction = (action: "whatsapp" | "call" | "enquire") => {
    switch (action) {
      case "whatsapp":
      case "enquire":
        openWhatsAppGeneric();
        break;
      case "call":
        window.location.href = `tel:${CONTACT.phonePrimary}`;
        break;
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          transition={{ duration: 0.3, ease: EASE_LUXURY }}
          className="
            hidden lg:flex
            fixed bottom-6 right-6 z-40
            flex-col gap-3 p-1
          "
          aria-label="Quick contact options"
          role="group"
        >
          {FLOAT_BUTTONS.map(({ id, label, ariaLabel, color, icon, action }) => (
            <div key={id} className="relative group">
              {/* Tooltip label */}
              <span
                className="
                  absolute right-full mr-3 top-1/2 -translate-y-1/2
                  bg-brand-black/90 text-brand-ivory text-xs
                  px-3 py-1.5 rounded-md
                  whitespace-nowrap
                  opacity-0 group-hover:opacity-100
                  translate-x-2 group-hover:translate-x-0
                  transition-all duration-200
                  pointer-events-none
                  border border-brand-gold/10
                "
                aria-hidden="true"
              >
                {label}
              </span>

              {action === "call" ? (
                <a
                  href={`tel:${CONTACT.phonePrimary}`}
                  className={`
                    w-14 h-14 rounded-full
                    glass-dark
                    border border-brand-gold/30
                    flex items-center justify-center
                    transition-all duration-200
                    hover:scale-110
                    ring-0 hover:ring-2 ${color}
                    focus-visible:ring-2 focus-visible:ring-brand-gold
                  `}
                  aria-label={ariaLabel}
                >
                  {icon}
                </a>
              ) : (
                <button
                  onClick={() => handleAction(action)}
                  className={`
                    w-14 h-14 rounded-full
                    glass-dark
                    border border-brand-gold/30
                    flex items-center justify-center
                    transition-all duration-200
                    hover:scale-110
                    ring-0 hover:ring-2 ${color}
                    focus-visible:ring-2 focus-visible:ring-brand-gold
                  `}
                  aria-label={ariaLabel}
                >
                  {icon}
                </button>
              )}
            </div>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
