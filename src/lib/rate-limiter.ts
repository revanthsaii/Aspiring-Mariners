/**
 * Simple in-memory token bucket rate limiter for API routes.
 * Tracks requests per client IP to safeguard against spam and abuse.
 */

interface RateLimitRecord {
  count: number;
  resetAt: number;
}

const ipRequestMap = new Map<string, RateLimitRecord>();

// Clean up stale IP records every 10 minutes
if (typeof setInterval !== "undefined") {
  setInterval(() => {
    const now = Date.now();
    for (const [ip, record] of ipRequestMap.entries()) {
      if (now > record.resetAt) {
        ipRequestMap.delete(ip);
      }
    }
  }, 10 * 60 * 1000);
}

export interface RateLimitOptions {
  windowMs: number; // e.g. 60_000 for 1 minute
  max: number;      // maximum requests in window
}

export function checkRateLimit(
  clientIp: string,
  options: RateLimitOptions = { windowMs: 60 * 1000, max: 5 }
): { allowed: boolean; remaining: number; resetInSeconds: number } {
  const now = Date.now();
  const record = ipRequestMap.get(clientIp);

  if (!record || now > record.resetAt) {
    ipRequestMap.set(clientIp, {
      count: 1,
      resetAt: now + options.windowMs,
    });
    return {
      allowed: true,
      remaining: options.max - 1,
      resetInSeconds: Math.ceil(options.windowMs / 1000),
    };
  }

  if (record.count >= options.max) {
    return {
      allowed: false,
      remaining: 0,
      resetInSeconds: Math.ceil((record.resetAt - now) / 1000),
    };
  }

  record.count += 1;
  return {
    allowed: true,
    remaining: options.max - record.count,
    resetInSeconds: Math.ceil((record.resetAt - now) / 1000),
  };
}

export function extractClientIp(req: Request): string {
  const forwardedFor = req.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }
  const realIp = req.headers.get("x-real-ip");
  if (realIp) {
    return realIp.trim();
  }
  return "127.0.0.1";
}
