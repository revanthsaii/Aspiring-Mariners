"use client";

import React, { useState } from "react";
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
import { SectionHeading } from "@/components/SectionHeading";
import { PathwayCard } from "@/components/PathwayCard";
import { ServiceItem } from "@/components/ServiceItem";
import { Stepper } from "@/components/Stepper";
import { TestimonialGallery } from "@/components/TestimonialGallery";
import { Accordion } from "@/components/Accordion";
import { EnquiryForm } from "@/components/EnquiryForm";
import { NewsletterForm } from "@/components/NewsletterForm";
import { ScrollReveal } from "@/components/ScrollReveal";
import {
  ArrowDown,
  ArrowUpRight,
  ShieldAlert,
  CheckCircle2,
  PhoneCall,
  Mail,
  MapPin,
} from "lucide-react";

export default function HomePage() {
  const [selectedPathway, setSelectedPathway] = useState<string>("");

  const handlePathwaySelect = (pathway: string) => {
    setSelectedPathway(pathway);
  };

  return (
    <main id="main-content" tabIndex={-1} className="focus:outline-none">
      
      {/* ========================================================
          1. HERO SECTION
          Typography-only composition, generous whitespace, large serif headline.
          No image, illustration, or wave motif.
          Background: Off-white (#F4F7F9)
          ======================================================== */}
      <section
        id="hero"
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

            {/* Main Visual Headline (Very large serif visual focus) */}
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[64px] font-bold text-brand-navy tracking-tight leading-[1.12] mb-6">
              Navigate Your Future. <br className="hidden sm:inline" />
              Build Your Career at Sea.
            </h1>

            {/* Supporting Line */}
            <p className="text-lg sm:text-xl md:text-[22px] text-brand-muted leading-relaxedBody max-w-prose mb-10">
              Personalised guidance for students exploring Merchant Navy education and career pathways.
            </p>

            {/* Target Regions Pill (Equal priority across South India) */}
            <div className="mb-10 p-3.5 bg-white/80 border border-brand-border rounded-lg inline-block text-xs sm:text-sm text-brand-slate">
              <span className="font-semibold text-brand-navy">Advisory Reach:</span> Equal priority support across Tamil Nadu, Kerala, Karnataka, Andhra Pradesh, and Telangana.
            </div>

            {/* CTA Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a
                href="#pathways"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 text-base font-semibold text-white bg-brand-navy hover:bg-brand-ocean active:scale-[0.98] rounded-lg shadow-sm transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal"
              >
                <span>Explore Career Pathways</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#enquiry"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 text-base font-semibold text-brand-navy bg-white hover:bg-slate-100/80 active:scale-[0.98] border border-brand-border rounded-lg transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal"
              >
                <span>Enquire Now</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================
          2. ABOUT US SECTION
          Short intro, then Vision and Mission as two clean text blocks.
          Uses approved content placeholders. No invented facts.
          Background: Pure White (#FFFFFF)
          ======================================================== */}
      <section
        id="about"
        aria-label="About Aspiring Mariners"
        className="bg-white py-24 sm:py-32 border-b border-brand-border/60"
      >
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Who We Are"
              title={ABOUT_US_DATA.sectionTitle}
              subtitle={ABOUT_US_DATA.sectionSubtitle}
              withDivider
            />

            {/* Main Intro */}
            <div className="max-w-3xl mb-12">
              <p className="text-lg sm:text-[19px] text-brand-slate leading-relaxedBody mb-4">
                {ABOUT_US_DATA.introText}
              </p>
              {/* Clearly marked placeholder for business-approved text */}
              <div className="p-4 bg-brand-offwhite rounded-lg border-l-4 border-brand-sand text-xs text-brand-muted">
                <strong>Editorial Note:</strong> {ABOUT_US_DATA.approvedAboutTextPlaceholder}
              </div>
            </div>

            {/* Vision and Mission as two clean, structured text blocks */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
              {/* Vision Card */}
              <div className="p-8 bg-brand-offwhite border border-brand-border rounded-card">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-ocean bg-white px-2.5 py-1 rounded border border-brand-border mb-4 inline-block">
                  Future Horizon
                </span>
                <h3 className="font-serif text-2xl font-bold text-brand-navy mb-3">
                  {ABOUT_US_DATA.visionTitle}
                </h3>
                <p className="text-base sm:text-[17px] text-brand-slate leading-relaxedBody">
                  {ABOUT_US_DATA.visionText}
                </p>
              </div>

              {/* Mission Card */}
              <div className="p-8 bg-brand-offwhite border border-brand-border rounded-card">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-ocean bg-white px-2.5 py-1 rounded border border-brand-border mb-4 inline-block">
                  Our Mandate
                </span>
                <h3 className="font-serif text-2xl font-bold text-brand-navy mb-3">
                  {ABOUT_US_DATA.missionTitle}
                </h3>
                <p className="text-base sm:text-[17px] text-brand-slate leading-relaxedBody">
                  {ABOUT_US_DATA.missionText}
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ========================================================
          3. CAREER PATHWAYS (LAUNCH PATHWAYS ONLY)
          Three consistent text-led cards: DNS, B.Sc. NS, B.Tech ME.
          No ETO, GME, GP Rating.
          Clicking CTA scrolls to form and pre-selects pathway!
          Background: Off-white (#F4F7F9)
          ======================================================== */}
      <section
        id="pathways"
        aria-label="Merchant Navy Launch Pathways"
        className="bg-brand-offwhite py-24 sm:py-32 border-b border-brand-border/60"
      >
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Launch Career Routes"
              title="Career Pathways"
              subtitle="Explore the three recognized entry routes into the Merchant Navy for high school and collegiate candidates. Each pathway offers distinct academic durations, operational roles, and certification timelines."
              withDivider
            />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {CAREER_PATHWAYS_DATA.map((pathway) => (
                <PathwayCard
                  key={pathway.id}
                  pathway={pathway}
                  onSelectPathway={handlePathwaySelect}
                />
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ========================================================
          4. OUR SERVICES SECTION
          Clean grid of 11 items, each with 1-line plain-English description.
          IMU-CET expanded on first use.
          Background: Pure White (#FFFFFF)
          ======================================================== */}
      <section
        id="services"
        aria-label="Guidance Services"
        className="bg-white py-24 sm:py-32 border-b border-brand-border/60"
      >
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Comprehensive Assistance"
              title="Our Services"
              subtitle="From initial career discovery to final college admission, our advisors provide methodical, end-to-end guidance tailored to every student's individual background."
              withDivider
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
              {SERVICES_DATA.map((service) => (
                <ServiceItem key={service.number} item={service} />
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ========================================================
          5. SPONSORSHIP GUIDANCE SECTION
          Plain, responsible explanation with mandatory callout.
          Background: Off-white (#F4F7F9)
          ======================================================== */}
      <section
        id="sponsorship"
        aria-label="Maritime Sponsorship Guidance"
        className="bg-brand-offwhite py-24 sm:py-32 border-b border-brand-border/60"
      >
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Crucial Knowledge"
              title={SPONSORSHIP_GUIDANCE_DATA.sectionTitle}
              subtitle={SPONSORSHIP_GUIDANCE_DATA.sectionSubtitle}
              withDivider
            />

            <div className="max-w-3xl space-y-8">
              {/* Concept Intro */}
              <p className="text-lg sm:text-[19px] text-brand-slate leading-relaxedBody">
                {SPONSORSHIP_GUIDANCE_DATA.introParagraph}
              </p>

              {/* Two key explanation blocks */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                {SPONSORSHIP_GUIDANCE_DATA.preparationDetails.map((block) => (
                  <div
                    key={block.title}
                    className="p-6 bg-white border border-brand-border rounded-card"
                  >
                    <h3 className="font-serif text-xl font-bold text-brand-navy mb-2">
                      {block.title}
                    </h3>
                    <p className="text-base text-brand-slate leading-relaxedBody">
                      {block.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* MANDATORY STRICT CALLOUT BOX PER BRIEF */}
              <div
                role="note"
                className="p-6 sm:p-8 bg-white border-2 border-brand-sand/70 rounded-card shadow-sm mt-8"
              >
                <div className="flex items-start gap-4">
                  <ShieldAlert className="w-7 h-7 text-brand-sand flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-brand-navy mb-2">
                      Official Advisory Notice &amp; Disclaimer
                    </h4>
                    <p className="text-base sm:text-[17px] text-brand-slate font-medium leading-relaxedBody">
                      {SPONSORSHIP_GUIDANCE_DATA.mandatoryCallout}
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ========================================================
          6. HOW IT WORKS SECTION
          Five numbered steps with large numerals.
          One short sentence per step. No guarantee language.
          Background: Pure White (#FFFFFF)
          ======================================================== */}
      <section
        id="how-it-works"
        aria-label="Guidance Workflow Steps"
        className="bg-white py-24 sm:py-32 border-b border-brand-border/60"
      >
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Step-by-Step Pathway"
              title="How It Works"
              subtitle="A structured, transparent roadmap from your first enquiry to official college admission."
              withDivider
            />

            <Stepper steps={HOW_IT_WORKS_DATA} />
          </ScrollReveal>
        </div>
      </section>

      {/* ========================================================
          7. WHY CHOOSE US SECTION
          3-4 verified strengths only.
          No statistics, rankings, affiliations or "best" claims.
          Background: Off-white (#F4F7F9)
          ======================================================== */}
      <section
        id="why-choose-us"
        aria-label="Why Choose Aspiring Mariners"
        className="bg-brand-offwhite py-24 sm:py-32 border-b border-brand-border/60"
      >
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Core Principles"
              title="Why Choose Us"
              subtitle="We prioritise transparent facts, individual attention, and ethical advisory practices over exaggerated marketing claims."
              withDivider
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
              {WHY_CHOOSE_US_DATA.map((item) => (
                <div
                  key={item.title}
                  className="p-8 bg-white border border-brand-border rounded-card hover:border-brand-ocean/40 transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-brand-offwhite border border-brand-border flex items-center justify-center text-brand-teal mb-4">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-brand-navy mb-2">
                    {item.title}
                  </h3>
                  <p className="text-base sm:text-[17px] text-brand-slate leading-relaxedBody">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ========================================================
          8. STUDENT TESTIMONIALS (THE ONLY IMAGE SECTION)
          Authentic WhatsApp screenshots config array.
          No rewritten text, no video, no written card clutter.
          Accessible Lightbox modal.
          Background: Pure White (#FFFFFF)
          ======================================================== */}
      <section
        id="testimonials"
        aria-label="WhatsApp Feedback from Students and Parents"
        className="bg-white py-24 sm:py-32 border-b border-brand-border/60"
      >
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Verified Feedback"
              title="Student &amp; Parent Feedback"
              subtitle="Genuine WhatsApp conversations from candidates and families who underwent our career guidance sessions. Click any screenshot to open the high-resolution lightbox viewer."
              withDivider
            />

            <TestimonialGallery testimonials={TESTIMONIALS_CONFIG} />
          </ScrollReveal>
        </div>
      </section>

      {/* ========================================================
          9. FAQS SECTION
          Accessible accordion with required topics and placeholder answers.
          Background: Off-white (#F4F7F9)
          ======================================================== */}
      <section
        id="faqs"
        aria-label="Frequently Asked Questions"
        className="bg-brand-offwhite py-24 sm:py-32 border-b border-brand-border/60"
      >
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Common Questions"
              title="Frequently Asked Questions"
              subtitle="Clear answers to foundational questions about Merchant Navy eligibility, admissions, IMU-CET, and shipping company sponsorships."
              withDivider
              center
            />

            <Accordion items={FAQS_DATA} />
          </ScrollReveal>
        </div>
      </section>

      {/* ========================================================
          10. STUDENT ENQUIRY FORM SECTION
          Full Name, Phone Number, Interested Pathway (pre-selected if chosen above).
          Validations, accessible errors, honeypot, DB storage, email notification.
          Background: Pure White (#FFFFFF)
          ======================================================== */}
      <section
        id="enquiry"
        aria-label="Student Guidance Enquiry Form"
        className="bg-white py-24 sm:py-32 border-b border-brand-border/60"
      >
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Connect With An Advisor"
              title="Start Your Merchant Navy Journey"
              subtitle="Fill out the short form below to check your eligibility and receive dedicated guidance for your Merchant Navy admission."
              withDivider
              center
            />

            <EnquiryForm
              selectedPathway={selectedPathway}
              onPathwayChange={setSelectedPathway}
            />
          </ScrollReveal>
        </div>
      </section>

      {/* ========================================================
          11. EMAIL NEWSLETTER SECTION
          Concise copy, single email field, unchecked consent checkbox.
          Background: Off-white (#F4F7F9)
          ======================================================== */}
      <section
        id="newsletter"
        aria-label="Email Newsletter Subscription"
        className="bg-brand-offwhite py-20 sm:py-28 border-b border-brand-border/60"
      >
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <NewsletterForm />
          </ScrollReveal>
        </div>
      </section>

      {/* ========================================================
          12. CONTACT SECTION (DIRECTLY ABOVE FOOTER)
          Official contact details strictly as PLAIN TEXT per brief rules.
          NO WhatsApp integration of any kind: no click-to-chat links, no floating button,
          no chatbot, no WhatsApp CTA, and no tel:/link wrapping of the WhatsApp number!
          Background: Pure White (#FFFFFF)
          ======================================================== */}
      <section
        id="contact"
        aria-label="Official Business Contact Information"
        className="bg-white py-20 sm:py-28"
      >
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Official Contact"
              title="Guidance Desk &amp; Communication"
              subtitle="Have questions about eligibility or entrance timelines? Reach out directly to our advisory desk."
              withDivider
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl">
              
              {/* Email Contact (Plain Text Only) */}
              <div className="p-7 bg-brand-offwhite border border-brand-border rounded-card">
                <div className="w-10 h-10 rounded-full bg-white border border-brand-border flex items-center justify-center text-brand-ocean mb-4">
                  <Mail className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg font-bold text-brand-navy mb-1">
                  Official Email
                </h3>
                <p className="text-xs text-brand-muted mb-3">
                  For formal queries and documentation review
                </p>
                <div className="font-mono text-sm text-brand-navy font-semibold select-all bg-white p-2.5 rounded border border-brand-border">
                  {SITE_METADATA.officialEmailPlaceholder}
                </div>
              </div>

              {/* WhatsApp Contact (STRICTLY PLAIN TEXT ONLY - NO LINKS, NO wa.me, NO tel:) */}
              <div className="p-7 bg-brand-offwhite border border-brand-border rounded-card">
                <div className="w-10 h-10 rounded-full bg-white border border-brand-border flex items-center justify-center text-brand-ocean mb-4">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg font-bold text-brand-navy mb-1">
                  Official WhatsApp Number
                </h3>
                <p className="text-xs text-brand-muted mb-3">
                  Text communication &amp; document exchange desk
                </p>
                <div className="font-mono text-sm text-brand-navy font-semibold select-all bg-white p-2.5 rounded border border-brand-border">
                  {SITE_METADATA.officialWhatsAppPlaceholder}
                </div>
                <p className="text-[11px] text-brand-muted mt-2">
                  * Saved as plain text. Copy number into your phone contacts.
                </p>
              </div>

              {/* Regional Guidance Desk */}
              <div className="p-7 bg-brand-offwhite border border-brand-border rounded-card">
                <div className="w-10 h-10 rounded-full bg-white border border-brand-border flex items-center justify-center text-brand-ocean mb-4">
                  <MapPin className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg font-bold text-brand-navy mb-1">
                  Regional Advisory Desk
                </h3>
                <p className="text-xs text-brand-muted mb-3">
                  Serving students across South India
                </p>
                <div className="text-xs text-brand-slate bg-white p-2.5 rounded border border-brand-border leading-relaxed">
                  {SITE_METADATA.officialOfficeLocationPlaceholder}
                </div>
              </div>

            </div>
          </ScrollReveal>
        </div>
      </section>

    </main>
  );
}
