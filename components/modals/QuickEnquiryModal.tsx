"use client";

import React, { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { quickEnquirySchema, type QuickEnquiryData } from "@/lib/schemas";
import {
  openWhatsApp,
  buildQuickEnquiryMessage,
} from "@/lib/whatsapp";
import { backdropVariants, modalVariants } from "@/lib/motion";

interface QuickEnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  source?: string;
}

export function QuickEnquiryModal({
  isOpen,
  onClose,
  source,
}: QuickEnquiryModalProps) {
  const firstInputRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<QuickEnquiryData>({
    resolver: zodResolver(quickEnquirySchema),
    defaultValues: { source: source || "" },
  });

  // Focus first input when modal opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => firstInputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  // ESC to close
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleEsc);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  const onSubmit = async (data: QuickEnquiryData) => {
    // Send to API
    try {
      await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, type: "quick" }),
      });
    } catch {
      // Silent fail — WhatsApp is the primary handoff
    }

    // WhatsApp handoff
    openWhatsApp(buildQuickEnquiryMessage(data));
    reset();
    onClose();
  };

  const inputClass =
    "w-full bg-transparent border-b border-brand-gold/30 text-brand-ivory text-base py-3 px-1 outline-none focus:border-brand-gold transition-colors placeholder:text-brand-muted/50";
  const errorClass = "text-red-400 text-xs mt-1";

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/80"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Modal Content */}
          <motion.div
            className="relative w-full max-w-md bg-brand-charcoal rounded-2xl p-8 shadow-2xl border border-brand-gold/20"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            role="dialog"
            aria-modal="true"
            aria-label="Quick Enquiry"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-brand-sand hover:text-brand-gold transition-colors"
              aria-label="Close enquiry form"
              type="button"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>

            {/* Header */}
            <div className="text-center mb-8">
              <p className="text-brand-gold text-xs tracking-[0.2em] uppercase mb-2">
                Quick Enquiry
              </p>
              <h3 className="font-display text-2xl text-brand-ivory">
                Get in Touch
              </h3>
            </div>

            {/* Form */}
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-5"
              noValidate
            >
              {/* Honeypot */}
              <div className="absolute -left-[9999px]" aria-hidden="true">
                <input type="text" {...register("honeypot")} tabIndex={-1} autoComplete="off" />
              </div>

              <div>
                <input
                  {...register("name")}
                  ref={(e) => {
                    register("name").ref(e);
                    (firstInputRef as React.MutableRefObject<HTMLInputElement | null>).current = e;
                  }}
                  type="text"
                  placeholder="Your Name *"
                  className={inputClass}
                  autoComplete="name"
                />
                {errors.name && (
                  <p className={errorClass}>{errors.name.message}</p>
                )}
              </div>

              <div>
                <input
                  {...register("phone")}
                  type="tel"
                  placeholder="Phone Number *"
                  className={inputClass}
                  autoComplete="tel"
                  maxLength={10}
                />
                {errors.phone && (
                  <p className={errorClass}>{errors.phone.message}</p>
                )}
              </div>

              <div>
                <input
                  {...register("email")}
                  type="email"
                  placeholder="Email (optional)"
                  className={inputClass}
                  autoComplete="email"
                />
                {errors.email && (
                  <p className={errorClass}>{errors.email.message}</p>
                )}
              </div>

              <div>
                <input
                  {...register("city")}
                  type="text"
                  placeholder="City (optional)"
                  className={inputClass}
                  autoComplete="address-level2"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-brand-gold text-brand-black font-wordmark uppercase tracking-[0.12em] text-sm rounded-full py-3.5 mt-6 hover:brightness-110 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg
                      className="animate-spin h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                      />
                    </svg>
                    Sending...
                  </span>
                ) : (
                  "Send Enquiry"
                )}
              </button>
            </form>

            <p className="text-center text-brand-sand/50 text-xs mt-4">
              We&apos;ll respond within 24 hours.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
