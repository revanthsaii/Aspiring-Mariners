import React from "react";
import Image from "next/image";
import Link from "next/link";
import { SITE_METADATA } from "@/data/content";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-navy text-white pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-700/80">
          
          {/* Column 1: Brand & Regional Coverage */}
          <div className="lg:col-span-1">
            <div className="relative w-48 h-10 mb-4 bg-white/10 p-2 rounded">
              <Image
                src="/assets/logo.svg"
                alt="Aspiring Mariners"
                fill
                className="object-contain object-left p-1 invert contrast-200"
              />
            </div>
            <p className="text-sm text-slate-300 leading-relaxed mb-4">
              {SITE_METADATA.tagline}
            </p>
            <div className="text-xs text-slate-400 leading-relaxed border-t border-slate-800 pt-3">
              <span className="font-semibold text-slate-200">South India Advisory:</span>
              <p className="mt-1">
                Tamil Nadu, Kerala, Karnataka, Andhra Pradesh, and Telangana. Equal-priority regional assistance.
              </p>
            </div>
          </div>

          {/* Column 2: Launch Career Pathways */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-brand-sand mb-4">
              Career Pathways
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <a href="#pathways" className="hover:text-white transition-colors">
                  Diploma in Nautical Science (DNS)
                </a>
              </li>
              <li>
                <a href="#pathways" className="hover:text-white transition-colors">
                  B.Sc. Nautical Science
                </a>
              </li>
              <li>
                <a href="#pathways" className="hover:text-white transition-colors">
                  B.Tech Marine Engineering
                </a>
              </li>
              <li className="pt-2 text-xs text-slate-400 italic">
                * Launch pathways strictly compliant with DG Shipping norms.
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Details (STRICTLY PLAIN TEXT PER BRIEF) */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-brand-sand mb-4">
              Official Contact
            </h4>
            <div className="space-y-3 text-sm text-slate-300">
              <div>
                <span className="block text-xs uppercase tracking-wider text-slate-400 font-medium">
                  Official Email:
                </span>
                {/* STRICTLY PLAIN TEXT: No mailto: per brief guidelines */}
                <span className="font-mono text-xs sm:text-sm text-slate-200 select-all">
                  {SITE_METADATA.officialEmailPlaceholder}
                </span>
              </div>

              <div>
                <span className="block text-xs uppercase tracking-wider text-slate-400 font-medium">
                  Official WhatsApp Number:
                </span>
                {/* STRICT HARD DO NOT RULE: PLAIN TEXT ONLY.
                    No wa.me, no tel:, no click-to-chat links, no floating button. */}
                <span className="font-mono text-xs sm:text-sm text-slate-200 select-all">
                  {SITE_METADATA.officialWhatsAppPlaceholder}
                </span>
                <span className="block text-[11px] text-slate-400 mt-0.5">
                  (Official text messaging &amp; document desk only)
                </span>
              </div>

              <div>
                <span className="block text-xs uppercase tracking-wider text-slate-400 font-medium">
                  Office Location:
                </span>
                <span className="text-xs text-slate-300">
                  {SITE_METADATA.officialOfficeLocationPlaceholder}
                </span>
              </div>
            </div>
          </div>

          {/* Column 4: Social Presence & Legal Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-brand-sand mb-4">
              Connect With Us
            </h4>
            <ul className="space-y-2 text-sm text-slate-300 mb-6">
              <li>
                <a
                  href={SITE_METADATA.officialSocials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  LinkedIn [PLACEHOLDER]
                </a>
              </li>
              <li>
                <a
                  href={SITE_METADATA.officialSocials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Instagram [PLACEHOLDER]
                </a>
              </li>
              <li>
                <a
                  href={SITE_METADATA.officialSocials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Facebook [PLACEHOLDER]
                </a>
              </li>
              <li>
                <a
                  href={SITE_METADATA.officialSocials.linktree}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Linktree [PLACEHOLDER]
                </a>
              </li>
            </ul>

            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Legal Documents
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-400">
              <li>
                <Link href="/privacy-policy" className="hover:text-slate-200 underline">
                  Privacy Policy (Draft)
                </Link>
              </li>
              <li>
                <Link href="/terms-and-conditions" className="hover:text-slate-200 underline">
                  Terms &amp; Conditions (Draft)
                </Link>
              </li>
              <li>
                <Link href="/website-disclaimer" className="hover:text-slate-200 underline">
                  Website Disclaimer (Draft)
                </Link>
              </li>
              <li>
                <Link href="/cookie-policy" className="hover:text-slate-200 underline">
                  Cookie Policy (Draft)
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Disclaimer & Copyright */}
        <div className="pt-8 text-xs text-slate-400 leading-relaxed space-y-3">
          <p className="bg-slate-900/60 p-4 rounded-lg border border-slate-800 text-slate-300">
            <strong className="text-brand-sand">Advisory Notice: </strong>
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
