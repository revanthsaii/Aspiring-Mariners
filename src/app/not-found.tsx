import React from "react";
import Link from "next/link";
import { Compass, ArrowRight, Home, HelpCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="bg-brand-offwhite min-h-[70vh] flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-xl w-full bg-white border border-brand-border rounded-card p-8 sm:p-12 text-center shadow-sm">
        
        <div className="w-16 h-16 rounded-full bg-brand-offwhite text-brand-ocean mx-auto flex items-center justify-center mb-6 border border-brand-border">
          <Compass className="w-8 h-8 animate-spin-slow" />
        </div>

        <span className="inline-block px-3 py-1 bg-brand-offwhite text-brand-ocean text-xs font-bold uppercase tracking-wider rounded border border-brand-border mb-4">
          Error 404 • Lost at Sea
        </span>

        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-brand-navy mb-4">
          Page Not Found
        </h1>

        <p className="text-base sm:text-lg text-brand-slate leading-relaxedBody mb-8">
          The maritime coordinate or link you are looking for does not exist, has been moved, or is no longer available.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-button bg-brand-navy text-white text-sm font-semibold hover:bg-brand-ocean transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-teal focus:ring-offset-2 min-h-[44px]"
          >
            <Home className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
          <Link
            href="/pathways"
            className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-button border border-brand-border bg-white text-brand-navy text-sm font-semibold hover:bg-brand-offwhite transition-colors focus:outline-none focus:ring-2 focus:ring-brand-teal min-h-[44px]"
          >
            Explore Pathways
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
          <Link
            href="/faqs"
            className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-button border border-brand-border bg-brand-offwhite text-brand-navy text-sm font-semibold hover:bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-brand-teal min-h-[44px]"
          >
            <HelpCircle className="w-4 h-4 mr-2" />
            View FAQs
          </Link>
        </div>

      </div>
    </div>
  );
}
