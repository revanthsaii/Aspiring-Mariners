import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { saveEnquirySafely } from "@/lib/db";
import { sendEnquiryNotificationEmail } from "@/lib/email";
import { checkRateLimit, extractClientIp } from "@/lib/rate-limiter";

// Zod validation schema for student enquiry form
const enquirySchema = z.object({
  fullName: z
    .string()
    .min(2, "Full Name must be at least 2 characters")
    .max(100, "Full Name cannot exceed 100 characters"),
  phoneNumber: z
    .string()
    .regex(/^(\+91|91|0)?[6-9]\d{9}$/, "Please provide a valid 10-digit Indian phone number"),
  careerPathway: z.enum([
    "DNS",
    "B.Sc. Nautical Science",
    "B.Tech Marine Engineering",
    "Not Sure — Need Career Guidance",
  ], {
    errorMap: () => ({ message: "Please select an interested career pathway from the list" }),
  }),
  message: z.string().max(1000).optional(),
  honeypot: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const clientIp = extractClientIp(req);

    // Apply Rate Limiting (5 submissions per 1 minute window per IP)
    const rateCheck = checkRateLimit(clientIp, { windowMs: 60 * 1000, max: 5 });
    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          error: `Too many submissions. Please wait ${rateCheck.resetInSeconds} seconds before trying again.`,
        },
        { status: 429 }
      );
    }

    const body = await req.json();

    // Spam honeypot check: if filled, quietly return success without executing work
    if (body.honeypot && body.honeypot.trim().length > 0) {
      return NextResponse.json({
        success: true,
        message: "Enquiry submitted successfully.",
      });
    }

    // Validate body against Zod schema
    const parseResult = enquirySchema.safeParse(body);
    if (!parseResult.success) {
      const firstError = parseResult.error.errors[0]?.message || "Invalid input data";
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    const { fullName, phoneNumber, careerPathway, message } = parseResult.data;

    // Save record to database
    const savedRecord = await saveEnquirySafely({
      fullName,
      phoneNumber,
      careerPathway,
      message,
    });

    // Dispatch email notification to official business mailbox
    await sendEnquiryNotificationEmail({
      enquiryId: savedRecord.id,
      fullName,
      phoneNumber,
      careerPathway,
      submittedAt: savedRecord.createdAt,
    });

    return NextResponse.json({
      success: true,
      message: "Enquiry submitted successfully. Our team will contact you shortly.",
      id: savedRecord.id,
    });
  } catch (error) {
    console.error("[API Error] /api/enquiry failed:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred while processing your request. Please try again." },
      { status: 500 }
    );
  }
}
