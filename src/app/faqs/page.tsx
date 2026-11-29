import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Accordion } from "@/components/Accordion";
import { FAQS_DATA } from "@/data/content";
import { HelpCircle, ArrowRight, ShieldCheck, FileText, Anchor } from "lucide-react";

export const metadata: Metadata = {
  title: "Frequently Asked Questions (FAQs) | Aspiring Mariners",
  description:
    "Clear, verified answers to common questions about Merchant Navy eligibility, IMU-CET, DNS, B.Sc. Nautical Science, B.Tech Marine Engineering, and company sponsorship.",
};

export default function FAQsPage() {
  return (
    <div className="bg-brand-offwhite min-h-screen">
      <PageHeader
        eyebrow="Help &amp; Clarifications"
        title="Frequently Asked Questions"
        description="Clear, transparent answers to help candidates and parents navigate Merchant Navy eligibility, entrance examinations, sponsorship tests, and maritime admissions."
        breadcrumbCurrent="FAQs"
      />

      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        
        {/* Quick Topic Guide */}
        <section className="mb-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-card border border-brand-border shadow-sm flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-brand-offwhite text-brand-ocean flex items-center justify-center shrink-0 border border-brand-border">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serif font-bold text-brand-navy text-base mb-1">
                  DG Shipping Eligibility
                </h2>
                <p className="text-xs text-brand-muted leading-relaxed">
                  Learn PCM percentage minimums, age limits, and strict 6/6 eye fitness standards.
                </p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-card border border-brand-border shadow-sm flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-brand-offwhite text-brand-ocean flex items-center justify-center shrink-0 border border-brand-border">
                <Anchor className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serif font-bold text-brand-navy text-base mb-1">
                  Pathways &amp; Sponsorship
                </h2>
                <p className="text-xs text-brand-muted leading-relaxed">
                  Understand DNS vs B.Sc. Nautical Science vs B.Tech and why pre-sea sponsorship matters.
                </p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-card border border-brand-border shadow-sm flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-brand-offwhite text-brand-ocean flex items-center justify-center shrink-0 border border-brand-border">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serif font-bold text-brand-navy text-base mb-1">
                  IMU-CET &amp; Documentation
                </h2>
                <p className="text-xs text-brand-muted leading-relaxed">
                  Exam schedule, required certificates, INDoS generation, and passport requirements.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Main FAQ Accordion */}
        <section className="mb-16">
          <div className="bg-white border border-brand-border rounded-card p-6 sm:p-10 shadow-sm">
            <div className="max-w-3xl mx-auto mb-8 text-center">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-navy mb-3">
                Key Guidance Questions
              </h2>
              <p className="text-brand-slate text-sm sm:text-base">
                Click on any question below to expand detailed guidance notes.
              </p>
            </div>

            <Accordion items={FAQS_DATA} allowMultiple={true} />
          </div>
        </section>

        {/* Still Have Questions CTA */}
        <section className="bg-white border border-brand-border rounded-card p-8 sm:p-12 text-center shadow-sm">
          <div className="max-w-2xl mx-auto">
            <div className="w-12 h-12 rounded-full bg-brand-offwhite text-brand-ocean mx-auto flex items-center justify-center mb-4 border border-brand-border">
              <HelpCircle className="w-6 h-6" />
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-navy mb-4">
              Have a Question About Your Specific Situation?
            </h2>
            <p className="text-base sm:text-lg text-brand-slate leading-relaxedBody mb-8">
              Every student&apos;s academic background, age, and state board timeline is unique. Reach out to our guidance desk or submit an enquiry for one-to-one consultation.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/enquiry"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 rounded-button bg-brand-navy text-white text-base font-semibold hover:bg-brand-ocean transition-colors duration-150 shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-teal focus:ring-offset-2 min-h-[44px]"
              >
                Submit an Enquiry
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 rounded-button border border-brand-border bg-white text-brand-navy text-base font-semibold hover:bg-brand-offwhite transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-brand-teal min-h-[44px]"
              >
                Contact Guidance Desk
              </Link>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
