import React from "react";
import Link from "next/link";
import { ArrowLeft, AlertTriangle } from "lucide-react";

export const metadata = {
  title: "Terms and Conditions | Aspiring Mariners",
  description: "Terms and conditions of service for Aspiring Mariners.",
};

export default function TermsPage() {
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
          Terms &amp; Conditions
        </h1>
        <p className="text-xs text-brand-muted uppercase tracking-wider mb-8">
          Last Updated: [PLACEHOLDER: Date] | Aspiring Mariners
        </p>

        <div className="prose prose-slate max-w-none text-base sm:text-[17px] text-brand-slate leading-relaxedBody space-y-6">
          <section>
            <h2 className="font-serif text-xl font-bold text-brand-navy mb-2">1. Scope of Guidance Services</h2>
            <p>
              Aspiring Mariners offers informational career advisory, profile eligibility review, and application assistance for Merchant Navy educational pathways. Our services are advisory in nature and intend to assist students and parents in making informed educational decisions.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-bold text-brand-navy mb-2">2. No Guarantee of Outcome</h2>
            <p className="font-semibold text-brand-navy bg-brand-offwhite p-4 rounded border-l-4 border-brand-sand">
              Aspiring Mariners does NOT warrant, promise, or guarantee admission to any college, selection in company sponsorship tests, clearance of medical fitness examinations, or future employment aboard commercial vessels. All selections are determined exclusively by maritime colleges, shipping companies, and official examining bodies.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-bold text-brand-navy mb-2">3. Candidate Responsibility</h2>
            <p>
              Candidates are solely responsible for providing truthful, accurate academic marks, identity credentials, and health history. Providing falsified information to maritime authorities or colleges constitutes grounds for immediate disqualification.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-bold text-brand-navy mb-2">4. Intellectual Property</h2>
            <p>
              All written editorial content, guidance frameworks, and layout structure on this website are the intellectual property of Aspiring Mariners and may not be reproduced without prior written permission.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
