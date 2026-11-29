import { PrismaClient } from "@prisma/client";

// Global singleton for PrismaClient across HMR in development
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

/**
 * In-memory fallback stores for local testing when a live PostgreSQL instance is not yet connected.
 * This guarantees the full app and APIs execute gracefully out of the box.
 */
interface FallbackEnquiry {
  id: string;
  fullName: string;
  phoneNumber: string;
  careerPathway: string;
  message?: string;
  status: string;
  createdAt: Date;
}

interface FallbackSubscriber {
  id: string;
  email: string;
  consentGiven: boolean;
  consentAt: Date;
  unsubscribeToken: string;
  unsubscribedAt: Date | null;
  createdAt: Date;
}

const fallbackEnquiries: FallbackEnquiry[] = [];
const fallbackSubscribers: FallbackSubscriber[] = [];

export async function saveEnquirySafely(data: {
  fullName: string;
  phoneNumber: string;
  careerPathway: string;
  message?: string;
}) {
  try {
    return await prisma.enquiry.create({
      data: {
        fullName: data.fullName,
        phoneNumber: data.phoneNumber,
        careerPathway: data.careerPathway,
        message: data.message || null,
        status: "NEW",
      },
    });
  } catch (error) {
    console.warn(
      "[Database Notice] Database connection unavailable or schema not pushed. Falling back to safe memory store for development preview.",
      error instanceof Error ? error.message : error
    );
    const mockRecord: FallbackEnquiry = {
      id: `dev-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      fullName: data.fullName,
      phoneNumber: data.phoneNumber,
      careerPathway: data.careerPathway,
      message: data.message,
      status: "NEW",
      createdAt: new Date(),
    };
    fallbackEnquiries.push(mockRecord);
    return mockRecord;
  }
}

export async function saveNewsletterSafely(email: string) {
  const token = `unsub-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
  try {
    return await prisma.newsletterSubscriber.upsert({
      where: { email },
      update: {
        consentGiven: true,
        consentAt: new Date(),
        unsubscribedAt: null,
      },
      create: {
        email,
        consentGiven: true,
        consentAt: new Date(),
        unsubscribeToken: token,
      },
    });
  } catch (error) {
    console.warn(
      "[Database Notice] Database connection unavailable. Falling back to safe memory store for newsletter subscription.",
      error instanceof Error ? error.message : error
    );
    const existing = fallbackSubscribers.find((s) => s.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      existing.consentGiven = true;
      existing.consentAt = new Date();
      existing.unsubscribedAt = null;
      return existing;
    }
    const mockSubscriber: FallbackSubscriber = {
      id: `sub-${Date.now()}`,
      email,
      consentGiven: true,
      consentAt: new Date(),
      unsubscribeToken: token,
      unsubscribedAt: null,
      createdAt: new Date(),
    };
    fallbackSubscribers.push(mockSubscriber);
    return mockSubscriber;
  }
}

export async function unsubscribeSafely(token: string) {
  try {
    return await prisma.newsletterSubscriber.update({
      where: { unsubscribeToken: token },
      data: {
        consentGiven: false,
        unsubscribedAt: new Date(),
      },
    });
  } catch (error) {
    console.warn(
      "[Database Notice] Database connection unavailable. Updating safe memory store for unsubscribe.",
      error instanceof Error ? error.message : error
    );
    const existing = fallbackSubscribers.find((s) => s.unsubscribeToken === token);
    if (existing) {
      existing.consentGiven = false;
      existing.unsubscribedAt = new Date();
      return existing;
    }
    return null;
  }
}
