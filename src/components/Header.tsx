"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Career Pathways", href: "#pathways" },
  { label: "Services", href: "#services" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQs", href: "#faqs" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  // Ultra-efficient IntersectionObserver for active section tracking
  // Zero scroll event listeners = zero layout thrashing on budget mobile CPUs
  useEffect(() => {
    const sectionIds = ["about", "pathways", "services", "how-it-works", "testimonials", "faqs", "contact"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-20% 0px -65% 0px",
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, []);

  // Close mobile menu on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [mobileMenuOpen]);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const targetId = href.replace("#", "");
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-sm border-b border-brand-border/80 transition-colors">
      <div className="max-w-container mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-2">
          
          {/* Logo with responsive width for 320px+ viewports */}
          <Link
            href="/"
            className="flex items-center gap-2 group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 rounded-md min-h-[44px] flex-shrink-0"
            aria-label="Aspiring Mariners Home"
          >
            <div className="relative w-36 xs:w-44 sm:w-52 h-10 sm:h-11">
              <Image
                src="/assets/logo.svg"
                alt="Aspiring Mariners Logo"
                width={208}
                height={44}
                priority
                className="object-contain object-left w-auto h-10 sm:h-11"
              />
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Main Navigation">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.href.replace("#", "");
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className={`px-3 py-2.5 text-sm font-medium rounded-md transition-colors min-h-[44px] inline-flex items-center ${
                    isActive
                      ? "text-brand-navy font-semibold bg-brand-offwhite"
                      : "text-brand-muted hover:text-brand-navy hover:bg-slate-100/60"
                  }`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Header Action: Enquire Now Button (Always visible on mobile & desktop, min 44x44px target) */}
          <div className="flex items-center gap-1.5 sm:gap-3 flex-shrink-0">
            <a
              href="#enquiry"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("#enquiry");
              }}
              className="inline-flex items-center justify-center px-3 sm:px-5 py-2.5 min-h-[44px] text-xs sm:text-sm font-semibold text-white bg-brand-navy hover:bg-brand-ocean active:scale-[0.98] rounded-md transition-all shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 whitespace-nowrap"
            >
              <span>Enquire Now</span>
              <ArrowUpRight className="ml-1 w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
            </a>

            {/* Mobile Hamburger Menu Toggle (Touch Target >= 44x44px) */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center p-2 text-brand-slate hover:text-brand-navy hover:bg-brand-offwhite rounded-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" aria-hidden="true" />
              ) : (
                <Menu className="w-6 h-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Accessible Full-Width Mobile Navigation Panel */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden fixed inset-x-0 top-20 bottom-0 z-40 bg-white border-t border-brand-border flex flex-col justify-between overflow-y-auto p-6 shadow-xl animate-in fade-in slide-in-from-top-2 duration-200"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
        >
          <nav className="flex flex-col space-y-2 pt-2">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.href.replace("#", "");
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className={`flex items-center justify-between px-4 py-3.5 min-h-[48px] text-base rounded-lg transition-colors ${
                    isActive
                      ? "text-brand-navy font-semibold bg-brand-offwhite border-l-4 border-brand-teal pl-3"
                      : "text-brand-slate hover:text-brand-navy hover:bg-brand-offwhite"
                  }`}
                  aria-current={isActive ? "page" : undefined}
                >
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="pt-6 border-t border-brand-border mt-auto">
            <p className="text-xs text-brand-muted uppercase tracking-wider mb-2 font-medium">
              Merchant Navy Guidance Desk
            </p>
            <p className="text-sm text-brand-slate font-medium mb-4">
              South India Coverage: Tamil Nadu, Kerala, Karnataka, Andhra Pradesh &amp; Telangana
            </p>
            <a
              href="#enquiry"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("#enquiry");
              }}
              className="w-full inline-flex items-center justify-center py-3.5 px-5 min-h-[48px] text-base font-semibold text-white bg-brand-navy hover:bg-brand-ocean rounded-lg shadow transition-colors"
            >
              Submit an Enquiry
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
export default Header;
