"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { TestimonialScreenshot } from "@/types";
import { TESTIMONIALS_CONFIG } from "@/data/content";
import { Maximize2 } from "lucide-react";

// Dynamically import Lightbox so its modal code is deferred until needed
const Lightbox = dynamic(() => import("./Lightbox"), {
  ssr: false,
});

interface TestimonialGalleryProps {
  testimonials?: TestimonialScreenshot[];
}

export function TestimonialGallery({ testimonials = TESTIMONIALS_CONFIG }: TestimonialGalleryProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleOpen = (index: number) => {
    setActiveIndex(index);
    setLightboxOpen(true);
  };

  if (!testimonials || testimonials.length === 0) {
    return (
      <div className="bg-white border border-brand-border rounded-card p-8 sm:p-10 text-center max-w-2xl mx-auto shadow-sm">
        <p className="text-base sm:text-lg font-semibold text-brand-navy mb-2">
          Verified Student &amp; Parent Feedback
        </p>
        <p className="text-sm text-brand-slate leading-relaxed">
          Authentic WhatsApp screenshots from guided candidates and families are published here strictly with explicit consent and personal details obscured.
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Grid for desktop / tablet view */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((item, index) => (
          <div
            key={item.id}
            className="flex flex-col bg-white rounded-card border border-brand-border overflow-hidden shadow-sm hover:shadow-md transition-shadow"
          >
            {/* Header label */}
            <div className="px-5 py-3 bg-brand-offwhite border-b border-brand-border flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-ocean bg-white px-2.5 py-1 rounded border border-brand-border">
                {item.label}
              </span>
              <span className="text-[11px] text-brand-muted">WhatsApp Verification</span>
            </div>

            {/* Clickable Card Image with focus ring and keyboard Enter */}
            <button
              ref={(el) => {
                triggerRefs.current[index] = el;
              }}
              type="button"
              onClick={() => handleOpen(index)}
              className="relative w-full aspect-[4/5] bg-slate-50 flex items-center justify-center p-4 group text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal min-h-[44px]"
              aria-label={`View full ${item.label} screenshot ${index + 1}`}
            >
              <div className="relative w-full h-full">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
                  loading="lazy"
                  decoding="async"
                  className="object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                />
              </div>

              {/* Hover overlay hint */}
              <div className="absolute inset-0 bg-brand-navy/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-brand-navy text-white text-xs font-semibold rounded-md shadow">
                  <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Expand Screenshot
                </span>
              </div>
            </button>

            {/* Privacy note */}
            <div className="px-5 py-3 border-t border-brand-border bg-white text-[11px] text-brand-muted">
              Phone numbers &amp; profile details blurred for confidentiality.
            </div>
          </div>
        ))}
      </div>

      {/* Lazy-loaded Lightbox Modal */}
      {lightboxOpen && (
        <Lightbox
          isOpen={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
          currentIndex={activeIndex}
          items={testimonials}
          onNavigate={(idx) => setActiveIndex(idx)}
          triggerElementRef={{ current: triggerRefs.current[activeIndex] }}
        />
      )}
    </div>
  );
}
export default TestimonialGallery;
