import React from "react";
import Link from "next/link";
import { ArrowLeft, AlertTriangle } from "lucide-react";

export const metadata = {
  title: "Cookie Policy | Aspiring Mariners",
  description: "Cookie policy and consent information for Aspiring Mariners.",
};

export default function CookiePolicyPage() {
  return (
    <div className="bg-brand-offwhite min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white border border-brand-border rounded-card p-8 sm:p-12 shadow-sm">
        
        {/* Mandatory DRAFT Banner per brief */}
        <div className="mb-8 p-4 bg-amber-50 border-l-4 border-amber-500 rounded flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-700 flex-shrink-0" />
          <p className="text-sm font-bold text-amber-900 tracking-wide uppercase">
            DRAFT: for business/legal review before publishing.
          </p>
        </div>

        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand-ocean hover:text-brand-navy mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>

        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-brand-navy mb-6">
          Cookie Policy &amp; Consent Notice
        </h1>
        <p className="text-xs text-brand-muted uppercase tracking-wider mb-8">
          Last Updated: [PLACEHOLDER: Date] | Aspiring Mariners
        </p>

        <div className="prose prose-slate max-w-none text-base sm:text-[17px] text-brand-slate leading-relaxedBody space-y-6">
          <section>
            <h2 className="font-serif text-xl font-bold text-brand-navy mb-2">1. Use of Minimal Cookies</h2>
            <p>
              Our website adheres to strict organic minimalism. We do not use intrusive advertising cookies, third-party user tracking networks, or commercial cross-site profiling.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-bold text-brand-navy mb-2">2. Essential Technical Storage</h2>
            <p>
              We only store minimal operational state in your browser (e.g., remembering your cookie banner choice so it is not shown repeatedly). These are strictly necessary for basic site functionality.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-bold text-brand-navy mb-2">3. Managing Preferences</h2>
            <p>
              You can clear your browser cookies and local storage at any time through your browser settings. Declining optional storage does not impair your ability to browse our career pathways or submit an enquiry.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
