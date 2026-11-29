import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { TestimonialGallery } from "@/components/TestimonialGallery";
import { TESTIMONIALS_CONFIG } from "@/data/content";
import { ShieldCheck, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Testimonials | Aspiring Mariners",
  description:
    "Read authentic WhatsApp feedback and messages from students and parents who completed guidance sessions with Aspiring Mariners.",
};

export default function TestimonialsPage() {
  return (
    <div className="bg-brand-offwhite min-h-screen">
      <PageHeader
        eyebrow="Verified Feedback"
        title="Student &amp; Parent Feedback"
        description="Authentic WhatsApp messages from candidates and families who underwent our Merchant Navy career guidance and admission sessions."
        breadcrumbCurrent="Testimonials"
      />

      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        
        {/* Verification Policy Banner */}
        <div className="bg-white border border-brand-border rounded-card p-6 sm:p-8 mb-12 shadow-sm">
          <div className="flex items-start gap-4">
            <ShieldCheck className="w-6 h-6 text-brand-teal flex-shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="font-serif text-lg font-bold text-brand-navy mb-1">
                Authenticity &amp; Privacy Standards
              </h2>
              <p className="text-sm text-brand-slate leading-relaxed">
                In strict adherence to ethical standards, all testimonials displayed below are genuine WhatsApp message screenshots. In compliance with candidate confidentiality and data privacy guidelines, mobile phone numbers, profile images, and identifying details are obscured unless explicit authorization has been granted.
              </p>
            </div>
          </div>
        </div>

        {/* Testimonials Gallery Grid + Lightbox */}
        <section className="mb-16">
          <TestimonialGallery testimonials={TESTIMONIALS_CONFIG} />
        </section>

        {/* Call to action */}
        <section className="bg-brand-navy text-white rounded-card p-8 sm:p-12 text-center shadow-md">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
              Experience the Same Clarity &amp; Transparency
            </h2>
            <p className="text-slate-300 text-base mb-8 leading-relaxed">
              Have questions about your eligibility or entrance exam roadmaps? Speak directly with our advisory desk.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/enquiry"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand-sand text-brand-navy font-bold rounded-lg hover:bg-white transition-colors min-h-[48px]"
              >
                <span>Submit an Enquiry</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/faqs"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-lg border border-white/20 transition-colors min-h-[48px]"
              >
                <span>Read FAQs</span>
              </Link>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
