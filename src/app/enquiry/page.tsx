import React from "react";
import { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { EnquiryForm } from "@/components/EnquiryForm";
import { SITE_METADATA } from "@/data/content";
import { ShieldCheck, Clock, CheckCircle2, AlertTriangle, Compass } from "lucide-react";

export const metadata: Metadata = {
  title: "Student Enquiry & Consultation | Aspiring Mariners",
  description:
    "Submit your details for personalized Merchant Navy admission and career pathway guidance across South India. No false promises, 100% transparent counseling.",
};

interface EnquiryPageProps {
  searchParams?: {
    pathway?: string;
  };
}

export default function EnquiryPage({ searchParams }: EnquiryPageProps) {
  const selectedPathway = searchParams?.pathway;

  return (
    <div className="bg-brand-offwhite min-h-screen">
      <PageHeader
        eyebrow="Get Personalised Guidance"
        title="Student Enquiry Form"
        description="Take the first step toward a verified maritime career. Complete the brief form below to request a one-to-one consultation."
        breadcrumbCurrent="Enquiry"
      />

      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        
        {/* Equal Priority & Geographic Scope Notice */}
        <div className="bg-white border border-brand-border rounded-card p-6 mb-12 shadow-sm">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Compass className="w-6 h-6 text-brand-ocean shrink-0" />
              <div>
                <h2 className="font-serif font-bold text-brand-navy text-base">
                  Serving Students &amp; Families Across South India
                </h2>
                <p className="text-xs sm:text-sm text-brand-slate">
                  {SITE_METADATA.targetRegions} — Equal priority guidance across all five southern states.
                </p>
              </div>
            </div>
            <span className="inline-block px-3 py-1 bg-brand-offwhite border border-brand-border rounded text-xs font-semibold text-brand-ocean self-start sm:self-auto">
              Transparent Advisory
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Main Form Area (7 Cols) */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-brand-border rounded-card p-6 sm:p-10 shadow-sm">
              <div className="mb-6">
                <h3 className="font-serif text-2xl font-bold text-brand-navy mb-2">
                  Share Your Details
                </h3>
                <p className="text-sm text-brand-slate">
                  Please provide accurate academic information to help us evaluate your eligibility accurately.
                </p>
              </div>

              <EnquiryForm selectedPathway={selectedPathway} />
            </div>
          </div>

          {/* Sidebar / Advisory Guarantees & Process (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* What to Expect Card */}
            <div className="bg-white border border-brand-border rounded-card p-6 sm:p-8 shadow-sm">
              <h3 className="font-serif text-xl font-bold text-brand-navy mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-brand-ocean" />
                What Happens Next?
              </h3>
              
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-brand-offwhite text-brand-ocean text-xs font-bold flex items-center justify-center shrink-0 border border-brand-border mt-0.5">
                    1
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-brand-navy">Review within 24–48 Hours</h4>
                    <p className="text-xs text-brand-slate mt-0.5">
                      Our desk reviews your academic marks, age eligibility, and pathway interest.
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-brand-offwhite text-brand-ocean text-xs font-bold flex items-center justify-center shrink-0 border border-brand-border mt-0.5">
                    2
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-brand-navy">Initial Consultation</h4>
                    <p className="text-xs text-brand-slate mt-0.5">
                      An advisor connects to answer questions from both candidate and parents.
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-brand-offwhite text-brand-ocean text-xs font-bold flex items-center justify-center shrink-0 border border-brand-border mt-0.5">
                    3
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-brand-navy">Structured Roadmap</h4>
                    <p className="text-xs text-brand-slate mt-0.5">
                      Clear calendar for entrance exams (IMU-CET), company sponsorship tests, and documentation.
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Privacy & Ethics Note */}
            <div className="bg-white border border-brand-border rounded-card p-6 sm:p-8 shadow-sm">
              <h3 className="font-serif text-xl font-bold text-brand-navy mb-3 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-brand-teal" />
                Our Advisory Commitment
              </h3>
              <p className="text-xs sm:text-sm text-brand-slate leading-relaxed mb-4">
                We respect your personal privacy. Your telephone number and academic credentials are never shared with commercial agents, marketing brokers, or third parties.
              </p>
              <div className="p-3 bg-brand-offwhite rounded border border-brand-border text-xs text-brand-muted">
                <strong>Data protection:</strong> Managed under our strict South India student privacy standards.
              </div>
            </div>

            {/* Non-Guarantee Callout */}
            <div className="bg-white border-l-4 border-l-brand-sand border border-brand-border rounded-card p-6 shadow-sm">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-brand-sand shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-brand-navy mb-1">
                    Important Compliance Notice
                  </h4>
                  <p className="text-xs text-brand-slate leading-relaxed">
                    Aspiring Mariners provides guidance and application assistance. Sponsorship, selection, admission, and employment decisions are made strictly by shipping companies, colleges, and maritime authorities. We do not promise or guarantee any outcome.
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
