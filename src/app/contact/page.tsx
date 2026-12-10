import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { SITE_METADATA } from "@/data/content";
import { Mail, Phone, MapPin, Globe, Clock, ArrowRight, ShieldCheck, Compass } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Guidance Desk | Aspiring Mariners",
  description:
    "Connect with the Aspiring Mariners career guidance desk. Transparent, verified Merchant Navy advisory across Tamil Nadu, Kerala, Karnataka, Andhra Pradesh, and Telangana.",
};

export default function ContactPage() {
  return (
    <div className="bg-brand-offwhite min-h-screen">
      <PageHeader
        eyebrow="Merchant Navy Advisory"
        title="Contact Guidance Desk"
        description="Have questions regarding eligibility, sponsorship examinations, or maritime admissions? Get in touch with our career advisors."
        breadcrumbCurrent="Contact"
      />

      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        
        {/* Equal Regional Focus Banner */}
        <div className="bg-white border border-brand-border rounded-card p-6 sm:p-8 mb-12 shadow-sm">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Compass className="w-6 h-6 text-brand-ocean shrink-0" />
              <div>
                <h2 className="font-extrabold text-brand-navy text-base sm:text-lg">
                  Regional Advisory Scope
                </h2>
                <p className="text-sm text-brand-slate">
                  {SITE_METADATA.targetRegions}
                </p>
              </div>
            </div>
            <p className="text-xs text-brand-muted max-w-sm">
              We provide equitable, direct counseling support to candidates and families across all five southern states without regional bias.
            </p>
          </div>
        </div>

        {/* Contact Methods Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          
          {/* Email Card */}
          <div className="bg-white border border-brand-border rounded-card p-8 shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-full bg-brand-offwhite text-brand-ocean flex items-center justify-center mb-6 border border-brand-border">
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-extrabold text-brand-navy mb-2">
                Official Email Desk
              </h3>
              <p className="text-sm text-brand-muted mb-4">
                For formal enquiries, document verification queries, and advisory requests:
              </p>
              {/* Plain text display strictly mandated by brief */}
              <div className="p-4 bg-brand-offwhite rounded border border-brand-border font-mono text-sm text-brand-navy font-semibold select-all break-all">
                {SITE_METADATA.officialEmailPlaceholder}
              </div>
            </div>
            <p className="text-xs text-brand-muted mt-6 pt-4 border-t border-brand-border">
              Expected response: within 24 to 48 business hours.
            </p>
          </div>

          {/* WhatsApp / Phone Card */}
          <div className="bg-white border border-brand-border rounded-card p-8 shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-full bg-brand-offwhite text-brand-ocean flex items-center justify-center mb-6 border border-brand-border">
                <Phone className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-extrabold text-brand-navy mb-2">
                WhatsApp &amp; Support Line
              </h3>
              <p className="text-sm text-brand-muted mb-4">
                Direct text line for candidate and parent questions:
              </p>
              {/* Plain text display strictly mandated by brief - NO wa.me or tel links */}
              <div className="p-4 bg-brand-offwhite rounded border border-brand-border font-mono text-sm text-brand-navy font-semibold select-all">
                {SITE_METADATA.officialWhatsAppPlaceholder}
              </div>
            </div>
            <p className="text-xs text-brand-muted mt-6 pt-4 border-t border-brand-border">
              Please save the number and message us on WhatsApp with your query.
            </p>
          </div>

          {/* Guidance Desk Location Card */}
          <div className="bg-white border border-brand-border rounded-card p-8 shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-full bg-brand-offwhite text-brand-ocean flex items-center justify-center mb-6 border border-brand-border">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-extrabold text-brand-navy mb-2">
                Guidance Desk
              </h3>
              <p className="text-sm text-brand-muted mb-4">
                Serving South Indian maritime applicants:
              </p>
              <div className="p-4 bg-brand-offwhite rounded border border-brand-border text-xs text-brand-navy leading-relaxed">
                {SITE_METADATA.officialOfficeLocationPlaceholder}
              </div>
            </div>
            <p className="text-xs text-brand-muted mt-6 pt-4 border-t border-brand-border">
              In-person sessions scheduled strictly by prior appointment.
            </p>
          </div>

        </div>

        {/* Advisory Working Hours & Official Channels */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          
          <div className="bg-white border border-brand-border rounded-card p-8 shadow-sm">
            <h3 className="text-xl font-extrabold text-brand-navy mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5 text-brand-ocean" />
              Advisory Desk Hours
            </h3>
            <ul className="space-y-3 text-sm text-brand-slate">
              <li className="flex justify-between py-2 border-b border-brand-border">
                <span className="font-medium">Monday – Friday</span>
                <span className="font-semibold text-brand-navy">09:30 AM – 06:30 PM IST</span>
              </li>
              <li className="flex justify-between py-2 border-b border-brand-border">
                <span className="font-medium">Saturday</span>
                <span className="font-semibold text-brand-navy">10:00 AM – 04:00 PM IST</span>
              </li>
              <li className="flex justify-between py-2">
                <span className="font-medium">Sunday &amp; Public Holidays</span>
                <span className="text-brand-muted">Closed for consultations</span>
              </li>
            </ul>
            <p className="text-xs text-brand-muted mt-4">
              Enquiries received over weekends are responded to on the following working day.
            </p>
          </div>

          <div className="bg-white border border-brand-border rounded-card p-8 shadow-sm">
            <h3 className="text-xl font-extrabold text-brand-navy mb-4 flex items-center gap-2">
              <Globe className="w-5 h-5 text-brand-ocean" />
              Official Online Presence
            </h3>
            <p className="text-sm text-brand-slate mb-6">
              Follow our official media channels for maritime admission announcements, exam schedules, and industry updates.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SITE_METADATA.officialSocials.linkedin && (
                <a
                  href={SITE_METADATA.officialSocials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded border border-brand-border text-center text-xs font-semibold text-brand-navy hover:bg-brand-offwhite transition-colors min-h-[44px] flex items-center justify-center"
                >
                  LinkedIn
                </a>
              )}
              {SITE_METADATA.officialSocials.instagram && (
                <a
                  href={SITE_METADATA.officialSocials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded border border-brand-border text-center text-xs font-semibold text-brand-navy hover:bg-brand-offwhite transition-colors min-h-[44px] flex items-center justify-center"
                >
                  Instagram (@aspiringmariners)
                </a>
              )}
              {SITE_METADATA.officialSocials.facebook && (
                <a
                  href={SITE_METADATA.officialSocials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded border border-brand-border text-center text-xs font-semibold text-brand-navy hover:bg-brand-offwhite transition-colors min-h-[44px] flex items-center justify-center"
                >
                  Facebook
                </a>
              )}
              {SITE_METADATA.officialSocials.linktree && (
                <a
                  href={SITE_METADATA.officialSocials.linktree}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded border border-brand-border text-center text-xs font-semibold text-brand-navy hover:bg-brand-offwhite transition-colors min-h-[44px] flex items-center justify-center"
                >
                  Linktree
                </a>
              )}
            </div>
          </div>

        </div>

        {/* Submit Enquiry Alternate Action */}
        <div className="bg-white border border-brand-border rounded-card p-8 sm:p-12 text-center shadow-sm">
          <div className="max-w-xl mx-auto">
            <ShieldCheck className="w-10 h-10 text-brand-teal mx-auto mb-4" />
            <h3 className="text-2xl font-extrabold text-brand-navy mb-3">
              Prefer a Structured Profile Callback?
            </h3>
            <p className="text-sm sm:text-base text-brand-slate leading-relaxed mb-6">
              Submitting your academic marks and target pathway in advance helps our advisors review your eligibility thoroughly prior to speaking with you.
            </p>
            <Link
              href="/enquiry"
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-button bg-brand-navy text-white text-base font-semibold hover:bg-brand-ocean transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-teal focus:ring-offset-2 min-h-[44px]"
            >
              Open Student Enquiry Form
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
