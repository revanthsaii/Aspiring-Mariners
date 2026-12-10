import React from "react";
import Image from "next/image";
import Link from "next/link";
import { SITE_METADATA } from "@/data/content";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-navy text-white pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-700/80">
          
          {/* Brand & Regional Scope (Col 1 & 2 on large screens) */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3 bg-white px-3.5 py-2 rounded-lg mb-4 shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-teal">
              <Image
                src="/assets/logo.jpg"
                alt="Aspiring Mariners Logo"
                width={980}
                height={1024}
                loading="lazy"
                decoding="async"
                className="object-contain w-auto h-11"
              />
              <span className="font-extrabold text-brand-navy text-base tracking-tight whitespace-nowrap">
                Aspiring Mariners
              </span>
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed mb-4 max-w-sm">
              {SITE_METADATA.tagline}
            </p>
            <div className="text-xs text-slate-400 leading-relaxed border-t border-slate-800 pt-3 max-w-sm">
              <span className="font-semibold text-slate-200">South India Guidance Reach:</span>
              <p className="mt-1">
                {SITE_METADATA.targetRegions}. Equal-priority regional assistance for students and parents.
              </p>
            </div>
          </div>

          {/* Navigation Pages */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-brand-sand mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link href="/" className="hover:text-white transition-colors py-1 inline-block">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors py-1 inline-block">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/pathways" className="hover:text-white transition-colors py-1 inline-block">
                  Career Pathways
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors py-1 inline-block">
                  Guidance Services
                </Link>
              </li>
              <li>
                <Link href="/sponsorship" className="hover:text-white transition-colors py-1 inline-block">
                  Sponsorship Advisory
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="hover:text-white transition-colors py-1 inline-block">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/testimonials" className="hover:text-white transition-colors py-1 inline-block">
                  Testimonials
                </Link>
              </li>
              <li>
                <Link href="/faqs" className="hover:text-white transition-colors py-1 inline-block">
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Official Desk Details (Plain text strictly mandated) */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-brand-sand mb-4">
              Guidance Desk
            </h4>
            <div className="space-y-3 text-sm text-slate-300">
              <div>
                <span className="block text-xs uppercase tracking-wider text-slate-400 font-medium">
                  Official Email:
                </span>
                <span className="font-mono text-xs text-slate-200 select-all block break-all">
                  {SITE_METADATA.officialEmailPlaceholder}
                </span>
              </div>

              <div>
                <span className="block text-xs uppercase tracking-wider text-slate-400 font-medium">
                  Official WhatsApp:
                </span>
                <span className="font-mono text-xs text-slate-200 select-all block">
                  {SITE_METADATA.officialWhatsAppPlaceholder}
                </span>
                <span className="block text-[11px] text-slate-400 mt-0.5">
                  (Text enquiries &amp; document desk only)
                </span>
              </div>

              <div>
                <span className="block text-xs uppercase tracking-wider text-slate-400 font-medium">
                  Desk Location:
                </span>
                <span className="text-xs text-slate-300 block">
                  {SITE_METADATA.officialOfficeLocationPlaceholder}
                </span>
              </div>

              <div className="pt-2">
                <Link
                  href="/enquiry"
                  className="inline-flex items-center text-xs font-semibold text-brand-teal hover:text-white transition-colors"
                >
                  Submit Student Enquiry &rarr;
                </Link>
              </div>
            </div>
          </div>

          {/* Legal & Socials */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-brand-sand mb-4">
              Legal &amp; Social
            </h4>
            
            <ul className="space-y-2 text-xs text-slate-400 mb-6">
              <li>
                <Link href="/privacy-policy" className="hover:text-slate-200 underline py-1 inline-block">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-and-conditions" className="hover:text-slate-200 underline py-1 inline-block">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/website-disclaimer" className="hover:text-slate-200 underline py-1 inline-block">
                  Website Disclaimer
                </Link>
              </li>
              <li>
                <Link href="/cookie-policy" className="hover:text-slate-200 underline py-1 inline-block">
                  Cookie Policy
                </Link>
              </li>
            </ul>

            <h5 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
              Official Media
            </h5>
            <div className="flex flex-wrap gap-3 text-xs">
              {SITE_METADATA.officialSocials.linkedin && (
                <a
                  href={SITE_METADATA.officialSocials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white text-slate-300 underline py-0.5"
                >
                  LinkedIn
                </a>
              )}
              {SITE_METADATA.officialSocials.instagram && (
                <a
                  href={SITE_METADATA.officialSocials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white text-slate-300 underline py-0.5"
                >
                  Instagram (@aspiringmariners)
                </a>
              )}
              {SITE_METADATA.officialSocials.facebook && (
                <a
                  href={SITE_METADATA.officialSocials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white text-slate-300 underline py-0.5"
                >
                  Facebook
                </a>
              )}
              {SITE_METADATA.officialSocials.linktree && (
                <a
                  href={SITE_METADATA.officialSocials.linktree}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white text-slate-300 underline py-0.5"
                >
                  Linktree
                </a>
              )}
            </div>
          </div>

        </div>

        {/* Mandatory Non-Guarantee Advisory Notice */}
        <div className="pt-8 text-xs text-slate-400 leading-relaxed space-y-3">
          <p className="bg-slate-900/60 p-4 rounded-lg border border-slate-800 text-slate-300">
            <strong className="text-brand-sand">Mandatory Advisory Notice: </strong>
            Aspiring Mariners is an independent career guidance and admission assistance organisation. We do not represent any maritime academy, college, shipping company, or DG Shipping as an official issuing authority. We do not promise, warrant, or guarantee admission, sponsorship, cadetship berths, or seafaring employment. All admissions and selections are subject to candidate eligibility and official company/university criteria.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 text-slate-400 text-xs">
            <p>&copy; {currentYear} Aspiring Mariners. All rights reserved.</p>
            <p>Designed with Organic Minimalism &amp; Strict Legibility.</p>
          </div>
        </div>

      </div>
    </footer>
  );
}
export default Footer;
