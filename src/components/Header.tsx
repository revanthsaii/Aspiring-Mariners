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

  // IntersectionObserver to highlight current active section on scroll
  useEffect(() => {
    const sectionIds = ["about", "pathways", "services", "how-it-works", "testimonials", "faqs", "contact"];
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const viewportMid = scrollY + 160;

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (viewportMid >= top && viewportMid < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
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
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo with official placeholder /assets/logo.svg */}
          <Link
            href="/"
            className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 rounded-md"
            aria-label="Aspiring Mariners Home"
          >
            <div className="relative w-44 sm:w-52 h-11">
              <Image
                src="/assets/logo.svg"
                alt="Aspiring Mariners Logo"
                fill
                priority
                className="object-contain object-left"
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
                  className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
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

          {/* Header Action: Enquire Now Button (Always visible on mobile & desktop) */}
          <div className="flex items-center gap-3">
            <a
              href="#enquiry"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("#enquiry");
              }}
              className="inline-flex items-center justify-center px-4 sm:px-5 py-2.5 text-sm font-semibold text-white bg-brand-navy hover:bg-brand-ocean active:scale-[0.98] rounded-md transition-all shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2"
            >
              <span>Enquire Now</span>
              <ArrowUpRight className="ml-1.5 w-4 h-4" aria-hidden="true" />
            </a>

            {/* Mobile Hamburger Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-brand-slate hover:text-brand-navy hover:bg-brand-offwhite rounded-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal"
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
                  className={`flex items-center justify-between px-4 py-3 text-base rounded-lg transition-colors ${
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
              className="w-full inline-flex items-center justify-center py-3 px-5 text-base font-semibold text-white bg-brand-navy hover:bg-brand-ocean rounded-lg shadow transition-colors"
            >
              Submit an Enquiry
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
