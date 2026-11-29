"use client";

import React from "react";
import { PathwayInfo } from "@/types";
import { ArrowRight, Compass } from "lucide-react";

interface PathwayCardProps {
  pathway: PathwayInfo;
  onSelectPathway: (pathwayName: string) => void;
}

export function PathwayCard({ pathway, onSelectPathway }: PathwayCardProps) {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onSelectPathway(pathway.pathwayValue);
    const formElement = document.getElementById("enquiry");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="flex flex-col justify-between bg-white border border-brand-border rounded-card p-7 sm:p-9 transition-all duration-200 hover:border-brand-ocean/40 hover:shadow-md">
      <div>
        {/* Pathway Code Badge */}
        <div className="flex items-center justify-between mb-4">
          <span className="inline-block px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-navy bg-brand-offwhite border border-brand-border rounded-md">
            {pathway.code}
          </span>
          <span className="text-xs text-brand-muted font-medium">Launch Pathway</span>
        </div>

        {/* Pathway Title */}
        <h3 className="font-serif text-2xl font-bold text-brand-navy mb-4 leading-snug">
          {pathway.title}
        </h3>

        {/* Short Overview */}
        <div className="mb-4 pb-4 border-b border-brand-border">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-muted mb-1">
            Course Overview
          </p>
          <p className="text-[17px] text-brand-slate leading-relaxedBody">
            {pathway.shortOverview}
          </p>
        </div>

        {/* Plain Language Route Description */}
        <div className="mb-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-muted mb-1">
            Career Route &amp; Progression
          </p>
          <p className="text-[17px] text-brand-slate leading-relaxedBody">
            {pathway.routeDescription}
          </p>
        </div>

        {/* Mandatory Profile Eligibility Note */}
        <div className="mb-4 p-3.5 bg-brand-offwhite rounded-lg border-l-4 border-brand-teal text-xs text-brand-muted leading-relaxed">
          <span className="font-semibold text-brand-navy">Note: </span>
          {pathway.eligibilityNote}
        </div>

        {/* Source / Last Updated Placeholder */}
        <div className="text-[11px] text-brand-muted/80 mb-6 italic">
          {pathway.sourceLastUpdated}
        </div>
      </div>

      {/* Pathway-specific Button pre-selecting this route in the Enquiry Form */}
      <div>
        <button
          type="button"
          onClick={handleClick}
          className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-base font-semibold text-brand-navy bg-brand-offwhite hover:bg-brand-navy hover:text-white border border-brand-border rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal"
        >
          <span>{pathway.ctaText}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
