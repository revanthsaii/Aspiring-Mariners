import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description: string;
  breadcrumbCurrent: string;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbCurrent,
}: PageHeaderProps) {
  return (
    <div className="bg-brand-navy text-white py-14 sm:py-20 border-b border-slate-800">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs sm:text-sm text-slate-300 mb-6">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
            <span className="text-brand-sand font-medium" aria-current="page">
              {breadcrumbCurrent}
            </span>
          </nav>

          {/* Eyebrow */}
          {eyebrow && (
            <div className="inline-block px-3 py-1 bg-white/10 border border-white/20 rounded-full text-xs font-bold uppercase tracking-wider text-brand-sand mb-4">
              {eyebrow}
            </div>
          )}

          {/* Page Title - Poppins ExtraBold */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-[1.18] mb-4">
            {title}
          </h1>

          {/* Description */}
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
            {description}
          </p>

        </div>
      </div>
    </div>
  );
}
export default PageHeader;
