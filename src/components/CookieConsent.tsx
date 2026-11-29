"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Cookie } from "lucide-react";

export function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if user has previously made a cookie choice
    try {
      const stored = localStorage.getItem("am_cookie_consent");
      if (!stored) {
        setIsVisible(true);
      }
    } catch {
      // Ignore localStorage read errors in restricted contexts
    }
  }, []);

  const handleChoice = (choice: "accepted" | "declined") => {
    try {
      localStorage.setItem("am_cookie_consent", choice);
    } catch {
      // Ignore
    }
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <aside
      role="region"
      aria-label="Cookie consent banner"
      className="fixed bottom-4 left-4 right-4 md:left-8 md:right-auto md:max-w-md z-50 bg-white border border-brand-border rounded-xl p-5 shadow-xl animate-in slide-in-from-bottom-3 duration-300"
    >
      <div className="flex items-start gap-3">
        <Cookie className="w-5 h-5 text-brand-ocean flex-shrink-0 mt-0.5" aria-hidden="true" />
        <div className="text-xs text-brand-slate leading-relaxed">
          <p className="font-semibold text-brand-navy text-sm mb-1">Privacy &amp; Cookie Notice</p>
          <p>
            We use minimal cookies strictly required for website operation and anonymous session diagnostics. We do not load non-essential tracking cookies without consent. Read our{" "}
            <Link href="/cookie-policy" className="text-brand-ocean underline hover:text-brand-navy">
              Cookie Policy
            </Link>
            .
          </p>
          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleChoice("accepted")}
              className="px-3.5 py-1.5 text-xs font-semibold text-white bg-brand-navy hover:bg-brand-ocean rounded transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal"
            >
              Accept Essential
            </button>
            <button
              type="button"
              onClick={() => handleChoice("declined")}
              className="px-3 py-1.5 text-xs font-medium text-brand-muted hover:text-brand-navy bg-brand-offwhite border border-brand-border rounded transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal"
            >
              Decline Non-Essential
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
