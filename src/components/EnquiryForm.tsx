"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { PathwayType } from "@/types";
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

interface EnquiryFormProps {
  selectedPathway?: string;
  onPathwayChange?: (pathway: string) => void;
}

interface FormState {
  fullName: string;
  phoneNumber: string;
  careerPathway: PathwayType | "";
  honeypot: string; // hidden bot trap
}

interface FormErrors {
  fullName?: string;
  phoneNumber?: string;
  careerPathway?: string;
}

const PATHWAY_OPTIONS: { label: string; value: PathwayType }[] = [
  { label: "Diploma in Nautical Science (DNS)", value: "DNS" },
  { label: "B.Sc. Nautical Science", value: "B.Sc. Nautical Science" },
  { label: "B.Tech Marine Engineering", value: "B.Tech Marine Engineering" },
  { label: "Not Sure — Need Career Guidance", value: "Not Sure — Need Career Guidance" },
];

export function EnquiryForm({ selectedPathway, onPathwayChange }: EnquiryFormProps) {
  const [formData, setFormData] = useState<FormState>({
    fullName: "",
    phoneNumber: "",
    careerPathway: (selectedPathway as PathwayType) || "",
    honeypot: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [serverErrorMessage, setServerErrorMessage] = useState<string>("");

  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const fullNameInputRef = useRef<HTMLInputElement>(null);

  // Sync prop changes (e.g. user clicked pathway card button)
  useEffect(() => {
    if (selectedPathway) {
      setFormData((prev) => ({
        ...prev,
        careerPathway: selectedPathway as PathwayType,
      }));
    }
  }, [selectedPathway]);

  // Indian phone number validator (10 digits, optional +91 or 0 prefix)
  const validatePhone = (phone: string): boolean => {
    const cleaned = phone.replace(/[\s\-()]/g, "");
    return /^(\+91|91|0)?[6-9]\d{9}$/.test(cleaned);
  };

  const validateField = (name: keyof FormState, value: string): string | undefined => {
    if (name === "fullName") {
      if (!value.trim()) return "Full Name is required.";
      if (value.trim().length < 2) return "Please enter a valid full name (minimum 2 characters).";
    }
    if (name === "phoneNumber") {
      if (!value.trim()) return "Phone Number is required.";
      if (!validatePhone(value)) return "Please enter a valid 10-digit Indian phone number (e.g. 9876543210).";
    }
    if (name === "careerPathway") {
      if (!value) return "Please select an interested career pathway.";
    }
    return undefined;
  };

  const handleBlur = (field: keyof FormState) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const error = validateField(field, formData[field]);
    setErrors((prev) => ({ ...prev, [field]: error }));
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (field === "careerPathway" && onPathwayChange) {
      onPathwayChange(value);
    }
    if (touched[field]) {
      const error = validateField(field, value);
      setErrors((prev) => ({ ...prev, [field]: error }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Mark all touched
    const allTouched = { fullName: true, phoneNumber: true, careerPathway: true };
    setTouched(allTouched);

    const nameErr = validateField("fullName", formData.fullName);
    const phoneErr = validateField("phoneNumber", formData.phoneNumber);
    const pathwayErr = validateField("careerPathway", formData.careerPathway);

    const newErrors: FormErrors = {
      fullName: nameErr,
      phoneNumber: phoneErr,
      careerPathway: pathwayErr,
    };

    setErrors(newErrors);

    if (nameErr || phoneErr || pathwayErr) {
      // Focus error summary
      setTimeout(() => {
        errorSummaryRef.current?.focus();
      }, 50);
      return;
    }

    // Bot honeypot check (silent discard)
    if (formData.honeypot) {
      setSubmitStatus("success");
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus("idle");
    setServerErrorMessage("");

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.fullName.trim(),
          phoneNumber: formData.phoneNumber.trim(),
          careerPathway: formData.careerPathway,
          honeypot: formData.honeypot,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to submit enquiry. Please check your details and try again.");
      }

      setSubmitStatus("success");
      // Reset fields
      setFormData({
        fullName: "",
        phoneNumber: "",
        careerPathway: "",
        honeypot: "",
      });
      setTouched({});
      setErrors({});
    } catch (err: unknown) {
      setSubmitStatus("error");
      const msg = err instanceof Error ? err.message : "A connection error occurred. Please try again.";
      setServerErrorMessage(msg);
      setTimeout(() => {
        errorSummaryRef.current?.focus();
      }, 50);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white border border-brand-border rounded-card p-7 sm:p-10 shadow-sm max-w-xl mx-auto">
      {/* Form Title & Subtitle */}
      <div className="mb-8">
        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-brand-navy mb-2">
          Request Guidance &amp; Profile Check
        </h3>
        <p className="text-base text-brand-muted leading-relaxed">
          Submit your details to speak with an advisor. We will verify your basic eligibility and outline legitimate Merchant Navy admission pathways.
        </p>
      </div>

      {/* Accessible Error Summary (Focused on submit failure) */}
      {Object.values(errors).some(Boolean) && (
        <div
          ref={errorSummaryRef}
          tabIndex={-1}
          role="alert"
          aria-labelledby="error-summary-title"
          className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
        >
          <div className="flex items-center gap-2 text-red-800 font-semibold text-sm mb-2" id="error-summary-title">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            Please correct the errors below before submitting:
          </div>
          <ul className="list-disc list-inside text-xs text-red-700 space-y-1">
            {errors.fullName && <li>{errors.fullName}</li>}
            {errors.phoneNumber && <li>{errors.phoneNumber}</li>}
            {errors.careerPathway && <li>{errors.careerPathway}</li>}
          </ul>
        </div>
      )}

      {/* Server Error Message */}
      {submitStatus === "error" && (
        <div
          role="alert"
          className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-lg flex items-start gap-3"
        >
          <AlertCircle className="w-5 h-5 text-amber-700 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-amber-800">
            <p className="font-semibold">Submission Notice</p>
            <p>{serverErrorMessage}</p>
          </div>
        </div>
      )}

      {/* Success Notification */}
      {submitStatus === "success" ? (
        <div
          role="status"
          className="p-8 bg-emerald-50 border border-emerald-200 rounded-xl text-center animate-in fade-in duration-300"
        >
          <div className="w-14 h-14 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h4 className="font-serif text-2xl font-bold text-emerald-950 mb-2">
            Enquiry Received
          </h4>
          <p className="text-emerald-900 text-base leading-relaxed mb-6 max-w-md mx-auto">
            Thank you. Your details have been submitted to our Merchant Navy guidance desk. An advisor will contact you within 1-2 business days to evaluate your academic profile and discuss next steps.
          </p>
          <button
            type="button"
            onClick={() => setSubmitStatus("idle")}
            className="px-5 py-2.5 bg-brand-navy text-white text-sm font-semibold rounded-md hover:bg-brand-ocean transition-colors"
          >
            Submit Another Enquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          {/* Honeypot field (hidden from legitimate users) */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="website-url-hp">Leave this field blank</label>
            <input
              id="website-url-hp"
              type="text"
              name="website_url_hp"
              tabIndex={-1}
              autoComplete="off"
              value={formData.honeypot}
              onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
            />
          </div>

          {/* Full Name Field */}
          <div>
            <label
              htmlFor="fullName"
              className="block text-sm font-semibold text-brand-navy mb-1.5"
            >
              Full Name <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              ref={fullNameInputRef}
              id="fullName"
              name="fullName"
              type="text"
              required
              autoComplete="name"
              disabled={isSubmitting}
              value={formData.fullName}
              onChange={(e) => handleChange("fullName", e.target.value)}
              onBlur={() => handleBlur("fullName")}
              aria-required="true"
              aria-invalid={errors.fullName ? "true" : "false"}
              aria-describedby={errors.fullName ? "fullName-error" : undefined}
              placeholder="e.g. Karthik Raman"
              className={`w-full px-4 py-3 text-base text-brand-navy bg-white border rounded-lg transition-colors placeholder:text-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal ${
                errors.fullName ? "border-red-400 bg-red-50/20" : "border-brand-border hover:border-slate-400"
              }`}
            />
            {errors.fullName && (
              <p id="fullName-error" className="mt-1.5 text-xs text-red-600 font-medium flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                <span>{errors.fullName}</span>
              </p>
            )}
          </div>

          {/* Phone Number Field */}
          <div>
            <label
              htmlFor="phoneNumber"
              className="block text-sm font-semibold text-brand-navy mb-1.5"
            >
              Phone Number <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              id="phoneNumber"
              name="phoneNumber"
              type="tel"
              required
              autoComplete="tel"
              disabled={isSubmitting}
              value={formData.phoneNumber}
              onChange={(e) => handleChange("phoneNumber", e.target.value)}
              onBlur={() => handleBlur("phoneNumber")}
              aria-required="true"
              aria-invalid={errors.phoneNumber ? "true" : "false"}
              aria-describedby={errors.phoneNumber ? "phoneNumber-error" : "phoneNumber-hint"}
              placeholder="e.g. 9876543210 or +91 98765 43210"
              className={`w-full px-4 py-3 text-base text-brand-navy bg-white border rounded-lg transition-colors placeholder:text-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal ${
                errors.phoneNumber ? "border-red-400 bg-red-50/20" : "border-brand-border hover:border-slate-400"
              }`}
            />
            <p id="phoneNumber-hint" className="mt-1 text-xs text-brand-muted">
              10-digit Indian mobile number for initial advisor phone consultation.
            </p>
            {errors.phoneNumber && (
              <p id="phoneNumber-error" className="mt-1.5 text-xs text-red-600 font-medium flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                <span>{errors.phoneNumber}</span>
              </p>
            )}
          </div>

          {/* Interested Career Pathway Select */}
          <div>
            <label
              htmlFor="careerPathway"
              className="block text-sm font-semibold text-brand-navy mb-1.5"
            >
              Interested Career Pathway <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <select
              id="careerPathway"
              name="careerPathway"
              required
              disabled={isSubmitting}
              value={formData.careerPathway}
              onChange={(e) => handleChange("careerPathway", e.target.value)}
              onBlur={() => handleBlur("careerPathway")}
              aria-required="true"
              aria-invalid={errors.careerPathway ? "true" : "false"}
              aria-describedby={errors.careerPathway ? "careerPathway-error" : undefined}
              className={`w-full px-4 py-3 text-base text-brand-navy bg-white border rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal ${
                errors.careerPathway ? "border-red-400 bg-red-50/20" : "border-brand-border hover:border-slate-400"
              }`}
            >
              <option value="" disabled>
                Select a pathway...
              </option>
              {PATHWAY_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            {errors.careerPathway && (
              <p id="careerPathway-error" className="mt-1.5 text-xs text-red-600 font-medium flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                <span>{errors.careerPathway}</span>
              </p>
            )}
          </div>

          {/* Privacy Policy Consent Line */}
          <div className="pt-2 text-xs text-brand-muted leading-relaxed">
            By submitting this form, you consent to our advisors contacting you regarding Merchant Navy admission guidance. We respect your privacy in accordance with our{" "}
            <Link
              href="/privacy-policy"
              className="text-brand-ocean underline hover:text-brand-navy focus:outline-none focus-visible:ring-1 focus-visible:ring-brand-teal"
            >
              Privacy Policy
            </Link>
            .
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold text-white bg-brand-navy hover:bg-brand-ocean active:scale-[0.99] rounded-lg shadow-sm transition-all disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                <span>Submitting Enquiry...</span>
              </>
            ) : (
              <span>Submit Enquiry</span>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
