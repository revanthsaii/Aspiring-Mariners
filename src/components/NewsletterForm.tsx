"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const emailTrimmed = email.trim();
    if (!emailTrimmed) {
      setError("Please enter your email address.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailTrimmed)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!consent) {
      setError("Please check the consent box to confirm your subscription agreement.");
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: emailTrimmed, consent }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Subscription request failed. Please try again.");
      }

      setIsSuccess(true);
      setEmail("");
      setConsent(false);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "An error occurred. Please try again.";
      setError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white border border-brand-border rounded-card p-7 sm:p-9 shadow-sm">
      <div className="mb-6 text-center">
        <h3 className="font-serif text-2xl font-bold text-brand-navy mb-2">
          Merchant Navy Admission &amp; Exam Updates
        </h3>
        <p className="text-base text-brand-muted leading-relaxed">
          Receive key deadline notices for IMU-CET, shipping company sponsorship schedules, and verified guidance articles directly in your inbox.
        </p>
      </div>

      {isSuccess ? (
        <div
          role="status"
          className="p-6 bg-emerald-50 border border-emerald-200 rounded-lg text-center animate-in fade-in duration-200"
        >
          <div className="w-10 h-10 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto mb-3">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <p className="font-semibold text-emerald-950 text-base mb-1">
            Subscription Confirmed
          </p>
          <p className="text-emerald-800 text-sm">
            Thank you for subscribing. You can unsubscribe at any time using the link included in every email.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label htmlFor="newsletter-email" className="sr-only">
              Email Address
            </label>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <input
                id="newsletter-email"
                type="email"
                required
                autoComplete="email"
                disabled={isSubmitting}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="Enter your email address..."
                aria-label="Email address for admission updates"
                aria-invalid={error ? "true" : "false"}
                aria-describedby={error ? "newsletter-error" : undefined}
                className="flex-1 min-h-[48px] px-4 py-3 text-base text-brand-navy bg-white border border-brand-border rounded-lg placeholder:text-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal"
              />
              <button
                type="submit"
                disabled={isSubmitting}
                className="min-h-[48px] inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-white bg-brand-navy hover:bg-brand-ocean active:scale-[0.98] rounded-lg transition-colors disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin mr-2" aria-hidden="true" />
                    <span>Subscribing...</span>
                  </>
                ) : (
                  <span>Subscribe</span>
                )}
              </button>
            </div>
          </div>

          {/* Mandatory Unchecked Consent Checkbox per brief with minimum touch target wrapper */}
          <div className="flex items-start gap-2.5 pt-1">
            <div className="min-w-[24px] min-h-[24px] flex items-center justify-center pt-0.5">
              <input
                id="newsletter-consent"
                type="checkbox"
                checked={consent}
                onChange={(e) => {
                  setConsent(e.target.checked);
                  if (error) setError(null);
                }}
                className="w-4 h-4 text-brand-navy border-slate-300 rounded focus:ring-brand-teal cursor-pointer"
              />
            </div>
            <label
              htmlFor="newsletter-consent"
              className="text-xs text-brand-slate cursor-pointer leading-relaxed"
            >
              I agree to receive emails from Aspiring Mariners and understand I can unsubscribe at any time. View our{" "}
              <Link href="/privacy-policy" className="text-brand-ocean underline hover:text-brand-navy">
                Privacy Policy
              </Link>
              .
            </label>
          </div>

          {error && (
            <p id="newsletter-error" className="text-xs text-red-600 font-medium flex items-center gap-1.5 pt-1">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </p>
          )}
        </form>
      )}
    </div>
  );
}
export default NewsletterForm;
