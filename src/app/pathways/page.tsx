import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { CAREER_PATHWAYS_DATA } from "@/data/content";
import { ArrowRight, Compass, ShieldAlert } from "lucide-react";

export const metadata: Metadata = {
  title: "Career Pathways | Aspiring Mariners",
  description:
    "Explore the three official Merchant Navy launch pathways: Diploma in Nautical Science (DNS), B.Sc. Nautical Science, and B.Tech Marine Engineering.",
};

export default function PathwaysPage() {
  return (
    <div className="bg-brand-offwhite min-h-screen">
      <PageHeader
        eyebrow="Launch Career Routes"
        title="Merchant Navy Career Pathways"
        description="Comprehensive breakdown of the three recognized entry routes for Class 10–12, 12th-pass, droppers, and diploma candidates seeking careers at sea."
        breadcrumbCurrent="Career Pathways"
      />

      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        
        {/* Advisory Context Notice */}
        <div className="bg-white border border-brand-border rounded-card p-6 sm:p-8 mb-12 shadow-sm">
          <div className="flex items-start gap-4">
            <Compass className="w-6 h-6 text-brand-ocean flex-shrink-0 mt-1" aria-hidden="true" />
            <div>
              <h2 className="font-serif text-xl font-bold text-brand-navy mb-2">
                Understanding Deck Officer vs. Marine Engineer Routes
              </h2>
              <p className="text-base text-brand-slate leading-relaxed">
                The Merchant Navy offers two distinct operational branches: the <strong>Deck Department</strong> (responsible for navigation, vessel safety, and cargo operations via DNS or B.Sc. Nautical Science) and the <strong>Engine Department</strong> (responsible for propulsion machinery, electrical systems, and maintenance via B.Tech Marine Engineering).
              </p>
            </div>
          </div>
        </div>

        {/* 3 Career Pathway Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {CAREER_PATHWAYS_DATA.map((pathway) => (
            <div
              key={pathway.id}
              className="flex flex-col justify-between bg-white border border-brand-border rounded-card p-7 sm:p-9 shadow-sm hover:border-brand-ocean/40 transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-block px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-navy bg-brand-offwhite border border-brand-border rounded-md">
                    {pathway.code}
                  </span>
                  <span className="text-xs text-brand-muted font-medium">Launch Pathway</span>
                </div>

                <h3 className="font-serif text-2xl font-bold text-brand-navy mb-4 leading-snug">
                  {pathway.title}
                </h3>

                <div className="mb-4 pb-4 border-b border-brand-border">
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-muted mb-1">
                    Course Overview
                  </p>
                  <p className="text-[17px] text-brand-slate leading-relaxedBody">
                    {pathway.shortOverview}
                  </p>
                </div>

                <div className="mb-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-muted mb-1">
                    Career Route &amp; Progression
                  </p>
                  <p className="text-[17px] text-brand-slate leading-relaxedBody">
                    {pathway.routeDescription}
                  </p>
                </div>

                <div className="mb-4 p-3.5 bg-brand-offwhite rounded-lg border-l-4 border-brand-teal text-xs text-brand-muted leading-relaxed">
                  <span className="font-semibold text-brand-navy">Note: </span>
                  {pathway.eligibilityNote}
                </div>

                <div className="text-[11px] text-brand-muted/80 mb-6 italic">
                  {pathway.sourceLastUpdated}
                </div>
              </div>

              <div>
                <Link
                  href={`/enquiry?pathway=${encodeURIComponent(pathway.pathwayValue)}`}
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 py-3 px-4 text-base font-semibold text-brand-navy bg-brand-offwhite hover:bg-brand-navy hover:text-white border border-brand-border rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal"
                >
                  <span>{pathway.ctaText}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Sponsorship advisory callout box */}
        <section className="p-8 bg-white border-2 border-brand-sand/70 rounded-card shadow-sm mb-16">
          <div className="flex items-start gap-4">
            <ShieldAlert className="w-7 h-7 text-brand-sand flex-shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-brand-navy mb-2">
                Mandatory Sponsorship Notice
              </h3>
              <p className="text-base text-brand-slate leading-relaxed mb-4">
                Aspiring Mariners strongly advises securing a verified shipping company sponsorship before joining pre-sea training. Sponsorship provides guaranteed onboard cadet berths immediately following institute course completion.
              </p>
              <Link
                href="/sponsorship"
                className="text-sm font-bold text-brand-ocean underline hover:text-brand-navy inline-flex items-center gap-1.5"
              >
                <span>Read our complete Sponsorship Guidance &amp; Preparation Guide</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
