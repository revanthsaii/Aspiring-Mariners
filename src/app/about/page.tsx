import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ABOUT_US_DATA, WHY_CHOOSE_US_DATA } from "@/data/content";
import { CheckCircle2, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | Aspiring Mariners",
  description:
    "Learn about Aspiring Mariners: our mission, vision, and transparent Merchant Navy career guidance principles for students and parents across South India.",
};

export default function AboutPage() {
  return (
    <div className="bg-brand-offwhite min-h-screen">
      <PageHeader
        eyebrow="Who We Are"
        title="About Aspiring Mariners"
        description="Empowering aspiring seafarers and their families with transparent, realistic maritime guidance across Tamil Nadu, Kerala, Karnataka, Andhra Pradesh, and Telangana."
        breadcrumbCurrent="About Us"
      />

      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        
        {/* Main Narrative Block */}
        <section className="bg-white border border-brand-border rounded-card p-8 sm:p-12 mb-16 shadow-sm">
          <div className="max-w-3xl">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-navy mb-6">
              Ethical &amp; Transparent Maritime Advisory
            </h2>
            <p className="text-lg text-brand-slate leading-relaxedBody mb-6">
              {ABOUT_US_DATA.introText}
            </p>
            
            {/* Approved placeholder note */}
            <div className="p-4 bg-brand-offwhite rounded-lg border-l-4 border-brand-sand text-xs text-brand-muted mb-8">
              <strong>Editorial Notice:</strong> {ABOUT_US_DATA.approvedAboutTextPlaceholder}
            </div>

            <p className="text-base sm:text-[17px] text-brand-muted leading-relaxedBody">
              Entering the Merchant Navy is an exceptional career choice that demands mental resilience, rigorous physical and eyesight fitness, and academic readiness. We believe every candidate deserves clear, unbiased facts before committing their time, financial resources, and career aspirations.
            </p>
          </div>
        </section>

        {/* Vision & Mission Cards */}
        <section className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 sm:p-10 border border-brand-border rounded-card shadow-sm">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-ocean bg-brand-offwhite px-3 py-1 rounded border border-brand-border mb-4 inline-block">
                Future Horizon
              </span>
              <h3 className="font-serif text-2xl font-bold text-brand-navy mb-4">
                {ABOUT_US_DATA.visionTitle}
              </h3>
              <p className="text-base sm:text-[17px] text-brand-slate leading-relaxedBody">
                {ABOUT_US_DATA.visionText}
              </p>
            </div>

            <div className="bg-white p-8 sm:p-10 border border-brand-border rounded-card shadow-sm">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-ocean bg-brand-offwhite px-3 py-1 rounded border border-brand-border mb-4 inline-block">
                Our Mandate
              </span>
              <h3 className="font-serif text-2xl font-bold text-brand-navy mb-4">
                {ABOUT_US_DATA.missionTitle}
              </h3>
              <p className="text-base sm:text-[17px] text-brand-slate leading-relaxedBody">
                {ABOUT_US_DATA.missionText}
              </p>
            </div>
          </div>
        </section>

        {/* Core Principles (Why Choose Us) */}
        <section className="bg-white border border-brand-border rounded-card p-8 sm:p-12 mb-16 shadow-sm">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-ocean bg-brand-offwhite px-3 py-1 rounded border border-brand-border mb-3 inline-block">
              Our Principles
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-navy mb-3">
              Why Students &amp; Parents Trust Our Guidance
            </h2>
            <p className="text-base text-brand-muted leading-relaxed">
              We operate strictly as an advisory desk without commercial recruitment promises, exaggerated placement claims, or unverified affiliations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {WHY_CHOOSE_US_DATA.map((item) => (
              <div key={item.title} className="p-6 bg-brand-offwhite/60 border border-brand-border rounded-xl">
                <div className="w-10 h-10 rounded-full bg-white border border-brand-border flex items-center justify-center text-brand-teal mb-4">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-xl font-bold text-brand-navy mb-2">
                  {item.title}
                </h3>
                <p className="text-base text-brand-slate leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Call to action */}
        <section className="bg-brand-navy text-white rounded-card p-8 sm:p-12 text-center shadow-md">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
              Explore Recognized Career Pathways
            </h2>
            <p className="text-slate-300 text-base mb-8 leading-relaxed">
              Discover the three official routes into the Merchant Navy: Diploma in Nautical Science (DNS), B.Sc. Nautical Science, and B.Tech Marine Engineering.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/pathways"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-brand-sand text-brand-navy font-bold rounded-lg hover:bg-white transition-colors"
              >
                <span>View Career Pathways</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/enquiry"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-lg border border-white/20 transition-colors"
              >
                <span>Submit an Enquiry</span>
              </Link>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
