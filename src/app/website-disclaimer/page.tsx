import React from "react";
import Link from "next/link";
import { ArrowLeft, AlertTriangle } from "lucide-react";

export const metadata = {
  title: "Website Disclaimer | Aspiring Mariners",
  description: "Official legal disclaimer regarding career guidance and admission assistance.",
};

export default function DisclaimerPage() {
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
          Website Disclaimer
        </h1>
        <p className="text-xs text-brand-muted uppercase tracking-wider mb-8">
          Last Updated: [PLACEHOLDER: Date] | Aspiring Mariners
        </p>

        <div className="prose prose-slate max-w-none text-base sm:text-[17px] text-brand-slate leading-relaxedBody space-y-6">
          <section>
            <h2 className="font-serif text-xl font-bold text-brand-navy mb-2">1. Independent Advisory Identity</h2>
            <p>
              Aspiring Mariners is an independent private career guidance organisation. We are NOT affiliated with, endorsed by, or an official agent of the Directorate General of Shipping (DG Shipping), Indian Maritime University (IMU), or any government maritime regulatory authority unless explicitly noted.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-bold text-brand-navy mb-2">2. Information Accuracy &amp; Regulatory Changes</h2>
            <p>
              Maritime rules, DG Shipping circulars, age limits, and company sponsorship eligibility criteria change periodically. While we strive to maintain accurate guidance, visitors are advised to cross-verify specific entrance dates and prerequisites against current official notifications.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-bold text-brand-navy mb-2">3. Non-Commercial Recruitment Warning</h2>
            <p>
              Aspiring Mariners is NOT a recruitment agency and does NOT charge placement fees for job placements or seafaring contracts. Beware of unauthorized intermediaries offering guaranteed shipboard jobs for cash payments.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
