"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { eventEnquirySchema, type EventEnquiryData } from "@/lib/schemas";
import { ENQUIRY_OPTIONS } from "@/lib/constants";
import { openWhatsApp, buildEnquiryMessage } from "@/lib/whatsapp";
import { backdropVariants, modalVariants } from "@/lib/motion";

interface EventEnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefillSpace?: string;
  prefillOccasion?: string;
}

const STEPS = [
  { title: "Your Details", fields: ["name", "phone", "email", "city"] },
  { title: "Celebration", fields: ["occasion", "guests", "date"] },
  { title: "Space", fields: ["space"] },
  { title: "Catering", fields: ["food"] },
  { title: "Rooms", fields: ["rooms"] },
  { title: "More", fields: ["notes", "hearAboutUs", "consent"] },
] as const;

const inputClass =
  "w-full bg-transparent border-b border-brand-gold/30 text-brand-ivory text-base py-3 px-1 outline-none focus:border-brand-gold transition-colors placeholder:text-brand-muted/50";
const selectClass =
  "w-full bg-brand-charcoal border-b border-brand-gold/30 text-brand-ivory text-base py-3 px-1 outline-none focus:border-brand-gold transition-colors appearance-none cursor-pointer";
const errorClass = "text-red-400 text-xs mt-1";
const labelClass = "text-brand-sand text-xs uppercase tracking-wider mb-1.5 block";

export function EventEnquiryModal({
  isOpen,
  onClose,
  prefillSpace,
  prefillOccasion,
}: EventEnquiryModalProps) {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    trigger,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EventEnquiryData>({
    resolver: zodResolver(eventEnquirySchema),
    defaultValues: {
      space: prefillSpace || "",
      occasion: prefillOccasion || "",
      consent: false,
    },
  });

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

  // Reset when opening
  useEffect(() => {
    if (isOpen) {
      setStep(0);
      setSubmitted(false);
    }
  }, [isOpen]);

  const nextStep = async () => {
    const fieldsToValidate = STEPS[step].fields as unknown as (keyof EventEnquiryData)[];
    const isValid = await trigger(fieldsToValidate);
    if (isValid && step < STEPS.length - 1) {
      setStep((s) => s + 1);
    }
  };

  const prevStep = () => {
    if (step > 0) setStep((s) => s - 1);
  };

  const onSubmit = async (data: EventEnquiryData) => {
    try {
      await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, type: "event" }),
      });
    } catch {
      // WhatsApp is primary
    }
    openWhatsApp(buildEnquiryMessage(data));
    setSubmitted(true);
  };

  const renderStepContent = () => {
    switch (step) {
      case 0:
        return (
          <div className="space-y-5">
            <div>
              <label className={labelClass}>Name *</label>
              <input {...register("name")} type="text" placeholder="Your full name" className={inputClass} autoComplete="name" />
              {errors.name && <p className={errorClass}>{errors.name.message}</p>}
            </div>
            <div>
              <label className={labelClass}>Phone *</label>
              <input {...register("phone")} type="tel" placeholder="10-digit mobile" className={inputClass} autoComplete="tel" maxLength={10} />
              {errors.phone && <p className={errorClass}>{errors.phone.message}</p>}
            </div>
            <div>
              <label className={labelClass}>Email</label>
              <input {...register("email")} type="email" placeholder="your@email.com" className={inputClass} autoComplete="email" />
              {errors.email && <p className={errorClass}>{errors.email.message}</p>}
            </div>
            <div>
              <label className={labelClass}>City</label>
              <input {...register("city")} type="text" placeholder="Where are you based?" className={inputClass} autoComplete="address-level2" />
            </div>
          </div>
        );
      case 1:
        return (
          <div className="space-y-5">
            <div>
              <label className={labelClass}>Occasion *</label>
              <select {...register("occasion")} className={selectClass}>
                <option value="">Select occasion</option>
                {ENQUIRY_OPTIONS.occasions.map((o) => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
              {errors.occasion && <p className={errorClass}>{errors.occasion.message}</p>}
            </div>
            <div>
              <label className={labelClass}>Expected Guests *</label>
              <select {...register("guests")} className={selectClass}>
                <option value="">Select range</option>
                {ENQUIRY_OPTIONS.guestRanges.map((g) => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
              {errors.guests && <p className={errorClass}>{errors.guests.message}</p>}
            </div>
            <div>
              <label className={labelClass}>Preferred Date</label>
              <input {...register("date")} type="date" className={inputClass} min={new Date().toISOString().split("T")[0]} />
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-5">
            <div>
              <label className={labelClass}>Preferred Space</label>
              <select {...register("space")} className={selectClass}>
                <option value="">Select a space</option>
                {ENQUIRY_OPTIONS.spaces.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-5">
            <div>
              <label className={labelClass}>Food Preference *</label>
              <select {...register("food")} className={selectClass}>
                <option value="">Select preference</option>
                {ENQUIRY_OPTIONS.foodPreferences.map((f) => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
              {errors.food && <p className={errorClass}>{errors.food.message}</p>}
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-5">
            <div>
              <label className={labelClass}>Guest Rooms Needed?</label>
              <select {...register("rooms")} className={selectClass}>
                <option value="">Select</option>
                {ENQUIRY_OPTIONS.roomsNeeded.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>
          </div>
        );
      case 5:
        return (
          <div className="space-y-5">
            <div>
              <label className={labelClass}>Additional Notes</label>
              <textarea
                {...register("notes")}
                placeholder="Any special requirements or wishes?"
                className={`${inputClass} min-h-[80px] resize-none`}
                rows={3}
              />
            </div>
            <div>
              <label className={labelClass}>How did you hear about us?</label>
              <select {...register("hearAboutUs")} className={selectClass}>
                <option value="">Select</option>
                {ENQUIRY_OPTIONS.hearAboutUs.map((h) => (
                  <option key={h} value={h}>{h}</option>
                ))}
              </select>
            </div>
            <div className="flex items-start gap-3 pt-2">
              <input
                {...register("consent")}
                type="checkbox"
                id="consent"
                className="mt-1 w-4 h-4 accent-brand-gold"
              />
              <label htmlFor="consent" className="text-brand-sand text-sm">
                I agree to be contacted by Thee Grace Garden regarding my event enquiry. *
              </label>
            </div>
            {errors.consent && <p className={errorClass}>{errors.consent.message}</p>}
          </div>
        );
      default:
        return null;
    }
  };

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
          <div className="absolute inset-0 bg-black/80" onClick={onClose} aria-hidden="true" />

          <motion.div
            className="relative w-full max-w-lg bg-brand-charcoal rounded-2xl p-8 shadow-2xl border border-brand-gold/20 max-h-[90vh] overflow-y-auto"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            role="dialog"
            aria-modal="true"
            aria-label="Event Enquiry"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-brand-sand hover:text-brand-gold transition-colors"
              aria-label="Close"
              type="button"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>

            {/* Honeypot */}
            <div className="absolute -left-[9999px]" aria-hidden="true">
              <input type="text" {...register("honeypot")} tabIndex={-1} autoComplete="off" />
            </div>

            {submitted ? (
              /* Success */
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full bg-brand-gold/15 flex items-center justify-center mx-auto mb-4">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#C8A24A" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3 className="font-display text-2xl text-brand-ivory mb-2">
                  Enquiry Sent!
                </h3>
                <p className="text-brand-sand text-sm">
                  We&apos;ll respond within 24 hours. You can also continue the
                  conversation on WhatsApp.
                </p>
                <button
                  onClick={() => { reset(); onClose(); }}
                  className="mt-6 text-brand-gold text-sm underline"
                  type="button"
                >
                  Close
                </button>
              </div>
            ) : (
              <>
                {/* Header */}
                <div className="text-center mb-6">
                  <p className="text-brand-gold text-xs tracking-[0.2em] uppercase mb-2">
                    Plan Your Event
                  </p>
                  <h3 className="font-display text-2xl text-brand-ivory">
                    {STEPS[step].title}
                  </h3>
                </div>

                {/* Step indicator */}
                <div className="flex gap-1.5 mb-8">
                  {STEPS.map((_, i) => (
                    <div
                      key={i}
                      className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                        i <= step ? "bg-brand-gold" : "bg-brand-gold/20"
                      }`}
                    />
                  ))}
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit(onSubmit)} noValidate>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={step}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.25 }}
                    >
                      {renderStepContent()}
                    </motion.div>
                  </AnimatePresence>

                  {/* Navigation */}
                  <div className="flex justify-between mt-8 gap-4">
                    {step > 0 ? (
                      <button
                        type="button"
                        onClick={prevStep}
                        className="text-brand-sand text-sm hover:text-brand-gold transition-colors"
                      >
                        ← Back
                      </button>
                    ) : (
                      <div />
                    )}

                    {step < STEPS.length - 1 ? (
                      <button
                        type="button"
                        onClick={nextStep}
                        className="bg-brand-gold text-brand-black font-wordmark uppercase tracking-[0.12em] text-sm rounded-full px-8 py-3 hover:brightness-110 transition-all"
                      >
                        Next →
                      </button>
                    ) : (
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="bg-brand-gold text-brand-black font-wordmark uppercase tracking-[0.12em] text-sm rounded-full px-8 py-3 hover:brightness-110 transition-all disabled:opacity-50"
                      >
                        {isSubmitting ? "Sending..." : "Submit Enquiry"}
                      </button>
                    )}
                  </div>
                </form>

                <p className="text-center text-brand-sand/40 text-xs mt-4">
                  Step {step + 1} of {STEPS.length}
                </p>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
