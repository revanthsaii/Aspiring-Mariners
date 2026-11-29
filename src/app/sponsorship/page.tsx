import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { SPONSORSHIP_GUIDANCE_DATA } from "@/data/content";
import { ShieldAlert, ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Sponsorship Guidance | Aspiring Mariners",
  description:
    "Learn what Merchant Navy shipping company sponsorship means, how students prepare for selection exams, and our guidance support.",
};

export default function SponsorshipPage() {
  return (
    <div className="bg-brand-offwhite min-h-screen">
      <PageHeader
        eyebrow="Crucial Knowledge"
        title={SPONSORSHIP_GUIDANCE_DATA.sectionTitle}
        description={SPONSORSHIP_GUIDANCE_DATA.sectionSubtitle}
        breadcrumbCurrent="Sponsorship Guidance"
      />

      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        
        {/* Core Concept Overview */}
        <section className="bg-white border border-brand-border rounded-card p-8 sm:p-12 mb-12 shadow-sm max-w-3xl">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-navy mb-4">
            What Does &quot;Sponsorship&quot; Really Mean?
          </h2>
          <p className="text-lg text-brand-slate leading-relaxedBody mb-6">
            {SPONSORSHIP_GUIDANCE_DATA.introParagraph}
          </p>
          <div className="p-4 bg-brand-offwhite rounded-lg border-l-4 border-brand-teal text-sm text-brand-muted leading-relaxed">
            <strong>Key Benefit:</strong> Securing sponsorship before commencing pre-sea training provides immense career security, ensuring that sea-time cadetship training berths are committed by a reputable shipping employer upon course completion.
          </div>
        </section>

        {/* Preparation & Our Role Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {SPONSORSHIP_GUIDANCE_DATA.preparationDetails.map((block) => (
            <div key={block.title} className="bg-white border border-brand-border rounded-card p-8 sm:p-10 shadow-sm">
              <div className="w-10 h-10 rounded-full bg-brand-offwhite border border-brand-border flex items-center justify-center text-brand-ocean mb-4">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-brand-navy mb-3">
                {block.title}
              </h3>
              <p className="text-base sm:text-[17px] text-brand-slate leading-relaxedBody">
                {block.description}
              </p>
            </div>
          ))}
        </div>

        {/* Evaluation Stages */}
        <section className="bg-white border border-brand-border rounded-card p-8 sm:p-12 mb-12 shadow-sm">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-navy mb-6">
            Typical Shipping Company Selection Stages
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-5 bg-brand-offwhite rounded-lg border border-brand-border">
              <span className="text-xs font-bold text-brand-teal uppercase tracking-widest block mb-2">Stage 1</span>
              <h4 className="font-bold text-brand-navy text-base mb-1">Online Aptitude Exam</h4>
              <p className="text-xs text-brand-slate leading-relaxed">PCM fundamentals, English proficiency, and psychometric reasoning tests.</p>
            </div>

            <div className="p-5 bg-brand-offwhite rounded-lg border border-brand-border">
              <span className="text-xs font-bold text-brand-teal uppercase tracking-widest block mb-2">Stage 2</span>
              <h4 className="font-bold text-brand-navy text-base mb-1">Psychometric Assessment</h4>
              <p className="text-xs text-brand-slate leading-relaxed">Evaluation of emotional stability, team orientation, and decision-making under pressure.</p>
            </div>

            <div className="p-5 bg-brand-offwhite rounded-lg border border-brand-border">
              <span className="text-xs font-bold text-brand-teal uppercase tracking-widest block mb-2">Stage 3</span>
              <h4 className="font-bold text-brand-navy text-base mb-1">Technical &amp; Personal Interview</h4>
              <p className="text-xs text-brand-slate leading-relaxed">One-on-one interview with Master Mariners and shipping company hiring superintendents.</p>
            </div>

            <div className="p-5 bg-brand-offwhite rounded-lg border border-brand-border">
              <span className="text-xs font-bold text-brand-teal uppercase tracking-widest block mb-2">Stage 4</span>
              <h4 className="font-bold text-brand-navy text-base mb-1">DG Shipping Medicals</h4>
              <p className="text-xs text-brand-slate leading-relaxed">Comprehensive physical, hearing, and 6/6 eyesight testing by DG Shipping-certified doctors.</p>
            </div>
          </div>
        </section>

        {/* MANDATORY STRICT CALLOUT BOX PER BRIEF */}
        <section
          role="note"
          aria-label="Official Disclaimer on Sponsorship Guarantees"
          className="p-8 sm:p-10 bg-white border-2 border-brand-sand/80 rounded-card shadow-sm mb-16"
        >
          <div className="flex items-start gap-4">
            <ShieldAlert className="w-8 h-8 text-brand-sand flex-shrink-0 mt-1" aria-hidden="true" />
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-brand-navy mb-2">
                Official Advisory Notice &amp; Disclaimer
              </h3>
              <p className="text-base sm:text-[18px] text-brand-slate font-medium leading-relaxedBody mb-3">
                {SPONSORSHIP_GUIDANCE_DATA.mandatoryCallout}
              </p>
              <p className="text-xs text-brand-muted leading-relaxed">
                Beware of any individual or agent claiming to sell &quot;direct sponsorships&quot; or &quot;guaranteed placement letters&quot; in exchange for cash. Authentic sponsorships are awarded solely on competitive candidate merit through official company examinations.
              </p>
            </div>
          </div>
        </section>

        {/* Call to action */}
        <section className="bg-brand-navy text-white rounded-card p-8 sm:p-12 text-center shadow-md">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
              Check Your Eligibility for Sponsorship
            </h2>
            <p className="text-slate-300 text-base mb-8 leading-relaxed">
              Submit your academic details to receive honest advice on your eligibility for current company sponsorship windows.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/enquiry"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand-sand text-brand-navy font-bold rounded-lg hover:bg-white transition-colors min-h-[48px]"
              >
                <span>Request Sponsorship Profile Check</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/faqs"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-lg border border-white/20 transition-colors min-h-[48px]"
              >
                <span>Sponsorship FAQs</span>
              </Link>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
