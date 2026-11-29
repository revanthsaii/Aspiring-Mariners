import React from "react";
import Link from "next/link";
import { ArrowLeft, AlertTriangle } from "lucide-react";

export const metadata = {
  title: "Privacy Policy | Aspiring Mariners",
  description: "Privacy policy for Aspiring Mariners Merchant Navy career guidance and admission assistance.",
};

export default function PrivacyPolicyPage() {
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
          Privacy Policy
        </h1>
        <p className="text-xs text-brand-muted uppercase tracking-wider mb-8">
          Last Updated: [PLACEHOLDER: Date] | Aspiring Mariners Legal Documentation
        </p>

        <div className="prose prose-slate max-w-none text-base sm:text-[17px] text-brand-slate leading-relaxedBody space-y-6">
          <section>
            <h2 className="font-serif text-xl font-bold text-brand-navy mb-2">1. Introduction</h2>
            <p>
              Aspiring Mariners (&quot;we&quot;, &quot;our&quot;, &quot;us&quot;) provides Merchant Navy career guidance and admission assistance for candidates across Tamil Nadu, Kerala, Karnataka, Andhra Pradesh, and Telangana. We are committed to safeguarding the privacy and personal data of students and parents contacting our advisory desk.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-bold text-brand-navy mb-2">2. Information We Collect</h2>
            <p>We collect personal information voluntarily provided by users via our enquiry and newsletter forms:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Candidate full name</li>
              <li>Contact telephone / mobile phone number</li>
              <li>Interested Merchant Navy pathway (DNS, B.Sc. Nautical Science, B.Tech Marine Engineering)</li>
              <li>Email address (for newsletter and exam updates)</li>
              <li>Technical diagnostics (IP address, anonymous device browser agent)</li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-xl font-bold text-brand-navy mb-2">3. Purpose and Legal Basis for Processing</h2>
            <p>
              Your contact details are processed strictly for:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Contacting you by telephone to conduct the initial profile evaluation and answer career queries</li>
              <li>Providing structured advice on admission eligibility, DG Shipping requirements, and sponsorship schedules</li>
              <li>Delivering requested email newsletters regarding examination dates and deadlines</li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-xl font-bold text-brand-navy mb-2">4. Data Sharing &amp; Third Parties</h2>
            <p>
              We do not sell, rent, or lease personal student data to commercial marketing brokers. Data is accessible solely to authorized guidance counselors. When necessary, email communications may be routed through transactional email service providers complying with standard data protection safeguards.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-bold text-brand-navy mb-2">5. Data Retention &amp; Rights</h2>
            <p>
              Candidate records are retained only as long as needed to support your admission cycle. You may request review, correction, or permanent deletion of your contact records at any time by contacting our desk at [PLACEHOLDER: official email].
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
