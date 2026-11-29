"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { TestimonialScreenshot } from "@/types";

interface LightboxProps {
  isOpen: boolean;
  onClose: () => void;
  currentIndex: number;
  items: TestimonialScreenshot[];
  onNavigate: (index: number) => void;
  triggerElementRef?: React.RefObject<HTMLElement | null>;
}

export function Lightbox({
  isOpen,
  onClose,
  currentIndex,
  items,
  onNavigate,
  triggerElementRef,
}: LightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const currentItem = items[currentIndex];

  useEffect(() => {
    if (!isOpen) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        onNavigate((currentIndex + 1) % items.length);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        onNavigate((currentIndex - 1 + items.length) % items.length);
      } else if (e.key === "Tab") {
        if (!dialogRef.current) return;
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, currentIndex, items.length, onClose, onNavigate]);

  useEffect(() => {
    if (!isOpen && triggerElementRef?.current) {
      triggerElementRef.current.focus();
    }
  }, [isOpen, triggerElementRef]);

  if (!isOpen || !currentItem) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="WhatsApp Testimonial Preview Lightbox"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-brand-navy/90 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="relative max-w-2xl w-full bg-white rounded-card overflow-hidden shadow-2xl border border-brand-border"
      >
        {/* Lightbox Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-brand-offwhite border-b border-brand-border">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 bg-white border border-brand-border rounded text-brand-ocean">
              {currentItem.label}
            </span>
            <span className="text-xs text-brand-muted">
              {currentIndex + 1} of {items.length}
            </span>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center p-2 text-brand-slate hover:text-brand-navy hover:bg-slate-200/60 rounded-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal"
            aria-label="Close testimonial lightbox"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Lightbox Content Image with explicit sizes */}
        <div className="relative w-full aspect-[4/5] sm:aspect-[3/4] max-h-[70vh] bg-slate-50 flex items-center justify-center p-4">
          <Image
            src={currentItem.src}
            alt={currentItem.alt}
            fill
            sizes="(max-width: 768px) 100vw, 672px"
            decoding="async"
            className="object-contain p-4"
          />
        </div>

        {/* Lightbox Footer Navigation with accessible touch targets */}
        <div className="flex items-center justify-between px-6 py-4 bg-brand-offwhite border-t border-brand-border">
          <button
            type="button"
            onClick={() => onNavigate((currentIndex - 1 + items.length) % items.length)}
            className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-brand-navy bg-white border border-brand-border rounded-md hover:bg-slate-50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            <span>Previous</span>
          </button>

          <p className="text-xs text-brand-muted text-center max-w-xs hidden sm:block">
            Authentic WhatsApp communication. Student names and phone numbers redacted for privacy.
          </p>

          <button
            type="button"
            onClick={() => onNavigate((currentIndex + 1) % items.length)}
            className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-brand-navy bg-white border border-brand-border rounded-md hover:bg-slate-50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal"
            aria-label="Next testimonial"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
export default Lightbox;
