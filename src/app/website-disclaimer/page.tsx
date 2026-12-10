import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Website Disclaimer | Aspiring Mariners",
  description: "Official legal disclaimer regarding career guidance and admission assistance.",
};

export default function DisclaimerPage() {
  return (
    <div className="bg-brand-offwhite min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white border border-brand-border rounded-card p-8 sm:p-12 shadow-sm">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand-ocean hover:text-brand-navy mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-navy mb-6">
          Website Disclaimer
        </h1>
        <p className="text-xs text-brand-muted uppercase tracking-wider mb-8">
          Last Updated: December 2026 | Aspiring Mariners
        </p>

        <div className="prose prose-slate max-w-none text-base sm:text-[17px] text-brand-slate leading-relaxedBody space-y-6">
          <section>
            <h2 className="text-xl font-extrabold text-brand-navy mb-2">1. Independent Advisory Identity</h2>
            <p>
              Aspiring Mariners is an independent private career guidance organisation. We are NOT affiliated with, endorsed by, or an official agent of the Directorate General of Shipping (DG Shipping), Indian Maritime University (IMU), or any government maritime regulatory authority unless explicitly noted.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-extrabold text-brand-navy mb-2">2. Information Accuracy &amp; Regulatory Changes</h2>
            <p>
              Maritime rules, DG Shipping circulars, age limits, and company sponsorship eligibility criteria change periodically. While we strive to maintain accurate guidance, visitors are advised to cross-verify specific entrance dates and prerequisites against current official notifications.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-extrabold text-brand-navy mb-2">3. Non-Commercial Recruitment Warning</h2>
            <p>
              Aspiring Mariners is NOT a recruitment agency and does NOT charge placement fees for job placements or seafaring contracts. Beware of unauthorized intermediaries offering guaranteed shipboard jobs for cash payments.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
