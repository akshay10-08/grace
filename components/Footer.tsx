// ─────────────────────────────────────────────────────────────
// Footer — Brand footer with contact, links, and security line
// ─────────────────────────────────────────────────────────────

import {
  BRAND,
  CONTACT,
  LOCATION,
  HOURS,
  NAV_ITEMS,
  SECURITY_LINE,
} from "@/lib/constants";
import Image from "next/image";

/* ── Smooth-scroll link (works without JS via href, enhanced with JS) ── */
function FooterNavLink({ href, label }: { href: string; label: string }) {
  return (
    <li>
      <a
        href={href}
        className="
          text-sm text-brand-sand/80 hover:text-brand-gold
          transition-colors duration-200
          gold-underline-wipe
        "
      >
        {label}
      </a>
    </li>
  );
}

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="site-footer"
      className="bg-brand-black pt-20 pb-10"
      role="contentinfo"
    >
      {/* ── Gold ornament divider ── */}
      <div className="max-w-6xl mx-auto px-6 mb-16">
        <div className="flex items-center gap-4">
          <div className="flex-1 gold-hairline" />
          <span
            className="text-brand-gold text-xl select-none"
            aria-hidden="true"
          >
            ❦
          </span>
          <div className="flex-1 gold-hairline" />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6">
        {/* ── Brand center block ── */}
        <div className="flex flex-col items-center text-center mb-14">
          {/* Gold crest */}
          <div
            className="relative w-12 h-12 rounded-full overflow-hidden mb-4 shrink-0"
            aria-hidden="true"
          >
            <Image src="/logo.png" alt="Crest" fill className="object-cover" sizes="48px" />
          </div>
          <h2 className="font-wordmark text-lg sm:text-xl tracking-[0.12em] uppercase text-liquid-gold mb-2">
            {BRAND.name}
          </h2>
          <p className="font-display italic text-brand-sand/70 text-lg">
            {BRAND.tagline}
          </p>
        </div>

        {/* ── Three-column grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 mb-14">
          {/* Col 1: Quick Links */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-brand-gold font-body font-semibold mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {NAV_ITEMS.map(({ label, href }) => (
                <FooterNavLink key={href} href={href} label={label} />
              ))}
            </ul>
          </div>

          {/* Col 2: Contact */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-brand-gold font-body font-semibold mb-5">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-brand-sand/80">
              <li>
                <a
                  href={`tel:${CONTACT.phonePrimary}`}
                  className="hover:text-brand-gold transition-colors duration-200"
                >
                  {CONTACT.phonePrimaryDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${CONTACT.phoneSecondary}`}
                  className="hover:text-brand-gold transition-colors duration-200"
                >
                  {CONTACT.phoneSecondaryDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="hover:text-brand-gold transition-colors duration-200 break-all"
                >
                  {CONTACT.email}
                </a>
              </li>
              <li className="pt-1 leading-relaxed">
                <a
                  href={LOCATION.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-gold transition-colors duration-200"
                >
                  {LOCATION.address}
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Connect */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-brand-gold font-body font-semibold mb-5">
              Connect
            </h3>
            <ul className="space-y-3 text-sm text-brand-sand/80">
              <li>
                <a
                  href={CONTACT.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-gold transition-colors duration-200 inline-flex items-center gap-2"
                >
                  {/* Instagram icon */}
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
                    <rect x="2" y="2" width="20" height="20" rx="5" />
                    <circle cx="12" cy="12" r="5" />
                    <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
                  </svg>
                  {CONTACT.instagramHandle}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-gold transition-colors duration-200 inline-flex items-center gap-2"
                >
                  {/* YouTube icon */}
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
                    <rect x="2" y="4" width="20" height="16" rx="4" />
                    <polygon
                      points="10,8.5 16,12 10,15.5"
                      fill="currentColor"
                      stroke="none"
                    />
                  </svg>
                  {CONTACT.youtubeLabel}
                </a>
              </li>
              <li className="pt-1">
                <span className="text-brand-sand/50 text-xs uppercase tracking-wider">
                  Office Hours
                </span>
                <br />
                {HOURS.office}
                <br />
                <span className="text-brand-sand/50 text-xs">
                  {HOURS.officeNote} · {HOURS.events}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* ── Gold hairline ── */}
        <div className="gold-hairline mb-6" />

        {/* ── Security warning ── */}
        <p className="text-xs text-brand-sand/50 text-center mb-6 max-w-2xl mx-auto leading-relaxed">
          {SECURITY_LINE}
        </p>

        {/* ── Bottom legal line ── */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2 text-xs text-brand-sand/40">
          <span>
            © {currentYear} {BRAND.name}. All rights reserved.
          </span>
          <span className="hidden sm:inline" aria-hidden="true">
            |
          </span>
          <div className="flex items-center gap-2">
            <a
              href="#privacy"
              className="hover:text-brand-gold transition-colors duration-200"
            >
              Privacy Policy
            </a>
            <span aria-hidden="true">|</span>
            <a
              href="#terms"
              className="hover:text-brand-gold transition-colors duration-200"
            >
              Terms
            </a>
          </div>
        </div>

        {/* ── Designer credit ── */}
        <p className="text-[10px] text-brand-sand/25 text-center mt-4 tracking-wider uppercase">
          Designed by +919580840813 (WhatsApp/Call)
        </p>
      </div>
    </footer>
  );
}
