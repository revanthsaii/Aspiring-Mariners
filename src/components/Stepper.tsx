import React from "react";
import { StepperStep } from "@/types";

interface StepperProps {
  steps: StepperStep[];
}

export function Stepper({ steps }: StepperProps) {
  return (
    <div className="relative">
      {/* Desktop connector line */}
      <div
        className="hidden lg:block absolute top-7 left-12 right-12 h-0.5 bg-brand-border z-0"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 relative z-10">
        {steps.map((step, idx) => (
          <div
            key={step.stepNumber}
            className="flex flex-col bg-white p-6 sm:p-7 rounded-card border border-brand-border transition-all hover:border-brand-teal/40"
          >
            {/* Number Indicator */}
            <div className="flex items-center justify-between mb-4">
              <span className="w-12 h-12 flex items-center justify-center rounded-full bg-brand-offwhite text-brand-navy border-2 border-brand-teal font-serif text-lg font-bold">
                {step.stepNumber}
              </span>
              <span className="text-xs uppercase tracking-wider text-brand-muted font-medium">
                Step {idx + 1}
              </span>
            </div>

            <h3 className="font-serif text-xl font-bold text-brand-navy mb-2">
              {step.title}
            </h3>
            <p className="text-[16px] text-brand-slate leading-relaxedBody">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
