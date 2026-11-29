import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Stepper } from "@/components/Stepper";
import { HOW_IT_WORKS_DATA } from "@/data/content";
import { ArrowRight, Clock, ShieldCheck, UserCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "How It Works | Aspiring Mariners",
  description:
    "Understand our 5-step Merchant Navy guidance process: from initial enquiry and profile check to sponsorship guidance and college admission.",
};

export default function HowItWorksPage() {
  return (
    <div className="bg-brand-offwhite min-h-screen">
      <PageHeader
        eyebrow="Step-by-Step Pathway"
        title="How Our Guidance Process Works"
        description="A structured, transparent roadmap designed to eliminate confusion and help students take verified steps toward a maritime career."
        breadcrumbCurrent="How It Works"
      />

      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        
        {/* Core Stepper Section */}
        <section className="mb-16">
          <div className="mb-10 text-center max-w-2xl mx-auto">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-navy mb-3">
              The 5-Stage Advisory Journey
            </h2>
            <p className="text-base text-brand-muted leading-relaxed">
              Every candidate progresses through these five clear phases. We do not rush students into courses without verified eligibility.
            </p>
          </div>

          <Stepper steps={HOW_IT_WORKS_DATA} />
        </section>

        {/* What to Expect at Each Step */}
        <section className="bg-white border border-brand-border rounded-card p-8 sm:p-12 mb-16 shadow-sm">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-navy mb-8">
            What to Expect During the Process
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 bg-brand-offwhite rounded-xl border border-brand-border">
              <Clock className="w-6 h-6 text-brand-ocean mb-3" />
              <h3 className="font-serif text-lg font-bold text-brand-navy mb-2">
                1–2 Business Days Turnaround
              </h3>
              <p className="text-sm text-brand-slate leading-relaxed">
                After you submit an enquiry, an advisor reviews your marks and contacts you by phone to schedule an initial consultation.
              </p>
            </div>

            <div className="p-6 bg-brand-offwhite rounded-xl border border-brand-border">
              <UserCheck className="w-6 h-6 text-brand-ocean mb-3" />
              <h3 className="font-serif text-lg font-bold text-brand-navy mb-2">
                Parent Inclusion
              </h3>
              <p className="text-sm text-brand-slate leading-relaxed">
                We strongly encourage parents to join all discussions so fees, institute credibility, and seafaring realities are fully understood.
              </p>
            </div>

            <div className="p-6 bg-brand-offwhite rounded-xl border border-brand-border">
              <ShieldCheck className="w-6 h-6 text-brand-ocean mb-3" />
              <h3 className="font-serif text-lg font-bold text-brand-navy mb-2">
                Zero High-Pressure Sales
              </h3>
              <p className="text-sm text-brand-slate leading-relaxed">
                If a candidate does not meet DG Shipping medical or academic criteria, we tell them honestly and help them evaluate realistic alternatives.
              </p>
            </div>
          </div>
        </section>

        {/* Call to action */}
        <section className="bg-brand-navy text-white rounded-card p-8 sm:p-12 text-center shadow-md">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
              Take Step 1: Submit Your Enquiry
            </h2>
            <p className="text-slate-300 text-base mb-8 leading-relaxed">
              It takes less than 2 minutes to submit your details. Our guidance desk will handle the rest.
            </p>
            <Link
              href="/enquiry"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand-sand text-brand-navy font-bold rounded-lg hover:bg-white transition-colors min-h-[48px]"
            >
              <span>Begin With Step 1</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

      </div>
    </div>
  );
}
