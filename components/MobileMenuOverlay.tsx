"use client";

// ─────────────────────────────────────────────────────────────
// MobileMenuOverlay — Full-screen nav for mobile
// ─────────────────────────────────────────────────────────────

import { useCallback, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_ITEMS, BRAND, CONTACT } from "@/lib/constants";
import { openWhatsAppGeneric } from "@/lib/whatsapp";
import { EASE_LUXURY } from "@/lib/motion";

/* ── Props ── */
interface MobileMenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

/* ── Animation variants ── */
const overlayVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.35, ease: EASE_LUXURY },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.25, ease: EASE_LUXURY },
  },
};

const contentVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: EASE_LUXURY, delay: 0.1 },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: { duration: 0.2 },
  },
};

const linkVariants = {
  hidden: { opacity: 0, x: -16 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.35,
      ease: EASE_LUXURY,
      delay: 0.15 + i * 0.06,
    },
  }),
};

export function MobileMenuOverlay({ isOpen, onClose }: MobileMenuOverlayProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  /* ── ESC to close ── */
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  /* ── Focus trap ── */
  useEffect(() => {
    if (!isOpen || !overlayRef.current) return;

    // Focus the close button when opening
    requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const overlay = overlayRef.current;
    const focusable = overlay.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    const trapFocus = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };

    document.addEventListener("keydown", trapFocus);
    return () => document.removeEventListener("keydown", trapFocus);
  }, [isOpen]);

  /* ── Lock body scroll ── */
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  /* ── Smooth scroll + close ── */
  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      onClose();
      // Small delay to let the overlay animate out before scrolling
      setTimeout(() => {
        const el = document.getElementById(href.replace("#", ""));
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 300);
    },
    [onClose]
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={overlayRef}
          variants={overlayVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="
            fixed inset-0 z-[60]
            bg-brand-black/[0.98]
            flex flex-col
          "
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          {/* ── Close button ── */}
          <div className="flex justify-end p-5">
            <button
              ref={closeButtonRef}
              onClick={onClose}
              className="
                w-12 h-12 rounded-full
                flex items-center justify-center
                text-brand-gold hover:text-brand-gold-bright
                transition-colors duration-200
                focus-visible:ring-2 focus-visible:ring-brand-gold
              "
              aria-label="Close menu"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <line x1="4" y1="4" x2="20" y2="20" />
                <line x1="20" y1="4" x2="4" y2="20" />
              </svg>
            </button>
          </div>

          {/* ── Nav links ── */}
          <motion.nav
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="flex-1 flex flex-col items-center justify-center gap-7 px-6"
            aria-label="Mobile navigation"
          >
            {NAV_ITEMS.map(({ label, href }, i) => (
              <motion.a
                key={href}
                href={href}
                onClick={(e) => handleNavClick(e, href)}
                custom={i}
                variants={linkVariants}
                initial="hidden"
                animate="visible"
                className="
                  font-display italic text-2xl sm:text-3xl
                  text-brand-gold hover:text-brand-gold-bright
                  transition-colors duration-200
                  tracking-wide
                "
              >
                {label}
              </motion.a>
            ))}
          </motion.nav>

          {/* ── Bottom pinned CTAs ── */}
          <motion.div
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="
              px-6 pb-8 pt-4
              flex flex-col sm:flex-row items-center justify-center gap-3
              border-t border-brand-gold/10
            "
          >
            {/* Brand tagline */}
            <p className="text-brand-sand/60 text-xs tracking-widest uppercase font-body mb-3 sm:mb-0 sm:mr-auto">
              {BRAND.tagline}
            </p>

            <div className="flex items-center gap-3">
              {/* WhatsApp */}
              <button
                onClick={() => {
                  openWhatsAppGeneric();
                  onClose();
                }}
                className="
                  flex items-center gap-2
                  rounded-full
                  bg-[#25D366] text-white
                  px-5 py-2.5
                  text-sm font-body font-medium
                  hover:bg-[#1fba59]
                  transition-colors duration-200
                "
                aria-label="Chat on WhatsApp"
              >
                {/* WhatsApp icon */}
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp
              </button>

              {/* Call */}
              <a
                href={`tel:${CONTACT.phonePrimary}`}
                className="
                  flex items-center gap-2
                  rounded-full
                  border border-brand-gold/30
                  text-brand-gold
                  px-5 py-2.5
                  text-sm font-body font-medium
                  hover:bg-brand-gold/10
                  transition-colors duration-200
                "
                aria-label={`Call ${CONTACT.phonePrimaryDisplay}`}
              >
                {/* Phone icon */}
                <svg
                  width="16"
                  height="16"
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
                Call
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
