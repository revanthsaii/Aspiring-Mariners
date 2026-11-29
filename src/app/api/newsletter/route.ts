import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { saveNewsletterSafely } from "@/lib/db";
import { newsletterAdapter } from "@/lib/newsletter-adapter";
import { checkRateLimit, extractClientIp } from "@/lib/rate-limiter";

const newsletterSchema = z.object({
  email: z.string().email("Please provide a valid email address").max(150),
  consent: z.literal(true, {
    errorMap: () => ({ message: "You must consent to receive email updates" }),
  }),
});

export async function POST(req: NextRequest) {
  try {
    const clientIp = extractClientIp(req);

    // Apply Rate Limiting (5 subscriptions per 1 minute window per IP)
    const rateCheck = checkRateLimit(clientIp, { windowMs: 60 * 1000, max: 5 });
    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          error: `Too many requests. Please wait ${rateCheck.resetInSeconds} seconds before trying again.`,
        },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parseResult = newsletterSchema.safeParse(body);
    if (!parseResult.success) {
      const firstError = parseResult.error.errors[0]?.message || "Invalid input data";
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    const { email } = parseResult.data;

    // Save record to database
    const subscriber = await saveNewsletterSafely(email);

    // Forward to third-party newsletter marketing platform adapter stub
    await newsletterAdapter.subscribe({
      email,
      consentTimestamp: subscriber.consentAt,
      source: "website-footer-newsletter",
    });

    return NextResponse.json({
      success: true,
      message: "You have been successfully subscribed to admission updates.",
    });
  } catch (error) {
    console.error("[API Error] /api/newsletter failed:", error);
    return NextResponse.json(
      { error: "Failed to process newsletter subscription. Please try again." },
      { status: 500 }
    );
  }
}
