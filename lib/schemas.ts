// ─────────────────────────────────────────────────────────────
// Zod schemas for enquiry forms (Part 7D)
// ─────────────────────────────────────────────────────────────

import { z } from "zod";

const phoneRegex = /^[6-9]\d{9}$/;

/** Quick Enquiry — Name + Phone + optional Email/City */
export const quickEnquirySchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name is too long"),
  phone: z
    .string()
    .regex(phoneRegex, "Enter a valid 10-digit Indian mobile number"),
  email: z
    .string()
    .email("Enter a valid email address")
    .optional()
    .or(z.literal("")),
  city: z.string().max(100).optional().or(z.literal("")),
  source: z.string().optional(),
  honeypot: z.string().max(0, "Bot detected").optional(),
});

export type QuickEnquiryData = z.infer<typeof quickEnquirySchema>;

/** Full Event Enquiry — multi-step */
export const eventEnquirySchema = z.object({
  // Step 1: Your Details
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name is too long"),
  phone: z
    .string()
    .regex(phoneRegex, "Enter a valid 10-digit Indian mobile number"),
  email: z
    .string()
    .email("Enter a valid email address")
    .optional()
    .or(z.literal("")),
  city: z.string().max(100).optional().or(z.literal("")),

  // Step 2: Celebration
  occasion: z.string().min(1, "Please select an occasion"),
  guests: z.string().min(1, "Please select approximate guest count"),
  date: z.string().optional().or(z.literal("")),

  // Step 3: Space
  space: z.string().optional().or(z.literal("")),

  // Step 4: Catering
  food: z.string().min(1, "Please select a food preference"),

  // Step 5: Rooms
  rooms: z.string().optional().or(z.literal("")),

  // Step 6: More
  notes: z.string().max(1000).optional().or(z.literal("")),
  hearAboutUs: z.string().optional().or(z.literal("")),
  consent: z.boolean().refine((val) => val === true, {
    message: "Please agree to be contacted",
  }),

  // Honeypot
  honeypot: z.string().max(0, "Bot detected").optional(),
});

export type EventEnquiryData = z.infer<typeof eventEnquirySchema>;

/** API route schema — accepts both quick and full enquiries */
export const apiEnquirySchema = z.object({
  type: z.enum(["quick", "event"]),
  name: z.string().min(2).max(100),
  phone: z.string().regex(phoneRegex),
  email: z.string().email().optional().or(z.literal("")),
  city: z.string().max(100).optional().or(z.literal("")),
  occasion: z.string().optional(),
  guests: z.string().optional(),
  date: z.string().optional(),
  space: z.string().optional(),
  food: z.string().optional(),
  rooms: z.string().optional(),
  notes: z.string().max(1000).optional(),
  hearAboutUs: z.string().optional(),
  source: z.string().optional(),
  honeypot: z.string().max(0).optional(),
});

export type ApiEnquiryData = z.infer<typeof apiEnquirySchema>;
