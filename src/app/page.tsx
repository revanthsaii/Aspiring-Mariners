import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import {
  SITE_METADATA,
  ABOUT_US_DATA,
  CAREER_PATHWAYS_DATA,
  SERVICES_DATA,
  SPONSORSHIP_GUIDANCE_DATA,
  HOW_IT_WORKS_DATA,
  WHY_CHOOSE_US_DATA,
  TESTIMONIALS_CONFIG,
  FAQS_DATA,
} from "@/data/content";
import { TestimonialGallery } from "@/components/TestimonialGallery";
import { NewsletterForm } from "@/components/NewsletterForm";
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  ShieldCheck,
  CheckCircle2,
  HelpCircle,
  FileText,
  Anchor,
  Clock,
  Sparkles,
  PhoneCall,
  Mail,
  AlertTriangle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Aspiring Mariners | Merchant Navy Career Guidance & Admission Assistance",
  description:
    "Navigate Your Future. Build Your Career at Sea. Personalised, transparent career guidance for DNS, B.Sc. Nautical Science, and B.Tech Marine Engineering across South India.",
};

export default function HomePage() {
  return (
    <main id="main-content" tabIndex={-1} className="focus:outline-none overflow-x-hidden">
      
      {/* ========================================================
          1. HERO SECTION
          ======================================================== */}
      <section
        aria-label="Merchant Navy Guidance Hero"
        className="relative bg-brand-offwhite py-20 sm:py-28 lg:py-36 border-b border-brand-border/60"
      >
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            
            {/* Eyebrow Label */}
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-brand-border rounded-full text-xs font-bold uppercase tracking-wider text-brand-ocean mb-6">
              <span className="w-2 h-2 rounded-full bg-brand-teal" />
              <span>{SITE_METADATA.eyebrow}</span>
            </div>

            {/* Main Visual Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[64px] font-bold text-brand-navy tracking-tight leading-[1.12] mb-6">
              Navigate Your Future. <br className="hidden sm:inline" />
              Build Your Career at Sea.
            </h1>

            {/* Supporting Line */}
            <p className="text-lg sm:text-xl md:text-[22px] text-brand-muted leading-relaxedBody max-w-prose mb-10">
              Personalised guidance for students exploring Merchant Navy education and career pathways.
            </p>

            {/* Target Regions Pill */}
            <div className="mb-10 p-3.5 bg-white/90 border border-brand-border rounded-lg inline-block text-xs sm:text-sm text-brand-slate shadow-xs">
              <span className="font-semibold text-brand-navy">Advisory Reach:</span> Equal priority support across Tamil Nadu, Kerala, Karnataka, Andhra Pradesh, and Telangana.
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link
                href="/pathways"
                className="inline-flex items-center justify-center px-8 py-4 rounded-button bg-brand-navy text-white text-base font-semibold hover:bg-brand-ocean active:scale-[0.98] transition-all duration-150 shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-teal focus:ring-offset-2 min-h-[44px]"
              >
                <span>Explore Career Pathways</span>
                <ArrowRight className="ml-2 w-5 h-5" aria-hidden="true" />
              </Link>

              <Link
                href="/enquiry"
                className="inline-flex items-center justify-center px-8 py-4 rounded-button border border-brand-border bg-white text-brand-navy text-base font-semibold hover:bg-brand-offwhite active:scale-[0.98] transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-brand-teal min-h-[44px]"
              >
                <span>Enquire Now</span>
                <ArrowUpRight className="ml-2 w-5 h-5" aria-hidden="true" />
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================
          2. ABOUT US PREVIEW
          ======================================================== */}
      <section className="py-20 sm:py-28 bg-white border-b border-brand-border/60">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-ocean bg-brand-offwhite px-3 py-1 rounded border border-brand-border mb-4 inline-block">
                Who We Are
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-navy mb-6">
                Transparent &amp; Realistic Maritime Career Guidance
              </h2>
              <p className="text-base sm:text-lg text-brand-slate leading-relaxedBody mb-6">
                {ABOUT_US_DATA.introText}
              </p>
              <div className="p-4 bg-brand-offwhite border-l-4 border-brand-teal rounded text-sm text-brand-muted mb-8">
                <strong>Our Philosophy:</strong> Transparent guidance, honest eligibility assessments, and zero false promises regarding company recruitment or sea-time cadetship guarantees.
              </div>
              <Link
                href="/about"
                className="inline-flex items-center font-semibold text-brand-ocean hover:text-brand-navy transition-colors text-base group"
              >
                <span>Learn more about our mission and vision</span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="p-6 bg-brand-offwhite rounded-card border border-brand-border">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-ocean">Vision</span>
                <h3 className="font-serif text-xl font-bold text-brand-navy mt-1 mb-2">{ABOUT_US_DATA.visionTitle}</h3>
                <p className="text-xs sm:text-sm text-brand-slate leading-relaxed line-clamp-3">
                  {ABOUT_US_DATA.visionText}
                </p>
              </div>

              <div className="p-6 bg-brand-offwhite rounded-card border border-brand-border">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-ocean">Mission</span>
                <h3 className="font-serif text-xl font-bold text-brand-navy mt-1 mb-2">{ABOUT_US_DATA.missionTitle}</h3>
                <p className="text-xs sm:text-sm text-brand-slate leading-relaxed line-clamp-3">
                  {ABOUT_US_DATA.missionText}
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================
          3. CAREER PATHWAYS PREVIEW
          ======================================================== */}
      <section className="py-20 sm:py-28 bg-brand-offwhite border-b border-brand-border/60">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-ocean bg-white px-3 py-1 rounded border border-brand-border mb-3 inline-block">
              Launch Pathways
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-navy mb-4">
              Explore Merchant Navy Routes
            </h2>
            <p className="text-base sm:text-lg text-brand-slate leading-relaxedBody">
              Strictly focused on the three official Directorate General of Shipping pre-sea officer pathways.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {CAREER_PATHWAYS_DATA.map((pathway) => (
              <div
                key={pathway.id}
                className="bg-white border border-brand-border rounded-card p-6 sm:p-8 shadow-sm flex flex-col justify-between hover:border-brand-teal/50 transition-colors"
              >
                <div>
                  <span className="inline-block px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-ocean bg-brand-offwhite rounded border border-brand-border mb-4">
                    {pathway.code}
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-brand-navy mb-3">
                    {pathway.title}
                  </h3>
                  <p className="text-sm text-brand-slate leading-relaxed mb-6">
                    {pathway.shortOverview}
                  </p>
                  <div className="p-3 bg-brand-offwhite rounded border border-brand-border text-xs text-brand-muted mb-6">
                    {pathway.eligibilityNote}
                  </div>
                </div>

                <div className="pt-4 border-t border-brand-border space-y-3">
                  <Link
                    href={`/enquiry?pathway=${encodeURIComponent(pathway.pathwayValue)}`}
                    className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-button bg-brand-navy text-white text-xs sm:text-sm font-semibold hover:bg-brand-ocean transition-colors min-h-[44px]"
                  >
                    Enquire about {pathway.code}
                  </Link>
                  <Link
                    href="/pathways"
                    className="w-full inline-flex items-center justify-center text-xs text-brand-ocean hover:text-brand-navy font-medium py-1"
                  >
                    View course roadmap &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/pathways"
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-button border border-brand-border bg-white text-brand-navy font-semibold hover:bg-brand-offwhite transition-colors shadow-xs min-h-[44px]"
            >
              <span>Compare All 3 Pathways in Detail</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>

        </div>
      </section>

      {/* ========================================================
          4. OUR SERVICES PREVIEW
          ======================================================== */}
      <section className="py-20 sm:py-28 bg-white border-b border-brand-border/60">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-ocean bg-brand-offwhite px-3 py-1 rounded border border-brand-border mb-3 inline-block">
                Comprehensive Support
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-navy mb-3">
                Guidance at Every Stage
              </h2>
              <p className="text-base sm:text-lg text-brand-slate max-w-xl">
                From academic profile evaluation to IMU-CET prep and company sponsorship interviews.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center font-semibold text-brand-ocean hover:text-brand-navy transition-colors text-sm sm:text-base group whitespace-nowrap"
            >
              <span>View all 11 guidance services</span>
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {SERVICES_DATA.slice(0, 6).map((service) => (
              <div
                key={service.number}
                className="bg-brand-offwhite border border-brand-border rounded-card p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-sm font-bold text-brand-ocean block mb-2">
                    {service.number}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-brand-navy mb-2">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-brand-slate leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/services"
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-button bg-brand-navy text-white font-semibold hover:bg-brand-ocean transition-colors shadow-sm min-h-[44px]"
            >
              <span>Explore All 11 Services</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>

        </div>
      </section>

      {/* ========================================================
          5. SPONSORSHIP GUIDANCE PREVIEW
          ======================================================== */}
      <section className="py-20 sm:py-28 bg-brand-offwhite border-b border-brand-border/60">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-ocean bg-white px-3 py-1 rounded border border-brand-border mb-3 inline-block">
              Crucial Step
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-navy mb-4">
              Understanding Shipping Company Sponsorship
            </h2>
            <p className="text-base sm:text-lg text-brand-slate leading-relaxedBody">
              {SPONSORSHIP_GUIDANCE_DATA.introParagraph}
            </p>
          </div>

          {/* Mandatory Callout */}
          <div className="max-w-3xl mx-auto bg-white border-l-4 border-l-brand-sand border border-brand-border rounded-card p-6 sm:p-8 mb-8 shadow-sm">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-brand-sand shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold text-brand-navy mb-1">
                  Non-Guarantee Ethical Advisory Notice
                </h3>
                <p className="text-xs sm:text-sm text-brand-slate leading-relaxed">
                  {SPONSORSHIP_GUIDANCE_DATA.mandatoryCallout}
                </p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Link
              href="/sponsorship"
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-button border border-brand-border bg-white text-brand-navy font-semibold hover:bg-brand-offwhite transition-colors shadow-xs min-h-[44px]"
            >
              <span>Read Full Sponsorship Guidance</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================
          6. HOW IT WORKS PREVIEW
          ======================================================== */}
      <section className="py-20 sm:py-28 bg-white border-b border-brand-border/60">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-ocean bg-brand-offwhite px-3 py-1 rounded border border-brand-border mb-3 inline-block">
              Step-by-Step
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-navy mb-4">
              How Our Guidance Works
            </h2>
            <p className="text-base sm:text-lg text-brand-slate leading-relaxedBody">
              A 5-stage transparent process designed to give candidates and parents complete clarity.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-12">
            {HOW_IT_WORKS_DATA.map((step) => (
              <div
                key={step.stepNumber}
                className="bg-brand-offwhite border border-brand-border rounded-card p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="w-8 h-8 rounded-full bg-brand-navy text-white text-xs font-bold flex items-center justify-center mb-4">
                    {step.stepNumber}
                  </div>
                  <h3 className="font-serif text-base font-bold text-brand-navy mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs text-brand-slate leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/how-it-works"
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-button bg-brand-navy text-white font-semibold hover:bg-brand-ocean transition-colors shadow-sm min-h-[44px]"
            >
              <span>View Detailed Process Roadmap</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>

        </div>
      </section>

      {/* ========================================================
          7. STUDENT TESTIMONIALS PREVIEW
          ======================================================== */}
      <section className="py-20 sm:py-28 bg-brand-offwhite border-b border-brand-border/60">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-ocean bg-white px-3 py-1 rounded border border-brand-border mb-3 inline-block">
                Genuine Verification
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-navy mb-3">
                Student &amp; Parent Feedback
              </h2>
              <p className="text-base sm:text-lg text-brand-slate max-w-xl">
                Real WhatsApp messages from candidates guided through entrance examinations and sponsorship cycles.
              </p>
            </div>
            <Link
              href="/testimonials"
              className="inline-flex items-center font-semibold text-brand-ocean hover:text-brand-navy transition-colors text-sm sm:text-base group whitespace-nowrap"
            >
              <span>Browse all testimonials</span>
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <TestimonialGallery testimonials={TESTIMONIALS_CONFIG} />

          <div className="mt-12 text-center">
            <Link
              href="/testimonials"
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-button border border-brand-border bg-white text-brand-navy font-semibold hover:bg-brand-offwhite transition-colors shadow-xs min-h-[44px]"
            >
              <span>View Testimonial Details &amp; Privacy Notice</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>

        </div>
      </section>

      {/* ========================================================
          8. FAQS PREVIEW
          ======================================================== */}
      <section className="py-20 sm:py-28 bg-white border-b border-brand-border/60">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-ocean bg-brand-offwhite px-3 py-1 rounded border border-brand-border mb-3 inline-block">
              Got Questions?
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-navy mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-base sm:text-lg text-brand-slate leading-relaxedBody">
              Quick answers to the most common questions from students and parents.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4 mb-12">
            {FAQS_DATA.slice(0, 3).map((faq) => (
              <div
                key={faq.id}
                className="bg-brand-offwhite border border-brand-border rounded-card p-6"
              >
                <span className="text-xs font-bold uppercase tracking-wider text-brand-ocean block mb-1">
                  {faq.topic}
                </span>
                <h3 className="font-serif text-lg font-bold text-brand-navy mb-2">
                  {faq.question}
                </h3>
                <p className="text-xs sm:text-sm text-brand-slate leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/faqs"
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-button bg-brand-navy text-white font-semibold hover:bg-brand-ocean transition-colors shadow-sm min-h-[44px]"
            >
              <span>View All Frequently Asked Questions</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>

        </div>
      </section>

      {/* ========================================================
          9. ENQUIRY CTA & NEWSLETTER
          ======================================================== */}
      <section className="py-20 sm:py-28 bg-brand-offwhite border-b border-brand-border/60">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Main Enquiry Callout Box */}
          <div className="bg-brand-navy text-white rounded-card p-8 sm:p-14 mb-16 shadow-lg text-center max-w-4xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-sand bg-white/10 px-3 py-1 rounded inline-block mb-4">
              Begin Your Maritime Journey
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Ready to Discuss Your Merchant Navy Future?
            </h2>
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxedBody mb-8">
              Submit your academic details to receive a free, realistic eligibility review and consultation from our guidance advisors.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/enquiry"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-button bg-brand-teal text-white text-base font-semibold hover:bg-brand-teal/90 transition-colors shadow-sm min-h-[44px]"
              >
                <span>Submit Student Enquiry</span>
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-button border border-white/20 bg-white/10 text-white text-base font-semibold hover:bg-white/20 transition-colors min-h-[44px]"
              >
                <span>Contact Guidance Desk</span>
              </Link>
            </div>
          </div>

          {/* Newsletter Subscription Box */}
          <div className="max-w-2xl mx-auto bg-white border border-brand-border rounded-card p-6 sm:p-10 shadow-sm">
            <div className="text-center mb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-ocean">Stay Updated</span>
              <h3 className="font-serif text-2xl font-bold text-brand-navy mt-1 mb-2">
                Merchant Navy Admission Notifications
              </h3>
              <p className="text-xs sm:text-sm text-brand-slate">
                Subscribe to receive verified updates regarding IMU-CET exam schedules, shipping company sponsorship calendars, and DG Shipping notifications.
              </p>
            </div>
            <NewsletterForm />
          </div>

        </div>
      </section>

    </main>
  );
}
