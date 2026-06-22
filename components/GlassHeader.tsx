"use client";

// ─────────────────────────────────────────────────────────────
// GlassHeader — Floating glass capsule navbar (self-contained)
// ─────────────────────────────────────────────────────────────

import { useCallback, useEffect, useState } from "react";
import { NAV_ITEMS, BRAND } from "@/lib/constants";
import { openWhatsAppGeneric } from "@/lib/whatsapp";
import { MobileMenuOverlay } from "@/components/MobileMenuOverlay";
import Image from "next/image";

const SCROLL_THRESHOLD = 80;

export function GlassHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const [menuOpen, setMenuOpen] = useState(false);

  /* ── Scroll listener for glass state ── */
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > SCROLL_THRESHOLD);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* ── IntersectionObserver for scroll-spy ── */
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("section[id]");
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: 0,
      }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  /* ── Smooth-scroll handler ── */
  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      const el = document.getElementById(href.replace("#", ""));
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    []
  );

  const glassClass = scrolled ? "glass-light" : "glass-dark";
  const linkInactiveClass = scrolled
    ? "text-brand-muted hover:text-brand-gold"
    : "text-brand-sand hover:text-brand-gold";
  const textClass = scrolled ? "text-brand-text-dark" : "text-brand-ivory";

  return (
    <>
      <header
        className={`
          fixed top-4 inset-x-4 z-50
          mx-auto max-w-[1240px]
          rounded-full
          ${glassClass}
          transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]
          ${scrolled ? "px-5 py-2" : "px-6 py-3"}
        `}
        role="banner"
        style={{
          backgroundImage: scrolled
            ? undefined
            : "linear-gradient(180deg, rgba(230,198,103,0.08) 0%, transparent 40%)",
        }}
      >
        <nav
          className="flex items-center justify-between"
          aria-label="Primary navigation"
        >
          {/* ── Left: Crest + Wordmark ── */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "#home")}
            className="flex items-center gap-2.5 shrink-0"
            aria-label={`${BRAND.name} — go to top`}
          >
            <div
              className="relative w-10 h-10 md:w-11 md:h-11 rounded-full overflow-hidden shrink-0"
              aria-hidden="true"
            >
              <Image src="/logo.png" alt="Crest" fill className="object-cover" sizes="44px" />
            </div>
            <span className="font-wordmark font-bold text-sm tracking-[0.12em] uppercase text-liquid-gold hidden sm:inline select-none">
              {BRAND.name}
            </span>
          </a>

          {/* ── Center: Desktop nav links ── */}
          <ul className="hidden lg:flex items-center gap-6 xl:gap-7">
            {NAV_ITEMS.map(({ label, href }) => {
              const sectionId = href.replace("#", "");
              const isActive = activeSection === sectionId;
              return (
                <li key={href}>
                  <a
                    href={href}
                    onClick={(e) => handleNavClick(e, href)}
                    className={`text-xs uppercase tracking-[0.12em] font-body font-medium transition-colors duration-200 gold-underline-wipe ${
                      isActive
                        ? "text-brand-gold active"
                        : linkInactiveClass
                    }`}
                    aria-current={isActive ? "true" : undefined}
                  >
                    {label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* ── Right: CTA + Hamburger ── */}
          <div className="flex items-center gap-3">
            <button
              onClick={openWhatsAppGeneric}
              className="hidden sm:inline-flex rounded-full bg-brand-gold text-brand-black text-xs uppercase tracking-wider font-body font-semibold px-5 py-2 hover:bg-brand-gold-bright transition-colors duration-200"
              aria-label="Enquire now on WhatsApp"
              type="button"
            >
              Enquire Now
            </button>

            <button
              onClick={() => setMenuOpen(true)}
              className={`lg:hidden flex flex-col items-center justify-center w-10 h-10 rounded-full ${textClass} transition-colors duration-200 hover:text-brand-gold`}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              type="button"
            >
              <span className="sr-only">Menu</span>
              <svg
                width="22"
                height="16"
                viewBox="0 0 22 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <line x1="1" y1="1" x2="21" y2="1" />
                <line x1="5" y1="8" x2="21" y2="8" />
                <line x1="1" y1="15" x2="21" y2="15" />
              </svg>
            </button>
          </div>
        </nav>
      </header>

      <MobileMenuOverlay isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
