export type PathwayType = 
  | "DNS" 
  | "B.Sc. Nautical Science" 
  | "B.Tech Marine Engineering" 
  | "Not Sure — Need Career Guidance";

export interface TestimonialScreenshot {
  id: string;
  src: string;
  alt: string;
  label: "Student Feedback" | "Parent Feedback";
  isPlaceholder?: boolean;
}

export interface PathwayInfo {
  id: string;
  code: string;
  title: string;
  shortOverview: string;
  routeDescription: string;
  eligibilityNote: string;
  sourceLastUpdated: string;
  ctaText: string;
  pathwayValue: PathwayType;
}

export interface ServiceItemInfo {
  number: string;
  title: string;
  description: string;
}

export interface StepperStep {
  stepNumber: string;
  title: string;
  description: string;
}

export interface WhyChooseUsItem {
  title: string;
  description: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  topic: string;
}
