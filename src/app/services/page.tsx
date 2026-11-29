import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ServiceItem } from "@/components/ServiceItem";
import { SERVICES_DATA } from "@/data/content";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Services | Aspiring Mariners",
  description:
    "Comprehensive Merchant Navy career guidance services: eligibility assessment, DNS & B.Sc sponsorship guidance, B.Tech admissions, and IMU-CET preparation.",
};

export default function ServicesPage() {
  return (
    <div className="bg-brand-offwhite min-h-screen">
      <PageHeader
        eyebrow="Comprehensive Assistance"
        title="Our Guidance Services"
        description="Methodical, end-to-end support designed to demystify shipping company examinations, DG Shipping regulations, and maritime college admissions."
        breadcrumbCurrent="Services"
      />

      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        
        {/* Intro Overview */}
        <div className="bg-white border border-brand-border rounded-card p-8 sm:p-10 mb-12 shadow-sm max-w-3xl">
          <h2 className="font-serif text-2xl font-bold text-brand-navy mb-4">
            Structured Support for Every Phase of Admission
          </h2>
          <p className="text-base sm:text-[17px] text-brand-slate leading-relaxed mb-4">
            Navigating Merchant Navy admissions involves multiple stakeholders: the Indian Maritime University (IMU), Directorate General of Shipping (DG Shipping), accredited training colleges, and commercial shipping company HR departments.
          </p>
          <p className="text-base text-brand-muted leading-relaxed">
            Our 11 core services are structured to guide students and parents through each specific milestone with total clarity.
          </p>
        </div>

        {/* 11 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 mb-16">
          {SERVICES_DATA.map((service) => (
            <ServiceItem key={service.number} item={service} />
          ))}
        </div>

        {/* Service Methodology */}
        <section className="bg-white border border-brand-border rounded-card p-8 sm:p-12 mb-16 shadow-sm">
          <div className="max-w-3xl">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-navy mb-4">
              What Sets Our Service Apart
            </h2>
            <div className="space-y-4 text-base text-brand-slate">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-teal flex-shrink-0 mt-0.5" />
                <p>
                  <strong>No Hidden Guarantees:</strong> We clearly communicate what candidates must achieve on their own merit through entrance tests and physical fitness.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-teal flex-shrink-0 mt-0.5" />
                <p>
                  <strong>Family-Centered Counseling:</strong> Parents participate in calls and review sessions so the entire family understands costs, timelines, and seafaring lifestyle.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-teal flex-shrink-0 mt-0.5" />
                <p>
                  <strong>Regional Accessibility:</strong> Direct guidance provided across Tamil Nadu, Kerala, Karnataka, Andhra Pradesh, and Telangana with equal priority.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Call to action */}
        <section className="bg-brand-navy text-white rounded-card p-8 sm:p-12 text-center shadow-md">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
              Ready to Begin Your Eligibility Assessment?
            </h2>
            <p className="text-slate-300 text-base mb-8 leading-relaxed">
              Submit your basic contact and academic information. An advisor will contact you for a personalized profile review.
            </p>
            <Link
              href="/enquiry"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand-sand text-brand-navy font-bold rounded-lg hover:bg-white transition-colors min-h-[48px]"
            >
              <span>Submit an Enquiry</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

      </div>
    </div>
  );
}
