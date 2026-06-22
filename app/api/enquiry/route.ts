import { NextResponse } from "next/server";
import { apiEnquirySchema } from "@/lib/schemas";
import type { ApiEnquiryData } from "@/lib/schemas";

// Simple in-memory rate limiter
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT = 5; // max 5 requests per window
const RATE_WINDOW = 60 * 1000; // 1 minute

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_WINDOW });
    return false;
  }

  entry.count++;
  return entry.count > RATE_LIMIT;
}

export async function POST(request: Request) {
  try {
    // Rate limiting
    const ip =
      request.headers.get("x-forwarded-for") ||
      request.headers.get("x-real-ip") ||
      "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    const body = await request.json();

    // Honeypot check
    if (body.honeypot) {
      // Silently accept but don't process (fool bots)
      return NextResponse.json({ success: true });
    }

    // Validate with Zod
    const result = apiEnquirySchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          details: result.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data: ApiEnquiryData = result.data;

    // Log the enquiry (always — even if email fails)
    console.log("=== NEW ENQUIRY ===");
    console.log(JSON.stringify(data, null, 2));
    console.log("===================");

    // Send email via Nodemailer (if configured)
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      try {
        const nodemailer = await import("nodemailer");
        const transporter = nodemailer.createTransport({
          service: "gmail",
          auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
          },
        });

        const emailBody = formatEmailBody(data);

        await transporter.sendMail({
          from: `"Thee Grace Garden Website" <${process.env.EMAIL_USER}>`,
          to: "theegracegroup@gmail.com",
          subject: `New ${data.type === "event" ? "Event" : "Quick"} Enquiry from ${data.name}`,
          html: emailBody,
          replyTo: data.email || undefined,
        });
      } catch (emailError) {
        console.error("Email send failed:", emailError);
        // Don't fail the request — enquiry is logged
      }
    }

    // Return success with data (Google Sheets webhook-ready format)
    return NextResponse.json({
      success: true,
      message: "Enquiry received. We'll respond within 24 hours.",
      data: {
        timestamp: new Date().toISOString(),
        type: data.type,
        name: data.name,
        phone: data.phone,
        email: data.email || "",
        city: data.city || "",
        occasion: data.occasion || "",
        guests: data.guests || "",
        date: data.date || "",
        space: data.space || "",
        food: data.food || "",
        rooms: data.rooms || "",
        notes: data.notes || "",
        source: data.hearAboutUs || data.source || "",
      },
    });
  } catch (error) {
    console.error("Enquiry API error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}

function formatEmailBody(data: ApiEnquiryData): string {
  return `
    <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; padding: 20px;">
      <div style="background: #0C0B09; color: #F6F1E6; padding: 24px; text-align: center; border-bottom: 2px solid #C8A24A;">
        <h1 style="font-size: 18px; letter-spacing: 0.12em; color: #C8A24A; margin: 0;">THEE GRACE GARDEN</h1>
        <p style="font-size: 12px; color: #C9BEA3; margin: 8px 0 0;">New ${data.type === "event" ? "Event" : "Quick"} Enquiry</p>
      </div>
      <div style="padding: 24px; background: #F6F1E6; color: #1A1813;">
        <table style="width: 100%; border-collapse: collapse;">
          <tr><td style="padding: 8px 0; font-weight: bold; color: #9C7A2E;">Name</td><td style="padding: 8px 0;">${data.name}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold; color: #9C7A2E;">Phone</td><td style="padding: 8px 0;"><a href="tel:${data.phone}">${data.phone}</a></td></tr>
          ${data.email ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #9C7A2E;">Email</td><td style="padding: 8px 0;">${data.email}</td></tr>` : ""}
          ${data.city ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #9C7A2E;">City</td><td style="padding: 8px 0;">${data.city}</td></tr>` : ""}
          ${data.occasion ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #9C7A2E;">Occasion</td><td style="padding: 8px 0;">${data.occasion}</td></tr>` : ""}
          ${data.guests ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #9C7A2E;">Guests</td><td style="padding: 8px 0;">${data.guests}</td></tr>` : ""}
          ${data.date ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #9C7A2E;">Date</td><td style="padding: 8px 0;">${data.date}</td></tr>` : ""}
          ${data.space ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #9C7A2E;">Space</td><td style="padding: 8px 0;">${data.space}</td></tr>` : ""}
          ${data.food ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #9C7A2E;">Food</td><td style="padding: 8px 0;">${data.food}</td></tr>` : ""}
          ${data.rooms ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #9C7A2E;">Rooms</td><td style="padding: 8px 0;">${data.rooms}</td></tr>` : ""}
          ${data.notes ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #9C7A2E;">Notes</td><td style="padding: 8px 0;">${data.notes}</td></tr>` : ""}
        </table>
      </div>
      <div style="background: #0C0B09; color: #C9BEA3; padding: 16px; text-align: center; font-size: 12px;">
        Received at ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} IST
      </div>
    </div>
  `;
}
