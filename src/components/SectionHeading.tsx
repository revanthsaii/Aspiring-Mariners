import React from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
  withDivider?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = false,
  withDivider = false,
}: SectionHeadingProps) {
  return (
    <div className={`mb-10 sm:mb-12 md:mb-16 ${center ? "text-center max-w-3xl mx-auto" : "max-w-3xl"}`}>
      {eyebrow && (
        <div className="inline-block text-xs font-bold uppercase tracking-wider text-brand-ocean bg-brand-offwhite px-3 py-1 rounded-full border border-brand-border mb-3">
          {eyebrow}
        </div>
      )}
      <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-brand-navy tracking-tight leading-[1.2] break-words">
        {title}
      </h2>
      {withDivider && (
        <div
          className={`h-0.5 w-16 bg-brand-sand my-4 ${center ? "mx-auto" : ""}`}
          aria-hidden="true"
        />
      )}
      {subtitle && (
        <p className="mt-4 text-base sm:text-lg md:text-[19px] text-brand-muted leading-relaxedBody max-w-prose">
          {subtitle}
        </p>
      )}
    </div>
  );
}
export default SectionHeading;
