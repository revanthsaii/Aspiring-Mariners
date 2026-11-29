import { NextRequest, NextResponse } from "next/server";
import { unsubscribeSafely } from "@/lib/db";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const token = searchParams.get("token");

  if (!token || token.trim().length === 0) {
    return NextResponse.json(
      { error: "Missing or invalid unsubscribe token." },
      { status: 400 }
    );
  }

  try {
    const result = await unsubscribeSafely(token);
    if (!result) {
      return NextResponse.json(
        { error: "Subscriber token was not found or has expired." },
        { status: 404 }
      );
    }

    // Redirect to the user-facing confirmation page
    const siteUrl = process.env.SITE_URL || "http://localhost:3000";
    return NextResponse.redirect(`${siteUrl}/unsubscribe?status=confirmed`);
  } catch (error) {
    console.error("[API Error] /api/unsubscribe failed:", error);
    return NextResponse.json(
      { error: "Unable to process unsubscription. Please try again later." },
      { status: 500 }
    );
  }
}
